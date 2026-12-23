"use strict";(()=>{var mn=["top","under","left","right","bottom"],Er=["header","navigation","crumbs"],Ol=/^box:c([1-9]\d?)$/;var $r=e=>Ol.test(e),Rl=e=>Er.includes(e)||$r(e),xo=e=>`box-${e.slice(4)}`,Ml=e=>`mw-c-${e.replace(":","-")}`;var np=e=>e&&"side"in e?"side":"bar",Os={top:"the top",under:"under the ad",left:"the left side",right:"the right side",bottom:"the bottom"},Tl={header:"The header",navigation:"The menu",crumbs:"The breadcrumb"},Cr=e=>$r(e)?"Your box":Tl[e],Go=e=>e?mn.flatMap(t=>e.regions[t].filter($r)):[];function op(e){let t=new Set(Go(e));if(t.size>=8)return null;for(let n=1;;n++)if(!t.has(`box:c${n}`))return`box:c${n}`}function _l(e,t){return $r(e)?[...mn]:e==="header"?["top","under","left","right"]:e==="crumbs"?["top","under"]:t==="side"?["left","right"]:["top","under","bottom"]}function Mi(e,t){let n={top:[],under:["crumbs"],left:[],right:[],bottom:[]};return e==="side"?(n.top=["header"],n[t.side==="right"?"right":"left"]=["navigation"]):n.top=t.place==="below"?["header","navigation"]:["navigation","header"],{regions:n}}function Lr(e,t){let n=[];for(let r of Er){let i=mn.filter(l=>e.regions[l].includes(r));i.length!==1?n.push(`${Tl[r]} must sit in exactly one region`):_l(r,t).includes(i[0])||n.push(`${Tl[r]} can't go in ${Os[i[0]]}`)}let o=mn.flatMap(r=>e.regions[r]);for(let r of o)Rl(r)||n.push(`There is no container "${r}"`);let s=o.filter($r);new Set(s).size!==s.length&&n.push("A box shows twice"),s.length>8&&n.push("At most 8 boxes");for(let r of mn)new Set(e.regions[r]).size!==e.regions[r].length&&n.push(`A container shows twice in ${Os[r]}`);for(let[r,i]of Object.entries(e.sizes??{}))o.includes(r)||n.push(`Sizes for "${r}", which is not on the page`),typeof i?.width=="object"&&(i.width.px<200||i.width.px>2e3)&&n.push(`${Cr(r)}: width runs 200 to 2000 px`),i?.minHeight!==void 0&&(i.minHeight<0||i.minHeight>800)&&n.push(`${Cr(r)}: height runs 0 to 800 px`);for(let r of["left","right"]){let i=e.sideWidth?.[r];i!==void 0&&(i<140||i>480)&&n.push(`The ${r} side runs 140 to 480 px wide`)}return n}function sp(e){let t=[];(e.regions.left.length||e.regions.right.length)&&t.push('.mwz-side > [class*="mw-c-"] { max-width: 100%; min-width: 0; }'),Go(e).length&&t.push(".mw-ubox { display: flex; flex-wrap: wrap; width: 100%; align-items: center; gap: var(--spacing-sm, 8px); padding: var(--spacing-sm, 8px); box-sizing: border-box; }");for(let[n,o]of Object.entries(e.sizes??{})){let s=[];o.width==="full"?s.push("width: 100%","max-width: none"):o.width&&s.push("width: 100%",`max-width: min(100%, ${o.width.px}px)`,"box-sizing: border-box"),o.align&&s.push(`margin-left: ${o.align==="start"?"0":"auto"}`,`margin-right: ${o.align==="end"?"0":"auto"}`),o.minHeight&&s.push(`min-height: ${o.minHeight}px`),s.length&&t.push(`.${Ml(n)} { ${s.map(r=>`${r} !important`).join("; ")}; }`)}for(let n of["left","right"]){let o=e.sideWidth?.[n];o&&t.push(`@media (min-width: 601px) { .mwz-${n} { width: ${o}px; } .mw-navigation-side-${n} { --sidebar-width: ${o}px; --rail-width: ${o}px; } }`)}return t.join(`
`)}function Ar(e,t){return e.replace(/<([a-zA-Z][\w-]*)(\s[^>]*)?>/,(n,o,s="")=>/\sclass=(["'])/.test(s)?`<${o}${s.replace(/\sclass=(["'])/,(r,i)=>` class=${i}${Ml(t)} `)}>`:`<${o} class="${Ml(t)}"${s}>`)}function rp(e){return Go(e).map(t=>`
<!--mw-box:${t}--><div class="mw-ubox">{{slot:${xo(t)}}}</div><!--/mw-box-->`).join("")}var ip=/<!--mw-box:(box:c\d+)-->([\s\S]*?)<!--\/mw-box-->/g,Ti={label:"Your box",template:"wrapper",blocks:{},default:[],axis:"row"};var et=["header","navigation","index","postRow","profile","topicList","memberList","boardStats"],ap={board:"Board name",nav:"Navigation",category:"Category headers",forum:"Forum titles",topic:"Topic titles",postname:"Names on posts",posttext:"Post text",profilename:"Profile names",membername:"Member list names"},lp={board:".mw-f-board, .mw-f-board a",nav:".mw-f-nav, .mw-f-nav a",category:".mw-f-category, .mw-f-category span",forum:".mw-f-forum, .mw-f-forum a",topic:".mw-f-topic, .mw-f-topic a",postname:".mw-f-postname, .mw-f-postname a",posttext:".postcolor",profilename:".mw-f-profilename",membername:".mw-f-membername, .mw-f-membername a"},cp={header:"Header",navigation:"Navigation and sidebar",category:"Category headers",forum:"Forums",topic:"Topics in a forum",post:"Posts",miniprofile:"Mini profiles on posts",profile:"Profiles",member:"Member list entries",stats:"Board stats"},Oi=["topLeft","topRight","bottomRight","bottomLeft"],dp={topLeft:"Top left",topRight:"Top right",bottomRight:"Bottom right",bottomLeft:"Bottom left"},pp=120,up=["boxed","wide","full"],hp={boxed:"Boxed",wide:"Wide",full:"Full screen"},Pl={boxed:["1200px","1100px"],wide:["1600px","1500px"],full:["100%","none"]},mp=["jcink","larger","largest"],fp={jcink:"Jcink's size",larger:"Larger",largest:"Largest"},gp={larger:12,largest:14},bp={post:"Pictures on posts",profile:"Profile pictures",member:"Member list pictures",small:"Small pictures (menu, last post, topic starter)"},wp={square:"Square corners",rounded:"Rounded corners",circle:"Circle",arch:"Arch (rounded top)"},vp={none:"No frame",thin:"Thin line",thick:"Thick line",double:"Double line",floating:"Floating line"},yp={border:"Strong lines",accent:"Accent",link:"Links",text:"Text"},xp={top:"Top",center:"Center",bottom:"Bottom"};var kp={both:"Icons and words",icons:"Icons only"},Sp={none:"No tile",round:"Round tile",soft:"Rounded square",square:"Square tile"},Il=[14,32];var zl=3,Cp=24;function Ep(e){return/^https:\/\/[^\s"'<>()\\]+$/.test(e)||e.length<=12&&!/[<>"'&\\`]/.test(e)}var Zo={newTopic:{label:"New Topic",macros:["A_POST"],size:"large"},reply:{label:"Add Reply",macros:["A_REPLY"],size:"large"},poll:{label:"New Poll",macros:["A_POLL"],size:"large"},closed:{label:"Closed",macros:["A_LOCKED_B","A_POLLONLY_B"],size:"large"},fastReply:{label:"Fast Reply",macros:["T_QREPLY"],size:"large"},topicOptions:{label:"Topic Options",macros:["T_OPTS"],size:"large"},addEvent:{label:"Add Event",macros:["CAL_NEWEVENT"],size:"large"},quote:{label:"Quote",macros:["P_QUOTE"],size:"small"},edit:{label:"Edit",macros:["P_EDIT"],size:"small"},delete:{label:"Delete",macros:["P_DELETE"],size:"small"},report:{label:"Report",macros:["P_REPORT"],size:"small"},pm:{label:"PM",macros:["P_MSG"],size:"small"},email:{label:"Email",macros:["P_EMAIL"],size:"small"},website:{label:"Website",macros:["P_WEBSITE"],size:"small"},card:{label:"Card",macros:["ADDRESS_CARD"],size:"small"}},Ri=Object.keys(Zo),Nl={words:"Words",emoji:"Emoji",both:"Emoji and words"},$p=30;function _i(e){return e.length>=1&&e.length<=12&&!/[<>"'&\\`\s]/.test(e)}var en={portrait:"Portrait",name:"Character name",alias:"Writer's alias",group:"Member group",fields:"Character facts",stats:"Post count",date:"Post date",links:"Links",about:"About",history:"History",writer:"The writer (OOC)",allposts:"All posts link",fact:"Your own fact",link:"Your own link",image:"Header image",boardname:"Board name",tagline:"Tagline",text:"Your own words",quicklinks:"Board links",search:"Search bar",toggle:"Light and dark switch",divider:"Ornament divider",shaperect:"Box shape",shapecircle:"Circle shape",shapeline:"Line",shapecustom:"Your own shape",ornline:"Ornament line",orncenter:"Ornament centerpiece",ornmark:"Ornament mark",orncorner:"Ornament corner",cattitle:"Category name",staff:"Staff team",heading:"Heading",home:"Home link",active:"Active topics link",newposts:"New posts link",members:"Member list link",statslink:"Stats link",help:"Help link",searchlink:"Search page link",account:"Account menu",settings:"Settings link",messages:"Messages link",admincp:"Admin CP link",modcp:"Mod CP link",switcher:"Account switcher",logout:"Log out link",login:"Log in link",register:"Register link",forumtitle:"Forum name",forumimage:"Forum image",namepanel:"Name panel",description:"Forum description",subforums:"Subforums",forumstats:"Topic and reply counts",lastpost:"Last post",lastavatar:"Last poster's picture",lasttopic:"Last post's topic",lastby:"Last poster's name",lastdate:"Last post's date",leader:"Dotted leader line",topictitle:"Topic title",prefix:"Prefix",newmark:"New posts mark",modbox:"Moderator checkbox",pages:"Page links",topicdesc:"Topic description",starter:"Started by",topicstats:"Reply and view counts",replies:"Reply count",views:"View count",statstitle:"Stats title",activity:"Activity box",statlinks:"Stats links",totalposts:"Total posts",totaltopics:"Total topics",totalmembers:"Total members",onlinecount:"Online now count",recordonline:"Most online record",onlinelist:"Who is online",onlinetoday:"Online today",birthdays:"Birthdays",newest:"Newest member",listlinks:"Online list links",stafflink:"Staff list link",report:"Report link",delete:"Delete button",edit:"Edit button",quote:"Quote button",quoteline:"Quote under the name",status:"Online status",pm:"Message link",filetab:"File tab (group and number)",listtitle:"Forum title",activeusers:"Who is reading",sort:"Sort options",mltitle:"Directory title",mlsearch:"Search form",pagestop:"Page links (top)",pagesbottom:"Page links (bottom)",welcome:"Welcome and picture",hits:"Visit count",subtitle:"Subforums heading",entrytab:"Entry number tab",iclabel:"In character label",ooclabel:"Out of character label",accountfacts:"Played by, joined and last active",oocnotes:"Out of character notes",linked:"Linked accounts",starteravatar:"Topic starter's picture",startername:"Topic starter's name",startdate:"Date the topic started",topiccount:"Topic count",forumposts:"Post count (forum)",viewing:"Who is viewing count",playedby:"Played by",joined:"Joined date",lastactive:"Last active",myavatar:"Your picture (menu)",myname:"Welcome with your name"},Xo={lastpost:["lastavatar","lasttopic","lastby","lastdate"],starter:["starteravatar","startername","startdate"],forumstats:["topiccount","forumposts","viewing"],accountfacts:["playedby","joined","lastactive"],welcome:["myavatar","myname"],activity:["totalposts","totaltopics","totalmembers","newest"]},Mr={shaperect:"sh-rect",shapecircle:"sh-circle",shapeline:"sh-line",shapecustom:"sh-custom"},Ko={ornline:"orn-line",orncenter:"orn-center",ornmark:"orn-mark",orncorner:"orn-corner"},ko=["botanical","celestial","deco","minimal"],Pi={botanical:"Botanical",celestial:"Celestial",deco:"Art Deco",minimal:"Minimal line"},Ii=999999,Lp={divider:"hd-divider"},kn=["fact","link","text"],Ap={pill:"Pill",box:"Box",line:"Plain line"},Mp={pill:"Pill",button:"Button",text:"Plain text link"},e1=40,Tp=999;function Rs(e){return e.length<=300&&/^(https:\/\/|\/|index\.php|\?)/.test(e)&&!/["'<>\s\\`]/.test(e)}var zi=400;function _s(e){return e.trim().length>0&&e.length<=zi&&!/[<>]/.test(e)}function Sn(e){return e.trim().length>0&&e.length<=e1&&!/[<>]/.test(e)}var Ht=24,Op=5;var Rp=["blur","field","image","color","gradient","group"],_p={post:"Behind the portrait on posts",profile:"Behind the portrait on profiles",header:"Behind the header"},Pp={blur:"The portrait again, blurred",field:"A picture from each character's profile",image:"One picture for everyone",color:"A color",gradient:"A gradient",group:"The member's group color"},Ip={post:{section:"postRow",parts:["postRow.icon","postRow.jcink","postRow.side","postRow.top"]},profile:{section:"profile",parts:["profile.application","profile.cover","profile.jcink","profile.single","profile.split","profile.tabbed"]},header:{section:"header",parts:["header.arch","header.custom","header.foundation","header.jcink","header.hero","header.overlay","header.slim","header.split","header.tiny","header.words"]}},zp=["image","color","gradient"],oo=24,fn=10,Np=99,Ze=400,Fl=8,Ps=64,t1=["navigation.foundation","navigation.jcink","navigation.none","navigation.centered","navigation.tworows","navigation.ribbons","navigation.dropdown","navigation.tabbed","navigation.sidebar","navigation.rail"],Ni=(e,t)=>e==="header"||e==="navigation"&&t1.includes(t),Fi={post:"Post text and signature",miniprofile:"Mini profile",boardmenu:"Board menu",moremenu:"More menu",tabs:"Tabs",closebutton:"Close button",guestbuttons:"Guest buttons",switchspot:"Account switcher",statsspot:"Stats"},jt=48,So=Fl,Tr=Ze,Is=60,Or=1280;var n1=280,Fp=e=>e===jt?Or:n1,Bp=-1,Dp=6,Bi=400,Cn=["start","center","end"];var Bl=/^[\w.-]+(~\d{1,2})?(\/[\w-]+)?@\d+(\.\d+)*$/;var gn={text:{label:"Text",css:"var(--color-text)"},textMuted:{label:"Quiet text",css:"var(--color-text-light)"},accent:{label:"Accent",css:"var(--color-primary)"},onAccent:{label:"Text on accent",css:"var(--color-on-primary)"},link:{label:"Links",css:"var(--color-link)"},background:{label:"Page background",css:"var(--color-bg)"},surface:{label:"Panels",css:"var(--color-white)"},surfaceAlt:{label:"Boxes",css:"var(--color-accent)"},card:{label:"Cards",css:"var(--color-card-bg)"},border:{label:"Borders",css:"var(--color-border)"},borderStrong:{label:"Strong lines",css:"var(--color-border-dark)"},transparent:{label:"See-through",css:"transparent"}},Hp={none:"As written",upper:"CAPITALS",lower:"lower case",title:"Each Word Capped",small:"Small capitals"},jp={left:"Left",center:"Center",right:"Right",justify:"Both edges"},Dl={solid:"Solid",dashed:"Dashed",dotted:"Dotted",double:"Double",groove:"Grooved",ridge:"Ridged",inset:"Pressed in",outset:"Raised",none:"No border"},Vp={soft:"Soft",glow:"Glow",offset:"Offset in the accent color",lift:"Lifted"},Wp=4,Up={wave:"Waves",scallop:"Scallops",zigzag:"Zigzag",torn:"Torn paper",steps:"Notches",drip:"Drips"},Gp={bottom:"Bottom",top:"Top",both:"Top and bottom"},Hl=[4,48],Zp={dots:"Dots",lines:"Fine lines",stripes:"Wide stripes",grid:"Grid",crosshatch:"Crosshatch",grain:"Paper grain"};var Rr=[12,120],Xp={square:"Square",portrait:"Tall (3 by 4)",tall:"Taller (2 by 3)",landscape:"Wide (4 by 3)",wide:"Wider (16 by 9)",banner:"Banner (3 by 1)",circle:"Circle",free:"Its own shape"},so=[24,1200],Kp={top:"Top",center:"Middle",bottom:"Bottom",left:"Left",right:"Right"},jl=80,qp=20,Yp=4,Jp=3,Qp=80,_r=2e3,eu={cover:"Fill the box",contain:"Show it whole",auto:"Its own size"},tu={none:"Once",both:"Tiled",x:"Across",y:"Down"},nu={blur:{label:"Blur",min:0,max:20,unit:"px"},backdropBlur:{label:"Blur behind it",min:0,max:30,unit:"px"},rotate:{label:"Tilt",min:-180,max:180,unit:"\xB0"},brightness:{label:"Brightness",min:50,max:150,unit:"%"},contrast:{label:"Contrast",min:50,max:150,unit:"%"},saturate:{label:"Color strength",min:0,max:200,unit:"%"},grayscale:{label:"Gray",min:0,max:100,unit:"%"},sepia:{label:"Sepia",min:0,max:100,unit:"%"}},Vl=15;function Wl(e){return e.length<=500&&/^https:\/\/[^\s]+$/.test(e)&&!/["'<>\\`()]/.test(e)}var Ul=200;var qo={cols:12,gapX:8,gapY:6,place:{}};function Hi(e){return e.fine?{gapY:0,rowMin:Fl,fine:!0}:{gapY:e.gapY,rowMin:e.rowMin}}var Di=(e,t,n,o)=>{let s=Math.round(Number(e));return Number.isFinite(s)?Math.max(t,Math.min(n,s)):o},ou=e=>Cn.includes(e)?e:void 0;function ji(e,t){if(!e)return null;let n=Di(e.c,1,t,0);if(!n)return null;let o={c:n,w:Di(e.w,1,t-n+1,1),r:Di(e.r,1,Ze,1),h:Di(e.h,1,Ze,1)},s=ou(e.x),r=ou(e.y);return s&&(o.x=s),r&&(o.y=r),o}var Yo=(e,t)=>e.c<t.c+t.w&&t.c<e.c+e.w&&e.r<t.r+t.h&&t.r<e.r+e.h,Pr=e=>e.reduce((t,n)=>Math.max(t,n.r+n.h-1),0);function Jo(e){if(!e)return{attrs:"",style:""};let t=e.order!==void 0&&Number.isInteger(e.order)?Math.max(0,Math.min(99,e.order)):void 0;return{attrs:`${e.hide?'data-mw-phone="hide"':""}${t!==void 0?`${e.hide?" ":""}data-mw-po`:""}`,style:t!==void 0?`--mw-po:${t}`:""}}var ru=`/* Phone rules: pieces hidden on phones, and the phone order. */
@media (max-width: 600px), (max-device-width: 600px) {
  [data-mw-phone~="hide"] {
    display: none !important;
  }

  [data-mw-po] {
    order: var(--mw-po);
  }
}
`;function iu(e){return Object.values(e.layout?.boxes??{}).some(t=>t.pieces.some(n=>n.phone&&!n.hidden))}var su=(e,t,n)=>e&&t?`${e}${n}${t}`:e||t;function Vi(e){let t=Jo(e.phone);if(!e.cell)return t;let n=r1(e.cell,e.layer);return{attrs:su(n.attrs,t.attrs," "),style:su(n.style,t.style,";")}}function Wi(e,t,n=!1){let o=`--mw-cols:${e.cols};--mw-rows:${e.rows};--mw-gx:${e.gapX}px;--mw-gy:${e.gapY}px;--mw-rmin:${e.rowMin}px${s1(e)}`;return`<div class="mw-grid${e.fill?" mw-grid-fill":""}${n?" mw-grid-plain":""}"${t?` data-mw-grid="${t}"`:""} style="${o}">`}var o1=40;function s1(e){if(e.fill||e.fine)return"";let t=Pr(e.cells),n=new Set;for(let r of e.cells)for(let i=r.r;i<r.r+r.h;i++)n.add(i);let o=[],s=!1;for(let r=1;r<=t;r++)n.has(r)?o.push("minmax(var(--mw-rmin, 0px), auto)"):(o.push(`${Math.max(o1,e.rowMin)}px`),s=!0);return s?`;--mw-trows:${o.join(" ")}`:""}function r1(e,t=0){return{attrs:`data-mw-cell${e.x?` data-mw-x="${e.x}"`:""}${e.y?` data-mw-y="${e.y}"`:""}`,style:`--mw-c:${e.c};--mw-w:${e.w};--mw-r:${e.r};--mw-h:${e.h}${t?`;z-index:${Math.round(t)}`:""}`}}function Gl(e,t,n=12){let o={};if(t==="column")e.forEach((r,i)=>o[r]={c:1,w:n,r:i+1,h:1});else for(let r=0,i=1;r<e.length;r+=n,i++){let l=e.slice(r,r+n),a=Math.floor(n/l.length),c=1;l.forEach((p,d)=>{let u=d===l.length-1?n-c+1:a;o[p]={c,w:u,r:i,h:1},c+=u})}let s=Object.values(o).reduce((r,i)=>Math.max(r,i.r+i.h-1),1);return{cols:n,rows:s,cells:o}}function Ui(e,t,n,o=[]){let s=e[t];return s?s.fits.includes(n):o.includes(n)}var mt="main",au=e=>`${e}/${mt}`;var zs=e=>!!e&&/^(?:main|top|c[123]|bottom|mini)$/.test(e);var Zl=(e,t)=>!t||!e.who||e.who===t,ro=(e,t)=>!e.who||!t.who||e.who===t.who,ot=e=>e.cols??jt,io=e=>/image|portrait|avatar|picture|photo/.test(e.replace(/~\d+$/,"")),Qo={myavatar:{w:2,ratio:1}},Xl=["plate","namepanel","blocks","head","foot","id"],i1=e=>typeof e.entry=="string"?e.entry:e.entry.kind,ke=e=>Xl.includes(i1(e));var lu=["boardname","tagline","text","link","fact","quicklinks","staff","myname"],Rt=e=>e.layer??(ke(e)?Bp:0);function $t(e,t=jt){let n=Math.max(1,Math.min(t,Math.round(e.w))),o=Math.max(1,Math.min(Tr,Math.round(e.h))),s=Math.max(0,Math.min(t-n,Math.round(e.x))),r=Math.max(0,Math.min(Tr-o,Math.round(e.y)));return{x:s,y:r,w:n,h:o}}var cu=(e,t)=>e.x<t.x+t.w&&t.x<e.x+e.w,Kl=(e,t)=>e.x>=t.x&&e.y>=t.y&&e.x+e.w<=t.x+t.w&&e.y+e.h<=t.y+t.h,Vt=e=>e.y+e.h;function Co(e,t){let n=e.pieces.find(o=>o.id===t);return!n||!ke(n)?[]:e.pieces.filter(o=>o.id!==t&&!o.hidden&&Kl(o.frame,n.frame)).map(o=>o.id)}function ql(e,t,n){let o=e.find(p=>p.id===t);if(!o)return e;let s=Vt(o.frame)-Vt(n);if(s<=0)return e;let r=e.map(p=>({...p,frame:{...p.frame}})),i=new Map(e.map(p=>[p.id,p.frame])),l=new Set([t]),a=[{...n,x:o.frame.x,w:o.frame.w}],c=p=>{l.add(p.id),a.push(i.get(p.id)),p.frame.y+=s};for(;a.length;){let p=a.shift();for(let d of r){if(l.has(d.id)||d.hidden||!ro(d,o))continue;let u=i.get(d.id);if(!(u.y<Vt(p)||!cu(u,p))&&(c(d),ke(d)))for(let h of Co({pieces:e},d.id)){let f=r.find(m=>m.id===h);l.has(h)||c(f)}}}return r}function du(e,t){let n=e.map(i=>({...i,frame:{...i.frame}})),o=new Set(n.filter(ke).flatMap(i=>[i.id,...Co({pieces:n},i.id)])),s=(i,l)=>n.some(a=>a!==l&&!a.hidden&&ro(a,l)&&a.frame.x<i.x+i.w&&i.x<a.frame.x+a.frame.w&&a.frame.y<i.y+i.h&&i.y<a.frame.y+a.frame.h),r=n.filter(i=>!i.hidden&&!o.has(i.id)&&ro(i,t)&&i.frame.y>=Vt(t.frame)&&cu(i.frame,t.frame)).sort((i,l)=>i.frame.y-l.frame.y||i.frame.x-l.frame.x);for(let i of r){let l=0;for(let a=1;a<=t.frame.h&&i.frame.y-a>=0&&!s({...i.frame,y:i.frame.y-a},i);a++)l=a;i.frame.y-=l}return n}function pu(e){return e.map((t,n)=>({p:t,i:n})).sort((t,n)=>Rt(t.p)-Rt(n.p)||Number(ke(n.p))-Number(ke(t.p))||t.i-n.i).map(t=>t.p)}function In(e){let t=e.pieces.filter(a=>!a.hidden),n=(a,c)=>a.frame.y-c.frame.y||a.frame.x-c.frame.x,o=new Map,s=t.filter(ke).sort((a,c)=>c.frame.w*c.frame.h-a.frame.w*a.frame.h);for(let a of s)for(let c of Co(e,a.id))o.set(c,a.id);let r=[],i=a=>{r.push(a.id);for(let c of t.filter(p=>o.get(p.id)===a.id).sort(n))i(c)};for(let a of t.filter(c=>!o.has(c.id)).sort(n))i(a);let l=new Map(t.map(a=>[a.id,a.phone?.order]));return[...l.values()].some(a=>a!==void 0)?r.map((a,c)=>({id:a,k:l.get(a)??c,i:c})).sort((a,c)=>a.k-c.k||a.i-c.i).map(a=>a.id):r}function Ir(e,t){let n=Math.max(0,...e.pieces.filter(o=>!o.hidden&&Zl(o,t)).map(o=>Vt(o.frame)));return Math.max(n,e.height??0)}function zr(e,t){return ke(e)?Math.max(-fn,Math.min(-1,t)):Math.max(0,Math.min(fn,t))}var Ns=jt;var rn=["c1","c2","c3"],Wt=["top","c1","c2","c3","bottom","mini"],Nn={top:"Top bar",c1:"First column",c2:"Second column",c3:"Third column",bottom:"Bottom bar",mini:"Mini profile"},uu=12,Fn=(e,t)=>t==="mini"?"mini_profile":e,Eo=(e,t)=>e==="mini"==(t==="mini"),zn=8,Yl={postRow:"post_row",profile:"profile",index:"forum_row",topicList:"topic_row",memberList:"memberlist_row",boardStats:"board_stats"},a1=["postRow.foundation","postRow.side","postRow.top","postRow.editorial","postRow.dossier","postRow.icon","profile.single","profile.split","profile.cover","profile.dossier","profile.foundation","profile.tabbed","profile.application","index.foundation","index.cards","index.contents","index.feature","index.grid","index.rows","topicList.cards","topicList.compact","topicList.foundation","topicList.timeline","memberList.foundation","memberList.playbill","memberList.portraits","boardStats.gazette","boardStats.medallions","boardStats.strip","boardStats.widget","boardStats.foundation"],Fs=e=>a1.includes(e),hu=e=>Wt.includes(e),mu=(e,t)=>`${e}/${t}`,l1=["post","miniprofile","fields","about","history","writer","oocnotes","accountfacts","description","subforums","onlinelist","onlinetoday","birthdays"],c1=e=>typeof e.entry=="string"?e.entry:e.entry.kind,Bn=e=>l1.includes(c1(e));function Dn(e,t){return Wt.filter(n=>!!e?.[mu(t,n)])}function Gi(e,t){return rn.flatMap(n=>{let o=e?.[mu(t,n)];return o?[ot(o)]:[]})}function Jl(e,t,n){if(t<0||t>=e.length-1)return e;let o=e[t],s=e[t+1],r=Math.max(zn-o,Math.min(s-zn,Math.round(n))),i=[...e];return i[t]=o+r,i[t+1]=s-r,i}function fu(e,t){return{...e,cols:t,pieces:e.pieces.map(n=>({...n,frame:$t(n.frame,t)}))}}var d1=e=>[e.y,Vt(e)-1];function Ql(e,t,n,o=!1){let s={...n},r=!1,i=e.pieces.find(l=>l.id===t);for(let l=0;l<20;l++){let a=e.pieces.find(c=>{if(c.id===t||c.hidden||!Bn(c)||i&&!ro(i,c))return!1;let p=s.x<c.frame.x+c.frame.w&&c.frame.x<s.x+s.w,[d,u]=d1(c.frame);return s.y<=u&&d<Vt(s)&&(p||o)});if(!a)break;s={...s,y:Vt(a.frame)},r=!0}return{frame:s,moved:r}}function gu(e,t,n){let o=new Set(e.pieces.filter(l=>!l.hidden&&Bn(l)).map(l=>Vt(l.frame)));if(!o.size)return;let s=[],r=0,i=()=>{r&&s.push(r===1?`${n}px`:`repeat(${r}, ${n}px)`),r=0};for(let l=1;l<=t;l++)o.has(l)?(i(),s.push(`minmax(${n}px, auto)`)):r++;return i(),s.join(" ")}var Zi=/^[a-z][a-z0-9-]{0,31}$/,Ds=/^c\d+$/,p1=19,En=/^([a-z][a-z0-9-]{0,31})~([2-9]|1[0-9])$/,u1=e=>En.exec(e)?.[1]??e,Xi=/^[\w.-]+(?:\/[\w-]+)?(?:~\d{1,2})?@\d{1,3}(?:\.\d{1,3}){0,15}$/,$e=e=>e.startsWith("el:")&&Xi.test(e.slice(3)),es="el",Ut=(e,t)=>`slot:${e}/${t}`;var Hn=e=>e.pieces.filter(t=>!t.hidden),$n=e=>e.pieces.filter(t=>t.hidden),h1=e=>e.pieces.some(t=>t.hidden)?{...e,pieces:Hn(e)}:e,pt=e=>typeof e=="string"?e:e.kind,Ge=e=>typeof e=="string",m1=e=>kn.includes(e),bn=(e,t)=>t.block??e.blocks[pt(t.entry)];function Fr(e,t,n){let o=pt(n.entry),s=bn(t,n);if(!s)return`does not take "${o}"`;if(!e.scope)return t.kinds.includes(o)&&!n.block?null:`does not take "${o}"`;let r=e.scope[s];return r?r.kind!==o?`block "${s}" is not a ${o}`:Ui(e.scope,s,t.template)?null:`"${o}" cannot go in ${t.template}`:`has no block "${s}"`}function jn(e,t){return t==="wrapper"&&(e==="header"||e==="navigation")?"wrapper":`${e}:${t}`}var $o=(e,t)=>e.r-t.r||e.c-t.c,f1=e=>e.reduce((t,n)=>Math.max(t,n.r+n.h-1),0);function Bs(e){let t={cols:e.cols,gapX:e.gapX??12,gapY:e.gapY??8,rowMin:e.rowMin??0};return e.rows&&(t.rows=e.rows),t}function Ki(e,t,n,o=s=>s.cell){let s=[],r=[];e.forEach((i,l)=>{let a=o(i,l),c=ji(a!==void 0?a:n[pt(i.entry)],t);c&&!s.some(p=>Yo(p.cell,c))?s.push({...i,cell:c}):r.push(i)});for(let i of r){let l=f1(s.map(a=>a.cell))+1;l>Ze||s.push({...i,cell:{c:1,w:t,r:l,h:1}})}return s.sort((i,l)=>$o(i.cell,l.cell))}function Br(e,t){let n=Hn(e).map(({cell:d,layer:u,...h})=>h),o=$n(e).map(({cell:d,layer:u,...h})=>h);if(t.grid)return{pieces:[...Ki(n,t.grid.cols,t.grid.place,()=>{}),...o],grid:Bs(t.grid)};let s=t.layout??Gl(t.default,t.axis),r=n.filter(d=>Ge(d.entry)).map(d=>d.id),i=t.default.filter(d=>r.includes(d)),a=r.every((d,u)=>d===i[u]&&s.cells[d])?s:Gl(n.map(d=>d.id),t.axis,s.cols),c=n.reduce((d,u)=>a.cells[u.id]?Math.max(d,a.cells[u.id].r+a.cells[u.id].h-1):d,0),p=n.map(d=>({...d,cell:{...a.cells[d.id]??{c:1,w:s.cols,r:++c,h:1}}}));return p.sort((d,u)=>$o(d.cell,u.cell)),{pieces:[...p,...o],grid:{...Bs(qo),cols:s.cols}}}function Vn(e){let t=e.default.map(n=>({id:n,entry:n}));return e.grid?{pieces:Ki(t,e.grid.cols,e.grid.place,()=>{}),grid:Bs(e.grid)}:{pieces:t}}function an(e,t,n,o){let s=e.parts[t];return(s&&e.layout?.boxes[Ut(s.part,o)])??Vn(n)}function g1(e,t){let n=e.parts[t],o={};if(!n)return o;let s=`slot:${n.part}/`;for(let[r,i]of Object.entries(e.layout?.boxes??{}))r.startsWith(s)&&(o[r.slice(s.length)]=i);return o}function Hs(e,t){let n=e.parts[t],o=Object.fromEntries(Object.entries(g1(e,t)).map(([a,c])=>[a,h1(c)])),s=e.layout?.canvases?.[`${n.part}/main`],r=Object.keys(o).length?{...n,slots:o}:n,i=Object.fromEntries(Wt.flatMap(a=>{let c=e.layout?.canvases?.[`${n.part}/${a}`];return c?[[a,c]]:[]})),l=Object.keys(i).length?{...r,zones:i}:r;return s?{...l,canvas:s}:l}function Nr(e,t,n){if(n){e.layout??={boxes:{}},e.layout.boxes[t]=n;return}e.layout&&(delete e.layout.boxes[t],qi(e.layout)&&delete e.layout)}var qi=e=>!Object.keys(e.boxes).length&&!e.page&&!Object.keys(e.canvases??{}).length;function Yi(e){let t=new Set(Object.values(e.parts).map(s=>s?.part)),n=s=>{let r=/^([\w-]+\.[\w-]+)\//.exec(s)?.[1];return!!r&&!t.has(r)};for(let s of Object.keys(e.layout?.boxes??{})){let r=/^slot:([^/]+)\//.exec(s);if(r&&!t.has(r[1])||s.startsWith("el:")&&n(s.slice(3))){Nr(e,s,null);continue}let i=e.layout.boxes[s];i.pieces.some(l=>$e(l.id)&&n(l.id.slice(3)))&&Nr(e,s,{...i,pieces:i.pieces.filter(l=>!($e(l.id)&&n(l.id.slice(3))))})}let o=e.layout?.canvases;if(o){for(let s of Object.keys(o))t.has(s.slice(0,s.lastIndexOf("/")))||delete o[s];Object.keys(o).length||delete e.layout.canvases,qi(e.layout)&&delete e.layout}}function wn(e,t){let n=Go(e.layout?.page),o=e.parts.header?.part,s=o?t.parts[o]:void 0;if(!n.length||!o||!s||n.every(i=>s.slots[xo(i)]))return t;let r={...s.slots};for(let i of n)r[xo(i)]={...Ti,kinds:[],blocks:{},default:[]};return{...t,parts:{...t.parts,[o]:{...s,slots:r}}}}function Gt(e,t){let n=wn(e,t),o=new Map;for(let s of et){let r=e.parts[s],i=r&&n.parts[r.part];if(!(!r||!i))for(let[l,a]of Object.entries(i.slots)){let c=jn(s,a.template),p=o.get(c)??[];p.push({section:s,slot:l,def:a,arrangement:an(e,s,a,l)}),o.set(c,p)}}return o}function b1(e){let t=new Map;for(let n of e)for(let o of n.def.default)t.set(o,(t.get(o)??0)+1);return t}function Ji(e){let t=0;for(let n of e){let o=/^c(\d+)$/.exec(n.id);o&&(t=Math.max(t,Number(o[1])))}return`c${t+1}`}function Qi(e,t){let n=new Set(e.map(o=>o.id));if(!n.has(t))return t;for(let o=2;o<=p1;o++)if(!n.has(`${t}~${o}`))return`${t}~${o}`;return null}var js=e=>e.flatMap(t=>t.arrangement.pieces),w1=e=>e==="post_row"||e==="mini_profile"?["post_row","mini_profile"]:[e],ea=(e,t)=>e.elements?.[t.replace(/~\d{1,2}@/,"@")];function v1(e,t,n){let o=n.split("@")[0],s=o.replace(/~\d{1,2}$/,""),r=/~(\d{1,2})$/.exec(o)?.[1];for(let[,i]of Gt(e,t))for(let{def:l,arrangement:a}of i)for(let c of a.pieces)if(bn(l,c)===s&&(r?c.id.endsWith(`~${r}`):!En.test(c.id)))return l.template;return null}function Dr(e,t,n,o,s,r){let i=ea(t,n);if(!i)return`has no element ${n}`;if(!i.movable)return"stays where it is";if(!i.fits.includes(r.template))return`cannot go in ${r.template}`;let l=i.home??v1(e,t,n);return l&&!w1(l).includes(r.template)?`stays in ${l}`:i.inner?.includes(`${o}/${s}`)||i.home===null&&i.inner?.includes(s)?"cannot move inside itself":i.stay&&!i.stay.includes(`${o}/${s}`)?"is read by a script where it is":null}function Hr(e,t){for(let[n,o]of Object.entries(e.layout?.boxes??{})){let s=o.pieces.find(r=>r.id===`el:${t}`);if(s)return{key:n,piece:s}}return null}function ta(e,t,n){let o=wn(e,t),s=[],r=new Map;for(let a of et){let c=e.parts[a];if(!c)continue;let p=o.parts[c.part];if(!p){s.push(`${a}: unknown part ${c.part}`);continue}p.section!==a&&s.push(`${a}: ${c.part} is a ${p.section} part`),r.set(c.part,a)}for(let a of Object.keys(e.layout?.boxes??{})){if(a.startsWith("el:")){$e(a)||s.push(`unknown box "${a}"`);continue}let c=/^slot:([^/]+)\/([\w-]+)$/.exec(a);c?r.has(c[1])?o.parts[c[1]]?.slots[c[2]]||s.push(`${c[1]} has no slot "${c[2]}"`):s.push(`box "${a}": ${c[1]} is not picked`):s.push(`unknown box "${a}"`)}for(let[a,c]of Gt(e,o)){if(n&&!n.has(a))continue;let{kept:p}=ec(e,c);s.push(...y1(a,p,o,c))}let i=new Set;for(let[a,c]of Object.entries(e.layout?.boxes??{})){let p=/^slot:([^/]+)\/([\w-]+)$/.exec(a);for(let d of c.pieces){if(!$e(d.id))continue;i.has(d.id)&&s.push(`"${d.id}" sits in two boxes`),i.add(d.id);let u=p?o.parts[p[1]]?.slots[p[2]]:void 0;if(p&&u&&o.elements){let h=Dr(e,o,d.id.slice(3),p[1],p[2],u);h&&s.push(`${a}: ${d.id} ${h}`)}!p&&!d.hidden&&s.push(`${a}: elements only rest hidden here`)}}for(let[a,c]of Object.entries(e.layout?.canvases??{}))for(let p of c.pieces)$e(p.id)&&(i.has(p.id)&&s.push(`"${p.id}" sits in two boxes`),i.add(p.id),o.elements&&!o.elements[p.id.slice(3).replace(/~\d{1,2}@/,"@")]&&s.push(`canvas ${a}: ${p.id} is no element`));let l=e.layout?.page;return l&&s.push(...Lr(l,ts(e,o))),s}function ts(e,t){let n=e.parts.navigation;return n&&t.parts[n.part]?.options?.includes("side")?"side":"bar"}function bu(e,t){let n=e.layout?.page;if(!n||!Lr(n,ts(e,t)).length)return;let o=e.parts.navigation?.modifiers??{};n.regions=Mi(ts(e,t),{place:o.place,side:o.side}).regions}function ec(e,t){let n=l=>e.layout?.canvases?.[`${e.parts[l]?.part}/main`],o=l=>Wt.flatMap(a=>e.layout?.canvases?.[`${e.parts[l]?.part}/${a}`]??[]),s=l=>!!Yl[l.section]&&Wt.some(a=>!!e.layout?.canvases?.[`${e.parts[l.section]?.part}/${a}`]&&Fn(Yl[l.section],a)===l.def.template),r=l=>s(l)||!!n(l.section)&&l.def.template==="wrapper"&&!/^box-/.test(l.slot)&&!l.def.page&&!l.def.list,i=[...new Set(t.filter(r).map(l=>l.section))];return{kept:t.filter(l=>!r(l)),drawn:i.flatMap(l=>[...n(l)?.pieces??[],...o(l).flatMap(a=>a.pieces)].map(a=>a.id))}}function y1(e,t,n,o=t){let s=[],r=b1(o),i=new Map,l=new Set;for(let{section:a,slot:c,def:p,arrangement:d}of t){let u=`${a}/${c}`,h=d.pieces;h.length>Ht&&s.push(`${u}: more than ${Ht} pieces`);let f=new Set;for(let m of h){let b=pt(m.entry);if($e(m.id)||b===es){(!$e(m.id)||b!==es)&&s.push(`${u}: element piece "${m.id}" is malformed`),f.has(m.id)&&s.push(`${u}: id "${m.id}" is used twice`),f.add(m.id);continue}let w=Fr(n,p,m);w&&s.push(`${u}: ${w}`),m.block&&m.block===p.blocks[b]&&s.push(`${u}: "${m.id}" names the block it has anyway`),Ge(m.entry)?(m1(b)&&s.push(`${u}: "${b}" needs its settings`),(u1(m.id)!==b||!(Zi.test(m.id)||En.test(m.id)))&&s.push(`${u}: piece "${b}" has id "${m.id}"`),m.id!==b&&n.scope?.[bn(p,m)??""]?.copyable===!1&&s.push(`${u}: "${b}" cannot be copied`),i.set(m.id,(i.get(m.id)??0)+1)):(Ds.test(m.id)||s.push(`${u}: buyer-made piece has id "${m.id}"`),l.has(m.id)&&s.push(`${e}: id "${m.id}" is used twice`),l.add(m.id),m.settings&&s.push(`${u}: "${m.id}" takes no settings`)),f.has(m.id)&&s.push(`${u}: id "${m.id}" is used twice`),f.add(m.id)}for(let m of d.pieces){let b=m.phone;b&&(!b.hide&&b.order===void 0&&s.push(`${u}: "${m.id}" has an empty phone rule`),b.order!==void 0&&!(Number.isInteger(b.order)&&b.order>=0&&b.order<=Np)&&s.push(`${u}: "${m.id}" has phone order ${b.order}`))}if(d.grid){let m=d.grid;m.cols>=1&&m.cols<=oo||s.push(`${u}: ${m.cols} columns`),m.rows!==void 0&&!(m.rows>=1&&m.rows<=Ze)&&s.push(`${u}: ${m.rows} rows`),m.gapX>=0&&m.gapX<=Ps&&m.gapY>=0&&m.gapY<=Ps||s.push(`${u}: gaps out of range`),m.rowMin>=0&&m.rowMin<=Bi||s.push(`${u}: row height out of range`),d.lined&&s.push(`${u}: a grid cannot be lined up`);let b=Hn(d);b.forEach((y,g)=>{let v=y.cell;if(!v)return s.push(`${u}: "${y.id}" has no cell`);(v.c<1||v.w<1||v.c+v.w-1>m.cols||v.r<1||v.h<1||v.r+v.h-1>Ze)&&s.push(`${u}: "${y.id}" sits outside the grid`);let x=b[g-1]?.cell;x&&$o(x,v)>0&&s.push(`${u}: pieces are not in reading order`)});for(let y of $n(d)){let g=y.cell;g&&(g.c<1||g.w<1||g.c+g.w-1>m.cols||g.r<1||g.h<1||g.r+g.h-1>Ze)&&s.push(`${u}: "${y.id}" sits outside the grid`)}for(let y of d.pieces)y.layer!==void 0&&!(Number.isInteger(y.layer)&&Math.abs(y.layer)<=fn)&&s.push(`${u}: "${y.id}" has layer ${y.layer}`);let w=d.pieces.findIndex(y=>y.hidden);w>=0&&d.pieces.slice(w).some(y=>!y.hidden)&&s.push(`${u}: hidden pieces come last`)}else{for(let m of d.pieces)m.cell&&s.push(`${u}: "${m.id}" has a cell in a flow spot`);for(let m of d.pieces)m.layer!==void 0&&s.push(`${u}: "${m.id}" has a layer in a flow spot`)}}for(let[a,c]of i)c>Math.max(1,r.get(a)??0)&&s.push(`${e}: "${a}" shows ${c} times`);return s}var Lo=class extends Error{},wu=(e,t)=>ts(e,t);function na(e,t){if(e.layout?.page)return e.layout.page;let n=e.parts.navigation?.modifiers??{};return Mi(wu(e,t),{place:n.place,side:n.side})}var x1=(e,t)=>JSON.stringify(e)===JSON.stringify(t);function k1(e,t,n){n.sizes&&!Object.keys(n.sizes).length&&delete n.sizes,n.sideWidth&&!Object.keys(n.sideWidth).length&&delete n.sideWidth;let{page:o,...s}=e.layout??{boxes:{}},r={...e,layout:s};if(!n.sizes&&!n.sideWidth&&x1(n.regions,na(r,t).regions)){e.layout&&(delete e.layout.page,Object.keys(e.layout.boxes).length||delete e.layout);return}e.layout??={boxes:{}},e.layout.page=n}function vu(e,t,n,o){let s=wu(e,n),r=structuredClone(na(e,n));switch(t.t){case"region":{if(!_l(t.container,s).includes(t.region))throw new Lo(`${Cr(t.container)} can't go in ${Os[t.region]}`);for(let a of mn)r.regions[a]=r.regions[a].filter(c=>c!==t.container);let l=r.regions[t.region];if(l.splice(Math.max(0,Math.min(t.index,l.length)),0,t.container),t.container==="navigation"&&s==="side"){let a=e.parts.navigation;a.modifiers={...a.modifiers,side:t.region}}o.push(`${Cr(t.container)} moved to ${Os[t.region]}`);break}case"size":{let l={...r.sizes??{}};t.size&&Object.keys(t.size).length?l[t.container]=t.size:delete l[t.container],r.sizes=l;break}case"addBox":{let l=op(r);if(!l)throw new Lo("A page holds 8 boxes at most");let a=r.regions[t.region];a.splice(Math.max(0,Math.min(t.index,a.length)),0,l),o.push(`A new box in ${Os[t.region]}`);break}case"removeBox":{if(!mn.some(p=>r.regions[p].includes(t.container)))throw new Lo("That box is not on the page");let l=e.parts.header?.part,a=l?Ut(l,xo(t.container)):"",c=e.layout?.boxes[a];if(c&&Hn(c).length)throw new Lo("Move its pieces out first");for(let p of mn)r.regions[p]=r.regions[p].filter(d=>d!==t.container);r.sizes&&delete r.sizes[t.container],c&&delete e.layout.boxes[a];break}case"sideWidth":{let l={...r.sideWidth??{}};t.px===null?delete l[t.side]:l[t.side]=Math.round(t.px),r.sideWidth=l;break}}let i=Lr(r,s);if(i.length)throw new Lo(i[0]);k1(e,n,r)}var yu=e=>e instanceof Lo;function oa(e){let t=/^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(e);if(!t)throw new Error(`Not a 6-digit hex color: ${e}`);return{r:parseInt(t[1],16),g:parseInt(t[2],16),b:parseInt(t[3],16)}}function Vs(e){let t=e/255;return t<=.04045?t/12.92:Math.pow((t+.055)/1.055,2.4)}function tc(e){let{r:t,g:n,b:o}=oa(e);return .2126*Vs(t)+.7152*Vs(n)+.0722*Vs(o)}function rt(e,t){let n=tc(e),o=tc(t),[s,r]=n>=o?[n,o]:[o,n];return(s+.05)/(r+.05)}function Ws(e){let{r:t,g:n,b:o}=oa(e),s=Vs(t),r=Vs(n),i=Vs(o),l=(s*.4124+r*.3576+i*.1805)/.95047,a=s*.2126+r*.7152+i*.0722,c=(s*.0193+r*.1192+i*.9505)/1.08883,p=f=>f>.008856?Math.cbrt(f):7.787*f+16/116,d=p(l),u=p(a),h=p(c);return{l:116*u-16,a:500*(d-u),b:200*(u-h)}}function xu({r:e,g:t,b:n}){let o=s=>Math.round(Math.max(0,Math.min(255,s))).toString(16).padStart(2,"0");return`#${o(e)}${o(t)}${o(n)}`}function Wn(e,t,n){let o=oa(e),s=oa(t);return xu({r:o.r+(s.r-o.r)*n,g:o.g+(s.g-o.g)*n,b:o.b+(s.b-o.b)*n})}function Us(e,t,n=4.5){let s=t.every(r=>tc(r)<.18)?"#ffffff":"#000000";for(let r=0;r<=100;r++){let i=Wn(e,s,r/100);if(t.every(l=>rt(i,l)>=n))return i}return s}function ns(e,t,n,o=4.5){for(let s=0;s<=100;s++){let r=Wn(e,n,s/100);if(t.every(i=>rt(r,i)>=o))return r}return null}function sa(e){let t=(e.l+16)/116,n=t+e.a/500,o=t-e.b/200,s=u=>u**3>.008856?u**3:(u-16/116)/7.787,r=s(n)*.95047,i=s(t),l=s(o)*1.08883,a=[r*3.2406+i*-1.5372+l*-.4986,r*-.9689+i*1.8758+l*.0415,r*.0557+i*-.204+l*1.057],[c,p,d]=a.map(u=>{let h=Math.max(0,Math.min(1,u));return 255*(h<=.0031308?12.92*h:1.055*h**(1/2.4)-.055)});return xu({r:c,g:p,b:d})}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ku=class extends Event{constructor(e){super("wa-tab-hide",{bubbles:!0,cancelable:!1,composed:!0}),this.detail=e}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Su=class extends Event{constructor(e){super("wa-tab-show",{bubbles:!0,cancelable:!1,composed:!0}),this.detail=e}};/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var ra=globalThis,ia=ra.ShadowRoot&&(ra.ShadyCSS===void 0||ra.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,nc=Symbol(),Cu=new WeakMap,jr=class{constructor(t,n,o){if(this._$cssResult$=!0,o!==nc)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=n}get styleSheet(){let t=this.o,n=this.t;if(ia&&t===void 0){let o=n!==void 0&&n.length===1;o&&(t=Cu.get(n)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),o&&Cu.set(n,t))}return t}toString(){return this.cssText}},Eu=e=>new jr(typeof e=="string"?e:e+"",void 0,nc),Le=(e,...t)=>{let n=e.length===1?e[0]:t.reduce((o,s,r)=>o+(i=>{if(i._$cssResult$===!0)return i.cssText;if(typeof i=="number")return i;throw Error("Value passed to 'css' function must be a 'css' function result: "+i+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(s)+e[r+1],e[0]);return new jr(n,e,nc)},$u=(e,t)=>{if(ia)e.adoptedStyleSheets=t.map(n=>n instanceof CSSStyleSheet?n:n.styleSheet);else for(let n of t){let o=document.createElement("style"),s=ra.litNonce;s!==void 0&&o.setAttribute("nonce",s),o.textContent=n.cssText,e.appendChild(o)}},oc=ia?e=>e:e=>e instanceof CSSStyleSheet?(t=>{let n="";for(let o of t.cssRules)n+=o.cssText;return Eu(n)})(e):e;/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var{is:S1,defineProperty:C1,getOwnPropertyDescriptor:E1,getOwnPropertyNames:$1,getOwnPropertySymbols:L1,getPrototypeOf:A1}=Object,aa=globalThis,Lu=aa.trustedTypes,M1=Lu?Lu.emptyScript:"",T1=aa.reactiveElementPolyfillSupport,Vr=(e,t)=>e,Wr={toAttribute(e,t){switch(t){case Boolean:e=e?M1:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,t){let n=e;switch(t){case Boolean:n=e!==null;break;case Number:n=e===null?null:Number(e);break;case Object:case Array:try{n=JSON.parse(e)}catch{n=null}}return n}},la=(e,t)=>!S1(e,t),Au={attribute:!0,type:String,converter:Wr,reflect:!1,useDefault:!1,hasChanged:la};Symbol.metadata??=Symbol("metadata"),aa.litPropertyMetadata??=new WeakMap;var ao=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,n=Au){if(n.state&&(n.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((n=Object.create(n)).wrapped=!0),this.elementProperties.set(t,n),!n.noAccessor){let o=Symbol(),s=this.getPropertyDescriptor(t,o,n);s!==void 0&&C1(this.prototype,t,s)}}static getPropertyDescriptor(t,n,o){let{get:s,set:r}=E1(this.prototype,t)??{get(){return this[n]},set(i){this[n]=i}};return{get:s,set(i){let l=s?.call(this);r?.call(this,i),this.requestUpdate(t,l,o)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??Au}static _$Ei(){if(this.hasOwnProperty(Vr("elementProperties")))return;let t=A1(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(Vr("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(Vr("properties"))){let n=this.properties,o=[...$1(n),...L1(n)];for(let s of o)this.createProperty(s,n[s])}let t=this[Symbol.metadata];if(t!==null){let n=litPropertyMetadata.get(t);if(n!==void 0)for(let[o,s]of n)this.elementProperties.set(o,s)}this._$Eh=new Map;for(let[n,o]of this.elementProperties){let s=this._$Eu(n,o);s!==void 0&&this._$Eh.set(s,n)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){let n=[];if(Array.isArray(t)){let o=new Set(t.flat(1/0).reverse());for(let s of o)n.unshift(oc(s))}else t!==void 0&&n.push(oc(t));return n}static _$Eu(t,n){let o=n.attribute;return o===!1?void 0:typeof o=="string"?o:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),this.renderRoot!==void 0&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){let t=new Map,n=this.constructor.elementProperties;for(let o of n.keys())this.hasOwnProperty(o)&&(t.set(o,this[o]),delete this[o]);t.size>0&&(this._$Ep=t)}createRenderRoot(){let t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return $u(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,n,o){this._$AK(t,o)}_$ET(t,n){let o=this.constructor.elementProperties.get(t),s=this.constructor._$Eu(t,o);if(s!==void 0&&o.reflect===!0){let r=(o.converter?.toAttribute!==void 0?o.converter:Wr).toAttribute(n,o.type);this._$Em=t,r==null?this.removeAttribute(s):this.setAttribute(s,r),this._$Em=null}}_$AK(t,n){let o=this.constructor,s=o._$Eh.get(t);if(s!==void 0&&this._$Em!==s){let r=o.getPropertyOptions(s),i=typeof r.converter=="function"?{fromAttribute:r.converter}:r.converter?.fromAttribute!==void 0?r.converter:Wr;this._$Em=s;let l=i.fromAttribute(n,r.type);this[s]=l??this._$Ej?.get(s)??l,this._$Em=null}}requestUpdate(t,n,o,s=!1,r){if(t!==void 0){let i=this.constructor;if(s===!1&&(r=this[t]),o??=i.getPropertyOptions(t),!((o.hasChanged??la)(r,n)||o.useDefault&&o.reflect&&r===this._$Ej?.get(t)&&!this.hasAttribute(i._$Eu(t,o))))return;this.C(t,n,o)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(t,n,{useDefault:o,reflect:s,wrapped:r},i){o&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,i??n??this[t]),r!==!0||i!==void 0)||(this._$AL.has(t)||(this.hasUpdated||o||(n=void 0),this._$AL.set(t,n)),s===!0&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(n){Promise.reject(n)}let t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[s,r]of this._$Ep)this[s]=r;this._$Ep=void 0}let o=this.constructor.elementProperties;if(o.size>0)for(let[s,r]of o){let{wrapped:i}=r,l=this[s];i!==!0||this._$AL.has(s)||l===void 0||this.C(s,void 0,r,l)}}let t=!1,n=this._$AL;try{t=this.shouldUpdate(n),t?(this.willUpdate(n),this._$EO?.forEach(o=>o.hostUpdate?.()),this.update(n)):this._$EM()}catch(o){throw t=!1,this._$EM(),o}t&&this._$AE(n)}willUpdate(t){}_$AE(t){this._$EO?.forEach(n=>n.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(n=>this._$ET(n,this[n])),this._$EM()}updated(t){}firstUpdated(t){}};ao.elementStyles=[],ao.shadowRootOptions={mode:"open"},ao[Vr("elementProperties")]=new Map,ao[Vr("finalized")]=new Map,T1?.({ReactiveElement:ao}),(aa.reactiveElementVersions??=[]).push("2.1.2");/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var rc=globalThis,Mu=e=>e,ca=rc.trustedTypes,Tu=ca?ca.createPolicy("lit-html",{createHTML:e=>e}):void 0,ic="$lit$",lo=`lit$${Math.random().toFixed(9).slice(2)}$`,ac="?"+lo,O1=`<${ac}>`,rs=document,Gr=()=>rs.createComment(""),Zr=e=>e===null||typeof e!="object"&&typeof e!="function",lc=Array.isArray,zu=e=>lc(e)||typeof e?.[Symbol.iterator]=="function",sc=`[ 	
\f\r]`,Ur=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Ou=/-->/g,Ru=/>/g,os=RegExp(`>|${sc}(?:([^\\s"'>=/]+)(${sc}*=${sc}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),_u=/'/g,Pu=/"/g,Nu=/^(?:script|style|textarea|title)$/i,cc=e=>(t,...n)=>({_$litType$:e,strings:t,values:n}),ge=cc(1),Fu=cc(2),Bu=cc(3),Lt=Symbol.for("lit-noChange"),Xe=Symbol.for("lit-nothing"),Iu=new WeakMap,ss=rs.createTreeWalker(rs,129);function Du(e,t){if(!lc(e)||!e.hasOwnProperty("raw"))throw Error("invalid template strings array");return Tu!==void 0?Tu.createHTML(t):t}var Hu=(e,t)=>{let n=e.length-1,o=[],s,r=t===2?"<svg>":t===3?"<math>":"",i=Ur;for(let l=0;l<n;l++){let a=e[l],c,p,d=-1,u=0;for(;u<a.length&&(i.lastIndex=u,p=i.exec(a),p!==null);)u=i.lastIndex,i===Ur?p[1]==="!--"?i=Ou:p[1]!==void 0?i=Ru:p[2]!==void 0?(Nu.test(p[2])&&(s=RegExp("</"+p[2],"g")),i=os):p[3]!==void 0&&(i=os):i===os?p[0]===">"?(i=s??Ur,d=-1):p[1]===void 0?d=-2:(d=i.lastIndex-p[2].length,c=p[1],i=p[3]===void 0?os:p[3]==='"'?Pu:_u):i===Pu||i===_u?i=os:i===Ou||i===Ru?i=Ur:(i=os,s=void 0);let h=i===os&&e[l+1].startsWith("/>")?" ":"";r+=i===Ur?a+O1:d>=0?(o.push(c),a.slice(0,d)+ic+a.slice(d)+lo+h):a+lo+(d===-2?l:h)}return[Du(e,r+(e[n]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),o]},Xr=class e{constructor({strings:t,_$litType$:n},o){let s;this.parts=[];let r=0,i=0,l=t.length-1,a=this.parts,[c,p]=Hu(t,n);if(this.el=e.createElement(c,o),ss.currentNode=this.el.content,n===2||n===3){let d=this.el.content.firstChild;d.replaceWith(...d.childNodes)}for(;(s=ss.nextNode())!==null&&a.length<l;){if(s.nodeType===1){if(s.hasAttributes())for(let d of s.getAttributeNames())if(d.endsWith(ic)){let u=p[i++],h=s.getAttribute(d).split(lo),f=/([.?@])?(.*)/.exec(u);a.push({type:1,index:r,name:f[2],strings:h,ctor:f[1]==="."?pa:f[1]==="?"?ua:f[1]==="@"?ha:as}),s.removeAttribute(d)}else d.startsWith(lo)&&(a.push({type:6,index:r}),s.removeAttribute(d));if(Nu.test(s.tagName)){let d=s.textContent.split(lo),u=d.length-1;if(u>0){s.textContent=ca?ca.emptyScript:"";for(let h=0;h<u;h++)s.append(d[h],Gr()),ss.nextNode(),a.push({type:2,index:++r});s.append(d[u],Gr())}}}else if(s.nodeType===8)if(s.data===ac)a.push({type:2,index:r});else{let d=-1;for(;(d=s.data.indexOf(lo,d+1))!==-1;)a.push({type:7,index:r}),d+=lo.length-1}r++}}static createElement(t,n){let o=rs.createElement("template");return o.innerHTML=t,o}};function is(e,t,n=e,o){if(t===Lt)return t;let s=o!==void 0?n._$Co?.[o]:n._$Cl,r=Zr(t)?void 0:t._$litDirective$;return s?.constructor!==r&&(s?._$AO?.(!1),r===void 0?s=void 0:(s=new r(e),s._$AT(e,n,o)),o!==void 0?(n._$Co??=[])[o]=s:n._$Cl=s),s!==void 0&&(t=is(e,s._$AS(e,t.values),s,o)),t}var da=class{constructor(t,n){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=n}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){let{el:{content:n},parts:o}=this._$AD,s=(t?.creationScope??rs).importNode(n,!0);ss.currentNode=s;let r=ss.nextNode(),i=0,l=0,a=o[0];for(;a!==void 0;){if(i===a.index){let c;a.type===2?c=new Gs(r,r.nextSibling,this,t):a.type===1?c=new a.ctor(r,a.name,a.strings,this,t):a.type===6&&(c=new ma(r,this,t)),this._$AV.push(c),a=o[++l]}i!==a?.index&&(r=ss.nextNode(),i++)}return ss.currentNode=rs,s}p(t){let n=0;for(let o of this._$AV)o!==void 0&&(o.strings!==void 0?(o._$AI(t,o,n),n+=o.strings.length-2):o._$AI(t[n])),n++}},Gs=class e{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,n,o,s){this.type=2,this._$AH=Xe,this._$AN=void 0,this._$AA=t,this._$AB=n,this._$AM=o,this.options=s,this._$Cv=s?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode,n=this._$AM;return n!==void 0&&t?.nodeType===11&&(t=n.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,n=this){t=is(this,t,n),Zr(t)?t===Xe||t==null||t===""?(this._$AH!==Xe&&this._$AR(),this._$AH=Xe):t!==this._$AH&&t!==Lt&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):zu(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==Xe&&Zr(this._$AH)?this._$AA.nextSibling.data=t:this.T(rs.createTextNode(t)),this._$AH=t}$(t){let{values:n,_$litType$:o}=t,s=typeof o=="number"?this._$AC(t):(o.el===void 0&&(o.el=Xr.createElement(Du(o.h,o.h[0]),this.options)),o);if(this._$AH?._$AD===s)this._$AH.p(n);else{let r=new da(s,this),i=r.u(this.options);r.p(n),this.T(i),this._$AH=r}}_$AC(t){let n=Iu.get(t.strings);return n===void 0&&Iu.set(t.strings,n=new Xr(t)),n}k(t){lc(this._$AH)||(this._$AH=[],this._$AR());let n=this._$AH,o,s=0;for(let r of t)s===n.length?n.push(o=new e(this.O(Gr()),this.O(Gr()),this,this.options)):o=n[s],o._$AI(r),s++;s<n.length&&(this._$AR(o&&o._$AB.nextSibling,s),n.length=s)}_$AR(t=this._$AA.nextSibling,n){for(this._$AP?.(!1,!0,n);t!==this._$AB;){let o=Mu(t).nextSibling;Mu(t).remove(),t=o}}setConnected(t){this._$AM===void 0&&(this._$Cv=t,this._$AP?.(t))}},as=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,n,o,s,r){this.type=1,this._$AH=Xe,this._$AN=void 0,this.element=t,this.name=n,this._$AM=s,this.options=r,o.length>2||o[0]!==""||o[1]!==""?(this._$AH=Array(o.length-1).fill(new String),this.strings=o):this._$AH=Xe}_$AI(t,n=this,o,s){let r=this.strings,i=!1;if(r===void 0)t=is(this,t,n,0),i=!Zr(t)||t!==this._$AH&&t!==Lt,i&&(this._$AH=t);else{let l=t,a,c;for(t=r[0],a=0;a<r.length-1;a++)c=is(this,l[o+a],n,a),c===Lt&&(c=this._$AH[a]),i||=!Zr(c)||c!==this._$AH[a],c===Xe?t=Xe:t!==Xe&&(t+=(c??"")+r[a+1]),this._$AH[a]=c}i&&!s&&this.j(t)}j(t){t===Xe?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}},pa=class extends as{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===Xe?void 0:t}},ua=class extends as{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==Xe)}},ha=class extends as{constructor(t,n,o,s,r){super(t,n,o,s,r),this.type=5}_$AI(t,n=this){if((t=is(this,t,n,0)??Xe)===Lt)return;let o=this._$AH,s=t===Xe&&o!==Xe||t.capture!==o.capture||t.once!==o.once||t.passive!==o.passive,r=t!==Xe&&(o===Xe||s);s&&this.element.removeEventListener(this.name,this,o),r&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}},ma=class{constructor(t,n,o){this.element=t,this.type=6,this._$AN=void 0,this._$AM=n,this.options=o}get _$AU(){return this._$AM._$AU}_$AI(t){is(this,t)}},ju={M:ic,P:lo,A:ac,C:1,L:Hu,R:da,D:zu,V:is,I:Gs,H:as,N:ua,U:ha,B:pa,F:ma},R1=rc.litHtmlPolyfillSupport;R1?.(Xr,Gs),(rc.litHtmlVersions??=[]).push("3.3.3");var Vu=(e,t,n)=>{let o=n?.renderBefore??t,s=o._$litPart$;if(s===void 0){let r=n?.renderBefore??null;o._$litPart$=s=new Gs(t.insertBefore(Gr(),r),r,void 0,n??{})}return s._$AI(e),s};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var dc=globalThis,Ao=class extends ao{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){let n=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=Vu(n,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return Lt}};Ao._$litElement$=!0,Ao.finalized=!0,dc.litElementHydrateSupport?.({LitElement:Ao});var _1=dc.litElementPolyfillSupport;_1?.({LitElement:Ao});(dc.litElementVersions??=[]).push("4.2.2");/**
 * @license
 * Copyright 2022 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Wu=Le`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function P1(e,t){return{top:Math.round(e.getBoundingClientRect().top-t.getBoundingClientRect().top),left:Math.round(e.getBoundingClientRect().left-t.getBoundingClientRect().left)}}function ls(e,t,n="vertical",o="smooth"){let s=P1(e,t),r=s.top+t.scrollTop,i=s.left+t.scrollLeft,l=t.scrollLeft,a=t.scrollLeft+t.offsetWidth,c=t.scrollTop,p=t.scrollTop+t.offsetHeight;(n==="horizontal"||n==="both")&&(i<l?t.scrollTo({left:i,behavior:o}):i+e.clientWidth>a&&t.scrollTo({left:i-t.offsetWidth+e.clientWidth,behavior:o})),(n==="vertical"||n==="both")&&(r<c?t.scrollTo({top:r,behavior:o}):r+e.clientHeight>p&&t.scrollTo({top:r-t.offsetHeight+e.clientHeight,behavior:o}))}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Ae(e,t){let n={waitUntilFirstUpdate:!1,...t};return(o,s)=>{let{update:r}=o,i=Array.isArray(e)?e:[e];o.update=function(l){i.forEach(a=>{let c=a;if(l.has(c)){let p=l.get(c),d=this[c];p!==d&&(!n.waitUntilFirstUpdate||this.hasUpdated)&&this[s](p,d)}}),r.call(this,l)}}}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var I1=Object.defineProperty,z1=Object.getOwnPropertyDescriptor,Uu=e=>{throw TypeError(e)},k=(e,t,n,o)=>{for(var s=o>1?void 0:o?z1(t,n):t,r=e.length-1,i;r>=0;r--)(i=e[r])&&(s=(o?i(t,n,s):i(s))||s);return o&&s&&I1(t,n,s),s},Gu=(e,t,n)=>t.has(e)||Uu("Cannot "+n),Zu=(e,t,n)=>(Gu(e,t,"read from private field"),n?n.call(e):t.get(e)),Xu=(e,t,n)=>t.has(e)?Uu("Cannot add the same private member more than once"):t instanceof WeakSet?t.add(e):t.set(e,n),Ku=(e,t,n,o)=>(Gu(e,t,"write to private field"),o?o.call(e,n):t.set(e,n),n);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Ve=e=>(t,n)=>{n!==void 0?n.addInitializer(()=>{customElements.define(e,t)}):customElements.define(e,t)};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var N1={attribute:!0,type:String,converter:Wr,reflect:!1,hasChanged:la},F1=(e=N1,t,n)=>{let{kind:o,metadata:s}=n,r=globalThis.litPropertyMetadata.get(s);if(r===void 0&&globalThis.litPropertyMetadata.set(s,r=new Map),o==="setter"&&((e=Object.create(e)).wrapped=!0),r.set(n.name,e),o==="accessor"){let{name:i}=n;return{set(l){let a=t.get.call(this);t.set.call(this,l),this.requestUpdate(i,a,e,!0,l)},init(l){return l!==void 0&&this.C(i,void 0,e,l),l}}}if(o==="setter"){let{name:i}=n;return function(l){let a=this[i];t.call(this,l),this.requestUpdate(i,a,e,!0,l)}}throw Error("Unsupported decorator location: "+o)};function E(e){return(t,n)=>typeof n=="object"?F1(e,t,n):((o,s,r)=>{let i=s.hasOwnProperty(r);return s.constructor.createProperty(r,o),i?Object.getOwnPropertyDescriptor(s,r):void 0})(e,t,n)}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function it(e){return E({...e,state:!0,attribute:!1})}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 *//**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var cs=(e,t,n)=>(n.configurable=!0,n.enumerable=!0,Reflect.decorate&&typeof t!="object"&&Object.defineProperty(e,t,n),n);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function Ee(e,t){return(n,o,s)=>{let r=i=>i.renderRoot?.querySelector(e)??null;if(t){let{get:i,set:l}=typeof o=="object"?n:s??(()=>{let a=Symbol();return{get(){return this[a]},set(c){this[a]=c}}})();return cs(n,o,{get(){let a=i.call(this);return a===void 0&&(a=r(this),(a!==null||this.hasUpdated)&&l.call(this,a)),a}})}return cs(n,o,{get(){return r(this)}})}}/**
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
 *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var B1=Le`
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
`,D1=/;\s+$/;function H1(e){return e.replace(/[A-Z]/g,t=>`-${t.toLowerCase()}`)}function qu(e){let{property:t,value:n,element:o}=e;if(n){let s=o.getAttribute("style")||"";s&&(s.match(D1)||(s+=";"),s+=" ");let r=`${t}: ${n}`;return s.includes(r)?void 0:`${s}${r};`}return null}var fa,Ke=class extends Ao{constructor(){super(),Xu(this,fa,!1),this.initialReflectedProperties=new Map,this.didSSR=!!this.shadowRoot,this.customStates={set:(t,n)=>{if(this.internals?.states)try{n?this.internals.states.add(t):this.internals.states.delete(t)}catch(o){if(String(o).includes("must start with '--'"))console.error("Your browser implements an outdated version of CustomStateSet. Consider using a polyfill");else throw o}},has:t=>{if(!this.internals?.states)return!1;try{return this.internals.states.has(t)}catch{return!1}}};try{this.internals=this.attachInternals()}catch{console.error("Element internals are not supported in your browser. Consider using a polyfill")}this.customStates.set("wa-defined",!0);let e=this.constructor;for(let[t,n]of e.elementProperties)n.default==="inherit"&&n.initial!==void 0&&typeof t=="string"&&this.customStates.set(`initial-${t}-${n.initial}`,!0)}static get styles(){let e=Array.isArray(this.css)?this.css:this.css?[this.css]:[];return[B1,...e]}connectedCallback(){super.connectedCallback(),this.didSSR||this.shadowRoot?.prepend(document.createComment(` Web Awesome: https://webawesome.com/docs/components/${this.localName.replace("wa-","")} `)),this.didSSR&&this.updateComplete.then(()=>{this.shadowRoot?.prepend(document.createComment(` Web Awesome: https://webawesome.com/docs/components/${this.localName.replace("wa-","")} `))})}attributeChangedCallback(e,t,n){Zu(this,fa)||(this.constructor.elementProperties.forEach((o,s)=>{o.reflect&&this[s]!=null&&this.initialReflectedProperties.set(s,this[s])}),Ku(this,fa,!0)),super.attributeChangedCallback(e,t,n)}willUpdate(e){super.willUpdate(e),this.initialReflectedProperties.forEach((t,n)=>{e.has(n)&&this[n]==null&&(this[n]=t)})}firstUpdated(e){super.firstUpdated(e),this.didSSR&&this.shadowRoot?.querySelectorAll("slot").forEach(t=>{t.dispatchEvent(new Event("slotchange",{bubbles:!0,composed:!1,cancelable:!1}))})}update(e){try{super.update(e)}catch(t){if(this.didSSR&&!this.hasUpdated){let n=new Event("lit-hydration-error",{bubbles:!0,composed:!0,cancelable:!1});n.error=t,this.dispatchEvent(n)}throw t}}setStyle(e,t){if(!this.style){let n=qu({property:H1(e),value:t,element:this});n&&this.setAttribute("style",n);return}this.style[e]=t}setStyleProperty(e,t){if(!this.style){let n=qu({property:e,value:t,element:this});n&&this.setAttribute("style",n);return}this.style.setProperty(e,t)}relayNativeEvent(e,t){e.stopImmediatePropagation(),this.dispatchEvent(new e.constructor(e.type,{...e,...t}))}};fa=new WeakMap;k([E()],Ke.prototype,"dir",2);k([E()],Ke.prototype,"lang",2);k([E({type:Boolean,reflect:!0,attribute:"did-ssr"})],Ke.prototype,"didSSR",2);var pc=new Set,Zs=new Map,co,uc="ltr",hc="en",Yu=typeof MutationObserver<"u"&&typeof document<"u"&&typeof document.documentElement<"u";if(Yu){let e=new MutationObserver(Ju);uc=document.documentElement.dir||"ltr",hc=document.documentElement.lang||navigator.language,e.observe(document.documentElement,{attributes:!0,attributeFilter:["dir","lang"]})}function Kr(...e){e.map(t=>{let n=t.$code.toLowerCase();Zs.has(n)?Zs.set(n,Object.assign(Object.assign({},Zs.get(n)),t)):Zs.set(n,t),co||(co=t)}),Ju()}function Ju(){Yu&&(uc=document.documentElement.dir||"ltr",hc=document.documentElement.lang||navigator.language),[...pc.keys()].map(e=>{typeof e.requestUpdate=="function"&&e.requestUpdate()})}var ga=class{constructor(t){this.host=t,this.host.addController(this)}hostConnected(){pc.add(this.host)}hostDisconnected(){pc.delete(this.host)}dir(){return`${this.host.dir||uc}`.toLowerCase()}lang(){let t=`${this.host.lang||hc}`.toLowerCase().replace(/_/g,"-");try{return new Intl.Locale(t),t}catch{return co?co.$code.toLowerCase():"en"}}getTranslationData(t){var n,o;let s;try{s=new Intl.Locale(t.replace(/_/g,"-"))}catch{return{locale:void 0,language:"",region:"",primary:void 0,secondary:void 0}}let r=s.language.toLowerCase(),i=(o=(n=s.region)===null||n===void 0?void 0:n.toLowerCase())!==null&&o!==void 0?o:"",l=Zs.get(`${r}-${i}`),a=Zs.get(r);return{locale:s,language:r,region:i,primary:l,secondary:a}}exists(t,n){var o;let{primary:s,secondary:r}=this.getTranslationData((o=n.lang)!==null&&o!==void 0?o:this.lang());return n=Object.assign({includeFallback:!1},n),!!(s&&s[t]||r&&r[t]||n.includeFallback&&co&&co[t])}term(t,...n){let{primary:o,secondary:s}=this.getTranslationData(this.lang()),r;if(o&&o[t])r=o[t];else if(s&&s[t])r=s[t];else if(co&&co[t])r=co[t];else return console.error(`No translation found for: ${String(t)}`),String(t);return typeof r=="function"?r(...n):r}date(t,n){return t=new Date(t),new Intl.DateTimeFormat(this.lang(),n).format(t)}number(t,n){return t=Number(t),isNaN(t)?"":new Intl.NumberFormat(this.lang(),n).format(t)}relativeTime(t,n,o){return new Intl.RelativeTimeFormat(this.lang(),o).format(t,n)}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Qu={$code:"en",$name:"English",$dir:"ltr",alignCenter:"Align center",alignEnd:"Align end",alignJustify:"Justify",alignment:"Alignment",alignStart:"Align start",allTagsRemoved:"All tags removed",alternativeText:"Alternative text",am:"AM",apply:"Apply",autosizeColumn:"Autosize column",blockquote:"Blockquote",bold:"Bold",bulletList:"Bulleted list",caption:"Caption",captions:"Captions",carousel:"Carousel",cell:"Cell",chooseDate:"Choose date",chooseDecade:"Choose decade",chooseMonth:"Choose month",chooseTime:"Choose time",chooseYear:"Choose year",clearEntry:"Clear entry",clearFilter:"Clear filter",clearFormatting:"Clear formatting",clearSort:"Clear sort",close:"Close",closeCalendar:"Close calendar",closeTimeInput:"Close time picker",code:"Code",codeBlock:"Code block",collapseRow:"Collapse row",colorBlue:"Blue",colorGray:"Gray",colorGreen:"Green",colorOrange:"Orange",colorPink:"Pink",colorPurple:"Purple",colorRed:"Red",colorYellow:"Yellow",column:"Column",columnMenu:"Column options",columnMovedToPosition:(e,t,n)=>`${e} moved to position ${t} of ${n}`,columns:"Columns",compactPageXOfY:(e,t)=>`${e} of ${t}`,completed:"Completed",copied:"Copied",copy:"Copy",createOption:e=>`Create "${e}"`,currentlyPlaying:"currently playing",currentValue:"Current value",date:"Date",datePickerKeyboardHelp:"Use arrow keys to change values; press Alt+Down Arrow to open the calendar.",day:"Day",dayPeriod:"AM/PM",decrement:"Decrement",deleteColumn:"Delete column",deleteRow:"Delete row",deleteTable:"Delete table",deselectAllRows:"Deselect all rows",disabled:"Disabled",dropFileHere:"Drop file here or click to browse",dropFilesHere:"Drop files here or click to browse",editEmbed:"Edit embed",editImage:"Edit image",editLink:"Edit link",embed:"Embed",embedPlaceholder:"Paste a URL or embed code",embedRemoved:"Embed removed",embedUrl:"Embed URL",empty:"Empty",endDate:"End date",enterAtLeastNumCharacters:e=>`Enter at least ${e} characters`,enterFullscreen:"Enter fullscreen",enterUpToNumCharacters:e=>`Enter up to ${e} characters`,error:"Error",exitFullscreen:"Exit fullscreen",expandRow:"Expand row",filterByColumn:e=>`Filter by ${e}`,filterFrom:"From",filterMax:"Max",filterMin:"Min",filterTo:"To",firstPage:"First page",formatMenu:"More formatting",formatting:"Formatting",goToSlide:(e,t)=>`Go to slide ${e} of ${t}`,heading:"Heading",headingLevel:e=>`Heading ${e}`,hideColumn:"Hide column",hidePassword:"Hide password",highlight:"Highlight",highlightColor:"Highlight color",horizontalRule:"Horizontal rule",hour:"Hour",image:"Image",imageRemoved:"Image removed",imageUrl:"Image URL",incompleteDate:"Enter a valid date.",increment:"Increment",indent:"Indent",inlineWithText:"In line with text",insertColumnAfter:"Insert column after",insertColumnBefore:"Insert column before",insertEmbed:"Insert embed",insertImage:"Insert image",insertLink:"Insert link",insertRowAbove:"Insert row above",insertRowBelow:"Insert row below",insertTable:"Insert table",insertTableOfSize:(e,t)=>`Insert ${e} by ${t} table`,italic:"Italic",jumpBackwardX:e=>`Jump back ${e} pages`,jumpForwardX:e=>`Jump forward ${e} pages`,keyAlt:"Alt",keyCtrl:"Ctrl",keyShift:"Shift",lastPage:"Last page",lightbox:"Lightbox",link:"Link",linkRemoved:"Link removed",linkUrl:"Link URL",lists:"Lists",loading:"Loading",locked:"Locked",mediaLoadError:"Unable to load media",mergeCells:"Merge cells",minute:"Minute",month:"Month",moreOptions:"More Options",moveColumnAfter:"Move column after",moveColumnBefore:"Move column before",moveRowDown:"Move row down",moveRowUp:"Move row up",mute:"Mute",nextDecade:"Next decade",nextMonth:"Next month",nextPage:"Next page",nextSlide:"Next slide",nextVideo:"Next Video",nextYear:"Next year",noColor:"No color",noData:"No data",noOptions:"No options",noResults:"No matching results",noSuggestions:"No suggestions",notCompleted:"Not completed",now:"Now",numCharacters:e=>e===1?"1 character":`${e} characters`,numCharactersRemaining:e=>e===1?"1 character remaining":`${e} characters remaining`,numOptionsAvailable:e=>e===0?"No options available":e===1?"1 option available":`${e} options available`,numOptionsSelected:e=>e===0?"No options selected":e===1?"1 option selected":`${e} options selected`,numRowsCopied:e=>e===1?"1 row copied":`${e} rows copied`,numRowsSelected:e=>e===1?"1 row selected":`${e} rows selected`,openInNewTab:"Open in new tab",openLink:"Open link",optionPosition:(e,t,n)=>`${e}, ${t} of ${n}`,optionsLoadError:"Options could not be loaded",orderedList:"Numbered list",outdent:"Outdent",pageXOfY:(e,t)=>`Page ${e} of ${t}`,pagination:"Pagination",paragraph:"Paragraph",pasteAsPlainText:"Paste as plain text",pause:"Pause",pauseAnimation:"Pause animation",pictureInPicture:"Picture in picture",pinLeft:"Pin left",pinRight:"Pin right",play:"Play",playAnimation:"Play animation",playbackSpeed:"Playback speed",playlist:"Playlist",pm:"PM",previousDecade:"Previous decade",previousMonth:"Previous month",previousPage:"Previous page",previousSlide:"Previous slide",previousVideo:"Previous video",previousYear:"Previous year",progress:"Progress",rangeTooLong:e=>e===1?"Select a range no longer than 1 day":`Select a range no longer than ${e} days`,rangeTooShort:e=>e===1?"Select a range at least 1 day long":`Select a range at least ${e} days long`,readonly:"Read-only",redo:"Redo",remove:"Remove",removeLink:"Remove link",resetColumns:"Reset columns",resize:"Resize",resizeColumn:"Resize column",row:"Row",rowsAndColumns:(e,t)=>`${e} rows, ${t} columns`,rowsPerPage:"Rows per page",scrollableRegion:"Scrollable region",scrollToEnd:"Scroll to end",scrollToStart:"Scroll to start",search:"Search",second:"Second",seek:"Seek",seekProgress:(e,t)=>`${e} of ${t}`,selectAColorFromTheScreen:"Select a color from the screen",selectAllRows:"Select all rows",selectCell:"Select cell",selected:"Selected",selectedDateLabel:e=>`Selected: ${e}`,selectedRangeLabel:e=>`Selected range: ${e}`,selectGroup:"Select group",selectionCleared:"Selection cleared",selectRow:"Select row",selectTable:"Select table",showingNofMRows:(e,t)=>`Showing ${e} of ${t} rows`,showingXtoYofZ:(e,t,n)=>`${e}\u2013${t} of ${n}`,showPassword:"Show password",slideNum:e=>`Slide ${e}`,sortAscending:"Sort ascending",sortColumn:"Sort column",sortDescending:"Sort descending",splitCell:"Split cell",startDate:"Start date",steps:"Steps",stepXOfY:(e,t)=>`Step ${e} of ${t}`,strikethrough:"Strikethrough",subscript:"Subscript",suggestions:"Suggestions",suggestionsAvailable:e=>e===1?"1 suggestion available":`${e} suggestions available`,suggestionsLoadError:"Suggestions could not be loaded",superscript:"Superscript",tableInserted:"Table inserted",tableOptions:"Table options",tableSize:"Table size",tagAdded:e=>`${e} added`,tagAlreadyAdded:e=>`${e} is already added`,tagInputKeyboardHelp:"Press Backspace or Delete to remove this tag.",tagRemoved:e=>`${e} removed`,textColor:"Text color",textStyle:"Text style",time:"Time",timeInputKeyboardHelp:"Use arrow keys to change values; press Alt+Down Arrow to open the time picker.",title:"Title",today:"Today",toggleColorFormat:"Toggle color format",toggleHeaderColumn:"Header column",toggleHeaderRow:"Header row",tooFewTags:e=>e===1?"Add at least 1 tag":`Add at least ${e} tags`,tooManyTags:e=>e===1?"Add no more than 1 tag":`Add no more than ${e} tags`,underline:"Underline",undo:"Undo",unmute:"Unmute",unpin:"Unpin",unpinColumn:"Unpin column",url:"URL",videoPlayer:"Video player",volume:"Volume",wrapTextEnd:"Image at end, text wraps",wrapTextStart:"Image at start, text wraps",year:"Year",zoomIn:"Zoom in",zoomOut:"Zoom out"};Kr(Qu);var eh=Qu;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ft=class extends ga{lang(){return this.host.didSSR&&!this.host.hasUpdated?this.host.lang||"en":super.lang()}};Kr(eh);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var ln={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},Mo=e=>(...t)=>({_$litDirective$:e,values:t}),Un=class{constructor(t){}get _$AU(){return this._$AM._$AU}_$AT(t,n,o){this._$Ct=t,this._$AM=n,this._$Ci=o}_$AS(t,n){return this.update(t,n)}update(t,n){return this.render(...n)}};/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var qe=Mo(class extends Un{constructor(e){if(super(e),e.type!==ln.ATTRIBUTE||e.name!=="class"||e.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(e){return" "+Object.keys(e).filter(t=>e[t]).join(" ")+" "}update(e,[t]){if(this.st===void 0){this.st=new Set,e.strings!==void 0&&(this.nt=new Set(e.strings.join(" ").split(/\s/).filter(o=>o!=="")));for(let o in t)t[o]&&!this.nt?.has(o)&&this.st.add(o);return this.render(t)}let n=e.element.classList;for(let o of this.st)o in t||(n.remove(o),this.st.delete(o));for(let o in t){let s=!!t[o];s===this.st.has(o)||this.nt?.has(o)||(s?(n.add(o),this.st.add(o)):(n.remove(o),this.st.delete(o)))}return Lt}});/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var nn=class extends Ke{constructor(){super(...arguments),this.tabs=[],this.focusableTabs=[],this.panels=[],this.localize=new ft(this),this.hasScrollControls=!1,this.active="",this.placement="top",this.activation="auto",this.withoutScrollControls=!1}connectedCallback(){super.connectedCallback(),!!1&&(this.resizeObserver=new ResizeObserver(()=>{this.updateScrollControls()}),this.mutationObserver=new MutationObserver(e=>{e.some(n=>!["aria-labelledby","aria-controls"].includes(n.attributeName))&&setTimeout(()=>this.setAriaLabels());let t=e.filter(n=>n.target.closest("wa-tab-group")===this);if(t.some(n=>n.attributeName==="disabled"))this.syncTabsAndPanels();else if(t.some(n=>n.attributeName==="active")){let o=t.filter(s=>s.attributeName==="active"&&s.target.tagName.toLowerCase()==="wa-tab").map(s=>s.target).find(s=>s.active);o&&o.closest("wa-tab-group")===this&&this.setActiveTab(o)}}),this.updateComplete.then(()=>{this.syncTabsAndPanels(),this.mutationObserver.observe(this,{attributes:!0,childList:!0,subtree:!0}),this.resizeObserver.observe(this.nav);let e=this.getActiveTab()??this.tabs[0];this.active&&(e=this.tabs.find(n=>n.panel===this.active)??e),e&&this.setActiveTab(e,{emitEvents:!1,scroll:!1}),new IntersectionObserver((n,o)=>{n[0].intersectionRatio>0&&(this.activeTab&&["top","bottom"].includes(this.placement)&&ls(this.activeTab,this.nav,"horizontal","auto"),o.unobserve(n[0].target))}).observe(this.tabGroup)}))}disconnectedCallback(){super.disconnectedCallback(),this.mutationObserver?.disconnect(),this.nav&&this.resizeObserver?.unobserve(this.nav)}getAllTabs(){return[...this.shadowRoot.querySelector('slot[name="nav"]').assignedElements()].filter(t=>t.tagName.toLowerCase()==="wa-tab")}getAllPanels(){return[...this.defaultSlot.assignedElements()].filter(e=>e.tagName.toLowerCase()==="wa-tab-panel")}getActiveTab(){return this.tabs.find(e=>e.active)}handleClick(e){let n=e.target.closest("wa-tab");n?.closest("wa-tab-group")===this&&n!==null&&this.setActiveTab(n,{scrollBehavior:"smooth"})}handleKeyDown(e){let n=e.target.closest("wa-tab");if(n?.closest("wa-tab-group")===this){if(["Enter"," "].includes(e.key)){n!==null&&(this.setActiveTab(n,{scrollBehavior:"smooth"}),e.preventDefault());return}if(["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Home","End"].includes(e.key)){let s=this.tabs.find(l=>l.matches(":focus")),r=this.localize.dir()==="rtl",i=null;if(s?.tagName.toLowerCase()==="wa-tab"){if(e.key==="Home")i=this.focusableTabs[0];else if(e.key==="End")i=this.focusableTabs[this.focusableTabs.length-1];else if(["top","bottom"].includes(this.placement)&&e.key===(r?"ArrowRight":"ArrowLeft")||["start","end"].includes(this.placement)&&e.key==="ArrowUp"){let l=this.tabs.findIndex(a=>a===s);i=this.findNextFocusableTab(l,"backward")}else if(["top","bottom"].includes(this.placement)&&e.key===(r?"ArrowLeft":"ArrowRight")||["start","end"].includes(this.placement)&&e.key==="ArrowDown"){let l=this.tabs.findIndex(a=>a===s);i=this.findNextFocusableTab(l,"forward")}if(!i)return;i.tabIndex=0,i.focus({preventScroll:!0}),this.activation==="auto"?this.setActiveTab(i,{scrollBehavior:"smooth"}):this.tabs.forEach(l=>{l.tabIndex=l===i?0:-1}),["top","bottom"].includes(this.placement)&&ls(i,this.nav,"horizontal"),e.preventDefault()}}}}findNextFocusableTab(e,t){let n=null,o=t==="forward"?1:-1,s=e+o;for(;e<this.tabs.length;){if(n=this.tabs[s]||null,n===null){t==="forward"?n=this.focusableTabs[0]:n=this.focusableTabs[this.focusableTabs.length-1];break}if(!n.disabled)break;s+=o}return n}handleScrollToStart(){this.nav.scroll({left:this.localize.dir()==="rtl"?this.nav.scrollLeft+this.nav.clientWidth:this.nav.scrollLeft-this.nav.clientWidth,behavior:"smooth"})}handleScrollToEnd(){this.nav.scroll({left:this.localize.dir()==="rtl"?this.nav.scrollLeft-this.nav.clientWidth:this.nav.scrollLeft+this.nav.clientWidth,behavior:"smooth"})}setActiveTab(e,t){if(t={emitEvents:!0,scrollBehavior:"auto",scroll:!0,...t},e.closest("wa-tab-group")===this&&e!==this.activeTab&&!e.disabled){let n=this.activeTab;this.active=e.panel,this.activeTab=e,this.tabs.forEach(o=>{o.active=o===this.activeTab,o.tabIndex=o===this.activeTab?0:-1}),this.panels.forEach(o=>o.active=o.name===this.activeTab?.panel),["top","bottom"].includes(this.placement)&&!t.scroll&&ls(this.activeTab,this.nav,"horizontal",t.scrollBehavior),t.emitEvents&&(n&&this.dispatchEvent(new ku({name:n.panel})),this.dispatchEvent(new Su({name:this.activeTab.panel})))}}setAriaLabels(){this.tabs.forEach(e=>{let t=this.panels.find(n=>n.name===e.panel);t&&(e.setAttribute("aria-controls",t.getAttribute("id")),t.setAttribute("aria-labelledby",e.getAttribute("id")))})}syncTabsAndPanels(){this.tabs=this.getAllTabs(),this.focusableTabs=this.tabs.filter(e=>!e.disabled),this.panels=this.getAllPanels(),this.setAriaLabels(),this.updateComplete.then(()=>this.updateScrollControls())}updateActiveTab(){let e=this.tabs.find(t=>t.panel===this.active);e&&this.setActiveTab(e,{scrollBehavior:"smooth"})}updateScrollControls(){this.withoutScrollControls?this.hasScrollControls=!1:this.hasScrollControls=["top","bottom"].includes(this.placement)&&this.nav.scrollWidth>this.nav.clientWidth+1}render(){let e=this.hasUpdated?this.localize.dir()==="rtl":this.dir==="rtl";return ge`
      <div
        part="base tab-group"
        class=${qe({"tab-group":!0,"tab-group-top":this.placement==="top","tab-group-bottom":this.placement==="bottom","tab-group-start":this.placement==="start","tab-group-end":this.placement==="end","tab-group-has-scroll-controls":this.hasScrollControls})}
        @click=${this.handleClick}
        @keydown=${this.handleKeyDown}
      >
        <div class="nav-container" part="nav">
          ${this.hasScrollControls?ge`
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

          ${this.hasScrollControls?ge`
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
    `}};nn.css=Wu;k([Ee(".tab-group")],nn.prototype,"tabGroup",2);k([Ee(".body slot")],nn.prototype,"defaultSlot",2);k([Ee(".nav")],nn.prototype,"nav",2);k([it()],nn.prototype,"hasScrollControls",2);k([E({reflect:!0})],nn.prototype,"active",2);k([E()],nn.prototype,"placement",2);k([E()],nn.prototype,"activation",2);k([E({attribute:"without-scroll-controls",type:Boolean})],nn.prototype,"withoutScrollControls",2);k([Ae("active")],nn.prototype,"updateActiveTab",1);k([Ae("withoutScrollControls",{waitUntilFirstUpdate:!0})],nn.prototype,"updateScrollControls",1);nn=k([Ve("wa-tab-group")],nn);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var th=Le`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var j1=0,To=class extends Ke{constructor(){super(...arguments),this.attrId=++j1,this.componentId=`wa-tab-panel-${this.attrId}`,this.name="",this.active=!1,this.role="tabpanel"}connectedCallback(){super.connectedCallback(),this.id=(this.id||"").length>0?this.id:this.componentId}handleActiveChange(){this.setAttribute("aria-hidden",this.active?"false":"true")}render(){return ge`
      <div
        part="base tab-panel"
        class=${qe({"tab-panel":!0,"tab-panel-active":this.active})}
      >
        <slot></slot>
      </div>
    `}};To.css=th;k([E({reflect:!0})],To.prototype,"name",2);k([E({type:Boolean,reflect:!0})],To.prototype,"active",2);k([E({reflect:!0})],To.prototype,"role",2);k([Ae("active")],To.prototype,"handleActiveChange",1);To=k([Ve("wa-tab-panel")],To);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var nh=Le`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var V1=0,cn=class extends Ke{constructor(){super(...arguments),this.attrId=++V1,this.componentId=`wa-tab-${this.attrId}`,this.panel="",this.active=!1,this.disabled=!1,this.tabIndex=0,this.slot="nav",this.role="tab"}handleActiveChange(){this.setAttribute("aria-selected",this.active?"true":"false")}handleDisabledChange(){this.setAttribute("aria-disabled",this.disabled?"true":"false"),this.disabled&&!this.active?this.tabIndex=-1:this.tabIndex=0}render(){return this.id=this.id?.length>0?this.id:this.componentId,ge`
      <div
        part="base tab"
        class=${qe({tab:!0,"tab-active":this.active})}
      >
        <slot></slot>
      </div>
    `}};cn.css=nh;k([Ee(".tab")],cn.prototype,"tab",2);k([E({reflect:!0})],cn.prototype,"panel",2);k([E({type:Boolean,reflect:!0})],cn.prototype,"active",2);k([E({type:Boolean,reflect:!0})],cn.prototype,"disabled",2);k([E({type:Number,reflect:!0})],cn.prototype,"tabIndex",2);k([E({reflect:!0})],cn.prototype,"slot",2);k([E({reflect:!0})],cn.prototype,"role",2);k([Ae("active")],cn.prototype,"handleActiveChange",1);k([Ae("disabled")],cn.prototype,"handleDisabledChange",1);cn=k([Ve("wa-tab")],cn);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ba=()=>({checkValidity(e){let t=e.input,n={message:"",isValid:!0,invalidKeys:[]};if(!t)return n;let o=!0;if("checkValidity"in t&&(o=t.checkValidity()),o)return n;if(n.isValid=!1,"validationMessage"in t&&(n.message=t.validationMessage),!("validity"in t))return n.invalidKeys.push("customError"),n;for(let s in t.validity){if(s==="valid")continue;let r=s;t.validity[r]&&n.invalidKeys.push(r)}return n}});/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var wa=class extends Event{constructor(){super("wa-invalid",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var W1=()=>({observedAttributes:["custom-error"],checkValidity(e){let t={message:"",isValid:!0,invalidKeys:[]};return e.customError&&(t.message=e.customError,t.isValid=!1,t.invalidKeys=["customError"]),t}}),vt=class extends Ke{constructor(){super(),this.name=null,this.disabled=!1,this.required=!1,this.assumeInteractionOn=["input"],this.validators=[],this.valueHasChanged=!1,this.hasInteracted=!1,this.customError=null,this.emittedEvents=[],this.emitInvalid=e=>{e.target===this&&(this.hasInteracted=!0,this.dispatchEvent(new wa))},this.handleInteraction=e=>{let t=this.emittedEvents;t.includes(e.type)||t.push(e.type),t.length===this.assumeInteractionOn?.length&&(this.hasInteracted=!0)},"addEventListener"in this&&this.addEventListener("invalid",this.emitInvalid)}static get validators(){return[W1()]}static get observedAttributes(){let e=new Set(super.observedAttributes||[]);for(let t of this.validators)if(t.observedAttributes)for(let n of t.observedAttributes)e.add(n);return[...e]}connectedCallback(){super.connectedCallback(),this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>{this.updateValidity()}):this.updateValidity(),this.assumeInteractionOn.forEach(e=>{this.addEventListener?.(e,this.handleInteraction)})}firstUpdated(...e){super.firstUpdated(...e),this.updateValidity()}willUpdate(e){if(!!1&&e.has("customError")&&(this.customError||(this.customError=null),this.setCustomValidity(this.customError||"")),e.has("value")||e.has("disabled")||e.has("defaultValue")){let t=this.value;this.updateFormValue(t)}e.has("disabled")&&(this.customStates.set("disabled",this.disabled),(this.hasAttribute("disabled")||!!1&&!this.matches(":disabled"))&&this.toggleAttribute("disabled",this.disabled)),super.willUpdate(e),this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>this.updateValidity()):this.updateValidity()}updateFormValue(e){if(Array.isArray(e)){if(this.name){let t=new FormData;for(let n of e)t.append(this.name,n);this.setValue(t,t)}}else this.setValue(e,e)}get labels(){return this.internals.labels}getForm(){return this.internals.form}set form(e){e?this.setAttribute("form",e):this.removeAttribute("form")}get form(){return this.internals.form}get validity(){return this.internals.validity}get willValidate(){return this.internals.willValidate}get validationMessage(){return this.internals.validationMessage}checkValidity(){return this.updateValidity(),this.internals.checkValidity()}reportValidity(){return this.updateValidity(),this.hasInteracted=!0,this.internals.reportValidity()}get validationTarget(){return this.input||void 0}setValidity(...e){let t=e[0],n=e[1],o=e[2];o||(o=this.validationTarget),this.internals.setValidity(t,n,o||void 0),this.requestUpdate("validity"),this.setCustomStates()}setCustomStates(){let e=!!this.required,t=this.internals.validity.valid,n=this.hasInteracted;this.customStates.set("required",e),this.customStates.set("optional",!e),this.customStates.set("invalid",!t),this.customStates.set("valid",t),this.customStates.set("user-invalid",!t&&n),this.customStates.set("user-valid",t&&n)}setCustomValidity(e){if(!e){this.customError=null,this.setValidity({});return}this.customError=e,this.setValidity({customError:!0},e,this.validationTarget)}formResetCallback(){this.resetValidity(),this.hasInteracted=!1,this.valueHasChanged=!1,this.emittedEvents=[],this.updateValidity()}formDisabledCallback(e){this.disabled=e,this.updateValidity()}formStateRestoreCallback(e,t){this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>{this.value=e,t==="restore"&&this.resetValidity(),this.updateValidity()}):(this.value=e,t==="restore"&&this.resetValidity(),this.updateValidity())}setValue(...e){let[t,n]=e;this.internals.setFormValue(t,n)}get allValidators(){let e=this.constructor.validators||[],t=this.validators||[];return[...e,...t]}resetValidity(){this.setCustomValidity(""),this.setValidity({})}updateValidity(){if(this.disabled||this.hasAttribute("disabled")||!this.willValidate){this.resetValidity();return}let e=this.allValidators;if(!e?.length)return;let t={customError:!!this.customError},n=this.validationTarget||this.input||void 0,o="";for(let s of e){let{isValid:r,message:i,invalidKeys:l}=s.checkValidity(this);r||(o||(o=i),l?.length>=0&&l.forEach(a=>t[a]=!0))}o||(o=this.validationMessage),this.setValidity(t,o,n)}};vt.formAssociated=!0;k([E({reflect:!0})],vt.prototype,"name",2);k([E({type:Boolean})],vt.prototype,"disabled",2);k([E({state:!0,attribute:!1})],vt.prototype,"valueHasChanged",2);k([E({state:!0,attribute:!1})],vt.prototype,"hasInteracted",2);k([E({attribute:"custom-error",reflect:!0})],vt.prototype,"customError",2);k([E({attribute:!1,state:!0,type:Object})],vt.prototype,"validity",1);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var oh={small:"s",medium:"m",large:"l"},sh=new Set;function Gn(e,t){t in oh&&!sh.has(`${e}:${t}`)&&(sh.add(`${e}:${t}`),console.warn(`[${e}] size="${t}" is deprecated. Use size="${oh[t]}" instead. The long-form value will be removed in the next major version.`))}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Oo=class{constructor(e,...t){this.slotNames=[],this.handleSlotChange=n=>{let o=n.target;(this.slotNames.includes("[default]")&&!o.name||o.name&&this.slotNames.includes(o.name))&&this.host.requestUpdate()},(this.host=e).addController(this),this.slotNames=t}hasDefaultSlot(){return this.host.childNodes?[...this.host.childNodes].some(e=>{if(e.nodeType===Node.TEXT_NODE&&e.textContent.trim()!=="")return!0;if(e.nodeType===Node.ELEMENT_NODE){let t=e;if(t.tagName.toLowerCase()==="wa-visually-hidden")return!1;if(!t.hasAttribute("slot"))return!0}return!1}):!1}hasNamedSlot(e){return this.host.querySelector?.(`:scope > [slot="${e}"]`)!==null}test(e,t){return t&&this.host.didSSR&&!this.host.hasUpdated?!!this.host[t]:e==="[default]"?this.hasDefaultSlot():this.hasNamedSlot(e)}hostConnected(){let e=this.host.shadowRoot;e&&"addEventListener"in e&&e.addEventListener("slotchange",this.handleSlotChange)}hostDisconnected(){let e=this.host.shadowRoot;e&&"removeEventListener"in e&&e.removeEventListener("slotchange",this.handleSlotChange)}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Zn=Le`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var rh=Le`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var va=Le`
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
 */var Zt=e=>e??Xe;/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var ah=Symbol.for(""),U1=e=>{if(e?.r===ah)return e?._$litStatic$};var mc=(e,...t)=>({_$litStatic$:t.reduce((n,o,s)=>n+(r=>{if(r._$litStatic$!==void 0)return r._$litStatic$;throw Error(`Value passed to 'literal' function must be a 'literal' result: ${r}. Use 'unsafeStatic' to pass non-literal values, but
            take care to ensure page security.`)})(o)+e[s+1],e[0]),r:ah}),ih=new Map,fc=e=>(t,...n)=>{let o=n.length,s,r,i=[],l=[],a,c=0,p=!1;for(;c<o;){for(a=t[c];c<o&&(r=n[c],(s=U1(r))!==void 0);)a+=s+t[++c],p=!0;c!==o&&l.push(r),i.push(a),c++}if(c===o&&i.push(t[o]),p){let d=i.join("$$lit$$");(t=ih.get(d))===void 0&&(i.raw=i,ih.set(d,t=i)),n=l}return e(t,...n)},ya=fc(ge),L6=fc(Fu),A6=fc(Bu);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var _e=class extends vt{constructor(){super(...arguments),this.assumeInteractionOn=["click"],this.hasSlotController=new Oo(this,"[default]","start","end"),this.localize=new ft(this),this.invalid=!1,this.isIconButton=!1,this.title="",this.variant="neutral",this.appearance="accent",this.size="m",this.withCaret=!1,this.withStart=!1,this.withEnd=!1,this.disabled=!1,this.loading=!1,this.pill=!1,this.type="button"}static get validators(){return[...super.validators,ba()]}handleSizeChange(){Gn(this.localName,this.size)}constructLightDOMButton(){let e=document.createElement("button");for(let t of this.attributes)t.name!=="style"&&e.setAttribute(t.name,t.value);return e.type=this.type,e.style.position="absolute !important",e.style.width="0 !important",e.style.height="0 !important",e.style.clipPath="inset(50%) !important",e.style.overflow="hidden !important",e.style.whiteSpace="nowrap !important",this.name&&(e.name=this.name),e.value=this.value||"",e}handleClick(e){if(this.disabled||this.loading){e.preventDefault(),e.stopImmediatePropagation();return}if(this.type!=="submit"&&this.type!=="reset"||!this.getForm())return;let n=!1,o=()=>{if(n||(n=!0,window.removeEventListener("click",s),e.defaultPrevented))return;let r=this.constructLightDOMButton();this.parentElement?.append(r),r.click(),r.remove()},s=r=>{r===e&&o()};window.addEventListener("click",s),setTimeout(o)}handleInvalid(){this.dispatchEvent(new wa)}handleLabelSlotChange(){let e=this.labelSlot.assignedNodes({flatten:!0}),t=!1,n=!1,o=!1,s=!1;[...e].forEach(r=>{if(r.nodeType===Node.ELEMENT_NODE){let i=r;i.localName==="wa-icon"?(n=!0,t||(t=i.label!==void 0)):s=!0}else r.nodeType===Node.TEXT_NODE&&(r.textContent?.trim()||"").length>0&&(o=!0)}),this.isIconButton=n&&!o&&!s,this.customStates.set("icon-button",this.isIconButton),this.isIconButton&&!t&&console.warn('Icon buttons must have a label for screen readers. Add <wa-icon label="..."> to remove this warning.',this)}isButton(){return!this.href}isLink(){return!!this.href}handleDisabledChange(){this.customStates.set("disabled",this.disabled),this.updateValidity()}handleHrefChange(){this.customStates.set("link",this.isLink())}handleLoadingChange(){this.customStates.set("loading",this.loading)}setValue(...e){}click(){this.button.click()}focus(e){this.button.focus(e)}blur(){this.button.blur()}render(){let e=this.isLink(),t=e?mc`a`:mc`button`;return ya`
      <${t}
        part="base button"
        class=${qe({button:!0,caret:this.withCaret,disabled:this.disabled,loading:this.loading,rtl:this.localize.dir()==="rtl","has-label":this.hasSlotController.test("[default]"),"has-start":this.hasSlotController.test("start","withStart"),"has-end":this.hasSlotController.test("end","withEnd"),"is-icon-button":this.isIconButton})}
        ?disabled=${Zt(e?void 0:this.disabled)}
        type=${Zt(e?void 0:this.type)}
        title=${this.title}
        name=${Zt(e?void 0:this.name)}
        value=${Zt(e?void 0:this.value)}
        href=${Zt(e?this.href:void 0)}
        target=${Zt(e?this.target:void 0)}
        download=${Zt(e?this.download:void 0)}
        rel=${Zt(e&&this.rel?this.rel:void 0)}
        role=${Zt(e?void 0:"button")}
        aria-disabled=${Zt(e&&this.disabled?"true":void 0)}
        aria-busy=${this.loading?"true":"false"}
        tabindex=${this.disabled?"-1":"0"}
        @invalid=${this.isButton()?this.handleInvalid:null}
        @click=${this.handleClick}
      >
        <slot name="start" part="start" class="start"></slot>
        <slot part="label" class="label" @slotchange=${this.handleLabelSlotChange}></slot>
        <slot name="end" part="end" class="end"></slot>
        ${this.withCaret?ya`
                <wa-icon part="caret" class="caret" library="system" name="chevron-down" variant="solid"></wa-icon>
              `:""}
        ${this.loading?ya`<wa-spinner part="spinner"></wa-spinner>`:""}
      </${t}>
    `}};_e.shadowRootOptions={...vt.shadowRootOptions,delegatesFocus:!0};_e.css=[rh,va,Zn];k([Ee(".button")],_e.prototype,"button",2);k([Ee("slot:not([name])")],_e.prototype,"labelSlot",2);k([it()],_e.prototype,"invalid",2);k([it()],_e.prototype,"isIconButton",2);k([E()],_e.prototype,"title",2);k([E({reflect:!0})],_e.prototype,"variant",2);k([E({reflect:!0})],_e.prototype,"appearance",2);k([E({reflect:!0})],_e.prototype,"size",2);k([Ae("size")],_e.prototype,"handleSizeChange",1);k([E({attribute:"with-caret",type:Boolean,reflect:!0})],_e.prototype,"withCaret",2);k([E({attribute:"with-start",type:Boolean})],_e.prototype,"withStart",2);k([E({attribute:"with-end",type:Boolean})],_e.prototype,"withEnd",2);k([E({type:Boolean})],_e.prototype,"disabled",2);k([E({type:Boolean,reflect:!0})],_e.prototype,"loading",2);k([E({type:Boolean,reflect:!0})],_e.prototype,"pill",2);k([E()],_e.prototype,"type",2);k([E({reflect:!0})],_e.prototype,"name",2);k([E({reflect:!0})],_e.prototype,"value",2);k([E({reflect:!0})],_e.prototype,"href",2);k([E()],_e.prototype,"target",2);k([E()],_e.prototype,"rel",2);k([E()],_e.prototype,"download",2);k([E({attribute:"formaction"})],_e.prototype,"formAction",2);k([E({attribute:"formenctype"})],_e.prototype,"formEnctype",2);k([E({attribute:"formmethod"})],_e.prototype,"formMethod",2);k([E({attribute:"formnovalidate",type:Boolean})],_e.prototype,"formNoValidate",2);k([E({attribute:"formtarget"})],_e.prototype,"formTarget",2);k([Ae("disabled",{waitUntilFirstUpdate:!0})],_e.prototype,"handleDisabledChange",1);k([Ae("href")],_e.prototype,"handleHrefChange",1);k([Ae("loading",{waitUntilFirstUpdate:!0})],_e.prototype,"handleLoadingChange",1);_e=k([Ve("wa-button")],_e);_e.disableWarning?.("change-in-update");/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var lh=Le`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var gc=class extends Ke{constructor(){super(...arguments),this.localize=new ft(this)}render(){return ge`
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
    `}};gc.css=lh;gc=k([Ve("wa-spinner")],gc);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ch=class extends Event{constructor(){super("wa-error",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var dh=class extends Event{constructor(){super("wa-load",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ph=Le`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var bc="",wc="";function Ro(){return bc||(bc=document.querySelector("[data-fa-family]")?.getAttribute("data-fa-family")||"classic"),bc}function qr(){return wc||(wc=document.querySelector("[data-fa-variant]")?.getAttribute("data-fa-variant")||"solid"),wc}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var G1="",vc="";function uh(){return G1.replace(/\/$/,"")}function Z1(e){vc=e}function hh(){if(!vc){let e=document.querySelector("[data-fa-kit-code]");e&&Z1(e.getAttribute("data-fa-kit-code")||"")}return vc}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var mh="7.3.0";function yc(e,t,n){let o="solid";return t==="chisel"&&(o="chisel-regular"),t==="etch"&&(o="etch-solid"),t==="graphite"&&(o="graphite-thin"),t==="jelly"&&(o="jelly-regular",n==="duo-regular"&&(o="jelly-duo-regular"),n==="fill-regular"&&(o="jelly-fill-regular")),t==="jelly-duo"&&(o="jelly-duo-regular"),t==="jelly-fill"&&(o="jelly-fill-regular"),t==="notdog"&&(n==="solid"&&(o="notdog-solid"),n==="duo-solid"&&(o="notdog-duo-solid")),t==="notdog-duo"&&(o="notdog-duo-solid"),t==="slab"&&((n==="solid"||n==="regular")&&(o="slab-regular"),n==="press-regular"&&(o="slab-press-regular")),t==="slab-press"&&(o="slab-press-regular"),t==="slab-duo"&&(o="slab-duo-regular"),t==="slab-press-duo"&&(o="slab-press-duo-regular"),t==="thumbprint"&&(o="thumbprint-light"),t==="utility"&&(o="utility-semibold"),t==="utility-duo"&&(o="utility-duo-semibold"),t==="utility-fill"&&(o="utility-fill-semibold"),t==="whiteboard"&&(o="whiteboard-semibold"),t==="mosaic"&&(o="mosaic-solid"),t==="pixel"&&(o="pixel-regular"),t==="vellum"&&(o="vellum-solid"),t==="classic"&&(n==="thin"&&(o="thin"),n==="light"&&(o="light"),n==="regular"&&(o="regular"),n==="solid"&&(o="solid")),t==="duotone"&&(n==="thin"&&(o="duotone-thin"),n==="light"&&(o="duotone-light"),n==="regular"&&(o="duotone-regular"),n==="solid"&&(o="duotone")),t==="sharp"&&(n==="thin"&&(o="sharp-thin"),n==="light"&&(o="sharp-light"),n==="regular"&&(o="sharp-regular"),n==="solid"&&(o="sharp-solid")),t==="sharp-duotone"&&(n==="thin"&&(o="sharp-duotone-thin"),n==="light"&&(o="sharp-duotone-light"),n==="regular"&&(o="sharp-duotone-regular"),n==="solid"&&(o="sharp-duotone-solid")),t==="brands"&&(o="brands"),o}function X1(e,t,n){let o=yc(e,t,n),s=uh();if(s)return`${s}/${o}/${e}.svg`;let r=hh();return r.length>0?`https://ka-p.fontawesome.com/releases/v${mh}/svgs/${o}/${e}.svg?token=${encodeURIComponent(r)}`:`https://ka-f.fontawesome.com/releases/v${mh}/svgs/${o}/${e}.svg`}var K1={name:"default",resolver:(e,t,n)=>X1(e,t||Ro(),n||qr()),mutator:(e,t)=>{if(e.hasAttribute("fill")||e.setAttribute("fill","currentColor"),t&&!e.hasAttribute("data-duotone-initialized")){let n=t.family||Ro(),{variant:o}=t;if(n==="duotone"||n==="sharp-duotone"||n==="notdog-duo"||n==="notdog"&&o==="duo-solid"||n==="jelly-duo"||n==="jelly"&&o==="duo-regular"||n==="utility-duo"||n==="slab-duo"||n==="slab-press-duo"||n==="thumbprint"){let s=[...e.querySelectorAll("path")],r=s.find(l=>!l.hasAttribute("opacity")),i=s.find(l=>l.hasAttribute("opacity"));if(!r||!i)return;if(r.setAttribute("data-duotone-primary",""),i.setAttribute("data-duotone-secondary",""),t.swapOpacity&&r&&i){let l=i.getAttribute("opacity")||"0.4";r.style.setProperty("--path-opacity",l),i.style.setProperty("--path-opacity","1")}e.setAttribute("data-duotone-initialized","")}}}},fh=K1;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var gh={};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function q1(e){return`data:image/svg+xml,${encodeURIComponent(e)}`}var Yr={solid:{"align-center":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M352 64c0-17.7-14.3-32-32-32L128 32c-17.7 0-32 14.3-32 32s14.3 32 32 32l192 0c17.7 0 32-14.3 32-32zm96 128c0-17.7-14.3-32-32-32L32 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32zM0 448c0 17.7 14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 416c-17.7 0-32 14.3-32 32zM352 320c0-17.7-14.3-32-32-32l-192 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l192 0c17.7 0 32-14.3 32-32z"/></svg>',"align-justify":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M448 64c0-17.7-14.3-32-32-32L32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l384 0c17.7 0 32-14.3 32-32zm0 256c0-17.7-14.3-32-32-32L32 288c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32zM0 192c0 17.7 14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 160c-17.7 0-32 14.3-32 32zM448 448c0-17.7-14.3-32-32-32L32 416c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32z"/></svg>',"align-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M288 64c0 17.7-14.3 32-32 32L32 96C14.3 96 0 81.7 0 64S14.3 32 32 32l224 0c17.7 0 32 14.3 32 32zm0 256c0 17.7-14.3 32-32 32L32 352c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32zM0 192c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 224c-17.7 0-32-14.3-32-32zM448 448c0 17.7-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"/></svg>',"align-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M448 64c0 17.7-14.3 32-32 32L192 96c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32zm0 256c0 17.7-14.3 32-32 32l-224 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32zM0 192c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 224c-17.7 0-32-14.3-32-32zM448 448c0 17.7-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"/></svg>',"arrow-down":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M169.4 502.6c12.5 12.5 32.8 12.5 45.3 0l160-160c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L224 402.7 224 32c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 370.7-105.4-105.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l160 160z"/></svg>',"arrow-up":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M214.6 9.4c-12.5-12.5-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L160 109.3 160 480c0 17.7 14.3 32 32 32s32-14.3 32-32l0-370.7 105.4 105.4c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-160-160z"/></svg>',"arrow-up-right-from-square":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M320 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l82.7 0-201.4 201.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L448 109.3 448 192c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160c0-17.7-14.3-32-32-32L320 0zM80 96C35.8 96 0 131.8 0 176L0 432c0 44.2 35.8 80 80 80l256 0c44.2 0 80-35.8 80-80l0-80c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 80c0 8.8-7.2 16-16 16L80 448c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l80 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L80 96z"/></svg>',backward:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M236.3 107.1C247.9 96 265 92.9 279.7 99.2C294.4 105.5 304 120 304 136L304 272.3L476.3 107.2C487.9 96 505 92.9 519.7 99.2C534.4 105.5 544 120 544 136L544 504C544 520 534.4 534.5 519.7 540.8C505 547.1 487.9 544 476.3 532.9L304 367.7L304 504C304 520 294.4 534.5 279.7 540.8C265 547.1 247.9 544 236.3 532.9L44.3 348.9C36.5 341.3 32 330.9 32 320C32 309.1 36.5 298.7 44.3 291.1L236.3 107.1z"/></svg>',"backward-step":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M491 100.8C478.1 93.8 462.3 94.5 450 102.6L192 272.1L192 128C192 110.3 177.7 96 160 96C142.3 96 128 110.3 128 128L128 512C128 529.7 142.3 544 160 544C177.7 544 192 529.7 192 512L192 367.9L450 537.5C462.3 545.6 478 546.3 491 539.3C504 532.3 512 518.8 512 504.1L512 136.1C512 121.4 503.9 107.9 491 100.9z"/></svg>',bars:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2026 Fonticons, Inc. --><path d="M0 96C0 78.3 14.3 64 32 64l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 128C14.3 128 0 113.7 0 96zM0 256c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32zM448 416c0 17.7-14.3 32-32 32L32 448c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"/></svg>',"angles-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M77.3 256 214.7 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256zm192 0L406.7 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L269.3 256z"/></svg>',"angles-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M434.7 256 297.3 118.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l160 160c12.5 12.5 12.5 32.8 0 45.3l-160 160c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L434.7 256zm-192 0L105.3 118.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l160 160c12.5 12.5 12.5 32.8 0 45.3l-160 160c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L242.7 256z"/></svg>',bold:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l32 0 0 320-32 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l224 0c70.7 0 128-57.3 128-128 0-46.5-24.8-87.3-62-109.7 18.7-22.3 30-51 30-82.3 0-70.7-57.3-128-128-128L32 32zM288 160c0 35.3-28.7 64-64 64l-96 0 0-128 96 0c35.3 0 64 28.7 64 64zM128 416l0-128 128 0c35.3 0 64 28.7 64 64s-28.7 64-64 64l-128 0z"/></svg>',check:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M434.8 70.1c14.3 10.4 17.5 30.4 7.1 44.7l-256 352c-5.5 7.6-14 12.3-23.4 13.1s-18.5-2.7-25.1-9.3l-128-128c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l101.5 101.5 234-321.7c10.4-14.3 30.4-17.5 44.7-7.1z"/></svg>',"chevron-down":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M201.4 406.6c12.5 12.5 32.8 12.5 45.3 0l192-192c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L224 338.7 54.6 169.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l192 192z"/></svg>',"chevron-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M9.4 233.4c-12.5 12.5-12.5 32.8 0 45.3l192 192c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256 246.6 86.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-192 192z"/></svg>',"chevron-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M311.1 233.4c12.5 12.5 12.5 32.8 0 45.3l-192 192c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L243.2 256 73.9 86.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l192 192z"/></svg>',circle:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z"/></svg>',"closed-captioning":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M64 192C64 156.7 92.7 128 128 128L512 128C547.3 128 576 156.7 576 192L576 448C576 483.3 547.3 512 512 512L128 512C92.7 512 64 483.3 64 448L64 192zM216 272L248 272C252.4 272 256 275.6 256 280C256 293.3 266.7 304 280 304C293.3 304 304 293.3 304 280C304 249.1 278.9 224 248 224L216 224C185.1 224 160 249.1 160 280L160 360C160 390.9 185.1 416 216 416L248 416C278.9 416 304 390.9 304 360C304 346.7 293.3 336 280 336C266.7 336 256 346.7 256 360C256 364.4 252.4 368 248 368L216 368C211.6 368 208 364.4 208 360L208 280C208 275.6 211.6 272 216 272zM384 280C384 275.6 387.6 272 392 272L424 272C428.4 272 432 275.6 432 280C432 293.3 442.7 304 456 304C469.3 304 480 293.3 480 280C480 249.1 454.9 224 424 224L392 224C361.1 224 336 249.1 336 280L336 360C336 390.9 361.1 416 392 416L424 416C454.9 416 480 390.9 480 360C480 346.7 469.3 336 456 336C442.7 336 432 346.7 432 360C432 364.4 428.4 368 424 368L392 368C387.6 368 384 364.4 384 360L384 280z"/></svg>',"closed-captioning-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M39 39.1C48.4 29.7 63.6 29.7 72.9 39.1L161.8 128L512 128C547.3 128 576 156.7 576 192L576 448C576 473.5 561.1 495.4 539.6 505.8L601 567.1C610.4 576.5 610.4 591.7 601 601C591.6 610.3 576.4 610.4 567.1 601L39 73.1C29.7 63.7 29.7 48.5 39 39.1zM384 350.1L384 279.9C384 275.5 387.6 271.9 392 271.9L424 271.9C428.4 271.9 432 275.5 432 279.9C432 293.2 442.7 303.9 456 303.9C469.3 303.9 480 293.2 480 279.9C480 249 454.9 223.9 424 223.9L392 223.9C361.1 223.9 336 249 336 279.9L336 302.1L384 350.1zM445.5 411.6C465.7 403.2 480 383.2 480 359.9C480 346.6 469.3 335.9 456 335.9C442.7 335.9 432 346.6 432 359.9C432 364.3 428.4 367.9 424 367.9L401.8 367.9L445.5 411.6zM162.3 264.1C160.8 269.1 160 274.5 160 280L160 360C160 390.9 185.1 416 216 416L248 416C266.1 416 282.1 407.5 292.4 394.2L410.2 512L128 512C92.7 512 64 483.3 64 448L64 192C64 184.2 65.4 176.7 68 169.8L162.3 264.1zM256.1 357.9C256 358.6 256 359.3 256 360C256 364.4 252.4 368 248 368L216 368C211.6 368 208 364.4 208 360L208 309.8L256.1 357.9z"/></svg>',code:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M360.8 1.2c-17-4.9-34.7 5-39.6 22l-128 448c-4.9 17 5 34.7 22 39.6s34.7-5 39.6-22l128-448c4.9-17-5-34.7-22-39.6zm64.6 136.1c-12.5 12.5-12.5 32.8 0 45.3l73.4 73.4-73.4 73.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l96-96c12.5-12.5 12.5-32.8 0-45.3l-96-96c-12.5-12.5-32.8-12.5-45.3 0zm-274.7 0c-12.5-12.5-32.8-12.5-45.3 0l-96 96c-12.5 12.5-12.5 32.8 0 45.3l96 96c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256 150.6 182.6c12.5-12.5 12.5-32.8 0-45.3z"/></svg>',compress:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M160 64c0-17.7-14.3-32-32-32S96 46.3 96 64l0 64-64 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l96 0c17.7 0 32-14.3 32-32l0-96zM32 320c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0 0 64c0 17.7 14.3 32 32 32s32-14.3 32-32l0-96c0-17.7-14.3-32-32-32l-96 0zM352 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 96c0 17.7 14.3 32 32 32l96 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-64 0 0-64zM320 320c-17.7 0-32 14.3-32 32l0 96c0 17.7 14.3 32 32 32s32-14.3 32-32l0-64 64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-96 0z"/></svg>',ellipsis:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.3.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M96 320C96 289.1 121.1 264 152 264C182.9 264 208 289.1 208 320C208 350.9 182.9 376 152 376C121.1 376 96 350.9 96 320zM264 320C264 289.1 289.1 264 320 264C350.9 264 376 289.1 376 320C376 350.9 350.9 376 320 376C289.1 376 264 350.9 264 320zM488 264C518.9 264 544 289.1 544 320C544 350.9 518.9 376 488 376C457.1 376 432 350.9 432 320C432 289.1 457.1 264 488 264z"/></svg>',"ellipsis-vertical":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M320 208C289.1 208 264 182.9 264 152C264 121.1 289.1 96 320 96C350.9 96 376 121.1 376 152C376 182.9 350.9 208 320 208zM320 432C350.9 432 376 457.1 376 488C376 518.9 350.9 544 320 544C289.1 544 264 518.9 264 488C264 457.1 289.1 432 320 432zM376 320C376 350.9 350.9 376 320 376C289.1 376 264 350.9 264 320C264 289.1 289.1 264 320 264C350.9 264 376 289.1 376 320z"/></svg>',eraser:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M178.5 416l123 0 65.3-65.3-173.5-173.5-126.7 126.7 112 112zM224 480l-45.5 0c-17 0-33.3-6.7-45.3-18.7L17 345C6.1 334.1 0 319.4 0 304s6.1-30.1 17-41L263 17C273.9 6.1 288.6 0 304 0s30.1 6.1 41 17L527 199c10.9 10.9 17 25.6 17 41s-6.1 30.1-17 41l-135 135 120 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-288 0z"/></svg>',expand:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 96C110.3 96 96 110.3 96 128L96 224C96 241.7 110.3 256 128 256C145.7 256 160 241.7 160 224L160 160L224 160C241.7 160 256 145.7 256 128C256 110.3 241.7 96 224 96L128 96zM160 416C160 398.3 145.7 384 128 384C110.3 384 96 398.3 96 416L96 512C96 529.7 110.3 544 128 544L224 544C241.7 544 256 529.7 256 512C256 494.3 241.7 480 224 480L160 480L160 416zM416 96C398.3 96 384 110.3 384 128C384 145.7 398.3 160 416 160L480 160L480 224C480 241.7 494.3 256 512 256C529.7 256 544 241.7 544 224L544 128C544 110.3 529.7 96 512 96L416 96zM544 416C544 398.3 529.7 384 512 384C494.3 384 480 398.3 480 416L480 480L416 480C398.3 480 384 494.3 384 512C384 529.7 398.3 544 416 544L512 544C529.7 544 544 529.7 544 512L544 416z"/></svg>',eyedropper:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M341.6 29.2l-101.6 101.6-9.4-9.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-9.4-9.4 101.6-101.6c39-39 39-102.2 0-141.1s-102.2-39-141.1 0zM55.4 323.3c-15 15-23.4 35.4-23.4 56.6l0 42.4-26.6 39.9c-8.5 12.7-6.8 29.6 4 40.4s27.7 12.5 40.4 4l39.9-26.6 42.4 0c21.2 0 41.6-8.4 56.6-23.4l109.4-109.4-45.3-45.3-109.4 109.4c-3 3-7.1 4.7-11.3 4.7l-36.1 0 0-36.1c0-4.2 1.7-8.3 4.7-11.3l109.4-109.4-45.3-45.3-109.4 109.4z"/></svg>',"fill-drip":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M309.7 71.6l-64.4 64.4 33.4 33.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0l-33.4-33.4-96.4 96.4c-2.9 2.9-5.1 6.5-6.3 10.3l321.5 0 53.7-53.7c4.9-4.9 7.6-11.5 7.6-18.3s-2.7-13.5-7.6-18.3L346.3 71.6C341.5 66.7 334.9 64 328 64s-13.5 2.7-18.3 7.6zM58.3 232.4l96.4-96.4-49.4-49.4c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0L200 90.7 264.4 26.3C281.3 9.5 304.1 0 328 0s46.7 9.5 63.6 26.3L517.7 152.4C534.5 169.3 544 192.1 544 216s-9.5 46.7-26.3 63.6L311.6 485.7C294.7 502.5 271.9 512 248 512s-46.7-9.5-63.6-26.3L58.3 359.6C41.5 342.7 32 319.9 32 296s9.5-46.7 26.3-63.6zM512 544c-35.3 0-64-28.7-64-64 0-25.2 32.6-79.6 51.2-108.7 6-9.4 19.5-9.4 25.5 0 18.7 29.1 51.2 83.5 51.2 108.7 0 35.3-28.7 64-64 64z"/></svg>',film:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 96C0 60.7 28.7 32 64 32l320 0c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96zM48 368l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0c-8.8 0-16 7.2-16 16zm304-16c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0zM48 240l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0c-8.8 0-16 7.2-16 16zm304-16c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0zM48 112l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16L64 96c-8.8 0-16 7.2-16 16zM352 96c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0z"/></svg>',filter:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 64C19.1 64 7.4 71.8 2.4 83.8S.2 109.5 9.4 118.6L192 301.3 192 416c0 8.5 3.4 16.6 9.4 22.6l64 64c9.2 9.2 22.9 11.9 34.9 6.9S320 492.9 320 480l0-178.7 182.6-182.6c9.2-9.2 11.9-22.9 6.9-34.9S492.9 64 480 64L32 64z"/></svg>',font:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M285.1 50.7C279.9 39.3 268.5 32 256 32s-23.9 7.3-29.1 18.7L59.5 416 48 416c-17.7 0-32 14.3-32 32s14.3 32 32 32l88 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-6.1 0 22-48 208.3 0 22 48-6.1 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l88 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-11.5 0-167.4-365.3zM330.8 304L181.2 304 256 140.8 330.8 304z"/></svg>',forward:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M403.7 107.1C392.1 96 375 92.9 360.3 99.2C345.6 105.5 336 120 336 136L336 272.3L163.7 107.2C152.1 96 135 92.9 120.3 99.2C105.6 105.5 96 120 96 136L96 504C96 520 105.6 534.5 120.3 540.8C135 547.1 152.1 544 163.7 532.9L336 367.7L336 504C336 520 345.6 534.5 360.3 540.8C375 547.1 392.1 544 403.7 532.9L595.7 348.9C603.6 341.4 608 330.9 608 320C608 309.1 603.5 298.7 595.7 291.1L403.7 107.1z"/></svg>',file:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M192 64C156.7 64 128 92.7 128 128L128 512C128 547.3 156.7 576 192 576L448 576C483.3 576 512 547.3 512 512L512 234.5C512 217.5 505.3 201.2 493.3 189.2L386.7 82.7C374.7 70.7 358.5 64 341.5 64L192 64zM453.5 240L360 240C346.7 240 336 229.3 336 216L336 122.5L453.5 240z"/></svg>',"file-audio":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM389.8 307.7C380.7 301.4 368.3 303.6 362 312.7C355.7 321.8 357.9 334.2 367 340.5C390.9 357.2 406.4 384.8 406.4 416C406.4 447.2 390.8 474.9 367 491.5C357.9 497.8 355.7 510.3 362 519.3C368.3 528.3 380.8 530.6 389.8 524.3C423.9 500.5 446.4 460.8 446.4 416C446.4 371.2 424 331.5 389.8 307.7zM208 376C199.2 376 192 383.2 192 392L192 440C192 448.8 199.2 456 208 456L232 456L259.2 490C262.2 493.8 266.8 496 271.7 496L272 496C280.8 496 288 488.8 288 480L288 352C288 343.2 280.8 336 272 336L271.7 336C266.8 336 262.2 338.2 259.2 342L232 376L208 376zM336 448.2C336 458.9 346.5 466.4 354.9 459.8C367.8 449.5 376 433.7 376 416C376 398.3 367.8 382.5 354.9 372.2C346.5 365.5 336 373.1 336 383.8L336 448.3z"/></svg>',"file-code":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM282.2 359.6C290.8 349.5 289.7 334.4 279.6 325.8C269.5 317.2 254.4 318.3 245.8 328.4L197.8 384.4C190.1 393.4 190.1 406.6 197.8 415.6L245.8 471.6C254.4 481.7 269.6 482.8 279.6 474.2C289.6 465.6 290.8 450.4 282.2 440.4L247.6 400L282.2 359.6zM394.2 328.4C385.6 318.3 370.4 317.2 360.4 325.8C350.4 334.4 349.2 349.6 357.8 359.6L392.4 400L357.8 440.4C349.2 450.5 350.3 465.6 360.4 474.2C370.5 482.8 385.6 481.7 394.2 471.6L442.2 415.6C449.9 406.6 449.9 393.4 442.2 384.4L394.2 328.4z"/></svg>',"file-excel":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM292 330.7C284.6 319.7 269.7 316.7 258.7 324C247.7 331.3 244.7 346.3 252 357.3L291.2 416L252 474.7C244.6 485.7 247.6 500.6 258.7 508C269.8 515.4 284.6 512.4 292 501.3L320 459.3L348 501.3C355.4 512.3 370.3 515.3 381.3 508C392.3 500.7 395.3 485.7 388 474.7L348.8 416L388 357.3C395.4 346.3 392.4 331.4 381.3 324C370.2 316.6 355.4 319.6 348 330.7L320 372.7L292 330.7z"/></svg>',"file-image":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM256 320C256 302.3 241.7 288 224 288C206.3 288 192 302.3 192 320C192 337.7 206.3 352 224 352C241.7 352 256 337.7 256 320zM220.6 512L419.4 512C435.2 512 448 499.2 448 483.4C448 476.1 445.2 469 440.1 463.7L343.3 361.9C337.3 355.6 328.9 352 320.1 352L319.8 352C311 352 302.7 355.6 296.6 361.9L199.9 463.7C194.8 469 192 476.1 192 483.4C192 499.2 204.8 512 220.6 512z"/></svg>',"file-pdf":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 64C92.7 64 64 92.7 64 128L64 512C64 547.3 92.7 576 128 576L208 576L208 464C208 428.7 236.7 400 272 400L448 400L448 234.5C448 217.5 441.3 201.2 429.3 189.2L322.7 82.7C310.7 70.7 294.5 64 277.5 64L128 64zM389.5 240L296 240C282.7 240 272 229.3 272 216L272 122.5L389.5 240zM272 444C261 444 252 453 252 464L252 592C252 603 261 612 272 612C283 612 292 603 292 592L292 564L304 564C337.1 564 364 537.1 364 504C364 470.9 337.1 444 304 444L272 444zM304 524L292 524L292 484L304 484C315 484 324 493 324 504C324 515 315 524 304 524zM400 444C389 444 380 453 380 464L380 592C380 603 389 612 400 612L432 612C460.7 612 484 588.7 484 560L484 496C484 467.3 460.7 444 432 444L400 444zM420 572L420 484L432 484C438.6 484 444 489.4 444 496L444 560C444 566.6 438.6 572 432 572L420 572zM508 464L508 592C508 603 517 612 528 612C539 612 548 603 548 592L548 548L576 548C587 548 596 539 596 528C596 517 587 508 576 508L548 508L548 484L576 484C587 484 596 475 596 464C596 453 587 444 576 444L528 444C517 444 508 453 508 464z"/></svg>',"file-powerpoint":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM280 320C266.7 320 256 330.7 256 344L256 488C256 501.3 266.7 512 280 512C293.3 512 304 501.3 304 488L304 464L328 464C367.8 464 400 431.8 400 392C400 352.2 367.8 320 328 320L280 320zM328 416L304 416L304 368L328 368C341.3 368 352 378.7 352 392C352 405.3 341.3 416 328 416z"/></svg>',"file-video":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM208 368L208 464C208 481.7 222.3 496 240 496L336 496C353.7 496 368 481.7 368 464L368 440L403 475C406.2 478.2 410.5 480 415 480C424.4 480 432 472.4 432 463L432 368.9C432 359.5 424.4 351.9 415 351.9C410.5 351.9 406.2 353.7 403 356.9L368 391.9L368 367.9C368 350.2 353.7 335.9 336 335.9L240 335.9C222.3 335.9 208 350.2 208 367.9z"/></svg>',"file-word":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM263.4 338.8C260.5 325.9 247.7 317.7 234.8 320.6C221.9 323.5 213.7 336.3 216.6 349.2L248.6 493.2C250.9 503.7 260 511.4 270.8 512C281.6 512.6 291.4 505.9 294.8 495.6L320 419.9L345.2 495.6C348.6 505.8 358.4 512.5 369.2 512C380 511.5 389.1 503.8 391.4 493.2L423.4 349.2C426.3 336.3 418.1 323.4 405.2 320.6C392.3 317.8 379.4 325.9 376.6 338.8L363.4 398.2L342.8 336.4C339.5 326.6 330.4 320 320 320C309.6 320 300.5 326.6 297.2 336.4L276.6 398.2L263.4 338.8z"/></svg>',"file-zipper":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM192 136C192 149.3 202.7 160 216 160L264 160C277.3 160 288 149.3 288 136C288 122.7 277.3 112 264 112L216 112C202.7 112 192 122.7 192 136zM192 232C192 245.3 202.7 256 216 256L264 256C277.3 256 288 245.3 288 232C288 218.7 277.3 208 264 208L216 208C202.7 208 192 218.7 192 232zM256 304L224 304C206.3 304 192 318.3 192 336L192 384C192 410.5 213.5 432 240 432C266.5 432 288 410.5 288 384L288 336C288 318.3 273.7 304 256 304zM240 368C248.8 368 256 375.2 256 384C256 392.8 248.8 400 240 400C231.2 400 224 392.8 224 384C224 375.2 231.2 368 240 368z"/></svg>',"forward-step":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M21 36.8c12.9-7 28.7-6.3 41 1.8L320 208.1 320 64c0-17.7 14.3-32 32-32s32 14.3 32 32l0 384c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-144.1-258 169.6c-12.3 8.1-28 8.8-41 1.8S0 454.7 0 440L0 72C0 57.3 8.1 43.8 21 36.8z"/></svg>',gauge:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zm320 96c0-26.9-16.5-49.9-40-59.3L280 120c0-13.3-10.7-24-24-24s-24 10.7-24 24l0 172.7c-23.5 9.5-40 32.5-40 59.3 0 35.3 28.7 64 64 64s64-28.7 64-64zM144 176a32 32 0 1 0 0-64 32 32 0 1 0 0 64zm-16 80a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm288 32a32 32 0 1 0 0-64 32 32 0 1 0 0 64zM400 144a32 32 0 1 0 -64 0 32 32 0 1 0 64 0z"/></svg>',gear:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M259.1 73.5C262.1 58.7 275.2 48 290.4 48L350.2 48C365.4 48 378.5 58.7 381.5 73.5L396 143.5C410.1 149.5 423.3 157.2 435.3 166.3L503.1 143.8C517.5 139 533.3 145 540.9 158.2L570.8 210C578.4 223.2 575.7 239.8 564.3 249.9L511 297.3C511.9 304.7 512.3 312.3 512.3 320C512.3 327.7 511.8 335.3 511 342.7L564.4 390.2C575.8 400.3 578.4 417 570.9 430.1L541 481.9C533.4 495 517.6 501.1 503.2 496.3L435.4 473.8C423.3 482.9 410.1 490.5 396.1 496.6L381.7 566.5C378.6 581.4 365.5 592 350.4 592L290.6 592C275.4 592 262.3 581.3 259.3 566.5L244.9 496.6C230.8 490.6 217.7 482.9 205.6 473.8L137.5 496.3C123.1 501.1 107.3 495.1 99.7 481.9L69.8 430.1C62.2 416.9 64.9 400.3 76.3 390.2L129.7 342.7C128.8 335.3 128.4 327.7 128.4 320C128.4 312.3 128.9 304.7 129.7 297.3L76.3 249.8C64.9 239.7 62.3 223 69.8 209.9L99.7 158.1C107.3 144.9 123.1 138.9 137.5 143.7L205.3 166.2C217.4 157.1 230.6 149.5 244.6 143.4L259.1 73.5zM320.3 400C364.5 399.8 400.2 363.9 400 319.7C399.8 275.5 363.9 239.8 319.7 240C275.5 240.2 239.8 276.1 240 320.3C240.2 364.5 276.1 400.2 320.3 400z"/></svg>',"grip-lines":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 288c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 288zm0-128c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 160z"/></svg>',"grip-vertical":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M128 40c0-22.1-17.9-40-40-40L40 0C17.9 0 0 17.9 0 40L0 88c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48zm0 192c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48zM0 424l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40zM320 40c0-22.1-17.9-40-40-40L232 0c-22.1 0-40 17.9-40 40l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48zM192 232l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40zM320 424c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48z"/></svg>',heading:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 64C0 46.3 14.3 32 32 32l96 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-16 0 0 112 224 0 0-112-16 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l96 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-16 0 0 320 16 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-96 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l16 0 0-144-224 0 0 144 16 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-96 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l16 0 0-320-16 0C14.3 96 0 81.7 0 64z"/></svg>',highlighter:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M315 315L473.4 99.9 444.1 70.6 229 229 315 315zm-187 5l0 0 0-71.7c0-15.3 7.2-29.6 19.5-38.6L420.6 8.4C428 2.9 437 0 446.2 0 457.6 0 468.5 4.5 476.6 12.6l54.8 54.8c8.1 8.1 12.6 19 12.6 30.5 0 9.2-2.9 18.2-8.4 25.6L334.4 396.5c-9 12.3-23.4 19.5-38.6 19.5l-71.7 0-25.4 25.4c-12.5 12.5-32.8 12.5-45.3 0l-50.7-50.7c-12.5-12.5-12.5-32.8 0-45.3L128 320zM7 466.3l51.7-51.7 70.6 70.6-19.7 19.7c-4.5 4.5-10.6 7-17 7L24 512c-13.3 0-24-10.7-24-24l0-4.7c0-6.4 2.5-12.5 7-17z"/></svg>',image:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M64 32C28.7 32 0 60.7 0 96L0 416c0 35.3 28.7 64 64 64l320 0c35.3 0 64-28.7 64-64l0-320c0-35.3-28.7-64-64-64L64 32zm64 80a48 48 0 1 1 0 96 48 48 0 1 1 0-96zM272 224c8.4 0 16.1 4.4 20.5 11.5l88 144c4.5 7.4 4.7 16.7 .5 24.3S368.7 416 360 416L88 416c-8.9 0-17.2-5-21.3-12.9s-3.5-17.5 1.6-24.8l56-80c4.5-6.4 11.8-10.2 19.7-10.2s15.2 3.8 19.7 10.2l26.4 37.8 61.4-100.5c4.4-7.1 12.1-11.5 20.5-11.5z"/></svg>',indent:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 64C0 46.3 14.3 32 32 32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 96C14.3 96 0 81.7 0 64zM192 192c0-17.7 14.3-32 32-32l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32zm32 96l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zM0 448c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32zM127.8 268.6L25.8 347.9C15.3 356.1 0 348.6 0 335.3L0 176.7c0-13.3 15.3-20.8 25.8-12.6l101.9 79.3c8.2 6.4 8.2 18.9 0 25.3z"/></svg>',indeterminate:'<svg part="indeterminate-icon" class="icon" viewBox="0 0 16 16"><g stroke="none" stroke-width="1" fill="none" fill-rule="evenodd" stroke-linecap="round"><g stroke="currentColor" stroke-width="2"><g transform="translate(2.285714 6.857143)"><path d="M10.2857143,1.14285714 L1.14285714,1.14285714"/></g></g></g></svg>',italic:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 64c0-17.7 14.3-32 32-32l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-58.7 0-133.3 320 64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l58.7 0 133.3-320-64 0c-17.7 0-32-14.3-32-32z"/></svg>',link:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M419.5 96c-16.6 0-32.7 4.5-46.8 12.7-15.8-16-34.2-29.4-54.5-39.5 28.2-24 64.1-37.2 101.3-37.2 86.4 0 156.5 70 156.5 156.5 0 41.5-16.5 81.3-45.8 110.6l-71.1 71.1c-29.3 29.3-69.1 45.8-110.6 45.8-86.4 0-156.5-70-156.5-156.5 0-1.5 0-3 .1-4.5 .5-17.7 15.2-31.6 32.9-31.1s31.6 15.2 31.1 32.9c0 .9 0 1.8 0 2.6 0 51.1 41.4 92.5 92.5 92.5 24.5 0 48-9.7 65.4-27.1l71.1-71.1c17.3-17.3 27.1-40.9 27.1-65.4 0-51.1-41.4-92.5-92.5-92.5zM275.2 173.3c-1.9-.8-3.8-1.9-5.5-3.1-12.6-6.5-27-10.2-42.1-10.2-24.5 0-48 9.7-65.4 27.1L91.1 258.2c-17.3 17.3-27.1 40.9-27.1 65.4 0 51.1 41.4 92.5 92.5 92.5 16.5 0 32.6-4.4 46.7-12.6 15.8 16 34.2 29.4 54.6 39.5-28.2 23.9-64 37.2-101.3 37.2-86.4 0-156.5-70-156.5-156.5 0-41.5 16.5-81.3 45.8-110.6l71.1-71.1c29.3-29.3 69.1-45.8 110.6-45.8 86.6 0 156.5 70.6 156.5 156.9 0 1.3 0 2.6 0 3.9-.4 17.7-15.1 31.6-32.8 31.2s-31.6-15.1-31.2-32.8c0-.8 0-1.5 0-2.3 0-33.7-18-63.3-44.8-79.6z"/></svg>',"link-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-122-122c4.2-3.4 8.3-7.1 12.1-10.9l71.1-71.1c29.3-29.3 45.8-69.1 45.8-110.6 0-86.4-70-156.5-156.5-156.5-37.3 0-73.1 13.3-101.3 37.2 20.3 10.1 38.7 23.5 54.5 39.5 14.1-8.3 30.2-12.7 46.8-12.7 51.1 0 92.5 41.4 92.5 92.5 0 24.5-9.7 48-27.1 65.4l-71.1 71.1c-3.9 3.9-8.1 7.4-12.6 10.5l-47.5-47.5c16.5-.9 29.7-14.4 30.2-31.1 0-1.3 0-2.6 0-3.9 0-86.3-69.9-156.9-156.5-156.9-19.2 0-37.9 3.5-55.5 10.2L41-24.9zM225.9 160c.6 0 1.1 0 1.7 0 15.1 0 29.5 3.7 42.1 10.2 1.8 1.2 3.6 2.3 5.5 3.1 26.8 16.3 44.8 45.9 44.8 79.6 0 .4 0 .8 0 1.2L225.9 160zM346.2 416L192 261.8c1.2 84.6 69.6 152.9 154.1 154.1zM139.7 209.5l-45.3-45.3-48.6 48.6c-29.3 29.3-45.8 69.1-45.8 110.6 0 86.4 70 156.5 156.5 156.5 37.2 0 73.1-13.3 101.3-37.2-20.3-10.1-38.8-23.5-54.6-39.5-14 8.2-30.1 12.6-46.7 12.6-51.1 0-92.5-41.4-92.5-92.5 0-24.5 9.7-48 27.1-65.4l48.6-48.6z"/></svg>',"list-ol":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 72C0 58.8 10.7 48 24 48l48 0c13.3 0 24 10.7 24 24l0 104 24 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-96 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l24 0 0-80-24 0C10.7 96 0 85.3 0 72zM30.4 301.2C41.8 292.6 55.7 288 70 288l4.9 0c33.7 0 61.1 27.4 61.1 61.1 0 19.6-9.4 37.9-25.2 49.4l-24 17.5 33.2 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-90.7 0C13.1 464 0 450.9 0 434.7 0 425.3 4.5 416.5 12.1 411l70.5-51.3c3.4-2.5 5.4-6.4 5.4-10.6 0-7.2-5.9-13.1-13.1-13.1L70 336c-3.9 0-7.7 1.3-10.8 3.6L38.4 355.2c-10.6 8-25.6 5.8-33.6-4.8S-1 324.8 9.6 316.8l20.8-15.6zM224 64l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zm0 160l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zm0 160l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32z"/></svg>',"list-ul":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 144a48 48 0 1 0 0-96 48 48 0 1 0 0 96zM192 64c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L192 64zm0 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-288 0zm0 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-288 0zM48 464a48 48 0 1 0 0-96 48 48 0 1 0 0 96zM96 256a48 48 0 1 0 -96 0 48 48 0 1 0 96 0z"/></svg>',"magnifying-glass":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM208 352a144 144 0 1 0 0-288 144 144 0 1 0 0 288z"/></svg>',"magnifying-glass-minus":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2026 Fonticons, Inc. --><path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM136 184c-13.3 0-24 10.7-24 24s10.7 24 24 24l144 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-144 0z"/></svg>',"magnifying-glass-plus":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2026 Fonticons, Inc. --><path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM208 112c-13.3 0-24 10.7-24 24l0 48-48 0c-13.3 0-24 10.7-24 24s10.7 24 24 24l48 0 0 48c0 13.3 10.7 24 24 24s24-10.7 24-24l0-48 48 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-48 0 0-48c0-13.3-10.7-24-24-24z"/></svg>',minus:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M0 256c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32z"/></svg>',outdent:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M.4 64c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-384 0C14.8 96 .4 81.7 .4 64zm192 128c0-17.7 14.3-32 32-32l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32zm32 96l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zM.4 448c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-384 0c-17.7 0-32-14.3-32-32zM.7 268.6c-8.2-6.4-8.2-18.9 0-25.3l101.9-79.3c10.5-8.2 25.8-.7 25.8 12.6l0 158.6c0 13.3-15.3 20.8-25.8 12.6L.7 268.6z"/></svg>',palette:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M512 256c0 .9 0 1.8 0 2.7-.4 36.5-33.6 61.3-70.1 61.3L344 320c-26.5 0-48 21.5-48 48 0 3.4 .4 6.7 1 9.9 2.1 10.2 6.5 20 10.8 29.9 6.1 13.8 12.1 27.5 12.1 42 0 31.8-21.6 60.7-53.4 62-3.5 .1-7 .2-10.6 .2-141.4 0-256-114.6-256-256S114.6 0 256 0 512 114.6 512 256zM128 288a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm0-96a32 32 0 1 0 0-64 32 32 0 1 0 0 64zM288 96a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm96 96a32 32 0 1 0 0-64 32 32 0 1 0 0 64z"/></svg>',paragraph:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M160 0L416 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-32 0 0 416c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-416-48 0 0 416c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-160-48 0C71.6 320 0 248.4 0 160S71.6 0 160 0z"/></svg>',paste:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M64 0C28.7 0 0 28.7 0 64L0 384c0 35.3 28.7 64 64 64l112 0 0-224c0-61.9 50.1-112 112-112l64 0 0-48c0-35.3-28.7-64-64-64L64 0zM248 112l-144 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l144 0c13.3 0 24 10.7 24 24s-10.7 24-24 24zm40 48c-35.3 0-64 28.7-64 64l0 224c0 35.3 28.7 64 64 64l160 0c35.3 0 64-28.7 64-64l0-165.5c0-17-6.7-33.3-18.7-45.3l-58.5-58.5c-12-12-28.3-18.7-45.3-18.7L288 160z"/></svg>',pause:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M48 32C21.5 32 0 53.5 0 80L0 432c0 26.5 21.5 48 48 48l64 0c26.5 0 48-21.5 48-48l0-352c0-26.5-21.5-48-48-48L48 32zm224 0c-26.5 0-48 21.5-48 48l0 352c0 26.5 21.5 48 48 48l64 0c26.5 0 48-21.5 48-48l0-352c0-26.5-21.5-48-48-48l-64 0z"/></svg>',"picture-in-picture":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M448 32c35.3 0 64 28.7 64 64l0 112-64 0 0-112-384 0 0 320 144 0 0 64-144 0-6.5-.3c-30.1-3.1-54.1-27-57.1-57.1L0 416 0 96C0 62.9 25.2 35.6 57.5 32.3L64 32 448 32zm16 224c26.5 0 48 21.5 48 48l0 128c0 26.5-21.5 48-48 48l-160 0c-26.5 0-48-21.5-48-48l0-128c0-26.5 21.5-48 48-48l160 0z"/></svg>',play:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M91.2 36.9c-12.4-6.8-27.4-6.5-39.6 .7S32 57.9 32 72l0 368c0 14.1 7.5 27.2 19.6 34.4s27.2 7.5 39.6 .7l336-184c12.8-7 20.8-20.5 20.8-35.1s-8-28.1-20.8-35.1l-336-184z"/></svg>',"play-circle":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zM188.3 147.1c-7.6 4.2-12.3 12.3-12.3 20.9l0 176c0 8.7 4.7 16.7 12.3 20.9s16.8 4.1 24.3-.5l144-88c7.1-4.4 11.5-12.1 11.5-20.5s-4.4-16.1-11.5-20.5l-144-88c-7.4-4.5-16.7-4.7-24.3-.5z"/></svg>',plus:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M352 128C352 110.3 337.7 96 320 96C302.3 96 288 110.3 288 128L288 288L128 288C110.3 288 96 302.3 96 320C96 337.7 110.3 352 128 352L288 352L288 512C288 529.7 302.3 544 320 544C337.7 544 352 529.7 352 512L352 352L512 352C529.7 352 544 337.7 544 320C544 302.3 529.7 288 512 288L352 288L352 128z"/></svg>',"quote-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 216C0 149.7 53.7 96 120 96l8 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-8 0c-30.9 0-56 25.1-56 56l0 8 64 0c35.3 0 64 28.7 64 64l0 64c0 35.3-28.7 64-64 64l-64 0c-35.3 0-64-28.7-64-64L0 216zm256 0c0-66.3 53.7-120 120-120l8 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-8 0c-30.9 0-56 25.1-56 56l0 8 64 0c35.3 0 64 28.7 64 64l0 64c0 35.3-28.7 64-64 64l-64 0c-35.3 0-64-28.7-64-64l0-136z"/></svg>',"rotate-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M24 192l144 0c9.7 0 18.5-5.8 22.2-14.8s1.7-19.3-5.2-26.2l-46.7-46.7c75.3-58.6 184.3-53.3 253.5 15.9 75 75 75 196.5 0 271.5s-196.5 75-271.5 0c-10.2-10.2-19-21.3-26.4-33-9.5-14.9-29.3-19.3-44.2-9.8s-19.3 29.3-9.8 44.2C49.7 408.7 61.4 423.5 75 437 175 537 337 537 437 437S537 175 437 75C342.8-19.3 193.3-24.7 92.7 58.8L41 7C34.1 .2 23.8-1.9 14.8 1.8S0 14.3 0 24L0 168c0 13.3 10.7 24 24 24z"/></svg>',"rotate-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M488 192l-144 0c-9.7 0-18.5-5.8-22.2-14.8s-1.7-19.3 5.2-26.2l46.7-46.7c-75.3-58.6-184.3-53.3-253.5 15.9-75 75-75 196.5 0 271.5s196.5 75 271.5 0c8.2-8.2 15.5-16.9 21.9-26.1 10.1-14.5 30.1-18 44.6-7.9s18 30.1 7.9 44.6c-8.5 12.2-18.2 23.8-29.1 34.7-100 100-262.1 100-362 0S-25 175 75 75c94.3-94.3 243.7-99.6 344.3-16.2L471 7c6.9-6.9 17.2-8.9 26.2-5.2S512 14.3 512 24l0 144c0 13.3-10.7 24-24 24z"/></svg>',star:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M309.5-18.9c-4.1-8-12.4-13.1-21.4-13.1s-17.3 5.1-21.4 13.1L193.1 125.3 33.2 150.7c-8.9 1.4-16.3 7.7-19.1 16.3s-.5 18 5.8 24.4l114.4 114.5-25.2 159.9c-1.4 8.9 2.3 17.9 9.6 23.2s16.9 6.1 25 2L288.1 417.6 432.4 491c8 4.1 17.7 3.3 25-2s11-14.2 9.6-23.2L441.7 305.9 556.1 191.4c6.4-6.4 8.6-15.8 5.8-24.4s-10.1-14.9-19.1-16.3L383 125.3 309.5-18.9z"/></svg>',strikethrough:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M96 157.5C96 88.2 152.2 32 221.5 32L368 32c17.7 0 32 14.3 32 32s-14.3 32-32 32L221.5 96c-34 0-61.5 27.5-61.5 61.5 0 31 23.1 57.2 53.9 61l44.1 5.5 222 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32s14.3-32 32-32l83.1 0C103 204.6 96 181.8 96 157.5zM349.2 336l65.5 0c.9 6.1 1.4 12.2 1.4 18.5 0 69.3-56.2 125.5-125.5 125.5L144 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l146.5 0c34 0 61.5-27.5 61.5-61.5 0-6.4-1-12.7-2.8-18.5z"/></svg>',subscript:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M96 64C78.3 64 64 78.3 64 96s14.3 32 32 32l15.3 0 89.6 128-89.6 128-15.3 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l32 0c10.4 0 20.2-5.1 26.2-13.6L240 311.8 325.8 434.4c6 8.6 15.8 13.6 26.2 13.6l32 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-15.3 0-89.6-128 89.6-128 15.3 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-32 0c-10.4 0-20.2 5.1-26.2 13.6L240 200.2 154.2 77.6C148.2 69.1 138.4 64 128 64L96 64zM544 320c0-11.1-5.7-21.4-15.2-27.2s-21.2-6.4-31.1-1.4l-32 16c-15.8 7.9-22.2 27.1-14.3 42.9 5.6 11.2 16.9 17.7 28.6 17.7l0 80c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l0-128z"/></svg>',superscript:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M544 32c0-11.1-5.7-21.4-15.2-27.2s-21.2-6.4-31.1-1.4l-32 16C449.9 27.3 443.5 46.5 451.4 62.3 457 73.5 468.3 80 480 80l0 80c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l0-128zM96 64C78.3 64 64 78.3 64 96s14.3 32 32 32l15.3 0 89.6 128-89.6 128-15.3 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l32 0c10.4 0 20.2-5.1 26.2-13.6L240 311.8 325.8 434.4c6 8.6 15.8 13.6 26.2 13.6l32 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-15.3 0-89.6-128 89.6-128 15.3 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-32 0c-10.4 0-20.2 5.1-26.2 13.6L240 200.2 154.2 77.6C148.2 69.1 138.4 64 128 64L96 64z"/></svg>',table:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M384 32c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64l-320 0-6.5-.3C25.2 476.4 0 449.1 0 416L0 96C0 60.7 28.7 32 64 32l320 0zM64 320l0 96 128 0 0-96-128 0zm192 0l0 96 128 0 0-96-128 0zM64 256l128 0 0-96-128 0 0 96zm192 0l128 0 0-96-128 0 0 96z"/></svg>',"table-cells":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M384 96l0 64-64 0 0-64 64 0zm0 128l0 64-64 0 0-64 64 0zm0 128l0 64-64 0 0-64 64 0zM256 288l-64 0 0-64 64 0 0 64zm-64 64l64 0 0 64-64 0 0-64zm-64-64l-64 0 0-64 64 0 0 64zM64 352l64 0 0 64-64 0 0-64zm0-192l0-64 64 0 0 64-64 0zm128 0l0-64 64 0 0 64-64 0zM64 32C28.7 32 0 60.7 0 96L0 416c0 35.3 28.7 64 64 64l320 0c35.3 0 64-28.7 64-64l0-320c0-35.3-28.7-64-64-64L64 32z"/></svg>',"table-cells-large":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M384 96l-128 0 0 128 128 0 0-128zm64 128l0 192c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96C0 60.7 28.7 32 64 32l320 0c35.3 0 64 28.7 64 64l0 128zM64 288l0 128 128 0 0-128-128 0zm128-64l0-128-128 0 0 128 128 0zm64 64l0 128 128 0 0-128-128 0z"/></svg>',"table-columns":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 96C0 60.7 28.7 32 64 32l320 0c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96zm64 64l0 256 128 0 0-256-128 0zm320 0l-128 0 0 256 128 0 0-256z"/></svg>',"text-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9L322.7 256.9 368.2 96 471 96 465 120.2c-4.3 17.1 6.1 34.5 23.3 38.8s34.5-6.1 38.8-23.3l11-44.1C545.6 61.3 522.7 32 491.5 32l-319 0c-19.8 0-37.3 12.1-44.5 30.1l-87-87zM180.4 114.5l4.6-18.5 116.7 0-30.8 109-90.5-90.5zM241 310.8L211.3 416 160 416c-17.7 0-32 14.3-32 32s14.3 32 32 32l160 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-42.2 0 15.1-53.3-51.9-51.9z"/></svg>',thumbtack:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 32C32 14.3 46.3 0 64 0L320 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-29.5 0 10.3 134.1c37.1 21.2 65.8 56.4 78.2 99.7l3.8 13.4c2.8 9.7 .8 20-5.2 28.1S362 352 352 352L32 352c-10 0-19.5-4.7-25.5-12.7s-8-18.4-5.2-28.1L5 297.8c12.4-43.3 41-78.5 78.2-99.7L93.5 64 64 64C46.3 64 32 49.7 32 32zM160 400l64 0 0 112c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-112z"/></svg>',trash:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M136.7 5.9L128 32 32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-96 0-8.7-26.1C306.9-7.2 294.7-16 280.9-16L167.1-16c-13.8 0-26 8.8-30.4 21.9zM416 144L32 144 53.1 467.1C54.7 492.4 75.7 512 101 512L347 512c25.3 0 46.3-19.6 47.9-44.9L416 144z"/></svg>',underline:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 32C0 14.3 14.3 0 32 0L96 0c17.7 0 32 14.3 32 32S113.7 64 96 64l0 160c0 53 43 96 96 96s96-43 96-96l0-160c-17.7 0-32-14.3-32-32S270.3 0 288 0l64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l0 160c0 88.4-71.6 160-160 160S32 312.4 32 224L32 64C14.3 64 0 49.7 0 32zM0 480c0-17.7 14.3-32 32-32l320 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 512c-17.7 0-32-14.3-32-32z"/></svg>',"up-down":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M406.6 502.6l96-96c9.2-9.2 11.9-22.9 6.9-34.9S492.9 352 480 352l-64 0 0-320c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 320-64 0c-12.9 0-24.6 7.8-29.6 19.8s-2.2 25.7 6.9 34.9l96 96c12.5 12.5 32.8 12.5 45.3 0zM150.6 9.4c-12.5-12.5-32.8-12.5-45.3 0l-96 96c-9.2 9.2-11.9 22.9-6.9 34.9S19.1 160 32 160l64 0 0 320c0 17.7 14.3 32 32 32s32-14.3 32-32l0-320 64 0c12.9 0 24.6-7.8 29.6-19.8s2.2-25.7-6.9-34.9l-96-96z"/></svg>',upload:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M352 173.3L352 384C352 401.7 337.7 416 320 416C302.3 416 288 401.7 288 384L288 173.3L246.6 214.7C234.1 227.2 213.8 227.2 201.3 214.7C188.8 202.2 188.8 181.9 201.3 169.4L297.3 73.4C309.8 60.9 330.1 60.9 342.6 73.4L438.6 169.4C451.1 181.9 451.1 202.2 438.6 214.7C426.1 227.2 405.8 227.2 393.3 214.7L352 173.3zM320 464C364.2 464 400 428.2 400 384L480 384C515.3 384 544 412.7 544 448L544 480C544 515.3 515.3 544 480 544L160 544C124.7 544 96 515.3 96 480L96 448C96 412.7 124.7 384 160 384L240 384C240 428.2 275.8 464 320 464zM464 488C477.3 488 488 477.3 488 464C488 450.7 477.3 440 464 440C450.7 440 440 450.7 440 464C440 477.3 450.7 488 464 488z"/></svg>',user:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M224 248a120 120 0 1 0 0-240 120 120 0 1 0 0 240zm-29.7 56C95.8 304 16 383.8 16 482.3 16 498.7 29.3 512 45.7 512l356.6 0c16.4 0 29.7-13.3 29.7-29.7 0-98.5-79.8-178.3-178.3-178.3l-59.4 0z"/></svg>',volume:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM441.1 107c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C443.3 170.7 464 210.9 464 256s-20.7 85.3-53.2 111.8c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5c43.2-35.2 70.9-88.9 70.9-149s-27.7-113.8-70.9-149zm-60.5 74.5c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C361.1 227.6 368 241 368 256s-6.9 28.4-17.7 37.3c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5C402.1 312.9 416 286.1 416 256s-13.9-56.9-35.5-74.5z"/></svg>',"volume-low":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM380.6 181.5c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C361.1 227.6 368 241 368 256s-6.9 28.4-17.7 37.3c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5C402.1 312.9 416 286.1 416 256s-13.9-56.9-35.5-74.5z"/></svg>',"volume-xmark":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM367 175c-9.4 9.4-9.4 24.6 0 33.9l47 47-47 47c-9.4 9.4-9.4 24.6 0 33.9s24.6 9.4 33.9 0l47-47 47 47c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-47-47 47-47c9.4-9.4 9.4-24.6 0-33.9s-24.6-9.4-33.9 0l-47 47-47-47c-9.4-9.4-24.6-9.4-33.9 0z"/></svg>',xmark:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M55.1 73.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L147.2 256 9.9 393.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192.5 301.3 329.9 438.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.8 256 375.1 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192.5 210.7 55.1 73.4z"/></svg>'},regular:{calendar:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M216 64C229.3 64 240 74.7 240 88L240 128L400 128L400 88C400 74.7 410.7 64 424 64C437.3 64 448 74.7 448 88L448 128L480 128C515.3 128 544 156.7 544 192L544 480C544 515.3 515.3 544 480 544L160 544C124.7 544 96 515.3 96 480L96 192C96 156.7 124.7 128 160 128L192 128L192 88C192 74.7 202.7 64 216 64zM216 176L160 176C151.2 176 144 183.2 144 192L144 240L496 240L496 192C496 183.2 488.8 176 480 176L216 176zM144 288L144 480C144 488.8 151.2 496 160 496L480 496C488.8 496 496 488.8 496 480L496 288L144 288z"/></svg>',"circle-question":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M464 256a208 208 0 1 0 -416 0 208 208 0 1 0 416 0zM0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zm256-80c-17.7 0-32 14.3-32 32 0 13.3-10.7 24-24 24s-24-10.7-24-24c0-44.2 35.8-80 80-80s80 35.8 80 80c0 47.2-36 67.2-56 74.5l0 3.8c0 13.3-10.7 24-24 24s-24-10.7-24-24l0-8.1c0-20.5 14.8-35.2 30.1-40.2 6.4-2.1 13.2-5.5 18.2-10.3 4.3-4.2 7.7-10 7.7-19.6 0-17.7-14.3-32-32-32zM224 368a32 32 0 1 1 64 0 32 32 0 1 1 -64 0z"/></svg>',"circle-xmark":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M256 48a208 208 0 1 1 0 416 208 208 0 1 1 0-416zm0 464a256 256 0 1 0 0-512 256 256 0 1 0 0 512zM167 167c-9.4 9.4-9.4 24.6 0 33.9l55 55-55 55c-9.4 9.4-9.4 24.6 0 33.9s24.6 9.4 33.9 0l55-55 55 55c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-55-55 55-55c9.4-9.4 9.4-24.6 0-33.9s-24.6-9.4-33.9 0l-55 55-55-55c-9.4-9.4-24.6-9.4-33.9 0z"/></svg>',clock:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M528 320C528 434.9 434.9 528 320 528C205.1 528 112 434.9 112 320C112 205.1 205.1 112 320 112C434.9 112 528 205.1 528 320zM64 320C64 461.4 178.6 576 320 576C461.4 576 576 461.4 576 320C576 178.6 461.4 64 320 64C178.6 64 64 178.6 64 320zM296 184L296 320C296 328 300 335.5 306.7 340L402.7 404C413.7 411.4 428.6 408.4 436 397.3C443.4 386.2 440.4 371.4 429.3 364L344 307.2L344 184C344 170.7 333.3 160 320 160C306.7 160 296 170.7 296 184z"/></svg>',copy:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M384 336l-192 0c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l133.5 0c4.2 0 8.3 1.7 11.3 4.7l58.5 58.5c3 3 4.7 7.1 4.7 11.3L400 320c0 8.8-7.2 16-16 16zM192 384l192 0c35.3 0 64-28.7 64-64l0-197.5c0-17-6.7-33.3-18.7-45.3L370.7 18.7C358.7 6.7 342.5 0 325.5 0L192 0c-35.3 0-64 28.7-64 64l0 256c0 35.3 28.7 64 64 64zM64 128c-35.3 0-64 28.7-64 64L0 448c0 35.3 28.7 64 64 64l192 0c35.3 0 64-28.7 64-64l0-16-48 0 0 16c0 8.8-7.2 16-16 16L64 464c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l16 0 0-48-16 0z"/></svg>',eye:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M288 80C222.8 80 169.2 109.6 128.1 147.7 89.6 183.5 63 226 49.4 256 63 286 89.6 328.5 128.1 364.3 169.2 402.4 222.8 432 288 432s118.8-29.6 159.9-67.7C486.4 328.5 513 286 526.6 256 513 226 486.4 183.5 447.9 147.7 406.8 109.6 353.2 80 288 80zM95.4 112.6C142.5 68.8 207.2 32 288 32s145.5 36.8 192.6 80.6c46.8 43.5 78.1 95.4 93 131.1 3.3 7.9 3.3 16.7 0 24.6-14.9 35.7-46.2 87.7-93 131.1-47.1 43.7-111.8 80.6-192.6 80.6S142.5 443.2 95.4 399.4c-46.8-43.5-78.1-95.4-93-131.1-3.3-7.9-3.3-16.7 0-24.6 14.9-35.7 46.2-87.7 93-131.1zM288 336c44.2 0 80-35.8 80-80 0-29.6-16.1-55.5-40-69.3-1.4 59.7-49.6 107.9-109.3 109.3 13.8 23.9 39.7 40 69.3 40zm-79.6-88.4c2.5 .3 5 .4 7.6 .4 35.3 0 64-28.7 64-64 0-2.6-.2-5.1-.4-7.6-37.4 3.9-67.2 33.7-71.1 71.1zm45.6-115c10.8-3 22.2-4.5 33.9-4.5 8.8 0 17.5 .9 25.8 2.6 .3 .1 .5 .1 .8 .2 57.9 12.2 101.4 63.7 101.4 125.2 0 70.7-57.3 128-128 128-61.6 0-113-43.5-125.2-101.4-1.8-8.6-2.8-17.5-2.8-26.6 0-11 1.4-21.8 4-32 .2-.7 .3-1.3 .5-1.9 11.9-43.4 46.1-77.6 89.5-89.5z"/></svg>',"eye-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-96.4-96.4c2.7-2.4 5.4-4.8 8-7.2 46.8-43.5 78.1-95.4 93-131.1 3.3-7.9 3.3-16.7 0-24.6-14.9-35.7-46.2-87.7-93-131.1-47.1-43.7-111.8-80.6-192.6-80.6-56.8 0-105.6 18.2-146 44.2L41-24.9zM176.9 111.1c32.1-18.9 69.2-31.1 111.1-31.1 65.2 0 118.8 29.6 159.9 67.7 38.5 35.7 65.1 78.3 78.6 108.3-13.6 30-40.2 72.5-78.6 108.3-3.1 2.8-6.2 5.6-9.4 8.4L393.8 328c14-20.5 22.2-45.3 22.2-72 0-70.7-57.3-128-128-128-26.7 0-51.5 8.2-72 22.2l-39.1-39.1zm182 182l-108-108c11.1-5.8 23.7-9.1 37.1-9.1 44.2 0 80 35.8 80 80 0 13.4-3.3 26-9.1 37.1zM103.4 173.2l-34-34c-32.6 36.8-55 75.8-66.9 104.5-3.3 7.9-3.3 16.7 0 24.6 14.9 35.7 46.2 87.7 93 131.1 47.1 43.7 111.8 80.6 192.6 80.6 37.3 0 71.2-7.9 101.5-20.6L352.2 422c-20 6.4-41.4 10-64.2 10-65.2 0-118.8-29.6-159.9-67.7-38.5-35.7-65.1-78.3-78.6-108.3 10.4-23.1 28.6-53.6 54-82.8z"/></svg>',star:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M288.1-32c9 0 17.3 5.1 21.4 13.1L383 125.3 542.9 150.7c8.9 1.4 16.3 7.7 19.1 16.3s.5 18-5.8 24.4L441.7 305.9 467 465.8c1.4 8.9-2.3 17.9-9.6 23.2s-17 6.1-25 2L288.1 417.6 143.8 491c-8 4.1-17.7 3.3-25-2s-11-14.2-9.6-23.2L134.4 305.9 20 191.4c-6.4-6.4-8.6-15.8-5.8-24.4s10.1-14.9 19.1-16.3l159.9-25.4 73.6-144.2c4.1-8 12.4-13.1 21.4-13.1zm0 76.8L230.3 158c-3.5 6.8-10 11.6-17.6 12.8l-125.5 20 89.8 89.9c5.4 5.4 7.9 13.1 6.7 20.7l-19.8 125.5 113.3-57.6c6.8-3.5 14.9-3.5 21.8 0l113.3 57.6-19.8-125.5c-1.2-7.6 1.3-15.3 6.7-20.7l89.8-89.9-125.5-20c-7.6-1.2-14.1-6-17.6-12.8L288.1 44.8z"/></svg>'}},bh=new Map,Y1={name:"system",resolver:(e,t="classic",n="solid")=>{let o=l=>{let a=l?.[n]?.[e]??(Yr[n]??Yr.solid)[e]??Yr.regular[e]??Yr.regular["circle-question"];return a?q1(a):""},s=yc(e,Ro(),qr()),r=gh[s];if(!r)return o();let i=bh.get(s);return i||(i=r().then(l=>l.default,()=>{}),bh.set(s,i)),i.then(o)},mutator:e=>{e.hasAttribute("fill")||e.setAttribute("fill","currentColor")}},Jr=Y1;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var xa=[fh,Jr],xc=new Set;function kc(e){xc.add(e)}function Sc(e){xc.delete(e)}function Qr(e){return xa.find(t=>t.name===e)}function ka(e,t){wh(e),xa.push({name:e,resolver:t.resolver,mutator:t.mutator,spriteSheet:t.spriteSheet}),xc.forEach(n=>{n.library===e&&n.setIcon()})}function wh(e){xa=xa.filter(t=>t.name!==e)}/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var{I:Lx}=ju;var vh=(e,t)=>t===void 0?e?._$litType$!==void 0:e?._$litType$===t;var yh=e=>e.strings===void 0;var J1={},xh=(e,t=J1)=>e._$AH=t;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ei=Symbol(),Sa=Symbol(),Cc,Ec=new Map,yt=class extends Ke{constructor(){super(...arguments),this.svg=null,this.autoWidth=!1,this.swapOpacity=!1,this.label="",this.library="default",this.rotate=0,this.resolveIcon=async(e,t)=>{let n;if(t?.spriteSheet){this.hasUpdated||await this.updateComplete,this.svg=ge`<svg part="svg">
        <use part="use" href="${e}"></use>
      </svg>`,await this.updateComplete;let o=this.shadowRoot.querySelector("[part='svg']");return typeof t.mutator=="function"&&t.mutator(o,this),this.svg}try{if(n=await fetch(e,{mode:"cors"}),!n.ok)return n.status===410?ei:Sa}catch{return Sa}try{let o=document.createElement("div");o.innerHTML=await n.text();let s=o.firstElementChild;if(s?.tagName?.toLowerCase()!=="svg")return ei;Cc||(Cc=new DOMParser);let i=Cc.parseFromString(s.outerHTML,"text/html").body.querySelector("svg");return i?(i.part.add("svg"),document.adoptNode(i)):ei}catch{return ei}}}connectedCallback(){super.connectedCallback(),kc(this)}firstUpdated(e){super.firstUpdated(e),this.hasAttribute("rotate")&&this.style.setProperty("--rotate-angle",`${this.rotate}deg`),this.setIcon()}disconnectedCallback(){super.disconnectedCallback(),Sc(this)}async getIconSource(){let e=Qr(this.library),t=this.family||Ro();if(this.name&&e){let n=this.canvas==="auto"||this.autoWidth,o;try{o=await e.resolver(this.name,t,this.variant,n)}catch{o=void 0}return{url:o,fromLibrary:!0}}return{url:this.src,fromLibrary:!1}}handleLabelChange(){typeof this.label=="string"&&this.label.length>0?(this.setAttribute("role","img"),this.setAttribute("aria-label",this.label),this.removeAttribute("aria-hidden")):(this.removeAttribute("role"),this.removeAttribute("aria-label"),this.setAttribute("aria-hidden","true"))}async setIcon(){let{url:e,fromLibrary:t}=await this.getIconSource(),n=t?Qr(this.library):void 0;if(!e){this.svg=null;return}let o=Ec.get(e);o||(o=this.resolveIcon(e,n),Ec.set(e,o));let s=await o;s===Sa&&Ec.delete(e);let r=await this.getIconSource();if(e===r.url){if(vh(s)){this.svg=s;return}switch(s){case Sa:case ei:this.svg=null,this.dispatchEvent(new ch);break;default:this.svg=s.cloneNode(!0),n?.mutator?.(this.svg,this),this.dispatchEvent(new dh)}}}willUpdate(e){return this.style||this.setStyleProperty("--rotate-angle",`${this.rotate}deg`),super.willUpdate(e)}updated(e){super.updated(e);let t=Qr(this.library);this.hasAttribute("rotate")&&this.style.setProperty("--rotate-angle",`${this.rotate}deg`);let n=this.shadowRoot?.querySelector("svg");n&&t?.mutator?.(n,this)}render(){return this.hasUpdated?this.svg:ge`<svg part="svg" width="16" height="16" viewBox="0 0 16 16"></svg>`}};yt.css=ph;k([it()],yt.prototype,"svg",2);k([E({reflect:!0})],yt.prototype,"name",2);k([E({reflect:!0})],yt.prototype,"family",2);k([E({reflect:!0})],yt.prototype,"variant",2);k([E({reflect:!0})],yt.prototype,"canvas",2);k([E({attribute:"auto-width",type:Boolean,reflect:!0})],yt.prototype,"autoWidth",2);k([E({attribute:"swap-opacity",type:Boolean,reflect:!0})],yt.prototype,"swapOpacity",2);k([E()],yt.prototype,"src",2);k([E()],yt.prototype,"label",2);k([E({reflect:!0})],yt.prototype,"library",2);k([E({type:Number,reflect:!0})],yt.prototype,"rotate",2);k([E({type:String,reflect:!0})],yt.prototype,"flip",2);k([E({type:String,reflect:!0})],yt.prototype,"animation",2);k([Ae("label")],yt.prototype,"handleLabelChange",1);k([Ae(["family","name","library","variant","src","autoWidth","canvas","swapOpacity"],{waitUntilFirstUpdate:!0})],yt.prototype,"setIcon",1);yt=k([Ve("wa-icon")],yt);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var kh=Le`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Sh=class extends Event{constructor(){super("wa-clear",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ch=(e={})=>{let{validationElement:t,validationProperty:n}=e;t||typeof document<"u"&&"createElement"in document&&(t=Object.assign(document.createElement("input"),{required:!0})),n||(n="value");let o={observedAttributes:["required"],message:t?.validationMessage,checkValidity(s){let r={message:"",isValid:!0,invalidKeys:[]};return(s.required??s.hasAttribute("required"))&&!s[n]&&(r.message=typeof o.message=="function"?o.message(s):o.message||"",r.isValid=!1,r.invalidKeys.push("valueMissing")),r}};return o};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Xs=Le`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ks=class extends Event{constructor(){super("wa-show",{bubbles:!0,cancelable:!0,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var qs=class extends Event{constructor(e){super("wa-hide",{bubbles:!0,cancelable:!0,composed:!0}),this.detail=e}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ys=class extends Event{constructor(){super("wa-after-hide",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Js=class extends Event{constructor(){super("wa-after-show",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ds=[];function Ca(e){Qs(e),ds.push(e)}function Qs(e){for(let t=ds.length-1;t>=0;t--)if(ds[t]===e){ds.splice(t,1);break}}function Ea(e){return ds.length>0&&ds[ds.length-1]===e}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function po(e,t){return new Promise(n=>{function o(s){s.target===e&&(e.removeEventListener(t,o),n())}e.addEventListener(t,o)})}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */async function $c(e,t,n){return e.animate(t,n).finished.catch(()=>{})}async function er(e,t){e.getAnimations(),e.classList.add(t),await new Promise(o=>requestAnimationFrame(()=>o()));let n=[];for(let o of e.getAnimations())o instanceof CSSAnimation&&o.effect?.getComputedTiming().endTime!==1/0&&n.push(o.finished);await Promise.allSettled(n),e.classList.remove(t)}function Lc(e){return e=e.toString().toLowerCase(),e.indexOf("ms")>-1?parseFloat(e)||0:e.indexOf("s")>-1?(parseFloat(e)||0)*1e3:parseFloat(e)||0}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var ti=class extends Un{constructor(t){if(super(t),this.it=Xe,t.type!==ln.CHILD)throw Error(this.constructor.directiveName+"() can only be used in child bindings")}render(t){if(t===Xe||t==null)return this._t=void 0,this.it=t;if(t===Lt)return t;if(typeof t!="string")throw Error(this.constructor.directiveName+"() called with a non-string value");if(t===this.it)return this._t;this.it=t;let n=[t];return n.raw=n,this._t={_$litType$:this.constructor.resultType,strings:n,values:[]}}};ti.directiveName="unsafeHTML",ti.resultType=1;var Eh=Mo(ti);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Pe=class extends vt{constructor(){super(...arguments),this.assumeInteractionOn=["blur","input"],this.cachedOptions=null,this.hasSlotController=new Oo(this,"hint","label"),this.localize=new ft(this),this.selectionOrder=new Map,this.typeToSelectString="",this.slotChangePending=!1,this.displayLabel="",this.selectedOptions=[],this.name="",this._defaultValue=null,this.size="m",this.placeholder="",this.multiple=!1,this.maxOptionsVisible=3,this.disabled=!1,this.withClear=!1,this.open=!1,this.appearance="outlined",this.pill=!1,this.label="",this.placement="bottom",this.hint="",this.withLabel=!1,this.withHint=!1,this.required=!1,this.getTag=e=>ge`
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
      `,this.handleDocumentFocusIn=e=>{let t=e.composedPath();this&&!t.includes(this)&&this.hide()},this.handleDocumentKeyDown=e=>{let t=e.target,n=t.closest('[part~="clear-button"]')!==null,o=t.closest("wa-button")!==null;if(!(n||o)){if(e.key==="Escape"&&this.open&&Ea(this)&&(e.preventDefault(),e.stopPropagation(),this.hide(),this.displayInput.focus({preventScroll:!0})),e.key==="Enter"||e.key===" "&&this.typeToSelectString===""){if(e.preventDefault(),e.stopImmediatePropagation(),!this.open){this.show();return}this.currentOption&&!this.currentOption.disabled&&(this.valueHasChanged=!0,this.hasInteracted=!0,this.multiple?this.toggleOptionSelection(this.currentOption):this.setSelectedOptions(this.currentOption),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.multiple||(this.hide(),this.displayInput.focus({preventScroll:!0})));return}if(["ArrowUp","ArrowDown","Home","End"].includes(e.key)){let s=this.getAllOptions(),r=s.indexOf(this.currentOption),i=Math.max(0,r);if(e.preventDefault(),!this.open&&(this.show(),this.currentOption))return;e.key==="ArrowDown"?(i=r+1,i>s.length-1&&(i=0)):e.key==="ArrowUp"?(i=r-1,i<0&&(i=s.length-1)):e.key==="Home"?i=0:e.key==="End"&&(i=s.length-1),this.setCurrentOption(s[i])}if(e.key?.length===1||e.key==="Backspace"){let s=this.getAllOptions();if(e.metaKey||e.ctrlKey||e.altKey)return;if(!this.open){if(e.key==="Backspace")return;this.show()}e.stopPropagation(),e.preventDefault(),clearTimeout(this.typeToSelectTimeout),this.typeToSelectTimeout=window.setTimeout(()=>this.typeToSelectString="",1e3),e.key==="Backspace"?this.typeToSelectString=this.typeToSelectString.slice(0,-1):this.typeToSelectString+=e.key.toLowerCase();for(let r of s)if(r.label.toLowerCase().startsWith(this.typeToSelectString)){this.setCurrentOption(r);break}}}},this.handleDocumentMouseDown=e=>{let t=e.composedPath();this&&!t.includes(this)&&this.hide()}}static get validators(){let e=[Ch({validationElement:Object.assign(document.createElement("select"),{required:!0})})];return[...super.validators,...e]}get validationTarget(){return this.valueInput}set defaultValue(e){this._defaultValue=this.convertDefaultValue(e)}get defaultValue(){return this.convertDefaultValue(this._defaultValue)}rawValuesEqual(e,t){return e==null&&t==null?!0:e==null||t==null||e.length!==t.length?!1:e.every((n,o)=>n===t[o])}convertDefaultValue(e){return!(this.multiple||this.hasAttribute("multiple"))&&Array.isArray(e)&&(e=e[0]),e}set value(e){let t=this.value;e instanceof FormData&&(e=e.getAll(this.name)),e!=null&&!Array.isArray(e)&&(e=[e]);let n=this._value;this._value=e??null,this.rawValuesEqual(n,this._value)||(this.valueHasChanged=!0,this.requestUpdate("value",t))}get value(){let e=this._value??this.defaultValue??null;e!=null&&(e=Array.isArray(e)?e:[e]),this.optionValues=new Set(this.getAllOptions().filter(n=>!n.disabled).map(n=>n.value));let t=e;return e!=null&&(t=e.filter(n=>this.optionValues.has(n)),t=this.multiple?t:t[0],t=t??null),t}handleSizeChange(){Gn(this.localName,this.size)}connectedCallback(){super.connectedCallback(),this.processSlotChange(),this.open=!1}disconnectedCallback(){super.disconnectedCallback(),this.removeOpenListeners(),this.cachedOptions=null}updateDefaultValue(){let t=this.getAllOptions().filter(n=>n.hasAttribute("selected")||n.defaultSelected);if(t.length>0){let n=t.map(o=>o.value);this._defaultValue=this.multiple?n:n[0]}this.hasAttribute("value")&&(this._defaultValue=this.getAttribute("value")||null)}addOpenListeners(){document.addEventListener("focusin",this.handleDocumentFocusIn),document.addEventListener("keydown",this.handleDocumentKeyDown),document.addEventListener("mousedown",this.handleDocumentMouseDown),Ca(this),this.getRootNode()!==document&&this.getRootNode().addEventListener("focusin",this.handleDocumentFocusIn)}removeOpenListeners(){document.removeEventListener("focusin",this.handleDocumentFocusIn),document.removeEventListener("keydown",this.handleDocumentKeyDown),document.removeEventListener("mousedown",this.handleDocumentMouseDown),Qs(this),this.getRootNode()!==document&&this.getRootNode().removeEventListener("focusin",this.handleDocumentFocusIn)}handleFocus(){this.displayInput.setSelectionRange(0,0)}handleLabelClick(){this.displayInput.focus()}handleComboboxClick(e){e.preventDefault()}handleComboboxMouseDown(e){let n=e.composedPath().some(o=>o instanceof Element&&o.tagName.toLowerCase()==="wa-button");this.disabled||n||(e.preventDefault(),this.displayInput.focus({preventScroll:!0}),this.open=!this.open)}handleComboboxKeyDown(e){e.stopPropagation(),this.handleDocumentKeyDown(e)}handleClearClick(e){e.stopPropagation(),this.hasInteracted=!0,this.valueHasChanged=!0,this.value!==null&&(this.displayLabel="",this.selectionOrder.clear(),this.setSelectedOptions([]),this.displayInput.focus({preventScroll:!0}),this.updateComplete.then(()=>{this.dispatchEvent(new Sh),this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}))}handleClearMouseDown(e){e.stopPropagation(),e.preventDefault()}handleOptionClick(e){let n=e.target.closest("wa-option");n&&!n.disabled&&(this.hasInteracted=!0,this.valueHasChanged=!0,this.multiple?this.toggleOptionSelection(n):this.setSelectedOptions(n),this.updateComplete.then(()=>this.displayInput.focus({preventScroll:!0})),this.requestUpdate("value"),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.multiple||(this.hide(),this.displayInput.focus({preventScroll:!0})))}handleDefaultSlotChange(){this.slotChangePending||(this.slotChangePending=!0,queueMicrotask(()=>{this.slotChangePending=!1,this.processSlotChange()}))}processSlotChange(){if(customElements.get("wa-option")||customElements.whenDefined("wa-option").then(()=>this.handleDefaultSlotChange()),this.didSSR&&!this.hasUpdated){this.updateComplete.then(()=>{this.handleDefaultSlotChange()});return}this.cachedOptions=null;let e=this.getAllOptions();this.updateDefaultValue();let t=this.value;if(t==null||!this.valueHasChanged&&!this.hasInteracted){this.selectionChanged();return}Array.isArray(t)||(t=[t]);let n=e.filter(o=>t.includes(o.value));this.setSelectedOptions(n)}handleTagRemove(e,t){if(e.stopPropagation(),this.disabled)return;this.hasInteracted=!0,this.valueHasChanged=!0;let n=t;if(!n){let o=e.target.closest("wa-tag[data-value]");if(o){let s=o.dataset.value;n=this.selectedOptions.find(r=>r.value===s)}}n&&(this.toggleOptionSelection(n,!1),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}))}getAllOptions(){return this.cachedOptions?this.cachedOptions:this?.querySelectorAll?(this.cachedOptions=[...this.querySelectorAll("wa-option")],this.cachedOptions):[]}getFirstOption(){return this.querySelector("wa-option")}setCurrentOption(e){this.getAllOptions().forEach(n=>{n.current=!1,n.tabIndex=-1}),e&&(this.currentOption=e,e.current=!0,e.tabIndex=0,e.focus({preventScroll:!0}),this.open&&!this.listbox.hidden&&ls(e,this.listbox,"vertical","auto"))}setSelectedOptions(e){let t=this.getAllOptions(),n=Array.isArray(e)?e:[e];t.forEach(o=>{n.includes(o)||(o.selected=!1)}),n.length&&n.forEach(o=>o.selected=!0),this.selectionChanged()}toggleOptionSelection(e,t){t===!0||t===!1?e.selected=t:e.selected=!e.selected,this.selectionChanged()}selectionChanged(){let t=this.getAllOptions().filter(i=>{if(!this.hasInteracted&&!this.valueHasChanged){let l=this.defaultValue,a=Array.isArray(l)?l:[l];return i.hasAttribute("selected")||i.defaultSelected||i.selected||a?.includes(i.value)}return i.selected}),n=new Set(t.map(i=>i.value));for(let i of this.selectionOrder.keys())n.has(i)||this.selectionOrder.delete(i);let s=(this.selectionOrder.size>0?Math.max(...this.selectionOrder.values()):-1)+1;for(let i of t)this.selectionOrder.has(i.value)||this.selectionOrder.set(i.value,s++);this.selectedOptions=t.sort((i,l)=>{let a=this.selectionOrder.get(i.value)??0,c=this.selectionOrder.get(l.value)??0;return a-c});let r=new Set(this.selectedOptions.map(i=>i.value));if(r.size>0||this._value){let i=this._value;if(this._value==null){let l=this.defaultValue??[];this._value=Array.isArray(l)?l:[l]}this._value=this._value?.filter(l=>!this.optionValues?.has(l))??null,this._value?.unshift(...r),this.requestUpdate("value",i)}if(this.multiple)this.placeholder&&!this.value?.length?this.displayLabel="":this.displayLabel=this.localize.term("numOptionsSelected",this.selectedOptions.length);else{let i=this.selectedOptions[0];this.displayLabel=i?.label??""}this.updateComplete.then(()=>{this.updateValidity()})}get tags(){return this.selectedOptions.map((e,t)=>{if(t<this.maxOptionsVisible||this.maxOptionsVisible<=0){let n=this.getTag(e,t);return n?typeof n=="string"?Eh(n):n:null}else if(t===this.maxOptionsVisible)return ge`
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
        `;return null})}updated(e){super.updated(e),(e.has("value")||e.has("displayLabel"))&&this.customStates.set("blank",!this.value&&!this.displayLabel)}handleDisabledChange(){this.disabled&&this.open&&(this.open=!1)}handleValueChange(){let e=this.getAllOptions(),t=Array.isArray(this.value)?this.value:[this.value],n=e.filter(o=>t.includes(o.value));this.setSelectedOptions(n),this.updateValidity()}async handleOpenChange(){if(this.open&&!this.disabled){this.setCurrentOption(this.selectedOptions[0]||this.getFirstOption());let e=new Ks;if(this.dispatchEvent(e),e.defaultPrevented){this.open=!1;return}this.addOpenListeners(),this.listbox.hidden=!1,this.popup.active=!0,requestAnimationFrame(()=>{this.setCurrentOption(this.currentOption)}),await er(this.popup.popup,"show"),this.currentOption&&ls(this.currentOption,this.listbox,"vertical","auto"),this.dispatchEvent(new Js)}else{let e=new qs;if(this.dispatchEvent(e),e.defaultPrevented){this.open=!1;return}this.removeOpenListeners(),await er(this.popup.popup,"hide"),this.listbox.hidden=!0,this.popup.active=!1,this.dispatchEvent(new Ys)}}async show(){if(this.open||this.disabled){this.open=!1;return}return this.open=!0,po(this,"wa-after-show")}async hide(){if(!this.open||this.disabled){this.open=!1;return}return this.open=!1,po(this,"wa-after-hide")}focus(e){this.displayInput.focus(e)}blur(){this.displayInput.blur()}formResetCallback(){this.selectionOrder.clear(),this.value=this.defaultValue,super.formResetCallback(),this.handleValueChange(),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))})}render(){let e=this.hasSlotController.test("label","withLabel"),t=this.hasSlotController.test("hint","withHint"),n=this.label?!0:!!e,o=this.hint?!0:!!t,s=(this.hasUpdated||!1)&&this.withClear&&!this.disabled&&(this.displayLabel||this.value&&this.value.length>0);return ge`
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
              ${this.multiple&&this.hasUpdated?ge`<div part="tags" class="tags" @wa-remove=${this.handleTagRemove}>${this.tags}</div>`:""}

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

              ${s?ge`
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
    `}};Pe.css=[kh,Xs,Zn];k([Ee(".select")],Pe.prototype,"popup",2);k([Ee(".combobox")],Pe.prototype,"combobox",2);k([Ee(".display-input")],Pe.prototype,"displayInput",2);k([Ee(".value-input")],Pe.prototype,"valueInput",2);k([Ee(".listbox")],Pe.prototype,"listbox",2);k([it()],Pe.prototype,"displayLabel",2);k([it()],Pe.prototype,"currentOption",2);k([it()],Pe.prototype,"selectedOptions",2);k([E({reflect:!0})],Pe.prototype,"name",2);k([E({attribute:!1})],Pe.prototype,"defaultValue",1);k([E({attribute:"value",reflect:!1})],Pe.prototype,"value",1);k([E({reflect:!0})],Pe.prototype,"size",2);k([Ae("size")],Pe.prototype,"handleSizeChange",1);k([E()],Pe.prototype,"placeholder",2);k([E({type:Boolean,reflect:!0})],Pe.prototype,"multiple",2);k([E({attribute:"max-options-visible",type:Number})],Pe.prototype,"maxOptionsVisible",2);k([E({type:Boolean})],Pe.prototype,"disabled",2);k([E({attribute:"with-clear",type:Boolean})],Pe.prototype,"withClear",2);k([E({type:Boolean,reflect:!0})],Pe.prototype,"open",2);k([E({reflect:!0})],Pe.prototype,"appearance",2);k([E({type:Boolean,reflect:!0})],Pe.prototype,"pill",2);k([E()],Pe.prototype,"label",2);k([E({reflect:!0})],Pe.prototype,"placement",2);k([E({attribute:"hint"})],Pe.prototype,"hint",2);k([E({attribute:"with-label",type:Boolean})],Pe.prototype,"withLabel",2);k([E({attribute:"with-hint",type:Boolean})],Pe.prototype,"withHint",2);k([E({type:Boolean,reflect:!0})],Pe.prototype,"required",2);k([E({attribute:!1})],Pe.prototype,"getTag",2);k([Ae("disabled",{waitUntilFirstUpdate:!0})],Pe.prototype,"handleDisabledChange",1);k([Ae("value",{waitUntilFirstUpdate:!0})],Pe.prototype,"handleValueChange",1);k([Ae("open",{waitUntilFirstUpdate:!0})],Pe.prototype,"handleOpenChange",1);Pe=k([Ve("wa-select")],Pe);Pe.disableWarning?.("change-in-update");/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var $h=class extends Event{constructor(){super("wa-remove",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Lh=Le`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var uo=class extends Ke{constructor(){super(...arguments),this.localize=new ft(this),this.variant="neutral",this.appearance="filled-outlined",this.size="m",this.pill=!1,this.withRemove=!1}handleSizeChange(){Gn(this.localName,this.size)}handleRemoveClick(){this.dispatchEvent(new $h)}render(){return ge`
      <slot part="content" class="content"></slot>

      ${this.withRemove?ge`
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
    `}};uo.css=[Lh,va,Zn];k([E({reflect:!0})],uo.prototype,"variant",2);k([E({reflect:!0})],uo.prototype,"appearance",2);k([E({reflect:!0})],uo.prototype,"size",2);k([Ae("size")],uo.prototype,"handleSizeChange",1);k([E({type:Boolean,reflect:!0})],uo.prototype,"pill",2);k([E({attribute:"with-remove",type:Boolean})],uo.prototype,"withRemove",2);uo=k([Ve("wa-tag")],uo);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ah=Le`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function ni(e,t=0){if(!e||!globalThis.Node)return"";if(typeof e[Symbol.iterator]=="function")return(Array.isArray(e)?e:[...e]).map(s=>ni(s,--t)).join("");let n=e;if(n.nodeType===Node.TEXT_NODE)return n.textContent??"";if(n.nodeType===Node.ELEMENT_NODE){let o=n;if(o.hasAttribute("slot")||o.matches("style, script"))return"";if(o instanceof HTMLSlotElement){let s=o.assignedNodes({flatten:!0});if(s.length>0)return ni(s,--t)}return t>-1?ni(o,--t):o.textContent??""}return n.hasChildNodes()?ni(n.childNodes,--t):""}var Ln=class extends Ke{constructor(){super(...arguments),this.localize=new ft(this),this.cachedDefaultLabel="",this.isInitialized=!1,this.isDefaultLabelDirty=!0,this.current=!1,this.value="",this.disabled=!1,this.selected=!1,this.defaultSelected=!1,this._label="",this.handleHover=e=>{e.type==="mouseenter"?this.customStates.set("hover",!0):e.type==="mouseleave"&&this.customStates.set("hover",!1)}}set label(e){let t=this._label;this._label=e||"",this._label!==t&&this.requestUpdate("label",t)}get label(){return this._label?this._label:this.defaultLabel}get defaultLabel(){return(this.isDefaultLabelDirty||!this.cachedDefaultLabel)&&this.updateDefaultLabel(),this.cachedDefaultLabel}connectedCallback(){super.connectedCallback(),this.setAttribute("role","option"),this.setAttribute("aria-selected","false"),this.addEventListener("mouseenter",this.handleHover),this.addEventListener("mouseleave",this.handleHover)}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener("mouseenter",this.handleHover),this.removeEventListener("mouseleave",this.handleHover)}handleDefaultSlotChange(){if(this.isDefaultLabelDirty=!0,!this.isInitialized){this.isInitialized=!0;return}let e=this.closest("wa-select, wa-combobox");e&&customElements.whenDefined(e.localName).then(()=>e.handleDefaultSlotChange?.())}willUpdate(e){e.has("defaultSelected")&&(this.didSSR&&this.hasUpdated||!this.didSSR)&&this.syncDefaultSelected(),super.willUpdate(e)}syncDefaultSelected(){if("closest"in this&&!this.closest("wa-combobox, wa-select")?.hasInteracted&&this.defaultSelected){let e=this.selected;this.selected=this.defaultSelected,this.requestUpdate("selected",e)}}updated(e){e.has("disabled")&&(this.setAttribute("aria-disabled",this.disabled?"true":"false"),this.customStates.set("disabled",this.disabled)),e.has("selected")&&(this.setAttribute("aria-selected",this.selected?"true":"false"),this.customStates.set("selected",this.selected)),e.has("value")&&(typeof this.value!="string"&&(this.value=String(this.value)),this.handleDefaultSlotChange()),e.has("current")&&this.customStates.set("current",this.current),super.updated(e)}async firstUpdated(e){if(super.firstUpdated(e),this.didSSR&&!this.hasUpdated?(await this.updateComplete,this.syncDefaultSelected()):this.syncDefaultSelected(),this.selected&&!this.defaultSelected){let t=this.closest("wa-select, wa-combobox");t&&!t.hasInteracted&&(await customElements.whenDefined(t?.localName),await t.updateComplete,t.selectionChanged?.())}}updateDefaultLabel(){let e=this.cachedDefaultLabel;this.cachedDefaultLabel=ni(this).trim(),this.isDefaultLabelDirty=!1;let t=this.cachedDefaultLabel!==e;return!this._label&&t&&this.requestUpdate("label",e),t}render(){let e=this.selected;return this.didSSR&&!this.hasUpdated?(this.updateComplete.then(()=>{this.requestUpdate()}),Xe):ge`
      ${e?ge`<wa-icon
            part="checked-icon"
            class="check"
            name="check"
            library="system"
            variant="solid"
            aria-hidden="true"
          ></wa-icon>`:ge`<span part="checked-icon" class="check" aria-hidden="true"></span>`}
      <slot part="start" name="start" class="start"></slot>
      <slot part="label" class="label" @slotchange=${this.handleDefaultSlotChange}></slot>
      <slot part="end" name="end" class="end"></slot>
    `}};Ln.css=Ah;k([Ee(".label")],Ln.prototype,"defaultSlot",2);k([it()],Ln.prototype,"current",2);k([E({reflect:!0})],Ln.prototype,"value",2);k([E({type:Boolean})],Ln.prototype,"disabled",2);k([E({type:Boolean,attribute:!1})],Ln.prototype,"selected",2);k([E({type:Boolean,attribute:"selected"})],Ln.prototype,"defaultSelected",2);k([E()],Ln.prototype,"label",1);Ln=k([Ve("wa-option")],Ln);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Mh=class extends Event{constructor(){super("wa-reposition",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Th=Le`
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
`;var Xn=Math.min,An=Math.max,si=Math.round,ri=Math.floor,Kn=e=>({x:e,y:e}),Q1={left:"right",right:"left",bottom:"top",top:"bottom"};function Ac(e,t,n){return An(e,Xn(t,n))}function ps(e,t){return typeof e=="function"?e(t):e}function _o(e){return e.split("-")[0]}function us(e){return e.split("-")[1]}function Mc(e){return e==="x"?"y":"x"}function La(e){return e==="y"?"height":"width"}function qn(e){let t=e[0];return t==="t"||t==="b"?"y":"x"}function Aa(e){return Mc(qn(e))}function _h(e,t,n){n===void 0&&(n=!1);let o=us(e),s=Aa(e),r=La(s),i=s==="x"?o===(n?"end":"start")?"right":"left":o==="start"?"bottom":"top";return t.reference[r]>t.floating[r]&&(i=oi(i)),[i,oi(i)]}function Ph(e){let t=oi(e);return[$a(e),t,$a(t)]}function $a(e){return e.includes("start")?e.replace("start","end"):e.replace("end","start")}var Oh=["left","right"],Rh=["right","left"],e2=["top","bottom"],t2=["bottom","top"];function n2(e,t,n){switch(e){case"top":case"bottom":return n?t?Rh:Oh:t?Oh:Rh;case"left":case"right":return t?e2:t2;default:return[]}}function Ih(e,t,n,o){let s=us(e),r=n2(_o(e),n==="start",o);return s&&(r=r.map(i=>i+"-"+s),t&&(r=r.concat(r.map($a)))),r}function oi(e){let t=_o(e);return Q1[t]+e.slice(t.length)}function o2(e){var t,n,o,s;return{top:(t=e.top)!=null?t:0,right:(n=e.right)!=null?n:0,bottom:(o=e.bottom)!=null?o:0,left:(s=e.left)!=null?s:0}}function Tc(e){return typeof e!="number"?o2(e):{top:e,right:e,bottom:e,left:e}}function hs(e){let{x:t,y:n,width:o,height:s}=e;return{width:o,height:s,top:n,left:t,right:t+o,bottom:n+s,x:t,y:n}}function zh(e,t,n){let{reference:o,floating:s}=e,r=qn(t),i=Aa(t),l=La(i),a=_o(t),c=r==="y",p=o.x+o.width/2-s.width/2,d=o.y+o.height/2-s.height/2,u=o[l]/2-s[l]/2,h;switch(a){case"top":h={x:p,y:o.y-s.height};break;case"bottom":h={x:p,y:o.y+o.height};break;case"right":h={x:o.x+o.width,y:d};break;case"left":h={x:o.x-s.width,y:d};break;default:h={x:o.x,y:o.y}}let f=us(t);return f&&(h[i]+=u*(f==="end"?1:-1)*(n&&c?-1:1)),h}async function Nh(e,t){var n;t===void 0&&(t={});let{x:o,y:s,platform:r,rects:i,elements:l,strategy:a}=e,{boundary:c="clippingAncestors",rootBoundary:p="viewport",elementContext:d="floating",altBoundary:u=!1,padding:h=0}=ps(t,e),f=Tc(h),b=l[u?d==="floating"?"reference":"floating":d],w=hs(await r.getClippingRect({element:(n=await(r.isElement==null?void 0:r.isElement(b)))==null||n?b:b.contextElement||await(r.getDocumentElement==null?void 0:r.getDocumentElement(l.floating)),boundary:c,rootBoundary:p,strategy:a})),y=d==="floating"?{x:o,y:s,width:i.floating.width,height:i.floating.height}:i.reference,g=await(r.getOffsetParent==null?void 0:r.getOffsetParent(l.floating)),v=await(r.isElement==null?void 0:r.isElement(g))&&await(r.getScale==null?void 0:r.getScale(g))||{x:1,y:1},x=hs(r.convertOffsetParentRelativeRectToViewportRelativeRect?await r.convertOffsetParentRelativeRectToViewportRelativeRect({elements:l,rect:y,offsetParent:g,strategy:a}):y);return{top:(w.top-x.top+f.top)/v.y,bottom:(x.bottom-w.bottom+f.bottom)/v.y,left:(w.left-x.left+f.left)/v.x,right:(x.right-w.right+f.right)/v.x}}var s2=50,Fh=async(e,t,n)=>{let{placement:o="bottom",strategy:s="absolute",middleware:r=[],platform:i}=n,l=i.detectOverflow?i:{...i,detectOverflow:Nh},a=await(i.isRTL==null?void 0:i.isRTL(t)),c=await i.getElementRects({reference:e,floating:t,strategy:s}),{x:p,y:d}=zh(c,o,a),u=o,h=0,f={};for(let m=0;m<r.length;m++){let b=r[m];if(!b)continue;let{name:w,fn:y}=b,{x:g,y:v,data:x,reset:S}=await y({x:p,y:d,initialPlacement:o,placement:u,strategy:s,middlewareData:f,rects:c,platform:l,elements:{reference:e,floating:t}});p=g??p,d=v??d,f[w]={...f[w],...x},S&&h<s2&&(h++,typeof S=="object"&&(S.placement&&(u=S.placement),S.rects&&(c=S.rects===!0?await i.getElementRects({reference:e,floating:t,strategy:s}):S.rects),{x:p,y:d}=zh(c,u,a)),m=-1)}return{x:p,y:d,placement:u,strategy:s,middlewareData:f}},Bh=e=>({name:"arrow",options:e,async fn(t){let{x:n,y:o,placement:s,rects:r,platform:i,elements:l,middlewareData:a}=t,{element:c,padding:p=0}=ps(e,t)||{};if(c==null)return{};let d=Tc(p),u={x:n,y:o},h=Aa(s),f=La(h),m=await i.getDimensions(c),b=h==="y",w=b?"top":"left",y=b?"bottom":"right",g=b?"clientHeight":"clientWidth",v=r.reference[f]+r.reference[h]-u[h]-r.floating[f],x=u[h]-r.reference[h],S=await(i.getOffsetParent==null?void 0:i.getOffsetParent(c)),A=S?S[g]:0;(!A||!await(i.isElement==null?void 0:i.isElement(S)))&&(A=l.floating[g]||r.floating[f]);let L=v/2-x/2,U=A/2-m[f]/2-1,X=Xn(d[w],U),de=Xn(d[y],U),Ce=A-m[f]-de,we=A/2-m[f]/2+L,M=Ac(X,we,Ce),D=!a.arrow&&us(s)!=null&&we!==M&&r.reference[f]/2-(we<X?X:de)-m[f]/2<0,Y=D?we<X?we-X:we-Ce:0;return{[h]:u[h]+Y,data:{[h]:M,centerOffset:we-M-Y,...D&&{alignmentOffset:Y}},reset:D}}});var Dh=function(e){return e===void 0&&(e={}),{name:"flip",options:e,async fn(t){var n,o;let{placement:s,middlewareData:r,rects:i,initialPlacement:l,platform:a,elements:c}=t,{mainAxis:p=!0,crossAxis:d=!0,fallbackPlacements:u,fallbackStrategy:h="bestFit",fallbackAxisSideDirection:f="none",flipAlignment:m=!0,...b}=ps(e,t);if((n=r.arrow)!=null&&n.alignmentOffset)return{};let w=_o(s),y=qn(l),g=_o(l)===l,v=await(a.isRTL==null?void 0:a.isRTL(c.floating)),x=u||(g||!m?[oi(l)]:Ph(l)),S=f!=="none";!u&&S&&x.push(...Ih(l,m,f,v));let A=[l,...x],L=await a.detectOverflow(t,b),U=[],X=((o=r.flip)==null?void 0:o.overflows)||[];if(p&&U.push(L[w]),d){let M=_h(s,i,v);U.push(L[M[0]],L[M[1]])}if(X=[...X,{placement:s,overflows:U}],!U.every(M=>M<=0)){var de,Ce;let M=(((de=r.flip)==null?void 0:de.index)||0)+1,D=A[M];if(D&&(!(d==="alignment"?y!==qn(D):!1)||X.every(V=>qn(V.placement)===y?V.overflows[0]>0:!0)))return{data:{index:M,overflows:X},reset:{placement:D}};let Y=(Ce=X.filter(G=>G.overflows[0]<=0).sort((G,V)=>G.overflows[1]-V.overflows[1])[0])==null?void 0:Ce.placement;if(!Y)switch(h){case"bestFit":{var we;let G=(we=X.filter(V=>{if(S){let W=qn(V.placement);return W===y||W==="y"}return!0}).map(V=>[V.placement,V.overflows.filter(W=>W>0).reduce((W,xe)=>W+xe,0)]).sort((V,W)=>V[1]-W[1])[0])==null?void 0:we[0];G&&(Y=G);break}case"initialPlacement":Y=l;break}if(s!==Y)return{reset:{placement:Y}}}return{}}}};var r2=new Set(["left","top"]);async function i2(e,t){let{placement:n,platform:o,elements:s}=e,r=await(o.isRTL==null?void 0:o.isRTL(s.floating)),i=_o(n),l=us(n),a=qn(n)==="y",c=r2.has(i)?-1:1,p=r&&a?-1:1,d=ps(t,e),{mainAxis:u,crossAxis:h,alignmentAxis:f}=typeof d=="number"?{mainAxis:d,crossAxis:0,alignmentAxis:null}:{mainAxis:d.mainAxis||0,crossAxis:d.crossAxis||0,alignmentAxis:d.alignmentAxis};return l&&typeof f=="number"&&(h=l==="end"?f*-1:f),a?{x:h*p,y:u*c}:{x:u*c,y:h*p}}var Hh=function(e){return e===void 0&&(e=0),{name:"offset",options:e,async fn(t){var n,o;let{x:s,y:r,placement:i,middlewareData:l}=t,a=await i2(t,e);return i===((n=l.offset)==null?void 0:n.placement)&&(o=l.arrow)!=null&&o.alignmentOffset?{}:{x:s+a.x,y:r+a.y,data:{...a,placement:i}}}}},jh=function(e){return e===void 0&&(e={}),{name:"shift",options:e,async fn(t){let{x:n,y:o,placement:s,platform:r}=t,{mainAxis:i=!0,crossAxis:l=!1,limiter:a={fn:y=>{let{x:g,y:v}=y;return{x:g,y:v}}},...c}=ps(e,t),p={x:n,y:o},d=await r.detectOverflow(t,c),u=qn(s),h=Mc(u),f=p[h],m=p[u],b=(y,g)=>Ac(g+d[y==="y"?"top":"left"],g,g-d[y==="y"?"bottom":"right"]);i&&(f=b(h,f)),l&&(m=b(u,m));let w=a.fn({...t,[h]:f,[u]:m});return{...w,data:{x:w.x-n,y:w.y-o,enabled:{[h]:i,[u]:l}}}}}};var Vh=function(e){return e===void 0&&(e={}),{name:"size",options:e,async fn(t){let{placement:n,rects:o,platform:s,elements:r}=t,{apply:i=()=>{},...l}=ps(e,t),a=await s.detectOverflow(t,l),c=_o(n),p=us(n),d=qn(n)==="y",{width:u,height:h}=o.floating,f,m;c==="top"||c==="bottom"?(f=c,m=p===(await(s.isRTL==null?void 0:s.isRTL(r.floating))?"start":"end")?"left":"right"):(m=c,f=p==="end"?"top":"bottom");let b=h-a.top-a.bottom,w=u-a.left-a.right,y=Xn(h-a[f],b),g=Xn(u-a[m],w),v=t.middlewareData.shift,x=!v,S=y,A=g;v!=null&&v.enabled.x&&(A=w),v!=null&&v.enabled.y&&(S=b),x&&!p&&(d?A=u-2*An(a.left,a.right):S=h-2*An(a.top,a.bottom)),await i({...t,availableWidth:A,availableHeight:S});let L=await s.getDimensions(r.floating);return u!==L.width||h!==L.height?{reset:{rects:!0}}:{}}}};function Ma(){return typeof window<"u"}function fs(e){return Uh(e)?(e.nodeName||"").toLowerCase():"#document"}function Xt(e){var t;return(e==null||(t=e.ownerDocument)==null?void 0:t.defaultView)||window}function Yn(e){var t;return(t=(Uh(e)?e.ownerDocument:e.document)||window.document)==null?void 0:t.documentElement}function Uh(e){return Ma()?e instanceof Node||e instanceof Xt(e).Node:!1}function Mn(e){return Ma()?e instanceof Element||e instanceof Xt(e).Element:!1}function mo(e){return Ma()?e instanceof HTMLElement||e instanceof Xt(e).HTMLElement:!1}function Wh(e){return!Ma()||typeof ShadowRoot>"u"?!1:e instanceof ShadowRoot||e instanceof Xt(e).ShadowRoot}function ii(e){let{overflow:t,overflowX:n,overflowY:o,display:s}=Tn(e);return/auto|scroll|overlay|hidden|clip/.test(t+o+n)&&s!=="inline"&&s!=="contents"}function Gh(e){return/^(table|td|th)$/.test(fs(e))}function ai(e){try{if(e.matches(":popover-open"))return!0}catch{}try{return e.matches(":modal")}catch{return!1}}var a2=/transform|translate|scale|rotate|perspective|filter/,l2=/paint|layout|strict|content/,ms=e=>!!e&&e!=="none",Oc;function tr(e){let t=Mn(e)?Tn(e):e;return ms(t.transform)||ms(t.translate)||ms(t.scale)||ms(t.rotate)||ms(t.perspective)||!Ta()&&(ms(t.backdropFilter)||ms(t.filter))||a2.test(t.willChange||"")||l2.test(t.contain||"")}function Zh(e){let t=Po(e);for(;mo(t)&&!nr(t);){if(tr(t))return t;if(ai(t))return null;t=Po(t)}return null}function Ta(){return Oc==null&&(Oc=typeof CSS<"u"&&CSS.supports&&CSS.supports("-webkit-backdrop-filter","none")),Oc}function nr(e){return/^(html|body|#document)$/.test(fs(e))}function Tn(e){return Xt(e).getComputedStyle(e)}function li(e){return Mn(e)?{scrollLeft:e.scrollLeft,scrollTop:e.scrollTop}:{scrollLeft:e.scrollX,scrollTop:e.scrollY}}function Po(e){if(fs(e)==="html")return e;let t=e.assignedSlot||e.parentNode||Wh(e)&&e.host||Yn(e);return Wh(t)?t.host:t}function Xh(e){let t=Po(e);return nr(t)?(e.ownerDocument||e).body:mo(t)&&ii(t)?t:Xh(t)}function ho(e,t,n){var o;t===void 0&&(t=[]),n===void 0&&(n=!0);let s=Xh(e),r=s===((o=e.ownerDocument)==null?void 0:o.body),i=Xt(s);if(r){let l=Oa(i);return t.concat(i,i.visualViewport||[],ii(s)?s:[],l&&n?ho(l):[])}else return t.concat(s,ho(s,[],n))}function Oa(e){return e.parent&&Object.getPrototypeOf(e.parent)?e.frameElement:null}function Yh(e){let t=Tn(e),n=parseFloat(t.width)||0,o=parseFloat(t.height)||0,s=mo(e),r=s?e.offsetWidth:n,i=s?e.offsetHeight:o,l=si(n)!==r||si(o)!==i;return l&&(n=r,o=i),{width:n,height:o,$:l}}function _c(e){return Mn(e)?e:e.contextElement}function or(e){let t=_c(e);if(!mo(t))return Kn(1);let n=t.getBoundingClientRect(),{width:o,height:s,$:r}=Yh(t),i=(r?si(n.width):n.width)/o,l=(r?si(n.height):n.height)/s;return(!i||!Number.isFinite(i))&&(i=1),(!l||!Number.isFinite(l))&&(l=1),{x:i,y:l}}var c2=Kn(0);function Jh(e){let t=Xt(e);return!Ta()||!t.visualViewport?c2:{x:t.visualViewport.offsetLeft,y:t.visualViewport.offsetTop}}function d2(e,t,n){return t===void 0&&(t=!1),!!n&&t&&n===Xt(e)}function gs(e,t,n,o){t===void 0&&(t=!1),n===void 0&&(n=!1);let s=e.getBoundingClientRect(),r=_c(e),i=Kn(1);t&&(o?Mn(o)&&(i=or(o)):i=or(e));let l=d2(r,n,o)?Jh(r):Kn(0),a=(s.left+l.x)/i.x,c=(s.top+l.y)/i.y,p=s.width/i.x,d=s.height/i.y;if(r&&o){let u=Xt(r),h=Mn(o)?Xt(o):o,f=u,m=Oa(f);for(;m&&h!==f;){let b=or(m),w=m.getBoundingClientRect(),y=Tn(m),g=w.left+(m.clientLeft+parseFloat(y.paddingLeft))*b.x,v=w.top+(m.clientTop+parseFloat(y.paddingTop))*b.y;a*=b.x,c*=b.y,p*=b.x,d*=b.y,a+=g,c+=v,f=Xt(m),m=Oa(f)}}return hs({width:p,height:d,x:a,y:c})}function Ra(e,t){let n=li(e).scrollLeft;return t?t.left+n:gs(Yn(e)).left+n}function Qh(e,t){let n=e.getBoundingClientRect(),o=n.left+t.scrollLeft-Ra(e,n),s=n.top+t.scrollTop;return{x:o,y:s}}function p2(e){let{elements:t,rect:n,offsetParent:o,strategy:s}=e,r=s==="fixed",i=Yn(o),l=t?ai(t.floating):!1;if(o===i||l&&r)return n;let a={scrollLeft:0,scrollTop:0},c=Kn(1),p=Kn(0),d=mo(o);if((d||!r)&&((fs(o)!=="body"||ii(i))&&(a=li(o)),d)){let h=gs(o);c=or(o),p.x=h.x+o.clientLeft,p.y=h.y+o.clientTop}let u=i&&!d&&!r?Qh(i,a):Kn(0);return{width:n.width*c.x,height:n.height*c.y,x:n.x*c.x-a.scrollLeft*c.x+p.x+u.x,y:n.y*c.y-a.scrollTop*c.y+p.y+u.y}}function u2(e){return e.getClientRects?Array.from(e.getClientRects()):[]}function h2(e){let t=li(e),n=e.ownerDocument.body,o=An(e.scrollWidth,e.clientWidth,n.scrollWidth,n.clientWidth),s=An(e.scrollHeight,e.clientHeight,n.scrollHeight,n.clientHeight),r=-t.scrollLeft+Ra(e),i=-t.scrollTop;return Tn(n).direction==="rtl"&&(r+=An(e.clientWidth,n.clientWidth)-o),{width:o,height:s,x:r,y:i}}var m2=25;function f2(e,t,n){n===void 0&&(n="viewport");let o=n==="layoutViewport",s=Xt(e),r=Yn(e),i=s.visualViewport,l=r.clientWidth,a=r.clientHeight,c=0,p=0;if(i){let u=!Ta()||t==="fixed";o?u||(c=-i.offsetLeft,p=-i.offsetTop):(l=i.width,a=i.height,u&&(c=i.offsetLeft,p=i.offsetTop))}if(Ra(r)<=0){let u=r.ownerDocument,h=u.body,f=getComputedStyle(h),m=u.compatMode==="CSS1Compat"&&parseFloat(f.marginLeft)+parseFloat(f.marginRight)||0,b=Math.abs(r.clientWidth-h.clientWidth-m),w=getComputedStyle(r).scrollbarGutter==="stable both-edges"?b/2:b;w<=m2&&(l-=w)}return{width:l,height:a,x:c,y:p}}function g2(e,t){let n=gs(e,!0,t==="fixed"),o=n.top+e.clientTop,s=n.left+e.clientLeft,r=or(e),i=e.clientWidth*r.x,l=e.clientHeight*r.y,a=s*r.x,c=o*r.y;return{width:i,height:l,x:a,y:c}}function Kh(e,t,n){let o;if(t==="viewport"||t==="layoutViewport")o=f2(e,n,t);else if(t==="document")o=h2(Yn(e));else if(Mn(t))o=g2(t,n);else{let s=Jh(e);o={x:t.x-s.x,y:t.y-s.y,width:t.width,height:t.height}}return hs(o)}function b2(e,t){let n=t.get(e);if(n)return n;let o=ho(e,[],!1).filter(l=>Mn(l)&&fs(l)!=="body"),s=null,r=Tn(e).position==="fixed",i=r?Po(e):e;for(;Mn(i)&&!nr(i);){let l=Tn(i),a=tr(i),c=s?s.position:r?"fixed":"";!a&&(c==="fixed"||c==="absolute"&&l.position==="static")?o=o.filter(d=>d!==i):s=l,i=Po(i)}return t.set(e,o),o}function w2(e){let{element:t,boundary:n,rootBoundary:o,strategy:s}=e,i=[...n==="clippingAncestors"?ai(t)?[]:b2(t,this._c):[].concat(n),o],l=Kh(t,i[0],s),a=l.top,c=l.right,p=l.bottom,d=l.left;for(let u=1;u<i.length;u++){let h=Kh(t,i[u],s);a=An(h.top,a),c=Xn(h.right,c),p=Xn(h.bottom,p),d=An(h.left,d)}return{width:c-d,height:p-a,x:d,y:a}}function v2(e){let{width:t,height:n}=Yh(e);return{width:t,height:n}}function y2(e,t,n){let o=mo(t),s=Yn(t),r=n==="fixed",i=gs(e,!0,r,t),l={scrollLeft:0,scrollTop:0},a=Kn(0);if((o||!r)&&((fs(t)!=="body"||ii(s))&&(l=li(t)),o)){let u=gs(t,!0,r,t);a.x=u.x+t.clientLeft,a.y=u.y+t.clientTop}!o&&s&&(a.x=Ra(s));let c=s&&!o&&!r?Qh(s,l):Kn(0),p=i.left+l.scrollLeft-a.x-c.x,d=i.top+l.scrollTop-a.y-c.y;return{x:p,y:d,width:i.width,height:i.height}}function Rc(e){return Tn(e).position==="static"}function qh(e,t){if(!mo(e)||Tn(e).position==="fixed")return null;if(t)return t(e);let n=e.offsetParent;return Yn(e)===n&&(n=n.ownerDocument.body),n}function em(e,t){let n=Xt(e);if(ai(e))return n;if(!mo(e)){let s=Po(e);for(;s&&!nr(s);){if(Mn(s)&&!Rc(s))return s;s=Po(s)}return n}let o=qh(e,t);for(;o&&Gh(o)&&Rc(o);)o=qh(o,t);return o&&nr(o)&&Rc(o)&&!tr(o)?n:o||Zh(e)||n}var x2=async function(e){let t=this.getOffsetParent||em,n=this.getDimensions,o=await n(e.floating);return{reference:y2(e.reference,await t(e.floating),e.strategy),floating:{x:0,y:0,width:o.width,height:o.height}}};function k2(e){return Tn(e).direction==="rtl"}var ci={convertOffsetParentRelativeRectToViewportRelativeRect:p2,getDocumentElement:Yn,getClippingRect:w2,getOffsetParent:em,getElementRects:x2,getClientRects:u2,getDimensions:v2,getScale:or,isElement:Mn,isRTL:k2};function tm(e,t){return e.x===t.x&&e.y===t.y&&e.width===t.width&&e.height===t.height}function S2(e,t,n){let o=null,s,r=Yn(e);function i(){var p;clearTimeout(s),(p=o)==null||p.disconnect(),o=null}function l(p,d){p===void 0&&(p=!1),d===void 0&&(d=1),i();let u=e.getBoundingClientRect(),{left:h,top:f,width:m,height:b}=u;if(p||t(),!m||!b)return;let w=ri(f),y=ri(r.clientWidth-(h+m)),g=ri(r.clientHeight-(f+b)),v=ri(h),S={rootMargin:-w+"px "+-y+"px "+-g+"px "+-v+"px",threshold:An(0,Xn(1,d))||1},A=!0;function L(U){let X=U[0].intersectionRatio;if(!tm(u,e.getBoundingClientRect()))return l();if(X!==d){if(!A)return l();X?l(!1,X):s=setTimeout(()=>{l(!1,1e-7)},1e3)}A=!1}try{o=new IntersectionObserver(L,{...S,root:r.ownerDocument})}catch{o=new IntersectionObserver(L,S)}o.observe(e)}let a=Xt(e),c=()=>l(n);return a.addEventListener("resize",c),l(!0),()=>{a.removeEventListener("resize",c),i()}}function nm(e,t,n,o){o===void 0&&(o={});let{ancestorScroll:s=!0,ancestorResize:r=!0,elementResize:i=typeof ResizeObserver=="function",layoutShift:l=typeof IntersectionObserver=="function",animationFrame:a=!1}=o,c=_c(e),p=s||r?[...c?ho(c):[],...t?ho(t):[]]:[];p.forEach(w=>{s&&w.addEventListener("scroll",n),r&&w.addEventListener("resize",n)});let d=c&&l?S2(c,n,r):null,u=-1,h=null;i&&(h=new ResizeObserver(w=>{let[y]=w;y&&y.target===c&&h&&t&&(h.unobserve(t),cancelAnimationFrame(u),u=requestAnimationFrame(()=>{var g;(g=h)==null||g.observe(t)})),n()}),c&&!a&&h.observe(c),t&&h.observe(t));let f,m=a?gs(e):null;a&&b();function b(){let w=gs(e);m&&!tm(m,w)&&n(),m=w,f=requestAnimationFrame(b)}return n(),()=>{var w;p.forEach(y=>{s&&y.removeEventListener("scroll",n),r&&y.removeEventListener("resize",n)}),d?.(),(w=h)==null||w.disconnect(),h=null,a&&cancelAnimationFrame(f)}}var om=Hh;var sm=jh,rm=Dh,Pc=Vh;var im=Bh;var am=(e,t,n)=>{let o=new Map,s=n??{},r={...ci,...s.platform,_c:o};return Fh(e,t,{...s,platform:r})};function lm(e){return C2(e)}function Ic(e){return e.assignedSlot?e.assignedSlot:e.parentNode instanceof ShadowRoot?e.parentNode.host:e.parentNode}function C2(e){for(let t=e;t;t=Ic(t))if(t instanceof Element&&getComputedStyle(t).display==="none")return null;for(let t=Ic(e);t;t=Ic(t)){if(!(t instanceof Element))continue;let n=getComputedStyle(t);if(n.display!=="contents"&&(n.position!=="static"||tr(n)||t.tagName==="BODY"))return t}return null}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function cm(e){return e!==null&&typeof e=="object"&&"getBoundingClientRect"in e&&("contextElement"in e?e instanceof Element:!0)}var E2=!!globalThis?.HTMLElement?.prototype.hasOwnProperty("popover"),We=class extends Ke{constructor(){super(...arguments),this.localize=new ft(this),this.SUPPORTS_POPOVER=!1,this.active=!1,this.placement="top",this.boundary="viewport",this.distance=0,this.skidding=0,this.arrow=!1,this.arrowPlacement="anchor",this.arrowPadding=10,this.flip=!1,this.flipFallbackPlacements="",this.flipFallbackStrategy="best-fit",this.flipPadding=0,this.shift=!1,this.shiftPadding=0,this.autoSizePadding=0,this.hoverBridge=!1,this.updateHoverBridge=()=>{if(this.hoverBridge&&this.anchorEl&&this.popup){let e=this.anchorEl.getBoundingClientRect(),t=this.popup.getBoundingClientRect(),n=this.placement.includes("top")||this.placement.includes("bottom"),o=0,s=0,r=0,i=0,l=0,a=0,c=0,p=0;n?e.top<t.top?(o=e.left,s=e.bottom,r=e.right,i=e.bottom,l=t.left,a=t.top,c=t.right,p=t.top):(o=t.left,s=t.bottom,r=t.right,i=t.bottom,l=e.left,a=e.top,c=e.right,p=e.top):e.left<t.left?(o=e.right,s=e.top,r=t.left,i=t.top,l=e.right,a=e.bottom,c=t.left,p=t.bottom):(o=t.right,s=t.top,r=e.left,i=e.top,l=t.right,a=t.bottom,c=e.left,p=e.bottom),this.style.setProperty("--hover-bridge-top-left-x",`${o}px`),this.style.setProperty("--hover-bridge-top-left-y",`${s}px`),this.style.setProperty("--hover-bridge-top-right-x",`${r}px`),this.style.setProperty("--hover-bridge-top-right-y",`${i}px`),this.style.setProperty("--hover-bridge-bottom-left-x",`${l}px`),this.style.setProperty("--hover-bridge-bottom-left-y",`${a}px`),this.style.setProperty("--hover-bridge-bottom-right-x",`${c}px`),this.style.setProperty("--hover-bridge-bottom-right-y",`${p}px`)}}}async connectedCallback(){super.connectedCallback(),await this.updateComplete,this.SUPPORTS_POPOVER=E2,this.start()}disconnectedCallback(){super.disconnectedCallback(),this.stop()}async updated(e){super.updated(e),e.has("active")&&(this.active?this.start():this.stop()),e.has("anchor")&&this.handleAnchorChange(),this.active&&(await this.updateComplete,this.reposition())}async handleAnchorChange(){if(await this.stop(),this.anchor&&typeof this.anchor=="string"){let e=this.getRootNode();this.anchorEl=e.getElementById(this.anchor)}else this.anchor instanceof Element||cm(this.anchor)?this.anchorEl=this.anchor:this.anchorEl=this.querySelector('[slot="anchor"]');this.anchorEl instanceof HTMLSlotElement&&(this.anchorEl=this.anchorEl.assignedElements({flatten:!0})[0]),this.anchorEl&&this.start()}start(){if(!this.anchorEl||!this.active||!this.isConnected)return;this.cleanup?.(),this.cleanup=void 0,this.popup?.showPopover?.();let e=nm(this.anchorEl,this.popup,()=>{this.reposition()});if(!this.active||!this.isConnected){e();return}this.cleanup=e}async stop(){return new Promise(e=>{this.popup?.hidePopover?.(),this.cleanup?(this.cleanup(),this.cleanup=void 0,this.removeAttribute("data-current-placement"),this.style.removeProperty("--auto-size-available-width"),this.style.removeProperty("--auto-size-available-height"),requestAnimationFrame(()=>e())):e()})}reposition(){if(!this.active||!this.anchorEl||!this.popup)return;let e=[om({mainAxis:this.distance,crossAxis:this.skidding})];this.sync?e.push(Pc({apply:({rects:o})=>{let s=this.sync==="width"||this.sync==="both",r=this.sync==="height"||this.sync==="both";this.popup.style.width=s?`${o.reference.width}px`:"",this.popup.style.height=r?`${o.reference.height}px`:""}})):(this.popup.style.width="",this.popup.style.height="");let t;this.SUPPORTS_POPOVER&&!cm(this.anchor)&&this.boundary==="scroll"&&(t=ho(this.anchorEl).filter(o=>o instanceof Element)),this.flip&&e.push(rm({boundary:this.flipBoundary||t,fallbackPlacements:this.flipFallbackPlacements,fallbackStrategy:this.flipFallbackStrategy==="best-fit"?"bestFit":"initialPlacement",padding:this.flipPadding})),this.shift&&e.push(sm({boundary:this.shiftBoundary||t,padding:this.shiftPadding})),this.autoSize?e.push(Pc({boundary:this.autoSizeBoundary||t,padding:this.autoSizePadding,apply:({availableWidth:o,availableHeight:s})=>{this.autoSize==="vertical"||this.autoSize==="both"?this.style.setProperty("--auto-size-available-height",`${s}px`):this.style.removeProperty("--auto-size-available-height"),this.autoSize==="horizontal"||this.autoSize==="both"?this.style.setProperty("--auto-size-available-width",`${o}px`):this.style.removeProperty("--auto-size-available-width")}})):(this.style.removeProperty("--auto-size-available-width"),this.style.removeProperty("--auto-size-available-height")),this.arrow&&e.push(im({element:this.arrowEl,padding:this.arrowPadding}));let n=this.SUPPORTS_POPOVER?o=>ci.getOffsetParent(o,lm):ci.getOffsetParent;am(this.anchorEl,this.popup,{placement:this.placement,middleware:e,strategy:this.SUPPORTS_POPOVER?"absolute":"fixed",platform:{...ci,getOffsetParent:n}}).then(({x:o,y:s,middlewareData:r,placement:i})=>{let l=this.localize.dir()==="rtl",a={top:"bottom",right:"left",bottom:"top",left:"right"}[i.split("-")[0]];if(this.setAttribute("data-current-placement",i),Object.assign(this.popup.style,{left:`${o}px`,top:`${s}px`}),this.arrow){let c=r.arrow.x,p=r.arrow.y,d="",u="",h="",f="";if(this.arrowPlacement==="start"){let m=typeof c=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"";d=typeof p=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"",u=l?m:"",f=l?"":m}else if(this.arrowPlacement==="end"){let m=typeof c=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"";u=l?"":m,f=l?m:"",h=typeof p=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:""}else this.arrowPlacement==="center"?(f=typeof c=="number"?"calc(50% - var(--arrow-size-diagonal))":"",d=typeof p=="number"?"calc(50% - var(--arrow-size-diagonal))":""):(f=typeof c=="number"?`${c}px`:"",d=typeof p=="number"?`${p}px`:"");Object.assign(this.arrowEl.style,{top:d,right:u,bottom:h,left:f,[a]:"calc(var(--arrow-base-offset) - var(--arrow-size-diagonal))"})}}),requestAnimationFrame(()=>this.updateHoverBridge()),this.dispatchEvent(new Mh)}render(){return ge`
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
        ${this.arrow?ge`<div part="arrow" class="arrow" role="presentation"></div>`:""}
      </div>
    `}};We.css=Th;k([Ee(".popup")],We.prototype,"popup",2);k([Ee(".arrow")],We.prototype,"arrowEl",2);k([E({attribute:!1,type:Boolean})],We.prototype,"SUPPORTS_POPOVER",2);k([E()],We.prototype,"anchor",2);k([E({type:Boolean,reflect:!0})],We.prototype,"active",2);k([E({reflect:!0})],We.prototype,"placement",2);k([E()],We.prototype,"boundary",2);k([E({type:Number})],We.prototype,"distance",2);k([E({type:Number})],We.prototype,"skidding",2);k([E({type:Boolean})],We.prototype,"arrow",2);k([E({attribute:"arrow-placement"})],We.prototype,"arrowPlacement",2);k([E({attribute:"arrow-padding",type:Number})],We.prototype,"arrowPadding",2);k([E({type:Boolean})],We.prototype,"flip",2);k([E({attribute:"flip-fallback-placements",converter:{fromAttribute:e=>e.split(" ").map(t=>t.trim()).filter(t=>t!==""),toAttribute:e=>e.join(" ")}})],We.prototype,"flipFallbackPlacements",2);k([E({attribute:"flip-fallback-strategy"})],We.prototype,"flipFallbackStrategy",2);k([E({type:Object})],We.prototype,"flipBoundary",2);k([E({attribute:"flip-padding",type:Number})],We.prototype,"flipPadding",2);k([E({type:Boolean})],We.prototype,"shift",2);k([E({type:Object})],We.prototype,"shiftBoundary",2);k([E({attribute:"shift-padding",type:Number})],We.prototype,"shiftPadding",2);k([E({attribute:"auto-size"})],We.prototype,"autoSize",2);k([E()],We.prototype,"sync",2);k([E({type:Object})],We.prototype,"autoSizeBoundary",2);k([E({attribute:"auto-size-padding",type:Number})],We.prototype,"autoSizePadding",2);k([E({attribute:"hover-bridge",type:Boolean})],We.prototype,"hoverBridge",2);We=k([Ve("wa-popup")],We);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var dm=Le`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Jn=class extends Ke{constructor(){super(...arguments),this.disableRole=!1,this.hasOutlined=!1,this.label="",this.orientation="horizontal"}handleLabelChange(){this.internals&&(this.internals.role=this.disableRole?"presentation":"group",this.internals.ariaLabel=this.disableRole?null:this.label||null)}handleFocus(e){_a(e.target)?.classList.add("button-focus")}handleBlur(e){_a(e.target)?.classList.remove("button-focus")}handleMouseOver(e){_a(e.target)?.classList.add("button-hover")}handleMouseOut(e){_a(e.target)?.classList.remove("button-hover")}render(){return ge`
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
    `}};Jn.css=[dm];k([Ee("slot")],Jn.prototype,"defaultSlot",2);k([it()],Jn.prototype,"disableRole",2);k([it()],Jn.prototype,"hasOutlined",2);k([E()],Jn.prototype,"label",2);k([E({reflect:!0})],Jn.prototype,"orientation",2);k([Ae(["label","disableRole"])],Jn.prototype,"handleLabelChange",1);Jn=k([Ve("wa-button-group")],Jn);function _a(e){let t="wa-button, wa-radio-button";return e.closest(t)??e.querySelector(t)}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var pm=Le`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Bt=class extends Ke{constructor(){super(...arguments),this.localize=new ft(this),this.animationGeneration=0,this.isAnimating=!1,this.open=!1,this.disabled=!1,this.appearance="outlined",this.iconPlacement="end"}disconnectedCallback(){super.disconnectedCallback(),this.detailsObserver?.disconnect()}firstUpdated(e){super.firstUpdated(e),this.body.style.height=this.open?"auto":"0",this.open&&(this.details.open=!0),this.detailsObserver=new MutationObserver(t=>{for(let n of t)n.type==="attributes"&&n.attributeName==="open"&&(this.details.open?this.show():this.hide())}),this.detailsObserver.observe(this.details,{attributes:!0})}updated(e){e.has("isAnimating")&&this.customStates.set("animating",this.isAnimating)}handleSummaryClick(e){e.composedPath().some(o=>{if(!(o instanceof HTMLElement))return!1;let s=o.tagName?.toLowerCase();return["a","button","input","textarea","select"].includes(s)?!0:o instanceof vt?!("disabled"in o)||!o.disabled:!1})||(e.preventDefault(),this.disabled||(this.open?this.hide():this.show(),this.header.focus()))}handleSummaryKeyDown(e){(e.key==="Enter"||e.key===" ")&&(e.preventDefault(),this.open?this.hide():this.show()),(e.key==="ArrowUp"||e.key==="ArrowLeft")&&(e.preventDefault(),this.hide()),(e.key==="ArrowDown"||e.key==="ArrowRight")&&(e.preventDefault(),this.show())}closeOthersWithSameName(){if(!this.name)return;this.getRootNode().querySelectorAll(`wa-details[name="${this.name}"]`).forEach(n=>{n!==this&&n.open&&(n.open=!1)})}async handleOpenChange(){this.animationGeneration++;let e=this.animationGeneration;if(this.open){this.details.open=!0;let t=new Ks;if(this.dispatchEvent(t),t.defaultPrevented){this.open=!1,this.details.open=!1;return}this.closeOthersWithSameName(),this.isAnimating=!0;let n=Lc(getComputedStyle(this.body).getPropertyValue("--show-duration")),o=getComputedStyle(this.body).getPropertyValue("--wa-transition-easing")||"ease";if(await $c(this.body,[{height:"0",opacity:"0"},{height:`${this.body.scrollHeight}px`,opacity:"1"}],{duration:n,easing:o}),this.animationGeneration!==e)return;this.body.style.height="auto",this.isAnimating=!1,this.dispatchEvent(new Js)}else{let t=new qs;if(this.dispatchEvent(t),t.defaultPrevented){this.details.open=!0,this.open=!0;return}this.isAnimating=!0;let n=Lc(getComputedStyle(this.body).getPropertyValue("--hide-duration")),o=getComputedStyle(this.body).getPropertyValue("--wa-transition-easing")||"ease";if(await $c(this.body,[{height:`${this.body.scrollHeight}px`,opacity:"1"},{height:"0",opacity:"0"}],{duration:n,easing:o}),this.animationGeneration!==e)return;this.body.style.height="0",this.isAnimating=!1,this.details.open=!1,this.dispatchEvent(new Ys)}}async show(){if(!(this.open||this.disabled))return this.open=!0,po(this,"wa-after-show")}async hide(){if(!(!this.open||this.disabled))return this.open=!1,po(this,"wa-after-hide")}render(){let e=this.hasUpdated?this.localize.dir()==="rtl":this.dir==="rtl";return ge`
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
    `}};Bt.css=pm;k([Ee("details")],Bt.prototype,"details",2);k([Ee("summary")],Bt.prototype,"header",2);k([Ee(".body")],Bt.prototype,"body",2);k([Ee(".expand-icon-slot")],Bt.prototype,"expandIconSlot",2);k([it()],Bt.prototype,"isAnimating",2);k([E({type:Boolean,reflect:!0})],Bt.prototype,"open",2);k([E()],Bt.prototype,"summary",2);k([E({reflect:!0})],Bt.prototype,"name",2);k([E({type:Boolean,reflect:!0})],Bt.prototype,"disabled",2);k([E({reflect:!0})],Bt.prototype,"appearance",2);k([E({attribute:"icon-placement",reflect:!0})],Bt.prototype,"iconPlacement",2);k([Ae("open",{waitUntilFirstUpdate:!0})],Bt.prototype,"handleOpenChange",1);Bt=k([Ve("wa-details")],Bt);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var um=Le`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function*zc(e=document.activeElement){e!=null&&(yield e,"shadowRoot"in e&&e.shadowRoot&&e.shadowRoot.mode!=="closed"&&(yield*zc(e.shadowRoot.activeElement)))}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function hm(e,t){let n=e.metaKey||e.ctrlKey||e.shiftKey||e.altKey;e.key==="Enter"&&!n&&setTimeout(()=>{!e.defaultPrevented&&!e.isComposing&&M2(t)})}var $2=new Map([["input",!0],["wa-input",!0],["wa-tag-input",!0],["wa-number-input",!0],["wa-otp-input",!0],["wa-slider",!0]]),L2=new Map([["button",!1],["checkbox",!1],["color",!1],["date",!1],["datetime-local",!1],["email",!0],["file",!1],["hidden",!1],["image",!1],["month",!1],["number",!0],["password",!0],["radio",!1],["range",!1],["reset",!0],["search",!0],["submit",!1],["tel",!0],["text",!0],["time",!1],["url",!0],["week",!1]]),A2=e=>{let t=e?.localName;if(!t||!!!$2.get(t))return!1;if(t!=="input"&&t!=="wa-input")return!0;let o=e.type;return!!L2.get(o)};function M2(e){let t=null;if("form"in e&&(t=e.form),!t&&"getForm"in e&&(t=e.getForm()),!t)return;let n=Array.from(t.elements),o=n.find(s=>s.type==="submit");if(o){if(o.matches(":disabled"))return;["input","button"].includes(o.localName)?t.requestSubmit(o):o.click();return}n.filter(A2).length===1&&t.requestSubmit(null)}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function T2(e,t){try{e.setPointerCapture(t.pointerId)}catch{}}var Nc=typeof window<"u"&&"ontouchstart"in window,di=class{constructor(e,t){this.isActive=!1,this.isDragging=!1,this.handleDragStart=n=>{let o="touches"in n?n.touches[0].clientX:n.clientX,s="touches"in n?n.touches[0].clientY:n.clientY;this.isDragging||!Nc&&n.buttons>1||(this.isDragging=!0,n instanceof PointerEvent&&T2(this.element,n),document.addEventListener("pointerup",this.handleDragStop),document.addEventListener("pointermove",this.handleDragMove),document.addEventListener("pointercancel",this.handleDragStop),document.addEventListener("touchend",this.handleDragStop),document.addEventListener("touchmove",this.handleDragMove),document.addEventListener("touchcancel",this.handleDragStop),this.options.start(o,s))},this.handleDragStop=n=>{let o="changedTouches"in n?n.changedTouches[0].clientX:n.clientX,s="changedTouches"in n?n.changedTouches[0].clientY:n.clientY;this.isDragging=!1,document.removeEventListener("pointerup",this.handleDragStop),document.removeEventListener("pointermove",this.handleDragMove),document.removeEventListener("pointercancel",this.handleDragStop),document.removeEventListener("touchend",this.handleDragStop),document.removeEventListener("touchmove",this.handleDragMove),document.removeEventListener("touchcancel",this.handleDragStop),this.options.stop(o,s)},this.handleDragMove=n=>{let o="touches"in n?n.touches[0].clientX:n.clientX,s="touches"in n?n.touches[0].clientY:n.clientY;window.getSelection()?.removeAllRanges(),this.options.move(o,s)},this.element=e,this.options={start:()=>{},stop:()=>{},move:()=>{},...t},this.start()}start(){this.isActive||(this.element.addEventListener("pointerdown",this.handleDragStart),Nc&&this.element.addEventListener("touchstart",this.handleDragStart),this.isActive=!0)}stop(){document.removeEventListener("pointerup",this.handleDragStop),document.removeEventListener("pointermove",this.handleDragMove),document.removeEventListener("pointercancel",this.handleDragStop),document.removeEventListener("touchend",this.handleDragStop),document.removeEventListener("touchmove",this.handleDragMove),document.removeEventListener("touchcancel",this.handleDragStop),this.element.removeEventListener("pointerdown",this.handleDragStart),Nc&&this.element.removeEventListener("touchstart",this.handleDragStart),this.isActive=!1,this.isDragging=!1}toggle(e){(e!==void 0?e:!this.isActive)?this.start():this.stop()}};var mm="useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict";var fm=(e=21)=>{let t="",n=crypto.getRandomValues(new Uint8Array(e|=0));for(;e--;)t+=mm[n[e]&63];return t};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function dn(e,t,n){let o=s=>Object.is(s,-0)?0:s;return e<t?o(t):e>n?o(n):o(e)}function gm(e=""){return`${e}${fm()}`}/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var bm="important",O2=" !"+bm,bs=Mo(class extends Un{constructor(e){if(super(e),e.type!==ln.ATTRIBUTE||e.name!=="style"||e.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(e){return Object.keys(e).reduce((t,n)=>{let o=e[n];return o==null?t:t+`${n=n.includes("-")?n:n.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${o};`},"")}update(e,[t]){let{style:n}=e.element;if(this.ft===void 0)return this.ft=new Set(Object.keys(t)),this.render(t);for(let o of this.ft)t[o]==null&&(this.ft.delete(o),o.includes("-")?n.removeProperty(o):n[o]=null);for(let o in t){let s=t[o];if(s!=null){this.ft.add(o);let r=typeof s=="string"&&s.endsWith(O2);o.includes("-")||r?n.setProperty(o,r?s.slice(0,-11):s,r?bm:""):n[o]=s}}return Lt}});/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Fc(e,t,n){let o=(e-t)/n;return Math.abs(o-Math.round(o))>1e-9}var R2=()=>({observedAttributes:["min","max","step"],checkValidity(e){let t={message:"",isValid:!0,invalidKeys:[]},n=(o,s,r,i)=>{if(typeof document>"u")return"";let l=document.createElement("input");return l.type="range",l.min=String(s),l.max=String(r),l.step=String(i),l.value=String(o),l.checkValidity(),l.validationMessage};if(e.isRange){let o=e.minValue,s=e.maxValue;if(o<e.min)return t.isValid=!1,t.invalidKeys.push("rangeUnderflow"),t.message=n(o,e.min,e.max,e.step)||`Value must be greater than or equal to ${e.min}.`,t;if(s>e.max)return t.isValid=!1,t.invalidKeys.push("rangeOverflow"),t.message=n(s,e.min,e.max,e.step)||`Value must be less than or equal to ${e.max}.`,t;if(e.step&&e.step!==1){let r=Fc(o,e.min,e.step),i=Fc(s,e.min,e.step);if(r||i){t.isValid=!1,t.invalidKeys.push("stepMismatch");let l=r?o:s;return t.message=n(l,e.min,e.max,e.step)||`Value must be a multiple of ${e.step}.`,t}}}else{let o=e.value;if(o<e.min)return t.isValid=!1,t.invalidKeys.push("rangeUnderflow"),t.message=n(o,e.min,e.max,e.step)||`Value must be greater than or equal to ${e.min}.`,t;if(o>e.max)return t.isValid=!1,t.invalidKeys.push("rangeOverflow"),t.message=n(o,e.min,e.max,e.step)||`Value must be less than or equal to ${e.max}.`,t;if(e.step&&e.step!==1&&Fc(o,e.min,e.step))return t.isValid=!1,t.invalidKeys.push("stepMismatch"),t.message=n(o,e.min,e.max,e.step)||`Value must be a multiple of ${e.step}.`,t}return t}}),Oe=class extends vt{constructor(){super(...arguments),this.draggableThumbMin=null,this.draggableThumbMax=null,this.hasSlotController=new Oo(this,"hint","label"),this.localize=new ft(this),this.activeThumb=null,this.lastTrackPosition=null,this.label="",this.hint="",this.minValue=0,this.maxValue=50,this.defaultValue=this.getAttribute("value")==null?this.minValue:Number(this.getAttribute("value")),this._value=null,this.range=!1,this.disabled=!1,this.readonly=!1,this.orientation="horizontal",this.size="m",this.min=0,this.max=100,this.step=1,this.tooltipDistance=8,this.tooltipPlacement="top",this.withMarkers=!1,this.withTooltip=!1,this.withLabel=!1,this.withHint=!1}static get validators(){return[...super.validators,R2()]}get focusableAnchor(){return this.isRange?this.thumbMin||this.slider:this.slider}get validationTarget(){return this.focusableAnchor}get value(){if(this.valueHasChanged){let t=this._value??this.minValue??0;return dn(t,this.min,this.max)}let e=this._value??this.defaultValue;return dn(e,this.min,this.max)}set value(e){e=Number(e)??this.minValue,this._value!==e&&(this.valueHasChanged=!0,this._value=e)}get isRange(){return this.range}handleSizeChange(){Gn(this.localName,this.size)}firstUpdated(e){super.firstUpdated(e),this.isRange?(this.draggableThumbMin=new di(this.thumbMin,{start:()=>{this.activeThumb="min",this.trackBoundingClientRect=this.track.getBoundingClientRect(),this.valueWhenDraggingStarted=this.minValue,this.customStates.set("dragging",!0),this.showRangeTooltips()},move:(t,n)=>{this.setThumbValueFromCoordinates(t,n,"min")},stop:()=>{this.minValue!==this.valueWhenDraggingStarted&&(this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0),this.hideRangeTooltips(),this.customStates.set("dragging",!1),this.valueWhenDraggingStarted=void 0,this.activeThumb=null}}),this.draggableThumbMax=new di(this.thumbMax,{start:()=>{this.activeThumb="max",this.trackBoundingClientRect=this.track.getBoundingClientRect(),this.valueWhenDraggingStarted=this.maxValue,this.customStates.set("dragging",!0),this.showRangeTooltips()},move:(t,n)=>{this.setThumbValueFromCoordinates(t,n,"max")},stop:()=>{this.maxValue!==this.valueWhenDraggingStarted&&(this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0),this.hideRangeTooltips(),this.customStates.set("dragging",!1),this.valueWhenDraggingStarted=void 0,this.activeThumb=null}}),this.draggableTrack=new di(this.track,{start:(t,n)=>{if(this.trackBoundingClientRect=this.track.getBoundingClientRect(),this.activeThumb)this.valueWhenDraggingStarted=this.activeThumb==="min"?this.minValue:this.maxValue;else{let o=this.getValueFromCoordinates(t,n),s=Math.abs(o-this.minValue),r=Math.abs(o-this.maxValue);if(s===r)if(o>this.maxValue)this.activeThumb="max";else if(o<this.minValue)this.activeThumb="min";else{let i=this.localize.dir()==="rtl",l=this.orientation==="vertical",a=l?n:t,c=this.lastTrackPosition||a;this.lastTrackPosition=a;let p=a>c!==i&&!l||a<c&&l;this.activeThumb=p?"max":"min"}else this.activeThumb=s<=r?"min":"max";this.valueWhenDraggingStarted=this.activeThumb==="min"?this.minValue:this.maxValue}this.customStates.set("dragging",!0),this.setThumbValueFromCoordinates(t,n,this.activeThumb),this.showRangeTooltips()},move:(t,n)=>{this.activeThumb&&this.setThumbValueFromCoordinates(t,n,this.activeThumb)},stop:()=>{this.activeThumb&&(this.activeThumb==="min"?this.minValue:this.maxValue)!==this.valueWhenDraggingStarted&&(this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0),this.hideRangeTooltips(),this.customStates.set("dragging",!1),this.valueWhenDraggingStarted=void 0,this.activeThumb=null}})):this.draggableTrack=new di(this.slider,{start:(t,n)=>{this.trackBoundingClientRect=this.track.getBoundingClientRect(),this.valueWhenDraggingStarted=this.value,this.customStates.set("dragging",!0),this.setValueFromCoordinates(t,n),this.showTooltip()},move:(t,n)=>{this.setValueFromCoordinates(t,n)},stop:()=>{this.value!==this.valueWhenDraggingStarted&&(this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0),this.hideTooltip(),this.customStates.set("dragging",!1),this.valueWhenDraggingStarted=void 0}})}willUpdate(e){this.isRange&&(e.has("minValue")||e.has("maxValue")||e.has("min")||e.has("max"))&&(this.minValue=dn(this.minValue,this.min,this.maxValue),this.maxValue=dn(this.maxValue,this.minValue,this.max)),super.willUpdate(e)}updated(e){if(this.isRange&&(e.has("minValue")||e.has("maxValue"))&&this.updateFormValue(),e.has("disabled")||e.has("readonly")){let t=!(this.disabled||this.readonly);this.isRange&&(this.draggableThumbMin&&this.draggableThumbMin.toggle(t),this.draggableThumbMax&&this.draggableThumbMax.toggle(t)),this.draggableTrack&&this.draggableTrack.toggle(t)}super.updated(e)}formDisabledCallback(e){this.disabled=e}formResetCallback(){this.isRange?(this.minValue=parseFloat(this.getAttribute("min-value")??String(this.min)),this.maxValue=parseFloat(this.getAttribute("max-value")??String(this.max))):(this._value=null,this.defaultValue=this.defaultValue??parseFloat(this.getAttribute("value")??String(this.min))),this.valueHasChanged=!1,this.hasInteracted=!1,super.formResetCallback()}clampAndRoundToStep(e){let t=Number(this.step),n=Number(this.min),o=Number(this.max);e=Math.round((e-n)/t)*t+n,e=dn(e,n,o);let s=r=>(String(r).split(".")[1]||"").replace(/0+$/g,"").length;return parseFloat(e.toFixed(Math.max(s(t),s(n))))}getPercentageFromValue(e){return(e-this.min)/(this.max-this.min)*100}getValueFromCoordinates(e,t){let n=this.localize.dir()==="rtl",o=this.orientation==="vertical",{top:s,right:r,bottom:i,left:l,height:a,width:c}=this.trackBoundingClientRect,p=o?t:e,d=o?{start:s,end:i,size:a}:{start:l,end:r,size:c},h=(o||n?d.end-p:p-d.start)/d.size;return this.clampAndRoundToStep(this.min+(this.max-this.min)*h)}handleBlur(){this.isRange?requestAnimationFrame(()=>{let e=this.shadowRoot?.activeElement;e===this.thumbMin||e===this.thumbMax||this.hideRangeTooltips()}):this.hideTooltip(),this.customStates.set("focused",!1),this.dispatchEvent(new FocusEvent("blur",{bubbles:!0,composed:!0}))}handleFocus(e){let t=e.target;this.isRange?(t===this.thumbMin?this.activeThumb="min":t===this.thumbMax&&(this.activeThumb="max"),this.showRangeTooltips()):this.showTooltip(),this.customStates.set("focused",!0),this.dispatchEvent(new FocusEvent("focus",{bubbles:!0,composed:!0}))}handleKeyDown(e){let t=this.localize.dir()==="rtl",n=e.target;if(this.disabled||this.readonly||this.isRange&&(n===this.thumbMin?this.activeThumb="min":n===this.thumbMax&&(this.activeThumb="max"),!this.activeThumb))return;let o=this.isRange?this.activeThumb==="min"?this.minValue:this.maxValue:this.value,s=o;switch(e.key){case"ArrowUp":case(t?"ArrowLeft":"ArrowRight"):e.preventDefault(),s=this.clampAndRoundToStep(o+this.step);break;case"ArrowDown":case(t?"ArrowRight":"ArrowLeft"):e.preventDefault(),s=this.clampAndRoundToStep(o-this.step);break;case"Home":e.preventDefault(),s=this.isRange&&this.activeThumb==="min"?this.min:this.isRange?this.minValue:this.min;break;case"End":e.preventDefault(),s=this.isRange&&this.activeThumb==="max"?this.max:this.isRange?this.maxValue:this.max;break;case"PageUp":e.preventDefault();let r=Math.max(o+(this.max-this.min)/10,o+this.step);s=this.clampAndRoundToStep(r);break;case"PageDown":e.preventDefault();let i=Math.min(o-(this.max-this.min)/10,o-this.step);s=this.clampAndRoundToStep(i);break;case"Enter":hm(e,this);return}s!==o&&(this.isRange?(this.activeThumb==="min"?s>this.maxValue?(this.maxValue=s,this.minValue=s):this.minValue=Math.max(this.min,s):s<this.minValue?(this.minValue=s,this.maxValue=s):this.maxValue=Math.min(this.max,s),this.updateFormValue()):this.value=dn(s,this.min,this.max),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0)}handleLabelPointerDown(e){e.preventDefault(),this.disabled||(this.isRange?this.thumbMin?.focus():this.slider.focus())}setValueFromCoordinates(e,t){let n=this.value;this.value=this.getValueFromCoordinates(e,t),this.value!==n&&this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))})}setThumbValueFromCoordinates(e,t,n){let o=this.getValueFromCoordinates(e,t),s=n==="min"?this.minValue:this.maxValue;n==="min"?o>this.maxValue?(this.maxValue=o,this.minValue=o):this.minValue=Math.max(this.min,o):o<this.minValue?(this.minValue=o,this.maxValue=o):this.maxValue=Math.min(this.max,o),s!==(n==="min"?this.minValue:this.maxValue)&&(this.updateFormValue(),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))}))}showTooltip(){this.withTooltip&&this.tooltip&&(this.tooltip.open=!0)}hideTooltip(){this.withTooltip&&this.tooltip&&(this.tooltip.open=!1)}showRangeTooltips(){if(!this.withTooltip)return;let e=this.shadowRoot?.getElementById("tooltip-thumb-min"),t=this.shadowRoot?.getElementById("tooltip-thumb-max");this.activeThumb==="min"?(e&&(e.open=!0),t&&(t.open=!1)):this.activeThumb==="max"&&(t&&(t.open=!0),e&&(e.open=!1))}hideRangeTooltips(){if(!this.withTooltip)return;let e=this.shadowRoot?.getElementById("tooltip-thumb-min"),t=this.shadowRoot?.getElementById("tooltip-thumb-max");e&&(e.open=!1),t&&(t.open=!1)}updateFormValue(e){if(this.isRange){let t=new FormData;t.append(this.name||"",String(this.minValue)),t.append(this.name||"",String(this.maxValue)),this.setValue(t,t);return}super.updateFormValue(e)}focus(){this.isRange?this.thumbMin?.focus():this.slider.focus()}blur(){if(this.isRange){for(let e of zc())if(e===this.thumbMin){this.thumbMin.blur();break}else if(e===this.thumbMax){this.thumbMax.blur();break}}else this.slider.blur()}stepDown(){if(this.isRange){let e=this.clampAndRoundToStep(this.minValue-this.step);this.minValue=dn(e,this.min,this.maxValue),this.updateFormValue()}else{let e=this.clampAndRoundToStep(this.value-this.step);this.value=e}}stepUp(){if(this.isRange){let e=this.clampAndRoundToStep(this.maxValue+this.step);this.maxValue=dn(e,this.minValue,this.max),this.updateFormValue()}else{let e=this.clampAndRoundToStep(this.value+this.step);this.value=e}}render(){let e=this.hasSlotController.test("label","withLabel"),t=this.hasSlotController.test("hint","withHint"),n=this.label?!0:!!e,o=this.hint?!0:!!t,s=this.hasSlotController.test("reference"),r=qe({xs:this.size==="xs",s:this.size==="s"||this.size==="small",m:this.size==="m"||this.size==="medium",l:this.size==="l"||this.size==="large",xl:this.size==="xl",small:this.size==="small"||this.size==="s",medium:this.size==="medium"||this.size==="m",large:this.size==="large"||this.size==="l",horizontal:this.orientation==="horizontal",vertical:this.orientation==="vertical",disabled:this.disabled}),i=[];if(this.withMarkers)for(let u=this.min;u<=this.max;u+=this.step)i.push(this.getPercentageFromValue(u));let l=ge`
      <label
        id="label"
        part="label"
        for=${this.isRange?"thumb-min":"text-box"}
        class=${qe({vh:!n,"has-label":n})}
        @pointerdown=${this.handleLabelPointerDown}
      >
        <slot name="label">${this.label}</slot>
      </label>
    `,a=ge`
      <div
        id="hint"
        part="hint"
        class=${qe({"has-slotted":o})}
      >
        <slot name="hint">${this.hint}</slot>
      </div>
    `,c=this.withMarkers?ge`
          <div id="markers" part="markers">
            ${i.map(u=>ge`<span part="marker" class="marker" style=${bs({"--position":`${u}%`})}></span>`)}
          </div>
        `:"",p=s?ge`
          <div id="references" part="references" aria-hidden="true">
            <slot name="reference"></slot>
          </div>
        `:"",d=(u,h)=>this.withTooltip?ge`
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
          `:"";if(this.isRange){let u=dn(this.getPercentageFromValue(this.minValue),0,100),h=dn(this.getPercentageFromValue(this.maxValue),0,100);return ge`
        ${l}

        <div id="slider" part="slider" class=${r}>
          <div id="track" part="track">
            <div
              id="indicator"
              part="indicator"
              style=${bs({"--start":`${Math.min(u,h)}%`,"--end":`${Math.max(u,h)}%`})}
            ></div>

            ${c}

            <span
              id="thumb-min"
              part="thumb thumb-min"
              style=${bs({"--position":`${u}%`})}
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
              style=${bs({"--position":`${h}%`})}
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

          ${p} ${a}
        </div>

        ${d("thumb-min",this.minValue)} ${d("thumb-max",this.maxValue)}
      `}else{let u=dn(this.getPercentageFromValue(this.value),0,100),h=dn(this.getPercentageFromValue(typeof this.indicatorOffset=="number"?this.indicatorOffset:this.min),0,100);return ge`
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
              style=${bs({"--start":`${h}%`,"--end":`${u}%`})}
            ></div>

            ${c}
            <span id="thumb" part="thumb" style=${bs({"--position":`${u}%`})}></span>
          </div>

          ${p} ${a}
        </div>

        ${d("thumb",this.value)}
      `}}};Oe.formAssociated=!0;Oe.observeSlots=!0;Oe.css=[Zn,Xs,um];k([Ee("#slider")],Oe.prototype,"slider",2);k([Ee("#thumb")],Oe.prototype,"thumb",2);k([Ee("#thumb-min")],Oe.prototype,"thumbMin",2);k([Ee("#thumb-max")],Oe.prototype,"thumbMax",2);k([Ee("#track")],Oe.prototype,"track",2);k([Ee("#tooltip")],Oe.prototype,"tooltip",2);k([E()],Oe.prototype,"label",2);k([E({attribute:"hint"})],Oe.prototype,"hint",2);k([E({reflect:!0})],Oe.prototype,"name",2);k([E({type:Number,attribute:"min-value"})],Oe.prototype,"minValue",2);k([E({type:Number,attribute:"max-value"})],Oe.prototype,"maxValue",2);k([E({attribute:"value",reflect:!0,type:Number})],Oe.prototype,"defaultValue",2);k([it()],Oe.prototype,"value",1);k([E({type:Boolean,reflect:!0})],Oe.prototype,"range",2);k([E({type:Boolean})],Oe.prototype,"disabled",2);k([E({type:Boolean,reflect:!0})],Oe.prototype,"readonly",2);k([E({reflect:!0})],Oe.prototype,"orientation",2);k([E({reflect:!0})],Oe.prototype,"size",2);k([Ae("size")],Oe.prototype,"handleSizeChange",1);k([E({attribute:"indicator-offset",type:Number})],Oe.prototype,"indicatorOffset",2);k([E({type:Number})],Oe.prototype,"min",2);k([E({type:Number})],Oe.prototype,"max",2);k([E({type:Number})],Oe.prototype,"step",2);k([E({type:Boolean})],Oe.prototype,"autofocus",2);k([E({attribute:"tooltip-distance",type:Number})],Oe.prototype,"tooltipDistance",2);k([E({attribute:"tooltip-placement",reflect:!0})],Oe.prototype,"tooltipPlacement",2);k([E({attribute:"with-markers",type:Boolean})],Oe.prototype,"withMarkers",2);k([E({attribute:"with-tooltip",type:Boolean})],Oe.prototype,"withTooltip",2);k([E({attribute:"with-label",type:Boolean})],Oe.prototype,"withLabel",2);k([E({attribute:"with-hint",type:Boolean})],Oe.prototype,"withHint",2);k([E({attribute:!1})],Oe.prototype,"valueFormatter",2);Oe=k([Ve("wa-slider")],Oe);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var wm=Le`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function vm(e,t){for(;t;){if(t===e)return!0;t instanceof Element&&t.assignedSlot?t=t.assignedSlot:t.parentNode?t=t.parentNode:t instanceof ShadowRoot?t=t.host:t=null}return!1}var at=class extends Ke{constructor(){super(...arguments),this.dismissedByPress=!1,this.placement="top",this.disabled=!1,this.distance=8,this.open=!1,this.skidding=0,this.showDelay=150,this.hideDelay=0,this.trigger="hover focus",this.withoutArrow=!1,this.for=null,this.anchor=null,this.eventController=new AbortController,this.handleBlur=()=>{this.dismissedByPress=!1,this.hasTrigger("focus")&&this.hide()},this.handleClick=e=>{if(this.hasTrigger("click")){this.open?this.hide():this.show();return}this.hasTrigger("manual")||e.detail===0&&this.lightDismiss()},this.handleFocus=()=>{this.dismissedByPress||this.hasTrigger("focus")&&this.show()},this.handlePointerDown=e=>{e.pointerType==="touch"||this.hasTrigger("click")||this.hasTrigger("manual")||this.lightDismiss()},this.handleDocumentKeyDown=e=>{this.hasTrigger("manual")||e.key==="Escape"&&this.open&&Ea(this)&&(e.preventDefault(),e.stopPropagation(),this.hide())},this.handleDocumentClick=e=>{this.hasTrigger("manual")||this.anchor&&e.composedPath().includes(this.anchor)||this.hide()},this.handleMouseOver=()=>{this.dismissedByPress||this.hasTrigger("hover")&&(clearTimeout(this.hoverTimeout),this.hoverTimeout=window.setTimeout(()=>this.show(),this.showDelay))},this.handleMouseOut=e=>{let t=e.relatedTarget,n=!!(t&&this.anchor&&vm(this.anchor,t)),o=!!(t&&vm(this,t));n||o||(this.dismissedByPress=!1,this.hasTrigger("hover")&&(clearTimeout(this.hoverTimeout),this.hoverTimeout=window.setTimeout(()=>{this.hide()},this.hideDelay)))}}connectedCallback(){super.connectedCallback(),typeof document<"u"&&(this.eventController.signal.aborted&&(this.eventController=new AbortController),this.addEventListener("mouseout",this.handleMouseOut),this.dismissedByPress=!1,this.open&&(this.open=!1,this.updateComplete.then(()=>{this.disabled||(this.open=!0)})),this.id||(this.id=gm("wa-tooltip-")),this.for&&this.anchor?(this.anchor=null,this.handleForChange()):this.for&&this.handleForChange())}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("keydown",this.handleDocumentKeyDown),document.removeEventListener("click",this.handleDocumentClick),Qs(this),this.eventController.abort(null),this.anchor&&this.removeFromAriaLabelledBy(this.anchor,this.id)}firstUpdated(e){this.body.hidden=!this.open,this.open&&(this.popup.active=!0,this.popup.reposition()),super.firstUpdated(e)}lightDismiss(){clearTimeout(this.hoverTimeout),this.dismissedByPress=!0,this.hide()}hasTrigger(e){return this.trigger.split(" ").includes(e)}addToAriaLabelledBy(e,t){let o=(e.getAttribute("aria-labelledby")||"").split(/\s+/).filter(Boolean);o.includes(t)||(o.push(t),e.setAttribute("aria-labelledby",o.join(" ")))}removeFromAriaLabelledBy(e,t){let s=(e.getAttribute("aria-labelledby")||"").split(/\s+/).filter(Boolean).filter(r=>r!==t);s.length>0?e.setAttribute("aria-labelledby",s.join(" ")):e.removeAttribute("aria-labelledby")}async handleOpenChange(){if(this.open){if(this.disabled){this.open=!1;return}let e=new Ks;if(this.dispatchEvent(e),e.defaultPrevented){this.open=!1;return}this.hasTrigger("manual")||(document.addEventListener("keydown",this.handleDocumentKeyDown,{signal:this.eventController.signal}),document.addEventListener("click",this.handleDocumentClick,{signal:this.eventController.signal}),Ca(this)),this.body.hidden=!1,this.popup.active=!0,await er(this.popup.popup,"show-with-scale"),this.popup.reposition(),this.dispatchEvent(new Js)}else{let e=new qs;if(this.dispatchEvent(e),e.defaultPrevented){this.open=!0;return}document.removeEventListener("keydown",this.handleDocumentKeyDown),document.removeEventListener("click",this.handleDocumentClick),Qs(this),await er(this.popup.popup,"hide-with-scale"),this.popup.active=!1,this.body.hidden=!0,this.dispatchEvent(new Ys)}}handleForChange(){let e=this.getRootNode?.();if(!e)return;let t=this.for?e.getElementById?.(this.for):null,n=this.anchor;if(t===n)return;this.dismissedByPress=!1;let{signal:o}=this.eventController;t&&(this.addToAriaLabelledBy(t,this.id),t.addEventListener("blur",this.handleBlur,{capture:!0,signal:o}),t.addEventListener("focus",this.handleFocus,{capture:!0,signal:o}),t.addEventListener("click",this.handleClick,{signal:o}),t.addEventListener("pointerdown",this.handlePointerDown,{signal:o}),t.addEventListener("mouseover",this.handleMouseOver,{signal:o}),t.addEventListener("mouseout",this.handleMouseOut,{signal:o})),n&&(this.removeFromAriaLabelledBy(n,this.id),n.removeEventListener("blur",this.handleBlur,{capture:!0}),n.removeEventListener("focus",this.handleFocus,{capture:!0}),n.removeEventListener("click",this.handleClick),n.removeEventListener("pointerdown",this.handlePointerDown),n.removeEventListener("mouseover",this.handleMouseOver),n.removeEventListener("mouseout",this.handleMouseOut)),this.anchor=t}async handleOptionsChange(){this.hasUpdated&&(await this.updateComplete,this.popup.reposition())}handleDisabledChange(){this.disabled&&this.open&&this.hide()}async show(){if(!(this.open||this.disabled))return this.open=!0,po(this,"wa-after-show")}async hide(){if(this.open)return this.open=!1,po(this,"wa-after-hide")}render(){return ge`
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
    `}};at.css=wm;at.dependencies={"wa-popup":We};k([Ee("slot:not([name])")],at.prototype,"defaultSlot",2);k([Ee(".body")],at.prototype,"body",2);k([Ee("wa-popup")],at.prototype,"popup",2);k([E()],at.prototype,"placement",2);k([E({type:Boolean,reflect:!0})],at.prototype,"disabled",2);k([E({type:Number})],at.prototype,"distance",2);k([E({type:Boolean,reflect:!0})],at.prototype,"open",2);k([E({type:Number})],at.prototype,"skidding",2);k([E({attribute:"show-delay",type:Number})],at.prototype,"showDelay",2);k([E({attribute:"hide-delay",type:Number})],at.prototype,"hideDelay",2);k([E()],at.prototype,"trigger",2);k([E({attribute:"without-arrow",type:Boolean,reflect:!0})],at.prototype,"withoutArrow",2);k([E()],at.prototype,"for",2);k([it()],at.prototype,"anchor",2);k([Ae("open",{waitUntilFirstUpdate:!0})],at.prototype,"handleOpenChange",1);k([Ae("for")],at.prototype,"handleForChange",1);k([Ae(["distance","placement","skidding"])],at.prototype,"handleOptionsChange",1);k([Ae("disabled")],at.prototype,"handleDisabledChange",1);at=k([Ve("wa-tooltip")],at);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ym=Le`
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
 */var xm=Mo(class extends Un{constructor(e){if(super(e),e.type!==ln.PROPERTY&&e.type!==ln.ATTRIBUTE&&e.type!==ln.BOOLEAN_ATTRIBUTE)throw Error("The `live` directive is not allowed on child or event bindings");if(!yh(e))throw Error("`live` bindings can only contain a single expression")}render(e){return e}update(e,[t]){if(t===Lt||t===Xe)return t;let n=e.element,o=e.name;if(e.type===ln.PROPERTY){if(t===n[o])return Lt}else if(e.type===ln.BOOLEAN_ATTRIBUTE){if(!!t===n.hasAttribute(o))return Lt}else if(e.type===ln.ATTRIBUTE&&n.getAttribute(o)===t+"")return Lt;return xh(e),t}});/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var gt=class extends vt{constructor(){super(...arguments),this.hasSlotController=new Oo(this,"hint"),this.localize=new ft(this),this.title="",this.name=null,this._value=this.getAttribute("value")??null,this.size="m",this.disabled=!1,this._checked=null,this.defaultChecked=this.hasAttribute("checked"),this.required=!1,this.hint="",this.withHint=!1}static get validators(){return[...super.validators,ba()]}get value(){return this._value??"on"}set value(e){this._value=e}handleSizeChange(){Gn(this.localName,this.size)}get checked(){return this.valueHasChanged?!!this._checked:this._checked??this.defaultChecked}set checked(e){this._checked=!!e,this.valueHasChanged=!0}handleClick(){this.hasInteracted=!0,this.checked=!this.checked,this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))})}handleKeyDown(e){let t=this.localize.dir()==="rtl";if(e.key==="ArrowLeft"){if(e.preventDefault(),this.checked===t)return;this.checked=t,this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0})),this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))})}if(e.key==="ArrowRight"){if(e.preventDefault(),this.checked===!t)return;this.checked=!t,this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0})),this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))})}}willUpdate(e){super.willUpdate(e),(e.has("value")||e.has("checked")||e.has("defaultChecked")||e.has("disabled"))&&this.handleValueOrCheckedChange()}handleValueOrCheckedChange(){if(this.didSSR&&!this.hasUpdated){this.updateComplete.then(()=>{this.handleValueOrCheckedChange()});return}this.setValue(this.checked?this.value:null,this._value),this.updateValidity()}handleStateChange(){this.hasUpdated&&(this.input.checked=this.checked),this.customStates.set("checked",this.checked),this.updateValidity()}handleDisabledChange(){this.updateValidity()}click(){this.input.click()}focus(e){this.input.focus(e)}blur(){this.input.blur()}setValue(e,t){if(!this.checked){this.internals.setFormValue(null,null);return}this.internals.setFormValue(e??"on",t)}formResetCallback(){this._checked=null,super.formResetCallback(),this.handleValueOrCheckedChange()}render(){let e=this.hasSlotController.test("hint","withHint"),t=this.hint?!0:!!e,n=this.didSSR&&!this.hasUpdated?this.checked:this.defaultChecked,o=this.didSSR&&!this.hasUpdated?null:xm(this.checked);return ge`
      <label
        part="base switch"
        class=${qe({checked:this.checked,disabled:this.disabled})}
      >
        <input
          class="input"
          type="checkbox"
          title=${this.title}
          name=${Zt(this.name)}
          value=${Zt(this.value)}
          .checked=${Zt(o)}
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
    `}};gt.shadowRootOptions={...vt.shadowRootOptions,delegatesFocus:!0};gt.css=[Xs,Zn,ym];k([Ee('input[type="checkbox"]')],gt.prototype,"input",2);k([E()],gt.prototype,"title",2);k([E({reflect:!0})],gt.prototype,"name",2);k([E({reflect:!0})],gt.prototype,"value",1);k([E({reflect:!0})],gt.prototype,"size",2);k([Ae("size")],gt.prototype,"handleSizeChange",1);k([E({type:Boolean})],gt.prototype,"disabled",2);k([E({type:Boolean,attribute:!1})],gt.prototype,"checked",1);k([E({type:Boolean,attribute:"checked",reflect:!0})],gt.prototype,"defaultChecked",2);k([E({type:Boolean,reflect:!0})],gt.prototype,"required",2);k([E({attribute:"hint"})],gt.prototype,"hint",2);k([E({attribute:"with-hint",type:Boolean})],gt.prototype,"withHint",2);k([Ae(["checked","defaultChecked"])],gt.prototype,"handleStateChange",1);k([Ae("disabled",{waitUntilFirstUpdate:!0})],gt.prototype,"handleDisabledChange",1);gt=k([Ve("wa-switch")],gt);gt.disableWarning?.("change-in-update");/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var km='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M213.66,101.66l-80,80a8,8,0,0,1-11.32,0l-80-80A8,8,0,0,1,53.66,90.34L128,164.69l74.34-74.35a8,8,0,0,1,11.32,11.32Z"/></svg>';var Sm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M213.66,165.66a8,8,0,0,1-11.32,0L128,91.31,53.66,165.66a8,8,0,0,1-11.32-11.32l80-80a8,8,0,0,1,11.32,0l80,80A8,8,0,0,1,213.66,165.66Z"/></svg>';var Cm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M165.66,202.34a8,8,0,0,1-11.32,11.32l-80-80a8,8,0,0,1,0-11.32l80-80a8,8,0,0,1,11.32,11.32L91.31,128Z"/></svg>';var Em='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M181.66,133.66l-80,80a8,8,0,0,1-11.32-11.32L164.69,128,90.34,53.66a8,8,0,0,1,11.32-11.32l80,80A8,8,0,0,1,181.66,133.66Z"/></svg>';var $m='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M229.66,77.66l-128,128a8,8,0,0,1-11.32,0l-56-56a8,8,0,0,1,11.32-11.32L96,188.69,218.34,66.34a8,8,0,0,1,11.32,11.32Z"/></svg>';var Lm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z"/></svg>';var Am='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M165.66,101.66,139.31,128l26.35,26.34a8,8,0,0,1-11.32,11.32L128,139.31l-26.34,26.35a8,8,0,0,1-11.32-11.32L116.69,128,90.34,101.66a8,8,0,0,1,11.32-11.32L128,116.69l26.34-26.35a8,8,0,0,1,11.32,11.32ZM232,128A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88,88,0,1,0-88,88A88.1,88.1,0,0,0,216,128Z"/></svg>';var Mm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M224,128a8,8,0,0,1-8,8H40a8,8,0,0,1,0-16H216A8,8,0,0,1,224,128Z"/></svg>';var Tm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M224,128a8,8,0,0,1-8,8H136v80a8,8,0,0,1-16,0V136H40a8,8,0,0,1,0-16h80V40a8,8,0,0,1,16,0v80h80A8,8,0,0,1,224,128Z"/></svg>';var Om='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M247.31,124.76c-.35-.79-8.82-19.58-27.65-38.41C194.57,61.26,162.88,48,128,48S61.43,61.26,36.34,86.35C17.51,105.18,9,124,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208s66.57-13.26,91.66-38.34c18.83-18.83,27.3-37.61,27.65-38.4A8,8,0,0,0,247.31,124.76ZM128,192c-30.78,0-57.67-11.19-79.93-33.25A133.47,133.47,0,0,1,25,128,133.33,133.33,0,0,1,48.07,97.25C70.33,75.19,97.22,64,128,64s57.67,11.19,79.93,33.25A133.46,133.46,0,0,1,231.05,128C223.84,141.46,192.43,192,128,192Zm0-112a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Z"/></svg>';var Rm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M53.92,34.62A8,8,0,1,0,42.08,45.38L61.32,66.55C25,88.84,9.38,123.2,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208a127.11,127.11,0,0,0,52.07-10.83l22,24.21a8,8,0,1,0,11.84-10.76Zm47.33,75.84,41.67,45.85a32,32,0,0,1-41.67-45.85ZM128,192c-30.78,0-57.67-11.19-79.93-33.25A133.16,133.16,0,0,1,25,128c4.69-8.79,19.66-33.39,47.35-49.38l18,19.75a48,48,0,0,0,63.66,70l14.73,16.2A112,112,0,0,1,128,192Zm6-95.43a8,8,0,0,1,3-15.72,48.16,48.16,0,0,1,38.77,42.64,8,8,0,0,1-7.22,8.71,6.39,6.39,0,0,1-.75,0,8,8,0,0,1-8-7.26A32.09,32.09,0,0,0,134,96.57Zm113.28,34.69c-.42.94-10.55,23.37-33.36,43.8a8,8,0,1,1-10.67-11.92A132.77,132.77,0,0,0,231.05,128a133.15,133.15,0,0,0-23.12-30.77C185.67,75.19,158.78,64,128,64a118.37,118.37,0,0,0-19.36,1.57A8,8,0,1,1,106,49.79,134,134,0,0,1,128,48c34.88,0,66.57,13.26,91.66,38.35,18.83,18.83,27.3,37.62,27.65,38.41A8,8,0,0,1,247.31,131.26Z"/></svg>';var _m='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M104,60A12,12,0,1,1,92,48,12,12,0,0,1,104,60Zm60,12a12,12,0,1,0-12-12A12,12,0,0,0,164,72ZM92,116a12,12,0,1,0,12,12A12,12,0,0,0,92,116Zm72,0a12,12,0,1,0,12,12A12,12,0,0,0,164,116ZM92,184a12,12,0,1,0,12,12A12,12,0,0,0,92,184Zm72,0a12,12,0,1,0,12,12A12,12,0,0,0,164,184Z"/></svg>';var Pm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M140,128a12,12,0,1,1-12-12A12,12,0,0,1,140,128Zm56-12a12,12,0,1,0,12,12A12,12,0,0,0,196,116ZM60,116a12,12,0,1,0,12,12A12,12,0,0,0,60,116Z"/></svg>';var Im='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M205.66,117.66a8,8,0,0,1-11.32,0L136,59.31V216a8,8,0,0,1-16,0V59.31L61.66,117.66a8,8,0,0,1-11.32-11.32l72-72a8,8,0,0,1,11.32,0l72,72A8,8,0,0,1,205.66,117.66Z"/></svg>';var zm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M205.66,149.66l-72,72a8,8,0,0,1-11.32,0l-72-72a8,8,0,0,1,11.32-11.32L120,196.69V40a8,8,0,0,1,16,0V196.69l58.34-58.35a8,8,0,0,1,11.32,11.32Z"/></svg>';var Nm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M224,128a8,8,0,0,1-8,8H59.31l58.35,58.34a8,8,0,0,1-11.32,11.32l-72-72a8,8,0,0,1,0-11.32l72-72a8,8,0,0,1,11.32,11.32L59.31,120H216A8,8,0,0,1,224,128Z"/></svg>';var Fm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M221.66,133.66l-72,72a8,8,0,0,1-11.32-11.32L196.69,136H40a8,8,0,0,1,0-16H196.69L138.34,61.66a8,8,0,0,1,11.32-11.32l72,72A8,8,0,0,1,221.66,133.66Z"/></svg>';var Bm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M216,48H176V40a24,24,0,0,0-24-24H104A24,24,0,0,0,80,40v8H40a8,8,0,0,0,0,16h8V208a16,16,0,0,0,16,16H192a16,16,0,0,0,16-16V64h8a8,8,0,0,0,0-16ZM96,40a8,8,0,0,1,8-8h48a8,8,0,0,1,8,8v8H96Zm96,168H64V64H192ZM112,104v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Zm48,0v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Z"/></svg>';var Dm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M227.31,73.37,182.63,28.68a16,16,0,0,0-22.63,0L36.69,152A15.86,15.86,0,0,0,32,163.31V208a16,16,0,0,0,16,16H92.69A15.86,15.86,0,0,0,104,219.31L227.31,96a16,16,0,0,0,0-22.63ZM92.69,208H48V163.31l88-88L180.69,120ZM192,108.68,147.31,64l24-24L216,84.68Z"/></svg>';var Hm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M224,128a96,96,0,0,1-94.71,96H128A95.38,95.38,0,0,1,62.1,197.8a8,8,0,0,1,11-11.63A80,80,0,1,0,71.43,71.39a3.07,3.07,0,0,1-.26.25L44.59,96H72a8,8,0,0,1,0,16H24a8,8,0,0,1-8-8V56a8,8,0,0,1,16,0V85.8L60.25,60A96,96,0,0,1,224,128Z"/></svg>';var jm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M178.48,115.7A44,44,0,0,0,148,40H80a8,8,0,0,0-8,8V200a8,8,0,0,0,8,8h80a48,48,0,0,0,18.48-92.3ZM88,56h60a28,28,0,0,1,0,56H88Zm72,136H88V128h72a32,32,0,0,1,0,64Z"/></svg>';var Vm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M200,56a8,8,0,0,1-8,8H157.77L115.1,192H144a8,8,0,0,1,0,16H64a8,8,0,0,1,0-16H98.23L140.9,64H112a8,8,0,0,1,0-16h80A8,8,0,0,1,200,56Z"/></svg>';var Wm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M200,224a8,8,0,0,1-8,8H64a8,8,0,0,1,0-16H192A8,8,0,0,1,200,224Zm-72-24a64.07,64.07,0,0,0,64-64V56a8,8,0,0,0-16,0v80a48,48,0,0,1-96,0V56a8,8,0,0,0-16,0v80A64.07,64.07,0,0,0,128,200Z"/></svg>';var Um='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M87.24,52.59a8,8,0,0,0-14.48,0l-64,136a8,8,0,1,0,14.48,6.81L39.9,160h80.2l16.66,35.4a8,8,0,1,0,14.48-6.81ZM47.43,144,80,74.79,112.57,144ZM200,96c-12.76,0-22.73,3.47-29.63,10.32a8,8,0,0,0,11.26,11.36c3.8-3.77,10-5.68,18.37-5.68,13.23,0,24,9,24,20v3.22A42.76,42.76,0,0,0,200,128c-22.06,0-40,16.15-40,36s17.94,36,40,36a42.73,42.73,0,0,0,24-7.25,8,8,0,0,0,16-.75V132C240,112.15,222.06,96,200,96Zm0,88c-13.23,0-24-9-24-20s10.77-20,24-20,24,9,24,20S213.23,184,200,184Z"/></svg>';var Gm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M32,64a8,8,0,0,1,8-8H216a8,8,0,0,1,0,16H40A8,8,0,0,1,32,64Zm8,48H168a8,8,0,0,0,0-16H40a8,8,0,0,0,0,16Zm176,24H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm-48,40H40a8,8,0,0,0,0,16H168a8,8,0,0,0,0-16Z"/></svg>';var Zm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M32,64a8,8,0,0,1,8-8H216a8,8,0,0,1,0,16H40A8,8,0,0,1,32,64ZM64,96a8,8,0,0,0,0,16H192a8,8,0,0,0,0-16Zm152,40H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm-24,40H64a8,8,0,0,0,0,16H192a8,8,0,0,0,0-16Z"/></svg>';var Xm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M32,64a8,8,0,0,1,8-8H216a8,8,0,0,1,0,16H40A8,8,0,0,1,32,64ZM216,96H88a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm0,40H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm0,40H88a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Z"/></svg>';var Km='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M32,64a8,8,0,0,1,8-8H216a8,8,0,0,1,0,16H40A8,8,0,0,1,32,64ZM216,96H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm0,40H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm0,40H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Z"/></svg>';/*! Phosphor Icons, MIT License, Copyright (c) 2023 Phosphor Icons. https://phosphoricons.com */var Pa={"chevron-down":km,"chevron-up":Sm,"chevron-left":Cm,"chevron-right":Em,check:$m,xmark:Lm,"circle-xmark":Am,minus:Mm,plus:Tm,eye:Om,"eye-slash":Rm,"grip-vertical":_m,ellipsis:Pm,"arrow-up":Im,"arrow-down":zm,"arrow-left":Nm,"arrow-right":Fm,trash:Bm,pencil:Dm,undo:Hm,"text-b":jm,"text-italic":Vm,"text-underline":Wm,"text-aa":Um,"text-align-left":Gm,"text-align-center":Zm,"text-align-right":Xm,"text-align-justify":Km},qm=e=>`data:image/svg+xml,${encodeURIComponent(e)}`;ka("system",{resolver:(e,t,n,o)=>Pa[e]?qm(Pa[e]):Jr.resolver(e,t,n,o),mutator:e=>e.setAttribute("fill","currentColor")});ka("default",{resolver:e=>qm(Pa[e]??Pa.ellipsis),mutator:e=>e.setAttribute("fill","currentColor")});var Ym=matchMedia("(prefers-color-scheme: dark)"),Jm=()=>document.documentElement.classList.toggle("wa-dark",Ym.matches);Jm();Ym.addEventListener("change",Jm);var Bc={home:'<path d="M219.31,108.68l-80-80a16,16,0,0,0-22.62,0l-80,80A15.87,15.87,0,0,0,32,120v96a8,8,0,0,0,8,8h64a8,8,0,0,0,8-8V160h32v56a8,8,0,0,0,8,8h64a8,8,0,0,0,8-8V120A15.87,15.87,0,0,0,219.31,108.68ZM208,208H160V152a8,8,0,0,0-8-8H104a8,8,0,0,0-8,8v56H48V120l80-80,80,80Z"/>',active:'<path d="M232.07,186.76a80,80,0,0,0-62.5-114.17A80,80,0,1,0,23.93,138.76l-7.27,24.71a16,16,0,0,0,19.87,19.87l24.71-7.27a80.39,80.39,0,0,0,25.18,7.35,80,80,0,0,0,108.34,40.65l24.71,7.27a16,16,0,0,0,19.87-19.86ZM62,159.5a8.28,8.28,0,0,0-2.26.32L32,168l8.17-27.76a8,8,0,0,0-.63-6,64,64,0,1,1,26.26,26.26A8,8,0,0,0,62,159.5Zm153.79,28.73L224,216l-27.76-8.17a8,8,0,0,0-6,.63,64.05,64.05,0,0,1-85.87-24.88A79.93,79.93,0,0,0,174.7,89.71a64,64,0,0,1,41.75,92.48A8,8,0,0,0,215.82,188.23Z"/>',newposts:'<path d="M197.58,129.06,146,110l-19-51.62a15.92,15.92,0,0,0-29.88,0L78,110l-51.62,19a15.92,15.92,0,0,0,0,29.88L78,178l19,51.62a15.92,15.92,0,0,0,29.88,0L146,178l51.62-19a15.92,15.92,0,0,0,0-29.88ZM137,164.22a8,8,0,0,0-4.74,4.74L112,223.85,91.78,169A8,8,0,0,0,87,164.22L32.15,144,87,123.78A8,8,0,0,0,91.78,119L112,64.15,132.22,119a8,8,0,0,0,4.74,4.74L191.85,144ZM144,40a8,8,0,0,1,8-8h16V16a8,8,0,0,1,16,0V32h16a8,8,0,0,1,0,16H184V64a8,8,0,0,1-16,0V48H152A8,8,0,0,1,144,40ZM248,88a8,8,0,0,1-8,8h-8v8a8,8,0,0,1-16,0V96h-8a8,8,0,0,1,0-16h8V72a8,8,0,0,1,16,0v8h8A8,8,0,0,1,248,88Z"/>',members:'<path d="M117.25,157.92a60,60,0,1,0-66.5,0A95.83,95.83,0,0,0,3.53,195.63a8,8,0,1,0,13.4,8.74,80,80,0,0,1,134.14,0,8,8,0,0,0,13.4-8.74A95.83,95.83,0,0,0,117.25,157.92ZM40,108a44,44,0,1,1,44,44A44.05,44.05,0,0,1,40,108Zm210.14,98.7a8,8,0,0,1-11.07-2.33A79.83,79.83,0,0,0,172,168a8,8,0,0,1,0-16,44,44,0,1,0-16.34-84.87,8,8,0,1,1-5.94-14.85,60,60,0,0,1,55.53,105.64,95.83,95.83,0,0,1,47.22,37.71A8,8,0,0,1,250.14,206.7Z"/>',statslink:'<path d="M224,200h-8V40a8,8,0,0,0-8-8H152a8,8,0,0,0-8,8V80H96a8,8,0,0,0-8,8v40H48a8,8,0,0,0-8,8v64H32a8,8,0,0,0,0,16H224a8,8,0,0,0,0-16ZM160,48h40V200H160ZM104,96h40V200H104ZM56,144H88v56H56Z"/>',help:'<path d="M140,180a12,12,0,1,1-12-12A12,12,0,0,1,140,180ZM128,72c-22.06,0-40,16.15-40,36v4a8,8,0,0,0,16,0v-4c0-11,10.77-20,24-20s24,9,24,20-10.77,20-24,20a8,8,0,0,0-8,8v8a8,8,0,0,0,16,0v-.72c18.24-3.35,32-17.9,32-35.28C168,88.15,150.06,72,128,72Zm104,56A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88,88,0,1,0-88,88A88.1,88.1,0,0,0,216,128Z"/>',searchlink:'<path d="M229.66,218.34l-50.07-50.06a88.11,88.11,0,1,0-11.31,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z"/>',account:'<path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24ZM74.08,197.5a64,64,0,0,1,107.84,0,87.83,87.83,0,0,1-107.84,0ZM96,120a32,32,0,1,1,32,32A32,32,0,0,1,96,120Zm97.76,66.41a79.66,79.66,0,0,0-36.06-28.75,48,48,0,1,0-59.4,0,79.66,79.66,0,0,0-36.06,28.75,88,88,0,1,1,131.52,0Z"/>',settings:'<path d="M128,80a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Zm109.94-52.79a8,8,0,0,0-3.89-5.4l-29.83-17-.12-33.62a8,8,0,0,0-2.83-6.08,111.91,111.91,0,0,0-36.72-20.67,8,8,0,0,0-6.46.59L128,41.85,97.88,25a8,8,0,0,0-6.47-.6A112.1,112.1,0,0,0,54.73,45.15a8,8,0,0,0-2.83,6.07l-.15,33.65-29.83,17a8,8,0,0,0-3.89,5.4,106.47,106.47,0,0,0,0,41.56,8,8,0,0,0,3.89,5.4l29.83,17,.12,33.62a8,8,0,0,0,2.83,6.08,111.91,111.91,0,0,0,36.72,20.67,8,8,0,0,0,6.46-.59L128,214.15,158.12,231a7.91,7.91,0,0,0,3.9,1,8.09,8.09,0,0,0,2.57-.42,112.1,112.1,0,0,0,36.68-20.73,8,8,0,0,0,2.83-6.07l.15-33.65,29.83-17a8,8,0,0,0,3.89-5.4A106.47,106.47,0,0,0,237.94,107.21Zm-15,34.91-28.57,16.25a8,8,0,0,0-3,3c-.58,1-1.19,2.06-1.81,3.06a7.94,7.94,0,0,0-1.22,4.21l-.15,32.25a95.89,95.89,0,0,1-25.37,14.3L134,199.13a8,8,0,0,0-3.91-1h-.19c-1.21,0-2.43,0-3.64,0a8.08,8.08,0,0,0-4.1,1l-28.84,16.1A96,96,0,0,1,67.88,201l-.11-32.2a8,8,0,0,0-1.22-4.22c-.62-1-1.23-2-1.8-3.06a8.09,8.09,0,0,0-3-3.06l-28.6-16.29a90.49,90.49,0,0,1,0-28.26L61.67,97.63a8,8,0,0,0,3-3c.58-1,1.19-2.06,1.81-3.06a7.94,7.94,0,0,0,1.22-4.21l.15-32.25a95.89,95.89,0,0,1,25.37-14.3L122,56.87a8,8,0,0,0,4.1,1c1.21,0,2.43,0,3.64,0a8.08,8.08,0,0,0,4.1-1l28.84-16.1A96,96,0,0,1,188.12,55l.11,32.2a8,8,0,0,0,1.22,4.22c.62,1,1.23,2,1.8,3.06a8.09,8.09,0,0,0,3,3.06l28.6,16.29A90.49,90.49,0,0,1,222.9,142.12Z"/>',messages:'<path d="M224,48H32a8,8,0,0,0-8,8V192a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A8,8,0,0,0,224,48ZM203.43,64,128,133.15,52.57,64ZM216,192H40V74.19l82.59,75.71a8,8,0,0,0,10.82,0L216,74.19V192Z"/>',admincp:'<path d="M80.57,117A8,8,0,0,1,91,112.57l29,11.61V96a8,8,0,0,1,16,0v28.18l29-11.61A8,8,0,1,1,171,127.43l-30.31,12.12L158.4,163.2a8,8,0,1,1-12.8,9.6L128,149.33,110.4,172.8a8,8,0,1,1-12.8-9.6l17.74-23.65L85,127.43A8,8,0,0,1,80.57,117ZM224,56v56c0,52.72-25.52,84.67-46.93,102.19-23.06,18.86-46,25.27-47,25.53a8,8,0,0,1-4.2,0c-1-.26-23.91-6.67-47-25.53C57.52,196.67,32,164.72,32,112V56A16,16,0,0,1,48,40H208A16,16,0,0,1,224,56Zm-16,0L48,56l0,56c0,37.3,13.82,67.51,41.07,89.81A128.25,128.25,0,0,0,128,223.62a129.3,129.3,0,0,0,39.41-22.2C194.34,179.16,208,149.07,208,112Z"/>',modcp:'<path d="M208,40H48A16,16,0,0,0,32,56v56c0,52.72,25.52,84.67,46.93,102.19,23.06,18.86,46,25.26,47,25.53a8,8,0,0,0,4.2,0c1-.27,23.91-6.67,47-25.53C198.48,196.67,224,164.72,224,112V56A16,16,0,0,0,208,40Zm0,72c0,37.07-13.66,67.16-40.6,89.42A129.3,129.3,0,0,1,128,223.62a128.25,128.25,0,0,1-38.92-21.81C61.82,179.51,48,149.3,48,112l0-56,160,0ZM82.34,141.66a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32l-56,56a8,8,0,0,1-11.32,0Z"/>',switcher:'<path d="M213.66,181.66l-32,32a8,8,0,0,1-11.32-11.32L188.69,184H48a8,8,0,0,1,0-16H188.69l-18.35-18.34a8,8,0,0,1,11.32-11.32l32,32A8,8,0,0,1,213.66,181.66Zm-139.32-64a8,8,0,0,0,11.32-11.32L67.31,88H208a8,8,0,0,0,0-16H67.31L85.66,53.66A8,8,0,0,0,74.34,42.34l-32,32a8,8,0,0,0,0,11.32Z"/>',logout:'<path d="M120,216a8,8,0,0,1-8,8H48a8,8,0,0,1-8-8V40a8,8,0,0,1,8-8h64a8,8,0,0,1,0,16H56V208h56A8,8,0,0,1,120,216Zm109.66-93.66-40-40a8,8,0,0,0-11.32,11.32L204.69,120H112a8,8,0,0,0,0,16h92.69l-26.35,26.34a8,8,0,0,0,11.32,11.32l40-40A8,8,0,0,0,229.66,122.34Z"/>',login:'<path d="M141.66,133.66l-40,40a8,8,0,0,1-11.32-11.32L116.69,136H24a8,8,0,0,1,0-16h92.69L90.34,93.66a8,8,0,0,1,11.32-11.32l40,40A8,8,0,0,1,141.66,133.66ZM200,32H136a8,8,0,0,0,0,16h56V208H136a8,8,0,0,0,0,16h64a8,8,0,0,0,8-8V40A8,8,0,0,0,200,32Z"/>',register:'<path d="M256,136a8,8,0,0,1-8,8H232v16a8,8,0,0,1-16,0V144H200a8,8,0,0,1,0-16h16V112a8,8,0,0,1,16,0v16h16A8,8,0,0,1,256,136Zm-57.87,58.85a8,8,0,0,1-12.26,10.3C165.75,181.19,138.09,168,108,168s-57.75,13.19-77.87,37.15a8,8,0,0,1-12.25-10.3c14.94-17.78,33.52-30.41,54.17-37.17a68,68,0,1,1,71.9,0C164.6,164.44,183.18,177.07,198.13,194.85ZM108,152a52,52,0,1,0-52-52A52.06,52.06,0,0,0,108,152Z"/>',link:'<path d="M165.66,90.34a8,8,0,0,1,0,11.32l-64,64a8,8,0,0,1-11.32-11.32l64-64A8,8,0,0,1,165.66,90.34ZM215.6,40.4a56,56,0,0,0-79.2,0L106.34,70.45a8,8,0,0,0,11.32,11.32l30.06-30a40,40,0,0,1,56.57,56.56l-30.07,30.06a8,8,0,0,0,11.31,11.32L215.6,119.6a56,56,0,0,0,0-79.2ZM138.34,174.22l-30.06,30.06a40,40,0,1,1-56.56-56.57l30.05-30.05a8,8,0,0,0-11.32-11.32L40.4,136.4a56,56,0,0,0,79.2,79.2l30.06-30.07a8,8,0,0,0-11.32-11.31Z"/>'};function Dc(e,t){return!Bc[t]||!/^\s*<a[\s>]/.test(e)?e:e.replace(/<a\b/,`<a data-mw-icon="${t}"`).replace(/<span (class="[^"]*\bnm-)/g,"<span data-mw-badge $1")}function Qm(e){return e.replace(/ data-mw-icon="[\w-]+"/g,"").replace(/<span data-mw-badge /g,"<span ")}var ab=e=>`url("data:image/svg+xml,${`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 256 256'>${e.replace(/"/g,"'")}</svg>`.replace(/%/g,"%25").replace(/</g,"%3C").replace(/>/g,"%3E").replace(/#/g,"%23")}")`,lb={round:"999px",soft:"8px",square:"0"};function ef(e){if(!e)return[];let t=e.show==="icons",n=e.size?`${e.size}px`:t?"20px":"1.15em",o=[];o.push(`[data-mw-icon] {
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
}`);for(let[s,r]of Object.entries(Bc))o.push(`[data-mw-icon="${s}"] {
  --mw-ic: ${ab(r)};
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
  border-radius: ${lb[e.tile]} !important;
  text-decoration: none;
  box-sizing: border-box;
}`,`[data-mw-icon]:hover,
[data-mw-icon]:focus-visible {
  background: color-mix(in srgb, var(--color-primary) 26%, transparent) !important;
}`)}return o}function Io(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Hc(e,t){let n=e.fields[t];return n?`<!-- |field_${n}| -->`:null}function tf(e,t){let n=t.slice(4);if(!(n in e))throw new Error(`Missing renderer value {{${t}}}`);return e[n]}function nf(e,t,n){if(n.includes("|"))return n.split("|").some(o=>nf(e,t,o));if(n.startsWith("raw:"))return tf(t,n).trim()!=="";if(n.startsWith("field:"))return Hc(e,n.slice(6))!==null;if(n==="board.tagline")return e.board.tagline.trim()!=="";if(n==="board.name")return!0;if(n.startsWith("image:")){let o=n.slice(6);if(o!=="header"&&o!=="background")throw new Error(`Unknown image {{#if ${n}}}`);return!!e.images[o]}throw new Error(`Unknown condition {{#if ${n}}}`)}function zo(e,t,n={}){let o=/\{\{#(if|unless) ([\w:.|-]+)\}\}((?:(?!\{\{#(?:if|unless) )[\s\S])*?)\{\{\/\1\}\}/g,s=e;for(let r="";r!==s;)r=s,s=s.replace(o,(i,l,a,c)=>nf(t,n,a)!==(l==="if")?"":l==="if"&&a.split("|").every(p=>p.startsWith("field:"))?c.replace(/^(\s*<[a-zA-Z][\w-]*)(?=[\s>])(?![^>]*data-mw-empty)/,"$1 data-mw-empty-group"):c);if(s=s.replace(/\{\{([\w:.-]+)\}\}/g,(r,i)=>{if(i.startsWith("raw:"))return tf(n,i);if(i==="board.name")return Io(t.board.name);if(i==="board.tagline")return Io(t.board.tagline);if(i.startsWith("field:")){let l=Hc(t,i.slice(6));return l?`<span class="mw-fv" data-mw-empty>${l}</span>`:""}if(i.startsWith("fieldlink:")){let l=Hc(t,i.slice(10));return l?`<span class="mw-link-src" data-mw-empty hidden>${l}</span>`:""}throw new Error(`Unknown placeholder {{${i}}}`)}),/\{\{[#/]?[\w:.-]/.test(s))throw new Error("Unclosed or malformed placeholder left in template");return s}var Je=1e3,pi=3,Na=64,Fa=500,Ba=12,Vc={solid:"Solid",dashed:"Dashed",dotted:"Dotted",double:"Double"},fo=[2,60],ws=[10,100],ui=359,Ia=e=>typeof e=="number"&&Number.isInteger(e)&&e>=0&&e<=Je,za=(e,t,n)=>typeof e=="number"&&Number.isInteger(e)&&e>=t&&e<=n;function sr(e,t=Object.keys(gn)){if(!e||typeof e!="object"||Array.isArray(e))return"A shape must be an object";let n=Object.keys(e);if(!n.includes("points")||n.some(i=>i!=="points"&&i!=="line"&&i!=="rot"))return"A shape holds only its points, outline and turn";let o=e.rot;if(o!==void 0&&!za(o,0,ui))return`A shape turns 0 to ${ui} degrees`;let s=e.line;if(s!==void 0){let i=s;if(!i||typeof i!="object"||Array.isArray(i)||Object.keys(i).some(l=>!["w","color","style","dash","opacity"].includes(l)))return"An outline holds only its width, color, style, dash and strength";if(!za(i.w,1,Ba))return`An outline is 1 to ${Ba} px wide`;if(typeof i.color!="string"||!t.includes(i.color))return"An outline takes one of the listed colors";if(i.style!==void 0&&!(typeof i.style=="string"&&Object.hasOwn(Vc,i.style)))return"An outline is solid, dashed, dotted or double";if(i.style==="double"&&i.w<3)return"A double outline needs 3 px or more";if(i.dash!==void 0&&(i.style!=="dashed"||!za(i.dash,fo[0],fo[1])))return`A dash is ${fo[0]} to ${fo[1]} px, on a dashed outline only`;if(i.opacity!==void 0&&!za(i.opacity,ws[0],ws[1]))return`An outline's strength is ${ws[0]} to ${ws[1]}%`}let r=e.points;if(!Array.isArray(r))return"A shape's points must be a list";if(r.length<pi)return`A shape needs at least ${pi} points`;if(r.length>Na)return`A shape has at most ${Na} points`;for(let[i,l]of r.entries()){if(!l||typeof l!="object"||Array.isArray(l))return`Point ${i+1} must be an object`;for(let c of Object.keys(l))if(!["x","y","r","c"].includes(c))return`Point ${i+1} has an unknown setting "${c}"`;let a=l;if(!Ia(a.x)||!Ia(a.y))return`Point ${i+1} must sit inside the box, in whole numbers 0 to ${Je}`;if(a.r!==void 0&&!(typeof a.r=="number"&&Number.isInteger(a.r)&&a.r>=0&&a.r<=Fa))return`Point ${i+1}'s roundness must be 0 to ${Fa}`;if(a.c!==void 0){let c=a.c;if(!c||typeof c!="object"||Array.isArray(c)||Object.keys(c).some(p=>p!=="x"&&p!=="y")||!Ia(c.x)||!Ia(c.y))return`Point ${i+1}'s curve handle must sit inside the box`}}return null}var jc=(e,t)=>Math.hypot(t.x-e.x,t.y-e.y),of=(e,t,n)=>{let o=jc(e,t);return o===0?{...e}:{x:e.x+(t.x-e.x)/o*n,y:e.y+(t.y-e.y)/o*n}};function rr(e,t=Je,n=Je,o=2){let s=cb(e),r=s.length,i=t/Je,l=n/Je,a=h=>String(Number(h.toFixed(o))),c=h=>`${a(h.x*i)} ${a(h.y*l)}`,p=[],d=[];for(let h=0;h<r;h++){let f=s[h],m=s[(h-1+r)%r],b=s[(h+1)%r],w=f.r??0;if(w>0&&!m.c&&!f.c){let y=Math.min(w,jc(f,m)/2,jc(f,b)/2);p.push(of(f,m,y)),d.push(of(f,b,y))}else p.push({x:f.x,y:f.y}),d.push({x:f.x,y:f.y})}let u=[`M${c(d[0])}`];for(let h=1;h<=r;h++){let f=h%r,m=s[h-1];u.push(m.c?`Q${c(m.c)} ${c(p[f])}`:`L${c(p[f])}`);let b=s[f];(p[f].x!==d[f].x||p[f].y!==d[f].y)&&u.push(`Q${c(b)} ${c(d[f])}`)}return u.push("Z"),u.join("")}function cb(e){let t=e.rot??0;if(!t)return e.points;let n=t*Math.PI/180,o=Math.cos(n),s=Math.sin(n),r=Je/2,i=d=>({x:(d.x-r)*o-(d.y-r)*s,y:(d.x-r)*s+(d.y-r)*o}),l=e.points.map(d=>({...d,...i(d),...d.c?{c:i(d.c)}:{}})),a=0;for(let d of l)for(let u of d.c?[d,d.c]:[d])a=Math.max(a,Math.abs(u.x),Math.abs(u.y));let c=a>r?r/a:1,p=d=>({x:r+d.x*c,y:r+d.y*c});return l.map(d=>{let u={...d,...p(d)};return d.c&&(u.c=p(d.c)),d.r&&(u.r=Math.round(d.r*c)),u})}function Wc(e,t){let n=l=>t==="x"?{x:Je-l.x,y:l.y}:{x:l.x,y:Je-l.y},o=e.points,s=o.length,r=[];for(let l=0;l<s;l++){let a=o[s-1-l],c=o[(s-2-l+s)%s],p={...n(a)};a.r&&(p.r=a.r),c.c&&(p.c=n(c.c)),r.push(p)}let i={points:r};return e.line&&(i.line=e.line),e.rot&&(i.rot=(360-e.rot)%360),i}var db=()=>Array.from({length:10},(e,t)=>{let n=-Math.PI/2+t*Math.PI/5,o=t%2?200:500;return{x:Math.round(500+o*Math.cos(n)),y:Math.round(500+o*Math.sin(n))}}),Da=(e,t)=>({x:Math.round(500+t*Math.cos(e*Math.PI/180)),y:Math.round(500+t*Math.sin(e*Math.PI/180))}),pb=()=>Array.from({length:12},(e,t)=>{let n=-90+t*30;return{...Da(n,380),c:Da(n+15,515)}}),ub=()=>Array.from({length:12},(e,t)=>{let n=-90+t*30;return{...Da(n,t%2?250:470),c:Da(n+15,440)}}),hb=()=>{let r=Array.from({length:5},(l,a)=>{let c=101+a*172;return[c,c+110]}),i=[{x:0,y:0}];for(let[l,a]of r)i.push({x:l,y:0,c:{x:(l+a)/2,y:110}},{x:a,y:0});i.push({x:1e3,y:0});for(let[l,a]of r)i.push({x:1e3,y:l,c:{x:890,y:(l+a)/2}},{x:1e3,y:a});i.push({x:1e3,y:1e3});for(let[l,a]of[...r].reverse())i.push({x:a,y:1e3,c:{x:(l+a)/2,y:890}},{x:l,y:1e3});i.push({x:0,y:1e3});for(let[l,a]of[...r].reverse())i.push({x:0,y:a,c:{x:110,y:(l+a)/2}},{x:0,y:l});return i},vs={square:{label:"Square",shape:{points:[{x:0,y:0},{x:1e3,y:0},{x:1e3,y:1e3},{x:0,y:1e3}]}},circle:{label:"Circle",shape:{points:[{x:500,y:0,c:{x:707,y:0}},{x:854,y:146,c:{x:1e3,y:293}},{x:1e3,y:500,c:{x:1e3,y:707}},{x:854,y:854,c:{x:707,y:1e3}},{x:500,y:1e3,c:{x:293,y:1e3}},{x:146,y:854,c:{x:0,y:707}},{x:0,y:500,c:{x:0,y:293}},{x:146,y:146,c:{x:293,y:0}}]}},triangle:{label:"Triangle",shape:{points:[{x:500,y:0},{x:1e3,y:1e3},{x:0,y:1e3}]}},line:{label:"Line",shape:{points:[{x:0,y:450},{x:1e3,y:450},{x:1e3,y:550},{x:0,y:550}]}},ticket:{label:"Ticket",shape:{points:[{x:0,y:0},{x:1e3,y:0},{x:1e3,y:400},{x:920,y:500,r:60},{x:1e3,y:600},{x:1e3,y:1e3},{x:0,y:1e3},{x:0,y:600},{x:80,y:500,r:60},{x:0,y:400}]}},arch:{label:"Arch",shape:{points:[{x:0,y:1e3},{x:0,y:500,c:{x:0,y:0}},{x:500,y:0,c:{x:1e3,y:0}},{x:1e3,y:500},{x:1e3,y:1e3}]}},banner:{label:"Banner",shape:{points:[{x:0,y:0},{x:1e3,y:0},{x:880,y:500},{x:1e3,y:1e3},{x:0,y:1e3}]}},folder:{label:"Manila folder",shape:{points:[{x:0,y:1e3},{x:0,y:170},{x:60,y:0,r:40},{x:440,y:0,r:40},{x:500,y:170},{x:1e3,y:170},{x:1e3,y:1e3}]}},hexagon:{label:"Hexagon",shape:{points:[{x:250,y:0},{x:750,y:0},{x:1e3,y:500},{x:750,y:1e3},{x:250,y:1e3},{x:0,y:500}]}},star:{label:"Star",shape:{points:db()}},bubble:{label:"Speech bubble",shape:{points:[{x:0,y:0,r:60},{x:1e3,y:0,r:60},{x:1e3,y:750,r:60},{x:380,y:750},{x:200,y:1e3},{x:220,y:750},{x:0,y:750,r:60}]}},wave:{label:"Wavy bottom",shape:{points:[{x:0,y:0},{x:1e3,y:0},{x:1e3,y:850,c:{x:875,y:1e3}},{x:750,y:850,c:{x:625,y:700}},{x:500,y:850,c:{x:375,y:1e3}},{x:250,y:850,c:{x:125,y:700}},{x:0,y:850}]}},scallopCircle:{label:"Scalloped circle",shape:{points:pb()}},scallopSquare:{label:"Scalloped square",shape:{points:[{x:120,y:120,c:{x:215,y:0}},{x:310,y:120,c:{x:405,y:0}},{x:500,y:120,c:{x:595,y:0}},{x:690,y:120,c:{x:785,y:0}},{x:880,y:120,c:{x:1e3,y:215}},{x:880,y:310,c:{x:1e3,y:405}},{x:880,y:500,c:{x:1e3,y:595}},{x:880,y:690,c:{x:1e3,y:785}},{x:880,y:880,c:{x:785,y:1e3}},{x:690,y:880,c:{x:595,y:1e3}},{x:500,y:880,c:{x:405,y:1e3}},{x:310,y:880,c:{x:215,y:1e3}},{x:120,y:880,c:{x:0,y:785}},{x:120,y:690,c:{x:0,y:595}},{x:120,y:500,c:{x:0,y:405}},{x:120,y:310,c:{x:0,y:215}}]}},postageStamp:{label:"Postage stamp",shape:{points:hb()}},heart:{label:"Heart",shape:{points:[{x:500,y:200,c:{x:575,y:55}},{x:750,y:75,c:{x:930,y:75}},{x:955,y:330,c:{x:1e3,y:530}},{x:820,y:710,c:{x:675,y:890}},{x:500,y:1e3,c:{x:325,y:890}},{x:180,y:710,c:{x:0,y:530}},{x:45,y:330,c:{x:70,y:75}},{x:250,y:75,c:{x:425,y:55}}]}},leaf:{label:"Leaf",shape:{points:[{x:500,y:0,c:{x:900,y:200}},{x:940,y:520,c:{x:900,y:820}},{x:500,y:1e3,c:{x:100,y:820}},{x:60,y:520,c:{x:100,y:200}}]}},cloud:{label:"Cloud",shape:{points:[{x:100,y:820},{x:900,y:820,c:{x:1e3,y:700}},{x:880,y:520,c:{x:840,y:220}},{x:640,y:420,c:{x:490,y:100}},{x:340,y:400,c:{x:80,y:180}},{x:140,y:600,c:{x:20,y:720}}]}},flower:{label:"Flower",shape:{points:ub()}},blob:{label:"Blob",shape:{points:[{x:500,y:60,c:{x:740,y:80}},{x:860,y:280,c:{x:970,y:520}},{x:800,y:760,c:{x:600,y:950}},{x:430,y:940,c:{x:180,y:900}},{x:120,y:650,c:{x:50,y:360}},{x:220,y:220,c:{x:340,y:70}}]}},sparkle:{label:"Sparkle",shape:{points:[{x:500,y:0,c:{x:560,y:250}},{x:630,y:370,c:{x:780,y:450}},{x:1e3,y:500,c:{x:780,y:550}},{x:630,y:630,c:{x:560,y:750}},{x:500,y:1e3,c:{x:440,y:750}},{x:370,y:630,c:{x:220,y:550}},{x:0,y:500,c:{x:220,y:450}},{x:370,y:370,c:{x:440,y:250}}]}},shield:{label:"Shield",shape:{points:[{x:120,y:70},{x:880,y:70,c:{x:950,y:110}},{x:940,y:420,c:{x:920,y:640}},{x:760,y:760,c:{x:640,y:900}},{x:500,y:1e3,c:{x:360,y:900}},{x:240,y:760,c:{x:80,y:640}},{x:60,y:420,c:{x:50,y:110}}]}},chevron:{label:"Chevron",shape:{points:[{x:0,y:0},{x:600,y:0},{x:1e3,y:500},{x:600,y:1e3},{x:0,y:1e3},{x:400,y:500}]}},softBox:{label:"Soft box",shape:{points:[{x:0,y:0,r:160},{x:1e3,y:0,r:160},{x:1e3,y:1e3,r:160},{x:0,y:1e3,r:160}]}},pill:{label:"Pill",shape:{points:[{x:0,y:250,r:250},{x:1e3,y:250,r:250},{x:1e3,y:750,r:250},{x:0,y:750,r:250}]}},diamond:{label:"Diamond",shape:{points:[{x:500,y:0,r:70},{x:1e3,y:500,r:70},{x:500,y:1e3,r:70},{x:0,y:500,r:70}]}}};function Uc(e){let t=2166136261;for(let n of JSON.stringify(e))t=Math.imul(t^n.charCodeAt(0),16777619)>>>0;return t.toString(36)}var Gc=e=>`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${Je} ${Je}" preserveAspectRatio="none">${e}</svg>`).replace(/'/g,"%27")}")`,sf=e=>`-webkit-mask: ${e} center / 100% 100% no-repeat;
  mask: ${e} center / 100% 100% no-repeat;`;function mb(e){let t=e.line;if(!t)return[];let n=rr(e),o=t.w*2,s=(l,a,c="")=>`<path d="${n}" fill="none" stroke="${a}" stroke-width="${Number(l.toFixed(2))}" vector-effect="non-scaling-stroke"${c}/>`,r,i=t.style??"solid";if(i==="dashed"){let l=t.dash??Math.max(fo[0],t.w*3);r=s(o,"#000",` stroke-dasharray="${l} ${l}"`)}else i==="dotted"?r=s(o,"#000",` stroke-linecap="round" stroke-dasharray="0 ${t.w*3}"`):i==="double"?r=`<mask id="g"><rect x="-10" y="-10" width="${Je+20}" height="${Je+20}" fill="#fff"/>${s(o*2/3,"#000")}</mask><g mask="url(#g)">${s(o,"#fff")}</g>${s(o/3,"#fff")}`:r=s(o,"#000");return[sf(Gc(r))]}function fb(e,t){let n=e.line;if(!n)return"";let o=n.opacity!==void 0&&n.opacity<100?`
  opacity: ${n.opacity/100};`:"";return`content: "";
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: ${t};${o}
  ${mb(e)[0]}`}function rf(e){let t=new Set,n="";for(let o of e){let s=Uc(o);if(t.has(s))continue;t.add(s);let r=`[data-mw-shape="${s}"]`,i=rr(o);n+=`${r} {
  ${sf(Gc(`<path d="${i}"/>`))}
}
`,o.line&&(n+=`${r}:not(.mwb-shape) {
  position: relative;
}
`),o.line&&(n+=`${r}::after {
  ${fb(o,gn[o.line.color].css)}
}
`)}return n}function af(e){let t=Gc(`<path d="${rr(e)}"/>`);return[`-webkit-mask: ${t} center / 100% 100% no-repeat`,`mask: ${t} center / 100% 100% no-repeat`]}function pf(e){return new Set(Object.keys(e.tokens.elements??{}))}var Zc=e=>`[data-mw-el="${e}"]`;function hi(e,t){return typeof e=="string"?gn[e].css:e[t]}var gb={soft:"0 1px 3px rgba(0, 0, 0, 0.35)",glow:"0 0 8px color-mix(in srgb, var(--color-primary) 70%, transparent)",offset:"2px 2px 0 var(--color-primary)",lift:"0 3px 0 rgba(0, 0, 0, 0.2), 0 6px 12px rgba(0, 0, 0, 0.2)"},bb={soft:"drop-shadow(0 1px 2px rgba(0, 0, 0, 0.35))",glow:"drop-shadow(0 0 6px color-mix(in srgb, var(--color-primary) 70%, transparent))",offset:"drop-shadow(2px 2px 0 var(--color-primary))",lift:"drop-shadow(0 3px 0 rgba(0, 0, 0, 0.2)) drop-shadow(0 6px 8px rgba(0, 0, 0, 0.2))"},wb={none:["text-transform","none"],upper:["text-transform","uppercase"],lower:["text-transform","lowercase"],title:["text-transform","capitalize"],small:["font-variant","small-caps"]},At=e=>`${Math.round(e*100)/100}px`,vb=e=>/^[\w-]+$/.test(e)?e:`'${e.replace(/'/g,"")}'`;function yb(e){let t=[];if(e.hide&&t.push("display: none"),e.font&&t.push(`font-family: ${vb(e.font)}, var(--font-body)`),e.size!==void 0&&t.push(`font-size: ${At(e.size)}`),e.weight!==void 0&&t.push(`font-weight: ${e.weight}`),e.italic!==void 0&&t.push(`font-style: ${e.italic?"italic":"normal"}`),e.underline!==void 0&&t.push(`text-decoration-line: ${e.underline?"underline":"none"}`),e.case){let[o,s]=wb[e.case];t.push(`${o}: ${s}`),e.case==="small"&&t.push("text-transform: none")}e.spacing!==void 0&&t.push(`letter-spacing: ${At(e.spacing)}`),e.lineHeight!==void 0&&t.push(`line-height: ${e.lineHeight}`),e.align&&t.push(`text-align: ${e.align}`),t.push(...cf("padding",e.padding,lf)),t.push(...cf("margin",e.margin,lf)),t.push(...kb(e.corners)),e.shadows&&!uf(e.shadows)&&t.push(`box-shadow: ${hf(e.shadows,"light")}`),e.opacity!==void 0&&t.push(`opacity: ${e.opacity}`);let n=Eb(e.effects);return e.textShadow&&e.textGradient?n.unshift(bb[e.textShadow]):e.textShadow&&t.push(`text-shadow: ${gb[e.textShadow]}`),n.length&&t.push(`filter: ${n.join(" ")}`),e.effects?.backdropBlur&&t.push(`backdrop-filter: blur(${At(e.effects.backdropBlur)})`,`-webkit-backdrop-filter: blur(${At(e.effects.backdropBlur)})`),e.effects?.rotate&&t.push(`rotate: ${e.effects.rotate}deg`),t.push(...Cb(e.box)),e.ratio&&e.ratio!=="free"&&t.push(`aspect-ratio: ${Mb[e.ratio]}`,"height: auto","overflow: hidden","object-fit: cover"),e.ratio==="free"&&t.push("aspect-ratio: auto","height: auto"),e.ratio==="circle"?t.push("border-radius: 50%"):e.ratio&&!e.corners&&t.push("border-radius: 0"),e.focus&&t.push(`object-position: ${e.focus}`,`background-position: ${e.focus}`),t.push(...e.shape?af(e.shape):_b(e)),t}var lf=[["all",""],["l","-left"],["r","-right"],["t","-top"],["b","-bottom"]];function cf(e,t,n){return t?n.flatMap(([o,s])=>t[o]!==void 0?[`${e}${s}: ${At(t[o])}`]:[]):[]}var xb=[["all","border-radius"],["tl","border-top-left-radius"],["tr","border-top-right-radius"],["br","border-bottom-right-radius"],["bl","border-bottom-left-radius"]];function kb(e){return e?xb.flatMap(([t,n])=>e[t]!==void 0?[`${n}: ${At(e[t])}`]:[]):[]}var Sb=["all","top","right","bottom","left"];function Cb(e){if(!e)return[];let t=[];return e.w==="auto"?t.push("width: auto"):e.w&&"px"in e.w?t.push(`width: ${At(e.w.px)}`,e.maxW===void 0?"max-width: 100%":`max-width: min(${At(e.maxW)}, 100%)`):e.w&&t.push(`width: ${e.w.pct}%`),e.maxW!==void 0&&!(e.w&&e.w!=="auto"&&"px"in e.w)&&t.push(`max-width: min(${At(e.maxW)}, 100%)`),e.h==="auto"?t.push("height: auto"):e.h&&t.push(`height: ${At(e.h.px)}`),e.minH!==void 0&&t.push(`min-height: ${At(e.minH)}`),t}function Eb(e){if(!e)return[];let t=[];e.blur&&t.push(`blur(${At(e.blur)})`);for(let n of["brightness","contrast","saturate","grayscale","sepia"])e[n]!==void 0&&t.push(`${n}(${e[n]}%)`);return t}var Ha=e=>{let t=Math.round(e*100)/100;return t===0?"0":`${t}px`},uf=e=>e.some(t=>typeof t.color!="string"&&t.color.light.toLowerCase()!==t.color.dark.toLowerCase());function $b(e,t,n){let o=Math.round(t*100);if(typeof e=="string")return e==="transparent"?"transparent":`color-mix(in srgb, ${gn[e].css} ${o}%, transparent)`;let s=e[n].replace("#",""),r=s.length===3?[...s].map(c=>c+c).join(""):s.slice(0,6),[i,l,a]=[0,2,4].map(c=>parseInt(r.slice(c,c+2),16));return`rgba(${i}, ${l}, ${a}, ${Math.round(t*100)/100})`}function hf(e,t){return e.length?e.map(n=>{let o=n.angle*Math.PI/180,s=[Ha(Math.cos(o)*n.distance),Ha(Math.sin(o)*n.distance),Ha(n.blur)];return n.spread&&s.push(Ha(n.spread)),`${n.inset?"inset ":""}${s.join(" ")} ${$b(n.color,n.strength,t)}`}).join(", "):"none"}var Lb={none:"no-repeat",both:"repeat",x:"repeat-x",y:"repeat-y"},Ab=e=>`url("${e.replace(/[\\"]/g,t=>`\\${t}`).replace(/[\n\r]/g,"")}")`,Mb={square:"1 / 1",portrait:"3 / 4",tall:"2 / 3",landscape:"4 / 3",wide:"16 / 9",banner:"3 / 1",circle:"1 / 1"};function Tb(e){let t=[];return e.ratio&&e.ratio!=="free"?t.push("width: 100%","height: 100%","max-width: none","object-fit: cover"):(e.ratio==="free"||e.box?.w!==void 0&&e.box.w!=="auto")&&t.push("width: 100%","height: auto","max-width: none"),e.ratio&&t.push("border-radius: inherit"),e.focus&&t.push(`object-position: ${e.focus}`),t}function Xc(e,t,n){let o=[];e.color&&o.push(`color: ${hi(e.color,t)}`);let s=n??ys,r=e.fill?.color?hi(e.fill.color,t):void 0,i=[];if(e.textGradient&&i.push({image:s(e.textGradient),size:"auto",clip:"text"}),e.texture)for(let[l,a]of Ob(e.texture,t))i.push({image:l,size:a,clip:"padding-box"});for(let l of e.fill?.layers??[]){if(l.kind==="gradient"){i.push({image:s(l.gradient),size:"auto",clip:"padding-box"});continue}if(l.strength!==void 0&&l.strength<1){let c=`color-mix(in srgb, ${r??gn.surface.css} ${Math.round((1-l.strength)*100)}%, transparent)`;i.push({image:`linear-gradient(${c}, ${c})`,size:"auto",clip:"padding-box"})}let a=typeof l.size=="string"?l.size:`${l.size.pct}%`;i.push({image:Ab(l.url),size:a,clip:"padding-box",position:`${l.x}% ${l.y}%`,repeat:Lb[l.repeat],attach:l.fixed?"fixed":"scroll"})}if(!i.length)r&&o.push(`background: ${r}`);else if(i[i.length-1].clip==="text"&&i.push({image:"linear-gradient(transparent, transparent)",size:"auto",clip:"padding-box"}),r&&o.push(`background-color: ${r}`),o.push(`background-image: ${i.map(l=>l.image).join(", ")}`),o.push(`background-size: ${i.map(l=>l.size).join(", ")}`),i.some(l=>l.position)?(o.push(`background-repeat: ${i.map(l=>l.repeat??"repeat").join(", ")}`,`background-position: ${i.map(l=>l.position??"0 0").join(", ")}`),i.some(l=>l.attach==="fixed")&&o.push(`background-attachment: ${i.map(l=>l.attach??"scroll").join(", ")}`)):o.push("background-repeat: repeat","background-position: 0 0"),e.textGradient){let l=i.map(a=>a.clip).join(", ");o.push(`-webkit-background-clip: ${l}`,`background-clip: ${l}`),o.push("-webkit-text-fill-color: transparent","color: transparent")}e.stroke&&o.push(`-webkit-text-stroke: ${At(e.stroke.width*2)} ${hi(e.stroke.color,t)}`,"paint-order: stroke fill");for(let l of Sb){let a=e.borders?.[l];a&&o.push(`${l==="all"?"border":`border-${l}`}: ${At(a.width)} ${a.style} ${hi(a.color,t)}`)}return e.outline&&o.push(`outline: ${At(e.outline.width)} ${e.outline.style} ${hi(e.outline.color,t)}`,`outline-offset: ${At(e.outline.offset)}`),e.shadows&&uf(e.shadows)&&o.push(`box-shadow: ${hf(e.shadows,t)}`),o}function Ob(e,t){let n=`color-mix(in srgb, var(--color-text) ${Math.round(e.strength*100)}%, transparent)`;switch(e.kind){case"dots":return[[`radial-gradient(${n} 1px, transparent 1.6px)`,"10px 10px"]];case"lines":return[[`repeating-linear-gradient(45deg, ${n} 0 1px, transparent 1px 6px)`,"auto"]];case"stripes":return[[`repeating-linear-gradient(-45deg, ${n} 0 10px, transparent 10px 20px)`,"auto"]];case"grid":return[[`linear-gradient(${n} 1px, transparent 1px)`,"16px 16px"],[`linear-gradient(90deg, ${n} 1px, transparent 1px)`,"16px 16px"]];case"crosshatch":return[[`repeating-linear-gradient(45deg, ${n} 0 1px, transparent 1px 7px)`,"auto"],[`repeating-linear-gradient(-45deg, ${n} 0 1px, transparent 1px 7px)`,"auto"]];case"grain":{let o=t==="dark"?1:0,s=Math.round(e.strength*2*100)/100,r=`<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 ${o} 0 0 0 0 ${o} 0 0 0 0 ${o} ${s} 0 0 0 0'/></filter><rect width='100%' height='100%' filter='url(#n)'/></svg>`;return[[mf(r),"160px 160px"]]}}}var mf=e=>`url("data:image/svg+xml,${e.replace(/%/g,"%25").replace(/</g,"%3C").replace(/>/g,"%3E").replace(/#/g,"%23")}")`,Rb={wave:"M0 0H40V10C35 0 25 0 20 10S5 20 0 10Z",scallop:"M0 0H40V6A10 10 0 0 1 20 6A10 10 0 0 1 0 6Z",zigzag:"M0 0H40V8L30 20L20 8L10 20L0 8Z",torn:"M0 0H40V12L37 15L33 11L29 17L25 12L21 16L17 10L13 14L9 11L5 16L0 12Z",steps:"M0 0H40V8H30V18H20V8H10V18H0Z",drip:"M0 0H40V6H35C35 6 35 17 32 17S29 6 29 6H17C17 6 17 12 15 12S13 6 13 6H0Z"};function df(e,t){let n=`<path d='${Rb[e]}'/>`;return mf(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 20' preserveAspectRatio='none'>${t?`<g transform='matrix(1 0 0 -1 0 20)'>${n}</g>`:n}</svg>`)}function _b(e){let t=e.edge;if(!t)return[];let n=t.size,o=`${n*2}px ${n}px`,s=`${df(t.shape,!0)} top center / ${o} repeat-x`,r=`${df(t.shape,!1)} bottom center / ${o} repeat-x`,i=(p,d)=>`linear-gradient(#000 0 0) ${p} / 100% calc(100% - ${d}px) no-repeat`,l=t.side==="bottom"?[r,i("top",n-1)]:t.side==="top"?[s,i("bottom",n-1)]:[s,r,i("center",2*n-2)],a=[`-webkit-mask: ${l.join(", ")}`,`mask: ${l.join(", ")}`],c=p=>(e.padding?.[p]??e.padding?.all??6)+n;return t.side!=="top"&&a.push(`padding-bottom: ${At(c("b"))}`),t.side!=="bottom"&&a.push(`padding-top: ${At(c("t"))}`),a}var Kc=(e,t)=>t.length?`${e} {
${t.map(n=>`  ${n} !important;`).join(`
`)}
}`:"";function ff(e){let t=[],n=e.tokens.themes,o=n.defaultTheme,s=o==="light"?"dark":"light";for(let[r,i]of Object.entries(e.tokens.elements??{}))if(t.push(Kc(Zc(r),[...yb(i),...Xc(i,o)])),t.push(Kc(`${Zc(r)} img`,Tb(i))),n[s]){let l=Xc(i,o).join(),a=Xc(i,s);a.join()!==l&&t.push(Kc(`:root[data-theme="${s}"] ${Zc(r)}`,a))}return t.filter(Boolean)}function ja(e){return/^[\w-]+$/.test(e)?e:`'${e.replace(/'/g,"")}'`}function Wa(e){return`${Math.round(e*1e3)/10}%`}function xs(e){let t=e.tokens.backdrop?.kind;return t==="gradient"&&e.tokens.backdrop?.gradient?"gradient":t==="plain"?"plain":e.images.background?"photo":"plain"}function on(e){return(e.stops?.length?[...e.stops]:[{color:e.from,at:0},{color:e.to,at:100}]).sort((n,o)=>n.at-o.at)}function ys(e,t=1){let n=r=>t>=1?r:`color-mix(in srgb, ${r} ${Wa(t)}, transparent)`,o=on(e).map(r=>`${n(r.color)} ${Math.round(r.at*10)/10}%`).join(", "),s=`at ${e.x??50}% ${e.y??50}%`;return e.shape==="radial"?`radial-gradient(circle ${s}, ${o})`:e.shape==="conic"?`conic-gradient(from ${e.angle}deg ${s}, ${o})`:`linear-gradient(${e.angle}deg, ${o})`}function Pb(e){let t=[];for(let[n,o]of Object.entries(e)){let s=o.blur??(o.fill==="blur"||o.fill==="field"?24:0),r=s?`blur(${xt(s)}) saturate(1.1) var(--bg-filter)`:"none",i=o.fill==="image"&&o.image?`background: url("${o.image}") center / cover no-repeat;`:o.fill==="color"&&o.color?`background: ${o.color};`:o.fill==="gradient"&&o.gradient?`background: ${ys(o.gradient)};`:o.fill==="group"?"background: currentColor;":"";if(n==="header"){i&&t.push(`#logo .mw-box-header {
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
}`))}return t}function Ib(e){if(e.gradient)return ys(e.gradient,e.strength);let t=`color-mix(in srgb, ${e.color} ${Wa(e.strength)}, transparent)`;return`linear-gradient(${t}, ${t})`}function Va(e,t,n,o,s){return[...o?[`--bg-image: ${ys(o)};`,"--bg-filter: none;"]:[`--bg-filter: brightness(${t.brightness}) saturate(${t.saturation});`],...s&&!o?[`--bg-image: ${Ib(s.layer)}, url("${s.photo}");`]:[],`--color-bg: ${e.background};`,`--color-white: ${e.surface};`,`--color-accent: ${e.surfaceAlt};`,`--color-primary: ${e.accent};`,`--color-on-primary: ${e.onAccent};`,`--color-secondary: ${e.link};`,`--color-text: ${e.text};`,`--color-text-light: ${e.textMuted};`,`--color-link: ${e.link};`,`--color-link-hover: ${e.accent};`,`--color-border: ${e.border};`,`--color-border-dark: ${e.borderStrong??`color-mix(in srgb, ${e.border} 70%, ${e.text})`};`,`--color-card-bg: color-mix(in srgb, ${e.card??e.surfaceAlt} ${Wa(n.card)}, transparent);`,`--color-card-bg-alt: color-mix(in srgb, ${e.panel??e.surface} ${Wa(n.panel)}, transparent);`]}var zb={compact:.75,cozy:1,spacious:1.3},Nb={none:0,soft:.08,strong:.25};function xt(e){return`${Math.round(e*100)/100}px`}function bf(e){let t=e.tokens,n=t.typography,o=zb[t.shape.density],s=Nb[t.shape.shadow],r=[`--font-decorative: ${ja(n.headingFont)}, serif;`,`--font-display: ${ja(n.labelFont??n.bodyFont)}, sans-serif;`,`--font-body: ${ja(n.bodyFont)}, sans-serif;`,`--font-size-base: ${xt(n.baseSizePx)};`,`--font-size-small: ${xt(n.baseSizePx/n.scaleRatio)};`,`--font-size-medium: ${xt(n.baseSizePx)};`,`--font-size-large: ${xt(n.baseSizePx*n.scaleRatio)};`,"--font-shadow-small: none;",`--spacing-xs: ${xt(4*o)};`,`--spacing-sm: ${xt(8*o)};`,`--spacing-md: ${xt(16*o)};`,`--spacing-lg: ${xt(24*o)};`,`--spacing-xl: ${xt(36*o)};`,"--avatar-userbar: 75px;","--avatar-miniprofile: 200px;","--avatar-topic: 36px;",`--width-wrapper: ${Pl[t.shape.pageWidth??"boxed"][0]};`,`--width-inner: ${Pl[t.shape.pageWidth??"boxed"][1]};`,`--radius-sm: ${xt(t.shape.radiusPx)};`,`--radius-md: ${xt(t.shape.radiusPx*1.25)};`,"--radius-lg: 999px;",`--border-width: ${xt(t.shape.borderWidthPx)};`,"--transition-speed: 0.2s;",`--color-shadow: rgba(0, 0, 0, ${s});`,`--shadow-small: 0 2px 8px rgba(0, 0, 0, ${s});`,`--shadow-medium: -1px 3px 8px rgba(0, 0, 0, ${s*2});`,`--shadow-large: 5px 6px 8px rgba(0, 0, 0, ${s*2});`,`--bg-image: ${e.images.background&&xs(e)==="photo"?`url("${e.images.background}")`:"none"};`,`--header-image: ${e.images.header?`url("${e.images.header}")`:"none"};`],i=t.themes,l=i[i.defaultTheme],a=[],c=[],p=t.backgroundDim,d=b=>xs(e)==="gradient"?t.backdrop.gradient[b]:void 0,u=b=>{let w=t.backdrop?.overlay?.[b];return w&&e.images.background&&xs(e)==="photo"&&w.strength>0?{photo:e.images.background,layer:w}:void 0};a.push(`:root {
  ${[...r,...Va(l,p[i.defaultTheme],t.panelOpacity[i.defaultTheme],d(i.defaultTheme),u(i.defaultTheme))].join(`
  `)}
}`);for(let b of["light","dark"]){let w=i[b];w&&a.push(`:root[data-theme="${b}"] {
  ${Va(w,p[b],t.panelOpacity[b],d(b),u(b)).join(`
  `)}
}`)}if((i.extra??[]).forEach((b,w)=>{a.push(`:root[data-mw-theme="x${w+1}"] {
  ${Va(b.colors,p[b.base],t.panelOpacity[b.base],d(b.base),u(b.base)).join(`
  `)}
}`)}),i.light&&i.dark)for(let b of["light","dark"]){let w=i[b];a.push(`@media (prefers-color-scheme: ${b}) {
  :root:has(#redirect-screen) {
    ${Va(w,p[b],t.panelOpacity[b],d(b),u(b)).join(`
    `)}
  }
}`)}let h=b=>Object.entries(t.groupColors).map(([w,y])=>`--group-${w}: ${typeof y=="string"?y:y[b]};`);if(Object.keys(t.groupColors).length){a.push(`:root {
  ${h(i.defaultTheme).join(`
  `)}
}`);for(let b of["light","dark"])i[b]&&a.push(`:root[data-theme="${b}"] {
  ${h(b).join(`
  `)}
}`)}for(let b of Object.keys(t.groupColors)){let w=`.group-${b}`;a.push(`${w},
${w} a:link,
${w} a:visited,
${w} a:hover,
${w} a:focus,
${w} a:active {
  color: var(--group-${b});
}`)}a.push(...Pb(t.covers??{})),a.push(...ef(t.menuIcons)),c.push(...ff(e));let f={topLeft:"top-left",topRight:"top-right",bottomRight:"bottom-right",bottomLeft:"bottom-left"};for(let[b,w]of Object.entries(t.shape.corners??{})){let y=Oi.filter(x=>w[x]!==void 0);if(!y.length)continue;let g=y.map(x=>`  border-${f[x]}-radius: ${xt(w[x])} !important;`).join(`
`),v=b==="header"||b==="navigation"?"":`
  overflow: clip;`;a.push(`.mw-box-${b} {
${g}${v}
}`)}for(let[b,w]of Object.entries(t.avatars??{})){let y=Bb(w);y.length&&a.push(`.mw-av-${b} img:not([aria-hidden="true"] img) {
${y.map(g=>`  ${g} !important;`).join(`
`)}
}`)}for(let[b,w]of Object.entries(t.typography.spotFonts??{})){let y=lp[b];y&&a.push(`${y} {
  font-family: ${ja(w)}, var(--font-body) !important;
}`)}a.push(...c);let m=t.typography.copyrightSize;return m&&m!=="jcink"&&a.push(`.copyright {
  font-size: ${gp[m]}px;
  line-height: 1.4;
}`),t.extras.fontSizeToggle&&(gf.forEach((b,w)=>{a.push(`:root[data-mw-size="${w+1}"] {
  font-size: ${b*100}%;
  --font-size-base: ${xt(n.baseSizePx*b)};
  --font-size-small: ${xt(n.baseSizePx/n.scaleRatio*b)};
  --font-size-medium: ${xt(n.baseSizePx*b)};
  --font-size-large: ${xt(n.baseSizePx*n.scaleRatio*b)};
}`)}),a.push(`@media (max-width: 768px), (max-device-width: 768px) {
  :root[data-mw-size] {
    font-size: 100%;
  }
${gf.map((b,w)=>`  :root[data-mw-size="${w+1}"] body {
    font-size: ${xt(14*b)};
  }`).join(`
`)}
}`),a.push(`.mw-size-btn:not(:last-child) {
  margin-inline-end: 6px;
}`)),a.join(`

`)+`
`}var gf=[1.125,1.25];function wf(e){let t=e.tokens.typography;return`https://fonts.googleapis.com/css2?${[...new Set([t.headingFont,t.bodyFont,t.labelFont,...Object.values(t.spotFonts??{}),...Object.values(e.tokens.elements??{}).map(s=>s.font)].filter(s=>!!s))].map(s=>`family=${encodeURIComponent(s).replace(/%20/g,"+")}`).join("&")}&display=swap`}var Fb={border:"--color-border-dark",accent:"--color-accent",link:"--color-link",text:"--color-text"};function Bb(e){let t=[],n=`var(${Fb[e.frameColor??"border"]})`;return e.shape==="square"&&t.push("border-radius: 0"),e.shape==="rounded"&&t.push("border-radius: 14px"),e.shape==="arch"&&t.push("border-radius: 999px 999px 0 0"),e.shape==="circle"&&t.push("border-radius: 50%","aspect-ratio: 1 / 1","height: auto","object-fit: cover"),(e.shape==="arch"||e.focus)&&t.push("object-fit: cover"),e.focus&&t.push(`object-position: center ${e.focus}`),e.frame==="none"&&t.push("border: 0","outline: 0"),e.frame==="thin"&&t.push(`border: 2px solid ${n}`,"outline: 0"),e.frame==="thick"&&t.push(`border: 5px solid ${n}`,"outline: 0"),e.frame==="double"&&t.push(`border: 6px double ${n}`,"outline: 0"),e.frame==="floating"&&t.push("border: 0",`outline: 2px solid ${n}`,"outline-offset: 4px"),e.frameColor&&!e.frame&&t.push(`border-color: ${n}`,`outline-color: ${n}`),e.frame&&e.frame!=="none"&&t.push("box-sizing: border-box"),[...new Set(t)]}var Db=new Set(["area","base","br","col","embed","hr","img","input","link","meta","param","source","track","wbr"]),qc=new Set(["script","style","textarea","title"]),Hb=new Set(["script","style","textarea","title","br","wbr","html","head","body","meta","link","base","template","noscript","option","source","track","param"]),jb=e=>/\bid=["']pid_/.test(e)||/^<a\s+name=['"]entry/.test(e);function ks(e,t,n){let o=e.indexOf(n,t);return o<0?e.length:o+n.length}function Vb(e,t){let n=t+1;for(;n<e.length;){let o=e[n];if(e.startsWith("<!--",n))n=ks(e,n+4,"-->");else if(e.startsWith("{{",n))n=ks(e,n+2,"}}");else if(o==='"'||o==="'"){let s=n+1;for(;s<e.length&&e[s]!==o;)s=e.startsWith("<!--",s)?ks(e,s+4,"-->"):s+1;n=s+1}else{if(o===">")return n;n++}}return e.length-1}function Wb(e,t){let n=[],o=new Map,s=[],r=[0],i=[],l="",a=p=>{l&&(n.push({k:"text",s:l}),s.push(i.map(d=>d.tok)),l=""),s.push(i.map(d=>d.tok)),n.push(p)},c=0;for(;c<e.length;){if(e.startsWith("<!--",c)){let S=ks(e,c+4,"-->");l+=e.slice(c,S),c=S;continue}if(e.startsWith("<%",c)){let S=ks(e,c+2,"%>");a({k:"raw",s:e.slice(c,S)}),c=S;continue}if(e.startsWith("{{",c)){let S=ks(e,c+2,"}}"),A=e.slice(c,S),L=/^\{\{slot:([\w-]+)\}\}$/.exec(A),U=/^\{\{#(if|unless) /.exec(A),X=/^\{\{\/(if|unless)\}\}$/.exec(A);L?a({k:"slot",name:L[1]}):U?a({k:"ifo",s:A,kind:U[1]}):X?a({k:"ifc",s:A,kind:X[1]}):l+=A,c=S;continue}if(e[c]!=="<"){l+=e[c],c++;continue}let p=/^<\/([a-zA-Z][\w:-]*)\s*>/.exec(e.slice(c,c+80));if(p){let S=p[1].toLowerCase(),A=i.map(L=>L.tag).lastIndexOf(S);A>=0?(a({k:"close",s:p[0],tag:S}),o.set(i[A].tok,n.length-1),i.length=A,r.length=A+1):l+=p[0],c+=p[0].length;continue}let d=/^<([a-zA-Z][\w:-]*)/.exec(e.slice(c,c+80));if(!d){l+=e[c],c++;continue}let u=d[1].toLowerCase(),h=Vb(e,c),f=e.slice(c,h+1),m=Db.has(u)||/\/\s*>$/.test(f),b=i[i.length-1],w=i.length,y=r[w];r[w]=y+1;let g=b?`${b.path}.${y}`:String(y),v=(b?.locked??!1)||jb(f),x=!v&&!Hb.has(u)&&!u.startsWith("mw-")&&!(b&&b.tag==="svg")?`${t}@${g}`:null;if(c=h+1,qc.has(u)||u==="svg"){let S=u==="svg"?"</svg>":`</${u}`,A=e.indexOf(S,c),L=A<0?e.length:A,U=A<0?e.length:u==="svg"?A+6:ks(e,A,">");a({k:"open",s:f,tag:u,self:!1,inner:e.slice(c,L),close:e.slice(L,U),addr:x,jcink:v}),qc.has(u)&&(r.length=w+1),c=U;continue}a({k:"open",s:f,tag:u,self:m,addr:x,jcink:v}),m||(i.push({tag:u,path:g,locked:v,tok:n.length-1}),r.length=w+2,r[w+1]=0)}return a({k:"text",s:""}),{toks:n,closes:o,elStack:s}}var Ub=(e,t)=>e.length===t.length&&e.every((n,o)=>n===t[o]);function Gb(e){return e.replace(/<!--(?!\s*\|)[\s\S]*?-->/g,"").trim()!==""}function vf(e){return e.some(t=>t.t==="text"&&Gb(t.raw)||t.t==="if"&&vf(t.kids))}function go(e,t){let{toks:n,closes:o,elStack:s}=Wb(e,t),r=new Set,i=new Set,l=[];n.forEach((h,f)=>{if(h.k==="ifo")l.push({tok:f,kind:h.kind});else if(h.k==="ifc"){let m=l.map(g=>g.kind).lastIndexOf(h.kind);if(m<0)return;let b=l[m].tok;l.length=m;let w=s[b],y=s[f];if(Ub(w,y))r.add(b),r.add(f);else for(let g of[...w.filter(v=>!y.includes(v)),...y.filter(v=>!w.includes(v))])i.add(g)}});let a=[],c=[],p=()=>c.length?c[c.length-1].node.kids:a,d=h=>{if(!h)return;let f=p(),m=f[f.length-1];m?.t==="text"?m.raw+=h:f.push({t:"text",raw:h})},u=[];n.forEach((h,f)=>{switch(h.k){case"text":d(h.s);break;case"raw":p().push({t:"raw",raw:h.s});break;case"slot":p().push({t:"slot",name:h.name});break;case"ifo":if(!r.has(f))d(h.s);else{let m={t:"if",open:h.s,close:"",kids:[]};p().push(m),c.push({node:m,tok:f})}break;case"ifc":if(!r.has(f))d(h.s);else{for(;c.length&&c[c.length-1].node.t!=="if";)c.pop();let m=c.pop();m.node.close=h.s}break;case"open":{let m={t:"el",tag:h.tag,open:h.s,close:"",kids:[],addr:h.addr,locked:h.jcink?"jcink":null};p().push(m),u.push({node:m,tok:f}),h.inner!==void 0?(h.inner&&m.kids.push({t:"raw",raw:h.inner}),m.close=h.close??"",qc.has(h.tag)&&!m.locked&&(m.locked="script")):h.self||c.push({node:m,tok:f});break}case"close":{let m=c.pop();for(;m&&!(m.node.t==="el"&&o.get(m.tok)===f);)m=c.pop();m&&(m.node.close=h.s);break}}});for(let{node:h,tok:f}of u)h.locked||(i.has(f)?h.locked="if-span":vf(h.kids)&&(h.locked="text-box"));return a}function Dt(e){let t="";for(let n of e)n.t==="text"||n.t==="raw"?t+=n.raw:n.t==="slot"?t+=`{{slot:${n.name}}}`:t+=n.open+Dt(n.kids)+n.close;return t}function mi(e,t,n,o={},s){let r=go(e,t),i=r.findIndex(h=>h.t==="el"&&(!s||(fi(h.open)??"").split(/\s+/).includes(s)));if(i<0)throw new Error(`${t}: the wrapper has no outer element`);let l=r[i],a=new Map,c=[],p=[];for(let[h,f]of Object.entries(o)){if(f.tail){let m=Ua(l.kids,f.class,[]);if(!m)throw new Error(`${t}: no element of class ${f.class} for "${h}"`);p.push(Dt([m.el]));continue}for(;;){let m=Ua(l.kids,f.class,[]);if(!m||(f.after?c.push(Dt([m.el])):a.set(h,{html:Dt([m.el]),open:m.el.open,chain:m.chain}),!f.after))break}if(!f.after&&!a.has(h))throw new Error(`${t}: no element of class ${f.class} for "${h}"`)}let d=new Map;Ga(l.kids,[],d);let u=[];Sf(l.kids,u),u.push(...c);for(let h=0;h<4;h++)for(let f of n){let m=d.get(f.slot);if(!m||d.has(f.holds))continue;let b=new Map;Ga(go(f.html,`${t} block`),[],b);let w=b.get(f.holds);w&&d.set(f.holds,[...m,...w])}return{open:l.open,close:l.close,before:Dt(r.slice(0,i)),after:Dt(r.slice(i+1)),chains:d,kept:u,tail:p,openers:a,kids:l.kids}}function ir(e,t){for(let n of e)if(n.t==="el"){if((fi(n.open)??"").split(/\s+/).includes(t))return n;let o=ir(n.kids,t);if(o)return o}else if(n.t==="if"){let o=ir(n.kids,t);if(o)return o}return null}function Ua(e,t,n){for(let o=0;o<e.length;o++){let s=e[o];if(s.t==="el"){if((fi(s.open)??"").split(/\s+/).includes(t))return e.splice(o,1),{el:s,chain:n};let r=Ua(s.kids,t,[...n,s]);if(r)return r}else if(s.t==="if"){let r=Ua(s.kids,t,n);if(r)return r}}return null}var kf=e=>e.some(t=>t.t==="slot"||(t.t==="el"||t.t==="if")&&kf(t.kids));function Sf(e,t){for(let n of e)n.t==="el"&&(kf(n.kids)?Sf(n.kids,t):/<%\s*[A-Z]|\{\{raw:core-/.test(Dt(n.kids))?t.push(Dt([n])):/\sname=(["'])entry/.test(n.open)&&t.push(Dt([n])))}function Ga(e,t,n){for(let o of e)o.t==="slot"?n.set(o.name,t):o.t==="el"?Ga(o.kids,[...t,o],n):o.t==="if"&&Ga(o.kids,t,n)}var fi=e=>/\sclass=(["'])([\s\S]*?)\1/.exec(e)?.[2]?.trim()||void 0,Zb=new Set(["a","span","strong","em","b","i","small","label"]),Xb=/(?:^|\s)(?:m|g|acp|mcp)-(?:<!-- \|\w+\| -->|\d+)(?=\s|$)/g,Kb=e=>e?.replace(Xb," ").replace(/\s+/g," ").trim()||void 0;function yf(e,t){let n=t;for(let o=e.length-1;o>=0;o--){let s=Kb(fi(e[o].open));if(!s)continue;let r=Zb.has(e[o].tag)?"span":"div";n=`<${r} class="${s}" style="display:contents">${n}</${r}>`}return n}function xf(e,t,n){let o=/<([a-zA-Z][\w-]*)((?:\s+[^>]*?)?)(\/?)>/.exec(e);if(!o)return e;let s=/\sstyle="([^"]*)"/.exec(o[2]),r=s?o[2].replace(s[0],""):o[2],i=s?`${n};${s[1]}`:n;return e.slice(0,o.index)+`<${o[1]} ${t} style="${i}"${r}${o[3]}>`+e.slice(o.index+o[0].length)}var qb=["welcome"],Yb=24,Jb=e=>Math.max(1,Math.min(Dp,Math.floor(e*So/Yb)));function Qb(e){let t=In(e),n=new Map,o=new Map;for(let r of e.pieces)ke(r)&&!r.hidden&&o.set(r.id,Co(e,r.id));let s=1;for(let r of t){if(n.has(r))continue;let i=o.get(r)?.filter(l=>t.includes(l))??[];if(i.length){n.set(r,{row:s,span:i.length});continue}n.set(r,{row:s,span:1}),s++}return n}function Cf(e,t,n,o){let s=e.open.replace(/^<([a-zA-Z][\w-]*)/,i=>`${i} data-mw-canvas-root`),r=e.kept.length?`
${e.kept.join(`
`)}`:"";return`${e.before}${s}
${Ef(t,n,o)}${r}
${e.close}${e.after}`}function Ef(e,t,n,o={}){let s=e.pieces.filter(h=>!h.hidden),r=Qb(e),i=pu(s).map(h=>{let{html:f,chain:m}=t(h),b=h.frame,w=[`grid-area: ${b.y+1} / ${b.x+1} / span ${b.h} / span ${b.w}`,`z-index: ${Rt(h)}`];h.ratio&&w.push(`aspect-ratio: ${h.ratio}`);let y=r.get(h.id);y&&w.push(`--mw-pr: ${y.row}`,`--mw-ps: ${y.span}`);let g=Jo(h.phone?{hide:h.phone.hide}:void 0),v=typeof h.entry=="string"?h.entry:h.entry.kind,x=qb.includes(v)?Jb(b.h):0,S=x?["display: -webkit-box","-webkit-box-orient: vertical",`-webkit-line-clamp: ${x}`,"overflow: hidden","overflow-wrap: anywhere"]:[];h.who||w.push(...S);let A=["data-mw-cp",ke(h)?"data-mw-panel":"",lu.includes(v)?"data-mw-words":"",Bn(h)?"data-mw-live":"",x?`data-mw-room="${x}"`:"",g.attrs,n?`data-mw-piece="${n}/${h.id}" data-mw-kind="${v}"`:""].filter(Boolean).join(" ");if(h.who){let L=h.who==="member"?"m-<!-- |g_id| -->":"g-<!-- |g_id| -->",U=h.who==="guest"?"display: none; ":"",X=S.length?xf(f,"",S.join("; ")):f;return yf(m,`<div class="mw-cv-who ${L}" ${A} style="${U}${w.join("; ")}">${X}</div>`)}return yf(m,xf(f,A,w.join("; ")))}),l=e.pieces.some(h=>h.who&&!h.hidden),a=l?`--mw-rows: ${Ir(e,"member")}; --mw-rows-g: ${Ir(e,"guest")}`:`--mw-rows: ${Ir(e)}`,c=e.cols?`; --mw-cols: ${e.cols}`:"",p=o.rows?`; grid-template-rows: ${o.rows}`:"",d=o.extra?`; ${o.extra}`:"";return`${`<div class="mw-canvas${o.cls?` ${o.cls}`:""}"${l?' data-mw-g="<!-- |g_id| -->"':""}${n?` data-mw-canvas="${n}"`:""} style="${a}${c}${p}${d}">`}
${i.join(`
`)}
</div>`}function ew(e,t,n,o,s=!1){return Ef(e,n,o?`${o}/${t}`:void 0,{rows:gu(e,Ir(e),So),cls:`mw-zone mw-zone-${t}`,...s?{extra:`--mw-share: ${ot(e)}`}:{}})}function $f(e,t,n,o,s={}){let r=u=>{let h=t[u],f=rn.includes(u),m=ew(h,u,n,o,f&&!s[u]),b=s[u];if(!b)return m;let w=b.open.replace(/^<([a-zA-Z][\w-]*)/,g=>`${g} data-mw-zone-box${f?` style="--mw-share: ${ot(h)}"`:""}`),y=b.kids.filter(g=>g.t==="el"&&/(^|\s)mw-orn(\s|$)/.test(fi(g.open)??""));return`${w}
${m}
${y.length?`${Dt(y)}
`:""}${b.close||`</${b.tag}>`}`},i=u=>!!t[u],l=[],a=e.kids.filter(u=>u.t==="el"&&/\sdata-mw-frame(\s|>|=)/.test(u.open));a.length&&l.push(Dt(a)),e.kept.length&&l.push(e.kept.join(`
`)),i("top")&&l.push(r("top"));let c=rn.filter(i),p=/\sdata-mw-frame-scope(\s|>|=)/.test(e.open)?" mw-frame-body":"";c.length&&l.push(`<div class="mw-card-body${p}">
${c.map(r).join(`
`)}
</div>`),i("bottom")&&l.push(r("bottom")),i("mini")&&l.push(r("mini")),e.tail.length&&l.push(e.tail.join(`
`));let d=e.open.replace(/^<([a-zA-Z][\w-]*)/,u=>`${u} data-mw-card`);return`${e.before}${d}
${l.join(`
`)}
${e.close}${e.after}`}var Lf=`/* Canvases: every piece at its own place and size (docs/editor-plan-canvas.md). */
[data-mw-canvas-root] {
  display: block !important;
}

.mw-canvas {
  display: grid;
  grid-template-columns: repeat(var(--mw-cols, ${jt}), minmax(0, 1fr));
  grid-auto-rows: ${So}px;
  min-height: calc(var(--mw-rows) * ${So}px);
  max-width: ${Or}px;
  margin-inline: auto;
  position: relative;
  isolation: isolate;
}

.mw-canvas[data-mw-g='2'] {
  min-height: calc(var(--mw-rows-g) * ${So}px);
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
`;function Af(e){return!!e.layout?.canvases&&Object.keys(e.layout.canvases).length>0}var Mf=`/* Mini profile on a toggle: the button and the closed state. */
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
`,Tf=e=>e.includes("mw-postrow-miniprofile-collapsible")||e.includes("mw-postrow-miniprofile-toggle");var Of=e=>e.tokens.toggle?.look==="switch",Rf=`/* The plain switch look: a track with a knob that slides right while the dark theme is on. */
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
`;var tw=`/* Tabbed categories: one category at a time, picked from a row of tabs. */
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
`,nw=`/* Folding categories: a button beside each category title opens and shuts its forums. */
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
`,_f=e=>[...e.includes("mw-index-categories-tabs")?[tw]:[],...e.includes("mw-index-categories-fold")?[nw]:[]];var Xa=["none","botanical","celestial","deco","minimal"];function ow(e){let t=e+1831565813>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}var Be=e=>Number(e.toFixed(2));function sn(e,t,n){return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${e} ${t}" fill="none" stroke="#000" stroke-linecap="round" stroke-linejoin="round">${n}</svg>`}function _t(e,t,n,o,s){let r=n*Math.PI/180,i=e+Math.cos(r)*o,l=t+Math.sin(r)*o,a=o*.38,c=-Math.sin(r)*a,p=Math.cos(r)*a,d=(e+i)/2,u=(t+l)/2;if(!s)return`<path fill="#000" stroke="none" d="M${Be(e)} ${Be(t)} Q${Be(d+c)} ${Be(u+p)} ${Be(i)} ${Be(l)} Q${Be(d-c)} ${Be(u-p)} ${Be(e)} ${Be(t)}Z"/>`;let h=-Math.sin(r)*.45,f=Math.cos(r)*.45,m=(b,w,y)=>`M${Be(e+b)} ${Be(t+w)} Q${Be(d+c*y+b)} ${Be(u+p*y+w)} ${Be(i)} ${Be(l)} L${Be(e+b)} ${Be(t+w)}Z`;return`<path fill="#000" stroke="none" d="${m(h,f,1)} ${m(-h,-f,-1)}"/>`}function Yc(e,t,n){return`M${Be(e-n)} ${Be(t)} a${n} ${n} 0 1 0 ${Be(n*2)} 0 a${n} ${n} 0 1 0 ${Be(-n*2)} 0Z`}function ar(e,t,n,o,s,r=0,i=-90){let l=[];for(let c=0;c<n*2;c++){let p=c%2===0?o:s,d=(i+c*180/n)*Math.PI/180;l.push(`${Be(e+Math.cos(d)*p)} ${Be(t+Math.sin(d)*p)}`)}let a=`M${l.join(" L")}Z`;return r>0?`<path fill="#000" fill-rule="evenodd" stroke="none" d="${a} ${Yc(e,t,r)}"/>`:`<path fill="#000" stroke="none" d="${a}"/>`}function sw(e,t){let n=t>.6,o=1+Math.round(t*3),s=e()<.5,r=e()<.5?1:3,i='<path stroke-width="1.4" d="M12 22 Q12 14 12 4"/>';r===1?i+=_t(12,16,-60,9,n)+_t(12,12,-120,9,n):i+=_t(12,18,-35,8,n)+_t(12,14,-145,8,n)+_t(12,10,-90,7,n),s&&t>.3&&(i+='<circle fill="#000" stroke="none" cx="17" cy="6" r="1.6"/>');let l='<path stroke-width="1.2" d="M8 12 Q50 6 100 12 T192 12"/>';for(let p=1;p<=o;p++){let d=p*(70/(o+1));l+=_t(100-d-10,10,-150-e()*20,8,n),l+=_t(100+d+10,10,-30+e()*20,8,n)}let a=Math.floor(e()*3);if(a===0)l+=_t(100,12,-90,10,n)+_t(100,12,-45,9,n)+_t(100,12,-135,9,n),s&&(l+='<circle fill="#000" stroke="none" cx="100" cy="17" r="2"/>');else if(a===1)l+=_t(100,16,-60,12,n)+_t(100,16,-120,12,n),l+='<circle fill="#000" stroke="none" cx="100" cy="16" r="2.2"/>';else{for(let p=0;p<5;p++)l+=_t(100,12,-90+p*72,8,!1);l+=`<path fill="#000" fill-rule="evenodd" stroke="none" d="${Yc(100,12,3)} ${Yc(100,12,1.4)}"/>`}let c='<path stroke-width="1.4" d="M4 44 Q4 4 44 4"/>';return c+=_t(6,30,-20,9,n)+_t(18,8,70,9,n),t>.4&&(c+=_t(9,18,-45,8,n)+_t(30,6,30,8,n)),{divider:sn(200,24,l),mark:sn(24,24,i),corner:sn(48,48,c)}}function rw(e,t){let n=[4,5,6,8][Math.floor(e()*4)],o=e()<.4,s=o?'<path fill="#000" stroke="none" d="M15 3 A9 9 0 1 0 21 17 A7 7 0 1 1 15 3Z"/>'+ar(19,6,4,2.6,.9):ar(12,12,n,10,n>5?4.5:4,t>.6?1.6:0),r=2+Math.round(t*4),i='<path stroke-width="0.9" d="M6 12 H82 M118 12 H194"/>';for(let c=0;c<r;c++){let p=14+c*(62/r);i+=ar(p,12+(e()-.5)*6,4,1.8+e()*1.4,.7),i+=ar(200-p,12+(e()-.5)*6,4,1.8+e()*1.4,.7)}i+=o?'<path fill="#000" stroke="none" d="M103 3 A9 9 0 1 0 109 17 A7 7 0 1 1 103 3Z"/>':ar(100,12,n,10,n>5?4.5:4);let l='<path stroke-width="0.9" d="M4 40 Q6 6 40 4"/>',a=2+Math.round(t*3);for(let c=0;c<=a;c++){let p=c/a,d=(1-p)*(1-p)*4+2*(1-p)*p*6+p*p*40,u=(1-p)*(1-p)*40+2*(1-p)*p*6+p*p*4;l+=ar(d,u,4,c%2?2:3.2,.9)}return{divider:sn(200,24,i),mark:sn(24,24,s),corner:sn(48,48,l)}}function iw(e,t){let n=3+Math.round(t*4),o=e()<.6,s=(p,d,u)=>{let f="";for(let m=0;m<n;m++){let b=Math.PI-m*Math.PI/n-(m===0?0:.035),w=Math.PI-(m+1)*Math.PI/n+(m===n-1?0:.07/2);f+=`M${Be(p)} ${Be(d)} L${Be(p+Math.cos(b)*u)} ${Be(d-Math.sin(b)*u)} A${u} ${u} 0 0 1 ${Be(p+Math.cos(w)*u)} ${Be(d-Math.sin(w)*u)}Z `}return`<path fill="#000" stroke="none" d="${f.trim()}"/>`},r=(p,d,u)=>`<path fill="#000" fill-rule="evenodd" stroke="none" d="M${p} ${d-u} L${p+u} ${d} L${p} ${d+u} L${p-u} ${d}Z M${p} ${d-u/2} L${p+u/2} ${d} L${p} ${d+u/2} L${p-u/2} ${d}Z M${p} ${d-u/5} L${p+u/5} ${d} L${p} ${d+u/5} L${p-u/5} ${d}Z"/>`,i=o?s(12,20,10):r(12,12,10),l='<path stroke-width="1" d="M6 10 H74 L80 7 H88 M6 14 H74 L80 17 H88 M194 10 H126 L120 7 H112 M194 14 H126 L120 17 H112"/>';l+=o?s(100,18,10):r(100,12,10),t>.5&&(l+='<polygon fill="#000" stroke="none" points="40,12 43,9 46,12 43,15"/><polygon fill="#000" stroke="none" points="154,12 157,9 160,12 157,15"/>');let a=2+Math.round(t*2),c="";for(let p=0;p<a;p++){let d=4+p*6;c+=`<path stroke-width="1.2" d="M${d} 44 V${d} H44"/>`}return t>.5&&(c+=`<polygon fill="#000" stroke="none" points="${4+a*6},${4+a*6} ${7+a*6},${1+a*6} ${10+a*6},${4+a*6} ${7+a*6},${7+a*6}"/>`),{divider:sn(200,24,l),mark:sn(24,24,i),corner:sn(48,48,c)}}function aw(e,t){let n=["dot","diamond","bracket"][Math.floor(e()*3)],o=(l,a,c)=>n==="dot"?`<circle fill="#000" stroke="none" cx="${l}" cy="${a}" r="${c}"/>`:n==="diamond"?`<polygon fill="#000" stroke="none" points="${l},${a-c*1.4} ${l+c*1.4},${a} ${l},${a+c*1.4} ${l-c*1.4},${a}"/>`:`<path stroke-width="1.5" d="M${l-c} ${a-c*2} H${l-c*2} V${a+c*2} H${l-c} M${l+c} ${a-c*2} H${l+c*2} V${a+c*2} H${l+c}"/>`,s=o(12,12,4),r='<path stroke-width="1" d="M8 12 H88 M112 12 H192"/>'+o(100,12,4);t>.4&&(r+=o(8,12,1.6)+o(192,12,1.6)),t>.7&&(r+=o(94,12,1)+o(106,12,1));let i='<path stroke-width="1.2" d="M4 30 V4 H30"/>';return t>.5&&(i+='<path stroke-width="1" d="M10 22 V10 H22"/>'),{divider:sn(200,24,r),mark:sn(24,24,s),corner:sn(48,48,i)}}function Jc(e){let t=e.family;if(!Xa.includes(t))throw new Error(`Unknown ornament family "${e.family}"`);if(t==="none"||e.amount<=0&&!e.places)return null;let n=ow(e.seed),o=Math.min(1,Math.max(0,e.ornate??.5)),s=t==="botanical"?sw(n,o):t==="celestial"?rw(n,o):t==="deco"?iw(n,o):aw(n,o);return{...s,corner:lw(s.corner)}}function lw(e){return e.replace(/stroke-width="([\d.]+)"/g,(t,n)=>`stroke-width="${Be(Number(n)*1.9)}"`)}var cw=["forums","posts","profile","topics","members","stats"];function lr(e){let t={header:!1,headings:!1,posts:!1,marks:!1,corners:[]};if(e.family==="none")return t;if(e.places)return e.places;if(e.amount<=0)return t;let n=dw(e.amount);return{header:!0,headings:!0,posts:!0,marks:n!=="light",corners:n==="heavy"?[...cw]:[]}}function If(e){let t=[];for(let n of["header","headings","posts","marks"])e[n]&&t.push(`mw-orn-${n}`);return e.corners.length&&t.push("mw-orn-corners",...e.corners.map(n=>`mw-orn-corners-${n}`)),t}function dw(e){return e<=0?"none":e<.4?"light":e<.75?"medium":"heavy"}var pw=/^<svg xmlns="http:\/\/www\.w3\.org\/2000\/svg"[^>]*>(?:<(?:path|circle|polygon|line|rect)\b[^<>]*\/>)*<\/svg>$/;function bi(e,t){return pw.test(t)?t.length>6e3?`${e} ornament is too large`:null:`${e} ornament uses elements outside the shape grammar`}function No(e){return`url("data:image/svg+xml,${encodeURIComponent(e).replace(/'/g,"%27").replace(/"/g,"%22")}")`}var uw={botanical:{from:8,line:'<path stroke-width="1.2" d="M0 12 H4"/>'},celestial:{from:6,line:'<path stroke-width="0.9" d="M0 12 H4"/>'},deco:{from:6,line:'<path stroke-width="1" d="M0 10 H4 M0 14 H4"/>'},minimal:{from:8,line:'<path stroke-width="1" d="M0 12 H4"/>'}},Za=89,gi={from:89,to:111},Pf=(e,t,n)=>e.replace('viewBox="0 0 200 24"',`viewBox="${t} 0 ${n} 24"`);function zf(e,t,n=.5){if(!Xa.includes(e))throw new Error(`Unknown ornament family "${e}"`);if(e==="none")return null;let o=Jc({family:e,amount:1,seed:t,ornate:n}),s={...uw[e]};return e==="minimal"&&n>.4&&(s.from=3),{arm:Pf(o.divider,s.from,Za-s.from),armLine:sn(4,24,s.line).replace('viewBox="0 0 4 24"','viewBox="0 0 4 24" preserveAspectRatio="none"'),armRatio:Be((Za-s.from)/24),armBox:sn(Za-s.from,24,`<rect fill="#000" stroke="none" width="${Za-s.from}" height="24"/>`),center:Pf(o.divider,gi.from,gi.to-gi.from),centerRatio:Be((gi.to-gi.from)/24),mark:o.mark,corner:o.corner}}var Qc='data-mw-stamp=""';function ed(e){let t=e?.family&&ko.includes(e.family)?e.family:"x",n=Number.isInteger(e?.seed)&&e.seed>=0?String(e.seed):"x",o=typeof e?.ornate=="number"&&e.ornate>=0&&e.ornate<=1?String(Math.round(e.ornate*100)):"x";return`${t}-${n}-${o}`}var Nf={ornline:["arm"],orncenter:["center"],ornmark:["mark"],orncorner:["corner"]},hw=e=>e in Nf;function Ff(e){let t=[];for(let n of[e?.canvases,e?.boxes])for(let o of Object.values(n??{}))for(let s of o.pieces)!s.hidden&&s.settings?.shape&&t.push(s.settings.shape);return t}function Bf(e){let t=[];for(let n of[e?.canvases,e?.boxes])for(let o of Object.values(n??{}))for(let s of o.pieces){let r=typeof s.entry=="string"?s.entry.replace(/~\d+$/,""):"";!s.hidden&&hw(r)&&t.push({key:ed(s.settings?.stamp),kind:r})}return t}function Df(e,t,n=[]){let o=new Map;for(let r of e)o.has(r.key)||o.set(r.key,new Set),o.get(r.key).add(r.kind);let s=[];for(let r of[...o.keys()].sort()){let i=/^(x|[a-z]+)-(x|\d+)-(x|\d+)$/.exec(r);if(!i)throw new Error(`Bad stamp key "${r}"`);let l=i[1]!=="x"?i[1]:t.family==="none"?"minimal":t.family,a=i[2]!=="x"?Number(i[2]):t.seed,c=i[3]!=="x"?Number(i[3])/100:t.ornate??.5,p=zf(l,a,c),d=[...o.get(r)].sort().flatMap(h=>Nf[h]),u=[];for(let h of d){if(h==="arm")for(let m of["armBox","armLine"]){let b=bi(`stamp ${m}`,p[m]);b&&n.push({check:"ornament",message:b})}let f=bi(`stamp ${h}`,p[h]);f&&n.push({check:"ornament",message:f}),u.push(`  --st-${h}: ${No(p[h])};`),h==="arm"&&u.push(`  --st-arm-box: ${No(p.armBox)};`,`  --st-line: ${No(p.armLine)};`)}s.push(`[data-mw-stamp="${r}"] {
${u.join(`
`)}
}
`)}return s.join("")}var Hf="/* mw:card-zones */",jf="/* mw:card-zones end */";function mw(e,t){let n=e.indexOf(`
${Hf}
`),o=e.indexOf(`${jf}
`,n);if(n<0||o<0)return e;let s=e.slice(n+Hf.length+2,o);return e.slice(0,n)+(t?`
${s}`:"")+e.slice(o+jf.length+1)}function fw(e,t,n){let o=t.modifiers??{};for(let r of Object.keys(n))if(!(r in o))throw new Error(`${t.id} has no option "${r}"`);let s=t.bodyClass?[t.bodyClass]:[];for(let[r,i]of Object.entries(o)){let l=n[r]??i.default;if(!i.values.includes(l))throw new Error(`${t.id} option "${r}" must be one of ${i.values.join(", ")}, not ${String(l)}`);s.push(`mw-${e.toLowerCase()}-${r}-${String(l)}`)}return s}function gw(e,t,n){return(e.parts.navigation.modifiers.place??t.modifiers?.place?.default??"above")==="below"?{navigation:"","navigation-below":n}:{navigation:n,"navigation-below":""}}var bw=["above","under","left","right","footer"];function ww(e){let t=Object.fromEntries(bw.map(o=>[`zone-${o}`,""]));return{header:e.replace(/<!--mw-zone:(above|under|left|right|footer)-->([\s\S]*?)<!--\/mw-zone-->/g,(o,s,r)=>(/^\s*<(\w+)[^>]*>\s*<\/\1>\s*$/.test(r)||(t[`zone-${s}`]+=r),"")),...t}}function Vf(e,t,n,o=!1){let s=(w,y)=>o?w.replace(/<([a-zA-Z][\w-]*)([^>]*)>/,(g,v,x)=>`<${v} data-mw-container="${y}"${/\sdata-mw-el=/.test(x)?"":` data-mw-el="page.${y.replace(":","-")}@0"`}${x}>`):w,r={},i=w=>o&&!w.includes("data-mw-piece")?w.replace(/^(\s*<div\b)/,'$1 style="min-height:40px"'):w,l=n.header.replace(ip,(w,y,g)=>(r[y]=Ar(s(i(g),y),y),"")),a={...n,header:l,navigation:s(n.navigation,"navigation"),crumbs:s(n.crumbs,"crumbs")},c=ww(a.header),p=w=>`      <div id="logo"${o?' data-mw-container="header" data-mw-el="page.header@0"':""}>
${w}
      </div>`,d=e.layout?.page;if(!d)return{...c,...gw(e,t,a.navigation),logo:p(c.header),crumbs:a.crumbs};let u=np(t.modifiers),h={...r,header:Ar(p(c.header),"header"),navigation:Ar(a.navigation,"navigation"),crumbs:Ar(a.crumbs,"crumbs")},f=w=>w.map(y=>h[y]??"").join(`
`),m={...c,navigation:"","navigation-below":"",logo:"",crumbs:""},b=[...d.regions.top];u==="side"?m.navigation=h.navigation:b[0]==="navigation"&&(m.navigation=h[b.shift()]),m.logo=f(b),m.crumbs=f(d.regions.under);for(let w of["left","right"]){let y=d.regions[w].filter(S=>!(S==="navigation"&&u==="side"));if(!y.length)continue;let g=`zone-${w}`,v=`<aside class="mwz mwz-side mwz-${w}" aria-label="${w==="left"?"Left":"Right"} side">`,x=m[g]&&/<aside\b[^>]*>/.exec(m[g]);m[g]=x?m[g].replace(x[0],`${x[0]}${f(y)}`):`${v}${f(y)}</aside>`}return d.regions.bottom.length&&(m["zone-footer"]=`${f(d.regions.bottom)}${m["zone-footer"]}`),m}function vw(e){let t=e.tokens.toggle??{spot:"corner",look:"icon"},n=(e.tokens.themes.extra??[]).map((s,r)=>({id:`x${r+1}`,name:s.name,base:s.base})),o=JSON.stringify({spot:t.spot,look:t.look,light:t.custom?.light??"",dark:t.custom?.dark??"",...n.length?{extras:n,hasLight:!!e.tokens.themes.light,hasDark:!!e.tokens.themes.dark}:{}});return JSON.stringify(o).slice(1,-1).replace(/</g,"\\u003c")}function yw(e){let t=e.tokens.themes.extra??[];return t.length?`
(function () {
  try {
    var bases = ${JSON.stringify(Object.fromEntries(t.map((o,s)=>[`x${s+1}`,o.base])))};
    var x = localStorage.getItem("mw-theme-x");
    if (x && bases[x]) {
      document.documentElement.setAttribute("data-theme", bases[x]);
      document.documentElement.setAttribute("data-mw-theme", x);
    }
  } catch (e) {}
})();`:""}function xw(e){return e.tokens.extras.fontSizeToggle?`
(function () {
  try {
    var z = localStorage.getItem("mw-size");
    if (z === "1" || z === "2") document.documentElement.setAttribute("data-mw-size", z);
  } catch (e) {}
})();`:""}function kw(e,t){if(!e.tokens.extras.fontSizeToggle)return"";let n=e.tokens.themes,s=n.light&&n.dark||n.extra?.length?e.tokens.toggle?.spot??"corner":"footer";return`
`+zo(t.textSizeJs,e,{"size-spot":s}).trim()}function Wf(e,t,n){let o=[],s=et.flatMap(g=>fw(g,t[g].manifest,e.parts[g].modifiers));for(let g of et)s.push(`mw-part-${g}-${e.parts[g].part.split(".").pop()}`);let r=e.tokens.forumImages,i=r.style==="auto"?t.index.manifest.forumImageDefault??"banner":r.style,l={none:"wide",thumbnail:"square",banner:"wide",tile:"landscape"},a=r.place==="auto"||!r.place?t.index.manifest.forumImagePlace??"auto":r.place,c=a==="left"||a==="right"||a==="alternate",p=r.shape==="auto"?c&&i!=="thumbnail"?"landscape":l[i]:r.shape;s.push(`mw-forumimg-${i}`,`mw-forumimg-shape-${p}`,`mw-forumimg-focus-${r.focus}`,`mw-forumimg-place-${a}`);let d=e.tokens.ornament,u=Object.values(e.layout?.canvases??{}).some(g=>g.pieces.some(v=>!v.hidden&&(typeof v.entry=="string"?v.entry:v.id)==="divider")),h=Jc(u&&d.amount<=0&&!d.places?{...d,places:lr(d)}:d);h&&s.push(`mw-ornament-${d.family}`,...If(lr(d)));for(let[g,v]of Object.entries(h??{})){let x=bi(g,v);x&&o.push({check:"ornament",message:x})}let f=Df(Bf(e.layout),d,o)+rf(Ff(e.layout)),m=(h?`:root {
  --orn-divider: ${No(h.divider)};
  --orn-mark: ${No(h.mark)};
  --orn-corner: ${No(h.corner)};
}
`:`:root {
  --orn-divider: none;
  --orn-mark: none;
  --orn-corner: none;
}
`)+f,b=e.tokens.themes,w={"theme-init":n.themeInit.trim()+yw(e)+xw(e),"fonts-href":wf(e),"body-class":s.join(" "),"theme-toggle":b.light&&b.dark||b.extra?.length?"yes":"",phonebar:(e.parts.navigation.modifiers.phonebar??t.navigation.manifest.modifiers?.phonebar?.default)===!0?"yes":"","base-script":zo(n.baseJs,e,{"default-theme":b.defaultTheme,"toggle-config":vw(e)}).trim()+kw(e,n),"native-script":n.nativeJs.trim()};return{css:[bf(e),n.css.base,n.css.extra,n.css.native,n.css.frames,n.css.subforums,n.css.stock,m+n.css.ornament,...et.map(g=>mw(t[g].css,Dn(e.layout?.canvases,e.parts[g].part).length>0)),...e.layout?.page?[sp(e.layout.page)]:[],...iu(e)?[ru]:[],...Af(e)?[Lf]:[],...Tf(s)?[Mf]:[],...Of(e)?[Rf]:[],..._f(s)].join(`
`),bodyClasses:s,raw:w,issues:o}}function Ka(e,t){let n=e.section==="header"?Go(t):[];if(!n.length)return e;let o=Object.fromEntries(n.map(s=>[xo(s),{...Ti,blocks:{},default:[]}]));return{...e,slots:{...e.slots??{},...o}}}var wi=e=>`<mw-elp a="${e}"></mw-elp>`,Sw=new Set(["a","abbr","b","bdi","bdo","cite","code","em","i","img","kbd","label","mark","q","s","small","span","strong","sub","sup","time","u","var","svg","button","input","select"]),Cw=new Set(["area","base","br","col","embed","hr","img","input","link","meta","param","source","track","wbr"]),Ew=new Set(["a","button","label","select","table","thead","tbody","tr","ul","ol","p","h1","h2","h3","h4","h5","h6","svg"]);function Gf(e){let t=e?.boxes??{},n=Object.entries(e?.canvases??{}).map(([o,s])=>[`canvas:${o}`,{pieces:s.pieces.filter(r=>$e(r.id)).map(r=>({id:r.id,entry:"el",...r.hidden?{hidden:!0}:{}}))}]).filter(([,o])=>o.pieces.length);return n.length?{...t,...Object.fromEntries(n)}:t}function $w(e){let t=new Set;for(let n of Object.values(e))for(let o of n.pieces)$e(o.id)&&t.add(o.id.slice(3));return t}var Lw=(e,t)=>e&&e.split("@")[0].includes("/")?e.split("@")[0]:t,td=(e,t)=>new RegExp(`\\s${t}="([^"]*)"`).exec(e)?.[1];function nd(e,t,n,o,s,r,i){let l=a=>{let c=o.length;for(;c>0&&o[c-1]===a;)c--;return c};for(let a of t)if(a.t==="el"){if(a.tag==="mw-elp"){let d=td(a.open,"a");d&&i.set(d,{tree:e,node:a,chain:n,siblings:t,tpl:s,tplStart:l(s)});continue}let c=td(a.open,"data-mw-el"),p=Lw(c,s);c&&!r.has(c)&&r.set(c,{tree:e,node:a,chain:n,siblings:t,tpl:p,tplStart:l(p)}),nd(e,a.kids,[...n,a],[...o,p],p,r,i)}else a.t==="if"&&nd(e,a.kids,[...n,a],[...o,s],s,r,i)}function Aw(e,t,n){if(!t&&!n)return e;let o=/^<([a-zA-Z][\w:-]*)/.exec(e),s=e.slice(o[0].length);if(n){let r=/\sstyle="([^"]*)"/.exec(s);r?s=s.replace(r[0],` style="${n};${r[1]}"`):t=`${t} style="${n}"`.trim()}return`<${o[1]}${t?` ${t}`:""}${s}`}function Mw(e){let t=e.replace(/^<mw-elp/,"").replace(/\/?>$/,""),n=/\sstyle="([^"]*)"/.exec(t)?.[1]??"";return{attrs:t.replace(/\sa="[^"]*"/,"").replace(/\sstyle="[^"]*"/,"").trim(),style:n}}function Uf(e,t,n,o){let s=e.tplStart;if(e.tree===t.tree&&e.tpl===t.tpl)for(s=0;s<e.chain.length&&s<t.chain.length&&e.chain[s]===t.chain[s];)s++;let r={...e.node,open:Aw(e.node.open,n,o)},i=Sw.has(e.node.tag)?"span":"div";for(let l=e.chain.length-1;l>=s;l--){let a=e.chain[l];if(a.t==="if")r={t:"if",open:a.open,close:a.close,kids:[r]};else{let c=/\sclass=(["'])([\s\S]*?)\1/.exec(a.open)?.[2]?.trim();c&&(r={t:"el",tag:i,open:`<${i} class="${c}" style="display:contents">`,close:`</${i}>`,kids:[r],addr:null,locked:null})}}return r}function Zf(e,t){for(let n=e.length-1;n>=0;n--){let o=e[n];o.t!=="el"&&o.t!=="if"||(Zf(o.kids,t),o.t==="if"&&t.has(o)&&o.kids.every(s=>s.t==="text"&&!s.raw.trim())&&e.splice(n,1))}}var Tw=e=>{let t=e.siblings.indexOf(e.node);t>=0&&e.siblings.splice(t,1)};function od(e,t){let n=$w(t),o=Object.entries(t).filter(([p])=>p.startsWith("el:"));if(!n.size&&!o.length)return e;let s={},r=new Map,i=new Map;for(let[p,d]of Object.entries(e))!d.includes("data-mw-el=")&&!d.includes("<mw-elp")||(s[p]=go(d,p),nd(p,s[p],[],[],"",r,i));if(!Object.keys(s).length)return e;for(let p of n){let d=r.get(p);if(!d)continue;let u=[i.get(p),...o.filter(([,h])=>h.pieces.some(f=>f.id===`el:${p}`)).map(([h])=>r.get(h.slice(3)))];for(let h of u)if(h&&(h.node===d.node||h.chain.includes(d.node)))throw new Error(`${p} cannot move inside itself`)}let l=[];for(let[p,d]of o){let u=r.get(p.slice(3));if(!u)continue;let h=d.pieces.filter(w=>!w.hidden&&$e(w.id)&&r.has(w.id.slice(3)));if(h.length&&(u.node.locked||Cw.has(u.node.tag)||Ew.has(u.node.tag)))throw new Error(`${p} cannot hold other elements`);let f={t:"raw",raw:""},m=u.node.kids.findIndex(w=>w.t==="el"&&d.pieces.some(y=>y.id===`el:${td(w.open,"data-mw-el")}`));u.node.kids.splice(m>=0?m:u.node.kids.length,0,f);let b={tree:u.tree,tpl:u.tpl,chain:[...u.chain,u.node]};l.push({into:u.node.kids,at:f,node:()=>Ow(d,h,(w,y,g)=>Uf(r.get(w.id.slice(3)),b,y,g))})}for(let[p,d]of i){let u=r.get(p),{attrs:h,style:f}=Mw(d.node.open);l.push({into:d.siblings,at:d.node,node:()=>u?Uf(u,d,h,f):{t:"text",raw:""}})}let a=new Set;for(let p of n){let d=r.get(p);if(d){Tw(d);for(let u of d.chain)u.t==="if"&&a.add(u)}}for(let p of Object.values(s))Zf(p,a);for(let p of l){let d=p.into.indexOf(p.at);d>=0&&p.into.splice(d,1,p.node())}let c={...e};for(let[p,d]of Object.entries(s))c[p]=Dt(d);return c}function Ow(e,t,n){let o=()=>({t:"text",raw:`
`}),s=a=>a.flatMap((c,p)=>p?[o(),c]:[c]);if(!e.grid)return{t:"if",open:"",close:"",kids:s(t.map(a=>{let{attrs:c,style:p}=Jo(a.phone);return n(a,c,p)}))};let r=t.map(a=>a.cell).filter(Boolean),i={cols:e.grid.cols,rows:Math.max(e.grid.rows??1,Pr(r)),fill:!1,gapX:e.grid.gapX,...Hi(e.grid),cells:r},l=t.map(a=>{let{attrs:c,style:p}=Vi(a);return n(a,c,p)});return{t:"el",tag:"div",open:Wi(i,void 0,!0),close:"</div>",kids:[o(),...s(l),o()],addr:null,locked:null}}function Xf(e,t){let n=Object.fromEntries(Object.entries(e.blocks).filter(o=>typeof o[1]=="string"));return{label:e.label,template:e.template,kinds:Object.keys(n),blocks:n,default:[...e.default],axis:e.axis??"column",...e.grid?{grid:e.grid}:{},...t?{layout:t}:{},...e.who?{who:e.who}:{},...e.list?{list:!0}:{},...e.page?{page:!0}:{}}}var Kf=(e,t)=>t.length&&e.wrap?`${e.wrap[0]}${t.join(`
`)}${e.wrap[1]}`:t.join(`
`),qf=e=>typeof e=="string"?e:e.kind;function Rw(e,t){return e.replace(/<([a-zA-Z][\w-]*)/,n=>`${n} ${t}`)}function Qf(e,t,n,o,s){let r=(l,a)=>{let c=n(l);e.template==="wrapper"&&(c=Dc(c,qf(l.entry))),a&&(c=a(c));let p=s??o;return p&&(c=Rw(c,`data-mw-piece="${p}/${l.id}" data-mw-kind="${qf(l.entry)}"`)),c};if(t.grid){if(!t.pieces.length&&!o)return"";let l=t.grid,a=e.grid??qo,c=t.pieces.map(u=>u.cell),p={cols:l.cols,rows:Math.max(l.rows??1,Pr(c)),fill:!!a.fill&&!!e.grid,gapX:l.gapX,...Hi(l),cells:c},d=t.pieces.map(u=>r(u,h=>{let{attrs:f,style:m}=Vi(u);return Yf(h,f,m)}));return Kf(e,[`${Wi(p,o,!e.grid)}
${d.join(`
`)}
</div>`])}if(o&&!t.pieces.length)return`<mw-drop data-mw-slot="${o}"></mw-drop>`;let i=t.pieces.map(l=>r(l,a=>{let{attrs:c,style:p}=Jo(l.phone);return c?Yf(a,c,p):a}));return Kf(e,o&&i.length?[`<!--mw-slot ${o}-->`,...i,"<!--/mw-slot-->"]:i)}function Yf(e,t,n){let o=/<([a-zA-Z][\w-]*)((?:\s+[^>]*?)?)(\/?)>/.exec(e);if(!o)return e;let s=/\sstyle="([^"]*)"/.exec(o[2]),r=s?o[2].replace(s[0],""):o[2],i=s?n?`${n};${s[1]}`:s[1]:n;return e.slice(0,o.index)+`<${o[1]} ${t}${i?` style="${i}"`:""}${r}${o[3]}>`+e.slice(o.index+o[0].length)}var eg=/\{\{label:(\w+)\|([^}]*)\}\}/g,_w=/\{\{#if field:(\w+)\}\}((?:(?!\{\{#if|\{\{\/if\}\})[\s\S])*?)\{\{\/if\}\}/g;function sd(e){return[...e.matchAll(eg)].map(t=>({role:t[1],label:t[2]}))}function vi(e,t,n){let o=new Set(t.map(s=>s.role));for(let s of[...n.hide??[],...Object.keys(n.labels??{})])if(!o.has(s))throw new Error(`${e} has no fact "${s}"`);for(let s of Object.values(n.labels??{}))if(!Sn(s))throw new Error(`${e}: bad words for a fact`);if(t.length&&t.every(s=>n.hide?.includes(s.role)))throw new Error(`${e} hides every fact. Take the piece out instead.`)}function tg(e,t){if(!e.includes(Qc)){if(t?.stamp)throw new Error("Only an ornament stamp takes stamp settings");return e}let n=t?.stamp?.turn;return e.replace(Qc,`data-mw-stamp="${ed(t?.stamp)}"${n?` data-mw-turn="${n}"`:""}`)}var Jf='data-mw-shape=""';function ng(e,t,n){if(!t?.shape)return e;let o=sr(t.shape);if(o)throw new Error(`Bad shape: ${o}`);let s=`data-mw-shape="${Uc(t.shape)}"`;if(e.includes(Jf))return e.replace(Jf,s);let r=/^\s*<([a-zA-Z][\w-]*)\b[^>]*>/.exec(e);if(!r||!n||!io(n))throw new Error("Only a drawn shape or a picture takes shape settings");return e.replace(r[0],r[0].replace(/^(\s*<[a-zA-Z][\w-]*)/,`$1 ${s}`))}function rd(e,t,n){let o=new Set(t?.hide??[]);return ng(tg(e,t),t,n).replace(_w,(s,r)=>o.has(r)&&s.includes(`{{label:${r}|`)?"":s).replace(eg,(s,r,i)=>t?.labels?.[r]!==void 0?Io(t.labels[r]):i)}function id(e,t,n){let o=new Set(t?.hide??[]);return ng(tg(e,t),t,n).replace(/<mw-f k="(\w+)">([\s\S]*?)<\/mw-f>/g,(s,r,i)=>o.has(r)?"":i).replace(/<mw-l k="(\w+)">([\s\S]*?)<\/mw-l>/g,(s,r,i)=>t?.labels?.[r]!==void 0?Io(t.labels[r]):i)}var cr=e=>typeof e=="string"?e:e.kind,ld=e=>kn.includes(e),Pw={fact:"fact",link:"link"},og=e=>typeof e=="string"||e.kind==="text"?void 0:e.style;function Iw(e,t){let n=cr(t);return og(t)?Pw[n]:e.blocks[n]}var Fo=(e,t)=>t.block??Iw(e,t.entry),ad=e=>e.block?`b:${e.block}`:og(e.entry)?`${cr(e.entry)}-styled`:cr(e.entry);function dr(e,t,n){let o=En.exec(n)?.[2];return o?e.replaceAll(`data-mw-el="${t}@`,`data-mw-el="${t}~${o}@`).replace(/(\s(?:id|for))="([^"]+)"/g,(s,r,i)=>`${r}="${i}-${o}"`).replace(/(\saria-(?:labelledby|describedby|controls|owns))="([^"]+)"/g,(s,r,i)=>`${r}="${i.split(/\s+/).map(l=>`${l}-${o}`).join(" ")}"`).replace(/(\shref)="#([^"]+)"/g,(s,r,i)=>`${r}="#${i}-${o}"`):e}function cd(e){if(typeof e=="string")throw new Error(`"${e}" needs its settings`);if(e.kind==="text"){if(!_s(e.text))throw new Error("Bad words for a text piece");return}if(!Sn(e.label))throw new Error(`Bad label for a ${e.kind}`);if(e.kind==="fact"&&!(Number.isInteger(e.field)&&e.field>=1&&e.field<=Tp))throw new Error(`Bad field number ${String(e.field)}`);if(e.kind==="link"&&!Rs(e.href))throw new Error("Bad link address");let t=e.kind==="fact"?Ap:Mp;if(e.style!==void 0&&!Object.hasOwn(t,e.style))throw new Error(`Bad style for a ${e.kind}`)}function pr(e,t,n){return typeof t=="string"?e:e.replace(/\{\{custom:(\w+)\}\}|<mw-cv k="(\w+)"><\/mw-cv>/g,(o,s,r)=>{let i=s??r;if(t.kind==="text"){if(i==="text")return Io(t.text).replace(/\r?\n/g,"<br>");throw new Error(`{{custom:${i}}} does not fit a text piece`)}if(i==="label")return Io(t.label);if(i==="style")return t.style?` mwb-s-${t.style}`:"";if(i==="href"&&t.kind==="link")return Io(t.href);if(i==="value"&&t.kind==="fact")return`<span class="mw-fv" data-mw-empty>${n(t.field)}</span>`;throw new Error(`{{custom:${i}}} does not fit a ${t.kind}`)})}var zw=/\{\{slot:([\w-]+)\}\}/g;function Ya(e,t){let n=e.slots??{};for(let s of Object.keys(t.slots??{}))if(!(s in n))throw new Error(`${e.id} has no slot "${s}"`);let o={};for(let[s,r]of Object.entries(n)){let i=t.slots?.[s]??Vn(Xf(r));if(i.pieces.length>Ht)throw new Error(`${e.id} slot "${s}" holds more than ${Ht} pieces`);let l=new Set;for(let a of i.pieces){let c=cr(a.entry);if($e(a.id)){if(l.has(a.id))throw new Error(`${e.id} slot "${s}" holds "${a.id}" twice`);l.add(a.id);continue}if(!(c in en))throw new Error(`Unknown piece "${c}"`);if(!a.block&&!r.blocks[c])throw new Error(`${e.id} slot "${s}" cannot hold "${c}"`);if(a.block&&!/^[\w-]+$/.test(a.block))throw new Error(`Bad block id ${a.block}`);if(ld(c)){cd(a.entry);continue}if(typeof a.entry!="string")throw new Error(`"${c}" takes no settings`);if(l.has(a.id))throw new Error(`${e.id} slot "${s}" holds "${a.id}" twice`);l.add(a.id)}if(i.grid){for(let a of i.pieces)if(!a.cell)throw new Error(`${e.id} slot "${s}": "${a.id}" has no cell`)}o[s]=i}return o}function Nw(e,t,n){let o=e.slots?.[t];if(!o)throw new Error(`${e.id} uses {{slot:${t}}} but part.json has no such slot`);if(o.template!==n)throw new Error(`${e.id} slot "${t}" sits in ${n}, not ${o.template}`);return o}function dd(e,t){let n=e.card;if(!n)return;let o=Object.fromEntries(Object.entries(n.zones).filter(([s])=>Fn(n.template,s)===t));if(Object.keys(o).length)return{template:t,openers:t===n.template?n.openers:{},zones:o,...t===n.template&&n.keep?{keep:n.keep}:{},...t===n.template&&n.rest?{rest:n.rest}:{},...t===n.template&&n.panels?{panels:n.panels}:{}}}function sg(e,t){let n=Object.keys(e.zones)[0],o=Object.fromEntries(Object.entries(t??{}).filter(([s])=>Eo(s,n)));return Object.keys(o).length?o:void 0}function rg(e,t,n,o,s,r=!1){let i=dd(n,t),l=i&&sg(i,o.zones);if(i&&l){let y=pd(e,{...n,card:i},l,r,(g,v)=>{let x=Fo(v,g),S=dr(s(x),x,g.id);return typeof g.entry!="string"?pr(S,g.entry,A=>`<!-- |field_${A}| -->`):(g.settings&&vi(`${n.id} card ${g.entry}`,sd(S),g.settings),rd(S,g.settings,g.entry))});if(!i.rest?.length)return y;e=y}let a=t==="wrapper"&&!!o.canvas;a&&(e=Fw(e,n,o.canvas,s,r));let c=Ya(n,o),p=r&&!a&&t==="wrapper"&&Ni(n.section,n.id)&&Object.keys(n.slots??{}).length>0,d=y=>p&&!/^box-/.test(y)&&!n.slots?.[y]?.page&&!n.slots?.[y]?.list,u=`${n.section}/main`,h="";if(p){let{chains:y,openers:g,open:v}=mi(e,n.id,[],n.openers,n.canvasRoot);h=v;for(let[x,S]of g)e.includes(S.open)&&(e=e.replace(S.open,S.open.replace(/^<[a-zA-Z][\w-]*/,A=>`${A} data-mw-piece="${u}/${x}" data-mw-kind="${x}"`)));for(let x of Object.keys(n.slots??{})){let S=Xl.includes(x)?y.get(x)?.at(-1):void 0;S&&e.includes(S.open)&&(e=e.replace(S.open,S.open.replace(/^<[a-zA-Z][\w-]*/,A=>`${A} data-mw-piece="${u}/${x}" data-mw-kind="${x}"`)))}}let f=e,m=new Set;for(;/\{\{slot:/.test(f);)if(f=f.replace(zw,(y,g)=>{if(m.has(g)&&t!=="wrapper")throw new Error(`${n.id} slot "${g}" shows twice`);return m.add(g),w(g)}),m.size>Object.keys(n.slots??{}).length+1)throw new Error(`${n.id}: slots inside slots go too deep`);if(!p)return f;let b=y=>y.replace(/^<([a-zA-Z][\w-]*)/,g=>`${g} data-mw-canvas="${u}" data-mw-canvas-pre`);return h&&f.includes(h)?f.replace(h,b(h)):f.replace(/<([a-zA-Z][\w-]*)/,y=>b(y));function w(y){let g=Nw(n,y,t);return Qf(g,c[y],v=>{if($e(v.id))return wi(v.id.slice(3));let x=Fo(g,v),S=dr(s(x),x,v.id);return typeof v.entry!="string"?pr(S,v.entry,A=>`<!-- |field_${A}| -->`):(v.settings&&vi(`${n.id} slot "${y}" ${v.entry}`,sd(S),v.settings),rd(S,v.settings,v.entry))},r&&!d(y)?`${n.section}/${y}`:void 0,d(y)?u:void 0)}}function Fw(e,t,n,o,s){let r=t.slots??{},i=[];for(let[u,h]of Object.entries(r))for(let f of Object.values(h.blocks)){let m=o(f),b=/\{\{slot:([\w-]+)\}\}/.exec(m);b&&i.push({slot:u,holds:b[1],html:m})}let l=mi(e,t.id,i,t.openers,t.canvasRoot),a=u=>Object.keys(r).find(h=>r[h].default.includes(u))??Object.keys(r).find(h=>!!r[h].blocks[u]),c=new Set,p=u=>{if(c.has(u.id))throw new Error(`${t.id} canvas holds "${u.id}" twice`);return c.add(u.id),d(u)},d=u=>{let h=cr(u.entry),f=l.openers.get(u.id);if(f&&h===u.id)return{html:f.html,chain:f.chain};if(h===u.id&&r[u.id]&&l.chains.get(u.id)?.length){let v=l.chains.get(u.id),x=v[v.length-1];return{html:`${x.open}${x.close||`</${x.tag}>`}`,chain:v.slice(0,-1)}}if($e(u.id))return{html:wi(u.id.slice(3)),chain:[]};if(!(h in en))throw new Error(`Unknown piece "${h}"`);let m=u.block?Object.keys(r)[0]:a(h),b=m?r[m]:void 0;if(!m||!b||!u.block&&!b.blocks[h])throw new Error(`${t.id} has no place for "${h}"`);if(u.block&&!/^[\w-]+$/.test(u.block))throw new Error(`Bad block id ${u.block}`);let y=Fo(b,u),g=dr(o(y),y,u.id).replace(/\s*\{\{slot:([\w-]+)\}\}\s*/g,(v,x)=>r[x]?.list?v:"");if(ld(h))cd(u.entry),g=pr(g,u.entry,v=>`<!-- |field_${v}| -->`);else{if(typeof u.entry!="string")throw new Error(`"${h}" takes no settings`);u.settings&&vi(`${t.id} canvas ${u.entry}`,sd(g),u.settings),g=rd(g,u.settings,u.entry)}return{html:Dc(g,h),chain:l.chains.get(m)??[]}};return t.phoneMenu&&(l.after=Bw(l.after,t,n,u=>d(u).html)),Cf(l,n,p,s?`${t.section}/main`:void 0)}function pd(e,t,n,o,s){let r=t.card,i=Object.fromEntries(Object.entries(t.slots??{}).filter(([,f])=>f.template===r.template)),l=Object.fromEntries((r.keep??[]).map(f=>[`keep:${f}`,{class:f,after:!0}])),a=Object.fromEntries((r.rest??[]).map(f=>[`rest:${f}`,{class:f,tail:!0}])),c=mi(e,t.id,[],{...r.openers,...l,...a}),p=f=>Object.keys(i).find(m=>i[m].default.includes(f))??Object.keys(i).find(m=>!!i[m].blocks[f]),d=new Set,u=f=>{if(d.has(f.id))throw new Error(`${t.id} card holds "${f.id}" twice`);d.add(f.id);let m=cr(f.entry),b=c.openers.get(f.id);if(b&&m===f.id)return{html:b.html,chain:b.chain};if(ke(f)&&m===f.id&&i[f.id]&&c.chains.get(f.id)?.length){let g=c.chains.get(f.id),v=g[g.length-1];return{html:`${v.open}${v.close||`</${v.tag}>`}`,chain:g.slice(0,-1)}}if($e(f.id))return{html:wi(f.id.slice(3)),chain:[]};if(!(m in en))throw new Error(`Unknown piece "${m}"`);let w=f.block?Object.keys(i)[0]:p(m),y=w?i[w]:void 0;if(!w||!y||!f.block&&!y.blocks[m])throw new Error(`${t.id} has no place for "${m}"`);if(f.block&&!/^[\w-]+$/.test(f.block))throw new Error(`Bad block id ${f.block}`);if(ld(m))cd(f.entry);else if(typeof f.entry!="string")throw new Error(`"${m}" takes no settings`);return{html:s(f,y,w),chain:c.chains.get(w)??[]}};for(let[f]of Object.entries(r.openers))if(f==="post"&&!Object.values(n).some(m=>m?.pieces.some(b=>b.id==="post"&&!b.hidden)))throw new Error(`${t.id}: the post text must stay on the card`);let h=Object.fromEntries(Object.entries(r.zones).flatMap(([f,m])=>{let b=ir(c.kids,m);return b?[[f,b]]:[]}));return $f(c,n,u,o?t.section:void 0,h)}function Bw(e,t,n,o){let s=t.phoneMenu,r=go(e,`${t.id} phone menu`),i=u=>{for(let h of u){if(h.t!=="el")continue;if((/\sclass=(["'])([\s\S]*?)\1/.exec(h.open)?.[2]??"").split(/\s+/).includes(s.list))return h;let f=i(h.kids);if(f)return f}return null},l=i(r);if(!l)throw new Error(`${t.id}: no phone menu .${s.list}`);let a=new Map(n.pieces.map(u=>[u.id,u])),c=[];for(let u of In(n)){let h=a.get(u);if(h.phone?.hide||ke(h)||$e(h.id))continue;let f=o(h).trim();!/^<a\b/.test(f)&&!/data-mw-switcher/.test(f)||c.push(h.who==="member"?`<div class="m-<!-- |g_id| -->">${f}</div>`:h.who==="guest"?`<div class="g-<!-- |g_id| -->" style="display: none;">${f}</div>`:f)}let p=0,d=[];for(let u of l.kids)u.t==="el"&&p>=s.keep||(u.t==="el"&&p++,d.push(u));return d.push({t:"raw",raw:`<div class="${s.section}">
${c.join(`
`)}
</div>
`}),l.kids=d,l.open=l.open.replace(/^<([a-zA-Z][\w-]*)/,u=>`${u} data-mw-phonemenu`),Dt(r)}function qa(e,t,n,o=!1,s=()=>{},r=!1){if(!e.includes("<mw-slotset"))return e;!r&&t.card?.root&&(e=Hw(e,t,d=>qa(d,t,n,o,s,!0)));let i=Ya(t,n),l=t.card,a=l&&dd(t,l.template),c=a&&sg(a,n.zones);if(a&&c){let d=Object.entries(t.slots??{}).filter(([,u])=>u.template===a.template).map(([u])=>u);if(d.some(u=>e.includes(`<mw-slotset n="${u}">`))){let u=new Map,h=[],f=e.replace(/<mw-slotset n="([\w-]+)">([\s\S]*?)<\/mw-slotset>/g,(y,g,v)=>d.includes(g)?(u.set(g,v),`{{slot:${g}}}`):(h.push(y),`<mw-hold i="${h.length-1}"></mw-hold>`)),m=pd(f,{...t,card:a},c,o,(y,g,v)=>{let x=u.get(v)??"",S=new Map;for(let Ce of x.matchAll(/<mw-b k="([\w:-]+)">([\s\S]*?)<\/mw-b>/g))S.set(Ce[1],Ce[2]);let A=/<mw-fieldvals>([\s\S]*?)<\/mw-fieldvals>/.exec(x)?.[1],L=A?JSON.parse(A):{},U=y,X=Fo(g,U),de=dr(S.get(ad(U))??(y.block?s(y.block):void 0)??"",X,y.id);return typeof y.entry!="string"?pr(de,y.entry,Ce=>L[Ce]??""):(y.settings&&vi(`${t.id} card ${y.entry}`,[...de.matchAll(/<mw-f k="(\w+)">/g)].map(Ce=>({role:Ce[1],label:""})),y.settings),id(de,y.settings,y.entry))}),b=l&&{...l,zones:Object.fromEntries(Object.entries(l.zones).filter(([y])=>!(y in a.zones)))},w=m.replace(/\{\{slot:([\w-]+)\}\}/g,(y,g)=>u.has(g)?`<mw-slotset n="${g}">${u.get(g)}</mw-slotset>`:y);return qa(w.replace(/<mw-hold i="(\d+)"><\/mw-hold>/g,(y,g)=>h[Number(g)]),{...t,card:b&&Object.keys(b.zones).length?b:void 0},n,o,s)}}let p=new Map;return l&&(e=Dw(e,t,n,o,s,p)),o&&a&&!c&&Fs(t.id)&&(e=jw(e,{...t,card:a},p)),e.replace(/<mw-slotset n="([\w-]+)">([\s\S]*?)<\/mw-slotset>/g,(d,u,h)=>{let f=new Map;for(let g of h.matchAll(/<mw-b k="([\w:-]+)">([\s\S]*?)<\/mw-b>/g))f.set(g[1],g[2]);let m=/<mw-fieldvals>([\s\S]*?)<\/mw-fieldvals>/.exec(h)?.[1],b=m?JSON.parse(m):{},w=i[u];if(!w)throw new Error(`${t.id} has no slot "${u}"`);let y=t.slots[u];return Qf(y,w,g=>{if($e(g.id))return wi(g.id.slice(3));let v=Fo(y,g),x=dr(f.get(ad(g))??(g.block?s(g.block):void 0)??"",v,g.id);return typeof g.entry!="string"?pr(x,g.entry,S=>b[S]??""):(g.settings&&vi(`${t.id} slot "${u}" ${g.entry}`,[...x.matchAll(/<mw-f k="(\w+)">/g)].map(S=>({role:S[1],label:""})),g.settings),id(x,g.settings,g.entry))},o&&!p.has(u)?`${t.section}/${u}`:void 0,p.has(u)?`${t.section}/${p.get(u)}`:void 0)})}function Dw(e,t,n,o,s,r){let i=t.card;for(let[l,a]of Object.entries(i.zones)){let c=Fn(i.template,l);if(c===i.template)continue;let p=Object.entries(t.slots??{}).filter(([,b])=>b.template===c).map(([b])=>b),d=Math.min(...p.map(b=>e.indexOf(`<mw-slotset n="${b}">`)).filter(b=>b>=0));if(!Number.isFinite(d))continue;let u=[...e.slice(0,d).matchAll(/<([a-zA-Z][\w-]*)\b[^>]*\sclass=(["'])([^"']*)\2[^>]*>/g)].filter(b=>b[3].split(/\s+/).includes(a)),h=u[u.length-1];if(!h||h[0].includes("data-mw-canvas")||h[0].includes("data-mw-card"))continue;let f=n.zones?.[l],m=dd(t,c);if(f&&m){let b=new Map,w=[],y=e.replace(/<mw-slotset n="([\w-]+)">([\s\S]*?)<\/mw-slotset>/g,(S,A,L)=>p.includes(A)&&!b.has(A)?(b.set(A,L),`{{slot:${A}}}`):(w.push(S),`<mw-hold i="${w.length-1}"></mw-hold>`)),g=y.indexOf(h[0]),v=ig(y,g,h[1]),x=pd(y.slice(g,v),{...t,card:m},{[l]:f},o,(S,A,L)=>{let U=b.get(L)??"",X=new Map;for(let Y of U.matchAll(/<mw-b k="([\w:-]+)">([\s\S]*?)<\/mw-b>/g))X.set(Y[1],Y[2]);let de=/<mw-fieldvals>([\s\S]*?)<\/mw-fieldvals>/.exec(U)?.[1],Ce=de?JSON.parse(de):{},we=S,M=Fo(A,we),D=dr(X.get(ad(we))??(S.block?s(S.block):void 0)??"",M,S.id);return typeof S.entry!="string"?pr(D,S.entry,Y=>Ce[Y]??""):id(D,S.settings,S.entry)});e=(y.slice(0,g)+x+y.slice(v)).replace(/<mw-hold i="(\d+)"><\/mw-hold>/g,(S,A)=>w[Number(A)])}else if(o&&Fs(t.id)){for(let w of p)r.set(w,l);let b=h.index;e=e.slice(0,b)+h[0].replace(/^<[a-zA-Z][\w-]*/,w=>`${w} data-mw-canvas="${t.section}/${l}" data-mw-canvas-pre`)+e.slice(b+h[0].length)}}return e}function Hw(e,t,n){let o=t.card,s=Object.entries(t.slots??{}).filter(([,p])=>p.template===o.template).map(([p])=>p),r=[],i=e.replace(/<mw-slotset n="([\w-]+)">[\s\S]*?<\/mw-slotset>/g,(p,d)=>(r.push(p),`<mw-hold i="${r.length-1}"${s.includes(d)?" mine":""}></mw-hold>`)),l=p=>p.replace(/<mw-hold i="(\d+)"( mine)?><\/mw-hold>/g,(d,u)=>r[Number(u)]),a="",c=i;for(;;){let p=c.search(/<mw-hold i="\d+" mine>/);if(p<0)break;let d=[...c.slice(0,p).matchAll(/<([a-zA-Z][\w-]*)\b[^>]*\sclass=(["'])([^"']*)\2[^>]*>/g)].filter(m=>m[3].split(/\s+/).includes(o.root)),u=d[d.length-1];if(!u)break;let h=u.index,f=ig(c,h,u[1]);if(f<=p)break;a+=l(c.slice(0,h))+n(l(c.slice(h,f))),c=c.slice(f)}return a+l(c)}function ig(e,t,n){let o=new RegExp(`<(/?)${n}\\b[^>]*>`,"gi");o.lastIndex=t;let s=0;for(let r=o.exec(e);r;r=o.exec(e))if(s+=r[1]?-1:1,s===0)return r.index+r[0].length;throw new Error(`no close for <${n}>`)}function jw(e,t,n){let o=t.card,s=Object.entries(t.slots??{}).filter(([,m])=>m.template===o.template).map(([m])=>m);if(!s.some(m=>e.includes(`<mw-slotset n="${m}">`)))return e;let r=[],i=e.replace(/<mw-slotset n="([\w-]+)">[\s\S]*?<\/mw-slotset>/g,(m,b)=>(r.push(m),s.includes(b)?`{{slot:${b}}}<mw-hold i="${r.length-1}"></mw-hold>`:`<mw-hold i="${r.length-1}"></mw-hold>`)),l=mi(i,t.id,[],o.openers),a=new Map(Object.entries(o.zones).map(([m,b])=>[b,m])),c=m=>{for(let b=m.length-1;b>=0;b--)for(let w of(/\sclass=(["'])([\s\S]*?)\1/.exec(m[b].open)?.[2]??"").split(/\s+/))if(a.has(w))return a.get(w)},p=new Map,d=(m,b)=>p.set(m,[...p.get(m)??[],b]),u={t:"el",open:l.open};for(let m of s){let b=c([u,...l.chains.get(m)??[]]);b&&n.set(m,b)}for(let[m,b]of l.openers){let w=go(b.html,t.id)[0],y=c([u,...b.chain,...w&&w.t==="el"?[w]:[]])??o.openers[m]?.zone;y&&d(b.open,`data-mw-piece="${t.section}/${y}/${m}" data-mw-kind="${m}"`)}let h=go(i,t.id);for(let[m,b]of Object.entries(o.zones)){let w=ir(h,b);if(w){d(w.open,`data-mw-canvas="${t.section}/${m}" data-mw-canvas-pre`);for(let[y,g]of Object.entries(o.panels??{})){let v=ir(w.kids,g);v&&d(v.open,`data-mw-piece="${t.section}/${m}/${y}" data-mw-kind="${y}"`)}}}let f=i;for(let[m,b]of p)f=f.replace(m,m.replace(/^<[a-zA-Z][\w-]*/,w=>`${w} ${b.join(" ")}`));return f.replace(/\{\{slot:[\w-]+\}\}/g,"").replace(/<mw-hold i="(\d+)"><\/mw-hold>/g,(m,b)=>r[Number(b)])}function ag(e,t,n,o){if(!e.slots)return t;let s=Ya(e,n),r=new Set;for(let[l,a]of Object.entries(s))for(let c of a.pieces)$e(c.id)||r.add(Fo(e.slots[l],c));for(let l of[n.canvas,...Object.values(n.zones??{})])for(let a of l?.pieces??[])a.block&&!a.hidden&&/^[\w-]+$/.test(a.block)&&r.add(a.block);let i=[...r].sort().map(o).filter(l=>l.trim());return i.length?[t,...i].join(`
`):t}function lg(e,t,n){let o={...e.fields};if(!e.slots)return o;let s=Ya(e,t);for(let[r,i]of Object.entries(s))for(let l of i.pieces){if($e(l.id))continue;let a=l.entry,c=typeof a=="string"?l.settings:void 0;for(let[p,d]of Object.entries(n(Fo(e.slots[r],l))??{}))c?.hide?.includes(p)||(o[p]=c?.labels?.[p]?{...d,label:c.labels[p]}:d);typeof a!="string"&&a.kind==="fact"&&(o[`field_${a.field}`]={label:`${a.label} (field ${a.field})`,kind:"text"})}return o}function cg(e){return Object.values(e.covers??{}).some(t=>t?.fill==="field")}var dg=e=>e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;");function pg(e){let t=Zo[e];return t.size==="large"?`<div class='button-large${e==="closed"?" closed":""}'>${t.label}</div>`:`<span class='button-small'>${t.label}</span>`}function Vw(e,t){let n=Zo[e],o=dg(t?.words?.trim()||n.label),s=t?.emoji?.trim(),r=t&&s&&_i(s)?t.show:"words";if(r==="words"&&o===n.label)return pg(e);let i=n.size==="large"?"div":"span",l=[n.size==="large"?"button-large":"button-small",e==="closed"?"closed":"","mw-btn",r==="emoji"?"mw-btn-emoji":""].filter(Boolean).join(" "),a=r==="words"?"":`<span class='mw-btn-icon' aria-hidden='true'>${dg(s)}</span>`,c=r==="emoji"?`<span class='mw-btn-sr'>${o}</span>`:r==="both"?` <span class='mw-btn-words'>${o}</span>`:o;return`<${i} class='${l}' data-mw-btn='${e}'>${a}${c}</${i}>`}function ug(e,t){if(!t)return e;for(let n of Ri){let o=Vw(n,t[n]),s=pg(n);o!==s&&(e=Ww(e,s,o))}return e}function Ww(e,t,n){return e.split(t).join(n).split(t.replace(/'/g,'"')).join(n)}var Uw=/ ?data-mw-el="([^"]*)"(?=\s*\/?>)/g;function hg(e,t){return t==="all"?e:e.replace(Uw,(n,o)=>t.has(o)?n:"")}function mg(e,t,n,o={}){let s={};for(let y of et){let g=e.parts[y].part,v=t.parts[g];if(!v)throw new Error(`Preview data for ${g} is not loaded`);if(v.manifest.section!==y)throw new Error(`${g} is a ${v.manifest.section} part, not ${y}`);s[y]=v}let r=e.layout?.page,i=rp(r);i&&(s.header={...s.header,manifest:Ka(s.header.manifest,r)});let l=Object.fromEntries(et.map(y=>{let g=s[y];return[y,{manifest:g.manifest,css:ag(g.manifest,g.css,Hs(e,y),v=>g.blocks[v]?.css??t.blocks?.[v]?.css??"")}]})),a=Wf(e,l,{...t.base,wrapper:""}),c=y=>s[y].pages[n],p={...t.page.cores,"core-CSS":`<style>
${a.css}
</style>`};if(o.markPieces){let y=g=>`<mw-mark data-k="${g}" style="display:block;height:0;margin:0"></mw-mark>`;p["core-BOARD_HEADER"]=`${y("ad")}${p["core-BOARD_HEADER"]??""}${y("adend")}`,p["core-COPYRIGHT"]!==void 0&&(p["core-COPYRIGHT"]=`${y("cr")}${p["core-COPYRIGHT"]}${y("crend")}`)}let d=Gf(e.layout),u={};for(let y of["header","navigation"]){let g=et.find(A=>s[A].manifest.slot===y),v=g?c(g)?.wrapper:void 0,x=v!==void 0&&g==="header"?v+i:v;if(!g||!x)continue;let S=s[g];u[y]=rg(x,"wrapper",S.manifest,Hs(e,g),A=>t.page.blocks?.[A]??S.blocks[A]?.html??t.blocks?.[A]?.html??"",o.markPieces).replaceAll("<!-- |g_id| -->","2")}let h=od(u,d),f=y=>h[y]!==void 0?zo(h[y],e,p):"",m=et.map(y=>{let g=c(y)?.crumbs;return g?zo(g,e,p):""}).join(""),b=t.page.board.replace(/<mw-region s="(\w+)" i="(\d+)"><\/mw-region>/g,(y,g,v)=>{let x=c(g),S=x?.regions[Number(v)];if(S===void 0)throw new Error(`${s[g].manifest.id} has no region ${v} on the ${n} page`);let A=g,L=qa(S,s[A].manifest,Hs(e,A),o.markPieces,U=>t.blocks?.[U]?.html);return zo(od({r:L},d).r,e,x.values)}),w=zo(t.page.shell,e,{...a.raw,...p,"core-BOARD":b,...Vf(e,s.navigation.manifest,{header:f("header"),navigation:f("navigation"),crumbs:m},o.markPieces),"license-comment":""});return w=hg(w,o.inspect?"all":pf(e)),e.tokens.menuIcons||(w=Qm(w)),w=ug(w,e.tokens.buttons),o.theme&&(w=w.replace("<html",`<html data-theme="${o.theme}"${o.extra?` data-mw-theme="x${o.extra}"`:""}`)),{html:w,issues:a.issues}}var fg="A-Za-z0-9_-",ud=/(\sclass\s*=\s*)(["'])([^"']*)\2/gi,Ja=/(<style\b[^>]*>)([\s\S]*?)(<\/style>)/gi;function gg(e,t){return e.replace(/\/\*[\s\S]*?\*\/|url\([^)]*\)|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\.(-?[A-Za-z_][A-Za-z0-9_-]*)/g,(n,o)=>o?`.${t(o)}`:n)}function bg(e,t=Math.random){let n=new Set;for(let u of e.matchAll(ud))for(let h of u[3].split(/\s+/))h&&n.add(h);let o=new Set,s=[];for(let u of e.matchAll(Ja)){gg(u[2],h=>(o.add(h),h));for(let h of u[2].matchAll(/\[class\s*[*^$|~]?=\s*["']?([^"'\]]+)["']?\s*\]/g))s.push(h[1])}let r=e.replace(Ja,"").replace(ud," "),i=u=>new RegExp(`(^|[^${fg}])${u.replace(/[-]/g,"\\-")}($|[^${fg}])`).test(r),l={},a=new Map,c=new Set([...n,...o]);for(let u of n){if(!o.has(u)||/^\d/.test(u)||s.some(f=>u.includes(f))||i(u))continue;let h;do h="x"+Math.floor(t()*36**5).toString(36).padStart(5,"0");while(c.has(h));c.add(h),a.set(u,h),l[h]=u}let p=u=>a.get(u)??u;return{html:e.replace(ud,(u,h,f,m)=>`${h}${f}${m.split(/(\s+)/).map(p).join("")}${f}`).replace(Ja,(u,h,f,m)=>h+gg(f,p)+m),map:l}}function wg(e){return e.replace(Ja,(t,n,o,s)=>{let r=o.replace(/\/\*[\s\S]*?\*\/|url\([^)]*\)|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'/g,i=>i.startsWith("/*")?"":i);return n+r.replace(/\n\s*\n+/g,`
`).trim()+s})}var Gw={wrapper:"details for the whole page",cat_head:"category details",subf_head:"subforum details",forum_row:"forum details",redirect_row:"redirect forum details",topic_list_head:"topic list details",topic_row:"topic details",post_row:"post details",mini_profile:"the poster's details",profile:"profile details",memberlist_head:"member list details",memberlist_row:"member details",board_stats:"board stats"},Zw=["wrapper","profile","memberlist_row","mini_profile","post_row"],vn="Can't go here.";function Qa(e){return{fits:[...e.fits],...e.fields.length?{fields:!0}:{},...e.macros.some(t=>t.startsWith("<%"))?{frame:!0}:{}}}function hd(e,t){if(e.fields&&!Zw.includes(t))return`${vn} Profile fields only show in posts, profiles, the member list and the page frame.`;if(e.frame)return`${vn} This piece only works in the page frame.`;let n=e.fits.find(s=>s!==t)??e.fits[0],o=n?Gw[n]:void 0;return o?`${vn} This piece shows ${o}.`:`${vn} This spot does not take this piece.`}function ur(e,t,n){if(!e)return;e.hide&&!e.hide.every(s=>/^\w+$/.test(s))&&n("Unknown fact"),e.labels&&!Object.entries(e.labels).every(([s,r])=>/^\w+$/.test(s)&&Sn(r))&&n("A label needs 1 to 40 characters, with no < or >");let o={};if(e.hide?.length&&(o.hide=[...e.hide]),e.labels&&Object.keys(e.labels).length&&(o.labels={...e.labels}),e.stamp){t in Ko||n("Only an ornament stamp takes these settings");let s=e.stamp,r={};s.family!==void 0&&(ko.includes(s.family)?r.family=s.family:n("Unknown ornament style")),s.seed!==void 0&&(Number.isInteger(s.seed)&&s.seed>=0&&s.seed<=Ii?r.seed=s.seed:n("Unknown design")),s.ornate!==void 0&&(typeof s.ornate=="number"&&s.ornate>=0&&s.ornate<=1?r.ornate=Math.round(s.ornate*100)/100:n("Detail runs from 0 to 1")),s.turn!==void 0&&(Number.isInteger(s.turn)&&s.turn>=1&&s.turn<=3?r.turn=s.turn:n("Unknown turn")),t!=="orncorner"&&(r.turn??0)>1&&n("Only a corner turns to every corner"),(t==="orncenter"||t==="ornmark")&&delete r.turn,Object.keys(r).length&&(o.stamp=r)}if(e.shape){t.replace(/~\d+$/,"")!=="shapecustom"&&!io(t)&&n("Only a drawn shape or a picture takes a shape");let s=sr(e.shape);s&&n(s),o.shape=structuredClone(e.shape)}return Object.keys(o).length?o:void 0}var yi=class extends Error{},pe=e=>{throw new yi(e)},Xw=(e,t)=>n=>{if(!n||!zs(n.slot))return!1;let o=e.parts[n.section]?.part;return!!o&&(!!e.layout?.canvases?.[`${o}/${n.slot}`]||!!t.canvases?.[`${o}/${n.slot}`])},tt=e=>e==="navigation"?"menu bar":e==="header"?"header":e==="postRow"?"post":e==="index"?"forum row":e==="profile"?"profile":e==="topicList"?"topic row":e==="memberList"?"member row":e==="boardStats"?"board stats":"card",Kw=19,qw=.25,Yw=4,Jw=e=>Fp(ot(e))/ot(e);function pn(e,t,n=mt){let o=e.parts[t]?.card,s=n===mt?"wrapper":o?Fn(o,n):void 0,r=n===mt?[]:e.parts[t]?.restSlots??[];return Object.entries(e.parts[t]?.slots??{}).filter(([i,l])=>l.template===s&&!/^box-/.test(i)&&!l.page&&!l.list&&!r.includes(i))}function Qn(e,t,n){return ke(n)&&e.parts[t]?.slots[n.id]?"panel":e.parts[t]?.openers?.includes(n.id)&&(typeof n.entry=="string"?n.entry:n.entry.kind)===n.id?"menu":null}var Qw=(e,t,n=mt)=>n===mt?Object.entries(e.parts[t]?.slots??{}).filter(([o,s])=>s.template==="wrapper"&&!/^box-/.test(o)&&!s.page):pn(e,t,n);function bd(e,t,n,o,s=mt){let r=e.parts[t]?.part;if(!r)return pe("There is no part here");let i=`${r}/${s}`,l=e.layout?.canvases?.[i];!l&&s!==mt&&Dn(e.layout?.canvases,r).some(c=>Eo(c,s))&&pe(`The ${tt(t)} has no ${Nn[s]?.toLowerCase()??"such zone"}`);let a=l??(s===mt?tv(e,t,r,i,n,o):ev(e,t,r,s,n,o));return{key:i,part:r,section:t,zone:s,canvas:structuredClone(a)}}var Mt=(e,t,n,o)=>bd(e,t.section,n,o,t.slot);function ev(e,t,n,o,s,r){let i=Wt.filter(d=>s.canvases?.[`${n}/${d}`]&&Eo(d,o));if(!i.length||!s.parts[n]?.card)return pe(`This ${tt(t)} can't be placed freely yet`);if(!i.includes(o))return pe(`The ${tt(t)} has no such zone`);let l=Object.fromEntries(i.map(d=>[d,structuredClone(s.canvases[`${n}/${d}`])])),a=l[o]?.pieces.some(ke);for(let d of a?[]:r?.cells??[]){let u=l[o],h=u.pieces.find(m=>m.id===d.id),f=$t({x:d.cell.c-1,y:d.cell.r-1,w:d.cell.w,h:d.cell.h},ot(u));h&&(h.frame={...f,...Bn(h)?{h:h.frame.h}:{}})}let c=d=>i.find(u=>l[u].pieces.some(h=>h.id===d)),p=Object.fromEntries(i.map(d=>[d,[]]));for(let[d,u]of pn(s,n,o)){let h=an(e,t,u,d).pieces,f=h.map(m=>c(m.id)).find(Boolean)??u.default.map(c).find(Boolean)??i[0];for(let m of h){if($e(m.id)||i.some(g=>p[g].some(v=>v.id===m.id)))continue;let b=c(m.id)??f,w=l[b].pieces.find(g=>g.id===m.id),y=Math.max(0,...l[b].pieces.map(g=>Vt(g.frame)),...p[b].map(g=>Vt(g.frame)));p[b].push({id:m.id,entry:structuredClone(m.entry),frame:w?{...w.frame}:$t({x:0,y,w:12,h:4},ot(l[b])),...w?.ratio?{ratio:w.ratio}:{},...m.block?{block:m.block}:{},...m.settings?{settings:structuredClone(m.settings)}:{},...m.hidden?{hidden:!0}:{},...m.phone?{phone:{...m.phone}}:{},...m.layer?{layer:m.layer}:{}})}}for(let d of i)for(let u of l[d].pieces)Qn(s,n,u)&&!p[d].some(h=>h.id===u.id)&&p[d].push(structuredClone(u));for(let d of i)for(let u of l[d].pieces)u.id.includes("~")&&!i.some(h=>p[h].some(f=>f.id===u.id))&&p[d].push(structuredClone(u));for(let[d]of pn(s,n,o))delete e.layout?.boxes[Ut(n,d)];e.layout??={boxes:{}},e.layout.canvases??={};for(let d of i)d!==o&&(e.layout.canvases[`${n}/${d}`]={pieces:p[d],...l[d].cols?{cols:l[d].cols}:{}});return{pieces:p[o],...l[o].cols?{cols:l[o].cols}:{}}}function tv(e,t,n,o,s,r){let i=s.canvases?.[o];if(!i)return pe(`This ${tt(t)} can't be placed freely yet`);let l=structuredClone(i);for(let d of r?.cells??[]){let u=l.pieces.find(f=>f.id===d.id),h=$t({x:d.cell.c-1,y:d.cell.r-1,w:d.cell.w,h:d.cell.h},ot(l));u?u.frame=h:l.pieces.push({id:d.id,entry:d.id,frame:h})}let a=new Map(l.pieces.map(d=>[d.id,d])),c=[],p=Math.max(0,...l.pieces.map(d=>Vt(d.frame)));for(let[d,u]of pn(s,n))for(let h of an(e,t,u,d).pieces){if($e(h.id)||c.some(b=>b.id===h.id))continue;let f=a.get(h.id),m=f?{...f.frame}:{x:0,y:p,w:12,h:4};f||(p+=4),c.push({id:h.id,entry:structuredClone(h.entry),frame:m,...f?.ratio?{ratio:f.ratio}:{},...h.block?{block:h.block}:{},...h.settings?{settings:structuredClone(h.settings)}:{},...h.hidden?{hidden:!0}:{},...h.phone?{phone:{...h.phone}}:{},...h.layer?{layer:h.layer}:{},...u.who?{who:u.who}:f?.who?{who:f.who}:{}})}for(let d of l.pieces)Qn(s,n,d)&&!c.some(u=>u.id===d.id)&&c.push(structuredClone(d));for(let[d]of pn(s,n))delete e.layout?.boxes[Ut(n,d)];return{pieces:c,...l.cols?{cols:l.cols}:{}}}function vg(e,t,n){let o=e.layout?.canvases?.[t];o&&(o.pieces=o.pieces.filter(s=>s.id!==n))}function lt(e,t){e.layout??={boxes:{}},e.layout.canvases??={},e.layout.canvases[t.key]=t.canvas}function Pt(e,t){return e.canvas.pieces.find(n=>n.id===t)??pe("That piece is gone")}function nv(e,t,n,o=mt){if(Qn(e,t,n))return null;let s=Qw(e,t,o).map(([,r])=>Fr(e,r,n));return s.includes(null)?null:s[0]??"does not take it"}var fd=(e,t,n)=>e.ratio?Math.max(1,Math.round(t*Jw(n)/e.ratio/So)):void 0;function yg(e,t,n,o){let s=Pt(e,t),r=ke(s)?Co(e.canvas,t):[],i=s.frame;s.frame=$t({...i,x:n,y:o},ot(e.canvas)),r.length||(s.frame=Ql(e.canvas,s.id,s.frame,Bn(s)).frame);let l=s.frame.x-i.x,a=s.frame.y-i.y;for(let p of r){let d=Pt(e,p);d.frame=$t({...d.frame,x:d.frame.x+l,y:d.frame.y+a},ot(e.canvas))}let c=e.canvas.pieces.filter(p=>p!==s&&!p.hidden&&!r.includes(p.id)&&ke(p)===ke(s)&&ro(p,s)&&tl(p.frame,s.frame)).map(Rt);c.length&&Math.max(...c)>=Rt(s)&&(s.layer=zr(s,Math.max(...c)+1),(s.layer===0||ke(s)&&s.layer===-1)&&delete s.layer)}function ov(e,t){let n=Pt(e,t),o=typeof n.entry=="string"?n.entry:n.entry.kind;if(!io(o)||ke(n))return;let s=n.frame.x+n.frame.w/2,r=n.frame.y+n.frame.h/2,i=e.canvas.pieces.filter(c=>c!==n&&!c.hidden&&(typeof c.entry=="string"?c.entry:c.entry.kind).replace(/~\d+$/,"")==="shapecustom").filter(c=>s>=c.frame.x&&s<=c.frame.x+c.frame.w&&r>=c.frame.y&&r<=c.frame.y+c.frame.h).sort((c,p)=>Rt(p)-Rt(c))[0];if(!i)return;n.frame={...i.frame},delete n.ratio,i.layer?n.layer=i.layer:delete n.layer;let l={...n.settings??{}};delete l.shape;let a=i.settings?.shape?{...l,shape:structuredClone(i.settings.shape)}:l;Object.keys(a).length?n.settings=a:delete n.settings,e.canvas.pieces=e.canvas.pieces.filter(c=>c!==i)}var gd=e=>new Set(e.canvas.pieces.map(t=>t.id));function el(e,t){let n=gd(e);if(Ge(t)){if(!n.has(t))return t;for(let o=2;o<=Kw;o++)if(!n.has(`${t}~${o}`))return`${t}~${o}`;return pe(`The ${tt(e.section)} has this piece as many times as it can`)}for(let o=1;o<=Is;o++)if(!n.has(`c${o}`))return`c${o}`;return pe(`The ${tt(e.section)} holds as many pieces as it can`)}function md(e,t,n,o){o.kind!=="cell"&&pe(`Drop it on the ${tt(e.section)} where it shows`);let s=nv(t,e.part,n,e.zone);s&&pe(`The ${tt(e.section)} ${s}`),e.canvas.pieces.length>=Is&&pe(`The ${tt(e.section)} holds as many pieces as it can`),Bn(n)&&(e.zone==="top"||e.zone==="bottom")&&!t.parts[e.part]?.growBars?.includes(e.zone)&&pe(`The ${Nn[e.zone].toLowerCase()} is for short pieces. Put this in a column.`);let r=o.cell;n.frame=$t({x:r.c-1,y:r.r-1,w:r.w,h:fd(n,r.w,e.canvas)??r.h},ot(e.canvas)),n.frame=Ql(e.canvas,n.id,n.frame,Bn(n)).frame,n.layer=zr(n,Math.max(-1,...e.canvas.pieces.filter(i=>!i.hidden&&!ke(i)&&ro(i,n)&&tl(i.frame,n.frame)).map(Rt))+1),(n.layer===0||ke(n)&&n.layer===-1)&&delete n.layer,e.canvas.pieces.push(n)}var tl=(e,t)=>e.x<t.x+t.w&&t.x<e.x+e.w&&e.y<t.y+t.h&&t.y<e.y+e.h;function sv(e,t){for(let[n,o]of Object.entries(e.parts))if(o)for(let s of[mt,...Wt]){let r=`${o.part}/${s}`,i=e.layout?.canvases?.[r]?.pieces.find(l=>l.id===`el:${t}`);if(i)return{section:n,key:r,piece:i}}return null}function rv(e,t,n,o,s=mt){let r=pn(t,o,s),i=t.elements?.[n.replace(/~\d{1,2}@/,"@")];if(r.some(([c])=>i?.inner?.includes(`${o}/${c}`)))return"That spot is inside it";let l=r.map(([c,p])=>Dr(e,t,n,o,c,p));if(l.includes(null))return null;let a=l[0]??"";return a.startsWith("stays in")?"It stays with the rest of its template":a.startsWith("is read by a script")?"The skin's script looks for it where it is":"This part stays where it is"}function iv(e,t){let n=Hr(e,t);if(!n||!e.layout)return;let o=e.layout.boxes[n.key];o.pieces=o.pieces.filter(s=>s.id!==`el:${t}`),n.key.startsWith("el:")&&!o.pieces.length&&delete e.layout.boxes[n.key]}function kg(e,t,n,o,s){let r=Xw(e,n),i="piece"in t?t.piece:void 0,l="target"in t?t.target:void 0;if(t.t==="dropEl"||t.t==="hideEl"||t.t==="showEl"){let a=sv(e,t.el);if(t.t==="dropEl"&&r(t.target.slot)){t.target.kind!=="cell"&&pe(`Drop it on the ${tt(t.target.slot.section)} where it shows`);let c=t.target,p=Mt(e,c.slot,n,c.fine);if(a&&a.key===p.key)return yg(p,`el:${t.el}`,c.cell.c-1,c.cell.r-1),lt(e,p),!0;n.elements||pe("This library cannot move elements");let d=rv(e,n,t.el,p.part,p.zone);d&&pe(d),p.canvas.pieces.length>=Is&&pe(`The ${tt(p.section)} holds as many pieces as it can`),a&&vg(e,a.key,`el:${t.el}`),iv(e,t.el);let u={id:`el:${t.el}`,entry:es,frame:$t({x:c.cell.c-1,y:c.cell.r-1,w:c.cell.w,h:c.cell.h},ot(p.canvas))};return u.layer=zr(u,Math.max(-1,...p.canvas.pieces.filter(h=>!h.hidden&&!ke(h)&&tl(h.frame,u.frame)).map(Rt))+1),u.layer===0&&delete u.layer,p.canvas.pieces.push(u),lt(e,p),!0}return a?t.t==="dropEl"?(vg(e,a.key,`el:${t.el}`),!1):((t.t==="hideEl"?a.piece.hidden:!a.piece.hidden)&&pe(t.t==="hideEl"?"It is hidden already":"It shows already"),t.t==="hideEl"?a.piece.hidden=!0:delete a.piece.hidden,!0):!1}if(!r(i)&&!r(l?.slot)&&!(t.t==="reset"&&r(t.slot))&&t.t!=="fit"&&t.t!=="zone")return!1;switch(t.t){case"drop":{if(r(i)&&r(l.slot)){l.kind!=="cell"&&pe(`Drop it on the ${tt(l.slot.section)} where it shows`);let p=l;if(i.section!==l.slot.section||i.slot!==l.slot.slot){let u=Mt(e,i,n),h=Pt(u,i.id),f=i.section===l.slot.section&&Eo(i.slot,l.slot.slot);Qn(n,u.part,h)&&!f&&pe(`This ${Qn(n,u.part,h)} belongs to the ${tt(u.section)}`);let m=Mt(e,l.slot,n,p.fine),b=gd(m).has(h.id)?el(m,h.entry):h.id,w=typeof h.entry=="string"?h.entry:h.entry.kind,y=pn(n,m.part,m.zone).some(([,L])=>L.blocks[w]),g=pn(n,u.part,u.zone).find(([,L])=>L.blocks[w])?.[1],v=h.block??(y?void 0:g?.blocks[w]),x=pn(n,m.part,m.zone)[0]?.[1].template,S=g?.template;v&&x&&S&&x!==S&&!$e(h.id)&&!Ui(n.scope??{},v,x,[S])&&pe(vn);let A={...structuredClone(h),id:b,...v?{block:v}:{}};return delete A.layer,delete A.phone,u.canvas.pieces=u.canvas.pieces.filter(L=>L!==h),md(m,n,A,l),lt(e,u),lt(e,m),!0}let d=Mt(e,i,n,p.fine);return yg(d,i.id,p.cell.c-1,p.cell.r-1),ov(d,i.id),lt(e,d),!0}if(r(l.slot)){let p=s(t.piece);p||pe("That piece is gone");let d=Mt(e,l.slot,n,l.kind==="cell"?l.fine:void 0),u=typeof p.entry=="string"?p.entry:p.entry.kind,h=n.parts[e.parts[t.piece.section]?.part??""]?.slots[t.piece.slot],f=pn(n,d.part,d.zone).some(([,w])=>w.blocks[u]),m=p.block??(f?void 0:h?.blocks[u]),b={id:el(d,p.entry),entry:structuredClone(p.entry),frame:{x:0,y:0,w:1,h:1},...m?{block:m}:{},...p.settings?{settings:structuredClone(p.settings)}:{},...h?.who?{who:h.who}:{}};return md(d,n,b,l),lt(e,d),o({t:"remove",piece:t.piece}),!0}let a=Mt(e,i,n),c=Pt(a,i.id);return $e(c.id)?(a.canvas.pieces=a.canvas.pieces.filter(p=>p!==c),lt(e,a),o({t:"dropEl",el:c.id.slice(3),target:l}),!0):(Qn(n,a.part,c)&&pe(`This ${Qn(n,a.part,c)} belongs to the ${tt(a.section)}`),a.canvas.pieces=a.canvas.pieces.filter(p=>p!==c),lt(e,a),o({t:"add",entry:c.entry,...c.block?{block:c.block}:{},target:l}),!0)}case"add":{let a=Mt(e,t.target.slot,n,t.target.kind==="cell"?t.target.fine:void 0),c=structuredClone(t.entry),p=typeof c=="string"?c:c.kind,d=Qo[p],u=n.scope?.[t.block??""]?.who,h=t.settings?ur(t.settings,p,pe):void 0;return md(a,n,{id:el(a,c),entry:c,frame:{x:0,y:0,w:1,h:1},...t.block?{block:t.block}:{},...h?{settings:h}:{},...d?{ratio:d.ratio}:{},...u?{who:u}:{}},t.target),lt(e,a),!0}case"resize":{let a=Mt(e,t.piece,n,t.fine),c=Pt(a,t.piece.id),p=t.c??c.frame.x+1,d=t.r??c.frame.y+1,u=$t({x:p-1,y:d-1,w:t.w,h:t.h},ot(a.canvas)),h=fd(c,u.w,a.canvas);if(h&&(u=$t({...u,h},ot(a.canvas))),ke(c)){let f=Co(a.canvas,c.id).map(m=>Pt(a,m).frame);if(f.length&&!f.every(m=>Kl(m,u))){let m=Math.min(u.x,...f.map(g=>g.x)),b=Math.min(u.y,...f.map(g=>g.y)),w=Math.max(u.x+u.w,...f.map(g=>g.x+g.w)),y=Math.max(u.y+u.h,...f.map(g=>g.y+g.h));u=$t({x:m,y:b,w:w-m,h:y-b},ot(a.canvas))}}return c.frame=u,lt(e,a),!0}case"fit":{let a=e.parts[t.section]?.part;if(!a)return!0;for(let c of[mt,...Wt]){if(!e.layout?.canvases?.[`${a}/${c}`])continue;let p=bd(e,t.section,n,void 0,c),d=p.canvas.pieces;for(let{id:u,h}of t.sizes){let f=d.find(b=>b.id===u);if(!f||Bn(f)||!Number.isInteger(h)||h<=f.frame.h)continue;let m=f.frame;d=d.map(b=>b===f?{...b,frame:$t({...m,h},ot(p.canvas))}:b),d=ql(d,u,m)}p.canvas.pieces=d.map(u=>({...u,frame:$t(u.frame,ot(p.canvas))})),lt(e,p)}return!0}case"who":{let a=Mt(e,t.piece,n),c=Pt(a,t.piece.id);return ke(c)&&pe("A panel shows to everyone"),(c.who??null)===t.who&&pe("It shows to them already"),t.who?c.who=t.who:delete c.who,lt(e,a),!0}case"ratio":{let a=Mt(e,t.piece,n),c=Pt(a,t.piece.id);ke(c)&&pe("A panel takes its shape from its frame");let p=c.frame;t.ratio===null?delete c.ratio:t.ratio>=qw&&t.ratio<=Yw?c.ratio=t.ratio:pe("That shape is too narrow or too wide");let d=fd(c,p.w,a.canvas);return d&&(c.frame=$t({...p,h:d},ot(a.canvas)),a.canvas.pieces=ql(a.canvas.pieces,c.id,p).map(u=>({...u,frame:$t(u.frame,ot(a.canvas))}))),lt(e,a),!0}case"remove":{let a=Mt(e,t.piece,n),c=Pt(a,t.piece.id);return c.id==="post"&&a.zone!==mt&&pe("Jcink needs the post text on every post, so it stays"),$e(c.id)||Qn(n,a.part,c)==="menu"?c.hidden=!0:a.canvas.pieces=a.canvas.pieces.filter(p=>p!==c),ke(c)||(a.canvas.pieces=du(a.canvas.pieces,c)),lt(e,a),!0}case"hide":case"show":{let a=Mt(e,t.piece,n),c=Pt(a,t.piece.id);return t.t==="hide"?c.hidden=!0:delete c.hidden,lt(e,a),!0}case"layer":{let a=Mt(e,t.piece,n),c=Pt(a,t.piece.id),p=a.canvas.pieces.filter(b=>b!==c&&!b.hidden&&ke(b)===ke(c)).map(Rt),d=Rt(c),u=a.canvas.pieces.filter(b=>b!==c&&!b.hidden&&ke(b)===ke(c)&&ro(b,c)&&tl(b.frame,c.frame)).map(Rt),h=u.filter(b=>b>=d),f=u.filter(b=>b<=d);t.to==="forward"&&!h.length&&pe("Nothing it overlaps is in front of it"),t.to==="backward"&&!f.length&&pe("Nothing it overlaps is behind it");let m=t.to==="front"?Math.max(d,...p)+1:t.to==="back"?Math.min(d,...p)-1:t.to==="forward"?Math.min(...h)+1:Math.max(...f)-1;return c.layer=zr(c,Math.max(-fn,Math.min(fn,m))),lt(e,a),!0}case"copy":{let a=Mt(e,t.piece,n),c=Pt(a,t.piece.id);Qn(n,a.part,c)&&pe(`This ${Qn(n,a.part,c)} belongs to the ${tt(a.section)}, so it can't be copied`);let p=el(a,c.entry);return a.canvas.pieces.push({...structuredClone(c),id:p,frame:$t({...c.frame,x:c.frame.x+2,y:c.frame.y+2},ot(a.canvas))}),lt(e,a),!0}case"settings":{let a=Mt(e,t.piece,n),c=Pt(a,t.piece.id);Ge(c.entry)||pe("Edit this piece's words instead");let p=ur(t.settings,typeof c.entry=="string"?c.entry:c.entry.kind,pe);return p?c.settings=p:delete c.settings,lt(e,a),!0}case"phoneHide":{let a=Mt(e,t.piece,n),c=Pt(a,t.piece.id);return t.hide?c.phone={...c.phone,hide:!0}:c.phone&&(delete c.phone.hide,Object.keys(c.phone).length||delete c.phone),lt(e,a),!0}case"phoneOrder":{let a=Mt(e,t.piece,n),c=Pt(a,t.piece.id);c.phone?.hide&&pe("It does not show on phones");let p=new Map(a.canvas.pieces.map(w=>[w.id,w])),d=In(a.canvas).filter(w=>!p.get(w).phone?.hide),u=d.indexOf(c.id),h=t.dir==="up"?u-1:u+1;(h<0||h>=d.length)&&pe(t.dir==="up"?"It is first on phones already":"It is last on phones already"),[d[u],d[h]]=[d[h],d[u]];let f={...a.canvas,pieces:a.canvas.pieces.map(w=>({...w,...w.phone?{phone:{...w.phone.hide?{hide:!0}:{}}}:{}}))},b=In(f).filter(w=>!p.get(w).phone?.hide).every((w,y)=>d[y]===w);for(let w of a.canvas.pieces){let y=d.indexOf(w.id),g={...w.phone?.hide?{hide:!0}:{},...!b&&y>=0?{order:y}:{}};g.hide||g.order!==void 0?w.phone=g:delete w.phone}return lt(e,a),!0}case"split":{let a=Mt(e,t.piece,n),c=Pt(a,t.piece.id),p=typeof c.entry=="string"?Xo[c.entry]:void 0;p||pe("This piece does not split");let d=new Set(pn(n,a.part,a.zone).flatMap(([,b])=>b.kinds)),u=gd(a),h=p.filter(b=>d.has(b)&&!u.has(b));h.length||pe("Nothing to split into here"),c.frame.w<h.length&&pe(`Make it at least ${h.length} columns wide first`);let f=Math.floor(c.frame.w/h.length),m=h.map((b,w)=>({id:b,entry:b,frame:{...c.frame,x:c.frame.x+w*f,w:w===h.length-1?c.frame.w-w*f:f},...c.layer?{layer:c.layer}:{},...c.phone?.hide?{phone:{hide:!0}}:{}}));return a.canvas.pieces.splice(a.canvas.pieces.indexOf(c),1,...m),lt(e,a),!0}case"zone":return av(e,t.section,t.op,n),!0;case"reset":{let a=e.parts[t.slot.section]?.part;if(a)for(let c of[mt,...Wt])delete e.layout?.canvases?.[`${a}/${c}`];return e.layout?.canvases&&!Object.keys(e.layout.canvases).length&&delete e.layout.canvases,!0}default:return pe("It places its pieces freely already")}}var xg=5;function av(e,t,n,o){let s=e.parts[t]?.part;if(!s||!o.parts[s]?.card)return pe(`This ${tt(t)} has no zones`);if(!Dn(e.layout?.canvases,s).some(p=>p!=="mini")){let p=Wt.find(d=>d!=="mini"&&o.canvases?.[`${s}/${d}`]);if(!p)return pe(`This ${tt(t)} can't be placed freely yet`);lt(e,bd(e,t,o,void 0,p))}let r=e.layout.canvases,i=p=>`${s}/${p}`,l=rn.filter(p=>r[i(p)]),a=Gi(r,s),c=(p,d)=>p.forEach((u,h)=>r[i(u)]=fu(r[i(u)],d[h]));switch(n.op){case"addColumn":{if(l.length>=rn.length)return pe(`A ${tt(t)} has at most ${rn.length} columns`);let p=a.indexOf(Math.max(...a)),d=Math.floor(a[p]/2);if(d<zn)return pe("No column is wide enough to share");let u=rn.filter(w=>!r[i(w)]),h=l[l.length-1],f=u.find(w=>!h||w>h)??u[0];r[i(f)]={pieces:[],height:xg};let m=rn.filter(w=>r[i(w)]),b=m.map(w=>w===f?d:w===l[p]?a[p]-d:a[l.indexOf(w)]);c(m,b);return}case"removeColumn":{let p=l.indexOf(n.zone);if(p<0)return pe("That column is gone");if(l.length===1)return pe(`A ${tt(t)} needs at least one column`);let d=l[p>0?p-1:1],u=r[i(l[p])],h=r[i(d)];if(u.pieces.some(w=>h.pieces.some(y=>y.id===w.id)))return pe("The column beside it holds the same piece");let f=Math.max(0,...h.pieces.map(w=>Vt(w.frame))),m=Math.min(...u.pieces.map(w=>w.frame.y),1/0);h.pieces=[...h.pieces,...u.pieces.map(w=>({...w,frame:{...w.frame,y:w.frame.y-(Number.isFinite(m)?m:0)+f}}))],delete r[i(l[p])];let b=l.filter((w,y)=>y!==p);c(b,b.map(w=>a[l.indexOf(w)]+(w===d?a[p]:0)));return}case"width":{let p=l.indexOf(n.zone);if(p<0)return pe("That column is gone");if(l.length===1)return pe(`One column fills the ${tt(t)}`);let d=Math.round(n.cols)-a[p],u=p<l.length-1?Jl(a,p,d):Jl(a,p-1,-d);if(u.every((h,f)=>h===a[f]))return pe(`Each column is at least ${zn} of ${Ns} wide`);c(l,u);return}case"bar":{let p=i(n.bar);if(n.show){if(r[p])return pe("It shows already");r[p]={pieces:[],height:xg};return}let d=r[p];if(!d)return pe("It is hidden already");if(d.pieces.some(u=>!u.hidden))return pe(`Move its pieces out first: only an empty ${Nn[n.bar].toLowerCase()} can be hidden`);delete r[p];return}}}var ol=class extends Error{},be=e=>{throw new ol(e)};function ut(e){let t=e.entry;return typeof t=="string"?en[t]??Fi[t]??t:t.kind==="link"?`Link "${t.label}"`:t.kind==="fact"?`Fact "${t.label}"`:"Your words"}function kd(e,t,n){let o=structuredClone(e),s=[],r=new Set;try{nl(o,t,wn(o,n),s,r)}catch(l){if(l instanceof ol||l instanceof yi||yu(l))return{ok:!1,reason:l.message};throw l}let i=ta(o,n,r);return i.length?{ok:!1,reason:i[0]}:{ok:!0,spec:o,notes:s}}function Sg(e,t,n){let o=/^slot:([^/]+)\/([\w-]+)$/.exec(n);if(!o)return null;let s=t.parts[o[1]]?.section;return s&&e.parts[s]?.part===o[1]?{section:s,slot:o[2]}:null}function wd(e,t,n){let o=n(e.layout?.boxes[t]?.pieces??[]);Nr(e,t,o.length?{pieces:o}:null)}function kt(e,t,n,o){let s=e.parts[t.section],r=s&&n.parts[s.part]?.slots[t.slot];if(!s||!r)return be(`There is no spot "${t.slot}" here`);let i=jn(t.section,r.template);return o.add(i),{spec:e,ref:t,pick:s,def:r,a:structuredClone(an(e,t.section,r,t.slot)),component:i,lib:n}}function St(e){let t=e.a;if(t.grid){let n=t.pieces.filter(o=>!o.hidden).sort((o,s)=>$o(o.cell,s.cell));t.pieces=[...n,...t.pieces.filter(o=>o.hidden)]}for(let n of t.pieces)n.layer===0&&delete n.layer;Nr(e.spec,Ut(e.pick.part,e.ref.slot),JSON.stringify(t)===JSON.stringify(Vn(e.def))?null:t)}function yd(e){e.a.grid||(e.a.lined&&be("This spot keeps its pieces in a line. Turn on Place freely first."),e.a=Br(e.a,e.def))}function Lg(e,t){let n=e.a.grid;if(!(!t||!n||n.fine)){Number.isInteger(t.rows)&&t.rows>=1&&t.rows<=Ze||be("That place is outside the grid");for(let o of e.a.pieces){let s=t.cells.find(l=>l.id===o.id)?.cell;if(!o.cell||!s)continue;let r=Math.round(s.r),i=Math.round(s.h);r>=1&&i>=1&&r+i-1<=Ze||be("That place is outside the grid"),o.cell={...o.cell,r,h:i}}e.a.grid={...n,rows:t.rows,fine:!0}}}var Ag=e=>e.reduce((t,n)=>n.cell&&!n.hidden?Math.max(t,n.cell.r+n.cell.h-1):t,0),xd=(e,t)=>e.section===t.section&&e.slot===t.slot;function On(e,t){let n=e.a.pieces.findIndex(s=>s.id===t);if(n<0)return be("That piece is not in this spot");let o=e.a.pieces[n];return{list:o.hidden?"held":"pieces",i:n,piece:o}}function Cg(e){return e.filter(n=>!n.hidden&&!n.phone?.hide).map((n,o)=>({p:n,k:n.phone?.order??o,i:o})).sort((n,o)=>n.k-o.k||n.i-o.i).map(n=>n.p)}function Eg(e,t){let n=t.every((o,s)=>o===e.filter(r=>!r.hidden&&!r.phone?.hide)[s]);for(let o=0;o<e.length;o++){let s=e[o],r=t.indexOf(s),i={...s.phone?.hide?{hide:!0}:{},...!n&&r>=0?{order:r}:{}},l={...s};i.hide||i.order!==void 0?l.phone=i:delete l.phone,e[o]=l;let a=t.indexOf(s);a>=0&&(t[a]=l)}}function $g(e,t){let n=On(e,t);e.a.pieces.splice(n.i,1);let{cell:o,hidden:s,layer:r,phone:i,...l}=n.piece;return i?.hide?{...l,phone:{hide:!0}}:l}function vd(e,t,n){e.a.pieces.some(l=>l.id===t.id)&&be(`${ut(t)} is already in this spot`);let o=$e(t.id)?lv(e,t.id.slice(3)):cv(e.lib,e.def,t);if(o&&be(o),n.kind==="insert"){e.a.grid&&be("This spot places pieces freely. Drop it on the cells.");let l=e.a.pieces.filter(p=>!p.hidden),a=Math.max(0,Math.min(l.length,Math.round(n.index))),c=a<l.length?e.a.pieces.indexOf(l[a]):e.a.pieces.length;e.a.pieces.splice(c,0,t);return}yd(e),Lg(e,n.fine);let s=ji(n.cell,e.a.grid.cols),r=n.cell;if(!s||s.c!==r.c||s.w!==r.w||s.r!==r.r||s.h!==r.h||s.r+s.h-1>Ze)return be("That place is outside the grid");let i=Tg(e.a.pieces,s);e.a.pieces.push({...t,cell:s,...i?{layer:i}:{}})}function lv(e,t){let n=Dr(e.spec,e.lib,t,e.pick.part,e.ref.slot,e.def);return n?n.startsWith("cannot go in")?hd({fits:e.lib.elements?.[t.replace(/~\d{1,2}@/,"@")]?.fits??[]},e.def.template):n.startsWith("stays in")?`${vn} It stays with the rest of its template.`:n==="cannot move inside itself"?`${vn} That spot is inside it.`:n.startsWith("is read by a script")?`${vn} The skin's script looks for it where it is.`:`${vn} This part stays where it is.`:null}function cv(e,t,n){if(!Fr(e,t,n))return null;let o=bn(t,n),s=o?e.scope?.[o]:void 0;return s?hd(Qa(s),t.template):`${vn} This spot does not take ${ut(n)}.`}function Mg(e,t){return(Gt(e.spec,e.lib).get(e.component)??[]).flatMap(o=>o.arrangement.pieces.filter(s=>!(t&&xd(o,t.slot)&&s.id===t.id)))}function dv(e,t,n,o,s){let r=pt(e.entry),i=bn(t.def,e),{block:l,...a}=e,c=n.def.blocks[r]?a:{...a,...i?{block:i}:{}};bn(n.def,c)!==i&&c.settings&&(delete c.settings,s.push(`${ut(c)} takes this spot's look, so its settings start fresh`));let p=Mg(n,{slot:o,id:o.id});if(p.some(d=>d.id===c.id)){let d=Ge(c.entry)?Qi(p,r):Ji(p);if(!d)return be(`This part of the skin has ${ut(c)} as many times as it can`);c.id=d}return c}function pv(e,t){let n=e.grid.cols,o=e.pieces.filter(r=>!r.hidden&&r.cell).map(r=>r.cell),s={...t,c:t.c+t.w};return s.c+s.w-1<=n&&!o.some(r=>Yo(r,s))?s:{...t,r:Math.min(Ze-t.h+1,Ag(e.pieces)+1)}}function Tg(e,t){let n=e.filter(o=>!o.hidden&&o.cell&&Yo(o.cell,t));return n.length?Math.min(fn,Math.max(...n.map(o=>o.layer??0))+1):0}function uv(e,t,n,o,s){let r=Math.floor(t/e),i=1;return Array.from({length:e},(l,a)=>{let c=a===e-1?t-i+1:r,p={c:i,w:c,r:n,h:1};return o&&(p.x=o),s&&(p.y=s),i+=c,p})}function nl(e,t,n,o,s){if(!kg(e,t,n,i=>nl(e,i,n,o,s),i=>{let l=e.parts[i.section],a=l&&n.parts[l.part]?.slots[i.slot];return a?an(e,i.section,a,i.slot).pieces.find(c=>c.id===i.id)??null:null}))switch(t.t){case"ratio":return be("Pick its shape in Style. Only pieces on a canvas keep a shape of their own");case"who":return be("Only pieces on a canvas pick who sees them");case"region":case"size":case"sideWidth":case"addBox":case"removeBox":return vu(e,t,n,o);case"drop":{let i=kt(e,t.piece,n,s),l=xd(t.piece,t.target.slot),a=l?i:kt(e,t.target.slot,n,s),c=$g(i,t.piece.id),p=l||$e(c.id)?c:dv(c,i,a,t.piece,o);vd(a,p,t.target),St(i),l||St(a);return}case"add":{let i=kt(e,t.target.slot,n,s),l=structuredClone(t.entry);Ge(l)||(l.kind==="link"?Sn(l.label)&&Rs(l.href):l.kind==="fact"?Sn(l.label)&&Number.isInteger(l.field)&&l.field>0:_s(l.text))||be("That piece needs its words checked");let a=Gt(e,n).get(i.component)??[],c=pt(l),{kept:p,drawn:d}=ec(e,a),u=[...js(p),...d.map(w=>({id:w,entry:w}))],h=Ge(l)?Qi(u,c):Ji(u);if(!h)return be(`This part of the skin has ${ut({entry:l})} as many times as it can`);let f=i.def.blocks[c]?void 0:t.block??a.map(w=>w.def.blocks[c]).find(w=>w),m=f?{block:f}:{},b=t.settings?ur(t.settings,c,be):void 0;vd(i,{id:h,entry:l,...m,...b?{settings:b}:{}},t.target),St(i);return}case"copy":{let i=kt(e,t.piece,n,s),l=On(i,t.piece.id);l.list!=="pieces"&&be("Show it first");let a=bn(i.def,l.piece);a&&n.scope?.[a]?.copyable===!1&&be(`${ut(l.piece)} holds a spot of its own, so it can't be copied`);let c=Mg(i),p=Ge(l.piece.entry)?Qi(c,pt(l.piece.entry)):Ji(c);if(!p)return be(`This part of the skin has ${ut(l.piece)} as many times as it can`);let{cell:d,layer:u,hidden:h,...f}=structuredClone(l.piece),m={...f,id:p};if(i.a.grid&&d){let b=pv(i.a,d),w=Tg(i.a.pieces,b);i.a.pieces.push({...m,cell:b,...w?{layer:w}:{}})}else i.a.pieces.splice(l.i+1,0,m);o.push(`${ut(m)} copied`),St(i);return}case"resize":{let i=kt(e,t.piece,n,s);yd(i),Lg(i,t.fine);let l=On(i,t.piece.id);l.list!=="pieces"&&be("Show it first");let a=l.piece.cell,c={...a,c:Math.round(t.c??a.c),r:Math.round(t.r??a.r),w:Math.round(t.w),h:Math.round(t.h)};(c.c<1||c.r<1)&&be("It does not fit there"),(c.w<1||c.h<1||c.c+c.w-1>i.a.grid.cols||c.r+c.h-1>Ze)&&be("It does not fit there"),l.piece.cell=c,St(i);return}case"align":{let i=kt(e,t.piece,n,s);yd(i);let l=On(i,t.piece.id);l.list!=="pieces"&&be("Show it first");let a={...l.piece.cell};for(let c of["x","y"]){if(!(c in t))continue;let p=t[c];p===void 0?delete a[c]:Cn.includes(p)?a[c]=p:be("Unknown line-up")}l.piece.cell=a,St(i);return}case"remove":{let i=kt(e,t.piece,n,s);if($e(t.piece.id)){let l=On(i,t.piece.id);i.a.pieces[l.i]={...l.piece,hidden:!0}}else $g(i,t.piece.id);St(i);return}case"dropEl":{if(!n.elements)return be("This library cannot move elements");let i=Hr(e,t.el),l=i&&Sg(e,n,i.key);if(l)return nl(e,{t:"drop",piece:{...l,id:`el:${t.el}`},target:t.target},n,o,s);i&&wd(e,i.key,c=>c.filter(p=>p.id!==`el:${t.el}`));let a=kt(e,t.target.slot,n,s);vd(a,{id:`el:${t.el}`,entry:es},t.target),St(a);return}case"hideEl":case"showEl":{let i=Hr(e,t.el),l=i&&Sg(e,n,i.key);if(l)return nl(e,{t:t.t==="hideEl"?"hide":"show",piece:{...l,id:`el:${t.el}`}},n,o,s);let a=`el:${t.el}`;if(t.t==="showEl"){if(!i)return be("It shows already");wd(e,i.key,p=>p.filter(d=>d.id!==a));return}if(i)return be("It is hidden already");if(!n.elements?.[t.el.replace(/~\d{1,2}@/,"@")]?.movable)return be("This part stays where it is");let c=t.el.replace(/\.\d+$/,"");if(c===t.el)return be("Hide the whole piece instead");wd(e,`el:${c}`,p=>[...p,{id:a,entry:es,hidden:!0}]);return}case"hide":case"show":{let i=kt(e,t.piece,n,s),l=On(i,t.piece.id);if(l.list==="held"==(t.t==="hide"))return be(t.t==="hide"?"It is hidden already":"It shows already");let a={...l.piece};t.t==="hide"?a.hidden=!0:(delete a.hidden,i.a.grid&&(!a.cell||a.cell.c+a.cell.w-1>i.a.grid.cols)&&(a.cell={c:1,w:i.a.grid.cols,r:Math.min(Ze,Ag(i.a.pieces)+1),h:1})),i.a.pieces[l.i]=a,St(i);return}case"layer":{let i=kt(e,t.piece,n,s);if(!i.a.grid)return be("Only pieces placed freely stack");let l=On(i,t.piece.id);l.list!=="pieces"&&be("Show it first");let a=l.piece.layer??0,c=i.a.pieces.filter(u=>u!==l.piece&&!u.hidden).map(u=>u.layer??0),p={front:Math.max(a,...c.map(u=>u+1)),back:Math.min(a,...c.map(u=>u-1)),forward:a+1,backward:a-1}[t.to],d=Math.max(-fn,Math.min(fn,p));if(d===a)return be(t.to==="front"||t.to==="forward"?"It is on top already":"It is at the back already");l.piece.layer=d,St(i);return}case"phoneHide":{let i=kt(e,t.piece,n,s),l=On(i,t.piece.id);if(l.list==="held")return be("It is hidden everywhere already");if(!!l.piece.phone?.hide===t.hide)return be(t.hide?"It is hidden on phones already":"It shows on phones already");let a={...l.piece};t.hide?a.phone={hide:!0}:delete a.phone,i.a.pieces[l.i]=a,Eg(i.a.pieces,Cg(i.a.pieces)),St(i);return}case"phoneOrder":{let i=kt(e,t.piece,n,s),l=On(i,t.piece.id);if(l.list==="held"||l.piece.phone?.hide)return be("It does not show on phones");let a=Cg(i.a.pieces),c=a.indexOf(l.piece),p=t.dir==="up"?c-1:c+1;if(p<0||p>=a.length)return be(t.dir==="up"?"It is first on phones already":"It is last on phones already");[a[c],a[p]]=[a[p],a[c]],Eg(i.a.pieces,a),St(i);return}case"freeUp":{let i=kt(e,t.slot,n,s);if(i.a.grid)return be("This spot already places pieces freely");let{lined:l,...a}=i.a;i.a=Br(a,i.def),St(i);return}case"lineUp":{let i=kt(e,t.slot,n,s);if(!i.a.grid&&i.a.lined)return be("This spot already keeps its pieces in a line");let l=({cell:c,layer:p,...d})=>d,a=i.a.pieces.filter(c=>!c.hidden);i.a.grid&&a.sort((c,p)=>$o(c.cell,p.cell)),i.a={pieces:[...a.map(l),...i.a.pieces.filter(c=>c.hidden).map(l)],lined:!0},St(i);return}case"finer":{let i=kt(e,t.slot,n,s);if(!i.a.grid)return be("Turn on Place freely first");if(i.a.grid.cols*2>oo)return be("The grid is as fine as it goes");i.a.grid={...i.a.grid,cols:i.a.grid.cols*2};for(let l of i.a.pieces)l.cell&&(l.cell={...l.cell,c:l.cell.c*2-1,w:l.cell.w*2});St(i);return}case"split":{let i=kt(e,t.piece,n,s),l=On(i,t.piece.id);l.list!=="pieces"&&be("Show it first");let a=pt(l.piece.entry),c=Xo[a];if(!c)return be(`${ut(l.piece)} does not split`);let p=Gt(e,n).get(i.component)??[],d=new Set(js(p).map(h=>h.id)),u=c.filter(h=>i.def.kinds.includes(h)&&!d.has(h));if(u.length||be("Nothing to split into here"),i.a.grid){let h=l.piece.cell;h.w<u.length&&be(`Make it at least ${u.length} columns wide first`);let f=uv(u.length,h.w,h.r,"start").map(m=>({...m,c:m.c+h.c-1,h:h.h}));i.a.pieces.splice(l.i,1,...u.map((m,b)=>({id:m,entry:m,cell:f[b]})))}else i.a.pieces.splice(l.i,1,...u.map(h=>({id:h,entry:h})));St(i);return}case"settings":{let i=kt(e,t.piece,n,s),l=On(i,t.piece.id);Ge(l.piece.entry)||be("Edit this piece's words instead");let a=ur(t.settings,pt(l.piece.entry),be);a?l.piece.settings=a:delete l.piece.settings,St(i);return}case"box":{let i=kt(e,t.slot,n,s);if(!i.a.grid)return be("Turn on Place freely first");let l={...i.a.grid},a=t.box,c=(p,d,u)=>p===void 0||Number.isInteger(p)&&p>=d&&p<=u;if((!c(a.cols,1,oo)||!c(a.rows,1,Ze)||!c(a.gapX,0,Ps)||!c(a.gapY,0,Ps)||!c(a.rowMin,0,Bi))&&be("That setting is out of range"),a.rows!==void 0&&(l.rows=a.rows),"rows"in a&&a.rows===void 0&&delete l.rows,a.gapX!==void 0&&(l.gapX=a.gapX),a.gapY!==void 0&&(l.gapY=a.gapY),a.rowMin!==void 0&&(l.rowMin=a.rowMin),a.cols!==void 0&&a.cols!==l.cols){let p=l.cols,d=a.cols,u=h=>{let f=Math.min(d,Math.floor((h.c-1)*d/p)+1),m=Math.max(1,Math.min(d-f+1,Math.round(h.w*d/p)));return{...h,c:f,w:m}};l.cols=d;for(let h of i.a.pieces)h.cell&&(h.cell=u(h.cell))}i.a.grid=l,St(i);return}case"reset":{let i=kt(e,t.slot,n,s),l=(Gt(e,n).get(i.component)??[]).filter(h=>!xd(h,t.slot)),a=new Map;for(let h of Gt(e,n).get(i.component)??[])for(let f of h.def.default)a.set(f,(a.get(f)??0)+1);let c=new Map;for(let h of js(l))Ge(h.entry)&&c.set(h.id,(c.get(h.id)??0)+1);let p=Vn(i.def),d=h=>(c.get(h.id)??0)<Math.max(1,a.get(h.id)??0),u=p.pieces.filter(h=>!d(h));for(let h of u)o.push(`${ut(h)} stays where you put it`);i.a={...p,pieces:p.pieces.filter(d)},St(i);return}}}var Ie=(e,t={},...n)=>{let o=document.createElement(e);for(let[s,r]of Object.entries(t))o.setAttribute(s,r);return o.append(...n),o},hv=e=>e.replace(/^mwb?-/,"").replace(/[-_]+/g," ").replace(/^./,t=>t.toUpperCase());function xi(e,t){let n=ea(e,t);return n?.cls?hv(n.cls.split(/\s+/)[0]):n?.tag?`${n.tag} element`:"Element"}var bo=(e,t)=>$e(t.id)?xi(e,t.id.slice(3)):ut(t);function Sd(e,t,n,o){let s=Ie("div",{class:"tune-layers",role:"tree","aria-label":"Layers"});e.append(s);let r=()=>{s.replaceChildren();let i=Gt(n.spec(),o).get(t)??[],l=n.selected(),a=(d,u)=>{let h=n.dispatch(d);if(!h.ok){u.append(Ie("p",{class:"tune-note tune-slot-error",role:"alert"},h.reason));return}r()},c=new Set;for(let{section:d,slot:u,def:h,arrangement:f}of i){c.add(h.template);let m=Ie("li",{role:"treeitem","aria-expanded":"true",class:"tune-layers-box"},Ie("span",{class:"tune-layers-label"},h.label)),b=Ie("ul",{role:"group"});if(m.append(b),n.phone){let y=h.kinds.filter(g=>!kn.includes(g));if(y.length){let g=Ie("select",{class:"tune-layers-add","aria-label":`Add a piece to ${h.label}`},Ie("option",{value:""},"Add a piece\u2026"),...y.map(v=>Ie("option",{value:v},ut({entry:v}))));g.addEventListener("change",()=>{let v=g.value;if(!v)return;let x=Hn(f),S=f.grid?{kind:"cell",slot:{section:d,slot:u},cell:{c:1,w:f.grid.cols,r:Math.min(Ze,x.reduce((A,L)=>Math.max(A,L.cell?L.cell.r+L.cell.h-1:0),0)+1),h:1}}:{kind:"insert",slot:{section:d,slot:u},index:x.length};a({t:"add",entry:v,target:S},m)}),m.insertBefore(g,b)}}let w=Hn(f);f.grid&&w.sort((y,g)=>$o(y.cell,g.cell));for(let y of w){let g={section:d,slot:u,id:y.id},v=`${d}/${u}/${y.id}`,x=Ie("li",{role:"treeitem",class:"tune-layers-row","data-piece":v});l===v&&x.setAttribute("aria-selected","true");let S=Ie("button",{type:"button",class:"tune-link"},bo(o,y));S.addEventListener("click",()=>n.select(g));let A=Ie("button",{type:"button",class:"pv-btn tune-small","aria-label":`Hide ${bo(o,y)}`},"Hide");if(A.addEventListener("click",()=>a($e(y.id)?{t:"hideEl",el:y.id.slice(3)}:{t:"hide",piece:g},x)),x.append(S,A),!$e(y.id)){let L=bo(o,y),U=!!y.phone?.hide,X=Ie("button",{type:"button",class:"pv-btn tune-small","aria-pressed":String(U),"aria-label":`${U?"Show":"Hide"} ${L} on phones`},U?"Show on phones":"Hide on phones");if(X.addEventListener("click",()=>a({t:"phoneHide",piece:g,hide:!U},x)),x.append(X),!U){let de=Ie("button",{type:"button",class:"pv-btn tune-small","aria-label":`Move ${L} up on phones`},"Phone \u2191");de.addEventListener("click",()=>a({t:"phoneOrder",piece:g,dir:"up"},x));let Ce=Ie("button",{type:"button",class:"pv-btn tune-small","aria-label":`Move ${L} down on phones`},"Phone \u2193");Ce.addEventListener("click",()=>a({t:"phoneOrder",piece:g,dir:"down"},x)),x.append(de,Ce)}if(n.phone&&(Ge(y.entry)||En.test(y.id))){let de=Ie("button",{type:"button",class:"pv-btn tune-small","aria-label":`Copy ${L}`},"Copy");de.addEventListener("click",()=>a({t:"copy",piece:g},x)),x.append(de)}}if(f.grid&&!n.phone){let L=Ie("button",{type:"button",class:"pv-btn tune-small","aria-label":`Bring ${bo(o,y)} forward`},"\u2191");L.addEventListener("click",()=>a({t:"layer",piece:g,to:"forward"},x));let U=Ie("button",{type:"button",class:"pv-btn tune-small","aria-label":`Send ${bo(o,y)} back`},"\u2193");U.addEventListener("click",()=>a({t:"layer",piece:g,to:"backward"},x)),x.append(L,U)}if(Ds.test(y.id)||En.test(y.id)){let L=Ie("button",{type:"button",class:"pv-btn tune-small","aria-label":`Delete ${bo(o,y)}`},"Delete");L.addEventListener("click",()=>a({t:"remove",piece:g},x)),x.append(L)}b.append(x)}for(let y of $n(f)){let g={section:d,slot:u,id:y.id},v=Ie("li",{role:"treeitem",class:"tune-layers-row tune-layers-hidden","data-piece":`${d}/${u}/${y.id}`}),x=Ie("button",{type:"button",class:"pv-btn tune-small","aria-label":`Show ${bo(o,y)}`},"Show");x.addEventListener("click",()=>a($e(y.id)?{t:"showEl",el:y.id.slice(3)}:{t:"show",piece:g},v)),v.append(Ie("span",{},`${bo(o,y)} (hidden)`),x),b.append(v)}s.append(m)}let p=[];for(let[d,u]of Object.entries(n.spec().layout?.boxes??{}))if(d.startsWith("el:"))for(let h of $n(u)){let f=ea(o,h.id.slice(3));f&&f.fits.some(m=>c.has(m))&&p.push(h.id.slice(3))}if(p.length){let d=Ie("li",{role:"treeitem","aria-expanded":"true",class:"tune-layers-box"},Ie("span",{class:"tune-layers-label"},"Hidden parts")),u=Ie("ul",{role:"group"});for(let h of p){let f=Ie("li",{role:"treeitem",class:"tune-layers-row tune-layers-hidden","data-el":h}),m=Ie("button",{type:"button",class:"pv-btn tune-small","aria-label":`Show ${xi(o,h)}`},"Show");m.addEventListener("click",()=>a({t:"showEl",el:h},f)),f.append(Ie("span",{},`${xi(o,h)} (hidden)`),m),u.append(f)}d.append(u),s.append(d)}};return r(),e.append(Ie("p",{class:"tune-note"},"Phone \u2191 and Phone \u2193 change what phones show first. Screen readers keep the order the page has on a computer.")),{draw:r}}function Og(e,t,n,o){let s=Ie("div",{class:"tune-layers",role:"tree","aria-label":"Layers"});e.append(s);let r=()=>{s.replaceChildren();let i=`${t.part}/${t.slot}`,l=n.spec().layout?.canvases?.[i]??o.canvases?.[i];if(!l)return;let a=Ie("ul",{role:"group"});s.append(a);let c=new Map(l.pieces.map(u=>[u.id,u])),p=[...In(l),...l.pieces.filter(u=>!u.hidden&&!In(l).includes(u.id)).map(u=>u.id)],d=n.selected();for(let u of p){let h=c.get(u);if($e(h.id))continue;let f={section:t.section,slot:t.slot,id:u},m=`${t.section}/${t.slot}/${u}`,b=bo(o,h),w=Ie("li",{role:"treeitem",class:"tune-layers-row","data-piece":m});d===m&&w.setAttribute("aria-selected","true");let y=S=>{let A=n.dispatch(S);A.ok?r():w.append(Ie("p",{class:"tune-note tune-slot-error",role:"alert"},A.reason))},g=Ie("button",{type:"button",class:"tune-link"},b);g.addEventListener("click",()=>n.select(f));let v=!!h.phone?.hide,x=Ie("button",{type:"button",class:"pv-btn tune-small","aria-pressed":String(v),"aria-label":`${v?"Show":"Hide"} ${b} on phones`},v?"Show on phones":"Hide on phones");if(x.addEventListener("click",()=>y({t:"phoneHide",piece:f,hide:!v})),w.append(g,x),!v){let S=Ie("button",{type:"button",class:"pv-btn tune-small","aria-label":`Move ${b} up on phones`},"Phone \u2191");S.addEventListener("click",()=>y({t:"phoneOrder",piece:f,dir:"up"}));let A=Ie("button",{type:"button",class:"pv-btn tune-small","aria-label":`Move ${b} down on phones`},"Phone \u2193");A.addEventListener("click",()=>y({t:"phoneOrder",piece:f,dir:"down"})),w.append(S,A)}a.append(w)}};r()}var mv="http://www.w3.org/2000/svg",Cd=50,Ne=(e,t={},...n)=>{let o=document.createElement(e);for(let[s,r]of Object.entries(t))o.setAttribute(s,r);return o.append(...n),o},hr=(e,t)=>{let n=document.createElementNS(mv,e);for(let[o,s]of Object.entries(t))n.setAttribute(o,s);return n},wo=e=>Math.max(0,Math.min(Je,Math.round(e))),sl=(e,t)=>wo(t?Math.round(e/Cd)*Cd:e),Rg=new Map;function fv(e,t){let n=e.points;if(n.length>=Na)return{shape:e,index:-1};let o=0,s=1/0;for(let i=0;i<n.length;i++){let l=n[i],a=n[(i+1)%n.length],c=a.x-l.x,p=a.y-l.y,d=c||p?Math.max(0,Math.min(1,((t.x-l.x)*c+(t.y-l.y)*p)/(c*c+p*p))):0,u=Math.hypot(l.x+d*c-t.x,l.y+d*p-t.y);u<s&&([o,s]=[i,u])}let r=n.map(i=>({...i}));return delete r[o].c,r.splice(o+1,0,{x:wo(t.x),y:wo(t.y)}),{shape:{...e,points:r},index:o+1}}function _g(e,t){return e.points.length<=pi?e:{...e,points:e.points.filter((n,o)=>o!==t)}}function gv(e,t){let n=e.points[t];return n.x===Je/2?-1:e.points.findIndex((o,s)=>s!==t&&Math.abs(o.x-(Je-n.x))<=1&&Math.abs(o.y-n.y)<=1)}function Pg(e,t,n,o){let s=o?gv(e,t):-1,r=e.points.map(i=>({...i}));return r[t]={...r[t],x:wo(n.x),y:wo(n.y)},s>=0&&(r[s]={...r[s],x:wo(Je-n.x),y:wo(n.y)}),{...e,points:r}}function bv(e,t){let n=e.points.map(s=>({...s})),o=n[t];if(o.c)delete o.c;else{let s=n[(t+1)%n.length],r=(o.x+s.x)/2,i=(o.y+s.y)/2,l=r-Je/2,a=i-Je/2,c=Math.hypot(l,a)||1;o.c={x:wo(r+l/c*150),y:wo(i+a/c*150)},delete o.r}return{...e,points:n}}function ki(e,t,n,o=!0,s=!0){let r=o===!0?Object.fromEntries(Object.entries(gn).filter(([x])=>x!=="transparent").map(([x,S])=>[x,S.label])):o||{},i=Object.keys(o===!0?gn:r),l=o===!0?"border":Object.keys(r).includes("line")?"line":Object.keys(r)[0]??"",a=Rg.get(e)??{picked:0,snap:!0,mirror:!1};Rg.set(e,a);let c=t??vs.square.shape;a.picked>=c.points.length&&(a.picked=0);let p=Ne("div",{class:"tune-shape",role:"group","aria-label":"Shape"}),d=x=>{sr(x,i)||n(x,p)},u=Ne("label",{class:"tune-row tune-shape-start"},Ne("span",{class:"tune-slot-name"},"Start from")),h=Ne("select",{});h.append(Ne("option",{value:""},"Pick a starting shape"));for(let[x,S]of Object.entries(vs))h.append(Ne("option",{value:x},S.label));h.addEventListener("change",()=>{let x=vs[h.value];if(x){a.picked=0;let S={...x.shape};c.line&&(S.line=c.line),c.rot&&(S.rot=c.rot),d(S)}}),u.append(h);let f=hr("svg",{class:"tune-shape-board",viewBox:`-40 -40 ${Je+80} ${Je+80}`,tabindex:"0",role:"application","aria-label":"Shape points. Arrow keys move the picked point, Delete removes it."}),m=x=>{let S=f.getBoundingClientRect();if(!S.width||!S.height)return{x:0,y:0};let A=Je+80;return{x:(x.clientX-S.left)/S.width*A-40,y:(x.clientY-S.top)/S.height*A-40}},b=()=>{f.replaceChildren(hr("rect",{x:"0",y:"0",width:String(Je),height:String(Je),class:"tune-shape-frame"}),hr("path",{d:rr({points:c.points}),class:"tune-shape-fill"})),c.rot&&f.append(hr("path",{d:rr({points:c.points,rot:c.rot}),class:"tune-shape-turned"})),c.points.forEach((S,A)=>{let L=hr("circle",{cx:String(S.x),cy:String(S.y),r:A===a.picked?"34":"26",class:`tune-shape-point${A===a.picked?" is-picked":""}`,"data-i":String(A)});f.append(L)});let x=c.points[a.picked]?.c;x&&f.append(hr("rect",{x:String(x.x-24),y:String(x.y-24),width:"48",height:"48",class:"tune-shape-handle","data-handle":"1"}))},w=null;f.addEventListener("pointerdown",x=>{let S=x.target;if(S.getAttribute("data-handle"))w={i:a.picked,handle:!0};else if(S.hasAttribute("data-i"))a.picked=Number(S.getAttribute("data-i")),w={i:a.picked,handle:!1};else if(S.classList.contains("tune-shape-fill")||S.classList.contains("tune-shape-frame")){let A=m(x),L=fv(c,{x:sl(A.x,a.snap&&!x.altKey),y:sl(A.y,a.snap&&!x.altKey)});L.index>=0&&(a.picked=L.index,d(L.shape));return}w&&f.setPointerCapture?.(x.pointerId),b(),v()}),f.addEventListener("pointermove",x=>{if(!w)return;let S=m(x),A=a.snap&&!x.altKey,L={x:sl(S.x,A),y:sl(S.y,A)};if(w.handle){let U=c.points.map(X=>({...X}));U[w.i]={...U[w.i],c:L},c={...c,points:U}}else c=Pg(c,w.i,L,a.mirror);w.moved=!0,b()});let y=()=>{if(!w)return;let x=w.moved;w=null,x&&d(c)};f.addEventListener("pointerup",y),f.addEventListener("pointercancel",y),f.addEventListener("keydown",x=>{let S=c.points[a.picked];if(!S)return;let A=a.snap&&!x.altKey?Cd:10,L={ArrowLeft:[-A,0],ArrowRight:[A,0],ArrowUp:[0,-A],ArrowDown:[0,A]};if(L[x.key]){x.preventDefault();let[U,X]=L[x.key];d(Pg(c,a.picked,{x:S.x+U,y:S.y+X},a.mirror))}else x.key==="Delete"||x.key==="Backspace"?(x.preventDefault(),d(_g(c,a.picked))):x.key==="Tab"&&!x.shiftKey&&a.picked<c.points.length-1?(x.preventDefault(),a.picked++,b(),v()):x.key==="Tab"&&x.shiftKey&&a.picked>0&&(x.preventDefault(),a.picked--,b(),v())});let g=Ne("div",{class:"tune-shape-tools"}),v=()=>{g.replaceChildren();let x=c.points[a.picked],S=(G,V,W,xe=!1,le)=>{let Te=Ne("button",{type:"button",class:`pv-btn tune-small ${V}`},G);return xe&&(Te.disabled=!0),le!==void 0&&Te.setAttribute("aria-pressed",String(le)),Te.addEventListener("click",W),Te};if(g.append(Ne("p",{class:"tune-note"},`Point ${a.picked+1} of ${c.points.length}. Drag points to move them. Click the outline to add one.`),Ne("div",{class:"tune-row"},S("Remove point","tune-shape-remove",()=>d(_g(c,a.picked)),c.points.length<=pi),S(x?.c?"Straight line":"Curve the line after it","tune-shape-curve",()=>d(bv(c,a.picked))),S("Flip left to right","tune-shape-flip",()=>d(Wc(c,"x"))),S("Flip top to bottom","tune-shape-flipy",()=>d(Wc(c,"y"))))),x&&!x.c){let G=Ne("label",{class:"tune-row tune-shape-round"},Ne("span",{class:"tune-slot-name"},"Roundness")),V=Ne("input",{type:"range",min:"0",max:String(Fa),step:"10",value:String(x.r??0)});V.addEventListener("change",()=>{let W=c.points.map(le=>({...le})),xe=Number(V.value);xe?W[a.picked].r=xe:delete W[a.picked].r,d({...c,points:W})}),G.append(V),g.append(G)}let A=(G,V,W)=>{let xe=Ne("label",{class:`tune-row ${V}`}),le=Ne("input",{type:"checkbox"});return le.checked=a[W],le.addEventListener("change",()=>a[W]=le.checked),xe.append(le,` ${G}`),xe};g.append(A("Snap to a 5% grid (hold Alt to place freely)","tune-shape-snap","snap"),A("Mirror: move the matching point on the other side too","tune-shape-mirror","mirror"));let L=Ne("label",{class:"tune-row tune-shape-turn"},Ne("span",{class:"tune-slot-name"},"Turn")),U=Ne("input",{type:"range",min:"0",max:String(ui),step:"5",value:String(c.rot??0),"aria-label":"Turn in degrees"}),X=Ne("input",{type:"number",min:"0",max:String(ui),step:"1",value:String(c.rot??0),class:"tune-num","aria-label":"Turn in degrees"}),de=G=>{let V=(Math.round(G)%360+360)%360,W={...c};V?W.rot=V:delete W.rot,d(W)};U.addEventListener("change",()=>de(Number(U.value))),X.addEventListener("change",()=>de(Number(X.value)||0)),L.append(U,X," \xB0"),s&&g.append(L);let Ce=Ne("div",{class:"tune-row tune-shape-line"},Ne("span",{class:"tune-slot-name"},"Outline")),we=Ne("select",{"aria-label":"Outline width"});for(let G of[0,1,2,3,4,6,8,10,Ba]){let V=Ne("option",{value:String(G)},G?`${G} px`:"None");(c.line?.w??0)===G&&(V.selected=!0),we.append(V)}let M=Ne("select",{"aria-label":"Outline color"});for(let[G,V]of Object.entries(r)){let W=Ne("option",{value:G},V);(c.line?.color??l)===G&&(W.selected=!0),M.append(W)}let D=Ne("select",{"aria-label":"Outline style"});for(let[G,V]of Object.entries(Vc)){let W=Ne("option",{value:G},V);(c.line?.style??"solid")===G&&(W.selected=!0),D.append(W)}let Y=(G={})=>{let V=Number(we.value),W={...c};if(delete W.line,V){let xe=D.value,le={w:xe==="double"?Math.max(3,V):V,color:M.value};xe!=="solid"&&(le.style=xe);let Te=G.dash??c.line?.dash;xe==="dashed"&&Te&&(le.dash=Te);let se=G.opacity??c.line?.opacity;se!==void 0&&se<100&&(le.opacity=se),W.line=le}d(W)};for(let G of[we,M,D])G.addEventListener("change",()=>Y());if(Ce.append(we,M,D),o){g.append(Ce);let G=c.line;if(G?.style==="dashed"){let V=Ne("label",{class:"tune-row tune-shape-dash"},Ne("span",{class:"tune-slot-name"},"Dash length")),W=Ne("input",{type:"range",min:String(fo[0]),max:String(fo[1]),step:"1",value:String(G.dash??Math.max(fo[0],G.w*3))});W.addEventListener("change",()=>Y({dash:Number(W.value)})),V.append(W),g.append(V)}if(G){let V=Ne("label",{class:"tune-row tune-shape-strength"},Ne("span",{class:"tune-slot-name"},"Outline strength")),W=Ne("input",{type:"range",min:String(ws[0]),max:String(ws[1]),step:"5",value:String(G.opacity??100)});W.addEventListener("change",()=>Y({opacity:Number(W.value)})),V.append(W),g.append(V)}G?.style==="double"&&g.append(Ne("p",{class:"tune-note"},"A double outline needs 3 px or more."))}t&&g.append(Ne("div",{class:"tune-row"},S("Back to a plain box","tune-shape-reset",()=>n(null,p))))};return b(),v(),p.append(u,f,g),p}var Ed={test:io},wv=[{ratio:null,label:"Its own shape"},{ratio:1,label:"Square"},{ratio:3/4,label:"Tall (3 by 4)"},{ratio:2/3,label:"Taller (2 by 3)"},{ratio:4/3,label:"Wide (4 by 3)"},{ratio:16/9,label:"Wider (16 by 9)"},{ratio:3,label:"Banner (3 by 1)"}],ue=(e,t={},...n)=>{let o=document.createElement(e);for(let[s,r]of Object.entries(t))o.setAttribute(s,r);return o.append(...n),o};function Ng(e,t,n,o,s="main"){let r=e.parts[n]?.part;if(!r)return null;let i=`${r}/${s}`;return(e.layout?.canvases?.[i]??t.canvases?.[i])?.pieces.find(a=>a.id===o)??null}var $d=e=>typeof e.entry=="string"?e.entry:e.entry.kind,vv=(e,t)=>e.x<t.x+t.w&&t.x<e.x+e.w&&e.y<t.y+t.h&&t.y<e.y+e.h;function yv(e,t,n){if(n.block)return n.block;for(let o of Object.values(e.parts[t]?.slots??{}))if(o.blocks[$d(n)])return o.blocks[$d(n)];return null}function Fg(e,t,n,o,s={}){let r=ue("div",{class:"tune-slot tune-canvas-card"});e.append(r);let i=()=>{r.replaceChildren();let l=Ng(n.spec(),o,t.section,t.id,t.slot),a=l?typeof l.entry=="string"?l.entry:l.entry.kind:t.id,c=tt(t.section);r.append(ue("p",{class:"tune-note"},`Drag it anywhere in the ${c}. Drag a handle to resize it.`));let p=(g,v)=>{let x=n.dispatch(g);if(!x.ok){let S=v.querySelector(":scope > .tune-slot-error");S||v.append(S=ue("p",{class:"tune-note tune-slot-error",role:"alert"})),S.textContent=x.reason;return}r.isConnected&&i()};if(Ed.test(a)&&!(l&&ke(l))){let g=ue("div",{class:"tune-row tune-canvas-shape",role:"group","aria-label":"Shape"});g.append(ue("span",{class:"tune-slot-name"},"Shape"));for(let v of wv){let x=v.ratio===null?!l?.ratio:!!l?.ratio&&Math.abs(l.ratio-v.ratio)<.001,S=ue("button",{type:"button",class:"pv-btn tune-small","data-ratio":v.ratio===null?"own":String(+v.ratio.toFixed(4)),"aria-pressed":String(x)},v.label);S.addEventListener("click",()=>p({t:"ratio",piece:t,ratio:v.ratio},g)),g.append(S)}r.append(g)}if(l&&a in Ko&&r.append(Dg(l,a,t,p)),l&&a.replace(/~\d+$/,"")==="shapecustom"?r.append(zg(l,t,p)):l?.settings?.shape&&io(a)&&r.append(ue("p",{class:"tune-note"},"Your drawn shape frames this picture. Remove the shape to show the whole picture."),zg(l,t,p)),a==="image"&&t.section==="header"&&s.headerImage){let g=s.headerImage,v="Upload it to your board's File Manager, then paste its address.",x=ue("input",{type:"text",inputmode:"url",placeholder:"https://",spellcheck:"false","aria-label":"Header image address",class:"tune-canvas-pic"});x.value=g.get();let S=ue("p",{class:"tune-note"},g.get()?v:`No picture yet. ${v}`);x.addEventListener("change",()=>{let L=g.set(x.value.trim());S.textContent=L??v});let A=ue("div",{class:"tune-row"},ue("span",{class:"tune-slot-name"},"Picture"),x);r.append(A,S)}let d=n.spec().parts[t.section]?.part,u=d?`${d}/${t.slot}`:"",h=d?(n.spec().layout?.canvases?.[u]??o.canvases?.[u])?.pieces??[]:[];if(l&&d&&!Ed.test(a)&&!ke(l)&&h.some(g=>g!==l&&!g.hidden&&Ed.test($d(g))&&!ke(g)&&vv(g.frame,l.frame))){let g=ue("div",{class:"tune-slot-advice",role:"note"},ue("p",{class:"tune-note"},"Words over a picture can be hard to read. Check them in light and dark.")),v=yv(o,d,l);if(v&&s.shade){let x=`${v}@0`,S=s.shaded?.(x)??!1,A=ue("button",{type:"button",class:"pv-btn tune-small","aria-label":"Add a shade behind the words"},S?"Shade added":"Add a shade behind the words");A.disabled=S,A.addEventListener("click",()=>{s.shade(x),r.isConnected&&i()}),g.append(A)}r.append(g)}if(l&&!ke(l)){let g=ue("div",{class:"tune-row tune-canvas-who",role:"group","aria-label":"Shows to"});g.append(ue("span",{class:"tune-slot-name"},"Shows to"));for(let[v,x]of[[null,"Everyone"],["member","Members"],["guest","Guests"]]){let S=ue("button",{type:"button",class:"pv-btn tune-small","data-who":v??"all","aria-pressed":String((l.who??null)===v)},x);S.addEventListener("click",()=>p({t:"who",piece:t,who:v},g)),g.append(S)}r.append(g)}d&&hu(t.slot)&&o.parts[d]?.card&&xv(r,n,o,t.section,d,t.slot,p);let f=ue("div",{class:"tune-row tune-canvas-layer"}),m=ue("button",{type:"button",class:"pv-btn tune-small"},"Bring forward"),b=ue("button",{type:"button",class:"pv-btn tune-small"},"Send back");m.addEventListener("click",()=>p({t:"layer",piece:t,to:"forward"},f)),b.addEventListener("click",()=>p({t:"layer",piece:t,to:"backward"},f)),f.append(m,b),r.append(f);let y=!!(d&&n.spec().layout?.canvases?.[u])||!d?h.filter(g=>g.hidden):pn(o,d,t.slot).flatMap(([g,v])=>$n(an(n.spec(),t.section,v,g)));if(y.length){let g=ue("ul",{class:"tune-slot-held"});for(let v of y){let x=v.id.startsWith("el:")?xi(o,v.id.slice(3)):ut({entry:v.entry}),S=ue("li",{"data-piece":v.id},ue("span",{class:"tune-slot-name"},x)),A=ue("button",{type:"button",class:"pv-btn tune-small","aria-label":`Show ${x}`},"Show");A.addEventListener("click",()=>p({t:"show",piece:{section:t.section,slot:t.slot,id:v.id}},S)),S.append(A),g.append(S)}r.append(ue("p",{class:"tune-slot-title"},`Taken off the ${c}`),g)}};i()}function xv(e,t,n,o,s,r,i){let l=t.spec().layout?.canvases,a=Dn(l,s).length?l:n.canvases,c=Dn(a,s),p=rn.filter(b=>c.includes(b)),d=Gi(a,s),u=b=>({t:"zone",section:o,op:b}),h=ue("div",{class:"tune-canvas-zones",role:"group","aria-label":"Columns and bars"});h.append(ue("p",{class:"tune-slot-title"},"Columns and bars"));let f=p.indexOf(r);if(f>=0&&p.length>1){let b=ue("div",{class:"tune-row tune-zone-width"}),w=`Width of the ${Nn[r].toLowerCase()}`,y=Ns-zn*(p.length-1),g=ue("input",{type:"range",min:String(zn),max:String(y),step:"1","aria-label":w}),v=ue("input",{type:"number",min:String(zn),max:String(y),step:"1","aria-label":`${w}, of ${Ns}`,class:"tune-num"});g.value=v.value=String(d[f]);let x=S=>i(u({op:"width",zone:r,cols:Math.max(zn,Math.min(y,Math.round(S)))}),b);g.addEventListener("input",()=>v.value=g.value),g.addEventListener("change",()=>x(Number(g.value))),v.addEventListener("change",()=>x(Number(v.value))),b.append(ue("span",{class:"tune-slot-name"},"Width"),g,v,ue("span",{class:"tune-note"},`of ${Ns}`)),h.append(b)}let m=ue("div",{class:"tune-row"});if(p.length<rn.length){let b=ue("button",{type:"button",class:"pv-btn tune-small","data-zone-op":"add"},"Add a column");b.addEventListener("click",()=>i(u({op:"addColumn"}),h)),m.append(b)}if(p.length>1)for(let b of p){let w=ue("button",{type:"button",class:"pv-btn tune-small","data-zone-op":`remove-${b}`},`Remove the ${Nn[b].toLowerCase()}`);w.addEventListener("click",()=>i(u({op:"removeColumn",zone:b}),h)),m.append(w)}for(let b of["top","bottom"]){let w=c.includes(b),y=Nn[b].toLowerCase(),g=ue("button",{type:"button",class:"pv-btn tune-small","data-zone-op":`${b}-${w?"hide":"show"}`},w?`Hide the ${y}`:`Show the ${y}`);g.addEventListener("click",()=>i(u({op:"bar",bar:b,show:!w}),h)),m.append(g)}h.append(m),c.some(b=>b==="top"||b==="bottom")&&h.append(ue("p",{class:"tune-note"},"Only an empty bar can be hidden.")),e.append(h)}function Bg(e,t,n,o){let s=ue("div",{class:"tune-slot tune-stamp-card"}),r=()=>{s.replaceChildren();let i=Ng(n.spec(),o,t.section,t.id,t.slot),l=i?typeof i.entry=="string"?i.entry:i.entry.kind:"";!i||!(l in Ko)||s.append(Dg(i,l,t,(a,c)=>{let p=n.dispatch(a);p.ok?s.isConnected&&r():c.append(ue("p",{class:"tune-note tune-slot-error",role:"alert"},p.reason))}))};r(),s.childElementCount&&e.prepend(s)}var Ig=[{v:null,label:"The skin's own"},{v:0,label:"Plain"},{v:.35,label:"Light"},{v:.7,label:"Rich"},{v:1,label:"Full"}],kv={ornline:[{v:void 0,label:"Points right"},{v:1,label:"Points left"}],orncorner:[{v:void 0,label:"Top left"},{v:1,label:"Top right"},{v:2,label:"Bottom right"},{v:3,label:"Bottom left"}]};function zg(e,t,n){return ki(`${t.section}/${t.slot??""}/${e.id}`,e.settings?.shape,(o,s)=>{let r={...e.settings??{}};delete r.shape;let i=o?{...r,shape:o}:r;n({t:"settings",piece:t,settings:Object.keys(i).length?i:null},s)})}function Dg(e,t,n,o){let s=ue("div",{class:"tune-stamp",role:"group","aria-label":"Ornament"}),r={...e.settings?.stamp??{}},i=(d,u)=>{let h=Object.fromEntries(Object.entries(d).filter(([,b])=>b!==void 0)),f={...e.settings??{}};delete f.stamp;let m=Object.keys(h).length?{...f,stamp:h}:f;o({t:"settings",piece:n,settings:Object.keys(m).length?m:null},u)},l=(d,u,h,f,m)=>{let b=ue("label",{class:`tune-row ${u}`},ue("span",{class:"tune-slot-name"},d)),w=ue("select",{});for(let[y,g]of h){let v=ue("option",{value:y},g);y===f&&(v.selected=!0),w.append(v)}return w.addEventListener("change",()=>m(w.value,b)),b.append(w),b};s.append(l("Style","tune-stamp-family",[["","The skin's own"],...ko.map(d=>[d,Pi[d]])],r.family??"",(d,u)=>i({...r,family:d||void 0},u)),l("Detail","tune-stamp-detail",Ig.map(d=>[d.v===null?"":String(d.v),d.label]),r.ornate===void 0?"":String(Ig.find(d=>d.v===r.ornate)?.v??""),(d,u)=>i({...r,ornate:d===""?void 0:Number(d)},u)));let a=ue("div",{class:"tune-row tune-stamp-design"},ue("span",{class:"tune-slot-name"},"Design")),c=ue("button",{type:"button",class:"pv-btn tune-small"},"Another design");if(c.addEventListener("click",()=>i({...r,seed:Math.floor(Math.random()*Ii)},a)),a.append(c),r.seed!==void 0){let d=ue("button",{type:"button",class:"pv-btn tune-small"},"The skin's own");d.addEventListener("click",()=>i({...r,seed:void 0},a)),a.append(d)}s.append(a);let p=kv[t];if(p){let d=ue("div",{class:"tune-row tune-stamp-turn",role:"group","aria-label":t==="ornline"?"Which way it points":"Which corner"});d.append(ue("span",{class:"tune-slot-name"},t==="ornline"?"Points":"Corner"));for(let u of p){let h=ue("button",{type:"button",class:"pv-btn tune-small","data-turn":String(u.v??0),"aria-pressed":String(r.turn===u.v)},u.label);h.addEventListener("click",()=>i({...r,turn:u.v},d)),d.append(h)}s.append(d)}return s.append(ue("p",{class:"tune-note"},"Its color is the Fill color in Style.")),s}var Hg=/image|portrait|avatar|picture|photo/,Sv={start:"Start",center:"Middle",end:"End"},mr=null,Se=(e,t={},...n)=>{let o=document.createElement(e);for(let[s,r]of Object.entries(t))o.setAttribute(s,r);return o.append(...n),o};function Rn(e,t,n=!1){let o=Se("button",{type:"button",class:"pv-btn tune-small","aria-label":t},e);return o.disabled=n,o}function jg(e,t,n,o,s={}){let r=Se("div",{class:"tune-slot"});e.append(r);let i="id"in t?t.id:null,l=()=>{r.replaceChildren();let a=n.spec().parts[t.section],c=a&&o.parts[a.part]?.slots[t.slot];if(!a||!c)return;let p={section:t.section,slot:t.slot},d=an(n.spec(),t.section,c,t.slot),u=`${p.section}/${p.slot}`,h=s.label??c.label;r.classList.toggle("tune-grid",!!d.grid);let f=(v,x,S)=>{let A=n.dispatch(v);if(!A.ok){let L=x.querySelector(":scope > .tune-slot-error");L||x.append(L=Se("p",{class:"tune-note tune-slot-error",role:"alert"})),L.textContent=A.reason;return}S&&(mr=`${u}/${S}`),r.isConnected&&l()};r.append(Se("p",{class:"tune-slot-title"},`${h}: ${d.grid?"pieces placed freely":"pieces in order"}`));let m=Se("div",{class:"tune-row tune-slot-free"}),b=Se("input",{type:"checkbox",id:`free-${u.replace("/","-")}`});if(b.checked=!!d.grid,b.addEventListener("change",()=>f(b.checked?{t:"freeUp",slot:p}:{t:"lineUp",slot:p},m)),m.append(b,Se("label",{for:b.id},"Place freely")),d.grid&&d.grid.cols*2<=oo){let v=Rn("Finer grid",`Finer grid: ${d.grid.cols*2} columns`);v.addEventListener("click",()=>f({t:"finer",slot:p},m)),m.append(v)}r.append(m),!d.grid&&!d.lined&&r.append(Se("p",{class:"tune-note"},"Drop a piece anywhere in this spot to place it freely."));let w=Se("ol",{class:"tune-slot-list"}),y=Hn(d),g=$n(d);if((!i||!y.some(v=>v.id===i))&&(i=y[0]?.id??null),y.forEach((v,x)=>{let S={...p,id:v.id},A=ut(v),L=Se("li",{tabindex:"0","data-piece":v.id,"aria-label":A});"id"in t&&v.id===t.id&&L.classList.add("tune-slot-focus"),L.append(Se("span",{class:"tune-slot-name"},A));let U=Se("div",{class:"tune-piece-tools"});if(d.grid){if(v.id!==i){let we=Rn("Place",`Place ${A}`);we.addEventListener("click",()=>{i=v.id,mr=`${u}/${v.id}`,l()}),U.append(we)}}else{let we=Rn("\u2191",`Move ${A} up`,x===0),M=Rn("\u2193",`Move ${A} down`,x===y.length-1);we.addEventListener("click",()=>f({t:"drop",piece:S,target:{kind:"insert",slot:p,index:x-1}},L)),M.addEventListener("click",()=>f({t:"drop",piece:S,target:{kind:"insert",slot:p,index:x+1}},L)),U.append(we,M)}let X=Rn("Hide",`Hide ${A}`);X.addEventListener("click",()=>f({t:"hide",piece:S},L));let de=Rn("Take out",`Take out ${A}`);if(de.addEventListener("click",()=>f({t:"remove",piece:S},L)),U.append(X,de),L.append(U),L.addEventListener("keydown",we=>{if(we.target!==L)return;let M=v.cell,D=null;if(!d.grid)we.key==="ArrowUp"&&x>0&&(D={t:"drop",piece:S,target:{kind:"insert",slot:p,index:x-1}}),we.key==="ArrowDown"&&x<y.length-1&&(D={t:"drop",piece:S,target:{kind:"insert",slot:p,index:x+1}});else if(M){let G={ArrowLeft:{c:M.c-1},ArrowRight:{c:M.c+1},ArrowUp:{r:M.r-1},ArrowDown:{r:M.r+1}}[we.key];G&&(D={t:"drop",piece:S,target:{kind:"cell",slot:p,cell:{...M,...G}}})}D&&(we.preventDefault(),f(D,L,v.id))}),d.grid&&v.cell&&v.id===i){L.append(Cv(S,v.cell,d.grid.cols,f));let we=Se("div",{class:"tune-row tune-slot-layer"},Se("span",{},`Layer ${v.layer??0}`));for(let[G,V]of[["forward","Bring forward"],["backward","Send back"]]){let W=Rn(V,`${V}: ${A}`);W.addEventListener("click",()=>f({t:"layer",piece:S,to:G},we,S.id)),we.append(W)}L.append(we);let M=pt(v.entry),D=y.filter(G=>G!==v&&G.cell&&Yo(G.cell,v.cell)).map(G=>pt(G.entry));if(Hg.test(M)?null:D.some(G=>Hg.test(G))?v:null){let G=Se("div",{class:"tune-slot-advice",role:"note"},Se("p",{class:"tune-note"},"Words over a picture can be hard to read. Check them in light and dark.")),V=c.blocks[M]?`${c.blocks[M]}@0`:null;if(V&&s.shade){let W=s.shaded?.(V)??!1,xe=Rn(W?"Shade added":"Add a shade behind the words","Add a shade behind the words",W);xe.addEventListener("click",()=>{s.shade(V),mr=`${u}/${v.id}`,l()}),G.append(xe)}L.append(G)}}let Ce=typeof v.entry=="string"?s.facts?.[pt(v.entry)]:void 0;Ce&&L.append(Ev(S,v.settings??{},Ce,f)),w.append(L)}),r.append(w),y.length||r.append(Se("p",{class:"tune-note"},"This spot is empty. Drag a piece here from Add pieces.")),g.length){let v=Se("div",{class:"tune-slot-held"},Se("p",{class:"tune-slot-title"},"Hidden")),x=Se("ul",{class:"tune-slot-list"});for(let S of g){let A={...p,id:S.id},L=ut(S),U=Se("li",{tabindex:"0","data-piece":S.id,"aria-label":`${L}, hidden. Press Enter to show it.`}),X=()=>f({t:"show",piece:A},U,S.id),de=Rn("Show",`Show ${L}`);de.addEventListener("click",X),U.addEventListener("keydown",Ce=>{Ce.key==="Enter"&&Ce.target===U&&(Ce.preventDefault(),X())}),U.append(Se("span",{class:"tune-slot-name"},L),Se("div",{class:"tune-piece-tools"},de)),x.append(U)}v.append(x),r.append(v)}if(n.spec().layout?.boxes[Ut(a.part,t.slot)]){let v=Se("button",{type:"button",class:"tune-slot-reset"},"Back to the layout's own pieces"),x=Se("div",{},v);v.addEventListener("click",()=>f({t:"reset",slot:p},x)),r.append(x)}if(mr?.startsWith(`${u}/`)){let v=mr.slice(u.length+1);mr=null,[...r.querySelectorAll("li[data-piece]")].find(x=>x.dataset.piece===v)?.focus()}};l()}function Cv(e,t,n,o){let s=Se("div",{class:"tune-cell"}),r={section:e.section,slot:e.slot},i=a=>({t:"drop",piece:e,target:{kind:"cell",slot:r,cell:{...t,...a}}}),l=[["Column",t.c,1,n-t.w+1,a=>i({c:a})],["Width",t.w,1,n-t.c+1,a=>({t:"resize",piece:e,w:a,h:t.h})],["Row",t.r,1,1/0,a=>i({r:a})],["Height",t.h,1,1/0,a=>({t:"resize",piece:e,w:t.w,h:a})]];for(let[a,c,p,d,u]of l){let h=Se("div",{class:"tune-row tune-stepper"},Se("span",{},a)),f=Rn("\u2212",`${a} down`,c<=p),m=Rn("+",`${a} up`,c>=d);f.addEventListener("click",()=>o(u(c-1),h,e.id)),m.addEventListener("click",()=>o(u(c+1),h,e.id)),h.append(f,Se("output",{"aria-label":a},String(c)),m),s.append(h)}for(let[a,c]of[["x","Line up across"],["y","Line up top to bottom"]]){let p=Se("div",{class:"tune-row"}),d=Se("select",{"aria-label":c});d.append(Se("option",{value:""},"Fill its cells"),...Cn.map(u=>Se("option",{value:u},Sv[u]))),d.value=t[a]??"",d.addEventListener("change",()=>o({t:"align",piece:e,[a]:d.value||void 0},p,e.id)),p.append(Se("label",{},c),d),s.append(p)}return s}function Ev(e,t,n,o){let s=Se("details",{class:"tune-slot-piece"},Se("summary",{},"Which facts show, and their words")),r=i=>{let l=structuredClone(t);i(l),l.hide&&!l.hide.length&&delete l.hide,l.labels&&!Object.keys(l.labels).length&&delete l.labels,o({t:"settings",piece:e,settings:l.hide||l.labels?l:null},s)};for(let i of n){let l=Se("div",{class:"tune-slot-fact"}),a=Se("input",{type:"checkbox","aria-label":`Show ${i.label}`});a.checked=!t.hide?.includes(i.role),a.addEventListener("change",()=>{let p=new Set(t.hide??[]);if(a.checked?p.delete(i.role):p.add(i.role),n.every(d=>p.has(d.role))){a.checked=!0;let d=s.querySelector(":scope > .tune-slot-error");d||s.append(d=Se("p",{class:"tune-note tune-slot-error",role:"alert"})),d.textContent="Keep at least one fact. To show none, take the piece out.";return}r(d=>d.hide=n.map(u=>u.role).filter(u=>p.has(u)))});let c=Se("input",{type:"text",maxlength:"40",placeholder:i.label,"aria-label":`Words for ${i.label}`});c.value=t.labels?.[i.role]??"",c.addEventListener("change",()=>{let p=c.value.trim();r(d=>{let u={...d.labels??{}};p&&p!==i.label?u[i.role]=p:delete u[i.role],d.labels=u})}),l.append(a,c),s.append(l)}return s.append(Se("p",{class:"tune-note"},"Leave the words blank to keep the layout's own.")),s}var rl="The layout's own",Kt=e=>`${e} px`,Bo=e=>e&&Object.values(e).some(t=>t!==void 0)?e:void 0,il=[["top","Top"],["right","Right"],["bottom","Bottom"],["left","Left"]],al=[["tl","Top left"],["tr","Top right"],["br","Bottom right"],["bl","Bottom left"]],Ld=[["t","Top"],["r","Right"],["b","Bottom"],["l","Left"]];function Wg(e,t){Av();let{el:n,row:o}=e,{now:s,set:r}=t,i=(M,D,Y,G,V,W,xe,le,Te,se=!1)=>{let ve=Math.min(W,Math.max(V,Math.round(G/xe)*xe)),ht=o(M,D,e.slider(V,W,xe,Y??ve,le,Qt=>{ht.classList.remove("tune-unset"),r(wr=>Te(wr,Qt))}));if(se&&ht.querySelectorAll("wa-slider, input").forEach(Qt=>Qt.disabled=!0),Y===void 0)ht.classList.add("tune-unset");else if(!se){let Qt=n("button",{type:"button",class:"tune-link"},"Use the layout's own");Qt.addEventListener("click",()=>r(wr=>Te(wr,void 0),!0)),ht.append(Qt)}return ht},l=(M,D,Y,G)=>o(M,D,e.checkbox(Y,G)),a=e.group("Fill",!1);e.color("Fill color",s.fill?.color,"",(M,D)=>M.fill=Bo({...M.fill,color:D}));let c=s.fill?.layers??[],p=(M,D)=>M.fill=Bo({...M.fill,layers:D.length?D:void 0});if(c.forEach((M,D)=>{let Y=n("div",{class:"tune-layer-head"});Y.append(n("strong",{},`Layer ${D+1}: ${M.kind==="gradient"?"gradient":"picture"}`));let G=se=>()=>r(ve=>{let ht=[...ve.fill?.layers??[]],[Qt]=ht.splice(D,1);ht.splice(se,0,Qt),p(ve,ht)},!0);for(let[se,ve,ht]of[["Up",D-1,D===0],["Down",D+1,D===c.length-1]]){let Qt=n("button",{type:"button",class:"tune-link"},se);Qt.disabled=ht,Qt.addEventListener("click",G(ve)),Y.append(Qt)}let V=n("button",{type:"button",class:"tune-link"},"Remove");V.addEventListener("click",()=>r(se=>p(se,(se.fill?.layers??[]).filter((ve,ht)=>ht!==D)),!0)),Y.append(V),a.append(Y);let W=(se,ve=!1)=>r(ht=>se(ht.fill.layers[D]),ve);if(M.kind==="gradient"){e.gradient(a,M.gradient,(se,ve)=>W(ht=>ht.kind==="gradient"&&se(ht.gradient),ve));return}let xe=n("input",{type:"url",class:"tune-text",placeholder:"https://",value:M.url,"aria-label":"Picture address"}),le=n("p",{class:"tune-note"});xe.addEventListener("change",()=>{let se=xe.value.trim();le.textContent=Wl(se)?"":"Use an address that starts with https:// and has no spaces, quotes or brackets.",Wl(se)&&W(ve=>ve.kind==="image"&&(ve.url=se))}),o(a,"Picture address",xe).append(le);let Te=typeof M.size=="string"?M.size:"pct";o(a,"Picture size",e.select([...Object.entries(eu).map(([se,ve])=>({value:se,label:ve})),{value:"pct",label:"A size I pick"}],Te,se=>W(ve=>ve.kind==="image"&&(ve.size=se==="pct"?{pct:100}:se),!0))),typeof M.size!="string"&&o(a,"Size",e.slider(10,400,5,M.size.pct,se=>`${se} %`,se=>W(ve=>ve.kind==="image"&&(ve.size={pct:se})))),o(a,"Across",e.slider(0,100,1,M.x,se=>`${se} %`,se=>W(ve=>ve.kind==="image"&&(ve.x=se)))),o(a,"Down",e.slider(0,100,1,M.y,se=>`${se} %`,se=>W(ve=>ve.kind==="image"&&(ve.y=se)))),o(a,"Repeat",e.select(Object.entries(tu).map(([se,ve])=>({value:se,label:ve})),M.repeat,se=>W(ve=>ve.kind==="image"&&(ve.repeat=se)))),o(a,"Stays put while scrolling",e.checkbox(!!M.fixed,se=>W(ve=>ve.kind==="image"&&(se?ve.fixed=!0:delete ve.fixed)))),o(a,"Picture strength",e.slider(0,100,5,Math.round((M.strength??1)*100),se=>`${se} %`,se=>W(ve=>ve.kind==="image"&&(se>=100?delete ve.strength:ve.strength=se/100))))}),c.length<Jp){let M=n("div",{class:"tune-actions"}),D=(G,V)=>{let W=n("button",{type:"button",class:"pv-btn"},G);W.addEventListener("click",()=>r(xe=>p(xe,[...xe.fill?.layers??[],V()]),!0)),M.append(W)},Y=t.roles;D("Add a gradient",()=>({kind:"gradient",gradient:{from:Y.accent,to:Y.surface,angle:135,shape:"linear",stops:[{color:Y.accent,at:0},{color:Y.surface,at:100}]}})),D("Add a picture",()=>({kind:"image",url:"https://",size:"cover",x:50,y:50,repeat:"none"})),a.append(M),a.append(n("p",{class:"tune-note"},"Layers sit top first. A picture needs its own https address. Pictures from Jcink's File Manager work."))}let d=e.group("Border",!1),u=s.borders,h=!il.some(([M])=>u?.[M])&&!t.memo.has(`split:border:${t.id}`),f=(M,D)=>{let Y=u?.[M];o(d,D,e.select([{value:"",label:rl},...Object.entries(Dl).map(([G,V])=>({value:G,label:V}))],Y?Y.width===0?"none":Y.style:"",G=>r(V=>{let W={...V.borders};G?W[M]=G==="none"?{width:0,style:"none",color:"border"}:{width:W[M]?.width||2,style:G,color:W[M]?.color??"border"}:delete W[M],V.borders=Bo(W)},!0))),Y&&Y.width>0&&(o(d,`${D} width`,e.slider(1,qp,1,Y.width,Kt,G=>r(V=>V.borders[M].width=G))),e.color(`${D} color`,Y.color,t.roles.border,(G,V)=>G.borders[M].color=V??"border"))};if(l(d,"Same on every side",h,M=>r(D=>{M?t.memo.delete(`split:border:${t.id}`):t.memo.add(`split:border:${t.id}`);let Y=D.borders;if(Y)if(M){let G=Y.all??il.map(([V])=>Y[V]).find(Boolean);D.borders=G?{all:G}:void 0}else Y.all&&(D.borders=Object.fromEntries(il.map(([G])=>[G,{...Y.all}])))},!0)),h)f("all","Border");else for(let[M,D]of il)f(M,`${D} border`);let m=s.outline;o(d,"Outline",e.select([{value:"",label:"None"},...Object.entries(Dl).filter(([M])=>M!=="none").map(([M,D])=>({value:M,label:D}))],m?.style??"",M=>r(D=>D.outline=M?{width:D.outline?.width??2,style:M,color:D.outline?.color??"accent",offset:D.outline?.offset??2}:void 0,!0))),m&&(o(d,"Outline width",e.slider(0,10,1,m.width,Kt,M=>r(D=>D.outline.width=M))),o(d,"Outline gap",e.slider(-10,20,1,m.offset,Kt,M=>r(D=>D.outline.offset=M))),e.color("Outline color",m.color,t.roles.accent,(M,D)=>M.outline.color=D??"accent"));let b=e.group("Corners",!1),w=s.corners,y=!al.some(([M])=>w?.[M]!==void 0)&&!t.memo.has(`split:corner:${t.id}`);l(b,"Same on every corner",y,M=>r(D=>{if(M?t.memo.delete(`split:corner:${t.id}`):t.memo.add(`split:corner:${t.id}`),!D.corners)return;let Y=D.corners??{},G=Y.all??al.map(([V])=>Y[V]).find(V=>V!==void 0)??t.seen.radius;D.corners=M?{all:G}:Object.fromEntries(al.map(([V])=>[V,Y[V]??G]))},!0));let g=M=>(D,Y)=>D.corners=Bo({...D.corners,[M]:Y});if(y)i(b,"Corners",w?.all,t.seen.radius,0,Ul,1,Kt,g("all"));else for(let[M,D]of al)i(b,D,w?.[M],w?.all??t.seen.radius,0,Ul,1,Kt,g(M));let v=e.group("Shadow",!1),x=s.shadows;if(o(v,"Shadow",e.select([{value:"",label:rl},{value:"none",label:"No shadow"},{value:"own",label:"My own shadows"}],x===void 0?"":x.length?"own":"none",M=>r(D=>D.shadows=M===""?void 0:M==="none"?[]:D.shadows?.length?D.shadows:[Vg()],!0))),(x??[]).forEach((M,D)=>{let Y=(le,Te=!1)=>r(se=>le(se.shadows[D]),Te),G=n("div",{class:"tune-layer-head"});G.append(n("strong",{},`Shadow ${D+1}`));let V=n("button",{type:"button",class:"tune-link"},"Remove");V.addEventListener("click",()=>r(le=>le.shadows=le.shadows.filter((Te,se)=>se!==D),!0)),G.append(V),v.append(G);let W=o(v,"Where it falls",e.slider(0,359,1,M.angle,le=>`${le}\xB0`,le=>{xe.set(le),Y(Te=>Te.angle=le)})),xe=$v(n,M.angle,le=>{let Te=W.querySelector("input.tune-num");Te&&(Te.value=String(le));let se=W.querySelector("wa-slider");se&&(se.value=le),Y(ve=>ve.angle=le)});W.prepend(xe.node),o(v,"Distance",e.slider(0,60,1,M.distance,Kt,le=>Y(Te=>Te.distance=le))),o(v,"Softness",e.slider(0,80,1,M.blur,Kt,le=>Y(Te=>Te.blur=le))),o(v,"Spread",e.slider(-20,40,1,M.spread,Kt,le=>Y(Te=>Te.spread=le))),o(v,"Strength",e.slider(0,100,1,Math.round(M.strength*100),le=>`${le} %`,le=>Y(Te=>Te.strength=le/100))),e.color("Shadow color",M.color,"#000000",(le,Te)=>le.shadows[D].color=Te??{light:"#000000",dark:"#000000"}),o(v,"Inside the box",e.checkbox(!!M.inset,le=>Y(Te=>le?Te.inset=!0:delete Te.inset)))}),x?.length&&x.length<Yp){let M=n("button",{type:"button",class:"pv-btn"},"Add another shadow");M.addEventListener("click",()=>r(D=>D.shadows=[...D.shadows??[],Vg()],!0)),v.append(M)}let S=e.group("Spacing",!1),A=s.padding,L=!Ld.some(([M])=>A?.[M]!==void 0)&&!t.memo.has(`split:pad:${t.id}`);l(S,"Same room on every side",L,M=>r(D=>{if(M?t.memo.delete(`split:pad:${t.id}`):t.memo.add(`split:pad:${t.id}`),!D.padding)return;let Y=D.padding??{};D.padding=M?{all:Y.t??Y.l??Y.all??t.seen.padY}:{t:Y.all??t.seen.padY,r:Y.all??t.seen.padX,b:Y.all??t.seen.padY,l:Y.all??t.seen.padX}},!0));let U=M=>(D,Y)=>D.padding=Bo({...D.padding,[M]:Y});if(L)i(S,"Room inside",A?.all,t.seen.padY,0,jl,1,Kt,U("all"));else for(let[M,D]of Ld)i(S,`Room inside, ${D.toLowerCase()}`,A?.[M],M==="l"||M==="r"?t.seen.padX:t.seen.padY,0,jl,1,Kt,U(M));for(let[M,D]of Ld)i(S,`Room outside, ${D.toLowerCase()}`,s.margin?.[M],0,0,Qp,1,Kt,(Y,G)=>Y.margin=Bo({...Y.margin,[M]:G}));let X=e.group("Size",!1),de=s.box;if(t.framed){if(X.append(n("p",{class:"tune-note"},"Its frame on the page sets its size. Drag a handle to resize it, and the pieces under it move down to make room.")),de){let M=n("button",{type:"button",class:"tune-link"},"Clear the old size settings");M.addEventListener("click",()=>r(D=>delete D.box,!0)),X.append(M)}}else{let M=V=>W=>{let xe={...W.box};V(xe),W.box=Bo(xe)},D=de?.w;o(X,"Width",e.select([{value:"",label:rl},{value:"auto",label:"As wide as its words"},{value:"px",label:"Pixels"},{value:"pct",label:"A share of the space"}],D===void 0?"":D==="auto"?"auto":"px"in D?"px":"pct",V=>r(M(W=>W.w=V===""?void 0:V==="auto"?"auto":V==="px"?{px:Math.max(so[0],Math.round(t.seen.width??200))}:{pct:100}),!0))),D&&D!=="auto"&&"px"in D&&o(X,"Width in pixels",e.slider(so[0],_r,1,D.px,Kt,V=>r(M(W=>W.w={px:V})))),D&&D!=="auto"&&"pct"in D&&o(X,"Share",e.slider(1,100,1,D.pct,V=>`${V} %`,V=>r(M(W=>W.w={pct:V}))));let Y=de?.h,G=e.select([{value:"",label:rl},{value:"auto",label:"As tall as what it holds"},{value:"px",label:"Pixels"}],Y===void 0?"":Y==="auto"?"auto":"px",V=>r(M(W=>W.h=V===""?void 0:V==="auto"?"auto":{px:120}),!0));G.disabled=t.guarded,o(X,"Height",G),Y&&Y!=="auto"&&!t.guarded&&o(X,"Height in pixels",e.slider(1,_r,1,Y.px,Kt,V=>r(M(W=>W.h={px:V})))),i(X,"Least height",de?.minH,0,0,_r,1,Kt,(V,W)=>M(xe=>xe.minH=W)(V)),i(X,"Most width",de?.maxW,t.seen.width??600,so[0],_r,1,Kt,(V,W)=>M(xe=>xe.maxW=W)(V)),X.append(n("p",{class:"tune-note"},"On phones nothing runs wider than the screen."))}let Ce=e.group("Effects",!1),we=["blur","rotate"];for(let[M,D]of Object.entries(nu)){let Y=t.guarded&&we.includes(M),G=M==="brightness"||M==="contrast"||M==="saturate"?100:0,V=M==="rotate"&&t.shape,W=M==="rotate"&&!V?-Vl:D.min,xe=M==="rotate"&&!V?Vl:D.max;i(Ce,V?"Turn":D.label,s.effects?.[M],G,W,xe,1,le=>`${le} ${D.unit}`,(le,Te)=>le.effects=Bo({...le.effects,[M]:Te}),Y)}return t.guarded&&Ce.append(n("p",{class:"tune-note"},"This holds Jcink's ad or copyright notice, so it can't be hidden, faded, blurred, tilted or cut.")),Ce}var Vg=()=>({angle:90,distance:4,blur:12,spread:0,color:{light:"#000000",dark:"#000000"},strength:.2});function $v(e,t,n){let o=e("div",{class:"tune-dial",role:"slider",tabindex:"0","aria-label":"Where the shadow falls","aria-valuemin":"0","aria-valuemax":"359"}),s=e("span",{class:"tune-dial-dot","aria-hidden":"true"});o.append(s);let r=t,i=a=>{r=(Math.round(a)%360+360)%360,o.setAttribute("aria-valuenow",String(r)),o.setAttribute("aria-valuetext",`${r} degrees`),s.style.transform=`rotate(${r}deg) translateX(14px)`};i(t);let l=a=>{let c=o.getBoundingClientRect();i(Math.atan2(a.clientY-(c.top+c.height/2),a.clientX-(c.left+c.width/2))*180/Math.PI),n(r)};return o.addEventListener("pointerdown",a=>{o.setPointerCapture(a.pointerId),l(a);let c=p=>l(p);o.addEventListener("pointermove",c),o.addEventListener("pointerup",()=>o.removeEventListener("pointermove",c),{once:!0})}),o.addEventListener("keydown",a=>{let c=a.shiftKey?15:5;if(a.key==="ArrowRight"||a.key==="ArrowUp")i(r+c);else if(a.key==="ArrowLeft"||a.key==="ArrowDown")i(r-c);else return;a.preventDefault(),n(r)}),{node:o,set:i}}var Lv=[".tune-layer-head { display: flex; align-items: center; gap: 8px; margin: 10px 0 4px; }",".tune-layer-head strong { flex: 1; font-size: 13px; }",".tune-text { width: 100%; box-sizing: border-box; font: inherit; padding: 4px 6px; border: 1px solid currentColor; border-radius: 4px; }",".tune-dial { position: relative; width: 36px; height: 36px; flex: none; border-radius: 50%; border: 2px solid currentColor; cursor: grab; touch-action: none; margin-right: 8px; }",".tune-dial:focus-visible { outline: 2px solid currentColor; outline-offset: 2px; }",".tune-dial-dot { position: absolute; left: 50%; top: 50%; width: 8px; height: 8px; margin: -4px 0 0 -4px; border-radius: 50%; background: currentColor; }"].join(`
`);function Av(){if(document.getElementById("mw-style-box-css"))return;let e=document.createElement("style");e.id="mw-style-box-css",e.textContent=Lv,document.head.append(e)}function ll(e){return e.split(/[:(]/)[0].trim()}var Ad=e=>e.toLowerCase().replace(/[’']s\b/g,"").split(/[^a-z0-9]+/).filter(t=>t&&!["the","a","an","of","link","full","web","address","text","long"].includes(t));function Mv(e,t,n){let o=Ad(n);if(!o.length)return 0;let s=[Ad(ll(t)),Ad(e.replace(/([a-z])([A-Z])/g,"$1 $2"))],r=0;for(let i of s){if(!i.length)continue;if(i.join(" ")===o.join(" "))return 1;let l=i.filter(a=>o.includes(a)).length;r=Math.max(r,l/Math.max(i.length,o.length))}return r}function Ug(e,t,n={}){let o={},s=new Set;for(let[i,l]of Object.entries(n))i in e&&(o[i]=l,s.add(l));let r=[];for(let[i,l]of Object.entries(e))if(!(i in o||i.startsWith("field_")))for(let a of t){let c=Mv(i,l.label,a.name);c>=.5&&r.push({role:i,id:a.id,s:c})}r.sort((i,l)=>l.s-i.s);for(let i of r)i.role in o||s.has(i.id)||(o[i.role]=i.id,s.add(i.id));return o}function Gg(){try{return(JSON.parse(localStorage.getItem("musewith-brief")??"{}").board?.fields??[]).flatMap(t=>Number.isInteger(t.id)&&t.id>0&&t.id<1e3?[{id:t.id,name:typeof t.name=="string"?t.name.slice(0,60):""}]:[])}catch{return[]}}var Tv={text:"A short answer, one line",long:"Long text, several paragraphs",url:"A full web address, starting with https://"};function Zg(e,t){return Object.entries(e).map(([n,o])=>{let s=n.match(/^field_(\d+)$/),r=s?o.label.replace(/\s*\(field \d+\)$/,""):o.label.split(/[:(]/)[0].trim(),i=o.label.indexOf(":"),l=s||i<0?"":o.label.slice(i+1).trim();return{role:n,name:r,about:l?l.charAt(0).toUpperCase()+l.slice(1):"",answer:Tv[o.kind],field:s?Number(s[1]):t[n]??null}})}var Si=e=>e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");function Xg(e,t){let n=t.filter(r=>r.field!==null),o=t.filter(r=>r.field===null),s=r=>`<li><h3>${Si(r.name)}${r.field!==null?` <span class="num">field ${r.field}</span>`:""}</h3>${r.about?`<p>${Si(r.about)}</p>`:""}<p class="kind">${Si(r.answer)}</p></li>`;return`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${Si(e)}: field sheet</title>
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
<h1>${Si(e)}: field sheet</h1>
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
`}var qt=4.5,Kg=12,Md=[["text","background"],["text","surface"],["text","card"],["textMuted","background"],["textMuted","surface"],["link","background"],["link","surface"],["onAccent","accent"],["text","panel"]];function Do(e,t,n){let o=n??e.tokens.themes[t];if(!o)return null;let s=e.tokens.panelOpacity[t];return{...o,panel:Wn(o.background,o.panel??o.surface,s.panel),card:Wn(o.background,o.card??o.surfaceAlt,s.card)}}function qg(e){let t=[],n=[...["light","dark"].map(o=>({label:o,name:o,roles:Do(e,o)})),...(e.tokens.themes.extra??[]).map(o=>({label:o.name,name:o.base,roles:Do(e,o.base,o.colors)}))];for(let{label:o,name:s,roles:r}of n){if(!r)continue;for(let[l,a]of Md){let c=rt(r[l],r[a]);c<qt&&t.push({check:"contrast",severity:"advice",message:`${o} theme: ${l} on ${a} is ${c.toFixed(2)}:1, needs ${qt}:1`})}let i=e.tokens.backdrop?.kind==="gradient"?e.tokens.backdrop.gradient?.[s]:void 0;if(i){let l=on(i);l.forEach((a,c)=>{let p=c===0?"start":c===l.length-1?"end":`color ${c+1}`,d=rt(r.text,a.color);d<qt&&t.push({check:"contrast",severity:"advice",message:`${o} theme: text on the gradient's ${p} ${p.startsWith("color")?"":"color "}is ${d.toFixed(2)}:1, needs ${qt}:1`.replace("  "," ")})})}for(let[l,a]of Object.entries(e.tokens.groupColors)){let c=typeof a=="string"?a:a[s];for(let p of["background","surface"]){let d=rt(c,r[p]);d<qt&&t.push({check:"contrast",severity:"advice",message:`${o} theme: group ${l} color on ${p} is ${d.toFixed(2)}:1, needs ${qt}:1`})}}for(let l of e.tokens.prefixes){let a=rt(l.color,r.surface);a<qt&&t.push({check:"contrast",severity:"advice",message:`${o} theme: prefix "${l.label}" on surface is ${a.toFixed(2)}:1, needs ${qt}:1`})}}return t.push(...Ov(e)),t}function Ci(e,t,n){if(!t)return null;if(typeof t!="string")return t[n];let o=Do(e,n);return!o||t==="transparent"?null:t==="borderStrong"?o.borderStrong??Wn(o.border,o.text,.5):o[t]??null}function cl(e,t,n,o){let s=e.tokens.elements?.[t];if(!s||s.hide||!e.tokens.themes[n])return null;let r=s.fill?.layers??[],i=r.flatMap(d=>d.kind==="gradient"?[d.gradient]:[]),l=r.some(d=>d.kind==="image");if(!s.color&&!s.fill?.color&&!i.length&&!s.textGradient)return null;let a=l?[]:i.length?i.flatMap(d=>on(d).map(u=>u.color)):s.fill?.color?[Ci(e,s.fill.color,n)]:[],c=a.length&&a.every(Boolean)?a:o?.behind?[o.behind]:[];if(!c.length)return null;if(s.textGradient){let d=on(s.textGradient).map(u=>({fg:u.color,ratio:Math.min(...c.map(h=>rt(u.color,h)))})).sort((u,h)=>u.ratio-h.ratio)[0];return{ratio:d.ratio,fg:d.fg,bgs:c,letters:!0}}let p=s.color?Ci(e,s.color,n):o?.color||Do(e,n).text;return p?{ratio:Math.min(...c.map(d=>rt(p,d))),fg:p,bgs:c}:null}function Ov(e){let t=[];for(let n of["light","dark"])for(let o of Object.keys(e.tokens.elements??{})){let s=cl(e,o,n);s&&s.ratio<qt&&t.push({check:"contrast",severity:"advice",message:`${n} theme: element ${o} text on its fill is ${s.ratio.toFixed(2)}:1, needs ${qt}:1`})}return t}function Rv(e){let t=e.tokens.typography;return t.baseSizePx/t.scaleRatio}function Yg(e){let t=Rv(e);return t+1e-9<Kg?[{check:"font-floor",message:`Smallest text is ${t.toFixed(2)}px, the floor is ${Kg}px`}]:[]}var _v=e=>({check:"copyright",severity:"hard",message:e});function Pv(e,t,n){let o=xs(e);if(o==="gradient"){let s=e.tokens.backdrop?.gradient?.[t];if(s)return on(s).map((r,i,l)=>({what:i===0?"the gradient's start":i===l.length-1?"the gradient's end":`the gradient's color ${i+1}`,color:r.color}))}if(o==="photo"){let r=`#${Math.round(255*Math.min(1,e.tokens.backgroundDim[t].brightness)).toString(16).padStart(2,"0").repeat(3)}`.toUpperCase();return[{what:"a dark photo",color:"#000000",photo:!0},{what:"a light photo",color:r,photo:!0}]}return[{what:"the page background",color:n}]}function Jg(e){let t=[],n=[...["light","dark"].map(o=>({label:o,base:o,own:void 0})),...(e.tokens.themes.extra??[]).map(o=>({label:o.name,base:o.base,own:o.colors}))];for(let{label:o,base:s,own:r}of n){let i=Do(e,s,r);if(!i)continue;let l=r??e.tokens.themes[s],a=e.tokens.panelOpacity[s].panel;for(let c of Pv(e,s,l.background)){let p=Wn(c.color,l.panel??l.surface,a);for(let[d,u]of[["words",i.text],["links",i.link]]){let h=rt(u,p);if(h<qt){let f=c.what==="the page background"?"the page panel":`the page panel over ${c.what}`,m=`${o} theme: Jcink's copyright ${d} on ${f} are ${h.toFixed(2)}:1, need ${qt}:1`;t.push(c.photo?{check:"copyright",severity:"soft",message:`${m}. Check it over the real photo`}:_v(m))}}}}return t}var e0=/^#[0-9a-f]{6}$/,Iv=e=>e0.test(e);function dl(e){let t=e.trim().toLowerCase();return t.startsWith("#")||(t=`#${t}`),/^#[0-9a-f]{3}$/.test(t)&&(t=`#${t[1]}${t[1]}${t[2]}${t[2]}${t[3]}${t[3]}`),e0.test(t)?t:null}function Qg(e){let t=parseInt(e.slice(1),16),n=(t>>16&255)/255,o=(t>>8&255)/255,s=(t&255)/255,r=Math.max(n,o,s),i=r-Math.min(n,o,s),l=0;return i&&(r===n?l=(o-s)/i%6:r===o?l=(s-n)/i+2:l=(n-o)/i+4,l*=60,l<0&&(l+=360)),{h:l,s:r?i/r:0,v:r}}function pl(e,t,n){let o=s=>{let r=(s+e/60)%6;return Math.round((n-n*t*Math.max(0,Math.min(r,4-r,1)))*255)};return`#${[o(5),o(3),o(1)].map(s=>s.toString(16).padStart(2,"0")).join("")}`}function zv(e,t=7){let n=Ws(e);return Array.from({length:t},(o,s)=>sa({...n,l:92-77*s/(t-1)}))}function Nv(){try{let e=localStorage.getItem("musewith-brief"),t=e?JSON.parse(e).palette:[];return Array.isArray(t)?t.filter(n=>typeof n=="string"&&Iv(n)).slice(0,12):[]}catch{return[]}}var Ct=(e,t={},n)=>{let o=document.createElement(e);for(let[s,r]of Object.entries(t))o.setAttribute(s,r);return n!==void 0&&(o.textContent=n),o},ul=null;function Ss(e){let t=dl(e.value)??"#000000",n=Qg(t),o=Ct("div",{class:"cp"}),s=Ct("button",{type:"button",class:"cp-button","aria-expanded":"false","aria-label":`${e.label}: ${t}. Change color`}),r=Ct("span",{class:"cp-chip","aria-hidden":"true"}),i=Ct("span",{class:"cp-code"});s.append(r,i);let l=Ct("div",{class:"cp-panel",role:"group","aria-label":`${e.label} color`});l.hidden=!0,o.append(s,l);let a=Ct("div",{class:"cp-square",role:"slider",tabindex:"0","aria-label":"Shade: left to right is color strength, top to bottom is brightness"}),c=Ct("span",{class:"cp-dot","aria-hidden":"true"});a.append(c);let p=Ct("input",{type:"range",min:"0",max:"359",step:"1",class:"cp-hue","aria-label":"Hue"}),d=Ct("input",{type:"text",class:"cp-hex",maxlength:"7",spellcheck:"false",autocomplete:"off","aria-label":"Hex code"}),u=Ct("div",{class:"cp-tools"});u.append(d);let h=window.EyeDropper;if(h){let L=Ct("button",{type:"button",class:"cp-small"},"Pick from screen");L.addEventListener("click",()=>{new h().open().then(U=>{let X=dl(U.sRGBHex);X&&v(X)}).catch(()=>{})}),u.append(L)}let f=Ct("div",{class:"cp-swatches",role:"list","aria-label":"Lighter and darker"}),m=Ct("div",{class:"cp-reuse"}),b=Ct("p",{class:"cp-contrast","aria-live":"polite"}),w=Ct("button",{type:"button",class:"cp-small cp-done"},"Done");l.append(a,p,u,Ct("p",{class:"cp-head"},"Lighter and darker"),f,m,b,w);let y=(L,U)=>{let X=Ct("button",{type:"button",class:"cp-swatch",role:"listitem",title:`${U} ${L}`,"aria-label":`${U} ${L}`});return X.style.background=L,L===t&&X.setAttribute("aria-current","true"),X.addEventListener("click",()=>v(L)),X};function g(L=!1){r.style.background=t,i.textContent=t,s.setAttribute("aria-label",`${e.label}: ${t}. Change color`),a.style.background=`linear-gradient(to top, #000, transparent), linear-gradient(to right, #fff, ${pl(n.h,1,1)})`,c.style.left=`${n.s*100}%`,c.style.top=`${(1-n.v)*100}%`,c.style.background=t,a.setAttribute("aria-valuetext",`${Math.round(n.s*100)}% strength, ${Math.round(n.v*100)}% brightness`),L||(p.value=String(Math.round(n.h))),document.activeElement!==d&&(d.value=t),f.replaceChildren(...zv(t).map((X,de)=>y(X,de<3?"Lighter":de>3?"Darker":"Middle")));let U=e.against?.();if(U){let X=rt(t,U.hex);b.textContent=`Against ${U.label}: ${X.toFixed(1)} to 1. ${X>=4.5?"Easy to read.":X>=3?"Fine for big text only.":"Hard to read."}`,b.className=`cp-contrast ${X>=4.5?"cp-ok":"cp-low"}`}else b.textContent=""}function v(L,U){t=L,n=U??Qg(L),g(!!U),e.onInput(t)}function x(){m.replaceChildren();let L=[["Your skin's colors",e.palette?.()??[]],["Your mood colors",Nv().map(U=>({label:"Mood color",hex:U}))]];for(let[U,X]of L){let de=new Set,Ce=X.flatMap(M=>{let D=dl(M.hex);return!D||de.has(D)?[]:(de.add(D),[{label:M.label,hex:D}])});if(!Ce.length)continue;let we=Ct("div",{class:"cp-swatches",role:"list","aria-label":U});we.append(...Ce.map(M=>y(M.hex,M.label))),m.append(Ct("p",{class:"cp-head"},U),we)}}let S=L=>{let U=a.getBoundingClientRect(),X=Math.min(1,Math.max(0,(L.clientX-U.left)/U.width)),de=1-Math.min(1,Math.max(0,(L.clientY-U.top)/U.height)),Ce={h:n.h,s:X,v:de};v(pl(Ce.h,X,de),Ce)};a.addEventListener("pointerdown",L=>{a.setPointerCapture(L.pointerId),S(L)}),a.addEventListener("pointermove",L=>{a.hasPointerCapture(L.pointerId)&&S(L)}),a.addEventListener("keydown",L=>{let U=L.shiftKey?.1:.02,X={...n};if(L.key==="ArrowLeft")X.s=Math.max(0,X.s-U);else if(L.key==="ArrowRight")X.s=Math.min(1,X.s+U);else if(L.key==="ArrowUp")X.v=Math.min(1,X.v+U);else if(L.key==="ArrowDown")X.v=Math.max(0,X.v-U);else return;L.preventDefault(),v(pl(X.h,X.s,X.v),X)}),p.addEventListener("input",()=>{let L={...n,h:Number(p.value)};v(pl(L.h,L.s,L.v),L)}),d.addEventListener("input",()=>{let L=dl(d.value);d.setAttribute("aria-invalid",L?"false":"true"),L&&L!==t&&v(L)}),d.addEventListener("blur",()=>{d.value=t,d.setAttribute("aria-invalid","false")});let A=()=>{l.hidden=!0,s.setAttribute("aria-expanded","false"),ul===A&&(ul=null)};return s.addEventListener("click",()=>{if(!l.hidden)return A();ul?.(),ul=A,x(),g(),l.hidden=!1,s.setAttribute("aria-expanded","true"),e.onOpen?.()}),w.addEventListener("click",()=>{A(),s.focus()}),l.addEventListener("keydown",L=>{L.key==="Escape"&&(A(),s.focus())}),g(),o}var Cs=(e,t,n)=>Math.max(t,Math.min(n,e));function Es(e,t,n){let o=Ws(e);return sa({l:t(o.l),a:o.a*n,b:o.b*n})}function t0(e,t){let n=t==="dark",o=n?.8:.6,s=Ws(e.background).l,r=n?Cs(100-s,6,16):Cs(100-s,92,97),i=p=>Math.abs(Ws(p).l-s),l={...e};l.background=Es(e.background,()=>r,o);for(let p of["surface","panel"]){let d=e[p];d&&(l[p]=Es(d,()=>n?Cs(r+i(d)*1.2,r,26):Cs(r+i(d)*1.2,r,100),o))}for(let p of["surfaceAlt","card"]){let d=e[p];d&&(l[p]=Es(d,()=>n?Cs(r+i(d)*1.2,r+3,30):Cs(r-i(d)*.4,82,r-3),o))}let a=(p,d)=>u=>Cs(100-u,p,d);l.border=Es(e.border,n?a(22,40):a(72,88),o),e.borderStrong&&(l.borderStrong=Es(e.borderStrong,n?a(32,58):a(55,78),o)),l.text=Es(e.text,n?a(82,94):a(8,22),o),l.textMuted=Es(e.textMuted,n?a(62,76):a(34,48),o);let c=[l.background,l.surface,l.surfaceAlt,l.panel,l.card].filter(p=>!!p);return l.text=Us(l.text,c,7),l.textMuted=Us(l.textMuted,c,4.5),l.link=Us(e.link,c,4.5),l.accent=Us(e.accent,[l.background,l.surface],3),l.onAccent=Us(e.onAccent,[l.accent],4.5),l}var Fv={300:"Light",400:"Regular",500:"Medium",600:"Semibold",700:"Bold",800:"Extra bold",900:"Black"},Td={header:"Header",navigation:"Navigation",index:"Forum index",postRow:"Posts",profile:"Profile",topicList:"Topic list",memberList:"Member list",boardStats:"Board stats"},$s={skin:"Whole skin",header:"Wrapper: header and menu",index:"Forum rows and stats",topics:"Topic rows",posts:"Post rows and mini profiles",profile:"Profile",members:"Member list rows"},Bv={index:"index",topics:"forum",posts:"topic",profile:"profile",members:"members"},n0={header:"header",navigation:"header",index:"index",boardStats:"index",topicList:"topics",postRow:"posts",profile:"profile",memberList:"members"},_n={background:"Page background",surface:"Panels",surfaceAlt:"Boxes",text:"Text",textMuted:"Quiet text",accent:"Accent",onAccent:"Text on accent",link:"Links",border:"Borders",panel:"Large panel tint",card:"Card tint",borderStrong:"Strong lines"},o0=["background","surface","surfaceAlt","text","textMuted","accent","onAccent","link","border"],s0=["panel","card","borderStrong"],Dv={background:"text",surface:"text",surfaceAlt:"text",panel:"text",card:"text",text:"surface",textMuted:"surface",link:"surface",accent:"onAccent",onAccent:"accent"},Hv={text:"text",textMuted:"text",link:"text",onAccent:"text",border:"line",borderStrong:"line"},jv={forums:"Forums",posts:"Posts",profile:"Profile",topics:"Topics",members:"Members",stats:"Stats"},Vv={above:"Above the header",below:"Under the header",tworows:"Two rows",collapsible:"Open, can close",toggle:"Closed, opens on tap",all:"All shown, one after another",tabs:"Tabs, one at a time",fold:"Each folds open and shut",click:"On a tap or click",hover:"Under the pointer",board:"Board panel open",shut:"Shut until tapped"},hl=e=>e===!0?"On":e===!1?"Off":String(e).replace(/[-_]/g," ").replace(/^./,t=>t.toUpperCase());function R(e,t={},n){let o=document.createElement(e);for(let[s,r]of Object.entries(t))o.setAttribute(s,r);return n!==void 0&&(o.textContent=n),o}function Qe(e,t={},n){let o=document.createElement(e);for(let[s,r]of Object.entries(t))o.setAttribute(s,r);return n!==void 0&&(o.textContent=n),o}var Wv=0;function Q(e,t,n){let o=R("div",{class:"tune-row"});o.dataset.find=t;let s=n.matches("wa-select, wa-slider, wa-switch")?n:n.querySelector(":scope > wa-select, :scope > wa-slider, :scope > wa-switch");if(s?.tagName==="WA-SWITCH")s.textContent=t;else if(s)s.setAttribute("label",t);else{let r=`tune-${++Wv}`;(n.matches("input, select")?n:n.querySelector("input, select")??n).id=r,o.append(R("label",{for:r},t))}return o.append(n),e.append(o),o}var Od="(max-width: 699px)",Yt="__none";function Me(e,t,n){let o=e[0]?.value===""&&e[0].label.endsWith("\u2026")?e[0].label:"",s=Qe("wa-select",{size:"small"});o&&s.setAttribute("placeholder",o);for(let i of o?e.slice(1):e)s.append(Qe("wa-option",{value:i.value||Yt},i.label));return(i=>{let l=i||(o?"":Yt);s.setAttribute("value",l),s.value=l})(t),s.addEventListener("change",()=>n(s.value===Yt?"":s.value)),s}function nt(e,t,n,o,s,r){let i=R("span",{class:"tune-slider"}),l=Qe("wa-slider",{min:String(e),max:String(t),step:String(n),value:String(o),size:"small"}),a=R("input",{type:"number",min:String(e),max:String(t),step:String(n),class:"tune-num","aria-label":"Type a number"}),c=R("output",{}),p=(String(n).split(".")[1]??"").length,d=u=>{let h=s(u),f=h.match(/^-?[\d.]+\s*([a-z%°]*)$/i);c.textContent=f?f[1]:h};return a.value=String(o),d(o),l.addEventListener("input",()=>{let u=Number(l.value);a.value=String(u),d(u),r(u)}),a.addEventListener("change",()=>{let u=Number(a.value);if(!Number.isFinite(u)||a.value.trim()===""){a.value=String(l.value);return}let h=Number((Math.round((Math.min(t,Math.max(e,u))-e)/n)*n+e).toFixed(p));a.value=String(h),l.value=h,d(h),r(h)}),i.append(l,a,c),i}function Ho(e,t){let n=Qe("wa-switch",{size:"small"});return e&&n.setAttribute("checked",""),n.checked=e,n.addEventListener("change",()=>t(n.checked)),n}function r0(e,t,n,o){let s=Qe("wa-button",{size:"small",appearance:"outlined",class:"tune-icon-btn",title:t});return s.append(Qe("wa-icon",{name:e,label:t})),s.disabled=n,s.addEventListener("click",o),s}function Ei(e,t,n,o){let s=Qe("wa-details",{class:e,summary:t,appearance:"plain"});return n&&s.setAttribute("open",""),o&&(s.addEventListener("wa-show",r=>r.target===s&&o(!0)),s.addEventListener("wa-hide",r=>r.target===s&&o(!1))),s}function $i(e,t,n,o){let s=R("div",{class:"tune-grad"}),r=R("div",{class:"tune-grad-strip",role:"img","aria-label":"How the gradient looks"});r.style.background=ys({...t,shape:"linear",angle:90}),s.append(r);let i=(a,c)=>{a.stops=c.map(d=>({color:d.color,at:Math.round(d.at)}));let p=on(a);a.from=p[0].color,a.to=p[p.length-1].color},l=on(t);if(l.forEach((a,c)=>{let p=R("div",{class:"tune-grad-stop"}),d=`Color ${c+1}`;p.append(R("span",{class:"tune-grad-name"},d),Ss({label:d,value:a.color,palette:o,onInput:h=>n(f=>{let m=on(f);m[c].color=h,i(f,m)})}));let u=nt(0,100,1,a.at,h=>`${Math.round(h)}%`,h=>n(f=>{let m=on(f);m[c].at=h,i(f,m)}));if(u.classList.add("tune-grad-at"),p.append(u),l.length>2){let h=R("button",{type:"button",class:"pv-btn tune-small"},"Remove");h.setAttribute("aria-label",`Remove ${d.toLowerCase()}`),h.addEventListener("click",()=>n(f=>{let m=on(f);m.splice(c,1),i(f,m)},!0)),p.append(h)}s.append(p)}),l.length<Op){let a=R("button",{type:"button",class:"pv-btn tune-small"},"Add a color");a.addEventListener("click",()=>n(c=>{let p=on(c),d=0;for(let m=1;m<p.length;m++)p[m].at-p[m-1].at>p[d+1].at-p[d].at&&(d=m-1);let u=p[d],h=p[d+1],f=[1,3,5].map(m=>Math.round((parseInt(u.color.slice(m,m+2),16)+parseInt(h.color.slice(m,m+2),16))/2).toString(16).padStart(2,"0"));p.splice(d+1,0,{color:`#${f.join("")}`,at:(u.at+h.at)/2}),i(c,p)},!0)),s.append(a)}Q(s,"Shape",Me([{value:"linear",label:"In a line"},{value:"radial",label:"In circles from a point"},{value:"conic",label:"Sweeping around a point"}],t.shape,a=>n(c=>c.shape=a,!0))),t.shape!=="radial"&&Q(s,t.shape==="conic"?"Starting angle":"Direction",nt(0,360,1,t.angle,a=>`${Math.round(a)}\xB0`,a=>n(c=>c.angle=Math.round(a)))),t.shape!=="linear"&&(Q(s,"Center, left to right",nt(0,100,1,t.x??50,a=>`${Math.round(a)}%`,a=>n(c=>c.x=Math.round(a)))),Q(s,"Center, top to bottom",nt(0,100,1,t.y??50,a=>`${Math.round(a)}%`,a=>n(c=>c.y=Math.round(a))))),e.append(s)}function i0(e,t){let n={},o=new Set,s="skin",r="",i=new Set,l=new Set,a=matchMedia("(min-width: 1100px)");a.addEventListener("change",()=>Ms());let c=matchMedia(Od);c.addEventListener("change",()=>Ms());let p=null,d=null,u=null,h=null;function f($,C,z,T){let O=`${s}:${C}`,I=o.has(O)||!l.has(s)&&!$.querySelector("wa-details.tune-group");I&&o.add(O);let Z=Ei("tune-group",C,I,K=>K?o.add(O):o.delete(O));return T&&Z.append(R("p",{class:"tune-also"},`Also changes: ${T}.`)),z&&Z.append(R("p",{class:"tune-note"},z)),$.append(Z),Z}function m($,C,z){let T=Qe("wa-select",{size:"small",value:$||Yt});C&&T.append(Qe("wa-option",{value:Yt},typeof C=="string"?C:"Same as body text"));let O=t.fonts.some(I=>I.fonts.includes($??""));$&&!O&&T.append(Qe("wa-option",{value:$},$));for(let I of t.fonts){T.append(R("small",{},I.label));for(let Z of I.fonts)T.append(Qe("wa-option",{value:Z},Z))}return T.value=$||Yt,T.addEventListener("change",()=>z(T.value===Yt?"":T.value)),T}let b=!1;function w(){if(b)return;b=!0;let $=t.fonts.flatMap(T=>T.fonts),C=[...new Set($.join(""))].join(""),z=document.createElement("link");z.rel="stylesheet",z.href=`https://fonts.googleapis.com/css2?${$.map(T=>`family=${encodeURIComponent(T).replace(/%20/g,"+")}`).join("&")}&text=${encodeURIComponent(C)}&display=swap`,document.head.append(z)}function y($,C,z){let T=R("div",{class:"tune-words",role:"toolbar","aria-label":"Words"}),O=Qe("wa-select",{size:"small",value:$.font||Yt,class:"tune-words-font","aria-label":"Font"});O.append(Qe("wa-option",{value:Yt},"The layout's font"));for(let me of t.fonts){O.append(R("small",{},me.label));for(let re of me.fonts){let He=Qe("wa-option",{value:re},re);He.style.fontFamily=`"${re}", system-ui, sans-serif`,O.append(He)}}$.font&&!t.fonts.some(me=>me.fonts.includes($.font))&&O.append(Qe("wa-option",{value:$.font},$.font)),O.value=$.font||Yt,$.font&&(O.style.fontFamily=`"${$.font}", system-ui, sans-serif`),O.addEventListener("wa-show",w),O.addEventListener("pointerenter",w,{once:!0}),O.addEventListener("focusin",w,{once:!0}),O.addEventListener("change",()=>z(me=>me.font=O.value===Yt?void 0:O.value,!0)),T.append(O);let I=R("div",{class:"tune-words-strip"}),Z=(me,re,He,st)=>{let wt=Qe("wa-button",{size:"small",appearance:He?"accent":"outlined",variant:He?"brand":"neutral",class:"tune-icon-btn",title:re});return wt.setAttribute("aria-pressed",String(He)),wt.append(Qe("wa-icon",{name:me,label:re})),wt.addEventListener("click",st),wt},K=Qe("wa-button-group",{label:"Bold, italic, underline"}),N=($.weight??C.weight)>=600;K.append(Z("text-b","Bold",N,()=>z(me=>me.weight=N?400:700,!0)),Z("text-italic","Italic",$.italic===!0,()=>z(me=>me.italic=$.italic?void 0:!0,!0)),Z("text-underline","Underline",$.underline===!0,()=>z(me=>me.underline=$.underline?void 0:!0,!0))),I.append(K);let _=Qe("wa-select",{size:"small",value:$.case??Yt,class:"tune-words-case","aria-label":"Letters",title:"Letters"});_.append(Qe("wa-option",{value:Yt},"Aa"));for(let[me,re]of Object.entries(Hp))_.append(Qe("wa-option",{value:me},re));_.value=$.case??Yt,_.addEventListener("change",()=>z(me=>me.case=_.value===Yt?void 0:_.value,!0)),I.append(_);let j=Qe("wa-button-group",{label:"Line up"});for(let[me,re]of[["left","text-align-left"],["center","text-align-center"],["right","text-align-right"],["justify","text-align-justify"]]){let He=$.align===me;j.append(Z(re,`Line up: ${jp[me]}`,He,()=>z(st=>st.align=He?void 0:me,!0)))}I.append(j);let q=$.size??(Math.round(C.size)||16),ne=R("span",{class:"tune-words-size",role:"group","aria-label":"Text size"}),te=R("output",{"aria-live":"polite"},`${q} px`);$.size===void 0&&te.classList.add("tune-unset-out");let he=me=>z(re=>re.size=Math.min(Rr[1],Math.max(Rr[0],q+me)),!0);if(ne.append(r0("minus","Smaller text",q<=Rr[0],()=>he(-1)),te,r0("plus","Bigger text",q>=Rr[1],()=>he(1))),I.append(ne),T.append(I),$.size!==void 0||$.font||$.weight!==void 0||$.italic!==void 0||$.underline!==void 0||$.case||$.align){let me=R("button",{type:"button",class:"tune-link"},"Words back to the layout's own");me.addEventListener("click",()=>z(re=>{for(let He of["size","font","weight","italic","underline","case","align"])delete re[He]},!0)),T.append(me)}return T}function g($,C){let z=R("section",{class:"tune-inspect","aria-label":"The element you picked"}),T=z,O={layout:R("div",{class:"tune-inspect-pane",role:"tabpanel",id:"tune-pane-layout"}),style:R("div",{class:"tune-inspect-pane",role:"tabpanel",id:"tune-pane-style"})},I=o.has("insp-tab:style")||C.phone&&!o.has("insp-tab:layout")?"style":"layout",Z=(F,B,J=O.style)=>{let ce=`insp:${F}`,ae=Ei("tune-inspect-group",F,o.has(ce)||B&&!o.has(`!${ce}`),Fe=>{o.delete(Fe?`!${ce}`:ce),o.add(Fe?ce:`!${ce}`)});return J.append(ae),T=ae,ae},K=R("div",{class:"tune-inspect-head"}),N=C.name.indexOf(": "),_=R("div");_.append(R("h3",{},N>0?C.name.slice(0,N):C.name)),N>0&&_.append(R("p",{class:"tune-note tune-inspect-what"},C.name.slice(N+2))),K.append(_);let j=R("button",{type:"button",class:"pv-btn"},"Done");j.addEventListener("click",()=>t.pick?.(null)),K.append(j),T.append(K);let q=R("div",{class:"tune-inspect-tabs",role:"tablist","aria-label":"Settings for it"});for(let[F,B]of[["layout","Layout"],["style","Style"]]){let J=R("button",{type:"button",role:"tab",id:`tune-tab-${F}`,"aria-controls":`tune-pane-${F}`,"aria-selected":String(F===I)},B);J.tabIndex=F===I?0:-1,J.addEventListener("click",()=>{o.delete("insp-tab:layout"),o.delete("insp-tab:style"),o.add(`insp-tab:${F}`);for(let[ce,ae]of Object.entries(O))ae.hidden=ce!==F;for(let ce of q.querySelectorAll("[role=tab]")){let ae=ce===J;ce.setAttribute("aria-selected",String(ae)),ce.tabIndex=ae?0:-1}}),J.addEventListener("keydown",ce=>{if(ce.key!=="ArrowLeft"&&ce.key!=="ArrowRight")return;let ae=q.querySelector(`[role=tab]:not(#${J.id})`);ae.click(),ae.focus()}),q.append(J)}z.append(q);for(let[F,B]of Object.entries(O))B.setAttribute("aria-labelledby",`tune-tab-${F}`),B.hidden=F!==I,z.append(B);if(T=O.layout,!C.phone&&C.piece){let[F,B,...J]=C.piece.split("/"),ce=J.join("/"),ae=t.parts.find(H=>H.id===t.spec().parts[F]?.part),Fe=ae?.slots?.[B],P=ae?`${ae.id}/${B}`:"";if(ae&&zs(B)&&(!Fe||t.spec().layout?.canvases?.[P]||t.lib.canvases?.[P])){let H=R("div",{class:"tune-inspect-place"});H.append(R("p",{class:"tune-inspect-sub"},B===mt?"Where it sits in the header":`Where it sits in the ${tt(F)}: ${Nn[B].toLowerCase()}`)),Fg(H,{section:F,slot:B,id:ce},{spec:t.spec,dispatch:ie=>t.dispatch(ie)},t.lib,{shade:U,shaded:X,headerImage:{get:()=>t.spec().images.header??"",set:ie=>ie&&!/^https:\/\/[^\s"'<>()]+$/.test(ie)?"That address won't work. It must start with https:// and have no spaces, quotes or brackets.":(t.change(ze=>{ie?ze.images.header=ie:delete ze.images.header},!0),null)}});let oe=B===mt?[]:t.splitParts?.(C.piece)??[];if(oe.length){let ie=C.piece,ze=R("button",{type:"button",class:"pv-btn"},"Split into pieces");ze.addEventListener("click",()=>t.splitPiece?.(ie)),H.append(R("p",{class:"tune-note"},`Split it into ${oe.join(", ")}, so each moves on its own.`),ze)}O.layout.append(H)}if(Fe){let H=R("div",{class:"tune-inspect-place"});H.append(R("p",{class:"tune-inspect-sub"},`Where it sits in ${Fe.label.replace(/^The /,"the ")}`)),L(H,F,B,Fe,ce);let oe=R("button",{type:"button",class:"tune-link"},`Every piece in ${Fe.label.replace(/^The /,"the ")}`);oe.addEventListener("click",()=>{let fe=n0[F];fe&&(s=fe),o.add(`${s}:Layout`),Ms(),e.querySelector(".tune-area")?.scrollIntoView({block:"start"})}),H.append(oe);let ie=t.splitParts?.(C.piece)??[];if(ie.length){let fe=C.piece,Ue=R("button",{type:"button",class:"pv-btn"},"Split into pieces");Ue.addEventListener("click",()=>t.splitPiece?.(fe)),H.append(R("p",{class:"tune-note"},`Split it into ${ie.join(", ")}, so each moves on its own.`),Ue)}O.layout.append(H);let ze=wn(t.spec(),t.lib).parts[t.spec().parts[F].part]?.slots[B]?.template,ct=jn(F,ze??""),Re=R("details",{class:"tune-inspect-layers",open:""});Re.append(R("summary",{},"Layers")),Sd(Re,ct,{spec:t.spec,dispatch:fe=>t.dispatch(fe),select:fe=>fe&&t.selectPiece?.(fe),selected:()=>C.piece??null},wn(t.spec(),t.lib)),O.layout.append(Re)}}let ne=C.address,te=t.spec().tokens.elements?.[ne]??{},he=t.theme(),me=t.spec().tokens.themes[he],re=(F,B=!1)=>t.change(J=>{let ce=J.tokens.elements??={},ae=ce[ne]??={};F(ae);for(let Fe of Object.keys(ae))ae[Fe]===void 0&&delete ae[Fe];Object.keys(ae).length||delete ce[ne],Object.keys(ce).length||delete J.tokens.elements},B),He=F=>F===""?void 0:F;if(Q(O.layout,"Hide it",Ho(!!te.hide,F=>re(B=>B.hide=F||void 0))),C.phone&&C.piece){let[F,B,...J]=C.piece.split("/");zs(B)&&Bg(O.style,{section:F,slot:B,id:J.join("/")},{spec:t.spec,dispatch:ce=>t.dispatch(ce)},t.lib)}if(C.phone&&(O.layout.append(R("p",{class:"tune-note"},"Dragging and resizing need a tablet or computer. Here you can hide pieces, hide them on phones, change their phone order, copy and delete.")),C.piece)){let[F,B]=C.piece.split("/"),J=wn(t.spec(),t.lib).parts[t.spec().parts[F]?.part??""]?.slots[B]?.template;if(J){let ce=R("details",{class:"tune-inspect-layers",open:""});ce.append(R("summary",{},"Layers")),Sd(ce,jn(F,J),{spec:t.spec,dispatch:ae=>t.dispatch(ae),select:ae=>ae&&t.selectPiece?.(ae),selected:()=>C.piece??null,phone:!0},wn(t.spec(),t.lib)),O.layout.append(ce)}else if(zs(B)&&B!==mt&&t.spec().parts[F]){let ce=R("details",{class:"tune-inspect-layers",open:""});ce.append(R("summary",{},"Layers")),Og(ce,{section:F,slot:B,part:t.spec().parts[F].part},{spec:t.spec,dispatch:ae=>t.dispatch(ae),select:ae=>ae&&t.selectPiece?.(ae),selected:()=>C.piece??null,phone:!0},t.lib),O.layout.append(ce)}}let st=(F,B,J,ce)=>{let ae=B===void 0?"":typeof B=="string"?B:"own";Q(T,F,Me([{value:"",label:"The layout's own"},...Object.entries(gn).map(([Fe,P])=>({value:Fe,label:P.label})),{value:"own",label:"A color of my own"}],ae,Fe=>re(P=>{if(Fe==="own"){let H=/^#[0-9a-f]{6}$/i.test(J)?J.toLowerCase():me.accent;ce(P,{light:H,dark:H})}else ce(P,He(Fe))},!0))),B&&typeof B!="string"&&Q(T,`${F}, ${he} theme`,Ss({label:F,value:B[he],palette:de,onInput:Fe=>re(P=>ce(P,{...B,[he]:Fe}))}))};Z("Colors",!1),C.now.words!==!1&&st("Text color",te.color,C.now.color,(F,B)=>F.color=B),T.append(R("p",{class:"tune-note"},/ornament/i.test(C.name)?t.spec().tokens.ornament.family==="none"&&!/^Ornament (line|centerpiece|mark|corner)/.test(C.name)?"Pick an ornament style in Whole skin, Ornaments, and the motif shows here. It shows in its Fill color.":"The ornament shows in its Fill color. Pick it under Fill.":"The fill, its gradients and pictures are under Fill."));let wt=R("div",{class:"tune-warnings","aria-live":"polite"});T.append(wt),d=()=>{if(wt.textContent="",C.now.words===!1)return;let F=t.spec(),B=t.theme(),J=cl(F,ne,B,C.seen?.theme===B?C.seen:void 0);if(!J)return;let ce=J.ratio.toFixed(2);if(J.ratio>=qt){wt.append(R("p",{class:"tune-ok"},`Easy to read: ${ce} to 1.`));return}wt.append(R("p",{class:"tune-warn-head"},`This text may be hard to read: ${ce} to 1. Easy reading starts at 4.5 to 1. A fix is recommended, not required.`));let ae=F.tokens.elements?.[ne]??{},Fe=B==="light"?"dark":"light",P=(fe,Ue)=>{let je=F.tokens.themes[Fe]?Ci(F,fe,Fe):null;return B==="light"?{light:Ue,dark:je??Ue}:{light:je??Ue,dark:Ue}},H=R("div",{class:"tune-choices",role:"group","aria-label":"Ways to make it easier to read"}),oe=new Set,ie=(fe,Ue,je,dt)=>{if(!Ue||oe.has(fe+Ue+je))return;oe.add(fe+Ue+je);let Ft=R("button",{type:"button",class:"tune-choice"}),hn=R("span",{class:"tune-sample","aria-hidden":"true"},"Aa");hn.style.color=Ue,hn.style.background=je,Ft.append(hn,R("span",{},fe)),Ft.addEventListener("click",()=>re(dt,!0)),H.append(Ft)},ze=J.bgs[0],ct=J.bgs.every(fe=>rt(fe,"#000000")<rt(fe,"#ffffff"));if(J.letters){wt.append(R("p",{class:"tune-note"},"The hardest part is the gradient color "+J.fg+". Move that color in Text effects, or keep it as it is."));return}for(let[fe,Ue,je]of[["Darker text","#000000",4.5],["Lighter text","#ffffff",4.5],["Extra clear text",ct?"#ffffff":"#000000",7]]){let dt=ns(J.fg,J.bgs,Ue,je);dt&&ie(fe,dt,ze,Ft=>Ft.color=P(ae.color,dt))}let Re=!ae.fill?.layers?.length&&ae.fill?.color?Ci(F,ae.fill.color,B):null;if(Re){let fe=rt(J.fg,"#000000")<rt(J.fg,"#ffffff"),Ue=ns(Re,[J.fg],fe?"#ffffff":"#000000");Ue&&ie(fe?"Lighter fill":"Darker fill",J.fg,Ue,je=>je.fill={...je.fill,color:P(ae.fill?.color,Ue)})}H.childElementCount&&(wt.append(R("p",{class:"tune-note"},"Pick one, or keep your colors as they are.")),wt.append(H))},d(),Z("Words",!C.now.pic).hidden=C.now.words===!1,O.style.prepend(T),T.append(y(te,C.now,re));let yr=(F,B,J,ce,ae,Fe,P)=>{let H=te[B]??Math.min(ce,Math.max(J,Math.round(Fe/ae)*ae)),oe=Q(T,F,nt(J,ce,ae,H,P,ie=>{oe.classList.remove("tune-unset"),re(ze=>ze[B]=ie)}));if(te[B]===void 0)oe.classList.add("tune-unset");else{let ie=R("button",{type:"button",class:"tune-link"},"Use the layout's own");ie.addEventListener("click",()=>re(ze=>delete ze[B],!0)),oe.append(ie)}},xr=Ei("tune-inspect-group tune-more","More word settings",o.has("insp:more"),F=>F?o.add("insp:more"):o.delete("insp:more"));T.append(xr);let kr=T;T=xr,Q(T,"Weight",Me([{value:"",label:"The layout's own"},...[300,400,500,600,700,800,900].map(F=>({value:String(F),label:Fv[F]??String(F)}))],te.weight?String(te.weight):"",F=>re(B=>B.weight=F?Number(F):void 0))),yr("Letter spacing","spacing",-2,20,.5,C.now.spacing,F=>`${F} px`),yr("Line height","lineHeight",.8,3,.05,C.now.lineHeight||1.4,F=>`${F}\xD7`),T=kr;let Sr=Ei("tune-inspect-group tune-more","Text effects",o.has("insp:fx")||!!(te.textGradient||te.stroke||te.textShadow),F=>F?o.add("insp:fx"):o.delete("insp:fx"));T.append(Sr),T=Sr,Q(T,"Gradient letters",Ho(!!te.textGradient,F=>re(B=>{F?B.textGradient={from:me.accent,to:me.text,angle:90,shape:"linear",stops:[{color:me.accent,at:0},{color:me.text,at:100}]}:delete B.textGradient},!0))),te.textGradient&&(T.append(R("p",{class:"tune-note"},"Check it in both themes. Every color of the gradient has to read well on what sits behind it.")),$i(T,te.textGradient,(F,B)=>re(J=>F(J.textGradient),B),de));let Et=te.stroke?.width??0;if(Q(T,"Outline",nt(0,Wp,.5,Et,F=>F?`${F} px`:"None",F=>re(B=>{F?B.stroke={width:F,color:B.stroke?.color??"text"}:delete B.stroke},!!F!=!!Et))),te.stroke&&st("Outline color",te.stroke.color,me.text,(F,B)=>F.stroke={width:F.stroke?.width??1,color:B??"text"}),Q(T,"Text shadow",Me([{value:"",label:"None"},...Object.entries(Vp).map(([F,B])=>({value:F,label:B}))],te.textShadow??"",F=>re(B=>B.textShadow=He(F)))),T=kr,C.now.pic){if(Z("Picture",!0),Q(T,"Shape",Me([{value:"",label:"The layout's own"},...Object.entries(Xp).map(([B,J])=>({value:B,label:J}))],te.ratio??"",B=>re(J=>J.ratio=He(B),!0))),!C.now.framed){let B=Math.round(Math.min(so[1],Math.max(so[0],C.now.width||200))),J=te.box?.w&&te.box.w!=="auto"&&"px"in te.box.w?te.box.w.px:void 0,ce=Q(T,"Width",nt(so[0],so[1],1,J??B,ae=>`${ae} px`,ae=>{ce.classList.remove("tune-unset"),re(Fe=>Fe.box={...Fe.box,w:{px:ae}})}));if(J===void 0)ce.classList.add("tune-unset");else{let ae=R("button",{type:"button",class:"tune-link"},"Use the layout's own");ae.addEventListener("click",()=>re(Fe=>{let{w:P,...H}=Fe.box??{};Fe.box=Object.keys(H).length?H:void 0},!0)),ce.append(ae)}}Q(T,"What stays in view",Me([{value:"",label:"The layout's own"},...Object.entries(Kp).map(([B,J])=>({value:B,label:J}))],te.focus??"",B=>re(J=>J.focus=He(B),!0)));let F=Ho(!!te.shape,B=>re(J=>{B?J.shape=structuredClone(vs.square.shape):delete J.shape},!0));F.classList.add("tune-pic-frame"),Q(T,"Choose your own frame",F),te.shape&&T.append(ki(`el:${ne}`,te.shape,B=>re(J=>{B?J.shape={points:B.points}:delete J.shape},!0),!1),R("p",{class:"tune-note"},"The shape cuts the picture to a frame. Pick a starting shape, then drag its points to change it.")),T.append(R("p",{class:"tune-note"},"On phones a picture never runs wider than the screen. Images of any size are trimmed to fit the shape.")),O.style.prepend(T)}if(T=Wg({el:R,row:Q,select:Me,slider:nt,checkbox:Ho,group:(F,B)=>Z(F,B),color:(F,B,J,ce)=>st(F,B,J,ce),gradient:(F,B,J)=>$i(F,B,J,de)},{now:te,seen:{padX:C.now.padX,padY:C.now.padY,radius:C.now.radius,width:C.now.width},roles:{accent:me.accent,surface:me.surface,text:me.text,border:me.border},set:re,guarded:!!C.now.guard,framed:!!C.now.framed,shape:/^sh-/.test(ne),memo:o,id:ne}),Q(T,"Edge shape",Me([{value:"",label:"Straight (the layout's own)"},...Object.entries(Up).map(([F,B])=>({value:F,label:B}))],te.edge?.shape??"",F=>re(B=>{F?B.edge={shape:F,side:B.edge?.side??"bottom",size:B.edge?.size??12}:delete B.edge},!0))),te.edge){let F=te.edge;Q(T,"Shaped side",Me(Object.entries(Gp).map(([B,J])=>({value:B,label:J})),F.side,B=>re(J=>J.edge={...F,side:B}))),Q(T,"Edge size",nt(Hl[0],Hl[1],1,F.size,B=>`${B} px`,B=>re(J=>J.edge={...J.edge,size:B}))),T.append(R("p",{class:"tune-note"},"The shape trims the box's own edge, its shadow included. Room for it is added inside, so the words stay clear."))}if(!C.now.pic){let F=Ho(!!te.shape,B=>re(J=>{B?J.shape=structuredClone(vs.square.shape):delete J.shape},!0));F.classList.add("tune-box-shape"),Q(T,"Draw my own shape",F),te.shape&&T.append(ki(`el:${ne}`,te.shape,B=>re(J=>{B?J.shape={points:B.points}:delete J.shape},!0),!1),R("p",{class:"tune-note"},"The shape trims the box, its border and shadow included. Add spacing inside so the words stay clear. An outline needs a drawn shape piece."))}Q(T,"Texture",Me([{value:"",label:"None"},...Object.entries(Zp).map(([F,B])=>({value:F,label:B}))],te.texture?.kind??"",F=>re(B=>{F?B.texture={kind:F,strength:B.texture?.strength??.12}:delete B.texture},!0))),te.texture&&Q(T,"Texture strength",nt(3,50,1,Math.round(te.texture.strength*100),F=>`${F} %`,F=>re(B=>B.texture={...B.texture,strength:F/100})));{let F=Q(T,"How solid",nt(10,100,5,Math.round((te.opacity??(C.now.opacity||1))*100),B=>`${B} %`,B=>{F.classList.remove("tune-unset"),re(J=>J.opacity=B/100)}));te.opacity===void 0&&F.classList.add("tune-unset")}let Uo=R("div",{class:"tune-inspect-foot"});C.parents.length&&Q(Uo,"Pick the box around it",Me([{value:"",label:"Choose a bigger box\u2026"},...C.parents.map(F=>({value:F.address,label:F.name}))],"",F=>F&&t.pick?.(F))),O.layout.append(Uo),z.append(R("p",{class:"tune-note"},"Settings here apply everywhere this shows, like every post's date."));let Ts=R("button",{type:"button",class:"pv-btn tune-fix"},"Use the layout's own look for this element");Ts.disabled=!t.spec().tokens.elements?.[ne],Ts.addEventListener("click",()=>t.change(F=>{delete F.tokens.elements?.[ne],F.tokens.elements&&!Object.keys(F.tokens.elements).length&&delete F.tokens.elements},!0)),z.append(Ts),$.append(z)}function v($,C,z,T){let O=[],I=Md.filter(([he])=>he===$).map(([,he])=>he),Z=I.map(he=>C[he]),K=C[T[0]??I[0]],N=(he,me,re,He,st)=>{!re||O.some(wt=>wt.role===me&&wt.color===re)||O.push({label:he,role:me,color:re,fg:He,bg:st})},_=_n[$].toLowerCase(),j=ns(C[$],Z,"#000000"),q=ns(C[$],Z,"#ffffff");N(`Darker ${_}`,$,j,j??"",K),N(`Lighter ${_}`,$,q,q??"",K);let ne=Z.every(he=>rt(he,"#000000")<rt(he,"#ffffff")),te=ns(C[$],Z,ne?"#ffffff":"#000000",7);N(`Extra clear ${_}`,$,te,te??"",K);for(let he of T){if(he==="panel"||he==="card"||!z[he])continue;let me=rt(C[$],"#000000")<rt(C[$],"#ffffff"),re=ns(z[he],[C[$]],me?"#ffffff":"#000000");N(`${me?"Lighter":"Darker"} ${_n[he].toLowerCase()}`,he,re,C[$],re??"")}return O}function x(){let $=t.spec(),C=t.theme();if(d?.(),p){p.textContent="";let z=qg($).filter(T=>T.message.startsWith(`${C} theme`));if(!z.length)h=null,p.append(R("p",{class:"tune-ok"},"All text is easy to read on its background."));else{p.append(R("p",{class:"tune-warn-head"},"Some text may be hard to read. A fix is recommended, not required. You confirm your choice once at checkout."));let T=R("ul",{class:"tune-warn"}),O=Do($,C),I=$.tokens.themes[C],Z=new Map;for(let K of z){let N=K.message.match(/: (\w+) on (\w+) is ([\d.]+):1/);if(N&&N[1]in _n){let _=N[1];Z.set(_,[...Z.get(_)??[],N[2]]),T.append(R("li",{},`${_n[_]} on ${_n[N[2]].toLowerCase()}: ${N[3]} to 1. Easy reading starts at 4.5 to 1.`))}else if(N=K.message.match(/element (\S+) text on its fill is ([\d.]+):1/)){let _=N[1],j=R("li",{},`Text you styled yourself, on its fill: ${N[2]} to 1. `);if(t.pick){let q=R("button",{type:"button",class:"tune-link"},"Show it");q.addEventListener("click",()=>t.pick?.(_)),j.append(q)}T.append(j)}else T.append(R("li",{},K.message.replace(/^\w+ theme: /,"")))}p.append(T),h&&!Z.has(h)&&(h=null);for(let[K,N]of Z){let _=R("button",{type:"button",class:"pv-btn tune-fix","aria-expanded":String(h===K)},`Fix ${_n[K].toLowerCase()}`);_.addEventListener("click",()=>{h=h===K?null:K,x()}),p.append(_)}if(h){let K=h,N=R("div",{class:"tune-choices",role:"group","aria-label":`Ways to fix ${_n[K].toLowerCase()}`});N.append(R("p",{class:"tune-note"},"Pick one, or keep your colors as they are."));for(let j of v(K,O,I,Z.get(K))){let q=R("button",{type:"button",class:"tune-choice"}),ne=R("span",{class:"tune-sample","aria-hidden":"true"},"Aa");ne.style.color=j.fg,ne.style.background=j.bg,q.append(ne,R("span",{},j.label)),q.addEventListener("click",()=>{h=null,t.change(te=>{te.tokens.themes[C][j.role]=j.color},!0)}),N.append(q)}let _=R("button",{type:"button",class:"pv-btn"},"Keep my colors");_.addEventListener("click",()=>{h=null,x()}),N.append(_),p.append(N)}}}if(p){let z=Jg($).filter(T=>T.severity==="hard");if(z.length){let T=R("div",{class:"tune-copyright",role:"status"});T.append(R("p",{class:"tune-warn-head"},"Jcink's copyright notice at the bottom of the page must stay readable. Jcink's terms require it, so this one must be fixed before checkout. Change the text, link or Large panels color."));let O=R("ul");for(let I of z)O.append(R("li",{},I.message.replace("Jcink's copyright ","")));T.append(O),p.prepend(T)}}if(u){let z=Yg($);u.textContent=z.length?"The smallest text would fall under 12px. Raise the text size or lower the step between sizes.":"",u.hidden=!z.length}}let S;function A($,C){let T=t.spec().parts[C],O="navigation.none",I=R("div",{class:"tune-part"});if(C==="navigation"&&t.parts.some(N=>N.id===O)){let N=T.part===O,_=R("label",{class:"tune-check"});_.append(Ho(N,j=>t.change(q=>{if(j){S=q.parts.navigation;let ne=q.parts.navigation.modifiers.phonebar;q.parts.navigation={part:O,modifiers:ne===void 0?{}:{phonebar:ne}}}else q.parts.navigation=S??{part:"navigation.foundation",modifiers:{}}},!0)),document.createTextNode("No navigation bar (keeps a small line of account links)")),I.append(_)}let Z=t.parts.filter(N=>N.section===C&&N.id!==O);T.part!==O&&Q(I,Td[C],Me(Z.map(N=>({value:N.id,label:N.name})),T.part,N=>t.change(_=>{let j=t.parts.find(He=>He.id===N)?.modifiers??{},q=Object.fromEntries(Object.entries(_.parts[C].modifiers).filter(([He,st])=>j[He]?.values.includes(st))),ne=_.parts[C].part;_.parts[C]={part:N,modifiers:q};let te=_.layout?.boxes??{},he=`slot:${ne}/`,me=t.lib.parts[N]?.slots??{},re=[];for(let He of Object.keys(te)){let st=He.startsWith(he)?He.slice(he.length):null;st===null||!(st in me)||(te[Ut(N,st)]=te[He],re.push(Ut(N,st)))}if(Yi(_),bu(_,t.lib),re.length&&ta(_,t.lib).length)for(let He of re)delete _.layout?.boxes[He];_.layout&&qi(_.layout)&&delete _.layout},!0)));let K=t.parts.find(N=>N.id===T.part);for(let[N,_]of Object.entries(K?.modifiers??{})){let j=T.modifiers[N]??_.default;Q(I,_.label,Me(_.values.map(q=>({value:String(q),label:Vv[String(q)]??hl(q)})),String(j),q=>t.change(ne=>{let te=_.values.find(he=>String(he)===q);ne.parts[C].modifiers[N]=te}))).classList.add("tune-sub")}for(let[N,_]of Object.entries(K?.slots??{}))L(I,C,N,_);$.append(I)}function L($,C,z,T,O){jg($,O!==void 0?{section:C,slot:z,id:O}:{section:C,slot:z},{spec:t.spec,dispatch:Z=>t.dispatch(Z)},wn(t.spec(),t.lib),{label:T.label,...T.facts?{facts:T.facts}:{},shade:U,shaded:X})}function U($){t.change(C=>{let z=C.tokens.elements??={};z[$]={...z[$],fill:{color:"surface"},padding:{l:8,r:8,t:4,b:4},corners:{all:4}}})}function X($){return!!t.spec().tokens.elements?.[$]?.fill?.color}function de(){let $=t.spec().tokens.themes[t.theme()];return $?[...o0,...s0].flatMap(C=>$[C]?[{label:_n[C],hex:$[C]}]:[]):[]}function Ce($){let C=t.spec().tokens.toggle??{spot:"corner",look:"icon"},z=(T,O=!1)=>t.change(I=>T(I.tokens.toggle??={spot:"corner",look:"icon"}),O);if(Q($,"Toggle sits",Me([{value:"corner",label:"Floating in the corner"},{value:"nav",label:"In the navigation"},{value:"header",label:"In the header"},{value:"footer",label:"At the bottom of the page"}],C.spot,T=>z(O=>O.spot=T))).classList.add("tune-sub"),Q($,"Toggle shows",Me([{value:"icon",label:"Moon and sun"},{value:"words",label:"Words (Dark, Light)"},{value:"both",label:"Moon and sun with words"},{value:"switch",label:"A simple switch"},{value:"custom",label:"My own emoji, word or image"}],C.look,T=>z(O=>O.look=T,!0))).classList.add("tune-sub"),C.look==="custom"){let T="An emoji, a word up to 12 letters, or an image address that starts with https://",O=R("p",{class:"tune-note"},T);for(let[I,Z]of[["light","Shown in light theme"],["dark","Shown in dark theme"]]){let K=R("input",{type:"text",maxlength:"300",spellcheck:"false",placeholder:I==="light"?"\u{1F319}":"\u2600\uFE0F"});K.value=C.custom?.[I]??"",K.addEventListener("change",()=>{let N=K.value.trim();if(N&&!Ep(N)){O.textContent="That won't work. Use an emoji, a short word with no quotes or brackets, or an https:// image address.";return}O.textContent=T,z(_=>{_.custom??={},N?_.custom[I]=N:delete _.custom[I]})}),Q($,Z,K).classList.add("tune-sub")}$.append(O)}$.append(R("p",{class:"tune-note"},"When the spot you pick isn't on screen (some headers hide on phones), the toggle floats in the corner instead."))}function we($,C){if(c.matches)return;let z=f($,"Layout","A layout change after purchase carries a small fee. Everything else here is free to change.");for(let T of C)A(z,T)}function M($,C,z){let T=t.spec().tokens.typography,O=f($,"Fonts","Give these spots a font of their own. The skin's main fonts are under Whole skin.",z);for(let I of C)Q(O,ap[I],m(T.spotFonts?.[I],"Keep the skin's font",Z=>t.change(K=>{let N=K.tokens.typography,_={...N.spotFonts??{}};Z?_[I]=Z:delete _[I],Object.keys(_).length?N.spotFonts=_:delete N.spotFonts})))}function D($,C){let z=t.spec().tokens.shape,T=f($,"Corners","Each corner starts at the skin's roundness (Whole skin, Shape). A corner shows only where the box has a background or border.");for(let O of C){T.append(R("p",{class:"tune-sub-head"},cp[O]));let I=z.corners?.[O]??{},Z=R("button",{type:"button",class:"pv-btn tune-fix"},"Use the skin's corners");for(let K of Oi){let N=Q(T,dp[K],nt(0,pp,1,I[K]??z.radiusPx,_=>`${_}px`,_=>t.change(j=>{let q=j.tokens.shape.corners??={};(q[O]??={})[K]=_})));N.classList.add("tune-corner"),I[K]===void 0&&N.classList.add("tune-unset"),N.querySelector(".tune-slider").addEventListener("input",()=>{N.classList.remove("tune-unset"),Z.disabled=!1})}Z.disabled=!z.corners?.[O],Z.addEventListener("click",()=>t.change(K=>{let N=K.tokens.shape.corners;N&&(delete N[O],Object.keys(N).length||delete K.tokens.shape.corners)},!0)),T.append(Z)}}function Y($,C,z){let T=t.spec(),O=f($,C==="small"?"Small pictures":bp[C],`Anything left on "The layout's own" keeps the layout's look. Size stays with the layout.`,z),I=T.tokens.avatars?.[C]??{},Z=(_,j)=>t.change(q=>{let ne=q.tokens.avatars??={},te=ne[C]??={};j?te[_]=j:delete te[_],Object.keys(te).length||delete ne[C],Object.keys(ne).length||delete q.tokens.avatars},!0),K=_=>[{value:"",label:"The layout's own"},...Object.entries(_).map(([j,q])=>({value:j,label:q}))];Q(O,"Shape",Me(K(wp),I.shape??"",_=>Z("shape",_))),Q(O,"Frame",Me(K(vp),I.frame??"",_=>Z("frame",_))),Q(O,"Frame color",Me(K(yp),I.frameColor??"",_=>Z("frameColor",_))),Q(O,"Keep in view",Me(K(xp),I.focus??"",_=>Z("focus",_)));let N=R("button",{type:"button",class:"pv-btn tune-fix"},"Use the layout's own look here");N.disabled=!T.tokens.avatars?.[C],N.addEventListener("click",()=>t.change(_=>{_.tokens.avatars&&(delete _.tokens.avatars[C],Object.keys(_.tokens.avatars).length||delete _.tokens.avatars)},!0)),O.append(N)}function G($,C){let z=t.spec(),T=Ip[C];if(!T.parts.includes(z.parts[T.section].part))return;let O=f($,_p[C],C==="header"?"What fills the header's box. A header photo still sits on top.":"The big picture behind the framed portrait. The framed portrait stays as it is."),I=z.tokens.covers?.[C],Z=z.tokens.themes[z.tokens.themes.light?"light":"dark"],K=C==="header"?zp:[...Rp],N=(_,j=!1)=>t.change(q=>_(q.tokens.covers[C]),j);if(Q(O,"Fill",Me([{value:"",label:"The layout's own"},...K.map(_=>({value:_,label:Pp[_]}))],I?.fill??"",_=>t.change(j=>{let q=j.tokens.covers??={};if(!_)delete q[C];else{let ne=q[C]??{fill:_};ne.fill=_,_==="color"&&(ne.color??=Z.accent),_==="gradient"&&(ne.gradient??={from:Z.accent,to:Z.background,angle:180,shape:"linear",stops:[{color:Z.accent,at:0},{color:Z.background,at:100}]}),q[C]=ne}Object.keys(q).length||delete j.tokens.covers},!0))),!!I){if(I.fill==="image"){let _=R("input",{type:"text",inputmode:"url",placeholder:"https://",spellcheck:"false"});_.value=I.image??"";let j="Upload it to your board's File Manager, then paste its address.",q=R("p",{class:"tune-note"},j);_.addEventListener("change",()=>{let ne=_.value.trim();if(ne&&!/^https:\/\/[^\s"'<>()]+$/.test(ne))return void(q.textContent="That address won't work. It must start with https:// and have no spaces, quotes or brackets.");q.textContent=j,N(te=>{ne?te.image=ne:delete te.image},!0)}),Q(O,"Picture address",_),O.append(q)}if(I.fill==="field"&&O.append(R("p",{class:"tune-note"},"Each character pastes a picture address into a profile field. Pick that field under Whole skin, Custom profile fields. A blank field shows the blurred portrait.")),I.fill==="group"&&O.append(R("p",{class:"tune-note"},"Uses the colors under Whole skin, Member group colors. A group with no color there uses the text color.")),I.fill==="color"&&Q(O,"Color",Ss({label:"Cover color",value:I.color??Z.accent,palette:de,onInput:_=>N(j=>j.color=_)})),I.fill==="gradient"&&I.gradient&&$i(O,I.gradient,(_,j)=>N(q=>_(q.gradient),j),de),I.fill==="blur"||I.fill==="field"||I.fill==="image"){let _=I.blur??(I.fill==="image"?0:24);Q(O,"Blur",nt(0,40,1,_,j=>j?`${j}px`:"Sharp",j=>N(q=>q.blur=j)))}}}let V={header:"Under the header",headings:"Under headings",posts:"Between posts",marks:"Marks before headings"};function W($,C,z,T="Ornaments"){let O=t.spec().tokens.ornament,I=f($,T,"");if(O.family==="none"){I.append(R("p",{class:"tune-note"},"Pick an ornament style under Whole skin first."));return}let Z=O.places??lr(O),K=_=>t.change(j=>{let q=structuredClone(j.tokens.ornament.places??lr(j.tokens.ornament));_(q),j.tokens.ornament.places=q}),N=(_,j,q)=>{let ne=R("label",{class:"tune-check"});ne.append(Ho(j,q),document.createTextNode(_)),I.append(ne)};for(let _ of C)N(V[_],Z[_],j=>K(q=>q[_]=j));for(let _ of z)N(`Corners on ${jv[_].toLowerCase()}`,Z.corners.includes(_),j=>K(q=>{q.corners=j?[...new Set([...q.corners,_])]:q.corners.filter(ne=>ne!==_)}))}function xe($){let C=t.spec(),z=t.theme(),T=f($,"Board name","Your own words."),O=R("input",{type:"text",maxlength:"80"});O.value=C.board.name,O.addEventListener("input",()=>t.change(P=>P.board.name=O.value.trim()||"Your Board")),Q(T,"Name",O);let I=R("input",{type:"text",maxlength:"160"});I.value=C.board.tagline,I.addEventListener("input",()=>t.change(P=>P.board.tagline=I.value.trim())),Q(T,"Tagline",I);let Z=f($,"Themes","Both gives visitors a light and dark toggle. A visitor's own pick wins over the first theme."),K=C.tokens.themes,N=K.light&&K.dark?"both":K.light?"light":"dark";Q(Z,"This skin has",Me([{value:"both",label:"Light and dark, with a toggle"},{value:"light",label:"Light only"},{value:"dark",label:"Dark only"}],N,P=>t.change(H=>{let oe=H.tokens.themes;for(let ie of["light","dark"]){let ze=ie==="light"?"dark":"light",ct=P==="both"||P===ie;ct&&!oe[ie]&&(oe[ie]=n[ie]??t0(oe[ze],ie)),!ct&&oe[ie]&&(n[ie]=oe[ie],delete oe[ie])}oe[oe.defaultTheme]||(oe.defaultTheme=oe.light?"light":"dark")},!0))),N==="both"&&(Q(Z,"First theme",Me([{value:"light",label:"Light"},{value:"dark",label:"Dark"}],K.defaultTheme,P=>t.change(H=>H.tokens.themes.defaultTheme=P))),Ce(Z)),Z.append(R("p",{class:"tune-note"},"A new theme starts from your other theme's colors, flipped. Tune it under Colors."));let _=C.tokens.themes.extra??[],j=t.extra?.()??null,q=f($,"Extra themes",`Up to ${zl} more themes, each with a name you pick. An extra theme keeps the background and group colors of the theme it is built on. Only its colors are its own. The switch steps through every theme.`);if(_.forEach((P,H)=>{let oe=R("input",{type:"text",maxlength:String(Cp),"aria-label":`Name of extra theme ${H+1}`});oe.value=P.name,oe.addEventListener("change",()=>{let Re=oe.value.replace(/[<>]/g,"").trim();Re&&Re!==P.name&&t.change(fe=>fe.tokens.themes.extra[H].name=Re,!0)}),Q(q,`Theme ${H+1} name`,oe),Q(q,"Built on",Me([{value:"light",label:"Light"},{value:"dark",label:"Dark"}],P.base,Re=>t.change(fe=>fe.tokens.themes.extra[H].base=Re,!0)));let ie=R("div",{class:"tune-row tune-add"}),ze=R("button",{type:"button",class:"pv-btn"},j===H+1?"On screen":"View this theme");ze.setAttribute("aria-pressed",String(j===H+1)),ze.addEventListener("click",()=>t.viewExtra?.(j===H+1?null:H+1));let ct=R("button",{type:"button",class:"pv-btn"},"Remove");ct.addEventListener("click",()=>{j&&t.viewExtra?.(null),t.change(Re=>{Re.tokens.themes.extra.splice(H,1),Re.tokens.themes.extra.length||delete Re.tokens.themes.extra},!0)}),ie.append(ze,ct),q.append(ie)}),_.length<zl){let P=R("button",{type:"button",class:"pv-btn"},"Add a theme");P.addEventListener("click",()=>{let oe=_.length+1;t.change(ie=>{let ze=ie.tokens.themes,ct=ze[z]?z:ze.defaultTheme;(ze.extra??=[]).push({name:`Theme ${oe+2}`,base:ct,colors:JSON.parse(JSON.stringify(ze[ct]))})},!0),t.viewExtra?.(oe)});let H=R("div",{class:"tune-row tune-add"});H.append(P),q.append(H)}N!=="both"&&_.length&&Ce(q);let ne=j?_[j-1]:void 0,te=P=>ne?P.tokens.themes.extra[j-1].colors:P.tokens.themes[z],he=f($,`Colors (${ne?ne.name:z} theme)`,"Switch the view to Light or Dark to edit that theme. View this theme, under Extra themes, edits an extra theme."),me=te(C),re=R("div",{class:"tune-colors"});for(let P of[...o0,...s0.filter(H=>me[H])]){let H=Dv[P],oe=Ss({label:_n[P],value:me[P],onInput:ie=>t.change(ze=>te(ze)[P]=ie),onOpen:()=>t.showColor?.(te(t.spec())[P],Hv[P]??"fill"),palette:de,against:()=>{let ie=H&&te(t.spec())[H];return ie?{label:_n[H].toLowerCase(),hex:ie}:void 0}});Q(re,_n[P],oe)}he.append(re),p=R("div",{class:"tune-warnings","aria-live":"polite"}),he.append(p);let He={1:"Validating",2:"Guests",3:"Members",4:"Admin",5:"Banned"},st={};try{let P=JSON.parse(localStorage.getItem("musewith-brief")??"{}");for(let H of P.board?.groups??[])Number.isInteger(H.id)&&H.id>0&&H.id<1e3&&(st[String(H.id)]=typeof H.name=="string"?H.name.slice(0,40):"")}catch{}let wt=f($,`Member group colors (${z} theme)`,"Names of members in a group show in its color. Use the group numbers from your Admin CP.");for(let[P,H]of Object.entries(C.tokens.groupColors).sort((oe,ie)=>Number(oe[0])-Number(ie[0]))){let oe=Ss({label:`Group ${P}`,value:typeof H=="string"?H:H[z],onInput:Re=>t.change(fe=>{let Ue=fe.tokens.groupColors[P],je=typeof Ue=="string"?{light:Ue,dark:Ue}:{...Ue};je[z]=Re,fe.tokens.groupColors[P]=je}),onOpen:()=>{let Re=t.spec().tokens.groupColors[P];Re&&t.showColor?.(typeof Re=="string"?Re:Re[z],"text")},palette:de,against:()=>({label:"panels",hex:t.spec().tokens.themes[z].surface})}),ie=st[P]||He[P],ze=Q(wt,ie?`Group ${P} (${ie})`:`Group ${P}`,oe),ct=R("button",{type:"button",class:"pv-btn tune-small","aria-label":`Remove group ${P}`},"Remove");ct.addEventListener("click",()=>t.change(Re=>delete Re.tokens.groupColors[P],!0)),ze.classList.add("tune-gc"),ze.append(ct)}let yr=R("div",{class:"tune-row tune-add"}),xr=R("input",{type:"number",min:"1",max:"999",step:"1",placeholder:"Group number","aria-label":"Group number"}),kr=R("button",{type:"button",class:"pv-btn"},"Add a group");kr.addEventListener("click",()=>{let P=String(Math.trunc(Number(xr.value)));if(!/^[1-9]\d{0,2}$/.test(P)||P in C.tokens.groupColors)return;let H=C.tokens.themes[z].link;t.change(oe=>oe.tokens.groupColors[P]=H,!0)}),yr.append(xr,kr),wt.append(yr);let Sr=Object.keys(st).filter(P=>!(P in C.tokens.groupColors));if(Sr.length){let P=R("div",{class:"tune-row tune-add"});P.append(R("span",{class:"tune-note"},"From your brief:"));for(let H of Sr){let oe=R("button",{type:"button",class:"pv-btn"},st[H]?`Add ${st[H]} (${H})`:`Add group ${H}`);oe.addEventListener("click",()=>t.change(ie=>ie.tokens.groupColors[H]=C.tokens.themes[z].link,!0)),P.append(oe)}wt.append(P)}let Et=f($,"Background and panels",`What sits behind the page. The photo is shared by both themes. Gradients and panels are set for the ${z} theme.`),Uo=xs(C);if(Q(Et,"Behind the page",Me([{value:"photo",label:"A photo"},{value:"gradient",label:"A gradient"},{value:"plain",label:"Plain color"}],Uo,P=>t.change(H=>{let oe=H.tokens.backdrop??={kind:"plain"};if(oe.kind=P,P==="gradient"&&!oe.gradient){let ie=ze=>{let ct=H.tokens.themes[ze]??H.tokens.themes[ze==="light"?"dark":"light"];return{from:ct.background,to:ct.surfaceAlt,angle:180,shape:"linear"}};oe.gradient={light:ie("light"),dark:ie("dark")}}},!0))),Uo==="photo"||Uo==="plain"&&C.tokens.backdrop?.kind!=="plain"){let P=R("input",{type:"text",inputmode:"url",placeholder:"https://",spellcheck:"false"});P.value=C.images.background?.startsWith("blob:")?"":C.images.background??"";let H="Upload it to your board's File Manager, then paste its address.",oe=R("p",{class:"tune-note"},H);P.addEventListener("change",()=>{let Re=P.value.trim();if(Re&&!/^https:\/\/[^\s"'<>()]+$/.test(Re)){oe.textContent="That address won't work. It must start with https:// and have no spaces, quotes or brackets.";return}oe.textContent=H,t.change(fe=>{Re?fe.images.background=Re:delete fe.images.background,fe.tokens.backdrop&&(fe.tokens.backdrop.kind="photo")},!0)}),Q(Et,"Background photo",P),Et.append(oe);let ie=R("input",{type:"file",accept:"image/png, image/jpeg, image/webp, image/gif",class:"tune-file"});ie.addEventListener("change",()=>{let Re=ie.files?.[0];Re&&t.change(fe=>{fe.images.background?.startsWith("blob:")&&URL.revokeObjectURL(fe.images.background),fe.images.background=URL.createObjectURL(Re),fe.tokens.backdrop&&(fe.tokens.backdrop.kind="photo")},!0)});let ze=R("label",{class:"pv-btn tune-file-btn"},"Try a picture from this device");ze.append(ie);let ct=R("div",{class:"tune-row"});if(ct.append(ze),Et.append(ct),C.images.background?.startsWith("blob:")&&Et.append(R("p",{class:"tune-note"},"Showing a picture from this device, in this preview only. For your skin, upload it to your board's File Manager and paste its address above.")),C.images.background){let Re=C.tokens.backgroundDim[z];Q(Et,"Photo brightness",nt(.1,1.5,.05,Re.brightness,je=>`${Math.round(je*100)}%`,je=>t.change(dt=>dt.tokens.backgroundDim[z].brightness=je))),Q(Et,"Photo color",nt(0,2,.05,Re.saturation,je=>je===0?"Gray":`${Math.round(je*100)}%`,je=>t.change(dt=>dt.tokens.backgroundDim[z].saturation=je)));let fe=C.tokens.backdrop?.overlay?.[z],Ue=C.tokens.themes[z];if(Q(Et,`Over the photo (${z} theme)`,Me([{value:"none",label:"Nothing"},{value:"color",label:"A color"},{value:"gradient",label:"A gradient"}],fe?fe.gradient?"gradient":"color":"none",je=>t.change(dt=>{let Ft=dt.tokens.backdrop??={kind:"photo"},hn=Ft.overlay??={};if(je==="none")delete hn[z];else{let Al=hn[z]??{color:Ue.background,strength:.4};je==="gradient"?Al.gradient??={from:Ue.background,to:Ue.text,angle:180,shape:"linear",stops:[{color:Ue.background,at:0},{color:Ue.text,at:100}]}:delete Al.gradient,hn[z]=Al}Object.keys(hn).length||delete Ft.overlay},!0))),fe){let je=(dt,Ft=!1)=>t.change(hn=>dt(hn.tokens.backdrop.overlay[z]),Ft);fe.gradient?$i(Et,fe.gradient,(dt,Ft)=>je(hn=>dt(hn.gradient),Ft),de):Q(Et,"Overlay color",Ss({label:"Overlay color",value:fe.color,palette:de,onInput:dt=>je(Ft=>Ft.color=dt)})),Q(Et,"How strongly it covers the photo",nt(0,1,.05,fe.strength,dt=>`${Math.round(dt*100)}%`,dt=>je(Ft=>Ft.strength=dt)))}}}Uo==="gradient"&&$i(Et,C.tokens.backdrop.gradient[z],(P,H)=>t.change(oe=>P(oe.tokens.backdrop.gradient[z]),H),de);let Ts=C.tokens.panelOpacity[z];Q(Et,"Cards",nt(0,1,.05,Ts.card,P=>`${Math.round(P*100)}% solid`,P=>t.change(H=>H.tokens.panelOpacity[z].card=P))),Q(Et,"Large panels",nt(0,1,.05,Ts.panel,P=>`${Math.round(P*100)}% solid`,P=>t.change(H=>H.tokens.panelOpacity[z].panel=P))),Et.append(R("p",{class:"tune-note"},"Below 100% the background shows through. Readability tips under Colors update as you go."));let F=C.tokens.typography,B=f($,"Fonts and sizes","Each area can also give single spots a font of their own.");Q(B,"Headings",m(F.headingFont,!1,P=>t.change(H=>H.tokens.typography.headingFont=P))),Q(B,"Body text",m(F.bodyFont,!1,P=>t.change(H=>H.tokens.typography.bodyFont=P))),Q(B,"Labels and buttons",m(F.labelFont,!0,P=>t.change(H=>{P?H.tokens.typography.labelFont=P:delete H.tokens.typography.labelFont}))),Q(B,"Text size",nt(13,20,.5,F.baseSizePx,P=>`${P}px`,P=>t.change(H=>H.tokens.typography.baseSizePx=P))),Q(B,"Step between sizes",nt(1.1,1.4,.01,F.scaleRatio,P=>P.toFixed(2),P=>t.change(H=>H.tokens.typography.scaleRatio=P))),Q(B,"Text size button",Ho(C.tokens.extras.fontSizeToggle,P=>t.change(H=>H.tokens.extras.fontSizeToggle=P))),B.append(R("p",{class:"tune-note"},"Readers can make the text larger with an Aa button above the footer, and beside the light and dark switch in the menu or header. Their pick stays in their browser.")),Q(B,"Jcink copyright notice",Me(mp.map(P=>({value:P,label:fp[P]})),F.copyrightSize??"jcink",P=>t.change(H=>{P==="jcink"?delete H.tokens.typography.copyrightSize:H.tokens.typography.copyrightSize=P}))),u=R("p",{class:"tune-warn-head",role:"status"}),B.append(u);let J=C.tokens.shape,ce=f($,"Shape and spacing","Each area can also shape the corners of its own boxes.");Q(ce,"Corner roundness",nt(0,32,1,J.radiusPx,P=>`${P}px`,P=>t.change(H=>H.tokens.shape.radiusPx=P))),Q(ce,"Border width",nt(0,4,.5,J.borderWidthPx,P=>`${P}px`,P=>t.change(H=>H.tokens.shape.borderWidthPx=P))),Q(ce,"Shadows",Me(["none","soft","strong"].map(P=>({value:P,label:hl(P)})),J.shadow,P=>t.change(H=>H.tokens.shape.shadow=P))),Q(ce,"Spacing",Me([{value:"compact",label:"Compact"},{value:"cozy",label:"Cozy"},{value:"spacious",label:"Spacious"}],J.density,P=>t.change(H=>H.tokens.shape.density=P))),Q(ce,"Page width",Me(up.map(P=>({value:P,label:hp[P]})),J.pageWidth??"boxed",P=>t.change(H=>{P==="boxed"?delete H.tokens.shape.pageWidth:H.tokens.shape.pageWidth=P})));let ae=C.tokens.ornament,Fe=f($,"Ornaments","Each design is drawn from our own shape rules, never by AI. Each area picks where its ornaments show.");if(Q(Fe,"Style",Me(Xa.map(P=>({value:P,label:P==="deco"?"Art Deco":hl(P)})),ae.family,P=>t.change(H=>{H.tokens.ornament.family=P,P!=="none"&&H.tokens.ornament.amount<=0&&!H.tokens.ornament.places&&(H.tokens.ornament.amount=.3)},!0))),ae.family!=="none"){Q(Fe,"Detail",nt(0,1,.05,ae.ornate??.5,oe=>oe<.34?"Plain":oe<.67?"Medium":"Ornate",oe=>t.change(ie=>ie.tokens.ornament.ornate=oe)));let P=R("button",{type:"button",class:"pv-btn"},"Try another design");P.addEventListener("click",()=>t.change(oe=>oe.tokens.ornament.seed=(oe.tokens.ornament.seed+1+Math.floor(Math.random()*997))%1e5));let H=R("div",{class:"tune-row"});H.append(P),Fe.append(H)}W($,["headings","marks"],[],"Ornaments on every heading"),le($),Te($)}function le($){let C=Object.entries(t.fieldRoles?.()??{}).filter(([N])=>!N.startsWith("field_"));if(!C.length)return;let z=t.spec(),T=Gg(),O=f($,"Custom profile fields","Pick the field from your board that fills each spot. A spot set to Not on my board stays out of the skin. The preview shows sample answers, so it looks the same whatever number you pick."),I=(N,_)=>t.change(j=>{_?j.fields[N]=_:delete j.fields[N]},!0);if(T.length){let N=R("button",{type:"button",class:"pv-btn"},"Match my fields by name"),_=R("p",{class:"tune-note",role:"status"});N.addEventListener("click",()=>{let q=Ug(Object.fromEntries(C),T);t.change(ne=>{for(let[te]of C)delete ne.fields[te];Object.assign(ne.fields,q)},!0),_.textContent=`Matched ${Object.keys(q).length} of ${C.length} spots. Check each one below.`});let j=R("div",{class:"tune-row"});j.append(N),O.append(j,_)}else{let N=R("p",{class:"tune-note"}),_=R("a",{href:"/skin-builder/brief/"},"your brief");N.append("List your board's fields in ",_," to pick them by name. Or type each field's number from your Admin CP."),O.append(N)}for(let[N,_]of C){let j=z.fields[N],q;if(T.length){let te=[{value:"",label:"Not on my board"},...T.map(he=>({value:String(he.id),label:he.name?`Field ${he.id}: ${he.name}`:`Field ${he.id}`}))];j&&!T.some(he=>he.id===j)&&te.push({value:String(j),label:`Field ${j}`}),q=Me(te,j?String(j):"",he=>I(N,he?Number(he):null))}else{let te=R("input",{type:"number",min:"1",max:"999",step:"1",inputmode:"numeric",placeholder:"Not on my board"});te.value=j?String(j):"",te.addEventListener("change",()=>{let he=Math.trunc(Number(te.value));I(N,te.value.trim()&&he>=1&&he<=999?he:null)}),q=te}let ne=Q(O,ll(_.label),q);_.label!==ll(_.label)&&(ne.title=_.label)}let Z=R("button",{type:"button",class:"pv-btn"},"Download field sheet");Z.addEventListener("click",()=>{let N=t.spec(),_=Xg(N.skinName,Zg(t.fieldRoles?.()??{},N.fields)),j=R("a",{href:URL.createObjectURL(new Blob([_],{type:"text/html"})),download:`${N.skinName.replace(/[^\w -]+/g,"").trim()||"skin"} field sheet.html`});document.body.append(j),j.click(),j.remove(),setTimeout(()=>URL.revokeObjectURL(j.href),1e3)});let K=R("div",{class:"tune-row"});K.append(Z),O.append(K)}function Te($){let C=t.spec().tokens.buttons??{},z=f($,"Buttons","Each button can show its words, an emoji, or both. Paste or type any emoji. Emoji-only buttons keep their words for screen readers."),T=(O,I,Z=!1)=>t.change(K=>{let N=K.tokens.buttons??={},_=N[O]??{show:"words"};I(_),_.show==="words"&&!_.words&&!_.emoji?delete N[O]:N[O]=_,Object.keys(N).length||delete K.tokens.buttons},Z);for(let[O,I]of[["large","Topic and forum buttons"],["small","Post buttons"]]){z.append(R("p",{class:"tune-subhead"},I));for(let Z of Ri.filter(K=>Zo[K].size===O)){let K=C[Z],N=Zo[Z].label;Q(z,N,Me(Object.keys(Nl).map(j=>({value:j,label:Nl[j]})),K?.show??"words",j=>T(Z,q=>q.show=j,!0)));let _=K?.show??"words";if(_!=="emoji"){let j=R("input",{type:"text",maxlength:String($p),placeholder:N});j.value=K?.words??"",j.addEventListener("change",()=>{let q=j.value.trim().replace(/[<>]/g,"");j.value=q,T(Z,ne=>{q&&q!==N?ne.words=q:delete ne.words})}),Q(z,"Words",j).classList.add("tune-sub")}if(_!=="words"){let j=R("p",{class:"tune-note"}),q=R("input",{type:"text",maxlength:"12",spellcheck:"false"});q.value=K?.emoji??"",q.addEventListener("change",()=>{let te=q.value.trim();if(te&&!_i(te)){j.textContent="That won't work. Use one emoji or a few characters, with no spaces, quotes or brackets.";return}j.textContent=te?"":"Add an emoji. Until then the button shows its words.",T(Z,he=>{te?he.emoji=te:delete he.emoji})}),K?.emoji||(j.textContent="Add an emoji. Until then the button shows its words.");let ne=Q(z,"Emoji",q);ne.classList.add("tune-sub"),j.id=`${q.id}-note`,q.setAttribute("aria-describedby",j.id),ne.after(j)}}}}function se($){let C=t.spec().tokens.menuIcons,z=f($,"Menu icons","Icons for every menu and header link. Icons only keeps the words for screen readers, and the new messages count sits on the envelope.");if(Q(z,"Menu links show",Me([{value:"",label:"Words only (the layout's own)"},...Object.entries(kp).map(([O,I])=>({value:O,label:I}))],C?.show??"",O=>t.change(I=>{O?I.tokens.menuIcons={...I.tokens.menuIcons??{tile:"none"},show:O}:delete I.tokens.menuIcons},!0))),!C)return;Q(z,"Tile",Me(Object.entries(Sp).map(([O,I])=>({value:O,label:I})),C.tile,O=>t.change(I=>I.tokens.menuIcons.tile=O)));let T=C.size??(C.show==="icons"?20:16);Q(z,"Icon size",nt(Il[0],Il[1],1,T,O=>`${O} px`,O=>t.change(I=>I.tokens.menuIcons.size=O)))}function ve($){we($,["header","navigation"]),M($,["board","nav"]),se($),D($,["header","navigation"]),G($,"header"),W($,["header"],[])}function ht($){let C=t.spec().tokens.forumImages;we($,["index","boardStats"]),M($,["category","forum"],"forum titles on the Topic list too");let z=f($,"Forum images","Admins paste an image into each forum's description.");Q(z,"Style",Me([{value:"auto",label:"The layout's own style"},{value:"none",label:"None"},{value:"thumbnail",label:"Thumbnail"},{value:"banner",label:"Banner"},{value:"tile",label:"Tile"}],C.style,O=>t.change(I=>I.tokens.forumImages.style=O))),Q(z,"Shape",Me([{value:"auto",label:"Fit the style"},{value:"wide",label:"Wide"},{value:"landscape",label:"Landscape"},{value:"square",label:"Square"}],C.shape,O=>t.change(I=>I.tokens.forumImages.shape=O))),!!t.parts.find(O=>O.id===t.spec().parts.index.part)?.slots?.row?.grid?z.append(R("p",{class:"tune-note"},"This forum layout places its image as a piece: drag the Forum image piece in the preview, or set its cells under Index.")):Q(z,"Where it sits",Me([{value:"auto",label:"The layout's own spot"},{value:"top",label:"Top"},{value:"left",label:"Left"},{value:"right",label:"Right"},{value:"alternate",label:"Left and right, taking turns"},{value:"center",label:"Center, under the description"},{value:"bottom",label:"Bottom"},{value:"behind",label:"Behind the words"}],C.place??"auto",O=>t.change(I=>I.tokens.forumImages.place=O))),Q(z,"Keep in view",Me(["top","center","bottom"].map(O=>({value:O,label:hl(O)})),C.focus,O=>t.change(I=>I.tokens.forumImages.focus=O))),D($,["category","forum","stats"]),Y($,"small","Header and menu, Topic list, Posts"),W($,[],["forums","stats"])}function Qt($){we($,["topicList"]),M($,["topic"]),D($,["topic"]),W($,[],["topics"])}function wr($){we($,["postRow"]),M($,["postname","posttext"]),D($,["post","miniprofile"]),Y($,"post"),G($,"post"),W($,["posts"],["posts"])}function q0($){we($,["profile"]),M($,["profilename"]),D($,["profile"]),Y($,"profile"),G($,"profile"),W($,[],["profile"])}function Y0($){we($,["memberList"]),M($,["membername"]),D($,["member"]),Y($,"member"),W($,[],["members"])}let $l={skin:xe,header:ve,index:ht,topics:Qt,posts:wr,profile:q0,members:Y0};function Ms(){let $=e.scrollTop,C=window.scrollY;e.style.minHeight=`${e.offsetHeight}px`;let z=()=>{e.scrollTop=$,Math.abs(window.scrollY-C)>1&&window.scrollTo(window.scrollX,C)};requestAnimationFrame(()=>{z(),requestAnimationFrame(()=>{z(),e.style.minHeight=""})}),e.textContent="",p=null,u=null,d=null;let T=R("div",{class:"tune-head"});T.append(R("h2",{},"Fine-tune")),e.append(T),e.append(Q0());let O=t.picked?.();if(O&&O.address!==r){r=O.address;let I=(O.piece??O.address).split(/[.@/]/)[0],Z=n0[I];Z&&Z!==s&&(s=Z,i.add(Z))}if(O||(r=""),O&&g(e,O),c.matches&&e.append(R("p",{class:"tune-note tune-phone"},"On a phone you can change colors, fonts, sizes, pictures, words and other looks. Tap a piece to hide it, hide it on phones only or change its phone order. Layouts, dragging and resizing need a tablet or computer.")),a.matches){let I=Qe("wa-tab-group",{class:"tune-tabs",active:s,"aria-label":"Areas of the skin"}),Z=R("div");for(let[K,N]of Object.entries($s)){I.append(Qe("wa-tab",{slot:"nav",panel:K},N));let _=Qe("wa-tab-panel",{name:K});K===s&&(Z=R("div",{class:"tune-area",id:"tune-area","data-area":K}),_.append(Z)),I.append(_)}I.addEventListener("wa-tab-show",K=>{let N=K.detail?.name;!N||N===s||!(N in $s)||(s=N,Ll(N),setTimeout(()=>{Ms(),e.querySelector(`wa-tab[panel="${N}"]`)?.focus()}))}),e.append(I),$l[s](Z),l.add(s)}else for(let[I,Z]of Object.entries($s)){let K=Ei("tune-area-fold",Z,i.has(I),j=>{j?(i.add(I),Ll(I)):i.delete(I)});K.setAttribute("appearance","outlined");let N=R("div",{class:"tune-area","data-area":I});K.append(N),e.append(K);let _=s;s=I,$l[I](N),l.add(I),s=_}x()}let vr=[],yo="",J0={colour:"color",radius:"corner",rounded:"corner",round:"corner",typeface:"font",bold:"weight",padding:"room",margin:"room",avatar:"picture",portrait:"picture",photo:"picture",nav:"menu",navigation:"menu",divider:"ornament",toggle:"switch"};function Jd($){for(let C=$.previousElementSibling;C;C=C.previousElementSibling)if(C.classList.contains("tune-sub-head"))return`${C.textContent}: ${$.dataset.find}`.trim();return($.dataset.find??"").trim()}function Qd(){let $={open:new Set(o),area:s,warnBox:p,floorBox:u},C=[];for(let z of Object.keys($s)){let T=R("div");s=z;try{$l[z](T)}catch{continue}for(let O of T.querySelectorAll("wa-details.tune-group")){let I=O.getAttribute("summary")??"";C.push({area:z,group:I,label:""});for(let Z of O.querySelectorAll(".tune-row[data-find]")){let K=Jd(Z);K&&!C.some(N=>N.area===z&&N.group===I&&N.label===K)&&C.push({area:z,group:I,label:K})}}}o.clear();for(let z of $.open)o.add(z);s=$.area,p=$.warnBox,u=$.floorBox,vr=C}function ep($){let C=$.toLowerCase().split(/\s+/).filter(Boolean).map(T=>J0[T]??T);if(!C.length)return[];let z=vr.map(T=>{let O=`${T.label} ${T.group} ${$s[T.area]}`.toLowerCase();if(!C.every(Z=>O.includes(Z)))return null;let I=(T.label||T.group).toLowerCase();return{f:T,score:C.every(Z=>I.includes(Z))?T.label?1:0:2}}).filter(T=>!!T);return z.sort((T,O)=>T.score-O.score),z.slice(0,12).map(T=>T.f)}function tp($){s=$.area,i.add($.area),o.add(`${$.area}:${$.group}`),yo="",Ll($.area),Ms(),setTimeout(()=>{let C=[...e.querySelectorAll(`.tune-area[data-area="${$.area}"] wa-details.tune-group`)].find(T=>T.getAttribute("summary")===$.group);if(!C)return;C.open=!0;let z=$.label&&[...C.querySelectorAll(".tune-row[data-find]")].find(T=>Jd(T)===$.label)||C;z.scrollIntoView({block:"center",behavior:document.body.classList.contains("pv-calm")?"auto":"smooth"}),z.classList.add("tune-found"),setTimeout(()=>z.classList.remove("tune-found"),2400),z.querySelector("input, select, wa-select, wa-slider, wa-switch, button")?.focus({preventScroll:!0})},80)}function Q0(){let $=R("div",{class:"tune-search",role:"search"}),C=R("input",{type:"search",placeholder:"Find a setting: font, corners, buttons\u2026","aria-label":"Find a setting",autocomplete:"off","aria-controls":"tune-search-results"});C.value=yo;let z=R("div",{class:"tune-search-results",id:"tune-search-results",role:"group","aria-label":"Settings found"}),T=()=>{if(z.textContent="",!yo.trim())return;let O=ep(yo);if(!O.length){z.append(R("p",{class:"tune-note"},"No setting by that name. Try another word, like color, font or corners."));return}for(let I of O){let Z=R("button",{type:"button",class:"tune-search-hit"});Z.append(R("span",{class:"tune-search-name"},I.label||I.group),R("span",{class:"tune-search-where"},I.label?`${$s[I.area]} \u203A ${I.group}`:$s[I.area])),Z.addEventListener("click",()=>tp(I)),Z.addEventListener("keydown",K=>{let N=[...z.querySelectorAll(".tune-search-hit")],_=N.indexOf(Z);if(K.key==="ArrowDown")(N[_+1]??N[0])?.focus();else if(K.key==="ArrowUp")(_===0?C:N[_-1])?.focus();else if(K.key==="Escape")C.focus();else return;K.preventDefault()}),z.append(Z)}};return C.addEventListener("focus",()=>{vr=[],setTimeout(()=>{vr.length||Qd(),T()})}),C.addEventListener("input",()=>{yo=C.value,vr.length||Qd(),T()}),C.addEventListener("keydown",O=>{if(O.key==="Enter"){let I=ep(yo)[0];I&&tp(I),O.preventDefault()}else O.key==="ArrowDown"?(z.querySelector(".tune-search-hit")?.focus(),O.preventDefault()):O.key==="Escape"&&yo&&(yo="",C.value="",T(),O.preventDefault())}),$.append(C,z),$}function Ll($){let C=Bv[$];C&&t.showPage?.(C)}return{refresh:x,redraw:Ms}}var Uv="<svg xmlns='http://www.w3.org/2000/svg' width='260' height='160'><text x='10' y='90' transform='rotate(-24 130 80)' font-family='sans-serif' font-size='18' fill='rgba(128,128,128,0.16)'>MuseWith preview</text></svg>",Gv=`<style>
html::after{content:"";position:fixed;inset:0;z-index:2147483647;pointer-events:none;background-image:url("data:image/svg+xml,${encodeURIComponent(Uv)}");}
body{-webkit-user-select:none;user-select:none;}
html[data-mw-dragging],html[data-mw-dragging] *{cursor:grabbing!important;}
</style>`,Zv=e=>e.replace(/<\/(script)/gi,"<\\/$1").replace(/<!--/g,"<\\!--");function a0(e,t,n){let o=`<script>window.__MW=${JSON.stringify(t).replace(/</g,"\\u003c")}<\/script><script>${Zv(n)}<\/script>`;return e.replace("</head>",()=>`${Gv}</head>`).replace(/<\/body>(?![\s\S]*<\/body>)/,()=>`${o}</body>`)}var Ls=e=>!!e&&typeof e=="object"&&!Array.isArray(e),Rd={light:"#000000",dark:"#000000"},Xv={none:[],soft:[{angle:90,distance:2,blur:8,spread:0,color:Rd,strength:.12}],strong:[{angle:90,distance:6,blur:18,spread:0,color:Rd,strength:.3}],glow:[{angle:0,distance:0,blur:12,spread:0,color:"accent",strength:.6}],inset:[{angle:90,distance:2,blur:6,spread:0,color:Rd,strength:.25,inset:!0}]},Kv={all:"all",top:"top",right:"right",bottom:"bottom",left:"left"};function qv(e){let t={};for(let[n,o]of Object.entries(e))switch(n){case"background":e.gradient||(t.fill?t.fill.color=o:t.fill={color:o});break;case"gradient":t.fill={...Ls(t.fill)?t.fill:{},layers:[{kind:"gradient",gradient:o}]};break;case"padX":t.padding={...Ls(t.padding)?t.padding:{},l:o,r:o};break;case"padY":t.padding={...Ls(t.padding)?t.padding:{},t:o,b:o};break;case"border":{if(!Ls(o))break;let{sides:s,...r}=o;t.borders={[Kv[String(s)]??"all"]:r};break}case"radius":t.corners={all:o};break;case"width":t.box={w:{px:o}};break;case"shadow":t.shadows=structuredClone(Xv[String(o)]??[]);break;default:t[n]=o}return t}function l0(e){let t=Ls(e.tokens)?e.tokens:void 0;!t||!Ls(t.elements)||(t.elements=Object.fromEntries(Object.entries(t.elements).map(([n,o])=>[n,Ls(o)?qv(o):o])))}var Li=2,Yv=3;var c0=5,un={nudges:"Small nudges on pieces were removed. Pieces now line up on a grid instead.",order:"Element order inside pieces was reset. Move whole pieces instead.",elementNudges:"Small nudges on elements were removed.",positions:"Moved boxes went back to their layout's own place.",dropped:"Some pieces no longer fit their spot and were taken out.",retired:"A retired option was turned into its piece."},As=class extends Error{},Ye=e=>!!e&&typeof e=="object"&&!Array.isArray(e),Jv=(e,t)=>JSON.stringify(e)===JSON.stringify(t),d0=e=>kn.includes(e),f0=e=>Cn.includes(e)?e:void 0;function g0(e,t){if(!Ye(e))throw new As("This is not a saved skin.");let n=e.specVersion??1;if(n!==1&&n!==2&&n!==3&&n!==4&&n!==5)throw typeof n=="number"&&n>c0?new As(`This skin was saved by a newer MuseWith (version ${n}). Reload the page and try again.`):new As(`Unknown skin version: ${String(n)}`);let o=structuredClone(e),s=new Set,r=d=>(n!==4&&n!==5&&l0(d),d.specVersion=c0,{spec:d,notes:[...s]});if(n===3||n===4||n===5){if(ey(o,t)){let d=Ye(o.layout)?o.layout:null,u=d?.canvases;d&&delete d.canvases,Qv(o),m0(o,t,s),_d(o),u!==void 0&&Ye(o.layout)&&(o.layout.canvases=u)}return Yi(o),r(o)}if(n===2)return m0(o,t,s),_d(o),r(u0(o));let i=Ye(o.parts)?o.parts:{},l={},a=t.migrations.filter(d=>d.version<=Li);for(let d of et){let u=i[d];if(!Ye(u))continue;let h=t.parts[u.part];for(let f of a)ty(u,f.slotRenames[u.part]??{},f.oldDefaults[u.part]??{},h,s);l[d]=ny(u,h,s)}for(let d of p0(l,t).values()){let u=0;for(let h of d){let f=l[h.section]?.slots?.[h.slot];if(f)for(let m of[...f.pieces,...f.held??[]])Ge(m.entry)||(m.id=`c${++u}`)}}for(let d of a){for(let u of et){let h=l[u];if(h){for(let[f,m]of Object.entries(d.retired[h.part]??{}))if(f in h.modifiers){if(h.modifiers[f]===!1){let b=t.parts[h.part];for(let[w,y]of Object.entries(b?.slots??{})){let g=h.slots?.[w]??Vn(y);if(!g.pieces.some(x=>x.id===m)&&!g.held?.some(x=>x.id===m))continue;let v={...g,pieces:g.pieces.filter(x=>x.id!==m)};g.held&&(v.held=g.held.filter(x=>x.id!==m)),Pd(h,w,y,v)}s.add(un.retired)}delete h.modifiers[f]}}}b0(o,d.addressRenames)}for(let d of p0(l,t).values()){let u=new Map;for(let f of d)for(let m of f.def.default)u.set(m,(u.get(m)??0)+1);let h=new Map;for(let f of d){let m=l[f.section],b=v=>{if(!Ge(v.entry))return!0;let x=(h.get(v.id)??0)+1;return h.set(v.id,x),x<=Math.max(1,u.get(v.id)??0)?!0:(s.add(un.dropped),!1)},w=f.arrangement,y=w.pieces.filter(b),g=w.held?.filter(b);(y.length!==w.pieces.length||g?.length!==w.held?.length)&&Pd(m,f.slot,f.def,{...w,pieces:y,...g?{held:g}:{}})}}for(let d of et)l[d]&&(i[d]=l[d]);let c=o.moves;if(Ye(c))for(let d of Object.values(c))Ye(d)&&Array.isArray(d.order)&&s.add(un.order),Ye(d)&&Array.isArray(d.nudge)&&(d.nudge[0]||d.nudge[1])&&s.add(un.elementNudges);delete o.moves;let p=o.tokens;if(Ye(p)&&"positions"in p){let d=p.positions;Ye(d)&&Object.keys(d).length&&s.add(un.positions),delete p.positions}return o.specVersion=Li,o.libraryVersion=t.version,_d(o),r(u0(o))}function p0(e,t){let n=new Map;for(let o of et){let s=e[o],r=s&&t.parts[s.part];if(!(!s||!r))for(let[i,l]of Object.entries(r.slots)){let a=l.template==="wrapper"&&(o==="header"||o==="navigation")?"wrapper":`${o}:${l.template}`,c=n.get(a)??[];c.push({section:o,slot:i,def:l,arrangement:s.slots?.[i]??Vn(l)}),n.set(a,c)}}return n}function _d(e){let t=Ye(e.parts)?e.parts:{},n=Ye(e.layout)&&Ye(e.layout.boxes)?e.layout.boxes:{};for(let s of Object.values(t))if(Ye(s)){for(let[r,i]of Object.entries(s.slots??{})){let l=i.held??[],a=i.grid?i.pieces.reduce((u,h)=>Math.max(u,h.cell?h.cell.r+h.cell.h-1:0),0):0,c=l.map(({cell:u,...h})=>{let f={...h,hidden:!0};return i.grid&&a<Ze&&(f.cell={c:1,w:i.grid.cols,r:++a,h:1}),f}),{held:p,...d}=i;n[Ut(s.part,r)]={...d,pieces:[...i.pieces,...c]}}delete s.slots}let o=Ye(e.layout)?e.layout.page:void 0;Object.keys(n).length||o?e.layout={boxes:n,...o?{page:o}:{}}:delete e.layout,e.specVersion=Yv}function Qv(e){let t=Ye(e.parts)?e.parts:{},n=Ye(e.layout)&&Ye(e.layout.boxes)?e.layout.boxes:{};for(let s of Object.values(t)){if(!Ye(s))continue;let r=`slot:${s.part}/`;for(let[i,l]of Object.entries(n)){if(!i.startsWith(r))continue;let a=l.pieces.filter(c=>c.hidden).map(({cell:c,hidden:p,...d})=>d);(s.slots??={})[i.slice(r.length)]={...l,pieces:l.pieces.filter(c=>!c.hidden),...a.length?{held:a}:{}}}}let o=Ye(e.layout)?e.layout.page:void 0;o?e.layout={boxes:{},page:o}:delete e.layout,e.specVersion=Li}function ey(e,t){let n=typeof e.libraryVersion=="number"?e.libraryVersion:Li;return t.migrations.some(o=>o.version>n)}function u0(e){let{specVersion:t,libraryVersion:n,...o}=e;return{specVersion:t,libraryVersion:n,...o}}function ty(e,t,n,o,s){let r=new Map;for(let[i,l]of Object.entries(t))r.set(l,[...r.get(l)??[],i]);for(let[i,l]of r)if(l.filter(c=>e.slots?.[c]||e.layout?.[c]||e.grid?.[c]||e.pieces?.[c]).length){if(l.some(c=>e.slots?.[c])){let c=[...e.slots?.[i]??[]],p=d=>{if(Ge(d)&&c.includes(d))return s.add(un.dropped);c.push(d)};for(let d of l)for(let u of e.slots?.[d]??n[d]??[])p(u);if(!e.slots?.[i]){let d=new Set(l.flatMap(u=>n[u]??[]));(o?.slots[i]?.default??[]).forEach((u,h)=>{!d.has(u)&&!c.includes(u)&&c.splice(Math.min(h,c.length),0,u)})}(e.slots??={})[i]=c.slice(0,Ht)}for(let c of l)e.pieces?.[c]&&(e.pieces[i]={...e.pieces[c],...e.pieces[i]??{}}),e.layout?.[c]?.nudge&&Object.keys(e.layout[c].nudge).length&&s.add(un.nudges),delete e.slots?.[c],delete e.layout?.[c],delete e.grid?.[c],delete e.pieces?.[c]}}function ny(e,t,n){let o={part:e.part,modifiers:{...Ye(e.modifiers)?e.modifiers:{}}},s=new Set([...Object.keys(e.slots??{}),...Object.keys(e.layout??{}),...Object.keys(e.grid??{}),...Object.keys(e.pieces??{})]);for(let r of s){let i=t?.slots[r];if(!i){(e.slots?.[r]?.length||e.grid?.[r]?.held?.length)&&n.add(un.dropped);continue}Pd(o,r,i,oy(i,e.slots?.[r],e.layout?.[r],e.grid?.[r],e.pieces?.[r],n))}return o}function Pd(e,t,n,o){if(Jv(o,Vn(n))){delete e.slots?.[t],e.slots&&!Object.keys(e.slots).length&&delete e.slots;return}(e.slots??={})[t]=o}function oy(e,t,n,o,s,r){let i=[],l=new Set;(t??e.default).forEach((m,b)=>{let w=pt(m);if(!(e.kinds.includes(w)&&(Ge(m)?!d0(w)&&!l.has(w):d0(w))))return r.add(un.dropped);Ge(m)&&l.add(w),i.push({piece:h0({id:Ge(m)?w:"c0",entry:structuredClone(m)},s),index:b})}),n?.nudge&&Object.values(n.nudge).some(m=>Array.isArray(m)&&(m[0]||m[1]))&&r.add(un.nudges);let c=i.slice(0,Ht),p=(o?.held??[]).map(m=>m.entry).filter(m=>{let b=m!==void 0&&e.kinds.includes(pt(m))&&(!Ge(m)||!l.has(m));return b?Ge(m)&&l.add(m):r.add(un.dropped),b}).map(m=>h0({id:Ge(m)?m:"c0",entry:structuredClone(m)},s)).slice(0,Math.max(0,Ht-c.length)),d=e.grid??(o?qo:void 0);if(d){let m={...Bs(d)};return o&&(o.cols&&(m.cols=o.cols),o.rows&&(m.rows=o.rows),o.gapX!==void 0&&(m.gapX=o.gapX),o.gapY!==void 0&&(m.gapY=o.gapY),o.rowMin!==void 0&&(m.rowMin=o.rowMin)),{pieces:Ki(c.map(w=>w.piece),m.cols,d.place,(w,y)=>o?.cells?.[c[y].index]),grid:m,...p.length?{held:p}:{}}}p.length&&r.add(un.dropped);let u=sy(c,n);if(u.every(m=>m.items.length===1&&!m.align))return{pieces:c.map(m=>m.piece)};let h=[],f=0;for(let m of u)for(let b=0;b<m.items.length;b+=12){let w=m.items.slice(b,b+12);f+=1;let y=w.length,g=Math.floor(12/y),v=1;w.forEach((x,S)=>{let A=S===y-1?13-v:g,L={c:v,w:A,r:f,h:1},U=m.align==="between"?S===0?"start":S===y-1?"end":"center":f0(m.align);U&&(L.x=U),h.push({...x,cell:L}),v+=A})}return{pieces:h,grid:Bs(qo)}}function h0(e,t){let n=Ge(e.entry)?t?.[e.entry]:void 0;return n&&(n.hide?.length||n.labels&&Object.keys(n.labels).length)&&(e.settings=structuredClone(n)),e}function sy(e,t){let n=[],o=0;return e.forEach(({piece:s,index:r},i)=>{let l=t?.row?.[r];for(i>0&&(l===void 0||l>o)&&(o+=1);n.length<=o;)n.push({items:[]});n[o].items.push(s)}),n.forEach((s,r)=>{let i=t?.align?.[String(r)];(i==="between"||f0(i))&&(s.align=i)}),n.filter(s=>s.items.length)}function b0(e,t){let n=e.tokens;if(!Ye(n)||!Ye(n.elements)||!Object.keys(t).length)return;let o=n.elements;n.elements=Object.fromEntries(Object.entries(o).map(([s,r])=>[t[s]??s,r]))}function m0(e,t,n){let o=typeof e.libraryVersion=="number"?e.libraryVersion:Li,s=t.migrations.filter(i=>i.version>o);if(!s.length)return;let r=Ye(e.parts)?e.parts:{};for(let i of s){for(let l of Object.values(r))if(Ye(l)){for(let[a,c]of Object.entries(i.slotRenames[l.part]??{})){let p=l.slots?.[a];if(p)if(delete l.slots[a],l.slots[c]){let d=l.slots[c],u=new Set([...d.pieces,...d.held??[]].map(f=>f.id)),h=[...p.pieces,...p.held??[]].filter(f=>!u.has(f.id)).map(({cell:f,...m})=>m);h.length<p.pieces.length+(p.held?.length??0)&&n.add(un.dropped),d.grid?d.held=[...d.held??[],...h].slice(0,Ht):d.pieces=[...d.pieces,...h].slice(0,Ht)}else l.slots[c]=p}for(let[a,c]of Object.entries(i.retired[l.part]??{}))if(!(!Ye(l.modifiers)||!(a in l.modifiers))){if(l.modifiers[a]===!1)for(let p of Object.values(l.slots??{}))p.pieces=p.pieces.filter(d=>d.id!==c),p.held&&(p.held=p.held.filter(d=>d.id!==c));delete l.modifiers[a]}}b0(e,i.addressRenames)}e.libraryVersion=t.version}var ml=class{past=[];future=[];lastKey=null;lastAt=0;record(t,n,o=Date.now()){n!==void 0&&n===this.lastKey&&o-this.lastAt<700&&this.past.length>0||(this.past.push(JSON.stringify(t)),this.past.length>60&&this.past.shift()),this.future=[],this.lastKey=n??null,this.lastAt=o}undo(t){let n=this.past.pop();return n===void 0?null:(this.future.push(JSON.stringify(t)),this.lastKey=null,JSON.parse(n))}redo(t){let n=this.future.pop();return n===void 0?null:(this.past.push(JSON.stringify(t)),this.lastKey=null,JSON.parse(n))}canUndo(){return this.past.length>0}canRedo(){return this.future.length>0}clear(){this.past=[],this.future=[],this.lastKey=null}};var fl=class{constructor(t,n,o=()=>{}){this.lib=t;this.onChange=o;this.current=structuredClone(n)}lib;onChange;current;history=new ml;spec(){return this.current}dispatch(t){let n=kd(this.current,t,this.lib);return n.ok&&(this.history.record(this.current),this.current=n.spec,this.onChange(this.current,"edit")),n}amend(t){let n=kd(this.current,t,this.lib);!n.ok||JSON.stringify(n.spec)===JSON.stringify(this.current)||(this.current=n.spec,this.onChange(this.current,"edit"))}look(t,n){let o=JSON.stringify(this.current);n(this.current),JSON.stringify(this.current)!==o&&(this.history.record(JSON.parse(o),t),this.onChange(this.current,"look"))}load(t,n=!1){n?this.history.clear():this.history.record(this.current),this.current=structuredClone(t),this.onChange(this.current,"load")}undo(){let t=this.history.undo(this.current);t&&(this.current=t,this.onChange(this.current,"undo"))}redo(){let t=this.history.redo(this.current);t&&(this.current=t,this.onChange(this.current,"redo"))}canUndo(){return this.history.canUndo()}canRedo(){return this.history.canRedo()}};var ly=["index","forum","topic","profile","members"],gl=class extends Error{},zt=()=>{throw new gl},It=e=>e&&typeof e=="object"&&!Array.isArray(e)?e:zt(),Tt=(e,t,n)=>typeof e=="number"&&Number.isInteger(e)&&e>=t&&e<=n?e:zt(),Nd=e=>typeof e=="number"&&Number.isFinite(e)?e:zt(),Id=e=>typeof e=="boolean"?e:zt(),Jt=(e,t,n)=>typeof e=="string"&&e.length<=t&&(!n||n.test(e))?e:zt(),yn=(e,t)=>t.includes(e)?e:zt();function Fd(e){let t=It(e);return{section:yn(t.section,et),slot:Jt(t.slot,40,/^[\w-]+$/)}}function jo(e){let t=It(e),n=Jt(t.id,200);return!Zi.test(n)&&!Ds.test(n)&&!En.test(n)&&!$e(n)&&zt(),{...Fd(t),id:n}}function cy(e){let t=It(e);return t.piece!==void 0?{piece:jo(t.piece)}:{address:Jt(t.address,200,Bl)}}var bl=Math.max(oo,jt);function v0(e){let t=It(e),n={c:Tt(t.c,1,bl),w:Tt(t.w,1,bl),r:Tt(t.r,1,Ze),h:Tt(t.h,1,Ze)};return t.x!==void 0&&(n.x=yn(t.x,Cn)),t.y!==void 0&&(n.y=yn(t.y,Cn)),n}function y0(e){let t=Jt(e,200);return!Zi.test(t)&&!Ds.test(t)&&!En.test(t)&&!$e(t)&&zt(),t}function x0(e){let t=It(e);return(!Array.isArray(t.cells)||t.cells.length>Ht)&&zt(),{rows:Tt(t.rows,1,Ze),cells:t.cells.map(n=>({id:y0(It(n).id),cell:v0(It(n).cell)}))}}function zd(e){let t=It(e);return t.kind==="insert"?{kind:"insert",slot:Fd(t.slot),index:Tt(t.index,0,Ht)}:t.kind==="cell"?{kind:"cell",slot:Fd(t.slot),cell:v0(t.cell),...t.fine!==void 0?{fine:x0(t.fine)}:{}}:zt()}function dy(e){let t=It(e);if(t.t==="addBox")return{t:"addBox",region:yn(t.region,mn),index:Tt(t.index,0,Er.length+8)};let n=typeof t.container=="string"&&Rl(t.container)?t.container:zt();switch(t.t){case"removeBox":return Ol.test(n)?{t:"removeBox",container:n}:zt();case"region":return{t:"region",container:n,region:yn(t.region,mn),index:Tt(t.index,0,Er.length+8)};case"size":{if(t.size===null)return{t:"size",container:n,size:null};let o=It(t.size),s={};return o.width!==void 0&&(s.width=o.width==="full"?"full":{px:Tt(It(o.width).px,200,2e3)}),o.align!==void 0&&(s.align=yn(o.align,["start","center","end"])),o.minHeight!==void 0&&(s.minHeight=Tt(o.minHeight,0,800)),{t:"size",container:n,size:s}}}return zt()}function py(e){let t=It(e),n={a:Jt(t.a,200,Bl),tag:Jt(t.tag,20,/^[a-z][a-z0-9-]*$/)};if(t.text!==void 0&&(n.text=Jt(t.text,200)),t.fg!==void 0&&(n.fg=Jt(t.fg,80)),t.bg!==void 0&&((!Array.isArray(t.bg)||t.bg.length>40)&&zt(),n.bg=t.bg.map(o=>Jt(o,200))),t.theme!==void 0&&(n.theme=yn(t.theme,["light","dark"])),t.now!==void 0){let o=It(t.now);Object.keys(o).length>30&&zt(),n.now=Object.fromEntries(Object.entries(o).map(([s,r])=>[Jt(s,30,/^\w+$/),typeof r=="number"?Nd(r):Jt(r,80)]))}return n}function k0(e){try{let t=It(e),n=Tt(t.gen,0,Number.MAX_SAFE_INTEGER);switch(t.t){case"ready":return{t:"ready",gen:n};case"drop":return{t:"drop",gen:n,piece:jo(t.piece),target:zd(t.target)};case"add":return{t:"add",gen:n,target:t.target===null?null:zd(t.target)};case"dropEl":return{t:"dropEl",gen:n,el:Jt(t.el,200,Xi),target:zd(t.target)};case"hideEl":return{t:"hideEl",gen:n,el:Jt(t.el,200,Xi)};case"page":return{t:"page",gen:n,edit:dy(t.edit)};case"resize":return{t:"resize",gen:n,piece:jo(t.piece),c:Tt(t.c,1,bl),r:Tt(t.r,1,Ze),w:Tt(t.w,1,bl),h:Tt(t.h,1,Ze),...t.fine!==void 0?{fine:x0(t.fine)}:{}};case"remove":return{t:"remove",gen:n,piece:jo(t.piece)};case"copy":return{t:"copy",gen:n,piece:jo(t.piece)};case"layer":return{t:"layer",gen:n,piece:jo(t.piece),to:yn(t.to,["front","back","forward","backward"])};case"select":{let o=t.ref===null?null:cy(t.ref);if(!Array.isArray(t.chain)||t.chain.length>13||o&&!t.chain.length||!o&&t.chain.length)return zt();let s={t:"select",gen:n,ref:o,chain:t.chain.map(py)};return t.piece!==void 0&&t.piece!==null&&(s.piece=jo(t.piece)),t.open===!0&&(s.open=!0),s}case"scroll":{let o=It(t.anchor);return{t:"scroll",gen:n,anchor:{value:o.value===null?null:Jt(o.value,200),offset:Nd(o.offset),top:Nd(o.top)}}}case"key":return{t:"key",gen:n,key:Jt(t.key,20),ctrl:Id(t.ctrl),meta:Id(t.meta),shift:Id(t.shift)};case"found":return{t:"found",gen:n,count:Tt(t.count,0,1e6)};case"lost":return{t:"lost",gen:n,piece:jo(t.piece)};case"go":return{t:"go",gen:n,page:yn(t.page,ly)};case"colWidth":return{t:"colWidth",gen:n,section:yn(t.section,et),zone:yn(t.zone,["c1","c2","c3"]),cols:Tt(t.cols,1,48)};case"fit":{let o=Array.isArray(t.sizes)&&t.sizes.length<=Is?t.sizes:zt();return{t:"fit",gen:n,section:yn(t.section,et),sizes:o.map(s=>({id:y0(It(s).id),h:Tt(It(s).h,1,Tr)}))}}default:return null}}catch(t){if(t instanceof gl)return null;throw t}}var uy=4e3,wl=class{constructor(t,n,o,s=()=>{}){this.onMessage=o;this.onShow=s;let r=n.cloneNode(!1);r.id=`${n.id}-b`,n.after(r),this.frames=[n,r],t.style.position="relative";for(let i of this.frames)Object.assign(i.style,{position:"absolute",top:"0",left:"0"});this.hide(r),addEventListener("message",i=>this.receive(i))}onMessage;onShow;frames;front=0;shown=-1;pending=-1;timer;all(){return[...this.frames]}shownFrame(){return this.frames[this.front]}get gen(){return this.shown}show(t,n){this.pending=n;let o=this.frames[1-this.front];o.srcdoc=t,clearTimeout(this.timer),this.timer=setTimeout(()=>this.swap(n),uy)}toFrame(t,n){let o=this.shownFrame(),s=o.getBoundingClientRect(),r=o.offsetWidth?s.width/o.offsetWidth:1;return{x:(t-s.left)/r,y:(n-s.top)/r}}post(t){this.shown<0||this.shownFrame().contentWindow?.postMessage({...t,gen:this.shown},"*")}hide(t){t.style.visibility="hidden",t.style.pointerEvents="none",t.setAttribute("aria-hidden","true"),t.tabIndex=-1}swap(t){if(t!==this.pending)return;clearTimeout(this.timer);let n=this.frames[this.front];this.front=1-this.front;let o=this.frames[this.front];this.shown=t,this.pending=-1,o.style.visibility="",o.style.pointerEvents="",o.removeAttribute("aria-hidden"),o.removeAttribute("tabindex"),this.hide(n),this.onShow()}receive(t){let n=this.frames.findIndex(s=>s.contentWindow===t.source);if(n<0)return;let o=k0(t.data);if(o){if(o.t==="ready"){n!==this.front&&o.gen===this.pending&&this.swap(o.gen);return}n===this.front&&o.gen===this.shown&&this.onMessage(o)}}};var hy={index:["header","navigation","index","boardStats"],forum:["header","navigation","topicList"],topic:["header","navigation","postRow"],profile:["header","navigation","profile"],members:["header","navigation","memberList"]},my={link:"Your own link",fact:"Your own fact",text:"Your own words"},Ot=(e,t={},...n)=>{let o=document.createElement(e);for(let[s,r]of Object.entries(t))o.setAttribute(s,r);return o.append(...n),o},vl=class{constructor(t,n,o){this.button=t;this.box=n;this.host=o;t.addEventListener("click",()=>this.toggle(!this.open))}button;box;host;note=null;noteTimer;open=!1;form=null;made=new Map;stampFamily="";toggle(t){this.open=t,this.draw()}draw(){let{button:t,box:n}=this;if(n.hidden=!this.open,t.setAttribute("aria-pressed",String(this.open)),t.textContent=this.open?"Close pieces":"Add pieces",!this.open)return;n.replaceChildren();let o=Ot("button",{type:"button",class:"pv-btn tune-small pv-drawer-close","aria-label":"Close the pieces drawer"},"Close");if(o.addEventListener("click",()=>{this.toggle(!1),t.focus()}),n.append(o),this.host.phone()){n.append(Ot("p",{class:"small pv-drawer-note"},"Switch to Desktop or Tablet to add pieces. Phones get the look settings."));return}this.note=Ot("p",{class:"small pv-drawer-note",role:"status"},"Drag a piece onto the page. A pink bar or box shows where it lands. Let go anywhere else to stop."),n.append(this.note);let s=this.host.spec(),r=this.host.lib(),i=new Set(hy[this.host.page()]),l=[];for(let[a,c]of Gt(s,r)){let p=c.filter(x=>i.has(x.section));if(!p.length)continue;let d=p[0].section,u=Ot("div",{class:"pv-drawer-group"},Ot("h3",{},this.host.componentName(a,d)));for(let x of p)for(let S of $n(x.arrangement)){let A=this.chip(`\u21A9 ${ut(S)}`,"pv-chip pv-chip-back"),L={section:x.section,slot:x.slot,id:S.id};this.drag(A,()=>({entry:null,kind:pt(S.entry),own:Ge(S.entry),piece:L})),u.append(A)}let h=new Set(js(c).filter(x=>Ge(x.entry)).map(x=>pt(x.entry))),f=[...new Set(p.flatMap(x=>x.def.kinds))],m=x=>en[x]??x,b=x=>p.some(S=>r.scope?.[S.def.blocks[x]??""]?.copyable!==!1),w=f.filter(x=>!kn.includes(x));for(let x of[...w.filter(S=>!h.has(S)),...w.filter(S=>h.has(S)&&b(S))]){let S=this.chip(h.has(x)?`${m(x)} (another)`:m(x),"pv-chip");S.dataset.kind=x;let A=p.map(L=>L.def.blocks[x]).find(L=>L);this.drag(S,()=>({entry:x,kind:x,own:!0,...A?{block:A}:{}})),u.append(S)}let y=p[0].def.template,g=new Map;for(let[,x]of Gt(s,r))for(let S of x)for(let A of S.arrangement.pieces){let L=pt(A.entry),U=Lp[L]??bn(S.def,A),X=U?r.scope?.[U]:void 0;!U||!X||!Ge(A.entry)||f.includes(L)||g.has(L)||!X.copyable||!X.fits.includes(y)||g.set(L,U)}for(let[x,S]of g){let A=this.chip(m(x),"pv-chip");A.dataset.kind=x,A.dataset.block=S,this.drag(A,()=>({entry:x,kind:x,own:!0,block:S})),u.append(A)}for(let[x,S]of Object.entries(Mr)){let A=r.scope?.[S];if(!A||f.includes(x)||!A.fits.includes(y))continue;let L=this.chip(m(x),"pv-chip pv-chip-shape");L.dataset.kind=x,L.dataset.block=S,this.drag(L,()=>({entry:x,kind:x,own:!0,block:S})),u.append(L)}let v=Object.entries(Ko).filter(([x,S])=>!f.includes(x)&&r.scope?.[S]?.fits?.includes(y));if(v.length){let x=Ot("select",{class:"pv-stamp-family","aria-label":"Ornament style for new stamps"});for(let[S,A]of[["","Ornaments: the skin's own"],...ko.map(L=>[L,`Ornaments: ${Pi[L]}`])]){let L=Ot("option",{value:S},A);S===this.stampFamily&&(L.selected=!0),x.append(L)}x.addEventListener("change",()=>this.stampFamily=x.value),u.append(x);for(let[S,A]of v){let L=this.chip(m(S),"pv-chip pv-chip-shape pv-chip-stamp");L.dataset.kind=S,L.dataset.block=A,this.drag(L,()=>({entry:S,kind:S,own:!0,block:A,...this.stampFamily?{settings:{stamp:{family:this.stampFamily}}}:{}})),u.append(L)}}for(let x of kn){if(!f.includes(x))continue;let S=this.made.get(`${a}:${x}`);if(S){let L=this.chip(`${ut({entry:S})}`,"pv-chip pv-chip-own");this.drag(L,()=>({entry:S,kind:x,own:!1})),u.append(L)}let A=Ot("button",{type:"button",class:"pv-chip pv-chip-own","aria-expanded":String(this.form?.key===a&&this.form.kind===x)},`${my[x]}\u2026`);A.addEventListener("click",()=>{this.form=this.form?.key===a&&this.form.kind===x?null:{key:a,kind:x},this.draw()}),u.append(A),this.form?.key===a&&this.form.kind===x&&u.append(this.ownForm(a,x))}u.children.length>1&&l.push(u)}l.length||n.append(Ot("p",{class:"small"},"Every piece on this page is in place.")),n.append(...l)}tapped(t){let n=this.note;n&&(n.textContent=`To add "${t.textContent??""}", hold it and drag it onto the page. A pink bar or box shows where it lands.`,n.classList.add("pv-drawer-held"),n.scrollIntoView({block:"nearest"}),clearTimeout(this.noteTimer),this.noteTimer=setTimeout(()=>n.classList.remove("pv-drawer-held"),2500))}chip(t,n){return Ot("button",{type:"button",class:n},t)}ownForm(t,n){let o=Ot("form",{class:"pv-drawer-form"}),s=Ot("p",{class:"tune-note tune-slot-error",role:"alert"}),r=(l,a)=>{let c=Ot("input",a);return o.append(Ot("label",{class:"tune-row"},l,c)),c},i;if(n==="link"){let l=r("Words",{type:"text",maxlength:"40",name:"label",required:""}),a=r("Address",{type:"text",name:"href",placeholder:"https://\u2026 or index.php?\u2026",required:""});i=()=>Sn(l.value.trim())?Rs(a.value.trim())?{kind:"link",label:l.value.trim(),href:a.value.trim()}:"Start the address with https://, /, index.php or ?, with no spaces or quotes.":"Type 1 to 40 characters, with no < or >."}else if(n==="fact"){let l=r("Words beside it",{type:"text",maxlength:"40",name:"label",required:""}),a=r("Custom field number",{type:"number",min:"1",step:"1",name:"field",required:""});i=()=>Sn(l.value.trim())?Number.isInteger(Number(a.value))&&Number(a.value)>0?{kind:"fact",label:l.value.trim(),field:Number(a.value)}:"Type the field's number from your Admin CP.":"Type 1 to 40 characters, with no < or >."}else{let l=Ot("textarea",{name:"text",maxlength:String(zi),rows:"3",required:""});o.append(Ot("label",{class:"tune-row"},"Your words",l)),i=()=>_s(l.value.trim())?{kind:"text",text:l.value.trim()}:`Type up to ${zi} characters, with no < or >.`}return o.append(Ot("button",{type:"submit",class:"pv-btn"},"Make the piece"),s),o.addEventListener("submit",l=>{l.preventDefault();let a=i();if(typeof a=="string")return void(s.textContent=a);this.made.set(`${t}:${n}`,a),this.form=null,this.draw()}),o}drag(t,n){t.style.touchAction="none",t.addEventListener("pointerdown",o=>{if(o.button!==0)return;let s=o.pointerId,r=o.clientX,i=o.clientY,l=null;try{t.setPointerCapture(s)}catch{}let a=this.host.stage(),c=a.shownFrame().parentElement,p=(w,y)=>{let g=c.getBoundingClientRect();return w<g.left||w>g.right||y<g.top||y>g.bottom?{x:-1e5,y:-1e5}:a.toFrame(w,y)},d=w=>{if(w.pointerId===s){if(!l){if(Math.hypot(w.clientX-r,w.clientY-i)<4)return;let y=n();this.host.arm(y.entry,y.block,y.settings),a.post({t:"armAdd",kind:y.kind,own:y.own,...y.block?{block:y.block}:{},...y.piece?{piece:y.piece}:{}}),l=Ot("div",{class:"pv-ghost"},t.textContent??""),document.body.append(l),this.box.classList.add("pv-drawer-away")}l.style.left=`${w.clientX}px`,l.style.top=`${w.clientY}px`,a.post({t:"pointer",phase:"move",...p(w.clientX,w.clientY)})}},u=w=>{if(t.removeEventListener("pointermove",d),t.removeEventListener("pointerup",h),t.removeEventListener("pointercancel",f),removeEventListener("keydown",m,!0),removeEventListener("blur",b),!l){w&&this.tapped(t);return}l.remove(),w?(a.post({t:"pointer",phase:"up",...p(w.clientX,w.clientY)}),this.box.classList.remove("pv-drawer-away"),this.toggle(!1)):(this.host.arm(null),a.post({t:"pointer",phase:"cancel",x:0,y:0}),this.box.classList.remove("pv-drawer-away"))},h=w=>w.pointerId===s&&u(w),f=w=>w.pointerId===s&&u(null),m=w=>{w.key==="Escape"&&l&&(w.preventDefault(),w.stopImmediatePropagation(),u(null))},b=()=>u(null);t.addEventListener("pointermove",d),t.addEventListener("pointerup",h),t.addEventListener("pointercancel",f),addEventListener("keydown",m,!0),addEventListener("blur",b)})}};async function Ai(e,t={}){let n=await fetch(e,{credentials:"same-origin",...t,headers:{"content-type":"application/json",...t.headers??{}}}),o=await n.json().catch(()=>({}));if(!n.ok)throw new Error(o.error||"Something went wrong. Please try again.");return o}async function S0(){try{return!!(await Ai("/api/me")).user}catch{return!1}}var C0=()=>Ai("/api/skins"),E0=e=>Ai(`/api/skins/${encodeURIComponent(e)}`),$0=(e,t,n)=>Ai("/api/skins",{method:"POST",body:JSON.stringify({...n?{id:n}:{},name:e,spec:A0(t)})}),L0=e=>Ai(`/api/skins/${encodeURIComponent(e)}`,{method:"DELETE"});function Bd(e){return!!e.images.background?.startsWith("blob:")}function A0(e){if(!Bd(e))return e;let t=structuredClone(e);return delete t.images.background,t}var Dd="musewith-preview-draft";function M0(){try{let e=JSON.parse(localStorage.getItem(Dd)??"null");return e&&typeof e.base=="string"&&e.spec&&typeof e.spec=="object"?e:null}catch{return null}}function T0(e){try{localStorage.setItem(Dd,JSON.stringify({...e,spec:A0(e.spec)}))}catch{}}function yl(){try{localStorage.removeItem(Dd)}catch{}}var Sl=matchMedia(Od),fy="/skin-builder/preview/pack/",Hd=new Map;function Wo(e){return Hd.has(e)||Hd.set(e,fetch(`${fy}${e}?v=9db897691eb2`).then(t=>{if(!t.ok)throw new Error(`Could not load ${e}`);return t.json()})),Hd.get(e)}var ee={spec:"",page:"index",theme:"light",extra:null,viewer:"member",width:matchMedia("(max-width: 699px)").matches?"phone":"desktop",zoom:!1,scroll:null,selected:null,selectedRef:null},Vd=new Map,bt,gr=[],gy=`data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><rect width="80" height="80" fill="#8a9bb0"/><circle cx="40" cy="31" r="15" fill="#dfe5ec"/><path d="M12 80c3-18 15-27 28-27s25 9 28 27z" fill="#dfe5ec"/></svg>')}`;function by(e){let t={"m-2":"m-4","g-2":"g-4","acp-0":"acp-1","mcp-0":"mcp-1","group-2":"group-4"};return e=e.replace(/(<span\b[^>]*\bclass="[\w-]*username\b[^"]*"[^>]*>)\s*(<\/span>)/g,"$1Member Name$2"),e=e.replace(/(\bWelcome(?: back)?,?\s*<span\b[^>]*>)\s*(<\/span>)/g,"$1Member Name$2"),e=e.replaceAll("<!--mw:me-->",`<img src="${gy}" alt="">`),e=e.replace(/\bdata-mw-g="2"/g,'data-mw-g="4"'),e.replace(/\bclass=(["'])([^"']*)\1/g,(n,o,s)=>`class=${o}${s.split(/(\s+)/).map(r=>t[r]??r).join("")}${o}`)}var ye=e=>document.getElementById(e);function xn(){let e=Vd.get(ee.spec);if(!e){let t=(gr.find(n=>n.id===ee.spec)??gr[0]).spec;Vd.set(ee.spec,e=new fl(bt,t,wy))}return e}var Pn=()=>xn().spec(),Wd="load";function wy(e,t){Wd=t,t!=="load"&&Zd(),Yd(),t!=="look"&&(t!=="edit"&&br(),El?.(),to())}function Ud(e,t=[]){try{let n=g0(e,bt),o=[...new Set([...t,...n.notes])];return o.length&&Nt(o.join(" ")),n.spec}catch(n){return Nt(n instanceof As?n.message:"This skin couldn't be opened."),null}}var vo,D0={ornline:{w:12,h:3},orncenter:{w:3,h:4},ornmark:{w:2,h:3},orncorner:{w:4,h:6}},Vo=null,H0=null,j0=()=>!1,xl=e=>`${e.section}/${e.slot}/${e.id}`;function vy(e){switch(e.t){case"scroll":ee.scroll=e.anchor;return;case"select":if(!e.ref){if(!ee.selected)return;br(),El?.();return}ee.selected=Ey(e.chain,e.piece?xl(e.piece):void 0),ee.selectedRef=e.ref,W0?.();return;case"drop":{let t=ee.selectedRef;t&&"piece"in t&&xl(t.piece)===xl(e.piece)&&(ee.selectedRef={piece:{...e.target.slot,id:e.piece.id}}),eo({t:"drop",piece:e.piece,target:e.target})&&(Gd={...e.target.slot,id:e.piece.id});return}case"add":Vo&&e.target&&eo({t:"add",entry:Vo.entry,...Vo.block?{block:Vo.block}:{},...Vo.settings?{settings:Vo.settings}:{},target:e.target}),Vo=null;return;case"resize":eo({t:"resize",piece:e.piece,c:e.c,r:e.r,w:e.w,h:e.h,...e.fine?{fine:e.fine}:{}});return;case"remove":ee.selected?.piece?.startsWith(xl(e.piece))&&br(),eo({t:"remove",piece:e.piece});return;case"dropEl":eo({t:"dropEl",el:e.el,target:e.target});return;case"page":eo(e.edit);return;case"hideEl":br(),eo({t:"hideEl",el:e.el});return;case"layer":eo({t:"layer",piece:e.piece,to:e.to});return;case"copy":eo({t:"copy",piece:e.piece});return;case"key":j0({key:e.key,ctrlKey:e.ctrl,metaKey:e.meta,shiftKey:e.shift});return;case"lost":Nt("That piece landed where it can't be seen. Press Undo to bring it back.");return;case"found":{if(!no)return;let t=e.count===0?no.pages.shift():void 0;t?(ee.page=t,ee.scroll=null,to()):no=null;return}case"colWidth":eo({t:"zone",section:e.section,op:{op:"width",zone:e.zone,cols:e.cols}});return;case"fit":(Wd==="edit"||Wd==="look")&&xn().amend({t:"fit",section:e.section,sizes:e.sizes});return;case"go":ee.page=e.page,ee.scroll=null,to();return}}function eo(e){no=null;let t=xn().dispatch(e);return t.ok?t.notes.length&&Nt(t.notes.join(". ")+"."):Nt(t.reason),t.ok}var Gd=null,De={id:"",spec:null,list:[],max:25,member:!1},Nt=e=>ye("pv-save-status").textContent=e;function V0(e){let t=ye("pv-status"),n=document.createElement("button");n.type="button",n.textContent="Refresh page",n.addEventListener("click",()=>location.reload()),t.replaceChildren(e+" ",n),t.classList.add("pv-problem")}function Yd(){let e=Vd.get(ee.spec);ye("pv-undo").disabled=!e?.canUndo(),ye("pv-redo").disabled=!e?.canRedo()}var O0;function Zd(){clearTimeout(O0),O0=setTimeout(()=>T0({base:ee.spec,...De.id?{savedId:De.id}:{},name:ye("pv-name").value,spec:Pn()}),400)}var jd=()=>{};function Cl(){if(ye("pv-back").textContent=De.id?"Back to saved":"Start over",ye("pv-login").hidden=De.member,ye("pv-save-tools").hidden=!De.member,!De.member)return;ye("pv-save").textContent=De.id?"Save changes":"Save",ye("pv-save-new").hidden=!De.id,ye("pv-delete").hidden=!De.id;let e=ye("pv-saved");e.replaceChildren(Object.assign(document.createElement("option"),{value:"",textContent:De.list.length?`Your saved skins (${De.list.length} of ${De.max})`:"No saved skins yet"}),...De.list.map(t=>Object.assign(document.createElement("option"),{value:t.id,textContent:t.name}))),e.value=De.id,e.disabled=!De.list.length}async function Xd(){let e=await C0();De.list=e.skins,De.max=e.max}async function R0(e,t){Nt("Opening\u2026");try{let n=await E0(e);Nt(`Opened ${n.name}.`);let o=Ud(n.spec,n.notes);if(!o)return;De.id=n.id,De.spec=structuredClone(o),ye("pv-name").value=n.name,history.replaceState(null,"",`?skin=${encodeURIComponent(n.id)}`),yl(),xn().load(o,!0)}catch(n){Nt(n.message)}Cl(),t(),to()}async function _0(e){let t=ye("pv-name"),n=t.value.trim()||Pn().board.name;t.value=n;let o=Pn();Nt("Saving\u2026");try{let s=await $0(n,o,e?void 0:De.id||void 0);De.id=s.id,De.spec=structuredClone(o),history.replaceState(null,"",`?skin=${encodeURIComponent(s.id)}`),await Xd(),yl(),Nt(`Saved ${s.name}.${Bd(o)?" The picture from this device stays here only. Paste its address from your board's File Manager to keep it.":""}`)}catch(s){Nt(s.message)}Cl()}var no=null;function P0(){no&&vo.post({t:"find",hex:no.hex,kind:no.kind})}var W0;function br(){ee.selected=null,ee.selectedRef=null}var U0=new Map;function G0(e){let[t,n,...o]=e.split("/"),s=o.join("/");return!t||!n||!s||!et.includes(t)?null:{section:t,slot:n,id:s}}function yy(e){let t=G0(e);if(!t)return[];let n=Pn().parts[t.section],o=bt.parts[n.part]?.card;if(o&&Fs(n.part)&&Wt.includes(t.slot)){let i=`${n.part}/${t.slot}`,l=Pn().layout?.canvases?.[i]??bt.canvases?.[i],a=l?.pieces.find(u=>u.id===t.id);if(!l||!a||typeof a.entry!="string")return[];let c=Fn(o,t.slot),p=new Set(Object.values(bt.parts[n.part].slots).filter(u=>u.template===c).flatMap(u=>u.kinds)),d=new Set(l.pieces.map(u=>u.id));return(Xo[a.entry]??[]).filter(u=>p.has(u)&&!d.has(u))}let s=wn(Pn(),bt).parts[n.part]?.slots[t.slot];if(!s)return[];let r=an(Pn(),t.section,s,t.slot).pieces.find(i=>i.id===t.id);return!r||typeof r.entry!="string"?[]:(Xo[r.entry]??[]).filter(i=>s.kinds.includes(i))}var Z0={mini_profile:"Mini profile",post_row:"Post",profile:"Profile",forum_row:"Forum row",cat_head:"Category",topic_row:"Topic row",topic_list_head:"Topic list",board_stats:"Board stats",memberlist_row:"Member list entry",memberlist_head:"Member list",subf_head:"Subforums",redirect_row:"Link forum",crumbs:"Breadcrumb"},xy={a:"link",img:"picture",p:"words",ul:"list",ol:"list",li:"line in a list",button:"button",input:"box to type in",form:"form",nav:"menu",span:"words",strong:"bold words",b:"bold words",em:"words",i:"words",time:"date",table:"table",tr:"table row",td:"table cell",th:"table cell",label:"label",svg:"drawing",details:"drop-down",summary:"drop-down title",select:"menu",h1:"heading",h2:"heading",h3:"heading",h4:"heading",h5:"heading",h6:"heading"},ky=new Set(["span","p","em","i"]);function X0(e){let t=e.split("@")[0];if(t==="zones/wrapper")return"Page zone";if(t.includes("/")){let[s,r]=t.split("/");return r==="wrapper"?Sy[s.split(".")[0]]??"Page":Z0[r]??"Page"}let n=t.replace(/~\d+$/,""),o=U0.get(n)??bt.scope?.[n]?.kind;return o?en[o]??"Piece":"Piece"}var Sy={header:"Header",navigation:"Menu"};function I0(e){let t=(e.text??"").replace(/\s+/g," ").trim(),n=t.length>28?`${t.slice(0,26)}\u2026`:t,o=!n&&ky.has(e.tag)?"shape":xy[e.tag]??"box";return`${X0(e.a)}: ${o}${n?` "${n}"`:""}`}function K0(e){let t=s=>"#"+s.map(r=>Math.max(0,Math.min(255,Math.round(r))).toString(16).padStart(2,"0")).join(""),n=/^color\(srgb ([\d.e-]+) ([\d.e-]+) ([\d.e-]+)(?: \/ ([\d.]+))?\)/.exec(e??"");if(n)return{hex:t([n[1],n[2],n[3]].map(s=>Number(s)*255)),alpha:n[4]===void 0?1:Number(n[4])};let o=/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?/.exec(e??"");return o?{hex:t([o[1],o[2],o[3]].map(Number)),alpha:o[4]===void 0?1:Number(o[4])}:null}var Kd=e=>{let t=K0(e);return t&&t.alpha>0?t.hex:""};function Cy(e){if(!Array.isArray(e))return"";let t=e.map(o=>K0(String(o))).filter(o=>!!o&&o.alpha>0);if(!t.length)return"";let n=t[t.length-1].hex;for(let o=t.length-2;o>=0;o--)n=Wn(n,t[o].hex,Math.min(1,t[o].alpha));return n}function z0(e,t){let n=Kd(String(e.fg??"")),o=Cy(e.bg);return n&&o&&(t==="light"||t==="dark")?{theme:t,color:n,behind:o}:void 0}function Ey(e,t){let n=e[0],o=n.now??{},s=r=>typeof o[r]=="number"&&Number.isFinite(o[r])?o[r]:0;return{address:n.a,name:I0(n),parents:e.slice(1).map(r=>({address:r.a,name:I0(r),seen:z0(r,n.theme)})),seen:z0(n,n.theme),now:{size:s("size"),weight:s("weight"),spacing:s("spacing"),lineHeight:Math.round(s("lineHeight")*20)/20,padX:s("padX"),padY:s("padY"),radius:s("radius"),opacity:s("opacity"),color:Kd(String(o.color??"")),background:Kd(String(o.background??"")),width:s("width"),pic:o.pic===1,words:o.words!==0,guard:o.guard===1,framed:o.framed===1},phone:ee.width==="phone",...t?{piece:t}:{}}}var N0=0,$y=0;function Ly(e,t){for(let n of["header","navigation"])Ay(e,t,n);fr(e,t,"postRow"),fr(e,t,"profile"),fr(e,t,"index"),fr(e,t,"topicList"),fr(e,t,"memberList"),fr(e,t,"boardStats")}function fr(e,t,n){let o=e.parts[n]?.part,s=o?bt.parts[o]:void 0;if(!o||!s?.card||!Fs(o))return;let r=Dn(e.layout?.canvases,o);for(let i of Wt){let l=`${o}/${i}`,a=r.some(m=>Eo(m,i)),c=a?e.layout?.canvases?.[l]:bt.canvases?.[l];if(!c)continue;let p=Fn(s.card,i),d=Object.entries(s.slots).filter(([,m])=>m.template===p);for(let[m]of d)delete t[`${n}/${m}`];let u=c.pieces.filter(m=>!m.hidden),h=Object.fromEntries(u.map(m=>[m.id,Rt(m)]).filter(([,m])=>m!==0)),f=c.cols??(i==="mini"?uu:jt);t[`${n}/${i}`]={component:jn(n,p),takes:[...new Set(d.flatMap(([,m])=>m.kinds).concat(p===s.card?s.openers??[]:[],u.filter(ke).map(m=>m.id)))],template:p,mode:"grid",axis:"row",part:o,cols:f,fine:!0,cells:u.map(m=>({id:m.id,cell:{c:m.frame.x+1,r:m.frame.y+1,w:m.frame.w,h:m.frame.h}})),sizes:Object.fromEntries(Object.keys(en).map(m=>[m,{w:Math.max(1,Math.min(f,D0[m]?.w??(m in Mr?6:12))),h:3}])),...Object.keys(h).length?{layers:h}:{},pieceBlocks:Object.fromEntries(u.flatMap(m=>{let b=typeof m.entry=="string"?m.entry:m.entry.kind,w=m.block??d.map(([,y])=>y.blocks[b]).find(Boolean);return w?[[m.id,w]]:[]})),canvas:{...a?{}:{pre:!0},panels:u.filter(ke).map(m=>m.id)}}}}function Ay(e,t,n){let o=e.parts[n]?.part;if(!o||!Ni(n,o))return;let s=au(o),r=e.layout?.canvases?.[s]??bt.canvases?.[s],i=bt.parts[o];if(!r||!i)return;let l=Object.entries(i.slots).filter(([d,u])=>u.template==="wrapper"&&!/^box-/.test(d)&&!u.page&&!u.list);for(let[d]of l)delete t[`${n}/${d}`];let a=Object.entries(i.slots).filter(([,d])=>d.template==="wrapper"&&d.list),c=r.pieces.filter(d=>!d.hidden&&Zl(d,ee.viewer)),p=Object.fromEntries(c.map(d=>[d.id,Rt(d)]).filter(([,d])=>d!==0));t[`${n}/main`]={component:jn(n,"wrapper"),takes:[...new Set([...l,...a].flatMap(([,d])=>d.kinds).concat(i.openers??[]))],template:"wrapper",mode:"grid",axis:"row",part:o,cols:r.cols??jt,fine:!0,cells:c.map(d=>({id:d.id,cell:{c:d.frame.x+1,r:d.frame.y+1,w:d.frame.w,h:d.frame.h}})),sizes:Object.fromEntries(Object.keys(en).map(d=>[d,Qo[d]?{w:Qo[d].w,h:Math.max(1,Math.round(Qo[d].w*Or/jt/Qo[d].ratio/8))}:D0[d]??{w:d in Mr?6:12,h:1}]).map(([d,u])=>[d,r.cols?{w:Math.max(1,Math.round(u.w*r.cols/jt)),h:u.h}:u])),...Object.keys(p).length?{layers:p}:{},pieceBlocks:Object.fromEntries(c.flatMap(d=>{let u=typeof d.entry=="string"?d.entry:d.entry.kind,h=d.block??[...l,...a].map(([,f])=>f.blocks[u]).find(Boolean);return h?[[d.id,h]]:[]})),canvas:{...e.layout?.canvases?.[s]?{}:{pre:!0},panels:c.filter(ke).map(d=>d.id)}}}function My(e,t,n=""){let o=Gd;Gd=null;let s={};for(let[,r]of Gt(e,bt))for(let{section:i,slot:l,def:a,arrangement:c}of r){let p={component:jn(i,a.template),takes:a.kinds,template:a.template,mode:c.grid?"grid":"flow",axis:a.axis,part:e.parts[i]?.part},d=Object.fromEntries(c.pieces.flatMap(h=>{let f=bn(a,h);return f?[[h.id,f]]:[]}));Object.keys(d).length&&(p.pieceBlocks=d),c.lined&&(p.lined=!0),a.page&&(p.page=!0),c.grid?.fine&&(p.fine=!0);let u=c.grid||c.lined?c:Br(c,a);if(u.grid){p.cols=u.grid.cols;let h=u.pieces.filter(b=>!b.hidden);p.cells=h.map(b=>({id:b.id,cell:b.cell}));let f=Object.fromEntries(h.filter(b=>b.layer).map(b=>[b.id,b.layer]));Object.keys(f).length&&(p.layers=f);let m=a.grid?.place??a.layout?.cells??{};p.sizes=Object.fromEntries(Object.entries(m).map(([b,w])=>[b,{w:w.w,h:w.h}]))}s[`${i}/${l}`]=p}return Ly(e,s),{gen:t,mode:ee.width==="phone"||Sl.matches?"pick":"edit",slots:s,scope:Ry(),...bt.elements?{elements:Ty(n)}:{},page:na(e,bt),nav:ts(e,bt),names:{...Fi,...en},selected:ee.selectedRef??(ee.selected?{address:ee.selected.address}:null),scroll:ee.scroll,...o?{landed:o}:{}}}function Ty(e){let t={};for(let n of e.matchAll(/data-mw-el="([^"]+)"/g)){let o=n[1].replace(/~\d{1,2}@/,"@"),s=bt.elements?.[o];s&&(t[o]=s)}return t}var Oy=null;function Ry(){return Oy??=Object.fromEntries(Object.entries(bt.scope??{}).map(([e,t])=>[e,Qa(t)]))}var qd={},El=null;async function to(){let e=++N0,t=ye("pv-status");t.textContent="Loading\u2026",t.classList.remove("pv-problem");try{let n=Pn();Yd();let[o,s,r]=await Promise.all([Wo("base.json"),Wo(`pages/${ee.page}.json`),Wo("blocks.json")]),i=Object.values(n.parts).map(b=>b.part),l={};await Promise.all(i.map(async b=>l[b]=await Wo(`parts/${b}.json`)));for(let b of Object.values(l))for(let w of Object.values(b.manifest.slots??{}))for(let[y,g]of Object.entries(w.blocks))g&&U0.set(g,y);if(e!==N0)return;let a={};for(let b of et){let w=l[n.parts[b].part];Object.assign(a,lg(Ka(w.manifest,n.layout?.page),Hs(n,b),y=>w.blocks[y]?.fields??r[y]?.fields))}cg(n.tokens)||delete a.cover,JSON.stringify(a)!==JSON.stringify(qd)&&(qd=a,El?.());let c=n.tokens.themes,p=!!c.light,d=!!c.dark;ee.theme==="dark"&&!d&&(ee.theme="light"),ee.theme==="light"&&!p&&(ee.theme="dark");for(let b of document.querySelectorAll("[data-theme-pick]")){let w=b.dataset.themePick;b.hidden=w==="dark"?!d:!p}let u=ee.extra?n.tokens.themes.extra?.[ee.extra-1]:void 0;ee.extra&&!u&&(ee.extra=null);let h=mg(n,{base:o,page:s,parts:l,blocks:r},ee.page,{theme:u?u.base:ee.theme,extra:u?ee.extra:void 0,markPieces:!0,inspect:!0}).html,f=ee.viewer==="member"?by(h):h.replaceAll("<!--mw:me-->",""),m=++$y;vo.show(a0(wg(bg(f).html),My(n,m,f),'"use strict";(()=>{var yn=Object.defineProperty;var wn=(t,e,n)=>e in t?yn(t,e,{enumerable:!0,configurable:!0,writable:!0,value:n}):t[e]=n;var L=(t,e,n)=>wn(t,typeof e!="symbol"?e+"":e,n);var ct=["top","under","left","right","bottom"],dt=["header","navigation","crumbs"],ut=/^box:c([1-9]\\d?)$/;var ne=t=>ut.test(t),Ge=t=>dt.includes(t)||ne(t);var pt={top:"the top",under:"under the ad",left:"the left side",right:"the right side",bottom:"the bottom"},Sn={header:"The header",navigation:"The menu",crumbs:"The breadcrumb"},be=t=>ne(t)?"Your box":Sn[t];function ft(t,e){return ne(t)?[...ct]:t==="header"?["top","under","left","right"]:t==="crumbs"?["top","under"]:e==="side"?["left","right"]:["top","under","bottom"]}var Fe=["header","navigation","index","postRow","profile","topicList","memberList","boardStats"];var En={newTopic:{label:"New Topic",macros:["A_POST"],size:"large"},reply:{label:"Add Reply",macros:["A_REPLY"],size:"large"},poll:{label:"New Poll",macros:["A_POLL"],size:"large"},closed:{label:"Closed",macros:["A_LOCKED_B","A_POLLONLY_B"],size:"large"},fastReply:{label:"Fast Reply",macros:["T_QREPLY"],size:"large"},topicOptions:{label:"Topic Options",macros:["T_OPTS"],size:"large"},addEvent:{label:"Add Event",macros:["CAL_NEWEVENT"],size:"large"},quote:{label:"Quote",macros:["P_QUOTE"],size:"small"},edit:{label:"Edit",macros:["P_EDIT"],size:"small"},delete:{label:"Delete",macros:["P_DELETE"],size:"small"},report:{label:"Report",macros:["P_REPORT"],size:"small"},pm:{label:"PM",macros:["P_MSG"],size:"small"},email:{label:"Email",macros:["P_EMAIL"],size:"small"},website:{label:"Website",macros:["P_WEBSITE"],size:"small"},card:{label:"Card",macros:["ADDRESS_CARD"],size:"small"}},Mo=Object.keys(En);var We=24;var oe=400,B=8;var Z=48,W=B;var xe=1280;var mt=/^[\\w.-]+(~\\d{1,2})?(\\/[\\w-]+)?@\\d+(\\.\\d+)*$/;var ht=["plate","namepanel","blocks","head","foot","id"];var gt=4,bt=6,ye=["boardname","tagline","text","link","fact","quicklinks","staff","myname"];var ue=Z;var xt=["top","c1","c2","c3","bottom","mini"];var ze=8;var He=t=>xt.includes(t);var vn=5,An="html[data-mw-edge],html[data-mw-edge] *{cursor:col-resize!important}";function Rn(t){let e=[];for(let n of t.querySelectorAll("[data-mw-canvas]")){let o=/^(\\w+)\\/(c[123])$/.exec(n.getAttribute("data-mw-canvas")??"");if(!o)continue;let r=n.closest("[data-mw-zone-box]")??n;e.push({box:r,zone:o[2],section:o[1],r:r.getBoundingClientRect()})}e.sort((n,o)=>n.r.left-o.r.left);for(let n=1;n<e.length;n++)if(e[n].r.left<e[n-1].r.right-2)return[];return e}function yt(t,e,n){for(let o of t.querySelectorAll("[data-mw-card], [data-mw-canvas-pre][data-mw-canvas$=\'/c1\']")){let r=o.hasAttribute("data-mw-card")?o:o.parentElement;if(!r)continue;let i=Rn(r);if(i.length<2)continue;let s=i[0].r.left,l=i[i.length-1].r.right-s;for(let a=0;a<i.length-1;a++){let d=i[a],m=i[a+1],h=(d.r.right+m.r.left)/2,g=Math.max(d.r.top,m.r.top),f=Math.max(d.r.bottom,m.r.bottom);if(Math.abs(e-h)<=vn&&n>=g&&n<=f&&l>0)return{left:d,right:m,first:d.r.left,total:l,cols:Math.round((d.r.right-s)/l*ue)-Math.round((d.r.left-s)/l*ue)}}}return null}function wt(t,e,n){let o=t.defaultView,r=t.createElement("style");r.textContent=An,t.head.append(r);let i=null,s=!1;o.addEventListener("pointermove",a=>{if(i){let m=i.total/ue,h=Math.round((a.clientX-i.left.r.left)/m);i.now=Math.max(ze,Math.min(i.span-ze,h)),i.line.style.left=`${i.left.r.left+i.now*m-1}px`,a.preventDefault();return}(e()&&a.buttons===0?yt(t,a.clientX,a.clientY):null)?t.documentElement.setAttribute("data-mw-edge",""):t.documentElement.removeAttribute("data-mw-edge")},!0),o.addEventListener("pointerdown",a=>{if(a.button!==0||!e())return;let d=yt(t,a.clientX,a.clientY);if(!d)return;a.preventDefault(),a.stopImmediatePropagation();let m=d.total/ue,h=Math.round((d.right.r.right-d.left.r.left)/m),g=t.createElement("mw-edge"),f=Math.min(d.left.r.top,d.right.r.top),y=Math.max(d.left.r.bottom,d.right.r.bottom);g.setAttribute("style",`position:fixed;z-index:2147483646;width:2px;background:#ff2e88;pointer-events:none;top:${f}px;height:${y-f}px;left:${d.left.r.right-1}px`),t.body.append(g),i={...d,span:h,line:g,now:d.cols},a.target?.setPointerCapture?.(a.pointerId)},!0);let l=(a,d)=>{if(!i)return;let m=i;i=null,m.line.remove(),t.documentElement.removeAttribute("data-mw-edge"),a.preventDefault(),a.stopImmediatePropagation(),s=!0,setTimeout(()=>s=!1,0),d&&m.now!==m.cols&&n({t:"colWidth",section:m.left.section,zone:m.left.zone,cols:m.now})};o.addEventListener("pointerup",a=>l(a,!0),!0),o.addEventListener("pointercancel",a=>l(a,!1),!0),o.addEventListener("click",a=>{s&&(s=!1,a.preventDefault(),a.stopImmediatePropagation())},!0)}var Xe="[data-mw-el],[data-mw-piece]";function z(t){let e=t&&/^(\\w+)\\/([\\w-]+)\\/(el:[\\w.\\/~@-]+|[\\w-]+(?:~\\d{1,2})?)$/.exec(t);return e?{section:e[1],slot:e[2],id:e[3]}:null}var Cn=t=>`${t.section}/${t.slot}/${t.id}`;function Ke(t){return(t&&t.nodeType===1?t:t?.parentElement??null)?.closest?.(Xe)??null}function q(t){let e=z(t.getAttribute("data-mw-piece"));return e?{piece:e}:{address:t.getAttribute("data-mw-el")}}function re(t,e){let[n,o]="piece"in e?["data-mw-piece",Cn(e.piece)]:["data-mw-el",e.address];return[...t.querySelectorAll(`[${n}]`)].filter(r=>r.getAttribute(n)===o&&!("address"in e&&r.hasAttribute("data-mw-piece")))}function D(t){let e=t.getBoundingClientRect();if(e.width>0||e.height>0)return{left:e.left,top:e.top,right:e.right,bottom:e.bottom};let n=null;for(let o of t.children){let r=D(o);r&&(n=n?{left:Math.min(n.left,r.left),top:Math.min(n.top,r.top),right:Math.max(n.right,r.right),bottom:Math.max(n.bottom,r.bottom)}:r)}return n}function pe(t,e){return e.find(n=>{let o=D(n);return o&&o.bottom>0&&o.top<t.innerHeight})??e[0]??null}function Q(t){return t.parentElement?.closest(Xe)??null}var we=t=>t.hasAttribute("data-mw-lock");function St(t,e){let n=t.defaultView,o=i=>{let s=re(t,i),l=e();if(l){let a=s.find(d=>d===l||d.contains(l)||l.contains(d));if(a)return a}return pe(n,s)},r=i=>{let s=i??t.body;return s?[...s.querySelectorAll(Xe)].filter(l=>Q(l)===i&&D(l)).map(q):[]};return{parent:i=>{let s=o(i),l=s&&Q(s);return l?q(l):null},children:i=>r(i?o(i):null),exists:i=>{let s=o(i);return!!s&&!!D(s)},locked:i=>{let s=o(i);return!s||we(s)}}}var Et=10;function J(t){let e=t?.getAttribute("data-mw-container");return e&&Ge(e)?e:null}function Mt(t){let e=t.getElementById("innerwrapper"),n=e&&D(e);if(!n)return null;let o=l=>t.querySelector(`mw-mark[data-k="${l}"]`)?.getBoundingClientRect().top,r=o("ad")??n.top,i=o("adend")??r,s=t.defaultView;return{board:n,ad:r,adEnd:i,view:{w:s.innerWidth,h:s.innerHeight}}}function Tn(t,e,n){let o=t.board;return e<o.left?"left":e>o.right?"right":n>o.bottom?"bottom":n<t.ad?"top":n<o.top?"under":null}function _n(t,e){let n=t.board;switch(e){case"top":return{left:n.left,right:n.right,top:Math.max(0,t.ad-40),bottom:t.ad};case"under":return{left:n.left,right:n.right,top:t.adEnd,bottom:Math.max(t.adEnd+4,n.top)};case"bottom":return{left:n.left,right:n.right,top:n.bottom,bottom:n.bottom+40};case"left":return{left:Math.max(0,n.left-160),right:n.left,top:n.top,bottom:n.bottom};case"right":return{left:n.right,right:Math.min(t.view.w,n.right+160),top:n.top,bottom:n.bottom}}}var Ve=(t,e)=>t.querySelector(`[data-mw-container="${e}"]`);function Rt(t,e,n,o){if(!Mt(t))return null;let r=Object.keys(n.regions).find(i=>n.regions[i].includes(e));return{kind:"page",track:(i,s)=>{let l=Mt(t),a=l&&Tn(l,i,s);if(!l||!a)return{fb:{target:null,spots:[]},edit:null};let d=_n(l,a);if(!ft(e,o).includes(a))return{fb:{target:null,spots:[],refused:{...d,reason:`${be(e)} can\'t go in ${pt[a]}`}},edit:null};let m=n.regions[a].filter(k=>k!==e).map(k=>({o:k,b:Ve(t,k)&&D(Ve(t,k))})),h=m.filter(k=>!!k.b),g=h.filter(k=>(k.b.top+k.b.bottom)/2<s).length,f=h[g]?.b,y=h[h.length-1]?.b,w=f?f.top:y?y.bottom:(d.top+d.bottom)/2,v=f??y??d,T={left:v.left,right:v.right,top:w-2,bottom:w+2},R=r===a&&h.length===m.length&&g===n.regions[a].indexOf(e);return{fb:{target:null,spots:[],bar:T},edit:R?null:{t:"region",container:e,region:a,index:g}}}}}function Ln(t,e,n,o,r){let i=a=>Math.round(a/Et)*Et,s={...r??{}};if(t==="s")return s.minHeight=Math.max(0,Math.min(800,i(o-e.top))),s.minHeight||delete s.minHeight,s;let l=t==="e"?n-e.left:e.right-n;return s.width={px:Math.max(200,Math.min(2e3,i(l)))},s}function Ct(t,e,n,o){let r=Ve(t,e),i=r&&D(r);if(!i)return null;let s=o.sizes?.[e];return{kind:"page",track:(l,a)=>{let d=Ln(n,i,l,a,s),m=n==="s"?{...i,bottom:i.top+Math.max(d.minHeight??0,4)}:n==="e"?{...i,right:i.left+d.width.px}:{...i,left:i.right-d.width.px},h=n==="s"?`${d.minHeight??0} px tall`:`${d.width.px} px wide`;return{fb:{target:null,spots:[],box:m,label:h},edit:{t:"size",container:e,size:d}}}}}function Tt(t,e,n){let o={...t.sizes?.[e]??{}};return n==="full"?o.width==="full"?delete o.width:o.width="full":o.align===n?delete o.align:o.align=n,{t:"size",container:e,size:Object.keys(o).length?o:null}}var _t=/^[a-z][a-z0-9-]{0,31}$/,Se=/^c\\d+$/;var Lt=/^([a-z][a-z0-9-]{0,31})~([2-9]|1[0-9])$/;var Pt=/^[\\w.-]+(?:\\/[\\w-]+)?(?:~\\d{1,2})?@\\d{1,3}(?:\\.\\d{1,3}){0,15}$/,Ot=t=>t.startsWith("el:")&&Pt.test(t.slice(3));var $t=t=>t==="post_row"||t==="mini_profile"?["post_row","mini_profile"]:[t];var Me=class extends Error{},se=()=>{throw new Me},ke=t=>t&&typeof t=="object"&&!Array.isArray(t)?t:se();var It=t=>typeof t=="number"&&Number.isFinite(t)?t:se(),$n=t=>typeof t=="boolean"?t:se(),ie=(t,e,n)=>typeof t=="string"&&t.length<=e&&(!n||n.test(t))?t:se(),Ee=(t,e)=>e.includes(t)?t:se();function In(t){let e=ke(t);return{section:Ee(e.section,Fe),slot:ie(e.slot,40,/^[\\w-]+$/)}}function Nt(t){let e=ke(t),n=ie(e.id,200);return!_t.test(n)&&!Se.test(n)&&!Lt.test(n)&&!Ot(n)&&se(),{...In(e),id:n}}function Nn(t){let e=ke(t);return e.piece!==void 0?{piece:Nt(e.piece)}:{address:ie(e.address,200,mt)}}var yr=Math.max(We,Z);function Dt(t,e){try{let n=ke(t);if(n.gen!==e)return null;switch(n.t){case"armAdd":{let o={t:"armAdd",gen:e,kind:ie(n.kind,40,/^[\\w-]+$/),own:$n(n.own)};return n.piece!==void 0&&(o.piece=Nt(n.piece)),n.block!==void 0&&(o.block=ie(n.block,64,/^[\\w-]+$/)),o}case"pointer":return{t:"pointer",gen:e,phase:Ee(n.phase,["move","up","cancel"]),x:It(n.x),y:It(n.y)};case"find":return{t:"find",gen:e,hex:ie(n.hex,7,/^#[0-9a-fA-F]{6}$/),kind:Ee(n.kind,["text","fill","line"])};case"select":return{t:"select",gen:e,ref:n.ref===null?null:Nn(n.ref)};case"step":return{t:"step",gen:e,key:Ee(n.key,["Escape"])};default:return null}}catch(n){if(n instanceof Me)return null;throw n}}var Dn={wrapper:"details for the whole page",cat_head:"category details",subf_head:"subforum details",forum_row:"forum details",redirect_row:"redirect forum details",topic_list_head:"topic list details",topic_row:"topic details",post_row:"post details",mini_profile:"the poster\'s details",profile:"profile details",memberlist_head:"member list details",memberlist_row:"member details",board_stats:"board stats"},Bn=["wrapper","profile","memberlist_row","mini_profile","post_row"],F="Can\'t go here.";function Ye(t,e){if(t.fields&&!Bn.includes(e))return`${F} Profile fields only show in posts, profiles, the member list and the page frame.`;if(t.frame)return`${F} This piece only works in the page frame.`;let n=t.fits.find(r=>r!==e)??t.fits[0],o=n?Dn[n]:void 0;return o?`${F} This piece shows ${o}.`:`${F} This spot does not take this piece.`}var ve=12,ae=24,Ft=48,Gn={w:4,h:1},Ue=(t,e)=>t.section===e.section&&t.slot===e.slot,Ae=t=>(t.right-t.left)*(t.bottom-t.top),Wt=(t,e)=>t.left>=e.left-1&&t.right<=e.right+1&&t.top>=e.top-1&&t.bottom<=e.bottom+1;function Fn(t){let e={left:t.left-ve,top:t.top-ve,right:t.right+ve,bottom:t.bottom+ve};if(e.bottom-e.top<ae){let n=(e.top+e.bottom)/2;e.top=n-ae/2,e.bottom=n+ae/2}if(e.right-e.left<ae){let n=(e.left+e.right)/2;e.left=n-ae/2,e.right=n+ae/2}return e}var zt=(t,e,n)=>{let o=!!n?.piece&&Ue(n.piece,t.slot),r=Fn(o||!t.base?t.rect:t.base);return e.x>=r.left&&e.x<=r.right&&e.y>=r.top&&e.y<=r.bottom};function fe(t,e,n){let o=e.el;if(o){if(!t.template)return`${F} This spot does not take this piece.`;if(!o.fits.includes(t.template))return Ye({fits:o.fits},t.template);if(o.from&&!$t(o.from).includes(t.template))return`${F} It stays with the rest of its template.`;let i=`${t.part}/${t.slot.slot}`;return o.inner?.includes(i)?`${F} That spot is inside it.`:o.stay&&!o.stay.includes(i)?`${F} The skin\'s script looks for it where it is.`:null}if(t.takes.includes(e.kind))return null;if(!e.block)return`${F} This spot does not take this piece.`;let r=n?.[e.block];return!r||!t.template?`${F} This spot does not take this piece.`:r.fits.includes(t.template)?null:Ye(r,t.template)}function Wn(t,e,n,o){return!(!zt(t,e,n)||fe(t,n,o)||n.self?.some(r=>Wt(t.rect,r)))}function Ht(t,e,n,o){let r=t.filter(i=>zt(i,e,n)&&!n.self?.some(s=>Wt(i.rect,s))).map(i=>({at:i,reason:fe(i,n,o)})).filter(i=>!!i.reason);return r.sort((i,s)=>s.at.depth-i.at.depth||Ae(i.at.rect)-Ae(s.at.rect)),r[0]??null}function Xt(t,e,n,o){let r=t.filter(a=>Wn(a,e,n,o));if(!r.length)return null;r.sort((a,d)=>d.depth-a.depth||Ae(a.rect)-Ae(d.rect));let i=a=>e.x>=a.left&&e.x<=a.right&&e.y>=a.top&&e.y<=a.bottom,s=r[0];if(s.empty){let a=s,d=h=>h.left>a.rect.left+2&&h.top<=a.rect.top+2&&h.bottom>a.rect.top,m=r.find(h=>!h.empty&&(a.page||h.depth>=a.depth&&d(h.base??h.rect))&&i(h.base??h.rect));m&&(s=m)}if(!s.empty&&!i(s.base??s.rect)&&t.some(a=>a!==s&&a.depth>=s.depth&&i(a.rect)&&fe(a,n,o)))return null;let l=s.mode==="grid"||s.xs?Kn(s,e,n):Hn(s,e,n);return l.kind==="cell"&&s.fine&&(l.fine=s.fine),{target:l,at:s}}function zn(t,e,n){return n==="column"?(t.top+t.bottom)/2<e.y:e.y>t.bottom?!0:e.y<t.top?!1:(t.left+t.right)/2<e.x}function Hn(t,e,n){let o=n.piece&&Ue(n.piece,t.slot)?n.piece.id:void 0,r=t.pieces.filter(i=>i.id!==o&&zn(i.rect,e,t.axis)).length;return{kind:"insert",slot:t.slot,index:r}}function Bt(t,e){let n=0,o=1/0;return t.forEach(([r,i],s)=>{let l=e<r?r-e:e>i?e-i:0;l<o&&(o=l,n=s)}),n+1}function Gt(t,e){let n=0;return t.forEach(([o],r)=>{Math.abs(o-e)<Math.abs(t[n][0]-e)&&(n=r)}),n+1}var Xn=(t,e)=>t.c<e.c+e.w&&e.c<t.c+t.w&&t.r<e.r+e.h&&e.r<t.r+t.h;function je(t,e,n){return(t.cells??[]).filter(o=>o.id!==n&&Xn(o.cell,e)).map(o=>o.id)}function Kn(t,e,n){let o=t.xs??[[t.rect.left,t.rect.right]],r=t.ys??[[t.rect.top,t.rect.bottom]],i=o.length,s=r.length,l=!!n.piece&&Ue(n.piece,t.slot),a=l?n.piece.id:void 0,d=n.self?.[0]?n.self[0].bottom-n.self[0].top:40,m=!l&&!!n.piece&&!!n.self?.[0]&&n.piece.section===t.slot.section&&He(n.piece.slot)&&He(t.slot.slot),h=o[0]?o[0][1]-o[0][0]:0,g=m&&h>0?{w:Math.max(1,Math.ceil((n.self[0].right-n.self[0].left-1)/h)),h:1}:null,f=l&&n.size?n.size:g??t.sizes?.[n.kind]??Gn,y=t.fineRows&&!l?{w:f.w,h:Math.max(1,Math.round(d/B))}:f,w=Math.max(1,Math.min(i,y.w)),v=Math.max(1,Math.min(s,y.h));t.empty&&!l&&n.self?.[0]&&h>0&&(w=Math.min(i,Math.max(w,Math.ceil((n.self[0].right-n.self[0].left-1)/h))));let T=(O,N)=>l&&n.grab?n.grab:[Math.floor((O-1)/2),Math.floor((N-1)/2)],R=Bt(o,e.x),k=Bt(r,e.y),A=l?n.corner:void 0,$=(O,N)=>A?{c:Math.max(1,Math.min(i-O+1,Gt(o,A.x))),w:O,r:Math.max(1,Math.min(s-N+1,Gt(r,A.y))),h:N}:{c:Math.max(1,Math.min(i-O+1,R-Math.min(T(O,N)[0],O-1))),w:O,r:Math.max(1,Math.min(s-N+1,k-Math.min(T(O,N)[1],N-1))),h:N},I=$(w,v);if(!l&&!je(t,{c:R,w:1,r:k,h:1}).length){for(;w>1&&je(t,I=$(w,v)).length;)w--;for(;!t.fineRows&&v>1&&je(t,I=$(w,v)).length;)v--;I=$(w,v)}return{kind:"cell",slot:t.slot,cell:I}}var Vn=4;function me(t,e){let n=0,o=1/0;return t.forEach(([r,i],s)=>{let l=e<r?r-e:e>i?e-i:0;l<o&&(o=l,n=s)}),n+1}function he(t,e,n){let o=t[Math.min(t.length,n.c)-1],r=t[Math.min(t.length,n.c+n.w-1)-1],i=e[Math.min(e.length,n.r)-1],s=e[Math.min(e.length,n.r+n.h-1)-1];return{left:o[0],top:i[0],right:r[1],bottom:s[1]}}var Kt=(t,e)=>t.section===e.section&&t.slot===e.slot;function Yn(t,e,n,o,r,i){let s=t.filter(y=>y.empty&&!fe(y,o,r)).map(y=>({...y.rect,key:`${y.slot.section}/${y.slot.slot}`}));if(!n||!e){let y=i?Ht(t,i,o,r):null;return{target:null,spots:s,...y?{refused:{...y.at.rect,reason:y.reason}}:{}}}if(n.kind==="cell"){let y=e.xs??[[e.rect.left,e.rect.right]],w=e.ys??[[e.rect.top,e.rect.bottom]],v={target:n,spots:s,box:he(y,w,n.cell)},T=o.piece&&Kt(o.piece,e.slot)?o.piece.id:void 0,R=e.cells?.length?e.cells.filter(A=>A.id!==T).map(A=>he(y,w,A.cell)):e.pieces.filter(A=>A.id!==T).map(A=>A.rect),k=jn(v.box,e.base??e.rect,R);k.length&&(v.guides=k);{let A=w[0][0],$=w[Math.max(0,w.length-1-(e.spare??2))][1];v.grid=y.map(([I,O])=>({left:I,right:O,top:A,bottom:Math.max($,A+24)}))}return v}let l=o.piece&&Kt(o.piece,e.slot)?o.piece.id:void 0,a=e.pieces.filter(y=>y.id!==l);if(!a.length)return{target:n,spots:s,box:e.rect};let d=3,m=a[n.index],h=a[n.index-1];if(e.axis==="column"){let y=m?m.rect.top-d:h.rect.bottom+d,w=(m??h).rect;return{target:n,spots:s,bar:{left:w.left,right:w.right,top:y-2,bottom:y+2}}}let g=(m??h).rect,f=m?g.left-d:g.right+d;return{target:n,spots:s,bar:{left:f-2,right:f+2,top:g.top,bottom:g.bottom}}}var Re=2,V=1;function jn(t,e,n){let o=[],r=a=>[a.left,(a.left+a.right)/2,a.right],i=a=>[a.top,(a.top+a.bottom)/2,a.bottom],s=new Set,l=a=>{let d=`${Math.round(a.left)},${Math.round(a.top)},${Math.round(a.right)},${Math.round(a.bottom)}`;s.has(d)||(s.add(d),o.push(a))};for(let a of n){for(let d of r(t))for(let m of r(a))Math.abs(d-m)<=Re&&l({left:m-V,right:m+V,top:Math.min(t.top,a.top),bottom:Math.max(t.bottom,a.bottom)});for(let d of i(t))for(let m of i(a))Math.abs(d-m)<=Re&&l({top:m-V,bottom:m+V,left:Math.min(t.left,a.left),right:Math.max(t.right,a.right)})}for(let a of r(t))for(let d of r(e))Math.abs(a-d)<=Re&&l({left:d-V,right:d+V,top:e.top,bottom:e.bottom});for(let a of i(t))for(let d of i(e))Math.abs(a-d)<=Re&&l({top:d-V,bottom:d+V,left:e.left,right:e.right});return o}function Un(t,e,n,o,r,i){let{c:s,r:l}=t,a=t.c+t.w-1,d=t.r+t.h-1;return e.includes("e")&&(a=Math.max(s,Math.min(r,n))),e.includes("w")&&(s=Math.min(a,Math.max(1,n))),e.includes("s")&&(d=Math.max(l,Math.min(i,o))),e.includes("n")&&(l=Math.min(d,Math.max(1,o))),{...t,c:s,r:l,w:a-s+1,h:d-l+1}}function Zn(t,e,n,o,r){let i=t.c,s=t.c+t.w-1,l=t.r,a=t.r+t.h-1;return o&&s-i+1<o&&(e.includes("w")?i=Math.max(1,s-o+1):s=Math.min(n,i+o-1)),r&&(i=Math.min(i,r.c),l=Math.min(l,r.r),s=Math.max(s,r.c+r.w-1),a=Math.max(a,r.r+r.h-1)),{...t,c:i,r:l,w:s-i+1,h:a-l+1}}var Ce=class{constructor(e){L(this,"host",e);L(this,"state","idle");L(this,"pointer",-1);L(this,"from",{x:0,y:0});L(this,"grab",null);L(this,"scene",[]);L(this,"now",null);L(this,"pageEdit",null)}press(e,n,o,r,i=!1){return this.state!=="idle"?!1:(this.pointer=e,this.from={x:n,y:o},this.grab=r,this.state="pressed",i&&this.begin(n,o),!0)}move(e,n,o){if(!(this.state==="idle"||e!==this.pointer)){if(this.state==="pressed"){if(Math.hypot(n-this.from.x,o-this.from.y)<Vn)return;this.begin(n,o);return}this.track(n,o)}}release(e,n,o){if(this.state==="idle"||e!==this.pointer)return;let r=this.state==="dragging";r&&this.track(n,o);let i=this.now,s=this.grab,l=this.pageEdit;if(this.end(r&&s.kind==="move"&&!!i?.target),!(!r||!i)){if(s.kind==="page"){l&&this.host.send({t:"page",edit:l});return}if(s.kind==="resize"){let a=i.size;a&&(a.c!==s.cell.c||a.r!==s.cell.r||a.w!==s.cell.w||a.h!==s.cell.h)&&this.host.send({t:"resize",piece:s.piece,c:a.c,r:a.r,w:a.w,h:a.h,...s.fine?{fine:s.fine}:{}});return}i.target&&(s.kind==="move"?this.host.send(s.el||!s.piece?{t:"dropEl",el:s.el,target:i.target}:{t:"drop",piece:s.piece,target:i.target}):this.host.send({t:"add",target:i.target}))}}cancel(){this.state!=="idle"&&this.end()}rescan(){this.state==="dragging"&&(this.scene=this.host.scene())}listen(e){e.addEventListener("pointermove",n=>this.move(n.pointerId,n.clientX,n.clientY),!0),e.addEventListener("pointerup",n=>this.release(n.pointerId,n.clientX,n.clientY),!0),e.addEventListener("pointercancel",n=>{n.pointerId===this.pointer&&this.cancel()},!0),e.addEventListener("keydown",n=>{n.key==="Escape"&&this.state!=="idle"&&(n.preventDefault(),n.stopImmediatePropagation(),this.cancel())},!0),e.addEventListener("blur",()=>this.cancel()),e.addEventListener("scroll",()=>this.rescan(),!0)}lost(e){e===this.pointer&&this.cancel()}begin(e,n){this.state="dragging";let o=this.grab;o.kind==="move"&&o.node&&this.host.follow?.(o.node,e-this.from.x,n-this.from.y),this.scene=this.host.scene(),this.track(e,n)}track(e,n){let o=this.grab;if(o.kind==="page"){let r=o.track(e,n);this.now=r.fb,this.pageEdit=r.edit}else if(o.kind==="resize"){let r=Zn(Un(o.cell,o.edge,me(o.xs,e),me(o.ys,n),o.xs.length,o.ys.length),o.edge,o.xs.length,o.least,o.hold);this.now={target:null,spots:[],box:he(o.xs,o.ys,r),size:r}}else{if(o.kind==="move"&&o.node){this.host.follow?.(o.node,e-this.from.x,n-this.from.y);let a=o.info.cells??o.info.self?.[0];a&&(o.info.corner={x:a.left+e-this.from.x,y:a.top+n-this.from.y})}let r=o.kind==="move"&&o.node?o.info.self?.[0]:void 0,i=r?{x:(r.left+r.right)/2+e-this.from.x,y:(r.top+r.bottom)/2+n-this.from.y}:{x:e,y:n},s=this.host.scope?.(),l=Xt(this.scene,i,o.info,s);this.now=Yn(this.scene,l?.at??null,l?.target??null,o.info,s,i)}this.host.draw(this.now)}end(e=!1){this.host.unfollow?.(e),this.state="idle",this.pointer=-1,this.grab=null,this.now=null,this.pageEdit=null,this.scene=[],this.host.draw(null)}};var qn="@keyframes mwpvhl{0%,100%{outline-color:rgba(255,46,136,.95)}50%{outline-color:rgba(255,46,136,.25)}}[data-mw-found]{outline:3px solid #ff2e88!important;outline-offset:2px!important;animation:mwpvhl .7s ease-in-out 4}";function Vt(t,e,n){let o=t.defaultView;if(!t.querySelector("style[data-mw-find]")){let a=t.createElement("style");a.setAttribute("data-mw-find",""),a.textContent=qn,t.head.appendChild(a)}for(let a of t.querySelectorAll("[data-mw-found]"))a.removeAttribute("data-mw-found");let r=parseInt(e.slice(1),16),i=`rgb(${r>>16&255}, ${r>>8&255}, ${r&255})`,s=[],l=t.body.getElementsByTagName("*");for(let a=0;a<l.length&&s.length<60;a++){let d=l[a],m=o.getComputedStyle(d);if(m.display==="none"||m.visibility==="hidden")continue;let h=d.getBoundingClientRect();if(h.width<2||h.height<2)continue;let g=!1;n==="text"?g=m.color===i&&[...d.childNodes].some(f=>f.nodeType===3&&!!f.textContent?.trim()):n==="line"?g=["Top","Right","Bottom","Left"].some(f=>parseFloat(m.getPropertyValue(`border-${f.toLowerCase()}-width`))>0&&m.getPropertyValue(`border-${f.toLowerCase()}-color`)===i):g=m.backgroundColor===i&&!s.some(f=>f.contains(d)),g&&s.push(d)}for(let a of s)a.setAttribute("data-mw-found","");return s[0]?.scrollIntoView({block:"center",behavior:"smooth"}),setTimeout(()=>s.forEach(a=>a.removeAttribute("data-mw-found")),3e3),s.length}function Yt(t,e=400){let n=t.ownerDocument,o=n.createTreeWalker(t,4),r=n.createRange(),i=0,s=0;for(let l=o.nextNode();l&&s<e;l=o.nextNode()){let a=l.textContent??"";for(let d of a.matchAll(/\\S+/g)){if(++s>e)break;r.setStart(l,d.index),r.setEnd(l,d.index+d[0].length);let m=0;for(let h of r.getClientRects())m+=h.width;i=Math.max(i,m)}}return i}function jt(t,e,n){let o=[];for(let r of t.querySelectorAll(`[data-mw-piece^="${e}/"]`)){if(!n.includes(r.getAttribute("data-mw-kind")??""))continue;let i=r.getBoundingClientRect();if(!i.height)continue;let s=r.ownerDocument.createRange();s.selectNodeContents(r);let l=[...s.getClientRects()].reduce((h,g)=>g.height>0?Math.max(h,g.bottom):h,i.bottom),a=Math.ceil((l-i.top-gt)/W),d=/span\\s+(\\d+)/.exec(r.ownerDocument.defaultView.getComputedStyle(r).gridRowEnd),m=d?Number(d[1]):Math.round(i.height/W);a>m&&o.push({id:r.getAttribute("data-mw-piece").slice(e.length+1),h:a})}return o}function Ut(t){let e=null,n=[],o={dx:0,dy:0},r,i=a=>n.push({el:a,style:a.getAttribute("style")}),s=()=>{for(let a of n.reverse())a.style===null?a.el.removeAttribute("style"):a.el.setAttribute("style",a.style);n=[],e=null},l=()=>{e&&e.style.setProperty("translate",`${o.dx}px ${o.dy}px`,"important")};return{follow(a,d,m){if(e!==a){clearTimeout(r),s(),e=a,i(a);let h=t.defaultView;for(let f=a.parentElement;f&&f!==t.body&&f!==t.documentElement;f=f.parentElement){let y=h.getComputedStyle(f);(y.overflow!=="visible"||y.overflowX!=="visible"||y.overflowY!=="visible"||y.contain.includes("paint"))&&(i(f),f.style.setProperty("overflow","visible","important"),f.style.setProperty("contain","none","important"))}let g=a.style;h.getComputedStyle(a).position==="static"&&g.setProperty("position","relative","important"),g.setProperty("z-index","2147483000","important"),g.setProperty("pointer-events","none","important"),g.setProperty("opacity","0.88","important"),g.setProperty("box-shadow","0 12px 32px rgba(0,0,0,.35)","important"),g.setProperty("cursor","grabbing","important"),g.setProperty("transition","none","important")}o={dx:d,dy:m},l()},end(a){clearTimeout(r),e&&(a?r=setTimeout(s,1500):s())},without(a){if(!e)return a();e.style.removeProperty("translate");try{return a()}finally{l()}}}}var Zt="This link works on your real board. The preview shows five sample pages: Index, Forum, Topic, Profile and Member list.";function Qn(t){let e;try{e=new URL(t,"https://board.example/")}catch{return null}if(!(e.pathname.endsWith("index.php")||e.pathname.endsWith("/")))return null;let n=e.searchParams,o=n.get("act");return n.get("showforum")?"forum":n.get("showtopic")?"topic":n.get("showuser")?"profile":o==="Members"?"members":!o||o==="idx"?"index":null}function qt(t,e,n){t.addEventListener("click",o=>{let r=o.target?.closest?.("a[href]");if(!r)return;let i=(r.getAttribute("href")??"").trim(),s=i.toLowerCase();if(!s||s.startsWith("#")||s.startsWith("javascript:"))return;o.preventDefault();let l=Qn(i);l?e(l):n(Zt,o.clientY)},!0),t.addEventListener("submit",o=>{o.preventDefault(),n(Zt,o.target.getBoundingClientRect().bottom)},!0)}var j="#c2185b",Jn=`\n:host{all:initial}\n*{box-sizing:border-box}\n#tools,#fb{position:fixed;inset:0;pointer-events:none}\nbutton{all:initial;position:fixed;display:none;align-items:center;justify-content:center;pointer-events:auto;touch-action:none;\n  min-width:24px;height:24px;padding:0 6px;border-radius:6px;background:${j};color:#fff;font:600 12px/1 system-ui,sans-serif;\n  box-shadow:0 2px 6px rgba(0,0,0,.35);cursor:grab;white-space:nowrap;user-select:none;-webkit-user-select:none}\nbutton:focus-visible{outline:2px solid #fff;outline-offset:1px}\n#sel{position:fixed;display:none;border:2px solid ${j};border-radius:2px}\n#ghosts>div{position:fixed;border:1px dashed rgba(194,24,91,.55);border-radius:2px}\n#tb{position:fixed;display:none;gap:3px;align-items:center;pointer-events:auto;padding:2px;border-radius:8px;background:#fff;box-shadow:0 2px 8px rgba(0,0,0,.35)}\n#tb button{position:static;display:flex;min-width:28px;height:28px}\n#tb button[hidden]{display:none}\n#tb button:disabled{opacity:.45;cursor:default}\n#trash{background:#b71c1c;cursor:pointer}\n#move{cursor:grab}\n#name,#parent,#settings{cursor:pointer}\n#tbnote{display:none;padding:0 6px;color:#333;font:12px/1 system-ui,sans-serif;white-space:nowrap}\n#menu{position:fixed;display:none;flex-direction:column;gap:2px;padding:4px;border-radius:8px;background:#fff;pointer-events:auto;box-shadow:0 2px 8px rgba(0,0,0,.35)}\n#menu button{position:static;display:flex;justify-content:flex-start;height:28px;cursor:pointer}\n.h{min-width:0;width:24px;height:24px;padding:0;background:transparent;box-shadow:none;border-radius:0}\n.h::after{content:"";width:10px;height:10px;background:#fff;border:2px solid ${j};border-radius:2px}\n@media (pointer:coarse){#tb button,#menu button{min-width:44px;height:44px}.h{width:44px;height:44px}}\n#tag{position:fixed;display:none;padding:2px 8px;border-radius:6px;background:${j};color:#fff;font:600 12px/1.5 system-ui,sans-serif;white-space:nowrap;box-shadow:0 2px 6px rgba(0,0,0,.3)}\n#bar{position:fixed;display:none;background:${j};border-radius:2px;box-shadow:0 0 0 1px #fff}\n#box{position:fixed;display:none;border:2px solid ${j};background:rgba(194,24,91,.14);border-radius:4px}\n#grid>div{position:fixed;border-left:1px dashed rgba(194,24,91,.35);border-right:1px dashed rgba(194,24,91,.35);background:rgba(194,24,91,.04)}\n#grid>div.guide{border:0;background:#ec4899;box-shadow:0 0 0 .5px #fff}\n#note{position:fixed;display:none;left:50%;transform:translateX(-50%);max-width:min(92vw,420px);padding:12px 16px;border-radius:8px;background:#1f2a2e;color:#fff;font:15px/1.45 system-ui,sans-serif;box-shadow:0 6px 24px rgba(0,0,0,.3)}\n#spots>div{position:fixed;border:2px dashed rgba(194,24,91,.7);border-radius:4px;background:rgba(194,24,91,.06)}\n#box span{position:absolute;left:0;top:-26px;padding:2px 8px;border-radius:6px;background:${j};color:#fff;font:600 12px/1.5 system-ui,sans-serif;white-space:nowrap}\n#refused{position:fixed;display:none;border:2px solid #b71c1c;background:rgba(183,28,28,.08);border-radius:4px}\n#refused span{position:absolute;left:0;top:-26px;max-width:320px;padding:2px 8px;border-radius:6px;background:#b71c1c;color:#fff;font:600 12px/1.5 system-ui,sans-serif;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n`,Te=["n","ne","e","se","s","sw","w","nw"];function Y(t,e){t.style.display="block",t.style.left=`${e.left}px`,t.style.top=`${e.top}px`,t.style.width=`${Math.max(0,e.right-e.left)}px`,t.style.height=`${Math.max(0,e.bottom-e.top)}px`}var _e=class{constructor(e){L(this,"host");L(this,"root");L(this,"tools");L(this,"tag");L(this,"sel");L(this,"ghosts");L(this,"tbnote");L(this,"view",null);L(this,"bar");L(this,"box");L(this,"grid");L(this,"spots");L(this,"boxWords");L(this,"refused");L(this,"refusedWords");L(this,"noteEl");L(this,"noteTimer");this.host=e.createElement("mw-overlay"),this.host.setAttribute("aria-hidden","true"),this.host.style.cssText="all:initial;position:fixed;inset:0;z-index:2147483646;pointer-events:none;display:block",this.root=this.host.attachShadow({mode:"open"});let n=e.createElement("style");n.textContent=Jn;let o=(a,d,m,h="")=>{let g=e.createElement(a);return g.id=d,h&&(g.textContent=h),m.appendChild(g),g};this.root.appendChild(n);let r=o("div","fb",this.root);this.spots=o("div","spots",r),this.grid=o("div","grid",r),this.box=o("div","box",r),this.boxWords=o("span","boxwords",this.box),this.bar=o("div","bar",r),this.refused=o("div","refused",r),this.refusedWords=o("span","refusedwords",this.refused);let i=o("div","tools",this.root);this.ghosts=o("div","ghosts",i),this.sel=o("div","sel",i);let s={};for(let a of Te){let d=o("button",`h-${a}`,i);d.className="h",d.dataset.edge=a,d.title="Drag to resize",d.style.cursor=`${a}-resize`,s[a]=d}let l=o("div","tb",i);l.setAttribute("role","toolbar"),this.tools={bar:l,move:o("button","move",l,"\\u283F"),name:o("button","name",l),parent:o("button","parent",l,"\\u2934"),settings:o("button","settings",l,"\\u2699"),forward:o("button","forward",l),backward:o("button","backward",l),copy:o("button","copy",l,"\\u29C9"),full:o("button","full",l,"\\u2194"),alStart:o("button","al-start",l,"\\u21E4"),alCenter:o("button","al-center",l,"\\u21B9"),alEnd:o("button","al-end",l,"\\u21E5"),addBox:o("button","add-box",l,"\\uFF0B\\u25A2"),trash:o("button","trash",l,"\\u{1F5D1}"),menu:o("div","menu",i),handles:s},this.tbnote=o("span","tbnote",l),this.tools.move.title="Drag to move",this.tools.name.title="The boxes around it",this.tools.parent.title="Select the box around it",this.tools.settings.title="Its settings",this.tools.trash.title="Take it out",this.tools.forward.title="Bring forward",this.tools.backward.title="Send back",this.tools.forward.append(Qt(e,"forward")),this.tools.backward.append(Qt(e,"backward")),this.tools.copy.title="Copy (Ctrl+D)",this.tools.full.title="Full width",this.tools.alStart.title="Line up on the left",this.tools.alCenter.title="Center it",this.tools.alEnd.title="Line up on the right",this.tools.addBox.title="Add a box after it",this.tag=o("div","tag",this.root),this.noteEl=o("div","note",this.root),this.noteEl.setAttribute("role","status"),e.documentElement.appendChild(this.host)}showSelection(e,n=this.view){let{bar:o,menu:r,handles:i,move:s,trash:l}=this.tools;this.view=e?n:null,this.ghosts.replaceChildren();for(let k of Object.values(i))k.style.display="none";if(!e||!n){this.sel.style.display="none",delete this.sel.dataset.ref,o.style.display="none",r.style.display="none";return}let a=this.host.ownerDocument,d=a.defaultView;this.sel.dataset.ref=n.ref,Y(this.sel,{left:e.left-2,top:e.top-2,right:e.right+2,bottom:e.bottom+2});for(let k of n.others){let A=a.createElement("div");Y(A,k),this.ghosts.appendChild(A)}this.tools.name.textContent=n.name,this.tools.parent.disabled=!n.chain.length,s.hidden=!n.move,l.hidden=!n.remove,this.tools.forward.hidden=this.tools.backward.hidden=!n.layers;let{forward:m,backward:h}=this.tools;m.disabled=!!n.stack&&!n.stack.up,h.disabled=!!n.stack&&!n.stack.down,m.title=m.disabled?"Bring forward: nothing it overlaps is in front of it":"Bring forward",h.title=h.disabled?"Send back: nothing it overlaps is behind it":"Send back",this.tools.copy.hidden=!n.copy;for(let k of[this.tools.full,this.tools.alStart,this.tools.alCenter,this.tools.alEnd])k.hidden=!n.sizing;this.tools.addBox.hidden=!n.addBox,this.tbnote.textContent=n.note??"",this.tbnote.style.display=n.note?"block":"none",o.style.display="flex";let g=o.offsetWidth,f=o.offsetHeight,y=e.top-f-6;if(y<2&&(y=e.top<2&&e.bottom>f+12?4:e.bottom+6),o.style.left=`${Math.max(2,Math.min(d.innerWidth-g-2,e.left))}px`,o.style.top=`${Math.max(2,Math.min(d.innerHeight-f-2,y))}px`,r.style.display!=="none"&&this.placeMenu(),!n.handles)return;let w=i.n.offsetWidth||24,v=e.right-e.left<40||e.bottom-e.top<40?w/2:0,T={w:e.left-v,c:(e.left+e.right)/2,e:e.right+v},R={n:e.top-v,c:(e.top+e.bottom)/2,s:e.bottom+v};for(let k of n.edges??Te){let A=k.includes("w")?T.w:k.includes("e")?T.e:T.c,$=k.includes("n")?R.n:k.includes("s")?R.s:R.c,I=i[k];I.style.display="flex",I.style.left=`${A-w/2}px`,I.style.top=`${$-w/2}px`}}toggleMenu(e=this.tools.menu.style.display==="none"){let{menu:n}=this.tools;if(!e||!this.view?.chain.length){n.style.display="none";return}let o=this.host.ownerDocument;n.replaceChildren(...this.view.chain.map((r,i)=>{let s=o.createElement("button");return s.textContent=r,s.dataset.level=String(i+1),s})),n.style.display="flex",this.placeMenu()}placeMenu(){let{menu:e,name:n}=this.tools,o=this.host.ownerDocument.defaultView,r=n.getBoundingClientRect();e.style.left=`${Math.max(2,Math.min(o.innerWidth-e.offsetWidth-2,r.left))}px`;let i=r.bottom+4;e.style.top=`${i+e.offsetHeight<o.innerHeight?i:Math.max(2,r.top-e.offsetHeight-4)}px`}showTag(e,n=0,o=0){if(!e){this.tag.style.display="none";return}let r=this.host.ownerDocument.defaultView;this.tag.textContent=e,this.tag.style.display="block";let i=this.tag.offsetWidth;this.tag.style.left=`${Math.max(4,Math.min(r.innerWidth-i-4,n+14))}px`,this.tag.style.top=`${Math.max(4,o-28)}px`}note(e,n){let o=this.host.ownerDocument.defaultView;this.noteEl.textContent=e,this.noteEl.style.display="block",this.noteEl.style.top=`${Math.max(8,Math.min(o.innerHeight-130,n+18))}px`,clearTimeout(this.noteTimer),this.noteTimer=setTimeout(()=>this.noteEl.style.display="none",3500)}draw(e){if(this.bar.style.display="none",this.box.style.display="none",this.refused.style.display="none",this.spots.replaceChildren(),this.grid.replaceChildren(),!e)return;let n=this.host.ownerDocument;for(let o of e.spots){let r=n.createElement("div");r.dataset.slot=o.key,Y(r,o),this.spots.appendChild(r)}for(let o of e.grid??[]){let r=n.createElement("div");Y(r,o),this.grid.appendChild(r)}for(let o of e.guides??[]){let r=n.createElement("div");r.className="guide",Y(r,o),this.grid.appendChild(r)}e.bar&&Y(this.bar,e.bar),e.box&&Y(this.box,e.box),this.boxWords.textContent=e.label??"",this.boxWords.style.display=e.label?"":"none",e.refused&&(Y(this.refused,e.refused),this.refusedWords.textContent=e.refused.reason)}};function Qt(t,e){let n="http://www.w3.org/2000/svg",o=t.createElementNS(n,"svg");o.setAttribute("viewBox","0 0 22 16"),o.setAttribute("width","22"),o.setAttribute("height","16"),o.setAttribute("aria-hidden","true");let r=(s,l,a)=>{let d=t.createElementNS(n,"rect");for(let[m,h]of Object.entries({x:s,y:l,width:8,height:8,rx:1,"stroke-width":1.6,stroke:"#fff",fill:a?"#fff":j}))d.setAttribute(m,String(h));return d},i=t.createElementNS(n,"path");i.setAttribute("d",e==="forward"?"M18 13V3M15 6l3-3 3 3":"M18 3v10M15 10l3 3 3-3");for(let[s,l]of Object.entries({fill:"none",stroke:"#fff","stroke-width":1.6,"stroke-linecap":"round","stroke-linejoin":"round"}))i.setAttribute(s,String(l));return e==="forward"?o.append(r(2,2,!1),r(6,6,!0),i):o.append(r(2,2,!0),r(6,6,!1),i),o}var eo=\'[data-mw-hover]{outline:2px dashed #ff2e88!important;outline-offset:1px!important;cursor:pointer!important}[data-mw-piece][data-mw-kind="image"]:empty:not([role]):not([data-mw-pic]){background:repeating-linear-gradient(135deg,rgba(255,46,136,.12) 0 8px,rgba(255,46,136,.03) 8px 16px)!important;outline:1px dashed rgba(255,46,136,.7);outline-offset:-1px;min-height:16px}[data-mw-card] [data-mw-canvas]{outline:1px dashed rgba(255,46,136,.28);outline-offset:-1px}\';function to(t){if(t==="transparent")return 0;let e=t.indexOf("/");return e>=0?parseFloat(t.slice(e+1)):t.startsWith("rgba(")?parseFloat(t.slice(5,-1).split(",")[3]):1}function no(t,e){let n=[];for(;e;e=e.parentElement){let o=t.getComputedStyle(e).backgroundColor,r=to(o);if(r>0&&n.push(o),r>=1)return n}return n.push("rgb(255, 255, 255)"),n}var Le=t=>{let e=t;for(;e&&e.nodeType===1&&!e.hasAttribute("data-mw-el");)e=e.parentElement;return e&&e.nodeType===1?e:null};function oo(t){let e=t.tagName.toLowerCase();return e==="a"?"Link":e==="img"?"Picture":/^h[1-6]$/.test(e)?"Heading":e==="button"?"Button":e==="input"||e==="select"||e==="textarea"?"Box to type in":["p","span","b","i","em","strong"].includes(e)?(t.textContent??"").trim()?"Words":"Box":e==="ul"||e==="ol"?"List":e==="li"?"List item":"Box"}function Ze(t,e){let n=t.closest("[data-mw-piece]"),o=n&&e[n.getAttribute("data-mw-kind")??""];return n===t&&o?o:oo(t)+(o?` in ${o}`:"")}function Jt(t,e){let n=t.document,o=[];for(let l=Le(e);l&&(o.push({a:l.getAttribute("data-mw-el"),tag:l.tagName.toLowerCase(),text:(l.textContent??"").trim().slice(0,60),fg:t.getComputedStyle(l).color,bg:no(t,l)}),!(o.length>12));l=Le(l.parentElement));if(!o.length)return o;let r=Le(e),i=t.getComputedStyle(r),s=l=>parseFloat(l)||0;return o[0].theme=n.documentElement.getAttribute("data-theme")==="dark"?"dark":"light",o[0].now={size:s(i.fontSize),weight:s(i.fontWeight),spacing:s(i.letterSpacing),lineHeight:i.lineHeight==="normal"?1.3:s(i.lineHeight)/(s(i.fontSize)||16),padX:s(i.paddingLeft),padY:s(i.paddingTop),radius:s(i.borderTopLeftRadius),opacity:s(i.opacity),color:i.color,background:i.backgroundColor,width:Math.round(r.getBoundingClientRect().width),pic:r.tagName==="IMG"||r.querySelector("img")||i.backgroundImage.includes("url(")?1:0,words:(r.textContent??"").trim()||r.matches("input, textarea, select")||r.querySelector("input, textarea, select")?1:0,guard:r.querySelector(\'mw-mark[data-k="ad"], mw-mark[data-k="cr"]\')?1:0,framed:r.matches("[data-mw-cp], [data-mw-cp] > *")||r.hasAttribute("data-mw-piece")&&r.closest("[data-mw-canvas]")?1:0},o}function en(t,e,n,o){let r=t.defaultView,i=t.createElement("style");i.setAttribute("data-mw-frame",""),i.textContent=eo;for(let a of t.querySelectorAll(\'[data-mw-piece][data-mw-kind="image"]:empty\'))r.getComputedStyle(a).backgroundImage.includes("url(")&&a.setAttribute("data-mw-pic","");t.head.append(i);let s=null,l=(a,d,m)=>{if(a===n.host){n.showTag(null);return}let h=o()?null:Le(a);h!==s&&(s?.removeAttribute("data-mw-hover"),s=h,s?.setAttribute("data-mw-hover","")),n.showTag(h?Ze(h,e.names):null,d,m)};return t.addEventListener("mouseleave",()=>l(null,0,0)),r.addEventListener("submit",a=>{a.preventDefault(),a.stopImmediatePropagation()},!0),{hover:l}}function tn(t,e){for(let n of["contextmenu","copy","cut","dragstart"])t.addEventListener(n,o=>o.preventDefault(),!0);t.addEventListener("keydown",n=>{let o=n.key.toLowerCase();(n.ctrlKey||n.metaKey)&&(o==="z"||o==="y")&&(n.preventDefault(),e({key:n.key,ctrl:n.ctrlKey,meta:n.metaKey,shift:n.shiftKey}))},!0)}var qe={w:160,wMax:480},on=40,le=12;function Qe(t,e,n){if(!t.ys||!t.ys.length)return;let o=t.ys.slice(0,t.ys.length-n),r=t.ys[0][0],i=(o[o.length-1]??t.ys[0])[1],s=e.fine?o:[];if(!e.fine){let a=Math.max(1,Math.round((i-r)/B));if(a+le>oe)return;for(let m=0;m<a;m++)s.push([r+m*B,r+(m+1)*B]);let d=(t.cells??[]).map(({id:m,cell:h})=>{let g=o[Math.min(o.length,h.r)-1]??t.ys[0],f=o[Math.min(o.length,h.r+h.h-1)-1]??g,y=Math.max(1,Math.min(a,Math.round((g[0]-r)/B)+1)),w=Math.max(1,Math.min(oe-y+1,Math.round((f[1]-g[0])/B)));return{id:m,cell:{...h,r:y,h:w}}});t.cells=d,t.fine={rows:a,cells:d}}let l=s[s.length-1][1];for(let a=0;a<le;a++)s.push([l+a*B,l+(a+1)*B]);t.ys=s,t.spare=le,t.fineRows=!0,t.rect={...t.rect,bottom:Math.max(t.rect.bottom,l+le*B)}}var X="data-mw-piece";function ee(t){let e=t.getBoundingClientRect();return e.width<=0&&e.height<=0?null:{left:e.left,top:e.top,right:e.right,bottom:e.bottom}}var ro=t=>t.length?t.reduce((e,n)=>({left:Math.min(e.left,n.left),top:Math.min(e.top,n.top),right:Math.max(e.right,n.right),bottom:Math.max(e.bottom,n.bottom)})):null;function Pe(t){let e=0;for(let n=t.parentElement;n;n=n.parentElement)n.hasAttribute(X)&&e++;return e}function io(t){let[e,n]=t.split("/");return{section:e,slot:n}}function rn(t,e){let n=[];for(let o of t){let r=o.getAttribute(X);if(!r||!r.startsWith(e+"/"))continue;let i=ee(o);i&&n.push({id:r.slice(e.length+1),rect:i,el:o})}return n}function Oe(t,e,n,o,r){return{slot:io(t),component:e.component,rect:o,depth:r,takes:e.takes,template:e.template,...e.part?{part:e.part}:{},...e.page?{page:!0}:{},mode:e.mode,axis:e.axis,pieces:[],...e.sizes?{sizes:e.sizes}:{}}}function nn(t,e,n,o,r){let i=t&&t!=="none"?t.split(/\\s+/).map(a=>parseFloat(a)).filter(a=>Number.isFinite(a)):[],s=i.length?i:Array.from({length:Math.max(1,r)},()=>(n-o*(r-1))/Math.max(1,r)),l=e;return s.map(a=>{let d=[l,l+a];return l+=a+o,d})}function Je(t,e,n,o){let r=ee(t);if(!r)return null;let i=t.ownerDocument.defaultView.getComputedStyle(t),s=T=>parseFloat(T)||0,l=r.left+s(i.paddingLeft)+s(i.borderLeftWidth),a=r.top+s(i.paddingTop)+s(i.borderTopWidth),d=r.right-r.left-s(i.paddingLeft)-s(i.paddingRight),m=r.bottom-r.top-s(i.paddingTop)-s(i.paddingBottom),h=s(i.columnGap),g=s(i.rowGap),f=(n.cells??[]).reduce((T,R)=>Math.max(T,R.cell.r+R.cell.h-1),1),y=nn(i.gridTemplateColumns,l,d,h,n.cols??12),w=nn(i.gridTemplateRows,a,m,g,f);for(let T=0;T<2;T++){let R=w[w.length-1][1];w.push([R+g,R+g+on])}let v=Oe(e,n,o,{...r,bottom:Math.max(r.bottom,w[w.length-1][1])},Pe(t));return v.base=r,v.pieces=rn([...t.children],e).map(({id:T,rect:R})=>({id:T,rect:R})),v.xs=y,v.ys=w,v.cells=n.cells??[],Qe(v,n,2),v}function $e(t,e,n,o){let r=Math.max(1,(e-t-o*(n-1))/n);return Array.from({length:n},(i,s)=>[t+s*(r+o),t+s*(r+o)+r])}function so(t,e){if(e.mode!=="flow"||e.lined||!e.cells||!e.cols)return;let n=e.cells.reduce((o,r)=>Math.max(o,r.cell.r+r.cell.h-1),1);t.xs=$e(t.rect.left,t.rect.right,e.cols,8),t.ys=ao(t,e.cells,n);for(let o=0;o<2;o++){let r=t.ys[t.ys.length-1][1];t.ys.push([r+6,r+6+on])}t.base=t.rect,t.rect={...t.rect,bottom:Math.max(t.rect.bottom,t.ys[t.ys.length-1][1])},t.cells=e.cells,Qe(t,e,2)}function ao(t,e,n){let o=Array(n+2).fill(void 0),r=Array(n+2).fill(void 0);for(let l of t.pieces){let a=e.find(m=>m.id===l.id)?.cell;if(!a)continue;o[a.r]=Math.min(o[a.r]??1/0,l.rect.top);let d=a.r+a.h-1;r[d]=Math.max(r[d]??-1/0,l.rect.bottom)}let i=$e(t.rect.top,t.rect.bottom,n,6),s=[];for(let l=1;l<=n;l++){let a=s[l-2]?.[1]??t.rect.top-6,d=Math.max(o[l]??i[l-1][0],a+1),m=r[l]??(o[l+1]!==void 0?o[l+1]-6:i[l-1][1]);m<=d&&(m=d+8),s.push([d,m])}return s}function lo(t,e,n,o){let r=ee(t);if(!r)return null;let i=t.hasAttribute("data-mw-canvas-pre"),s=t.ownerDocument.defaultView.getComputedStyle(t),l=T=>parseFloat(T)||0,a=r.left,d=r.right,m=r.top;if(i){a+=l(s.paddingLeft)+l(s.borderLeftWidth),d-=l(s.paddingRight)+l(s.borderRightWidth),m+=l(s.paddingTop)+l(s.borderTopWidth);let T=d-a;T>xe&&(a+=(T-xe)/2,d=a+xe)}let h=n.cols??Z,g=(n.cells??[]).reduce((T,R)=>Math.max(T,R.cell.r+R.cell.h-1),1),f=Math.max(g,Math.ceil((r.bottom-m)/W)),y=(d-a)/h,w=Oe(e,n,o,{left:a,top:m,right:d,bottom:m+f*W},Pe(t));w.base={...w.rect};let v=()=>[...t.matches(`[${X}^="${e}/"]`)?[t]:[],...t.querySelectorAll(`[${X}^="${e}/"]`)];if(w.pieces=v().flatMap(T=>{let R=ee(T);return R?[{id:T.getAttribute(X).slice(e.length+1),rect:R}]:[]}),w.xs=Array.from({length:h},(T,R)=>[a+R*y,a+(R+1)*y]),w.ys=Array.from({length:f+le},(T,R)=>[m+R*W,m+(R+1)*W]),w.spare=le,w.fineRows=!0,w.cells=n.cells??[],i){let T=new Map(v().map(k=>[k.getAttribute(X).slice(e.length+1),k.getAttribute("data-mw-kind")??""])),R=w.pieces.map(({id:k,rect:A})=>{let $=ye.includes(T.get(k)??""),I=Math.max(1,Math.min(h,$?Math.ceil((A.right-A.left+bt)/y):Math.round((A.right-A.left)/y))),O=Math.max(1,Math.round((A.left-a)/y)+1),N=Math.min(O,Math.max(1,h-Math.round((A.right-A.left)/y)+1)),G=Math.max(1,Math.min(I,h-N+1)),K=Math.max(1,Math.round((A.top-m)/W)+1),te=(A.bottom-A.top)/W;return{id:k,cell:{c:N,w:G,r:K,h:Math.max(1,$?Math.ceil(te-.05):Math.round(te))}}});for(let k of v()){let A=k===t?null:k.parentElement?.closest(`[${X}^="${e}/"]`),$=R.find(O=>O.id===k.getAttribute(X).slice(e.length+1)),I=A&&R.find(O=>O.id===A.getAttribute(X).slice(e.length+1));$&&I&&($.cell=co($.cell,I.cell))}w.cells=[...R,...w.cells.filter(k=>!R.some(A=>A.id===k.id))],w.fine={rows:f,cells:R}}return w.rect={...w.rect,bottom:w.ys[w.ys.length-1][1]},w}function co(t,e){let n=Math.min(t.w,e.w),o=Math.min(t.h,e.h);return{...t,w:n,h:o,c:Math.max(e.c,Math.min(t.c,e.c+e.w-n)),r:Math.max(e.r,Math.min(t.r,e.r+e.h-o))}}function et(t,e){let n=[];for(let r of t.querySelectorAll("[data-mw-canvas]")){let i=r.getAttribute("data-mw-canvas"),s=e.slots[i],l=s?.canvas&&lo(r,i,s,e);l&&n.push(l)}let o=t.createTreeWalker(t.body??t.documentElement,128);for(let r=o.nextNode();r;r=o.nextNode()){let i=/^mw-slot (\\w+\\/[\\w-]+)$/.exec(r.data.trim()),s=i&&e.slots[i[1]];if(!i||!s)continue;let l=i[1],a=[];for(let g=r.nextSibling;g&&!(g.nodeType===8&&g.data.trim()==="/mw-slot");g=g.nextSibling)g.nodeType===1&&a.push(g);let d=rn(a,l),m=ro(d.map(g=>g.rect));if(!m)continue;let h=Oe(l,s,e,m,Pe(r));h.pieces=d.map(({id:g,rect:f})=>({id:g,rect:f})),so(h,s),n.push(h)}for(let r of t.querySelectorAll("[data-mw-grid]")){let i=r.getAttribute("data-mw-grid"),s=e.slots[i],l=s&&Je(r,i,s,e);l&&n.push(l)}for(let r of t.querySelectorAll("mw-drop[data-mw-slot]")){let i=r.getAttribute("data-mw-slot"),s=e.slots[i];if(!s)continue;let l=r.getBoundingClientRect();if(!l.left&&!l.top&&!l.width&&!l.height&&!r.offsetParent)continue;let a=r.parentElement;for(;a&&t.defaultView.getComputedStyle(a).display==="contents";)a=a.parentElement;let d=a?a.getBoundingClientRect().right-l.left:qe.w,m=Math.max(qe.w,Math.min(qe.wMax,d)),h=Oe(i,s,e,{left:l.left,top:l.top,right:l.left+m,bottom:l.top+Ft},Pe(r));if(s.mode==="flow"&&!s.lined&&s.cols){h.xs=$e(h.rect.left,h.rect.right,s.cols,8),h.ys=[[h.rect.top,h.rect.bottom]],h.cells=[];let g=h.rect;Qe(h,s,0),h.rect=g}h.empty=!0,n.push(h)}return uo(n.filter(r=>r.empty)),n}function uo(t){let e=new Set;for(let n of t){if(e.has(n))continue;let o=t.filter(l=>Math.abs(l.rect.left-n.rect.left)<1&&Math.abs(l.rect.top-n.rect.top)<1);if(o.forEach(l=>e.add(l)),o.length<2)continue;let{left:r,right:i}=n.rect,s=(i-r-4*(o.length-1))/o.length;o.forEach((l,a)=>{l.rect={...l.rect,left:r+a*(s+4),right:r+a*(s+4)+s},l.xs&&(l.xs=$e(l.rect.left,l.rect.right,l.xs.length,8))})}}var sn=["data-mw-piece","data-mw-el"];function po(t,e){for(let n=e;n;n=n.parentElement){let o=t.getComputedStyle(n).position;if(o==="fixed"||o==="sticky")return!0}return!1}function fo(t,e,n,o){let r=0;for(let i of t.querySelectorAll(`[${e}]`)){if(i===o)return r;i.getAttribute(e)===n&&r++}return 0}function mo(t){let e=t.defaultView,n=e.scrollY;for(let o of[.15,.3,.5]){let r=t.elementFromPoint(e.innerWidth/2,e.innerHeight*o);for(;r&&!sn.some(l=>r.hasAttribute(l));)r=r.parentElement;if(!r||po(e,r))continue;let i=sn.find(l=>r.hasAttribute(l)),s=r.getAttribute(i);return{value:`${i==="data-mw-piece"?"p":"e"}:${s}#${fo(t,i,s,r)}`,offset:r.getBoundingClientRect().top,top:n}}return{value:null,offset:0,top:n}}function ho(t,e){for(let n=e.parentElement;n&&n!==n.ownerDocument.body&&n!==n.ownerDocument.documentElement;n=n.parentElement){let o=t.getComputedStyle(n).overflowY;if((o==="auto"||o==="scroll")&&n.scrollHeight>n.clientHeight)return n}return null}function an(t,e){if(!e)return;let n=t.defaultView,o=e.value&&/^([pe]):(.+)#(\\d+)$/.exec(e.value);if(o){let r=o[1]==="p"?"data-mw-piece":"data-mw-el",i=[...t.querySelectorAll(`[${r}]`)].filter(s=>s.getAttribute(r)===o[2])[Number(o[3])];if(i){let s=i.getBoundingClientRect().top-e.offset,l=ho(n,i);l?l.scrollTop+=s:n.scrollBy(0,s);return}}n.scrollTo(0,e.top)}function ln(t,e){let n;t.addEventListener("scroll",()=>{clearTimeout(n),n=setTimeout(()=>e(mo(t)),100)},!0)}var ge=t=>t?"address"in t?`a:${t.address}`:`p:${t.piece.section}/${t.piece.slot}/${t.piece.id}`:"",Ie=(t,e)=>ge(t)===ge(e);function cn(t,e){let n=e;for(let o=0;n&&o<64;o++){if(t.exists(n)&&!t.locked(n))return n;n=t.parent(n)}return null}function dn(t,e,n){let o=t.children(e?t.parent(e):null).filter(i=>!t.locked(i));if(!o.length)return e;if(!e)return n===1?o[0]:o[o.length-1];let r=o.findIndex(i=>Ie(i,e));return r<0?o[0]:o[(r+n+o.length)%o.length]}function tt(t,e,n){let o=t.selected&&n.exists(t.selected)?t.selected:null;switch(e.t){case"click":return{selected:cn(n,e.target)};case"background":return{selected:null};case"escape":return{selected:o?cn(n,n.parent(o)):null};case"tab":return{selected:dn(n,o,1)};case"shiftTab":return{selected:dn(n,o,-1)};case"enter":return o?{selected:n.children(o).find(i=>!n.locked(i))??o}:{selected:null};case"redraw":return{selected:o}}}var nt=-2,go=1500,bo=4;function xo(t){let e=t.__MW;if(!e)return;let n=e,o=t.document,r=c=>t.parent.postMessage({...c,gen:n.gen},"*"),i=n.mode==="edit",s=new _e(o),l=!1,a=Ut(o),d=new Ce({scene:()=>a.without(()=>et(o,n)),follow:(c,u,p)=>a.follow(c,u,p),unfollow:c=>a.end(c),scope:()=>n.scope,send:c=>r(c),draw:c=>{s.draw(c),c?(o.documentElement.setAttribute("data-mw-dragging",""),l=!0,y&&(G(y,!1),y=null),s.showSelection(null)):(o.documentElement.removeAttribute("data-mw-dragging"),te())}}),m=()=>d.state==="dragging";d.listen(t),tn(o,c=>r({t:"key",...c})),qt(o,c=>r({t:"go",page:c}),(c,u)=>s.note(c,u));let h=en(o,n,s,m);i&&wt(o,()=>!m(),c=>r(c));let g=null,f=null,y=null,w=St(o,()=>f),v=c=>c?.closest("[data-mw-piece]")??null,T=c=>c.parentElement?.hasAttribute("data-mw-grid")?c.parentElement:null,R=c=>Ze(c,n.names),k=c=>n.elements?.[c.replace(/~\\d{1,2}@/,"@")],A=c=>{if(!c||c.hasAttribute("data-mw-piece"))return null;let u=c.getAttribute("data-mw-el");return u&&k(u)?.movable?u:null},$=c=>{let u=c&&!c.hasAttribute("data-mw-piece")?c.getAttribute("data-mw-el"):null;return!!u&&k(u)?.movable===!1},I=(c,u)=>{let p=k(c);return{address:c,fits:p.fits,from:p.home??u,...p.inner?{inner:p.inner}:{},...p.stay?{stay:p.stay}:{}}},O=c=>{let u=A(c);if(!u)return null;let p=z(v(c)?.getAttribute("data-mw-piece")??null),b=p?n.slots[`${p.section}/${p.slot}`]?.template??null:null,S=ee(c);return{kind:"move",piece:null,el:u,node:c,info:{kind:"el",own:!0,el:I(u,b),...S?{self:[S]}:{}}}},N=(c=!1)=>{if(!g||!f){r({t:"select",ref:null,chain:[]});return}let u=Jt(t,f);if(!u.length)return;let p=z(v(f)?.getAttribute("data-mw-piece")??null);r({t:"select",ref:g,chain:u,...p?{piece:p}:{},...c?{open:!0}:{}})};function G(c,u=!0){let p=c?q(c):null,b=!Ie(p,g)||c!==f;g=p,f=c,s.toggleMenu(!1),te(),u&&b&&N()}function K(c){let u=tt({selected:g},c,w).selected;if(!u)return G(null);let p=re(o,u),b=f?p.find(S=>S.contains(f)||f.contains(S)):void 0;G(b??pe(t,p))}function te(){if(m())return;let c=f&&f.isConnected?D(f):null;if(!f||!c){s.showSelection(null);return}let u=J(f);if(u){let C=i&&!!n.page;s.showSelection(c,{name:be(u).replace(/^The /,""),chain:[],move:C,remove:C&&ne(u),addBox:C,handles:C,edges:["e","w","s"],sizing:C,layers:!1,copy:!1,others:[],ref:ge(g)});return}let p=v(f),b=p===f,S=b?null:A(f),x=!b&&$(f),M=re(o,q(f)).filter(C=>C!==f).map(D).filter(C=>!!C),E=[];for(let C=Q(f);C&&E.length<12;C=Q(C))!we(C)&&D(C)&&E.push(R(C));let _=[];x?_.push("Moves with the words around it"):p&&!b&&!S&&_.push(`Moves the ${R(p)}`),M.length&&_.push(`Changes every one (${M.length+1})`),s.showSelection(c,{name:R(f),chain:E,move:i&&!x&&(S?!!O(f):!!p&&!!Ne(p,c.left,c.top)),remove:i&&!x&&(!!S||!!p),handles:i&&b&&!!rt(p,"se"),layers:i&&!S&&!!p&&(!!T(p)||!!p.closest("[data-mw-canvas]")),...p&&b?{stack:un(p)}:{},copy:i&&!S&&!!p,..._.length?{note:_.join(" \\xB7 ")}:{},others:M,ref:ge(g)})}let un=c=>{let u={up:!1,down:!1},p=c.closest("[data-mw-canvas]")??c.parentElement;if(!p)return u;let b=E=>ht.includes(E.getAttribute("data-mw-kind")??""),S=E=>parseInt(t.getComputedStyle(E).zIndex,10)||0,x=c.getBoundingClientRect(),M=E=>p.hasAttribute("data-mw-canvas")?E.closest("[data-mw-canvas]")===p:E.parentElement===p;for(let E of p.querySelectorAll("[data-mw-piece]")){if(E===c||!M(E)||E.contains(c)||c.contains(E)||b(E)!==b(c))continue;let _=E.getBoundingClientRect();if(_.width<=0||_.height<=0||_.right<=x.left||_.left>=x.right||_.bottom<=x.top||_.top>=x.bottom)continue;let C=!!(c.compareDocumentPosition(E)&Node.DOCUMENT_POSITION_FOLLOWING);S(E)>S(c)||S(E)===S(c)&&C?u.up=!0:u.down=!0}return u},ot=(c,u,p)=>{let b=`${u.section}/${u.slot}`,S=T(c);return S?Je(S,b,p,n):et(o,n).find(x=>x.xs&&`${x.slot.section}/${x.slot.slot}`===b&&x.pieces.some(M=>M.id===u.id))??null},Ne=(c,u,p)=>{let b=z(c.getAttribute("data-mw-piece")),S=b&&n.slots[`${b.section}/${b.slot}`];if(!b||!S)return null;let x=c.getAttribute("data-mw-kind")??b.id,M=ee(c),E={kind:"move",piece:b,node:c,info:{piece:b,component:S.component,kind:x,own:!Se.test(b.id),...S.pieceBlocks?.[b.id]?{block:S.pieceBlocks[b.id]}:{},...M?{self:[M]}:{}}};b.id.startsWith("el:")&&k(b.id.slice(3))&&(E.info.el=I(b.id.slice(3),S.template));let _=S.cells?.some(P=>P.id===b.id)?ot(c,b,S):null,C=_?.cells?.find(P=>P.id===b.id)?.cell;return C&&_?.xs&&_.ys&&(E.info.size={w:C.w,h:C.h},E.info.cells=he(_.xs,_.ys,C),E.info.grab=[Math.max(0,Math.min(C.w-1,me(_.xs,u)-C.c)),Math.max(0,Math.min(C.h-1,me(_.ys,p)-C.r))]),E},rt=(c,u)=>{let p=z(c.getAttribute("data-mw-piece")),b=p&&n.slots[`${p.section}/${p.slot}`],S=p&&b?.cells?.some(E=>E.id===p.id)?ot(c,p,b):null,x=S?.cells?.find(E=>E.id===p.id)?.cell;if(!S||!x||!S.xs||!S.ys)return null;let M={kind:"resize",piece:p,cell:x,edge:u,xs:S.xs,ys:S.ys,...S.fine?{fine:S.fine}:{}};return b?.canvas&&Object.assign(M,pn(c,p.id,x,S.cells??[],S.xs,!!b.canvas.panels?.includes(p.id))),M},pn=(c,u,p,b,S,x)=>{let M={},E=S.length?S[0][1]-S[0][0]:0,_=Yt(c);if(E>0&&_>0&&(M.least=Math.max(1,Math.ceil(_/E))),x){let C=b.filter(P=>P.id!==u&&P.cell.c>=p.c&&P.cell.r>=p.r&&P.cell.c+P.cell.w<=p.c+p.w&&P.cell.r+P.cell.h<=p.r+p.h).map(P=>P.cell);if(C.length){let P=Math.min(...C.map(H=>H.c)),de=Math.min(...C.map(H=>H.r));M.hold={c:P,r:de,w:Math.max(...C.map(H=>H.c+H.w))-P,h:Math.max(...C.map(H=>H.r+H.h))-de}}}return M},it=(c,u)=>{let p=J(f);return!!p&&!!n.page&&U(u,Rt(o,p,n.page,n.nav??"bar"),c)},U=(c,u,p)=>{if(!u||!d.press(c.pointerId,c.clientX,c.clientY,u))return!1;c.preventDefault(),t.focus();try{p?.setPointerCapture(c.pointerId)}catch{}return!0},st=()=>{if($(f))return;let c=J(f);if(c){i&&ne(c)&&r({t:"page",edit:{t:"removeBox",container:c}});return}let u=A(f);if(i&&u&&v(f)!==f){r({t:"hideEl",el:u}),G(null,!1);return}let p=z(v(f)?.getAttribute("data-mw-piece")??null);!i||!p||(r({t:"remove",piece:p}),G(null,!1))};if(i){let{move:c,trash:u,handles:p}=s.tools;c.addEventListener("pointerdown",x=>{let M=v(f);x.button===0&&($(f)||it(c,x)||(f&&A(f)?U(x,O(f),c):M&&U(x,Ne(M,x.clientX,x.clientY),c)))});for(let x of Te)p[x].addEventListener("pointerdown",M=>{let E=v(f),_=J(f);M.button===0&&_&&n.page&&(x==="e"||x==="w"||x==="s")?U(M,Ct(o,_,x,n.page),p[x]):M.button===0&&E&&E===f&&U(M,rt(E,x),p[x])});for(let x of[c,...Object.values(p)])x.addEventListener("lostpointercapture",M=>d.lost(M.pointerId));u.addEventListener("click",()=>st());let b=x=>{let M=J(f);M&&n.page&&r({t:"page",edit:Tt(n.page,M,x)})};s.tools.full.addEventListener("click",()=>b("full")),s.tools.alStart.addEventListener("click",()=>b("start")),s.tools.alCenter.addEventListener("click",()=>b("center")),s.tools.alEnd.addEventListener("click",()=>b("end")),s.tools.addBox.addEventListener("click",()=>{let x=J(f),M=n.page,E=x&&M&&Object.keys(M.regions).find(_=>M.regions[_].includes(x));E&&r({t:"page",edit:{t:"addBox",region:E,index:M.regions[E].indexOf(x)+1}})});let S=x=>{let M=z(v(f)?.getAttribute("data-mw-piece")??null);M&&r({t:"layer",piece:M,to:x})};s.tools.copy.addEventListener("click",()=>at()),s.tools.forward.addEventListener("click",()=>S("forward")),s.tools.backward.addEventListener("click",()=>S("backward")),o.addEventListener("pointerdown",x=>{if(x.button!==0||x.target===s.host||d.state!=="idle")return;let M=Ke(x.target);if(!M)return;let E=f&&(f===M||f.contains(M));if(E&&$(f))return;if(f===M&&it(null,x)){y=null;return}if(E&&A(f)){y=null,U(x,O(f),null);return}let _=E?v(f):null,C=_??v(M);C&&(y=_?null:C,U(x,Ne(C,x.clientX,x.clientY),null)||(y=null))},!0)}let De={x:0,y:0};o.addEventListener("pointerdown",c=>De={x:c.clientX,y:c.clientY},!0),t.addEventListener("click",c=>{if(c.target===s.host){l=!1;return}if(c.preventDefault(),c.stopImmediatePropagation(),y=null,l){l=!1;return}if(Math.hypot(c.clientX-De.x,c.clientY-De.y)>bo)return;let u=Ke(c.target);if(!u)return K({t:"background"});let p=tt({selected:g},{t:"click",target:q(u)},w).selected,b=u;for(;b&&p&&!Ie(q(b),p);)b=Q(b);G(p?b:null)},!0);let{name:fn,parent:mn,settings:hn,menu:gn}=s.tools;fn.addEventListener("click",()=>s.toggleMenu()),mn.addEventListener("click",()=>K({t:"escape"})),hn.addEventListener("click",()=>N(!0)),gn.addEventListener("click",c=>{let u=Number(c.composedPath()[0]?.dataset?.level??0),p=f;for(let b=0;p&&b<u;)p=Q(p),p&&!we(p)&&D(p)&&b++;p&&G(p)}),t.addEventListener("keydown",c=>{if(d.state!=="idle")return;let u=c.key;if(u==="Escape"&&g)K({t:"escape"});else if(u==="Tab"&&g)K({t:c.shiftKey?"shiftTab":"tab"});else if(u==="Enter"&&g)K({t:"enter"});else if((u==="Delete"||u==="Backspace")&&g&&i)st();else if(u.toLowerCase()==="d"&&(c.ctrlKey||c.metaKey)&&g&&i)at();else if(u.startsWith("Arrow")&&g&&i)bn(u,c.shiftKey);else return;c.preventDefault(),c.stopImmediatePropagation()},!0);function at(){let c=z(v(f)?.getAttribute("data-mw-piece")??null);c&&r({t:"copy",piece:c})}function bn(c,u){let p=v(f),b=z(p?.getAttribute("data-mw-piece")??null),S=b&&n.slots[`${b.section}/${b.slot}`],x=S?.cells?.find(P=>P.id===b.id)?.cell;if(!b||!S||!x||!S.cols)return;let M=c==="ArrowLeft"?-1:c==="ArrowRight"?1:0,E=c==="ArrowUp"?-1:c==="ArrowDown"?1:0;if(u){let P=x.w+M,de=x.h+E;P>=1&&de>=1&&x.c+P-1<=S.cols&&r({t:"resize",piece:b,c:x.c,r:x.r,w:P,h:de});return}let _=x.c+M,C=x.r+E;_<1||C<1||_+x.w-1>S.cols||r({t:"drop",piece:b,target:{kind:"cell",slot:{section:b.section,slot:b.slot},cell:{...x,c:_,r:C}}})}let Be=0,lt=()=>{Be||(Be=t.requestAnimationFrame(()=>{Be=0,d.state==="idle"&&te()}))};t.addEventListener("scroll",lt,!0),t.addEventListener("resize",lt),o.addEventListener("pointermove",c=>h.hover(c.target,c.clientX,c.clientY),!0);let ce=null,xn=c=>{let u=c.block?{block:c.block}:{};if(!c.piece)return{kind:"add",info:{kind:c.kind,own:c.own,...u}};let p=n.slots[`${c.piece.section}/${c.piece.slot}`],b=p?.pieceBlocks?.[c.piece.id];return p?{kind:"move",piece:c.piece,info:{piece:c.piece,component:p.component,kind:c.kind,own:c.own,...b?{block:b}:u}}:null};t.addEventListener("message",c=>{if(c.source!==t.parent)return;let u=Dt(c.data,n.gen);if(u){if(u.t==="select")G(u.ref?pe(t,re(o,u.ref)):null,!!u.ref&&"piece"in u.ref);else if(u.t==="step")K({t:"escape"});else if(u.t==="find")r({t:"found",count:Vt(o,u.hex,u.kind)});else if(u.t==="armAdd")ce=i?{kind:u.kind,own:u.own,...u.block?{block:u.block}:{},...u.piece?{piece:u.piece}:{}}:null;else if(u.t==="pointer")if(u.phase==="cancel")ce=null,d.cancel();else if(d.state==="idle"&&ce&&u.phase==="move"){let p=xn(ce);p&&d.press(nt,u.x,u.y,p,!0)}else u.phase==="move"?d.move(nt,u.x,u.y):(ce=null,d.release(nt,u.x,u.y))}}),ln(o,c=>r({t:"scroll",anchor:c})),new Promise(c=>o.readyState==="complete"?c():t.addEventListener("load",()=>c())).then(()=>Promise.race([o.fonts?.ready??Promise.resolve(),new Promise(c=>setTimeout(c,go))])).then(()=>{if(an(o,n.scroll),n.selected){let c=pe(t,re(o,n.selected));c&&D(c)?G(c,!1):r({t:"select",ref:null,chain:[]})}if(n.landed){let c=n.landed;[...o.querySelectorAll("[data-mw-piece]")].filter(p=>p.getAttribute("data-mw-piece")===`${c.section}/${c.slot}/${c.id}`).some(p=>yo(t,p))||r({t:"lost",piece:c})}if(r({t:"ready"}),i)for(let c of o.querySelectorAll("[data-mw-canvas]:not([data-mw-canvas-pre])")){let u=c.getAttribute("data-mw-canvas"),p=jt(c,u,ye);p.length&&r({t:"fit",section:u.split("/")[0],sizes:p})}})}function yo(t,e){let n=e.getBoundingClientRect();if(n.width<2||n.height<2)return!1;let o=t.getComputedStyle(e);if(o.visibility==="hidden"||Number(o.opacity)===0)return!1;let r=n.left+n.width/2,i=n.top+n.height/2;if(r<0||i<0||r>t.innerWidth||i>t.innerHeight)return!0;let s=t.document.elementFromPoint(r,i);return!!s&&(s===e||e.contains(s)||s.closest("mw-overlay")!==null)}xo(window);})();\n'),m),kl(),t.textContent=""}catch(n){console.error(n),V0("The preview didn't load. Please refresh the page and try again.")}H0?.draw();for(let n of document.querySelectorAll("[data-page]"))n.setAttribute("aria-pressed",String(n.dataset.page===ee.page));for(let n of document.querySelectorAll("[data-theme-pick]"))n.setAttribute("aria-pressed",String(!ee.extra&&n.dataset.themePick===ee.theme));for(let n of document.querySelectorAll("[data-viewer]"))n.setAttribute("aria-pressed",String(n.dataset.viewer===ee.viewer));for(let n of document.querySelectorAll("[data-width]"))n.setAttribute("aria-pressed",String(n.dataset.width===ee.width))}var F0={desktop:1280,tablet:768,phone:375};function kl(){let e=ye("pv-fit"),t=ye("pv-zoom"),n=e.parentElement,o=parseFloat(getComputedStyle(n).paddingLeft)+parseFloat(getComputedStyle(n).paddingRight),s=Math.max(200,n.clientWidth-o),r=ee.width==="desktop"?Math.max(s,F0.desktop):F0[ee.width],i=s<r,l=i&&!ee.zoom?s/r:1,a=Math.round(innerHeight*(Sl.matches?.42:.8));for(let c of vo.all())c.style.width=`${r}px`,c.style.height=`${Math.round(a/l)}px`,c.style.transform=l<1?`scale(${l})`:"";e.style.width=`${Math.min(s,r*l)}px`,e.style.height=`${a}px`,e.classList.toggle("pv-zoomed",i&&ee.zoom),t.hidden=!i,t.setAttribute("aria-pressed",String(ee.zoom)),t.textContent=ee.zoom?"Fit to screen":"Zoom in"}var B0,_y=()=>{clearTimeout(B0),B0=setTimeout(()=>{to()},180)};async function Py(){let[e,t,n,o]=await Promise.all([Wo("specs.json"),Wo("parts.json"),Wo("fonts.json"),Wo("library.json")]);bt=o,gr=e,vo=new wl(ye("pv-fit"),ye("pv-frame"),vy,P0);let s=ye("pv-spec");for(let g of e)s.append(Object.assign(document.createElement("option"),{value:g.id,textContent:g.name}));e.length===1&&(s.hidden=!0,s.previousElementSibling?.removeAttribute("for"),Object.assign(ye("pv-base"),{hidden:!1,textContent:e[0].name})),ee.spec=e[0].id,e[0].spec.tokens.themes.defaultTheme==="dark"&&(ee.theme="dark");let r=i0(ye("pv-tune"),{parts:t,lib:bt,dispatch(g){no=null;let v=xn().dispatch(g);return v.ok&&v.notes.length&&Nt(v.notes.join(". ")+"."),v},fonts:n.groups,spec:Pn,theme:()=>{let g=Pn().tokens.themes;return g[ee.theme]||(ee.theme=g.light?"light":"dark"),ee.theme},extra:()=>ee.extra,viewExtra(g){ee.extra=g,r.redraw(),to()},change(g,v){no=null,xn().look("panel",g),v?r.redraw():r.refresh(),_y()},fieldRoles:()=>qd,picked:()=>ee.selected,splitParts:g=>yy(g).map(v=>en[v]),splitPiece:g=>{let v=G0(g);if(!v)return;br();let x=xn().dispatch({t:"split",piece:v});x.ok||(Nt(x.reason),r.redraw())},selectPiece(g){vo.post({t:"select",ref:{piece:g}})},pick(g){if(!g){br(),vo.post({t:"select",ref:null}),r.redraw();return}let v=ee.selected;if(v?.address===g){r.redraw();return}let x=v?v.parents.findIndex(S=>S.address===g):-1;v&&x>=0?ee.selected={address:g,name:v.parents[x].name,parents:v.parents.slice(x+1),now:{...v.now,padX:0,padY:0,radius:0,color:"",background:""},seen:v.parents[x].seen,phone:v.phone}:ee.selected={address:g,name:X0(g),parents:[],now:{size:0,weight:0,spacing:0,lineHeight:0,padX:0,padY:0,radius:0,opacity:0,color:"",background:"",width:0},phone:ee.width==="phone"},ee.selectedRef={address:g},vo.post({t:"select",ref:{address:g}}),r.redraw()},showColor(g,v){no={hex:g,kind:v,pages:["index","topic","profile","forum","members"].filter(x=>x!==ee.page)},P0()},showPage(g){ee.page!==g&&(ee.page=g,ee.scroll=null,to())},reset(){jd()}});El=()=>r.redraw(),H0=new vl(ye("pv-add"),ye("pv-drawer"),{spec:Pn,lib:()=>bt,page:()=>ee.page,phone:()=>ee.width==="phone"||Sl.matches,stage:()=>vo,componentName:(g,v)=>g==="wrapper"?"Header and menu":Z0[g.split(":")[1]??""]??Td[v],arm:(g,v,x)=>Vo=g?{entry:g,...v?{block:v}:{},...x?{settings:x}:{}}:null}),jd=()=>{let g=De.spec??(gr.find(v=>v.id===ee.spec)??gr[0]).spec;xn().load(g),yl()},ye("pv-back").addEventListener("click",()=>jd()),addEventListener("keydown",g=>{g.key==="Escape"&&ee.selected&&!g.target?.closest?.("input, textarea, wa-select, wa-dialog, .cp-panel")&&vo.post({t:"step",key:"Escape"})});let i=()=>r.redraw();De.member=await S0();let l=new URLSearchParams(location.search).get("skin"),a=M0();if(De.member){await Xd().catch(()=>{});let g=l??a?.savedId;if(g&&De.list.some(v=>v.id===g)){await R0(g,i);let v=a&&a.savedId===g?Ud(a.spec):null;a&&v&&(xn().load(v),ye("pv-name").value=a.name,Nt("Your unsaved changes are back. Press Save changes to keep them."))}}let c=!De.id&&a&&!a.savedId&&gr.some(g=>g.id===a.base)?Ud(a.spec):null;a&&c&&(ee.spec=a.base,s.value=a.base,xn().load(c,!0),ye("pv-name").value=a.name,Nt(De.member?"Your unsaved changes are back. Press Save to keep them.":"Your changes from last time are back.")),Cl(),ye("pv-name").addEventListener("input",Zd),ye("pv-save").addEventListener("click",()=>{_0(!1)}),ye("pv-save-new").addEventListener("click",()=>{_0(!0)}),ye("pv-saved").addEventListener("change",g=>{let v=g.target.value;v&&R0(v,i)}),ye("pv-delete").addEventListener("click",async()=>{let g=ye("pv-name").value||"this skin";if(!(!De.id||!confirm(`Delete ${g}? This can't be undone.`))){try{await L0(De.id),De.id="",De.spec=null,history.replaceState(null,"",location.pathname),await Xd(),Zd(),Nt(`Deleted ${g}. What's on screen stays until you leave or press Undo all changes.`)}catch(v){Nt(v.message)}Cl()}}),ye("pv-zoom").addEventListener("click",()=>{ee.zoom=!ee.zoom,kl()}),new ResizeObserver(()=>kl()).observe(ye("pv-fit").parentElement);let p=()=>kl();Sl.addEventListener("change",p),p();let d="musewith-preview-a11y",u={};try{u=JSON.parse(localStorage.getItem(d)??"{}")??{}}catch{u={}}u.calm===void 0&&matchMedia("(prefers-reduced-motion: reduce)").matches&&(u.calm=!0);let h=ye("pv-a11y-btn"),f=ye("pv-a11y-menu");for(let g of f.querySelectorAll("input[data-a11y]")){let v=g.dataset.a11y;g.checked=!!u[v],document.body.classList.toggle(`pv-${v}`,g.checked),g.addEventListener("change",()=>{u[v]=g.checked,document.body.classList.toggle(`pv-${v}`,g.checked);try{localStorage.setItem(d,JSON.stringify(u))}catch{}})}let m=g=>{f.hidden=!g,h.setAttribute("aria-expanded",String(g))};h.addEventListener("click",()=>{m(f.hasAttribute("hidden")),f.hidden||f.querySelector("input")?.focus()}),f.addEventListener("keydown",g=>{g.key==="Escape"&&(m(!1),h.focus())}),addEventListener("pointerdown",g=>{!f.hidden&&!g.target.closest?.(".pv-a11y")&&m(!1)});let b="musewith-preview-tips";try{ye("pv-tips").hidden=localStorage.getItem(b)==="seen"}catch{ye("pv-tips").hidden=!1}ye("pv-tips-ok").addEventListener("click",()=>{ye("pv-tips").hidden=!0;try{localStorage.setItem(b,"seen")}catch{}});let w=g=>g?xn().undo():xn().redo();ye("pv-undo").addEventListener("click",()=>w(!0)),ye("pv-redo").addEventListener("click",()=>w(!1));let y=g=>{if(!(g.ctrlKey||g.metaKey))return!1;let v=g.key.toLowerCase();if(v==="z")w(!g.shiftKey);else if(v==="y")w(!1);else return!1;return!0};addEventListener("keydown",g=>{let v=g.target;v&&(v.closest("input, textarea, [contenteditable]")||v.tagName==="WA-INPUT")||y(g)&&g.preventDefault()}),j0=y,Yd(),W0=()=>{if(r.redraw(),ye("pv-tune").scrollTo({top:0}),document.body.classList.contains("pv-keys")){let g=document.querySelector(".tune-inspect h3");g&&(g.tabIndex=-1,g.focus())}},s.addEventListener("change",()=>{ee.spec=s.value,ee.scroll=null,r.redraw(),to()}),document.addEventListener("click",g=>{let v=g.target.closest(".pv-tools button, .pv-framebar button");if(v){if(v.dataset.page)ee.page=v.dataset.page,ee.scroll=null;else if(v.dataset.themePick)ee.theme=v.dataset.themePick,ee.extra=null;else if(v.dataset.viewer)ee.viewer=v.dataset.viewer;else if(v.dataset.width)ee.width=v.dataset.width,ee.zoom=!1;else return;r.redraw(),to()}}),await to(),r.redraw()}Py().catch(e=>{console.error(e),V0("The builder didn't load. Please refresh the page and try again.")});})();
