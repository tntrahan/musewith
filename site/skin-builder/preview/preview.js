"use strict";(()=>{var hn=["top","under","left","right","bottom"],xr=["header","navigation","crumbs"],El=/^box:c([1-9]\d?)$/;var kr=e=>El.test(e),$l=e=>xr.includes(e)||kr(e),vo=e=>`box-${e.slice(4)}`,Sl=e=>`mw-c-${e.replace(":","-")}`;var Xd=e=>e&&"side"in e?"side":"bar",Ls={top:"the top",under:"under the ad",left:"the left side",right:"the right side",bottom:"the bottom"},Cl={header:"The header",navigation:"The menu",crumbs:"The breadcrumb"},yr=e=>kr(e)?"Your box":Cl[e],Wo=e=>e?hn.flatMap(t=>e.regions[t].filter(kr)):[];function Kd(e){let t=new Set(Wo(e));if(t.size>=8)return null;for(let n=1;;n++)if(!t.has(`box:c${n}`))return`box:c${n}`}function Ll(e,t){return kr(e)?[...hn]:e==="header"?["top","under","left","right"]:e==="crumbs"?["top","under"]:t==="side"?["left","right"]:["top","under","bottom"]}function Ci(e,t){let n={top:[],under:["crumbs"],left:[],right:[],bottom:[]};return e==="side"?(n.top=["header"],n[t.side==="right"?"right":"left"]=["navigation"]):n.top=t.place==="below"?["header","navigation"]:["navigation","header"],{regions:n}}function Sr(e,t){let n=[];for(let r of xr){let i=hn.filter(a=>e.regions[a].includes(r));i.length!==1?n.push(`${Cl[r]} must sit in exactly one region`):Ll(r,t).includes(i[0])||n.push(`${Cl[r]} can't go in ${Ls[i[0]]}`)}let o=hn.flatMap(r=>e.regions[r]);for(let r of o)$l(r)||n.push(`There is no container "${r}"`);let s=o.filter(kr);new Set(s).size!==s.length&&n.push("A box shows twice"),s.length>8&&n.push("At most 8 boxes");for(let r of hn)new Set(e.regions[r]).size!==e.regions[r].length&&n.push(`A container shows twice in ${Ls[r]}`);for(let[r,i]of Object.entries(e.sizes??{}))o.includes(r)||n.push(`Sizes for "${r}", which is not on the page`),typeof i?.width=="object"&&(i.width.px<200||i.width.px>2e3)&&n.push(`${yr(r)}: width runs 200 to 2000 px`),i?.minHeight!==void 0&&(i.minHeight<0||i.minHeight>800)&&n.push(`${yr(r)}: height runs 0 to 800 px`);for(let r of["left","right"]){let i=e.sideWidth?.[r];i!==void 0&&(i<140||i>480)&&n.push(`The ${r} side runs 140 to 480 px wide`)}return n}function qd(e){let t=[];(e.regions.left.length||e.regions.right.length)&&t.push('.mwz-side > [class*="mw-c-"] { max-width: 100%; min-width: 0; }'),Wo(e).length&&t.push(".mw-ubox { display: flex; flex-wrap: wrap; width: 100%; align-items: center; gap: var(--spacing-sm, 8px); padding: var(--spacing-sm, 8px); box-sizing: border-box; }");for(let[n,o]of Object.entries(e.sizes??{})){let s=[];o.width==="full"?s.push("width: 100%","max-width: none"):o.width&&s.push("width: 100%",`max-width: min(100%, ${o.width.px}px)`,"box-sizing: border-box"),o.align&&s.push(`margin-left: ${o.align==="start"?"0":"auto"}`,`margin-right: ${o.align==="end"?"0":"auto"}`),o.minHeight&&s.push(`min-height: ${o.minHeight}px`),s.length&&t.push(`.${Sl(n)} { ${s.map(r=>`${r} !important`).join("; ")}; }`)}for(let n of["left","right"]){let o=e.sideWidth?.[n];o&&t.push(`@media (min-width: 601px) { .mwz-${n} { width: ${o}px; } .mw-navigation-side-${n} { --sidebar-width: ${o}px; --rail-width: ${o}px; } }`)}return t.join(`
`)}function Cr(e,t){return e.replace(/<([a-zA-Z][\w-]*)(\s[^>]*)?>/,(n,o,s="")=>/\sclass=(["'])/.test(s)?`<${o}${s.replace(/\sclass=(["'])/,(r,i)=>` class=${i}${Sl(t)} `)}>`:`<${o} class="${Sl(t)}"${s}>`)}function Yd(e){return Wo(e).map(t=>`
<!--mw-box:${t}--><div class="mw-ubox">{{slot:${vo(t)}}}</div><!--/mw-box-->`).join("")}var Jd=/<!--mw-box:(box:c\d+)-->([\s\S]*?)<!--\/mw-box-->/g,Ei={label:"Your box",template:"wrapper",blocks:{},default:[],axis:"row"};var Qe=["header","navigation","index","postRow","profile","topicList","memberList","boardStats"],Qd={board:"Board name",nav:"Navigation",category:"Category headers",forum:"Forum titles",topic:"Topic titles",postname:"Names on posts",posttext:"Post text",profilename:"Profile names",membername:"Member list names"},ep={board:".mw-f-board, .mw-f-board a",nav:".mw-f-nav, .mw-f-nav a",category:".mw-f-category, .mw-f-category span",forum:".mw-f-forum, .mw-f-forum a",topic:".mw-f-topic, .mw-f-topic a",postname:".mw-f-postname, .mw-f-postname a",posttext:".postcolor",profilename:".mw-f-profilename",membername:".mw-f-membername, .mw-f-membername a"},tp={header:"Header",navigation:"Navigation and sidebar",category:"Category headers",forum:"Forums",topic:"Topics in a forum",post:"Posts",miniprofile:"Mini profiles on posts",profile:"Profiles",member:"Member list entries",stats:"Board stats"},$i=["topLeft","topRight","bottomRight","bottomLeft"],np={topLeft:"Top left",topRight:"Top right",bottomRight:"Bottom right",bottomLeft:"Bottom left"},op=120,sp=["boxed","wide","full"],rp={boxed:"Boxed",wide:"Wide",full:"Full screen"},Al={boxed:["1200px","1100px"],wide:["1600px","1500px"],full:["100%","none"]},ip=["jcink","larger","largest"],ap={jcink:"Jcink's size",larger:"Larger",largest:"Largest"},lp={larger:12,largest:14},cp={post:"Pictures on posts",profile:"Profile pictures",member:"Member list pictures",small:"Small pictures (menu, last post, topic starter)"},dp={square:"Square corners",rounded:"Rounded corners",circle:"Circle",arch:"Arch (rounded top)"},pp={none:"No frame",thin:"Thin line",thick:"Thick line",double:"Double line",floating:"Floating line"},up={border:"Strong lines",accent:"Accent",link:"Links",text:"Text"},hp={top:"Top",center:"Center",bottom:"Bottom"};var mp={both:"Icons and words",icons:"Icons only"},fp={none:"No tile",round:"Round tile",soft:"Rounded square",square:"Square tile"},Ml=[14,32];var Tl=3,gp=24;function bp(e){return/^https:\/\/[^\s"'<>()\\]+$/.test(e)||e.length<=12&&!/[<>"'&\\`]/.test(e)}var Uo={newTopic:{label:"New Topic",macros:["A_POST"],size:"large"},reply:{label:"Add Reply",macros:["A_REPLY"],size:"large"},poll:{label:"New Poll",macros:["A_POLL"],size:"large"},closed:{label:"Closed",macros:["A_LOCKED_B","A_POLLONLY_B"],size:"large"},fastReply:{label:"Fast Reply",macros:["T_QREPLY"],size:"large"},topicOptions:{label:"Topic Options",macros:["T_OPTS"],size:"large"},addEvent:{label:"Add Event",macros:["CAL_NEWEVENT"],size:"large"},quote:{label:"Quote",macros:["P_QUOTE"],size:"small"},edit:{label:"Edit",macros:["P_EDIT"],size:"small"},delete:{label:"Delete",macros:["P_DELETE"],size:"small"},report:{label:"Report",macros:["P_REPORT"],size:"small"},pm:{label:"PM",macros:["P_MSG"],size:"small"},email:{label:"Email",macros:["P_EMAIL"],size:"small"},website:{label:"Website",macros:["P_WEBSITE"],size:"small"},card:{label:"Card",macros:["ADDRESS_CARD"],size:"small"}},Li=Object.keys(Uo),Ol={words:"Words",emoji:"Emoji",both:"Emoji and words"},wp=30;function Ai(e){return e.length>=1&&e.length<=12&&!/[<>"'&\\`\s]/.test(e)}var en={portrait:"Portrait",name:"Character name",alias:"Writer's alias",group:"Member group",fields:"Character facts",stats:"Post count",date:"Post date",links:"Links",about:"About",history:"History",writer:"The writer (OOC)",allposts:"All posts link",fact:"Your own fact",link:"Your own link",image:"Header image",boardname:"Board name",tagline:"Tagline",text:"Your own words",quicklinks:"Board links",search:"Search bar",toggle:"Light and dark switch",divider:"Ornament divider",shaperect:"Box shape",shapecircle:"Circle shape",shapeline:"Line",shapecustom:"Your own shape",ornline:"Ornament line",orncenter:"Ornament centerpiece",ornmark:"Ornament mark",orncorner:"Ornament corner",cattitle:"Category name",staff:"Staff team",heading:"Heading",home:"Home link",active:"Active topics link",newposts:"New posts link",members:"Member list link",statslink:"Stats link",help:"Help link",searchlink:"Search page link",account:"Account menu",settings:"Settings link",messages:"Messages link",admincp:"Admin CP link",modcp:"Mod CP link",switcher:"Account switcher",logout:"Log out link",login:"Log in link",register:"Register link",forumtitle:"Forum name",forumimage:"Forum image",namepanel:"Name panel",description:"Forum description",subforums:"Subforums",forumstats:"Topic and reply counts",lastpost:"Last post",lastavatar:"Last poster's picture",lasttopic:"Last post's topic",lastby:"Last poster's name",lastdate:"Last post's date",leader:"Dotted leader line",topictitle:"Topic title",prefix:"Prefix",newmark:"New posts mark",modbox:"Moderator checkbox",pages:"Page links",topicdesc:"Topic description",starter:"Started by",topicstats:"Reply and view counts",replies:"Reply count",views:"View count",statstitle:"Stats title",activity:"Activity box",statlinks:"Stats links",totalposts:"Total posts",totaltopics:"Total topics",totalmembers:"Total members",onlinecount:"Online now count",recordonline:"Most online record",onlinelist:"Who is online",onlinetoday:"Online today",birthdays:"Birthdays",newest:"Newest member",listlinks:"Online list links",stafflink:"Staff list link",report:"Report link",delete:"Delete button",edit:"Edit button",quote:"Quote button",quoteline:"Quote under the name",status:"Online status",pm:"Message link",filetab:"File tab (group and number)",listtitle:"Forum title",activeusers:"Who is reading",sort:"Sort options",mltitle:"Directory title",mlsearch:"Search form",pagestop:"Page links (top)",pagesbottom:"Page links (bottom)",welcome:"Welcome and picture",hits:"Visit count",subtitle:"Subforums heading",entrytab:"Entry number tab",iclabel:"In character label",ooclabel:"Out of character label",accountfacts:"Played by, joined and last active",oocnotes:"Out of character notes",linked:"Linked accounts",starteravatar:"Topic starter's picture",startername:"Topic starter's name",startdate:"Date the topic started",topiccount:"Topic count",forumposts:"Post count (forum)",viewing:"Who is viewing count",playedby:"Played by",joined:"Joined date",lastactive:"Last active",myavatar:"Your picture (menu)",myname:"Welcome with your name"},Go={lastpost:["lastavatar","lasttopic","lastby","lastdate"],starter:["starteravatar","startername","startdate"],forumstats:["topiccount","forumposts","viewing"],accountfacts:["playedby","joined","lastactive"],welcome:["myavatar","myname"],activity:["totalposts","totaltopics","totalmembers","newest"]},Er={shaperect:"sh-rect",shapecircle:"sh-circle",shapeline:"sh-line",shapecustom:"sh-custom"},Zo={ornline:"orn-line",orncenter:"orn-center",ornmark:"orn-mark",orncorner:"orn-corner"},yo=["botanical","celestial","deco","minimal"],Mi={botanical:"Botanical",celestial:"Celestial",deco:"Art Deco",minimal:"Minimal line"},Ti=999999,vp={divider:"hd-divider"},yn=["fact","link","text"],yp={pill:"Pill",box:"Box",line:"Plain line"},xp={pill:"Pill",button:"Button",text:"Plain text link"},U0=40,kp=999;function As(e){return e.length<=300&&/^(https:\/\/|\/|index\.php|\?)/.test(e)&&!/["'<>\s\\`]/.test(e)}var Oi=400;function Ms(e){return e.trim().length>0&&e.length<=Oi&&!/[<>]/.test(e)}function xn(e){return e.trim().length>0&&e.length<=U0&&!/[<>]/.test(e)}var Bt=24,Sp=5;var Cp=["blur","field","image","color","gradient","group"],Ep={post:"Behind the portrait on posts",profile:"Behind the portrait on profiles",header:"Behind the header"},$p={blur:"The portrait again, blurred",field:"A picture from each character's profile",image:"One picture for everyone",color:"A color",gradient:"A gradient",group:"The member's group color"},Lp={post:{section:"postRow",parts:["postRow.icon","postRow.jcink","postRow.side","postRow.top"]},profile:{section:"profile",parts:["profile.application","profile.cover","profile.jcink","profile.single","profile.split","profile.tabbed"]},header:{section:"header",parts:["header.arch","header.custom","header.foundation","header.jcink","header.hero","header.overlay","header.slim","header.split","header.tiny","header.words"]}},Ap=["image","color","gradient"],oo=24,mn=10,Mp=99,Ze=400,Rl=8,Ts=64,G0=["navigation.foundation","navigation.jcink","navigation.none","navigation.centered","navigation.tworows","navigation.ribbons","navigation.dropdown","navigation.tabbed","navigation.sidebar","navigation.rail"],Ri=(e,t)=>e==="header"||e==="navigation"&&G0.includes(t),_i={post:"Post text and signature",miniprofile:"Mini profile",boardmenu:"Board menu",moremenu:"More menu",tabs:"Tabs",closebutton:"Close button",guestbuttons:"Guest buttons",switchspot:"Account switcher",statsspot:"Stats"},Dt=48,xo=Rl,$r=Ze,Os=60,Lr=1280;var Z0=280,Tp=e=>e===Dt?Lr:Z0,Op=-1,Rp=6,Pi=400,kn=["start","center","end"];var _l=/^[\w.-]+(~\d{1,2})?(\/[\w-]+)?@\d+(\.\d+)*$/;var Sn={text:{label:"Text",css:"var(--color-text)"},textMuted:{label:"Quiet text",css:"var(--color-text-light)"},accent:{label:"Accent",css:"var(--color-primary)"},onAccent:{label:"Text on accent",css:"var(--color-on-primary)"},link:{label:"Links",css:"var(--color-link)"},background:{label:"Page background",css:"var(--color-bg)"},surface:{label:"Panels",css:"var(--color-white)"},surfaceAlt:{label:"Boxes",css:"var(--color-accent)"},card:{label:"Cards",css:"var(--color-card-bg)"},border:{label:"Borders",css:"var(--color-border)"},borderStrong:{label:"Strong lines",css:"var(--color-border-dark)"},transparent:{label:"See-through",css:"transparent"}},_p={none:"As written",upper:"CAPITALS",lower:"lower case",title:"Each Word Capped",small:"Small capitals"},Pp={left:"Left",center:"Center",right:"Right",justify:"Both edges"},Pl={solid:"Solid",dashed:"Dashed",dotted:"Dotted",double:"Double",groove:"Grooved",ridge:"Ridged",inset:"Pressed in",outset:"Raised",none:"No border"},Ip={soft:"Soft",glow:"Glow",offset:"Offset in the accent color",lift:"Lifted"},zp=4,Np={wave:"Waves",scallop:"Scallops",zigzag:"Zigzag",torn:"Torn paper",steps:"Notches",drip:"Drips"},Fp={bottom:"Bottom",top:"Top",both:"Top and bottom"},Il=[4,48],Bp={dots:"Dots",lines:"Fine lines",stripes:"Wide stripes",grid:"Grid",crosshatch:"Crosshatch",grain:"Paper grain"};var Ar=[12,120],Dp={square:"Square",portrait:"Tall (3 by 4)",tall:"Taller (2 by 3)",landscape:"Wide (4 by 3)",wide:"Wider (16 by 9)",banner:"Banner (3 by 1)",circle:"Circle",free:"Its own shape"},so=[24,1200],Hp={top:"Top",center:"Middle",bottom:"Bottom",left:"Left",right:"Right"},zl=80,jp=20,Vp=4,Wp=3,Up=80,Mr=2e3,Gp={cover:"Fill the box",contain:"Show it whole",auto:"Its own size"},Zp={none:"Once",both:"Tiled",x:"Across",y:"Down"},Xp={blur:{label:"Blur",min:0,max:20,unit:"px"},backdropBlur:{label:"Blur behind it",min:0,max:30,unit:"px"},rotate:{label:"Tilt",min:-15,max:15,unit:"\xB0"},brightness:{label:"Brightness",min:50,max:150,unit:"%"},contrast:{label:"Contrast",min:50,max:150,unit:"%"},saturate:{label:"Color strength",min:0,max:200,unit:"%"},grayscale:{label:"Gray",min:0,max:100,unit:"%"},sepia:{label:"Sepia",min:0,max:100,unit:"%"}};function Nl(e){return e.length<=500&&/^https:\/\/[^\s]+$/.test(e)&&!/["'<>\\`()]/.test(e)}var Fl=200;var Xo={cols:12,gapX:8,gapY:6,place:{}};function zi(e){return e.fine?{gapY:0,rowMin:Rl,fine:!0}:{gapY:e.gapY,rowMin:e.rowMin}}var Ii=(e,t,n,o)=>{let s=Math.round(Number(e));return Number.isFinite(s)?Math.max(t,Math.min(n,s)):o},Kp=e=>kn.includes(e)?e:void 0;function Ni(e,t){if(!e)return null;let n=Ii(e.c,1,t,0);if(!n)return null;let o={c:n,w:Ii(e.w,1,t-n+1,1),r:Ii(e.r,1,Ze,1),h:Ii(e.h,1,Ze,1)},s=Kp(e.x),r=Kp(e.y);return s&&(o.x=s),r&&(o.y=r),o}var Ko=(e,t)=>e.c<t.c+t.w&&t.c<e.c+e.w&&e.r<t.r+t.h&&t.r<e.r+e.h,Tr=e=>e.reduce((t,n)=>Math.max(t,n.r+n.h-1),0);function qo(e){if(!e)return{attrs:"",style:""};let t=e.order!==void 0&&Number.isInteger(e.order)?Math.max(0,Math.min(99,e.order)):void 0;return{attrs:`${e.hide?'data-mw-phone="hide"':""}${t!==void 0?`${e.hide?" ":""}data-mw-po`:""}`,style:t!==void 0?`--mw-po:${t}`:""}}var Yp=`/* Phone rules: pieces hidden on phones, and the phone order. */
@media (max-width: 600px), (max-device-width: 600px) {
  [data-mw-phone~="hide"] {
    display: none !important;
  }

  [data-mw-po] {
    order: var(--mw-po);
  }
}
`;function Jp(e){return Object.values(e.layout?.boxes??{}).some(t=>t.pieces.some(n=>n.phone&&!n.hidden))}var qp=(e,t,n)=>e&&t?`${e}${n}${t}`:e||t;function Fi(e){let t=qo(e.phone);if(!e.cell)return t;let n=q0(e.cell,e.layer);return{attrs:qp(n.attrs,t.attrs," "),style:qp(n.style,t.style,";")}}function Bi(e,t,n=!1){let o=`--mw-cols:${e.cols};--mw-rows:${e.rows};--mw-gx:${e.gapX}px;--mw-gy:${e.gapY}px;--mw-rmin:${e.rowMin}px${K0(e)}`;return`<div class="mw-grid${e.fill?" mw-grid-fill":""}${n?" mw-grid-plain":""}"${t?` data-mw-grid="${t}"`:""} style="${o}">`}var X0=40;function K0(e){if(e.fill||e.fine)return"";let t=Tr(e.cells),n=new Set;for(let r of e.cells)for(let i=r.r;i<r.r+r.h;i++)n.add(i);let o=[],s=!1;for(let r=1;r<=t;r++)n.has(r)?o.push("minmax(var(--mw-rmin, 0px), auto)"):(o.push(`${Math.max(X0,e.rowMin)}px`),s=!0);return s?`;--mw-trows:${o.join(" ")}`:""}function q0(e,t=0){return{attrs:`data-mw-cell${e.x?` data-mw-x="${e.x}"`:""}${e.y?` data-mw-y="${e.y}"`:""}`,style:`--mw-c:${e.c};--mw-w:${e.w};--mw-r:${e.r};--mw-h:${e.h}${t?`;z-index:${Math.round(t)}`:""}`}}function Bl(e,t,n=12){let o={};if(t==="column")e.forEach((r,i)=>o[r]={c:1,w:n,r:i+1,h:1});else for(let r=0,i=1;r<e.length;r+=n,i++){let a=e.slice(r,r+n),l=Math.floor(n/a.length),c=1;a.forEach((p,d)=>{let u=d===a.length-1?n-c+1:l;o[p]={c,w:u,r:i,h:1},c+=u})}let s=Object.values(o).reduce((r,i)=>Math.max(r,i.r+i.h-1),1);return{cols:n,rows:s,cells:o}}function Di(e,t,n,o=[]){let s=e[t];return s?s.fits.includes(n):o.includes(n)}var ht="main",Qp=e=>`${e}/${ht}`;var Rs=e=>!!e&&/^(?:main|top|c[123]|bottom|mini)$/.test(e);var Dl=(e,t)=>!t||!e.who||e.who===t,ro=(e,t)=>!e.who||!t.who||e.who===t.who,nt=e=>e.cols??Dt,Yo={myavatar:{w:2,ratio:1}},Hl=["plate","namepanel","blocks","head","foot","id"],Y0=e=>typeof e.entry=="string"?e.entry:e.entry.kind,xe=e=>Hl.includes(Y0(e));var eu=["boardname","tagline","text","link","fact","quicklinks","staff","myname"],jt=e=>e.layer??(xe(e)?Op:0);function Et(e,t=Dt){let n=Math.max(1,Math.min(t,Math.round(e.w))),o=Math.max(1,Math.min($r,Math.round(e.h))),s=Math.max(0,Math.min(t-n,Math.round(e.x))),r=Math.max(0,Math.min($r-o,Math.round(e.y)));return{x:s,y:r,w:n,h:o}}var tu=(e,t)=>e.x<t.x+t.w&&t.x<e.x+e.w,jl=(e,t)=>e.x>=t.x&&e.y>=t.y&&e.x+e.w<=t.x+t.w&&e.y+e.h<=t.y+t.h,Ht=e=>e.y+e.h;function ko(e,t){let n=e.pieces.find(o=>o.id===t);return!n||!xe(n)?[]:e.pieces.filter(o=>o.id!==t&&!o.hidden&&jl(o.frame,n.frame)).map(o=>o.id)}function Vl(e,t,n){let o=e.find(p=>p.id===t);if(!o)return e;let s=Ht(o.frame)-Ht(n);if(s<=0)return e;let r=e.map(p=>({...p,frame:{...p.frame}})),i=new Map(e.map(p=>[p.id,p.frame])),a=new Set([t]),l=[{...n,x:o.frame.x,w:o.frame.w}],c=p=>{a.add(p.id),l.push(i.get(p.id)),p.frame.y+=s};for(;l.length;){let p=l.shift();for(let d of r){if(a.has(d.id)||d.hidden||!ro(d,o))continue;let u=i.get(d.id);if(!(u.y<Ht(p)||!tu(u,p))&&(c(d),xe(d)))for(let h of ko({pieces:e},d.id)){let f=r.find(m=>m.id===h);a.has(h)||c(f)}}}return r}function nu(e,t){let n=e.map(i=>({...i,frame:{...i.frame}})),o=new Set(n.filter(xe).flatMap(i=>[i.id,...ko({pieces:n},i.id)])),s=(i,a)=>n.some(l=>l!==a&&!l.hidden&&ro(l,a)&&l.frame.x<i.x+i.w&&i.x<l.frame.x+l.frame.w&&l.frame.y<i.y+i.h&&i.y<l.frame.y+l.frame.h),r=n.filter(i=>!i.hidden&&!o.has(i.id)&&ro(i,t)&&i.frame.y>=Ht(t.frame)&&tu(i.frame,t.frame)).sort((i,a)=>i.frame.y-a.frame.y||i.frame.x-a.frame.x);for(let i of r){let a=0;for(let l=1;l<=t.frame.h&&i.frame.y-l>=0&&!s({...i.frame,y:i.frame.y-l},i);l++)a=l;i.frame.y-=a}return n}function ou(e){return e.map((t,n)=>({p:t,i:n})).sort((t,n)=>jt(t.p)-jt(n.p)||Number(xe(n.p))-Number(xe(t.p))||t.i-n.i).map(t=>t.p)}function In(e){let t=e.pieces.filter(l=>!l.hidden),n=(l,c)=>l.frame.y-c.frame.y||l.frame.x-c.frame.x,o=new Map,s=t.filter(xe).sort((l,c)=>c.frame.w*c.frame.h-l.frame.w*l.frame.h);for(let l of s)for(let c of ko(e,l.id))o.set(c,l.id);let r=[],i=l=>{r.push(l.id);for(let c of t.filter(p=>o.get(p.id)===l.id).sort(n))i(c)};for(let l of t.filter(c=>!o.has(c.id)).sort(n))i(l);let a=new Map(t.map(l=>[l.id,l.phone?.order]));return[...a.values()].some(l=>l!==void 0)?r.map((l,c)=>({id:l,k:a.get(l)??c,i:c})).sort((l,c)=>l.k-c.k||l.i-c.i).map(l=>l.id):r}function Or(e,t){let n=Math.max(0,...e.pieces.filter(o=>!o.hidden&&Dl(o,t)).map(o=>Ht(o.frame)));return Math.max(n,e.height??0)}function Rr(e,t){return xe(e)?Math.max(-mn,Math.min(-1,t)):Math.max(0,Math.min(mn,t))}var _s=Dt;var rn=["c1","c2","c3"],Vt=["top","c1","c2","c3","bottom","mini"],Nn={top:"Top bar",c1:"First column",c2:"Second column",c3:"Third column",bottom:"Bottom bar",mini:"Mini profile"},su=12,Fn=(e,t)=>t==="mini"?"mini_profile":e,So=(e,t)=>e==="mini"==(t==="mini"),zn=8,Wl={postRow:"post_row",profile:"profile",index:"forum_row",topicList:"topic_row",memberList:"memberlist_row",boardStats:"board_stats"},J0=["postRow.foundation","postRow.side","postRow.top","postRow.editorial","postRow.dossier","postRow.icon","profile.single","profile.split","profile.cover","profile.dossier","profile.foundation","profile.tabbed","profile.application","index.foundation","index.cards","index.contents","index.feature","index.grid","index.rows","topicList.cards","topicList.compact","topicList.foundation","topicList.timeline","memberList.foundation","memberList.playbill","memberList.portraits","boardStats.gazette","boardStats.medallions","boardStats.strip","boardStats.widget","boardStats.foundation"],Ps=e=>J0.includes(e),ru=e=>Vt.includes(e),iu=(e,t)=>`${e}/${t}`,Q0=["post","miniprofile","fields","about","history","writer","oocnotes","accountfacts","description","subforums","onlinelist","onlinetoday","birthdays"],e1=e=>typeof e.entry=="string"?e.entry:e.entry.kind,Bn=e=>Q0.includes(e1(e));function Dn(e,t){return Vt.filter(n=>!!e?.[iu(t,n)])}function Hi(e,t){return rn.flatMap(n=>{let o=e?.[iu(t,n)];return o?[nt(o)]:[]})}function Ul(e,t,n){if(t<0||t>=e.length-1)return e;let o=e[t],s=e[t+1],r=Math.max(zn-o,Math.min(s-zn,Math.round(n))),i=[...e];return i[t]=o+r,i[t+1]=s-r,i}function au(e,t){return{...e,cols:t,pieces:e.pieces.map(n=>({...n,frame:Et(n.frame,t)}))}}var t1=e=>[e.y,Ht(e)-1];function Gl(e,t,n,o=!1){let s={...n},r=!1,i=e.pieces.find(a=>a.id===t);for(let a=0;a<20;a++){let l=e.pieces.find(c=>{if(c.id===t||c.hidden||!Bn(c)||i&&!ro(i,c))return!1;let p=s.x<c.frame.x+c.frame.w&&c.frame.x<s.x+s.w,[d,u]=t1(c.frame);return s.y<=u&&d<Ht(s)&&(p||o)});if(!l)break;s={...s,y:Ht(l.frame)},r=!0}return{frame:s,moved:r}}function lu(e,t,n){let o=new Set(e.pieces.filter(a=>!a.hidden&&Bn(a)).map(a=>Ht(a.frame)));if(!o.size)return;let s=[],r=0,i=()=>{r&&s.push(r===1?`${n}px`:`repeat(${r}, ${n}px)`),r=0};for(let a=1;a<=t;a++)o.has(a)?(i(),s.push(`minmax(${n}px, auto)`)):r++;return i(),s.join(" ")}var ji=/^[a-z][a-z0-9-]{0,31}$/,zs=/^c\d+$/,n1=19,Cn=/^([a-z][a-z0-9-]{0,31})~([2-9]|1[0-9])$/,o1=e=>Cn.exec(e)?.[1]??e,Vi=/^[\w.-]+(?:\/[\w-]+)?(?:~\d{1,2})?@\d{1,3}(?:\.\d{1,3}){0,15}$/,Ce=e=>e.startsWith("el:")&&Vi.test(e.slice(3)),Jo="el",Wt=(e,t)=>`slot:${e}/${t}`;var Hn=e=>e.pieces.filter(t=>!t.hidden),En=e=>e.pieces.filter(t=>t.hidden),s1=e=>e.pieces.some(t=>t.hidden)?{...e,pieces:Hn(e)}:e,dt=e=>typeof e=="string"?e:e.kind,Ve=e=>typeof e=="string",r1=e=>yn.includes(e),fn=(e,t)=>t.block??e.blocks[dt(t.entry)];function Pr(e,t,n){let o=dt(n.entry),s=fn(t,n);if(!s)return`does not take "${o}"`;if(!e.scope)return t.kinds.includes(o)&&!n.block?null:`does not take "${o}"`;let r=e.scope[s];return r?r.kind!==o?`block "${s}" is not a ${o}`:Di(e.scope,s,t.template)?null:`"${o}" cannot go in ${t.template}`:`has no block "${s}"`}function jn(e,t){return t==="wrapper"&&(e==="header"||e==="navigation")?"wrapper":`${e}:${t}`}var Co=(e,t)=>e.r-t.r||e.c-t.c,i1=e=>e.reduce((t,n)=>Math.max(t,n.r+n.h-1),0);function Is(e){let t={cols:e.cols,gapX:e.gapX??12,gapY:e.gapY??8,rowMin:e.rowMin??0};return e.rows&&(t.rows=e.rows),t}function Wi(e,t,n,o=s=>s.cell){let s=[],r=[];e.forEach((i,a)=>{let l=o(i,a),c=Ni(l!==void 0?l:n[dt(i.entry)],t);c&&!s.some(p=>Ko(p.cell,c))?s.push({...i,cell:c}):r.push(i)});for(let i of r){let a=i1(s.map(l=>l.cell))+1;a>Ze||s.push({...i,cell:{c:1,w:t,r:a,h:1}})}return s.sort((i,a)=>Co(i.cell,a.cell))}function Ir(e,t){let n=Hn(e).map(({cell:d,layer:u,...h})=>h),o=En(e).map(({cell:d,layer:u,...h})=>h);if(t.grid)return{pieces:[...Wi(n,t.grid.cols,t.grid.place,()=>{}),...o],grid:Is(t.grid)};let s=t.layout??Bl(t.default,t.axis),r=n.filter(d=>Ve(d.entry)).map(d=>d.id),i=t.default.filter(d=>r.includes(d)),l=r.every((d,u)=>d===i[u]&&s.cells[d])?s:Bl(n.map(d=>d.id),t.axis,s.cols),c=n.reduce((d,u)=>l.cells[u.id]?Math.max(d,l.cells[u.id].r+l.cells[u.id].h-1):d,0),p=n.map(d=>({...d,cell:{...l.cells[d.id]??{c:1,w:s.cols,r:++c,h:1}}}));return p.sort((d,u)=>Co(d.cell,u.cell)),{pieces:[...p,...o],grid:{...Is(Xo),cols:s.cols}}}function Vn(e){let t=e.default.map(n=>({id:n,entry:n}));return e.grid?{pieces:Wi(t,e.grid.cols,e.grid.place,()=>{}),grid:Is(e.grid)}:{pieces:t}}function an(e,t,n,o){let s=e.parts[t];return(s&&e.layout?.boxes[Wt(s.part,o)])??Vn(n)}function a1(e,t){let n=e.parts[t],o={};if(!n)return o;let s=`slot:${n.part}/`;for(let[r,i]of Object.entries(e.layout?.boxes??{}))r.startsWith(s)&&(o[r.slice(s.length)]=i);return o}function Ns(e,t){let n=e.parts[t],o=Object.fromEntries(Object.entries(a1(e,t)).map(([l,c])=>[l,s1(c)])),s=e.layout?.canvases?.[`${n.part}/main`],r=Object.keys(o).length?{...n,slots:o}:n,i=Object.fromEntries(Vt.flatMap(l=>{let c=e.layout?.canvases?.[`${n.part}/${l}`];return c?[[l,c]]:[]})),a=Object.keys(i).length?{...r,zones:i}:r;return s?{...a,canvas:s}:a}function _r(e,t,n){if(n){e.layout??={boxes:{}},e.layout.boxes[t]=n;return}e.layout&&(delete e.layout.boxes[t],Ui(e.layout)&&delete e.layout)}var Ui=e=>!Object.keys(e.boxes).length&&!e.page&&!Object.keys(e.canvases??{}).length;function Gi(e){let t=new Set(Object.values(e.parts).map(s=>s?.part)),n=s=>{let r=/^([\w-]+\.[\w-]+)\//.exec(s)?.[1];return!!r&&!t.has(r)};for(let s of Object.keys(e.layout?.boxes??{})){let r=/^slot:([^/]+)\//.exec(s);if(r&&!t.has(r[1])||s.startsWith("el:")&&n(s.slice(3))){_r(e,s,null);continue}let i=e.layout.boxes[s];i.pieces.some(a=>Ce(a.id)&&n(a.id.slice(3)))&&_r(e,s,{...i,pieces:i.pieces.filter(a=>!(Ce(a.id)&&n(a.id.slice(3))))})}let o=e.layout?.canvases;if(o){for(let s of Object.keys(o))t.has(s.slice(0,s.lastIndexOf("/")))||delete o[s];Object.keys(o).length||delete e.layout.canvases,Ui(e.layout)&&delete e.layout}}function gn(e,t){let n=Wo(e.layout?.page),o=e.parts.header?.part,s=o?t.parts[o]:void 0;if(!n.length||!o||!s||n.every(i=>s.slots[vo(i)]))return t;let r={...s.slots};for(let i of n)r[vo(i)]={...Ei,kinds:[],blocks:{},default:[]};return{...t,parts:{...t.parts,[o]:{...s,slots:r}}}}function Ut(e,t){let n=gn(e,t),o=new Map;for(let s of Qe){let r=e.parts[s],i=r&&n.parts[r.part];if(!(!r||!i))for(let[a,l]of Object.entries(i.slots)){let c=jn(s,l.template),p=o.get(c)??[];p.push({section:s,slot:a,def:l,arrangement:an(e,s,l,a)}),o.set(c,p)}}return o}function l1(e){let t=new Map;for(let n of e)for(let o of n.def.default)t.set(o,(t.get(o)??0)+1);return t}function Zi(e){let t=0;for(let n of e){let o=/^c(\d+)$/.exec(n.id);o&&(t=Math.max(t,Number(o[1])))}return`c${t+1}`}function Xi(e,t){let n=new Set(e.map(o=>o.id));if(!n.has(t))return t;for(let o=2;o<=n1;o++)if(!n.has(`${t}~${o}`))return`${t}~${o}`;return null}var Fs=e=>e.flatMap(t=>t.arrangement.pieces),c1=e=>e==="post_row"||e==="mini_profile"?["post_row","mini_profile"]:[e],Ki=(e,t)=>e.elements?.[t.replace(/~\d{1,2}@/,"@")];function d1(e,t,n){let o=n.split("@")[0],s=o.replace(/~\d{1,2}$/,""),r=/~(\d{1,2})$/.exec(o)?.[1];for(let[,i]of Ut(e,t))for(let{def:a,arrangement:l}of i)for(let c of l.pieces)if(fn(a,c)===s&&(r?c.id.endsWith(`~${r}`):!Cn.test(c.id)))return a.template;return null}function zr(e,t,n,o,s,r){let i=Ki(t,n);if(!i)return`has no element ${n}`;if(!i.movable)return"stays where it is";if(!i.fits.includes(r.template))return`cannot go in ${r.template}`;let a=i.home??d1(e,t,n);return a&&!c1(a).includes(r.template)?`stays in ${a}`:i.inner?.includes(`${o}/${s}`)||i.home===null&&i.inner?.includes(s)?"cannot move inside itself":i.stay&&!i.stay.includes(`${o}/${s}`)?"is read by a script where it is":null}function Nr(e,t){for(let[n,o]of Object.entries(e.layout?.boxes??{})){let s=o.pieces.find(r=>r.id===`el:${t}`);if(s)return{key:n,piece:s}}return null}function qi(e,t,n){let o=gn(e,t),s=[],r=new Map;for(let l of Qe){let c=e.parts[l];if(!c)continue;let p=o.parts[c.part];if(!p){s.push(`${l}: unknown part ${c.part}`);continue}p.section!==l&&s.push(`${l}: ${c.part} is a ${p.section} part`),r.set(c.part,l)}for(let l of Object.keys(e.layout?.boxes??{})){if(l.startsWith("el:")){Ce(l)||s.push(`unknown box "${l}"`);continue}let c=/^slot:([^/]+)\/([\w-]+)$/.exec(l);c?r.has(c[1])?o.parts[c[1]]?.slots[c[2]]||s.push(`${c[1]} has no slot "${c[2]}"`):s.push(`box "${l}": ${c[1]} is not picked`):s.push(`unknown box "${l}"`)}for(let[l,c]of Ut(e,o)){if(n&&!n.has(l))continue;let{kept:p}=Zl(e,c);s.push(...p1(l,p,o,c))}let i=new Set;for(let[l,c]of Object.entries(e.layout?.boxes??{})){let p=/^slot:([^/]+)\/([\w-]+)$/.exec(l);for(let d of c.pieces){if(!Ce(d.id))continue;i.has(d.id)&&s.push(`"${d.id}" sits in two boxes`),i.add(d.id);let u=p?o.parts[p[1]]?.slots[p[2]]:void 0;if(p&&u&&o.elements){let h=zr(e,o,d.id.slice(3),p[1],p[2],u);h&&s.push(`${l}: ${d.id} ${h}`)}!p&&!d.hidden&&s.push(`${l}: elements only rest hidden here`)}}for(let[l,c]of Object.entries(e.layout?.canvases??{}))for(let p of c.pieces)Ce(p.id)&&(i.has(p.id)&&s.push(`"${p.id}" sits in two boxes`),i.add(p.id),o.elements&&!o.elements[p.id.slice(3).replace(/~\d{1,2}@/,"@")]&&s.push(`canvas ${l}: ${p.id} is no element`));let a=e.layout?.page;return a&&s.push(...Sr(a,Qo(e,o))),s}function Qo(e,t){let n=e.parts.navigation;return n&&t.parts[n.part]?.options?.includes("side")?"side":"bar"}function cu(e,t){let n=e.layout?.page;if(!n||!Sr(n,Qo(e,t)).length)return;let o=e.parts.navigation?.modifiers??{};n.regions=Ci(Qo(e,t),{place:o.place,side:o.side}).regions}function Zl(e,t){let n=a=>e.layout?.canvases?.[`${e.parts[a]?.part}/main`],o=a=>Vt.flatMap(l=>e.layout?.canvases?.[`${e.parts[a]?.part}/${l}`]??[]),s=a=>!!Wl[a.section]&&Vt.some(l=>!!e.layout?.canvases?.[`${e.parts[a.section]?.part}/${l}`]&&Fn(Wl[a.section],l)===a.def.template),r=a=>s(a)||!!n(a.section)&&a.def.template==="wrapper"&&!/^box-/.test(a.slot)&&!a.def.list,i=[...new Set(t.filter(r).map(a=>a.section))];return{kept:t.filter(a=>!r(a)),drawn:i.flatMap(a=>[...n(a)?.pieces??[],...o(a).flatMap(l=>l.pieces)].map(l=>l.id))}}function p1(e,t,n,o=t){let s=[],r=l1(o),i=new Map,a=new Set;for(let{section:l,slot:c,def:p,arrangement:d}of t){let u=`${l}/${c}`,h=d.pieces;h.length>Bt&&s.push(`${u}: more than ${Bt} pieces`);let f=new Set;for(let m of h){let w=dt(m.entry);if(Ce(m.id)||w===Jo){(!Ce(m.id)||w!==Jo)&&s.push(`${u}: element piece "${m.id}" is malformed`),f.has(m.id)&&s.push(`${u}: id "${m.id}" is used twice`),f.add(m.id);continue}let b=Pr(n,p,m);b&&s.push(`${u}: ${b}`),m.block&&m.block===p.blocks[w]&&s.push(`${u}: "${m.id}" names the block it has anyway`),Ve(m.entry)?(r1(w)&&s.push(`${u}: "${w}" needs its settings`),(o1(m.id)!==w||!(ji.test(m.id)||Cn.test(m.id)))&&s.push(`${u}: piece "${w}" has id "${m.id}"`),m.id!==w&&n.scope?.[fn(p,m)??""]?.copyable===!1&&s.push(`${u}: "${w}" cannot be copied`),i.set(m.id,(i.get(m.id)??0)+1)):(zs.test(m.id)||s.push(`${u}: buyer-made piece has id "${m.id}"`),a.has(m.id)&&s.push(`${e}: id "${m.id}" is used twice`),a.add(m.id),m.settings&&s.push(`${u}: "${m.id}" takes no settings`)),f.has(m.id)&&s.push(`${u}: id "${m.id}" is used twice`),f.add(m.id)}for(let m of d.pieces){let w=m.phone;w&&(!w.hide&&w.order===void 0&&s.push(`${u}: "${m.id}" has an empty phone rule`),w.order!==void 0&&!(Number.isInteger(w.order)&&w.order>=0&&w.order<=Mp)&&s.push(`${u}: "${m.id}" has phone order ${w.order}`))}if(d.grid){let m=d.grid;m.cols>=1&&m.cols<=oo||s.push(`${u}: ${m.cols} columns`),m.rows!==void 0&&!(m.rows>=1&&m.rows<=Ze)&&s.push(`${u}: ${m.rows} rows`),m.gapX>=0&&m.gapX<=Ts&&m.gapY>=0&&m.gapY<=Ts||s.push(`${u}: gaps out of range`),m.rowMin>=0&&m.rowMin<=Pi||s.push(`${u}: row height out of range`),d.lined&&s.push(`${u}: a grid cannot be lined up`);let w=Hn(d);w.forEach((v,g)=>{let y=v.cell;if(!y)return s.push(`${u}: "${v.id}" has no cell`);(y.c<1||y.w<1||y.c+y.w-1>m.cols||y.r<1||y.h<1||y.r+y.h-1>Ze)&&s.push(`${u}: "${v.id}" sits outside the grid`);let k=w[g-1]?.cell;k&&Co(k,y)>0&&s.push(`${u}: pieces are not in reading order`)});for(let v of En(d)){let g=v.cell;g&&(g.c<1||g.w<1||g.c+g.w-1>m.cols||g.r<1||g.h<1||g.r+g.h-1>Ze)&&s.push(`${u}: "${v.id}" sits outside the grid`)}for(let v of d.pieces)v.layer!==void 0&&!(Number.isInteger(v.layer)&&Math.abs(v.layer)<=mn)&&s.push(`${u}: "${v.id}" has layer ${v.layer}`);let b=d.pieces.findIndex(v=>v.hidden);b>=0&&d.pieces.slice(b).some(v=>!v.hidden)&&s.push(`${u}: hidden pieces come last`)}else{for(let m of d.pieces)m.cell&&s.push(`${u}: "${m.id}" has a cell in a flow spot`);for(let m of d.pieces)m.layer!==void 0&&s.push(`${u}: "${m.id}" has a layer in a flow spot`)}}for(let[l,c]of i)c>Math.max(1,r.get(l)??0)&&s.push(`${e}: "${l}" shows ${c} times`);return s}var Eo=class extends Error{},du=(e,t)=>Qo(e,t);function Yi(e,t){if(e.layout?.page)return e.layout.page;let n=e.parts.navigation?.modifiers??{};return Ci(du(e,t),{place:n.place,side:n.side})}var u1=(e,t)=>JSON.stringify(e)===JSON.stringify(t);function h1(e,t,n){n.sizes&&!Object.keys(n.sizes).length&&delete n.sizes,n.sideWidth&&!Object.keys(n.sideWidth).length&&delete n.sideWidth;let{page:o,...s}=e.layout??{boxes:{}},r={...e,layout:s};if(!n.sizes&&!n.sideWidth&&u1(n.regions,Yi(r,t).regions)){e.layout&&(delete e.layout.page,Object.keys(e.layout.boxes).length||delete e.layout);return}e.layout??={boxes:{}},e.layout.page=n}function pu(e,t,n,o){let s=du(e,n),r=structuredClone(Yi(e,n));switch(t.t){case"region":{if(!Ll(t.container,s).includes(t.region))throw new Eo(`${yr(t.container)} can't go in ${Ls[t.region]}`);for(let l of hn)r.regions[l]=r.regions[l].filter(c=>c!==t.container);let a=r.regions[t.region];if(a.splice(Math.max(0,Math.min(t.index,a.length)),0,t.container),t.container==="navigation"&&s==="side"){let l=e.parts.navigation;l.modifiers={...l.modifiers,side:t.region}}o.push(`${yr(t.container)} moved to ${Ls[t.region]}`);break}case"size":{let a={...r.sizes??{}};t.size&&Object.keys(t.size).length?a[t.container]=t.size:delete a[t.container],r.sizes=a;break}case"addBox":{let a=Kd(r);if(!a)throw new Eo("A page holds 8 boxes at most");let l=r.regions[t.region];l.splice(Math.max(0,Math.min(t.index,l.length)),0,a),o.push(`A new box in ${Ls[t.region]}`);break}case"removeBox":{if(!hn.some(p=>r.regions[p].includes(t.container)))throw new Eo("That box is not on the page");let a=e.parts.header?.part,l=a?Wt(a,vo(t.container)):"",c=e.layout?.boxes[l];if(c&&Hn(c).length)throw new Eo("Move its pieces out first");for(let p of hn)r.regions[p]=r.regions[p].filter(d=>d!==t.container);r.sizes&&delete r.sizes[t.container],c&&delete e.layout.boxes[l];break}case"sideWidth":{let a={...r.sideWidth??{}};t.px===null?delete a[t.side]:a[t.side]=Math.round(t.px),r.sideWidth=a;break}}let i=Sr(r,s);if(i.length)throw new Eo(i[0]);h1(e,n,r)}var uu=e=>e instanceof Eo;function Ji(e){let t=/^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(e);if(!t)throw new Error(`Not a 6-digit hex color: ${e}`);return{r:parseInt(t[1],16),g:parseInt(t[2],16),b:parseInt(t[3],16)}}function Bs(e){let t=e/255;return t<=.04045?t/12.92:Math.pow((t+.055)/1.055,2.4)}function Xl(e){let{r:t,g:n,b:o}=Ji(e);return .2126*Bs(t)+.7152*Bs(n)+.0722*Bs(o)}function st(e,t){let n=Xl(e),o=Xl(t),[s,r]=n>=o?[n,o]:[o,n];return(s+.05)/(r+.05)}function Ds(e){let{r:t,g:n,b:o}=Ji(e),s=Bs(t),r=Bs(n),i=Bs(o),a=(s*.4124+r*.3576+i*.1805)/.95047,l=s*.2126+r*.7152+i*.0722,c=(s*.0193+r*.1192+i*.9505)/1.08883,p=f=>f>.008856?Math.cbrt(f):7.787*f+16/116,d=p(a),u=p(l),h=p(c);return{l:116*u-16,a:500*(d-u),b:200*(u-h)}}function hu({r:e,g:t,b:n}){let o=s=>Math.round(Math.max(0,Math.min(255,s))).toString(16).padStart(2,"0");return`#${o(e)}${o(t)}${o(n)}`}function Wn(e,t,n){let o=Ji(e),s=Ji(t);return hu({r:o.r+(s.r-o.r)*n,g:o.g+(s.g-o.g)*n,b:o.b+(s.b-o.b)*n})}function Hs(e,t,n=4.5){let s=t.every(r=>Xl(r)<.18)?"#ffffff":"#000000";for(let r=0;r<=100;r++){let i=Wn(e,s,r/100);if(t.every(a=>st(i,a)>=n))return i}return s}function es(e,t,n,o=4.5){for(let s=0;s<=100;s++){let r=Wn(e,n,s/100);if(t.every(i=>st(r,i)>=o))return r}return null}function Qi(e){let t=(e.l+16)/116,n=t+e.a/500,o=t-e.b/200,s=u=>u**3>.008856?u**3:(u-16/116)/7.787,r=s(n)*.95047,i=s(t),a=s(o)*1.08883,l=[r*3.2406+i*-1.5372+a*-.4986,r*-.9689+i*1.8758+a*.0415,r*.0557+i*-.204+a*1.057],[c,p,d]=l.map(u=>{let h=Math.max(0,Math.min(1,u));return 255*(h<=.0031308?12.92*h:1.055*h**(1/2.4)-.055)});return hu({r:c,g:p,b:d})}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var mu=class extends Event{constructor(e){super("wa-tab-hide",{bubbles:!0,cancelable:!1,composed:!0}),this.detail=e}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var fu=class extends Event{constructor(e){super("wa-tab-show",{bubbles:!0,cancelable:!1,composed:!0}),this.detail=e}};/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var ea=globalThis,ta=ea.ShadowRoot&&(ea.ShadyCSS===void 0||ea.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Kl=Symbol(),gu=new WeakMap,Fr=class{constructor(t,n,o){if(this._$cssResult$=!0,o!==Kl)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=n}get styleSheet(){let t=this.o,n=this.t;if(ta&&t===void 0){let o=n!==void 0&&n.length===1;o&&(t=gu.get(n)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),o&&gu.set(n,t))}return t}toString(){return this.cssText}},bu=e=>new Fr(typeof e=="string"?e:e+"",void 0,Kl),Ee=(e,...t)=>{let n=e.length===1?e[0]:t.reduce((o,s,r)=>o+(i=>{if(i._$cssResult$===!0)return i.cssText;if(typeof i=="number")return i;throw Error("Value passed to 'css' function must be a 'css' function result: "+i+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(s)+e[r+1],e[0]);return new Fr(n,e,Kl)},wu=(e,t)=>{if(ta)e.adoptedStyleSheets=t.map(n=>n instanceof CSSStyleSheet?n:n.styleSheet);else for(let n of t){let o=document.createElement("style"),s=ea.litNonce;s!==void 0&&o.setAttribute("nonce",s),o.textContent=n.cssText,e.appendChild(o)}},ql=ta?e=>e:e=>e instanceof CSSStyleSheet?(t=>{let n="";for(let o of t.cssRules)n+=o.cssText;return bu(n)})(e):e;/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var{is:m1,defineProperty:f1,getOwnPropertyDescriptor:g1,getOwnPropertyNames:b1,getOwnPropertySymbols:w1,getPrototypeOf:v1}=Object,na=globalThis,vu=na.trustedTypes,y1=vu?vu.emptyScript:"",x1=na.reactiveElementPolyfillSupport,Br=(e,t)=>e,Dr={toAttribute(e,t){switch(t){case Boolean:e=e?y1:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,t){let n=e;switch(t){case Boolean:n=e!==null;break;case Number:n=e===null?null:Number(e);break;case Object:case Array:try{n=JSON.parse(e)}catch{n=null}}return n}},oa=(e,t)=>!m1(e,t),yu={attribute:!0,type:String,converter:Dr,reflect:!1,useDefault:!1,hasChanged:oa};Symbol.metadata??=Symbol("metadata"),na.litPropertyMetadata??=new WeakMap;var io=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,n=yu){if(n.state&&(n.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((n=Object.create(n)).wrapped=!0),this.elementProperties.set(t,n),!n.noAccessor){let o=Symbol(),s=this.getPropertyDescriptor(t,o,n);s!==void 0&&f1(this.prototype,t,s)}}static getPropertyDescriptor(t,n,o){let{get:s,set:r}=g1(this.prototype,t)??{get(){return this[n]},set(i){this[n]=i}};return{get:s,set(i){let a=s?.call(this);r?.call(this,i),this.requestUpdate(t,a,o)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??yu}static _$Ei(){if(this.hasOwnProperty(Br("elementProperties")))return;let t=v1(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(Br("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(Br("properties"))){let n=this.properties,o=[...b1(n),...w1(n)];for(let s of o)this.createProperty(s,n[s])}let t=this[Symbol.metadata];if(t!==null){let n=litPropertyMetadata.get(t);if(n!==void 0)for(let[o,s]of n)this.elementProperties.set(o,s)}this._$Eh=new Map;for(let[n,o]of this.elementProperties){let s=this._$Eu(n,o);s!==void 0&&this._$Eh.set(s,n)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){let n=[];if(Array.isArray(t)){let o=new Set(t.flat(1/0).reverse());for(let s of o)n.unshift(ql(s))}else t!==void 0&&n.push(ql(t));return n}static _$Eu(t,n){let o=n.attribute;return o===!1?void 0:typeof o=="string"?o:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),this.renderRoot!==void 0&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){let t=new Map,n=this.constructor.elementProperties;for(let o of n.keys())this.hasOwnProperty(o)&&(t.set(o,this[o]),delete this[o]);t.size>0&&(this._$Ep=t)}createRenderRoot(){let t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return wu(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,n,o){this._$AK(t,o)}_$ET(t,n){let o=this.constructor.elementProperties.get(t),s=this.constructor._$Eu(t,o);if(s!==void 0&&o.reflect===!0){let r=(o.converter?.toAttribute!==void 0?o.converter:Dr).toAttribute(n,o.type);this._$Em=t,r==null?this.removeAttribute(s):this.setAttribute(s,r),this._$Em=null}}_$AK(t,n){let o=this.constructor,s=o._$Eh.get(t);if(s!==void 0&&this._$Em!==s){let r=o.getPropertyOptions(s),i=typeof r.converter=="function"?{fromAttribute:r.converter}:r.converter?.fromAttribute!==void 0?r.converter:Dr;this._$Em=s;let a=i.fromAttribute(n,r.type);this[s]=a??this._$Ej?.get(s)??a,this._$Em=null}}requestUpdate(t,n,o,s=!1,r){if(t!==void 0){let i=this.constructor;if(s===!1&&(r=this[t]),o??=i.getPropertyOptions(t),!((o.hasChanged??oa)(r,n)||o.useDefault&&o.reflect&&r===this._$Ej?.get(t)&&!this.hasAttribute(i._$Eu(t,o))))return;this.C(t,n,o)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(t,n,{useDefault:o,reflect:s,wrapped:r},i){o&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,i??n??this[t]),r!==!0||i!==void 0)||(this._$AL.has(t)||(this.hasUpdated||o||(n=void 0),this._$AL.set(t,n)),s===!0&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(n){Promise.reject(n)}let t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[s,r]of this._$Ep)this[s]=r;this._$Ep=void 0}let o=this.constructor.elementProperties;if(o.size>0)for(let[s,r]of o){let{wrapped:i}=r,a=this[s];i!==!0||this._$AL.has(s)||a===void 0||this.C(s,void 0,r,a)}}let t=!1,n=this._$AL;try{t=this.shouldUpdate(n),t?(this.willUpdate(n),this._$EO?.forEach(o=>o.hostUpdate?.()),this.update(n)):this._$EM()}catch(o){throw t=!1,this._$EM(),o}t&&this._$AE(n)}willUpdate(t){}_$AE(t){this._$EO?.forEach(n=>n.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(n=>this._$ET(n,this[n])),this._$EM()}updated(t){}firstUpdated(t){}};io.elementStyles=[],io.shadowRootOptions={mode:"open"},io[Br("elementProperties")]=new Map,io[Br("finalized")]=new Map,x1?.({ReactiveElement:io}),(na.reactiveElementVersions??=[]).push("2.1.2");/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Jl=globalThis,xu=e=>e,sa=Jl.trustedTypes,ku=sa?sa.createPolicy("lit-html",{createHTML:e=>e}):void 0,Ql="$lit$",ao=`lit$${Math.random().toFixed(9).slice(2)}$`,ec="?"+ao,k1=`<${ec}>`,os=document,jr=()=>os.createComment(""),Vr=e=>e===null||typeof e!="object"&&typeof e!="function",tc=Array.isArray,Au=e=>tc(e)||typeof e?.[Symbol.iterator]=="function",Yl=`[ 	
\f\r]`,Hr=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Su=/-->/g,Cu=/>/g,ts=RegExp(`>|${Yl}(?:([^\\s"'>=/]+)(${Yl}*=${Yl}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Eu=/'/g,$u=/"/g,Mu=/^(?:script|style|textarea|title)$/i,nc=e=>(t,...n)=>({_$litType$:e,strings:t,values:n}),me=nc(1),Tu=nc(2),Ou=nc(3),$t=Symbol.for("lit-noChange"),Xe=Symbol.for("lit-nothing"),Lu=new WeakMap,ns=os.createTreeWalker(os,129);function Ru(e,t){if(!tc(e)||!e.hasOwnProperty("raw"))throw Error("invalid template strings array");return ku!==void 0?ku.createHTML(t):t}var _u=(e,t)=>{let n=e.length-1,o=[],s,r=t===2?"<svg>":t===3?"<math>":"",i=Hr;for(let a=0;a<n;a++){let l=e[a],c,p,d=-1,u=0;for(;u<l.length&&(i.lastIndex=u,p=i.exec(l),p!==null);)u=i.lastIndex,i===Hr?p[1]==="!--"?i=Su:p[1]!==void 0?i=Cu:p[2]!==void 0?(Mu.test(p[2])&&(s=RegExp("</"+p[2],"g")),i=ts):p[3]!==void 0&&(i=ts):i===ts?p[0]===">"?(i=s??Hr,d=-1):p[1]===void 0?d=-2:(d=i.lastIndex-p[2].length,c=p[1],i=p[3]===void 0?ts:p[3]==='"'?$u:Eu):i===$u||i===Eu?i=ts:i===Su||i===Cu?i=Hr:(i=ts,s=void 0);let h=i===ts&&e[a+1].startsWith("/>")?" ":"";r+=i===Hr?l+k1:d>=0?(o.push(c),l.slice(0,d)+Ql+l.slice(d)+ao+h):l+ao+(d===-2?a:h)}return[Ru(e,r+(e[n]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),o]},Wr=class e{constructor({strings:t,_$litType$:n},o){let s;this.parts=[];let r=0,i=0,a=t.length-1,l=this.parts,[c,p]=_u(t,n);if(this.el=e.createElement(c,o),ns.currentNode=this.el.content,n===2||n===3){let d=this.el.content.firstChild;d.replaceWith(...d.childNodes)}for(;(s=ns.nextNode())!==null&&l.length<a;){if(s.nodeType===1){if(s.hasAttributes())for(let d of s.getAttributeNames())if(d.endsWith(Ql)){let u=p[i++],h=s.getAttribute(d).split(ao),f=/([.?@])?(.*)/.exec(u);l.push({type:1,index:r,name:f[2],strings:h,ctor:f[1]==="."?ia:f[1]==="?"?aa:f[1]==="@"?la:rs}),s.removeAttribute(d)}else d.startsWith(ao)&&(l.push({type:6,index:r}),s.removeAttribute(d));if(Mu.test(s.tagName)){let d=s.textContent.split(ao),u=d.length-1;if(u>0){s.textContent=sa?sa.emptyScript:"";for(let h=0;h<u;h++)s.append(d[h],jr()),ns.nextNode(),l.push({type:2,index:++r});s.append(d[u],jr())}}}else if(s.nodeType===8)if(s.data===ec)l.push({type:2,index:r});else{let d=-1;for(;(d=s.data.indexOf(ao,d+1))!==-1;)l.push({type:7,index:r}),d+=ao.length-1}r++}}static createElement(t,n){let o=os.createElement("template");return o.innerHTML=t,o}};function ss(e,t,n=e,o){if(t===$t)return t;let s=o!==void 0?n._$Co?.[o]:n._$Cl,r=Vr(t)?void 0:t._$litDirective$;return s?.constructor!==r&&(s?._$AO?.(!1),r===void 0?s=void 0:(s=new r(e),s._$AT(e,n,o)),o!==void 0?(n._$Co??=[])[o]=s:n._$Cl=s),s!==void 0&&(t=ss(e,s._$AS(e,t.values),s,o)),t}var ra=class{constructor(t,n){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=n}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){let{el:{content:n},parts:o}=this._$AD,s=(t?.creationScope??os).importNode(n,!0);ns.currentNode=s;let r=ns.nextNode(),i=0,a=0,l=o[0];for(;l!==void 0;){if(i===l.index){let c;l.type===2?c=new js(r,r.nextSibling,this,t):l.type===1?c=new l.ctor(r,l.name,l.strings,this,t):l.type===6&&(c=new ca(r,this,t)),this._$AV.push(c),l=o[++a]}i!==l?.index&&(r=ns.nextNode(),i++)}return ns.currentNode=os,s}p(t){let n=0;for(let o of this._$AV)o!==void 0&&(o.strings!==void 0?(o._$AI(t,o,n),n+=o.strings.length-2):o._$AI(t[n])),n++}},js=class e{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,n,o,s){this.type=2,this._$AH=Xe,this._$AN=void 0,this._$AA=t,this._$AB=n,this._$AM=o,this.options=s,this._$Cv=s?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode,n=this._$AM;return n!==void 0&&t?.nodeType===11&&(t=n.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,n=this){t=ss(this,t,n),Vr(t)?t===Xe||t==null||t===""?(this._$AH!==Xe&&this._$AR(),this._$AH=Xe):t!==this._$AH&&t!==$t&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):Au(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==Xe&&Vr(this._$AH)?this._$AA.nextSibling.data=t:this.T(os.createTextNode(t)),this._$AH=t}$(t){let{values:n,_$litType$:o}=t,s=typeof o=="number"?this._$AC(t):(o.el===void 0&&(o.el=Wr.createElement(Ru(o.h,o.h[0]),this.options)),o);if(this._$AH?._$AD===s)this._$AH.p(n);else{let r=new ra(s,this),i=r.u(this.options);r.p(n),this.T(i),this._$AH=r}}_$AC(t){let n=Lu.get(t.strings);return n===void 0&&Lu.set(t.strings,n=new Wr(t)),n}k(t){tc(this._$AH)||(this._$AH=[],this._$AR());let n=this._$AH,o,s=0;for(let r of t)s===n.length?n.push(o=new e(this.O(jr()),this.O(jr()),this,this.options)):o=n[s],o._$AI(r),s++;s<n.length&&(this._$AR(o&&o._$AB.nextSibling,s),n.length=s)}_$AR(t=this._$AA.nextSibling,n){for(this._$AP?.(!1,!0,n);t!==this._$AB;){let o=xu(t).nextSibling;xu(t).remove(),t=o}}setConnected(t){this._$AM===void 0&&(this._$Cv=t,this._$AP?.(t))}},rs=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,n,o,s,r){this.type=1,this._$AH=Xe,this._$AN=void 0,this.element=t,this.name=n,this._$AM=s,this.options=r,o.length>2||o[0]!==""||o[1]!==""?(this._$AH=Array(o.length-1).fill(new String),this.strings=o):this._$AH=Xe}_$AI(t,n=this,o,s){let r=this.strings,i=!1;if(r===void 0)t=ss(this,t,n,0),i=!Vr(t)||t!==this._$AH&&t!==$t,i&&(this._$AH=t);else{let a=t,l,c;for(t=r[0],l=0;l<r.length-1;l++)c=ss(this,a[o+l],n,l),c===$t&&(c=this._$AH[l]),i||=!Vr(c)||c!==this._$AH[l],c===Xe?t=Xe:t!==Xe&&(t+=(c??"")+r[l+1]),this._$AH[l]=c}i&&!s&&this.j(t)}j(t){t===Xe?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}},ia=class extends rs{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===Xe?void 0:t}},aa=class extends rs{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==Xe)}},la=class extends rs{constructor(t,n,o,s,r){super(t,n,o,s,r),this.type=5}_$AI(t,n=this){if((t=ss(this,t,n,0)??Xe)===$t)return;let o=this._$AH,s=t===Xe&&o!==Xe||t.capture!==o.capture||t.once!==o.once||t.passive!==o.passive,r=t!==Xe&&(o===Xe||s);s&&this.element.removeEventListener(this.name,this,o),r&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}},ca=class{constructor(t,n,o){this.element=t,this.type=6,this._$AN=void 0,this._$AM=n,this.options=o}get _$AU(){return this._$AM._$AU}_$AI(t){ss(this,t)}},Pu={M:Ql,P:ao,A:ec,C:1,L:_u,R:ra,D:Au,V:ss,I:js,H:rs,N:aa,U:la,B:ia,F:ca},S1=Jl.litHtmlPolyfillSupport;S1?.(Wr,js),(Jl.litHtmlVersions??=[]).push("3.3.3");var Iu=(e,t,n)=>{let o=n?.renderBefore??t,s=o._$litPart$;if(s===void 0){let r=n?.renderBefore??null;o._$litPart$=s=new js(t.insertBefore(jr(),r),r,void 0,n??{})}return s._$AI(e),s};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var oc=globalThis,$o=class extends io{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){let n=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=Iu(n,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return $t}};$o._$litElement$=!0,$o.finalized=!0,oc.litElementHydrateSupport?.({LitElement:$o});var C1=oc.litElementPolyfillSupport;C1?.({LitElement:$o});(oc.litElementVersions??=[]).push("4.2.2");/**
 * @license
 * Copyright 2022 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var zu=Ee`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function E1(e,t){return{top:Math.round(e.getBoundingClientRect().top-t.getBoundingClientRect().top),left:Math.round(e.getBoundingClientRect().left-t.getBoundingClientRect().left)}}function is(e,t,n="vertical",o="smooth"){let s=E1(e,t),r=s.top+t.scrollTop,i=s.left+t.scrollLeft,a=t.scrollLeft,l=t.scrollLeft+t.offsetWidth,c=t.scrollTop,p=t.scrollTop+t.offsetHeight;(n==="horizontal"||n==="both")&&(i<a?t.scrollTo({left:i,behavior:o}):i+e.clientWidth>l&&t.scrollTo({left:i-t.offsetWidth+e.clientWidth,behavior:o})),(n==="vertical"||n==="both")&&(r<c?t.scrollTo({top:r,behavior:o}):r+e.clientHeight>p&&t.scrollTo({top:r-t.offsetHeight+e.clientHeight,behavior:o}))}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function $e(e,t){let n={waitUntilFirstUpdate:!1,...t};return(o,s)=>{let{update:r}=o,i=Array.isArray(e)?e:[e];o.update=function(a){i.forEach(l=>{let c=l;if(a.has(c)){let p=a.get(c),d=this[c];p!==d&&(!n.waitUntilFirstUpdate||this.hasUpdated)&&this[s](p,d)}}),r.call(this,a)}}}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var $1=Object.defineProperty,L1=Object.getOwnPropertyDescriptor,Nu=e=>{throw TypeError(e)},x=(e,t,n,o)=>{for(var s=o>1?void 0:o?L1(t,n):t,r=e.length-1,i;r>=0;r--)(i=e[r])&&(s=(o?i(t,n,s):i(s))||s);return o&&s&&$1(t,n,s),s},Fu=(e,t,n)=>t.has(e)||Nu("Cannot "+n),Bu=(e,t,n)=>(Fu(e,t,"read from private field"),n?n.call(e):t.get(e)),Du=(e,t,n)=>t.has(e)?Nu("Cannot add the same private member more than once"):t instanceof WeakSet?t.add(e):t.set(e,n),Hu=(e,t,n,o)=>(Fu(e,t,"write to private field"),o?o.call(e,n):t.set(e,n),n);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var He=e=>(t,n)=>{n!==void 0?n.addInitializer(()=>{customElements.define(e,t)}):customElements.define(e,t)};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var A1={attribute:!0,type:String,converter:Dr,reflect:!1,hasChanged:oa},M1=(e=A1,t,n)=>{let{kind:o,metadata:s}=n,r=globalThis.litPropertyMetadata.get(s);if(r===void 0&&globalThis.litPropertyMetadata.set(s,r=new Map),o==="setter"&&((e=Object.create(e)).wrapped=!0),r.set(n.name,e),o==="accessor"){let{name:i}=n;return{set(a){let l=t.get.call(this);t.set.call(this,a),this.requestUpdate(i,l,e,!0,a)},init(a){return a!==void 0&&this.C(i,void 0,e,a),a}}}if(o==="setter"){let{name:i}=n;return function(a){let l=this[i];t.call(this,a),this.requestUpdate(i,l,e,!0,a)}}throw Error("Unsupported decorator location: "+o)};function $(e){return(t,n)=>typeof n=="object"?M1(e,t,n):((o,s,r)=>{let i=s.hasOwnProperty(r);return s.constructor.createProperty(r,o),i?Object.getOwnPropertyDescriptor(s,r):void 0})(e,t,n)}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function rt(e){return $({...e,state:!0,attribute:!1})}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 *//**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var as=(e,t,n)=>(n.configurable=!0,n.enumerable=!0,Reflect.decorate&&typeof t!="object"&&Object.defineProperty(e,t,n),n);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function Se(e,t){return(n,o,s)=>{let r=i=>i.renderRoot?.querySelector(e)??null;if(t){let{get:i,set:a}=typeof o=="object"?n:s??(()=>{let l=Symbol();return{get(){return this[l]},set(c){this[l]=c}}})();return as(n,o,{get(){let l=i.call(this);return l===void 0&&(l=r(this),(l!==null||this.hasUpdated)&&a.call(this,l)),l}})}return as(n,o,{get(){return r(this)}})}}/**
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
 *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var T1=Ee`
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
`,O1=/;\s+$/;function R1(e){return e.replace(/[A-Z]/g,t=>`-${t.toLowerCase()}`)}function ju(e){let{property:t,value:n,element:o}=e;if(n){let s=o.getAttribute("style")||"";s&&(s.match(O1)||(s+=";"),s+=" ");let r=`${t}: ${n}`;return s.includes(r)?void 0:`${s}${r};`}return null}var da,Ke=class extends $o{constructor(){super(),Du(this,da,!1),this.initialReflectedProperties=new Map,this.didSSR=!!this.shadowRoot,this.customStates={set:(t,n)=>{if(this.internals?.states)try{n?this.internals.states.add(t):this.internals.states.delete(t)}catch(o){if(String(o).includes("must start with '--'"))console.error("Your browser implements an outdated version of CustomStateSet. Consider using a polyfill");else throw o}},has:t=>{if(!this.internals?.states)return!1;try{return this.internals.states.has(t)}catch{return!1}}};try{this.internals=this.attachInternals()}catch{console.error("Element internals are not supported in your browser. Consider using a polyfill")}this.customStates.set("wa-defined",!0);let e=this.constructor;for(let[t,n]of e.elementProperties)n.default==="inherit"&&n.initial!==void 0&&typeof t=="string"&&this.customStates.set(`initial-${t}-${n.initial}`,!0)}static get styles(){let e=Array.isArray(this.css)?this.css:this.css?[this.css]:[];return[T1,...e]}connectedCallback(){super.connectedCallback(),this.didSSR||this.shadowRoot?.prepend(document.createComment(` Web Awesome: https://webawesome.com/docs/components/${this.localName.replace("wa-","")} `)),this.didSSR&&this.updateComplete.then(()=>{this.shadowRoot?.prepend(document.createComment(` Web Awesome: https://webawesome.com/docs/components/${this.localName.replace("wa-","")} `))})}attributeChangedCallback(e,t,n){Bu(this,da)||(this.constructor.elementProperties.forEach((o,s)=>{o.reflect&&this[s]!=null&&this.initialReflectedProperties.set(s,this[s])}),Hu(this,da,!0)),super.attributeChangedCallback(e,t,n)}willUpdate(e){super.willUpdate(e),this.initialReflectedProperties.forEach((t,n)=>{e.has(n)&&this[n]==null&&(this[n]=t)})}firstUpdated(e){super.firstUpdated(e),this.didSSR&&this.shadowRoot?.querySelectorAll("slot").forEach(t=>{t.dispatchEvent(new Event("slotchange",{bubbles:!0,composed:!1,cancelable:!1}))})}update(e){try{super.update(e)}catch(t){if(this.didSSR&&!this.hasUpdated){let n=new Event("lit-hydration-error",{bubbles:!0,composed:!0,cancelable:!1});n.error=t,this.dispatchEvent(n)}throw t}}setStyle(e,t){if(!this.style){let n=ju({property:R1(e),value:t,element:this});n&&this.setAttribute("style",n);return}this.style[e]=t}setStyleProperty(e,t){if(!this.style){let n=ju({property:e,value:t,element:this});n&&this.setAttribute("style",n);return}this.style.setProperty(e,t)}relayNativeEvent(e,t){e.stopImmediatePropagation(),this.dispatchEvent(new e.constructor(e.type,{...e,...t}))}};da=new WeakMap;x([$()],Ke.prototype,"dir",2);x([$()],Ke.prototype,"lang",2);x([$({type:Boolean,reflect:!0,attribute:"did-ssr"})],Ke.prototype,"didSSR",2);var sc=new Set,Vs=new Map,lo,rc="ltr",ic="en",Vu=typeof MutationObserver<"u"&&typeof document<"u"&&typeof document.documentElement<"u";if(Vu){let e=new MutationObserver(Wu);rc=document.documentElement.dir||"ltr",ic=document.documentElement.lang||navigator.language,e.observe(document.documentElement,{attributes:!0,attributeFilter:["dir","lang"]})}function Ur(...e){e.map(t=>{let n=t.$code.toLowerCase();Vs.has(n)?Vs.set(n,Object.assign(Object.assign({},Vs.get(n)),t)):Vs.set(n,t),lo||(lo=t)}),Wu()}function Wu(){Vu&&(rc=document.documentElement.dir||"ltr",ic=document.documentElement.lang||navigator.language),[...sc.keys()].map(e=>{typeof e.requestUpdate=="function"&&e.requestUpdate()})}var pa=class{constructor(t){this.host=t,this.host.addController(this)}hostConnected(){sc.add(this.host)}hostDisconnected(){sc.delete(this.host)}dir(){return`${this.host.dir||rc}`.toLowerCase()}lang(){let t=`${this.host.lang||ic}`.toLowerCase().replace(/_/g,"-");try{return new Intl.Locale(t),t}catch{return lo?lo.$code.toLowerCase():"en"}}getTranslationData(t){var n,o;let s;try{s=new Intl.Locale(t.replace(/_/g,"-"))}catch{return{locale:void 0,language:"",region:"",primary:void 0,secondary:void 0}}let r=s.language.toLowerCase(),i=(o=(n=s.region)===null||n===void 0?void 0:n.toLowerCase())!==null&&o!==void 0?o:"",a=Vs.get(`${r}-${i}`),l=Vs.get(r);return{locale:s,language:r,region:i,primary:a,secondary:l}}exists(t,n){var o;let{primary:s,secondary:r}=this.getTranslationData((o=n.lang)!==null&&o!==void 0?o:this.lang());return n=Object.assign({includeFallback:!1},n),!!(s&&s[t]||r&&r[t]||n.includeFallback&&lo&&lo[t])}term(t,...n){let{primary:o,secondary:s}=this.getTranslationData(this.lang()),r;if(o&&o[t])r=o[t];else if(s&&s[t])r=s[t];else if(lo&&lo[t])r=lo[t];else return console.error(`No translation found for: ${String(t)}`),String(t);return typeof r=="function"?r(...n):r}date(t,n){return t=new Date(t),new Intl.DateTimeFormat(this.lang(),n).format(t)}number(t,n){return t=Number(t),isNaN(t)?"":new Intl.NumberFormat(this.lang(),n).format(t)}relativeTime(t,n,o){return new Intl.RelativeTimeFormat(this.lang(),o).format(t,n)}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Uu={$code:"en",$name:"English",$dir:"ltr",alignCenter:"Align center",alignEnd:"Align end",alignJustify:"Justify",alignment:"Alignment",alignStart:"Align start",allTagsRemoved:"All tags removed",alternativeText:"Alternative text",am:"AM",apply:"Apply",autosizeColumn:"Autosize column",blockquote:"Blockquote",bold:"Bold",bulletList:"Bulleted list",caption:"Caption",captions:"Captions",carousel:"Carousel",cell:"Cell",chooseDate:"Choose date",chooseDecade:"Choose decade",chooseMonth:"Choose month",chooseTime:"Choose time",chooseYear:"Choose year",clearEntry:"Clear entry",clearFilter:"Clear filter",clearFormatting:"Clear formatting",clearSort:"Clear sort",close:"Close",closeCalendar:"Close calendar",closeTimeInput:"Close time picker",code:"Code",codeBlock:"Code block",collapseRow:"Collapse row",colorBlue:"Blue",colorGray:"Gray",colorGreen:"Green",colorOrange:"Orange",colorPink:"Pink",colorPurple:"Purple",colorRed:"Red",colorYellow:"Yellow",column:"Column",columnMenu:"Column options",columnMovedToPosition:(e,t,n)=>`${e} moved to position ${t} of ${n}`,columns:"Columns",compactPageXOfY:(e,t)=>`${e} of ${t}`,completed:"Completed",copied:"Copied",copy:"Copy",createOption:e=>`Create "${e}"`,currentlyPlaying:"currently playing",currentValue:"Current value",date:"Date",datePickerKeyboardHelp:"Use arrow keys to change values; press Alt+Down Arrow to open the calendar.",day:"Day",dayPeriod:"AM/PM",decrement:"Decrement",deleteColumn:"Delete column",deleteRow:"Delete row",deleteTable:"Delete table",deselectAllRows:"Deselect all rows",disabled:"Disabled",dropFileHere:"Drop file here or click to browse",dropFilesHere:"Drop files here or click to browse",editEmbed:"Edit embed",editImage:"Edit image",editLink:"Edit link",embed:"Embed",embedPlaceholder:"Paste a URL or embed code",embedRemoved:"Embed removed",embedUrl:"Embed URL",empty:"Empty",endDate:"End date",enterAtLeastNumCharacters:e=>`Enter at least ${e} characters`,enterFullscreen:"Enter fullscreen",enterUpToNumCharacters:e=>`Enter up to ${e} characters`,error:"Error",exitFullscreen:"Exit fullscreen",expandRow:"Expand row",filterByColumn:e=>`Filter by ${e}`,filterFrom:"From",filterMax:"Max",filterMin:"Min",filterTo:"To",firstPage:"First page",formatMenu:"More formatting",formatting:"Formatting",goToSlide:(e,t)=>`Go to slide ${e} of ${t}`,heading:"Heading",headingLevel:e=>`Heading ${e}`,hideColumn:"Hide column",hidePassword:"Hide password",highlight:"Highlight",highlightColor:"Highlight color",horizontalRule:"Horizontal rule",hour:"Hour",image:"Image",imageRemoved:"Image removed",imageUrl:"Image URL",incompleteDate:"Enter a valid date.",increment:"Increment",indent:"Indent",inlineWithText:"In line with text",insertColumnAfter:"Insert column after",insertColumnBefore:"Insert column before",insertEmbed:"Insert embed",insertImage:"Insert image",insertLink:"Insert link",insertRowAbove:"Insert row above",insertRowBelow:"Insert row below",insertTable:"Insert table",insertTableOfSize:(e,t)=>`Insert ${e} by ${t} table`,italic:"Italic",jumpBackwardX:e=>`Jump back ${e} pages`,jumpForwardX:e=>`Jump forward ${e} pages`,keyAlt:"Alt",keyCtrl:"Ctrl",keyShift:"Shift",lastPage:"Last page",lightbox:"Lightbox",link:"Link",linkRemoved:"Link removed",linkUrl:"Link URL",lists:"Lists",loading:"Loading",locked:"Locked",mediaLoadError:"Unable to load media",mergeCells:"Merge cells",minute:"Minute",month:"Month",moreOptions:"More Options",moveColumnAfter:"Move column after",moveColumnBefore:"Move column before",moveRowDown:"Move row down",moveRowUp:"Move row up",mute:"Mute",nextDecade:"Next decade",nextMonth:"Next month",nextPage:"Next page",nextSlide:"Next slide",nextVideo:"Next Video",nextYear:"Next year",noColor:"No color",noData:"No data",noOptions:"No options",noResults:"No matching results",noSuggestions:"No suggestions",notCompleted:"Not completed",now:"Now",numCharacters:e=>e===1?"1 character":`${e} characters`,numCharactersRemaining:e=>e===1?"1 character remaining":`${e} characters remaining`,numOptionsAvailable:e=>e===0?"No options available":e===1?"1 option available":`${e} options available`,numOptionsSelected:e=>e===0?"No options selected":e===1?"1 option selected":`${e} options selected`,numRowsCopied:e=>e===1?"1 row copied":`${e} rows copied`,numRowsSelected:e=>e===1?"1 row selected":`${e} rows selected`,openInNewTab:"Open in new tab",openLink:"Open link",optionPosition:(e,t,n)=>`${e}, ${t} of ${n}`,optionsLoadError:"Options could not be loaded",orderedList:"Numbered list",outdent:"Outdent",pageXOfY:(e,t)=>`Page ${e} of ${t}`,pagination:"Pagination",paragraph:"Paragraph",pasteAsPlainText:"Paste as plain text",pause:"Pause",pauseAnimation:"Pause animation",pictureInPicture:"Picture in picture",pinLeft:"Pin left",pinRight:"Pin right",play:"Play",playAnimation:"Play animation",playbackSpeed:"Playback speed",playlist:"Playlist",pm:"PM",previousDecade:"Previous decade",previousMonth:"Previous month",previousPage:"Previous page",previousSlide:"Previous slide",previousVideo:"Previous video",previousYear:"Previous year",progress:"Progress",rangeTooLong:e=>e===1?"Select a range no longer than 1 day":`Select a range no longer than ${e} days`,rangeTooShort:e=>e===1?"Select a range at least 1 day long":`Select a range at least ${e} days long`,readonly:"Read-only",redo:"Redo",remove:"Remove",removeLink:"Remove link",resetColumns:"Reset columns",resize:"Resize",resizeColumn:"Resize column",row:"Row",rowsAndColumns:(e,t)=>`${e} rows, ${t} columns`,rowsPerPage:"Rows per page",scrollableRegion:"Scrollable region",scrollToEnd:"Scroll to end",scrollToStart:"Scroll to start",search:"Search",second:"Second",seek:"Seek",seekProgress:(e,t)=>`${e} of ${t}`,selectAColorFromTheScreen:"Select a color from the screen",selectAllRows:"Select all rows",selectCell:"Select cell",selected:"Selected",selectedDateLabel:e=>`Selected: ${e}`,selectedRangeLabel:e=>`Selected range: ${e}`,selectGroup:"Select group",selectionCleared:"Selection cleared",selectRow:"Select row",selectTable:"Select table",showingNofMRows:(e,t)=>`Showing ${e} of ${t} rows`,showingXtoYofZ:(e,t,n)=>`${e}\u2013${t} of ${n}`,showPassword:"Show password",slideNum:e=>`Slide ${e}`,sortAscending:"Sort ascending",sortColumn:"Sort column",sortDescending:"Sort descending",splitCell:"Split cell",startDate:"Start date",steps:"Steps",stepXOfY:(e,t)=>`Step ${e} of ${t}`,strikethrough:"Strikethrough",subscript:"Subscript",suggestions:"Suggestions",suggestionsAvailable:e=>e===1?"1 suggestion available":`${e} suggestions available`,suggestionsLoadError:"Suggestions could not be loaded",superscript:"Superscript",tableInserted:"Table inserted",tableOptions:"Table options",tableSize:"Table size",tagAdded:e=>`${e} added`,tagAlreadyAdded:e=>`${e} is already added`,tagInputKeyboardHelp:"Press Backspace or Delete to remove this tag.",tagRemoved:e=>`${e} removed`,textColor:"Text color",textStyle:"Text style",time:"Time",timeInputKeyboardHelp:"Use arrow keys to change values; press Alt+Down Arrow to open the time picker.",title:"Title",today:"Today",toggleColorFormat:"Toggle color format",toggleHeaderColumn:"Header column",toggleHeaderRow:"Header row",tooFewTags:e=>e===1?"Add at least 1 tag":`Add at least ${e} tags`,tooManyTags:e=>e===1?"Add no more than 1 tag":`Add no more than ${e} tags`,underline:"Underline",undo:"Undo",unmute:"Unmute",unpin:"Unpin",unpinColumn:"Unpin column",url:"URL",videoPlayer:"Video player",volume:"Volume",wrapTextEnd:"Image at end, text wraps",wrapTextStart:"Image at start, text wraps",year:"Year",zoomIn:"Zoom in",zoomOut:"Zoom out"};Ur(Uu);var Gu=Uu;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var mt=class extends pa{lang(){return this.host.didSSR&&!this.host.hasUpdated?this.host.lang||"en":super.lang()}};Ur(Gu);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var ln={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},Lo=e=>(...t)=>({_$litDirective$:e,values:t}),Un=class{constructor(t){}get _$AU(){return this._$AM._$AU}_$AT(t,n,o){this._$Ct=t,this._$AM=n,this._$Ci=o}_$AS(t,n){return this.update(t,n)}update(t,n){return this.render(...n)}};/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var qe=Lo(class extends Un{constructor(e){if(super(e),e.type!==ln.ATTRIBUTE||e.name!=="class"||e.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(e){return" "+Object.keys(e).filter(t=>e[t]).join(" ")+" "}update(e,[t]){if(this.st===void 0){this.st=new Set,e.strings!==void 0&&(this.nt=new Set(e.strings.join(" ").split(/\s/).filter(o=>o!=="")));for(let o in t)t[o]&&!this.nt?.has(o)&&this.st.add(o);return this.render(t)}let n=e.element.classList;for(let o of this.st)o in t||(n.remove(o),this.st.delete(o));for(let o in t){let s=!!t[o];s===this.st.has(o)||this.nt?.has(o)||(s?(n.add(o),this.st.add(o)):(n.remove(o),this.st.delete(o)))}return $t}});/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var nn=class extends Ke{constructor(){super(...arguments),this.tabs=[],this.focusableTabs=[],this.panels=[],this.localize=new mt(this),this.hasScrollControls=!1,this.active="",this.placement="top",this.activation="auto",this.withoutScrollControls=!1}connectedCallback(){super.connectedCallback(),!!1&&(this.resizeObserver=new ResizeObserver(()=>{this.updateScrollControls()}),this.mutationObserver=new MutationObserver(e=>{e.some(n=>!["aria-labelledby","aria-controls"].includes(n.attributeName))&&setTimeout(()=>this.setAriaLabels());let t=e.filter(n=>n.target.closest("wa-tab-group")===this);if(t.some(n=>n.attributeName==="disabled"))this.syncTabsAndPanels();else if(t.some(n=>n.attributeName==="active")){let o=t.filter(s=>s.attributeName==="active"&&s.target.tagName.toLowerCase()==="wa-tab").map(s=>s.target).find(s=>s.active);o&&o.closest("wa-tab-group")===this&&this.setActiveTab(o)}}),this.updateComplete.then(()=>{this.syncTabsAndPanels(),this.mutationObserver.observe(this,{attributes:!0,childList:!0,subtree:!0}),this.resizeObserver.observe(this.nav);let e=this.getActiveTab()??this.tabs[0];this.active&&(e=this.tabs.find(n=>n.panel===this.active)??e),e&&this.setActiveTab(e,{emitEvents:!1,scroll:!1}),new IntersectionObserver((n,o)=>{n[0].intersectionRatio>0&&(this.activeTab&&["top","bottom"].includes(this.placement)&&is(this.activeTab,this.nav,"horizontal","auto"),o.unobserve(n[0].target))}).observe(this.tabGroup)}))}disconnectedCallback(){super.disconnectedCallback(),this.mutationObserver?.disconnect(),this.nav&&this.resizeObserver?.unobserve(this.nav)}getAllTabs(){return[...this.shadowRoot.querySelector('slot[name="nav"]').assignedElements()].filter(t=>t.tagName.toLowerCase()==="wa-tab")}getAllPanels(){return[...this.defaultSlot.assignedElements()].filter(e=>e.tagName.toLowerCase()==="wa-tab-panel")}getActiveTab(){return this.tabs.find(e=>e.active)}handleClick(e){let n=e.target.closest("wa-tab");n?.closest("wa-tab-group")===this&&n!==null&&this.setActiveTab(n,{scrollBehavior:"smooth"})}handleKeyDown(e){let n=e.target.closest("wa-tab");if(n?.closest("wa-tab-group")===this){if(["Enter"," "].includes(e.key)){n!==null&&(this.setActiveTab(n,{scrollBehavior:"smooth"}),e.preventDefault());return}if(["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Home","End"].includes(e.key)){let s=this.tabs.find(a=>a.matches(":focus")),r=this.localize.dir()==="rtl",i=null;if(s?.tagName.toLowerCase()==="wa-tab"){if(e.key==="Home")i=this.focusableTabs[0];else if(e.key==="End")i=this.focusableTabs[this.focusableTabs.length-1];else if(["top","bottom"].includes(this.placement)&&e.key===(r?"ArrowRight":"ArrowLeft")||["start","end"].includes(this.placement)&&e.key==="ArrowUp"){let a=this.tabs.findIndex(l=>l===s);i=this.findNextFocusableTab(a,"backward")}else if(["top","bottom"].includes(this.placement)&&e.key===(r?"ArrowLeft":"ArrowRight")||["start","end"].includes(this.placement)&&e.key==="ArrowDown"){let a=this.tabs.findIndex(l=>l===s);i=this.findNextFocusableTab(a,"forward")}if(!i)return;i.tabIndex=0,i.focus({preventScroll:!0}),this.activation==="auto"?this.setActiveTab(i,{scrollBehavior:"smooth"}):this.tabs.forEach(a=>{a.tabIndex=a===i?0:-1}),["top","bottom"].includes(this.placement)&&is(i,this.nav,"horizontal"),e.preventDefault()}}}}findNextFocusableTab(e,t){let n=null,o=t==="forward"?1:-1,s=e+o;for(;e<this.tabs.length;){if(n=this.tabs[s]||null,n===null){t==="forward"?n=this.focusableTabs[0]:n=this.focusableTabs[this.focusableTabs.length-1];break}if(!n.disabled)break;s+=o}return n}handleScrollToStart(){this.nav.scroll({left:this.localize.dir()==="rtl"?this.nav.scrollLeft+this.nav.clientWidth:this.nav.scrollLeft-this.nav.clientWidth,behavior:"smooth"})}handleScrollToEnd(){this.nav.scroll({left:this.localize.dir()==="rtl"?this.nav.scrollLeft-this.nav.clientWidth:this.nav.scrollLeft+this.nav.clientWidth,behavior:"smooth"})}setActiveTab(e,t){if(t={emitEvents:!0,scrollBehavior:"auto",scroll:!0,...t},e.closest("wa-tab-group")===this&&e!==this.activeTab&&!e.disabled){let n=this.activeTab;this.active=e.panel,this.activeTab=e,this.tabs.forEach(o=>{o.active=o===this.activeTab,o.tabIndex=o===this.activeTab?0:-1}),this.panels.forEach(o=>o.active=o.name===this.activeTab?.panel),["top","bottom"].includes(this.placement)&&!t.scroll&&is(this.activeTab,this.nav,"horizontal",t.scrollBehavior),t.emitEvents&&(n&&this.dispatchEvent(new mu({name:n.panel})),this.dispatchEvent(new fu({name:this.activeTab.panel})))}}setAriaLabels(){this.tabs.forEach(e=>{let t=this.panels.find(n=>n.name===e.panel);t&&(e.setAttribute("aria-controls",t.getAttribute("id")),t.setAttribute("aria-labelledby",e.getAttribute("id")))})}syncTabsAndPanels(){this.tabs=this.getAllTabs(),this.focusableTabs=this.tabs.filter(e=>!e.disabled),this.panels=this.getAllPanels(),this.setAriaLabels(),this.updateComplete.then(()=>this.updateScrollControls())}updateActiveTab(){let e=this.tabs.find(t=>t.panel===this.active);e&&this.setActiveTab(e,{scrollBehavior:"smooth"})}updateScrollControls(){this.withoutScrollControls?this.hasScrollControls=!1:this.hasScrollControls=["top","bottom"].includes(this.placement)&&this.nav.scrollWidth>this.nav.clientWidth+1}render(){let e=this.hasUpdated?this.localize.dir()==="rtl":this.dir==="rtl";return me`
      <div
        part="base tab-group"
        class=${qe({"tab-group":!0,"tab-group-top":this.placement==="top","tab-group-bottom":this.placement==="bottom","tab-group-start":this.placement==="start","tab-group-end":this.placement==="end","tab-group-has-scroll-controls":this.hasScrollControls})}
        @click=${this.handleClick}
        @keydown=${this.handleKeyDown}
      >
        <div class="nav-container" part="nav">
          ${this.hasScrollControls?me`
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

          ${this.hasScrollControls?me`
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
    `}};nn.css=zu;x([Se(".tab-group")],nn.prototype,"tabGroup",2);x([Se(".body slot")],nn.prototype,"defaultSlot",2);x([Se(".nav")],nn.prototype,"nav",2);x([rt()],nn.prototype,"hasScrollControls",2);x([$({reflect:!0})],nn.prototype,"active",2);x([$()],nn.prototype,"placement",2);x([$()],nn.prototype,"activation",2);x([$({attribute:"without-scroll-controls",type:Boolean})],nn.prototype,"withoutScrollControls",2);x([$e("active")],nn.prototype,"updateActiveTab",1);x([$e("withoutScrollControls",{waitUntilFirstUpdate:!0})],nn.prototype,"updateScrollControls",1);nn=x([He("wa-tab-group")],nn);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Zu=Ee`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var _1=0,Ao=class extends Ke{constructor(){super(...arguments),this.attrId=++_1,this.componentId=`wa-tab-panel-${this.attrId}`,this.name="",this.active=!1,this.role="tabpanel"}connectedCallback(){super.connectedCallback(),this.id=(this.id||"").length>0?this.id:this.componentId}handleActiveChange(){this.setAttribute("aria-hidden",this.active?"false":"true")}render(){return me`
      <div
        part="base tab-panel"
        class=${qe({"tab-panel":!0,"tab-panel-active":this.active})}
      >
        <slot></slot>
      </div>
    `}};Ao.css=Zu;x([$({reflect:!0})],Ao.prototype,"name",2);x([$({type:Boolean,reflect:!0})],Ao.prototype,"active",2);x([$({reflect:!0})],Ao.prototype,"role",2);x([$e("active")],Ao.prototype,"handleActiveChange",1);Ao=x([He("wa-tab-panel")],Ao);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Xu=Ee`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var P1=0,cn=class extends Ke{constructor(){super(...arguments),this.attrId=++P1,this.componentId=`wa-tab-${this.attrId}`,this.panel="",this.active=!1,this.disabled=!1,this.tabIndex=0,this.slot="nav",this.role="tab"}handleActiveChange(){this.setAttribute("aria-selected",this.active?"true":"false")}handleDisabledChange(){this.setAttribute("aria-disabled",this.disabled?"true":"false"),this.disabled&&!this.active?this.tabIndex=-1:this.tabIndex=0}render(){return this.id=this.id?.length>0?this.id:this.componentId,me`
      <div
        part="base tab"
        class=${qe({tab:!0,"tab-active":this.active})}
      >
        <slot></slot>
      </div>
    `}};cn.css=Xu;x([Se(".tab")],cn.prototype,"tab",2);x([$({reflect:!0})],cn.prototype,"panel",2);x([$({type:Boolean,reflect:!0})],cn.prototype,"active",2);x([$({type:Boolean,reflect:!0})],cn.prototype,"disabled",2);x([$({type:Number,reflect:!0})],cn.prototype,"tabIndex",2);x([$({reflect:!0})],cn.prototype,"slot",2);x([$({reflect:!0})],cn.prototype,"role",2);x([$e("active")],cn.prototype,"handleActiveChange",1);x([$e("disabled")],cn.prototype,"handleDisabledChange",1);cn=x([He("wa-tab")],cn);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ua=()=>({checkValidity(e){let t=e.input,n={message:"",isValid:!0,invalidKeys:[]};if(!t)return n;let o=!0;if("checkValidity"in t&&(o=t.checkValidity()),o)return n;if(n.isValid=!1,"validationMessage"in t&&(n.message=t.validationMessage),!("validity"in t))return n.invalidKeys.push("customError"),n;for(let s in t.validity){if(s==="valid")continue;let r=s;t.validity[r]&&n.invalidKeys.push(r)}return n}});/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ha=class extends Event{constructor(){super("wa-invalid",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var I1=()=>({observedAttributes:["custom-error"],checkValidity(e){let t={message:"",isValid:!0,invalidKeys:[]};return e.customError&&(t.message=e.customError,t.isValid=!1,t.invalidKeys=["customError"]),t}}),wt=class extends Ke{constructor(){super(),this.name=null,this.disabled=!1,this.required=!1,this.assumeInteractionOn=["input"],this.validators=[],this.valueHasChanged=!1,this.hasInteracted=!1,this.customError=null,this.emittedEvents=[],this.emitInvalid=e=>{e.target===this&&(this.hasInteracted=!0,this.dispatchEvent(new ha))},this.handleInteraction=e=>{let t=this.emittedEvents;t.includes(e.type)||t.push(e.type),t.length===this.assumeInteractionOn?.length&&(this.hasInteracted=!0)},"addEventListener"in this&&this.addEventListener("invalid",this.emitInvalid)}static get validators(){return[I1()]}static get observedAttributes(){let e=new Set(super.observedAttributes||[]);for(let t of this.validators)if(t.observedAttributes)for(let n of t.observedAttributes)e.add(n);return[...e]}connectedCallback(){super.connectedCallback(),this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>{this.updateValidity()}):this.updateValidity(),this.assumeInteractionOn.forEach(e=>{this.addEventListener?.(e,this.handleInteraction)})}firstUpdated(...e){super.firstUpdated(...e),this.updateValidity()}willUpdate(e){if(!!1&&e.has("customError")&&(this.customError||(this.customError=null),this.setCustomValidity(this.customError||"")),e.has("value")||e.has("disabled")||e.has("defaultValue")){let t=this.value;this.updateFormValue(t)}e.has("disabled")&&(this.customStates.set("disabled",this.disabled),(this.hasAttribute("disabled")||!!1&&!this.matches(":disabled"))&&this.toggleAttribute("disabled",this.disabled)),super.willUpdate(e),this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>this.updateValidity()):this.updateValidity()}updateFormValue(e){if(Array.isArray(e)){if(this.name){let t=new FormData;for(let n of e)t.append(this.name,n);this.setValue(t,t)}}else this.setValue(e,e)}get labels(){return this.internals.labels}getForm(){return this.internals.form}set form(e){e?this.setAttribute("form",e):this.removeAttribute("form")}get form(){return this.internals.form}get validity(){return this.internals.validity}get willValidate(){return this.internals.willValidate}get validationMessage(){return this.internals.validationMessage}checkValidity(){return this.updateValidity(),this.internals.checkValidity()}reportValidity(){return this.updateValidity(),this.hasInteracted=!0,this.internals.reportValidity()}get validationTarget(){return this.input||void 0}setValidity(...e){let t=e[0],n=e[1],o=e[2];o||(o=this.validationTarget),this.internals.setValidity(t,n,o||void 0),this.requestUpdate("validity"),this.setCustomStates()}setCustomStates(){let e=!!this.required,t=this.internals.validity.valid,n=this.hasInteracted;this.customStates.set("required",e),this.customStates.set("optional",!e),this.customStates.set("invalid",!t),this.customStates.set("valid",t),this.customStates.set("user-invalid",!t&&n),this.customStates.set("user-valid",t&&n)}setCustomValidity(e){if(!e){this.customError=null,this.setValidity({});return}this.customError=e,this.setValidity({customError:!0},e,this.validationTarget)}formResetCallback(){this.resetValidity(),this.hasInteracted=!1,this.valueHasChanged=!1,this.emittedEvents=[],this.updateValidity()}formDisabledCallback(e){this.disabled=e,this.updateValidity()}formStateRestoreCallback(e,t){this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>{this.value=e,t==="restore"&&this.resetValidity(),this.updateValidity()}):(this.value=e,t==="restore"&&this.resetValidity(),this.updateValidity())}setValue(...e){let[t,n]=e;this.internals.setFormValue(t,n)}get allValidators(){let e=this.constructor.validators||[],t=this.validators||[];return[...e,...t]}resetValidity(){this.setCustomValidity(""),this.setValidity({})}updateValidity(){if(this.disabled||this.hasAttribute("disabled")||!this.willValidate){this.resetValidity();return}let e=this.allValidators;if(!e?.length)return;let t={customError:!!this.customError},n=this.validationTarget||this.input||void 0,o="";for(let s of e){let{isValid:r,message:i,invalidKeys:a}=s.checkValidity(this);r||(o||(o=i),a?.length>=0&&a.forEach(l=>t[l]=!0))}o||(o=this.validationMessage),this.setValidity(t,o,n)}};wt.formAssociated=!0;x([$({reflect:!0})],wt.prototype,"name",2);x([$({type:Boolean})],wt.prototype,"disabled",2);x([$({state:!0,attribute:!1})],wt.prototype,"valueHasChanged",2);x([$({state:!0,attribute:!1})],wt.prototype,"hasInteracted",2);x([$({attribute:"custom-error",reflect:!0})],wt.prototype,"customError",2);x([$({attribute:!1,state:!0,type:Object})],wt.prototype,"validity",1);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ku={small:"s",medium:"m",large:"l"},qu=new Set;function Gn(e,t){t in Ku&&!qu.has(`${e}:${t}`)&&(qu.add(`${e}:${t}`),console.warn(`[${e}] size="${t}" is deprecated. Use size="${Ku[t]}" instead. The long-form value will be removed in the next major version.`))}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Mo=class{constructor(e,...t){this.slotNames=[],this.handleSlotChange=n=>{let o=n.target;(this.slotNames.includes("[default]")&&!o.name||o.name&&this.slotNames.includes(o.name))&&this.host.requestUpdate()},(this.host=e).addController(this),this.slotNames=t}hasDefaultSlot(){return this.host.childNodes?[...this.host.childNodes].some(e=>{if(e.nodeType===Node.TEXT_NODE&&e.textContent.trim()!=="")return!0;if(e.nodeType===Node.ELEMENT_NODE){let t=e;if(t.tagName.toLowerCase()==="wa-visually-hidden")return!1;if(!t.hasAttribute("slot"))return!0}return!1}):!1}hasNamedSlot(e){return this.host.querySelector?.(`:scope > [slot="${e}"]`)!==null}test(e,t){return t&&this.host.didSSR&&!this.host.hasUpdated?!!this.host[t]:e==="[default]"?this.hasDefaultSlot():this.hasNamedSlot(e)}hostConnected(){let e=this.host.shadowRoot;e&&"addEventListener"in e&&e.addEventListener("slotchange",this.handleSlotChange)}hostDisconnected(){let e=this.host.shadowRoot;e&&"removeEventListener"in e&&e.removeEventListener("slotchange",this.handleSlotChange)}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Zn=Ee`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Yu=Ee`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ma=Ee`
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
 */var Gt=e=>e??Xe;/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Qu=Symbol.for(""),z1=e=>{if(e?.r===Qu)return e?._$litStatic$};var ac=(e,...t)=>({_$litStatic$:t.reduce((n,o,s)=>n+(r=>{if(r._$litStatic$!==void 0)return r._$litStatic$;throw Error(`Value passed to 'literal' function must be a 'literal' result: ${r}. Use 'unsafeStatic' to pass non-literal values, but
            take care to ensure page security.`)})(o)+e[s+1],e[0]),r:Qu}),Ju=new Map,lc=e=>(t,...n)=>{let o=n.length,s,r,i=[],a=[],l,c=0,p=!1;for(;c<o;){for(l=t[c];c<o&&(r=n[c],(s=z1(r))!==void 0);)l+=s+t[++c],p=!0;c!==o&&a.push(r),i.push(l),c++}if(c===o&&i.push(t[o]),p){let d=i.join("$$lit$$");(t=Ju.get(d))===void 0&&(i.raw=i,Ju.set(d,t=i)),n=a}return e(t,...n)},fa=lc(me),u6=lc(Tu),h6=lc(Ou);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Te=class extends wt{constructor(){super(...arguments),this.assumeInteractionOn=["click"],this.hasSlotController=new Mo(this,"[default]","start","end"),this.localize=new mt(this),this.invalid=!1,this.isIconButton=!1,this.title="",this.variant="neutral",this.appearance="accent",this.size="m",this.withCaret=!1,this.withStart=!1,this.withEnd=!1,this.disabled=!1,this.loading=!1,this.pill=!1,this.type="button"}static get validators(){return[...super.validators,ua()]}handleSizeChange(){Gn(this.localName,this.size)}constructLightDOMButton(){let e=document.createElement("button");for(let t of this.attributes)t.name!=="style"&&e.setAttribute(t.name,t.value);return e.type=this.type,e.style.position="absolute !important",e.style.width="0 !important",e.style.height="0 !important",e.style.clipPath="inset(50%) !important",e.style.overflow="hidden !important",e.style.whiteSpace="nowrap !important",this.name&&(e.name=this.name),e.value=this.value||"",e}handleClick(e){if(this.disabled||this.loading){e.preventDefault(),e.stopImmediatePropagation();return}if(this.type!=="submit"&&this.type!=="reset"||!this.getForm())return;let n=!1,o=()=>{if(n||(n=!0,window.removeEventListener("click",s),e.defaultPrevented))return;let r=this.constructLightDOMButton();this.parentElement?.append(r),r.click(),r.remove()},s=r=>{r===e&&o()};window.addEventListener("click",s),setTimeout(o)}handleInvalid(){this.dispatchEvent(new ha)}handleLabelSlotChange(){let e=this.labelSlot.assignedNodes({flatten:!0}),t=!1,n=!1,o=!1,s=!1;[...e].forEach(r=>{if(r.nodeType===Node.ELEMENT_NODE){let i=r;i.localName==="wa-icon"?(n=!0,t||(t=i.label!==void 0)):s=!0}else r.nodeType===Node.TEXT_NODE&&(r.textContent?.trim()||"").length>0&&(o=!0)}),this.isIconButton=n&&!o&&!s,this.customStates.set("icon-button",this.isIconButton),this.isIconButton&&!t&&console.warn('Icon buttons must have a label for screen readers. Add <wa-icon label="..."> to remove this warning.',this)}isButton(){return!this.href}isLink(){return!!this.href}handleDisabledChange(){this.customStates.set("disabled",this.disabled),this.updateValidity()}handleHrefChange(){this.customStates.set("link",this.isLink())}handleLoadingChange(){this.customStates.set("loading",this.loading)}setValue(...e){}click(){this.button.click()}focus(e){this.button.focus(e)}blur(){this.button.blur()}render(){let e=this.isLink(),t=e?ac`a`:ac`button`;return fa`
      <${t}
        part="base button"
        class=${qe({button:!0,caret:this.withCaret,disabled:this.disabled,loading:this.loading,rtl:this.localize.dir()==="rtl","has-label":this.hasSlotController.test("[default]"),"has-start":this.hasSlotController.test("start","withStart"),"has-end":this.hasSlotController.test("end","withEnd"),"is-icon-button":this.isIconButton})}
        ?disabled=${Gt(e?void 0:this.disabled)}
        type=${Gt(e?void 0:this.type)}
        title=${this.title}
        name=${Gt(e?void 0:this.name)}
        value=${Gt(e?void 0:this.value)}
        href=${Gt(e?this.href:void 0)}
        target=${Gt(e?this.target:void 0)}
        download=${Gt(e?this.download:void 0)}
        rel=${Gt(e&&this.rel?this.rel:void 0)}
        role=${Gt(e?void 0:"button")}
        aria-disabled=${Gt(e&&this.disabled?"true":void 0)}
        aria-busy=${this.loading?"true":"false"}
        tabindex=${this.disabled?"-1":"0"}
        @invalid=${this.isButton()?this.handleInvalid:null}
        @click=${this.handleClick}
      >
        <slot name="start" part="start" class="start"></slot>
        <slot part="label" class="label" @slotchange=${this.handleLabelSlotChange}></slot>
        <slot name="end" part="end" class="end"></slot>
        ${this.withCaret?fa`
                <wa-icon part="caret" class="caret" library="system" name="chevron-down" variant="solid"></wa-icon>
              `:""}
        ${this.loading?fa`<wa-spinner part="spinner"></wa-spinner>`:""}
      </${t}>
    `}};Te.shadowRootOptions={...wt.shadowRootOptions,delegatesFocus:!0};Te.css=[Yu,ma,Zn];x([Se(".button")],Te.prototype,"button",2);x([Se("slot:not([name])")],Te.prototype,"labelSlot",2);x([rt()],Te.prototype,"invalid",2);x([rt()],Te.prototype,"isIconButton",2);x([$()],Te.prototype,"title",2);x([$({reflect:!0})],Te.prototype,"variant",2);x([$({reflect:!0})],Te.prototype,"appearance",2);x([$({reflect:!0})],Te.prototype,"size",2);x([$e("size")],Te.prototype,"handleSizeChange",1);x([$({attribute:"with-caret",type:Boolean,reflect:!0})],Te.prototype,"withCaret",2);x([$({attribute:"with-start",type:Boolean})],Te.prototype,"withStart",2);x([$({attribute:"with-end",type:Boolean})],Te.prototype,"withEnd",2);x([$({type:Boolean})],Te.prototype,"disabled",2);x([$({type:Boolean,reflect:!0})],Te.prototype,"loading",2);x([$({type:Boolean,reflect:!0})],Te.prototype,"pill",2);x([$()],Te.prototype,"type",2);x([$({reflect:!0})],Te.prototype,"name",2);x([$({reflect:!0})],Te.prototype,"value",2);x([$({reflect:!0})],Te.prototype,"href",2);x([$()],Te.prototype,"target",2);x([$()],Te.prototype,"rel",2);x([$()],Te.prototype,"download",2);x([$({attribute:"formaction"})],Te.prototype,"formAction",2);x([$({attribute:"formenctype"})],Te.prototype,"formEnctype",2);x([$({attribute:"formmethod"})],Te.prototype,"formMethod",2);x([$({attribute:"formnovalidate",type:Boolean})],Te.prototype,"formNoValidate",2);x([$({attribute:"formtarget"})],Te.prototype,"formTarget",2);x([$e("disabled",{waitUntilFirstUpdate:!0})],Te.prototype,"handleDisabledChange",1);x([$e("href")],Te.prototype,"handleHrefChange",1);x([$e("loading",{waitUntilFirstUpdate:!0})],Te.prototype,"handleLoadingChange",1);Te=x([He("wa-button")],Te);Te.disableWarning?.("change-in-update");/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var eh=Ee`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var cc=class extends Ke{constructor(){super(...arguments),this.localize=new mt(this)}render(){return me`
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
    `}};cc.css=eh;cc=x([He("wa-spinner")],cc);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var th=class extends Event{constructor(){super("wa-error",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var nh=class extends Event{constructor(){super("wa-load",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var oh=Ee`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var dc="",pc="";function To(){return dc||(dc=document.querySelector("[data-fa-family]")?.getAttribute("data-fa-family")||"classic"),dc}function Gr(){return pc||(pc=document.querySelector("[data-fa-variant]")?.getAttribute("data-fa-variant")||"solid"),pc}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var N1="",uc="";function sh(){return N1.replace(/\/$/,"")}function F1(e){uc=e}function rh(){if(!uc){let e=document.querySelector("[data-fa-kit-code]");e&&F1(e.getAttribute("data-fa-kit-code")||"")}return uc}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ih="7.3.0";function hc(e,t,n){let o="solid";return t==="chisel"&&(o="chisel-regular"),t==="etch"&&(o="etch-solid"),t==="graphite"&&(o="graphite-thin"),t==="jelly"&&(o="jelly-regular",n==="duo-regular"&&(o="jelly-duo-regular"),n==="fill-regular"&&(o="jelly-fill-regular")),t==="jelly-duo"&&(o="jelly-duo-regular"),t==="jelly-fill"&&(o="jelly-fill-regular"),t==="notdog"&&(n==="solid"&&(o="notdog-solid"),n==="duo-solid"&&(o="notdog-duo-solid")),t==="notdog-duo"&&(o="notdog-duo-solid"),t==="slab"&&((n==="solid"||n==="regular")&&(o="slab-regular"),n==="press-regular"&&(o="slab-press-regular")),t==="slab-press"&&(o="slab-press-regular"),t==="slab-duo"&&(o="slab-duo-regular"),t==="slab-press-duo"&&(o="slab-press-duo-regular"),t==="thumbprint"&&(o="thumbprint-light"),t==="utility"&&(o="utility-semibold"),t==="utility-duo"&&(o="utility-duo-semibold"),t==="utility-fill"&&(o="utility-fill-semibold"),t==="whiteboard"&&(o="whiteboard-semibold"),t==="mosaic"&&(o="mosaic-solid"),t==="pixel"&&(o="pixel-regular"),t==="vellum"&&(o="vellum-solid"),t==="classic"&&(n==="thin"&&(o="thin"),n==="light"&&(o="light"),n==="regular"&&(o="regular"),n==="solid"&&(o="solid")),t==="duotone"&&(n==="thin"&&(o="duotone-thin"),n==="light"&&(o="duotone-light"),n==="regular"&&(o="duotone-regular"),n==="solid"&&(o="duotone")),t==="sharp"&&(n==="thin"&&(o="sharp-thin"),n==="light"&&(o="sharp-light"),n==="regular"&&(o="sharp-regular"),n==="solid"&&(o="sharp-solid")),t==="sharp-duotone"&&(n==="thin"&&(o="sharp-duotone-thin"),n==="light"&&(o="sharp-duotone-light"),n==="regular"&&(o="sharp-duotone-regular"),n==="solid"&&(o="sharp-duotone-solid")),t==="brands"&&(o="brands"),o}function B1(e,t,n){let o=hc(e,t,n),s=sh();if(s)return`${s}/${o}/${e}.svg`;let r=rh();return r.length>0?`https://ka-p.fontawesome.com/releases/v${ih}/svgs/${o}/${e}.svg?token=${encodeURIComponent(r)}`:`https://ka-f.fontawesome.com/releases/v${ih}/svgs/${o}/${e}.svg`}var D1={name:"default",resolver:(e,t,n)=>B1(e,t||To(),n||Gr()),mutator:(e,t)=>{if(e.hasAttribute("fill")||e.setAttribute("fill","currentColor"),t&&!e.hasAttribute("data-duotone-initialized")){let n=t.family||To(),{variant:o}=t;if(n==="duotone"||n==="sharp-duotone"||n==="notdog-duo"||n==="notdog"&&o==="duo-solid"||n==="jelly-duo"||n==="jelly"&&o==="duo-regular"||n==="utility-duo"||n==="slab-duo"||n==="slab-press-duo"||n==="thumbprint"){let s=[...e.querySelectorAll("path")],r=s.find(a=>!a.hasAttribute("opacity")),i=s.find(a=>a.hasAttribute("opacity"));if(!r||!i)return;if(r.setAttribute("data-duotone-primary",""),i.setAttribute("data-duotone-secondary",""),t.swapOpacity&&r&&i){let a=i.getAttribute("opacity")||"0.4";r.style.setProperty("--path-opacity",a),i.style.setProperty("--path-opacity","1")}e.setAttribute("data-duotone-initialized","")}}}},ah=D1;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var lh={};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function H1(e){return`data:image/svg+xml,${encodeURIComponent(e)}`}var Zr={solid:{"align-center":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M352 64c0-17.7-14.3-32-32-32L128 32c-17.7 0-32 14.3-32 32s14.3 32 32 32l192 0c17.7 0 32-14.3 32-32zm96 128c0-17.7-14.3-32-32-32L32 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32zM0 448c0 17.7 14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 416c-17.7 0-32 14.3-32 32zM352 320c0-17.7-14.3-32-32-32l-192 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l192 0c17.7 0 32-14.3 32-32z"/></svg>',"align-justify":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M448 64c0-17.7-14.3-32-32-32L32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l384 0c17.7 0 32-14.3 32-32zm0 256c0-17.7-14.3-32-32-32L32 288c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32zM0 192c0 17.7 14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 160c-17.7 0-32 14.3-32 32zM448 448c0-17.7-14.3-32-32-32L32 416c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32z"/></svg>',"align-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M288 64c0 17.7-14.3 32-32 32L32 96C14.3 96 0 81.7 0 64S14.3 32 32 32l224 0c17.7 0 32 14.3 32 32zm0 256c0 17.7-14.3 32-32 32L32 352c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32zM0 192c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 224c-17.7 0-32-14.3-32-32zM448 448c0 17.7-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"/></svg>',"align-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M448 64c0 17.7-14.3 32-32 32L192 96c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32zm0 256c0 17.7-14.3 32-32 32l-224 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32zM0 192c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 224c-17.7 0-32-14.3-32-32zM448 448c0 17.7-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"/></svg>',"arrow-down":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M169.4 502.6c12.5 12.5 32.8 12.5 45.3 0l160-160c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L224 402.7 224 32c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 370.7-105.4-105.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l160 160z"/></svg>',"arrow-up":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M214.6 9.4c-12.5-12.5-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L160 109.3 160 480c0 17.7 14.3 32 32 32s32-14.3 32-32l0-370.7 105.4 105.4c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-160-160z"/></svg>',"arrow-up-right-from-square":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M320 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l82.7 0-201.4 201.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L448 109.3 448 192c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160c0-17.7-14.3-32-32-32L320 0zM80 96C35.8 96 0 131.8 0 176L0 432c0 44.2 35.8 80 80 80l256 0c44.2 0 80-35.8 80-80l0-80c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 80c0 8.8-7.2 16-16 16L80 448c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l80 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L80 96z"/></svg>',backward:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M236.3 107.1C247.9 96 265 92.9 279.7 99.2C294.4 105.5 304 120 304 136L304 272.3L476.3 107.2C487.9 96 505 92.9 519.7 99.2C534.4 105.5 544 120 544 136L544 504C544 520 534.4 534.5 519.7 540.8C505 547.1 487.9 544 476.3 532.9L304 367.7L304 504C304 520 294.4 534.5 279.7 540.8C265 547.1 247.9 544 236.3 532.9L44.3 348.9C36.5 341.3 32 330.9 32 320C32 309.1 36.5 298.7 44.3 291.1L236.3 107.1z"/></svg>',"backward-step":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M491 100.8C478.1 93.8 462.3 94.5 450 102.6L192 272.1L192 128C192 110.3 177.7 96 160 96C142.3 96 128 110.3 128 128L128 512C128 529.7 142.3 544 160 544C177.7 544 192 529.7 192 512L192 367.9L450 537.5C462.3 545.6 478 546.3 491 539.3C504 532.3 512 518.8 512 504.1L512 136.1C512 121.4 503.9 107.9 491 100.9z"/></svg>',bars:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2026 Fonticons, Inc. --><path d="M0 96C0 78.3 14.3 64 32 64l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 128C14.3 128 0 113.7 0 96zM0 256c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32zM448 416c0 17.7-14.3 32-32 32L32 448c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"/></svg>',"angles-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M77.3 256 214.7 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256zm192 0L406.7 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L269.3 256z"/></svg>',"angles-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M434.7 256 297.3 118.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l160 160c12.5 12.5 12.5 32.8 0 45.3l-160 160c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L434.7 256zm-192 0L105.3 118.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l160 160c12.5 12.5 12.5 32.8 0 45.3l-160 160c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L242.7 256z"/></svg>',bold:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l32 0 0 320-32 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l224 0c70.7 0 128-57.3 128-128 0-46.5-24.8-87.3-62-109.7 18.7-22.3 30-51 30-82.3 0-70.7-57.3-128-128-128L32 32zM288 160c0 35.3-28.7 64-64 64l-96 0 0-128 96 0c35.3 0 64 28.7 64 64zM128 416l0-128 128 0c35.3 0 64 28.7 64 64s-28.7 64-64 64l-128 0z"/></svg>',check:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M434.8 70.1c14.3 10.4 17.5 30.4 7.1 44.7l-256 352c-5.5 7.6-14 12.3-23.4 13.1s-18.5-2.7-25.1-9.3l-128-128c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l101.5 101.5 234-321.7c10.4-14.3 30.4-17.5 44.7-7.1z"/></svg>',"chevron-down":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M201.4 406.6c12.5 12.5 32.8 12.5 45.3 0l192-192c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L224 338.7 54.6 169.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l192 192z"/></svg>',"chevron-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M9.4 233.4c-12.5 12.5-12.5 32.8 0 45.3l192 192c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256 246.6 86.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-192 192z"/></svg>',"chevron-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M311.1 233.4c12.5 12.5 12.5 32.8 0 45.3l-192 192c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L243.2 256 73.9 86.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l192 192z"/></svg>',circle:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z"/></svg>',"closed-captioning":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M64 192C64 156.7 92.7 128 128 128L512 128C547.3 128 576 156.7 576 192L576 448C576 483.3 547.3 512 512 512L128 512C92.7 512 64 483.3 64 448L64 192zM216 272L248 272C252.4 272 256 275.6 256 280C256 293.3 266.7 304 280 304C293.3 304 304 293.3 304 280C304 249.1 278.9 224 248 224L216 224C185.1 224 160 249.1 160 280L160 360C160 390.9 185.1 416 216 416L248 416C278.9 416 304 390.9 304 360C304 346.7 293.3 336 280 336C266.7 336 256 346.7 256 360C256 364.4 252.4 368 248 368L216 368C211.6 368 208 364.4 208 360L208 280C208 275.6 211.6 272 216 272zM384 280C384 275.6 387.6 272 392 272L424 272C428.4 272 432 275.6 432 280C432 293.3 442.7 304 456 304C469.3 304 480 293.3 480 280C480 249.1 454.9 224 424 224L392 224C361.1 224 336 249.1 336 280L336 360C336 390.9 361.1 416 392 416L424 416C454.9 416 480 390.9 480 360C480 346.7 469.3 336 456 336C442.7 336 432 346.7 432 360C432 364.4 428.4 368 424 368L392 368C387.6 368 384 364.4 384 360L384 280z"/></svg>',"closed-captioning-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M39 39.1C48.4 29.7 63.6 29.7 72.9 39.1L161.8 128L512 128C547.3 128 576 156.7 576 192L576 448C576 473.5 561.1 495.4 539.6 505.8L601 567.1C610.4 576.5 610.4 591.7 601 601C591.6 610.3 576.4 610.4 567.1 601L39 73.1C29.7 63.7 29.7 48.5 39 39.1zM384 350.1L384 279.9C384 275.5 387.6 271.9 392 271.9L424 271.9C428.4 271.9 432 275.5 432 279.9C432 293.2 442.7 303.9 456 303.9C469.3 303.9 480 293.2 480 279.9C480 249 454.9 223.9 424 223.9L392 223.9C361.1 223.9 336 249 336 279.9L336 302.1L384 350.1zM445.5 411.6C465.7 403.2 480 383.2 480 359.9C480 346.6 469.3 335.9 456 335.9C442.7 335.9 432 346.6 432 359.9C432 364.3 428.4 367.9 424 367.9L401.8 367.9L445.5 411.6zM162.3 264.1C160.8 269.1 160 274.5 160 280L160 360C160 390.9 185.1 416 216 416L248 416C266.1 416 282.1 407.5 292.4 394.2L410.2 512L128 512C92.7 512 64 483.3 64 448L64 192C64 184.2 65.4 176.7 68 169.8L162.3 264.1zM256.1 357.9C256 358.6 256 359.3 256 360C256 364.4 252.4 368 248 368L216 368C211.6 368 208 364.4 208 360L208 309.8L256.1 357.9z"/></svg>',code:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M360.8 1.2c-17-4.9-34.7 5-39.6 22l-128 448c-4.9 17 5 34.7 22 39.6s34.7-5 39.6-22l128-448c4.9-17-5-34.7-22-39.6zm64.6 136.1c-12.5 12.5-12.5 32.8 0 45.3l73.4 73.4-73.4 73.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l96-96c12.5-12.5 12.5-32.8 0-45.3l-96-96c-12.5-12.5-32.8-12.5-45.3 0zm-274.7 0c-12.5-12.5-32.8-12.5-45.3 0l-96 96c-12.5 12.5-12.5 32.8 0 45.3l96 96c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256 150.6 182.6c12.5-12.5 12.5-32.8 0-45.3z"/></svg>',compress:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M160 64c0-17.7-14.3-32-32-32S96 46.3 96 64l0 64-64 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l96 0c17.7 0 32-14.3 32-32l0-96zM32 320c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0 0 64c0 17.7 14.3 32 32 32s32-14.3 32-32l0-96c0-17.7-14.3-32-32-32l-96 0zM352 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 96c0 17.7 14.3 32 32 32l96 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-64 0 0-64zM320 320c-17.7 0-32 14.3-32 32l0 96c0 17.7 14.3 32 32 32s32-14.3 32-32l0-64 64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-96 0z"/></svg>',ellipsis:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.3.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M96 320C96 289.1 121.1 264 152 264C182.9 264 208 289.1 208 320C208 350.9 182.9 376 152 376C121.1 376 96 350.9 96 320zM264 320C264 289.1 289.1 264 320 264C350.9 264 376 289.1 376 320C376 350.9 350.9 376 320 376C289.1 376 264 350.9 264 320zM488 264C518.9 264 544 289.1 544 320C544 350.9 518.9 376 488 376C457.1 376 432 350.9 432 320C432 289.1 457.1 264 488 264z"/></svg>',"ellipsis-vertical":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M320 208C289.1 208 264 182.9 264 152C264 121.1 289.1 96 320 96C350.9 96 376 121.1 376 152C376 182.9 350.9 208 320 208zM320 432C350.9 432 376 457.1 376 488C376 518.9 350.9 544 320 544C289.1 544 264 518.9 264 488C264 457.1 289.1 432 320 432zM376 320C376 350.9 350.9 376 320 376C289.1 376 264 350.9 264 320C264 289.1 289.1 264 320 264C350.9 264 376 289.1 376 320z"/></svg>',eraser:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M178.5 416l123 0 65.3-65.3-173.5-173.5-126.7 126.7 112 112zM224 480l-45.5 0c-17 0-33.3-6.7-45.3-18.7L17 345C6.1 334.1 0 319.4 0 304s6.1-30.1 17-41L263 17C273.9 6.1 288.6 0 304 0s30.1 6.1 41 17L527 199c10.9 10.9 17 25.6 17 41s-6.1 30.1-17 41l-135 135 120 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-288 0z"/></svg>',expand:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 96C110.3 96 96 110.3 96 128L96 224C96 241.7 110.3 256 128 256C145.7 256 160 241.7 160 224L160 160L224 160C241.7 160 256 145.7 256 128C256 110.3 241.7 96 224 96L128 96zM160 416C160 398.3 145.7 384 128 384C110.3 384 96 398.3 96 416L96 512C96 529.7 110.3 544 128 544L224 544C241.7 544 256 529.7 256 512C256 494.3 241.7 480 224 480L160 480L160 416zM416 96C398.3 96 384 110.3 384 128C384 145.7 398.3 160 416 160L480 160L480 224C480 241.7 494.3 256 512 256C529.7 256 544 241.7 544 224L544 128C544 110.3 529.7 96 512 96L416 96zM544 416C544 398.3 529.7 384 512 384C494.3 384 480 398.3 480 416L480 480L416 480C398.3 480 384 494.3 384 512C384 529.7 398.3 544 416 544L512 544C529.7 544 544 529.7 544 512L544 416z"/></svg>',eyedropper:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M341.6 29.2l-101.6 101.6-9.4-9.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-9.4-9.4 101.6-101.6c39-39 39-102.2 0-141.1s-102.2-39-141.1 0zM55.4 323.3c-15 15-23.4 35.4-23.4 56.6l0 42.4-26.6 39.9c-8.5 12.7-6.8 29.6 4 40.4s27.7 12.5 40.4 4l39.9-26.6 42.4 0c21.2 0 41.6-8.4 56.6-23.4l109.4-109.4-45.3-45.3-109.4 109.4c-3 3-7.1 4.7-11.3 4.7l-36.1 0 0-36.1c0-4.2 1.7-8.3 4.7-11.3l109.4-109.4-45.3-45.3-109.4 109.4z"/></svg>',"fill-drip":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M309.7 71.6l-64.4 64.4 33.4 33.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0l-33.4-33.4-96.4 96.4c-2.9 2.9-5.1 6.5-6.3 10.3l321.5 0 53.7-53.7c4.9-4.9 7.6-11.5 7.6-18.3s-2.7-13.5-7.6-18.3L346.3 71.6C341.5 66.7 334.9 64 328 64s-13.5 2.7-18.3 7.6zM58.3 232.4l96.4-96.4-49.4-49.4c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0L200 90.7 264.4 26.3C281.3 9.5 304.1 0 328 0s46.7 9.5 63.6 26.3L517.7 152.4C534.5 169.3 544 192.1 544 216s-9.5 46.7-26.3 63.6L311.6 485.7C294.7 502.5 271.9 512 248 512s-46.7-9.5-63.6-26.3L58.3 359.6C41.5 342.7 32 319.9 32 296s9.5-46.7 26.3-63.6zM512 544c-35.3 0-64-28.7-64-64 0-25.2 32.6-79.6 51.2-108.7 6-9.4 19.5-9.4 25.5 0 18.7 29.1 51.2 83.5 51.2 108.7 0 35.3-28.7 64-64 64z"/></svg>',film:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 96C0 60.7 28.7 32 64 32l320 0c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96zM48 368l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0c-8.8 0-16 7.2-16 16zm304-16c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0zM48 240l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0c-8.8 0-16 7.2-16 16zm304-16c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0zM48 112l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16L64 96c-8.8 0-16 7.2-16 16zM352 96c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0z"/></svg>',filter:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 64C19.1 64 7.4 71.8 2.4 83.8S.2 109.5 9.4 118.6L192 301.3 192 416c0 8.5 3.4 16.6 9.4 22.6l64 64c9.2 9.2 22.9 11.9 34.9 6.9S320 492.9 320 480l0-178.7 182.6-182.6c9.2-9.2 11.9-22.9 6.9-34.9S492.9 64 480 64L32 64z"/></svg>',font:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M285.1 50.7C279.9 39.3 268.5 32 256 32s-23.9 7.3-29.1 18.7L59.5 416 48 416c-17.7 0-32 14.3-32 32s14.3 32 32 32l88 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-6.1 0 22-48 208.3 0 22 48-6.1 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l88 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-11.5 0-167.4-365.3zM330.8 304L181.2 304 256 140.8 330.8 304z"/></svg>',forward:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M403.7 107.1C392.1 96 375 92.9 360.3 99.2C345.6 105.5 336 120 336 136L336 272.3L163.7 107.2C152.1 96 135 92.9 120.3 99.2C105.6 105.5 96 120 96 136L96 504C96 520 105.6 534.5 120.3 540.8C135 547.1 152.1 544 163.7 532.9L336 367.7L336 504C336 520 345.6 534.5 360.3 540.8C375 547.1 392.1 544 403.7 532.9L595.7 348.9C603.6 341.4 608 330.9 608 320C608 309.1 603.5 298.7 595.7 291.1L403.7 107.1z"/></svg>',file:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M192 64C156.7 64 128 92.7 128 128L128 512C128 547.3 156.7 576 192 576L448 576C483.3 576 512 547.3 512 512L512 234.5C512 217.5 505.3 201.2 493.3 189.2L386.7 82.7C374.7 70.7 358.5 64 341.5 64L192 64zM453.5 240L360 240C346.7 240 336 229.3 336 216L336 122.5L453.5 240z"/></svg>',"file-audio":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM389.8 307.7C380.7 301.4 368.3 303.6 362 312.7C355.7 321.8 357.9 334.2 367 340.5C390.9 357.2 406.4 384.8 406.4 416C406.4 447.2 390.8 474.9 367 491.5C357.9 497.8 355.7 510.3 362 519.3C368.3 528.3 380.8 530.6 389.8 524.3C423.9 500.5 446.4 460.8 446.4 416C446.4 371.2 424 331.5 389.8 307.7zM208 376C199.2 376 192 383.2 192 392L192 440C192 448.8 199.2 456 208 456L232 456L259.2 490C262.2 493.8 266.8 496 271.7 496L272 496C280.8 496 288 488.8 288 480L288 352C288 343.2 280.8 336 272 336L271.7 336C266.8 336 262.2 338.2 259.2 342L232 376L208 376zM336 448.2C336 458.9 346.5 466.4 354.9 459.8C367.8 449.5 376 433.7 376 416C376 398.3 367.8 382.5 354.9 372.2C346.5 365.5 336 373.1 336 383.8L336 448.3z"/></svg>',"file-code":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM282.2 359.6C290.8 349.5 289.7 334.4 279.6 325.8C269.5 317.2 254.4 318.3 245.8 328.4L197.8 384.4C190.1 393.4 190.1 406.6 197.8 415.6L245.8 471.6C254.4 481.7 269.6 482.8 279.6 474.2C289.6 465.6 290.8 450.4 282.2 440.4L247.6 400L282.2 359.6zM394.2 328.4C385.6 318.3 370.4 317.2 360.4 325.8C350.4 334.4 349.2 349.6 357.8 359.6L392.4 400L357.8 440.4C349.2 450.5 350.3 465.6 360.4 474.2C370.5 482.8 385.6 481.7 394.2 471.6L442.2 415.6C449.9 406.6 449.9 393.4 442.2 384.4L394.2 328.4z"/></svg>',"file-excel":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM292 330.7C284.6 319.7 269.7 316.7 258.7 324C247.7 331.3 244.7 346.3 252 357.3L291.2 416L252 474.7C244.6 485.7 247.6 500.6 258.7 508C269.8 515.4 284.6 512.4 292 501.3L320 459.3L348 501.3C355.4 512.3 370.3 515.3 381.3 508C392.3 500.7 395.3 485.7 388 474.7L348.8 416L388 357.3C395.4 346.3 392.4 331.4 381.3 324C370.2 316.6 355.4 319.6 348 330.7L320 372.7L292 330.7z"/></svg>',"file-image":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM256 320C256 302.3 241.7 288 224 288C206.3 288 192 302.3 192 320C192 337.7 206.3 352 224 352C241.7 352 256 337.7 256 320zM220.6 512L419.4 512C435.2 512 448 499.2 448 483.4C448 476.1 445.2 469 440.1 463.7L343.3 361.9C337.3 355.6 328.9 352 320.1 352L319.8 352C311 352 302.7 355.6 296.6 361.9L199.9 463.7C194.8 469 192 476.1 192 483.4C192 499.2 204.8 512 220.6 512z"/></svg>',"file-pdf":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 64C92.7 64 64 92.7 64 128L64 512C64 547.3 92.7 576 128 576L208 576L208 464C208 428.7 236.7 400 272 400L448 400L448 234.5C448 217.5 441.3 201.2 429.3 189.2L322.7 82.7C310.7 70.7 294.5 64 277.5 64L128 64zM389.5 240L296 240C282.7 240 272 229.3 272 216L272 122.5L389.5 240zM272 444C261 444 252 453 252 464L252 592C252 603 261 612 272 612C283 612 292 603 292 592L292 564L304 564C337.1 564 364 537.1 364 504C364 470.9 337.1 444 304 444L272 444zM304 524L292 524L292 484L304 484C315 484 324 493 324 504C324 515 315 524 304 524zM400 444C389 444 380 453 380 464L380 592C380 603 389 612 400 612L432 612C460.7 612 484 588.7 484 560L484 496C484 467.3 460.7 444 432 444L400 444zM420 572L420 484L432 484C438.6 484 444 489.4 444 496L444 560C444 566.6 438.6 572 432 572L420 572zM508 464L508 592C508 603 517 612 528 612C539 612 548 603 548 592L548 548L576 548C587 548 596 539 596 528C596 517 587 508 576 508L548 508L548 484L576 484C587 484 596 475 596 464C596 453 587 444 576 444L528 444C517 444 508 453 508 464z"/></svg>',"file-powerpoint":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM280 320C266.7 320 256 330.7 256 344L256 488C256 501.3 266.7 512 280 512C293.3 512 304 501.3 304 488L304 464L328 464C367.8 464 400 431.8 400 392C400 352.2 367.8 320 328 320L280 320zM328 416L304 416L304 368L328 368C341.3 368 352 378.7 352 392C352 405.3 341.3 416 328 416z"/></svg>',"file-video":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM208 368L208 464C208 481.7 222.3 496 240 496L336 496C353.7 496 368 481.7 368 464L368 440L403 475C406.2 478.2 410.5 480 415 480C424.4 480 432 472.4 432 463L432 368.9C432 359.5 424.4 351.9 415 351.9C410.5 351.9 406.2 353.7 403 356.9L368 391.9L368 367.9C368 350.2 353.7 335.9 336 335.9L240 335.9C222.3 335.9 208 350.2 208 367.9z"/></svg>',"file-word":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM263.4 338.8C260.5 325.9 247.7 317.7 234.8 320.6C221.9 323.5 213.7 336.3 216.6 349.2L248.6 493.2C250.9 503.7 260 511.4 270.8 512C281.6 512.6 291.4 505.9 294.8 495.6L320 419.9L345.2 495.6C348.6 505.8 358.4 512.5 369.2 512C380 511.5 389.1 503.8 391.4 493.2L423.4 349.2C426.3 336.3 418.1 323.4 405.2 320.6C392.3 317.8 379.4 325.9 376.6 338.8L363.4 398.2L342.8 336.4C339.5 326.6 330.4 320 320 320C309.6 320 300.5 326.6 297.2 336.4L276.6 398.2L263.4 338.8z"/></svg>',"file-zipper":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM192 136C192 149.3 202.7 160 216 160L264 160C277.3 160 288 149.3 288 136C288 122.7 277.3 112 264 112L216 112C202.7 112 192 122.7 192 136zM192 232C192 245.3 202.7 256 216 256L264 256C277.3 256 288 245.3 288 232C288 218.7 277.3 208 264 208L216 208C202.7 208 192 218.7 192 232zM256 304L224 304C206.3 304 192 318.3 192 336L192 384C192 410.5 213.5 432 240 432C266.5 432 288 410.5 288 384L288 336C288 318.3 273.7 304 256 304zM240 368C248.8 368 256 375.2 256 384C256 392.8 248.8 400 240 400C231.2 400 224 392.8 224 384C224 375.2 231.2 368 240 368z"/></svg>',"forward-step":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M21 36.8c12.9-7 28.7-6.3 41 1.8L320 208.1 320 64c0-17.7 14.3-32 32-32s32 14.3 32 32l0 384c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-144.1-258 169.6c-12.3 8.1-28 8.8-41 1.8S0 454.7 0 440L0 72C0 57.3 8.1 43.8 21 36.8z"/></svg>',gauge:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zm320 96c0-26.9-16.5-49.9-40-59.3L280 120c0-13.3-10.7-24-24-24s-24 10.7-24 24l0 172.7c-23.5 9.5-40 32.5-40 59.3 0 35.3 28.7 64 64 64s64-28.7 64-64zM144 176a32 32 0 1 0 0-64 32 32 0 1 0 0 64zm-16 80a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm288 32a32 32 0 1 0 0-64 32 32 0 1 0 0 64zM400 144a32 32 0 1 0 -64 0 32 32 0 1 0 64 0z"/></svg>',gear:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M259.1 73.5C262.1 58.7 275.2 48 290.4 48L350.2 48C365.4 48 378.5 58.7 381.5 73.5L396 143.5C410.1 149.5 423.3 157.2 435.3 166.3L503.1 143.8C517.5 139 533.3 145 540.9 158.2L570.8 210C578.4 223.2 575.7 239.8 564.3 249.9L511 297.3C511.9 304.7 512.3 312.3 512.3 320C512.3 327.7 511.8 335.3 511 342.7L564.4 390.2C575.8 400.3 578.4 417 570.9 430.1L541 481.9C533.4 495 517.6 501.1 503.2 496.3L435.4 473.8C423.3 482.9 410.1 490.5 396.1 496.6L381.7 566.5C378.6 581.4 365.5 592 350.4 592L290.6 592C275.4 592 262.3 581.3 259.3 566.5L244.9 496.6C230.8 490.6 217.7 482.9 205.6 473.8L137.5 496.3C123.1 501.1 107.3 495.1 99.7 481.9L69.8 430.1C62.2 416.9 64.9 400.3 76.3 390.2L129.7 342.7C128.8 335.3 128.4 327.7 128.4 320C128.4 312.3 128.9 304.7 129.7 297.3L76.3 249.8C64.9 239.7 62.3 223 69.8 209.9L99.7 158.1C107.3 144.9 123.1 138.9 137.5 143.7L205.3 166.2C217.4 157.1 230.6 149.5 244.6 143.4L259.1 73.5zM320.3 400C364.5 399.8 400.2 363.9 400 319.7C399.8 275.5 363.9 239.8 319.7 240C275.5 240.2 239.8 276.1 240 320.3C240.2 364.5 276.1 400.2 320.3 400z"/></svg>',"grip-lines":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 288c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 288zm0-128c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 160z"/></svg>',"grip-vertical":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M128 40c0-22.1-17.9-40-40-40L40 0C17.9 0 0 17.9 0 40L0 88c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48zm0 192c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48zM0 424l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40zM320 40c0-22.1-17.9-40-40-40L232 0c-22.1 0-40 17.9-40 40l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48zM192 232l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40zM320 424c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48z"/></svg>',heading:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 64C0 46.3 14.3 32 32 32l96 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-16 0 0 112 224 0 0-112-16 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l96 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-16 0 0 320 16 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-96 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l16 0 0-144-224 0 0 144 16 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-96 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l16 0 0-320-16 0C14.3 96 0 81.7 0 64z"/></svg>',highlighter:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M315 315L473.4 99.9 444.1 70.6 229 229 315 315zm-187 5l0 0 0-71.7c0-15.3 7.2-29.6 19.5-38.6L420.6 8.4C428 2.9 437 0 446.2 0 457.6 0 468.5 4.5 476.6 12.6l54.8 54.8c8.1 8.1 12.6 19 12.6 30.5 0 9.2-2.9 18.2-8.4 25.6L334.4 396.5c-9 12.3-23.4 19.5-38.6 19.5l-71.7 0-25.4 25.4c-12.5 12.5-32.8 12.5-45.3 0l-50.7-50.7c-12.5-12.5-12.5-32.8 0-45.3L128 320zM7 466.3l51.7-51.7 70.6 70.6-19.7 19.7c-4.5 4.5-10.6 7-17 7L24 512c-13.3 0-24-10.7-24-24l0-4.7c0-6.4 2.5-12.5 7-17z"/></svg>',image:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M64 32C28.7 32 0 60.7 0 96L0 416c0 35.3 28.7 64 64 64l320 0c35.3 0 64-28.7 64-64l0-320c0-35.3-28.7-64-64-64L64 32zm64 80a48 48 0 1 1 0 96 48 48 0 1 1 0-96zM272 224c8.4 0 16.1 4.4 20.5 11.5l88 144c4.5 7.4 4.7 16.7 .5 24.3S368.7 416 360 416L88 416c-8.9 0-17.2-5-21.3-12.9s-3.5-17.5 1.6-24.8l56-80c4.5-6.4 11.8-10.2 19.7-10.2s15.2 3.8 19.7 10.2l26.4 37.8 61.4-100.5c4.4-7.1 12.1-11.5 20.5-11.5z"/></svg>',indent:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 64C0 46.3 14.3 32 32 32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 96C14.3 96 0 81.7 0 64zM192 192c0-17.7 14.3-32 32-32l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32zm32 96l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zM0 448c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32zM127.8 268.6L25.8 347.9C15.3 356.1 0 348.6 0 335.3L0 176.7c0-13.3 15.3-20.8 25.8-12.6l101.9 79.3c8.2 6.4 8.2 18.9 0 25.3z"/></svg>',indeterminate:'<svg part="indeterminate-icon" class="icon" viewBox="0 0 16 16"><g stroke="none" stroke-width="1" fill="none" fill-rule="evenodd" stroke-linecap="round"><g stroke="currentColor" stroke-width="2"><g transform="translate(2.285714 6.857143)"><path d="M10.2857143,1.14285714 L1.14285714,1.14285714"/></g></g></g></svg>',italic:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 64c0-17.7 14.3-32 32-32l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-58.7 0-133.3 320 64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l58.7 0 133.3-320-64 0c-17.7 0-32-14.3-32-32z"/></svg>',link:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M419.5 96c-16.6 0-32.7 4.5-46.8 12.7-15.8-16-34.2-29.4-54.5-39.5 28.2-24 64.1-37.2 101.3-37.2 86.4 0 156.5 70 156.5 156.5 0 41.5-16.5 81.3-45.8 110.6l-71.1 71.1c-29.3 29.3-69.1 45.8-110.6 45.8-86.4 0-156.5-70-156.5-156.5 0-1.5 0-3 .1-4.5 .5-17.7 15.2-31.6 32.9-31.1s31.6 15.2 31.1 32.9c0 .9 0 1.8 0 2.6 0 51.1 41.4 92.5 92.5 92.5 24.5 0 48-9.7 65.4-27.1l71.1-71.1c17.3-17.3 27.1-40.9 27.1-65.4 0-51.1-41.4-92.5-92.5-92.5zM275.2 173.3c-1.9-.8-3.8-1.9-5.5-3.1-12.6-6.5-27-10.2-42.1-10.2-24.5 0-48 9.7-65.4 27.1L91.1 258.2c-17.3 17.3-27.1 40.9-27.1 65.4 0 51.1 41.4 92.5 92.5 92.5 16.5 0 32.6-4.4 46.7-12.6 15.8 16 34.2 29.4 54.6 39.5-28.2 23.9-64 37.2-101.3 37.2-86.4 0-156.5-70-156.5-156.5 0-41.5 16.5-81.3 45.8-110.6l71.1-71.1c29.3-29.3 69.1-45.8 110.6-45.8 86.6 0 156.5 70.6 156.5 156.9 0 1.3 0 2.6 0 3.9-.4 17.7-15.1 31.6-32.8 31.2s-31.6-15.1-31.2-32.8c0-.8 0-1.5 0-2.3 0-33.7-18-63.3-44.8-79.6z"/></svg>',"link-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-122-122c4.2-3.4 8.3-7.1 12.1-10.9l71.1-71.1c29.3-29.3 45.8-69.1 45.8-110.6 0-86.4-70-156.5-156.5-156.5-37.3 0-73.1 13.3-101.3 37.2 20.3 10.1 38.7 23.5 54.5 39.5 14.1-8.3 30.2-12.7 46.8-12.7 51.1 0 92.5 41.4 92.5 92.5 0 24.5-9.7 48-27.1 65.4l-71.1 71.1c-3.9 3.9-8.1 7.4-12.6 10.5l-47.5-47.5c16.5-.9 29.7-14.4 30.2-31.1 0-1.3 0-2.6 0-3.9 0-86.3-69.9-156.9-156.5-156.9-19.2 0-37.9 3.5-55.5 10.2L41-24.9zM225.9 160c.6 0 1.1 0 1.7 0 15.1 0 29.5 3.7 42.1 10.2 1.8 1.2 3.6 2.3 5.5 3.1 26.8 16.3 44.8 45.9 44.8 79.6 0 .4 0 .8 0 1.2L225.9 160zM346.2 416L192 261.8c1.2 84.6 69.6 152.9 154.1 154.1zM139.7 209.5l-45.3-45.3-48.6 48.6c-29.3 29.3-45.8 69.1-45.8 110.6 0 86.4 70 156.5 156.5 156.5 37.2 0 73.1-13.3 101.3-37.2-20.3-10.1-38.8-23.5-54.6-39.5-14 8.2-30.1 12.6-46.7 12.6-51.1 0-92.5-41.4-92.5-92.5 0-24.5 9.7-48 27.1-65.4l48.6-48.6z"/></svg>',"list-ol":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 72C0 58.8 10.7 48 24 48l48 0c13.3 0 24 10.7 24 24l0 104 24 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-96 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l24 0 0-80-24 0C10.7 96 0 85.3 0 72zM30.4 301.2C41.8 292.6 55.7 288 70 288l4.9 0c33.7 0 61.1 27.4 61.1 61.1 0 19.6-9.4 37.9-25.2 49.4l-24 17.5 33.2 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-90.7 0C13.1 464 0 450.9 0 434.7 0 425.3 4.5 416.5 12.1 411l70.5-51.3c3.4-2.5 5.4-6.4 5.4-10.6 0-7.2-5.9-13.1-13.1-13.1L70 336c-3.9 0-7.7 1.3-10.8 3.6L38.4 355.2c-10.6 8-25.6 5.8-33.6-4.8S-1 324.8 9.6 316.8l20.8-15.6zM224 64l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zm0 160l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zm0 160l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32z"/></svg>',"list-ul":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 144a48 48 0 1 0 0-96 48 48 0 1 0 0 96zM192 64c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L192 64zm0 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-288 0zm0 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-288 0zM48 464a48 48 0 1 0 0-96 48 48 0 1 0 0 96zM96 256a48 48 0 1 0 -96 0 48 48 0 1 0 96 0z"/></svg>',"magnifying-glass":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM208 352a144 144 0 1 0 0-288 144 144 0 1 0 0 288z"/></svg>',"magnifying-glass-minus":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2026 Fonticons, Inc. --><path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM136 184c-13.3 0-24 10.7-24 24s10.7 24 24 24l144 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-144 0z"/></svg>',"magnifying-glass-plus":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2026 Fonticons, Inc. --><path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM208 112c-13.3 0-24 10.7-24 24l0 48-48 0c-13.3 0-24 10.7-24 24s10.7 24 24 24l48 0 0 48c0 13.3 10.7 24 24 24s24-10.7 24-24l0-48 48 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-48 0 0-48c0-13.3-10.7-24-24-24z"/></svg>',minus:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M0 256c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32z"/></svg>',outdent:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M.4 64c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-384 0C14.8 96 .4 81.7 .4 64zm192 128c0-17.7 14.3-32 32-32l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32zm32 96l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zM.4 448c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-384 0c-17.7 0-32-14.3-32-32zM.7 268.6c-8.2-6.4-8.2-18.9 0-25.3l101.9-79.3c10.5-8.2 25.8-.7 25.8 12.6l0 158.6c0 13.3-15.3 20.8-25.8 12.6L.7 268.6z"/></svg>',palette:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M512 256c0 .9 0 1.8 0 2.7-.4 36.5-33.6 61.3-70.1 61.3L344 320c-26.5 0-48 21.5-48 48 0 3.4 .4 6.7 1 9.9 2.1 10.2 6.5 20 10.8 29.9 6.1 13.8 12.1 27.5 12.1 42 0 31.8-21.6 60.7-53.4 62-3.5 .1-7 .2-10.6 .2-141.4 0-256-114.6-256-256S114.6 0 256 0 512 114.6 512 256zM128 288a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm0-96a32 32 0 1 0 0-64 32 32 0 1 0 0 64zM288 96a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm96 96a32 32 0 1 0 0-64 32 32 0 1 0 0 64z"/></svg>',paragraph:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M160 0L416 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-32 0 0 416c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-416-48 0 0 416c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-160-48 0C71.6 320 0 248.4 0 160S71.6 0 160 0z"/></svg>',paste:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M64 0C28.7 0 0 28.7 0 64L0 384c0 35.3 28.7 64 64 64l112 0 0-224c0-61.9 50.1-112 112-112l64 0 0-48c0-35.3-28.7-64-64-64L64 0zM248 112l-144 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l144 0c13.3 0 24 10.7 24 24s-10.7 24-24 24zm40 48c-35.3 0-64 28.7-64 64l0 224c0 35.3 28.7 64 64 64l160 0c35.3 0 64-28.7 64-64l0-165.5c0-17-6.7-33.3-18.7-45.3l-58.5-58.5c-12-12-28.3-18.7-45.3-18.7L288 160z"/></svg>',pause:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M48 32C21.5 32 0 53.5 0 80L0 432c0 26.5 21.5 48 48 48l64 0c26.5 0 48-21.5 48-48l0-352c0-26.5-21.5-48-48-48L48 32zm224 0c-26.5 0-48 21.5-48 48l0 352c0 26.5 21.5 48 48 48l64 0c26.5 0 48-21.5 48-48l0-352c0-26.5-21.5-48-48-48l-64 0z"/></svg>',"picture-in-picture":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M448 32c35.3 0 64 28.7 64 64l0 112-64 0 0-112-384 0 0 320 144 0 0 64-144 0-6.5-.3c-30.1-3.1-54.1-27-57.1-57.1L0 416 0 96C0 62.9 25.2 35.6 57.5 32.3L64 32 448 32zm16 224c26.5 0 48 21.5 48 48l0 128c0 26.5-21.5 48-48 48l-160 0c-26.5 0-48-21.5-48-48l0-128c0-26.5 21.5-48 48-48l160 0z"/></svg>',play:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M91.2 36.9c-12.4-6.8-27.4-6.5-39.6 .7S32 57.9 32 72l0 368c0 14.1 7.5 27.2 19.6 34.4s27.2 7.5 39.6 .7l336-184c12.8-7 20.8-20.5 20.8-35.1s-8-28.1-20.8-35.1l-336-184z"/></svg>',"play-circle":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zM188.3 147.1c-7.6 4.2-12.3 12.3-12.3 20.9l0 176c0 8.7 4.7 16.7 12.3 20.9s16.8 4.1 24.3-.5l144-88c7.1-4.4 11.5-12.1 11.5-20.5s-4.4-16.1-11.5-20.5l-144-88c-7.4-4.5-16.7-4.7-24.3-.5z"/></svg>',plus:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M352 128C352 110.3 337.7 96 320 96C302.3 96 288 110.3 288 128L288 288L128 288C110.3 288 96 302.3 96 320C96 337.7 110.3 352 128 352L288 352L288 512C288 529.7 302.3 544 320 544C337.7 544 352 529.7 352 512L352 352L512 352C529.7 352 544 337.7 544 320C544 302.3 529.7 288 512 288L352 288L352 128z"/></svg>',"quote-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 216C0 149.7 53.7 96 120 96l8 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-8 0c-30.9 0-56 25.1-56 56l0 8 64 0c35.3 0 64 28.7 64 64l0 64c0 35.3-28.7 64-64 64l-64 0c-35.3 0-64-28.7-64-64L0 216zm256 0c0-66.3 53.7-120 120-120l8 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-8 0c-30.9 0-56 25.1-56 56l0 8 64 0c35.3 0 64 28.7 64 64l0 64c0 35.3-28.7 64-64 64l-64 0c-35.3 0-64-28.7-64-64l0-136z"/></svg>',"rotate-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M24 192l144 0c9.7 0 18.5-5.8 22.2-14.8s1.7-19.3-5.2-26.2l-46.7-46.7c75.3-58.6 184.3-53.3 253.5 15.9 75 75 75 196.5 0 271.5s-196.5 75-271.5 0c-10.2-10.2-19-21.3-26.4-33-9.5-14.9-29.3-19.3-44.2-9.8s-19.3 29.3-9.8 44.2C49.7 408.7 61.4 423.5 75 437 175 537 337 537 437 437S537 175 437 75C342.8-19.3 193.3-24.7 92.7 58.8L41 7C34.1 .2 23.8-1.9 14.8 1.8S0 14.3 0 24L0 168c0 13.3 10.7 24 24 24z"/></svg>',"rotate-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M488 192l-144 0c-9.7 0-18.5-5.8-22.2-14.8s-1.7-19.3 5.2-26.2l46.7-46.7c-75.3-58.6-184.3-53.3-253.5 15.9-75 75-75 196.5 0 271.5s196.5 75 271.5 0c8.2-8.2 15.5-16.9 21.9-26.1 10.1-14.5 30.1-18 44.6-7.9s18 30.1 7.9 44.6c-8.5 12.2-18.2 23.8-29.1 34.7-100 100-262.1 100-362 0S-25 175 75 75c94.3-94.3 243.7-99.6 344.3-16.2L471 7c6.9-6.9 17.2-8.9 26.2-5.2S512 14.3 512 24l0 144c0 13.3-10.7 24-24 24z"/></svg>',star:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M309.5-18.9c-4.1-8-12.4-13.1-21.4-13.1s-17.3 5.1-21.4 13.1L193.1 125.3 33.2 150.7c-8.9 1.4-16.3 7.7-19.1 16.3s-.5 18 5.8 24.4l114.4 114.5-25.2 159.9c-1.4 8.9 2.3 17.9 9.6 23.2s16.9 6.1 25 2L288.1 417.6 432.4 491c8 4.1 17.7 3.3 25-2s11-14.2 9.6-23.2L441.7 305.9 556.1 191.4c6.4-6.4 8.6-15.8 5.8-24.4s-10.1-14.9-19.1-16.3L383 125.3 309.5-18.9z"/></svg>',strikethrough:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M96 157.5C96 88.2 152.2 32 221.5 32L368 32c17.7 0 32 14.3 32 32s-14.3 32-32 32L221.5 96c-34 0-61.5 27.5-61.5 61.5 0 31 23.1 57.2 53.9 61l44.1 5.5 222 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32s14.3-32 32-32l83.1 0C103 204.6 96 181.8 96 157.5zM349.2 336l65.5 0c.9 6.1 1.4 12.2 1.4 18.5 0 69.3-56.2 125.5-125.5 125.5L144 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l146.5 0c34 0 61.5-27.5 61.5-61.5 0-6.4-1-12.7-2.8-18.5z"/></svg>',subscript:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M96 64C78.3 64 64 78.3 64 96s14.3 32 32 32l15.3 0 89.6 128-89.6 128-15.3 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l32 0c10.4 0 20.2-5.1 26.2-13.6L240 311.8 325.8 434.4c6 8.6 15.8 13.6 26.2 13.6l32 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-15.3 0-89.6-128 89.6-128 15.3 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-32 0c-10.4 0-20.2 5.1-26.2 13.6L240 200.2 154.2 77.6C148.2 69.1 138.4 64 128 64L96 64zM544 320c0-11.1-5.7-21.4-15.2-27.2s-21.2-6.4-31.1-1.4l-32 16c-15.8 7.9-22.2 27.1-14.3 42.9 5.6 11.2 16.9 17.7 28.6 17.7l0 80c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l0-128z"/></svg>',superscript:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M544 32c0-11.1-5.7-21.4-15.2-27.2s-21.2-6.4-31.1-1.4l-32 16C449.9 27.3 443.5 46.5 451.4 62.3 457 73.5 468.3 80 480 80l0 80c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l0-128zM96 64C78.3 64 64 78.3 64 96s14.3 32 32 32l15.3 0 89.6 128-89.6 128-15.3 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l32 0c10.4 0 20.2-5.1 26.2-13.6L240 311.8 325.8 434.4c6 8.6 15.8 13.6 26.2 13.6l32 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-15.3 0-89.6-128 89.6-128 15.3 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-32 0c-10.4 0-20.2 5.1-26.2 13.6L240 200.2 154.2 77.6C148.2 69.1 138.4 64 128 64L96 64z"/></svg>',table:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M384 32c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64l-320 0-6.5-.3C25.2 476.4 0 449.1 0 416L0 96C0 60.7 28.7 32 64 32l320 0zM64 320l0 96 128 0 0-96-128 0zm192 0l0 96 128 0 0-96-128 0zM64 256l128 0 0-96-128 0 0 96zm192 0l128 0 0-96-128 0 0 96z"/></svg>',"table-cells":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M384 96l0 64-64 0 0-64 64 0zm0 128l0 64-64 0 0-64 64 0zm0 128l0 64-64 0 0-64 64 0zM256 288l-64 0 0-64 64 0 0 64zm-64 64l64 0 0 64-64 0 0-64zm-64-64l-64 0 0-64 64 0 0 64zM64 352l64 0 0 64-64 0 0-64zm0-192l0-64 64 0 0 64-64 0zm128 0l0-64 64 0 0 64-64 0zM64 32C28.7 32 0 60.7 0 96L0 416c0 35.3 28.7 64 64 64l320 0c35.3 0 64-28.7 64-64l0-320c0-35.3-28.7-64-64-64L64 32z"/></svg>',"table-cells-large":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M384 96l-128 0 0 128 128 0 0-128zm64 128l0 192c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96C0 60.7 28.7 32 64 32l320 0c35.3 0 64 28.7 64 64l0 128zM64 288l0 128 128 0 0-128-128 0zm128-64l0-128-128 0 0 128 128 0zm64 64l0 128 128 0 0-128-128 0z"/></svg>',"table-columns":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 96C0 60.7 28.7 32 64 32l320 0c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96zm64 64l0 256 128 0 0-256-128 0zm320 0l-128 0 0 256 128 0 0-256z"/></svg>',"text-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9L322.7 256.9 368.2 96 471 96 465 120.2c-4.3 17.1 6.1 34.5 23.3 38.8s34.5-6.1 38.8-23.3l11-44.1C545.6 61.3 522.7 32 491.5 32l-319 0c-19.8 0-37.3 12.1-44.5 30.1l-87-87zM180.4 114.5l4.6-18.5 116.7 0-30.8 109-90.5-90.5zM241 310.8L211.3 416 160 416c-17.7 0-32 14.3-32 32s14.3 32 32 32l160 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-42.2 0 15.1-53.3-51.9-51.9z"/></svg>',thumbtack:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 32C32 14.3 46.3 0 64 0L320 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-29.5 0 10.3 134.1c37.1 21.2 65.8 56.4 78.2 99.7l3.8 13.4c2.8 9.7 .8 20-5.2 28.1S362 352 352 352L32 352c-10 0-19.5-4.7-25.5-12.7s-8-18.4-5.2-28.1L5 297.8c12.4-43.3 41-78.5 78.2-99.7L93.5 64 64 64C46.3 64 32 49.7 32 32zM160 400l64 0 0 112c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-112z"/></svg>',trash:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M136.7 5.9L128 32 32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-96 0-8.7-26.1C306.9-7.2 294.7-16 280.9-16L167.1-16c-13.8 0-26 8.8-30.4 21.9zM416 144L32 144 53.1 467.1C54.7 492.4 75.7 512 101 512L347 512c25.3 0 46.3-19.6 47.9-44.9L416 144z"/></svg>',underline:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 32C0 14.3 14.3 0 32 0L96 0c17.7 0 32 14.3 32 32S113.7 64 96 64l0 160c0 53 43 96 96 96s96-43 96-96l0-160c-17.7 0-32-14.3-32-32S270.3 0 288 0l64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l0 160c0 88.4-71.6 160-160 160S32 312.4 32 224L32 64C14.3 64 0 49.7 0 32zM0 480c0-17.7 14.3-32 32-32l320 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 512c-17.7 0-32-14.3-32-32z"/></svg>',"up-down":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M406.6 502.6l96-96c9.2-9.2 11.9-22.9 6.9-34.9S492.9 352 480 352l-64 0 0-320c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 320-64 0c-12.9 0-24.6 7.8-29.6 19.8s-2.2 25.7 6.9 34.9l96 96c12.5 12.5 32.8 12.5 45.3 0zM150.6 9.4c-12.5-12.5-32.8-12.5-45.3 0l-96 96c-9.2 9.2-11.9 22.9-6.9 34.9S19.1 160 32 160l64 0 0 320c0 17.7 14.3 32 32 32s32-14.3 32-32l0-320 64 0c12.9 0 24.6-7.8 29.6-19.8s2.2-25.7-6.9-34.9l-96-96z"/></svg>',upload:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M352 173.3L352 384C352 401.7 337.7 416 320 416C302.3 416 288 401.7 288 384L288 173.3L246.6 214.7C234.1 227.2 213.8 227.2 201.3 214.7C188.8 202.2 188.8 181.9 201.3 169.4L297.3 73.4C309.8 60.9 330.1 60.9 342.6 73.4L438.6 169.4C451.1 181.9 451.1 202.2 438.6 214.7C426.1 227.2 405.8 227.2 393.3 214.7L352 173.3zM320 464C364.2 464 400 428.2 400 384L480 384C515.3 384 544 412.7 544 448L544 480C544 515.3 515.3 544 480 544L160 544C124.7 544 96 515.3 96 480L96 448C96 412.7 124.7 384 160 384L240 384C240 428.2 275.8 464 320 464zM464 488C477.3 488 488 477.3 488 464C488 450.7 477.3 440 464 440C450.7 440 440 450.7 440 464C440 477.3 450.7 488 464 488z"/></svg>',user:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M224 248a120 120 0 1 0 0-240 120 120 0 1 0 0 240zm-29.7 56C95.8 304 16 383.8 16 482.3 16 498.7 29.3 512 45.7 512l356.6 0c16.4 0 29.7-13.3 29.7-29.7 0-98.5-79.8-178.3-178.3-178.3l-59.4 0z"/></svg>',volume:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM441.1 107c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C443.3 170.7 464 210.9 464 256s-20.7 85.3-53.2 111.8c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5c43.2-35.2 70.9-88.9 70.9-149s-27.7-113.8-70.9-149zm-60.5 74.5c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C361.1 227.6 368 241 368 256s-6.9 28.4-17.7 37.3c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5C402.1 312.9 416 286.1 416 256s-13.9-56.9-35.5-74.5z"/></svg>',"volume-low":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM380.6 181.5c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C361.1 227.6 368 241 368 256s-6.9 28.4-17.7 37.3c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5C402.1 312.9 416 286.1 416 256s-13.9-56.9-35.5-74.5z"/></svg>',"volume-xmark":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM367 175c-9.4 9.4-9.4 24.6 0 33.9l47 47-47 47c-9.4 9.4-9.4 24.6 0 33.9s24.6 9.4 33.9 0l47-47 47 47c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-47-47 47-47c9.4-9.4 9.4-24.6 0-33.9s-24.6-9.4-33.9 0l-47 47-47-47c-9.4-9.4-24.6-9.4-33.9 0z"/></svg>',xmark:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M55.1 73.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L147.2 256 9.9 393.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192.5 301.3 329.9 438.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.8 256 375.1 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192.5 210.7 55.1 73.4z"/></svg>'},regular:{calendar:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M216 64C229.3 64 240 74.7 240 88L240 128L400 128L400 88C400 74.7 410.7 64 424 64C437.3 64 448 74.7 448 88L448 128L480 128C515.3 128 544 156.7 544 192L544 480C544 515.3 515.3 544 480 544L160 544C124.7 544 96 515.3 96 480L96 192C96 156.7 124.7 128 160 128L192 128L192 88C192 74.7 202.7 64 216 64zM216 176L160 176C151.2 176 144 183.2 144 192L144 240L496 240L496 192C496 183.2 488.8 176 480 176L216 176zM144 288L144 480C144 488.8 151.2 496 160 496L480 496C488.8 496 496 488.8 496 480L496 288L144 288z"/></svg>',"circle-question":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M464 256a208 208 0 1 0 -416 0 208 208 0 1 0 416 0zM0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zm256-80c-17.7 0-32 14.3-32 32 0 13.3-10.7 24-24 24s-24-10.7-24-24c0-44.2 35.8-80 80-80s80 35.8 80 80c0 47.2-36 67.2-56 74.5l0 3.8c0 13.3-10.7 24-24 24s-24-10.7-24-24l0-8.1c0-20.5 14.8-35.2 30.1-40.2 6.4-2.1 13.2-5.5 18.2-10.3 4.3-4.2 7.7-10 7.7-19.6 0-17.7-14.3-32-32-32zM224 368a32 32 0 1 1 64 0 32 32 0 1 1 -64 0z"/></svg>',"circle-xmark":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M256 48a208 208 0 1 1 0 416 208 208 0 1 1 0-416zm0 464a256 256 0 1 0 0-512 256 256 0 1 0 0 512zM167 167c-9.4 9.4-9.4 24.6 0 33.9l55 55-55 55c-9.4 9.4-9.4 24.6 0 33.9s24.6 9.4 33.9 0l55-55 55 55c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-55-55 55-55c9.4-9.4 9.4-24.6 0-33.9s-24.6-9.4-33.9 0l-55 55-55-55c-9.4-9.4-24.6-9.4-33.9 0z"/></svg>',clock:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M528 320C528 434.9 434.9 528 320 528C205.1 528 112 434.9 112 320C112 205.1 205.1 112 320 112C434.9 112 528 205.1 528 320zM64 320C64 461.4 178.6 576 320 576C461.4 576 576 461.4 576 320C576 178.6 461.4 64 320 64C178.6 64 64 178.6 64 320zM296 184L296 320C296 328 300 335.5 306.7 340L402.7 404C413.7 411.4 428.6 408.4 436 397.3C443.4 386.2 440.4 371.4 429.3 364L344 307.2L344 184C344 170.7 333.3 160 320 160C306.7 160 296 170.7 296 184z"/></svg>',copy:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M384 336l-192 0c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l133.5 0c4.2 0 8.3 1.7 11.3 4.7l58.5 58.5c3 3 4.7 7.1 4.7 11.3L400 320c0 8.8-7.2 16-16 16zM192 384l192 0c35.3 0 64-28.7 64-64l0-197.5c0-17-6.7-33.3-18.7-45.3L370.7 18.7C358.7 6.7 342.5 0 325.5 0L192 0c-35.3 0-64 28.7-64 64l0 256c0 35.3 28.7 64 64 64zM64 128c-35.3 0-64 28.7-64 64L0 448c0 35.3 28.7 64 64 64l192 0c35.3 0 64-28.7 64-64l0-16-48 0 0 16c0 8.8-7.2 16-16 16L64 464c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l16 0 0-48-16 0z"/></svg>',eye:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M288 80C222.8 80 169.2 109.6 128.1 147.7 89.6 183.5 63 226 49.4 256 63 286 89.6 328.5 128.1 364.3 169.2 402.4 222.8 432 288 432s118.8-29.6 159.9-67.7C486.4 328.5 513 286 526.6 256 513 226 486.4 183.5 447.9 147.7 406.8 109.6 353.2 80 288 80zM95.4 112.6C142.5 68.8 207.2 32 288 32s145.5 36.8 192.6 80.6c46.8 43.5 78.1 95.4 93 131.1 3.3 7.9 3.3 16.7 0 24.6-14.9 35.7-46.2 87.7-93 131.1-47.1 43.7-111.8 80.6-192.6 80.6S142.5 443.2 95.4 399.4c-46.8-43.5-78.1-95.4-93-131.1-3.3-7.9-3.3-16.7 0-24.6 14.9-35.7 46.2-87.7 93-131.1zM288 336c44.2 0 80-35.8 80-80 0-29.6-16.1-55.5-40-69.3-1.4 59.7-49.6 107.9-109.3 109.3 13.8 23.9 39.7 40 69.3 40zm-79.6-88.4c2.5 .3 5 .4 7.6 .4 35.3 0 64-28.7 64-64 0-2.6-.2-5.1-.4-7.6-37.4 3.9-67.2 33.7-71.1 71.1zm45.6-115c10.8-3 22.2-4.5 33.9-4.5 8.8 0 17.5 .9 25.8 2.6 .3 .1 .5 .1 .8 .2 57.9 12.2 101.4 63.7 101.4 125.2 0 70.7-57.3 128-128 128-61.6 0-113-43.5-125.2-101.4-1.8-8.6-2.8-17.5-2.8-26.6 0-11 1.4-21.8 4-32 .2-.7 .3-1.3 .5-1.9 11.9-43.4 46.1-77.6 89.5-89.5z"/></svg>',"eye-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-96.4-96.4c2.7-2.4 5.4-4.8 8-7.2 46.8-43.5 78.1-95.4 93-131.1 3.3-7.9 3.3-16.7 0-24.6-14.9-35.7-46.2-87.7-93-131.1-47.1-43.7-111.8-80.6-192.6-80.6-56.8 0-105.6 18.2-146 44.2L41-24.9zM176.9 111.1c32.1-18.9 69.2-31.1 111.1-31.1 65.2 0 118.8 29.6 159.9 67.7 38.5 35.7 65.1 78.3 78.6 108.3-13.6 30-40.2 72.5-78.6 108.3-3.1 2.8-6.2 5.6-9.4 8.4L393.8 328c14-20.5 22.2-45.3 22.2-72 0-70.7-57.3-128-128-128-26.7 0-51.5 8.2-72 22.2l-39.1-39.1zm182 182l-108-108c11.1-5.8 23.7-9.1 37.1-9.1 44.2 0 80 35.8 80 80 0 13.4-3.3 26-9.1 37.1zM103.4 173.2l-34-34c-32.6 36.8-55 75.8-66.9 104.5-3.3 7.9-3.3 16.7 0 24.6 14.9 35.7 46.2 87.7 93 131.1 47.1 43.7 111.8 80.6 192.6 80.6 37.3 0 71.2-7.9 101.5-20.6L352.2 422c-20 6.4-41.4 10-64.2 10-65.2 0-118.8-29.6-159.9-67.7-38.5-35.7-65.1-78.3-78.6-108.3 10.4-23.1 28.6-53.6 54-82.8z"/></svg>',star:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M288.1-32c9 0 17.3 5.1 21.4 13.1L383 125.3 542.9 150.7c8.9 1.4 16.3 7.7 19.1 16.3s.5 18-5.8 24.4L441.7 305.9 467 465.8c1.4 8.9-2.3 17.9-9.6 23.2s-17 6.1-25 2L288.1 417.6 143.8 491c-8 4.1-17.7 3.3-25-2s-11-14.2-9.6-23.2L134.4 305.9 20 191.4c-6.4-6.4-8.6-15.8-5.8-24.4s10.1-14.9 19.1-16.3l159.9-25.4 73.6-144.2c4.1-8 12.4-13.1 21.4-13.1zm0 76.8L230.3 158c-3.5 6.8-10 11.6-17.6 12.8l-125.5 20 89.8 89.9c5.4 5.4 7.9 13.1 6.7 20.7l-19.8 125.5 113.3-57.6c6.8-3.5 14.9-3.5 21.8 0l113.3 57.6-19.8-125.5c-1.2-7.6 1.3-15.3 6.7-20.7l89.8-89.9-125.5-20c-7.6-1.2-14.1-6-17.6-12.8L288.1 44.8z"/></svg>'}},ch=new Map,j1={name:"system",resolver:(e,t="classic",n="solid")=>{let o=a=>{let l=a?.[n]?.[e]??(Zr[n]??Zr.solid)[e]??Zr.regular[e]??Zr.regular["circle-question"];return l?H1(l):""},s=hc(e,To(),Gr()),r=lh[s];if(!r)return o();let i=ch.get(s);return i||(i=r().then(a=>a.default,()=>{}),ch.set(s,i)),i.then(o)},mutator:e=>{e.hasAttribute("fill")||e.setAttribute("fill","currentColor")}},Xr=j1;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ga=[ah,Xr],mc=new Set;function fc(e){mc.add(e)}function gc(e){mc.delete(e)}function Kr(e){return ga.find(t=>t.name===e)}function ba(e,t){dh(e),ga.push({name:e,resolver:t.resolver,mutator:t.mutator,spriteSheet:t.spriteSheet}),mc.forEach(n=>{n.library===e&&n.setIcon()})}function dh(e){ga=ga.filter(t=>t.name!==e)}/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var{I:ux}=Pu;var ph=(e,t)=>t===void 0?e?._$litType$!==void 0:e?._$litType$===t;var uh=e=>e.strings===void 0;var V1={},hh=(e,t=V1)=>e._$AH=t;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var qr=Symbol(),wa=Symbol(),bc,wc=new Map,vt=class extends Ke{constructor(){super(...arguments),this.svg=null,this.autoWidth=!1,this.swapOpacity=!1,this.label="",this.library="default",this.rotate=0,this.resolveIcon=async(e,t)=>{let n;if(t?.spriteSheet){this.hasUpdated||await this.updateComplete,this.svg=me`<svg part="svg">
        <use part="use" href="${e}"></use>
      </svg>`,await this.updateComplete;let o=this.shadowRoot.querySelector("[part='svg']");return typeof t.mutator=="function"&&t.mutator(o,this),this.svg}try{if(n=await fetch(e,{mode:"cors"}),!n.ok)return n.status===410?qr:wa}catch{return wa}try{let o=document.createElement("div");o.innerHTML=await n.text();let s=o.firstElementChild;if(s?.tagName?.toLowerCase()!=="svg")return qr;bc||(bc=new DOMParser);let i=bc.parseFromString(s.outerHTML,"text/html").body.querySelector("svg");return i?(i.part.add("svg"),document.adoptNode(i)):qr}catch{return qr}}}connectedCallback(){super.connectedCallback(),fc(this)}firstUpdated(e){super.firstUpdated(e),this.hasAttribute("rotate")&&this.style.setProperty("--rotate-angle",`${this.rotate}deg`),this.setIcon()}disconnectedCallback(){super.disconnectedCallback(),gc(this)}async getIconSource(){let e=Kr(this.library),t=this.family||To();if(this.name&&e){let n=this.canvas==="auto"||this.autoWidth,o;try{o=await e.resolver(this.name,t,this.variant,n)}catch{o=void 0}return{url:o,fromLibrary:!0}}return{url:this.src,fromLibrary:!1}}handleLabelChange(){typeof this.label=="string"&&this.label.length>0?(this.setAttribute("role","img"),this.setAttribute("aria-label",this.label),this.removeAttribute("aria-hidden")):(this.removeAttribute("role"),this.removeAttribute("aria-label"),this.setAttribute("aria-hidden","true"))}async setIcon(){let{url:e,fromLibrary:t}=await this.getIconSource(),n=t?Kr(this.library):void 0;if(!e){this.svg=null;return}let o=wc.get(e);o||(o=this.resolveIcon(e,n),wc.set(e,o));let s=await o;s===wa&&wc.delete(e);let r=await this.getIconSource();if(e===r.url){if(ph(s)){this.svg=s;return}switch(s){case wa:case qr:this.svg=null,this.dispatchEvent(new th);break;default:this.svg=s.cloneNode(!0),n?.mutator?.(this.svg,this),this.dispatchEvent(new nh)}}}willUpdate(e){return this.style||this.setStyleProperty("--rotate-angle",`${this.rotate}deg`),super.willUpdate(e)}updated(e){super.updated(e);let t=Kr(this.library);this.hasAttribute("rotate")&&this.style.setProperty("--rotate-angle",`${this.rotate}deg`);let n=this.shadowRoot?.querySelector("svg");n&&t?.mutator?.(n,this)}render(){return this.hasUpdated?this.svg:me`<svg part="svg" width="16" height="16" viewBox="0 0 16 16"></svg>`}};vt.css=oh;x([rt()],vt.prototype,"svg",2);x([$({reflect:!0})],vt.prototype,"name",2);x([$({reflect:!0})],vt.prototype,"family",2);x([$({reflect:!0})],vt.prototype,"variant",2);x([$({reflect:!0})],vt.prototype,"canvas",2);x([$({attribute:"auto-width",type:Boolean,reflect:!0})],vt.prototype,"autoWidth",2);x([$({attribute:"swap-opacity",type:Boolean,reflect:!0})],vt.prototype,"swapOpacity",2);x([$()],vt.prototype,"src",2);x([$()],vt.prototype,"label",2);x([$({reflect:!0})],vt.prototype,"library",2);x([$({type:Number,reflect:!0})],vt.prototype,"rotate",2);x([$({type:String,reflect:!0})],vt.prototype,"flip",2);x([$({type:String,reflect:!0})],vt.prototype,"animation",2);x([$e("label")],vt.prototype,"handleLabelChange",1);x([$e(["family","name","library","variant","src","autoWidth","canvas","swapOpacity"],{waitUntilFirstUpdate:!0})],vt.prototype,"setIcon",1);vt=x([He("wa-icon")],vt);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var mh=Ee`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var fh=class extends Event{constructor(){super("wa-clear",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var gh=(e={})=>{let{validationElement:t,validationProperty:n}=e;t||typeof document<"u"&&"createElement"in document&&(t=Object.assign(document.createElement("input"),{required:!0})),n||(n="value");let o={observedAttributes:["required"],message:t?.validationMessage,checkValidity(s){let r={message:"",isValid:!0,invalidKeys:[]};return(s.required??s.hasAttribute("required"))&&!s[n]&&(r.message=typeof o.message=="function"?o.message(s):o.message||"",r.isValid=!1,r.invalidKeys.push("valueMissing")),r}};return o};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ws=Ee`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Us=class extends Event{constructor(){super("wa-show",{bubbles:!0,cancelable:!0,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Gs=class extends Event{constructor(e){super("wa-hide",{bubbles:!0,cancelable:!0,composed:!0}),this.detail=e}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Zs=class extends Event{constructor(){super("wa-after-hide",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Xs=class extends Event{constructor(){super("wa-after-show",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ls=[];function va(e){Ks(e),ls.push(e)}function Ks(e){for(let t=ls.length-1;t>=0;t--)if(ls[t]===e){ls.splice(t,1);break}}function ya(e){return ls.length>0&&ls[ls.length-1]===e}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function co(e,t){return new Promise(n=>{function o(s){s.target===e&&(e.removeEventListener(t,o),n())}e.addEventListener(t,o)})}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */async function vc(e,t,n){return e.animate(t,n).finished.catch(()=>{})}async function qs(e,t){e.getAnimations(),e.classList.add(t),await new Promise(o=>requestAnimationFrame(()=>o()));let n=[];for(let o of e.getAnimations())o instanceof CSSAnimation&&o.effect?.getComputedTiming().endTime!==1/0&&n.push(o.finished);await Promise.allSettled(n),e.classList.remove(t)}function yc(e){return e=e.toString().toLowerCase(),e.indexOf("ms")>-1?parseFloat(e)||0:e.indexOf("s")>-1?(parseFloat(e)||0)*1e3:parseFloat(e)||0}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Yr=class extends Un{constructor(t){if(super(t),this.it=Xe,t.type!==ln.CHILD)throw Error(this.constructor.directiveName+"() can only be used in child bindings")}render(t){if(t===Xe||t==null)return this._t=void 0,this.it=t;if(t===$t)return t;if(typeof t!="string")throw Error(this.constructor.directiveName+"() called with a non-string value");if(t===this.it)return this._t;this.it=t;let n=[t];return n.raw=n,this._t={_$litType$:this.constructor.resultType,strings:n,values:[]}}};Yr.directiveName="unsafeHTML",Yr.resultType=1;var bh=Lo(Yr);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Oe=class extends wt{constructor(){super(...arguments),this.assumeInteractionOn=["blur","input"],this.cachedOptions=null,this.hasSlotController=new Mo(this,"hint","label"),this.localize=new mt(this),this.selectionOrder=new Map,this.typeToSelectString="",this.slotChangePending=!1,this.displayLabel="",this.selectedOptions=[],this.name="",this._defaultValue=null,this.size="m",this.placeholder="",this.multiple=!1,this.maxOptionsVisible=3,this.disabled=!1,this.withClear=!1,this.open=!1,this.appearance="outlined",this.pill=!1,this.label="",this.placement="bottom",this.hint="",this.withLabel=!1,this.withHint=!1,this.required=!1,this.getTag=e=>me`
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
      `,this.handleDocumentFocusIn=e=>{let t=e.composedPath();this&&!t.includes(this)&&this.hide()},this.handleDocumentKeyDown=e=>{let t=e.target,n=t.closest('[part~="clear-button"]')!==null,o=t.closest("wa-button")!==null;if(!(n||o)){if(e.key==="Escape"&&this.open&&ya(this)&&(e.preventDefault(),e.stopPropagation(),this.hide(),this.displayInput.focus({preventScroll:!0})),e.key==="Enter"||e.key===" "&&this.typeToSelectString===""){if(e.preventDefault(),e.stopImmediatePropagation(),!this.open){this.show();return}this.currentOption&&!this.currentOption.disabled&&(this.valueHasChanged=!0,this.hasInteracted=!0,this.multiple?this.toggleOptionSelection(this.currentOption):this.setSelectedOptions(this.currentOption),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.multiple||(this.hide(),this.displayInput.focus({preventScroll:!0})));return}if(["ArrowUp","ArrowDown","Home","End"].includes(e.key)){let s=this.getAllOptions(),r=s.indexOf(this.currentOption),i=Math.max(0,r);if(e.preventDefault(),!this.open&&(this.show(),this.currentOption))return;e.key==="ArrowDown"?(i=r+1,i>s.length-1&&(i=0)):e.key==="ArrowUp"?(i=r-1,i<0&&(i=s.length-1)):e.key==="Home"?i=0:e.key==="End"&&(i=s.length-1),this.setCurrentOption(s[i])}if(e.key?.length===1||e.key==="Backspace"){let s=this.getAllOptions();if(e.metaKey||e.ctrlKey||e.altKey)return;if(!this.open){if(e.key==="Backspace")return;this.show()}e.stopPropagation(),e.preventDefault(),clearTimeout(this.typeToSelectTimeout),this.typeToSelectTimeout=window.setTimeout(()=>this.typeToSelectString="",1e3),e.key==="Backspace"?this.typeToSelectString=this.typeToSelectString.slice(0,-1):this.typeToSelectString+=e.key.toLowerCase();for(let r of s)if(r.label.toLowerCase().startsWith(this.typeToSelectString)){this.setCurrentOption(r);break}}}},this.handleDocumentMouseDown=e=>{let t=e.composedPath();this&&!t.includes(this)&&this.hide()}}static get validators(){let e=[gh({validationElement:Object.assign(document.createElement("select"),{required:!0})})];return[...super.validators,...e]}get validationTarget(){return this.valueInput}set defaultValue(e){this._defaultValue=this.convertDefaultValue(e)}get defaultValue(){return this.convertDefaultValue(this._defaultValue)}rawValuesEqual(e,t){return e==null&&t==null?!0:e==null||t==null||e.length!==t.length?!1:e.every((n,o)=>n===t[o])}convertDefaultValue(e){return!(this.multiple||this.hasAttribute("multiple"))&&Array.isArray(e)&&(e=e[0]),e}set value(e){let t=this.value;e instanceof FormData&&(e=e.getAll(this.name)),e!=null&&!Array.isArray(e)&&(e=[e]);let n=this._value;this._value=e??null,this.rawValuesEqual(n,this._value)||(this.valueHasChanged=!0,this.requestUpdate("value",t))}get value(){let e=this._value??this.defaultValue??null;e!=null&&(e=Array.isArray(e)?e:[e]),this.optionValues=new Set(this.getAllOptions().filter(n=>!n.disabled).map(n=>n.value));let t=e;return e!=null&&(t=e.filter(n=>this.optionValues.has(n)),t=this.multiple?t:t[0],t=t??null),t}handleSizeChange(){Gn(this.localName,this.size)}connectedCallback(){super.connectedCallback(),this.processSlotChange(),this.open=!1}disconnectedCallback(){super.disconnectedCallback(),this.removeOpenListeners(),this.cachedOptions=null}updateDefaultValue(){let t=this.getAllOptions().filter(n=>n.hasAttribute("selected")||n.defaultSelected);if(t.length>0){let n=t.map(o=>o.value);this._defaultValue=this.multiple?n:n[0]}this.hasAttribute("value")&&(this._defaultValue=this.getAttribute("value")||null)}addOpenListeners(){document.addEventListener("focusin",this.handleDocumentFocusIn),document.addEventListener("keydown",this.handleDocumentKeyDown),document.addEventListener("mousedown",this.handleDocumentMouseDown),va(this),this.getRootNode()!==document&&this.getRootNode().addEventListener("focusin",this.handleDocumentFocusIn)}removeOpenListeners(){document.removeEventListener("focusin",this.handleDocumentFocusIn),document.removeEventListener("keydown",this.handleDocumentKeyDown),document.removeEventListener("mousedown",this.handleDocumentMouseDown),Ks(this),this.getRootNode()!==document&&this.getRootNode().removeEventListener("focusin",this.handleDocumentFocusIn)}handleFocus(){this.displayInput.setSelectionRange(0,0)}handleLabelClick(){this.displayInput.focus()}handleComboboxClick(e){e.preventDefault()}handleComboboxMouseDown(e){let n=e.composedPath().some(o=>o instanceof Element&&o.tagName.toLowerCase()==="wa-button");this.disabled||n||(e.preventDefault(),this.displayInput.focus({preventScroll:!0}),this.open=!this.open)}handleComboboxKeyDown(e){e.stopPropagation(),this.handleDocumentKeyDown(e)}handleClearClick(e){e.stopPropagation(),this.hasInteracted=!0,this.valueHasChanged=!0,this.value!==null&&(this.displayLabel="",this.selectionOrder.clear(),this.setSelectedOptions([]),this.displayInput.focus({preventScroll:!0}),this.updateComplete.then(()=>{this.dispatchEvent(new fh),this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}))}handleClearMouseDown(e){e.stopPropagation(),e.preventDefault()}handleOptionClick(e){let n=e.target.closest("wa-option");n&&!n.disabled&&(this.hasInteracted=!0,this.valueHasChanged=!0,this.multiple?this.toggleOptionSelection(n):this.setSelectedOptions(n),this.updateComplete.then(()=>this.displayInput.focus({preventScroll:!0})),this.requestUpdate("value"),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.multiple||(this.hide(),this.displayInput.focus({preventScroll:!0})))}handleDefaultSlotChange(){this.slotChangePending||(this.slotChangePending=!0,queueMicrotask(()=>{this.slotChangePending=!1,this.processSlotChange()}))}processSlotChange(){if(customElements.get("wa-option")||customElements.whenDefined("wa-option").then(()=>this.handleDefaultSlotChange()),this.didSSR&&!this.hasUpdated){this.updateComplete.then(()=>{this.handleDefaultSlotChange()});return}this.cachedOptions=null;let e=this.getAllOptions();this.updateDefaultValue();let t=this.value;if(t==null||!this.valueHasChanged&&!this.hasInteracted){this.selectionChanged();return}Array.isArray(t)||(t=[t]);let n=e.filter(o=>t.includes(o.value));this.setSelectedOptions(n)}handleTagRemove(e,t){if(e.stopPropagation(),this.disabled)return;this.hasInteracted=!0,this.valueHasChanged=!0;let n=t;if(!n){let o=e.target.closest("wa-tag[data-value]");if(o){let s=o.dataset.value;n=this.selectedOptions.find(r=>r.value===s)}}n&&(this.toggleOptionSelection(n,!1),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}))}getAllOptions(){return this.cachedOptions?this.cachedOptions:this?.querySelectorAll?(this.cachedOptions=[...this.querySelectorAll("wa-option")],this.cachedOptions):[]}getFirstOption(){return this.querySelector("wa-option")}setCurrentOption(e){this.getAllOptions().forEach(n=>{n.current=!1,n.tabIndex=-1}),e&&(this.currentOption=e,e.current=!0,e.tabIndex=0,e.focus({preventScroll:!0}),this.open&&!this.listbox.hidden&&is(e,this.listbox,"vertical","auto"))}setSelectedOptions(e){let t=this.getAllOptions(),n=Array.isArray(e)?e:[e];t.forEach(o=>{n.includes(o)||(o.selected=!1)}),n.length&&n.forEach(o=>o.selected=!0),this.selectionChanged()}toggleOptionSelection(e,t){t===!0||t===!1?e.selected=t:e.selected=!e.selected,this.selectionChanged()}selectionChanged(){let t=this.getAllOptions().filter(i=>{if(!this.hasInteracted&&!this.valueHasChanged){let a=this.defaultValue,l=Array.isArray(a)?a:[a];return i.hasAttribute("selected")||i.defaultSelected||i.selected||l?.includes(i.value)}return i.selected}),n=new Set(t.map(i=>i.value));for(let i of this.selectionOrder.keys())n.has(i)||this.selectionOrder.delete(i);let s=(this.selectionOrder.size>0?Math.max(...this.selectionOrder.values()):-1)+1;for(let i of t)this.selectionOrder.has(i.value)||this.selectionOrder.set(i.value,s++);this.selectedOptions=t.sort((i,a)=>{let l=this.selectionOrder.get(i.value)??0,c=this.selectionOrder.get(a.value)??0;return l-c});let r=new Set(this.selectedOptions.map(i=>i.value));if(r.size>0||this._value){let i=this._value;if(this._value==null){let a=this.defaultValue??[];this._value=Array.isArray(a)?a:[a]}this._value=this._value?.filter(a=>!this.optionValues?.has(a))??null,this._value?.unshift(...r),this.requestUpdate("value",i)}if(this.multiple)this.placeholder&&!this.value?.length?this.displayLabel="":this.displayLabel=this.localize.term("numOptionsSelected",this.selectedOptions.length);else{let i=this.selectedOptions[0];this.displayLabel=i?.label??""}this.updateComplete.then(()=>{this.updateValidity()})}get tags(){return this.selectedOptions.map((e,t)=>{if(t<this.maxOptionsVisible||this.maxOptionsVisible<=0){let n=this.getTag(e,t);return n?typeof n=="string"?bh(n):n:null}else if(t===this.maxOptionsVisible)return me`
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
        `;return null})}updated(e){super.updated(e),(e.has("value")||e.has("displayLabel"))&&this.customStates.set("blank",!this.value&&!this.displayLabel)}handleDisabledChange(){this.disabled&&this.open&&(this.open=!1)}handleValueChange(){let e=this.getAllOptions(),t=Array.isArray(this.value)?this.value:[this.value],n=e.filter(o=>t.includes(o.value));this.setSelectedOptions(n),this.updateValidity()}async handleOpenChange(){if(this.open&&!this.disabled){this.setCurrentOption(this.selectedOptions[0]||this.getFirstOption());let e=new Us;if(this.dispatchEvent(e),e.defaultPrevented){this.open=!1;return}this.addOpenListeners(),this.listbox.hidden=!1,this.popup.active=!0,requestAnimationFrame(()=>{this.setCurrentOption(this.currentOption)}),await qs(this.popup.popup,"show"),this.currentOption&&is(this.currentOption,this.listbox,"vertical","auto"),this.dispatchEvent(new Xs)}else{let e=new Gs;if(this.dispatchEvent(e),e.defaultPrevented){this.open=!1;return}this.removeOpenListeners(),await qs(this.popup.popup,"hide"),this.listbox.hidden=!0,this.popup.active=!1,this.dispatchEvent(new Zs)}}async show(){if(this.open||this.disabled){this.open=!1;return}return this.open=!0,co(this,"wa-after-show")}async hide(){if(!this.open||this.disabled){this.open=!1;return}return this.open=!1,co(this,"wa-after-hide")}focus(e){this.displayInput.focus(e)}blur(){this.displayInput.blur()}formResetCallback(){this.selectionOrder.clear(),this.value=this.defaultValue,super.formResetCallback(),this.handleValueChange(),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))})}render(){let e=this.hasSlotController.test("label","withLabel"),t=this.hasSlotController.test("hint","withHint"),n=this.label?!0:!!e,o=this.hint?!0:!!t,s=(this.hasUpdated||!1)&&this.withClear&&!this.disabled&&(this.displayLabel||this.value&&this.value.length>0);return me`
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
              ${this.multiple&&this.hasUpdated?me`<div part="tags" class="tags" @wa-remove=${this.handleTagRemove}>${this.tags}</div>`:""}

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

              ${s?me`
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
    `}};Oe.css=[mh,Ws,Zn];x([Se(".select")],Oe.prototype,"popup",2);x([Se(".combobox")],Oe.prototype,"combobox",2);x([Se(".display-input")],Oe.prototype,"displayInput",2);x([Se(".value-input")],Oe.prototype,"valueInput",2);x([Se(".listbox")],Oe.prototype,"listbox",2);x([rt()],Oe.prototype,"displayLabel",2);x([rt()],Oe.prototype,"currentOption",2);x([rt()],Oe.prototype,"selectedOptions",2);x([$({reflect:!0})],Oe.prototype,"name",2);x([$({attribute:!1})],Oe.prototype,"defaultValue",1);x([$({attribute:"value",reflect:!1})],Oe.prototype,"value",1);x([$({reflect:!0})],Oe.prototype,"size",2);x([$e("size")],Oe.prototype,"handleSizeChange",1);x([$()],Oe.prototype,"placeholder",2);x([$({type:Boolean,reflect:!0})],Oe.prototype,"multiple",2);x([$({attribute:"max-options-visible",type:Number})],Oe.prototype,"maxOptionsVisible",2);x([$({type:Boolean})],Oe.prototype,"disabled",2);x([$({attribute:"with-clear",type:Boolean})],Oe.prototype,"withClear",2);x([$({type:Boolean,reflect:!0})],Oe.prototype,"open",2);x([$({reflect:!0})],Oe.prototype,"appearance",2);x([$({type:Boolean,reflect:!0})],Oe.prototype,"pill",2);x([$()],Oe.prototype,"label",2);x([$({reflect:!0})],Oe.prototype,"placement",2);x([$({attribute:"hint"})],Oe.prototype,"hint",2);x([$({attribute:"with-label",type:Boolean})],Oe.prototype,"withLabel",2);x([$({attribute:"with-hint",type:Boolean})],Oe.prototype,"withHint",2);x([$({type:Boolean,reflect:!0})],Oe.prototype,"required",2);x([$({attribute:!1})],Oe.prototype,"getTag",2);x([$e("disabled",{waitUntilFirstUpdate:!0})],Oe.prototype,"handleDisabledChange",1);x([$e("value",{waitUntilFirstUpdate:!0})],Oe.prototype,"handleValueChange",1);x([$e("open",{waitUntilFirstUpdate:!0})],Oe.prototype,"handleOpenChange",1);Oe=x([He("wa-select")],Oe);Oe.disableWarning?.("change-in-update");/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var wh=class extends Event{constructor(){super("wa-remove",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var vh=Ee`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var po=class extends Ke{constructor(){super(...arguments),this.localize=new mt(this),this.variant="neutral",this.appearance="filled-outlined",this.size="m",this.pill=!1,this.withRemove=!1}handleSizeChange(){Gn(this.localName,this.size)}handleRemoveClick(){this.dispatchEvent(new wh)}render(){return me`
      <slot part="content" class="content"></slot>

      ${this.withRemove?me`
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
    `}};po.css=[vh,ma,Zn];x([$({reflect:!0})],po.prototype,"variant",2);x([$({reflect:!0})],po.prototype,"appearance",2);x([$({reflect:!0})],po.prototype,"size",2);x([$e("size")],po.prototype,"handleSizeChange",1);x([$({type:Boolean,reflect:!0})],po.prototype,"pill",2);x([$({attribute:"with-remove",type:Boolean})],po.prototype,"withRemove",2);po=x([He("wa-tag")],po);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var yh=Ee`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Jr(e,t=0){if(!e||!globalThis.Node)return"";if(typeof e[Symbol.iterator]=="function")return(Array.isArray(e)?e:[...e]).map(s=>Jr(s,--t)).join("");let n=e;if(n.nodeType===Node.TEXT_NODE)return n.textContent??"";if(n.nodeType===Node.ELEMENT_NODE){let o=n;if(o.hasAttribute("slot")||o.matches("style, script"))return"";if(o instanceof HTMLSlotElement){let s=o.assignedNodes({flatten:!0});if(s.length>0)return Jr(s,--t)}return t>-1?Jr(o,--t):o.textContent??""}return n.hasChildNodes()?Jr(n.childNodes,--t):""}var $n=class extends Ke{constructor(){super(...arguments),this.localize=new mt(this),this.cachedDefaultLabel="",this.isInitialized=!1,this.isDefaultLabelDirty=!0,this.current=!1,this.value="",this.disabled=!1,this.selected=!1,this.defaultSelected=!1,this._label="",this.handleHover=e=>{e.type==="mouseenter"?this.customStates.set("hover",!0):e.type==="mouseleave"&&this.customStates.set("hover",!1)}}set label(e){let t=this._label;this._label=e||"",this._label!==t&&this.requestUpdate("label",t)}get label(){return this._label?this._label:this.defaultLabel}get defaultLabel(){return(this.isDefaultLabelDirty||!this.cachedDefaultLabel)&&this.updateDefaultLabel(),this.cachedDefaultLabel}connectedCallback(){super.connectedCallback(),this.setAttribute("role","option"),this.setAttribute("aria-selected","false"),this.addEventListener("mouseenter",this.handleHover),this.addEventListener("mouseleave",this.handleHover)}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener("mouseenter",this.handleHover),this.removeEventListener("mouseleave",this.handleHover)}handleDefaultSlotChange(){if(this.isDefaultLabelDirty=!0,!this.isInitialized){this.isInitialized=!0;return}let e=this.closest("wa-select, wa-combobox");e&&customElements.whenDefined(e.localName).then(()=>e.handleDefaultSlotChange?.())}willUpdate(e){e.has("defaultSelected")&&(this.didSSR&&this.hasUpdated||!this.didSSR)&&this.syncDefaultSelected(),super.willUpdate(e)}syncDefaultSelected(){if("closest"in this&&!this.closest("wa-combobox, wa-select")?.hasInteracted&&this.defaultSelected){let e=this.selected;this.selected=this.defaultSelected,this.requestUpdate("selected",e)}}updated(e){e.has("disabled")&&(this.setAttribute("aria-disabled",this.disabled?"true":"false"),this.customStates.set("disabled",this.disabled)),e.has("selected")&&(this.setAttribute("aria-selected",this.selected?"true":"false"),this.customStates.set("selected",this.selected)),e.has("value")&&(typeof this.value!="string"&&(this.value=String(this.value)),this.handleDefaultSlotChange()),e.has("current")&&this.customStates.set("current",this.current),super.updated(e)}async firstUpdated(e){if(super.firstUpdated(e),this.didSSR&&!this.hasUpdated?(await this.updateComplete,this.syncDefaultSelected()):this.syncDefaultSelected(),this.selected&&!this.defaultSelected){let t=this.closest("wa-select, wa-combobox");t&&!t.hasInteracted&&(await customElements.whenDefined(t?.localName),await t.updateComplete,t.selectionChanged?.())}}updateDefaultLabel(){let e=this.cachedDefaultLabel;this.cachedDefaultLabel=Jr(this).trim(),this.isDefaultLabelDirty=!1;let t=this.cachedDefaultLabel!==e;return!this._label&&t&&this.requestUpdate("label",e),t}render(){let e=this.selected;return this.didSSR&&!this.hasUpdated?(this.updateComplete.then(()=>{this.requestUpdate()}),Xe):me`
      ${e?me`<wa-icon
            part="checked-icon"
            class="check"
            name="check"
            library="system"
            variant="solid"
            aria-hidden="true"
          ></wa-icon>`:me`<span part="checked-icon" class="check" aria-hidden="true"></span>`}
      <slot part="start" name="start" class="start"></slot>
      <slot part="label" class="label" @slotchange=${this.handleDefaultSlotChange}></slot>
      <slot part="end" name="end" class="end"></slot>
    `}};$n.css=yh;x([Se(".label")],$n.prototype,"defaultSlot",2);x([rt()],$n.prototype,"current",2);x([$({reflect:!0})],$n.prototype,"value",2);x([$({type:Boolean})],$n.prototype,"disabled",2);x([$({type:Boolean,attribute:!1})],$n.prototype,"selected",2);x([$({type:Boolean,attribute:"selected"})],$n.prototype,"defaultSelected",2);x([$()],$n.prototype,"label",1);$n=x([He("wa-option")],$n);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var xh=class extends Event{constructor(){super("wa-reposition",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var kh=Ee`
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
`;var Xn=Math.min,Ln=Math.max,ei=Math.round,ti=Math.floor,Kn=e=>({x:e,y:e}),W1={left:"right",right:"left",bottom:"top",top:"bottom"};function xc(e,t,n){return Ln(e,Xn(t,n))}function cs(e,t){return typeof e=="function"?e(t):e}function Oo(e){return e.split("-")[0]}function ds(e){return e.split("-")[1]}function kc(e){return e==="x"?"y":"x"}function ka(e){return e==="y"?"height":"width"}function qn(e){let t=e[0];return t==="t"||t==="b"?"y":"x"}function Sa(e){return kc(qn(e))}function Eh(e,t,n){n===void 0&&(n=!1);let o=ds(e),s=Sa(e),r=ka(s),i=s==="x"?o===(n?"end":"start")?"right":"left":o==="start"?"bottom":"top";return t.reference[r]>t.floating[r]&&(i=Qr(i)),[i,Qr(i)]}function $h(e){let t=Qr(e);return[xa(e),t,xa(t)]}function xa(e){return e.includes("start")?e.replace("start","end"):e.replace("end","start")}var Sh=["left","right"],Ch=["right","left"],U1=["top","bottom"],G1=["bottom","top"];function Z1(e,t,n){switch(e){case"top":case"bottom":return n?t?Ch:Sh:t?Sh:Ch;case"left":case"right":return t?U1:G1;default:return[]}}function Lh(e,t,n,o){let s=ds(e),r=Z1(Oo(e),n==="start",o);return s&&(r=r.map(i=>i+"-"+s),t&&(r=r.concat(r.map(xa)))),r}function Qr(e){let t=Oo(e);return W1[t]+e.slice(t.length)}function X1(e){var t,n,o,s;return{top:(t=e.top)!=null?t:0,right:(n=e.right)!=null?n:0,bottom:(o=e.bottom)!=null?o:0,left:(s=e.left)!=null?s:0}}function Sc(e){return typeof e!="number"?X1(e):{top:e,right:e,bottom:e,left:e}}function ps(e){let{x:t,y:n,width:o,height:s}=e;return{width:o,height:s,top:n,left:t,right:t+o,bottom:n+s,x:t,y:n}}function Ah(e,t,n){let{reference:o,floating:s}=e,r=qn(t),i=Sa(t),a=ka(i),l=Oo(t),c=r==="y",p=o.x+o.width/2-s.width/2,d=o.y+o.height/2-s.height/2,u=o[a]/2-s[a]/2,h;switch(l){case"top":h={x:p,y:o.y-s.height};break;case"bottom":h={x:p,y:o.y+o.height};break;case"right":h={x:o.x+o.width,y:d};break;case"left":h={x:o.x-s.width,y:d};break;default:h={x:o.x,y:o.y}}let f=ds(t);return f&&(h[i]+=u*(f==="end"?1:-1)*(n&&c?-1:1)),h}async function Mh(e,t){var n;t===void 0&&(t={});let{x:o,y:s,platform:r,rects:i,elements:a,strategy:l}=e,{boundary:c="clippingAncestors",rootBoundary:p="viewport",elementContext:d="floating",altBoundary:u=!1,padding:h=0}=cs(t,e),f=Sc(h),w=a[u?d==="floating"?"reference":"floating":d],b=ps(await r.getClippingRect({element:(n=await(r.isElement==null?void 0:r.isElement(w)))==null||n?w:w.contextElement||await(r.getDocumentElement==null?void 0:r.getDocumentElement(a.floating)),boundary:c,rootBoundary:p,strategy:l})),v=d==="floating"?{x:o,y:s,width:i.floating.width,height:i.floating.height}:i.reference,g=await(r.getOffsetParent==null?void 0:r.getOffsetParent(a.floating)),y=await(r.isElement==null?void 0:r.isElement(g))&&await(r.getScale==null?void 0:r.getScale(g))||{x:1,y:1},k=ps(r.convertOffsetParentRelativeRectToViewportRelativeRect?await r.convertOffsetParentRelativeRectToViewportRelativeRect({elements:a,rect:v,offsetParent:g,strategy:l}):v);return{top:(b.top-k.top+f.top)/y.y,bottom:(k.bottom-b.bottom+f.bottom)/y.y,left:(b.left-k.left+f.left)/y.x,right:(k.right-b.right+f.right)/y.x}}var K1=50,Th=async(e,t,n)=>{let{placement:o="bottom",strategy:s="absolute",middleware:r=[],platform:i}=n,a=i.detectOverflow?i:{...i,detectOverflow:Mh},l=await(i.isRTL==null?void 0:i.isRTL(t)),c=await i.getElementRects({reference:e,floating:t,strategy:s}),{x:p,y:d}=Ah(c,o,l),u=o,h=0,f={};for(let m=0;m<r.length;m++){let w=r[m];if(!w)continue;let{name:b,fn:v}=w,{x:g,y,data:k,reset:S}=await v({x:p,y:d,initialPlacement:o,placement:u,strategy:s,middlewareData:f,rects:c,platform:a,elements:{reference:e,floating:t}});p=g??p,d=y??d,f[b]={...f[b],...k},S&&h<K1&&(h++,typeof S=="object"&&(S.placement&&(u=S.placement),S.rects&&(c=S.rects===!0?await i.getElementRects({reference:e,floating:t,strategy:s}):S.rects),{x:p,y:d}=Ah(c,u,l)),m=-1)}return{x:p,y:d,placement:u,strategy:s,middlewareData:f}},Oh=e=>({name:"arrow",options:e,async fn(t){let{x:n,y:o,placement:s,rects:r,platform:i,elements:a,middlewareData:l}=t,{element:c,padding:p=0}=cs(e,t)||{};if(c==null)return{};let d=Sc(p),u={x:n,y:o},h=Sa(s),f=ka(h),m=await i.getDimensions(c),w=h==="y",b=w?"top":"left",v=w?"bottom":"right",g=w?"clientHeight":"clientWidth",y=r.reference[f]+r.reference[h]-u[h]-r.floating[f],k=u[h]-r.reference[h],S=await(i.getOffsetParent==null?void 0:i.getOffsetParent(c)),_=S?S[g]:0;(!_||!await(i.isElement==null?void 0:i.isElement(S)))&&(_=a.floating[g]||r.floating[f]);let E=y/2-k/2,V=_/2-m[f]/2-1,W=Xn(d[b],V),se=Xn(d[v],V),ge=_-m[f]-se,be=_/2-m[f]/2+E,R=xc(W,be,ge),B=!l.arrow&&ds(s)!=null&&be!==R&&r.reference[f]/2-(be<W?W:se)-m[f]/2<0,X=B?be<W?be-W:be-ge:0;return{[h]:u[h]+X,data:{[h]:R,centerOffset:be-R-X,...B&&{alignmentOffset:X}},reset:B}}});var Rh=function(e){return e===void 0&&(e={}),{name:"flip",options:e,async fn(t){var n,o;let{placement:s,middlewareData:r,rects:i,initialPlacement:a,platform:l,elements:c}=t,{mainAxis:p=!0,crossAxis:d=!0,fallbackPlacements:u,fallbackStrategy:h="bestFit",fallbackAxisSideDirection:f="none",flipAlignment:m=!0,...w}=cs(e,t);if((n=r.arrow)!=null&&n.alignmentOffset)return{};let b=Oo(s),v=qn(a),g=Oo(a)===a,y=await(l.isRTL==null?void 0:l.isRTL(c.floating)),k=u||(g||!m?[Qr(a)]:$h(a)),S=f!=="none";!u&&S&&k.push(...Lh(a,m,f,y));let _=[a,...k],E=await l.detectOverflow(t,w),V=[],W=((o=r.flip)==null?void 0:o.overflows)||[];if(p&&V.push(E[b]),d){let R=Eh(s,i,y);V.push(E[R[0]],E[R[1]])}if(W=[...W,{placement:s,overflows:V}],!V.every(R=>R<=0)){var se,ge;let R=(((se=r.flip)==null?void 0:se.index)||0)+1,B=_[R];if(B&&(!(d==="alignment"?v!==qn(B):!1)||W.every(J=>qn(J.placement)===v?J.overflows[0]>0:!0)))return{data:{index:R,overflows:W},reset:{placement:B}};let X=(ge=W.filter(te=>te.overflows[0]<=0).sort((te,J)=>te.overflows[1]-J.overflows[1])[0])==null?void 0:ge.placement;if(!X)switch(h){case"bestFit":{var be;let te=(be=W.filter(J=>{if(S){let ee=qn(J.placement);return ee===v||ee==="y"}return!0}).map(J=>[J.placement,J.overflows.filter(ee=>ee>0).reduce((ee,We)=>ee+We,0)]).sort((J,ee)=>J[1]-ee[1])[0])==null?void 0:be[0];te&&(X=te);break}case"initialPlacement":X=a;break}if(s!==X)return{reset:{placement:X}}}return{}}}};var q1=new Set(["left","top"]);async function Y1(e,t){let{placement:n,platform:o,elements:s}=e,r=await(o.isRTL==null?void 0:o.isRTL(s.floating)),i=Oo(n),a=ds(n),l=qn(n)==="y",c=q1.has(i)?-1:1,p=r&&l?-1:1,d=cs(t,e),{mainAxis:u,crossAxis:h,alignmentAxis:f}=typeof d=="number"?{mainAxis:d,crossAxis:0,alignmentAxis:null}:{mainAxis:d.mainAxis||0,crossAxis:d.crossAxis||0,alignmentAxis:d.alignmentAxis};return a&&typeof f=="number"&&(h=a==="end"?f*-1:f),l?{x:h*p,y:u*c}:{x:u*c,y:h*p}}var _h=function(e){return e===void 0&&(e=0),{name:"offset",options:e,async fn(t){var n,o;let{x:s,y:r,placement:i,middlewareData:a}=t,l=await Y1(t,e);return i===((n=a.offset)==null?void 0:n.placement)&&(o=a.arrow)!=null&&o.alignmentOffset?{}:{x:s+l.x,y:r+l.y,data:{...l,placement:i}}}}},Ph=function(e){return e===void 0&&(e={}),{name:"shift",options:e,async fn(t){let{x:n,y:o,placement:s,platform:r}=t,{mainAxis:i=!0,crossAxis:a=!1,limiter:l={fn:v=>{let{x:g,y}=v;return{x:g,y}}},...c}=cs(e,t),p={x:n,y:o},d=await r.detectOverflow(t,c),u=qn(s),h=kc(u),f=p[h],m=p[u],w=(v,g)=>xc(g+d[v==="y"?"top":"left"],g,g-d[v==="y"?"bottom":"right"]);i&&(f=w(h,f)),a&&(m=w(u,m));let b=l.fn({...t,[h]:f,[u]:m});return{...b,data:{x:b.x-n,y:b.y-o,enabled:{[h]:i,[u]:a}}}}}};var Ih=function(e){return e===void 0&&(e={}),{name:"size",options:e,async fn(t){let{placement:n,rects:o,platform:s,elements:r}=t,{apply:i=()=>{},...a}=cs(e,t),l=await s.detectOverflow(t,a),c=Oo(n),p=ds(n),d=qn(n)==="y",{width:u,height:h}=o.floating,f,m;c==="top"||c==="bottom"?(f=c,m=p===(await(s.isRTL==null?void 0:s.isRTL(r.floating))?"start":"end")?"left":"right"):(m=c,f=p==="end"?"top":"bottom");let w=h-l.top-l.bottom,b=u-l.left-l.right,v=Xn(h-l[f],w),g=Xn(u-l[m],b),y=t.middlewareData.shift,k=!y,S=v,_=g;y!=null&&y.enabled.x&&(_=b),y!=null&&y.enabled.y&&(S=w),k&&!p&&(d?_=u-2*Ln(l.left,l.right):S=h-2*Ln(l.top,l.bottom)),await i({...t,availableWidth:_,availableHeight:S});let E=await s.getDimensions(r.floating);return u!==E.width||h!==E.height?{reset:{rects:!0}}:{}}}};function Ca(){return typeof window<"u"}function hs(e){return Nh(e)?(e.nodeName||"").toLowerCase():"#document"}function Zt(e){var t;return(e==null||(t=e.ownerDocument)==null?void 0:t.defaultView)||window}function Yn(e){var t;return(t=(Nh(e)?e.ownerDocument:e.document)||window.document)==null?void 0:t.documentElement}function Nh(e){return Ca()?e instanceof Node||e instanceof Zt(e).Node:!1}function An(e){return Ca()?e instanceof Element||e instanceof Zt(e).Element:!1}function ho(e){return Ca()?e instanceof HTMLElement||e instanceof Zt(e).HTMLElement:!1}function zh(e){return!Ca()||typeof ShadowRoot>"u"?!1:e instanceof ShadowRoot||e instanceof Zt(e).ShadowRoot}function ni(e){let{overflow:t,overflowX:n,overflowY:o,display:s}=Mn(e);return/auto|scroll|overlay|hidden|clip/.test(t+o+n)&&s!=="inline"&&s!=="contents"}function Fh(e){return/^(table|td|th)$/.test(hs(e))}function oi(e){try{if(e.matches(":popover-open"))return!0}catch{}try{return e.matches(":modal")}catch{return!1}}var J1=/transform|translate|scale|rotate|perspective|filter/,Q1=/paint|layout|strict|content/,us=e=>!!e&&e!=="none",Cc;function Ys(e){let t=An(e)?Mn(e):e;return us(t.transform)||us(t.translate)||us(t.scale)||us(t.rotate)||us(t.perspective)||!Ea()&&(us(t.backdropFilter)||us(t.filter))||J1.test(t.willChange||"")||Q1.test(t.contain||"")}function Bh(e){let t=Ro(e);for(;ho(t)&&!Js(t);){if(Ys(t))return t;if(oi(t))return null;t=Ro(t)}return null}function Ea(){return Cc==null&&(Cc=typeof CSS<"u"&&CSS.supports&&CSS.supports("-webkit-backdrop-filter","none")),Cc}function Js(e){return/^(html|body|#document)$/.test(hs(e))}function Mn(e){return Zt(e).getComputedStyle(e)}function si(e){return An(e)?{scrollLeft:e.scrollLeft,scrollTop:e.scrollTop}:{scrollLeft:e.scrollX,scrollTop:e.scrollY}}function Ro(e){if(hs(e)==="html")return e;let t=e.assignedSlot||e.parentNode||zh(e)&&e.host||Yn(e);return zh(t)?t.host:t}function Dh(e){let t=Ro(e);return Js(t)?(e.ownerDocument||e).body:ho(t)&&ni(t)?t:Dh(t)}function uo(e,t,n){var o;t===void 0&&(t=[]),n===void 0&&(n=!0);let s=Dh(e),r=s===((o=e.ownerDocument)==null?void 0:o.body),i=Zt(s);if(r){let a=$a(i);return t.concat(i,i.visualViewport||[],ni(s)?s:[],a&&n?uo(a):[])}else return t.concat(s,uo(s,[],n))}function $a(e){return e.parent&&Object.getPrototypeOf(e.parent)?e.frameElement:null}function Vh(e){let t=Mn(e),n=parseFloat(t.width)||0,o=parseFloat(t.height)||0,s=ho(e),r=s?e.offsetWidth:n,i=s?e.offsetHeight:o,a=ei(n)!==r||ei(o)!==i;return a&&(n=r,o=i),{width:n,height:o,$:a}}function $c(e){return An(e)?e:e.contextElement}function Qs(e){let t=$c(e);if(!ho(t))return Kn(1);let n=t.getBoundingClientRect(),{width:o,height:s,$:r}=Vh(t),i=(r?ei(n.width):n.width)/o,a=(r?ei(n.height):n.height)/s;return(!i||!Number.isFinite(i))&&(i=1),(!a||!Number.isFinite(a))&&(a=1),{x:i,y:a}}var e2=Kn(0);function Wh(e){let t=Zt(e);return!Ea()||!t.visualViewport?e2:{x:t.visualViewport.offsetLeft,y:t.visualViewport.offsetTop}}function t2(e,t,n){return t===void 0&&(t=!1),!!n&&t&&n===Zt(e)}function ms(e,t,n,o){t===void 0&&(t=!1),n===void 0&&(n=!1);let s=e.getBoundingClientRect(),r=$c(e),i=Kn(1);t&&(o?An(o)&&(i=Qs(o)):i=Qs(e));let a=t2(r,n,o)?Wh(r):Kn(0),l=(s.left+a.x)/i.x,c=(s.top+a.y)/i.y,p=s.width/i.x,d=s.height/i.y;if(r&&o){let u=Zt(r),h=An(o)?Zt(o):o,f=u,m=$a(f);for(;m&&h!==f;){let w=Qs(m),b=m.getBoundingClientRect(),v=Mn(m),g=b.left+(m.clientLeft+parseFloat(v.paddingLeft))*w.x,y=b.top+(m.clientTop+parseFloat(v.paddingTop))*w.y;l*=w.x,c*=w.y,p*=w.x,d*=w.y,l+=g,c+=y,f=Zt(m),m=$a(f)}}return ps({width:p,height:d,x:l,y:c})}function La(e,t){let n=si(e).scrollLeft;return t?t.left+n:ms(Yn(e)).left+n}function Uh(e,t){let n=e.getBoundingClientRect(),o=n.left+t.scrollLeft-La(e,n),s=n.top+t.scrollTop;return{x:o,y:s}}function n2(e){let{elements:t,rect:n,offsetParent:o,strategy:s}=e,r=s==="fixed",i=Yn(o),a=t?oi(t.floating):!1;if(o===i||a&&r)return n;let l={scrollLeft:0,scrollTop:0},c=Kn(1),p=Kn(0),d=ho(o);if((d||!r)&&((hs(o)!=="body"||ni(i))&&(l=si(o)),d)){let h=ms(o);c=Qs(o),p.x=h.x+o.clientLeft,p.y=h.y+o.clientTop}let u=i&&!d&&!r?Uh(i,l):Kn(0);return{width:n.width*c.x,height:n.height*c.y,x:n.x*c.x-l.scrollLeft*c.x+p.x+u.x,y:n.y*c.y-l.scrollTop*c.y+p.y+u.y}}function o2(e){return e.getClientRects?Array.from(e.getClientRects()):[]}function s2(e){let t=si(e),n=e.ownerDocument.body,o=Ln(e.scrollWidth,e.clientWidth,n.scrollWidth,n.clientWidth),s=Ln(e.scrollHeight,e.clientHeight,n.scrollHeight,n.clientHeight),r=-t.scrollLeft+La(e),i=-t.scrollTop;return Mn(n).direction==="rtl"&&(r+=Ln(e.clientWidth,n.clientWidth)-o),{width:o,height:s,x:r,y:i}}var r2=25;function i2(e,t,n){n===void 0&&(n="viewport");let o=n==="layoutViewport",s=Zt(e),r=Yn(e),i=s.visualViewport,a=r.clientWidth,l=r.clientHeight,c=0,p=0;if(i){let u=!Ea()||t==="fixed";o?u||(c=-i.offsetLeft,p=-i.offsetTop):(a=i.width,l=i.height,u&&(c=i.offsetLeft,p=i.offsetTop))}if(La(r)<=0){let u=r.ownerDocument,h=u.body,f=getComputedStyle(h),m=u.compatMode==="CSS1Compat"&&parseFloat(f.marginLeft)+parseFloat(f.marginRight)||0,w=Math.abs(r.clientWidth-h.clientWidth-m),b=getComputedStyle(r).scrollbarGutter==="stable both-edges"?w/2:w;b<=r2&&(a-=b)}return{width:a,height:l,x:c,y:p}}function a2(e,t){let n=ms(e,!0,t==="fixed"),o=n.top+e.clientTop,s=n.left+e.clientLeft,r=Qs(e),i=e.clientWidth*r.x,a=e.clientHeight*r.y,l=s*r.x,c=o*r.y;return{width:i,height:a,x:l,y:c}}function Hh(e,t,n){let o;if(t==="viewport"||t==="layoutViewport")o=i2(e,n,t);else if(t==="document")o=s2(Yn(e));else if(An(t))o=a2(t,n);else{let s=Wh(e);o={x:t.x-s.x,y:t.y-s.y,width:t.width,height:t.height}}return ps(o)}function l2(e,t){let n=t.get(e);if(n)return n;let o=uo(e,[],!1).filter(a=>An(a)&&hs(a)!=="body"),s=null,r=Mn(e).position==="fixed",i=r?Ro(e):e;for(;An(i)&&!Js(i);){let a=Mn(i),l=Ys(i),c=s?s.position:r?"fixed":"";!l&&(c==="fixed"||c==="absolute"&&a.position==="static")?o=o.filter(d=>d!==i):s=a,i=Ro(i)}return t.set(e,o),o}function c2(e){let{element:t,boundary:n,rootBoundary:o,strategy:s}=e,i=[...n==="clippingAncestors"?oi(t)?[]:l2(t,this._c):[].concat(n),o],a=Hh(t,i[0],s),l=a.top,c=a.right,p=a.bottom,d=a.left;for(let u=1;u<i.length;u++){let h=Hh(t,i[u],s);l=Ln(h.top,l),c=Xn(h.right,c),p=Xn(h.bottom,p),d=Ln(h.left,d)}return{width:c-d,height:p-l,x:d,y:l}}function d2(e){let{width:t,height:n}=Vh(e);return{width:t,height:n}}function p2(e,t,n){let o=ho(t),s=Yn(t),r=n==="fixed",i=ms(e,!0,r,t),a={scrollLeft:0,scrollTop:0},l=Kn(0);if((o||!r)&&((hs(t)!=="body"||ni(s))&&(a=si(t)),o)){let u=ms(t,!0,r,t);l.x=u.x+t.clientLeft,l.y=u.y+t.clientTop}!o&&s&&(l.x=La(s));let c=s&&!o&&!r?Uh(s,a):Kn(0),p=i.left+a.scrollLeft-l.x-c.x,d=i.top+a.scrollTop-l.y-c.y;return{x:p,y:d,width:i.width,height:i.height}}function Ec(e){return Mn(e).position==="static"}function jh(e,t){if(!ho(e)||Mn(e).position==="fixed")return null;if(t)return t(e);let n=e.offsetParent;return Yn(e)===n&&(n=n.ownerDocument.body),n}function Gh(e,t){let n=Zt(e);if(oi(e))return n;if(!ho(e)){let s=Ro(e);for(;s&&!Js(s);){if(An(s)&&!Ec(s))return s;s=Ro(s)}return n}let o=jh(e,t);for(;o&&Fh(o)&&Ec(o);)o=jh(o,t);return o&&Js(o)&&Ec(o)&&!Ys(o)?n:o||Bh(e)||n}var u2=async function(e){let t=this.getOffsetParent||Gh,n=this.getDimensions,o=await n(e.floating);return{reference:p2(e.reference,await t(e.floating),e.strategy),floating:{x:0,y:0,width:o.width,height:o.height}}};function h2(e){return Mn(e).direction==="rtl"}var ri={convertOffsetParentRelativeRectToViewportRelativeRect:n2,getDocumentElement:Yn,getClippingRect:c2,getOffsetParent:Gh,getElementRects:u2,getClientRects:o2,getDimensions:d2,getScale:Qs,isElement:An,isRTL:h2};function Zh(e,t){return e.x===t.x&&e.y===t.y&&e.width===t.width&&e.height===t.height}function m2(e,t,n){let o=null,s,r=Yn(e);function i(){var p;clearTimeout(s),(p=o)==null||p.disconnect(),o=null}function a(p,d){p===void 0&&(p=!1),d===void 0&&(d=1),i();let u=e.getBoundingClientRect(),{left:h,top:f,width:m,height:w}=u;if(p||t(),!m||!w)return;let b=ti(f),v=ti(r.clientWidth-(h+m)),g=ti(r.clientHeight-(f+w)),y=ti(h),S={rootMargin:-b+"px "+-v+"px "+-g+"px "+-y+"px",threshold:Ln(0,Xn(1,d))||1},_=!0;function E(V){let W=V[0].intersectionRatio;if(!Zh(u,e.getBoundingClientRect()))return a();if(W!==d){if(!_)return a();W?a(!1,W):s=setTimeout(()=>{a(!1,1e-7)},1e3)}_=!1}try{o=new IntersectionObserver(E,{...S,root:r.ownerDocument})}catch{o=new IntersectionObserver(E,S)}o.observe(e)}let l=Zt(e),c=()=>a(n);return l.addEventListener("resize",c),a(!0),()=>{l.removeEventListener("resize",c),i()}}function Xh(e,t,n,o){o===void 0&&(o={});let{ancestorScroll:s=!0,ancestorResize:r=!0,elementResize:i=typeof ResizeObserver=="function",layoutShift:a=typeof IntersectionObserver=="function",animationFrame:l=!1}=o,c=$c(e),p=s||r?[...c?uo(c):[],...t?uo(t):[]]:[];p.forEach(b=>{s&&b.addEventListener("scroll",n),r&&b.addEventListener("resize",n)});let d=c&&a?m2(c,n,r):null,u=-1,h=null;i&&(h=new ResizeObserver(b=>{let[v]=b;v&&v.target===c&&h&&t&&(h.unobserve(t),cancelAnimationFrame(u),u=requestAnimationFrame(()=>{var g;(g=h)==null||g.observe(t)})),n()}),c&&!l&&h.observe(c),t&&h.observe(t));let f,m=l?ms(e):null;l&&w();function w(){let b=ms(e);m&&!Zh(m,b)&&n(),m=b,f=requestAnimationFrame(w)}return n(),()=>{var b;p.forEach(v=>{s&&v.removeEventListener("scroll",n),r&&v.removeEventListener("resize",n)}),d?.(),(b=h)==null||b.disconnect(),h=null,l&&cancelAnimationFrame(f)}}var Kh=_h;var qh=Ph,Yh=Rh,Lc=Ih;var Jh=Oh;var Qh=(e,t,n)=>{let o=new Map,s=n??{},r={...ri,...s.platform,_c:o};return Th(e,t,{...s,platform:r})};function em(e){return f2(e)}function Ac(e){return e.assignedSlot?e.assignedSlot:e.parentNode instanceof ShadowRoot?e.parentNode.host:e.parentNode}function f2(e){for(let t=e;t;t=Ac(t))if(t instanceof Element&&getComputedStyle(t).display==="none")return null;for(let t=Ac(e);t;t=Ac(t)){if(!(t instanceof Element))continue;let n=getComputedStyle(t);if(n.display!=="contents"&&(n.position!=="static"||Ys(n)||t.tagName==="BODY"))return t}return null}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function tm(e){return e!==null&&typeof e=="object"&&"getBoundingClientRect"in e&&("contextElement"in e?e instanceof Element:!0)}var g2=!!globalThis?.HTMLElement?.prototype.hasOwnProperty("popover"),je=class extends Ke{constructor(){super(...arguments),this.localize=new mt(this),this.SUPPORTS_POPOVER=!1,this.active=!1,this.placement="top",this.boundary="viewport",this.distance=0,this.skidding=0,this.arrow=!1,this.arrowPlacement="anchor",this.arrowPadding=10,this.flip=!1,this.flipFallbackPlacements="",this.flipFallbackStrategy="best-fit",this.flipPadding=0,this.shift=!1,this.shiftPadding=0,this.autoSizePadding=0,this.hoverBridge=!1,this.updateHoverBridge=()=>{if(this.hoverBridge&&this.anchorEl&&this.popup){let e=this.anchorEl.getBoundingClientRect(),t=this.popup.getBoundingClientRect(),n=this.placement.includes("top")||this.placement.includes("bottom"),o=0,s=0,r=0,i=0,a=0,l=0,c=0,p=0;n?e.top<t.top?(o=e.left,s=e.bottom,r=e.right,i=e.bottom,a=t.left,l=t.top,c=t.right,p=t.top):(o=t.left,s=t.bottom,r=t.right,i=t.bottom,a=e.left,l=e.top,c=e.right,p=e.top):e.left<t.left?(o=e.right,s=e.top,r=t.left,i=t.top,a=e.right,l=e.bottom,c=t.left,p=t.bottom):(o=t.right,s=t.top,r=e.left,i=e.top,a=t.right,l=t.bottom,c=e.left,p=e.bottom),this.style.setProperty("--hover-bridge-top-left-x",`${o}px`),this.style.setProperty("--hover-bridge-top-left-y",`${s}px`),this.style.setProperty("--hover-bridge-top-right-x",`${r}px`),this.style.setProperty("--hover-bridge-top-right-y",`${i}px`),this.style.setProperty("--hover-bridge-bottom-left-x",`${a}px`),this.style.setProperty("--hover-bridge-bottom-left-y",`${l}px`),this.style.setProperty("--hover-bridge-bottom-right-x",`${c}px`),this.style.setProperty("--hover-bridge-bottom-right-y",`${p}px`)}}}async connectedCallback(){super.connectedCallback(),await this.updateComplete,this.SUPPORTS_POPOVER=g2,this.start()}disconnectedCallback(){super.disconnectedCallback(),this.stop()}async updated(e){super.updated(e),e.has("active")&&(this.active?this.start():this.stop()),e.has("anchor")&&this.handleAnchorChange(),this.active&&(await this.updateComplete,this.reposition())}async handleAnchorChange(){if(await this.stop(),this.anchor&&typeof this.anchor=="string"){let e=this.getRootNode();this.anchorEl=e.getElementById(this.anchor)}else this.anchor instanceof Element||tm(this.anchor)?this.anchorEl=this.anchor:this.anchorEl=this.querySelector('[slot="anchor"]');this.anchorEl instanceof HTMLSlotElement&&(this.anchorEl=this.anchorEl.assignedElements({flatten:!0})[0]),this.anchorEl&&this.start()}start(){if(!this.anchorEl||!this.active||!this.isConnected)return;this.cleanup?.(),this.cleanup=void 0,this.popup?.showPopover?.();let e=Xh(this.anchorEl,this.popup,()=>{this.reposition()});if(!this.active||!this.isConnected){e();return}this.cleanup=e}async stop(){return new Promise(e=>{this.popup?.hidePopover?.(),this.cleanup?(this.cleanup(),this.cleanup=void 0,this.removeAttribute("data-current-placement"),this.style.removeProperty("--auto-size-available-width"),this.style.removeProperty("--auto-size-available-height"),requestAnimationFrame(()=>e())):e()})}reposition(){if(!this.active||!this.anchorEl||!this.popup)return;let e=[Kh({mainAxis:this.distance,crossAxis:this.skidding})];this.sync?e.push(Lc({apply:({rects:o})=>{let s=this.sync==="width"||this.sync==="both",r=this.sync==="height"||this.sync==="both";this.popup.style.width=s?`${o.reference.width}px`:"",this.popup.style.height=r?`${o.reference.height}px`:""}})):(this.popup.style.width="",this.popup.style.height="");let t;this.SUPPORTS_POPOVER&&!tm(this.anchor)&&this.boundary==="scroll"&&(t=uo(this.anchorEl).filter(o=>o instanceof Element)),this.flip&&e.push(Yh({boundary:this.flipBoundary||t,fallbackPlacements:this.flipFallbackPlacements,fallbackStrategy:this.flipFallbackStrategy==="best-fit"?"bestFit":"initialPlacement",padding:this.flipPadding})),this.shift&&e.push(qh({boundary:this.shiftBoundary||t,padding:this.shiftPadding})),this.autoSize?e.push(Lc({boundary:this.autoSizeBoundary||t,padding:this.autoSizePadding,apply:({availableWidth:o,availableHeight:s})=>{this.autoSize==="vertical"||this.autoSize==="both"?this.style.setProperty("--auto-size-available-height",`${s}px`):this.style.removeProperty("--auto-size-available-height"),this.autoSize==="horizontal"||this.autoSize==="both"?this.style.setProperty("--auto-size-available-width",`${o}px`):this.style.removeProperty("--auto-size-available-width")}})):(this.style.removeProperty("--auto-size-available-width"),this.style.removeProperty("--auto-size-available-height")),this.arrow&&e.push(Jh({element:this.arrowEl,padding:this.arrowPadding}));let n=this.SUPPORTS_POPOVER?o=>ri.getOffsetParent(o,em):ri.getOffsetParent;Qh(this.anchorEl,this.popup,{placement:this.placement,middleware:e,strategy:this.SUPPORTS_POPOVER?"absolute":"fixed",platform:{...ri,getOffsetParent:n}}).then(({x:o,y:s,middlewareData:r,placement:i})=>{let a=this.localize.dir()==="rtl",l={top:"bottom",right:"left",bottom:"top",left:"right"}[i.split("-")[0]];if(this.setAttribute("data-current-placement",i),Object.assign(this.popup.style,{left:`${o}px`,top:`${s}px`}),this.arrow){let c=r.arrow.x,p=r.arrow.y,d="",u="",h="",f="";if(this.arrowPlacement==="start"){let m=typeof c=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"";d=typeof p=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"",u=a?m:"",f=a?"":m}else if(this.arrowPlacement==="end"){let m=typeof c=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"";u=a?"":m,f=a?m:"",h=typeof p=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:""}else this.arrowPlacement==="center"?(f=typeof c=="number"?"calc(50% - var(--arrow-size-diagonal))":"",d=typeof p=="number"?"calc(50% - var(--arrow-size-diagonal))":""):(f=typeof c=="number"?`${c}px`:"",d=typeof p=="number"?`${p}px`:"");Object.assign(this.arrowEl.style,{top:d,right:u,bottom:h,left:f,[l]:"calc(var(--arrow-base-offset) - var(--arrow-size-diagonal))"})}}),requestAnimationFrame(()=>this.updateHoverBridge()),this.dispatchEvent(new xh)}render(){return me`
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
        ${this.arrow?me`<div part="arrow" class="arrow" role="presentation"></div>`:""}
      </div>
    `}};je.css=kh;x([Se(".popup")],je.prototype,"popup",2);x([Se(".arrow")],je.prototype,"arrowEl",2);x([$({attribute:!1,type:Boolean})],je.prototype,"SUPPORTS_POPOVER",2);x([$()],je.prototype,"anchor",2);x([$({type:Boolean,reflect:!0})],je.prototype,"active",2);x([$({reflect:!0})],je.prototype,"placement",2);x([$()],je.prototype,"boundary",2);x([$({type:Number})],je.prototype,"distance",2);x([$({type:Number})],je.prototype,"skidding",2);x([$({type:Boolean})],je.prototype,"arrow",2);x([$({attribute:"arrow-placement"})],je.prototype,"arrowPlacement",2);x([$({attribute:"arrow-padding",type:Number})],je.prototype,"arrowPadding",2);x([$({type:Boolean})],je.prototype,"flip",2);x([$({attribute:"flip-fallback-placements",converter:{fromAttribute:e=>e.split(" ").map(t=>t.trim()).filter(t=>t!==""),toAttribute:e=>e.join(" ")}})],je.prototype,"flipFallbackPlacements",2);x([$({attribute:"flip-fallback-strategy"})],je.prototype,"flipFallbackStrategy",2);x([$({type:Object})],je.prototype,"flipBoundary",2);x([$({attribute:"flip-padding",type:Number})],je.prototype,"flipPadding",2);x([$({type:Boolean})],je.prototype,"shift",2);x([$({type:Object})],je.prototype,"shiftBoundary",2);x([$({attribute:"shift-padding",type:Number})],je.prototype,"shiftPadding",2);x([$({attribute:"auto-size"})],je.prototype,"autoSize",2);x([$()],je.prototype,"sync",2);x([$({type:Object})],je.prototype,"autoSizeBoundary",2);x([$({attribute:"auto-size-padding",type:Number})],je.prototype,"autoSizePadding",2);x([$({attribute:"hover-bridge",type:Boolean})],je.prototype,"hoverBridge",2);je=x([He("wa-popup")],je);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var nm=Ee`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Jn=class extends Ke{constructor(){super(...arguments),this.disableRole=!1,this.hasOutlined=!1,this.label="",this.orientation="horizontal"}handleLabelChange(){this.internals&&(this.internals.role=this.disableRole?"presentation":"group",this.internals.ariaLabel=this.disableRole?null:this.label||null)}handleFocus(e){Aa(e.target)?.classList.add("button-focus")}handleBlur(e){Aa(e.target)?.classList.remove("button-focus")}handleMouseOver(e){Aa(e.target)?.classList.add("button-hover")}handleMouseOut(e){Aa(e.target)?.classList.remove("button-hover")}render(){return me`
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
    `}};Jn.css=[nm];x([Se("slot")],Jn.prototype,"defaultSlot",2);x([rt()],Jn.prototype,"disableRole",2);x([rt()],Jn.prototype,"hasOutlined",2);x([$()],Jn.prototype,"label",2);x([$({reflect:!0})],Jn.prototype,"orientation",2);x([$e(["label","disableRole"])],Jn.prototype,"handleLabelChange",1);Jn=x([He("wa-button-group")],Jn);function Aa(e){let t="wa-button, wa-radio-button";return e.closest(t)??e.querySelector(t)}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var om=Ee`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var zt=class extends Ke{constructor(){super(...arguments),this.localize=new mt(this),this.animationGeneration=0,this.isAnimating=!1,this.open=!1,this.disabled=!1,this.appearance="outlined",this.iconPlacement="end"}disconnectedCallback(){super.disconnectedCallback(),this.detailsObserver?.disconnect()}firstUpdated(e){super.firstUpdated(e),this.body.style.height=this.open?"auto":"0",this.open&&(this.details.open=!0),this.detailsObserver=new MutationObserver(t=>{for(let n of t)n.type==="attributes"&&n.attributeName==="open"&&(this.details.open?this.show():this.hide())}),this.detailsObserver.observe(this.details,{attributes:!0})}updated(e){e.has("isAnimating")&&this.customStates.set("animating",this.isAnimating)}handleSummaryClick(e){e.composedPath().some(o=>{if(!(o instanceof HTMLElement))return!1;let s=o.tagName?.toLowerCase();return["a","button","input","textarea","select"].includes(s)?!0:o instanceof wt?!("disabled"in o)||!o.disabled:!1})||(e.preventDefault(),this.disabled||(this.open?this.hide():this.show(),this.header.focus()))}handleSummaryKeyDown(e){(e.key==="Enter"||e.key===" ")&&(e.preventDefault(),this.open?this.hide():this.show()),(e.key==="ArrowUp"||e.key==="ArrowLeft")&&(e.preventDefault(),this.hide()),(e.key==="ArrowDown"||e.key==="ArrowRight")&&(e.preventDefault(),this.show())}closeOthersWithSameName(){if(!this.name)return;this.getRootNode().querySelectorAll(`wa-details[name="${this.name}"]`).forEach(n=>{n!==this&&n.open&&(n.open=!1)})}async handleOpenChange(){this.animationGeneration++;let e=this.animationGeneration;if(this.open){this.details.open=!0;let t=new Us;if(this.dispatchEvent(t),t.defaultPrevented){this.open=!1,this.details.open=!1;return}this.closeOthersWithSameName(),this.isAnimating=!0;let n=yc(getComputedStyle(this.body).getPropertyValue("--show-duration")),o=getComputedStyle(this.body).getPropertyValue("--wa-transition-easing")||"ease";if(await vc(this.body,[{height:"0",opacity:"0"},{height:`${this.body.scrollHeight}px`,opacity:"1"}],{duration:n,easing:o}),this.animationGeneration!==e)return;this.body.style.height="auto",this.isAnimating=!1,this.dispatchEvent(new Xs)}else{let t=new Gs;if(this.dispatchEvent(t),t.defaultPrevented){this.details.open=!0,this.open=!0;return}this.isAnimating=!0;let n=yc(getComputedStyle(this.body).getPropertyValue("--hide-duration")),o=getComputedStyle(this.body).getPropertyValue("--wa-transition-easing")||"ease";if(await vc(this.body,[{height:`${this.body.scrollHeight}px`,opacity:"1"},{height:"0",opacity:"0"}],{duration:n,easing:o}),this.animationGeneration!==e)return;this.body.style.height="0",this.isAnimating=!1,this.details.open=!1,this.dispatchEvent(new Zs)}}async show(){if(!(this.open||this.disabled))return this.open=!0,co(this,"wa-after-show")}async hide(){if(!(!this.open||this.disabled))return this.open=!1,co(this,"wa-after-hide")}render(){let e=this.hasUpdated?this.localize.dir()==="rtl":this.dir==="rtl";return me`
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
    `}};zt.css=om;x([Se("details")],zt.prototype,"details",2);x([Se("summary")],zt.prototype,"header",2);x([Se(".body")],zt.prototype,"body",2);x([Se(".expand-icon-slot")],zt.prototype,"expandIconSlot",2);x([rt()],zt.prototype,"isAnimating",2);x([$({type:Boolean,reflect:!0})],zt.prototype,"open",2);x([$()],zt.prototype,"summary",2);x([$({reflect:!0})],zt.prototype,"name",2);x([$({type:Boolean,reflect:!0})],zt.prototype,"disabled",2);x([$({reflect:!0})],zt.prototype,"appearance",2);x([$({attribute:"icon-placement",reflect:!0})],zt.prototype,"iconPlacement",2);x([$e("open",{waitUntilFirstUpdate:!0})],zt.prototype,"handleOpenChange",1);zt=x([He("wa-details")],zt);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var sm=Ee`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function*Mc(e=document.activeElement){e!=null&&(yield e,"shadowRoot"in e&&e.shadowRoot&&e.shadowRoot.mode!=="closed"&&(yield*Mc(e.shadowRoot.activeElement)))}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function rm(e,t){let n=e.metaKey||e.ctrlKey||e.shiftKey||e.altKey;e.key==="Enter"&&!n&&setTimeout(()=>{!e.defaultPrevented&&!e.isComposing&&y2(t)})}var b2=new Map([["input",!0],["wa-input",!0],["wa-tag-input",!0],["wa-number-input",!0],["wa-otp-input",!0],["wa-slider",!0]]),w2=new Map([["button",!1],["checkbox",!1],["color",!1],["date",!1],["datetime-local",!1],["email",!0],["file",!1],["hidden",!1],["image",!1],["month",!1],["number",!0],["password",!0],["radio",!1],["range",!1],["reset",!0],["search",!0],["submit",!1],["tel",!0],["text",!0],["time",!1],["url",!0],["week",!1]]),v2=e=>{let t=e?.localName;if(!t||!!!b2.get(t))return!1;if(t!=="input"&&t!=="wa-input")return!0;let o=e.type;return!!w2.get(o)};function y2(e){let t=null;if("form"in e&&(t=e.form),!t&&"getForm"in e&&(t=e.getForm()),!t)return;let n=Array.from(t.elements),o=n.find(s=>s.type==="submit");if(o){if(o.matches(":disabled"))return;["input","button"].includes(o.localName)?t.requestSubmit(o):o.click();return}n.filter(v2).length===1&&t.requestSubmit(null)}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function x2(e,t){try{e.setPointerCapture(t.pointerId)}catch{}}var Tc=typeof window<"u"&&"ontouchstart"in window,ii=class{constructor(e,t){this.isActive=!1,this.isDragging=!1,this.handleDragStart=n=>{let o="touches"in n?n.touches[0].clientX:n.clientX,s="touches"in n?n.touches[0].clientY:n.clientY;this.isDragging||!Tc&&n.buttons>1||(this.isDragging=!0,n instanceof PointerEvent&&x2(this.element,n),document.addEventListener("pointerup",this.handleDragStop),document.addEventListener("pointermove",this.handleDragMove),document.addEventListener("pointercancel",this.handleDragStop),document.addEventListener("touchend",this.handleDragStop),document.addEventListener("touchmove",this.handleDragMove),document.addEventListener("touchcancel",this.handleDragStop),this.options.start(o,s))},this.handleDragStop=n=>{let o="changedTouches"in n?n.changedTouches[0].clientX:n.clientX,s="changedTouches"in n?n.changedTouches[0].clientY:n.clientY;this.isDragging=!1,document.removeEventListener("pointerup",this.handleDragStop),document.removeEventListener("pointermove",this.handleDragMove),document.removeEventListener("pointercancel",this.handleDragStop),document.removeEventListener("touchend",this.handleDragStop),document.removeEventListener("touchmove",this.handleDragMove),document.removeEventListener("touchcancel",this.handleDragStop),this.options.stop(o,s)},this.handleDragMove=n=>{let o="touches"in n?n.touches[0].clientX:n.clientX,s="touches"in n?n.touches[0].clientY:n.clientY;window.getSelection()?.removeAllRanges(),this.options.move(o,s)},this.element=e,this.options={start:()=>{},stop:()=>{},move:()=>{},...t},this.start()}start(){this.isActive||(this.element.addEventListener("pointerdown",this.handleDragStart),Tc&&this.element.addEventListener("touchstart",this.handleDragStart),this.isActive=!0)}stop(){document.removeEventListener("pointerup",this.handleDragStop),document.removeEventListener("pointermove",this.handleDragMove),document.removeEventListener("pointercancel",this.handleDragStop),document.removeEventListener("touchend",this.handleDragStop),document.removeEventListener("touchmove",this.handleDragMove),document.removeEventListener("touchcancel",this.handleDragStop),this.element.removeEventListener("pointerdown",this.handleDragStart),Tc&&this.element.removeEventListener("touchstart",this.handleDragStart),this.isActive=!1,this.isDragging=!1}toggle(e){(e!==void 0?e:!this.isActive)?this.start():this.stop()}};var im="useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict";var am=(e=21)=>{let t="",n=crypto.getRandomValues(new Uint8Array(e|=0));for(;e--;)t+=im[n[e]&63];return t};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function dn(e,t,n){let o=s=>Object.is(s,-0)?0:s;return e<t?o(t):e>n?o(n):o(e)}function lm(e=""){return`${e}${am()}`}/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var cm="important",k2=" !"+cm,fs=Lo(class extends Un{constructor(e){if(super(e),e.type!==ln.ATTRIBUTE||e.name!=="style"||e.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(e){return Object.keys(e).reduce((t,n)=>{let o=e[n];return o==null?t:t+`${n=n.includes("-")?n:n.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${o};`},"")}update(e,[t]){let{style:n}=e.element;if(this.ft===void 0)return this.ft=new Set(Object.keys(t)),this.render(t);for(let o of this.ft)t[o]==null&&(this.ft.delete(o),o.includes("-")?n.removeProperty(o):n[o]=null);for(let o in t){let s=t[o];if(s!=null){this.ft.add(o);let r=typeof s=="string"&&s.endsWith(k2);o.includes("-")||r?n.setProperty(o,r?s.slice(0,-11):s,r?cm:""):n[o]=s}}return $t}});/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Oc(e,t,n){let o=(e-t)/n;return Math.abs(o-Math.round(o))>1e-9}var S2=()=>({observedAttributes:["min","max","step"],checkValidity(e){let t={message:"",isValid:!0,invalidKeys:[]},n=(o,s,r,i)=>{if(typeof document>"u")return"";let a=document.createElement("input");return a.type="range",a.min=String(s),a.max=String(r),a.step=String(i),a.value=String(o),a.checkValidity(),a.validationMessage};if(e.isRange){let o=e.minValue,s=e.maxValue;if(o<e.min)return t.isValid=!1,t.invalidKeys.push("rangeUnderflow"),t.message=n(o,e.min,e.max,e.step)||`Value must be greater than or equal to ${e.min}.`,t;if(s>e.max)return t.isValid=!1,t.invalidKeys.push("rangeOverflow"),t.message=n(s,e.min,e.max,e.step)||`Value must be less than or equal to ${e.max}.`,t;if(e.step&&e.step!==1){let r=Oc(o,e.min,e.step),i=Oc(s,e.min,e.step);if(r||i){t.isValid=!1,t.invalidKeys.push("stepMismatch");let a=r?o:s;return t.message=n(a,e.min,e.max,e.step)||`Value must be a multiple of ${e.step}.`,t}}}else{let o=e.value;if(o<e.min)return t.isValid=!1,t.invalidKeys.push("rangeUnderflow"),t.message=n(o,e.min,e.max,e.step)||`Value must be greater than or equal to ${e.min}.`,t;if(o>e.max)return t.isValid=!1,t.invalidKeys.push("rangeOverflow"),t.message=n(o,e.min,e.max,e.step)||`Value must be less than or equal to ${e.max}.`,t;if(e.step&&e.step!==1&&Oc(o,e.min,e.step))return t.isValid=!1,t.invalidKeys.push("stepMismatch"),t.message=n(o,e.min,e.max,e.step)||`Value must be a multiple of ${e.step}.`,t}return t}}),Me=class extends wt{constructor(){super(...arguments),this.draggableThumbMin=null,this.draggableThumbMax=null,this.hasSlotController=new Mo(this,"hint","label"),this.localize=new mt(this),this.activeThumb=null,this.lastTrackPosition=null,this.label="",this.hint="",this.minValue=0,this.maxValue=50,this.defaultValue=this.getAttribute("value")==null?this.minValue:Number(this.getAttribute("value")),this._value=null,this.range=!1,this.disabled=!1,this.readonly=!1,this.orientation="horizontal",this.size="m",this.min=0,this.max=100,this.step=1,this.tooltipDistance=8,this.tooltipPlacement="top",this.withMarkers=!1,this.withTooltip=!1,this.withLabel=!1,this.withHint=!1}static get validators(){return[...super.validators,S2()]}get focusableAnchor(){return this.isRange?this.thumbMin||this.slider:this.slider}get validationTarget(){return this.focusableAnchor}get value(){if(this.valueHasChanged){let t=this._value??this.minValue??0;return dn(t,this.min,this.max)}let e=this._value??this.defaultValue;return dn(e,this.min,this.max)}set value(e){e=Number(e)??this.minValue,this._value!==e&&(this.valueHasChanged=!0,this._value=e)}get isRange(){return this.range}handleSizeChange(){Gn(this.localName,this.size)}firstUpdated(e){super.firstUpdated(e),this.isRange?(this.draggableThumbMin=new ii(this.thumbMin,{start:()=>{this.activeThumb="min",this.trackBoundingClientRect=this.track.getBoundingClientRect(),this.valueWhenDraggingStarted=this.minValue,this.customStates.set("dragging",!0),this.showRangeTooltips()},move:(t,n)=>{this.setThumbValueFromCoordinates(t,n,"min")},stop:()=>{this.minValue!==this.valueWhenDraggingStarted&&(this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0),this.hideRangeTooltips(),this.customStates.set("dragging",!1),this.valueWhenDraggingStarted=void 0,this.activeThumb=null}}),this.draggableThumbMax=new ii(this.thumbMax,{start:()=>{this.activeThumb="max",this.trackBoundingClientRect=this.track.getBoundingClientRect(),this.valueWhenDraggingStarted=this.maxValue,this.customStates.set("dragging",!0),this.showRangeTooltips()},move:(t,n)=>{this.setThumbValueFromCoordinates(t,n,"max")},stop:()=>{this.maxValue!==this.valueWhenDraggingStarted&&(this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0),this.hideRangeTooltips(),this.customStates.set("dragging",!1),this.valueWhenDraggingStarted=void 0,this.activeThumb=null}}),this.draggableTrack=new ii(this.track,{start:(t,n)=>{if(this.trackBoundingClientRect=this.track.getBoundingClientRect(),this.activeThumb)this.valueWhenDraggingStarted=this.activeThumb==="min"?this.minValue:this.maxValue;else{let o=this.getValueFromCoordinates(t,n),s=Math.abs(o-this.minValue),r=Math.abs(o-this.maxValue);if(s===r)if(o>this.maxValue)this.activeThumb="max";else if(o<this.minValue)this.activeThumb="min";else{let i=this.localize.dir()==="rtl",a=this.orientation==="vertical",l=a?n:t,c=this.lastTrackPosition||l;this.lastTrackPosition=l;let p=l>c!==i&&!a||l<c&&a;this.activeThumb=p?"max":"min"}else this.activeThumb=s<=r?"min":"max";this.valueWhenDraggingStarted=this.activeThumb==="min"?this.minValue:this.maxValue}this.customStates.set("dragging",!0),this.setThumbValueFromCoordinates(t,n,this.activeThumb),this.showRangeTooltips()},move:(t,n)=>{this.activeThumb&&this.setThumbValueFromCoordinates(t,n,this.activeThumb)},stop:()=>{this.activeThumb&&(this.activeThumb==="min"?this.minValue:this.maxValue)!==this.valueWhenDraggingStarted&&(this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0),this.hideRangeTooltips(),this.customStates.set("dragging",!1),this.valueWhenDraggingStarted=void 0,this.activeThumb=null}})):this.draggableTrack=new ii(this.slider,{start:(t,n)=>{this.trackBoundingClientRect=this.track.getBoundingClientRect(),this.valueWhenDraggingStarted=this.value,this.customStates.set("dragging",!0),this.setValueFromCoordinates(t,n),this.showTooltip()},move:(t,n)=>{this.setValueFromCoordinates(t,n)},stop:()=>{this.value!==this.valueWhenDraggingStarted&&(this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0),this.hideTooltip(),this.customStates.set("dragging",!1),this.valueWhenDraggingStarted=void 0}})}willUpdate(e){this.isRange&&(e.has("minValue")||e.has("maxValue")||e.has("min")||e.has("max"))&&(this.minValue=dn(this.minValue,this.min,this.maxValue),this.maxValue=dn(this.maxValue,this.minValue,this.max)),super.willUpdate(e)}updated(e){if(this.isRange&&(e.has("minValue")||e.has("maxValue"))&&this.updateFormValue(),e.has("disabled")||e.has("readonly")){let t=!(this.disabled||this.readonly);this.isRange&&(this.draggableThumbMin&&this.draggableThumbMin.toggle(t),this.draggableThumbMax&&this.draggableThumbMax.toggle(t)),this.draggableTrack&&this.draggableTrack.toggle(t)}super.updated(e)}formDisabledCallback(e){this.disabled=e}formResetCallback(){this.isRange?(this.minValue=parseFloat(this.getAttribute("min-value")??String(this.min)),this.maxValue=parseFloat(this.getAttribute("max-value")??String(this.max))):(this._value=null,this.defaultValue=this.defaultValue??parseFloat(this.getAttribute("value")??String(this.min))),this.valueHasChanged=!1,this.hasInteracted=!1,super.formResetCallback()}clampAndRoundToStep(e){let t=Number(this.step),n=Number(this.min),o=Number(this.max);e=Math.round((e-n)/t)*t+n,e=dn(e,n,o);let s=r=>(String(r).split(".")[1]||"").replace(/0+$/g,"").length;return parseFloat(e.toFixed(Math.max(s(t),s(n))))}getPercentageFromValue(e){return(e-this.min)/(this.max-this.min)*100}getValueFromCoordinates(e,t){let n=this.localize.dir()==="rtl",o=this.orientation==="vertical",{top:s,right:r,bottom:i,left:a,height:l,width:c}=this.trackBoundingClientRect,p=o?t:e,d=o?{start:s,end:i,size:l}:{start:a,end:r,size:c},h=(o||n?d.end-p:p-d.start)/d.size;return this.clampAndRoundToStep(this.min+(this.max-this.min)*h)}handleBlur(){this.isRange?requestAnimationFrame(()=>{let e=this.shadowRoot?.activeElement;e===this.thumbMin||e===this.thumbMax||this.hideRangeTooltips()}):this.hideTooltip(),this.customStates.set("focused",!1),this.dispatchEvent(new FocusEvent("blur",{bubbles:!0,composed:!0}))}handleFocus(e){let t=e.target;this.isRange?(t===this.thumbMin?this.activeThumb="min":t===this.thumbMax&&(this.activeThumb="max"),this.showRangeTooltips()):this.showTooltip(),this.customStates.set("focused",!0),this.dispatchEvent(new FocusEvent("focus",{bubbles:!0,composed:!0}))}handleKeyDown(e){let t=this.localize.dir()==="rtl",n=e.target;if(this.disabled||this.readonly||this.isRange&&(n===this.thumbMin?this.activeThumb="min":n===this.thumbMax&&(this.activeThumb="max"),!this.activeThumb))return;let o=this.isRange?this.activeThumb==="min"?this.minValue:this.maxValue:this.value,s=o;switch(e.key){case"ArrowUp":case(t?"ArrowLeft":"ArrowRight"):e.preventDefault(),s=this.clampAndRoundToStep(o+this.step);break;case"ArrowDown":case(t?"ArrowRight":"ArrowLeft"):e.preventDefault(),s=this.clampAndRoundToStep(o-this.step);break;case"Home":e.preventDefault(),s=this.isRange&&this.activeThumb==="min"?this.min:this.isRange?this.minValue:this.min;break;case"End":e.preventDefault(),s=this.isRange&&this.activeThumb==="max"?this.max:this.isRange?this.maxValue:this.max;break;case"PageUp":e.preventDefault();let r=Math.max(o+(this.max-this.min)/10,o+this.step);s=this.clampAndRoundToStep(r);break;case"PageDown":e.preventDefault();let i=Math.min(o-(this.max-this.min)/10,o-this.step);s=this.clampAndRoundToStep(i);break;case"Enter":rm(e,this);return}s!==o&&(this.isRange?(this.activeThumb==="min"?s>this.maxValue?(this.maxValue=s,this.minValue=s):this.minValue=Math.max(this.min,s):s<this.minValue?(this.minValue=s,this.maxValue=s):this.maxValue=Math.min(this.max,s),this.updateFormValue()):this.value=dn(s,this.min,this.max),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0)}handleLabelPointerDown(e){e.preventDefault(),this.disabled||(this.isRange?this.thumbMin?.focus():this.slider.focus())}setValueFromCoordinates(e,t){let n=this.value;this.value=this.getValueFromCoordinates(e,t),this.value!==n&&this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))})}setThumbValueFromCoordinates(e,t,n){let o=this.getValueFromCoordinates(e,t),s=n==="min"?this.minValue:this.maxValue;n==="min"?o>this.maxValue?(this.maxValue=o,this.minValue=o):this.minValue=Math.max(this.min,o):o<this.minValue?(this.minValue=o,this.maxValue=o):this.maxValue=Math.min(this.max,o),s!==(n==="min"?this.minValue:this.maxValue)&&(this.updateFormValue(),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))}))}showTooltip(){this.withTooltip&&this.tooltip&&(this.tooltip.open=!0)}hideTooltip(){this.withTooltip&&this.tooltip&&(this.tooltip.open=!1)}showRangeTooltips(){if(!this.withTooltip)return;let e=this.shadowRoot?.getElementById("tooltip-thumb-min"),t=this.shadowRoot?.getElementById("tooltip-thumb-max");this.activeThumb==="min"?(e&&(e.open=!0),t&&(t.open=!1)):this.activeThumb==="max"&&(t&&(t.open=!0),e&&(e.open=!1))}hideRangeTooltips(){if(!this.withTooltip)return;let e=this.shadowRoot?.getElementById("tooltip-thumb-min"),t=this.shadowRoot?.getElementById("tooltip-thumb-max");e&&(e.open=!1),t&&(t.open=!1)}updateFormValue(e){if(this.isRange){let t=new FormData;t.append(this.name||"",String(this.minValue)),t.append(this.name||"",String(this.maxValue)),this.setValue(t,t);return}super.updateFormValue(e)}focus(){this.isRange?this.thumbMin?.focus():this.slider.focus()}blur(){if(this.isRange){for(let e of Mc())if(e===this.thumbMin){this.thumbMin.blur();break}else if(e===this.thumbMax){this.thumbMax.blur();break}}else this.slider.blur()}stepDown(){if(this.isRange){let e=this.clampAndRoundToStep(this.minValue-this.step);this.minValue=dn(e,this.min,this.maxValue),this.updateFormValue()}else{let e=this.clampAndRoundToStep(this.value-this.step);this.value=e}}stepUp(){if(this.isRange){let e=this.clampAndRoundToStep(this.maxValue+this.step);this.maxValue=dn(e,this.minValue,this.max),this.updateFormValue()}else{let e=this.clampAndRoundToStep(this.value+this.step);this.value=e}}render(){let e=this.hasSlotController.test("label","withLabel"),t=this.hasSlotController.test("hint","withHint"),n=this.label?!0:!!e,o=this.hint?!0:!!t,s=this.hasSlotController.test("reference"),r=qe({xs:this.size==="xs",s:this.size==="s"||this.size==="small",m:this.size==="m"||this.size==="medium",l:this.size==="l"||this.size==="large",xl:this.size==="xl",small:this.size==="small"||this.size==="s",medium:this.size==="medium"||this.size==="m",large:this.size==="large"||this.size==="l",horizontal:this.orientation==="horizontal",vertical:this.orientation==="vertical",disabled:this.disabled}),i=[];if(this.withMarkers)for(let u=this.min;u<=this.max;u+=this.step)i.push(this.getPercentageFromValue(u));let a=me`
      <label
        id="label"
        part="label"
        for=${this.isRange?"thumb-min":"text-box"}
        class=${qe({vh:!n,"has-label":n})}
        @pointerdown=${this.handleLabelPointerDown}
      >
        <slot name="label">${this.label}</slot>
      </label>
    `,l=me`
      <div
        id="hint"
        part="hint"
        class=${qe({"has-slotted":o})}
      >
        <slot name="hint">${this.hint}</slot>
      </div>
    `,c=this.withMarkers?me`
          <div id="markers" part="markers">
            ${i.map(u=>me`<span part="marker" class="marker" style=${fs({"--position":`${u}%`})}></span>`)}
          </div>
        `:"",p=s?me`
          <div id="references" part="references" aria-hidden="true">
            <slot name="reference"></slot>
          </div>
        `:"",d=(u,h)=>this.withTooltip?me`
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
          `:"";if(this.isRange){let u=dn(this.getPercentageFromValue(this.minValue),0,100),h=dn(this.getPercentageFromValue(this.maxValue),0,100);return me`
        ${a}

        <div id="slider" part="slider" class=${r}>
          <div id="track" part="track">
            <div
              id="indicator"
              part="indicator"
              style=${fs({"--start":`${Math.min(u,h)}%`,"--end":`${Math.max(u,h)}%`})}
            ></div>

            ${c}

            <span
              id="thumb-min"
              part="thumb thumb-min"
              style=${fs({"--position":`${u}%`})}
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
              style=${fs({"--position":`${h}%`})}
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
      `}else{let u=dn(this.getPercentageFromValue(this.value),0,100),h=dn(this.getPercentageFromValue(typeof this.indicatorOffset=="number"?this.indicatorOffset:this.min),0,100);return me`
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
              style=${fs({"--start":`${h}%`,"--end":`${u}%`})}
            ></div>

            ${c}
            <span id="thumb" part="thumb" style=${fs({"--position":`${u}%`})}></span>
          </div>

          ${p} ${l}
        </div>

        ${d("thumb",this.value)}
      `}}};Me.formAssociated=!0;Me.observeSlots=!0;Me.css=[Zn,Ws,sm];x([Se("#slider")],Me.prototype,"slider",2);x([Se("#thumb")],Me.prototype,"thumb",2);x([Se("#thumb-min")],Me.prototype,"thumbMin",2);x([Se("#thumb-max")],Me.prototype,"thumbMax",2);x([Se("#track")],Me.prototype,"track",2);x([Se("#tooltip")],Me.prototype,"tooltip",2);x([$()],Me.prototype,"label",2);x([$({attribute:"hint"})],Me.prototype,"hint",2);x([$({reflect:!0})],Me.prototype,"name",2);x([$({type:Number,attribute:"min-value"})],Me.prototype,"minValue",2);x([$({type:Number,attribute:"max-value"})],Me.prototype,"maxValue",2);x([$({attribute:"value",reflect:!0,type:Number})],Me.prototype,"defaultValue",2);x([rt()],Me.prototype,"value",1);x([$({type:Boolean,reflect:!0})],Me.prototype,"range",2);x([$({type:Boolean})],Me.prototype,"disabled",2);x([$({type:Boolean,reflect:!0})],Me.prototype,"readonly",2);x([$({reflect:!0})],Me.prototype,"orientation",2);x([$({reflect:!0})],Me.prototype,"size",2);x([$e("size")],Me.prototype,"handleSizeChange",1);x([$({attribute:"indicator-offset",type:Number})],Me.prototype,"indicatorOffset",2);x([$({type:Number})],Me.prototype,"min",2);x([$({type:Number})],Me.prototype,"max",2);x([$({type:Number})],Me.prototype,"step",2);x([$({type:Boolean})],Me.prototype,"autofocus",2);x([$({attribute:"tooltip-distance",type:Number})],Me.prototype,"tooltipDistance",2);x([$({attribute:"tooltip-placement",reflect:!0})],Me.prototype,"tooltipPlacement",2);x([$({attribute:"with-markers",type:Boolean})],Me.prototype,"withMarkers",2);x([$({attribute:"with-tooltip",type:Boolean})],Me.prototype,"withTooltip",2);x([$({attribute:"with-label",type:Boolean})],Me.prototype,"withLabel",2);x([$({attribute:"with-hint",type:Boolean})],Me.prototype,"withHint",2);x([$({attribute:!1})],Me.prototype,"valueFormatter",2);Me=x([He("wa-slider")],Me);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var dm=Ee`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function pm(e,t){for(;t;){if(t===e)return!0;t instanceof Element&&t.assignedSlot?t=t.assignedSlot:t.parentNode?t=t.parentNode:t instanceof ShadowRoot?t=t.host:t=null}return!1}var it=class extends Ke{constructor(){super(...arguments),this.dismissedByPress=!1,this.placement="top",this.disabled=!1,this.distance=8,this.open=!1,this.skidding=0,this.showDelay=150,this.hideDelay=0,this.trigger="hover focus",this.withoutArrow=!1,this.for=null,this.anchor=null,this.eventController=new AbortController,this.handleBlur=()=>{this.dismissedByPress=!1,this.hasTrigger("focus")&&this.hide()},this.handleClick=e=>{if(this.hasTrigger("click")){this.open?this.hide():this.show();return}this.hasTrigger("manual")||e.detail===0&&this.lightDismiss()},this.handleFocus=()=>{this.dismissedByPress||this.hasTrigger("focus")&&this.show()},this.handlePointerDown=e=>{e.pointerType==="touch"||this.hasTrigger("click")||this.hasTrigger("manual")||this.lightDismiss()},this.handleDocumentKeyDown=e=>{this.hasTrigger("manual")||e.key==="Escape"&&this.open&&ya(this)&&(e.preventDefault(),e.stopPropagation(),this.hide())},this.handleDocumentClick=e=>{this.hasTrigger("manual")||this.anchor&&e.composedPath().includes(this.anchor)||this.hide()},this.handleMouseOver=()=>{this.dismissedByPress||this.hasTrigger("hover")&&(clearTimeout(this.hoverTimeout),this.hoverTimeout=window.setTimeout(()=>this.show(),this.showDelay))},this.handleMouseOut=e=>{let t=e.relatedTarget,n=!!(t&&this.anchor&&pm(this.anchor,t)),o=!!(t&&pm(this,t));n||o||(this.dismissedByPress=!1,this.hasTrigger("hover")&&(clearTimeout(this.hoverTimeout),this.hoverTimeout=window.setTimeout(()=>{this.hide()},this.hideDelay)))}}connectedCallback(){super.connectedCallback(),typeof document<"u"&&(this.eventController.signal.aborted&&(this.eventController=new AbortController),this.addEventListener("mouseout",this.handleMouseOut),this.dismissedByPress=!1,this.open&&(this.open=!1,this.updateComplete.then(()=>{this.disabled||(this.open=!0)})),this.id||(this.id=lm("wa-tooltip-")),this.for&&this.anchor?(this.anchor=null,this.handleForChange()):this.for&&this.handleForChange())}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("keydown",this.handleDocumentKeyDown),document.removeEventListener("click",this.handleDocumentClick),Ks(this),this.eventController.abort(null),this.anchor&&this.removeFromAriaLabelledBy(this.anchor,this.id)}firstUpdated(e){this.body.hidden=!this.open,this.open&&(this.popup.active=!0,this.popup.reposition()),super.firstUpdated(e)}lightDismiss(){clearTimeout(this.hoverTimeout),this.dismissedByPress=!0,this.hide()}hasTrigger(e){return this.trigger.split(" ").includes(e)}addToAriaLabelledBy(e,t){let o=(e.getAttribute("aria-labelledby")||"").split(/\s+/).filter(Boolean);o.includes(t)||(o.push(t),e.setAttribute("aria-labelledby",o.join(" ")))}removeFromAriaLabelledBy(e,t){let s=(e.getAttribute("aria-labelledby")||"").split(/\s+/).filter(Boolean).filter(r=>r!==t);s.length>0?e.setAttribute("aria-labelledby",s.join(" ")):e.removeAttribute("aria-labelledby")}async handleOpenChange(){if(this.open){if(this.disabled){this.open=!1;return}let e=new Us;if(this.dispatchEvent(e),e.defaultPrevented){this.open=!1;return}this.hasTrigger("manual")||(document.addEventListener("keydown",this.handleDocumentKeyDown,{signal:this.eventController.signal}),document.addEventListener("click",this.handleDocumentClick,{signal:this.eventController.signal}),va(this)),this.body.hidden=!1,this.popup.active=!0,await qs(this.popup.popup,"show-with-scale"),this.popup.reposition(),this.dispatchEvent(new Xs)}else{let e=new Gs;if(this.dispatchEvent(e),e.defaultPrevented){this.open=!0;return}document.removeEventListener("keydown",this.handleDocumentKeyDown),document.removeEventListener("click",this.handleDocumentClick),Ks(this),await qs(this.popup.popup,"hide-with-scale"),this.popup.active=!1,this.body.hidden=!0,this.dispatchEvent(new Zs)}}handleForChange(){let e=this.getRootNode?.();if(!e)return;let t=this.for?e.getElementById?.(this.for):null,n=this.anchor;if(t===n)return;this.dismissedByPress=!1;let{signal:o}=this.eventController;t&&(this.addToAriaLabelledBy(t,this.id),t.addEventListener("blur",this.handleBlur,{capture:!0,signal:o}),t.addEventListener("focus",this.handleFocus,{capture:!0,signal:o}),t.addEventListener("click",this.handleClick,{signal:o}),t.addEventListener("pointerdown",this.handlePointerDown,{signal:o}),t.addEventListener("mouseover",this.handleMouseOver,{signal:o}),t.addEventListener("mouseout",this.handleMouseOut,{signal:o})),n&&(this.removeFromAriaLabelledBy(n,this.id),n.removeEventListener("blur",this.handleBlur,{capture:!0}),n.removeEventListener("focus",this.handleFocus,{capture:!0}),n.removeEventListener("click",this.handleClick),n.removeEventListener("pointerdown",this.handlePointerDown),n.removeEventListener("mouseover",this.handleMouseOver),n.removeEventListener("mouseout",this.handleMouseOut)),this.anchor=t}async handleOptionsChange(){this.hasUpdated&&(await this.updateComplete,this.popup.reposition())}handleDisabledChange(){this.disabled&&this.open&&this.hide()}async show(){if(!(this.open||this.disabled))return this.open=!0,co(this,"wa-after-show")}async hide(){if(this.open)return this.open=!1,co(this,"wa-after-hide")}render(){return me`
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
    `}};it.css=dm;it.dependencies={"wa-popup":je};x([Se("slot:not([name])")],it.prototype,"defaultSlot",2);x([Se(".body")],it.prototype,"body",2);x([Se("wa-popup")],it.prototype,"popup",2);x([$()],it.prototype,"placement",2);x([$({type:Boolean,reflect:!0})],it.prototype,"disabled",2);x([$({type:Number})],it.prototype,"distance",2);x([$({type:Boolean,reflect:!0})],it.prototype,"open",2);x([$({type:Number})],it.prototype,"skidding",2);x([$({attribute:"show-delay",type:Number})],it.prototype,"showDelay",2);x([$({attribute:"hide-delay",type:Number})],it.prototype,"hideDelay",2);x([$()],it.prototype,"trigger",2);x([$({attribute:"without-arrow",type:Boolean,reflect:!0})],it.prototype,"withoutArrow",2);x([$()],it.prototype,"for",2);x([rt()],it.prototype,"anchor",2);x([$e("open",{waitUntilFirstUpdate:!0})],it.prototype,"handleOpenChange",1);x([$e("for")],it.prototype,"handleForChange",1);x([$e(["distance","placement","skidding"])],it.prototype,"handleOptionsChange",1);x([$e("disabled")],it.prototype,"handleDisabledChange",1);it=x([He("wa-tooltip")],it);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var um=Ee`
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
 */var hm=Lo(class extends Un{constructor(e){if(super(e),e.type!==ln.PROPERTY&&e.type!==ln.ATTRIBUTE&&e.type!==ln.BOOLEAN_ATTRIBUTE)throw Error("The `live` directive is not allowed on child or event bindings");if(!uh(e))throw Error("`live` bindings can only contain a single expression")}render(e){return e}update(e,[t]){if(t===$t||t===Xe)return t;let n=e.element,o=e.name;if(e.type===ln.PROPERTY){if(t===n[o])return $t}else if(e.type===ln.BOOLEAN_ATTRIBUTE){if(!!t===n.hasAttribute(o))return $t}else if(e.type===ln.ATTRIBUTE&&n.getAttribute(o)===t+"")return $t;return hh(e),t}});/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ft=class extends wt{constructor(){super(...arguments),this.hasSlotController=new Mo(this,"hint"),this.localize=new mt(this),this.title="",this.name=null,this._value=this.getAttribute("value")??null,this.size="m",this.disabled=!1,this._checked=null,this.defaultChecked=this.hasAttribute("checked"),this.required=!1,this.hint="",this.withHint=!1}static get validators(){return[...super.validators,ua()]}get value(){return this._value??"on"}set value(e){this._value=e}handleSizeChange(){Gn(this.localName,this.size)}get checked(){return this.valueHasChanged?!!this._checked:this._checked??this.defaultChecked}set checked(e){this._checked=!!e,this.valueHasChanged=!0}handleClick(){this.hasInteracted=!0,this.checked=!this.checked,this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))})}handleKeyDown(e){let t=this.localize.dir()==="rtl";if(e.key==="ArrowLeft"){if(e.preventDefault(),this.checked===t)return;this.checked=t,this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0})),this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))})}if(e.key==="ArrowRight"){if(e.preventDefault(),this.checked===!t)return;this.checked=!t,this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0})),this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))})}}willUpdate(e){super.willUpdate(e),(e.has("value")||e.has("checked")||e.has("defaultChecked")||e.has("disabled"))&&this.handleValueOrCheckedChange()}handleValueOrCheckedChange(){if(this.didSSR&&!this.hasUpdated){this.updateComplete.then(()=>{this.handleValueOrCheckedChange()});return}this.setValue(this.checked?this.value:null,this._value),this.updateValidity()}handleStateChange(){this.hasUpdated&&(this.input.checked=this.checked),this.customStates.set("checked",this.checked),this.updateValidity()}handleDisabledChange(){this.updateValidity()}click(){this.input.click()}focus(e){this.input.focus(e)}blur(){this.input.blur()}setValue(e,t){if(!this.checked){this.internals.setFormValue(null,null);return}this.internals.setFormValue(e??"on",t)}formResetCallback(){this._checked=null,super.formResetCallback(),this.handleValueOrCheckedChange()}render(){let e=this.hasSlotController.test("hint","withHint"),t=this.hint?!0:!!e,n=this.didSSR&&!this.hasUpdated?this.checked:this.defaultChecked,o=this.didSSR&&!this.hasUpdated?null:hm(this.checked);return me`
      <label
        part="base switch"
        class=${qe({checked:this.checked,disabled:this.disabled})}
      >
        <input
          class="input"
          type="checkbox"
          title=${this.title}
          name=${Gt(this.name)}
          value=${Gt(this.value)}
          .checked=${Gt(o)}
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
    `}};ft.shadowRootOptions={...wt.shadowRootOptions,delegatesFocus:!0};ft.css=[Ws,Zn,um];x([Se('input[type="checkbox"]')],ft.prototype,"input",2);x([$()],ft.prototype,"title",2);x([$({reflect:!0})],ft.prototype,"name",2);x([$({reflect:!0})],ft.prototype,"value",1);x([$({reflect:!0})],ft.prototype,"size",2);x([$e("size")],ft.prototype,"handleSizeChange",1);x([$({type:Boolean})],ft.prototype,"disabled",2);x([$({type:Boolean,attribute:!1})],ft.prototype,"checked",1);x([$({type:Boolean,attribute:"checked",reflect:!0})],ft.prototype,"defaultChecked",2);x([$({type:Boolean,reflect:!0})],ft.prototype,"required",2);x([$({attribute:"hint"})],ft.prototype,"hint",2);x([$({attribute:"with-hint",type:Boolean})],ft.prototype,"withHint",2);x([$e(["checked","defaultChecked"])],ft.prototype,"handleStateChange",1);x([$e("disabled",{waitUntilFirstUpdate:!0})],ft.prototype,"handleDisabledChange",1);ft=x([He("wa-switch")],ft);ft.disableWarning?.("change-in-update");/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var mm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M213.66,101.66l-80,80a8,8,0,0,1-11.32,0l-80-80A8,8,0,0,1,53.66,90.34L128,164.69l74.34-74.35a8,8,0,0,1,11.32,11.32Z"/></svg>';var fm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M213.66,165.66a8,8,0,0,1-11.32,0L128,91.31,53.66,165.66a8,8,0,0,1-11.32-11.32l80-80a8,8,0,0,1,11.32,0l80,80A8,8,0,0,1,213.66,165.66Z"/></svg>';var gm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M165.66,202.34a8,8,0,0,1-11.32,11.32l-80-80a8,8,0,0,1,0-11.32l80-80a8,8,0,0,1,11.32,11.32L91.31,128Z"/></svg>';var bm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M181.66,133.66l-80,80a8,8,0,0,1-11.32-11.32L164.69,128,90.34,53.66a8,8,0,0,1,11.32-11.32l80,80A8,8,0,0,1,181.66,133.66Z"/></svg>';var wm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M229.66,77.66l-128,128a8,8,0,0,1-11.32,0l-56-56a8,8,0,0,1,11.32-11.32L96,188.69,218.34,66.34a8,8,0,0,1,11.32,11.32Z"/></svg>';var vm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z"/></svg>';var ym='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M165.66,101.66,139.31,128l26.35,26.34a8,8,0,0,1-11.32,11.32L128,139.31l-26.34,26.35a8,8,0,0,1-11.32-11.32L116.69,128,90.34,101.66a8,8,0,0,1,11.32-11.32L128,116.69l26.34-26.35a8,8,0,0,1,11.32,11.32ZM232,128A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88,88,0,1,0-88,88A88.1,88.1,0,0,0,216,128Z"/></svg>';var xm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M224,128a8,8,0,0,1-8,8H40a8,8,0,0,1,0-16H216A8,8,0,0,1,224,128Z"/></svg>';var km='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M224,128a8,8,0,0,1-8,8H136v80a8,8,0,0,1-16,0V136H40a8,8,0,0,1,0-16h80V40a8,8,0,0,1,16,0v80h80A8,8,0,0,1,224,128Z"/></svg>';var Sm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M247.31,124.76c-.35-.79-8.82-19.58-27.65-38.41C194.57,61.26,162.88,48,128,48S61.43,61.26,36.34,86.35C17.51,105.18,9,124,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208s66.57-13.26,91.66-38.34c18.83-18.83,27.3-37.61,27.65-38.4A8,8,0,0,0,247.31,124.76ZM128,192c-30.78,0-57.67-11.19-79.93-33.25A133.47,133.47,0,0,1,25,128,133.33,133.33,0,0,1,48.07,97.25C70.33,75.19,97.22,64,128,64s57.67,11.19,79.93,33.25A133.46,133.46,0,0,1,231.05,128C223.84,141.46,192.43,192,128,192Zm0-112a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Z"/></svg>';var Cm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M53.92,34.62A8,8,0,1,0,42.08,45.38L61.32,66.55C25,88.84,9.38,123.2,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208a127.11,127.11,0,0,0,52.07-10.83l22,24.21a8,8,0,1,0,11.84-10.76Zm47.33,75.84,41.67,45.85a32,32,0,0,1-41.67-45.85ZM128,192c-30.78,0-57.67-11.19-79.93-33.25A133.16,133.16,0,0,1,25,128c4.69-8.79,19.66-33.39,47.35-49.38l18,19.75a48,48,0,0,0,63.66,70l14.73,16.2A112,112,0,0,1,128,192Zm6-95.43a8,8,0,0,1,3-15.72,48.16,48.16,0,0,1,38.77,42.64,8,8,0,0,1-7.22,8.71,6.39,6.39,0,0,1-.75,0,8,8,0,0,1-8-7.26A32.09,32.09,0,0,0,134,96.57Zm113.28,34.69c-.42.94-10.55,23.37-33.36,43.8a8,8,0,1,1-10.67-11.92A132.77,132.77,0,0,0,231.05,128a133.15,133.15,0,0,0-23.12-30.77C185.67,75.19,158.78,64,128,64a118.37,118.37,0,0,0-19.36,1.57A8,8,0,1,1,106,49.79,134,134,0,0,1,128,48c34.88,0,66.57,13.26,91.66,38.35,18.83,18.83,27.3,37.62,27.65,38.41A8,8,0,0,1,247.31,131.26Z"/></svg>';var Em='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M104,60A12,12,0,1,1,92,48,12,12,0,0,1,104,60Zm60,12a12,12,0,1,0-12-12A12,12,0,0,0,164,72ZM92,116a12,12,0,1,0,12,12A12,12,0,0,0,92,116Zm72,0a12,12,0,1,0,12,12A12,12,0,0,0,164,116ZM92,184a12,12,0,1,0,12,12A12,12,0,0,0,92,184Zm72,0a12,12,0,1,0,12,12A12,12,0,0,0,164,184Z"/></svg>';var $m='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M140,128a12,12,0,1,1-12-12A12,12,0,0,1,140,128Zm56-12a12,12,0,1,0,12,12A12,12,0,0,0,196,116ZM60,116a12,12,0,1,0,12,12A12,12,0,0,0,60,116Z"/></svg>';var Lm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M205.66,117.66a8,8,0,0,1-11.32,0L136,59.31V216a8,8,0,0,1-16,0V59.31L61.66,117.66a8,8,0,0,1-11.32-11.32l72-72a8,8,0,0,1,11.32,0l72,72A8,8,0,0,1,205.66,117.66Z"/></svg>';var Am='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M205.66,149.66l-72,72a8,8,0,0,1-11.32,0l-72-72a8,8,0,0,1,11.32-11.32L120,196.69V40a8,8,0,0,1,16,0V196.69l58.34-58.35a8,8,0,0,1,11.32,11.32Z"/></svg>';var Mm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M224,128a8,8,0,0,1-8,8H59.31l58.35,58.34a8,8,0,0,1-11.32,11.32l-72-72a8,8,0,0,1,0-11.32l72-72a8,8,0,0,1,11.32,11.32L59.31,120H216A8,8,0,0,1,224,128Z"/></svg>';var Tm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M221.66,133.66l-72,72a8,8,0,0,1-11.32-11.32L196.69,136H40a8,8,0,0,1,0-16H196.69L138.34,61.66a8,8,0,0,1,11.32-11.32l72,72A8,8,0,0,1,221.66,133.66Z"/></svg>';var Om='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M216,48H176V40a24,24,0,0,0-24-24H104A24,24,0,0,0,80,40v8H40a8,8,0,0,0,0,16h8V208a16,16,0,0,0,16,16H192a16,16,0,0,0,16-16V64h8a8,8,0,0,0,0-16ZM96,40a8,8,0,0,1,8-8h48a8,8,0,0,1,8,8v8H96Zm96,168H64V64H192ZM112,104v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Zm48,0v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Z"/></svg>';var Rm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M227.31,73.37,182.63,28.68a16,16,0,0,0-22.63,0L36.69,152A15.86,15.86,0,0,0,32,163.31V208a16,16,0,0,0,16,16H92.69A15.86,15.86,0,0,0,104,219.31L227.31,96a16,16,0,0,0,0-22.63ZM92.69,208H48V163.31l88-88L180.69,120ZM192,108.68,147.31,64l24-24L216,84.68Z"/></svg>';var _m='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M224,128a96,96,0,0,1-94.71,96H128A95.38,95.38,0,0,1,62.1,197.8a8,8,0,0,1,11-11.63A80,80,0,1,0,71.43,71.39a3.07,3.07,0,0,1-.26.25L44.59,96H72a8,8,0,0,1,0,16H24a8,8,0,0,1-8-8V56a8,8,0,0,1,16,0V85.8L60.25,60A96,96,0,0,1,224,128Z"/></svg>';var Pm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M178.48,115.7A44,44,0,0,0,148,40H80a8,8,0,0,0-8,8V200a8,8,0,0,0,8,8h80a48,48,0,0,0,18.48-92.3ZM88,56h60a28,28,0,0,1,0,56H88Zm72,136H88V128h72a32,32,0,0,1,0,64Z"/></svg>';var Im='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M200,56a8,8,0,0,1-8,8H157.77L115.1,192H144a8,8,0,0,1,0,16H64a8,8,0,0,1,0-16H98.23L140.9,64H112a8,8,0,0,1,0-16h80A8,8,0,0,1,200,56Z"/></svg>';var zm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M200,224a8,8,0,0,1-8,8H64a8,8,0,0,1,0-16H192A8,8,0,0,1,200,224Zm-72-24a64.07,64.07,0,0,0,64-64V56a8,8,0,0,0-16,0v80a48,48,0,0,1-96,0V56a8,8,0,0,0-16,0v80A64.07,64.07,0,0,0,128,200Z"/></svg>';var Nm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M87.24,52.59a8,8,0,0,0-14.48,0l-64,136a8,8,0,1,0,14.48,6.81L39.9,160h80.2l16.66,35.4a8,8,0,1,0,14.48-6.81ZM47.43,144,80,74.79,112.57,144ZM200,96c-12.76,0-22.73,3.47-29.63,10.32a8,8,0,0,0,11.26,11.36c3.8-3.77,10-5.68,18.37-5.68,13.23,0,24,9,24,20v3.22A42.76,42.76,0,0,0,200,128c-22.06,0-40,16.15-40,36s17.94,36,40,36a42.73,42.73,0,0,0,24-7.25,8,8,0,0,0,16-.75V132C240,112.15,222.06,96,200,96Zm0,88c-13.23,0-24-9-24-20s10.77-20,24-20,24,9,24,20S213.23,184,200,184Z"/></svg>';var Fm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M32,64a8,8,0,0,1,8-8H216a8,8,0,0,1,0,16H40A8,8,0,0,1,32,64Zm8,48H168a8,8,0,0,0,0-16H40a8,8,0,0,0,0,16Zm176,24H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm-48,40H40a8,8,0,0,0,0,16H168a8,8,0,0,0,0-16Z"/></svg>';var Bm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M32,64a8,8,0,0,1,8-8H216a8,8,0,0,1,0,16H40A8,8,0,0,1,32,64ZM64,96a8,8,0,0,0,0,16H192a8,8,0,0,0,0-16Zm152,40H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm-24,40H64a8,8,0,0,0,0,16H192a8,8,0,0,0,0-16Z"/></svg>';var Dm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M32,64a8,8,0,0,1,8-8H216a8,8,0,0,1,0,16H40A8,8,0,0,1,32,64ZM216,96H88a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm0,40H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm0,40H88a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Z"/></svg>';var Hm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M32,64a8,8,0,0,1,8-8H216a8,8,0,0,1,0,16H40A8,8,0,0,1,32,64ZM216,96H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm0,40H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm0,40H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Z"/></svg>';/*! Phosphor Icons, MIT License, Copyright (c) 2023 Phosphor Icons. https://phosphoricons.com */var Ma={"chevron-down":mm,"chevron-up":fm,"chevron-left":gm,"chevron-right":bm,check:wm,xmark:vm,"circle-xmark":ym,minus:xm,plus:km,eye:Sm,"eye-slash":Cm,"grip-vertical":Em,ellipsis:$m,"arrow-up":Lm,"arrow-down":Am,"arrow-left":Mm,"arrow-right":Tm,trash:Om,pencil:Rm,undo:_m,"text-b":Pm,"text-italic":Im,"text-underline":zm,"text-aa":Nm,"text-align-left":Fm,"text-align-center":Bm,"text-align-right":Dm,"text-align-justify":Hm},jm=e=>`data:image/svg+xml,${encodeURIComponent(e)}`;ba("system",{resolver:(e,t,n,o)=>Ma[e]?jm(Ma[e]):Xr.resolver(e,t,n,o),mutator:e=>e.setAttribute("fill","currentColor")});ba("default",{resolver:e=>jm(Ma[e]??Ma.ellipsis),mutator:e=>e.setAttribute("fill","currentColor")});var Vm=matchMedia("(prefers-color-scheme: dark)"),Wm=()=>document.documentElement.classList.toggle("wa-dark",Vm.matches);Wm();Vm.addEventListener("change",Wm);var Rc={home:'<path d="M219.31,108.68l-80-80a16,16,0,0,0-22.62,0l-80,80A15.87,15.87,0,0,0,32,120v96a8,8,0,0,0,8,8h64a8,8,0,0,0,8-8V160h32v56a8,8,0,0,0,8,8h64a8,8,0,0,0,8-8V120A15.87,15.87,0,0,0,219.31,108.68ZM208,208H160V152a8,8,0,0,0-8-8H104a8,8,0,0,0-8,8v56H48V120l80-80,80,80Z"/>',active:'<path d="M232.07,186.76a80,80,0,0,0-62.5-114.17A80,80,0,1,0,23.93,138.76l-7.27,24.71a16,16,0,0,0,19.87,19.87l24.71-7.27a80.39,80.39,0,0,0,25.18,7.35,80,80,0,0,0,108.34,40.65l24.71,7.27a16,16,0,0,0,19.87-19.86ZM62,159.5a8.28,8.28,0,0,0-2.26.32L32,168l8.17-27.76a8,8,0,0,0-.63-6,64,64,0,1,1,26.26,26.26A8,8,0,0,0,62,159.5Zm153.79,28.73L224,216l-27.76-8.17a8,8,0,0,0-6,.63,64.05,64.05,0,0,1-85.87-24.88A79.93,79.93,0,0,0,174.7,89.71a64,64,0,0,1,41.75,92.48A8,8,0,0,0,215.82,188.23Z"/>',newposts:'<path d="M197.58,129.06,146,110l-19-51.62a15.92,15.92,0,0,0-29.88,0L78,110l-51.62,19a15.92,15.92,0,0,0,0,29.88L78,178l19,51.62a15.92,15.92,0,0,0,29.88,0L146,178l51.62-19a15.92,15.92,0,0,0,0-29.88ZM137,164.22a8,8,0,0,0-4.74,4.74L112,223.85,91.78,169A8,8,0,0,0,87,164.22L32.15,144,87,123.78A8,8,0,0,0,91.78,119L112,64.15,132.22,119a8,8,0,0,0,4.74,4.74L191.85,144ZM144,40a8,8,0,0,1,8-8h16V16a8,8,0,0,1,16,0V32h16a8,8,0,0,1,0,16H184V64a8,8,0,0,1-16,0V48H152A8,8,0,0,1,144,40ZM248,88a8,8,0,0,1-8,8h-8v8a8,8,0,0,1-16,0V96h-8a8,8,0,0,1,0-16h8V72a8,8,0,0,1,16,0v8h8A8,8,0,0,1,248,88Z"/>',members:'<path d="M117.25,157.92a60,60,0,1,0-66.5,0A95.83,95.83,0,0,0,3.53,195.63a8,8,0,1,0,13.4,8.74,80,80,0,0,1,134.14,0,8,8,0,0,0,13.4-8.74A95.83,95.83,0,0,0,117.25,157.92ZM40,108a44,44,0,1,1,44,44A44.05,44.05,0,0,1,40,108Zm210.14,98.7a8,8,0,0,1-11.07-2.33A79.83,79.83,0,0,0,172,168a8,8,0,0,1,0-16,44,44,0,1,0-16.34-84.87,8,8,0,1,1-5.94-14.85,60,60,0,0,1,55.53,105.64,95.83,95.83,0,0,1,47.22,37.71A8,8,0,0,1,250.14,206.7Z"/>',statslink:'<path d="M224,200h-8V40a8,8,0,0,0-8-8H152a8,8,0,0,0-8,8V80H96a8,8,0,0,0-8,8v40H48a8,8,0,0,0-8,8v64H32a8,8,0,0,0,0,16H224a8,8,0,0,0,0-16ZM160,48h40V200H160ZM104,96h40V200H104ZM56,144H88v56H56Z"/>',help:'<path d="M140,180a12,12,0,1,1-12-12A12,12,0,0,1,140,180ZM128,72c-22.06,0-40,16.15-40,36v4a8,8,0,0,0,16,0v-4c0-11,10.77-20,24-20s24,9,24,20-10.77,20-24,20a8,8,0,0,0-8,8v8a8,8,0,0,0,16,0v-.72c18.24-3.35,32-17.9,32-35.28C168,88.15,150.06,72,128,72Zm104,56A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88,88,0,1,0-88,88A88.1,88.1,0,0,0,216,128Z"/>',searchlink:'<path d="M229.66,218.34l-50.07-50.06a88.11,88.11,0,1,0-11.31,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z"/>',account:'<path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24ZM74.08,197.5a64,64,0,0,1,107.84,0,87.83,87.83,0,0,1-107.84,0ZM96,120a32,32,0,1,1,32,32A32,32,0,0,1,96,120Zm97.76,66.41a79.66,79.66,0,0,0-36.06-28.75,48,48,0,1,0-59.4,0,79.66,79.66,0,0,0-36.06,28.75,88,88,0,1,1,131.52,0Z"/>',settings:'<path d="M128,80a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Zm109.94-52.79a8,8,0,0,0-3.89-5.4l-29.83-17-.12-33.62a8,8,0,0,0-2.83-6.08,111.91,111.91,0,0,0-36.72-20.67,8,8,0,0,0-6.46.59L128,41.85,97.88,25a8,8,0,0,0-6.47-.6A112.1,112.1,0,0,0,54.73,45.15a8,8,0,0,0-2.83,6.07l-.15,33.65-29.83,17a8,8,0,0,0-3.89,5.4,106.47,106.47,0,0,0,0,41.56,8,8,0,0,0,3.89,5.4l29.83,17,.12,33.62a8,8,0,0,0,2.83,6.08,111.91,111.91,0,0,0,36.72,20.67,8,8,0,0,0,6.46-.59L128,214.15,158.12,231a7.91,7.91,0,0,0,3.9,1,8.09,8.09,0,0,0,2.57-.42,112.1,112.1,0,0,0,36.68-20.73,8,8,0,0,0,2.83-6.07l.15-33.65,29.83-17a8,8,0,0,0,3.89-5.4A106.47,106.47,0,0,0,237.94,107.21Zm-15,34.91-28.57,16.25a8,8,0,0,0-3,3c-.58,1-1.19,2.06-1.81,3.06a7.94,7.94,0,0,0-1.22,4.21l-.15,32.25a95.89,95.89,0,0,1-25.37,14.3L134,199.13a8,8,0,0,0-3.91-1h-.19c-1.21,0-2.43,0-3.64,0a8.08,8.08,0,0,0-4.1,1l-28.84,16.1A96,96,0,0,1,67.88,201l-.11-32.2a8,8,0,0,0-1.22-4.22c-.62-1-1.23-2-1.8-3.06a8.09,8.09,0,0,0-3-3.06l-28.6-16.29a90.49,90.49,0,0,1,0-28.26L61.67,97.63a8,8,0,0,0,3-3c.58-1,1.19-2.06,1.81-3.06a7.94,7.94,0,0,0,1.22-4.21l.15-32.25a95.89,95.89,0,0,1,25.37-14.3L122,56.87a8,8,0,0,0,4.1,1c1.21,0,2.43,0,3.64,0a8.08,8.08,0,0,0,4.1-1l28.84-16.1A96,96,0,0,1,188.12,55l.11,32.2a8,8,0,0,0,1.22,4.22c.62,1,1.23,2,1.8,3.06a8.09,8.09,0,0,0,3,3.06l28.6,16.29A90.49,90.49,0,0,1,222.9,142.12Z"/>',messages:'<path d="M224,48H32a8,8,0,0,0-8,8V192a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A8,8,0,0,0,224,48ZM203.43,64,128,133.15,52.57,64ZM216,192H40V74.19l82.59,75.71a8,8,0,0,0,10.82,0L216,74.19V192Z"/>',admincp:'<path d="M80.57,117A8,8,0,0,1,91,112.57l29,11.61V96a8,8,0,0,1,16,0v28.18l29-11.61A8,8,0,1,1,171,127.43l-30.31,12.12L158.4,163.2a8,8,0,1,1-12.8,9.6L128,149.33,110.4,172.8a8,8,0,1,1-12.8-9.6l17.74-23.65L85,127.43A8,8,0,0,1,80.57,117ZM224,56v56c0,52.72-25.52,84.67-46.93,102.19-23.06,18.86-46,25.27-47,25.53a8,8,0,0,1-4.2,0c-1-.26-23.91-6.67-47-25.53C57.52,196.67,32,164.72,32,112V56A16,16,0,0,1,48,40H208A16,16,0,0,1,224,56Zm-16,0L48,56l0,56c0,37.3,13.82,67.51,41.07,89.81A128.25,128.25,0,0,0,128,223.62a129.3,129.3,0,0,0,39.41-22.2C194.34,179.16,208,149.07,208,112Z"/>',modcp:'<path d="M208,40H48A16,16,0,0,0,32,56v56c0,52.72,25.52,84.67,46.93,102.19,23.06,18.86,46,25.26,47,25.53a8,8,0,0,0,4.2,0c1-.27,23.91-6.67,47-25.53C198.48,196.67,224,164.72,224,112V56A16,16,0,0,0,208,40Zm0,72c0,37.07-13.66,67.16-40.6,89.42A129.3,129.3,0,0,1,128,223.62a128.25,128.25,0,0,1-38.92-21.81C61.82,179.51,48,149.3,48,112l0-56,160,0ZM82.34,141.66a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32l-56,56a8,8,0,0,1-11.32,0Z"/>',switcher:'<path d="M213.66,181.66l-32,32a8,8,0,0,1-11.32-11.32L188.69,184H48a8,8,0,0,1,0-16H188.69l-18.35-18.34a8,8,0,0,1,11.32-11.32l32,32A8,8,0,0,1,213.66,181.66Zm-139.32-64a8,8,0,0,0,11.32-11.32L67.31,88H208a8,8,0,0,0,0-16H67.31L85.66,53.66A8,8,0,0,0,74.34,42.34l-32,32a8,8,0,0,0,0,11.32Z"/>',logout:'<path d="M120,216a8,8,0,0,1-8,8H48a8,8,0,0,1-8-8V40a8,8,0,0,1,8-8h64a8,8,0,0,1,0,16H56V208h56A8,8,0,0,1,120,216Zm109.66-93.66-40-40a8,8,0,0,0-11.32,11.32L204.69,120H112a8,8,0,0,0,0,16h92.69l-26.35,26.34a8,8,0,0,0,11.32,11.32l40-40A8,8,0,0,0,229.66,122.34Z"/>',login:'<path d="M141.66,133.66l-40,40a8,8,0,0,1-11.32-11.32L116.69,136H24a8,8,0,0,1,0-16h92.69L90.34,93.66a8,8,0,0,1,11.32-11.32l40,40A8,8,0,0,1,141.66,133.66ZM200,32H136a8,8,0,0,0,0,16h56V208H136a8,8,0,0,0,0,16h64a8,8,0,0,0,8-8V40A8,8,0,0,0,200,32Z"/>',register:'<path d="M256,136a8,8,0,0,1-8,8H232v16a8,8,0,0,1-16,0V144H200a8,8,0,0,1,0-16h16V112a8,8,0,0,1,16,0v16h16A8,8,0,0,1,256,136Zm-57.87,58.85a8,8,0,0,1-12.26,10.3C165.75,181.19,138.09,168,108,168s-57.75,13.19-77.87,37.15a8,8,0,0,1-12.25-10.3c14.94-17.78,33.52-30.41,54.17-37.17a68,68,0,1,1,71.9,0C164.6,164.44,183.18,177.07,198.13,194.85ZM108,152a52,52,0,1,0-52-52A52.06,52.06,0,0,0,108,152Z"/>',link:'<path d="M165.66,90.34a8,8,0,0,1,0,11.32l-64,64a8,8,0,0,1-11.32-11.32l64-64A8,8,0,0,1,165.66,90.34ZM215.6,40.4a56,56,0,0,0-79.2,0L106.34,70.45a8,8,0,0,0,11.32,11.32l30.06-30a40,40,0,0,1,56.57,56.56l-30.07,30.06a8,8,0,0,0,11.31,11.32L215.6,119.6a56,56,0,0,0,0-79.2ZM138.34,174.22l-30.06,30.06a40,40,0,1,1-56.56-56.57l30.05-30.05a8,8,0,0,0-11.32-11.32L40.4,136.4a56,56,0,0,0,79.2,79.2l30.06-30.07a8,8,0,0,0-11.32-11.31Z"/>'};function _c(e,t){return!Rc[t]||!/^\s*<a[\s>]/.test(e)?e:e.replace(/<a\b/,`<a data-mw-icon="${t}"`).replace(/<span (class="[^"]*\bnm-)/g,"<span data-mw-badge $1")}function Um(e){return e.replace(/ data-mw-icon="[\w-]+"/g,"").replace(/<span data-mw-badge /g,"<span ")}var J2=e=>`url("data:image/svg+xml,${`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 256 256'>${e.replace(/"/g,"'")}</svg>`.replace(/%/g,"%25").replace(/</g,"%3C").replace(/>/g,"%3E").replace(/#/g,"%23")}")`,Q2={round:"999px",soft:"8px",square:"0"};function Gm(e){if(!e)return[];let t=e.show==="icons",n=e.size?`${e.size}px`:t?"20px":"1.15em",o=[];o.push(`[data-mw-icon] {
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
}`);for(let[s,r]of Object.entries(Rc))o.push(`[data-mw-icon="${s}"] {
  --mw-ic: ${J2(r)};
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
  border-radius: ${Q2[e.tile]} !important;
  text-decoration: none;
  box-sizing: border-box;
}`,`[data-mw-icon]:hover,
[data-mw-icon]:focus-visible {
  background: color-mix(in srgb, var(--color-primary) 26%, transparent) !important;
}`)}return o}function _o(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Pc(e,t){let n=e.fields[t];return n?`<!-- |field_${n}| -->`:null}function Zm(e,t){let n=t.slice(4);if(!(n in e))throw new Error(`Missing renderer value {{${t}}}`);return e[n]}function Xm(e,t,n){if(n.includes("|"))return n.split("|").some(o=>Xm(e,t,o));if(n.startsWith("raw:"))return Zm(t,n).trim()!=="";if(n.startsWith("field:"))return Pc(e,n.slice(6))!==null;if(n==="board.tagline")return e.board.tagline.trim()!=="";if(n==="board.name")return!0;if(n.startsWith("image:")){let o=n.slice(6);if(o!=="header"&&o!=="background")throw new Error(`Unknown image {{#if ${n}}}`);return!!e.images[o]}throw new Error(`Unknown condition {{#if ${n}}}`)}function Po(e,t,n={}){let o=/\{\{#(if|unless) ([\w:.|-]+)\}\}((?:(?!\{\{#(?:if|unless) )[\s\S])*?)\{\{\/\1\}\}/g,s=e;for(let r="";r!==s;)r=s,s=s.replace(o,(i,a,l,c)=>Xm(t,n,l)!==(a==="if")?"":a==="if"&&l.split("|").every(p=>p.startsWith("field:"))?c.replace(/^(\s*<[a-zA-Z][\w-]*)(?=[\s>])(?![^>]*data-mw-empty)/,"$1 data-mw-empty-group"):c);if(s=s.replace(/\{\{([\w:.-]+)\}\}/g,(r,i)=>{if(i.startsWith("raw:"))return Zm(n,i);if(i==="board.name")return _o(t.board.name);if(i==="board.tagline")return _o(t.board.tagline);if(i.startsWith("field:")){let a=Pc(t,i.slice(6));return a?`<span class="mw-fv" data-mw-empty>${a}</span>`:""}if(i.startsWith("fieldlink:")){let a=Pc(t,i.slice(10));return a?`<span class="mw-link-src" data-mw-empty hidden>${a}</span>`:""}throw new Error(`Unknown placeholder {{${i}}}`)}),/\{\{[#/]?[\w:.-]/.test(s))throw new Error("Unclosed or malformed placeholder left in template");return s}var at=1e3,ai=3,Oa=64,Ra=500,_a=12,Ta=e=>typeof e=="number"&&Number.isInteger(e)&&e>=0&&e<=at;function er(e){if(!e||typeof e!="object"||Array.isArray(e))return"A shape must be an object";let t=Object.keys(e);if(!t.includes("points")||t.some(s=>s!=="points"&&s!=="line"))return"A shape holds only its points and outline";let n=e.line;if(n!==void 0){let s=n;if(!s||typeof s!="object"||Array.isArray(s)||Object.keys(s).some(r=>r!=="w"&&r!=="color"))return"An outline holds only its width and color";if(!(typeof s.w=="number"&&Number.isInteger(s.w)&&s.w>=1&&s.w<=_a))return`An outline is 1 to ${_a} px wide`;if(typeof s.color!="string"||!Object.hasOwn(Sn,s.color))return"An outline takes one of the skin's colors"}let o=e.points;if(!Array.isArray(o))return"A shape's points must be a list";if(o.length<ai)return`A shape needs at least ${ai} points`;if(o.length>Oa)return`A shape has at most ${Oa} points`;for(let[s,r]of o.entries()){if(!r||typeof r!="object"||Array.isArray(r))return`Point ${s+1} must be an object`;for(let a of Object.keys(r))if(!["x","y","r","c"].includes(a))return`Point ${s+1} has an unknown setting "${a}"`;let i=r;if(!Ta(i.x)||!Ta(i.y))return`Point ${s+1} must sit inside the box, in whole numbers 0 to ${at}`;if(i.r!==void 0&&!(typeof i.r=="number"&&Number.isInteger(i.r)&&i.r>=0&&i.r<=Ra))return`Point ${s+1}'s roundness must be 0 to ${Ra}`;if(i.c!==void 0){let a=i.c;if(!a||typeof a!="object"||Array.isArray(a)||Object.keys(a).some(l=>l!=="x"&&l!=="y")||!Ta(a.x)||!Ta(a.y))return`Point ${s+1}'s curve handle must sit inside the box`}}return null}var Ic=(e,t)=>Math.hypot(t.x-e.x,t.y-e.y),Km=(e,t,n)=>{let o=Ic(e,t);return o===0?{...e}:{x:e.x+(t.x-e.x)/o*n,y:e.y+(t.y-e.y)/o*n}};function Pa(e,t=at,n=at,o=2){let s=e.points,r=s.length,i=t/at,a=n/at,l=h=>String(Number(h.toFixed(o))),c=h=>`${l(h.x*i)} ${l(h.y*a)}`,p=[],d=[];for(let h=0;h<r;h++){let f=s[h],m=s[(h-1+r)%r],w=s[(h+1)%r],b=f.r??0;if(b>0&&!m.c&&!f.c){let v=Math.min(b,Ic(f,m)/2,Ic(f,w)/2);p.push(Km(f,m,v)),d.push(Km(f,w,v))}else p.push({x:f.x,y:f.y}),d.push({x:f.x,y:f.y})}let u=[`M${c(d[0])}`];for(let h=1;h<=r;h++){let f=h%r,m=s[h-1];u.push(m.c?`Q${c(m.c)} ${c(p[f])}`:`L${c(p[f])}`);let w=s[f];(p[f].x!==d[f].x||p[f].y!==d[f].y)&&u.push(`Q${c(w)} ${c(d[f])}`)}return u.push("Z"),u.join("")}function Nc(e,t){let n=i=>t==="x"?{x:at-i.x,y:i.y}:{x:i.x,y:at-i.y},o=e.points,s=o.length,r=[];for(let i=0;i<s;i++){let a=o[s-1-i],l=o[(s-2-i+s)%s],c={...n(a)};a.r&&(c.r=a.r),l.c&&(c.c=n(l.c)),r.push(c)}return{points:r}}var eb=()=>Array.from({length:10},(e,t)=>{let n=-Math.PI/2+t*Math.PI/5,o=t%2?200:500;return{x:Math.round(500+o*Math.cos(n)),y:Math.round(500+o*Math.sin(n))}}),tr={square:{label:"Square",shape:{points:[{x:0,y:0},{x:1e3,y:0},{x:1e3,y:1e3},{x:0,y:1e3}]}},ticket:{label:"Ticket",shape:{points:[{x:0,y:0},{x:1e3,y:0},{x:1e3,y:400},{x:920,y:500,r:60},{x:1e3,y:600},{x:1e3,y:1e3},{x:0,y:1e3},{x:0,y:600},{x:80,y:500,r:60},{x:0,y:400}]}},arch:{label:"Arch",shape:{points:[{x:0,y:1e3},{x:0,y:500,c:{x:0,y:0}},{x:500,y:0,c:{x:1e3,y:0}},{x:1e3,y:500},{x:1e3,y:1e3}]}},banner:{label:"Banner",shape:{points:[{x:0,y:0},{x:1e3,y:0},{x:880,y:500},{x:1e3,y:1e3},{x:0,y:1e3}]}},tab:{label:"Folder tab",shape:{points:[{x:0,y:1e3},{x:0,y:150},{x:60,y:0,r:30},{x:400,y:0,r:30},{x:460,y:150},{x:1e3,y:150},{x:1e3,y:1e3}]}},hexagon:{label:"Hexagon",shape:{points:[{x:250,y:0},{x:750,y:0},{x:1e3,y:500},{x:750,y:1e3},{x:250,y:1e3},{x:0,y:500}]}},star:{label:"Star",shape:{points:eb()}},bubble:{label:"Speech bubble",shape:{points:[{x:0,y:0,r:60},{x:1e3,y:0,r:60},{x:1e3,y:750,r:60},{x:380,y:750},{x:200,y:1e3},{x:220,y:750},{x:0,y:750,r:60}]}},wave:{label:"Wavy bottom",shape:{points:[{x:0,y:0},{x:1e3,y:0},{x:1e3,y:850,c:{x:875,y:1e3}},{x:750,y:850,c:{x:625,y:700}},{x:500,y:850,c:{x:375,y:1e3}},{x:250,y:850,c:{x:125,y:700}},{x:0,y:850}]}}};function Fc(e){let t=2166136261;for(let n of JSON.stringify(e))t=Math.imul(t^n.charCodeAt(0),16777619)>>>0;return t.toString(36)}var zc=e=>`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${at} ${at}" preserveAspectRatio="none">${e}</svg>`).replace(/'/g,"%27")}")`,qm=e=>`-webkit-mask: ${e} center / 100% 100% no-repeat;
  mask: ${e} center / 100% 100% no-repeat;`;function Ym(e){let t=new Set,n="";for(let o of e){let s=Fc(o);if(t.has(s))continue;t.add(s);let r=`.mwb-shape-custom[data-mw-shape="${s}"]`,i=Pa(o);if(n+=`${r} {
  ${qm(zc(`<path d="${i}"/>`))}
}
`,o.line){let a=Sn[o.line.color].css;n+=`${r}::after {
  content: "";
  position: absolute;
  inset: 0;
  background: ${a};
  ${qm(zc(`<path d="${i}" fill="none" stroke="#000" stroke-width="${o.line.w*2}" vector-effect="non-scaling-stroke"/>`))}
}
`}}return n}function Jm(e){let t=zc(`<path d="${Pa(e)}"/>`);return[`-webkit-mask: ${t} center / 100% 100% no-repeat`,`mask: ${t} center / 100% 100% no-repeat`]}function nf(e){return new Set(Object.keys(e.tokens.elements??{}))}var Bc=e=>`[data-mw-el="${e}"]`;function li(e,t){return typeof e=="string"?Sn[e].css:e[t]}var tb={soft:"0 1px 3px rgba(0, 0, 0, 0.35)",glow:"0 0 8px color-mix(in srgb, var(--color-primary) 70%, transparent)",offset:"2px 2px 0 var(--color-primary)",lift:"0 3px 0 rgba(0, 0, 0, 0.2), 0 6px 12px rgba(0, 0, 0, 0.2)"},nb={soft:"drop-shadow(0 1px 2px rgba(0, 0, 0, 0.35))",glow:"drop-shadow(0 0 6px color-mix(in srgb, var(--color-primary) 70%, transparent))",offset:"drop-shadow(2px 2px 0 var(--color-primary))",lift:"drop-shadow(0 3px 0 rgba(0, 0, 0, 0.2)) drop-shadow(0 6px 8px rgba(0, 0, 0, 0.2))"},ob={none:["text-transform","none"],upper:["text-transform","uppercase"],lower:["text-transform","lowercase"],title:["text-transform","capitalize"],small:["font-variant","small-caps"]},Lt=e=>`${Math.round(e*100)/100}px`,sb=e=>/^[\w-]+$/.test(e)?e:`'${e.replace(/'/g,"")}'`;function rb(e){let t=[];if(e.hide&&t.push("display: none"),e.font&&t.push(`font-family: ${sb(e.font)}, var(--font-body)`),e.size!==void 0&&t.push(`font-size: ${Lt(e.size)}`),e.weight!==void 0&&t.push(`font-weight: ${e.weight}`),e.italic!==void 0&&t.push(`font-style: ${e.italic?"italic":"normal"}`),e.underline!==void 0&&t.push(`text-decoration-line: ${e.underline?"underline":"none"}`),e.case){let[o,s]=ob[e.case];t.push(`${o}: ${s}`),e.case==="small"&&t.push("text-transform: none")}e.spacing!==void 0&&t.push(`letter-spacing: ${Lt(e.spacing)}`),e.lineHeight!==void 0&&t.push(`line-height: ${e.lineHeight}`),e.align&&t.push(`text-align: ${e.align}`),t.push(...ef("padding",e.padding,Qm)),t.push(...ef("margin",e.margin,Qm)),t.push(...ab(e.corners)),e.shadows&&!of(e.shadows)&&t.push(`box-shadow: ${sf(e.shadows,"light")}`),e.opacity!==void 0&&t.push(`opacity: ${e.opacity}`);let n=db(e.effects);return e.textShadow&&e.textGradient?n.unshift(nb[e.textShadow]):e.textShadow&&t.push(`text-shadow: ${tb[e.textShadow]}`),n.length&&t.push(`filter: ${n.join(" ")}`),e.effects?.backdropBlur&&t.push(`backdrop-filter: blur(${Lt(e.effects.backdropBlur)})`,`-webkit-backdrop-filter: blur(${Lt(e.effects.backdropBlur)})`),e.effects?.rotate&&t.push(`rotate: ${e.effects.rotate}deg`),t.push(...cb(e.box)),e.ratio&&e.ratio!=="free"&&t.push(`aspect-ratio: ${mb[e.ratio]}`,"height: auto","overflow: hidden","object-fit: cover"),e.ratio==="free"&&t.push("aspect-ratio: auto","height: auto"),e.ratio==="circle"?t.push("border-radius: 50%"):e.ratio&&!e.corners&&t.push("border-radius: 0"),e.focus&&t.push(`object-position: ${e.focus}`,`background-position: ${e.focus}`),t.push(...e.shape?Jm(e.shape):wb(e)),t}var Qm=[["all",""],["l","-left"],["r","-right"],["t","-top"],["b","-bottom"]];function ef(e,t,n){return t?n.flatMap(([o,s])=>t[o]!==void 0?[`${e}${s}: ${Lt(t[o])}`]:[]):[]}var ib=[["all","border-radius"],["tl","border-top-left-radius"],["tr","border-top-right-radius"],["br","border-bottom-right-radius"],["bl","border-bottom-left-radius"]];function ab(e){return e?ib.flatMap(([t,n])=>e[t]!==void 0?[`${n}: ${Lt(e[t])}`]:[]):[]}var lb=["all","top","right","bottom","left"];function cb(e){if(!e)return[];let t=[];return e.w==="auto"?t.push("width: auto"):e.w&&"px"in e.w?t.push(`width: ${Lt(e.w.px)}`,e.maxW===void 0?"max-width: 100%":`max-width: min(${Lt(e.maxW)}, 100%)`):e.w&&t.push(`width: ${e.w.pct}%`),e.maxW!==void 0&&!(e.w&&e.w!=="auto"&&"px"in e.w)&&t.push(`max-width: min(${Lt(e.maxW)}, 100%)`),e.h==="auto"?t.push("height: auto"):e.h&&t.push(`height: ${Lt(e.h.px)}`),e.minH!==void 0&&t.push(`min-height: ${Lt(e.minH)}`),t}function db(e){if(!e)return[];let t=[];e.blur&&t.push(`blur(${Lt(e.blur)})`);for(let n of["brightness","contrast","saturate","grayscale","sepia"])e[n]!==void 0&&t.push(`${n}(${e[n]}%)`);return t}var Ia=e=>{let t=Math.round(e*100)/100;return t===0?"0":`${t}px`},of=e=>e.some(t=>typeof t.color!="string"&&t.color.light.toLowerCase()!==t.color.dark.toLowerCase());function pb(e,t,n){let o=Math.round(t*100);if(typeof e=="string")return e==="transparent"?"transparent":`color-mix(in srgb, ${Sn[e].css} ${o}%, transparent)`;let s=e[n].replace("#",""),r=s.length===3?[...s].map(c=>c+c).join(""):s.slice(0,6),[i,a,l]=[0,2,4].map(c=>parseInt(r.slice(c,c+2),16));return`rgba(${i}, ${a}, ${l}, ${Math.round(t*100)/100})`}function sf(e,t){return e.length?e.map(n=>{let o=n.angle*Math.PI/180,s=[Ia(Math.cos(o)*n.distance),Ia(Math.sin(o)*n.distance),Ia(n.blur)];return n.spread&&s.push(Ia(n.spread)),`${n.inset?"inset ":""}${s.join(" ")} ${pb(n.color,n.strength,t)}`}).join(", "):"none"}var ub={none:"no-repeat",both:"repeat",x:"repeat-x",y:"repeat-y"},hb=e=>`url("${e.replace(/[\\"]/g,t=>`\\${t}`).replace(/[\n\r]/g,"")}")`,mb={square:"1 / 1",portrait:"3 / 4",tall:"2 / 3",landscape:"4 / 3",wide:"16 / 9",banner:"3 / 1",circle:"1 / 1"};function fb(e){let t=[];return e.ratio&&e.ratio!=="free"?t.push("width: 100%","height: 100%","max-width: none","object-fit: cover"):(e.ratio==="free"||e.box?.w!==void 0&&e.box.w!=="auto")&&t.push("width: 100%","height: auto","max-width: none"),e.ratio&&t.push("border-radius: inherit"),e.focus&&t.push(`object-position: ${e.focus}`),t}function Dc(e,t,n){let o=[];e.color&&o.push(`color: ${li(e.color,t)}`);let s=n??gs,r=e.fill?.color?li(e.fill.color,t):void 0,i=[];if(e.textGradient&&i.push({image:s(e.textGradient),size:"auto",clip:"text"}),e.texture)for(let[a,l]of gb(e.texture,t))i.push({image:a,size:l,clip:"padding-box"});for(let a of e.fill?.layers??[]){if(a.kind==="gradient"){i.push({image:s(a.gradient),size:"auto",clip:"padding-box"});continue}if(a.strength!==void 0&&a.strength<1){let c=`color-mix(in srgb, ${r??Sn.surface.css} ${Math.round((1-a.strength)*100)}%, transparent)`;i.push({image:`linear-gradient(${c}, ${c})`,size:"auto",clip:"padding-box"})}let l=typeof a.size=="string"?a.size:`${a.size.pct}%`;i.push({image:hb(a.url),size:l,clip:"padding-box",position:`${a.x}% ${a.y}%`,repeat:ub[a.repeat],attach:a.fixed?"fixed":"scroll"})}if(!i.length)r&&o.push(`background: ${r}`);else if(i[i.length-1].clip==="text"&&i.push({image:"linear-gradient(transparent, transparent)",size:"auto",clip:"padding-box"}),r&&o.push(`background-color: ${r}`),o.push(`background-image: ${i.map(a=>a.image).join(", ")}`),o.push(`background-size: ${i.map(a=>a.size).join(", ")}`),i.some(a=>a.position)?(o.push(`background-repeat: ${i.map(a=>a.repeat??"repeat").join(", ")}`,`background-position: ${i.map(a=>a.position??"0 0").join(", ")}`),i.some(a=>a.attach==="fixed")&&o.push(`background-attachment: ${i.map(a=>a.attach??"scroll").join(", ")}`)):o.push("background-repeat: repeat","background-position: 0 0"),e.textGradient){let a=i.map(l=>l.clip).join(", ");o.push(`-webkit-background-clip: ${a}`,`background-clip: ${a}`),o.push("-webkit-text-fill-color: transparent","color: transparent")}e.stroke&&o.push(`-webkit-text-stroke: ${Lt(e.stroke.width*2)} ${li(e.stroke.color,t)}`,"paint-order: stroke fill");for(let a of lb){let l=e.borders?.[a];l&&o.push(`${a==="all"?"border":`border-${a}`}: ${Lt(l.width)} ${l.style} ${li(l.color,t)}`)}return e.outline&&o.push(`outline: ${Lt(e.outline.width)} ${e.outline.style} ${li(e.outline.color,t)}`,`outline-offset: ${Lt(e.outline.offset)}`),e.shadows&&of(e.shadows)&&o.push(`box-shadow: ${sf(e.shadows,t)}`),o}function gb(e,t){let n=`color-mix(in srgb, var(--color-text) ${Math.round(e.strength*100)}%, transparent)`;switch(e.kind){case"dots":return[[`radial-gradient(${n} 1px, transparent 1.6px)`,"10px 10px"]];case"lines":return[[`repeating-linear-gradient(45deg, ${n} 0 1px, transparent 1px 6px)`,"auto"]];case"stripes":return[[`repeating-linear-gradient(-45deg, ${n} 0 10px, transparent 10px 20px)`,"auto"]];case"grid":return[[`linear-gradient(${n} 1px, transparent 1px)`,"16px 16px"],[`linear-gradient(90deg, ${n} 1px, transparent 1px)`,"16px 16px"]];case"crosshatch":return[[`repeating-linear-gradient(45deg, ${n} 0 1px, transparent 1px 7px)`,"auto"],[`repeating-linear-gradient(-45deg, ${n} 0 1px, transparent 1px 7px)`,"auto"]];case"grain":{let o=t==="dark"?1:0,s=Math.round(e.strength*2*100)/100,r=`<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 ${o} 0 0 0 0 ${o} 0 0 0 0 ${o} ${s} 0 0 0 0'/></filter><rect width='100%' height='100%' filter='url(#n)'/></svg>`;return[[rf(r),"160px 160px"]]}}}var rf=e=>`url("data:image/svg+xml,${e.replace(/%/g,"%25").replace(/</g,"%3C").replace(/>/g,"%3E").replace(/#/g,"%23")}")`,bb={wave:"M0 0H40V10C35 0 25 0 20 10S5 20 0 10Z",scallop:"M0 0H40V6A10 10 0 0 1 20 6A10 10 0 0 1 0 6Z",zigzag:"M0 0H40V8L30 20L20 8L10 20L0 8Z",torn:"M0 0H40V12L37 15L33 11L29 17L25 12L21 16L17 10L13 14L9 11L5 16L0 12Z",steps:"M0 0H40V8H30V18H20V8H10V18H0Z",drip:"M0 0H40V6H35C35 6 35 17 32 17S29 6 29 6H17C17 6 17 12 15 12S13 6 13 6H0Z"};function tf(e,t){let n=`<path d='${bb[e]}'/>`;return rf(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 20' preserveAspectRatio='none'>${t?`<g transform='matrix(1 0 0 -1 0 20)'>${n}</g>`:n}</svg>`)}function wb(e){let t=e.edge;if(!t)return[];let n=t.size,o=`${n*2}px ${n}px`,s=`${tf(t.shape,!0)} top center / ${o} repeat-x`,r=`${tf(t.shape,!1)} bottom center / ${o} repeat-x`,i=(p,d)=>`linear-gradient(#000 0 0) ${p} / 100% calc(100% - ${d}px) no-repeat`,a=t.side==="bottom"?[r,i("top",n-1)]:t.side==="top"?[s,i("bottom",n-1)]:[s,r,i("center",2*n-2)],l=[`-webkit-mask: ${a.join(", ")}`,`mask: ${a.join(", ")}`],c=p=>(e.padding?.[p]??e.padding?.all??6)+n;return t.side!=="top"&&l.push(`padding-bottom: ${Lt(c("b"))}`),t.side!=="bottom"&&l.push(`padding-top: ${Lt(c("t"))}`),l}var Hc=(e,t)=>t.length?`${e} {
${t.map(n=>`  ${n} !important;`).join(`
`)}
}`:"";function af(e){let t=[],n=e.tokens.themes,o=n.defaultTheme,s=o==="light"?"dark":"light";for(let[r,i]of Object.entries(e.tokens.elements??{}))if(t.push(Hc(Bc(r),[...rb(i),...Dc(i,o)])),t.push(Hc(`${Bc(r)} img`,fb(i))),n[s]){let a=Dc(i,o).join(),l=Dc(i,s);l.join()!==a&&t.push(Hc(`:root[data-theme="${s}"] ${Bc(r)}`,l))}return t.filter(Boolean)}function za(e){return/^[\w-]+$/.test(e)?e:`'${e.replace(/'/g,"")}'`}function Fa(e){return`${Math.round(e*1e3)/10}%`}function bs(e){let t=e.tokens.backdrop?.kind;return t==="gradient"&&e.tokens.backdrop?.gradient?"gradient":t==="plain"?"plain":e.images.background?"photo":"plain"}function on(e){return(e.stops?.length?[...e.stops]:[{color:e.from,at:0},{color:e.to,at:100}]).sort((n,o)=>n.at-o.at)}function gs(e,t=1){let n=r=>t>=1?r:`color-mix(in srgb, ${r} ${Fa(t)}, transparent)`,o=on(e).map(r=>`${n(r.color)} ${Math.round(r.at*10)/10}%`).join(", "),s=`at ${e.x??50}% ${e.y??50}%`;return e.shape==="radial"?`radial-gradient(circle ${s}, ${o})`:e.shape==="conic"?`conic-gradient(from ${e.angle}deg ${s}, ${o})`:`linear-gradient(${e.angle}deg, ${o})`}function vb(e){let t=[];for(let[n,o]of Object.entries(e)){let s=o.blur??(o.fill==="blur"||o.fill==="field"?24:0),r=s?`blur(${yt(s)}) saturate(1.1) var(--bg-filter)`:"none",i=o.fill==="image"&&o.image?`background: url("${o.image}") center / cover no-repeat;`:o.fill==="color"&&o.color?`background: ${o.color};`:o.fill==="gradient"&&o.gradient?`background: ${gs(o.gradient)};`:o.fill==="group"?"background: currentColor;":"";if(n==="header"){i&&t.push(`#logo .mw-box-header {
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
}`))}return t}function yb(e){if(e.gradient)return gs(e.gradient,e.strength);let t=`color-mix(in srgb, ${e.color} ${Fa(e.strength)}, transparent)`;return`linear-gradient(${t}, ${t})`}function Na(e,t,n,o,s){return[...o?[`--bg-image: ${gs(o)};`,"--bg-filter: none;"]:[`--bg-filter: brightness(${t.brightness}) saturate(${t.saturation});`],...s&&!o?[`--bg-image: ${yb(s.layer)}, url("${s.photo}");`]:[],`--color-bg: ${e.background};`,`--color-white: ${e.surface};`,`--color-accent: ${e.surfaceAlt};`,`--color-primary: ${e.accent};`,`--color-on-primary: ${e.onAccent};`,`--color-secondary: ${e.link};`,`--color-text: ${e.text};`,`--color-text-light: ${e.textMuted};`,`--color-link: ${e.link};`,`--color-link-hover: ${e.accent};`,`--color-border: ${e.border};`,`--color-border-dark: ${e.borderStrong??`color-mix(in srgb, ${e.border} 70%, ${e.text})`};`,`--color-card-bg: color-mix(in srgb, ${e.card??e.surfaceAlt} ${Fa(n.card)}, transparent);`,`--color-card-bg-alt: color-mix(in srgb, ${e.panel??e.surface} ${Fa(n.panel)}, transparent);`]}var xb={compact:.75,cozy:1,spacious:1.3},kb={none:0,soft:.08,strong:.25};function yt(e){return`${Math.round(e*100)/100}px`}function cf(e){let t=e.tokens,n=t.typography,o=xb[t.shape.density],s=kb[t.shape.shadow],r=[`--font-decorative: ${za(n.headingFont)}, serif;`,`--font-display: ${za(n.labelFont??n.bodyFont)}, sans-serif;`,`--font-body: ${za(n.bodyFont)}, sans-serif;`,`--font-size-base: ${yt(n.baseSizePx)};`,`--font-size-small: ${yt(n.baseSizePx/n.scaleRatio)};`,`--font-size-medium: ${yt(n.baseSizePx)};`,`--font-size-large: ${yt(n.baseSizePx*n.scaleRatio)};`,"--font-shadow-small: none;",`--spacing-xs: ${yt(4*o)};`,`--spacing-sm: ${yt(8*o)};`,`--spacing-md: ${yt(16*o)};`,`--spacing-lg: ${yt(24*o)};`,`--spacing-xl: ${yt(36*o)};`,"--avatar-userbar: 75px;","--avatar-miniprofile: 200px;","--avatar-topic: 36px;",`--width-wrapper: ${Al[t.shape.pageWidth??"boxed"][0]};`,`--width-inner: ${Al[t.shape.pageWidth??"boxed"][1]};`,`--radius-sm: ${yt(t.shape.radiusPx)};`,`--radius-md: ${yt(t.shape.radiusPx*1.25)};`,"--radius-lg: 999px;",`--border-width: ${yt(t.shape.borderWidthPx)};`,"--transition-speed: 0.2s;",`--color-shadow: rgba(0, 0, 0, ${s});`,`--shadow-small: 0 2px 8px rgba(0, 0, 0, ${s});`,`--shadow-medium: -1px 3px 8px rgba(0, 0, 0, ${s*2});`,`--shadow-large: 5px 6px 8px rgba(0, 0, 0, ${s*2});`,`--bg-image: ${e.images.background&&bs(e)==="photo"?`url("${e.images.background}")`:"none"};`,`--header-image: ${e.images.header?`url("${e.images.header}")`:"none"};`],i=t.themes,a=i[i.defaultTheme],l=[],c=[],p=t.backgroundDim,d=w=>bs(e)==="gradient"?t.backdrop.gradient[w]:void 0,u=w=>{let b=t.backdrop?.overlay?.[w];return b&&e.images.background&&bs(e)==="photo"&&b.strength>0?{photo:e.images.background,layer:b}:void 0};l.push(`:root {
  ${[...r,...Na(a,p[i.defaultTheme],t.panelOpacity[i.defaultTheme],d(i.defaultTheme),u(i.defaultTheme))].join(`
  `)}
}`);for(let w of["light","dark"]){let b=i[w];b&&l.push(`:root[data-theme="${w}"] {
  ${Na(b,p[w],t.panelOpacity[w],d(w),u(w)).join(`
  `)}
}`)}if((i.extra??[]).forEach((w,b)=>{l.push(`:root[data-mw-theme="x${b+1}"] {
  ${Na(w.colors,p[w.base],t.panelOpacity[w.base],d(w.base),u(w.base)).join(`
  `)}
}`)}),i.light&&i.dark)for(let w of["light","dark"]){let b=i[w];l.push(`@media (prefers-color-scheme: ${w}) {
  :root:has(#redirect-screen) {
    ${Na(b,p[w],t.panelOpacity[w],d(w),u(w)).join(`
    `)}
  }
}`)}let h=w=>Object.entries(t.groupColors).map(([b,v])=>`--group-${b}: ${typeof v=="string"?v:v[w]};`);if(Object.keys(t.groupColors).length){l.push(`:root {
  ${h(i.defaultTheme).join(`
  `)}
}`);for(let w of["light","dark"])i[w]&&l.push(`:root[data-theme="${w}"] {
  ${h(w).join(`
  `)}
}`)}for(let w of Object.keys(t.groupColors)){let b=`.group-${w}`;l.push(`${b},
${b} a:link,
${b} a:visited,
${b} a:hover,
${b} a:focus,
${b} a:active {
  color: var(--group-${w});
}`)}l.push(...vb(t.covers??{})),l.push(...Gm(t.menuIcons)),c.push(...af(e));let f={topLeft:"top-left",topRight:"top-right",bottomRight:"bottom-right",bottomLeft:"bottom-left"};for(let[w,b]of Object.entries(t.shape.corners??{})){let v=$i.filter(k=>b[k]!==void 0);if(!v.length)continue;let g=v.map(k=>`  border-${f[k]}-radius: ${yt(b[k])} !important;`).join(`
`),y=w==="header"||w==="navigation"?"":`
  overflow: clip;`;l.push(`.mw-box-${w} {
${g}${y}
}`)}for(let[w,b]of Object.entries(t.avatars??{})){let v=Cb(b);v.length&&l.push(`.mw-av-${w} img:not([aria-hidden="true"] img) {
${v.map(g=>`  ${g} !important;`).join(`
`)}
}`)}for(let[w,b]of Object.entries(t.typography.spotFonts??{})){let v=ep[w];v&&l.push(`${v} {
  font-family: ${za(b)}, var(--font-body) !important;
}`)}l.push(...c);let m=t.typography.copyrightSize;return m&&m!=="jcink"&&l.push(`.copyright {
  font-size: ${lp[m]}px;
  line-height: 1.4;
}`),t.extras.fontSizeToggle&&(lf.forEach((w,b)=>{l.push(`:root[data-mw-size="${b+1}"] {
  font-size: ${w*100}%;
  --font-size-base: ${yt(n.baseSizePx*w)};
  --font-size-small: ${yt(n.baseSizePx/n.scaleRatio*w)};
  --font-size-medium: ${yt(n.baseSizePx*w)};
  --font-size-large: ${yt(n.baseSizePx*n.scaleRatio*w)};
}`)}),l.push(`@media (max-width: 768px), (max-device-width: 768px) {
  :root[data-mw-size] {
    font-size: 100%;
  }
${lf.map((w,b)=>`  :root[data-mw-size="${b+1}"] body {
    font-size: ${yt(14*w)};
  }`).join(`
`)}
}`),l.push(`.mw-size-btn:not(:last-child) {
  margin-inline-end: 6px;
}`)),l.join(`

`)+`
`}var lf=[1.125,1.25];function df(e){let t=e.tokens.typography;return`https://fonts.googleapis.com/css2?${[...new Set([t.headingFont,t.bodyFont,t.labelFont,...Object.values(t.spotFonts??{}),...Object.values(e.tokens.elements??{}).map(s=>s.font)].filter(s=>!!s))].map(s=>`family=${encodeURIComponent(s).replace(/%20/g,"+")}`).join("&")}&display=swap`}var Sb={border:"--color-border-dark",accent:"--color-accent",link:"--color-link",text:"--color-text"};function Cb(e){let t=[],n=`var(${Sb[e.frameColor??"border"]})`;return e.shape==="square"&&t.push("border-radius: 0"),e.shape==="rounded"&&t.push("border-radius: 14px"),e.shape==="arch"&&t.push("border-radius: 999px 999px 0 0"),e.shape==="circle"&&t.push("border-radius: 50%","aspect-ratio: 1 / 1","height: auto","object-fit: cover"),(e.shape==="arch"||e.focus)&&t.push("object-fit: cover"),e.focus&&t.push(`object-position: center ${e.focus}`),e.frame==="none"&&t.push("border: 0","outline: 0"),e.frame==="thin"&&t.push(`border: 2px solid ${n}`,"outline: 0"),e.frame==="thick"&&t.push(`border: 5px solid ${n}`,"outline: 0"),e.frame==="double"&&t.push(`border: 6px double ${n}`,"outline: 0"),e.frame==="floating"&&t.push("border: 0",`outline: 2px solid ${n}`,"outline-offset: 4px"),e.frameColor&&!e.frame&&t.push(`border-color: ${n}`,`outline-color: ${n}`),e.frame&&e.frame!=="none"&&t.push("box-sizing: border-box"),[...new Set(t)]}var Eb=new Set(["area","base","br","col","embed","hr","img","input","link","meta","param","source","track","wbr"]),jc=new Set(["script","style","textarea","title"]),$b=new Set(["script","style","textarea","title","br","wbr","html","head","body","meta","link","base","template","noscript","option","source","track","param"]),Lb=e=>/\bid=["']pid_/.test(e)||/^<a\s+name=['"]entry/.test(e);function ws(e,t,n){let o=e.indexOf(n,t);return o<0?e.length:o+n.length}function Ab(e,t){let n=t+1;for(;n<e.length;){let o=e[n];if(e.startsWith("<!--",n))n=ws(e,n+4,"-->");else if(e.startsWith("{{",n))n=ws(e,n+2,"}}");else if(o==='"'||o==="'"){let s=n+1;for(;s<e.length&&e[s]!==o;)s=e.startsWith("<!--",s)?ws(e,s+4,"-->"):s+1;n=s+1}else{if(o===">")return n;n++}}return e.length-1}function Mb(e,t){let n=[],o=new Map,s=[],r=[0],i=[],a="",l=p=>{a&&(n.push({k:"text",s:a}),s.push(i.map(d=>d.tok)),a=""),s.push(i.map(d=>d.tok)),n.push(p)},c=0;for(;c<e.length;){if(e.startsWith("<!--",c)){let S=ws(e,c+4,"-->");a+=e.slice(c,S),c=S;continue}if(e.startsWith("<%",c)){let S=ws(e,c+2,"%>");l({k:"raw",s:e.slice(c,S)}),c=S;continue}if(e.startsWith("{{",c)){let S=ws(e,c+2,"}}"),_=e.slice(c,S),E=/^\{\{slot:([\w-]+)\}\}$/.exec(_),V=/^\{\{#(if|unless) /.exec(_),W=/^\{\{\/(if|unless)\}\}$/.exec(_);E?l({k:"slot",name:E[1]}):V?l({k:"ifo",s:_,kind:V[1]}):W?l({k:"ifc",s:_,kind:W[1]}):a+=_,c=S;continue}if(e[c]!=="<"){a+=e[c],c++;continue}let p=/^<\/([a-zA-Z][\w:-]*)\s*>/.exec(e.slice(c,c+80));if(p){let S=p[1].toLowerCase(),_=i.map(E=>E.tag).lastIndexOf(S);_>=0?(l({k:"close",s:p[0],tag:S}),o.set(i[_].tok,n.length-1),i.length=_,r.length=_+1):a+=p[0],c+=p[0].length;continue}let d=/^<([a-zA-Z][\w:-]*)/.exec(e.slice(c,c+80));if(!d){a+=e[c],c++;continue}let u=d[1].toLowerCase(),h=Ab(e,c),f=e.slice(c,h+1),m=Eb.has(u)||/\/\s*>$/.test(f),w=i[i.length-1],b=i.length,v=r[b];r[b]=v+1;let g=w?`${w.path}.${v}`:String(v),y=(w?.locked??!1)||Lb(f),k=!y&&!$b.has(u)&&!u.startsWith("mw-")&&!(w&&w.tag==="svg")?`${t}@${g}`:null;if(c=h+1,jc.has(u)||u==="svg"){let S=u==="svg"?"</svg>":`</${u}`,_=e.indexOf(S,c),E=_<0?e.length:_,V=_<0?e.length:u==="svg"?_+6:ws(e,_,">");l({k:"open",s:f,tag:u,self:!1,inner:e.slice(c,E),close:e.slice(E,V),addr:k,jcink:y}),jc.has(u)&&(r.length=b+1),c=V;continue}l({k:"open",s:f,tag:u,self:m,addr:k,jcink:y}),m||(i.push({tag:u,path:g,locked:y,tok:n.length-1}),r.length=b+2,r[b+1]=0)}return l({k:"text",s:""}),{toks:n,closes:o,elStack:s}}var Tb=(e,t)=>e.length===t.length&&e.every((n,o)=>n===t[o]);function Ob(e){return e.replace(/<!--(?!\s*\|)[\s\S]*?-->/g,"").trim()!==""}function pf(e){return e.some(t=>t.t==="text"&&Ob(t.raw)||t.t==="if"&&pf(t.kids))}function mo(e,t){let{toks:n,closes:o,elStack:s}=Mb(e,t),r=new Set,i=new Set,a=[];n.forEach((h,f)=>{if(h.k==="ifo")a.push({tok:f,kind:h.kind});else if(h.k==="ifc"){let m=a.map(g=>g.kind).lastIndexOf(h.kind);if(m<0)return;let w=a[m].tok;a.length=m;let b=s[w],v=s[f];if(Tb(b,v))r.add(w),r.add(f);else for(let g of[...b.filter(y=>!v.includes(y)),...v.filter(y=>!b.includes(y))])i.add(g)}});let l=[],c=[],p=()=>c.length?c[c.length-1].node.kids:l,d=h=>{if(!h)return;let f=p(),m=f[f.length-1];m?.t==="text"?m.raw+=h:f.push({t:"text",raw:h})},u=[];n.forEach((h,f)=>{switch(h.k){case"text":d(h.s);break;case"raw":p().push({t:"raw",raw:h.s});break;case"slot":p().push({t:"slot",name:h.name});break;case"ifo":if(!r.has(f))d(h.s);else{let m={t:"if",open:h.s,close:"",kids:[]};p().push(m),c.push({node:m,tok:f})}break;case"ifc":if(!r.has(f))d(h.s);else{for(;c.length&&c[c.length-1].node.t!=="if";)c.pop();let m=c.pop();m.node.close=h.s}break;case"open":{let m={t:"el",tag:h.tag,open:h.s,close:"",kids:[],addr:h.addr,locked:h.jcink?"jcink":null};p().push(m),u.push({node:m,tok:f}),h.inner!==void 0?(h.inner&&m.kids.push({t:"raw",raw:h.inner}),m.close=h.close??"",jc.has(h.tag)&&!m.locked&&(m.locked="script")):h.self||c.push({node:m,tok:f});break}case"close":{let m=c.pop();for(;m&&!(m.node.t==="el"&&o.get(m.tok)===f);)m=c.pop();m&&(m.node.close=h.s);break}}});for(let{node:h,tok:f}of u)h.locked||(i.has(f)?h.locked="if-span":pf(h.kids)&&(h.locked="text-box"));return l}function Nt(e){let t="";for(let n of e)n.t==="text"||n.t==="raw"?t+=n.raw:n.t==="slot"?t+=`{{slot:${n.name}}}`:t+=n.open+Nt(n.kids)+n.close;return t}function ci(e,t,n,o={},s){let r=mo(e,t),i=r.findIndex(h=>h.t==="el"&&(!s||(di(h.open)??"").split(/\s+/).includes(s)));if(i<0)throw new Error(`${t}: the wrapper has no outer element`);let a=r[i],l=new Map,c=[],p=[];for(let[h,f]of Object.entries(o)){if(f.tail){let m=Ba(a.kids,f.class,[]);if(!m)throw new Error(`${t}: no element of class ${f.class} for "${h}"`);p.push(Nt([m.el]));continue}for(;;){let m=Ba(a.kids,f.class,[]);if(!m||(f.after?c.push(Nt([m.el])):l.set(h,{html:Nt([m.el]),open:m.el.open,chain:m.chain}),!f.after))break}if(!f.after&&!l.has(h))throw new Error(`${t}: no element of class ${f.class} for "${h}"`)}let d=new Map;Da(a.kids,[],d);let u=[];ff(a.kids,u),u.push(...c);for(let h=0;h<4;h++)for(let f of n){let m=d.get(f.slot);if(!m||d.has(f.holds))continue;let w=new Map;Da(mo(f.html,`${t} block`),[],w);let b=w.get(f.holds);b&&d.set(f.holds,[...m,...b])}return{open:a.open,close:a.close,before:Nt(r.slice(0,i)),after:Nt(r.slice(i+1)),chains:d,kept:u,tail:p,openers:l,kids:a.kids}}function nr(e,t){for(let n of e)if(n.t==="el"){if((di(n.open)??"").split(/\s+/).includes(t))return n;let o=nr(n.kids,t);if(o)return o}else if(n.t==="if"){let o=nr(n.kids,t);if(o)return o}return null}function Ba(e,t,n){for(let o=0;o<e.length;o++){let s=e[o];if(s.t==="el"){if((di(s.open)??"").split(/\s+/).includes(t))return e.splice(o,1),{el:s,chain:n};let r=Ba(s.kids,t,[...n,s]);if(r)return r}else if(s.t==="if"){let r=Ba(s.kids,t,n);if(r)return r}}return null}var mf=e=>e.some(t=>t.t==="slot"||(t.t==="el"||t.t==="if")&&mf(t.kids));function ff(e,t){for(let n of e)n.t==="el"&&(mf(n.kids)?ff(n.kids,t):/<%\s*[A-Z]|\{\{raw:core-/.test(Nt(n.kids))?t.push(Nt([n])):/\sname=(["'])entry/.test(n.open)&&t.push(Nt([n])))}function Da(e,t,n){for(let o of e)o.t==="slot"?n.set(o.name,t):o.t==="el"?Da(o.kids,[...t,o],n):o.t==="if"&&Da(o.kids,t,n)}var di=e=>/\sclass=(["'])([\s\S]*?)\1/.exec(e)?.[2]?.trim()||void 0,Rb=new Set(["a","span","strong","em","b","i","small","label"]),_b=/(?:^|\s)(?:m|g|acp|mcp)-(?:<!-- \|\w+\| -->|\d+)(?=\s|$)/g,Pb=e=>e?.replace(_b," ").replace(/\s+/g," ").trim()||void 0;function uf(e,t){let n=t;for(let o=e.length-1;o>=0;o--){let s=Pb(di(e[o].open));if(!s)continue;let r=Rb.has(e[o].tag)?"span":"div";n=`<${r} class="${s}" style="display:contents">${n}</${r}>`}return n}function hf(e,t,n){let o=/<([a-zA-Z][\w-]*)((?:\s+[^>]*?)?)(\/?)>/.exec(e);if(!o)return e;let s=/\sstyle="([^"]*)"/.exec(o[2]),r=s?o[2].replace(s[0],""):o[2],i=s?`${n};${s[1]}`:n;return e.slice(0,o.index)+`<${o[1]} ${t} style="${i}"${r}${o[3]}>`+e.slice(o.index+o[0].length)}var Ib=["welcome"],zb=24,Nb=e=>Math.max(1,Math.min(Rp,Math.floor(e*xo/zb)));function Fb(e){let t=In(e),n=new Map,o=new Map;for(let r of e.pieces)xe(r)&&!r.hidden&&o.set(r.id,ko(e,r.id));let s=1;for(let r of t){if(n.has(r))continue;let i=o.get(r)?.filter(a=>t.includes(a))??[];if(i.length){n.set(r,{row:s,span:i.length});continue}n.set(r,{row:s,span:1}),s++}return n}function gf(e,t,n,o){let s=e.open.replace(/^<([a-zA-Z][\w-]*)/,i=>`${i} data-mw-canvas-root`),r=e.kept.length?`
${e.kept.join(`
`)}`:"";return`${e.before}${s}
${bf(t,n,o)}${r}
${e.close}${e.after}`}function bf(e,t,n,o={}){let s=e.pieces.filter(h=>!h.hidden),r=Fb(e),i=ou(s).map(h=>{let{html:f,chain:m}=t(h),w=h.frame,b=[`grid-area: ${w.y+1} / ${w.x+1} / span ${w.h} / span ${w.w}`,`z-index: ${jt(h)}`];h.ratio&&b.push(`aspect-ratio: ${h.ratio}`);let v=r.get(h.id);v&&b.push(`--mw-pr: ${v.row}`,`--mw-ps: ${v.span}`);let g=qo(h.phone?{hide:h.phone.hide}:void 0),y=typeof h.entry=="string"?h.entry:h.entry.kind,k=Ib.includes(y)?Nb(w.h):0,S=k?["display: -webkit-box","-webkit-box-orient: vertical",`-webkit-line-clamp: ${k}`,"overflow: hidden","overflow-wrap: anywhere"]:[];h.who||b.push(...S);let _=["data-mw-cp",xe(h)?"data-mw-panel":"",eu.includes(y)?"data-mw-words":"",Bn(h)?"data-mw-live":"",k?`data-mw-room="${k}"`:"",g.attrs,n?`data-mw-piece="${n}/${h.id}" data-mw-kind="${y}"`:""].filter(Boolean).join(" ");if(h.who){let E=h.who==="member"?"m-<!-- |g_id| -->":"g-<!-- |g_id| -->",V=h.who==="guest"?"display: none; ":"",W=S.length?hf(f,"",S.join("; ")):f;return uf(m,`<div class="mw-cv-who ${E}" ${_} style="${V}${b.join("; ")}">${W}</div>`)}return uf(m,hf(f,_,b.join("; ")))}),a=e.pieces.some(h=>h.who&&!h.hidden),l=a?`--mw-rows: ${Or(e,"member")}; --mw-rows-g: ${Or(e,"guest")}`:`--mw-rows: ${Or(e)}`,c=e.cols?`; --mw-cols: ${e.cols}`:"",p=o.rows?`; grid-template-rows: ${o.rows}`:"",d=o.extra?`; ${o.extra}`:"";return`${`<div class="mw-canvas${o.cls?` ${o.cls}`:""}"${a?' data-mw-g="<!-- |g_id| -->"':""}${n?` data-mw-canvas="${n}"`:""} style="${l}${c}${p}${d}">`}
${i.join(`
`)}
</div>`}function Bb(e,t,n,o,s=!1){return bf(e,n,o?`${o}/${t}`:void 0,{rows:lu(e,Or(e),xo),cls:`mw-zone mw-zone-${t}`,...s?{extra:`--mw-share: ${nt(e)}`}:{}})}function wf(e,t,n,o,s={}){let r=u=>{let h=t[u],f=rn.includes(u),m=Bb(h,u,n,o,f&&!s[u]),w=s[u];if(!w)return m;let b=w.open.replace(/^<([a-zA-Z][\w-]*)/,g=>`${g} data-mw-zone-box${f?` style="--mw-share: ${nt(h)}"`:""}`),v=w.kids.filter(g=>g.t==="el"&&/(^|\s)mw-orn(\s|$)/.test(di(g.open)??""));return`${b}
${m}
${v.length?`${Nt(v)}
`:""}${w.close||`</${w.tag}>`}`},i=u=>!!t[u],a=[],l=e.kids.filter(u=>u.t==="el"&&/\sdata-mw-frame(\s|>|=)/.test(u.open));l.length&&a.push(Nt(l)),e.kept.length&&a.push(e.kept.join(`
`)),i("top")&&a.push(r("top"));let c=rn.filter(i),p=/\sdata-mw-frame-scope(\s|>|=)/.test(e.open)?" mw-frame-body":"";c.length&&a.push(`<div class="mw-card-body${p}">
${c.map(r).join(`
`)}
</div>`),i("bottom")&&a.push(r("bottom")),i("mini")&&a.push(r("mini")),e.tail.length&&a.push(e.tail.join(`
`));let d=e.open.replace(/^<([a-zA-Z][\w-]*)/,u=>`${u} data-mw-card`);return`${e.before}${d}
${a.join(`
`)}
${e.close}${e.after}`}var vf=`/* Canvases: every piece at its own place and size (docs/editor-plan-canvas.md). */
[data-mw-canvas-root] {
  display: block !important;
}

.mw-canvas {
  display: grid;
  grid-template-columns: repeat(var(--mw-cols, ${Dt}), minmax(0, 1fr));
  grid-auto-rows: ${xo}px;
  min-height: calc(var(--mw-rows) * ${xo}px);
  max-width: ${Lr}px;
  margin-inline: auto;
  position: relative;
  isolation: isolate;
}

.mw-canvas[data-mw-g='2'] {
  min-height: calc(var(--mw-rows-g) * ${xo}px);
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
`;function yf(e){return!!e.layout?.canvases&&Object.keys(e.layout.canvases).length>0}var xf=`/* Mini profile on a toggle: the button and the closed state. */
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
`,kf=e=>e.includes("mw-postrow-miniprofile-collapsible")||e.includes("mw-postrow-miniprofile-toggle");var Sf=e=>e.tokens.toggle?.look==="switch",Cf=`/* The plain switch look: a track with a knob that slides right while the dark theme is on. */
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
`;var Db=`/* Tabbed categories: one category at a time, picked from a row of tabs. */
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
`,Hb=`/* Folding categories: a button beside each category title opens and shuts its forums. */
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
`,Ef=e=>[...e.includes("mw-index-categories-tabs")?[Db]:[],...e.includes("mw-index-categories-fold")?[Hb]:[]];var ja=["none","botanical","celestial","deco","minimal"];function jb(e){let t=e+1831565813>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}var ze=e=>Number(e.toFixed(2));function sn(e,t,n){return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${e} ${t}" fill="none" stroke="#000" stroke-linecap="round" stroke-linejoin="round">${n}</svg>`}function Ot(e,t,n,o,s){let r=n*Math.PI/180,i=e+Math.cos(r)*o,a=t+Math.sin(r)*o,l=o*.38,c=-Math.sin(r)*l,p=Math.cos(r)*l,d=(e+i)/2,u=(t+a)/2;if(!s)return`<path fill="#000" stroke="none" d="M${ze(e)} ${ze(t)} Q${ze(d+c)} ${ze(u+p)} ${ze(i)} ${ze(a)} Q${ze(d-c)} ${ze(u-p)} ${ze(e)} ${ze(t)}Z"/>`;let h=-Math.sin(r)*.45,f=Math.cos(r)*.45,m=(w,b,v)=>`M${ze(e+w)} ${ze(t+b)} Q${ze(d+c*v+w)} ${ze(u+p*v+b)} ${ze(i)} ${ze(a)} L${ze(e+w)} ${ze(t+b)}Z`;return`<path fill="#000" stroke="none" d="${m(h,f,1)} ${m(-h,-f,-1)}"/>`}function Vc(e,t,n){return`M${ze(e-n)} ${ze(t)} a${n} ${n} 0 1 0 ${ze(n*2)} 0 a${n} ${n} 0 1 0 ${ze(-n*2)} 0Z`}function or(e,t,n,o,s,r=0,i=-90){let a=[];for(let c=0;c<n*2;c++){let p=c%2===0?o:s,d=(i+c*180/n)*Math.PI/180;a.push(`${ze(e+Math.cos(d)*p)} ${ze(t+Math.sin(d)*p)}`)}let l=`M${a.join(" L")}Z`;return r>0?`<path fill="#000" fill-rule="evenodd" stroke="none" d="${l} ${Vc(e,t,r)}"/>`:`<path fill="#000" stroke="none" d="${l}"/>`}function Vb(e,t){let n=t>.6,o=1+Math.round(t*3),s=e()<.5,r=e()<.5?1:3,i='<path stroke-width="1.4" d="M12 22 Q12 14 12 4"/>';r===1?i+=Ot(12,16,-60,9,n)+Ot(12,12,-120,9,n):i+=Ot(12,18,-35,8,n)+Ot(12,14,-145,8,n)+Ot(12,10,-90,7,n),s&&t>.3&&(i+='<circle fill="#000" stroke="none" cx="17" cy="6" r="1.6"/>');let a='<path stroke-width="1.2" d="M8 12 Q50 6 100 12 T192 12"/>';for(let p=1;p<=o;p++){let d=p*(70/(o+1));a+=Ot(100-d-10,10,-150-e()*20,8,n),a+=Ot(100+d+10,10,-30+e()*20,8,n)}let l=Math.floor(e()*3);if(l===0)a+=Ot(100,12,-90,10,n)+Ot(100,12,-45,9,n)+Ot(100,12,-135,9,n),s&&(a+='<circle fill="#000" stroke="none" cx="100" cy="17" r="2"/>');else if(l===1)a+=Ot(100,16,-60,12,n)+Ot(100,16,-120,12,n),a+='<circle fill="#000" stroke="none" cx="100" cy="16" r="2.2"/>';else{for(let p=0;p<5;p++)a+=Ot(100,12,-90+p*72,8,!1);a+=`<path fill="#000" fill-rule="evenodd" stroke="none" d="${Vc(100,12,3)} ${Vc(100,12,1.4)}"/>`}let c='<path stroke-width="1.4" d="M4 44 Q4 4 44 4"/>';return c+=Ot(6,30,-20,9,n)+Ot(18,8,70,9,n),t>.4&&(c+=Ot(9,18,-45,8,n)+Ot(30,6,30,8,n)),{divider:sn(200,24,a),mark:sn(24,24,i),corner:sn(48,48,c)}}function Wb(e,t){let n=[4,5,6,8][Math.floor(e()*4)],o=e()<.4,s=o?'<path fill="#000" stroke="none" d="M15 3 A9 9 0 1 0 21 17 A7 7 0 1 1 15 3Z"/>'+or(19,6,4,2.6,.9):or(12,12,n,10,n>5?4.5:4,t>.6?1.6:0),r=2+Math.round(t*4),i='<path stroke-width="0.9" d="M6 12 H82 M118 12 H194"/>';for(let c=0;c<r;c++){let p=14+c*(62/r);i+=or(p,12+(e()-.5)*6,4,1.8+e()*1.4,.7),i+=or(200-p,12+(e()-.5)*6,4,1.8+e()*1.4,.7)}i+=o?'<path fill="#000" stroke="none" d="M103 3 A9 9 0 1 0 109 17 A7 7 0 1 1 103 3Z"/>':or(100,12,n,10,n>5?4.5:4);let a='<path stroke-width="0.9" d="M4 40 Q6 6 40 4"/>',l=2+Math.round(t*3);for(let c=0;c<=l;c++){let p=c/l,d=(1-p)*(1-p)*4+2*(1-p)*p*6+p*p*40,u=(1-p)*(1-p)*40+2*(1-p)*p*6+p*p*4;a+=or(d,u,4,c%2?2:3.2,.9)}return{divider:sn(200,24,i),mark:sn(24,24,s),corner:sn(48,48,a)}}function Ub(e,t){let n=3+Math.round(t*4),o=e()<.6,s=(p,d,u)=>{let f="";for(let m=0;m<n;m++){let w=Math.PI-m*Math.PI/n-(m===0?0:.035),b=Math.PI-(m+1)*Math.PI/n+(m===n-1?0:.07/2);f+=`M${ze(p)} ${ze(d)} L${ze(p+Math.cos(w)*u)} ${ze(d-Math.sin(w)*u)} A${u} ${u} 0 0 1 ${ze(p+Math.cos(b)*u)} ${ze(d-Math.sin(b)*u)}Z `}return`<path fill="#000" stroke="none" d="${f.trim()}"/>`},r=(p,d,u)=>`<path fill="#000" fill-rule="evenodd" stroke="none" d="M${p} ${d-u} L${p+u} ${d} L${p} ${d+u} L${p-u} ${d}Z M${p} ${d-u/2} L${p+u/2} ${d} L${p} ${d+u/2} L${p-u/2} ${d}Z M${p} ${d-u/5} L${p+u/5} ${d} L${p} ${d+u/5} L${p-u/5} ${d}Z"/>`,i=o?s(12,20,10):r(12,12,10),a='<path stroke-width="1" d="M6 10 H74 L80 7 H88 M6 14 H74 L80 17 H88 M194 10 H126 L120 7 H112 M194 14 H126 L120 17 H112"/>';a+=o?s(100,18,10):r(100,12,10),t>.5&&(a+='<polygon fill="#000" stroke="none" points="40,12 43,9 46,12 43,15"/><polygon fill="#000" stroke="none" points="154,12 157,9 160,12 157,15"/>');let l=2+Math.round(t*2),c="";for(let p=0;p<l;p++){let d=4+p*6;c+=`<path stroke-width="1.2" d="M${d} 44 V${d} H44"/>`}return t>.5&&(c+=`<polygon fill="#000" stroke="none" points="${4+l*6},${4+l*6} ${7+l*6},${1+l*6} ${10+l*6},${4+l*6} ${7+l*6},${7+l*6}"/>`),{divider:sn(200,24,a),mark:sn(24,24,i),corner:sn(48,48,c)}}function Gb(e,t){let n=["dot","diamond","bracket"][Math.floor(e()*3)],o=(a,l,c)=>n==="dot"?`<circle fill="#000" stroke="none" cx="${a}" cy="${l}" r="${c}"/>`:n==="diamond"?`<polygon fill="#000" stroke="none" points="${a},${l-c*1.4} ${a+c*1.4},${l} ${a},${l+c*1.4} ${a-c*1.4},${l}"/>`:`<path stroke-width="1.5" d="M${a-c} ${l-c*2} H${a-c*2} V${l+c*2} H${a-c} M${a+c} ${l-c*2} H${a+c*2} V${l+c*2} H${a+c}"/>`,s=o(12,12,4),r='<path stroke-width="1" d="M8 12 H88 M112 12 H192"/>'+o(100,12,4);t>.4&&(r+=o(8,12,1.6)+o(192,12,1.6)),t>.7&&(r+=o(94,12,1)+o(106,12,1));let i='<path stroke-width="1.2" d="M4 30 V4 H30"/>';return t>.5&&(i+='<path stroke-width="1" d="M10 22 V10 H22"/>'),{divider:sn(200,24,r),mark:sn(24,24,s),corner:sn(48,48,i)}}function Wc(e){let t=e.family;if(!ja.includes(t))throw new Error(`Unknown ornament family "${e.family}"`);if(t==="none"||e.amount<=0&&!e.places)return null;let n=jb(e.seed),o=Math.min(1,Math.max(0,e.ornate??.5)),s=t==="botanical"?Vb(n,o):t==="celestial"?Wb(n,o):t==="deco"?Ub(n,o):Gb(n,o);return{...s,corner:Zb(s.corner)}}function Zb(e){return e.replace(/stroke-width="([\d.]+)"/g,(t,n)=>`stroke-width="${ze(Number(n)*1.9)}"`)}var Xb=["forums","posts","profile","topics","members","stats"];function sr(e){let t={header:!1,headings:!1,posts:!1,marks:!1,corners:[]};if(e.family==="none")return t;if(e.places)return e.places;if(e.amount<=0)return t;let n=Kb(e.amount);return{header:!0,headings:!0,posts:!0,marks:n!=="light",corners:n==="heavy"?[...Xb]:[]}}function Lf(e){let t=[];for(let n of["header","headings","posts","marks"])e[n]&&t.push(`mw-orn-${n}`);return e.corners.length&&t.push("mw-orn-corners",...e.corners.map(n=>`mw-orn-corners-${n}`)),t}function Kb(e){return e<=0?"none":e<.4?"light":e<.75?"medium":"heavy"}var qb=/^<svg xmlns="http:\/\/www\.w3\.org\/2000\/svg"[^>]*>(?:<(?:path|circle|polygon|line|rect)\b[^<>]*\/>)*<\/svg>$/;function ui(e,t){return qb.test(t)?t.length>6e3?`${e} ornament is too large`:null:`${e} ornament uses elements outside the shape grammar`}function Io(e){return`url("data:image/svg+xml,${encodeURIComponent(e).replace(/'/g,"%27").replace(/"/g,"%22")}")`}var Yb={botanical:{from:8,line:'<path stroke-width="1.2" d="M0 12 H4"/>'},celestial:{from:6,line:'<path stroke-width="0.9" d="M0 12 H4"/>'},deco:{from:6,line:'<path stroke-width="1" d="M0 10 H4 M0 14 H4"/>'},minimal:{from:8,line:'<path stroke-width="1" d="M0 12 H4"/>'}},Ha=89,pi={from:89,to:111},$f=(e,t,n)=>e.replace('viewBox="0 0 200 24"',`viewBox="${t} 0 ${n} 24"`);function Af(e,t,n=.5){if(!ja.includes(e))throw new Error(`Unknown ornament family "${e}"`);if(e==="none")return null;let o=Wc({family:e,amount:1,seed:t,ornate:n}),s={...Yb[e]};return e==="minimal"&&n>.4&&(s.from=3),{arm:$f(o.divider,s.from,Ha-s.from),armLine:sn(4,24,s.line).replace('viewBox="0 0 4 24"','viewBox="0 0 4 24" preserveAspectRatio="none"'),armRatio:ze((Ha-s.from)/24),armBox:sn(Ha-s.from,24,`<rect fill="#000" stroke="none" width="${Ha-s.from}" height="24"/>`),center:$f(o.divider,pi.from,pi.to-pi.from),centerRatio:ze((pi.to-pi.from)/24),mark:o.mark,corner:o.corner}}var Uc='data-mw-stamp=""';function Gc(e){let t=e?.family&&yo.includes(e.family)?e.family:"x",n=Number.isInteger(e?.seed)&&e.seed>=0?String(e.seed):"x",o=typeof e?.ornate=="number"&&e.ornate>=0&&e.ornate<=1?String(Math.round(e.ornate*100)):"x";return`${t}-${n}-${o}`}var Mf={ornline:["arm"],orncenter:["center"],ornmark:["mark"],orncorner:["corner"]},Jb=e=>e in Mf;function Tf(e){let t=[];for(let n of[e?.canvases,e?.boxes])for(let o of Object.values(n??{}))for(let s of o.pieces)!s.hidden&&s.settings?.shape&&t.push(s.settings.shape);return t}function Of(e){let t=[];for(let n of[e?.canvases,e?.boxes])for(let o of Object.values(n??{}))for(let s of o.pieces){let r=typeof s.entry=="string"?s.entry.replace(/~\d+$/,""):"";!s.hidden&&Jb(r)&&t.push({key:Gc(s.settings?.stamp),kind:r})}return t}function Rf(e,t,n=[]){let o=new Map;for(let r of e)o.has(r.key)||o.set(r.key,new Set),o.get(r.key).add(r.kind);let s=[];for(let r of[...o.keys()].sort()){let i=/^(x|[a-z]+)-(x|\d+)-(x|\d+)$/.exec(r);if(!i)throw new Error(`Bad stamp key "${r}"`);let a=i[1]!=="x"?i[1]:t.family==="none"?"minimal":t.family,l=i[2]!=="x"?Number(i[2]):t.seed,c=i[3]!=="x"?Number(i[3])/100:t.ornate??.5,p=Af(a,l,c),d=[...o.get(r)].sort().flatMap(h=>Mf[h]),u=[];for(let h of d){if(h==="arm")for(let m of["armBox","armLine"]){let w=ui(`stamp ${m}`,p[m]);w&&n.push({check:"ornament",message:w})}let f=ui(`stamp ${h}`,p[h]);f&&n.push({check:"ornament",message:f}),u.push(`  --st-${h}: ${Io(p[h])};`),h==="arm"&&u.push(`  --st-arm-box: ${Io(p.armBox)};`,`  --st-line: ${Io(p.armLine)};`)}s.push(`[data-mw-stamp="${r}"] {
${u.join(`
`)}
}
`)}return s.join("")}var _f="/* mw:card-zones */",Pf="/* mw:card-zones end */";function Qb(e,t){let n=e.indexOf(`
${_f}
`),o=e.indexOf(`${Pf}
`,n);if(n<0||o<0)return e;let s=e.slice(n+_f.length+2,o);return e.slice(0,n)+(t?`
${s}`:"")+e.slice(o+Pf.length+1)}function ew(e,t,n){let o=t.modifiers??{};for(let r of Object.keys(n))if(!(r in o))throw new Error(`${t.id} has no option "${r}"`);let s=t.bodyClass?[t.bodyClass]:[];for(let[r,i]of Object.entries(o)){let a=n[r]??i.default;if(!i.values.includes(a))throw new Error(`${t.id} option "${r}" must be one of ${i.values.join(", ")}, not ${String(a)}`);s.push(`mw-${e.toLowerCase()}-${r}-${String(a)}`)}return s}function tw(e,t,n){return(e.parts.navigation.modifiers.place??t.modifiers?.place?.default??"above")==="below"?{navigation:"","navigation-below":n}:{navigation:n,"navigation-below":""}}var nw=["above","under","left","right","footer"];function ow(e){let t=Object.fromEntries(nw.map(o=>[`zone-${o}`,""]));return{header:e.replace(/<!--mw-zone:(above|under|left|right|footer)-->([\s\S]*?)<!--\/mw-zone-->/g,(o,s,r)=>(/^\s*<(\w+)[^>]*>\s*<\/\1>\s*$/.test(r)||(t[`zone-${s}`]+=r),"")),...t}}function If(e,t,n,o=!1){let s=(b,v)=>o?b.replace(/<([a-zA-Z][\w-]*)([^>]*)>/,(g,y,k)=>`<${y} data-mw-container="${v}"${/\sdata-mw-el=/.test(k)?"":` data-mw-el="page.${v.replace(":","-")}@0"`}${k}>`):b,r={},i=b=>o&&!b.includes("data-mw-piece")?b.replace(/^(\s*<div\b)/,'$1 style="min-height:40px"'):b,a=n.header.replace(Jd,(b,v,g)=>(r[v]=Cr(s(i(g),v),v),"")),l={...n,header:a,navigation:s(n.navigation,"navigation"),crumbs:s(n.crumbs,"crumbs")},c=ow(l.header),p=b=>`      <div id="logo"${o?' data-mw-container="header" data-mw-el="page.header@0"':""}>
${b}
      </div>`,d=e.layout?.page;if(!d)return{...c,...tw(e,t,l.navigation),logo:p(c.header),crumbs:l.crumbs};let u=Xd(t.modifiers),h={...r,header:Cr(p(c.header),"header"),navigation:Cr(l.navigation,"navigation"),crumbs:Cr(l.crumbs,"crumbs")},f=b=>b.map(v=>h[v]??"").join(`
`),m={...c,navigation:"","navigation-below":"",logo:"",crumbs:""},w=[...d.regions.top];u==="side"?m.navigation=h.navigation:w[0]==="navigation"&&(m.navigation=h[w.shift()]),m.logo=f(w),m.crumbs=f(d.regions.under);for(let b of["left","right"]){let v=d.regions[b].filter(S=>!(S==="navigation"&&u==="side"));if(!v.length)continue;let g=`zone-${b}`,y=`<aside class="mwz mwz-side mwz-${b}" aria-label="${b==="left"?"Left":"Right"} side">`,k=m[g]&&/<aside\b[^>]*>/.exec(m[g]);m[g]=k?m[g].replace(k[0],`${k[0]}${f(v)}`):`${y}${f(v)}</aside>`}return d.regions.bottom.length&&(m["zone-footer"]=`${f(d.regions.bottom)}${m["zone-footer"]}`),m}function sw(e){let t=e.tokens.toggle??{spot:"corner",look:"icon"},n=(e.tokens.themes.extra??[]).map((s,r)=>({id:`x${r+1}`,name:s.name,base:s.base})),o=JSON.stringify({spot:t.spot,look:t.look,light:t.custom?.light??"",dark:t.custom?.dark??"",...n.length?{extras:n,hasLight:!!e.tokens.themes.light,hasDark:!!e.tokens.themes.dark}:{}});return JSON.stringify(o).slice(1,-1).replace(/</g,"\\u003c")}function rw(e){let t=e.tokens.themes.extra??[];return t.length?`
(function () {
  try {
    var bases = ${JSON.stringify(Object.fromEntries(t.map((o,s)=>[`x${s+1}`,o.base])))};
    var x = localStorage.getItem("mw-theme-x");
    if (x && bases[x]) {
      document.documentElement.setAttribute("data-theme", bases[x]);
      document.documentElement.setAttribute("data-mw-theme", x);
    }
  } catch (e) {}
})();`:""}function iw(e){return e.tokens.extras.fontSizeToggle?`
(function () {
  try {
    var z = localStorage.getItem("mw-size");
    if (z === "1" || z === "2") document.documentElement.setAttribute("data-mw-size", z);
  } catch (e) {}
})();`:""}function aw(e,t){if(!e.tokens.extras.fontSizeToggle)return"";let n=e.tokens.themes,s=n.light&&n.dark||n.extra?.length?e.tokens.toggle?.spot??"corner":"footer";return`
`+Po(t.textSizeJs,e,{"size-spot":s}).trim()}function zf(e,t,n){let o=[],s=Qe.flatMap(g=>ew(g,t[g].manifest,e.parts[g].modifiers));for(let g of Qe)s.push(`mw-part-${g}-${e.parts[g].part.split(".").pop()}`);let r=e.tokens.forumImages,i=r.style==="auto"?t.index.manifest.forumImageDefault??"banner":r.style,a={none:"wide",thumbnail:"square",banner:"wide",tile:"landscape"},l=r.place==="auto"||!r.place?t.index.manifest.forumImagePlace??"auto":r.place,c=l==="left"||l==="right"||l==="alternate",p=r.shape==="auto"?c&&i!=="thumbnail"?"landscape":a[i]:r.shape;s.push(`mw-forumimg-${i}`,`mw-forumimg-shape-${p}`,`mw-forumimg-focus-${r.focus}`,`mw-forumimg-place-${l}`);let d=e.tokens.ornament,u=Object.values(e.layout?.canvases??{}).some(g=>g.pieces.some(y=>!y.hidden&&(typeof y.entry=="string"?y.entry:y.id)==="divider")),h=Wc(u&&d.amount<=0&&!d.places?{...d,places:sr(d)}:d);h&&s.push(`mw-ornament-${d.family}`,...Lf(sr(d)));for(let[g,y]of Object.entries(h??{})){let k=ui(g,y);k&&o.push({check:"ornament",message:k})}let f=Rf(Of(e.layout),d,o)+Ym(Tf(e.layout)),m=(h?`:root {
  --orn-divider: ${Io(h.divider)};
  --orn-mark: ${Io(h.mark)};
  --orn-corner: ${Io(h.corner)};
}
`:`:root {
  --orn-divider: none;
  --orn-mark: none;
  --orn-corner: none;
}
`)+f,w=e.tokens.themes,b={"theme-init":n.themeInit.trim()+rw(e)+iw(e),"fonts-href":df(e),"body-class":s.join(" "),"theme-toggle":w.light&&w.dark||w.extra?.length?"yes":"",phonebar:(e.parts.navigation.modifiers.phonebar??t.navigation.manifest.modifiers?.phonebar?.default)===!0?"yes":"","base-script":Po(n.baseJs,e,{"default-theme":w.defaultTheme,"toggle-config":sw(e)}).trim()+aw(e,n),"native-script":n.nativeJs.trim()};return{css:[cf(e),n.css.base,n.css.extra,n.css.native,n.css.frames,n.css.subforums,n.css.stock,m+n.css.ornament,...Qe.map(g=>Qb(t[g].css,Dn(e.layout?.canvases,e.parts[g].part).length>0)),...e.layout?.page?[qd(e.layout.page)]:[],...Jp(e)?[Yp]:[],...yf(e)?[vf]:[],...kf(s)?[xf]:[],...Sf(e)?[Cf]:[],...Ef(s)].join(`
`),bodyClasses:s,raw:b,issues:o}}function Va(e,t){let n=e.section==="header"?Wo(t):[];if(!n.length)return e;let o=Object.fromEntries(n.map(s=>[vo(s),{...Ei,blocks:{},default:[]}]));return{...e,slots:{...e.slots??{},...o}}}var hi=e=>`<mw-elp a="${e}"></mw-elp>`,lw=new Set(["a","abbr","b","bdi","bdo","cite","code","em","i","img","kbd","label","mark","q","s","small","span","strong","sub","sup","time","u","var","svg","button","input","select"]),cw=new Set(["area","base","br","col","embed","hr","img","input","link","meta","param","source","track","wbr"]),dw=new Set(["a","button","label","select","table","thead","tbody","tr","ul","ol","p","h1","h2","h3","h4","h5","h6","svg"]);function Ff(e){let t=e?.boxes??{},n=Object.entries(e?.canvases??{}).map(([o,s])=>[`canvas:${o}`,{pieces:s.pieces.filter(r=>Ce(r.id)).map(r=>({id:r.id,entry:"el",...r.hidden?{hidden:!0}:{}}))}]).filter(([,o])=>o.pieces.length);return n.length?{...t,...Object.fromEntries(n)}:t}function pw(e){let t=new Set;for(let n of Object.values(e))for(let o of n.pieces)Ce(o.id)&&t.add(o.id.slice(3));return t}var uw=(e,t)=>e&&e.split("@")[0].includes("/")?e.split("@")[0]:t,Zc=(e,t)=>new RegExp(`\\s${t}="([^"]*)"`).exec(e)?.[1];function Xc(e,t,n,o,s,r,i){let a=l=>{let c=o.length;for(;c>0&&o[c-1]===l;)c--;return c};for(let l of t)if(l.t==="el"){if(l.tag==="mw-elp"){let d=Zc(l.open,"a");d&&i.set(d,{tree:e,node:l,chain:n,siblings:t,tpl:s,tplStart:a(s)});continue}let c=Zc(l.open,"data-mw-el"),p=uw(c,s);c&&!r.has(c)&&r.set(c,{tree:e,node:l,chain:n,siblings:t,tpl:p,tplStart:a(p)}),Xc(e,l.kids,[...n,l],[...o,p],p,r,i)}else l.t==="if"&&Xc(e,l.kids,[...n,l],[...o,s],s,r,i)}function hw(e,t,n){if(!t&&!n)return e;let o=/^<([a-zA-Z][\w:-]*)/.exec(e),s=e.slice(o[0].length);if(n){let r=/\sstyle="([^"]*)"/.exec(s);r?s=s.replace(r[0],` style="${n};${r[1]}"`):t=`${t} style="${n}"`.trim()}return`<${o[1]}${t?` ${t}`:""}${s}`}function mw(e){let t=e.replace(/^<mw-elp/,"").replace(/\/?>$/,""),n=/\sstyle="([^"]*)"/.exec(t)?.[1]??"";return{attrs:t.replace(/\sa="[^"]*"/,"").replace(/\sstyle="[^"]*"/,"").trim(),style:n}}function Nf(e,t,n,o){let s=e.tplStart;if(e.tree===t.tree&&e.tpl===t.tpl)for(s=0;s<e.chain.length&&s<t.chain.length&&e.chain[s]===t.chain[s];)s++;let r={...e.node,open:hw(e.node.open,n,o)},i=lw.has(e.node.tag)?"span":"div";for(let a=e.chain.length-1;a>=s;a--){let l=e.chain[a];if(l.t==="if")r={t:"if",open:l.open,close:l.close,kids:[r]};else{let c=/\sclass=(["'])([\s\S]*?)\1/.exec(l.open)?.[2]?.trim();c&&(r={t:"el",tag:i,open:`<${i} class="${c}" style="display:contents">`,close:`</${i}>`,kids:[r],addr:null,locked:null})}}return r}function Bf(e,t){for(let n=e.length-1;n>=0;n--){let o=e[n];o.t!=="el"&&o.t!=="if"||(Bf(o.kids,t),o.t==="if"&&t.has(o)&&o.kids.every(s=>s.t==="text"&&!s.raw.trim())&&e.splice(n,1))}}var fw=e=>{let t=e.siblings.indexOf(e.node);t>=0&&e.siblings.splice(t,1)};function Kc(e,t){let n=pw(t),o=Object.entries(t).filter(([p])=>p.startsWith("el:"));if(!n.size&&!o.length)return e;let s={},r=new Map,i=new Map;for(let[p,d]of Object.entries(e))!d.includes("data-mw-el=")&&!d.includes("<mw-elp")||(s[p]=mo(d,p),Xc(p,s[p],[],[],"",r,i));if(!Object.keys(s).length)return e;for(let p of n){let d=r.get(p);if(!d)continue;let u=[i.get(p),...o.filter(([,h])=>h.pieces.some(f=>f.id===`el:${p}`)).map(([h])=>r.get(h.slice(3)))];for(let h of u)if(h&&(h.node===d.node||h.chain.includes(d.node)))throw new Error(`${p} cannot move inside itself`)}let a=[];for(let[p,d]of o){let u=r.get(p.slice(3));if(!u)continue;let h=d.pieces.filter(b=>!b.hidden&&Ce(b.id)&&r.has(b.id.slice(3)));if(h.length&&(u.node.locked||cw.has(u.node.tag)||dw.has(u.node.tag)))throw new Error(`${p} cannot hold other elements`);let f={t:"raw",raw:""},m=u.node.kids.findIndex(b=>b.t==="el"&&d.pieces.some(v=>v.id===`el:${Zc(b.open,"data-mw-el")}`));u.node.kids.splice(m>=0?m:u.node.kids.length,0,f);let w={tree:u.tree,tpl:u.tpl,chain:[...u.chain,u.node]};a.push({into:u.node.kids,at:f,node:()=>gw(d,h,(b,v,g)=>Nf(r.get(b.id.slice(3)),w,v,g))})}for(let[p,d]of i){let u=r.get(p),{attrs:h,style:f}=mw(d.node.open);a.push({into:d.siblings,at:d.node,node:()=>u?Nf(u,d,h,f):{t:"text",raw:""}})}let l=new Set;for(let p of n){let d=r.get(p);if(d){fw(d);for(let u of d.chain)u.t==="if"&&l.add(u)}}for(let p of Object.values(s))Bf(p,l);for(let p of a){let d=p.into.indexOf(p.at);d>=0&&p.into.splice(d,1,p.node())}let c={...e};for(let[p,d]of Object.entries(s))c[p]=Nt(d);return c}function gw(e,t,n){let o=()=>({t:"text",raw:`
`}),s=l=>l.flatMap((c,p)=>p?[o(),c]:[c]);if(!e.grid)return{t:"if",open:"",close:"",kids:s(t.map(l=>{let{attrs:c,style:p}=qo(l.phone);return n(l,c,p)}))};let r=t.map(l=>l.cell).filter(Boolean),i={cols:e.grid.cols,rows:Math.max(e.grid.rows??1,Tr(r)),fill:!1,gapX:e.grid.gapX,...zi(e.grid),cells:r},a=t.map(l=>{let{attrs:c,style:p}=Fi(l);return n(l,c,p)});return{t:"el",tag:"div",open:Bi(i,void 0,!0),close:"</div>",kids:[o(),...s(a),o()],addr:null,locked:null}}function Df(e,t){let n=Object.fromEntries(Object.entries(e.blocks).filter(o=>typeof o[1]=="string"));return{label:e.label,template:e.template,kinds:Object.keys(n),blocks:n,default:[...e.default],axis:e.axis??"column",...e.grid?{grid:e.grid}:{},...t?{layout:t}:{},...e.who?{who:e.who}:{},...e.list?{list:!0}:{}}}var Hf=(e,t)=>t.length&&e.wrap?`${e.wrap[0]}${t.join(`
`)}${e.wrap[1]}`:t.join(`
`),jf=e=>typeof e=="string"?e:e.kind;function bw(e,t){return e.replace(/<([a-zA-Z][\w-]*)/,n=>`${n} ${t}`)}function Uf(e,t,n,o,s){let r=(a,l)=>{let c=n(a);e.template==="wrapper"&&(c=_c(c,jf(a.entry))),l&&(c=l(c));let p=s??o;return p&&(c=bw(c,`data-mw-piece="${p}/${a.id}" data-mw-kind="${jf(a.entry)}"`)),c};if(t.grid){if(!t.pieces.length&&!o)return"";let a=t.grid,l=e.grid??Xo,c=t.pieces.map(u=>u.cell),p={cols:a.cols,rows:Math.max(a.rows??1,Tr(c)),fill:!!l.fill&&!!e.grid,gapX:a.gapX,...zi(a),cells:c},d=t.pieces.map(u=>r(u,h=>{let{attrs:f,style:m}=Fi(u);return Vf(h,f,m)}));return Hf(e,[`${Bi(p,o,!e.grid)}
${d.join(`
`)}
</div>`])}if(o&&!t.pieces.length)return`<mw-drop data-mw-slot="${o}"></mw-drop>`;let i=t.pieces.map(a=>r(a,l=>{let{attrs:c,style:p}=qo(a.phone);return c?Vf(l,c,p):l}));return Hf(e,o&&i.length?[`<!--mw-slot ${o}-->`,...i,"<!--/mw-slot-->"]:i)}function Vf(e,t,n){let o=/<([a-zA-Z][\w-]*)((?:\s+[^>]*?)?)(\/?)>/.exec(e);if(!o)return e;let s=/\sstyle="([^"]*)"/.exec(o[2]),r=s?o[2].replace(s[0],""):o[2],i=s?n?`${n};${s[1]}`:s[1]:n;return e.slice(0,o.index)+`<${o[1]} ${t}${i?` style="${i}"`:""}${r}${o[3]}>`+e.slice(o.index+o[0].length)}var Gf=/\{\{label:(\w+)\|([^}]*)\}\}/g,ww=/\{\{#if field:(\w+)\}\}((?:(?!\{\{#if|\{\{\/if\}\})[\s\S])*?)\{\{\/if\}\}/g;function qc(e){return[...e.matchAll(Gf)].map(t=>({role:t[1],label:t[2]}))}function mi(e,t,n){let o=new Set(t.map(s=>s.role));for(let s of[...n.hide??[],...Object.keys(n.labels??{})])if(!o.has(s))throw new Error(`${e} has no fact "${s}"`);for(let s of Object.values(n.labels??{}))if(!xn(s))throw new Error(`${e}: bad words for a fact`);if(t.length&&t.every(s=>n.hide?.includes(s.role)))throw new Error(`${e} hides every fact. Take the piece out instead.`)}function Zf(e,t){if(!e.includes(Uc)){if(t?.stamp)throw new Error("Only an ornament stamp takes stamp settings");return e}let n=t?.stamp?.turn;return e.replace(Uc,`data-mw-stamp="${Gc(t?.stamp)}"${n?` data-mw-turn="${n}"`:""}`)}var Wf='data-mw-shape=""';function Xf(e,t){if(!t?.shape)return e;if(!e.includes(Wf))throw new Error("Only a drawn shape takes shape settings");let n=er(t.shape);if(n)throw new Error(`Bad shape: ${n}`);return e.replace(Wf,`data-mw-shape="${Fc(t.shape)}"`)}function Yc(e,t){let n=new Set(t?.hide??[]);return Xf(Zf(e,t),t).replace(ww,(o,s)=>n.has(s)&&o.includes(`{{label:${s}|`)?"":o).replace(Gf,(o,s,r)=>t?.labels?.[s]!==void 0?_o(t.labels[s]):r)}function Jc(e,t){let n=new Set(t?.hide??[]);return Xf(Zf(e,t),t).replace(/<mw-f k="(\w+)">([\s\S]*?)<\/mw-f>/g,(o,s,r)=>n.has(s)?"":r).replace(/<mw-l k="(\w+)">([\s\S]*?)<\/mw-l>/g,(o,s,r)=>t?.labels?.[s]!==void 0?_o(t.labels[s]):r)}var rr=e=>typeof e=="string"?e:e.kind,ed=e=>yn.includes(e),vw={fact:"fact",link:"link"},Kf=e=>typeof e=="string"||e.kind==="text"?void 0:e.style;function yw(e,t){let n=rr(t);return Kf(t)?vw[n]:e.blocks[n]}var zo=(e,t)=>t.block??yw(e,t.entry),Qc=e=>e.block?`b:${e.block}`:Kf(e.entry)?`${rr(e.entry)}-styled`:rr(e.entry);function ir(e,t,n){let o=Cn.exec(n)?.[2];return o?e.replaceAll(`data-mw-el="${t}@`,`data-mw-el="${t}~${o}@`).replace(/(\s(?:id|for))="([^"]+)"/g,(s,r,i)=>`${r}="${i}-${o}"`).replace(/(\saria-(?:labelledby|describedby|controls|owns))="([^"]+)"/g,(s,r,i)=>`${r}="${i.split(/\s+/).map(a=>`${a}-${o}`).join(" ")}"`).replace(/(\shref)="#([^"]+)"/g,(s,r,i)=>`${r}="#${i}-${o}"`):e}function td(e){if(typeof e=="string")throw new Error(`"${e}" needs its settings`);if(e.kind==="text"){if(!Ms(e.text))throw new Error("Bad words for a text piece");return}if(!xn(e.label))throw new Error(`Bad label for a ${e.kind}`);if(e.kind==="fact"&&!(Number.isInteger(e.field)&&e.field>=1&&e.field<=kp))throw new Error(`Bad field number ${String(e.field)}`);if(e.kind==="link"&&!As(e.href))throw new Error("Bad link address");let t=e.kind==="fact"?yp:xp;if(e.style!==void 0&&!Object.hasOwn(t,e.style))throw new Error(`Bad style for a ${e.kind}`)}function ar(e,t,n){return typeof t=="string"?e:e.replace(/\{\{custom:(\w+)\}\}|<mw-cv k="(\w+)"><\/mw-cv>/g,(o,s,r)=>{let i=s??r;if(t.kind==="text"){if(i==="text")return _o(t.text).replace(/\r?\n/g,"<br>");throw new Error(`{{custom:${i}}} does not fit a text piece`)}if(i==="label")return _o(t.label);if(i==="style")return t.style?` mwb-s-${t.style}`:"";if(i==="href"&&t.kind==="link")return _o(t.href);if(i==="value"&&t.kind==="fact")return`<span class="mw-fv" data-mw-empty>${n(t.field)}</span>`;throw new Error(`{{custom:${i}}} does not fit a ${t.kind}`)})}var xw=/\{\{slot:([\w-]+)\}\}/g;function Ua(e,t){let n=e.slots??{};for(let s of Object.keys(t.slots??{}))if(!(s in n))throw new Error(`${e.id} has no slot "${s}"`);let o={};for(let[s,r]of Object.entries(n)){let i=t.slots?.[s]??Vn(Df(r));if(i.pieces.length>Bt)throw new Error(`${e.id} slot "${s}" holds more than ${Bt} pieces`);let a=new Set;for(let l of i.pieces){let c=rr(l.entry);if(Ce(l.id)){if(a.has(l.id))throw new Error(`${e.id} slot "${s}" holds "${l.id}" twice`);a.add(l.id);continue}if(!(c in en))throw new Error(`Unknown piece "${c}"`);if(!l.block&&!r.blocks[c])throw new Error(`${e.id} slot "${s}" cannot hold "${c}"`);if(l.block&&!/^[\w-]+$/.test(l.block))throw new Error(`Bad block id ${l.block}`);if(ed(c)){td(l.entry);continue}if(typeof l.entry!="string")throw new Error(`"${c}" takes no settings`);if(a.has(l.id))throw new Error(`${e.id} slot "${s}" holds "${l.id}" twice`);a.add(l.id)}if(i.grid){for(let l of i.pieces)if(!l.cell)throw new Error(`${e.id} slot "${s}": "${l.id}" has no cell`)}o[s]=i}return o}function kw(e,t,n){let o=e.slots?.[t];if(!o)throw new Error(`${e.id} uses {{slot:${t}}} but part.json has no such slot`);if(o.template!==n)throw new Error(`${e.id} slot "${t}" sits in ${n}, not ${o.template}`);return o}function nd(e,t){let n=e.card;if(!n)return;let o=Object.fromEntries(Object.entries(n.zones).filter(([s])=>Fn(n.template,s)===t));if(Object.keys(o).length)return{template:t,openers:t===n.template?n.openers:{},zones:o,...t===n.template&&n.keep?{keep:n.keep}:{},...t===n.template&&n.rest?{rest:n.rest}:{},...t===n.template&&n.panels?{panels:n.panels}:{}}}function qf(e,t){let n=Object.keys(e.zones)[0],o=Object.fromEntries(Object.entries(t??{}).filter(([s])=>So(s,n)));return Object.keys(o).length?o:void 0}function Yf(e,t,n,o,s,r=!1){let i=nd(n,t),a=i&&qf(i,o.zones);if(i&&a){let v=od(e,{...n,card:i},a,r,(g,y)=>{let k=zo(y,g),S=ir(s(k),k,g.id);return typeof g.entry!="string"?ar(S,g.entry,_=>`<!-- |field_${_}| -->`):(g.settings&&mi(`${n.id} card ${g.entry}`,qc(S),g.settings),Yc(S,g.settings))});if(!i.rest?.length)return v;e=v}let l=t==="wrapper"&&!!o.canvas;l&&(e=Sw(e,n,o.canvas,s,r));let c=Ua(n,o),p=r&&!l&&t==="wrapper"&&Ri(n.section,n.id)&&Object.keys(n.slots??{}).length>0,d=v=>p&&!/^box-/.test(v)&&!n.slots?.[v]?.list,u=`${n.section}/main`,h="";if(p){let{chains:v,openers:g,open:y}=ci(e,n.id,[],n.openers,n.canvasRoot);h=y;for(let[k,S]of g)e.includes(S.open)&&(e=e.replace(S.open,S.open.replace(/^<[a-zA-Z][\w-]*/,_=>`${_} data-mw-piece="${u}/${k}" data-mw-kind="${k}"`)));for(let k of Object.keys(n.slots??{})){let S=Hl.includes(k)?v.get(k)?.at(-1):void 0;S&&e.includes(S.open)&&(e=e.replace(S.open,S.open.replace(/^<[a-zA-Z][\w-]*/,_=>`${_} data-mw-piece="${u}/${k}" data-mw-kind="${k}"`)))}}let f=e,m=new Set;for(;/\{\{slot:/.test(f);)if(f=f.replace(xw,(v,g)=>{if(m.has(g)&&t!=="wrapper")throw new Error(`${n.id} slot "${g}" shows twice`);return m.add(g),b(g)}),m.size>Object.keys(n.slots??{}).length+1)throw new Error(`${n.id}: slots inside slots go too deep`);if(!p)return f;let w=v=>v.replace(/^<([a-zA-Z][\w-]*)/,g=>`${g} data-mw-canvas="${u}" data-mw-canvas-pre`);return h&&f.includes(h)?f.replace(h,w(h)):f.replace(/<([a-zA-Z][\w-]*)/,v=>w(v));function b(v){let g=kw(n,v,t);return Uf(g,c[v],y=>{if(Ce(y.id))return hi(y.id.slice(3));let k=zo(g,y),S=ir(s(k),k,y.id);return typeof y.entry!="string"?ar(S,y.entry,_=>`<!-- |field_${_}| -->`):(y.settings&&mi(`${n.id} slot "${v}" ${y.entry}`,qc(S),y.settings),Yc(S,y.settings))},r&&!d(v)?`${n.section}/${v}`:void 0,d(v)?u:void 0)}}function Sw(e,t,n,o,s){let r=t.slots??{},i=[];for(let[u,h]of Object.entries(r))for(let f of Object.values(h.blocks)){let m=o(f),w=/\{\{slot:([\w-]+)\}\}/.exec(m);w&&i.push({slot:u,holds:w[1],html:m})}let a=ci(e,t.id,i,t.openers,t.canvasRoot),l=u=>Object.keys(r).find(h=>r[h].default.includes(u))??Object.keys(r).find(h=>!!r[h].blocks[u]),c=new Set,p=u=>{if(c.has(u.id))throw new Error(`${t.id} canvas holds "${u.id}" twice`);return c.add(u.id),d(u)},d=u=>{let h=rr(u.entry),f=a.openers.get(u.id);if(f&&h===u.id)return{html:f.html,chain:f.chain};if(h===u.id&&r[u.id]&&a.chains.get(u.id)?.length){let y=a.chains.get(u.id),k=y[y.length-1];return{html:`${k.open}${k.close||`</${k.tag}>`}`,chain:y.slice(0,-1)}}if(Ce(u.id))return{html:hi(u.id.slice(3)),chain:[]};if(!(h in en))throw new Error(`Unknown piece "${h}"`);let m=u.block?Object.keys(r)[0]:l(h),w=m?r[m]:void 0;if(!m||!w||!u.block&&!w.blocks[h])throw new Error(`${t.id} has no place for "${h}"`);if(u.block&&!/^[\w-]+$/.test(u.block))throw new Error(`Bad block id ${u.block}`);let v=zo(w,u),g=ir(o(v),v,u.id).replace(/\s*\{\{slot:([\w-]+)\}\}\s*/g,(y,k)=>r[k]?.list?y:"");if(ed(h))td(u.entry),g=ar(g,u.entry,y=>`<!-- |field_${y}| -->`);else{if(typeof u.entry!="string")throw new Error(`"${h}" takes no settings`);u.settings&&mi(`${t.id} canvas ${u.entry}`,qc(g),u.settings),g=Yc(g,u.settings)}return{html:_c(g,h),chain:a.chains.get(m)??[]}};return t.phoneMenu&&(a.after=Cw(a.after,t,n,u=>d(u).html)),gf(a,n,p,s?`${t.section}/main`:void 0)}function od(e,t,n,o,s){let r=t.card,i=Object.fromEntries(Object.entries(t.slots??{}).filter(([,f])=>f.template===r.template)),a=Object.fromEntries((r.keep??[]).map(f=>[`keep:${f}`,{class:f,after:!0}])),l=Object.fromEntries((r.rest??[]).map(f=>[`rest:${f}`,{class:f,tail:!0}])),c=ci(e,t.id,[],{...r.openers,...a,...l}),p=f=>Object.keys(i).find(m=>i[m].default.includes(f))??Object.keys(i).find(m=>!!i[m].blocks[f]),d=new Set,u=f=>{if(d.has(f.id))throw new Error(`${t.id} card holds "${f.id}" twice`);d.add(f.id);let m=rr(f.entry),w=c.openers.get(f.id);if(w&&m===f.id)return{html:w.html,chain:w.chain};if(xe(f)&&m===f.id&&i[f.id]&&c.chains.get(f.id)?.length){let g=c.chains.get(f.id),y=g[g.length-1];return{html:`${y.open}${y.close||`</${y.tag}>`}`,chain:g.slice(0,-1)}}if(Ce(f.id))return{html:hi(f.id.slice(3)),chain:[]};if(!(m in en))throw new Error(`Unknown piece "${m}"`);let b=f.block?Object.keys(i)[0]:p(m),v=b?i[b]:void 0;if(!b||!v||!f.block&&!v.blocks[m])throw new Error(`${t.id} has no place for "${m}"`);if(f.block&&!/^[\w-]+$/.test(f.block))throw new Error(`Bad block id ${f.block}`);if(ed(m))td(f.entry);else if(typeof f.entry!="string")throw new Error(`"${m}" takes no settings`);return{html:s(f,v,b),chain:c.chains.get(b)??[]}};for(let[f]of Object.entries(r.openers))if(f==="post"&&!Object.values(n).some(m=>m?.pieces.some(w=>w.id==="post"&&!w.hidden)))throw new Error(`${t.id}: the post text must stay on the card`);let h=Object.fromEntries(Object.entries(r.zones).flatMap(([f,m])=>{let w=nr(c.kids,m);return w?[[f,w]]:[]}));return wf(c,n,u,o?t.section:void 0,h)}function Cw(e,t,n,o){let s=t.phoneMenu,r=mo(e,`${t.id} phone menu`),i=u=>{for(let h of u){if(h.t!=="el")continue;if((/\sclass=(["'])([\s\S]*?)\1/.exec(h.open)?.[2]??"").split(/\s+/).includes(s.list))return h;let f=i(h.kids);if(f)return f}return null},a=i(r);if(!a)throw new Error(`${t.id}: no phone menu .${s.list}`);let l=new Map(n.pieces.map(u=>[u.id,u])),c=[];for(let u of In(n)){let h=l.get(u);if(h.phone?.hide||xe(h)||Ce(h.id))continue;let f=o(h).trim();!/^<a\b/.test(f)&&!/data-mw-switcher/.test(f)||c.push(h.who==="member"?`<div class="m-<!-- |g_id| -->">${f}</div>`:h.who==="guest"?`<div class="g-<!-- |g_id| -->" style="display: none;">${f}</div>`:f)}let p=0,d=[];for(let u of a.kids)u.t==="el"&&p>=s.keep||(u.t==="el"&&p++,d.push(u));return d.push({t:"raw",raw:`<div class="${s.section}">
${c.join(`
`)}
</div>
`}),a.kids=d,a.open=a.open.replace(/^<([a-zA-Z][\w-]*)/,u=>`${u} data-mw-phonemenu`),Nt(r)}function Wa(e,t,n,o=!1,s=()=>{},r=!1){if(!e.includes("<mw-slotset"))return e;!r&&t.card?.root&&(e=$w(e,t,d=>Wa(d,t,n,o,s,!0)));let i=Ua(t,n),a=t.card,l=a&&nd(t,a.template),c=l&&qf(l,n.zones);if(l&&c){let d=Object.entries(t.slots??{}).filter(([,u])=>u.template===l.template).map(([u])=>u);if(d.some(u=>e.includes(`<mw-slotset n="${u}">`))){let u=new Map,h=[],f=e.replace(/<mw-slotset n="([\w-]+)">([\s\S]*?)<\/mw-slotset>/g,(v,g,y)=>d.includes(g)?(u.set(g,y),`{{slot:${g}}}`):(h.push(v),`<mw-hold i="${h.length-1}"></mw-hold>`)),m=od(f,{...t,card:l},c,o,(v,g,y)=>{let k=u.get(y)??"",S=new Map;for(let ge of k.matchAll(/<mw-b k="([\w:-]+)">([\s\S]*?)<\/mw-b>/g))S.set(ge[1],ge[2]);let _=/<mw-fieldvals>([\s\S]*?)<\/mw-fieldvals>/.exec(k)?.[1],E=_?JSON.parse(_):{},V=v,W=zo(g,V),se=ir(S.get(Qc(V))??(v.block?s(v.block):void 0)??"",W,v.id);return typeof v.entry!="string"?ar(se,v.entry,ge=>E[ge]??""):(v.settings&&mi(`${t.id} card ${v.entry}`,[...se.matchAll(/<mw-f k="(\w+)">/g)].map(ge=>({role:ge[1],label:""})),v.settings),Jc(se,v.settings))}),w=a&&{...a,zones:Object.fromEntries(Object.entries(a.zones).filter(([v])=>!(v in l.zones)))},b=m.replace(/\{\{slot:([\w-]+)\}\}/g,(v,g)=>u.has(g)?`<mw-slotset n="${g}">${u.get(g)}</mw-slotset>`:v);return Wa(b.replace(/<mw-hold i="(\d+)"><\/mw-hold>/g,(v,g)=>h[Number(g)]),{...t,card:w&&Object.keys(w.zones).length?w:void 0},n,o,s)}}let p=new Map;return a&&(e=Ew(e,t,n,o,s,p)),o&&l&&!c&&Ps(t.id)&&(e=Lw(e,{...t,card:l},p)),e.replace(/<mw-slotset n="([\w-]+)">([\s\S]*?)<\/mw-slotset>/g,(d,u,h)=>{let f=new Map;for(let g of h.matchAll(/<mw-b k="([\w:-]+)">([\s\S]*?)<\/mw-b>/g))f.set(g[1],g[2]);let m=/<mw-fieldvals>([\s\S]*?)<\/mw-fieldvals>/.exec(h)?.[1],w=m?JSON.parse(m):{},b=i[u];if(!b)throw new Error(`${t.id} has no slot "${u}"`);let v=t.slots[u];return Uf(v,b,g=>{if(Ce(g.id))return hi(g.id.slice(3));let y=zo(v,g),k=ir(f.get(Qc(g))??(g.block?s(g.block):void 0)??"",y,g.id);return typeof g.entry!="string"?ar(k,g.entry,S=>w[S]??""):(g.settings&&mi(`${t.id} slot "${u}" ${g.entry}`,[...k.matchAll(/<mw-f k="(\w+)">/g)].map(S=>({role:S[1],label:""})),g.settings),Jc(k,g.settings))},o&&!p.has(u)?`${t.section}/${u}`:void 0,p.has(u)?`${t.section}/${p.get(u)}`:void 0)})}function Ew(e,t,n,o,s,r){let i=t.card;for(let[a,l]of Object.entries(i.zones)){let c=Fn(i.template,a);if(c===i.template)continue;let p=Object.entries(t.slots??{}).filter(([,w])=>w.template===c).map(([w])=>w),d=Math.min(...p.map(w=>e.indexOf(`<mw-slotset n="${w}">`)).filter(w=>w>=0));if(!Number.isFinite(d))continue;let u=[...e.slice(0,d).matchAll(/<([a-zA-Z][\w-]*)\b[^>]*\sclass=(["'])([^"']*)\2[^>]*>/g)].filter(w=>w[3].split(/\s+/).includes(l)),h=u[u.length-1];if(!h||h[0].includes("data-mw-canvas")||h[0].includes("data-mw-card"))continue;let f=n.zones?.[a],m=nd(t,c);if(f&&m){let w=new Map,b=[],v=e.replace(/<mw-slotset n="([\w-]+)">([\s\S]*?)<\/mw-slotset>/g,(S,_,E)=>p.includes(_)&&!w.has(_)?(w.set(_,E),`{{slot:${_}}}`):(b.push(S),`<mw-hold i="${b.length-1}"></mw-hold>`)),g=v.indexOf(h[0]),y=Jf(v,g,h[1]),k=od(v.slice(g,y),{...t,card:m},{[a]:f},o,(S,_,E)=>{let V=w.get(E)??"",W=new Map;for(let X of V.matchAll(/<mw-b k="([\w:-]+)">([\s\S]*?)<\/mw-b>/g))W.set(X[1],X[2]);let se=/<mw-fieldvals>([\s\S]*?)<\/mw-fieldvals>/.exec(V)?.[1],ge=se?JSON.parse(se):{},be=S,R=zo(_,be),B=ir(W.get(Qc(be))??(S.block?s(S.block):void 0)??"",R,S.id);return typeof S.entry!="string"?ar(B,S.entry,X=>ge[X]??""):Jc(B,S.settings)});e=(v.slice(0,g)+k+v.slice(y)).replace(/<mw-hold i="(\d+)"><\/mw-hold>/g,(S,_)=>b[Number(_)])}else if(o&&Ps(t.id)){for(let b of p)r.set(b,a);let w=h.index;e=e.slice(0,w)+h[0].replace(/^<[a-zA-Z][\w-]*/,b=>`${b} data-mw-canvas="${t.section}/${a}" data-mw-canvas-pre`)+e.slice(w+h[0].length)}}return e}function $w(e,t,n){let o=t.card,s=Object.entries(t.slots??{}).filter(([,p])=>p.template===o.template).map(([p])=>p),r=[],i=e.replace(/<mw-slotset n="([\w-]+)">[\s\S]*?<\/mw-slotset>/g,(p,d)=>(r.push(p),`<mw-hold i="${r.length-1}"${s.includes(d)?" mine":""}></mw-hold>`)),a=p=>p.replace(/<mw-hold i="(\d+)"( mine)?><\/mw-hold>/g,(d,u)=>r[Number(u)]),l="",c=i;for(;;){let p=c.search(/<mw-hold i="\d+" mine>/);if(p<0)break;let d=[...c.slice(0,p).matchAll(/<([a-zA-Z][\w-]*)\b[^>]*\sclass=(["'])([^"']*)\2[^>]*>/g)].filter(m=>m[3].split(/\s+/).includes(o.root)),u=d[d.length-1];if(!u)break;let h=u.index,f=Jf(c,h,u[1]);if(f<=p)break;l+=a(c.slice(0,h))+n(a(c.slice(h,f))),c=c.slice(f)}return l+a(c)}function Jf(e,t,n){let o=new RegExp(`<(/?)${n}\\b[^>]*>`,"gi");o.lastIndex=t;let s=0;for(let r=o.exec(e);r;r=o.exec(e))if(s+=r[1]?-1:1,s===0)return r.index+r[0].length;throw new Error(`no close for <${n}>`)}function Lw(e,t,n){let o=t.card,s=Object.entries(t.slots??{}).filter(([,m])=>m.template===o.template).map(([m])=>m);if(!s.some(m=>e.includes(`<mw-slotset n="${m}">`)))return e;let r=[],i=e.replace(/<mw-slotset n="([\w-]+)">[\s\S]*?<\/mw-slotset>/g,(m,w)=>(r.push(m),s.includes(w)?`{{slot:${w}}}<mw-hold i="${r.length-1}"></mw-hold>`:`<mw-hold i="${r.length-1}"></mw-hold>`)),a=ci(i,t.id,[],o.openers),l=new Map(Object.entries(o.zones).map(([m,w])=>[w,m])),c=m=>{for(let w=m.length-1;w>=0;w--)for(let b of(/\sclass=(["'])([\s\S]*?)\1/.exec(m[w].open)?.[2]??"").split(/\s+/))if(l.has(b))return l.get(b)},p=new Map,d=(m,w)=>p.set(m,[...p.get(m)??[],w]),u={t:"el",open:a.open};for(let m of s){let w=c([u,...a.chains.get(m)??[]]);w&&n.set(m,w)}for(let[m,w]of a.openers){let b=mo(w.html,t.id)[0],v=c([u,...w.chain,...b&&b.t==="el"?[b]:[]])??o.openers[m]?.zone;v&&d(w.open,`data-mw-piece="${t.section}/${v}/${m}" data-mw-kind="${m}"`)}let h=mo(i,t.id);for(let[m,w]of Object.entries(o.zones)){let b=nr(h,w);if(b){d(b.open,`data-mw-canvas="${t.section}/${m}" data-mw-canvas-pre`);for(let[v,g]of Object.entries(o.panels??{})){let y=nr(b.kids,g);y&&d(y.open,`data-mw-piece="${t.section}/${m}/${v}" data-mw-kind="${v}"`)}}}let f=i;for(let[m,w]of p)f=f.replace(m,m.replace(/^<[a-zA-Z][\w-]*/,b=>`${b} ${w.join(" ")}`));return f.replace(/\{\{slot:[\w-]+\}\}/g,"").replace(/<mw-hold i="(\d+)"><\/mw-hold>/g,(m,w)=>r[Number(w)])}function Qf(e,t,n,o){if(!e.slots)return t;let s=Ua(e,n),r=new Set;for(let[a,l]of Object.entries(s))for(let c of l.pieces)Ce(c.id)||r.add(zo(e.slots[a],c));for(let a of[n.canvas,...Object.values(n.zones??{})])for(let l of a?.pieces??[])l.block&&!l.hidden&&/^[\w-]+$/.test(l.block)&&r.add(l.block);let i=[...r].sort().map(o).filter(a=>a.trim());return i.length?[t,...i].join(`
`):t}function eg(e,t,n){let o={...e.fields};if(!e.slots)return o;let s=Ua(e,t);for(let[r,i]of Object.entries(s))for(let a of i.pieces){if(Ce(a.id))continue;let l=a.entry,c=typeof l=="string"?a.settings:void 0;for(let[p,d]of Object.entries(n(zo(e.slots[r],a))??{}))c?.hide?.includes(p)||(o[p]=c?.labels?.[p]?{...d,label:c.labels[p]}:d);typeof l!="string"&&l.kind==="fact"&&(o[`field_${l.field}`]={label:`${l.label} (field ${l.field})`,kind:"text"})}return o}function tg(e){return Object.values(e.covers??{}).some(t=>t?.fill==="field")}var ng=e=>e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;");function og(e){let t=Uo[e];return t.size==="large"?`<div class='button-large${e==="closed"?" closed":""}'>${t.label}</div>`:`<span class='button-small'>${t.label}</span>`}function Aw(e,t){let n=Uo[e],o=ng(t?.words?.trim()||n.label),s=t?.emoji?.trim(),r=t&&s&&Ai(s)?t.show:"words";if(r==="words"&&o===n.label)return og(e);let i=n.size==="large"?"div":"span",a=[n.size==="large"?"button-large":"button-small",e==="closed"?"closed":"","mw-btn",r==="emoji"?"mw-btn-emoji":""].filter(Boolean).join(" "),l=r==="words"?"":`<span class='mw-btn-icon' aria-hidden='true'>${ng(s)}</span>`,c=r==="emoji"?`<span class='mw-btn-sr'>${o}</span>`:r==="both"?` <span class='mw-btn-words'>${o}</span>`:o;return`<${i} class='${a}' data-mw-btn='${e}'>${l}${c}</${i}>`}function sg(e,t){if(!t)return e;for(let n of Li){let o=Aw(n,t[n]),s=og(n);o!==s&&(e=Mw(e,s,o))}return e}function Mw(e,t,n){return e.split(t).join(n).split(t.replace(/'/g,'"')).join(n)}var Tw=/ ?data-mw-el="([^"]*)"(?=\s*\/?>)/g;function rg(e,t){return t==="all"?e:e.replace(Tw,(n,o)=>t.has(o)?n:"")}function ig(e,t,n,o={}){let s={};for(let v of Qe){let g=e.parts[v].part,y=t.parts[g];if(!y)throw new Error(`Preview data for ${g} is not loaded`);if(y.manifest.section!==v)throw new Error(`${g} is a ${y.manifest.section} part, not ${v}`);s[v]=y}let r=e.layout?.page,i=Yd(r);i&&(s.header={...s.header,manifest:Va(s.header.manifest,r)});let a=Object.fromEntries(Qe.map(v=>{let g=s[v];return[v,{manifest:g.manifest,css:Qf(g.manifest,g.css,Ns(e,v),y=>g.blocks[y]?.css??t.blocks?.[y]?.css??"")}]})),l=zf(e,a,{...t.base,wrapper:""}),c=v=>s[v].pages[n],p={...t.page.cores,"core-CSS":`<style>
${l.css}
</style>`};if(o.markPieces){let v=g=>`<mw-mark data-k="${g}" style="display:block;height:0;margin:0"></mw-mark>`;p["core-BOARD_HEADER"]=`${v("ad")}${p["core-BOARD_HEADER"]??""}${v("adend")}`,p["core-COPYRIGHT"]!==void 0&&(p["core-COPYRIGHT"]=`${v("cr")}${p["core-COPYRIGHT"]}${v("crend")}`)}let d=Ff(e.layout),u={};for(let v of["header","navigation"]){let g=Qe.find(_=>s[_].manifest.slot===v),y=g?c(g)?.wrapper:void 0,k=y!==void 0&&g==="header"?y+i:y;if(!g||!k)continue;let S=s[g];u[v]=Yf(k,"wrapper",S.manifest,Ns(e,g),_=>t.page.blocks?.[_]??S.blocks[_]?.html??t.blocks?.[_]?.html??"",o.markPieces).replaceAll("<!-- |g_id| -->","2")}let h=Kc(u,d),f=v=>h[v]!==void 0?Po(h[v],e,p):"",m=Qe.map(v=>{let g=c(v)?.crumbs;return g?Po(g,e,p):""}).join(""),w=t.page.board.replace(/<mw-region s="(\w+)" i="(\d+)"><\/mw-region>/g,(v,g,y)=>{let k=c(g),S=k?.regions[Number(y)];if(S===void 0)throw new Error(`${s[g].manifest.id} has no region ${y} on the ${n} page`);let _=g,E=Wa(S,s[_].manifest,Ns(e,_),o.markPieces,V=>t.blocks?.[V]?.html);return Po(Kc({r:E},d).r,e,k.values)}),b=Po(t.page.shell,e,{...l.raw,...p,"core-BOARD":w,...If(e,s.navigation.manifest,{header:f("header"),navigation:f("navigation"),crumbs:m},o.markPieces),"license-comment":""});return b=rg(b,o.inspect?"all":nf(e)),e.tokens.menuIcons||(b=Um(b)),b=sg(b,e.tokens.buttons),o.theme&&(b=b.replace("<html",`<html data-theme="${o.theme}"${o.extra?` data-mw-theme="x${o.extra}"`:""}`)),{html:b,issues:l.issues}}var ag="A-Za-z0-9_-",sd=/(\sclass\s*=\s*)(["'])([^"']*)\2/gi,Ga=/(<style\b[^>]*>)([\s\S]*?)(<\/style>)/gi;function lg(e,t){return e.replace(/\/\*[\s\S]*?\*\/|url\([^)]*\)|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\.(-?[A-Za-z_][A-Za-z0-9_-]*)/g,(n,o)=>o?`.${t(o)}`:n)}function cg(e,t=Math.random){let n=new Set;for(let u of e.matchAll(sd))for(let h of u[3].split(/\s+/))h&&n.add(h);let o=new Set,s=[];for(let u of e.matchAll(Ga)){lg(u[2],h=>(o.add(h),h));for(let h of u[2].matchAll(/\[class\s*[*^$|~]?=\s*["']?([^"'\]]+)["']?\s*\]/g))s.push(h[1])}let r=e.replace(Ga,"").replace(sd," "),i=u=>new RegExp(`(^|[^${ag}])${u.replace(/[-]/g,"\\-")}($|[^${ag}])`).test(r),a={},l=new Map,c=new Set([...n,...o]);for(let u of n){if(!o.has(u)||/^\d/.test(u)||s.some(f=>u.includes(f))||i(u))continue;let h;do h="x"+Math.floor(t()*36**5).toString(36).padStart(5,"0");while(c.has(h));c.add(h),l.set(u,h),a[h]=u}let p=u=>l.get(u)??u;return{html:e.replace(sd,(u,h,f,m)=>`${h}${f}${m.split(/(\s+)/).map(p).join("")}${f}`).replace(Ga,(u,h,f,m)=>h+lg(f,p)+m),map:a}}function dg(e){return e.replace(Ga,(t,n,o,s)=>{let r=o.replace(/\/\*[\s\S]*?\*\/|url\([^)]*\)|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'/g,i=>i.startsWith("/*")?"":i);return n+r.replace(/\n\s*\n+/g,`
`).trim()+s})}var Ow={wrapper:"details for the whole page",cat_head:"category details",subf_head:"subforum details",forum_row:"forum details",redirect_row:"redirect forum details",topic_list_head:"topic list details",topic_row:"topic details",post_row:"post details",mini_profile:"the poster's details",profile:"profile details",memberlist_head:"member list details",memberlist_row:"member details",board_stats:"board stats"},Rw=["wrapper","profile","memberlist_row","mini_profile","post_row"],bn="Can't go here.";function Za(e){return{fits:[...e.fits],...e.fields.length?{fields:!0}:{},...e.macros.some(t=>t.startsWith("<%"))?{frame:!0}:{}}}function rd(e,t){if(e.fields&&!Rw.includes(t))return`${bn} Profile fields only show in posts, profiles, the member list and the page frame.`;if(e.frame)return`${bn} This piece only works in the page frame.`;let n=e.fits.find(s=>s!==t)??e.fits[0],o=n?Ow[n]:void 0;return o?`${bn} This piece shows ${o}.`:`${bn} This spot does not take this piece.`}function lr(e,t,n){if(!e)return;e.hide&&!e.hide.every(s=>/^\w+$/.test(s))&&n("Unknown fact"),e.labels&&!Object.entries(e.labels).every(([s,r])=>/^\w+$/.test(s)&&xn(r))&&n("A label needs 1 to 40 characters, with no < or >");let o={};if(e.hide?.length&&(o.hide=[...e.hide]),e.labels&&Object.keys(e.labels).length&&(o.labels={...e.labels}),e.stamp){t in Zo||n("Only an ornament stamp takes these settings");let s=e.stamp,r={};s.family!==void 0&&(yo.includes(s.family)?r.family=s.family:n("Unknown ornament style")),s.seed!==void 0&&(Number.isInteger(s.seed)&&s.seed>=0&&s.seed<=Ti?r.seed=s.seed:n("Unknown design")),s.ornate!==void 0&&(typeof s.ornate=="number"&&s.ornate>=0&&s.ornate<=1?r.ornate=Math.round(s.ornate*100)/100:n("Detail runs from 0 to 1")),s.turn!==void 0&&(Number.isInteger(s.turn)&&s.turn>=1&&s.turn<=3?r.turn=s.turn:n("Unknown turn")),t!=="orncorner"&&(r.turn??0)>1&&n("Only a corner turns to every corner"),(t==="orncenter"||t==="ornmark")&&delete r.turn,Object.keys(r).length&&(o.stamp=r)}if(e.shape){t.replace(/~\d+$/,"")!=="shapecustom"&&n("Only a drawn shape takes a shape");let s=er(e.shape);s&&n(s),o.shape=structuredClone(e.shape)}return Object.keys(o).length?o:void 0}var fi=class extends Error{},ce=e=>{throw new fi(e)},_w=(e,t)=>n=>{if(!n||!Rs(n.slot))return!1;let o=e.parts[n.section]?.part;return!!o&&(!!e.layout?.canvases?.[`${o}/${n.slot}`]||!!t.canvases?.[`${o}/${n.slot}`])},et=e=>e==="navigation"?"menu bar":e==="header"?"header":e==="postRow"?"post":e==="index"?"forum row":e==="profile"?"profile":e==="topicList"?"topic row":e==="memberList"?"member row":e==="boardStats"?"board stats":"card",Pw=19,Iw=.25,zw=4,Nw=e=>Tp(nt(e))/nt(e);function pn(e,t,n=ht){let o=e.parts[t]?.card,s=n===ht?"wrapper":o?Fn(o,n):void 0,r=n===ht?[]:e.parts[t]?.restSlots??[];return Object.entries(e.parts[t]?.slots??{}).filter(([i,a])=>a.template===s&&!/^box-/.test(i)&&!a.list&&!r.includes(i))}function Qn(e,t,n){return xe(n)&&e.parts[t]?.slots[n.id]?"panel":e.parts[t]?.openers?.includes(n.id)&&(typeof n.entry=="string"?n.entry:n.entry.kind)===n.id?"menu":null}var Fw=(e,t,n=ht)=>n===ht?Object.entries(e.parts[t]?.slots??{}).filter(([o,s])=>s.template==="wrapper"&&!/^box-/.test(o)):pn(e,t,n);function cd(e,t,n,o,s=ht){let r=e.parts[t]?.part;if(!r)return ce("There is no part here");let i=`${r}/${s}`,a=e.layout?.canvases?.[i];!a&&s!==ht&&Dn(e.layout?.canvases,r).some(c=>So(c,s))&&ce(`The ${et(t)} has no ${Nn[s]?.toLowerCase()??"such zone"}`);let l=a??(s===ht?Dw(e,t,r,i,n,o):Bw(e,t,r,s,n,o));return{key:i,part:r,section:t,zone:s,canvas:structuredClone(l)}}var At=(e,t,n,o)=>cd(e,t.section,n,o,t.slot);function Bw(e,t,n,o,s,r){let i=Vt.filter(d=>s.canvases?.[`${n}/${d}`]&&So(d,o));if(!i.length||!s.parts[n]?.card)return ce(`This ${et(t)} can't be placed freely yet`);if(!i.includes(o))return ce(`The ${et(t)} has no such zone`);let a=Object.fromEntries(i.map(d=>[d,structuredClone(s.canvases[`${n}/${d}`])])),l=a[o]?.pieces.some(xe);for(let d of l?[]:r?.cells??[]){let u=a[o],h=u.pieces.find(m=>m.id===d.id),f=Et({x:d.cell.c-1,y:d.cell.r-1,w:d.cell.w,h:d.cell.h},nt(u));h&&(h.frame={...f,...Bn(h)?{h:h.frame.h}:{}})}let c=d=>i.find(u=>a[u].pieces.some(h=>h.id===d)),p=Object.fromEntries(i.map(d=>[d,[]]));for(let[d,u]of pn(s,n,o)){let h=an(e,t,u,d).pieces,f=h.map(m=>c(m.id)).find(Boolean)??u.default.map(c).find(Boolean)??i[0];for(let m of h){if(Ce(m.id)||i.some(g=>p[g].some(y=>y.id===m.id)))continue;let w=c(m.id)??f,b=a[w].pieces.find(g=>g.id===m.id),v=Math.max(0,...a[w].pieces.map(g=>Ht(g.frame)),...p[w].map(g=>Ht(g.frame)));p[w].push({id:m.id,entry:structuredClone(m.entry),frame:b?{...b.frame}:Et({x:0,y:v,w:12,h:4},nt(a[w])),...b?.ratio?{ratio:b.ratio}:{},...m.block?{block:m.block}:{},...m.settings?{settings:structuredClone(m.settings)}:{},...m.hidden?{hidden:!0}:{},...m.phone?{phone:{...m.phone}}:{},...m.layer?{layer:m.layer}:{}})}}for(let d of i)for(let u of a[d].pieces)Qn(s,n,u)&&!p[d].some(h=>h.id===u.id)&&p[d].push(structuredClone(u));for(let d of i)for(let u of a[d].pieces)u.id.includes("~")&&!i.some(h=>p[h].some(f=>f.id===u.id))&&p[d].push(structuredClone(u));for(let[d]of pn(s,n,o))delete e.layout?.boxes[Wt(n,d)];e.layout??={boxes:{}},e.layout.canvases??={};for(let d of i)d!==o&&(e.layout.canvases[`${n}/${d}`]={pieces:p[d],...a[d].cols?{cols:a[d].cols}:{}});return{pieces:p[o],...a[o].cols?{cols:a[o].cols}:{}}}function Dw(e,t,n,o,s,r){let i=s.canvases?.[o];if(!i)return ce(`This ${et(t)} can't be placed freely yet`);let a=structuredClone(i);for(let d of r?.cells??[]){let u=a.pieces.find(f=>f.id===d.id),h=Et({x:d.cell.c-1,y:d.cell.r-1,w:d.cell.w,h:d.cell.h},nt(a));u?u.frame=h:a.pieces.push({id:d.id,entry:d.id,frame:h})}let l=new Map(a.pieces.map(d=>[d.id,d])),c=[],p=Math.max(0,...a.pieces.map(d=>Ht(d.frame)));for(let[d,u]of pn(s,n))for(let h of an(e,t,u,d).pieces){if(Ce(h.id)||c.some(w=>w.id===h.id))continue;let f=l.get(h.id),m=f?{...f.frame}:{x:0,y:p,w:12,h:4};f||(p+=4),c.push({id:h.id,entry:structuredClone(h.entry),frame:m,...f?.ratio?{ratio:f.ratio}:{},...h.block?{block:h.block}:{},...h.settings?{settings:structuredClone(h.settings)}:{},...h.hidden?{hidden:!0}:{},...h.phone?{phone:{...h.phone}}:{},...h.layer?{layer:h.layer}:{},...u.who?{who:u.who}:f?.who?{who:f.who}:{}})}for(let d of a.pieces)Qn(s,n,d)&&!c.some(u=>u.id===d.id)&&c.push(structuredClone(d));for(let[d]of pn(s,n))delete e.layout?.boxes[Wt(n,d)];return{pieces:c,...a.cols?{cols:a.cols}:{}}}function pg(e,t,n){let o=e.layout?.canvases?.[t];o&&(o.pieces=o.pieces.filter(s=>s.id!==n))}function lt(e,t){e.layout??={boxes:{}},e.layout.canvases??={},e.layout.canvases[t.key]=t.canvas}function Ft(e,t){return e.canvas.pieces.find(n=>n.id===t)??ce("That piece is gone")}function Hw(e,t,n,o=ht){if(Qn(e,t,n))return null;let s=Fw(e,t,o).map(([,r])=>Pr(e,r,n));return s.includes(null)?null:s[0]??"does not take it"}var ad=(e,t,n)=>e.ratio?Math.max(1,Math.round(t*Nw(n)/e.ratio/xo)):void 0;function ug(e,t,n,o){let s=Ft(e,t),r=xe(s)?ko(e.canvas,t):[],i=s.frame;s.frame=Et({...i,x:n,y:o},nt(e.canvas)),r.length||(s.frame=Gl(e.canvas,s.id,s.frame,Bn(s)).frame);let a=s.frame.x-i.x,l=s.frame.y-i.y;for(let p of r){let d=Ft(e,p);d.frame=Et({...d.frame,x:d.frame.x+a,y:d.frame.y+l},nt(e.canvas))}let c=e.canvas.pieces.filter(p=>p!==s&&!p.hidden&&!r.includes(p.id)&&xe(p)===xe(s)&&ro(p,s)&&Ka(p.frame,s.frame)).map(jt);c.length&&Math.max(...c)>=jt(s)&&(s.layer=Rr(s,Math.max(...c)+1),(s.layer===0||xe(s)&&s.layer===-1)&&delete s.layer)}var ld=e=>new Set(e.canvas.pieces.map(t=>t.id));function Xa(e,t){let n=ld(e);if(Ve(t)){if(!n.has(t))return t;for(let o=2;o<=Pw;o++)if(!n.has(`${t}~${o}`))return`${t}~${o}`;return ce(`The ${et(e.section)} has this piece as many times as it can`)}for(let o=1;o<=Os;o++)if(!n.has(`c${o}`))return`c${o}`;return ce(`The ${et(e.section)} holds as many pieces as it can`)}function id(e,t,n,o){o.kind!=="cell"&&ce(`Drop it on the ${et(e.section)} where it shows`);let s=Hw(t,e.part,n,e.zone);s&&ce(`The ${et(e.section)} ${s}`),e.canvas.pieces.length>=Os&&ce(`The ${et(e.section)} holds as many pieces as it can`),Bn(n)&&(e.zone==="top"||e.zone==="bottom")&&!t.parts[e.part]?.growBars?.includes(e.zone)&&ce(`The ${Nn[e.zone].toLowerCase()} is for short pieces. Put this in a column.`);let r=o.cell;n.frame=Et({x:r.c-1,y:r.r-1,w:r.w,h:ad(n,r.w,e.canvas)??r.h},nt(e.canvas)),n.frame=Gl(e.canvas,n.id,n.frame,Bn(n)).frame,n.layer=Rr(n,Math.max(-1,...e.canvas.pieces.filter(i=>!i.hidden&&!xe(i)&&ro(i,n)&&Ka(i.frame,n.frame)).map(jt))+1),(n.layer===0||xe(n)&&n.layer===-1)&&delete n.layer,e.canvas.pieces.push(n)}var Ka=(e,t)=>e.x<t.x+t.w&&t.x<e.x+e.w&&e.y<t.y+t.h&&t.y<e.y+e.h;function jw(e,t){for(let[n,o]of Object.entries(e.parts))if(o)for(let s of[ht,...Vt]){let r=`${o.part}/${s}`,i=e.layout?.canvases?.[r]?.pieces.find(a=>a.id===`el:${t}`);if(i)return{section:n,key:r,piece:i}}return null}function Vw(e,t,n,o,s=ht){let r=pn(t,o,s),i=t.elements?.[n.replace(/~\d{1,2}@/,"@")];if(r.some(([c])=>i?.inner?.includes(`${o}/${c}`)))return"That spot is inside it";let a=r.map(([c,p])=>zr(e,t,n,o,c,p));if(a.includes(null))return null;let l=a[0]??"";return l.startsWith("stays in")?"It stays with the rest of its template":l.startsWith("is read by a script")?"The skin's script looks for it where it is":"This part stays where it is"}function Ww(e,t){let n=Nr(e,t);if(!n||!e.layout)return;let o=e.layout.boxes[n.key];o.pieces=o.pieces.filter(s=>s.id!==`el:${t}`),n.key.startsWith("el:")&&!o.pieces.length&&delete e.layout.boxes[n.key]}function mg(e,t,n,o,s){let r=_w(e,n),i="piece"in t?t.piece:void 0,a="target"in t?t.target:void 0;if(t.t==="dropEl"||t.t==="hideEl"||t.t==="showEl"){let l=jw(e,t.el);if(t.t==="dropEl"&&r(t.target.slot)){t.target.kind!=="cell"&&ce(`Drop it on the ${et(t.target.slot.section)} where it shows`);let c=t.target,p=At(e,c.slot,n,c.fine);if(l&&l.key===p.key)return ug(p,`el:${t.el}`,c.cell.c-1,c.cell.r-1),lt(e,p),!0;n.elements||ce("This library cannot move elements");let d=Vw(e,n,t.el,p.part,p.zone);d&&ce(d),p.canvas.pieces.length>=Os&&ce(`The ${et(p.section)} holds as many pieces as it can`),l&&pg(e,l.key,`el:${t.el}`),Ww(e,t.el);let u={id:`el:${t.el}`,entry:Jo,frame:Et({x:c.cell.c-1,y:c.cell.r-1,w:c.cell.w,h:c.cell.h},nt(p.canvas))};return u.layer=Rr(u,Math.max(-1,...p.canvas.pieces.filter(h=>!h.hidden&&!xe(h)&&Ka(h.frame,u.frame)).map(jt))+1),u.layer===0&&delete u.layer,p.canvas.pieces.push(u),lt(e,p),!0}return l?t.t==="dropEl"?(pg(e,l.key,`el:${t.el}`),!1):((t.t==="hideEl"?l.piece.hidden:!l.piece.hidden)&&ce(t.t==="hideEl"?"It is hidden already":"It shows already"),t.t==="hideEl"?l.piece.hidden=!0:delete l.piece.hidden,!0):!1}if(!r(i)&&!r(a?.slot)&&!(t.t==="reset"&&r(t.slot))&&t.t!=="fit"&&t.t!=="zone")return!1;switch(t.t){case"drop":{if(r(i)&&r(a.slot)){a.kind!=="cell"&&ce(`Drop it on the ${et(a.slot.section)} where it shows`);let p=a;if(i.section!==a.slot.section||i.slot!==a.slot.slot){let u=At(e,i,n),h=Ft(u,i.id),f=i.section===a.slot.section&&So(i.slot,a.slot.slot);Qn(n,u.part,h)&&!f&&ce(`This ${Qn(n,u.part,h)} belongs to the ${et(u.section)}`);let m=At(e,a.slot,n,p.fine),w=ld(m).has(h.id)?Xa(m,h.entry):h.id,b=typeof h.entry=="string"?h.entry:h.entry.kind,v=pn(n,m.part,m.zone).some(([,E])=>E.blocks[b]),g=pn(n,u.part,u.zone).find(([,E])=>E.blocks[b])?.[1],y=h.block??(v?void 0:g?.blocks[b]),k=pn(n,m.part,m.zone)[0]?.[1].template,S=g?.template;y&&k&&S&&k!==S&&!Ce(h.id)&&!Di(n.scope??{},y,k,[S])&&ce(bn);let _={...structuredClone(h),id:w,...y?{block:y}:{}};return delete _.layer,delete _.phone,u.canvas.pieces=u.canvas.pieces.filter(E=>E!==h),id(m,n,_,a),lt(e,u),lt(e,m),!0}let d=At(e,i,n,p.fine);return ug(d,i.id,p.cell.c-1,p.cell.r-1),lt(e,d),!0}if(r(a.slot)){let p=s(t.piece);p||ce("That piece is gone");let d=At(e,a.slot,n,a.kind==="cell"?a.fine:void 0),u=typeof p.entry=="string"?p.entry:p.entry.kind,h=n.parts[e.parts[t.piece.section]?.part??""]?.slots[t.piece.slot],f=pn(n,d.part,d.zone).some(([,b])=>b.blocks[u]),m=p.block??(f?void 0:h?.blocks[u]),w={id:Xa(d,p.entry),entry:structuredClone(p.entry),frame:{x:0,y:0,w:1,h:1},...m?{block:m}:{},...p.settings?{settings:structuredClone(p.settings)}:{},...h?.who?{who:h.who}:{}};return id(d,n,w,a),lt(e,d),o({t:"remove",piece:t.piece}),!0}let l=At(e,i,n),c=Ft(l,i.id);return Ce(c.id)?(l.canvas.pieces=l.canvas.pieces.filter(p=>p!==c),lt(e,l),o({t:"dropEl",el:c.id.slice(3),target:a}),!0):(Qn(n,l.part,c)&&ce(`This ${Qn(n,l.part,c)} belongs to the ${et(l.section)}`),l.canvas.pieces=l.canvas.pieces.filter(p=>p!==c),lt(e,l),o({t:"add",entry:c.entry,...c.block?{block:c.block}:{},target:a}),!0)}case"add":{let l=At(e,t.target.slot,n,t.target.kind==="cell"?t.target.fine:void 0),c=structuredClone(t.entry),p=typeof c=="string"?c:c.kind,d=Yo[p],u=n.scope?.[t.block??""]?.who,h=t.settings?lr(t.settings,p,ce):void 0;return id(l,n,{id:Xa(l,c),entry:c,frame:{x:0,y:0,w:1,h:1},...t.block?{block:t.block}:{},...h?{settings:h}:{},...d?{ratio:d.ratio}:{},...u?{who:u}:{}},t.target),lt(e,l),!0}case"resize":{let l=At(e,t.piece,n,t.fine),c=Ft(l,t.piece.id),p=t.c??c.frame.x+1,d=t.r??c.frame.y+1,u=Et({x:p-1,y:d-1,w:t.w,h:t.h},nt(l.canvas)),h=ad(c,u.w,l.canvas);if(h&&(u=Et({...u,h},nt(l.canvas))),xe(c)){let f=ko(l.canvas,c.id).map(m=>Ft(l,m).frame);if(f.length&&!f.every(m=>jl(m,u))){let m=Math.min(u.x,...f.map(g=>g.x)),w=Math.min(u.y,...f.map(g=>g.y)),b=Math.max(u.x+u.w,...f.map(g=>g.x+g.w)),v=Math.max(u.y+u.h,...f.map(g=>g.y+g.h));u=Et({x:m,y:w,w:b-m,h:v-w},nt(l.canvas))}}return c.frame=u,lt(e,l),!0}case"fit":{let l=e.parts[t.section]?.part;if(!l)return!0;for(let c of[ht,...Vt]){if(!e.layout?.canvases?.[`${l}/${c}`])continue;let p=cd(e,t.section,n,void 0,c),d=p.canvas.pieces;for(let{id:u,h}of t.sizes){let f=d.find(w=>w.id===u);if(!f||Bn(f)||!Number.isInteger(h)||h<=f.frame.h)continue;let m=f.frame;d=d.map(w=>w===f?{...w,frame:Et({...m,h},nt(p.canvas))}:w),d=Vl(d,u,m)}p.canvas.pieces=d.map(u=>({...u,frame:Et(u.frame,nt(p.canvas))})),lt(e,p)}return!0}case"who":{let l=At(e,t.piece,n),c=Ft(l,t.piece.id);return xe(c)&&ce("A panel shows to everyone"),(c.who??null)===t.who&&ce("It shows to them already"),t.who?c.who=t.who:delete c.who,lt(e,l),!0}case"ratio":{let l=At(e,t.piece,n),c=Ft(l,t.piece.id);xe(c)&&ce("A panel takes its shape from its frame");let p=c.frame;t.ratio===null?delete c.ratio:t.ratio>=Iw&&t.ratio<=zw?c.ratio=t.ratio:ce("That shape is too narrow or too wide");let d=ad(c,p.w,l.canvas);return d&&(c.frame=Et({...p,h:d},nt(l.canvas)),l.canvas.pieces=Vl(l.canvas.pieces,c.id,p).map(u=>({...u,frame:Et(u.frame,nt(l.canvas))}))),lt(e,l),!0}case"remove":{let l=At(e,t.piece,n),c=Ft(l,t.piece.id);return c.id==="post"&&l.zone!==ht&&ce("Jcink needs the post text on every post, so it stays"),Ce(c.id)||Qn(n,l.part,c)==="menu"?c.hidden=!0:l.canvas.pieces=l.canvas.pieces.filter(p=>p!==c),xe(c)||(l.canvas.pieces=nu(l.canvas.pieces,c)),lt(e,l),!0}case"hide":case"show":{let l=At(e,t.piece,n),c=Ft(l,t.piece.id);return t.t==="hide"?c.hidden=!0:delete c.hidden,lt(e,l),!0}case"layer":{let l=At(e,t.piece,n),c=Ft(l,t.piece.id),p=l.canvas.pieces.filter(w=>w!==c&&!w.hidden&&xe(w)===xe(c)).map(jt),d=jt(c),u=l.canvas.pieces.filter(w=>w!==c&&!w.hidden&&xe(w)===xe(c)&&ro(w,c)&&Ka(w.frame,c.frame)).map(jt),h=u.filter(w=>w>=d),f=u.filter(w=>w<=d);t.to==="forward"&&!h.length&&ce("Nothing it overlaps is in front of it"),t.to==="backward"&&!f.length&&ce("Nothing it overlaps is behind it");let m=t.to==="front"?Math.max(d,...p)+1:t.to==="back"?Math.min(d,...p)-1:t.to==="forward"?Math.min(...h)+1:Math.max(...f)-1;return c.layer=Rr(c,Math.max(-mn,Math.min(mn,m))),lt(e,l),!0}case"copy":{let l=At(e,t.piece,n),c=Ft(l,t.piece.id);Qn(n,l.part,c)&&ce(`This ${Qn(n,l.part,c)} belongs to the ${et(l.section)}, so it can't be copied`);let p=Xa(l,c.entry);return l.canvas.pieces.push({...structuredClone(c),id:p,frame:Et({...c.frame,x:c.frame.x+2,y:c.frame.y+2},nt(l.canvas))}),lt(e,l),!0}case"settings":{let l=At(e,t.piece,n),c=Ft(l,t.piece.id);Ve(c.entry)||ce("Edit this piece's words instead");let p=lr(t.settings,typeof c.entry=="string"?c.entry:c.entry.kind,ce);return p?c.settings=p:delete c.settings,lt(e,l),!0}case"phoneHide":{let l=At(e,t.piece,n),c=Ft(l,t.piece.id);return t.hide?c.phone={...c.phone,hide:!0}:c.phone&&(delete c.phone.hide,Object.keys(c.phone).length||delete c.phone),lt(e,l),!0}case"phoneOrder":{let l=At(e,t.piece,n),c=Ft(l,t.piece.id);c.phone?.hide&&ce("It does not show on phones");let p=new Map(l.canvas.pieces.map(b=>[b.id,b])),d=In(l.canvas).filter(b=>!p.get(b).phone?.hide),u=d.indexOf(c.id),h=t.dir==="up"?u-1:u+1;(h<0||h>=d.length)&&ce(t.dir==="up"?"It is first on phones already":"It is last on phones already"),[d[u],d[h]]=[d[h],d[u]];let f={...l.canvas,pieces:l.canvas.pieces.map(b=>({...b,...b.phone?{phone:{...b.phone.hide?{hide:!0}:{}}}:{}}))},w=In(f).filter(b=>!p.get(b).phone?.hide).every((b,v)=>d[v]===b);for(let b of l.canvas.pieces){let v=d.indexOf(b.id),g={...b.phone?.hide?{hide:!0}:{},...!w&&v>=0?{order:v}:{}};g.hide||g.order!==void 0?b.phone=g:delete b.phone}return lt(e,l),!0}case"split":{let l=At(e,t.piece,n),c=Ft(l,t.piece.id),p=typeof c.entry=="string"?Go[c.entry]:void 0;p||ce("This piece does not split");let d=new Set(pn(n,l.part,l.zone).flatMap(([,w])=>w.kinds)),u=ld(l),h=p.filter(w=>d.has(w)&&!u.has(w));h.length||ce("Nothing to split into here"),c.frame.w<h.length&&ce(`Make it at least ${h.length} columns wide first`);let f=Math.floor(c.frame.w/h.length),m=h.map((w,b)=>({id:w,entry:w,frame:{...c.frame,x:c.frame.x+b*f,w:b===h.length-1?c.frame.w-b*f:f},...c.layer?{layer:c.layer}:{},...c.phone?.hide?{phone:{hide:!0}}:{}}));return l.canvas.pieces.splice(l.canvas.pieces.indexOf(c),1,...m),lt(e,l),!0}case"zone":return Uw(e,t.section,t.op,n),!0;case"reset":{let l=e.parts[t.slot.section]?.part;if(l)for(let c of[ht,...Vt])delete e.layout?.canvases?.[`${l}/${c}`];return e.layout?.canvases&&!Object.keys(e.layout.canvases).length&&delete e.layout.canvases,!0}default:return ce("It places its pieces freely already")}}var hg=5;function Uw(e,t,n,o){let s=e.parts[t]?.part;if(!s||!o.parts[s]?.card)return ce(`This ${et(t)} has no zones`);if(!Dn(e.layout?.canvases,s).some(p=>p!=="mini")){let p=Vt.find(d=>d!=="mini"&&o.canvases?.[`${s}/${d}`]);if(!p)return ce(`This ${et(t)} can't be placed freely yet`);lt(e,cd(e,t,o,void 0,p))}let r=e.layout.canvases,i=p=>`${s}/${p}`,a=rn.filter(p=>r[i(p)]),l=Hi(r,s),c=(p,d)=>p.forEach((u,h)=>r[i(u)]=au(r[i(u)],d[h]));switch(n.op){case"addColumn":{if(a.length>=rn.length)return ce(`A ${et(t)} has at most ${rn.length} columns`);let p=l.indexOf(Math.max(...l)),d=Math.floor(l[p]/2);if(d<zn)return ce("No column is wide enough to share");let u=rn.filter(b=>!r[i(b)]),h=a[a.length-1],f=u.find(b=>!h||b>h)??u[0];r[i(f)]={pieces:[],height:hg};let m=rn.filter(b=>r[i(b)]),w=m.map(b=>b===f?d:b===a[p]?l[p]-d:l[a.indexOf(b)]);c(m,w);return}case"removeColumn":{let p=a.indexOf(n.zone);if(p<0)return ce("That column is gone");if(a.length===1)return ce(`A ${et(t)} needs at least one column`);let d=a[p>0?p-1:1],u=r[i(a[p])],h=r[i(d)];if(u.pieces.some(b=>h.pieces.some(v=>v.id===b.id)))return ce("The column beside it holds the same piece");let f=Math.max(0,...h.pieces.map(b=>Ht(b.frame))),m=Math.min(...u.pieces.map(b=>b.frame.y),1/0);h.pieces=[...h.pieces,...u.pieces.map(b=>({...b,frame:{...b.frame,y:b.frame.y-(Number.isFinite(m)?m:0)+f}}))],delete r[i(a[p])];let w=a.filter((b,v)=>v!==p);c(w,w.map(b=>l[a.indexOf(b)]+(b===d?l[p]:0)));return}case"width":{let p=a.indexOf(n.zone);if(p<0)return ce("That column is gone");if(a.length===1)return ce(`One column fills the ${et(t)}`);let d=Math.round(n.cols)-l[p],u=p<a.length-1?Ul(l,p,d):Ul(l,p-1,-d);if(u.every((h,f)=>h===l[f]))return ce(`Each column is at least ${zn} of ${_s} wide`);c(a,u);return}case"bar":{let p=i(n.bar);if(n.show){if(r[p])return ce("It shows already");r[p]={pieces:[],height:hg};return}let d=r[p];if(!d)return ce("It is hidden already");if(d.pieces.some(u=>!u.hidden))return ce(`Move its pieces out first: only an empty ${Nn[n.bar].toLowerCase()} can be hidden`);delete r[p];return}}}var Ya=class extends Error{},fe=e=>{throw new Ya(e)};function pt(e){let t=e.entry;return typeof t=="string"?en[t]??_i[t]??t:t.kind==="link"?`Link "${t.label}"`:t.kind==="fact"?`Fact "${t.label}"`:"Your words"}function md(e,t,n){let o=structuredClone(e),s=[],r=new Set;try{qa(o,t,gn(o,n),s,r)}catch(a){if(a instanceof Ya||a instanceof fi||uu(a))return{ok:!1,reason:a.message};throw a}let i=qi(o,n,r);return i.length?{ok:!1,reason:i[0]}:{ok:!0,spec:o,notes:s}}function fg(e,t,n){let o=/^slot:([^/]+)\/([\w-]+)$/.exec(n);if(!o)return null;let s=t.parts[o[1]]?.section;return s&&e.parts[s]?.part===o[1]?{section:s,slot:o[2]}:null}function dd(e,t,n){let o=n(e.layout?.boxes[t]?.pieces??[]);_r(e,t,o.length?{pieces:o}:null)}function xt(e,t,n,o){let s=e.parts[t.section],r=s&&n.parts[s.part]?.slots[t.slot];if(!s||!r)return fe(`There is no spot "${t.slot}" here`);let i=jn(t.section,r.template);return o.add(i),{spec:e,ref:t,pick:s,def:r,a:structuredClone(an(e,t.section,r,t.slot)),component:i,lib:n}}function kt(e){let t=e.a;if(t.grid){let n=t.pieces.filter(o=>!o.hidden).sort((o,s)=>Co(o.cell,s.cell));t.pieces=[...n,...t.pieces.filter(o=>o.hidden)]}for(let n of t.pieces)n.layer===0&&delete n.layer;_r(e.spec,Wt(e.pick.part,e.ref.slot),JSON.stringify(t)===JSON.stringify(Vn(e.def))?null:t)}function ud(e){e.a.grid||(e.a.lined&&fe("This spot keeps its pieces in a line. Turn on Place freely first."),e.a=Ir(e.a,e.def))}function vg(e,t){let n=e.a.grid;if(!(!t||!n||n.fine)){Number.isInteger(t.rows)&&t.rows>=1&&t.rows<=Ze||fe("That place is outside the grid");for(let o of e.a.pieces){let s=t.cells.find(a=>a.id===o.id)?.cell;if(!o.cell||!s)continue;let r=Math.round(s.r),i=Math.round(s.h);r>=1&&i>=1&&r+i-1<=Ze||fe("That place is outside the grid"),o.cell={...o.cell,r,h:i}}e.a.grid={...n,rows:t.rows,fine:!0}}}var yg=e=>e.reduce((t,n)=>n.cell&&!n.hidden?Math.max(t,n.cell.r+n.cell.h-1):t,0),hd=(e,t)=>e.section===t.section&&e.slot===t.slot;function Tn(e,t){let n=e.a.pieces.findIndex(s=>s.id===t);if(n<0)return fe("That piece is not in this spot");let o=e.a.pieces[n];return{list:o.hidden?"held":"pieces",i:n,piece:o}}function gg(e){return e.filter(n=>!n.hidden&&!n.phone?.hide).map((n,o)=>({p:n,k:n.phone?.order??o,i:o})).sort((n,o)=>n.k-o.k||n.i-o.i).map(n=>n.p)}function bg(e,t){let n=t.every((o,s)=>o===e.filter(r=>!r.hidden&&!r.phone?.hide)[s]);for(let o=0;o<e.length;o++){let s=e[o],r=t.indexOf(s),i={...s.phone?.hide?{hide:!0}:{},...!n&&r>=0?{order:r}:{}},a={...s};i.hide||i.order!==void 0?a.phone=i:delete a.phone,e[o]=a;let l=t.indexOf(s);l>=0&&(t[l]=a)}}function wg(e,t){let n=Tn(e,t);e.a.pieces.splice(n.i,1);let{cell:o,hidden:s,layer:r,phone:i,...a}=n.piece;return i?.hide?{...a,phone:{hide:!0}}:a}function pd(e,t,n){e.a.pieces.some(a=>a.id===t.id)&&fe(`${pt(t)} is already in this spot`);let o=Ce(t.id)?Gw(e,t.id.slice(3)):Zw(e.lib,e.def,t);if(o&&fe(o),n.kind==="insert"){e.a.grid&&fe("This spot places pieces freely. Drop it on the cells.");let a=e.a.pieces.filter(p=>!p.hidden),l=Math.max(0,Math.min(a.length,Math.round(n.index))),c=l<a.length?e.a.pieces.indexOf(a[l]):e.a.pieces.length;e.a.pieces.splice(c,0,t);return}ud(e),vg(e,n.fine);let s=Ni(n.cell,e.a.grid.cols),r=n.cell;if(!s||s.c!==r.c||s.w!==r.w||s.r!==r.r||s.h!==r.h||s.r+s.h-1>Ze)return fe("That place is outside the grid");let i=kg(e.a.pieces,s);e.a.pieces.push({...t,cell:s,...i?{layer:i}:{}})}function Gw(e,t){let n=zr(e.spec,e.lib,t,e.pick.part,e.ref.slot,e.def);return n?n.startsWith("cannot go in")?rd({fits:e.lib.elements?.[t.replace(/~\d{1,2}@/,"@")]?.fits??[]},e.def.template):n.startsWith("stays in")?`${bn} It stays with the rest of its template.`:n==="cannot move inside itself"?`${bn} That spot is inside it.`:n.startsWith("is read by a script")?`${bn} The skin's script looks for it where it is.`:`${bn} This part stays where it is.`:null}function Zw(e,t,n){if(!Pr(e,t,n))return null;let o=fn(t,n),s=o?e.scope?.[o]:void 0;return s?rd(Za(s),t.template):`${bn} This spot does not take ${pt(n)}.`}function xg(e,t){return(Ut(e.spec,e.lib).get(e.component)??[]).flatMap(o=>o.arrangement.pieces.filter(s=>!(t&&hd(o,t.slot)&&s.id===t.id)))}function Xw(e,t,n,o,s){let r=dt(e.entry),i=fn(t.def,e),{block:a,...l}=e,c=n.def.blocks[r]?l:{...l,...i?{block:i}:{}};fn(n.def,c)!==i&&c.settings&&(delete c.settings,s.push(`${pt(c)} takes this spot's look, so its settings start fresh`));let p=xg(n,{slot:o,id:o.id});if(p.some(d=>d.id===c.id)){let d=Ve(c.entry)?Xi(p,r):Zi(p);if(!d)return fe(`This part of the skin has ${pt(c)} as many times as it can`);c.id=d}return c}function Kw(e,t){let n=e.grid.cols,o=e.pieces.filter(r=>!r.hidden&&r.cell).map(r=>r.cell),s={...t,c:t.c+t.w};return s.c+s.w-1<=n&&!o.some(r=>Ko(r,s))?s:{...t,r:Math.min(Ze-t.h+1,yg(e.pieces)+1)}}function kg(e,t){let n=e.filter(o=>!o.hidden&&o.cell&&Ko(o.cell,t));return n.length?Math.min(mn,Math.max(...n.map(o=>o.layer??0))+1):0}function qw(e,t,n,o,s){let r=Math.floor(t/e),i=1;return Array.from({length:e},(a,l)=>{let c=l===e-1?t-i+1:r,p={c:i,w:c,r:n,h:1};return o&&(p.x=o),s&&(p.y=s),i+=c,p})}function qa(e,t,n,o,s){if(!mg(e,t,n,i=>qa(e,i,n,o,s),i=>{let a=e.parts[i.section],l=a&&n.parts[a.part]?.slots[i.slot];return l?an(e,i.section,l,i.slot).pieces.find(c=>c.id===i.id)??null:null}))switch(t.t){case"ratio":return fe("Pick its shape in Style. Only pieces on a canvas keep a shape of their own");case"who":return fe("Only pieces on a canvas pick who sees them");case"region":case"size":case"sideWidth":case"addBox":case"removeBox":return pu(e,t,n,o);case"drop":{let i=xt(e,t.piece,n,s),a=hd(t.piece,t.target.slot),l=a?i:xt(e,t.target.slot,n,s),c=wg(i,t.piece.id),p=a||Ce(c.id)?c:Xw(c,i,l,t.piece,o);pd(l,p,t.target),kt(i),a||kt(l);return}case"add":{let i=xt(e,t.target.slot,n,s),a=structuredClone(t.entry);Ve(a)||(a.kind==="link"?xn(a.label)&&As(a.href):a.kind==="fact"?xn(a.label)&&Number.isInteger(a.field)&&a.field>0:Ms(a.text))||fe("That piece needs its words checked");let l=Ut(e,n).get(i.component)??[],c=dt(a),{kept:p,drawn:d}=Zl(e,l),u=[...Fs(p),...d.map(b=>({id:b,entry:b}))],h=Ve(a)?Xi(u,c):Zi(u);if(!h)return fe(`This part of the skin has ${pt({entry:a})} as many times as it can`);let f=i.def.blocks[c]?void 0:t.block??l.map(b=>b.def.blocks[c]).find(b=>b),m=f?{block:f}:{},w=t.settings?lr(t.settings,c,fe):void 0;pd(i,{id:h,entry:a,...m,...w?{settings:w}:{}},t.target),kt(i);return}case"copy":{let i=xt(e,t.piece,n,s),a=Tn(i,t.piece.id);a.list!=="pieces"&&fe("Show it first");let l=fn(i.def,a.piece);l&&n.scope?.[l]?.copyable===!1&&fe(`${pt(a.piece)} holds a spot of its own, so it can't be copied`);let c=xg(i),p=Ve(a.piece.entry)?Xi(c,dt(a.piece.entry)):Zi(c);if(!p)return fe(`This part of the skin has ${pt(a.piece)} as many times as it can`);let{cell:d,layer:u,hidden:h,...f}=structuredClone(a.piece),m={...f,id:p};if(i.a.grid&&d){let w=Kw(i.a,d),b=kg(i.a.pieces,w);i.a.pieces.push({...m,cell:w,...b?{layer:b}:{}})}else i.a.pieces.splice(a.i+1,0,m);o.push(`${pt(m)} copied`),kt(i);return}case"resize":{let i=xt(e,t.piece,n,s);ud(i),vg(i,t.fine);let a=Tn(i,t.piece.id);a.list!=="pieces"&&fe("Show it first");let l=a.piece.cell,c={...l,c:Math.round(t.c??l.c),r:Math.round(t.r??l.r),w:Math.round(t.w),h:Math.round(t.h)};(c.c<1||c.r<1)&&fe("It does not fit there"),(c.w<1||c.h<1||c.c+c.w-1>i.a.grid.cols||c.r+c.h-1>Ze)&&fe("It does not fit there"),a.piece.cell=c,kt(i);return}case"align":{let i=xt(e,t.piece,n,s);ud(i);let a=Tn(i,t.piece.id);a.list!=="pieces"&&fe("Show it first");let l={...a.piece.cell};for(let c of["x","y"]){if(!(c in t))continue;let p=t[c];p===void 0?delete l[c]:kn.includes(p)?l[c]=p:fe("Unknown line-up")}a.piece.cell=l,kt(i);return}case"remove":{let i=xt(e,t.piece,n,s);if(Ce(t.piece.id)){let a=Tn(i,t.piece.id);i.a.pieces[a.i]={...a.piece,hidden:!0}}else wg(i,t.piece.id);kt(i);return}case"dropEl":{if(!n.elements)return fe("This library cannot move elements");let i=Nr(e,t.el),a=i&&fg(e,n,i.key);if(a)return qa(e,{t:"drop",piece:{...a,id:`el:${t.el}`},target:t.target},n,o,s);i&&dd(e,i.key,c=>c.filter(p=>p.id!==`el:${t.el}`));let l=xt(e,t.target.slot,n,s);pd(l,{id:`el:${t.el}`,entry:Jo},t.target),kt(l);return}case"hideEl":case"showEl":{let i=Nr(e,t.el),a=i&&fg(e,n,i.key);if(a)return qa(e,{t:t.t==="hideEl"?"hide":"show",piece:{...a,id:`el:${t.el}`}},n,o,s);let l=`el:${t.el}`;if(t.t==="showEl"){if(!i)return fe("It shows already");dd(e,i.key,p=>p.filter(d=>d.id!==l));return}if(i)return fe("It is hidden already");if(!n.elements?.[t.el.replace(/~\d{1,2}@/,"@")]?.movable)return fe("This part stays where it is");let c=t.el.replace(/\.\d+$/,"");if(c===t.el)return fe("Hide the whole piece instead");dd(e,`el:${c}`,p=>[...p,{id:l,entry:Jo,hidden:!0}]);return}case"hide":case"show":{let i=xt(e,t.piece,n,s),a=Tn(i,t.piece.id);if(a.list==="held"==(t.t==="hide"))return fe(t.t==="hide"?"It is hidden already":"It shows already");let l={...a.piece};t.t==="hide"?l.hidden=!0:(delete l.hidden,i.a.grid&&(!l.cell||l.cell.c+l.cell.w-1>i.a.grid.cols)&&(l.cell={c:1,w:i.a.grid.cols,r:Math.min(Ze,yg(i.a.pieces)+1),h:1})),i.a.pieces[a.i]=l,kt(i);return}case"layer":{let i=xt(e,t.piece,n,s);if(!i.a.grid)return fe("Only pieces placed freely stack");let a=Tn(i,t.piece.id);a.list!=="pieces"&&fe("Show it first");let l=a.piece.layer??0,c=i.a.pieces.filter(u=>u!==a.piece&&!u.hidden).map(u=>u.layer??0),p={front:Math.max(l,...c.map(u=>u+1)),back:Math.min(l,...c.map(u=>u-1)),forward:l+1,backward:l-1}[t.to],d=Math.max(-mn,Math.min(mn,p));if(d===l)return fe(t.to==="front"||t.to==="forward"?"It is on top already":"It is at the back already");a.piece.layer=d,kt(i);return}case"phoneHide":{let i=xt(e,t.piece,n,s),a=Tn(i,t.piece.id);if(a.list==="held")return fe("It is hidden everywhere already");if(!!a.piece.phone?.hide===t.hide)return fe(t.hide?"It is hidden on phones already":"It shows on phones already");let l={...a.piece};t.hide?l.phone={hide:!0}:delete l.phone,i.a.pieces[a.i]=l,bg(i.a.pieces,gg(i.a.pieces)),kt(i);return}case"phoneOrder":{let i=xt(e,t.piece,n,s),a=Tn(i,t.piece.id);if(a.list==="held"||a.piece.phone?.hide)return fe("It does not show on phones");let l=gg(i.a.pieces),c=l.indexOf(a.piece),p=t.dir==="up"?c-1:c+1;if(p<0||p>=l.length)return fe(t.dir==="up"?"It is first on phones already":"It is last on phones already");[l[c],l[p]]=[l[p],l[c]],bg(i.a.pieces,l),kt(i);return}case"freeUp":{let i=xt(e,t.slot,n,s);if(i.a.grid)return fe("This spot already places pieces freely");let{lined:a,...l}=i.a;i.a=Ir(l,i.def),kt(i);return}case"lineUp":{let i=xt(e,t.slot,n,s);if(!i.a.grid&&i.a.lined)return fe("This spot already keeps its pieces in a line");let a=({cell:c,layer:p,...d})=>d,l=i.a.pieces.filter(c=>!c.hidden);i.a.grid&&l.sort((c,p)=>Co(c.cell,p.cell)),i.a={pieces:[...l.map(a),...i.a.pieces.filter(c=>c.hidden).map(a)],lined:!0},kt(i);return}case"finer":{let i=xt(e,t.slot,n,s);if(!i.a.grid)return fe("Turn on Place freely first");if(i.a.grid.cols*2>oo)return fe("The grid is as fine as it goes");i.a.grid={...i.a.grid,cols:i.a.grid.cols*2};for(let a of i.a.pieces)a.cell&&(a.cell={...a.cell,c:a.cell.c*2-1,w:a.cell.w*2});kt(i);return}case"split":{let i=xt(e,t.piece,n,s),a=Tn(i,t.piece.id);a.list!=="pieces"&&fe("Show it first");let l=dt(a.piece.entry),c=Go[l];if(!c)return fe(`${pt(a.piece)} does not split`);let p=Ut(e,n).get(i.component)??[],d=new Set(Fs(p).map(h=>h.id)),u=c.filter(h=>i.def.kinds.includes(h)&&!d.has(h));if(u.length||fe("Nothing to split into here"),i.a.grid){let h=a.piece.cell;h.w<u.length&&fe(`Make it at least ${u.length} columns wide first`);let f=qw(u.length,h.w,h.r,"start").map(m=>({...m,c:m.c+h.c-1,h:h.h}));i.a.pieces.splice(a.i,1,...u.map((m,w)=>({id:m,entry:m,cell:f[w]})))}else i.a.pieces.splice(a.i,1,...u.map(h=>({id:h,entry:h})));kt(i);return}case"settings":{let i=xt(e,t.piece,n,s),a=Tn(i,t.piece.id);Ve(a.piece.entry)||fe("Edit this piece's words instead");let l=lr(t.settings,dt(a.piece.entry),fe);l?a.piece.settings=l:delete a.piece.settings,kt(i);return}case"box":{let i=xt(e,t.slot,n,s);if(!i.a.grid)return fe("Turn on Place freely first");let a={...i.a.grid},l=t.box,c=(p,d,u)=>p===void 0||Number.isInteger(p)&&p>=d&&p<=u;if((!c(l.cols,1,oo)||!c(l.rows,1,Ze)||!c(l.gapX,0,Ts)||!c(l.gapY,0,Ts)||!c(l.rowMin,0,Pi))&&fe("That setting is out of range"),l.rows!==void 0&&(a.rows=l.rows),"rows"in l&&l.rows===void 0&&delete a.rows,l.gapX!==void 0&&(a.gapX=l.gapX),l.gapY!==void 0&&(a.gapY=l.gapY),l.rowMin!==void 0&&(a.rowMin=l.rowMin),l.cols!==void 0&&l.cols!==a.cols){let p=a.cols,d=l.cols,u=h=>{let f=Math.min(d,Math.floor((h.c-1)*d/p)+1),m=Math.max(1,Math.min(d-f+1,Math.round(h.w*d/p)));return{...h,c:f,w:m}};a.cols=d;for(let h of i.a.pieces)h.cell&&(h.cell=u(h.cell))}i.a.grid=a,kt(i);return}case"reset":{let i=xt(e,t.slot,n,s),a=(Ut(e,n).get(i.component)??[]).filter(h=>!hd(h,t.slot)),l=new Map;for(let h of Ut(e,n).get(i.component)??[])for(let f of h.def.default)l.set(f,(l.get(f)??0)+1);let c=new Map;for(let h of Fs(a))Ve(h.entry)&&c.set(h.id,(c.get(h.id)??0)+1);let p=Vn(i.def),d=h=>(c.get(h.id)??0)<Math.max(1,l.get(h.id)??0),u=p.pieces.filter(h=>!d(h));for(let h of u)o.push(`${pt(h)} stays where you put it`);i.a={...p,pieces:p.pieces.filter(d)},kt(i);return}}}var Re=(e,t={},...n)=>{let o=document.createElement(e);for(let[s,r]of Object.entries(t))o.setAttribute(s,r);return o.append(...n),o},Yw=e=>e.replace(/^mwb?-/,"").replace(/[-_]+/g," ").replace(/^./,t=>t.toUpperCase());function gi(e,t){let n=Ki(e,t);return n?.cls?Yw(n.cls.split(/\s+/)[0]):n?.tag?`${n.tag} element`:"Element"}var fo=(e,t)=>Ce(t.id)?gi(e,t.id.slice(3)):pt(t);function fd(e,t,n,o){let s=Re("div",{class:"tune-layers",role:"tree","aria-label":"Layers"});e.append(s);let r=()=>{s.replaceChildren();let i=Ut(n.spec(),o).get(t)??[],a=n.selected(),l=(d,u)=>{let h=n.dispatch(d);if(!h.ok){u.append(Re("p",{class:"tune-note tune-slot-error",role:"alert"},h.reason));return}r()},c=new Set;for(let{section:d,slot:u,def:h,arrangement:f}of i){c.add(h.template);let m=Re("li",{role:"treeitem","aria-expanded":"true",class:"tune-layers-box"},Re("span",{class:"tune-layers-label"},h.label)),w=Re("ul",{role:"group"});if(m.append(w),n.phone){let v=h.kinds.filter(g=>!yn.includes(g));if(v.length){let g=Re("select",{class:"tune-layers-add","aria-label":`Add a piece to ${h.label}`},Re("option",{value:""},"Add a piece\u2026"),...v.map(y=>Re("option",{value:y},pt({entry:y}))));g.addEventListener("change",()=>{let y=g.value;if(!y)return;let k=Hn(f),S=f.grid?{kind:"cell",slot:{section:d,slot:u},cell:{c:1,w:f.grid.cols,r:Math.min(Ze,k.reduce((_,E)=>Math.max(_,E.cell?E.cell.r+E.cell.h-1:0),0)+1),h:1}}:{kind:"insert",slot:{section:d,slot:u},index:k.length};l({t:"add",entry:y,target:S},m)}),m.insertBefore(g,w)}}let b=Hn(f);f.grid&&b.sort((v,g)=>Co(v.cell,g.cell));for(let v of b){let g={section:d,slot:u,id:v.id},y=`${d}/${u}/${v.id}`,k=Re("li",{role:"treeitem",class:"tune-layers-row","data-piece":y});a===y&&k.setAttribute("aria-selected","true");let S=Re("button",{type:"button",class:"tune-link"},fo(o,v));S.addEventListener("click",()=>n.select(g));let _=Re("button",{type:"button",class:"pv-btn tune-small","aria-label":`Hide ${fo(o,v)}`},"Hide");if(_.addEventListener("click",()=>l(Ce(v.id)?{t:"hideEl",el:v.id.slice(3)}:{t:"hide",piece:g},k)),k.append(S,_),!Ce(v.id)){let E=fo(o,v),V=!!v.phone?.hide,W=Re("button",{type:"button",class:"pv-btn tune-small","aria-pressed":String(V),"aria-label":`${V?"Show":"Hide"} ${E} on phones`},V?"Show on phones":"Hide on phones");if(W.addEventListener("click",()=>l({t:"phoneHide",piece:g,hide:!V},k)),k.append(W),!V){let se=Re("button",{type:"button",class:"pv-btn tune-small","aria-label":`Move ${E} up on phones`},"Phone \u2191");se.addEventListener("click",()=>l({t:"phoneOrder",piece:g,dir:"up"},k));let ge=Re("button",{type:"button",class:"pv-btn tune-small","aria-label":`Move ${E} down on phones`},"Phone \u2193");ge.addEventListener("click",()=>l({t:"phoneOrder",piece:g,dir:"down"},k)),k.append(se,ge)}if(n.phone&&(Ve(v.entry)||Cn.test(v.id))){let se=Re("button",{type:"button",class:"pv-btn tune-small","aria-label":`Copy ${E}`},"Copy");se.addEventListener("click",()=>l({t:"copy",piece:g},k)),k.append(se)}}if(f.grid&&!n.phone){let E=Re("button",{type:"button",class:"pv-btn tune-small","aria-label":`Bring ${fo(o,v)} forward`},"\u2191");E.addEventListener("click",()=>l({t:"layer",piece:g,to:"forward"},k));let V=Re("button",{type:"button",class:"pv-btn tune-small","aria-label":`Send ${fo(o,v)} back`},"\u2193");V.addEventListener("click",()=>l({t:"layer",piece:g,to:"backward"},k)),k.append(E,V)}if(zs.test(v.id)||Cn.test(v.id)){let E=Re("button",{type:"button",class:"pv-btn tune-small","aria-label":`Delete ${fo(o,v)}`},"Delete");E.addEventListener("click",()=>l({t:"remove",piece:g},k)),k.append(E)}w.append(k)}for(let v of En(f)){let g={section:d,slot:u,id:v.id},y=Re("li",{role:"treeitem",class:"tune-layers-row tune-layers-hidden","data-piece":`${d}/${u}/${v.id}`}),k=Re("button",{type:"button",class:"pv-btn tune-small","aria-label":`Show ${fo(o,v)}`},"Show");k.addEventListener("click",()=>l(Ce(v.id)?{t:"showEl",el:v.id.slice(3)}:{t:"show",piece:g},y)),y.append(Re("span",{},`${fo(o,v)} (hidden)`),k),w.append(y)}s.append(m)}let p=[];for(let[d,u]of Object.entries(n.spec().layout?.boxes??{}))if(d.startsWith("el:"))for(let h of En(u)){let f=Ki(o,h.id.slice(3));f&&f.fits.some(m=>c.has(m))&&p.push(h.id.slice(3))}if(p.length){let d=Re("li",{role:"treeitem","aria-expanded":"true",class:"tune-layers-box"},Re("span",{class:"tune-layers-label"},"Hidden parts")),u=Re("ul",{role:"group"});for(let h of p){let f=Re("li",{role:"treeitem",class:"tune-layers-row tune-layers-hidden","data-el":h}),m=Re("button",{type:"button",class:"pv-btn tune-small","aria-label":`Show ${gi(o,h)}`},"Show");m.addEventListener("click",()=>l({t:"showEl",el:h},f)),f.append(Re("span",{},`${gi(o,h)} (hidden)`),m),u.append(f)}d.append(u),s.append(d)}};return r(),e.append(Re("p",{class:"tune-note"},"Phone \u2191 and Phone \u2193 change what phones show first. Screen readers keep the order the page has on a computer.")),{draw:r}}function Sg(e,t,n,o){let s=Re("div",{class:"tune-layers",role:"tree","aria-label":"Layers"});e.append(s);let r=()=>{s.replaceChildren();let i=`${t.part}/${t.slot}`,a=n.spec().layout?.canvases?.[i]??o.canvases?.[i];if(!a)return;let l=Re("ul",{role:"group"});s.append(l);let c=new Map(a.pieces.map(u=>[u.id,u])),p=[...In(a),...a.pieces.filter(u=>!u.hidden&&!In(a).includes(u.id)).map(u=>u.id)],d=n.selected();for(let u of p){let h=c.get(u);if(Ce(h.id))continue;let f={section:t.section,slot:t.slot,id:u},m=`${t.section}/${t.slot}/${u}`,w=fo(o,h),b=Re("li",{role:"treeitem",class:"tune-layers-row","data-piece":m});d===m&&b.setAttribute("aria-selected","true");let v=S=>{let _=n.dispatch(S);_.ok?r():b.append(Re("p",{class:"tune-note tune-slot-error",role:"alert"},_.reason))},g=Re("button",{type:"button",class:"tune-link"},w);g.addEventListener("click",()=>n.select(f));let y=!!h.phone?.hide,k=Re("button",{type:"button",class:"pv-btn tune-small","aria-pressed":String(y),"aria-label":`${y?"Show":"Hide"} ${w} on phones`},y?"Show on phones":"Hide on phones");if(k.addEventListener("click",()=>v({t:"phoneHide",piece:f,hide:!y})),b.append(g,k),!y){let S=Re("button",{type:"button",class:"pv-btn tune-small","aria-label":`Move ${w} up on phones`},"Phone \u2191");S.addEventListener("click",()=>v({t:"phoneOrder",piece:f,dir:"up"}));let _=Re("button",{type:"button",class:"pv-btn tune-small","aria-label":`Move ${w} down on phones`},"Phone \u2193");_.addEventListener("click",()=>v({t:"phoneOrder",piece:f,dir:"down"})),b.append(S,_)}l.append(b)}};r()}var Jw="http://www.w3.org/2000/svg",gd=50,ct=(e,t={},...n)=>{let o=document.createElement(e);for(let[s,r]of Object.entries(t))o.setAttribute(s,r);return o.append(...n),o},bi=(e,t)=>{let n=document.createElementNS(Jw,e);for(let[o,s]of Object.entries(t))n.setAttribute(o,s);return n},go=e=>Math.max(0,Math.min(at,Math.round(e))),Ja=(e,t)=>go(t?Math.round(e/gd)*gd:e),Cg=new Map;function Qw(e,t){let n=e.points;if(n.length>=Oa)return{shape:e,index:-1};let o=0,s=1/0;for(let i=0;i<n.length;i++){let a=n[i],l=n[(i+1)%n.length],c=l.x-a.x,p=l.y-a.y,d=c||p?Math.max(0,Math.min(1,((t.x-a.x)*c+(t.y-a.y)*p)/(c*c+p*p))):0,u=Math.hypot(a.x+d*c-t.x,a.y+d*p-t.y);u<s&&([o,s]=[i,u])}let r=n.map(i=>({...i}));return delete r[o].c,r.splice(o+1,0,{x:go(t.x),y:go(t.y)}),{shape:{...e,points:r},index:o+1}}function Eg(e,t){return e.points.length<=ai?e:{...e,points:e.points.filter((n,o)=>o!==t)}}function ev(e,t){let n=e.points[t];return n.x===at/2?-1:e.points.findIndex((o,s)=>s!==t&&Math.abs(o.x-(at-n.x))<=1&&Math.abs(o.y-n.y)<=1)}function $g(e,t,n,o){let s=o?ev(e,t):-1,r=e.points.map(i=>({...i}));return r[t]={...r[t],x:go(n.x),y:go(n.y)},s>=0&&(r[s]={...r[s],x:go(at-n.x),y:go(n.y)}),{...e,points:r}}function tv(e,t){let n=e.points.map(s=>({...s})),o=n[t];if(o.c)delete o.c;else{let s=n[(t+1)%n.length],r=(o.x+s.x)/2,i=(o.y+s.y)/2,a=r-at/2,l=i-at/2,c=Math.hypot(a,l)||1;o.c={x:go(r+a/c*150),y:go(i+l/c*150)},delete o.r}return{...e,points:n}}function Qa(e,t,n,o=!0){let s=Cg.get(e)??{picked:0,snap:!0,mirror:!1};Cg.set(e,s);let r=t??tr.square.shape;s.picked>=r.points.length&&(s.picked=0);let i=ct("div",{class:"tune-shape",role:"group","aria-label":"Shape"}),a=b=>{er(b)||n(b,i)},l=ct("label",{class:"tune-row tune-shape-start"},ct("span",{class:"tune-slot-name"},"Start from")),c=ct("select",{});c.append(ct("option",{value:""},"Pick a starting shape"));for(let[b,v]of Object.entries(tr))c.append(ct("option",{value:b},v.label));c.addEventListener("change",()=>{let b=tr[c.value];b&&(s.picked=0,a(r.line?{...b.shape,line:r.line}:b.shape))}),l.append(c);let p=bi("svg",{class:"tune-shape-board",viewBox:`-40 -40 ${at+80} ${at+80}`,tabindex:"0",role:"application","aria-label":"Shape points. Arrow keys move the picked point, Delete removes it."}),d=b=>{let v=p.getBoundingClientRect();if(!v.width||!v.height)return{x:0,y:0};let g=at+80;return{x:(b.clientX-v.left)/v.width*g-40,y:(b.clientY-v.top)/v.height*g-40}},u=()=>{p.replaceChildren(bi("rect",{x:"0",y:"0",width:String(at),height:String(at),class:"tune-shape-frame"}),bi("path",{d:Pa(r),class:"tune-shape-fill"})),r.points.forEach((v,g)=>{let y=bi("circle",{cx:String(v.x),cy:String(v.y),r:g===s.picked?"34":"26",class:`tune-shape-point${g===s.picked?" is-picked":""}`,"data-i":String(g)});p.append(y)});let b=r.points[s.picked]?.c;b&&p.append(bi("rect",{x:String(b.x-24),y:String(b.y-24),width:"48",height:"48",class:"tune-shape-handle","data-handle":"1"}))},h=null;p.addEventListener("pointerdown",b=>{let v=b.target;if(v.getAttribute("data-handle"))h={i:s.picked,handle:!0};else if(v.hasAttribute("data-i"))s.picked=Number(v.getAttribute("data-i")),h={i:s.picked,handle:!1};else if(v.classList.contains("tune-shape-fill")||v.classList.contains("tune-shape-frame")){let g=d(b),y=Qw(r,{x:Ja(g.x,s.snap&&!b.altKey),y:Ja(g.y,s.snap&&!b.altKey)});y.index>=0&&(s.picked=y.index,a(y.shape));return}h&&p.setPointerCapture?.(b.pointerId),u(),w()}),p.addEventListener("pointermove",b=>{if(!h)return;let v=d(b),g=s.snap&&!b.altKey,y={x:Ja(v.x,g),y:Ja(v.y,g)};if(h.handle){let k=r.points.map(S=>({...S}));k[h.i]={...k[h.i],c:y},r={...r,points:k}}else r=$g(r,h.i,y,s.mirror);h.moved=!0,u()});let f=()=>{if(!h)return;let b=h.moved;h=null,b&&a(r)};p.addEventListener("pointerup",f),p.addEventListener("pointercancel",f),p.addEventListener("keydown",b=>{let v=r.points[s.picked];if(!v)return;let g=s.snap&&!b.altKey?gd:10,y={ArrowLeft:[-g,0],ArrowRight:[g,0],ArrowUp:[0,-g],ArrowDown:[0,g]};if(y[b.key]){b.preventDefault();let[k,S]=y[b.key];a($g(r,s.picked,{x:v.x+k,y:v.y+S},s.mirror))}else b.key==="Delete"||b.key==="Backspace"?(b.preventDefault(),a(Eg(r,s.picked))):b.key==="Tab"&&!b.shiftKey&&s.picked<r.points.length-1?(b.preventDefault(),s.picked++,u(),w()):b.key==="Tab"&&b.shiftKey&&s.picked>0&&(b.preventDefault(),s.picked--,u(),w())});let m=ct("div",{class:"tune-shape-tools"}),w=()=>{m.replaceChildren();let b=r.points[s.picked],v=(E,V,W,se=!1,ge)=>{let be=ct("button",{type:"button",class:`pv-btn tune-small ${V}`},E);return se&&(be.disabled=!0),ge!==void 0&&be.setAttribute("aria-pressed",String(ge)),be.addEventListener("click",W),be};if(m.append(ct("p",{class:"tune-note"},`Point ${s.picked+1} of ${r.points.length}. Drag points to move them. Click the outline to add one.`),ct("div",{class:"tune-row"},v("Remove point","tune-shape-remove",()=>a(Eg(r,s.picked)),r.points.length<=ai),v(b?.c?"Straight line":"Curve the line after it","tune-shape-curve",()=>a(tv(r,s.picked))),v("Flip left to right","tune-shape-flip",()=>a(Nc(r,"x"))),v("Flip top to bottom","tune-shape-flipy",()=>a(Nc(r,"y"))))),b&&!b.c){let E=ct("label",{class:"tune-row tune-shape-round"},ct("span",{class:"tune-slot-name"},"Roundness")),V=ct("input",{type:"range",min:"0",max:String(Ra),step:"10",value:String(b.r??0)});V.addEventListener("change",()=>{let W=r.points.map(ge=>({...ge})),se=Number(V.value);se?W[s.picked].r=se:delete W[s.picked].r,a({...r,points:W})}),E.append(V),m.append(E)}let g=(E,V,W)=>{let se=ct("label",{class:`tune-row ${V}`}),ge=ct("input",{type:"checkbox"});return ge.checked=s[W],ge.addEventListener("change",()=>s[W]=ge.checked),se.append(ge,` ${E}`),se};m.append(g("Snap to a 5% grid (hold Alt to place freely)","tune-shape-snap","snap"),g("Mirror: move the matching point on the other side too","tune-shape-mirror","mirror"));let y=ct("div",{class:"tune-row tune-shape-line"},ct("span",{class:"tune-slot-name"},"Outline")),k=ct("select",{"aria-label":"Outline width"});for(let E of[0,1,2,3,4,6,8,_a]){let V=ct("option",{value:String(E)},E?`${E} px`:"None");(r.line?.w??0)===E&&(V.selected=!0),k.append(V)}let S=ct("select",{"aria-label":"Outline color"});for(let[E,V]of Object.entries(Sn)){if(E==="transparent")continue;let W=ct("option",{value:E},V.label);(r.line?.color??"border")===E&&(W.selected=!0),S.append(W)}let _=()=>{let E=Number(k.value),V={points:r.points};E&&(V.line={w:E,color:S.value}),a(V)};k.addEventListener("change",_),S.addEventListener("change",_),y.append(k,S),o&&m.append(y),t&&m.append(ct("div",{class:"tune-row"},v("Back to a plain box","tune-shape-reset",()=>n(null,i))))};return u(),w(),i.append(l,p,m),i}var bd=/image|portrait|avatar|picture|photo/,nv=[{ratio:null,label:"Its own shape"},{ratio:1,label:"Square"},{ratio:3/4,label:"Tall (3 by 4)"},{ratio:2/3,label:"Taller (2 by 3)"},{ratio:4/3,label:"Wide (4 by 3)"},{ratio:16/9,label:"Wider (16 by 9)"},{ratio:3,label:"Banner (3 by 1)"}],pe=(e,t={},...n)=>{let o=document.createElement(e);for(let[s,r]of Object.entries(t))o.setAttribute(s,r);return o.append(...n),o};function Ag(e,t,n,o,s="main"){let r=e.parts[n]?.part;if(!r)return null;let i=`${r}/${s}`;return(e.layout?.canvases?.[i]??t.canvases?.[i])?.pieces.find(l=>l.id===o)??null}var wd=e=>typeof e.entry=="string"?e.entry:e.entry.kind,ov=(e,t)=>e.x<t.x+t.w&&t.x<e.x+e.w&&e.y<t.y+t.h&&t.y<e.y+e.h;function sv(e,t,n){if(n.block)return n.block;for(let o of Object.values(e.parts[t]?.slots??{}))if(o.blocks[wd(n)])return o.blocks[wd(n)];return null}function Mg(e,t,n,o,s={}){let r=pe("div",{class:"tune-slot tune-canvas-card"});e.append(r);let i=()=>{r.replaceChildren();let a=Ag(n.spec(),o,t.section,t.id,t.slot),l=a?typeof a.entry=="string"?a.entry:a.entry.kind:t.id,c=et(t.section);r.append(pe("p",{class:"tune-note"},`Drag it anywhere in the ${c}. Drag a handle to resize it.`));let p=(g,y)=>{let k=n.dispatch(g);if(!k.ok){let S=y.querySelector(":scope > .tune-slot-error");S||y.append(S=pe("p",{class:"tune-note tune-slot-error",role:"alert"})),S.textContent=k.reason;return}r.isConnected&&i()};if(bd.test(l)&&!(a&&xe(a))){let g=pe("div",{class:"tune-row tune-canvas-shape",role:"group","aria-label":"Shape"});g.append(pe("span",{class:"tune-slot-name"},"Shape"));for(let y of nv){let k=y.ratio===null?!a?.ratio:!!a?.ratio&&Math.abs(a.ratio-y.ratio)<.001,S=pe("button",{type:"button",class:"pv-btn tune-small","data-ratio":y.ratio===null?"own":String(+y.ratio.toFixed(4)),"aria-pressed":String(k)},y.label);S.addEventListener("click",()=>p({t:"ratio",piece:t,ratio:y.ratio},g)),g.append(S)}r.append(g)}if(a&&l in Zo&&r.append(Og(a,l,t,p)),a&&l.replace(/~\d+$/,"")==="shapecustom"&&r.append(av(a,t,p)),l==="image"&&t.section==="header"&&s.headerImage){let g=s.headerImage,y="Upload it to your board's File Manager, then paste its address.",k=pe("input",{type:"text",inputmode:"url",placeholder:"https://",spellcheck:"false","aria-label":"Header image address",class:"tune-canvas-pic"});k.value=g.get();let S=pe("p",{class:"tune-note"},g.get()?y:`No picture yet. ${y}`);k.addEventListener("change",()=>{let E=g.set(k.value.trim());S.textContent=E??y});let _=pe("div",{class:"tune-row"},pe("span",{class:"tune-slot-name"},"Picture"),k);r.append(_,S)}let d=n.spec().parts[t.section]?.part,u=d?`${d}/${t.slot}`:"",h=d?(n.spec().layout?.canvases?.[u]??o.canvases?.[u])?.pieces??[]:[];if(a&&d&&!bd.test(l)&&!xe(a)&&h.some(g=>g!==a&&!g.hidden&&bd.test(wd(g))&&!xe(g)&&ov(g.frame,a.frame))){let g=pe("div",{class:"tune-slot-advice",role:"note"},pe("p",{class:"tune-note"},"Words over a picture can be hard to read. Check them in light and dark.")),y=sv(o,d,a);if(y&&s.shade){let k=`${y}@0`,S=s.shaded?.(k)??!1,_=pe("button",{type:"button",class:"pv-btn tune-small","aria-label":"Add a shade behind the words"},S?"Shade added":"Add a shade behind the words");_.disabled=S,_.addEventListener("click",()=>{s.shade(k),r.isConnected&&i()}),g.append(_)}r.append(g)}if(a&&!xe(a)){let g=pe("div",{class:"tune-row tune-canvas-who",role:"group","aria-label":"Shows to"});g.append(pe("span",{class:"tune-slot-name"},"Shows to"));for(let[y,k]of[[null,"Everyone"],["member","Members"],["guest","Guests"]]){let S=pe("button",{type:"button",class:"pv-btn tune-small","data-who":y??"all","aria-pressed":String((a.who??null)===y)},k);S.addEventListener("click",()=>p({t:"who",piece:t,who:y},g)),g.append(S)}r.append(g)}d&&ru(t.slot)&&o.parts[d]?.card&&rv(r,n,o,t.section,d,t.slot,p);let f=pe("div",{class:"tune-row tune-canvas-layer"}),m=pe("button",{type:"button",class:"pv-btn tune-small"},"Bring forward"),w=pe("button",{type:"button",class:"pv-btn tune-small"},"Send back");m.addEventListener("click",()=>p({t:"layer",piece:t,to:"forward"},f)),w.addEventListener("click",()=>p({t:"layer",piece:t,to:"backward"},f)),f.append(m,w),r.append(f);let v=!!(d&&n.spec().layout?.canvases?.[u])||!d?h.filter(g=>g.hidden):pn(o,d,t.slot).flatMap(([g,y])=>En(an(n.spec(),t.section,y,g)));if(v.length){let g=pe("ul",{class:"tune-slot-held"});for(let y of v){let k=y.id.startsWith("el:")?gi(o,y.id.slice(3)):pt({entry:y.entry}),S=pe("li",{"data-piece":y.id},pe("span",{class:"tune-slot-name"},k)),_=pe("button",{type:"button",class:"pv-btn tune-small","aria-label":`Show ${k}`},"Show");_.addEventListener("click",()=>p({t:"show",piece:{section:t.section,slot:t.slot,id:y.id}},S)),S.append(_),g.append(S)}r.append(pe("p",{class:"tune-slot-title"},`Taken off the ${c}`),g)}};i()}function rv(e,t,n,o,s,r,i){let a=t.spec().layout?.canvases,l=Dn(a,s).length?a:n.canvases,c=Dn(l,s),p=rn.filter(w=>c.includes(w)),d=Hi(l,s),u=w=>({t:"zone",section:o,op:w}),h=pe("div",{class:"tune-canvas-zones",role:"group","aria-label":"Columns and bars"});h.append(pe("p",{class:"tune-slot-title"},"Columns and bars"));let f=p.indexOf(r);if(f>=0&&p.length>1){let w=pe("div",{class:"tune-row tune-zone-width"}),b=`Width of the ${Nn[r].toLowerCase()}`,v=_s-zn*(p.length-1),g=pe("input",{type:"range",min:String(zn),max:String(v),step:"1","aria-label":b}),y=pe("input",{type:"number",min:String(zn),max:String(v),step:"1","aria-label":`${b}, of ${_s}`,class:"tune-num"});g.value=y.value=String(d[f]);let k=S=>i(u({op:"width",zone:r,cols:Math.max(zn,Math.min(v,Math.round(S)))}),w);g.addEventListener("input",()=>y.value=g.value),g.addEventListener("change",()=>k(Number(g.value))),y.addEventListener("change",()=>k(Number(y.value))),w.append(pe("span",{class:"tune-slot-name"},"Width"),g,y,pe("span",{class:"tune-note"},`of ${_s}`)),h.append(w)}let m=pe("div",{class:"tune-row"});if(p.length<rn.length){let w=pe("button",{type:"button",class:"pv-btn tune-small","data-zone-op":"add"},"Add a column");w.addEventListener("click",()=>i(u({op:"addColumn"}),h)),m.append(w)}if(p.length>1)for(let w of p){let b=pe("button",{type:"button",class:"pv-btn tune-small","data-zone-op":`remove-${w}`},`Remove the ${Nn[w].toLowerCase()}`);b.addEventListener("click",()=>i(u({op:"removeColumn",zone:w}),h)),m.append(b)}for(let w of["top","bottom"]){let b=c.includes(w),v=Nn[w].toLowerCase(),g=pe("button",{type:"button",class:"pv-btn tune-small","data-zone-op":`${w}-${b?"hide":"show"}`},b?`Hide the ${v}`:`Show the ${v}`);g.addEventListener("click",()=>i(u({op:"bar",bar:w,show:!b}),h)),m.append(g)}h.append(m),c.some(w=>w==="top"||w==="bottom")&&h.append(pe("p",{class:"tune-note"},"Only an empty bar can be hidden.")),e.append(h)}function Tg(e,t,n,o){let s=pe("div",{class:"tune-slot tune-stamp-card"}),r=()=>{s.replaceChildren();let i=Ag(n.spec(),o,t.section,t.id,t.slot),a=i?typeof i.entry=="string"?i.entry:i.entry.kind:"";!i||!(a in Zo)||s.append(Og(i,a,t,(l,c)=>{let p=n.dispatch(l);p.ok?s.isConnected&&r():c.append(pe("p",{class:"tune-note tune-slot-error",role:"alert"},p.reason))}))};r(),s.childElementCount&&e.prepend(s)}var Lg=[{v:null,label:"The skin's own"},{v:0,label:"Plain"},{v:.35,label:"Light"},{v:.7,label:"Rich"},{v:1,label:"Full"}],iv={ornline:[{v:void 0,label:"Points right"},{v:1,label:"Points left"}],orncorner:[{v:void 0,label:"Top left"},{v:1,label:"Top right"},{v:2,label:"Bottom right"},{v:3,label:"Bottom left"}]};function av(e,t,n){return Qa(`${t.section}/${t.slot??""}/${e.id}`,e.settings?.shape,(o,s)=>{let r={...e.settings??{}};delete r.shape;let i=o?{...r,shape:o}:r;n({t:"settings",piece:t,settings:Object.keys(i).length?i:null},s)})}function Og(e,t,n,o){let s=pe("div",{class:"tune-stamp",role:"group","aria-label":"Ornament"}),r={...e.settings?.stamp??{}},i=(d,u)=>{let h=Object.fromEntries(Object.entries(d).filter(([,w])=>w!==void 0)),f={...e.settings??{}};delete f.stamp;let m=Object.keys(h).length?{...f,stamp:h}:f;o({t:"settings",piece:n,settings:Object.keys(m).length?m:null},u)},a=(d,u,h,f,m)=>{let w=pe("label",{class:`tune-row ${u}`},pe("span",{class:"tune-slot-name"},d)),b=pe("select",{});for(let[v,g]of h){let y=pe("option",{value:v},g);v===f&&(y.selected=!0),b.append(y)}return b.addEventListener("change",()=>m(b.value,w)),w.append(b),w};s.append(a("Style","tune-stamp-family",[["","The skin's own"],...yo.map(d=>[d,Mi[d]])],r.family??"",(d,u)=>i({...r,family:d||void 0},u)),a("Detail","tune-stamp-detail",Lg.map(d=>[d.v===null?"":String(d.v),d.label]),r.ornate===void 0?"":String(Lg.find(d=>d.v===r.ornate)?.v??""),(d,u)=>i({...r,ornate:d===""?void 0:Number(d)},u)));let l=pe("div",{class:"tune-row tune-stamp-design"},pe("span",{class:"tune-slot-name"},"Design")),c=pe("button",{type:"button",class:"pv-btn tune-small"},"Another design");if(c.addEventListener("click",()=>i({...r,seed:Math.floor(Math.random()*Ti)},l)),l.append(c),r.seed!==void 0){let d=pe("button",{type:"button",class:"pv-btn tune-small"},"The skin's own");d.addEventListener("click",()=>i({...r,seed:void 0},l)),l.append(d)}s.append(l);let p=iv[t];if(p){let d=pe("div",{class:"tune-row tune-stamp-turn",role:"group","aria-label":t==="ornline"?"Which way it points":"Which corner"});d.append(pe("span",{class:"tune-slot-name"},t==="ornline"?"Points":"Corner"));for(let u of p){let h=pe("button",{type:"button",class:"pv-btn tune-small","data-turn":String(u.v??0),"aria-pressed":String(r.turn===u.v)},u.label);h.addEventListener("click",()=>i({...r,turn:u.v},d)),d.append(h)}s.append(d)}return s.append(pe("p",{class:"tune-note"},"Its color is the Fill color in Style.")),s}var Rg=/image|portrait|avatar|picture|photo/,lv={start:"Start",center:"Middle",end:"End"},cr=null,ke=(e,t={},...n)=>{let o=document.createElement(e);for(let[s,r]of Object.entries(t))o.setAttribute(s,r);return o.append(...n),o};function On(e,t,n=!1){let o=ke("button",{type:"button",class:"pv-btn tune-small","aria-label":t},e);return o.disabled=n,o}function _g(e,t,n,o,s={}){let r=ke("div",{class:"tune-slot"});e.append(r);let i="id"in t?t.id:null,a=()=>{r.replaceChildren();let l=n.spec().parts[t.section],c=l&&o.parts[l.part]?.slots[t.slot];if(!l||!c)return;let p={section:t.section,slot:t.slot},d=an(n.spec(),t.section,c,t.slot),u=`${p.section}/${p.slot}`,h=s.label??c.label;r.classList.toggle("tune-grid",!!d.grid);let f=(y,k,S)=>{let _=n.dispatch(y);if(!_.ok){let E=k.querySelector(":scope > .tune-slot-error");E||k.append(E=ke("p",{class:"tune-note tune-slot-error",role:"alert"})),E.textContent=_.reason;return}S&&(cr=`${u}/${S}`),r.isConnected&&a()};r.append(ke("p",{class:"tune-slot-title"},`${h}: ${d.grid?"pieces placed freely":"pieces in order"}`));let m=ke("div",{class:"tune-row tune-slot-free"}),w=ke("input",{type:"checkbox",id:`free-${u.replace("/","-")}`});if(w.checked=!!d.grid,w.addEventListener("change",()=>f(w.checked?{t:"freeUp",slot:p}:{t:"lineUp",slot:p},m)),m.append(w,ke("label",{for:w.id},"Place freely")),d.grid&&d.grid.cols*2<=oo){let y=On("Finer grid",`Finer grid: ${d.grid.cols*2} columns`);y.addEventListener("click",()=>f({t:"finer",slot:p},m)),m.append(y)}r.append(m),!d.grid&&!d.lined&&r.append(ke("p",{class:"tune-note"},"Drop a piece anywhere in this spot to place it freely."));let b=ke("ol",{class:"tune-slot-list"}),v=Hn(d),g=En(d);if((!i||!v.some(y=>y.id===i))&&(i=v[0]?.id??null),v.forEach((y,k)=>{let S={...p,id:y.id},_=pt(y),E=ke("li",{tabindex:"0","data-piece":y.id,"aria-label":_});"id"in t&&y.id===t.id&&E.classList.add("tune-slot-focus"),E.append(ke("span",{class:"tune-slot-name"},_));let V=ke("div",{class:"tune-piece-tools"});if(d.grid){if(y.id!==i){let be=On("Place",`Place ${_}`);be.addEventListener("click",()=>{i=y.id,cr=`${u}/${y.id}`,a()}),V.append(be)}}else{let be=On("\u2191",`Move ${_} up`,k===0),R=On("\u2193",`Move ${_} down`,k===v.length-1);be.addEventListener("click",()=>f({t:"drop",piece:S,target:{kind:"insert",slot:p,index:k-1}},E)),R.addEventListener("click",()=>f({t:"drop",piece:S,target:{kind:"insert",slot:p,index:k+1}},E)),V.append(be,R)}let W=On("Hide",`Hide ${_}`);W.addEventListener("click",()=>f({t:"hide",piece:S},E));let se=On("Take out",`Take out ${_}`);if(se.addEventListener("click",()=>f({t:"remove",piece:S},E)),V.append(W,se),E.append(V),E.addEventListener("keydown",be=>{if(be.target!==E)return;let R=y.cell,B=null;if(!d.grid)be.key==="ArrowUp"&&k>0&&(B={t:"drop",piece:S,target:{kind:"insert",slot:p,index:k-1}}),be.key==="ArrowDown"&&k<v.length-1&&(B={t:"drop",piece:S,target:{kind:"insert",slot:p,index:k+1}});else if(R){let te={ArrowLeft:{c:R.c-1},ArrowRight:{c:R.c+1},ArrowUp:{r:R.r-1},ArrowDown:{r:R.r+1}}[be.key];te&&(B={t:"drop",piece:S,target:{kind:"cell",slot:p,cell:{...R,...te}}})}B&&(be.preventDefault(),f(B,E,y.id))}),d.grid&&y.cell&&y.id===i){E.append(cv(S,y.cell,d.grid.cols,f));let be=ke("div",{class:"tune-row tune-slot-layer"},ke("span",{},`Layer ${y.layer??0}`));for(let[te,J]of[["forward","Bring forward"],["backward","Send back"]]){let ee=On(J,`${J}: ${_}`);ee.addEventListener("click",()=>f({t:"layer",piece:S,to:te},be,S.id)),be.append(ee)}E.append(be);let R=dt(y.entry),B=v.filter(te=>te!==y&&te.cell&&Ko(te.cell,y.cell)).map(te=>dt(te.entry));if(Rg.test(R)?null:B.some(te=>Rg.test(te))?y:null){let te=ke("div",{class:"tune-slot-advice",role:"note"},ke("p",{class:"tune-note"},"Words over a picture can be hard to read. Check them in light and dark.")),J=c.blocks[R]?`${c.blocks[R]}@0`:null;if(J&&s.shade){let ee=s.shaded?.(J)??!1,We=On(ee?"Shade added":"Add a shade behind the words","Add a shade behind the words",ee);We.addEventListener("click",()=>{s.shade(J),cr=`${u}/${y.id}`,a()}),te.append(We)}E.append(te)}}let ge=typeof y.entry=="string"?s.facts?.[dt(y.entry)]:void 0;ge&&E.append(dv(S,y.settings??{},ge,f)),b.append(E)}),r.append(b),v.length||r.append(ke("p",{class:"tune-note"},"This spot is empty. Drag a piece here from Add pieces.")),g.length){let y=ke("div",{class:"tune-slot-held"},ke("p",{class:"tune-slot-title"},"Hidden")),k=ke("ul",{class:"tune-slot-list"});for(let S of g){let _={...p,id:S.id},E=pt(S),V=ke("li",{tabindex:"0","data-piece":S.id,"aria-label":`${E}, hidden. Press Enter to show it.`}),W=()=>f({t:"show",piece:_},V,S.id),se=On("Show",`Show ${E}`);se.addEventListener("click",W),V.addEventListener("keydown",ge=>{ge.key==="Enter"&&ge.target===V&&(ge.preventDefault(),W())}),V.append(ke("span",{class:"tune-slot-name"},E),ke("div",{class:"tune-piece-tools"},se)),k.append(V)}y.append(k),r.append(y)}if(n.spec().layout?.boxes[Wt(l.part,t.slot)]){let y=ke("button",{type:"button",class:"tune-slot-reset"},"Back to the layout's own pieces"),k=ke("div",{},y);y.addEventListener("click",()=>f({t:"reset",slot:p},k)),r.append(k)}if(cr?.startsWith(`${u}/`)){let y=cr.slice(u.length+1);cr=null,[...r.querySelectorAll("li[data-piece]")].find(k=>k.dataset.piece===y)?.focus()}};a()}function cv(e,t,n,o){let s=ke("div",{class:"tune-cell"}),r={section:e.section,slot:e.slot},i=l=>({t:"drop",piece:e,target:{kind:"cell",slot:r,cell:{...t,...l}}}),a=[["Column",t.c,1,n-t.w+1,l=>i({c:l})],["Width",t.w,1,n-t.c+1,l=>({t:"resize",piece:e,w:l,h:t.h})],["Row",t.r,1,1/0,l=>i({r:l})],["Height",t.h,1,1/0,l=>({t:"resize",piece:e,w:t.w,h:l})]];for(let[l,c,p,d,u]of a){let h=ke("div",{class:"tune-row tune-stepper"},ke("span",{},l)),f=On("\u2212",`${l} down`,c<=p),m=On("+",`${l} up`,c>=d);f.addEventListener("click",()=>o(u(c-1),h,e.id)),m.addEventListener("click",()=>o(u(c+1),h,e.id)),h.append(f,ke("output",{"aria-label":l},String(c)),m),s.append(h)}for(let[l,c]of[["x","Line up across"],["y","Line up top to bottom"]]){let p=ke("div",{class:"tune-row"}),d=ke("select",{"aria-label":c});d.append(ke("option",{value:""},"Fill its cells"),...kn.map(u=>ke("option",{value:u},lv[u]))),d.value=t[l]??"",d.addEventListener("change",()=>o({t:"align",piece:e,[l]:d.value||void 0},p,e.id)),p.append(ke("label",{},c),d),s.append(p)}return s}function dv(e,t,n,o){let s=ke("details",{class:"tune-slot-piece"},ke("summary",{},"Which facts show, and their words")),r=i=>{let a=structuredClone(t);i(a),a.hide&&!a.hide.length&&delete a.hide,a.labels&&!Object.keys(a.labels).length&&delete a.labels,o({t:"settings",piece:e,settings:a.hide||a.labels?a:null},s)};for(let i of n){let a=ke("div",{class:"tune-slot-fact"}),l=ke("input",{type:"checkbox","aria-label":`Show ${i.label}`});l.checked=!t.hide?.includes(i.role),l.addEventListener("change",()=>{let p=new Set(t.hide??[]);if(l.checked?p.delete(i.role):p.add(i.role),n.every(d=>p.has(d.role))){l.checked=!0;let d=s.querySelector(":scope > .tune-slot-error");d||s.append(d=ke("p",{class:"tune-note tune-slot-error",role:"alert"})),d.textContent="Keep at least one fact. To show none, take the piece out.";return}r(d=>d.hide=n.map(u=>u.role).filter(u=>p.has(u)))});let c=ke("input",{type:"text",maxlength:"40",placeholder:i.label,"aria-label":`Words for ${i.label}`});c.value=t.labels?.[i.role]??"",c.addEventListener("change",()=>{let p=c.value.trim();r(d=>{let u={...d.labels??{}};p&&p!==i.label?u[i.role]=p:delete u[i.role],d.labels=u})}),a.append(l,c),s.append(a)}return s.append(ke("p",{class:"tune-note"},"Leave the words blank to keep the layout's own.")),s}var el="The layout's own",Xt=e=>`${e} px`,No=e=>e&&Object.values(e).some(t=>t!==void 0)?e:void 0,tl=[["top","Top"],["right","Right"],["bottom","Bottom"],["left","Left"]],nl=[["tl","Top left"],["tr","Top right"],["br","Bottom right"],["bl","Bottom left"]],vd=[["t","Top"],["r","Right"],["b","Bottom"],["l","Left"]];function Ig(e,t){hv();let{el:n,row:o}=e,{now:s,set:r}=t,i=(R,B,X,te,J,ee,We,_e,Ue,ie=!1)=>{let we=Math.min(ee,Math.max(J,Math.round(te/We)*We)),ut=o(R,B,e.slider(J,ee,We,X??we,_e,Jt=>{ut.classList.remove("tune-unset"),r(hr=>Ue(hr,Jt))}));if(ie&&ut.querySelectorAll("wa-slider, input").forEach(Jt=>Jt.disabled=!0),X===void 0)ut.classList.add("tune-unset");else if(!ie){let Jt=n("button",{type:"button",class:"tune-link"},"Use the layout's own");Jt.addEventListener("click",()=>r(hr=>Ue(hr,void 0),!0)),ut.append(Jt)}return ut},a=(R,B,X,te)=>o(R,B,e.checkbox(X,te)),l=e.group("Fill",!1);e.color("Fill color",s.fill?.color,"",(R,B)=>R.fill=No({...R.fill,color:B}));let c=s.fill?.layers??[],p=(R,B)=>R.fill=No({...R.fill,layers:B.length?B:void 0});if(c.forEach((R,B)=>{let X=n("div",{class:"tune-layer-head"});X.append(n("strong",{},`Layer ${B+1}: ${R.kind==="gradient"?"gradient":"picture"}`));let te=ie=>()=>r(we=>{let ut=[...we.fill?.layers??[]],[Jt]=ut.splice(B,1);ut.splice(ie,0,Jt),p(we,ut)},!0);for(let[ie,we,ut]of[["Up",B-1,B===0],["Down",B+1,B===c.length-1]]){let Jt=n("button",{type:"button",class:"tune-link"},ie);Jt.disabled=ut,Jt.addEventListener("click",te(we)),X.append(Jt)}let J=n("button",{type:"button",class:"tune-link"},"Remove");J.addEventListener("click",()=>r(ie=>p(ie,(ie.fill?.layers??[]).filter((we,ut)=>ut!==B)),!0)),X.append(J),l.append(X);let ee=(ie,we=!1)=>r(ut=>ie(ut.fill.layers[B]),we);if(R.kind==="gradient"){e.gradient(l,R.gradient,(ie,we)=>ee(ut=>ut.kind==="gradient"&&ie(ut.gradient),we));return}let We=n("input",{type:"url",class:"tune-text",placeholder:"https://",value:R.url,"aria-label":"Picture address"}),_e=n("p",{class:"tune-note"});We.addEventListener("change",()=>{let ie=We.value.trim();_e.textContent=Nl(ie)?"":"Use an address that starts with https:// and has no spaces, quotes or brackets.",Nl(ie)&&ee(we=>we.kind==="image"&&(we.url=ie))}),o(l,"Picture address",We).append(_e);let Ue=typeof R.size=="string"?R.size:"pct";o(l,"Picture size",e.select([...Object.entries(Gp).map(([ie,we])=>({value:ie,label:we})),{value:"pct",label:"A size I pick"}],Ue,ie=>ee(we=>we.kind==="image"&&(we.size=ie==="pct"?{pct:100}:ie),!0))),typeof R.size!="string"&&o(l,"Size",e.slider(10,400,5,R.size.pct,ie=>`${ie} %`,ie=>ee(we=>we.kind==="image"&&(we.size={pct:ie})))),o(l,"Across",e.slider(0,100,1,R.x,ie=>`${ie} %`,ie=>ee(we=>we.kind==="image"&&(we.x=ie)))),o(l,"Down",e.slider(0,100,1,R.y,ie=>`${ie} %`,ie=>ee(we=>we.kind==="image"&&(we.y=ie)))),o(l,"Repeat",e.select(Object.entries(Zp).map(([ie,we])=>({value:ie,label:we})),R.repeat,ie=>ee(we=>we.kind==="image"&&(we.repeat=ie)))),o(l,"Stays put while scrolling",e.checkbox(!!R.fixed,ie=>ee(we=>we.kind==="image"&&(ie?we.fixed=!0:delete we.fixed)))),o(l,"Picture strength",e.slider(0,100,5,Math.round((R.strength??1)*100),ie=>`${ie} %`,ie=>ee(we=>we.kind==="image"&&(ie>=100?delete we.strength:we.strength=ie/100))))}),c.length<Wp){let R=n("div",{class:"tune-actions"}),B=(te,J)=>{let ee=n("button",{type:"button",class:"pv-btn"},te);ee.addEventListener("click",()=>r(We=>p(We,[...We.fill?.layers??[],J()]),!0)),R.append(ee)},X=t.roles;B("Add a gradient",()=>({kind:"gradient",gradient:{from:X.accent,to:X.surface,angle:135,shape:"linear",stops:[{color:X.accent,at:0},{color:X.surface,at:100}]}})),B("Add a picture",()=>({kind:"image",url:"https://",size:"cover",x:50,y:50,repeat:"none"})),l.append(R),l.append(n("p",{class:"tune-note"},"Layers sit top first. A picture needs its own https address. Pictures from Jcink's File Manager work."))}let d=e.group("Border",!1),u=s.borders,h=!tl.some(([R])=>u?.[R])&&!t.memo.has(`split:border:${t.id}`),f=(R,B)=>{let X=u?.[R];o(d,B,e.select([{value:"",label:el},...Object.entries(Pl).map(([te,J])=>({value:te,label:J}))],X?X.width===0?"none":X.style:"",te=>r(J=>{let ee={...J.borders};te?ee[R]=te==="none"?{width:0,style:"none",color:"border"}:{width:ee[R]?.width||2,style:te,color:ee[R]?.color??"border"}:delete ee[R],J.borders=No(ee)},!0))),X&&X.width>0&&(o(d,`${B} width`,e.slider(1,jp,1,X.width,Xt,te=>r(J=>J.borders[R].width=te))),e.color(`${B} color`,X.color,t.roles.border,(te,J)=>te.borders[R].color=J??"border"))};if(a(d,"Same on every side",h,R=>r(B=>{R?t.memo.delete(`split:border:${t.id}`):t.memo.add(`split:border:${t.id}`);let X=B.borders;if(X)if(R){let te=X.all??tl.map(([J])=>X[J]).find(Boolean);B.borders=te?{all:te}:void 0}else X.all&&(B.borders=Object.fromEntries(tl.map(([te])=>[te,{...X.all}])))},!0)),h)f("all","Border");else for(let[R,B]of tl)f(R,`${B} border`);let m=s.outline;o(d,"Outline",e.select([{value:"",label:"None"},...Object.entries(Pl).filter(([R])=>R!=="none").map(([R,B])=>({value:R,label:B}))],m?.style??"",R=>r(B=>B.outline=R?{width:B.outline?.width??2,style:R,color:B.outline?.color??"accent",offset:B.outline?.offset??2}:void 0,!0))),m&&(o(d,"Outline width",e.slider(0,10,1,m.width,Xt,R=>r(B=>B.outline.width=R))),o(d,"Outline gap",e.slider(-10,20,1,m.offset,Xt,R=>r(B=>B.outline.offset=R))),e.color("Outline color",m.color,t.roles.accent,(R,B)=>R.outline.color=B??"accent"));let w=e.group("Corners",!1),b=s.corners,v=!nl.some(([R])=>b?.[R]!==void 0)&&!t.memo.has(`split:corner:${t.id}`);a(w,"Same on every corner",v,R=>r(B=>{if(R?t.memo.delete(`split:corner:${t.id}`):t.memo.add(`split:corner:${t.id}`),!B.corners)return;let X=B.corners??{},te=X.all??nl.map(([J])=>X[J]).find(J=>J!==void 0)??t.seen.radius;B.corners=R?{all:te}:Object.fromEntries(nl.map(([J])=>[J,X[J]??te]))},!0));let g=R=>(B,X)=>B.corners=No({...B.corners,[R]:X});if(v)i(w,"Corners",b?.all,t.seen.radius,0,Fl,1,Xt,g("all"));else for(let[R,B]of nl)i(w,B,b?.[R],b?.all??t.seen.radius,0,Fl,1,Xt,g(R));let y=e.group("Shadow",!1),k=s.shadows;if(o(y,"Shadow",e.select([{value:"",label:el},{value:"none",label:"No shadow"},{value:"own",label:"My own shadows"}],k===void 0?"":k.length?"own":"none",R=>r(B=>B.shadows=R===""?void 0:R==="none"?[]:B.shadows?.length?B.shadows:[Pg()],!0))),(k??[]).forEach((R,B)=>{let X=(_e,Ue=!1)=>r(ie=>_e(ie.shadows[B]),Ue),te=n("div",{class:"tune-layer-head"});te.append(n("strong",{},`Shadow ${B+1}`));let J=n("button",{type:"button",class:"tune-link"},"Remove");J.addEventListener("click",()=>r(_e=>_e.shadows=_e.shadows.filter((Ue,ie)=>ie!==B),!0)),te.append(J),y.append(te);let ee=o(y,"Where it falls",e.slider(0,359,1,R.angle,_e=>`${_e}\xB0`,_e=>{We.set(_e),X(Ue=>Ue.angle=_e)})),We=pv(n,R.angle,_e=>{let Ue=ee.querySelector("input.tune-num");Ue&&(Ue.value=String(_e));let ie=ee.querySelector("wa-slider");ie&&(ie.value=_e),X(we=>we.angle=_e)});ee.prepend(We.node),o(y,"Distance",e.slider(0,60,1,R.distance,Xt,_e=>X(Ue=>Ue.distance=_e))),o(y,"Softness",e.slider(0,80,1,R.blur,Xt,_e=>X(Ue=>Ue.blur=_e))),o(y,"Spread",e.slider(-20,40,1,R.spread,Xt,_e=>X(Ue=>Ue.spread=_e))),o(y,"Strength",e.slider(0,100,1,Math.round(R.strength*100),_e=>`${_e} %`,_e=>X(Ue=>Ue.strength=_e/100))),e.color("Shadow color",R.color,"#000000",(_e,Ue)=>_e.shadows[B].color=Ue??{light:"#000000",dark:"#000000"}),o(y,"Inside the box",e.checkbox(!!R.inset,_e=>X(Ue=>_e?Ue.inset=!0:delete Ue.inset)))}),k?.length&&k.length<Vp){let R=n("button",{type:"button",class:"pv-btn"},"Add another shadow");R.addEventListener("click",()=>r(B=>B.shadows=[...B.shadows??[],Pg()],!0)),y.append(R)}let S=e.group("Spacing",!1),_=s.padding,E=!vd.some(([R])=>_?.[R]!==void 0)&&!t.memo.has(`split:pad:${t.id}`);a(S,"Same room on every side",E,R=>r(B=>{if(R?t.memo.delete(`split:pad:${t.id}`):t.memo.add(`split:pad:${t.id}`),!B.padding)return;let X=B.padding??{};B.padding=R?{all:X.t??X.l??X.all??t.seen.padY}:{t:X.all??t.seen.padY,r:X.all??t.seen.padX,b:X.all??t.seen.padY,l:X.all??t.seen.padX}},!0));let V=R=>(B,X)=>B.padding=No({...B.padding,[R]:X});if(E)i(S,"Room inside",_?.all,t.seen.padY,0,zl,1,Xt,V("all"));else for(let[R,B]of vd)i(S,`Room inside, ${B.toLowerCase()}`,_?.[R],R==="l"||R==="r"?t.seen.padX:t.seen.padY,0,zl,1,Xt,V(R));for(let[R,B]of vd)i(S,`Room outside, ${B.toLowerCase()}`,s.margin?.[R],0,0,Up,1,Xt,(X,te)=>X.margin=No({...X.margin,[R]:te}));let W=e.group("Size",!1),se=s.box;if(t.framed){if(W.append(n("p",{class:"tune-note"},"Its frame on the page sets its size. Drag a handle to resize it, and the pieces under it move down to make room.")),se){let R=n("button",{type:"button",class:"tune-link"},"Clear the old size settings");R.addEventListener("click",()=>r(B=>delete B.box,!0)),W.append(R)}}else{let R=J=>ee=>{let We={...ee.box};J(We),ee.box=No(We)},B=se?.w;o(W,"Width",e.select([{value:"",label:el},{value:"auto",label:"As wide as its words"},{value:"px",label:"Pixels"},{value:"pct",label:"A share of the space"}],B===void 0?"":B==="auto"?"auto":"px"in B?"px":"pct",J=>r(R(ee=>ee.w=J===""?void 0:J==="auto"?"auto":J==="px"?{px:Math.max(so[0],Math.round(t.seen.width??200))}:{pct:100}),!0))),B&&B!=="auto"&&"px"in B&&o(W,"Width in pixels",e.slider(so[0],Mr,1,B.px,Xt,J=>r(R(ee=>ee.w={px:J})))),B&&B!=="auto"&&"pct"in B&&o(W,"Share",e.slider(1,100,1,B.pct,J=>`${J} %`,J=>r(R(ee=>ee.w={pct:J}))));let X=se?.h,te=e.select([{value:"",label:el},{value:"auto",label:"As tall as what it holds"},{value:"px",label:"Pixels"}],X===void 0?"":X==="auto"?"auto":"px",J=>r(R(ee=>ee.h=J===""?void 0:J==="auto"?"auto":{px:120}),!0));te.disabled=t.guarded,o(W,"Height",te),X&&X!=="auto"&&!t.guarded&&o(W,"Height in pixels",e.slider(1,Mr,1,X.px,Xt,J=>r(R(ee=>ee.h={px:J})))),i(W,"Least height",se?.minH,0,0,Mr,1,Xt,(J,ee)=>R(We=>We.minH=ee)(J)),i(W,"Most width",se?.maxW,t.seen.width??600,so[0],Mr,1,Xt,(J,ee)=>R(We=>We.maxW=ee)(J)),W.append(n("p",{class:"tune-note"},"On phones nothing runs wider than the screen."))}let ge=e.group("Effects",!1),be=["blur","rotate"];for(let[R,B]of Object.entries(Xp)){let X=t.guarded&&be.includes(R),te=R==="brightness"||R==="contrast"||R==="saturate"?100:0;i(ge,B.label,s.effects?.[R],te,B.min,B.max,1,J=>`${J} ${B.unit}`,(J,ee)=>J.effects=No({...J.effects,[R]:ee}),X)}return t.guarded&&ge.append(n("p",{class:"tune-note"},"This holds Jcink's ad or copyright notice, so it can't be hidden, faded, blurred, tilted or cut.")),ge}var Pg=()=>({angle:90,distance:4,blur:12,spread:0,color:{light:"#000000",dark:"#000000"},strength:.2});function pv(e,t,n){let o=e("div",{class:"tune-dial",role:"slider",tabindex:"0","aria-label":"Where the shadow falls","aria-valuemin":"0","aria-valuemax":"359"}),s=e("span",{class:"tune-dial-dot","aria-hidden":"true"});o.append(s);let r=t,i=l=>{r=(Math.round(l)%360+360)%360,o.setAttribute("aria-valuenow",String(r)),o.setAttribute("aria-valuetext",`${r} degrees`),s.style.transform=`rotate(${r}deg) translateX(14px)`};i(t);let a=l=>{let c=o.getBoundingClientRect();i(Math.atan2(l.clientY-(c.top+c.height/2),l.clientX-(c.left+c.width/2))*180/Math.PI),n(r)};return o.addEventListener("pointerdown",l=>{o.setPointerCapture(l.pointerId),a(l);let c=p=>a(p);o.addEventListener("pointermove",c),o.addEventListener("pointerup",()=>o.removeEventListener("pointermove",c),{once:!0})}),o.addEventListener("keydown",l=>{let c=l.shiftKey?15:5;if(l.key==="ArrowRight"||l.key==="ArrowUp")i(r+c);else if(l.key==="ArrowLeft"||l.key==="ArrowDown")i(r-c);else return;l.preventDefault(),n(r)}),{node:o,set:i}}var uv=[".tune-layer-head { display: flex; align-items: center; gap: 8px; margin: 10px 0 4px; }",".tune-layer-head strong { flex: 1; font-size: 13px; }",".tune-text { width: 100%; box-sizing: border-box; font: inherit; padding: 4px 6px; border: 1px solid currentColor; border-radius: 4px; }",".tune-dial { position: relative; width: 36px; height: 36px; flex: none; border-radius: 50%; border: 2px solid currentColor; cursor: grab; touch-action: none; margin-right: 8px; }",".tune-dial:focus-visible { outline: 2px solid currentColor; outline-offset: 2px; }",".tune-dial-dot { position: absolute; left: 50%; top: 50%; width: 8px; height: 8px; margin: -4px 0 0 -4px; border-radius: 50%; background: currentColor; }"].join(`
`);function hv(){if(document.getElementById("mw-style-box-css"))return;let e=document.createElement("style");e.id="mw-style-box-css",e.textContent=uv,document.head.append(e)}function ol(e){return e.split(/[:(]/)[0].trim()}var yd=e=>e.toLowerCase().replace(/[’']s\b/g,"").split(/[^a-z0-9]+/).filter(t=>t&&!["the","a","an","of","link","full","web","address","text","long"].includes(t));function mv(e,t,n){let o=yd(n);if(!o.length)return 0;let s=[yd(ol(t)),yd(e.replace(/([a-z])([A-Z])/g,"$1 $2"))],r=0;for(let i of s){if(!i.length)continue;if(i.join(" ")===o.join(" "))return 1;let a=i.filter(l=>o.includes(l)).length;r=Math.max(r,a/Math.max(i.length,o.length))}return r}function zg(e,t,n={}){let o={},s=new Set;for(let[i,a]of Object.entries(n))i in e&&(o[i]=a,s.add(a));let r=[];for(let[i,a]of Object.entries(e))if(!(i in o||i.startsWith("field_")))for(let l of t){let c=mv(i,a.label,l.name);c>=.5&&r.push({role:i,id:l.id,s:c})}r.sort((i,a)=>a.s-i.s);for(let i of r)i.role in o||s.has(i.id)||(o[i.role]=i.id,s.add(i.id));return o}function Ng(){try{return(JSON.parse(localStorage.getItem("musewith-brief")??"{}").board?.fields??[]).flatMap(t=>Number.isInteger(t.id)&&t.id>0&&t.id<1e3?[{id:t.id,name:typeof t.name=="string"?t.name.slice(0,60):""}]:[])}catch{return[]}}var fv={text:"A short answer, one line",long:"Long text, several paragraphs",url:"A full web address, starting with https://"};function Fg(e,t){return Object.entries(e).map(([n,o])=>{let s=n.match(/^field_(\d+)$/),r=s?o.label.replace(/\s*\(field \d+\)$/,""):o.label.split(/[:(]/)[0].trim(),i=o.label.indexOf(":"),a=s||i<0?"":o.label.slice(i+1).trim();return{role:n,name:r,about:a?a.charAt(0).toUpperCase()+a.slice(1):"",answer:fv[o.kind],field:s?Number(s[1]):t[n]??null}})}var wi=e=>e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");function Bg(e,t){let n=t.filter(r=>r.field!==null),o=t.filter(r=>r.field===null),s=r=>`<li><h3>${wi(r.name)}${r.field!==null?` <span class="num">field ${r.field}</span>`:""}</h3>${r.about?`<p>${wi(r.about)}</p>`:""}<p class="kind">${wi(r.answer)}</p></li>`;return`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${wi(e)}: field sheet</title>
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
<h1>${wi(e)}: field sheet</h1>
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
`}var Kt=4.5,Dg=12,xd=[["text","background"],["text","surface"],["text","card"],["textMuted","background"],["textMuted","surface"],["link","background"],["link","surface"],["onAccent","accent"],["text","panel"]];function Fo(e,t,n){let o=n??e.tokens.themes[t];if(!o)return null;let s=e.tokens.panelOpacity[t];return{...o,panel:Wn(o.background,o.panel??o.surface,s.panel),card:Wn(o.background,o.card??o.surfaceAlt,s.card)}}function Hg(e){let t=[],n=[...["light","dark"].map(o=>({label:o,name:o,roles:Fo(e,o)})),...(e.tokens.themes.extra??[]).map(o=>({label:o.name,name:o.base,roles:Fo(e,o.base,o.colors)}))];for(let{label:o,name:s,roles:r}of n){if(!r)continue;for(let[a,l]of xd){let c=st(r[a],r[l]);c<Kt&&t.push({check:"contrast",severity:"advice",message:`${o} theme: ${a} on ${l} is ${c.toFixed(2)}:1, needs ${Kt}:1`})}let i=e.tokens.backdrop?.kind==="gradient"?e.tokens.backdrop.gradient?.[s]:void 0;if(i){let a=on(i);a.forEach((l,c)=>{let p=c===0?"start":c===a.length-1?"end":`color ${c+1}`,d=st(r.text,l.color);d<Kt&&t.push({check:"contrast",severity:"advice",message:`${o} theme: text on the gradient's ${p} ${p.startsWith("color")?"":"color "}is ${d.toFixed(2)}:1, needs ${Kt}:1`.replace("  "," ")})})}for(let[a,l]of Object.entries(e.tokens.groupColors)){let c=typeof l=="string"?l:l[s];for(let p of["background","surface"]){let d=st(c,r[p]);d<Kt&&t.push({check:"contrast",severity:"advice",message:`${o} theme: group ${a} color on ${p} is ${d.toFixed(2)}:1, needs ${Kt}:1`})}}for(let a of e.tokens.prefixes){let l=st(a.color,r.surface);l<Kt&&t.push({check:"contrast",severity:"advice",message:`${o} theme: prefix "${a.label}" on surface is ${l.toFixed(2)}:1, needs ${Kt}:1`})}}return t.push(...gv(e)),t}function vi(e,t,n){if(!t)return null;if(typeof t!="string")return t[n];let o=Fo(e,n);return!o||t==="transparent"?null:t==="borderStrong"?o.borderStrong??Wn(o.border,o.text,.5):o[t]??null}function sl(e,t,n,o){let s=e.tokens.elements?.[t];if(!s||s.hide||!e.tokens.themes[n])return null;let r=s.fill?.layers??[],i=r.flatMap(d=>d.kind==="gradient"?[d.gradient]:[]),a=r.some(d=>d.kind==="image");if(!s.color&&!s.fill?.color&&!i.length&&!s.textGradient)return null;let l=a?[]:i.length?i.flatMap(d=>on(d).map(u=>u.color)):s.fill?.color?[vi(e,s.fill.color,n)]:[],c=l.length&&l.every(Boolean)?l:o?.behind?[o.behind]:[];if(!c.length)return null;if(s.textGradient){let d=on(s.textGradient).map(u=>({fg:u.color,ratio:Math.min(...c.map(h=>st(u.color,h)))})).sort((u,h)=>u.ratio-h.ratio)[0];return{ratio:d.ratio,fg:d.fg,bgs:c,letters:!0}}let p=s.color?vi(e,s.color,n):o?.color||Fo(e,n).text;return p?{ratio:Math.min(...c.map(d=>st(p,d))),fg:p,bgs:c}:null}function gv(e){let t=[];for(let n of["light","dark"])for(let o of Object.keys(e.tokens.elements??{})){let s=sl(e,o,n);s&&s.ratio<Kt&&t.push({check:"contrast",severity:"advice",message:`${n} theme: element ${o} text on its fill is ${s.ratio.toFixed(2)}:1, needs ${Kt}:1`})}return t}function bv(e){let t=e.tokens.typography;return t.baseSizePx/t.scaleRatio}function jg(e){let t=bv(e);return t+1e-9<Dg?[{check:"font-floor",message:`Smallest text is ${t.toFixed(2)}px, the floor is ${Dg}px`}]:[]}var wv=e=>({check:"copyright",severity:"hard",message:e});function vv(e,t,n){let o=bs(e);if(o==="gradient"){let s=e.tokens.backdrop?.gradient?.[t];if(s)return on(s).map((r,i,a)=>({what:i===0?"the gradient's start":i===a.length-1?"the gradient's end":`the gradient's color ${i+1}`,color:r.color}))}if(o==="photo"){let r=`#${Math.round(255*Math.min(1,e.tokens.backgroundDim[t].brightness)).toString(16).padStart(2,"0").repeat(3)}`.toUpperCase();return[{what:"a dark photo",color:"#000000",photo:!0},{what:"a light photo",color:r,photo:!0}]}return[{what:"the page background",color:n}]}function Vg(e){let t=[],n=[...["light","dark"].map(o=>({label:o,base:o,own:void 0})),...(e.tokens.themes.extra??[]).map(o=>({label:o.name,base:o.base,own:o.colors}))];for(let{label:o,base:s,own:r}of n){let i=Fo(e,s,r);if(!i)continue;let a=r??e.tokens.themes[s],l=e.tokens.panelOpacity[s].panel;for(let c of vv(e,s,a.background)){let p=Wn(c.color,a.panel??a.surface,l);for(let[d,u]of[["words",i.text],["links",i.link]]){let h=st(u,p);if(h<Kt){let f=c.what==="the page background"?"the page panel":`the page panel over ${c.what}`,m=`${o} theme: Jcink's copyright ${d} on ${f} are ${h.toFixed(2)}:1, need ${Kt}:1`;t.push(c.photo?{check:"copyright",severity:"soft",message:`${m}. Check it over the real photo`}:wv(m))}}}}return t}var Ug=/^#[0-9a-f]{6}$/,yv=e=>Ug.test(e);function rl(e){let t=e.trim().toLowerCase();return t.startsWith("#")||(t=`#${t}`),/^#[0-9a-f]{3}$/.test(t)&&(t=`#${t[1]}${t[1]}${t[2]}${t[2]}${t[3]}${t[3]}`),Ug.test(t)?t:null}function Wg(e){let t=parseInt(e.slice(1),16),n=(t>>16&255)/255,o=(t>>8&255)/255,s=(t&255)/255,r=Math.max(n,o,s),i=r-Math.min(n,o,s),a=0;return i&&(r===n?a=(o-s)/i%6:r===o?a=(s-n)/i+2:a=(n-o)/i+4,a*=60,a<0&&(a+=360)),{h:a,s:r?i/r:0,v:r}}function il(e,t,n){let o=s=>{let r=(s+e/60)%6;return Math.round((n-n*t*Math.max(0,Math.min(r,4-r,1)))*255)};return`#${[o(5),o(3),o(1)].map(s=>s.toString(16).padStart(2,"0")).join("")}`}function xv(e,t=7){let n=Ds(e);return Array.from({length:t},(o,s)=>Qi({...n,l:92-77*s/(t-1)}))}function kv(){try{let e=localStorage.getItem("musewith-brief"),t=e?JSON.parse(e).palette:[];return Array.isArray(t)?t.filter(n=>typeof n=="string"&&yv(n)).slice(0,12):[]}catch{return[]}}var St=(e,t={},n)=>{let o=document.createElement(e);for(let[s,r]of Object.entries(t))o.setAttribute(s,r);return n!==void 0&&(o.textContent=n),o},al=null;function vs(e){let t=rl(e.value)??"#000000",n=Wg(t),o=St("div",{class:"cp"}),s=St("button",{type:"button",class:"cp-button","aria-expanded":"false","aria-label":`${e.label}: ${t}. Change color`}),r=St("span",{class:"cp-chip","aria-hidden":"true"}),i=St("span",{class:"cp-code"});s.append(r,i);let a=St("div",{class:"cp-panel",role:"group","aria-label":`${e.label} color`});a.hidden=!0,o.append(s,a);let l=St("div",{class:"cp-square",role:"slider",tabindex:"0","aria-label":"Shade: left to right is color strength, top to bottom is brightness"}),c=St("span",{class:"cp-dot","aria-hidden":"true"});l.append(c);let p=St("input",{type:"range",min:"0",max:"359",step:"1",class:"cp-hue","aria-label":"Hue"}),d=St("input",{type:"text",class:"cp-hex",maxlength:"7",spellcheck:"false",autocomplete:"off","aria-label":"Hex code"}),u=St("div",{class:"cp-tools"});u.append(d);let h=window.EyeDropper;if(h){let E=St("button",{type:"button",class:"cp-small"},"Pick from screen");E.addEventListener("click",()=>{new h().open().then(V=>{let W=rl(V.sRGBHex);W&&y(W)}).catch(()=>{})}),u.append(E)}let f=St("div",{class:"cp-swatches",role:"list","aria-label":"Lighter and darker"}),m=St("div",{class:"cp-reuse"}),w=St("p",{class:"cp-contrast","aria-live":"polite"}),b=St("button",{type:"button",class:"cp-small cp-done"},"Done");a.append(l,p,u,St("p",{class:"cp-head"},"Lighter and darker"),f,m,w,b);let v=(E,V)=>{let W=St("button",{type:"button",class:"cp-swatch",role:"listitem",title:`${V} ${E}`,"aria-label":`${V} ${E}`});return W.style.background=E,E===t&&W.setAttribute("aria-current","true"),W.addEventListener("click",()=>y(E)),W};function g(E=!1){r.style.background=t,i.textContent=t,s.setAttribute("aria-label",`${e.label}: ${t}. Change color`),l.style.background=`linear-gradient(to top, #000, transparent), linear-gradient(to right, #fff, ${il(n.h,1,1)})`,c.style.left=`${n.s*100}%`,c.style.top=`${(1-n.v)*100}%`,c.style.background=t,l.setAttribute("aria-valuetext",`${Math.round(n.s*100)}% strength, ${Math.round(n.v*100)}% brightness`),E||(p.value=String(Math.round(n.h))),document.activeElement!==d&&(d.value=t),f.replaceChildren(...xv(t).map((W,se)=>v(W,se<3?"Lighter":se>3?"Darker":"Middle")));let V=e.against?.();if(V){let W=st(t,V.hex);w.textContent=`Against ${V.label}: ${W.toFixed(1)} to 1. ${W>=4.5?"Easy to read.":W>=3?"Fine for big text only.":"Hard to read."}`,w.className=`cp-contrast ${W>=4.5?"cp-ok":"cp-low"}`}else w.textContent=""}function y(E,V){t=E,n=V??Wg(E),g(!!V),e.onInput(t)}function k(){m.replaceChildren();let E=[["Your skin's colors",e.palette?.()??[]],["Your mood colors",kv().map(V=>({label:"Mood color",hex:V}))]];for(let[V,W]of E){let se=new Set,ge=W.flatMap(R=>{let B=rl(R.hex);return!B||se.has(B)?[]:(se.add(B),[{label:R.label,hex:B}])});if(!ge.length)continue;let be=St("div",{class:"cp-swatches",role:"list","aria-label":V});be.append(...ge.map(R=>v(R.hex,R.label))),m.append(St("p",{class:"cp-head"},V),be)}}let S=E=>{let V=l.getBoundingClientRect(),W=Math.min(1,Math.max(0,(E.clientX-V.left)/V.width)),se=1-Math.min(1,Math.max(0,(E.clientY-V.top)/V.height)),ge={h:n.h,s:W,v:se};y(il(ge.h,W,se),ge)};l.addEventListener("pointerdown",E=>{l.setPointerCapture(E.pointerId),S(E)}),l.addEventListener("pointermove",E=>{l.hasPointerCapture(E.pointerId)&&S(E)}),l.addEventListener("keydown",E=>{let V=E.shiftKey?.1:.02,W={...n};if(E.key==="ArrowLeft")W.s=Math.max(0,W.s-V);else if(E.key==="ArrowRight")W.s=Math.min(1,W.s+V);else if(E.key==="ArrowUp")W.v=Math.min(1,W.v+V);else if(E.key==="ArrowDown")W.v=Math.max(0,W.v-V);else return;E.preventDefault(),y(il(W.h,W.s,W.v),W)}),p.addEventListener("input",()=>{let E={...n,h:Number(p.value)};y(il(E.h,E.s,E.v),E)}),d.addEventListener("input",()=>{let E=rl(d.value);d.setAttribute("aria-invalid",E?"false":"true"),E&&E!==t&&y(E)}),d.addEventListener("blur",()=>{d.value=t,d.setAttribute("aria-invalid","false")});let _=()=>{a.hidden=!0,s.setAttribute("aria-expanded","false"),al===_&&(al=null)};return s.addEventListener("click",()=>{if(!a.hidden)return _();al?.(),al=_,k(),g(),a.hidden=!1,s.setAttribute("aria-expanded","true"),e.onOpen?.()}),b.addEventListener("click",()=>{_(),s.focus()}),a.addEventListener("keydown",E=>{E.key==="Escape"&&(_(),s.focus())}),g(),o}var ys=(e,t,n)=>Math.max(t,Math.min(n,e));function xs(e,t,n){let o=Ds(e);return Qi({l:t(o.l),a:o.a*n,b:o.b*n})}function Gg(e,t){let n=t==="dark",o=n?.8:.6,s=Ds(e.background).l,r=n?ys(100-s,6,16):ys(100-s,92,97),i=p=>Math.abs(Ds(p).l-s),a={...e};a.background=xs(e.background,()=>r,o);for(let p of["surface","panel"]){let d=e[p];d&&(a[p]=xs(d,()=>n?ys(r+i(d)*1.2,r,26):ys(r+i(d)*1.2,r,100),o))}for(let p of["surfaceAlt","card"]){let d=e[p];d&&(a[p]=xs(d,()=>n?ys(r+i(d)*1.2,r+3,30):ys(r-i(d)*.4,82,r-3),o))}let l=(p,d)=>u=>ys(100-u,p,d);a.border=xs(e.border,n?l(22,40):l(72,88),o),e.borderStrong&&(a.borderStrong=xs(e.borderStrong,n?l(32,58):l(55,78),o)),a.text=xs(e.text,n?l(82,94):l(8,22),o),a.textMuted=xs(e.textMuted,n?l(62,76):l(34,48),o);let c=[a.background,a.surface,a.surfaceAlt,a.panel,a.card].filter(p=>!!p);return a.text=Hs(a.text,c,7),a.textMuted=Hs(a.textMuted,c,4.5),a.link=Hs(e.link,c,4.5),a.accent=Hs(e.accent,[a.background,a.surface],3),a.onAccent=Hs(e.onAccent,[a.accent],4.5),a}var Sv={300:"Light",400:"Regular",500:"Medium",600:"Semibold",700:"Bold",800:"Extra bold",900:"Black"},kd={header:"Header",navigation:"Navigation",index:"Forum index",postRow:"Posts",profile:"Profile",topicList:"Topic list",memberList:"Member list",boardStats:"Board stats"},ks={skin:"Whole skin",header:"Wrapper: header and menu",index:"Forum rows and stats",topics:"Topic rows",posts:"Post rows and mini profiles",profile:"Profile",members:"Member list rows"},Cv={index:"index",topics:"forum",posts:"topic",profile:"profile",members:"members"},Zg={header:"header",navigation:"header",index:"index",boardStats:"index",topicList:"topics",postRow:"posts",profile:"profile",memberList:"members"},Rn={background:"Page background",surface:"Panels",surfaceAlt:"Boxes",text:"Text",textMuted:"Quiet text",accent:"Accent",onAccent:"Text on accent",link:"Links",border:"Borders",panel:"Large panel tint",card:"Card tint",borderStrong:"Strong lines"},Xg=["background","surface","surfaceAlt","text","textMuted","accent","onAccent","link","border"],Kg=["panel","card","borderStrong"],Ev={background:"text",surface:"text",surfaceAlt:"text",panel:"text",card:"text",text:"surface",textMuted:"surface",link:"surface",accent:"onAccent",onAccent:"accent"},$v={text:"text",textMuted:"text",link:"text",onAccent:"text",border:"line",borderStrong:"line"},Lv={forums:"Forums",posts:"Posts",profile:"Profile",topics:"Topics",members:"Members",stats:"Stats"},Av={above:"Above the header",below:"Under the header",tworows:"Two rows",collapsible:"Open, can close",toggle:"Closed, opens on tap",all:"All shown, one after another",tabs:"Tabs, one at a time",fold:"Each folds open and shut",click:"On a tap or click",hover:"Under the pointer",board:"Board panel open",shut:"Shut until tapped"},ll=e=>e===!0?"On":e===!1?"Off":String(e).replace(/[-_]/g," ").replace(/^./,t=>t.toUpperCase());function T(e,t={},n){let o=document.createElement(e);for(let[s,r]of Object.entries(t))o.setAttribute(s,r);return n!==void 0&&(o.textContent=n),o}function Je(e,t={},n){let o=document.createElement(e);for(let[s,r]of Object.entries(t))o.setAttribute(s,r);return n!==void 0&&(o.textContent=n),o}var Mv=0;function q(e,t,n){let o=T("div",{class:"tune-row"});o.dataset.find=t;let s=n.matches("wa-select, wa-slider, wa-switch")?n:n.querySelector(":scope > wa-select, :scope > wa-slider, :scope > wa-switch");if(s?.tagName==="WA-SWITCH")s.textContent=t;else if(s)s.setAttribute("label",t);else{let r=`tune-${++Mv}`;(n.matches("input, select")?n:n.querySelector("input, select")??n).id=r,o.append(T("label",{for:r},t))}return o.append(n),e.append(o),o}var Sd="(max-width: 699px)",qt="__none";function Le(e,t,n){let o=e[0]?.value===""&&e[0].label.endsWith("\u2026")?e[0].label:"",s=Je("wa-select",{size:"small"});o&&s.setAttribute("placeholder",o);for(let i of o?e.slice(1):e)s.append(Je("wa-option",{value:i.value||qt},i.label));return(i=>{let a=i||(o?"":qt);s.setAttribute("value",a),s.value=a})(t),s.addEventListener("change",()=>n(s.value===qt?"":s.value)),s}function tt(e,t,n,o,s,r){let i=T("span",{class:"tune-slider"}),a=Je("wa-slider",{min:String(e),max:String(t),step:String(n),value:String(o),size:"small"}),l=T("input",{type:"number",min:String(e),max:String(t),step:String(n),class:"tune-num","aria-label":"Type a number"}),c=T("output",{}),p=(String(n).split(".")[1]??"").length,d=u=>{let h=s(u),f=h.match(/^-?[\d.]+\s*([a-z%°]*)$/i);c.textContent=f?f[1]:h};return l.value=String(o),d(o),a.addEventListener("input",()=>{let u=Number(a.value);l.value=String(u),d(u),r(u)}),l.addEventListener("change",()=>{let u=Number(l.value);if(!Number.isFinite(u)||l.value.trim()===""){l.value=String(a.value);return}let h=Number((Math.round((Math.min(t,Math.max(e,u))-e)/n)*n+e).toFixed(p));l.value=String(h),a.value=h,d(h),r(h)}),i.append(a,l,c),i}function Ss(e,t){let n=Je("wa-switch",{size:"small"});return e&&n.setAttribute("checked",""),n.checked=e,n.addEventListener("change",()=>t(n.checked)),n}function qg(e,t,n,o){let s=Je("wa-button",{size:"small",appearance:"outlined",class:"tune-icon-btn",title:t});return s.append(Je("wa-icon",{name:e,label:t})),s.disabled=n,s.addEventListener("click",o),s}function yi(e,t,n,o){let s=Je("wa-details",{class:e,summary:t,appearance:"plain"});return n&&s.setAttribute("open",""),o&&(s.addEventListener("wa-show",r=>r.target===s&&o(!0)),s.addEventListener("wa-hide",r=>r.target===s&&o(!1))),s}function xi(e,t,n,o){let s=T("div",{class:"tune-grad"}),r=T("div",{class:"tune-grad-strip",role:"img","aria-label":"How the gradient looks"});r.style.background=gs({...t,shape:"linear",angle:90}),s.append(r);let i=(l,c)=>{l.stops=c.map(d=>({color:d.color,at:Math.round(d.at)}));let p=on(l);l.from=p[0].color,l.to=p[p.length-1].color},a=on(t);if(a.forEach((l,c)=>{let p=T("div",{class:"tune-grad-stop"}),d=`Color ${c+1}`;p.append(T("span",{class:"tune-grad-name"},d),vs({label:d,value:l.color,palette:o,onInput:h=>n(f=>{let m=on(f);m[c].color=h,i(f,m)})}));let u=tt(0,100,1,l.at,h=>`${Math.round(h)}%`,h=>n(f=>{let m=on(f);m[c].at=h,i(f,m)}));if(u.classList.add("tune-grad-at"),p.append(u),a.length>2){let h=T("button",{type:"button",class:"pv-btn tune-small"},"Remove");h.setAttribute("aria-label",`Remove ${d.toLowerCase()}`),h.addEventListener("click",()=>n(f=>{let m=on(f);m.splice(c,1),i(f,m)},!0)),p.append(h)}s.append(p)}),a.length<Sp){let l=T("button",{type:"button",class:"pv-btn tune-small"},"Add a color");l.addEventListener("click",()=>n(c=>{let p=on(c),d=0;for(let m=1;m<p.length;m++)p[m].at-p[m-1].at>p[d+1].at-p[d].at&&(d=m-1);let u=p[d],h=p[d+1],f=[1,3,5].map(m=>Math.round((parseInt(u.color.slice(m,m+2),16)+parseInt(h.color.slice(m,m+2),16))/2).toString(16).padStart(2,"0"));p.splice(d+1,0,{color:`#${f.join("")}`,at:(u.at+h.at)/2}),i(c,p)},!0)),s.append(l)}q(s,"Shape",Le([{value:"linear",label:"In a line"},{value:"radial",label:"In circles from a point"},{value:"conic",label:"Sweeping around a point"}],t.shape,l=>n(c=>c.shape=l,!0))),t.shape!=="radial"&&q(s,t.shape==="conic"?"Starting angle":"Direction",tt(0,360,1,t.angle,l=>`${Math.round(l)}\xB0`,l=>n(c=>c.angle=Math.round(l)))),t.shape!=="linear"&&(q(s,"Center, left to right",tt(0,100,1,t.x??50,l=>`${Math.round(l)}%`,l=>n(c=>c.x=Math.round(l)))),q(s,"Center, top to bottom",tt(0,100,1,t.y??50,l=>`${Math.round(l)}%`,l=>n(c=>c.y=Math.round(l))))),e.append(s)}function Yg(e,t){let n={},o=new Set,s="skin",r="",i=new Set,a=new Set,l=matchMedia("(min-width: 1100px)");l.addEventListener("change",()=>$s());let c=matchMedia(Sd);c.addEventListener("change",()=>$s());let p=null,d=null,u=null,h=null;function f(L,C,N,M){let A=`${s}:${C}`,z=o.has(A)||!a.has(s)&&!L.querySelector("wa-details.tune-group");z&&o.add(A);let U=yi("tune-group",C,z,G=>G?o.add(A):o.delete(A));return M&&U.append(T("p",{class:"tune-also"},`Also changes: ${M}.`)),N&&U.append(T("p",{class:"tune-note"},N)),L.append(U),U}function m(L,C,N){let M=Je("wa-select",{size:"small",value:L||qt});C&&M.append(Je("wa-option",{value:qt},typeof C=="string"?C:"Same as body text"));let A=t.fonts.some(z=>z.fonts.includes(L??""));L&&!A&&M.append(Je("wa-option",{value:L},L));for(let z of t.fonts){M.append(T("small",{},z.label));for(let U of z.fonts)M.append(Je("wa-option",{value:U},U))}return M.value=L||qt,M.addEventListener("change",()=>N(M.value===qt?"":M.value)),M}let w=!1;function b(){if(w)return;w=!0;let L=t.fonts.flatMap(M=>M.fonts),C=[...new Set(L.join(""))].join(""),N=document.createElement("link");N.rel="stylesheet",N.href=`https://fonts.googleapis.com/css2?${L.map(M=>`family=${encodeURIComponent(M).replace(/%20/g,"+")}`).join("&")}&text=${encodeURIComponent(C)}&display=swap`,document.head.append(N)}function v(L,C,N){let M=T("div",{class:"tune-words",role:"toolbar","aria-label":"Words"}),A=Je("wa-select",{size:"small",value:L.font||qt,class:"tune-words-font","aria-label":"Font"});A.append(Je("wa-option",{value:qt},"The layout's font"));for(let ue of t.fonts){A.append(T("small",{},ue.label));for(let ae of ue.fonts){let De=Je("wa-option",{value:ae},ae);De.style.fontFamily=`"${ae}", system-ui, sans-serif`,A.append(De)}}L.font&&!t.fonts.some(ue=>ue.fonts.includes(L.font))&&A.append(Je("wa-option",{value:L.font},L.font)),A.value=L.font||qt,L.font&&(A.style.fontFamily=`"${L.font}", system-ui, sans-serif`),A.addEventListener("wa-show",b),A.addEventListener("pointerenter",b,{once:!0}),A.addEventListener("focusin",b,{once:!0}),A.addEventListener("change",()=>N(ue=>ue.font=A.value===qt?void 0:A.value,!0)),M.append(A);let z=T("div",{class:"tune-words-strip"}),U=(ue,ae,De,ot)=>{let bt=Je("wa-button",{size:"small",appearance:De?"accent":"outlined",variant:De?"brand":"neutral",class:"tune-icon-btn",title:ae});return bt.setAttribute("aria-pressed",String(De)),bt.append(Je("wa-icon",{name:ue,label:ae})),bt.addEventListener("click",ot),bt},G=Je("wa-button-group",{label:"Bold, italic, underline"}),F=(L.weight??C.weight)>=600;G.append(U("text-b","Bold",F,()=>N(ue=>ue.weight=F?400:700,!0)),U("text-italic","Italic",L.italic===!0,()=>N(ue=>ue.italic=L.italic?void 0:!0,!0)),U("text-underline","Underline",L.underline===!0,()=>N(ue=>ue.underline=L.underline?void 0:!0,!0))),z.append(G);let O=Je("wa-select",{size:"small",value:L.case??qt,class:"tune-words-case","aria-label":"Letters",title:"Letters"});O.append(Je("wa-option",{value:qt},"Aa"));for(let[ue,ae]of Object.entries(_p))O.append(Je("wa-option",{value:ue},ae));O.value=L.case??qt,O.addEventListener("change",()=>N(ue=>ue.case=O.value===qt?void 0:O.value,!0)),z.append(O);let j=Je("wa-button-group",{label:"Line up"});for(let[ue,ae]of[["left","text-align-left"],["center","text-align-center"],["right","text-align-right"],["justify","text-align-justify"]]){let De=L.align===ue;j.append(U(ae,`Line up: ${Pp[ue]}`,De,()=>N(ot=>ot.align=De?void 0:ue,!0)))}z.append(j);let Z=L.size??(Math.round(C.size)||16),oe=T("span",{class:"tune-words-size",role:"group","aria-label":"Text size"}),Y=T("output",{"aria-live":"polite"},`${Z} px`);L.size===void 0&&Y.classList.add("tune-unset-out");let de=ue=>N(ae=>ae.size=Math.min(Ar[1],Math.max(Ar[0],Z+ue)),!0);if(oe.append(qg("minus","Smaller text",Z<=Ar[0],()=>de(-1)),Y,qg("plus","Bigger text",Z>=Ar[1],()=>de(1))),z.append(oe),M.append(z),L.size!==void 0||L.font||L.weight!==void 0||L.italic!==void 0||L.underline!==void 0||L.case||L.align){let ue=T("button",{type:"button",class:"tune-link"},"Words back to the layout's own");ue.addEventListener("click",()=>N(ae=>{for(let De of["size","font","weight","italic","underline","case","align"])delete ae[De]},!0)),M.append(ue)}return M}function g(L,C){let N=T("section",{class:"tune-inspect","aria-label":"The element you picked"}),M=N,A={layout:T("div",{class:"tune-inspect-pane",role:"tabpanel",id:"tune-pane-layout"}),style:T("div",{class:"tune-inspect-pane",role:"tabpanel",id:"tune-pane-style"})},z=o.has("insp-tab:style")||C.phone&&!o.has("insp-tab:layout")?"style":"layout",U=(I,D,ne=A.style)=>{let re=`insp:${I}`,le=yi("tune-inspect-group",I,o.has(re)||D&&!o.has(`!${re}`),P=>{o.delete(P?`!${re}`:re),o.add(P?re:`!${re}`)});return ne.append(le),M=le,le},G=T("div",{class:"tune-inspect-head"}),F=C.name.indexOf(": "),O=T("div");O.append(T("h3",{},F>0?C.name.slice(0,F):C.name)),F>0&&O.append(T("p",{class:"tune-note tune-inspect-what"},C.name.slice(F+2))),G.append(O);let j=T("button",{type:"button",class:"pv-btn"},"Done");j.addEventListener("click",()=>t.pick?.(null)),G.append(j),M.append(G);let Z=T("div",{class:"tune-inspect-tabs",role:"tablist","aria-label":"Settings for it"});for(let[I,D]of[["layout","Layout"],["style","Style"]]){let ne=T("button",{type:"button",role:"tab",id:`tune-tab-${I}`,"aria-controls":`tune-pane-${I}`,"aria-selected":String(I===z)},D);ne.tabIndex=I===z?0:-1,ne.addEventListener("click",()=>{o.delete("insp-tab:layout"),o.delete("insp-tab:style"),o.add(`insp-tab:${I}`);for(let[re,le]of Object.entries(A))le.hidden=re!==I;for(let re of Z.querySelectorAll("[role=tab]")){let le=re===ne;re.setAttribute("aria-selected",String(le)),re.tabIndex=le?0:-1}}),ne.addEventListener("keydown",re=>{if(re.key!=="ArrowLeft"&&re.key!=="ArrowRight")return;let le=Z.querySelector(`[role=tab]:not(#${ne.id})`);le.click(),le.focus()}),Z.append(ne)}N.append(Z);for(let[I,D]of Object.entries(A))D.setAttribute("aria-labelledby",`tune-tab-${I}`),D.hidden=I!==z,N.append(D);if(M=A.layout,!C.phone&&C.piece){let[I,D,...ne]=C.piece.split("/"),re=ne.join("/"),le=t.parts.find(Q=>Q.id===t.spec().parts[I]?.part),P=le?.slots?.[D],H=le?`${le.id}/${D}`:"";if(le&&Rs(D)&&(!P||t.spec().layout?.canvases?.[H]||t.lib.canvases?.[H])){let Q=T("div",{class:"tune-inspect-place"});Q.append(T("p",{class:"tune-inspect-sub"},D===ht?"Where it sits in the header":`Where it sits in the ${et(I)}: ${Nn[D].toLowerCase()}`)),Mg(Q,{section:I,slot:D,id:re},{spec:t.spec,dispatch:ye=>t.dispatch(ye)},t.lib,{shade:V,shaded:W,headerImage:{get:()=>t.spec().images.header??"",set:ye=>ye&&!/^https:\/\/[^\s"'<>()]+$/.test(ye)?"That address won't work. It must start with https:// and have no spaces, quotes or brackets.":(t.change(Be=>{ye?Be.images.header=ye:delete Be.images.header},!0),null)}});let he=D===ht?[]:t.splitParts?.(C.piece)??[];if(he.length){let ye=C.piece,Be=T("button",{type:"button",class:"pv-btn"},"Split into pieces");Be.addEventListener("click",()=>t.splitPiece?.(ye)),Q.append(T("p",{class:"tune-note"},`Split it into ${he.join(", ")}, so each moves on its own.`),Be)}A.layout.append(Q)}if(P){let Q=T("div",{class:"tune-inspect-place"});Q.append(T("p",{class:"tune-inspect-sub"},`Where it sits in ${P.label.replace(/^The /,"the ")}`)),E(Q,I,D,P,re);let he=T("button",{type:"button",class:"tune-link"},`Every piece in ${P.label.replace(/^The /,"the ")}`);he.addEventListener("click",()=>{let Pe=Zg[I];Pe&&(s=Pe),o.add(`${s}:Layout`),$s(),e.querySelector(".tune-area")?.scrollIntoView({block:"start"})}),Q.append(he);let ye=t.splitParts?.(C.piece)??[];if(ye.length){let Pe=C.piece,Ae=T("button",{type:"button",class:"pv-btn"},"Split into pieces");Ae.addEventListener("click",()=>t.splitPiece?.(Pe)),Q.append(T("p",{class:"tune-note"},`Split it into ${ye.join(", ")}, so each moves on its own.`),Ae)}A.layout.append(Q);let Be=gn(t.spec(),t.lib).parts[t.spec().parts[I].part]?.slots[D]?.template,Ie=jn(I,Be??""),Ne=T("details",{class:"tune-inspect-layers",open:""});Ne.append(T("summary",{},"Layers")),fd(Ne,Ie,{spec:t.spec,dispatch:Pe=>t.dispatch(Pe),select:Pe=>Pe&&t.selectPiece?.(Pe),selected:()=>C.piece??null},gn(t.spec(),t.lib)),A.layout.append(Ne)}}let oe=C.address,Y=t.spec().tokens.elements?.[oe]??{},de=t.theme(),ue=t.spec().tokens.themes[de],ae=(I,D=!1)=>t.change(ne=>{let re=ne.tokens.elements??={},le=re[oe]??={};I(le);for(let P of Object.keys(le))le[P]===void 0&&delete le[P];Object.keys(le).length||delete re[oe],Object.keys(re).length||delete ne.tokens.elements},D),De=I=>I===""?void 0:I;if(q(A.layout,"Hide it",Ss(!!Y.hide,I=>ae(D=>D.hide=I||void 0))),C.phone&&C.piece){let[I,D,...ne]=C.piece.split("/");Rs(D)&&Tg(A.style,{section:I,slot:D,id:ne.join("/")},{spec:t.spec,dispatch:re=>t.dispatch(re)},t.lib)}if(C.phone&&(A.layout.append(T("p",{class:"tune-note"},"Dragging and resizing need a tablet or computer. Here you can hide pieces, hide them on phones, change their phone order, copy and delete.")),C.piece)){let[I,D]=C.piece.split("/"),ne=gn(t.spec(),t.lib).parts[t.spec().parts[I]?.part??""]?.slots[D]?.template;if(ne){let re=T("details",{class:"tune-inspect-layers",open:""});re.append(T("summary",{},"Layers")),fd(re,jn(I,ne),{spec:t.spec,dispatch:le=>t.dispatch(le),select:le=>le&&t.selectPiece?.(le),selected:()=>C.piece??null,phone:!0},gn(t.spec(),t.lib)),A.layout.append(re)}else if(Rs(D)&&D!==ht&&t.spec().parts[I]){let re=T("details",{class:"tune-inspect-layers",open:""});re.append(T("summary",{},"Layers")),Sg(re,{section:I,slot:D,part:t.spec().parts[I].part},{spec:t.spec,dispatch:le=>t.dispatch(le),select:le=>le&&t.selectPiece?.(le),selected:()=>C.piece??null,phone:!0},t.lib),A.layout.append(re)}}let ot=(I,D,ne,re)=>{let le=D===void 0?"":typeof D=="string"?D:"own";q(M,I,Le([{value:"",label:"The layout's own"},...Object.entries(Sn).map(([P,H])=>({value:P,label:H.label})),{value:"own",label:"A color of my own"}],le,P=>ae(H=>{if(P==="own"){let Q=/^#[0-9a-f]{6}$/i.test(ne)?ne.toLowerCase():ue.accent;re(H,{light:Q,dark:Q})}else re(H,De(P))},!0))),D&&typeof D!="string"&&q(M,`${I}, ${de} theme`,vs({label:I,value:D[de],palette:se,onInput:P=>ae(H=>re(H,{...D,[de]:P}))}))};U("Colors",!1),C.now.words!==!1&&ot("Text color",Y.color,C.now.color,(I,D)=>I.color=D),M.append(T("p",{class:"tune-note"},/ornament/i.test(C.name)?t.spec().tokens.ornament.family==="none"&&!/^Ornament (line|centerpiece|mark|corner)/.test(C.name)?"Pick an ornament style in Whole skin, Ornaments, and the motif shows here. It shows in its Fill color.":"The ornament shows in its Fill color. Pick it under Fill.":"The fill, its gradients and pictures are under Fill."));let bt=T("div",{class:"tune-warnings","aria-live":"polite"});M.append(bt),d=()=>{if(bt.textContent="",C.now.words===!1)return;let I=t.spec(),D=t.theme(),ne=sl(I,oe,D,C.seen?.theme===D?C.seen:void 0);if(!ne)return;let re=ne.ratio.toFixed(2);if(ne.ratio>=Kt){bt.append(T("p",{class:"tune-ok"},`Easy to read: ${re} to 1.`));return}bt.append(T("p",{class:"tune-warn-head"},`This text may be hard to read: ${re} to 1. Easy reading starts at 4.5 to 1. A fix is recommended, not required.`));let le=I.tokens.elements?.[oe]??{},P=D==="light"?"dark":"light",H=(Pe,Ae)=>{let Ge=I.tokens.themes[P]?vi(I,Pe,P):null;return D==="light"?{light:Ae,dark:Ge??Ae}:{light:Ge??Ae,dark:Ae}},Q=T("div",{class:"tune-choices",role:"group","aria-label":"Ways to make it easier to read"}),he=new Set,ye=(Pe,Ae,Ge,It)=>{if(!Ae||he.has(Pe+Ae+Ge))return;he.add(Pe+Ae+Ge);let Qt=T("button",{type:"button",class:"tune-choice"}),Vo=T("span",{class:"tune-sample","aria-hidden":"true"},"Aa");Vo.style.color=Ae,Vo.style.background=Ge,Qt.append(Vo,T("span",{},Pe)),Qt.addEventListener("click",()=>ae(It,!0)),Q.append(Qt)},Be=ne.bgs[0],Ie=ne.bgs.every(Pe=>st(Pe,"#000000")<st(Pe,"#ffffff"));if(ne.letters){bt.append(T("p",{class:"tune-note"},"The hardest part is the gradient color "+ne.fg+". Move that color in Text effects, or keep it as it is."));return}for(let[Pe,Ae,Ge]of[["Darker text","#000000",4.5],["Lighter text","#ffffff",4.5],["Extra clear text",Ie?"#ffffff":"#000000",7]]){let It=es(ne.fg,ne.bgs,Ae,Ge);It&&ye(Pe,It,Be,Qt=>Qt.color=H(le.color,It))}let Ne=!le.fill?.layers?.length&&le.fill?.color?vi(I,le.fill.color,D):null;if(Ne){let Pe=st(ne.fg,"#000000")<st(ne.fg,"#ffffff"),Ae=es(Ne,[ne.fg],Pe?"#ffffff":"#000000");Ae&&ye(Pe?"Lighter fill":"Darker fill",ne.fg,Ae,Ge=>Ge.fill={...Ge.fill,color:H(le.fill?.color,Ae)})}Q.childElementCount&&(bt.append(T("p",{class:"tune-note"},"Pick one, or keep your colors as they are.")),bt.append(Q))},d(),U("Words",!C.now.pic).hidden=C.now.words===!1,A.style.prepend(M),M.append(v(Y,C.now,ae));let fr=(I,D,ne,re,le,P,H)=>{let Q=Y[D]??Math.min(re,Math.max(ne,Math.round(P/le)*le)),he=q(M,I,tt(ne,re,le,Q,H,ye=>{he.classList.remove("tune-unset"),ae(Be=>Be[D]=ye)}));if(Y[D]===void 0)he.classList.add("tune-unset");else{let ye=T("button",{type:"button",class:"tune-link"},"Use the layout's own");ye.addEventListener("click",()=>ae(Be=>delete Be[D],!0)),he.append(ye)}},gr=yi("tune-inspect-group tune-more","More word settings",o.has("insp:more"),I=>I?o.add("insp:more"):o.delete("insp:more"));M.append(gr);let br=M;M=gr,q(M,"Weight",Le([{value:"",label:"The layout's own"},...[300,400,500,600,700,800,900].map(I=>({value:String(I),label:Sv[I]??String(I)}))],Y.weight?String(Y.weight):"",I=>ae(D=>D.weight=I?Number(I):void 0))),fr("Letter spacing","spacing",-2,20,.5,C.now.spacing,I=>`${I} px`),fr("Line height","lineHeight",.8,3,.05,C.now.lineHeight||1.4,I=>`${I}\xD7`),M=br;let wr=yi("tune-inspect-group tune-more","Text effects",o.has("insp:fx")||!!(Y.textGradient||Y.stroke||Y.textShadow),I=>I?o.add("insp:fx"):o.delete("insp:fx"));M.append(wr),M=wr,q(M,"Gradient letters",Ss(!!Y.textGradient,I=>ae(D=>{I?D.textGradient={from:ue.accent,to:ue.text,angle:90,shape:"linear",stops:[{color:ue.accent,at:0},{color:ue.text,at:100}]}:delete D.textGradient},!0))),Y.textGradient&&(M.append(T("p",{class:"tune-note"},"Check it in both themes. Every color of the gradient has to read well on what sits behind it.")),xi(M,Y.textGradient,(I,D)=>ae(ne=>I(ne.textGradient),D),se));let Ct=Y.stroke?.width??0;if(q(M,"Outline",tt(0,zp,.5,Ct,I=>I?`${I} px`:"None",I=>ae(D=>{I?D.stroke={width:I,color:D.stroke?.color??"text"}:delete D.stroke},!!I!=!!Ct))),Y.stroke&&ot("Outline color",Y.stroke.color,ue.text,(I,D)=>I.stroke={width:I.stroke?.width??1,color:D??"text"}),q(M,"Text shadow",Le([{value:"",label:"None"},...Object.entries(Ip).map(([I,D])=>({value:I,label:D}))],Y.textShadow??"",I=>ae(D=>D.textShadow=De(I)))),M=br,C.now.pic){if(U("Picture",!0),q(M,"Shape",Le([{value:"",label:"The layout's own"},...Object.entries(Dp).map(([I,D])=>({value:I,label:D}))],Y.ratio??"",I=>ae(D=>D.ratio=De(I),!0))),!C.now.framed){let I=Math.round(Math.min(so[1],Math.max(so[0],C.now.width||200))),D=Y.box?.w&&Y.box.w!=="auto"&&"px"in Y.box.w?Y.box.w.px:void 0,ne=q(M,"Width",tt(so[0],so[1],1,D??I,re=>`${re} px`,re=>{ne.classList.remove("tune-unset"),ae(le=>le.box={...le.box,w:{px:re}})}));if(D===void 0)ne.classList.add("tune-unset");else{let re=T("button",{type:"button",class:"tune-link"},"Use the layout's own");re.addEventListener("click",()=>ae(le=>{let{w:P,...H}=le.box??{};le.box=Object.keys(H).length?H:void 0},!0)),ne.append(re)}}q(M,"What stays in view",Le([{value:"",label:"The layout's own"},...Object.entries(Hp).map(([I,D])=>({value:I,label:D}))],Y.focus??"",I=>ae(D=>D.focus=De(I),!0))),M.append(T("p",{class:"tune-note"},"On phones a picture never runs wider than the screen. Images of any size are trimmed to fit the shape.")),A.style.prepend(M)}if(M=Ig({el:T,row:q,select:Le,slider:tt,checkbox:Ss,group:(I,D)=>U(I,D),color:(I,D,ne,re)=>ot(I,D,ne,re),gradient:(I,D,ne)=>xi(I,D,ne,se)},{now:Y,seen:{padX:C.now.padX,padY:C.now.padY,radius:C.now.radius,width:C.now.width},roles:{accent:ue.accent,surface:ue.surface,text:ue.text,border:ue.border},set:ae,guarded:!!C.now.guard,framed:!!C.now.framed,memo:o,id:oe}),q(M,"Edge shape",Le([{value:"",label:"Straight (the layout's own)"},...Object.entries(Np).map(([I,D])=>({value:I,label:D}))],Y.edge?.shape??"",I=>ae(D=>{I?D.edge={shape:I,side:D.edge?.side??"bottom",size:D.edge?.size??12}:delete D.edge},!0))),Y.edge){let I=Y.edge;q(M,"Shaped side",Le(Object.entries(Fp).map(([D,ne])=>({value:D,label:ne})),I.side,D=>ae(ne=>ne.edge={...I,side:D}))),q(M,"Edge size",tt(Il[0],Il[1],1,I.size,D=>`${D} px`,D=>ae(ne=>ne.edge={...ne.edge,size:D}))),M.append(T("p",{class:"tune-note"},"The shape trims the box's own edge, its shadow included. Room for it is added inside, so the words stay clear."))}let jo=Ss(!!Y.shape,I=>ae(D=>{I?D.shape=structuredClone(tr.square.shape):delete D.shape},!0));jo.classList.add("tune-box-shape"),q(M,"Draw my own shape",jo),Y.shape&&M.append(Qa(`el:${oe}`,Y.shape,I=>ae(D=>{I?D.shape={points:I.points}:delete D.shape},!0),!1),T("p",{class:"tune-note"},"The shape trims the box, its border and shadow included. Add spacing inside so the words stay clear. An outline needs a drawn shape piece.")),q(M,"Texture",Le([{value:"",label:"None"},...Object.entries(Bp).map(([I,D])=>({value:I,label:D}))],Y.texture?.kind??"",I=>ae(D=>{I?D.texture={kind:I,strength:D.texture?.strength??.12}:delete D.texture},!0))),Y.texture&&q(M,"Texture strength",tt(3,50,1,Math.round(Y.texture.strength*100),I=>`${I} %`,I=>ae(D=>D.texture={...D.texture,strength:I/100})));{let I=q(M,"How solid",tt(10,100,5,Math.round((Y.opacity??(C.now.opacity||1))*100),D=>`${D} %`,D=>{I.classList.remove("tune-unset"),ae(ne=>ne.opacity=D/100)}));Y.opacity===void 0&&I.classList.add("tune-unset")}let vr=T("div",{class:"tune-inspect-foot"});C.parents.length&&q(vr,"Pick the box around it",Le([{value:"",label:"Choose a bigger box\u2026"},...C.parents.map(I=>({value:I.address,label:I.name}))],"",I=>I&&t.pick?.(I))),A.layout.append(vr),N.append(T("p",{class:"tune-note"},"Settings here apply everywhere this shows, like every post's date."));let Pn=T("button",{type:"button",class:"pv-btn tune-fix"},"Use the layout's own look for this element");Pn.disabled=!t.spec().tokens.elements?.[oe],Pn.addEventListener("click",()=>t.change(I=>{delete I.tokens.elements?.[oe],I.tokens.elements&&!Object.keys(I.tokens.elements).length&&delete I.tokens.elements},!0)),N.append(Pn),L.append(N)}function y(L,C,N,M){let A=[],z=xd.filter(([de])=>de===L).map(([,de])=>de),U=z.map(de=>C[de]),G=C[M[0]??z[0]],F=(de,ue,ae,De,ot)=>{!ae||A.some(bt=>bt.role===ue&&bt.color===ae)||A.push({label:de,role:ue,color:ae,fg:De,bg:ot})},O=Rn[L].toLowerCase(),j=es(C[L],U,"#000000"),Z=es(C[L],U,"#ffffff");F(`Darker ${O}`,L,j,j??"",G),F(`Lighter ${O}`,L,Z,Z??"",G);let oe=U.every(de=>st(de,"#000000")<st(de,"#ffffff")),Y=es(C[L],U,oe?"#ffffff":"#000000",7);F(`Extra clear ${O}`,L,Y,Y??"",G);for(let de of M){if(de==="panel"||de==="card"||!N[de])continue;let ue=st(C[L],"#000000")<st(C[L],"#ffffff"),ae=es(N[de],[C[L]],ue?"#ffffff":"#000000");F(`${ue?"Lighter":"Darker"} ${Rn[de].toLowerCase()}`,de,ae,C[L],ae??"")}return A}function k(){let L=t.spec(),C=t.theme();if(d?.(),p){p.textContent="";let N=Hg(L).filter(M=>M.message.startsWith(`${C} theme`));if(!N.length)h=null,p.append(T("p",{class:"tune-ok"},"All text is easy to read on its background."));else{p.append(T("p",{class:"tune-warn-head"},"Some text may be hard to read. A fix is recommended, not required. You confirm your choice once at checkout."));let M=T("ul",{class:"tune-warn"}),A=Fo(L,C),z=L.tokens.themes[C],U=new Map;for(let G of N){let F=G.message.match(/: (\w+) on (\w+) is ([\d.]+):1/);if(F&&F[1]in Rn){let O=F[1];U.set(O,[...U.get(O)??[],F[2]]),M.append(T("li",{},`${Rn[O]} on ${Rn[F[2]].toLowerCase()}: ${F[3]} to 1. Easy reading starts at 4.5 to 1.`))}else if(F=G.message.match(/element (\S+) text on its fill is ([\d.]+):1/)){let O=F[1],j=T("li",{},`Text you styled yourself, on its fill: ${F[2]} to 1. `);if(t.pick){let Z=T("button",{type:"button",class:"tune-link"},"Show it");Z.addEventListener("click",()=>t.pick?.(O)),j.append(Z)}M.append(j)}else M.append(T("li",{},G.message.replace(/^\w+ theme: /,"")))}p.append(M),h&&!U.has(h)&&(h=null);for(let[G,F]of U){let O=T("button",{type:"button",class:"pv-btn tune-fix","aria-expanded":String(h===G)},`Fix ${Rn[G].toLowerCase()}`);O.addEventListener("click",()=>{h=h===G?null:G,k()}),p.append(O)}if(h){let G=h,F=T("div",{class:"tune-choices",role:"group","aria-label":`Ways to fix ${Rn[G].toLowerCase()}`});F.append(T("p",{class:"tune-note"},"Pick one, or keep your colors as they are."));for(let j of y(G,A,z,U.get(G))){let Z=T("button",{type:"button",class:"tune-choice"}),oe=T("span",{class:"tune-sample","aria-hidden":"true"},"Aa");oe.style.color=j.fg,oe.style.background=j.bg,Z.append(oe,T("span",{},j.label)),Z.addEventListener("click",()=>{h=null,t.change(Y=>{Y.tokens.themes[C][j.role]=j.color},!0)}),F.append(Z)}let O=T("button",{type:"button",class:"pv-btn"},"Keep my colors");O.addEventListener("click",()=>{h=null,k()}),F.append(O),p.append(F)}}}if(p){let N=Vg(L).filter(M=>M.severity==="hard");if(N.length){let M=T("div",{class:"tune-copyright",role:"status"});M.append(T("p",{class:"tune-warn-head"},"Jcink's copyright notice at the bottom of the page must stay readable. Jcink's terms require it, so this one must be fixed before checkout. Change the text, link or Large panels color."));let A=T("ul");for(let z of N)A.append(T("li",{},z.message.replace("Jcink's copyright ","")));M.append(A),p.prepend(M)}}if(u){let N=jg(L);u.textContent=N.length?"The smallest text would fall under 12px. Raise the text size or lower the step between sizes.":"",u.hidden=!N.length}}let S;function _(L,C){let M=t.spec().parts[C],A="navigation.none",z=T("div",{class:"tune-part"});if(C==="navigation"&&t.parts.some(F=>F.id===A)){let F=M.part===A,O=T("label",{class:"tune-check"});O.append(Ss(F,j=>t.change(Z=>{if(j){S=Z.parts.navigation;let oe=Z.parts.navigation.modifiers.phonebar;Z.parts.navigation={part:A,modifiers:oe===void 0?{}:{phonebar:oe}}}else Z.parts.navigation=S??{part:"navigation.foundation",modifiers:{}}},!0)),document.createTextNode("No navigation bar (keeps a small line of account links)")),z.append(O)}let U=t.parts.filter(F=>F.section===C&&F.id!==A);M.part!==A&&q(z,kd[C],Le(U.map(F=>({value:F.id,label:F.name})),M.part,F=>t.change(O=>{let j=t.parts.find(De=>De.id===F)?.modifiers??{},Z=Object.fromEntries(Object.entries(O.parts[C].modifiers).filter(([De,ot])=>j[De]?.values.includes(ot))),oe=O.parts[C].part;O.parts[C]={part:F,modifiers:Z};let Y=O.layout?.boxes??{},de=`slot:${oe}/`,ue=t.lib.parts[F]?.slots??{},ae=[];for(let De of Object.keys(Y)){let ot=De.startsWith(de)?De.slice(de.length):null;ot===null||!(ot in ue)||(Y[Wt(F,ot)]=Y[De],ae.push(Wt(F,ot)))}if(Gi(O),cu(O,t.lib),ae.length&&qi(O,t.lib).length)for(let De of ae)delete O.layout?.boxes[De];O.layout&&Ui(O.layout)&&delete O.layout},!0)));let G=t.parts.find(F=>F.id===M.part);for(let[F,O]of Object.entries(G?.modifiers??{})){let j=M.modifiers[F]??O.default;q(z,O.label,Le(O.values.map(Z=>({value:String(Z),label:Av[String(Z)]??ll(Z)})),String(j),Z=>t.change(oe=>{let Y=O.values.find(de=>String(de)===Z);oe.parts[C].modifiers[F]=Y}))).classList.add("tune-sub")}for(let[F,O]of Object.entries(G?.slots??{}))E(z,C,F,O);L.append(z)}function E(L,C,N,M,A){_g(L,A!==void 0?{section:C,slot:N,id:A}:{section:C,slot:N},{spec:t.spec,dispatch:U=>t.dispatch(U)},gn(t.spec(),t.lib),{label:M.label,...M.facts?{facts:M.facts}:{},shade:V,shaded:W})}function V(L){t.change(C=>{let N=C.tokens.elements??={};N[L]={...N[L],fill:{color:"surface"},padding:{l:8,r:8,t:4,b:4},corners:{all:4}}})}function W(L){return!!t.spec().tokens.elements?.[L]?.fill?.color}function se(){let L=t.spec().tokens.themes[t.theme()];return L?[...Xg,...Kg].flatMap(C=>L[C]?[{label:Rn[C],hex:L[C]}]:[]):[]}function ge(L){let C=t.spec().tokens.toggle??{spot:"corner",look:"icon"},N=(M,A=!1)=>t.change(z=>M(z.tokens.toggle??={spot:"corner",look:"icon"}),A);if(q(L,"Toggle sits",Le([{value:"corner",label:"Floating in the corner"},{value:"nav",label:"In the navigation"},{value:"header",label:"In the header"},{value:"footer",label:"At the bottom of the page"}],C.spot,M=>N(A=>A.spot=M))).classList.add("tune-sub"),q(L,"Toggle shows",Le([{value:"icon",label:"Moon and sun"},{value:"words",label:"Words (Dark, Light)"},{value:"both",label:"Moon and sun with words"},{value:"switch",label:"A simple switch"},{value:"custom",label:"My own emoji, word or image"}],C.look,M=>N(A=>A.look=M,!0))).classList.add("tune-sub"),C.look==="custom"){let M="An emoji, a word up to 12 letters, or an image address that starts with https://",A=T("p",{class:"tune-note"},M);for(let[z,U]of[["light","Shown in light theme"],["dark","Shown in dark theme"]]){let G=T("input",{type:"text",maxlength:"300",spellcheck:"false",placeholder:z==="light"?"\u{1F319}":"\u2600\uFE0F"});G.value=C.custom?.[z]??"",G.addEventListener("change",()=>{let F=G.value.trim();if(F&&!bp(F)){A.textContent="That won't work. Use an emoji, a short word with no quotes or brackets, or an https:// image address.";return}A.textContent=M,N(O=>{O.custom??={},F?O.custom[z]=F:delete O.custom[z]})}),q(L,U,G).classList.add("tune-sub")}L.append(A)}L.append(T("p",{class:"tune-note"},"When the spot you pick isn't on screen (some headers hide on phones), the toggle floats in the corner instead."))}function be(L,C){if(c.matches)return;let N=f(L,"Layout","A layout change after purchase carries a small fee. Everything else here is free to change.");for(let M of C)_(N,M)}function R(L,C,N){let M=t.spec().tokens.typography,A=f(L,"Fonts","Give these spots a font of their own. The skin's main fonts are under Whole skin.",N);for(let z of C)q(A,Qd[z],m(M.spotFonts?.[z],"Keep the skin's font",U=>t.change(G=>{let F=G.tokens.typography,O={...F.spotFonts??{}};U?O[z]=U:delete O[z],Object.keys(O).length?F.spotFonts=O:delete F.spotFonts})))}function B(L,C){let N=t.spec().tokens.shape,M=f(L,"Corners","Each corner starts at the skin's roundness (Whole skin, Shape). A corner shows only where the box has a background or border.");for(let A of C){M.append(T("p",{class:"tune-sub-head"},tp[A]));let z=N.corners?.[A]??{},U=T("button",{type:"button",class:"pv-btn tune-fix"},"Use the skin's corners");for(let G of $i){let F=q(M,np[G],tt(0,op,1,z[G]??N.radiusPx,O=>`${O}px`,O=>t.change(j=>{let Z=j.tokens.shape.corners??={};(Z[A]??={})[G]=O})));F.classList.add("tune-corner"),z[G]===void 0&&F.classList.add("tune-unset"),F.querySelector(".tune-slider").addEventListener("input",()=>{F.classList.remove("tune-unset"),U.disabled=!1})}U.disabled=!N.corners?.[A],U.addEventListener("click",()=>t.change(G=>{let F=G.tokens.shape.corners;F&&(delete F[A],Object.keys(F).length||delete G.tokens.shape.corners)},!0)),M.append(U)}}function X(L,C,N){let M=t.spec(),A=f(L,C==="small"?"Small pictures":cp[C],`Anything left on "The layout's own" keeps the layout's look. Size stays with the layout.`,N),z=M.tokens.avatars?.[C]??{},U=(O,j)=>t.change(Z=>{let oe=Z.tokens.avatars??={},Y=oe[C]??={};j?Y[O]=j:delete Y[O],Object.keys(Y).length||delete oe[C],Object.keys(oe).length||delete Z.tokens.avatars},!0),G=O=>[{value:"",label:"The layout's own"},...Object.entries(O).map(([j,Z])=>({value:j,label:Z}))];q(A,"Shape",Le(G(dp),z.shape??"",O=>U("shape",O))),q(A,"Frame",Le(G(pp),z.frame??"",O=>U("frame",O))),q(A,"Frame color",Le(G(up),z.frameColor??"",O=>U("frameColor",O))),q(A,"Keep in view",Le(G(hp),z.focus??"",O=>U("focus",O)));let F=T("button",{type:"button",class:"pv-btn tune-fix"},"Use the layout's own look here");F.disabled=!M.tokens.avatars?.[C],F.addEventListener("click",()=>t.change(O=>{O.tokens.avatars&&(delete O.tokens.avatars[C],Object.keys(O.tokens.avatars).length||delete O.tokens.avatars)},!0)),A.append(F)}function te(L,C){let N=t.spec(),M=Lp[C];if(!M.parts.includes(N.parts[M.section].part))return;let A=f(L,Ep[C],C==="header"?"What fills the header's box. A header photo still sits on top.":"The big picture behind the framed portrait. The framed portrait stays as it is."),z=N.tokens.covers?.[C],U=N.tokens.themes[N.tokens.themes.light?"light":"dark"],G=C==="header"?Ap:[...Cp],F=(O,j=!1)=>t.change(Z=>O(Z.tokens.covers[C]),j);if(q(A,"Fill",Le([{value:"",label:"The layout's own"},...G.map(O=>({value:O,label:$p[O]}))],z?.fill??"",O=>t.change(j=>{let Z=j.tokens.covers??={};if(!O)delete Z[C];else{let oe=Z[C]??{fill:O};oe.fill=O,O==="color"&&(oe.color??=U.accent),O==="gradient"&&(oe.gradient??={from:U.accent,to:U.background,angle:180,shape:"linear",stops:[{color:U.accent,at:0},{color:U.background,at:100}]}),Z[C]=oe}Object.keys(Z).length||delete j.tokens.covers},!0))),!!z){if(z.fill==="image"){let O=T("input",{type:"text",inputmode:"url",placeholder:"https://",spellcheck:"false"});O.value=z.image??"";let j="Upload it to your board's File Manager, then paste its address.",Z=T("p",{class:"tune-note"},j);O.addEventListener("change",()=>{let oe=O.value.trim();if(oe&&!/^https:\/\/[^\s"'<>()]+$/.test(oe))return void(Z.textContent="That address won't work. It must start with https:// and have no spaces, quotes or brackets.");Z.textContent=j,F(Y=>{oe?Y.image=oe:delete Y.image},!0)}),q(A,"Picture address",O),A.append(Z)}if(z.fill==="field"&&A.append(T("p",{class:"tune-note"},"Each character pastes a picture address into a profile field. Pick that field under Whole skin, Custom profile fields. A blank field shows the blurred portrait.")),z.fill==="group"&&A.append(T("p",{class:"tune-note"},"Uses the colors under Whole skin, Member group colors. A group with no color there uses the text color.")),z.fill==="color"&&q(A,"Color",vs({label:"Cover color",value:z.color??U.accent,palette:se,onInput:O=>F(j=>j.color=O)})),z.fill==="gradient"&&z.gradient&&xi(A,z.gradient,(O,j)=>F(Z=>O(Z.gradient),j),se),z.fill==="blur"||z.fill==="field"||z.fill==="image"){let O=z.blur??(z.fill==="image"?0:24);q(A,"Blur",tt(0,40,1,O,j=>j?`${j}px`:"Sharp",j=>F(Z=>Z.blur=j)))}}}let J={header:"Under the header",headings:"Under headings",posts:"Between posts",marks:"Marks before headings"};function ee(L,C,N,M="Ornaments"){let A=t.spec().tokens.ornament,z=f(L,M,"");if(A.family==="none"){z.append(T("p",{class:"tune-note"},"Pick an ornament style under Whole skin first."));return}let U=A.places??sr(A),G=O=>t.change(j=>{let Z=structuredClone(j.tokens.ornament.places??sr(j.tokens.ornament));O(Z),j.tokens.ornament.places=Z}),F=(O,j,Z)=>{let oe=T("label",{class:"tune-check"});oe.append(Ss(j,Z),document.createTextNode(O)),z.append(oe)};for(let O of C)F(J[O],U[O],j=>G(Z=>Z[O]=j));for(let O of N)F(`Corners on ${Lv[O].toLowerCase()}`,U.corners.includes(O),j=>G(Z=>{Z.corners=j?[...new Set([...Z.corners,O])]:Z.corners.filter(oe=>oe!==O)}))}function We(L){let C=t.spec(),N=t.theme(),M=f(L,"Board name","Your own words."),A=T("input",{type:"text",maxlength:"80"});A.value=C.board.name,A.addEventListener("input",()=>t.change(P=>P.board.name=A.value.trim()||"Your Board")),q(M,"Name",A);let z=T("input",{type:"text",maxlength:"160"});z.value=C.board.tagline,z.addEventListener("input",()=>t.change(P=>P.board.tagline=z.value.trim())),q(M,"Tagline",z);let U=f(L,"Themes","Both gives visitors a light and dark toggle. A visitor's own pick wins over the first theme."),G=C.tokens.themes,F=G.light&&G.dark?"both":G.light?"light":"dark";q(U,"This skin has",Le([{value:"both",label:"Light and dark, with a toggle"},{value:"light",label:"Light only"},{value:"dark",label:"Dark only"}],F,P=>t.change(H=>{let Q=H.tokens.themes;for(let he of["light","dark"]){let ye=he==="light"?"dark":"light",Be=P==="both"||P===he;Be&&!Q[he]&&(Q[he]=n[he]??Gg(Q[ye],he)),!Be&&Q[he]&&(n[he]=Q[he],delete Q[he])}Q[Q.defaultTheme]||(Q.defaultTheme=Q.light?"light":"dark")},!0))),F==="both"&&(q(U,"First theme",Le([{value:"light",label:"Light"},{value:"dark",label:"Dark"}],G.defaultTheme,P=>t.change(H=>H.tokens.themes.defaultTheme=P))),ge(U)),U.append(T("p",{class:"tune-note"},"A new theme starts from your other theme's colors, flipped. Tune it under Colors."));let O=C.tokens.themes.extra??[],j=t.extra?.()??null,Z=f(L,"Extra themes",`Up to ${Tl} more themes, each with a name you pick. An extra theme keeps the background and group colors of the theme it is built on. Only its colors are its own. The switch steps through every theme.`);if(O.forEach((P,H)=>{let Q=T("input",{type:"text",maxlength:String(gp),"aria-label":`Name of extra theme ${H+1}`});Q.value=P.name,Q.addEventListener("change",()=>{let Ie=Q.value.replace(/[<>]/g,"").trim();Ie&&Ie!==P.name&&t.change(Ne=>Ne.tokens.themes.extra[H].name=Ie,!0)}),q(Z,`Theme ${H+1} name`,Q),q(Z,"Built on",Le([{value:"light",label:"Light"},{value:"dark",label:"Dark"}],P.base,Ie=>t.change(Ne=>Ne.tokens.themes.extra[H].base=Ie,!0)));let he=T("div",{class:"tune-row tune-add"}),ye=T("button",{type:"button",class:"pv-btn"},j===H+1?"On screen":"View this theme");ye.setAttribute("aria-pressed",String(j===H+1)),ye.addEventListener("click",()=>t.viewExtra?.(j===H+1?null:H+1));let Be=T("button",{type:"button",class:"pv-btn"},"Remove");Be.addEventListener("click",()=>{j&&t.viewExtra?.(null),t.change(Ie=>{Ie.tokens.themes.extra.splice(H,1),Ie.tokens.themes.extra.length||delete Ie.tokens.themes.extra},!0)}),he.append(ye,Be),Z.append(he)}),O.length<Tl){let P=T("button",{type:"button",class:"pv-btn"},"Add a theme");P.addEventListener("click",()=>{let Q=O.length+1;t.change(he=>{let ye=he.tokens.themes,Be=ye[N]?N:ye.defaultTheme;(ye.extra??=[]).push({name:`Theme ${Q+2}`,base:Be,colors:JSON.parse(JSON.stringify(ye[Be]))})},!0),t.viewExtra?.(Q)});let H=T("div",{class:"tune-row tune-add"});H.append(P),Z.append(H)}F!=="both"&&O.length&&ge(Z);let oe=j?O[j-1]:void 0,Y=P=>oe?P.tokens.themes.extra[j-1].colors:P.tokens.themes[N],de=f(L,`Colors (${oe?oe.name:N} theme)`,"Switch the view to Light or Dark to edit that theme. View this theme, under Extra themes, edits an extra theme."),ue=Y(C),ae=T("div",{class:"tune-colors"});for(let P of[...Xg,...Kg.filter(H=>ue[H])]){let H=Ev[P],Q=vs({label:Rn[P],value:ue[P],onInput:he=>t.change(ye=>Y(ye)[P]=he),onOpen:()=>t.showColor?.(Y(t.spec())[P],$v[P]??"fill"),palette:se,against:()=>{let he=H&&Y(t.spec())[H];return he?{label:Rn[H].toLowerCase(),hex:he}:void 0}});q(ae,Rn[P],Q)}de.append(ae),p=T("div",{class:"tune-warnings","aria-live":"polite"}),de.append(p);let De={1:"Validating",2:"Guests",3:"Members",4:"Admin",5:"Banned"},ot={};try{let P=JSON.parse(localStorage.getItem("musewith-brief")??"{}");for(let H of P.board?.groups??[])Number.isInteger(H.id)&&H.id>0&&H.id<1e3&&(ot[String(H.id)]=typeof H.name=="string"?H.name.slice(0,40):"")}catch{}let bt=f(L,`Member group colors (${N} theme)`,"Names of members in a group show in its color. Use the group numbers from your Admin CP.");for(let[P,H]of Object.entries(C.tokens.groupColors).sort((Q,he)=>Number(Q[0])-Number(he[0]))){let Q=vs({label:`Group ${P}`,value:typeof H=="string"?H:H[N],onInput:Ie=>t.change(Ne=>{let Pe=Ne.tokens.groupColors[P],Ae=typeof Pe=="string"?{light:Pe,dark:Pe}:{...Pe};Ae[N]=Ie,Ne.tokens.groupColors[P]=Ae}),onOpen:()=>{let Ie=t.spec().tokens.groupColors[P];Ie&&t.showColor?.(typeof Ie=="string"?Ie:Ie[N],"text")},palette:se,against:()=>({label:"panels",hex:t.spec().tokens.themes[N].surface})}),he=ot[P]||De[P],ye=q(bt,he?`Group ${P} (${he})`:`Group ${P}`,Q),Be=T("button",{type:"button",class:"pv-btn tune-small","aria-label":`Remove group ${P}`},"Remove");Be.addEventListener("click",()=>t.change(Ie=>delete Ie.tokens.groupColors[P],!0)),ye.classList.add("tune-gc"),ye.append(Be)}let fr=T("div",{class:"tune-row tune-add"}),gr=T("input",{type:"number",min:"1",max:"999",step:"1",placeholder:"Group number","aria-label":"Group number"}),br=T("button",{type:"button",class:"pv-btn"},"Add a group");br.addEventListener("click",()=>{let P=String(Math.trunc(Number(gr.value)));if(!/^[1-9]\d{0,2}$/.test(P)||P in C.tokens.groupColors)return;let H=C.tokens.themes[N].link;t.change(Q=>Q.tokens.groupColors[P]=H,!0)}),fr.append(gr,br),bt.append(fr);let wr=Object.keys(ot).filter(P=>!(P in C.tokens.groupColors));if(wr.length){let P=T("div",{class:"tune-row tune-add"});P.append(T("span",{class:"tune-note"},"From your brief:"));for(let H of wr){let Q=T("button",{type:"button",class:"pv-btn"},ot[H]?`Add ${ot[H]} (${H})`:`Add group ${H}`);Q.addEventListener("click",()=>t.change(he=>he.tokens.groupColors[H]=C.tokens.themes[N].link,!0)),P.append(Q)}bt.append(P)}let Ct=f(L,"Background and panels",`What sits behind the page. The photo is shared by both themes. Gradients and panels are set for the ${N} theme.`),jo=bs(C);if(q(Ct,"Behind the page",Le([{value:"photo",label:"A photo"},{value:"gradient",label:"A gradient"},{value:"plain",label:"Plain color"}],jo,P=>t.change(H=>{let Q=H.tokens.backdrop??={kind:"plain"};if(Q.kind=P,P==="gradient"&&!Q.gradient){let he=ye=>{let Be=H.tokens.themes[ye]??H.tokens.themes[ye==="light"?"dark":"light"];return{from:Be.background,to:Be.surfaceAlt,angle:180,shape:"linear"}};Q.gradient={light:he("light"),dark:he("dark")}}},!0))),jo==="photo"||jo==="plain"&&C.tokens.backdrop?.kind!=="plain"){let P=T("input",{type:"text",inputmode:"url",placeholder:"https://",spellcheck:"false"});P.value=C.images.background?.startsWith("blob:")?"":C.images.background??"";let H="Upload it to your board's File Manager, then paste its address.",Q=T("p",{class:"tune-note"},H);P.addEventListener("change",()=>{let Ie=P.value.trim();if(Ie&&!/^https:\/\/[^\s"'<>()]+$/.test(Ie)){Q.textContent="That address won't work. It must start with https:// and have no spaces, quotes or brackets.";return}Q.textContent=H,t.change(Ne=>{Ie?Ne.images.background=Ie:delete Ne.images.background,Ne.tokens.backdrop&&(Ne.tokens.backdrop.kind="photo")},!0)}),q(Ct,"Background photo",P),Ct.append(Q);let he=T("input",{type:"file",accept:"image/png, image/jpeg, image/webp, image/gif",class:"tune-file"});he.addEventListener("change",()=>{let Ie=he.files?.[0];Ie&&t.change(Ne=>{Ne.images.background?.startsWith("blob:")&&URL.revokeObjectURL(Ne.images.background),Ne.images.background=URL.createObjectURL(Ie),Ne.tokens.backdrop&&(Ne.tokens.backdrop.kind="photo")},!0)});let ye=T("label",{class:"pv-btn tune-file-btn"},"Try a picture from this device");ye.append(he);let Be=T("div",{class:"tune-row"});if(Be.append(ye),Ct.append(Be),C.images.background?.startsWith("blob:")&&Ct.append(T("p",{class:"tune-note"},"Showing a picture from this device, in this preview only. For your skin, upload it to your board's File Manager and paste its address above.")),C.images.background){let Ie=C.tokens.backgroundDim[N];q(Ct,"Photo brightness",tt(.1,1.5,.05,Ie.brightness,Ae=>`${Math.round(Ae*100)}%`,Ae=>t.change(Ge=>Ge.tokens.backgroundDim[N].brightness=Ae))),q(Ct,"Photo color",tt(0,2,.05,Ie.saturation,Ae=>Ae===0?"Gray":`${Math.round(Ae*100)}%`,Ae=>t.change(Ge=>Ge.tokens.backgroundDim[N].saturation=Ae)));let Ne=C.tokens.backdrop?.overlay?.[N],Pe=C.tokens.themes[N];if(q(Ct,`Over the photo (${N} theme)`,Le([{value:"none",label:"Nothing"},{value:"color",label:"A color"},{value:"gradient",label:"A gradient"}],Ne?Ne.gradient?"gradient":"color":"none",Ae=>t.change(Ge=>{let It=Ge.tokens.backdrop??={kind:"photo"},Qt=It.overlay??={};if(Ae==="none")delete Qt[N];else{let Vo=Qt[N]??{color:Pe.background,strength:.4};Ae==="gradient"?Vo.gradient??={from:Pe.background,to:Pe.text,angle:180,shape:"linear",stops:[{color:Pe.background,at:0},{color:Pe.text,at:100}]}:delete Vo.gradient,Qt[N]=Vo}Object.keys(Qt).length||delete It.overlay},!0))),Ne){let Ae=(Ge,It=!1)=>t.change(Qt=>Ge(Qt.tokens.backdrop.overlay[N]),It);Ne.gradient?xi(Ct,Ne.gradient,(Ge,It)=>Ae(Qt=>Ge(Qt.gradient),It),se):q(Ct,"Overlay color",vs({label:"Overlay color",value:Ne.color,palette:se,onInput:Ge=>Ae(It=>It.color=Ge)})),q(Ct,"How strongly it covers the photo",tt(0,1,.05,Ne.strength,Ge=>`${Math.round(Ge*100)}%`,Ge=>Ae(It=>It.strength=Ge)))}}}jo==="gradient"&&xi(Ct,C.tokens.backdrop.gradient[N],(P,H)=>t.change(Q=>P(Q.tokens.backdrop.gradient[N]),H),se);let vr=C.tokens.panelOpacity[N];q(Ct,"Cards",tt(0,1,.05,vr.card,P=>`${Math.round(P*100)}% solid`,P=>t.change(H=>H.tokens.panelOpacity[N].card=P))),q(Ct,"Large panels",tt(0,1,.05,vr.panel,P=>`${Math.round(P*100)}% solid`,P=>t.change(H=>H.tokens.panelOpacity[N].panel=P))),Ct.append(T("p",{class:"tune-note"},"Below 100% the background shows through. Readability tips under Colors update as you go."));let Pn=C.tokens.typography,I=f(L,"Fonts and sizes","Each area can also give single spots a font of their own.");q(I,"Headings",m(Pn.headingFont,!1,P=>t.change(H=>H.tokens.typography.headingFont=P))),q(I,"Body text",m(Pn.bodyFont,!1,P=>t.change(H=>H.tokens.typography.bodyFont=P))),q(I,"Labels and buttons",m(Pn.labelFont,!0,P=>t.change(H=>{P?H.tokens.typography.labelFont=P:delete H.tokens.typography.labelFont}))),q(I,"Text size",tt(13,20,.5,Pn.baseSizePx,P=>`${P}px`,P=>t.change(H=>H.tokens.typography.baseSizePx=P))),q(I,"Step between sizes",tt(1.1,1.4,.01,Pn.scaleRatio,P=>P.toFixed(2),P=>t.change(H=>H.tokens.typography.scaleRatio=P))),q(I,"Text size button",Ss(C.tokens.extras.fontSizeToggle,P=>t.change(H=>H.tokens.extras.fontSizeToggle=P))),I.append(T("p",{class:"tune-note"},"Readers can make the text larger with an Aa button above the footer, and beside the light and dark switch in the menu or header. Their pick stays in their browser.")),q(I,"Jcink copyright notice",Le(ip.map(P=>({value:P,label:ap[P]})),Pn.copyrightSize??"jcink",P=>t.change(H=>{P==="jcink"?delete H.tokens.typography.copyrightSize:H.tokens.typography.copyrightSize=P}))),u=T("p",{class:"tune-warn-head",role:"status"}),I.append(u);let D=C.tokens.shape,ne=f(L,"Shape and spacing","Each area can also shape the corners of its own boxes.");q(ne,"Corner roundness",tt(0,32,1,D.radiusPx,P=>`${P}px`,P=>t.change(H=>H.tokens.shape.radiusPx=P))),q(ne,"Border width",tt(0,4,.5,D.borderWidthPx,P=>`${P}px`,P=>t.change(H=>H.tokens.shape.borderWidthPx=P))),q(ne,"Shadows",Le(["none","soft","strong"].map(P=>({value:P,label:ll(P)})),D.shadow,P=>t.change(H=>H.tokens.shape.shadow=P))),q(ne,"Spacing",Le([{value:"compact",label:"Compact"},{value:"cozy",label:"Cozy"},{value:"spacious",label:"Spacious"}],D.density,P=>t.change(H=>H.tokens.shape.density=P))),q(ne,"Page width",Le(sp.map(P=>({value:P,label:rp[P]})),D.pageWidth??"boxed",P=>t.change(H=>{P==="boxed"?delete H.tokens.shape.pageWidth:H.tokens.shape.pageWidth=P})));let re=C.tokens.ornament,le=f(L,"Ornaments","Each design is drawn from our own shape rules, never by AI. Each area picks where its ornaments show.");if(q(le,"Style",Le(ja.map(P=>({value:P,label:P==="deco"?"Art Deco":ll(P)})),re.family,P=>t.change(H=>{H.tokens.ornament.family=P,P!=="none"&&H.tokens.ornament.amount<=0&&!H.tokens.ornament.places&&(H.tokens.ornament.amount=.3)},!0))),re.family!=="none"){q(le,"Detail",tt(0,1,.05,re.ornate??.5,Q=>Q<.34?"Plain":Q<.67?"Medium":"Ornate",Q=>t.change(he=>he.tokens.ornament.ornate=Q)));let P=T("button",{type:"button",class:"pv-btn"},"Try another design");P.addEventListener("click",()=>t.change(Q=>Q.tokens.ornament.seed=(Q.tokens.ornament.seed+1+Math.floor(Math.random()*997))%1e5));let H=T("div",{class:"tune-row"});H.append(P),le.append(H)}ee(L,["headings","marks"],[],"Ornaments on every heading"),_e(L),Ue(L)}function _e(L){let C=Object.entries(t.fieldRoles?.()??{}).filter(([F])=>!F.startsWith("field_"));if(!C.length)return;let N=t.spec(),M=Ng(),A=f(L,"Custom profile fields","Pick the field from your board that fills each spot. A spot set to Not on my board stays out of the skin. The preview shows sample answers, so it looks the same whatever number you pick."),z=(F,O)=>t.change(j=>{O?j.fields[F]=O:delete j.fields[F]},!0);if(M.length){let F=T("button",{type:"button",class:"pv-btn"},"Match my fields by name"),O=T("p",{class:"tune-note",role:"status"});F.addEventListener("click",()=>{let Z=zg(Object.fromEntries(C),M);t.change(oe=>{for(let[Y]of C)delete oe.fields[Y];Object.assign(oe.fields,Z)},!0),O.textContent=`Matched ${Object.keys(Z).length} of ${C.length} spots. Check each one below.`});let j=T("div",{class:"tune-row"});j.append(F),A.append(j,O)}else{let F=T("p",{class:"tune-note"}),O=T("a",{href:"/skin-builder/brief/"},"your brief");F.append("List your board's fields in ",O," to pick them by name. Or type each field's number from your Admin CP."),A.append(F)}for(let[F,O]of C){let j=N.fields[F],Z;if(M.length){let Y=[{value:"",label:"Not on my board"},...M.map(de=>({value:String(de.id),label:de.name?`Field ${de.id}: ${de.name}`:`Field ${de.id}`}))];j&&!M.some(de=>de.id===j)&&Y.push({value:String(j),label:`Field ${j}`}),Z=Le(Y,j?String(j):"",de=>z(F,de?Number(de):null))}else{let Y=T("input",{type:"number",min:"1",max:"999",step:"1",inputmode:"numeric",placeholder:"Not on my board"});Y.value=j?String(j):"",Y.addEventListener("change",()=>{let de=Math.trunc(Number(Y.value));z(F,Y.value.trim()&&de>=1&&de<=999?de:null)}),Z=Y}let oe=q(A,ol(O.label),Z);O.label!==ol(O.label)&&(oe.title=O.label)}let U=T("button",{type:"button",class:"pv-btn"},"Download field sheet");U.addEventListener("click",()=>{let F=t.spec(),O=Bg(F.skinName,Fg(t.fieldRoles?.()??{},F.fields)),j=T("a",{href:URL.createObjectURL(new Blob([O],{type:"text/html"})),download:`${F.skinName.replace(/[^\w -]+/g,"").trim()||"skin"} field sheet.html`});document.body.append(j),j.click(),j.remove(),setTimeout(()=>URL.revokeObjectURL(j.href),1e3)});let G=T("div",{class:"tune-row"});G.append(U),A.append(G)}function Ue(L){let C=t.spec().tokens.buttons??{},N=f(L,"Buttons","Each button can show its words, an emoji, or both. Paste or type any emoji. Emoji-only buttons keep their words for screen readers."),M=(A,z,U=!1)=>t.change(G=>{let F=G.tokens.buttons??={},O=F[A]??{show:"words"};z(O),O.show==="words"&&!O.words&&!O.emoji?delete F[A]:F[A]=O,Object.keys(F).length||delete G.tokens.buttons},U);for(let[A,z]of[["large","Topic and forum buttons"],["small","Post buttons"]]){N.append(T("p",{class:"tune-subhead"},z));for(let U of Li.filter(G=>Uo[G].size===A)){let G=C[U],F=Uo[U].label;q(N,F,Le(Object.keys(Ol).map(j=>({value:j,label:Ol[j]})),G?.show??"words",j=>M(U,Z=>Z.show=j,!0)));let O=G?.show??"words";if(O!=="emoji"){let j=T("input",{type:"text",maxlength:String(wp),placeholder:F});j.value=G?.words??"",j.addEventListener("change",()=>{let Z=j.value.trim().replace(/[<>]/g,"");j.value=Z,M(U,oe=>{Z&&Z!==F?oe.words=Z:delete oe.words})}),q(N,"Words",j).classList.add("tune-sub")}if(O!=="words"){let j=T("p",{class:"tune-note"}),Z=T("input",{type:"text",maxlength:"12",spellcheck:"false"});Z.value=G?.emoji??"",Z.addEventListener("change",()=>{let Y=Z.value.trim();if(Y&&!Ai(Y)){j.textContent="That won't work. Use one emoji or a few characters, with no spaces, quotes or brackets.";return}j.textContent=Y?"":"Add an emoji. Until then the button shows its words.",M(U,de=>{Y?de.emoji=Y:delete de.emoji})}),G?.emoji||(j.textContent="Add an emoji. Until then the button shows its words.");let oe=q(N,"Emoji",Z);oe.classList.add("tune-sub"),j.id=`${Z.id}-note`,Z.setAttribute("aria-describedby",j.id),oe.after(j)}}}}function ie(L){let C=t.spec().tokens.menuIcons,N=f(L,"Menu icons","Icons for every menu and header link. Icons only keeps the words for screen readers, and the new messages count sits on the envelope.");if(q(N,"Menu links show",Le([{value:"",label:"Words only (the layout's own)"},...Object.entries(mp).map(([A,z])=>({value:A,label:z}))],C?.show??"",A=>t.change(z=>{A?z.tokens.menuIcons={...z.tokens.menuIcons??{tile:"none"},show:A}:delete z.tokens.menuIcons},!0))),!C)return;q(N,"Tile",Le(Object.entries(fp).map(([A,z])=>({value:A,label:z})),C.tile,A=>t.change(z=>z.tokens.menuIcons.tile=A)));let M=C.size??(C.show==="icons"?20:16);q(N,"Icon size",tt(Ml[0],Ml[1],1,M,A=>`${A} px`,A=>t.change(z=>z.tokens.menuIcons.size=A)))}function we(L){be(L,["header","navigation"]),R(L,["board","nav"]),ie(L),B(L,["header","navigation"]),te(L,"header"),ee(L,["header"],[])}function ut(L){let C=t.spec().tokens.forumImages;be(L,["index","boardStats"]),R(L,["category","forum"],"forum titles on the Topic list too");let N=f(L,"Forum images","Admins paste an image into each forum's description.");q(N,"Style",Le([{value:"auto",label:"The layout's own style"},{value:"none",label:"None"},{value:"thumbnail",label:"Thumbnail"},{value:"banner",label:"Banner"},{value:"tile",label:"Tile"}],C.style,A=>t.change(z=>z.tokens.forumImages.style=A))),q(N,"Shape",Le([{value:"auto",label:"Fit the style"},{value:"wide",label:"Wide"},{value:"landscape",label:"Landscape"},{value:"square",label:"Square"}],C.shape,A=>t.change(z=>z.tokens.forumImages.shape=A))),!!t.parts.find(A=>A.id===t.spec().parts.index.part)?.slots?.row?.grid?N.append(T("p",{class:"tune-note"},"This forum layout places its image as a piece: drag the Forum image piece in the preview, or set its cells under Index.")):q(N,"Where it sits",Le([{value:"auto",label:"The layout's own spot"},{value:"top",label:"Top"},{value:"left",label:"Left"},{value:"right",label:"Right"},{value:"alternate",label:"Left and right, taking turns"},{value:"center",label:"Center, under the description"},{value:"bottom",label:"Bottom"},{value:"behind",label:"Behind the words"}],C.place??"auto",A=>t.change(z=>z.tokens.forumImages.place=A))),q(N,"Keep in view",Le(["top","center","bottom"].map(A=>({value:A,label:ll(A)})),C.focus,A=>t.change(z=>z.tokens.forumImages.focus=A))),B(L,["category","forum","stats"]),X(L,"small","Header and menu, Topic list, Posts"),ee(L,[],["forums","stats"])}function Jt(L){be(L,["topicList"]),R(L,["topic"]),B(L,["topic"]),ee(L,[],["topics"])}function hr(L){be(L,["postRow"]),R(L,["postname","posttext"]),B(L,["post","miniprofile"]),X(L,"post"),te(L,"post"),ee(L,["posts"],["posts"])}function H0(L){be(L,["profile"]),R(L,["profilename"]),B(L,["profile"]),X(L,"profile"),te(L,"profile"),ee(L,[],["profile"])}function j0(L){be(L,["memberList"]),R(L,["membername"]),B(L,["member"]),X(L,"member"),ee(L,[],["members"])}let xl={skin:We,header:we,index:ut,topics:Jt,posts:hr,profile:H0,members:j0};function $s(){let L=e.scrollTop,C=window.scrollY;e.style.minHeight=`${e.offsetHeight}px`;let N=()=>{e.scrollTop=L,Math.abs(window.scrollY-C)>1&&window.scrollTo(window.scrollX,C)};requestAnimationFrame(()=>{N(),requestAnimationFrame(()=>{N(),e.style.minHeight=""})}),e.textContent="",p=null,u=null,d=null;let M=T("div",{class:"tune-head"});M.append(T("h2",{},"Fine-tune")),e.append(M),e.append(W0());let A=t.picked?.();if(A&&A.address!==r){r=A.address;let z=(A.piece??A.address).split(/[.@/]/)[0],U=Zg[z];U&&U!==s&&(s=U,i.add(U))}if(A||(r=""),A&&g(e,A),c.matches&&e.append(T("p",{class:"tune-note tune-phone"},"On a phone you can change colors, fonts, sizes, pictures, words and other looks. Tap a piece to hide it, hide it on phones only or change its phone order. Layouts, dragging and resizing need a tablet or computer.")),l.matches){let z=Je("wa-tab-group",{class:"tune-tabs",active:s,"aria-label":"Areas of the skin"}),U=T("div");for(let[G,F]of Object.entries(ks)){z.append(Je("wa-tab",{slot:"nav",panel:G},F));let O=Je("wa-tab-panel",{name:G});G===s&&(U=T("div",{class:"tune-area",id:"tune-area","data-area":G}),O.append(U)),z.append(O)}z.addEventListener("wa-tab-show",G=>{let F=G.detail?.name;!F||F===s||!(F in ks)||(s=F,kl(F),setTimeout(()=>{$s(),e.querySelector(`wa-tab[panel="${F}"]`)?.focus()}))}),e.append(z),xl[s](U),a.add(s)}else for(let[z,U]of Object.entries(ks)){let G=yi("tune-area-fold",U,i.has(z),j=>{j?(i.add(z),kl(z)):i.delete(z)});G.setAttribute("appearance","outlined");let F=T("div",{class:"tune-area","data-area":z});G.append(F),e.append(G);let O=s;s=z,xl[z](F),a.add(z),s=O}k()}let mr=[],wo="",V0={colour:"color",radius:"corner",rounded:"corner",round:"corner",typeface:"font",bold:"weight",padding:"room",margin:"room",avatar:"picture",portrait:"picture",photo:"picture",nav:"menu",navigation:"menu",divider:"ornament",toggle:"switch"};function Wd(L){for(let C=L.previousElementSibling;C;C=C.previousElementSibling)if(C.classList.contains("tune-sub-head"))return`${C.textContent}: ${L.dataset.find}`.trim();return(L.dataset.find??"").trim()}function Ud(){let L={open:new Set(o),area:s,warnBox:p,floorBox:u},C=[];for(let N of Object.keys(ks)){let M=T("div");s=N;try{xl[N](M)}catch{continue}for(let A of M.querySelectorAll("wa-details.tune-group")){let z=A.getAttribute("summary")??"";C.push({area:N,group:z,label:""});for(let U of A.querySelectorAll(".tune-row[data-find]")){let G=Wd(U);G&&!C.some(F=>F.area===N&&F.group===z&&F.label===G)&&C.push({area:N,group:z,label:G})}}}o.clear();for(let N of L.open)o.add(N);s=L.area,p=L.warnBox,u=L.floorBox,mr=C}function Gd(L){let C=L.toLowerCase().split(/\s+/).filter(Boolean).map(M=>V0[M]??M);if(!C.length)return[];let N=mr.map(M=>{let A=`${M.label} ${M.group} ${ks[M.area]}`.toLowerCase();if(!C.every(U=>A.includes(U)))return null;let z=(M.label||M.group).toLowerCase();return{f:M,score:C.every(U=>z.includes(U))?M.label?1:0:2}}).filter(M=>!!M);return N.sort((M,A)=>M.score-A.score),N.slice(0,12).map(M=>M.f)}function Zd(L){s=L.area,i.add(L.area),o.add(`${L.area}:${L.group}`),wo="",kl(L.area),$s(),setTimeout(()=>{let C=[...e.querySelectorAll(`.tune-area[data-area="${L.area}"] wa-details.tune-group`)].find(M=>M.getAttribute("summary")===L.group);if(!C)return;C.open=!0;let N=L.label&&[...C.querySelectorAll(".tune-row[data-find]")].find(M=>Wd(M)===L.label)||C;N.scrollIntoView({block:"center",behavior:document.body.classList.contains("pv-calm")?"auto":"smooth"}),N.classList.add("tune-found"),setTimeout(()=>N.classList.remove("tune-found"),2400),N.querySelector("input, select, wa-select, wa-slider, wa-switch, button")?.focus({preventScroll:!0})},80)}function W0(){let L=T("div",{class:"tune-search",role:"search"}),C=T("input",{type:"search",placeholder:"Find a setting: font, corners, buttons\u2026","aria-label":"Find a setting",autocomplete:"off","aria-controls":"tune-search-results"});C.value=wo;let N=T("div",{class:"tune-search-results",id:"tune-search-results",role:"group","aria-label":"Settings found"}),M=()=>{if(N.textContent="",!wo.trim())return;let A=Gd(wo);if(!A.length){N.append(T("p",{class:"tune-note"},"No setting by that name. Try another word, like color, font or corners."));return}for(let z of A){let U=T("button",{type:"button",class:"tune-search-hit"});U.append(T("span",{class:"tune-search-name"},z.label||z.group),T("span",{class:"tune-search-where"},z.label?`${ks[z.area]} \u203A ${z.group}`:ks[z.area])),U.addEventListener("click",()=>Zd(z)),U.addEventListener("keydown",G=>{let F=[...N.querySelectorAll(".tune-search-hit")],O=F.indexOf(U);if(G.key==="ArrowDown")(F[O+1]??F[0])?.focus();else if(G.key==="ArrowUp")(O===0?C:F[O-1])?.focus();else if(G.key==="Escape")C.focus();else return;G.preventDefault()}),N.append(U)}};return C.addEventListener("focus",()=>{mr=[],setTimeout(()=>{mr.length||Ud(),M()})}),C.addEventListener("input",()=>{wo=C.value,mr.length||Ud(),M()}),C.addEventListener("keydown",A=>{if(A.key==="Enter"){let z=Gd(wo)[0];z&&Zd(z),A.preventDefault()}else A.key==="ArrowDown"?(N.querySelector(".tune-search-hit")?.focus(),A.preventDefault()):A.key==="Escape"&&wo&&(wo="",C.value="",M(),A.preventDefault())}),L.append(C,N),L}function kl(L){let C=Cv[L];C&&t.showPage?.(C)}return{refresh:k,redraw:$s}}var Tv="<svg xmlns='http://www.w3.org/2000/svg' width='260' height='160'><text x='10' y='90' transform='rotate(-24 130 80)' font-family='sans-serif' font-size='18' fill='rgba(128,128,128,0.16)'>MuseWith preview</text></svg>",Ov=`<style>
html::after{content:"";position:fixed;inset:0;z-index:2147483647;pointer-events:none;background-image:url("data:image/svg+xml,${encodeURIComponent(Tv)}");}
body{-webkit-user-select:none;user-select:none;}
html[data-mw-dragging],html[data-mw-dragging] *{cursor:grabbing!important;}
</style>`,Rv=e=>e.replace(/<\/(script)/gi,"<\\/$1").replace(/<!--/g,"<\\!--");function Jg(e,t,n){let o=`<script>window.__MW=${JSON.stringify(t).replace(/</g,"\\u003c")}<\/script><script>${Rv(n)}<\/script>`;return e.replace("</head>",()=>`${Ov}</head>`).replace(/<\/body>(?![\s\S]*<\/body>)/,()=>`${o}</body>`)}var Cs=e=>!!e&&typeof e=="object"&&!Array.isArray(e),Cd={light:"#000000",dark:"#000000"},_v={none:[],soft:[{angle:90,distance:2,blur:8,spread:0,color:Cd,strength:.12}],strong:[{angle:90,distance:6,blur:18,spread:0,color:Cd,strength:.3}],glow:[{angle:0,distance:0,blur:12,spread:0,color:"accent",strength:.6}],inset:[{angle:90,distance:2,blur:6,spread:0,color:Cd,strength:.25,inset:!0}]},Pv={all:"all",top:"top",right:"right",bottom:"bottom",left:"left"};function Iv(e){let t={};for(let[n,o]of Object.entries(e))switch(n){case"background":e.gradient||(t.fill?t.fill.color=o:t.fill={color:o});break;case"gradient":t.fill={...Cs(t.fill)?t.fill:{},layers:[{kind:"gradient",gradient:o}]};break;case"padX":t.padding={...Cs(t.padding)?t.padding:{},l:o,r:o};break;case"padY":t.padding={...Cs(t.padding)?t.padding:{},t:o,b:o};break;case"border":{if(!Cs(o))break;let{sides:s,...r}=o;t.borders={[Pv[String(s)]??"all"]:r};break}case"radius":t.corners={all:o};break;case"width":t.box={w:{px:o}};break;case"shadow":t.shadows=structuredClone(_v[String(o)]??[]);break;default:t[n]=o}return t}function Qg(e){let t=Cs(e.tokens)?e.tokens:void 0;!t||!Cs(t.elements)||(t.elements=Object.fromEntries(Object.entries(t.elements).map(([n,o])=>[n,Cs(o)?Iv(o):o])))}var ki=2,zv=3;var e0=5,un={nudges:"Small nudges on pieces were removed. Pieces now line up on a grid instead.",order:"Element order inside pieces was reset. Move whole pieces instead.",elementNudges:"Small nudges on elements were removed.",positions:"Moved boxes went back to their layout's own place.",dropped:"Some pieces no longer fit their spot and were taken out.",retired:"A retired option was turned into its piece."},Es=class extends Error{},Ye=e=>!!e&&typeof e=="object"&&!Array.isArray(e),Nv=(e,t)=>JSON.stringify(e)===JSON.stringify(t),t0=e=>yn.includes(e),i0=e=>kn.includes(e)?e:void 0;function a0(e,t){if(!Ye(e))throw new Es("This is not a saved skin.");let n=e.specVersion??1;if(n!==1&&n!==2&&n!==3&&n!==4&&n!==5)throw typeof n=="number"&&n>e0?new Es(`This skin was saved by a newer MuseWith (version ${n}). Reload the page and try again.`):new Es(`Unknown skin version: ${String(n)}`);let o=structuredClone(e),s=new Set,r=d=>(n!==4&&n!==5&&Qg(d),d.specVersion=e0,{spec:d,notes:[...s]});if(n===3||n===4||n===5){if(Bv(o,t)){let d=Ye(o.layout)?o.layout:null,u=d?.canvases;d&&delete d.canvases,Fv(o),r0(o,t,s),Ed(o),u!==void 0&&Ye(o.layout)&&(o.layout.canvases=u)}return Gi(o),r(o)}if(n===2)return r0(o,t,s),Ed(o),r(o0(o));let i=Ye(o.parts)?o.parts:{},a={},l=t.migrations.filter(d=>d.version<=ki);for(let d of Qe){let u=i[d];if(!Ye(u))continue;let h=t.parts[u.part];for(let f of l)Dv(u,f.slotRenames[u.part]??{},f.oldDefaults[u.part]??{},h,s);a[d]=Hv(u,h,s)}for(let d of n0(a,t).values()){let u=0;for(let h of d){let f=a[h.section]?.slots?.[h.slot];if(f)for(let m of[...f.pieces,...f.held??[]])Ve(m.entry)||(m.id=`c${++u}`)}}for(let d of l){for(let u of Qe){let h=a[u];if(h){for(let[f,m]of Object.entries(d.retired[h.part]??{}))if(f in h.modifiers){if(h.modifiers[f]===!1){let w=t.parts[h.part];for(let[b,v]of Object.entries(w?.slots??{})){let g=h.slots?.[b]??Vn(v);if(!g.pieces.some(k=>k.id===m)&&!g.held?.some(k=>k.id===m))continue;let y={...g,pieces:g.pieces.filter(k=>k.id!==m)};g.held&&(y.held=g.held.filter(k=>k.id!==m)),$d(h,b,v,y)}s.add(un.retired)}delete h.modifiers[f]}}}l0(o,d.addressRenames)}for(let d of n0(a,t).values()){let u=new Map;for(let f of d)for(let m of f.def.default)u.set(m,(u.get(m)??0)+1);let h=new Map;for(let f of d){let m=a[f.section],w=y=>{if(!Ve(y.entry))return!0;let k=(h.get(y.id)??0)+1;return h.set(y.id,k),k<=Math.max(1,u.get(y.id)??0)?!0:(s.add(un.dropped),!1)},b=f.arrangement,v=b.pieces.filter(w),g=b.held?.filter(w);(v.length!==b.pieces.length||g?.length!==b.held?.length)&&$d(m,f.slot,f.def,{...b,pieces:v,...g?{held:g}:{}})}}for(let d of Qe)a[d]&&(i[d]=a[d]);let c=o.moves;if(Ye(c))for(let d of Object.values(c))Ye(d)&&Array.isArray(d.order)&&s.add(un.order),Ye(d)&&Array.isArray(d.nudge)&&(d.nudge[0]||d.nudge[1])&&s.add(un.elementNudges);delete o.moves;let p=o.tokens;if(Ye(p)&&"positions"in p){let d=p.positions;Ye(d)&&Object.keys(d).length&&s.add(un.positions),delete p.positions}return o.specVersion=ki,o.libraryVersion=t.version,Ed(o),r(o0(o))}function n0(e,t){let n=new Map;for(let o of Qe){let s=e[o],r=s&&t.parts[s.part];if(!(!s||!r))for(let[i,a]of Object.entries(r.slots)){let l=a.template==="wrapper"&&(o==="header"||o==="navigation")?"wrapper":`${o}:${a.template}`,c=n.get(l)??[];c.push({section:o,slot:i,def:a,arrangement:s.slots?.[i]??Vn(a)}),n.set(l,c)}}return n}function Ed(e){let t=Ye(e.parts)?e.parts:{},n=Ye(e.layout)&&Ye(e.layout.boxes)?e.layout.boxes:{};for(let s of Object.values(t))if(Ye(s)){for(let[r,i]of Object.entries(s.slots??{})){let a=i.held??[],l=i.grid?i.pieces.reduce((u,h)=>Math.max(u,h.cell?h.cell.r+h.cell.h-1:0),0):0,c=a.map(({cell:u,...h})=>{let f={...h,hidden:!0};return i.grid&&l<Ze&&(f.cell={c:1,w:i.grid.cols,r:++l,h:1}),f}),{held:p,...d}=i;n[Wt(s.part,r)]={...d,pieces:[...i.pieces,...c]}}delete s.slots}let o=Ye(e.layout)?e.layout.page:void 0;Object.keys(n).length||o?e.layout={boxes:n,...o?{page:o}:{}}:delete e.layout,e.specVersion=zv}function Fv(e){let t=Ye(e.parts)?e.parts:{},n=Ye(e.layout)&&Ye(e.layout.boxes)?e.layout.boxes:{};for(let s of Object.values(t)){if(!Ye(s))continue;let r=`slot:${s.part}/`;for(let[i,a]of Object.entries(n)){if(!i.startsWith(r))continue;let l=a.pieces.filter(c=>c.hidden).map(({cell:c,hidden:p,...d})=>d);(s.slots??={})[i.slice(r.length)]={...a,pieces:a.pieces.filter(c=>!c.hidden),...l.length?{held:l}:{}}}}let o=Ye(e.layout)?e.layout.page:void 0;o?e.layout={boxes:{},page:o}:delete e.layout,e.specVersion=ki}function Bv(e,t){let n=typeof e.libraryVersion=="number"?e.libraryVersion:ki;return t.migrations.some(o=>o.version>n)}function o0(e){let{specVersion:t,libraryVersion:n,...o}=e;return{specVersion:t,libraryVersion:n,...o}}function Dv(e,t,n,o,s){let r=new Map;for(let[i,a]of Object.entries(t))r.set(a,[...r.get(a)??[],i]);for(let[i,a]of r)if(a.filter(c=>e.slots?.[c]||e.layout?.[c]||e.grid?.[c]||e.pieces?.[c]).length){if(a.some(c=>e.slots?.[c])){let c=[...e.slots?.[i]??[]],p=d=>{if(Ve(d)&&c.includes(d))return s.add(un.dropped);c.push(d)};for(let d of a)for(let u of e.slots?.[d]??n[d]??[])p(u);if(!e.slots?.[i]){let d=new Set(a.flatMap(u=>n[u]??[]));(o?.slots[i]?.default??[]).forEach((u,h)=>{!d.has(u)&&!c.includes(u)&&c.splice(Math.min(h,c.length),0,u)})}(e.slots??={})[i]=c.slice(0,Bt)}for(let c of a)e.pieces?.[c]&&(e.pieces[i]={...e.pieces[c],...e.pieces[i]??{}}),e.layout?.[c]?.nudge&&Object.keys(e.layout[c].nudge).length&&s.add(un.nudges),delete e.slots?.[c],delete e.layout?.[c],delete e.grid?.[c],delete e.pieces?.[c]}}function Hv(e,t,n){let o={part:e.part,modifiers:{...Ye(e.modifiers)?e.modifiers:{}}},s=new Set([...Object.keys(e.slots??{}),...Object.keys(e.layout??{}),...Object.keys(e.grid??{}),...Object.keys(e.pieces??{})]);for(let r of s){let i=t?.slots[r];if(!i){(e.slots?.[r]?.length||e.grid?.[r]?.held?.length)&&n.add(un.dropped);continue}$d(o,r,i,jv(i,e.slots?.[r],e.layout?.[r],e.grid?.[r],e.pieces?.[r],n))}return o}function $d(e,t,n,o){if(Nv(o,Vn(n))){delete e.slots?.[t],e.slots&&!Object.keys(e.slots).length&&delete e.slots;return}(e.slots??={})[t]=o}function jv(e,t,n,o,s,r){let i=[],a=new Set;(t??e.default).forEach((m,w)=>{let b=dt(m);if(!(e.kinds.includes(b)&&(Ve(m)?!t0(b)&&!a.has(b):t0(b))))return r.add(un.dropped);Ve(m)&&a.add(b),i.push({piece:s0({id:Ve(m)?b:"c0",entry:structuredClone(m)},s),index:w})}),n?.nudge&&Object.values(n.nudge).some(m=>Array.isArray(m)&&(m[0]||m[1]))&&r.add(un.nudges);let c=i.slice(0,Bt),p=(o?.held??[]).map(m=>m.entry).filter(m=>{let w=m!==void 0&&e.kinds.includes(dt(m))&&(!Ve(m)||!a.has(m));return w?Ve(m)&&a.add(m):r.add(un.dropped),w}).map(m=>s0({id:Ve(m)?m:"c0",entry:structuredClone(m)},s)).slice(0,Math.max(0,Bt-c.length)),d=e.grid??(o?Xo:void 0);if(d){let m={...Is(d)};return o&&(o.cols&&(m.cols=o.cols),o.rows&&(m.rows=o.rows),o.gapX!==void 0&&(m.gapX=o.gapX),o.gapY!==void 0&&(m.gapY=o.gapY),o.rowMin!==void 0&&(m.rowMin=o.rowMin)),{pieces:Wi(c.map(b=>b.piece),m.cols,d.place,(b,v)=>o?.cells?.[c[v].index]),grid:m,...p.length?{held:p}:{}}}p.length&&r.add(un.dropped);let u=Vv(c,n);if(u.every(m=>m.items.length===1&&!m.align))return{pieces:c.map(m=>m.piece)};let h=[],f=0;for(let m of u)for(let w=0;w<m.items.length;w+=12){let b=m.items.slice(w,w+12);f+=1;let v=b.length,g=Math.floor(12/v),y=1;b.forEach((k,S)=>{let _=S===v-1?13-y:g,E={c:y,w:_,r:f,h:1},V=m.align==="between"?S===0?"start":S===v-1?"end":"center":i0(m.align);V&&(E.x=V),h.push({...k,cell:E}),y+=_})}return{pieces:h,grid:Is(Xo)}}function s0(e,t){let n=Ve(e.entry)?t?.[e.entry]:void 0;return n&&(n.hide?.length||n.labels&&Object.keys(n.labels).length)&&(e.settings=structuredClone(n)),e}function Vv(e,t){let n=[],o=0;return e.forEach(({piece:s,index:r},i)=>{let a=t?.row?.[r];for(i>0&&(a===void 0||a>o)&&(o+=1);n.length<=o;)n.push({items:[]});n[o].items.push(s)}),n.forEach((s,r)=>{let i=t?.align?.[String(r)];(i==="between"||i0(i))&&(s.align=i)}),n.filter(s=>s.items.length)}function l0(e,t){let n=e.tokens;if(!Ye(n)||!Ye(n.elements)||!Object.keys(t).length)return;let o=n.elements;n.elements=Object.fromEntries(Object.entries(o).map(([s,r])=>[t[s]??s,r]))}function r0(e,t,n){let o=typeof e.libraryVersion=="number"?e.libraryVersion:ki,s=t.migrations.filter(i=>i.version>o);if(!s.length)return;let r=Ye(e.parts)?e.parts:{};for(let i of s){for(let a of Object.values(r))if(Ye(a)){for(let[l,c]of Object.entries(i.slotRenames[a.part]??{})){let p=a.slots?.[l];if(p)if(delete a.slots[l],a.slots[c]){let d=a.slots[c],u=new Set([...d.pieces,...d.held??[]].map(f=>f.id)),h=[...p.pieces,...p.held??[]].filter(f=>!u.has(f.id)).map(({cell:f,...m})=>m);h.length<p.pieces.length+(p.held?.length??0)&&n.add(un.dropped),d.grid?d.held=[...d.held??[],...h].slice(0,Bt):d.pieces=[...d.pieces,...h].slice(0,Bt)}else a.slots[c]=p}for(let[l,c]of Object.entries(i.retired[a.part]??{}))if(!(!Ye(a.modifiers)||!(l in a.modifiers))){if(a.modifiers[l]===!1)for(let p of Object.values(a.slots??{}))p.pieces=p.pieces.filter(d=>d.id!==c),p.held&&(p.held=p.held.filter(d=>d.id!==c));delete a.modifiers[l]}}l0(e,i.addressRenames)}e.libraryVersion=t.version}var cl=class{past=[];future=[];lastKey=null;lastAt=0;record(t,n,o=Date.now()){n!==void 0&&n===this.lastKey&&o-this.lastAt<700&&this.past.length>0||(this.past.push(JSON.stringify(t)),this.past.length>60&&this.past.shift()),this.future=[],this.lastKey=n??null,this.lastAt=o}undo(t){let n=this.past.pop();return n===void 0?null:(this.future.push(JSON.stringify(t)),this.lastKey=null,JSON.parse(n))}redo(t){let n=this.future.pop();return n===void 0?null:(this.past.push(JSON.stringify(t)),this.lastKey=null,JSON.parse(n))}canUndo(){return this.past.length>0}canRedo(){return this.future.length>0}clear(){this.past=[],this.future=[],this.lastKey=null}};var dl=class{constructor(t,n,o=()=>{}){this.lib=t;this.onChange=o;this.current=structuredClone(n)}lib;onChange;current;history=new cl;spec(){return this.current}dispatch(t){let n=md(this.current,t,this.lib);return n.ok&&(this.history.record(this.current),this.current=n.spec,this.onChange(this.current,"edit")),n}amend(t){let n=md(this.current,t,this.lib);!n.ok||JSON.stringify(n.spec)===JSON.stringify(this.current)||(this.current=n.spec,this.onChange(this.current,"edit"))}look(t,n){let o=JSON.stringify(this.current);n(this.current),JSON.stringify(this.current)!==o&&(this.history.record(JSON.parse(o),t),this.onChange(this.current,"look"))}load(t,n=!1){n?this.history.clear():this.history.record(this.current),this.current=structuredClone(t),this.onChange(this.current,"load")}undo(){let t=this.history.undo(this.current);t&&(this.current=t,this.onChange(this.current,"undo"))}redo(){let t=this.history.redo(this.current);t&&(this.current=t,this.onChange(this.current,"redo"))}canUndo(){return this.history.canUndo()}canRedo(){return this.history.canRedo()}};var Zv=["index","forum","topic","profile","members"],pl=class extends Error{},_t=()=>{throw new pl},Rt=e=>e&&typeof e=="object"&&!Array.isArray(e)?e:_t(),Mt=(e,t,n)=>typeof e=="number"&&Number.isInteger(e)&&e>=t&&e<=n?e:_t(),Md=e=>typeof e=="number"&&Number.isFinite(e)?e:_t(),Ld=e=>typeof e=="boolean"?e:_t(),Yt=(e,t,n)=>typeof e=="string"&&e.length<=t&&(!n||n.test(e))?e:_t(),wn=(e,t)=>t.includes(e)?e:_t();function Td(e){let t=Rt(e);return{section:wn(t.section,Qe),slot:Yt(t.slot,40,/^[\w-]+$/)}}function Bo(e){let t=Rt(e),n=Yt(t.id,200);return!ji.test(n)&&!zs.test(n)&&!Cn.test(n)&&!Ce(n)&&_t(),{...Td(t),id:n}}function Xv(e){let t=Rt(e);return t.piece!==void 0?{piece:Bo(t.piece)}:{address:Yt(t.address,200,_l)}}var ul=Math.max(oo,Dt);function d0(e){let t=Rt(e),n={c:Mt(t.c,1,ul),w:Mt(t.w,1,ul),r:Mt(t.r,1,Ze),h:Mt(t.h,1,Ze)};return t.x!==void 0&&(n.x=wn(t.x,kn)),t.y!==void 0&&(n.y=wn(t.y,kn)),n}function p0(e){let t=Yt(e,200);return!ji.test(t)&&!zs.test(t)&&!Cn.test(t)&&!Ce(t)&&_t(),t}function u0(e){let t=Rt(e);return(!Array.isArray(t.cells)||t.cells.length>Bt)&&_t(),{rows:Mt(t.rows,1,Ze),cells:t.cells.map(n=>({id:p0(Rt(n).id),cell:d0(Rt(n).cell)}))}}function Ad(e){let t=Rt(e);return t.kind==="insert"?{kind:"insert",slot:Td(t.slot),index:Mt(t.index,0,Bt)}:t.kind==="cell"?{kind:"cell",slot:Td(t.slot),cell:d0(t.cell),...t.fine!==void 0?{fine:u0(t.fine)}:{}}:_t()}function Kv(e){let t=Rt(e);if(t.t==="addBox")return{t:"addBox",region:wn(t.region,hn),index:Mt(t.index,0,xr.length+8)};let n=typeof t.container=="string"&&$l(t.container)?t.container:_t();switch(t.t){case"removeBox":return El.test(n)?{t:"removeBox",container:n}:_t();case"region":return{t:"region",container:n,region:wn(t.region,hn),index:Mt(t.index,0,xr.length+8)};case"size":{if(t.size===null)return{t:"size",container:n,size:null};let o=Rt(t.size),s={};return o.width!==void 0&&(s.width=o.width==="full"?"full":{px:Mt(Rt(o.width).px,200,2e3)}),o.align!==void 0&&(s.align=wn(o.align,["start","center","end"])),o.minHeight!==void 0&&(s.minHeight=Mt(o.minHeight,0,800)),{t:"size",container:n,size:s}}}return _t()}function qv(e){let t=Rt(e),n={a:Yt(t.a,200,_l),tag:Yt(t.tag,20,/^[a-z][a-z0-9-]*$/)};if(t.text!==void 0&&(n.text=Yt(t.text,200)),t.fg!==void 0&&(n.fg=Yt(t.fg,80)),t.bg!==void 0&&((!Array.isArray(t.bg)||t.bg.length>40)&&_t(),n.bg=t.bg.map(o=>Yt(o,200))),t.theme!==void 0&&(n.theme=wn(t.theme,["light","dark"])),t.now!==void 0){let o=Rt(t.now);Object.keys(o).length>30&&_t(),n.now=Object.fromEntries(Object.entries(o).map(([s,r])=>[Yt(s,30,/^\w+$/),typeof r=="number"?Md(r):Yt(r,80)]))}return n}function h0(e){try{let t=Rt(e),n=Mt(t.gen,0,Number.MAX_SAFE_INTEGER);switch(t.t){case"ready":return{t:"ready",gen:n};case"drop":return{t:"drop",gen:n,piece:Bo(t.piece),target:Ad(t.target)};case"add":return{t:"add",gen:n,target:t.target===null?null:Ad(t.target)};case"dropEl":return{t:"dropEl",gen:n,el:Yt(t.el,200,Vi),target:Ad(t.target)};case"hideEl":return{t:"hideEl",gen:n,el:Yt(t.el,200,Vi)};case"page":return{t:"page",gen:n,edit:Kv(t.edit)};case"resize":return{t:"resize",gen:n,piece:Bo(t.piece),c:Mt(t.c,1,ul),r:Mt(t.r,1,Ze),w:Mt(t.w,1,ul),h:Mt(t.h,1,Ze),...t.fine!==void 0?{fine:u0(t.fine)}:{}};case"remove":return{t:"remove",gen:n,piece:Bo(t.piece)};case"copy":return{t:"copy",gen:n,piece:Bo(t.piece)};case"layer":return{t:"layer",gen:n,piece:Bo(t.piece),to:wn(t.to,["front","back","forward","backward"])};case"select":{let o=t.ref===null?null:Xv(t.ref);if(!Array.isArray(t.chain)||t.chain.length>13||o&&!t.chain.length||!o&&t.chain.length)return _t();let s={t:"select",gen:n,ref:o,chain:t.chain.map(qv)};return t.piece!==void 0&&t.piece!==null&&(s.piece=Bo(t.piece)),t.open===!0&&(s.open=!0),s}case"scroll":{let o=Rt(t.anchor);return{t:"scroll",gen:n,anchor:{value:o.value===null?null:Yt(o.value,200),offset:Md(o.offset),top:Md(o.top)}}}case"key":return{t:"key",gen:n,key:Yt(t.key,20),ctrl:Ld(t.ctrl),meta:Ld(t.meta),shift:Ld(t.shift)};case"found":return{t:"found",gen:n,count:Mt(t.count,0,1e6)};case"lost":return{t:"lost",gen:n,piece:Bo(t.piece)};case"go":return{t:"go",gen:n,page:wn(t.page,Zv)};case"colWidth":return{t:"colWidth",gen:n,section:wn(t.section,Qe),zone:wn(t.zone,["c1","c2","c3"]),cols:Mt(t.cols,1,48)};case"fit":{let o=Array.isArray(t.sizes)&&t.sizes.length<=Os?t.sizes:_t();return{t:"fit",gen:n,section:wn(t.section,Qe),sizes:o.map(s=>({id:p0(Rt(s).id),h:Mt(Rt(s).h,1,$r)}))}}default:return null}}catch(t){if(t instanceof pl)return null;throw t}}var Yv=4e3,hl=class{constructor(t,n,o,s=()=>{}){this.onMessage=o;this.onShow=s;let r=n.cloneNode(!1);r.id=`${n.id}-b`,n.after(r),this.frames=[n,r],t.style.position="relative";for(let i of this.frames)Object.assign(i.style,{position:"absolute",top:"0",left:"0"});this.hide(r),addEventListener("message",i=>this.receive(i))}onMessage;onShow;frames;front=0;shown=-1;pending=-1;timer;all(){return[...this.frames]}shownFrame(){return this.frames[this.front]}get gen(){return this.shown}show(t,n){this.pending=n;let o=this.frames[1-this.front];o.srcdoc=t,clearTimeout(this.timer),this.timer=setTimeout(()=>this.swap(n),Yv)}toFrame(t,n){let o=this.shownFrame(),s=o.getBoundingClientRect(),r=o.offsetWidth?s.width/o.offsetWidth:1;return{x:(t-s.left)/r,y:(n-s.top)/r}}post(t){this.shown<0||this.shownFrame().contentWindow?.postMessage({...t,gen:this.shown},"*")}hide(t){t.style.visibility="hidden",t.style.pointerEvents="none",t.setAttribute("aria-hidden","true"),t.tabIndex=-1}swap(t){if(t!==this.pending)return;clearTimeout(this.timer);let n=this.frames[this.front];this.front=1-this.front;let o=this.frames[this.front];this.shown=t,this.pending=-1,o.style.visibility="",o.style.pointerEvents="",o.removeAttribute("aria-hidden"),o.removeAttribute("tabindex"),this.hide(n),this.onShow()}receive(t){let n=this.frames.findIndex(s=>s.contentWindow===t.source);if(n<0)return;let o=h0(t.data);if(o){if(o.t==="ready"){n!==this.front&&o.gen===this.pending&&this.swap(o.gen);return}n===this.front&&o.gen===this.shown&&this.onMessage(o)}}};var Jv={index:["header","navigation","index","boardStats"],forum:["header","navigation","topicList"],topic:["header","navigation","postRow"],profile:["header","navigation","profile"],members:["header","navigation","memberList"]},Qv={link:"Your own link",fact:"Your own fact",text:"Your own words"},Tt=(e,t={},...n)=>{let o=document.createElement(e);for(let[s,r]of Object.entries(t))o.setAttribute(s,r);return o.append(...n),o},ml=class{constructor(t,n,o){this.button=t;this.box=n;this.host=o;t.addEventListener("click",()=>this.toggle(!this.open))}button;box;host;note=null;noteTimer;open=!1;form=null;made=new Map;stampFamily="";toggle(t){this.open=t,this.draw()}draw(){let{button:t,box:n}=this;if(n.hidden=!this.open,t.setAttribute("aria-pressed",String(this.open)),t.textContent=this.open?"Close pieces":"Add pieces",!this.open)return;n.replaceChildren();let o=Tt("button",{type:"button",class:"pv-btn tune-small pv-drawer-close","aria-label":"Close the pieces drawer"},"Close");if(o.addEventListener("click",()=>{this.toggle(!1),t.focus()}),n.append(o),this.host.phone()){n.append(Tt("p",{class:"small pv-drawer-note"},"Switch to Desktop or Tablet to add pieces. Phones get the look settings."));return}this.note=Tt("p",{class:"small pv-drawer-note",role:"status"},"Drag a piece onto the page. A pink bar or box shows where it lands. Let go anywhere else to stop."),n.append(this.note);let s=this.host.spec(),r=this.host.lib(),i=new Set(Jv[this.host.page()]),a=[];for(let[l,c]of Ut(s,r)){let p=c.filter(k=>i.has(k.section));if(!p.length)continue;let d=p[0].section,u=Tt("div",{class:"pv-drawer-group"},Tt("h3",{},this.host.componentName(l,d)));for(let k of p)for(let S of En(k.arrangement)){let _=this.chip(`\u21A9 ${pt(S)}`,"pv-chip pv-chip-back"),E={section:k.section,slot:k.slot,id:S.id};this.drag(_,()=>({entry:null,kind:dt(S.entry),own:Ve(S.entry),piece:E})),u.append(_)}let h=new Set(Fs(c).filter(k=>Ve(k.entry)).map(k=>dt(k.entry))),f=[...new Set(p.flatMap(k=>k.def.kinds))],m=k=>en[k]??k,w=k=>p.some(S=>r.scope?.[S.def.blocks[k]??""]?.copyable!==!1),b=f.filter(k=>!yn.includes(k));for(let k of[...b.filter(S=>!h.has(S)),...b.filter(S=>h.has(S)&&w(S))]){let S=this.chip(h.has(k)?`${m(k)} (another)`:m(k),"pv-chip");S.dataset.kind=k;let _=p.map(E=>E.def.blocks[k]).find(E=>E);this.drag(S,()=>({entry:k,kind:k,own:!0,..._?{block:_}:{}})),u.append(S)}let v=p[0].def.template,g=new Map;for(let[,k]of Ut(s,r))for(let S of k)for(let _ of S.arrangement.pieces){let E=dt(_.entry),V=vp[E]??fn(S.def,_),W=V?r.scope?.[V]:void 0;!V||!W||!Ve(_.entry)||f.includes(E)||g.has(E)||!W.copyable||!W.fits.includes(v)||g.set(E,V)}for(let[k,S]of g){let _=this.chip(m(k),"pv-chip");_.dataset.kind=k,_.dataset.block=S,this.drag(_,()=>({entry:k,kind:k,own:!0,block:S})),u.append(_)}for(let[k,S]of Object.entries(Er)){let _=r.scope?.[S];if(!_||f.includes(k)||!_.fits.includes(v))continue;let E=this.chip(m(k),"pv-chip pv-chip-shape");E.dataset.kind=k,E.dataset.block=S,this.drag(E,()=>({entry:k,kind:k,own:!0,block:S})),u.append(E)}let y=Object.entries(Zo).filter(([k,S])=>!f.includes(k)&&r.scope?.[S]?.fits?.includes(v));if(y.length){let k=Tt("select",{class:"pv-stamp-family","aria-label":"Ornament style for new stamps"});for(let[S,_]of[["","Ornaments: the skin's own"],...yo.map(E=>[E,`Ornaments: ${Mi[E]}`])]){let E=Tt("option",{value:S},_);S===this.stampFamily&&(E.selected=!0),k.append(E)}k.addEventListener("change",()=>this.stampFamily=k.value),u.append(k);for(let[S,_]of y){let E=this.chip(m(S),"pv-chip pv-chip-shape pv-chip-stamp");E.dataset.kind=S,E.dataset.block=_,this.drag(E,()=>({entry:S,kind:S,own:!0,block:_,...this.stampFamily?{settings:{stamp:{family:this.stampFamily}}}:{}})),u.append(E)}}for(let k of yn){if(!f.includes(k))continue;let S=this.made.get(`${l}:${k}`);if(S){let E=this.chip(`${pt({entry:S})}`,"pv-chip pv-chip-own");this.drag(E,()=>({entry:S,kind:k,own:!1})),u.append(E)}let _=Tt("button",{type:"button",class:"pv-chip pv-chip-own","aria-expanded":String(this.form?.key===l&&this.form.kind===k)},`${Qv[k]}\u2026`);_.addEventListener("click",()=>{this.form=this.form?.key===l&&this.form.kind===k?null:{key:l,kind:k},this.draw()}),u.append(_),this.form?.key===l&&this.form.kind===k&&u.append(this.ownForm(l,k))}u.children.length>1&&a.push(u)}a.length||n.append(Tt("p",{class:"small"},"Every piece on this page is in place.")),n.append(...a)}tapped(t){let n=this.note;n&&(n.textContent=`To add "${t.textContent??""}", hold it and drag it onto the page. A pink bar or box shows where it lands.`,n.classList.add("pv-drawer-held"),n.scrollIntoView({block:"nearest"}),clearTimeout(this.noteTimer),this.noteTimer=setTimeout(()=>n.classList.remove("pv-drawer-held"),2500))}chip(t,n){return Tt("button",{type:"button",class:n},t)}ownForm(t,n){let o=Tt("form",{class:"pv-drawer-form"}),s=Tt("p",{class:"tune-note tune-slot-error",role:"alert"}),r=(a,l)=>{let c=Tt("input",l);return o.append(Tt("label",{class:"tune-row"},a,c)),c},i;if(n==="link"){let a=r("Words",{type:"text",maxlength:"40",name:"label",required:""}),l=r("Address",{type:"text",name:"href",placeholder:"https://\u2026 or index.php?\u2026",required:""});i=()=>xn(a.value.trim())?As(l.value.trim())?{kind:"link",label:a.value.trim(),href:l.value.trim()}:"Start the address with https://, /, index.php or ?, with no spaces or quotes.":"Type 1 to 40 characters, with no < or >."}else if(n==="fact"){let a=r("Words beside it",{type:"text",maxlength:"40",name:"label",required:""}),l=r("Custom field number",{type:"number",min:"1",step:"1",name:"field",required:""});i=()=>xn(a.value.trim())?Number.isInteger(Number(l.value))&&Number(l.value)>0?{kind:"fact",label:a.value.trim(),field:Number(l.value)}:"Type the field's number from your Admin CP.":"Type 1 to 40 characters, with no < or >."}else{let a=Tt("textarea",{name:"text",maxlength:String(Oi),rows:"3",required:""});o.append(Tt("label",{class:"tune-row"},"Your words",a)),i=()=>Ms(a.value.trim())?{kind:"text",text:a.value.trim()}:`Type up to ${Oi} characters, with no < or >.`}return o.append(Tt("button",{type:"submit",class:"pv-btn"},"Make the piece"),s),o.addEventListener("submit",a=>{a.preventDefault();let l=i();if(typeof l=="string")return void(s.textContent=l);this.made.set(`${t}:${n}`,l),this.form=null,this.draw()}),o}drag(t,n){t.style.touchAction="none",t.addEventListener("pointerdown",o=>{if(o.button!==0)return;let s=o.pointerId,r=o.clientX,i=o.clientY,a=null;try{t.setPointerCapture(s)}catch{}let l=this.host.stage(),c=l.shownFrame().parentElement,p=(b,v)=>{let g=c.getBoundingClientRect();return b<g.left||b>g.right||v<g.top||v>g.bottom?{x:-1e5,y:-1e5}:l.toFrame(b,v)},d=b=>{if(b.pointerId===s){if(!a){if(Math.hypot(b.clientX-r,b.clientY-i)<4)return;let v=n();this.host.arm(v.entry,v.block,v.settings),l.post({t:"armAdd",kind:v.kind,own:v.own,...v.block?{block:v.block}:{},...v.piece?{piece:v.piece}:{}}),a=Tt("div",{class:"pv-ghost"},t.textContent??""),document.body.append(a),this.box.classList.add("pv-drawer-away")}a.style.left=`${b.clientX}px`,a.style.top=`${b.clientY}px`,l.post({t:"pointer",phase:"move",...p(b.clientX,b.clientY)})}},u=b=>{if(t.removeEventListener("pointermove",d),t.removeEventListener("pointerup",h),t.removeEventListener("pointercancel",f),removeEventListener("keydown",m,!0),removeEventListener("blur",w),!a){b&&this.tapped(t);return}a.remove(),b?(l.post({t:"pointer",phase:"up",...p(b.clientX,b.clientY)}),this.box.classList.remove("pv-drawer-away"),this.toggle(!1)):(this.host.arm(null),l.post({t:"pointer",phase:"cancel",x:0,y:0}),this.box.classList.remove("pv-drawer-away"))},h=b=>b.pointerId===s&&u(b),f=b=>b.pointerId===s&&u(null),m=b=>{b.key==="Escape"&&a&&(b.preventDefault(),b.stopImmediatePropagation(),u(null))},w=()=>u(null);t.addEventListener("pointermove",d),t.addEventListener("pointerup",h),t.addEventListener("pointercancel",f),addEventListener("keydown",m,!0),addEventListener("blur",w)})}};async function Si(e,t={}){let n=await fetch(e,{credentials:"same-origin",...t,headers:{"content-type":"application/json",...t.headers??{}}}),o=await n.json().catch(()=>({}));if(!n.ok)throw new Error(o.error||"Something went wrong. Please try again.");return o}async function m0(){try{return!!(await Si("/api/me")).user}catch{return!1}}var f0=()=>Si("/api/skins"),g0=e=>Si(`/api/skins/${encodeURIComponent(e)}`),b0=(e,t,n)=>Si("/api/skins",{method:"POST",body:JSON.stringify({...n?{id:n}:{},name:e,spec:v0(t)})}),w0=e=>Si(`/api/skins/${encodeURIComponent(e)}`,{method:"DELETE"});function Od(e){return!!e.images.background?.startsWith("blob:")}function v0(e){if(!Od(e))return e;let t=structuredClone(e);return delete t.images.background,t}var Rd="musewith-preview-draft";function y0(){try{let e=JSON.parse(localStorage.getItem(Rd)??"null");return e&&typeof e.base=="string"&&e.spec&&typeof e.spec=="object"?e:null}catch{return null}}function x0(e){try{localStorage.setItem(Rd,JSON.stringify({...e,spec:v0(e.spec)}))}catch{}}function fl(){try{localStorage.removeItem(Rd)}catch{}}var wl=matchMedia(Sd),e3="/skin-builder/preview/pack/",_d=new Map;function Ho(e){return _d.has(e)||_d.set(e,fetch(`${e3}${e}?v=d2381e062b5b`).then(t=>{if(!t.ok)throw new Error(`Could not load ${e}`);return t.json()})),_d.get(e)}var K={spec:"",page:"index",theme:"light",extra:null,viewer:"member",width:matchMedia("(max-width: 699px)").matches?"phone":"desktop",zoom:!1,scroll:null,selected:null,selectedRef:null},Id=new Map,gt,pr=[],t3=`data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><rect width="80" height="80" fill="#8a9bb0"/><circle cx="40" cy="31" r="15" fill="#dfe5ec"/><path d="M12 80c3-18 15-27 28-27s25 9 28 27z" fill="#dfe5ec"/></svg>')}`;function n3(e){let t={"m-2":"m-4","g-2":"g-4","acp-0":"acp-1","mcp-0":"mcp-1","group-2":"group-4"};return e=e.replace(/(<span\b[^>]*\bclass="[\w-]*username\b[^"]*"[^>]*>)\s*(<\/span>)/g,"$1Member Name$2"),e=e.replace(/(\bWelcome(?: back)?,?\s*<span\b[^>]*>)\s*(<\/span>)/g,"$1Member Name$2"),e=e.replaceAll("<!--mw:me-->",`<img src="${t3}" alt="">`),e=e.replace(/\bdata-mw-g="2"/g,'data-mw-g="4"'),e.replace(/\bclass=(["'])([^"']*)\1/g,(n,o,s)=>`class=${o}${s.split(/(\s+)/).map(r=>t[r]??r).join("")}${o}`)}var ve=e=>document.getElementById(e);function vn(){let e=Id.get(K.spec);if(!e){let t=(pr.find(n=>n.id===K.spec)??pr[0]).spec;Id.set(K.spec,e=new dl(gt,t,o3))}return e}var _n=()=>vn().spec(),zd="load";function o3(e,t){zd=t,t!=="load"&&Bd(),Vd(),t!=="look"&&(t!=="edit"&&ur(),yl?.(),to())}function Nd(e,t=[]){try{let n=a0(e,gt),o=[...new Set([...t,...n.notes])];return o.length&&Pt(o.join(" ")),n.spec}catch(n){return Pt(n instanceof Es?n.message:"This skin couldn't be opened."),null}}var bo,O0={ornline:{w:12,h:3},orncenter:{w:3,h:4},ornmark:{w:2,h:3},orncorner:{w:4,h:6}},Do=null,R0=null,_0=()=>!1,gl=e=>`${e.section}/${e.slot}/${e.id}`;function s3(e){switch(e.t){case"scroll":K.scroll=e.anchor;return;case"select":if(!e.ref){if(!K.selected)return;ur(),yl?.();return}K.selected=d3(e.chain,e.piece?gl(e.piece):void 0),K.selectedRef=e.ref,I0?.();return;case"drop":{let t=K.selectedRef;t&&"piece"in t&&gl(t.piece)===gl(e.piece)&&(K.selectedRef={piece:{...e.target.slot,id:e.piece.id}}),eo({t:"drop",piece:e.piece,target:e.target})&&(Fd={...e.target.slot,id:e.piece.id});return}case"add":Do&&e.target&&eo({t:"add",entry:Do.entry,...Do.block?{block:Do.block}:{},...Do.settings?{settings:Do.settings}:{},target:e.target}),Do=null;return;case"resize":eo({t:"resize",piece:e.piece,c:e.c,r:e.r,w:e.w,h:e.h,...e.fine?{fine:e.fine}:{}});return;case"remove":K.selected?.piece?.startsWith(gl(e.piece))&&ur(),eo({t:"remove",piece:e.piece});return;case"dropEl":eo({t:"dropEl",el:e.el,target:e.target});return;case"page":eo(e.edit);return;case"hideEl":ur(),eo({t:"hideEl",el:e.el});return;case"layer":eo({t:"layer",piece:e.piece,to:e.to});return;case"copy":eo({t:"copy",piece:e.piece});return;case"key":_0({key:e.key,ctrlKey:e.ctrl,metaKey:e.meta,shiftKey:e.shift});return;case"lost":Pt("That piece landed where it can't be seen. Press Undo to bring it back.");return;case"found":{if(!no)return;let t=e.count===0?no.pages.shift():void 0;t?(K.page=t,K.scroll=null,to()):no=null;return}case"colWidth":eo({t:"zone",section:e.section,op:{op:"width",zone:e.zone,cols:e.cols}});return;case"fit":(zd==="edit"||zd==="look")&&vn().amend({t:"fit",section:e.section,sizes:e.sizes});return;case"go":K.page=e.page,K.scroll=null,to();return}}function eo(e){no=null;let t=vn().dispatch(e);return t.ok?t.notes.length&&Pt(t.notes.join(". ")+"."):Pt(t.reason),t.ok}var Fd=null,Fe={id:"",spec:null,list:[],max:25,member:!1},Pt=e=>ve("pv-save-status").textContent=e;function P0(e){let t=ve("pv-status"),n=document.createElement("button");n.type="button",n.textContent="Refresh page",n.addEventListener("click",()=>location.reload()),t.replaceChildren(e+" ",n),t.classList.add("pv-problem")}function Vd(){let e=Id.get(K.spec);ve("pv-undo").disabled=!e?.canUndo(),ve("pv-redo").disabled=!e?.canRedo()}var k0;function Bd(){clearTimeout(k0),k0=setTimeout(()=>x0({base:K.spec,...Fe.id?{savedId:Fe.id}:{},name:ve("pv-name").value,spec:_n()}),400)}var Pd=()=>{};function vl(){if(ve("pv-back").textContent=Fe.id?"Back to saved":"Start over",ve("pv-login").hidden=Fe.member,ve("pv-save-tools").hidden=!Fe.member,!Fe.member)return;ve("pv-save").textContent=Fe.id?"Save changes":"Save",ve("pv-save-new").hidden=!Fe.id,ve("pv-delete").hidden=!Fe.id;let e=ve("pv-saved");e.replaceChildren(Object.assign(document.createElement("option"),{value:"",textContent:Fe.list.length?`Your saved skins (${Fe.list.length} of ${Fe.max})`:"No saved skins yet"}),...Fe.list.map(t=>Object.assign(document.createElement("option"),{value:t.id,textContent:t.name}))),e.value=Fe.id,e.disabled=!Fe.list.length}async function Dd(){let e=await f0();Fe.list=e.skins,Fe.max=e.max}async function S0(e,t){Pt("Opening\u2026");try{let n=await g0(e);Pt(`Opened ${n.name}.`);let o=Nd(n.spec,n.notes);if(!o)return;Fe.id=n.id,Fe.spec=structuredClone(o),ve("pv-name").value=n.name,history.replaceState(null,"",`?skin=${encodeURIComponent(n.id)}`),fl(),vn().load(o,!0)}catch(n){Pt(n.message)}vl(),t(),to()}async function C0(e){let t=ve("pv-name"),n=t.value.trim()||_n().board.name;t.value=n;let o=_n();Pt("Saving\u2026");try{let s=await b0(n,o,e?void 0:Fe.id||void 0);Fe.id=s.id,Fe.spec=structuredClone(o),history.replaceState(null,"",`?skin=${encodeURIComponent(s.id)}`),await Dd(),fl(),Pt(`Saved ${s.name}.${Od(o)?" The picture from this device stays here only. Paste its address from your board's File Manager to keep it.":""}`)}catch(s){Pt(s.message)}vl()}var no=null;function E0(){no&&bo.post({t:"find",hex:no.hex,kind:no.kind})}var I0;function ur(){K.selected=null,K.selectedRef=null}var z0=new Map;function N0(e){let[t,n,...o]=e.split("/"),s=o.join("/");return!t||!n||!s||!Qe.includes(t)?null:{section:t,slot:n,id:s}}function r3(e){let t=N0(e);if(!t)return[];let n=_n().parts[t.section],o=gt.parts[n.part]?.card;if(o&&Ps(n.part)&&Vt.includes(t.slot)){let i=`${n.part}/${t.slot}`,a=_n().layout?.canvases?.[i]??gt.canvases?.[i],l=a?.pieces.find(u=>u.id===t.id);if(!a||!l||typeof l.entry!="string")return[];let c=Fn(o,t.slot),p=new Set(Object.values(gt.parts[n.part].slots).filter(u=>u.template===c).flatMap(u=>u.kinds)),d=new Set(a.pieces.map(u=>u.id));return(Go[l.entry]??[]).filter(u=>p.has(u)&&!d.has(u))}let s=gn(_n(),gt).parts[n.part]?.slots[t.slot];if(!s)return[];let r=an(_n(),t.section,s,t.slot).pieces.find(i=>i.id===t.id);return!r||typeof r.entry!="string"?[]:(Go[r.entry]??[]).filter(i=>s.kinds.includes(i))}var F0={mini_profile:"Mini profile",post_row:"Post",profile:"Profile",forum_row:"Forum row",cat_head:"Category",topic_row:"Topic row",topic_list_head:"Topic list",board_stats:"Board stats",memberlist_row:"Member list entry",memberlist_head:"Member list",subf_head:"Subforums",redirect_row:"Link forum",crumbs:"Breadcrumb"},i3={a:"link",img:"picture",p:"words",ul:"list",ol:"list",li:"line in a list",button:"button",input:"box to type in",form:"form",nav:"menu",span:"words",strong:"bold words",b:"bold words",em:"words",i:"words",time:"date",table:"table",tr:"table row",td:"table cell",th:"table cell",label:"label",svg:"drawing",details:"drop-down",summary:"drop-down title",select:"menu",h1:"heading",h2:"heading",h3:"heading",h4:"heading",h5:"heading",h6:"heading"},a3=new Set(["span","p","em","i"]);function B0(e){let t=e.split("@")[0];if(t==="zones/wrapper")return"Page zone";if(t.includes("/")){let[s,r]=t.split("/");return r==="wrapper"?l3[s.split(".")[0]]??"Page":F0[r]??"Page"}let n=t.replace(/~\d+$/,""),o=z0.get(n)??gt.scope?.[n]?.kind;return o?en[o]??"Piece":"Piece"}var l3={header:"Header",navigation:"Menu"};function $0(e){let t=(e.text??"").replace(/\s+/g," ").trim(),n=t.length>28?`${t.slice(0,26)}\u2026`:t,o=!n&&a3.has(e.tag)?"shape":i3[e.tag]??"box";return`${B0(e.a)}: ${o}${n?` "${n}"`:""}`}function D0(e){let t=s=>"#"+s.map(r=>Math.max(0,Math.min(255,Math.round(r))).toString(16).padStart(2,"0")).join(""),n=/^color\(srgb ([\d.e-]+) ([\d.e-]+) ([\d.e-]+)(?: \/ ([\d.]+))?\)/.exec(e??"");if(n)return{hex:t([n[1],n[2],n[3]].map(s=>Number(s)*255)),alpha:n[4]===void 0?1:Number(n[4])};let o=/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?/.exec(e??"");return o?{hex:t([o[1],o[2],o[3]].map(Number)),alpha:o[4]===void 0?1:Number(o[4])}:null}var Hd=e=>{let t=D0(e);return t&&t.alpha>0?t.hex:""};function c3(e){if(!Array.isArray(e))return"";let t=e.map(o=>D0(String(o))).filter(o=>!!o&&o.alpha>0);if(!t.length)return"";let n=t[t.length-1].hex;for(let o=t.length-2;o>=0;o--)n=Wn(n,t[o].hex,Math.min(1,t[o].alpha));return n}function L0(e,t){let n=Hd(String(e.fg??"")),o=c3(e.bg);return n&&o&&(t==="light"||t==="dark")?{theme:t,color:n,behind:o}:void 0}function d3(e,t){let n=e[0],o=n.now??{},s=r=>typeof o[r]=="number"&&Number.isFinite(o[r])?o[r]:0;return{address:n.a,name:$0(n),parents:e.slice(1).map(r=>({address:r.a,name:$0(r),seen:L0(r,n.theme)})),seen:L0(n,n.theme),now:{size:s("size"),weight:s("weight"),spacing:s("spacing"),lineHeight:Math.round(s("lineHeight")*20)/20,padX:s("padX"),padY:s("padY"),radius:s("radius"),opacity:s("opacity"),color:Hd(String(o.color??"")),background:Hd(String(o.background??"")),width:s("width"),pic:o.pic===1,words:o.words!==0,guard:o.guard===1,framed:o.framed===1},phone:K.width==="phone",...t?{piece:t}:{}}}var A0=0,p3=0;function u3(e,t){for(let n of["header","navigation"])h3(e,t,n);dr(e,t,"postRow"),dr(e,t,"profile"),dr(e,t,"index"),dr(e,t,"topicList"),dr(e,t,"memberList"),dr(e,t,"boardStats")}function dr(e,t,n){let o=e.parts[n]?.part,s=o?gt.parts[o]:void 0;if(!o||!s?.card||!Ps(o))return;let r=Dn(e.layout?.canvases,o);for(let i of Vt){let a=`${o}/${i}`,l=r.some(m=>So(m,i)),c=l?e.layout?.canvases?.[a]:gt.canvases?.[a];if(!c)continue;let p=Fn(s.card,i),d=Object.entries(s.slots).filter(([,m])=>m.template===p);for(let[m]of d)delete t[`${n}/${m}`];let u=c.pieces.filter(m=>!m.hidden),h=Object.fromEntries(u.map(m=>[m.id,jt(m)]).filter(([,m])=>m!==0)),f=c.cols??(i==="mini"?su:Dt);t[`${n}/${i}`]={component:jn(n,p),takes:[...new Set(d.flatMap(([,m])=>m.kinds).concat(p===s.card?s.openers??[]:[],u.filter(xe).map(m=>m.id)))],template:p,mode:"grid",axis:"row",part:o,cols:f,fine:!0,cells:u.map(m=>({id:m.id,cell:{c:m.frame.x+1,r:m.frame.y+1,w:m.frame.w,h:m.frame.h}})),sizes:Object.fromEntries(Object.keys(en).map(m=>[m,{w:Math.max(1,Math.min(f,O0[m]?.w??(m in Er?6:12))),h:3}])),...Object.keys(h).length?{layers:h}:{},pieceBlocks:Object.fromEntries(u.flatMap(m=>{let w=typeof m.entry=="string"?m.entry:m.entry.kind,b=m.block??d.map(([,v])=>v.blocks[w]).find(Boolean);return b?[[m.id,b]]:[]})),canvas:{...l?{}:{pre:!0},panels:u.filter(xe).map(m=>m.id)}}}}function h3(e,t,n){let o=e.parts[n]?.part;if(!o||!Ri(n,o))return;let s=Qp(o),r=e.layout?.canvases?.[s]??gt.canvases?.[s],i=gt.parts[o];if(!r||!i)return;let a=Object.entries(i.slots).filter(([d,u])=>u.template==="wrapper"&&!/^box-/.test(d)&&!u.list);for(let[d]of a)delete t[`${n}/${d}`];let l=Object.entries(i.slots).filter(([,d])=>d.template==="wrapper"&&d.list),c=r.pieces.filter(d=>!d.hidden&&Dl(d,K.viewer)),p=Object.fromEntries(c.map(d=>[d.id,jt(d)]).filter(([,d])=>d!==0));t[`${n}/main`]={component:jn(n,"wrapper"),takes:[...new Set([...a,...l].flatMap(([,d])=>d.kinds).concat(i.openers??[]))],template:"wrapper",mode:"grid",axis:"row",part:o,cols:r.cols??Dt,fine:!0,cells:c.map(d=>({id:d.id,cell:{c:d.frame.x+1,r:d.frame.y+1,w:d.frame.w,h:d.frame.h}})),sizes:Object.fromEntries(Object.keys(en).map(d=>[d,Yo[d]?{w:Yo[d].w,h:Math.max(1,Math.round(Yo[d].w*Lr/Dt/Yo[d].ratio/8))}:O0[d]??{w:d in Er?6:12,h:1}]).map(([d,u])=>[d,r.cols?{w:Math.max(1,Math.round(u.w*r.cols/Dt)),h:u.h}:u])),...Object.keys(p).length?{layers:p}:{},pieceBlocks:Object.fromEntries(c.flatMap(d=>{let u=typeof d.entry=="string"?d.entry:d.entry.kind,h=d.block??[...a,...l].map(([,f])=>f.blocks[u]).find(Boolean);return h?[[d.id,h]]:[]})),canvas:{...e.layout?.canvases?.[s]?{}:{pre:!0},panels:c.filter(xe).map(d=>d.id)}}}function m3(e,t,n=""){let o=Fd;Fd=null;let s={};for(let[,r]of Ut(e,gt))for(let{section:i,slot:a,def:l,arrangement:c}of r){let p={component:jn(i,l.template),takes:l.kinds,template:l.template,mode:c.grid?"grid":"flow",axis:l.axis,part:e.parts[i]?.part},d=Object.fromEntries(c.pieces.flatMap(h=>{let f=fn(l,h);return f?[[h.id,f]]:[]}));Object.keys(d).length&&(p.pieceBlocks=d),c.lined&&(p.lined=!0),c.grid?.fine&&(p.fine=!0);let u=c.grid||c.lined?c:Ir(c,l);if(u.grid){p.cols=u.grid.cols;let h=u.pieces.filter(w=>!w.hidden);p.cells=h.map(w=>({id:w.id,cell:w.cell}));let f=Object.fromEntries(h.filter(w=>w.layer).map(w=>[w.id,w.layer]));Object.keys(f).length&&(p.layers=f);let m=l.grid?.place??l.layout?.cells??{};p.sizes=Object.fromEntries(Object.entries(m).map(([w,b])=>[w,{w:b.w,h:b.h}]))}s[`${i}/${a}`]=p}return u3(e,s),{gen:t,mode:K.width==="phone"||wl.matches?"pick":"edit",slots:s,scope:b3(),...gt.elements?{elements:f3(n)}:{},page:Yi(e,gt),nav:Qo(e,gt),names:{..._i,...en},selected:K.selectedRef??(K.selected?{address:K.selected.address}:null),scroll:K.scroll,...o?{landed:o}:{}}}function f3(e){let t={};for(let n of e.matchAll(/data-mw-el="([^"]+)"/g)){let o=n[1].replace(/~\d{1,2}@/,"@"),s=gt.elements?.[o];s&&(t[o]=s)}return t}var g3=null;function b3(){return g3??=Object.fromEntries(Object.entries(gt.scope??{}).map(([e,t])=>[e,Za(t)]))}var jd={},yl=null;async function to(){let e=++A0,t=ve("pv-status");t.textContent="Loading\u2026",t.classList.remove("pv-problem");try{let n=_n();Vd();let[o,s,r]=await Promise.all([Ho("base.json"),Ho(`pages/${K.page}.json`),Ho("blocks.json")]),i=Object.values(n.parts).map(w=>w.part),a={};await Promise.all(i.map(async w=>a[w]=await Ho(`parts/${w}.json`)));for(let w of Object.values(a))for(let b of Object.values(w.manifest.slots??{}))for(let[v,g]of Object.entries(b.blocks))g&&z0.set(g,v);if(e!==A0)return;let l={};for(let w of Qe){let b=a[n.parts[w].part];Object.assign(l,eg(Va(b.manifest,n.layout?.page),Ns(n,w),v=>b.blocks[v]?.fields??r[v]?.fields))}tg(n.tokens)||delete l.cover,JSON.stringify(l)!==JSON.stringify(jd)&&(jd=l,yl?.());let c=n.tokens.themes,p=!!c.light,d=!!c.dark;K.theme==="dark"&&!d&&(K.theme="light"),K.theme==="light"&&!p&&(K.theme="dark");for(let w of document.querySelectorAll("[data-theme-pick]")){let b=w.dataset.themePick;w.hidden=b==="dark"?!d:!p}let u=K.extra?n.tokens.themes.extra?.[K.extra-1]:void 0;K.extra&&!u&&(K.extra=null);let h=ig(n,{base:o,page:s,parts:a,blocks:r},K.page,{theme:u?u.base:K.theme,extra:u?K.extra:void 0,markPieces:!0,inspect:!0}).html,f=K.viewer==="member"?n3(h):h.replaceAll("<!--mw:me-->",""),m=++p3;bo.show(Jg(dg(cg(f).html),m3(n,m,f),'"use strict";(()=>{var xn=Object.defineProperty;var yn=(t,e,n)=>e in t?xn(t,e,{enumerable:!0,configurable:!0,writable:!0,value:n}):t[e]=n;var L=(t,e,n)=>yn(t,typeof e!="symbol"?e+"":e,n);var lt=["top","under","left","right","bottom"],ct=["header","navigation","crumbs"],dt=/^box:c([1-9]\\d?)$/;var te=t=>dt.test(t),De=t=>ct.includes(t)||te(t);var ut={top:"the top",under:"under the ad",left:"the left side",right:"the right side",bottom:"the bottom"},wn={header:"The header",navigation:"The menu",crumbs:"The breadcrumb"},ge=t=>te(t)?"Your box":wn[t];function pt(t,e){return te(t)?[...lt]:t==="header"?["top","under","left","right"]:t==="crumbs"?["top","under"]:e==="side"?["left","right"]:["top","under","bottom"]}var Be=["header","navigation","index","postRow","profile","topicList","memberList","boardStats"];var Sn={newTopic:{label:"New Topic",macros:["A_POST"],size:"large"},reply:{label:"Add Reply",macros:["A_REPLY"],size:"large"},poll:{label:"New Poll",macros:["A_POLL"],size:"large"},closed:{label:"Closed",macros:["A_LOCKED_B","A_POLLONLY_B"],size:"large"},fastReply:{label:"Fast Reply",macros:["T_QREPLY"],size:"large"},topicOptions:{label:"Topic Options",macros:["T_OPTS"],size:"large"},addEvent:{label:"Add Event",macros:["CAL_NEWEVENT"],size:"large"},quote:{label:"Quote",macros:["P_QUOTE"],size:"small"},edit:{label:"Edit",macros:["P_EDIT"],size:"small"},delete:{label:"Delete",macros:["P_DELETE"],size:"small"},report:{label:"Report",macros:["P_REPORT"],size:"small"},pm:{label:"PM",macros:["P_MSG"],size:"small"},email:{label:"Email",macros:["P_EMAIL"],size:"small"},website:{label:"Website",macros:["P_WEBSITE"],size:"small"},card:{label:"Card",macros:["ADDRESS_CARD"],size:"small"}},Eo=Object.keys(Sn);var Ge=24;var ne=400,B=8;var U=48,z=B;var be=1280;var ft=/^[\\w.-]+(~\\d{1,2})?(\\/[\\w-]+)?@\\d+(\\.\\d+)*$/;var mt=["plate","namepanel","blocks","head","foot","id"];var ht=4,gt=6,xe=["boardname","tagline","text","link","fact","quicklinks","staff","myname"];var de=U;var bt=["top","c1","c2","c3","bottom","mini"];var We=8;var ze=t=>bt.includes(t);var kn=5,vn="html[data-mw-edge],html[data-mw-edge] *{cursor:col-resize!important}";function An(t){let e=[];for(let n of t.querySelectorAll("[data-mw-canvas]")){let o=/^(\\w+)\\/(c[123])$/.exec(n.getAttribute("data-mw-canvas")??"");if(!o)continue;let r=n.closest("[data-mw-zone-box]")??n;e.push({box:r,zone:o[2],section:o[1],r:r.getBoundingClientRect()})}e.sort((n,o)=>n.r.left-o.r.left);for(let n=1;n<e.length;n++)if(e[n].r.left<e[n-1].r.right-2)return[];return e}function xt(t,e,n){for(let o of t.querySelectorAll("[data-mw-card], [data-mw-canvas-pre][data-mw-canvas$=\'/c1\']")){let r=o.hasAttribute("data-mw-card")?o:o.parentElement;if(!r)continue;let i=An(r);if(i.length<2)continue;let s=i[0].r.left,l=i[i.length-1].r.right-s;for(let a=0;a<i.length-1;a++){let d=i[a],m=i[a+1],h=(d.r.right+m.r.left)/2,g=Math.max(d.r.top,m.r.top),f=Math.max(d.r.bottom,m.r.bottom);if(Math.abs(e-h)<=kn&&n>=g&&n<=f&&l>0)return{left:d,right:m,first:d.r.left,total:l,cols:Math.round((d.r.right-s)/l*de)-Math.round((d.r.left-s)/l*de)}}}return null}function yt(t,e,n){let o=t.defaultView,r=t.createElement("style");r.textContent=vn,t.head.append(r);let i=null,s=!1;o.addEventListener("pointermove",a=>{if(i){let m=i.total/de,h=Math.round((a.clientX-i.left.r.left)/m);i.now=Math.max(We,Math.min(i.span-We,h)),i.line.style.left=`${i.left.r.left+i.now*m-1}px`,a.preventDefault();return}(e()&&a.buttons===0?xt(t,a.clientX,a.clientY):null)?t.documentElement.setAttribute("data-mw-edge",""):t.documentElement.removeAttribute("data-mw-edge")},!0),o.addEventListener("pointerdown",a=>{if(a.button!==0||!e())return;let d=xt(t,a.clientX,a.clientY);if(!d)return;a.preventDefault(),a.stopImmediatePropagation();let m=d.total/de,h=Math.round((d.right.r.right-d.left.r.left)/m),g=t.createElement("mw-edge"),f=Math.min(d.left.r.top,d.right.r.top),y=Math.max(d.left.r.bottom,d.right.r.bottom);g.setAttribute("style",`position:fixed;z-index:2147483646;width:2px;background:#ff2e88;pointer-events:none;top:${f}px;height:${y-f}px;left:${d.left.r.right-1}px`),t.body.append(g),i={...d,span:h,line:g,now:d.cols},a.target?.setPointerCapture?.(a.pointerId)},!0);let l=(a,d)=>{if(!i)return;let m=i;i=null,m.line.remove(),t.documentElement.removeAttribute("data-mw-edge"),a.preventDefault(),a.stopImmediatePropagation(),s=!0,setTimeout(()=>s=!1,0),d&&m.now!==m.cols&&n({t:"colWidth",section:m.left.section,zone:m.left.zone,cols:m.now})};o.addEventListener("pointerup",a=>l(a,!0),!0),o.addEventListener("pointercancel",a=>l(a,!1),!0),o.addEventListener("click",a=>{s&&(s=!1,a.preventDefault(),a.stopImmediatePropagation())},!0)}var Fe="[data-mw-el],[data-mw-piece]";function F(t){let e=t&&/^(\\w+)\\/([\\w-]+)\\/(el:[\\w.\\/~@-]+|[\\w-]+(?:~\\d{1,2})?)$/.exec(t);return e?{section:e[1],slot:e[2],id:e[3]}:null}var Rn=t=>`${t.section}/${t.slot}/${t.id}`;function He(t){return(t&&t.nodeType===1?t:t?.parentElement??null)?.closest?.(Fe)??null}function Z(t){let e=F(t.getAttribute("data-mw-piece"));return e?{piece:e}:{address:t.getAttribute("data-mw-el")}}function oe(t,e){let[n,o]="piece"in e?["data-mw-piece",Rn(e.piece)]:["data-mw-el",e.address];return[...t.querySelectorAll(`[${n}]`)].filter(r=>r.getAttribute(n)===o&&!("address"in e&&r.hasAttribute("data-mw-piece")))}function D(t){let e=t.getBoundingClientRect();if(e.width>0||e.height>0)return{left:e.left,top:e.top,right:e.right,bottom:e.bottom};let n=null;for(let o of t.children){let r=D(o);r&&(n=n?{left:Math.min(n.left,r.left),top:Math.min(n.top,r.top),right:Math.max(n.right,r.right),bottom:Math.max(n.bottom,r.bottom)}:r)}return n}function ue(t,e){return e.find(n=>{let o=D(n);return o&&o.bottom>0&&o.top<t.innerHeight})??e[0]??null}function q(t){return t.parentElement?.closest(Fe)??null}var ye=t=>t.hasAttribute("data-mw-lock");function wt(t,e){let n=t.defaultView,o=i=>{let s=oe(t,i),l=e();if(l){let a=s.find(d=>d===l||d.contains(l)||l.contains(d));if(a)return a}return ue(n,s)},r=i=>{let s=i??t.body;return s?[...s.querySelectorAll(Fe)].filter(l=>q(l)===i&&D(l)).map(Z):[]};return{parent:i=>{let s=o(i),l=s&&q(s);return l?Z(l):null},children:i=>r(i?o(i):null),exists:i=>{let s=o(i);return!!s&&!!D(s)},locked:i=>{let s=o(i);return!s||ye(s)}}}var St=10;function Q(t){let e=t?.getAttribute("data-mw-container");return e&&De(e)?e:null}function Et(t){let e=t.getElementById("innerwrapper"),n=e&&D(e);if(!n)return null;let o=l=>t.querySelector(`mw-mark[data-k="${l}"]`)?.getBoundingClientRect().top,r=o("ad")??n.top,i=o("adend")??r,s=t.defaultView;return{board:n,ad:r,adEnd:i,view:{w:s.innerWidth,h:s.innerHeight}}}function Cn(t,e,n){let o=t.board;return e<o.left?"left":e>o.right?"right":n>o.bottom?"bottom":n<t.ad?"top":n<o.top?"under":null}function Tn(t,e){let n=t.board;switch(e){case"top":return{left:n.left,right:n.right,top:Math.max(0,t.ad-40),bottom:t.ad};case"under":return{left:n.left,right:n.right,top:t.adEnd,bottom:Math.max(t.adEnd+4,n.top)};case"bottom":return{left:n.left,right:n.right,top:n.bottom,bottom:n.bottom+40};case"left":return{left:Math.max(0,n.left-160),right:n.left,top:n.top,bottom:n.bottom};case"right":return{left:n.right,right:Math.min(t.view.w,n.right+160),top:n.top,bottom:n.bottom}}}var Xe=(t,e)=>t.querySelector(`[data-mw-container="${e}"]`);function At(t,e,n,o){if(!Et(t))return null;let r=Object.keys(n.regions).find(i=>n.regions[i].includes(e));return{kind:"page",track:(i,s)=>{let l=Et(t),a=l&&Cn(l,i,s);if(!l||!a)return{fb:{target:null,spots:[]},edit:null};let d=Tn(l,a);if(!pt(e,o).includes(a))return{fb:{target:null,spots:[],refused:{...d,reason:`${ge(e)} can\'t go in ${ut[a]}`}},edit:null};let m=n.regions[a].filter(k=>k!==e).map(k=>({o:k,b:Xe(t,k)&&D(Xe(t,k))})),h=m.filter(k=>!!k.b),g=h.filter(k=>(k.b.top+k.b.bottom)/2<s).length,f=h[g]?.b,y=h[h.length-1]?.b,w=f?f.top:y?y.bottom:(d.top+d.bottom)/2,v=f??y??d,T={left:v.left,right:v.right,top:w-2,bottom:w+2},R=r===a&&h.length===m.length&&g===n.regions[a].indexOf(e);return{fb:{target:null,spots:[],bar:T},edit:R?null:{t:"region",container:e,region:a,index:g}}}}}function _n(t,e,n,o,r){let i=a=>Math.round(a/St)*St,s={...r??{}};if(t==="s")return s.minHeight=Math.max(0,Math.min(800,i(o-e.top))),s.minHeight||delete s.minHeight,s;let l=t==="e"?n-e.left:e.right-n;return s.width={px:Math.max(200,Math.min(2e3,i(l)))},s}function Rt(t,e,n,o){let r=Xe(t,e),i=r&&D(r);if(!i)return null;let s=o.sizes?.[e];return{kind:"page",track:(l,a)=>{let d=_n(n,i,l,a,s),m=n==="s"?{...i,bottom:i.top+Math.max(d.minHeight??0,4)}:n==="e"?{...i,right:i.left+d.width.px}:{...i,left:i.right-d.width.px},h=n==="s"?`${d.minHeight??0} px tall`:`${d.width.px} px wide`;return{fb:{target:null,spots:[],box:m,label:h},edit:{t:"size",container:e,size:d}}}}}function Ct(t,e,n){let o={...t.sizes?.[e]??{}};return n==="full"?o.width==="full"?delete o.width:o.width="full":o.align===n?delete o.align:o.align=n,{t:"size",container:e,size:Object.keys(o).length?o:null}}var Tt=/^[a-z][a-z0-9-]{0,31}$/,we=/^c\\d+$/;var _t=/^([a-z][a-z0-9-]{0,31})~([2-9]|1[0-9])$/;var Lt=/^[\\w.-]+(?:\\/[\\w-]+)?(?:~\\d{1,2})?@\\d{1,3}(?:\\.\\d{1,3}){0,15}$/,Pt=t=>t.startsWith("el:")&&Lt.test(t.slice(3));var Ot=t=>t==="post_row"||t==="mini_profile"?["post_row","mini_profile"]:[t];var Ee=class extends Error{},ie=()=>{throw new Ee},Me=t=>t&&typeof t=="object"&&!Array.isArray(t)?t:ie();var $t=t=>typeof t=="number"&&Number.isFinite(t)?t:ie(),On=t=>typeof t=="boolean"?t:ie(),re=(t,e,n)=>typeof t=="string"&&t.length<=e&&(!n||n.test(t))?t:ie(),Se=(t,e)=>e.includes(t)?t:ie();function $n(t){let e=Me(t);return{section:Se(e.section,Be),slot:re(e.slot,40,/^[\\w-]+$/)}}function It(t){let e=Me(t),n=re(e.id,200);return!Tt.test(n)&&!we.test(n)&&!_t.test(n)&&!Pt(n)&&ie(),{...$n(e),id:n}}function In(t){let e=Me(t);return e.piece!==void 0?{piece:It(e.piece)}:{address:re(e.address,200,ft)}}var xr=Math.max(Ge,U);function Nt(t,e){try{let n=Me(t);if(n.gen!==e)return null;switch(n.t){case"armAdd":{let o={t:"armAdd",gen:e,kind:re(n.kind,40,/^[\\w-]+$/),own:On(n.own)};return n.piece!==void 0&&(o.piece=It(n.piece)),n.block!==void 0&&(o.block=re(n.block,64,/^[\\w-]+$/)),o}case"pointer":return{t:"pointer",gen:e,phase:Se(n.phase,["move","up","cancel"]),x:$t(n.x),y:$t(n.y)};case"find":return{t:"find",gen:e,hex:re(n.hex,7,/^#[0-9a-fA-F]{6}$/),kind:Se(n.kind,["text","fill","line"])};case"select":return{t:"select",gen:e,ref:n.ref===null?null:In(n.ref)};case"step":return{t:"step",gen:e,key:Se(n.key,["Escape"])};default:return null}}catch(n){if(n instanceof Ee)return null;throw n}}var Nn={wrapper:"details for the whole page",cat_head:"category details",subf_head:"subforum details",forum_row:"forum details",redirect_row:"redirect forum details",topic_list_head:"topic list details",topic_row:"topic details",post_row:"post details",mini_profile:"the poster\'s details",profile:"profile details",memberlist_head:"member list details",memberlist_row:"member details",board_stats:"board stats"},Dn=["wrapper","profile","memberlist_row","mini_profile","post_row"],W="Can\'t go here.";function Ke(t,e){if(t.fields&&!Dn.includes(e))return`${W} Profile fields only show in posts, profiles, the member list and the page frame.`;if(t.frame)return`${W} This piece only works in the page frame.`;let n=t.fits.find(r=>r!==e)??t.fits[0],o=n?Nn[n]:void 0;return o?`${W} This piece shows ${o}.`:`${W} This spot does not take this piece.`}var ke=12,se=24,Gt=48,Bn={w:4,h:1},Ye=(t,e)=>t.section===e.section&&t.slot===e.slot,ve=t=>(t.right-t.left)*(t.bottom-t.top),Wt=(t,e)=>t.left>=e.left-1&&t.right<=e.right+1&&t.top>=e.top-1&&t.bottom<=e.bottom+1;function Gn(t){let e={left:t.left-ke,top:t.top-ke,right:t.right+ke,bottom:t.bottom+ke};if(e.bottom-e.top<se){let n=(e.top+e.bottom)/2;e.top=n-se/2,e.bottom=n+se/2}if(e.right-e.left<se){let n=(e.left+e.right)/2;e.left=n-se/2,e.right=n+se/2}return e}var zt=(t,e,n)=>{let o=!!n?.piece&&Ye(n.piece,t.slot),r=Gn(o||!t.base?t.rect:t.base);return e.x>=r.left&&e.x<=r.right&&e.y>=r.top&&e.y<=r.bottom};function pe(t,e,n){let o=e.el;if(o){if(!t.template)return`${W} This spot does not take this piece.`;if(!o.fits.includes(t.template))return Ke({fits:o.fits},t.template);if(o.from&&!Ot(o.from).includes(t.template))return`${W} It stays with the rest of its template.`;let i=`${t.part}/${t.slot.slot}`;return o.inner?.includes(i)?`${W} That spot is inside it.`:o.stay&&!o.stay.includes(i)?`${W} The skin\'s script looks for it where it is.`:null}if(t.takes.includes(e.kind))return null;if(!e.block)return`${W} This spot does not take this piece.`;let r=n?.[e.block];return!r||!t.template?`${W} This spot does not take this piece.`:r.fits.includes(t.template)?null:Ke(r,t.template)}function Wn(t,e,n,o){return!(!zt(t,e,n)||pe(t,n,o)||n.self?.some(r=>Wt(t.rect,r)))}function Ft(t,e,n,o){let r=t.filter(i=>zt(i,e,n)&&!n.self?.some(s=>Wt(i.rect,s))).map(i=>({at:i,reason:pe(i,n,o)})).filter(i=>!!i.reason);return r.sort((i,s)=>s.at.depth-i.at.depth||ve(i.at.rect)-ve(s.at.rect)),r[0]??null}function Ht(t,e,n,o){let r=t.filter(a=>Wn(a,e,n,o));if(!r.length)return null;r.sort((a,d)=>d.depth-a.depth||ve(a.rect)-ve(d.rect));let i=a=>e.x>=a.left&&e.x<=a.right&&e.y>=a.top&&e.y<=a.bottom,s=r[0];if(s.empty){let a=s,d=h=>h.left>a.rect.left+2&&h.top<=a.rect.top+2&&h.bottom>a.rect.top,m=r.find(h=>!h.empty&&h.depth>=a.depth&&i(h.base??h.rect)&&d(h.base??h.rect));m&&(s=m)}if(!s.empty&&!i(s.base??s.rect)&&t.some(a=>a!==s&&a.depth>=s.depth&&i(a.rect)&&pe(a,n,o)))return null;let l=s.mode==="grid"||s.xs?Xn(s,e,n):Fn(s,e,n);return l.kind==="cell"&&s.fine&&(l.fine=s.fine),{target:l,at:s}}function zn(t,e,n){return n==="column"?(t.top+t.bottom)/2<e.y:e.y>t.bottom?!0:e.y<t.top?!1:(t.left+t.right)/2<e.x}function Fn(t,e,n){let o=n.piece&&Ye(n.piece,t.slot)?n.piece.id:void 0,r=t.pieces.filter(i=>i.id!==o&&zn(i.rect,e,t.axis)).length;return{kind:"insert",slot:t.slot,index:r}}function Dt(t,e){let n=0,o=1/0;return t.forEach(([r,i],s)=>{let l=e<r?r-e:e>i?e-i:0;l<o&&(o=l,n=s)}),n+1}function Bt(t,e){let n=0;return t.forEach(([o],r)=>{Math.abs(o-e)<Math.abs(t[n][0]-e)&&(n=r)}),n+1}var Hn=(t,e)=>t.c<e.c+e.w&&e.c<t.c+t.w&&t.r<e.r+e.h&&e.r<t.r+t.h;function Ve(t,e,n){return(t.cells??[]).filter(o=>o.id!==n&&Hn(o.cell,e)).map(o=>o.id)}function Xn(t,e,n){let o=t.xs??[[t.rect.left,t.rect.right]],r=t.ys??[[t.rect.top,t.rect.bottom]],i=o.length,s=r.length,l=!!n.piece&&Ye(n.piece,t.slot),a=l?n.piece.id:void 0,d=n.self?.[0]?n.self[0].bottom-n.self[0].top:40,m=!l&&!!n.piece&&!!n.self?.[0]&&n.piece.section===t.slot.section&&ze(n.piece.slot)&&ze(t.slot.slot),h=o[0]?o[0][1]-o[0][0]:0,g=m&&h>0?{w:Math.max(1,Math.ceil((n.self[0].right-n.self[0].left-1)/h)),h:1}:null,f=l&&n.size?n.size:g??t.sizes?.[n.kind]??Bn,y=t.fineRows&&!l?{w:f.w,h:Math.max(1,Math.round(d/B))}:f,w=Math.max(1,Math.min(i,y.w)),v=Math.max(1,Math.min(s,y.h)),T=(O,N)=>l&&n.grab?n.grab:[Math.floor((O-1)/2),Math.floor((N-1)/2)],R=Dt(o,e.x),k=Dt(r,e.y),A=l?n.corner:void 0,$=(O,N)=>A?{c:Math.max(1,Math.min(i-O+1,Bt(o,A.x))),w:O,r:Math.max(1,Math.min(s-N+1,Bt(r,A.y))),h:N}:{c:Math.max(1,Math.min(i-O+1,R-Math.min(T(O,N)[0],O-1))),w:O,r:Math.max(1,Math.min(s-N+1,k-Math.min(T(O,N)[1],N-1))),h:N},I=$(w,v);if(!l&&!Ve(t,{c:R,w:1,r:k,h:1}).length){for(;w>1&&Ve(t,I=$(w,v)).length;)w--;for(;!t.fineRows&&v>1&&Ve(t,I=$(w,v)).length;)v--;I=$(w,v)}return{kind:"cell",slot:t.slot,cell:I}}var Kn=4;function fe(t,e){let n=0,o=1/0;return t.forEach(([r,i],s)=>{let l=e<r?r-e:e>i?e-i:0;l<o&&(o=l,n=s)}),n+1}function me(t,e,n){let o=t[Math.min(t.length,n.c)-1],r=t[Math.min(t.length,n.c+n.w-1)-1],i=e[Math.min(e.length,n.r)-1],s=e[Math.min(e.length,n.r+n.h-1)-1];return{left:o[0],top:i[0],right:r[1],bottom:s[1]}}var Xt=(t,e)=>t.section===e.section&&t.slot===e.slot;function Vn(t,e,n,o,r,i){let s=t.filter(y=>y.empty&&!pe(y,o,r)).map(y=>({...y.rect,key:`${y.slot.section}/${y.slot.slot}`}));if(!n||!e){let y=i?Ft(t,i,o,r):null;return{target:null,spots:s,...y?{refused:{...y.at.rect,reason:y.reason}}:{}}}if(n.kind==="cell"){let y=e.xs??[[e.rect.left,e.rect.right]],w=e.ys??[[e.rect.top,e.rect.bottom]],v={target:n,spots:s,box:me(y,w,n.cell)},T=o.piece&&Xt(o.piece,e.slot)?o.piece.id:void 0,R=e.cells?.length?e.cells.filter(A=>A.id!==T).map(A=>me(y,w,A.cell)):e.pieces.filter(A=>A.id!==T).map(A=>A.rect),k=Yn(v.box,e.rect,R);k.length&&(v.guides=k);{let A=w[0][0],$=w[Math.max(0,w.length-1-(e.spare??2))][1];v.grid=y.map(([I,O])=>({left:I,right:O,top:A,bottom:Math.max($,A+24)}))}return v}let l=o.piece&&Xt(o.piece,e.slot)?o.piece.id:void 0,a=e.pieces.filter(y=>y.id!==l);if(!a.length)return{target:n,spots:s,box:e.rect};let d=3,m=a[n.index],h=a[n.index-1];if(e.axis==="column"){let y=m?m.rect.top-d:h.rect.bottom+d,w=(m??h).rect;return{target:n,spots:s,bar:{left:w.left,right:w.right,top:y-2,bottom:y+2}}}let g=(m??h).rect,f=m?g.left-d:g.right+d;return{target:n,spots:s,bar:{left:f-2,right:f+2,top:g.top,bottom:g.bottom}}}var je=2;function Yn(t,e,n){let o=[],r=d=>[d.left,(d.left+d.right)/2,d.right],i=d=>[d.top,(d.top+d.bottom)/2,d.bottom],s=new Set,l=d=>{let m=`${Math.round(d.left)},${Math.round(d.top)},${Math.round(d.right)},${Math.round(d.bottom)}`;s.has(m)||(s.add(m),o.push(d))};for(let d of n){for(let m of r(t))for(let h of r(d))Math.abs(m-h)<=je&&l({left:h-.5,right:h+.5,top:Math.min(t.top,d.top),bottom:Math.max(t.bottom,d.bottom)});for(let m of i(t))for(let h of i(d))Math.abs(m-h)<=je&&l({top:h-.5,bottom:h+.5,left:Math.min(t.left,d.left),right:Math.max(t.right,d.right)})}let a=(e.left+e.right)/2;return Math.abs((t.left+t.right)/2-a)<=je&&l({left:a-.5,right:a+.5,top:e.top,bottom:e.bottom}),o}function jn(t,e,n,o,r,i){let{c:s,r:l}=t,a=t.c+t.w-1,d=t.r+t.h-1;return e.includes("e")&&(a=Math.max(s,Math.min(r,n))),e.includes("w")&&(s=Math.min(a,Math.max(1,n))),e.includes("s")&&(d=Math.max(l,Math.min(i,o))),e.includes("n")&&(l=Math.min(d,Math.max(1,o))),{...t,c:s,r:l,w:a-s+1,h:d-l+1}}function Un(t,e,n,o,r){let i=t.c,s=t.c+t.w-1,l=t.r,a=t.r+t.h-1;return o&&s-i+1<o&&(e.includes("w")?i=Math.max(1,s-o+1):s=Math.min(n,i+o-1)),r&&(i=Math.min(i,r.c),l=Math.min(l,r.r),s=Math.max(s,r.c+r.w-1),a=Math.max(a,r.r+r.h-1)),{...t,c:i,r:l,w:s-i+1,h:a-l+1}}var Ae=class{constructor(e){L(this,"host",e);L(this,"state","idle");L(this,"pointer",-1);L(this,"from",{x:0,y:0});L(this,"grab",null);L(this,"scene",[]);L(this,"now",null);L(this,"pageEdit",null)}press(e,n,o,r,i=!1){return this.state!=="idle"?!1:(this.pointer=e,this.from={x:n,y:o},this.grab=r,this.state="pressed",i&&this.begin(n,o),!0)}move(e,n,o){if(!(this.state==="idle"||e!==this.pointer)){if(this.state==="pressed"){if(Math.hypot(n-this.from.x,o-this.from.y)<Kn)return;this.begin(n,o);return}this.track(n,o)}}release(e,n,o){if(this.state==="idle"||e!==this.pointer)return;let r=this.state==="dragging";r&&this.track(n,o);let i=this.now,s=this.grab,l=this.pageEdit;if(this.end(r&&s.kind==="move"&&!!i?.target),!(!r||!i)){if(s.kind==="page"){l&&this.host.send({t:"page",edit:l});return}if(s.kind==="resize"){let a=i.size;a&&(a.c!==s.cell.c||a.r!==s.cell.r||a.w!==s.cell.w||a.h!==s.cell.h)&&this.host.send({t:"resize",piece:s.piece,c:a.c,r:a.r,w:a.w,h:a.h,...s.fine?{fine:s.fine}:{}});return}i.target&&(s.kind==="move"?this.host.send(s.el||!s.piece?{t:"dropEl",el:s.el,target:i.target}:{t:"drop",piece:s.piece,target:i.target}):this.host.send({t:"add",target:i.target}))}}cancel(){this.state!=="idle"&&this.end()}rescan(){this.state==="dragging"&&(this.scene=this.host.scene())}listen(e){e.addEventListener("pointermove",n=>this.move(n.pointerId,n.clientX,n.clientY),!0),e.addEventListener("pointerup",n=>this.release(n.pointerId,n.clientX,n.clientY),!0),e.addEventListener("pointercancel",n=>{n.pointerId===this.pointer&&this.cancel()},!0),e.addEventListener("keydown",n=>{n.key==="Escape"&&this.state!=="idle"&&(n.preventDefault(),n.stopImmediatePropagation(),this.cancel())},!0),e.addEventListener("blur",()=>this.cancel()),e.addEventListener("scroll",()=>this.rescan(),!0)}lost(e){e===this.pointer&&this.cancel()}begin(e,n){this.state="dragging";let o=this.grab;o.kind==="move"&&o.node&&this.host.follow?.(o.node,e-this.from.x,n-this.from.y),this.scene=this.host.scene(),this.track(e,n)}track(e,n){let o=this.grab;if(o.kind==="page"){let r=o.track(e,n);this.now=r.fb,this.pageEdit=r.edit}else if(o.kind==="resize"){let r=Un(jn(o.cell,o.edge,fe(o.xs,e),fe(o.ys,n),o.xs.length,o.ys.length),o.edge,o.xs.length,o.least,o.hold);this.now={target:null,spots:[],box:me(o.xs,o.ys,r),size:r}}else{if(o.kind==="move"&&o.node){this.host.follow?.(o.node,e-this.from.x,n-this.from.y);let a=o.info.cells??o.info.self?.[0];a&&(o.info.corner={x:a.left+e-this.from.x,y:a.top+n-this.from.y})}let r=o.kind==="move"&&o.node?o.info.self?.[0]:void 0,i=r?{x:(r.left+r.right)/2+e-this.from.x,y:(r.top+r.bottom)/2+n-this.from.y}:{x:e,y:n},s=this.host.scope?.(),l=Ht(this.scene,i,o.info,s);this.now=Vn(this.scene,l?.at??null,l?.target??null,o.info,s,i)}this.host.draw(this.now)}end(e=!1){this.host.unfollow?.(e),this.state="idle",this.pointer=-1,this.grab=null,this.now=null,this.pageEdit=null,this.scene=[],this.host.draw(null)}};var Zn="@keyframes mwpvhl{0%,100%{outline-color:rgba(255,46,136,.95)}50%{outline-color:rgba(255,46,136,.25)}}[data-mw-found]{outline:3px solid #ff2e88!important;outline-offset:2px!important;animation:mwpvhl .7s ease-in-out 4}";function Kt(t,e,n){let o=t.defaultView;if(!t.querySelector("style[data-mw-find]")){let a=t.createElement("style");a.setAttribute("data-mw-find",""),a.textContent=Zn,t.head.appendChild(a)}for(let a of t.querySelectorAll("[data-mw-found]"))a.removeAttribute("data-mw-found");let r=parseInt(e.slice(1),16),i=`rgb(${r>>16&255}, ${r>>8&255}, ${r&255})`,s=[],l=t.body.getElementsByTagName("*");for(let a=0;a<l.length&&s.length<60;a++){let d=l[a],m=o.getComputedStyle(d);if(m.display==="none"||m.visibility==="hidden")continue;let h=d.getBoundingClientRect();if(h.width<2||h.height<2)continue;let g=!1;n==="text"?g=m.color===i&&[...d.childNodes].some(f=>f.nodeType===3&&!!f.textContent?.trim()):n==="line"?g=["Top","Right","Bottom","Left"].some(f=>parseFloat(m.getPropertyValue(`border-${f.toLowerCase()}-width`))>0&&m.getPropertyValue(`border-${f.toLowerCase()}-color`)===i):g=m.backgroundColor===i&&!s.some(f=>f.contains(d)),g&&s.push(d)}for(let a of s)a.setAttribute("data-mw-found","");return s[0]?.scrollIntoView({block:"center",behavior:"smooth"}),setTimeout(()=>s.forEach(a=>a.removeAttribute("data-mw-found")),3e3),s.length}function Vt(t,e=400){let n=t.ownerDocument,o=n.createTreeWalker(t,4),r=n.createRange(),i=0,s=0;for(let l=o.nextNode();l&&s<e;l=o.nextNode()){let a=l.textContent??"";for(let d of a.matchAll(/\\S+/g)){if(++s>e)break;r.setStart(l,d.index),r.setEnd(l,d.index+d[0].length);let m=0;for(let h of r.getClientRects())m+=h.width;i=Math.max(i,m)}}return i}function Yt(t,e,n){let o=[];for(let r of t.querySelectorAll(`[data-mw-piece^="${e}/"]`)){if(!n.includes(r.getAttribute("data-mw-kind")??""))continue;let i=r.getBoundingClientRect();if(!i.height)continue;let s=r.ownerDocument.createRange();s.selectNodeContents(r);let l=[...s.getClientRects()].reduce((h,g)=>g.height>0?Math.max(h,g.bottom):h,i.bottom),a=Math.ceil((l-i.top-ht)/z),d=/span\\s+(\\d+)/.exec(r.ownerDocument.defaultView.getComputedStyle(r).gridRowEnd),m=d?Number(d[1]):Math.round(i.height/z);a>m&&o.push({id:r.getAttribute("data-mw-piece").slice(e.length+1),h:a})}return o}function jt(t){let e=null,n=[],o={dx:0,dy:0},r,i=a=>n.push({el:a,style:a.getAttribute("style")}),s=()=>{for(let a of n.reverse())a.style===null?a.el.removeAttribute("style"):a.el.setAttribute("style",a.style);n=[],e=null},l=()=>{e&&e.style.setProperty("translate",`${o.dx}px ${o.dy}px`,"important")};return{follow(a,d,m){if(e!==a){clearTimeout(r),s(),e=a,i(a);let h=t.defaultView;for(let f=a.parentElement;f&&f!==t.body&&f!==t.documentElement;f=f.parentElement){let y=h.getComputedStyle(f);(y.overflow!=="visible"||y.overflowX!=="visible"||y.overflowY!=="visible"||y.contain.includes("paint"))&&(i(f),f.style.setProperty("overflow","visible","important"),f.style.setProperty("contain","none","important"))}let g=a.style;h.getComputedStyle(a).position==="static"&&g.setProperty("position","relative","important"),g.setProperty("z-index","2147483000","important"),g.setProperty("pointer-events","none","important"),g.setProperty("opacity","0.88","important"),g.setProperty("box-shadow","0 12px 32px rgba(0,0,0,.35)","important"),g.setProperty("cursor","grabbing","important"),g.setProperty("transition","none","important")}o={dx:d,dy:m},l()},end(a){clearTimeout(r),e&&(a?r=setTimeout(s,1500):s())},without(a){if(!e)return a();e.style.removeProperty("translate");try{return a()}finally{l()}}}}var Ut="This link works on your real board. The preview shows five sample pages: Index, Forum, Topic, Profile and Member list.";function qn(t){let e;try{e=new URL(t,"https://board.example/")}catch{return null}if(!(e.pathname.endsWith("index.php")||e.pathname.endsWith("/")))return null;let n=e.searchParams,o=n.get("act");return n.get("showforum")?"forum":n.get("showtopic")?"topic":n.get("showuser")?"profile":o==="Members"?"members":!o||o==="idx"?"index":null}function Zt(t,e,n){t.addEventListener("click",o=>{let r=o.target?.closest?.("a[href]");if(!r)return;let i=(r.getAttribute("href")??"").trim(),s=i.toLowerCase();if(!s||s.startsWith("#")||s.startsWith("javascript:"))return;o.preventDefault();let l=qn(i);l?e(l):n(Ut,o.clientY)},!0),t.addEventListener("submit",o=>{o.preventDefault(),n(Ut,o.target.getBoundingClientRect().bottom)},!0)}var Y="#c2185b",Qn=`\n:host{all:initial}\n*{box-sizing:border-box}\n#tools,#fb{position:fixed;inset:0;pointer-events:none}\nbutton{all:initial;position:fixed;display:none;align-items:center;justify-content:center;pointer-events:auto;touch-action:none;\n  min-width:24px;height:24px;padding:0 6px;border-radius:6px;background:${Y};color:#fff;font:600 12px/1 system-ui,sans-serif;\n  box-shadow:0 2px 6px rgba(0,0,0,.35);cursor:grab;white-space:nowrap;user-select:none;-webkit-user-select:none}\nbutton:focus-visible{outline:2px solid #fff;outline-offset:1px}\n#sel{position:fixed;display:none;border:2px solid ${Y};border-radius:2px}\n#ghosts>div{position:fixed;border:1px dashed rgba(194,24,91,.55);border-radius:2px}\n#tb{position:fixed;display:none;gap:3px;align-items:center;pointer-events:auto;padding:2px;border-radius:8px;background:#fff;box-shadow:0 2px 8px rgba(0,0,0,.35)}\n#tb button{position:static;display:flex;min-width:28px;height:28px}\n#tb button[hidden]{display:none}\n#tb button:disabled{opacity:.45;cursor:default}\n#trash{background:#b71c1c;cursor:pointer}\n#move{cursor:grab}\n#name,#parent,#settings{cursor:pointer}\n#tbnote{display:none;padding:0 6px;color:#333;font:12px/1 system-ui,sans-serif;white-space:nowrap}\n#menu{position:fixed;display:none;flex-direction:column;gap:2px;padding:4px;border-radius:8px;background:#fff;pointer-events:auto;box-shadow:0 2px 8px rgba(0,0,0,.35)}\n#menu button{position:static;display:flex;justify-content:flex-start;height:28px;cursor:pointer}\n.h{min-width:0;width:24px;height:24px;padding:0;background:transparent;box-shadow:none;border-radius:0}\n.h::after{content:"";width:10px;height:10px;background:#fff;border:2px solid ${Y};border-radius:2px}\n@media (pointer:coarse){#tb button,#menu button{min-width:44px;height:44px}.h{width:44px;height:44px}}\n#tag{position:fixed;display:none;padding:2px 8px;border-radius:6px;background:${Y};color:#fff;font:600 12px/1.5 system-ui,sans-serif;white-space:nowrap;box-shadow:0 2px 6px rgba(0,0,0,.3)}\n#bar{position:fixed;display:none;background:${Y};border-radius:2px;box-shadow:0 0 0 1px #fff}\n#box{position:fixed;display:none;border:2px solid ${Y};background:rgba(194,24,91,.14);border-radius:4px}\n#grid>div{position:fixed;border-left:1px dashed rgba(194,24,91,.35);border-right:1px dashed rgba(194,24,91,.35);background:rgba(194,24,91,.04)}\n#grid>div.guide{border:0;background:#0a84c6;box-shadow:0 0 0 .5px #fff}\n#note{position:fixed;display:none;left:50%;transform:translateX(-50%);max-width:min(92vw,420px);padding:12px 16px;border-radius:8px;background:#1f2a2e;color:#fff;font:15px/1.45 system-ui,sans-serif;box-shadow:0 6px 24px rgba(0,0,0,.3)}\n#spots>div{position:fixed;border:2px dashed rgba(194,24,91,.7);border-radius:4px;background:rgba(194,24,91,.06)}\n#box span{position:absolute;left:0;top:-26px;padding:2px 8px;border-radius:6px;background:${Y};color:#fff;font:600 12px/1.5 system-ui,sans-serif;white-space:nowrap}\n#refused{position:fixed;display:none;border:2px solid #b71c1c;background:rgba(183,28,28,.08);border-radius:4px}\n#refused span{position:absolute;left:0;top:-26px;max-width:320px;padding:2px 8px;border-radius:6px;background:#b71c1c;color:#fff;font:600 12px/1.5 system-ui,sans-serif;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n`,Re=["n","ne","e","se","s","sw","w","nw"];function V(t,e){t.style.display="block",t.style.left=`${e.left}px`,t.style.top=`${e.top}px`,t.style.width=`${Math.max(0,e.right-e.left)}px`,t.style.height=`${Math.max(0,e.bottom-e.top)}px`}var Ce=class{constructor(e){L(this,"host");L(this,"root");L(this,"tools");L(this,"tag");L(this,"sel");L(this,"ghosts");L(this,"tbnote");L(this,"view",null);L(this,"bar");L(this,"box");L(this,"grid");L(this,"spots");L(this,"boxWords");L(this,"refused");L(this,"refusedWords");L(this,"noteEl");L(this,"noteTimer");this.host=e.createElement("mw-overlay"),this.host.setAttribute("aria-hidden","true"),this.host.style.cssText="all:initial;position:fixed;inset:0;z-index:2147483646;pointer-events:none;display:block",this.root=this.host.attachShadow({mode:"open"});let n=e.createElement("style");n.textContent=Qn;let o=(a,d,m,h="")=>{let g=e.createElement(a);return g.id=d,h&&(g.textContent=h),m.appendChild(g),g};this.root.appendChild(n);let r=o("div","fb",this.root);this.spots=o("div","spots",r),this.grid=o("div","grid",r),this.box=o("div","box",r),this.boxWords=o("span","boxwords",this.box),this.bar=o("div","bar",r),this.refused=o("div","refused",r),this.refusedWords=o("span","refusedwords",this.refused);let i=o("div","tools",this.root);this.ghosts=o("div","ghosts",i),this.sel=o("div","sel",i);let s={};for(let a of Re){let d=o("button",`h-${a}`,i);d.className="h",d.dataset.edge=a,d.title="Drag to resize",d.style.cursor=`${a}-resize`,s[a]=d}let l=o("div","tb",i);l.setAttribute("role","toolbar"),this.tools={bar:l,move:o("button","move",l,"\\u283F"),name:o("button","name",l),parent:o("button","parent",l,"\\u2934"),settings:o("button","settings",l,"\\u2699"),forward:o("button","forward",l),backward:o("button","backward",l),copy:o("button","copy",l,"\\u29C9"),full:o("button","full",l,"\\u2194"),alStart:o("button","al-start",l,"\\u21E4"),alCenter:o("button","al-center",l,"\\u21B9"),alEnd:o("button","al-end",l,"\\u21E5"),addBox:o("button","add-box",l,"\\uFF0B\\u25A2"),trash:o("button","trash",l,"\\u{1F5D1}"),menu:o("div","menu",i),handles:s},this.tbnote=o("span","tbnote",l),this.tools.move.title="Drag to move",this.tools.name.title="The boxes around it",this.tools.parent.title="Select the box around it",this.tools.settings.title="Its settings",this.tools.trash.title="Take it out",this.tools.forward.title="Bring forward",this.tools.backward.title="Send back",this.tools.forward.append(qt(e,"forward")),this.tools.backward.append(qt(e,"backward")),this.tools.copy.title="Copy (Ctrl+D)",this.tools.full.title="Full width",this.tools.alStart.title="Line up on the left",this.tools.alCenter.title="Center it",this.tools.alEnd.title="Line up on the right",this.tools.addBox.title="Add a box after it",this.tag=o("div","tag",this.root),this.noteEl=o("div","note",this.root),this.noteEl.setAttribute("role","status"),e.documentElement.appendChild(this.host)}showSelection(e,n=this.view){let{bar:o,menu:r,handles:i,move:s,trash:l}=this.tools;this.view=e?n:null,this.ghosts.replaceChildren();for(let k of Object.values(i))k.style.display="none";if(!e||!n){this.sel.style.display="none",delete this.sel.dataset.ref,o.style.display="none",r.style.display="none";return}let a=this.host.ownerDocument,d=a.defaultView;this.sel.dataset.ref=n.ref,V(this.sel,{left:e.left-2,top:e.top-2,right:e.right+2,bottom:e.bottom+2});for(let k of n.others){let A=a.createElement("div");V(A,k),this.ghosts.appendChild(A)}this.tools.name.textContent=n.name,this.tools.parent.disabled=!n.chain.length,s.hidden=!n.move,l.hidden=!n.remove,this.tools.forward.hidden=this.tools.backward.hidden=!n.layers;let{forward:m,backward:h}=this.tools;m.disabled=!!n.stack&&!n.stack.up,h.disabled=!!n.stack&&!n.stack.down,m.title=m.disabled?"Bring forward: nothing it overlaps is in front of it":"Bring forward",h.title=h.disabled?"Send back: nothing it overlaps is behind it":"Send back",this.tools.copy.hidden=!n.copy;for(let k of[this.tools.full,this.tools.alStart,this.tools.alCenter,this.tools.alEnd])k.hidden=!n.sizing;this.tools.addBox.hidden=!n.addBox,this.tbnote.textContent=n.note??"",this.tbnote.style.display=n.note?"block":"none",o.style.display="flex";let g=o.offsetWidth,f=o.offsetHeight,y=e.top-f-6;if(y<2&&(y=e.top<2&&e.bottom>f+12?4:e.bottom+6),o.style.left=`${Math.max(2,Math.min(d.innerWidth-g-2,e.left))}px`,o.style.top=`${Math.max(2,Math.min(d.innerHeight-f-2,y))}px`,r.style.display!=="none"&&this.placeMenu(),!n.handles)return;let w=i.n.offsetWidth||24,v=e.right-e.left<40||e.bottom-e.top<40?w/2:0,T={w:e.left-v,c:(e.left+e.right)/2,e:e.right+v},R={n:e.top-v,c:(e.top+e.bottom)/2,s:e.bottom+v};for(let k of n.edges??Re){let A=k.includes("w")?T.w:k.includes("e")?T.e:T.c,$=k.includes("n")?R.n:k.includes("s")?R.s:R.c,I=i[k];I.style.display="flex",I.style.left=`${A-w/2}px`,I.style.top=`${$-w/2}px`}}toggleMenu(e=this.tools.menu.style.display==="none"){let{menu:n}=this.tools;if(!e||!this.view?.chain.length){n.style.display="none";return}let o=this.host.ownerDocument;n.replaceChildren(...this.view.chain.map((r,i)=>{let s=o.createElement("button");return s.textContent=r,s.dataset.level=String(i+1),s})),n.style.display="flex",this.placeMenu()}placeMenu(){let{menu:e,name:n}=this.tools,o=this.host.ownerDocument.defaultView,r=n.getBoundingClientRect();e.style.left=`${Math.max(2,Math.min(o.innerWidth-e.offsetWidth-2,r.left))}px`;let i=r.bottom+4;e.style.top=`${i+e.offsetHeight<o.innerHeight?i:Math.max(2,r.top-e.offsetHeight-4)}px`}showTag(e,n=0,o=0){if(!e){this.tag.style.display="none";return}let r=this.host.ownerDocument.defaultView;this.tag.textContent=e,this.tag.style.display="block";let i=this.tag.offsetWidth;this.tag.style.left=`${Math.max(4,Math.min(r.innerWidth-i-4,n+14))}px`,this.tag.style.top=`${Math.max(4,o-28)}px`}note(e,n){let o=this.host.ownerDocument.defaultView;this.noteEl.textContent=e,this.noteEl.style.display="block",this.noteEl.style.top=`${Math.max(8,Math.min(o.innerHeight-130,n+18))}px`,clearTimeout(this.noteTimer),this.noteTimer=setTimeout(()=>this.noteEl.style.display="none",3500)}draw(e){if(this.bar.style.display="none",this.box.style.display="none",this.refused.style.display="none",this.spots.replaceChildren(),this.grid.replaceChildren(),!e)return;let n=this.host.ownerDocument;for(let o of e.spots){let r=n.createElement("div");r.dataset.slot=o.key,V(r,o),this.spots.appendChild(r)}for(let o of e.grid??[]){let r=n.createElement("div");V(r,o),this.grid.appendChild(r)}for(let o of e.guides??[]){let r=n.createElement("div");r.className="guide",V(r,o),this.grid.appendChild(r)}e.bar&&V(this.bar,e.bar),e.box&&V(this.box,e.box),this.boxWords.textContent=e.label??"",this.boxWords.style.display=e.label?"":"none",e.refused&&(V(this.refused,e.refused),this.refusedWords.textContent=e.refused.reason)}};function qt(t,e){let n="http://www.w3.org/2000/svg",o=t.createElementNS(n,"svg");o.setAttribute("viewBox","0 0 22 16"),o.setAttribute("width","22"),o.setAttribute("height","16"),o.setAttribute("aria-hidden","true");let r=(s,l,a)=>{let d=t.createElementNS(n,"rect");for(let[m,h]of Object.entries({x:s,y:l,width:8,height:8,rx:1,"stroke-width":1.6,stroke:"#fff",fill:a?"#fff":Y}))d.setAttribute(m,String(h));return d},i=t.createElementNS(n,"path");i.setAttribute("d",e==="forward"?"M18 13V3M15 6l3-3 3 3":"M18 3v10M15 10l3 3 3-3");for(let[s,l]of Object.entries({fill:"none",stroke:"#fff","stroke-width":1.6,"stroke-linecap":"round","stroke-linejoin":"round"}))i.setAttribute(s,String(l));return e==="forward"?o.append(r(2,2,!1),r(6,6,!0),i):o.append(r(2,2,!0),r(6,6,!1),i),o}var Jn=\'[data-mw-hover]{outline:2px dashed #ff2e88!important;outline-offset:1px!important;cursor:pointer!important}[data-mw-piece][data-mw-kind="image"]:empty:not([role]){background:repeating-linear-gradient(135deg,rgba(255,46,136,.12) 0 8px,rgba(255,46,136,.03) 8px 16px)!important;outline:1px dashed rgba(255,46,136,.7);outline-offset:-1px;min-height:16px}[data-mw-card] [data-mw-canvas]{outline:1px dashed rgba(255,46,136,.28);outline-offset:-1px}\';function eo(t){if(t==="transparent")return 0;let e=t.indexOf("/");return e>=0?parseFloat(t.slice(e+1)):t.startsWith("rgba(")?parseFloat(t.slice(5,-1).split(",")[3]):1}function to(t,e){let n=[];for(;e;e=e.parentElement){let o=t.getComputedStyle(e).backgroundColor,r=eo(o);if(r>0&&n.push(o),r>=1)return n}return n.push("rgb(255, 255, 255)"),n}var Te=t=>{let e=t;for(;e&&e.nodeType===1&&!e.hasAttribute("data-mw-el");)e=e.parentElement;return e&&e.nodeType===1?e:null};function no(t){let e=t.tagName.toLowerCase();return e==="a"?"Link":e==="img"?"Picture":/^h[1-6]$/.test(e)?"Heading":e==="button"?"Button":e==="input"||e==="select"||e==="textarea"?"Box to type in":["p","span","b","i","em","strong"].includes(e)?(t.textContent??"").trim()?"Words":"Box":e==="ul"||e==="ol"?"List":e==="li"?"List item":"Box"}function Ue(t,e){let n=t.closest("[data-mw-piece]"),o=n&&e[n.getAttribute("data-mw-kind")??""];return n===t&&o?o:no(t)+(o?` in ${o}`:"")}function Qt(t,e){let n=t.document,o=[];for(let l=Te(e);l&&(o.push({a:l.getAttribute("data-mw-el"),tag:l.tagName.toLowerCase(),text:(l.textContent??"").trim().slice(0,60),fg:t.getComputedStyle(l).color,bg:to(t,l)}),!(o.length>12));l=Te(l.parentElement));if(!o.length)return o;let r=Te(e),i=t.getComputedStyle(r),s=l=>parseFloat(l)||0;return o[0].theme=n.documentElement.getAttribute("data-theme")==="dark"?"dark":"light",o[0].now={size:s(i.fontSize),weight:s(i.fontWeight),spacing:s(i.letterSpacing),lineHeight:i.lineHeight==="normal"?1.3:s(i.lineHeight)/(s(i.fontSize)||16),padX:s(i.paddingLeft),padY:s(i.paddingTop),radius:s(i.borderTopLeftRadius),opacity:s(i.opacity),color:i.color,background:i.backgroundColor,width:Math.round(r.getBoundingClientRect().width),pic:r.tagName==="IMG"||r.querySelector("img")||i.backgroundImage.includes("url(")?1:0,words:(r.textContent??"").trim()||r.matches("input, textarea, select")||r.querySelector("input, textarea, select")?1:0,guard:r.querySelector(\'mw-mark[data-k="ad"], mw-mark[data-k="cr"]\')?1:0,framed:r.matches("[data-mw-cp], [data-mw-cp] > *")||r.hasAttribute("data-mw-piece")&&r.closest("[data-mw-canvas]")?1:0},o}function Jt(t,e,n,o){let r=t.defaultView,i=t.createElement("style");i.setAttribute("data-mw-frame",""),i.textContent=Jn,t.head.append(i);let s=null,l=(a,d,m)=>{if(a===n.host){n.showTag(null);return}let h=o()?null:Te(a);h!==s&&(s?.removeAttribute("data-mw-hover"),s=h,s?.setAttribute("data-mw-hover","")),n.showTag(h?Ue(h,e.names):null,d,m)};return t.addEventListener("mouseleave",()=>l(null,0,0)),r.addEventListener("submit",a=>{a.preventDefault(),a.stopImmediatePropagation()},!0),{hover:l}}function en(t,e){for(let n of["contextmenu","copy","cut","dragstart"])t.addEventListener(n,o=>o.preventDefault(),!0);t.addEventListener("keydown",n=>{let o=n.key.toLowerCase();(n.ctrlKey||n.metaKey)&&(o==="z"||o==="y")&&(n.preventDefault(),e({key:n.key,ctrl:n.ctrlKey,meta:n.metaKey,shift:n.shiftKey}))},!0)}var Ze={w:160,wMax:480},nn=40,ae=12;function qe(t,e,n){if(!t.ys||!t.ys.length)return;let o=t.ys.slice(0,t.ys.length-n),r=t.ys[0][0],i=(o[o.length-1]??t.ys[0])[1],s=e.fine?o:[];if(!e.fine){let a=Math.max(1,Math.round((i-r)/B));if(a+ae>ne)return;for(let m=0;m<a;m++)s.push([r+m*B,r+(m+1)*B]);let d=(t.cells??[]).map(({id:m,cell:h})=>{let g=o[Math.min(o.length,h.r)-1]??t.ys[0],f=o[Math.min(o.length,h.r+h.h-1)-1]??g,y=Math.max(1,Math.min(a,Math.round((g[0]-r)/B)+1)),w=Math.max(1,Math.min(ne-y+1,Math.round((f[1]-g[0])/B)));return{id:m,cell:{...h,r:y,h:w}}});t.cells=d,t.fine={rows:a,cells:d}}let l=s[s.length-1][1];for(let a=0;a<ae;a++)s.push([l+a*B,l+(a+1)*B]);t.ys=s,t.spare=ae,t.fineRows=!0,t.rect={...t.rect,bottom:Math.max(t.rect.bottom,l+ae*B)}}var X="data-mw-piece";function J(t){let e=t.getBoundingClientRect();return e.width<=0&&e.height<=0?null:{left:e.left,top:e.top,right:e.right,bottom:e.bottom}}var oo=t=>t.length?t.reduce((e,n)=>({left:Math.min(e.left,n.left),top:Math.min(e.top,n.top),right:Math.max(e.right,n.right),bottom:Math.max(e.bottom,n.bottom)})):null;function _e(t){let e=0;for(let n=t.parentElement;n;n=n.parentElement)n.hasAttribute(X)&&e++;return e}function ro(t){let[e,n]=t.split("/");return{section:e,slot:n}}function on(t,e){let n=[];for(let o of t){let r=o.getAttribute(X);if(!r||!r.startsWith(e+"/"))continue;let i=J(o);i&&n.push({id:r.slice(e.length+1),rect:i,el:o})}return n}function Le(t,e,n,o,r){return{slot:ro(t),component:e.component,rect:o,depth:r,takes:e.takes,template:e.template,...e.part?{part:e.part}:{},mode:e.mode,axis:e.axis,pieces:[],...e.sizes?{sizes:e.sizes}:{}}}function tn(t,e,n,o,r){let i=t&&t!=="none"?t.split(/\\s+/).map(a=>parseFloat(a)).filter(a=>Number.isFinite(a)):[],s=i.length?i:Array.from({length:Math.max(1,r)},()=>(n-o*(r-1))/Math.max(1,r)),l=e;return s.map(a=>{let d=[l,l+a];return l+=a+o,d})}function Qe(t,e,n,o){let r=J(t);if(!r)return null;let i=t.ownerDocument.defaultView.getComputedStyle(t),s=T=>parseFloat(T)||0,l=r.left+s(i.paddingLeft)+s(i.borderLeftWidth),a=r.top+s(i.paddingTop)+s(i.borderTopWidth),d=r.right-r.left-s(i.paddingLeft)-s(i.paddingRight),m=r.bottom-r.top-s(i.paddingTop)-s(i.paddingBottom),h=s(i.columnGap),g=s(i.rowGap),f=(n.cells??[]).reduce((T,R)=>Math.max(T,R.cell.r+R.cell.h-1),1),y=tn(i.gridTemplateColumns,l,d,h,n.cols??12),w=tn(i.gridTemplateRows,a,m,g,f);for(let T=0;T<2;T++){let R=w[w.length-1][1];w.push([R+g,R+g+nn])}let v=Le(e,n,o,{...r,bottom:Math.max(r.bottom,w[w.length-1][1])},_e(t));return v.base=r,v.pieces=on([...t.children],e).map(({id:T,rect:R})=>({id:T,rect:R})),v.xs=y,v.ys=w,v.cells=n.cells??[],qe(v,n,2),v}function Pe(t,e,n,o){let r=Math.max(1,(e-t-o*(n-1))/n);return Array.from({length:n},(i,s)=>[t+s*(r+o),t+s*(r+o)+r])}function io(t,e){if(e.mode!=="flow"||e.lined||!e.cells||!e.cols)return;let n=e.cells.reduce((o,r)=>Math.max(o,r.cell.r+r.cell.h-1),1);t.xs=Pe(t.rect.left,t.rect.right,e.cols,8),t.ys=so(t,e.cells,n);for(let o=0;o<2;o++){let r=t.ys[t.ys.length-1][1];t.ys.push([r+6,r+6+nn])}t.base=t.rect,t.rect={...t.rect,bottom:Math.max(t.rect.bottom,t.ys[t.ys.length-1][1])},t.cells=e.cells,qe(t,e,2)}function so(t,e,n){let o=Array(n+2).fill(void 0),r=Array(n+2).fill(void 0);for(let l of t.pieces){let a=e.find(m=>m.id===l.id)?.cell;if(!a)continue;o[a.r]=Math.min(o[a.r]??1/0,l.rect.top);let d=a.r+a.h-1;r[d]=Math.max(r[d]??-1/0,l.rect.bottom)}let i=Pe(t.rect.top,t.rect.bottom,n,6),s=[];for(let l=1;l<=n;l++){let a=s[l-2]?.[1]??t.rect.top-6,d=Math.max(o[l]??i[l-1][0],a+1),m=r[l]??(o[l+1]!==void 0?o[l+1]-6:i[l-1][1]);m<=d&&(m=d+8),s.push([d,m])}return s}function ao(t,e,n,o){let r=J(t);if(!r)return null;let i=t.hasAttribute("data-mw-canvas-pre"),s=t.ownerDocument.defaultView.getComputedStyle(t),l=T=>parseFloat(T)||0,a=r.left,d=r.right,m=r.top;if(i){a+=l(s.paddingLeft)+l(s.borderLeftWidth),d-=l(s.paddingRight)+l(s.borderRightWidth),m+=l(s.paddingTop)+l(s.borderTopWidth);let T=d-a;T>be&&(a+=(T-be)/2,d=a+be)}let h=n.cols??U,g=(n.cells??[]).reduce((T,R)=>Math.max(T,R.cell.r+R.cell.h-1),1),f=Math.max(g,Math.ceil((r.bottom-m)/z)),y=(d-a)/h,w=Le(e,n,o,{left:a,top:m,right:d,bottom:m+f*z},_e(t));w.base={...w.rect};let v=()=>[...t.matches(`[${X}^="${e}/"]`)?[t]:[],...t.querySelectorAll(`[${X}^="${e}/"]`)];if(w.pieces=v().flatMap(T=>{let R=J(T);return R?[{id:T.getAttribute(X).slice(e.length+1),rect:R}]:[]}),w.xs=Array.from({length:h},(T,R)=>[a+R*y,a+(R+1)*y]),w.ys=Array.from({length:f+ae},(T,R)=>[m+R*z,m+(R+1)*z]),w.spare=ae,w.fineRows=!0,w.cells=n.cells??[],i){let T=new Map(v().map(k=>[k.getAttribute(X).slice(e.length+1),k.getAttribute("data-mw-kind")??""])),R=w.pieces.map(({id:k,rect:A})=>{let $=xe.includes(T.get(k)??""),I=Math.max(1,Math.min(h,$?Math.ceil((A.right-A.left+gt)/y):Math.round((A.right-A.left)/y))),O=Math.max(1,Math.round((A.left-a)/y)+1),N=Math.min(O,Math.max(1,h-Math.round((A.right-A.left)/y)+1)),G=Math.max(1,Math.min(I,h-N+1)),K=Math.max(1,Math.round((A.top-m)/z)+1),ee=(A.bottom-A.top)/z;return{id:k,cell:{c:N,w:G,r:K,h:Math.max(1,$?Math.ceil(ee-.05):Math.round(ee))}}});for(let k of v()){let A=k===t?null:k.parentElement?.closest(`[${X}^="${e}/"]`),$=R.find(O=>O.id===k.getAttribute(X).slice(e.length+1)),I=A&&R.find(O=>O.id===A.getAttribute(X).slice(e.length+1));$&&I&&($.cell=lo($.cell,I.cell))}w.cells=[...R,...w.cells.filter(k=>!R.some(A=>A.id===k.id))],w.fine={rows:f,cells:R}}return w.rect={...w.rect,bottom:w.ys[w.ys.length-1][1]},w}function lo(t,e){let n=Math.min(t.w,e.w),o=Math.min(t.h,e.h);return{...t,w:n,h:o,c:Math.max(e.c,Math.min(t.c,e.c+e.w-n)),r:Math.max(e.r,Math.min(t.r,e.r+e.h-o))}}function Je(t,e){let n=[];for(let r of t.querySelectorAll("[data-mw-canvas]")){let i=r.getAttribute("data-mw-canvas"),s=e.slots[i],l=s?.canvas&&ao(r,i,s,e);l&&n.push(l)}let o=t.createTreeWalker(t.body??t.documentElement,128);for(let r=o.nextNode();r;r=o.nextNode()){let i=/^mw-slot (\\w+\\/[\\w-]+)$/.exec(r.data.trim()),s=i&&e.slots[i[1]];if(!i||!s)continue;let l=i[1],a=[];for(let g=r.nextSibling;g&&!(g.nodeType===8&&g.data.trim()==="/mw-slot");g=g.nextSibling)g.nodeType===1&&a.push(g);let d=on(a,l),m=oo(d.map(g=>g.rect));if(!m)continue;let h=Le(l,s,e,m,_e(r));h.pieces=d.map(({id:g,rect:f})=>({id:g,rect:f})),io(h,s),n.push(h)}for(let r of t.querySelectorAll("[data-mw-grid]")){let i=r.getAttribute("data-mw-grid"),s=e.slots[i],l=s&&Qe(r,i,s,e);l&&n.push(l)}for(let r of t.querySelectorAll("mw-drop[data-mw-slot]")){let i=r.getAttribute("data-mw-slot"),s=e.slots[i];if(!s)continue;let l=r.getBoundingClientRect();if(!l.left&&!l.top&&!l.width&&!l.height&&!r.offsetParent)continue;let a=r.parentElement;for(;a&&t.defaultView.getComputedStyle(a).display==="contents";)a=a.parentElement;let d=a?a.getBoundingClientRect().right-l.left:Ze.w,m=Math.max(Ze.w,Math.min(Ze.wMax,d)),h=Le(i,s,e,{left:l.left,top:l.top,right:l.left+m,bottom:l.top+Gt},_e(r));if(s.mode==="flow"&&!s.lined&&s.cols){h.xs=Pe(h.rect.left,h.rect.right,s.cols,8),h.ys=[[h.rect.top,h.rect.bottom]],h.cells=[];let g=h.rect;qe(h,s,0),h.rect=g}h.empty=!0,n.push(h)}return co(n.filter(r=>r.empty)),n}function co(t){let e=new Set;for(let n of t){if(e.has(n))continue;let o=t.filter(l=>Math.abs(l.rect.left-n.rect.left)<1&&Math.abs(l.rect.top-n.rect.top)<1);if(o.forEach(l=>e.add(l)),o.length<2)continue;let{left:r,right:i}=n.rect,s=(i-r-4*(o.length-1))/o.length;o.forEach((l,a)=>{l.rect={...l.rect,left:r+a*(s+4),right:r+a*(s+4)+s},l.xs&&(l.xs=Pe(l.rect.left,l.rect.right,l.xs.length,8))})}}var rn=["data-mw-piece","data-mw-el"];function uo(t,e){for(let n=e;n;n=n.parentElement){let o=t.getComputedStyle(n).position;if(o==="fixed"||o==="sticky")return!0}return!1}function po(t,e,n,o){let r=0;for(let i of t.querySelectorAll(`[${e}]`)){if(i===o)return r;i.getAttribute(e)===n&&r++}return 0}function fo(t){let e=t.defaultView,n=e.scrollY;for(let o of[.15,.3,.5]){let r=t.elementFromPoint(e.innerWidth/2,e.innerHeight*o);for(;r&&!rn.some(l=>r.hasAttribute(l));)r=r.parentElement;if(!r||uo(e,r))continue;let i=rn.find(l=>r.hasAttribute(l)),s=r.getAttribute(i);return{value:`${i==="data-mw-piece"?"p":"e"}:${s}#${po(t,i,s,r)}`,offset:r.getBoundingClientRect().top,top:n}}return{value:null,offset:0,top:n}}function mo(t,e){for(let n=e.parentElement;n&&n!==n.ownerDocument.body&&n!==n.ownerDocument.documentElement;n=n.parentElement){let o=t.getComputedStyle(n).overflowY;if((o==="auto"||o==="scroll")&&n.scrollHeight>n.clientHeight)return n}return null}function sn(t,e){if(!e)return;let n=t.defaultView,o=e.value&&/^([pe]):(.+)#(\\d+)$/.exec(e.value);if(o){let r=o[1]==="p"?"data-mw-piece":"data-mw-el",i=[...t.querySelectorAll(`[${r}]`)].filter(s=>s.getAttribute(r)===o[2])[Number(o[3])];if(i){let s=i.getBoundingClientRect().top-e.offset,l=mo(n,i);l?l.scrollTop+=s:n.scrollBy(0,s);return}}n.scrollTo(0,e.top)}function an(t,e){let n;t.addEventListener("scroll",()=>{clearTimeout(n),n=setTimeout(()=>e(fo(t)),100)},!0)}var he=t=>t?"address"in t?`a:${t.address}`:`p:${t.piece.section}/${t.piece.slot}/${t.piece.id}`:"",Oe=(t,e)=>he(t)===he(e);function ln(t,e){let n=e;for(let o=0;n&&o<64;o++){if(t.exists(n)&&!t.locked(n))return n;n=t.parent(n)}return null}function cn(t,e,n){let o=t.children(e?t.parent(e):null).filter(i=>!t.locked(i));if(!o.length)return e;if(!e)return n===1?o[0]:o[o.length-1];let r=o.findIndex(i=>Oe(i,e));return r<0?o[0]:o[(r+n+o.length)%o.length]}function et(t,e,n){let o=t.selected&&n.exists(t.selected)?t.selected:null;switch(e.t){case"click":return{selected:ln(n,e.target)};case"background":return{selected:null};case"escape":return{selected:o?ln(n,n.parent(o)):null};case"tab":return{selected:cn(n,o,1)};case"shiftTab":return{selected:cn(n,o,-1)};case"enter":return o?{selected:n.children(o).find(i=>!n.locked(i))??o}:{selected:null};case"redraw":return{selected:o}}}var tt=-2,ho=1500,go=4;function bo(t){let e=t.__MW;if(!e)return;let n=e,o=t.document,r=c=>t.parent.postMessage({...c,gen:n.gen},"*"),i=n.mode==="edit",s=new Ce(o),l=!1,a=jt(o),d=new Ae({scene:()=>a.without(()=>Je(o,n)),follow:(c,u,p)=>a.follow(c,u,p),unfollow:c=>a.end(c),scope:()=>n.scope,send:c=>r(c),draw:c=>{s.draw(c),c?(o.documentElement.setAttribute("data-mw-dragging",""),l=!0,y&&(G(y,!1),y=null),s.showSelection(null)):(o.documentElement.removeAttribute("data-mw-dragging"),ee())}}),m=()=>d.state==="dragging";d.listen(t),en(o,c=>r({t:"key",...c})),Zt(o,c=>r({t:"go",page:c}),(c,u)=>s.note(c,u));let h=Jt(o,n,s,m);i&&yt(o,()=>!m(),c=>r(c));let g=null,f=null,y=null,w=wt(o,()=>f),v=c=>c?.closest("[data-mw-piece]")??null,T=c=>c.parentElement?.hasAttribute("data-mw-grid")?c.parentElement:null,R=c=>Ue(c,n.names),k=c=>n.elements?.[c.replace(/~\\d{1,2}@/,"@")],A=c=>{if(!c||c.hasAttribute("data-mw-piece"))return null;let u=c.getAttribute("data-mw-el");return u&&k(u)?.movable?u:null},$=c=>{let u=c&&!c.hasAttribute("data-mw-piece")?c.getAttribute("data-mw-el"):null;return!!u&&k(u)?.movable===!1},I=(c,u)=>{let p=k(c);return{address:c,fits:p.fits,from:p.home??u,...p.inner?{inner:p.inner}:{},...p.stay?{stay:p.stay}:{}}},O=c=>{let u=A(c);if(!u)return null;let p=F(v(c)?.getAttribute("data-mw-piece")??null),b=p?n.slots[`${p.section}/${p.slot}`]?.template??null:null,S=J(c);return{kind:"move",piece:null,el:u,node:c,info:{kind:"el",own:!0,el:I(u,b),...S?{self:[S]}:{}}}},N=(c=!1)=>{if(!g||!f){r({t:"select",ref:null,chain:[]});return}let u=Qt(t,f);if(!u.length)return;let p=F(v(f)?.getAttribute("data-mw-piece")??null);r({t:"select",ref:g,chain:u,...p?{piece:p}:{},...c?{open:!0}:{}})};function G(c,u=!0){let p=c?Z(c):null,b=!Oe(p,g)||c!==f;g=p,f=c,s.toggleMenu(!1),ee(),u&&b&&N()}function K(c){let u=et({selected:g},c,w).selected;if(!u)return G(null);let p=oe(o,u),b=f?p.find(S=>S.contains(f)||f.contains(S)):void 0;G(b??ue(t,p))}function ee(){if(m())return;let c=f&&f.isConnected?D(f):null;if(!f||!c){s.showSelection(null);return}let u=Q(f);if(u){let C=i&&!!n.page;s.showSelection(c,{name:ge(u).replace(/^The /,""),chain:[],move:C,remove:C&&te(u),addBox:C,handles:C,edges:["e","w","s"],sizing:C,layers:!1,copy:!1,others:[],ref:he(g)});return}let p=v(f),b=p===f,S=b?null:A(f),x=!b&&$(f),M=oe(o,Z(f)).filter(C=>C!==f).map(D).filter(C=>!!C),E=[];for(let C=q(f);C&&E.length<12;C=q(C))!ye(C)&&D(C)&&E.push(R(C));let _=[];x?_.push("Moves with the words around it"):p&&!b&&!S&&_.push(`Moves the ${R(p)}`),M.length&&_.push(`Changes every one (${M.length+1})`),s.showSelection(c,{name:R(f),chain:E,move:i&&!x&&(S?!!O(f):!!p&&!!$e(p,c.left,c.top)),remove:i&&!x&&(!!S||!!p),handles:i&&b&&!!ot(p,"se"),layers:i&&!S&&!!p&&(!!T(p)||!!p.closest("[data-mw-canvas]")),...p&&b?{stack:dn(p)}:{},copy:i&&!S&&!!p,..._.length?{note:_.join(" \\xB7 ")}:{},others:M,ref:he(g)})}let dn=c=>{let u={up:!1,down:!1},p=c.closest("[data-mw-canvas]")??c.parentElement;if(!p)return u;let b=E=>mt.includes(E.getAttribute("data-mw-kind")??""),S=E=>parseInt(t.getComputedStyle(E).zIndex,10)||0,x=c.getBoundingClientRect(),M=E=>p.hasAttribute("data-mw-canvas")?E.closest("[data-mw-canvas]")===p:E.parentElement===p;for(let E of p.querySelectorAll("[data-mw-piece]")){if(E===c||!M(E)||E.contains(c)||c.contains(E)||b(E)!==b(c))continue;let _=E.getBoundingClientRect();if(_.width<=0||_.height<=0||_.right<=x.left||_.left>=x.right||_.bottom<=x.top||_.top>=x.bottom)continue;let C=!!(c.compareDocumentPosition(E)&Node.DOCUMENT_POSITION_FOLLOWING);S(E)>S(c)||S(E)===S(c)&&C?u.up=!0:u.down=!0}return u},nt=(c,u,p)=>{let b=`${u.section}/${u.slot}`,S=T(c);return S?Qe(S,b,p,n):Je(o,n).find(x=>x.xs&&`${x.slot.section}/${x.slot.slot}`===b&&x.pieces.some(M=>M.id===u.id))??null},$e=(c,u,p)=>{let b=F(c.getAttribute("data-mw-piece")),S=b&&n.slots[`${b.section}/${b.slot}`];if(!b||!S)return null;let x=c.getAttribute("data-mw-kind")??b.id,M=J(c),E={kind:"move",piece:b,node:c,info:{piece:b,component:S.component,kind:x,own:!we.test(b.id),...S.pieceBlocks?.[b.id]?{block:S.pieceBlocks[b.id]}:{},...M?{self:[M]}:{}}};b.id.startsWith("el:")&&k(b.id.slice(3))&&(E.info.el=I(b.id.slice(3),S.template));let _=S.cells?.some(P=>P.id===b.id)?nt(c,b,S):null,C=_?.cells?.find(P=>P.id===b.id)?.cell;return C&&_?.xs&&_.ys&&(E.info.size={w:C.w,h:C.h},E.info.cells=me(_.xs,_.ys,C),E.info.grab=[Math.max(0,Math.min(C.w-1,fe(_.xs,u)-C.c)),Math.max(0,Math.min(C.h-1,fe(_.ys,p)-C.r))]),E},ot=(c,u)=>{let p=F(c.getAttribute("data-mw-piece")),b=p&&n.slots[`${p.section}/${p.slot}`],S=p&&b?.cells?.some(E=>E.id===p.id)?nt(c,p,b):null,x=S?.cells?.find(E=>E.id===p.id)?.cell;if(!S||!x||!S.xs||!S.ys)return null;let M={kind:"resize",piece:p,cell:x,edge:u,xs:S.xs,ys:S.ys,...S.fine?{fine:S.fine}:{}};return b?.canvas&&Object.assign(M,un(c,p.id,x,S.cells??[],S.xs,!!b.canvas.panels?.includes(p.id))),M},un=(c,u,p,b,S,x)=>{let M={},E=S.length?S[0][1]-S[0][0]:0,_=Vt(c);if(E>0&&_>0&&(M.least=Math.max(1,Math.ceil(_/E))),x){let C=b.filter(P=>P.id!==u&&P.cell.c>=p.c&&P.cell.r>=p.r&&P.cell.c+P.cell.w<=p.c+p.w&&P.cell.r+P.cell.h<=p.r+p.h).map(P=>P.cell);if(C.length){let P=Math.min(...C.map(H=>H.c)),ce=Math.min(...C.map(H=>H.r));M.hold={c:P,r:ce,w:Math.max(...C.map(H=>H.c+H.w))-P,h:Math.max(...C.map(H=>H.r+H.h))-ce}}}return M},rt=(c,u)=>{let p=Q(f);return!!p&&!!n.page&&j(u,At(o,p,n.page,n.nav??"bar"),c)},j=(c,u,p)=>{if(!u||!d.press(c.pointerId,c.clientX,c.clientY,u))return!1;c.preventDefault(),t.focus();try{p?.setPointerCapture(c.pointerId)}catch{}return!0},it=()=>{if($(f))return;let c=Q(f);if(c){i&&te(c)&&r({t:"page",edit:{t:"removeBox",container:c}});return}let u=A(f);if(i&&u&&v(f)!==f){r({t:"hideEl",el:u}),G(null,!1);return}let p=F(v(f)?.getAttribute("data-mw-piece")??null);!i||!p||(r({t:"remove",piece:p}),G(null,!1))};if(i){let{move:c,trash:u,handles:p}=s.tools;c.addEventListener("pointerdown",x=>{let M=v(f);x.button===0&&($(f)||rt(c,x)||(f&&A(f)?j(x,O(f),c):M&&j(x,$e(M,x.clientX,x.clientY),c)))});for(let x of Re)p[x].addEventListener("pointerdown",M=>{let E=v(f),_=Q(f);M.button===0&&_&&n.page&&(x==="e"||x==="w"||x==="s")?j(M,Rt(o,_,x,n.page),p[x]):M.button===0&&E&&E===f&&j(M,ot(E,x),p[x])});for(let x of[c,...Object.values(p)])x.addEventListener("lostpointercapture",M=>d.lost(M.pointerId));u.addEventListener("click",()=>it());let b=x=>{let M=Q(f);M&&n.page&&r({t:"page",edit:Ct(n.page,M,x)})};s.tools.full.addEventListener("click",()=>b("full")),s.tools.alStart.addEventListener("click",()=>b("start")),s.tools.alCenter.addEventListener("click",()=>b("center")),s.tools.alEnd.addEventListener("click",()=>b("end")),s.tools.addBox.addEventListener("click",()=>{let x=Q(f),M=n.page,E=x&&M&&Object.keys(M.regions).find(_=>M.regions[_].includes(x));E&&r({t:"page",edit:{t:"addBox",region:E,index:M.regions[E].indexOf(x)+1}})});let S=x=>{let M=F(v(f)?.getAttribute("data-mw-piece")??null);M&&r({t:"layer",piece:M,to:x})};s.tools.copy.addEventListener("click",()=>st()),s.tools.forward.addEventListener("click",()=>S("forward")),s.tools.backward.addEventListener("click",()=>S("backward")),o.addEventListener("pointerdown",x=>{if(x.button!==0||x.target===s.host||d.state!=="idle")return;let M=He(x.target);if(!M)return;let E=f&&(f===M||f.contains(M));if(E&&$(f))return;if(f===M&&rt(null,x)){y=null;return}if(E&&A(f)){y=null,j(x,O(f),null);return}let _=E?v(f):null,C=_??v(M);C&&(y=_?null:C,j(x,$e(C,x.clientX,x.clientY),null)||(y=null))},!0)}let Ie={x:0,y:0};o.addEventListener("pointerdown",c=>Ie={x:c.clientX,y:c.clientY},!0),t.addEventListener("click",c=>{if(c.target===s.host){l=!1;return}if(c.preventDefault(),c.stopImmediatePropagation(),y=null,l){l=!1;return}if(Math.hypot(c.clientX-Ie.x,c.clientY-Ie.y)>go)return;let u=He(c.target);if(!u)return K({t:"background"});let p=et({selected:g},{t:"click",target:Z(u)},w).selected,b=u;for(;b&&p&&!Oe(Z(b),p);)b=q(b);G(p?b:null)},!0);let{name:pn,parent:fn,settings:mn,menu:hn}=s.tools;pn.addEventListener("click",()=>s.toggleMenu()),fn.addEventListener("click",()=>K({t:"escape"})),mn.addEventListener("click",()=>N(!0)),hn.addEventListener("click",c=>{let u=Number(c.composedPath()[0]?.dataset?.level??0),p=f;for(let b=0;p&&b<u;)p=q(p),p&&!ye(p)&&D(p)&&b++;p&&G(p)}),t.addEventListener("keydown",c=>{if(d.state!=="idle")return;let u=c.key;if(u==="Escape"&&g)K({t:"escape"});else if(u==="Tab"&&g)K({t:c.shiftKey?"shiftTab":"tab"});else if(u==="Enter"&&g)K({t:"enter"});else if((u==="Delete"||u==="Backspace")&&g&&i)it();else if(u.toLowerCase()==="d"&&(c.ctrlKey||c.metaKey)&&g&&i)st();else if(u.startsWith("Arrow")&&g&&i)gn(u,c.shiftKey);else return;c.preventDefault(),c.stopImmediatePropagation()},!0);function st(){let c=F(v(f)?.getAttribute("data-mw-piece")??null);c&&r({t:"copy",piece:c})}function gn(c,u){let p=v(f),b=F(p?.getAttribute("data-mw-piece")??null),S=b&&n.slots[`${b.section}/${b.slot}`],x=S?.cells?.find(P=>P.id===b.id)?.cell;if(!b||!S||!x||!S.cols)return;let M=c==="ArrowLeft"?-1:c==="ArrowRight"?1:0,E=c==="ArrowUp"?-1:c==="ArrowDown"?1:0;if(u){let P=x.w+M,ce=x.h+E;P>=1&&ce>=1&&x.c+P-1<=S.cols&&r({t:"resize",piece:b,c:x.c,r:x.r,w:P,h:ce});return}let _=x.c+M,C=x.r+E;_<1||C<1||_+x.w-1>S.cols||r({t:"drop",piece:b,target:{kind:"cell",slot:{section:b.section,slot:b.slot},cell:{...x,c:_,r:C}}})}let Ne=0,at=()=>{Ne||(Ne=t.requestAnimationFrame(()=>{Ne=0,d.state==="idle"&&ee()}))};t.addEventListener("scroll",at,!0),t.addEventListener("resize",at),o.addEventListener("pointermove",c=>h.hover(c.target,c.clientX,c.clientY),!0);let le=null,bn=c=>{let u=c.block?{block:c.block}:{};if(!c.piece)return{kind:"add",info:{kind:c.kind,own:c.own,...u}};let p=n.slots[`${c.piece.section}/${c.piece.slot}`],b=p?.pieceBlocks?.[c.piece.id];return p?{kind:"move",piece:c.piece,info:{piece:c.piece,component:p.component,kind:c.kind,own:c.own,...b?{block:b}:u}}:null};t.addEventListener("message",c=>{if(c.source!==t.parent)return;let u=Nt(c.data,n.gen);if(u){if(u.t==="select")G(u.ref?ue(t,oe(o,u.ref)):null,!!u.ref&&"piece"in u.ref);else if(u.t==="step")K({t:"escape"});else if(u.t==="find")r({t:"found",count:Kt(o,u.hex,u.kind)});else if(u.t==="armAdd")le=i?{kind:u.kind,own:u.own,...u.block?{block:u.block}:{},...u.piece?{piece:u.piece}:{}}:null;else if(u.t==="pointer")if(u.phase==="cancel")le=null,d.cancel();else if(d.state==="idle"&&le&&u.phase==="move"){let p=bn(le);p&&d.press(tt,u.x,u.y,p,!0)}else u.phase==="move"?d.move(tt,u.x,u.y):(le=null,d.release(tt,u.x,u.y))}}),an(o,c=>r({t:"scroll",anchor:c})),new Promise(c=>o.readyState==="complete"?c():t.addEventListener("load",()=>c())).then(()=>Promise.race([o.fonts?.ready??Promise.resolve(),new Promise(c=>setTimeout(c,ho))])).then(()=>{if(sn(o,n.scroll),n.selected){let c=ue(t,oe(o,n.selected));c&&D(c)?G(c,!1):r({t:"select",ref:null,chain:[]})}if(n.landed){let c=n.landed;[...o.querySelectorAll("[data-mw-piece]")].filter(p=>p.getAttribute("data-mw-piece")===`${c.section}/${c.slot}/${c.id}`).some(p=>xo(t,p))||r({t:"lost",piece:c})}if(r({t:"ready"}),i)for(let c of o.querySelectorAll("[data-mw-canvas]:not([data-mw-canvas-pre])")){let u=c.getAttribute("data-mw-canvas"),p=Yt(c,u,xe);p.length&&r({t:"fit",section:u.split("/")[0],sizes:p})}})}function xo(t,e){let n=e.getBoundingClientRect();if(n.width<2||n.height<2)return!1;let o=t.getComputedStyle(e);if(o.visibility==="hidden"||Number(o.opacity)===0)return!1;let r=n.left+n.width/2,i=n.top+n.height/2;if(r<0||i<0||r>t.innerWidth||i>t.innerHeight)return!0;let s=t.document.elementFromPoint(r,i);return!!s&&(s===e||e.contains(s)||s.closest("mw-overlay")!==null)}bo(window);})();\n'),m),bl(),t.textContent=""}catch(n){console.error(n),P0("The preview didn't load. Please refresh the page and try again.")}R0?.draw();for(let n of document.querySelectorAll("[data-page]"))n.setAttribute("aria-pressed",String(n.dataset.page===K.page));for(let n of document.querySelectorAll("[data-theme-pick]"))n.setAttribute("aria-pressed",String(!K.extra&&n.dataset.themePick===K.theme));for(let n of document.querySelectorAll("[data-viewer]"))n.setAttribute("aria-pressed",String(n.dataset.viewer===K.viewer));for(let n of document.querySelectorAll("[data-width]"))n.setAttribute("aria-pressed",String(n.dataset.width===K.width))}var M0={desktop:1280,tablet:768,phone:375};function bl(){let e=ve("pv-fit"),t=ve("pv-zoom"),n=e.parentElement,o=parseFloat(getComputedStyle(n).paddingLeft)+parseFloat(getComputedStyle(n).paddingRight),s=Math.max(200,n.clientWidth-o),r=K.width==="desktop"?Math.max(s,M0.desktop):M0[K.width],i=s<r,a=i&&!K.zoom?s/r:1,l=Math.round(innerHeight*(wl.matches?.42:.8));for(let c of bo.all())c.style.width=`${r}px`,c.style.height=`${Math.round(l/a)}px`,c.style.transform=a<1?`scale(${a})`:"";e.style.width=`${Math.min(s,r*a)}px`,e.style.height=`${l}px`,e.classList.toggle("pv-zoomed",i&&K.zoom),t.hidden=!i,t.setAttribute("aria-pressed",String(K.zoom)),t.textContent=K.zoom?"Fit to screen":"Zoom in"}var T0,w3=()=>{clearTimeout(T0),T0=setTimeout(()=>{to()},180)};async function v3(){let[e,t,n,o]=await Promise.all([Ho("specs.json"),Ho("parts.json"),Ho("fonts.json"),Ho("library.json")]);gt=o,pr=e,bo=new hl(ve("pv-fit"),ve("pv-frame"),s3,E0);let s=ve("pv-spec");for(let g of e)s.append(Object.assign(document.createElement("option"),{value:g.id,textContent:g.name}));e.length===1&&(s.hidden=!0,s.previousElementSibling?.removeAttribute("for"),Object.assign(ve("pv-base"),{hidden:!1,textContent:e[0].name})),K.spec=e[0].id,e[0].spec.tokens.themes.defaultTheme==="dark"&&(K.theme="dark");let r=Yg(ve("pv-tune"),{parts:t,lib:gt,dispatch(g){no=null;let y=vn().dispatch(g);return y.ok&&y.notes.length&&Pt(y.notes.join(". ")+"."),y},fonts:n.groups,spec:_n,theme:()=>{let g=_n().tokens.themes;return g[K.theme]||(K.theme=g.light?"light":"dark"),K.theme},extra:()=>K.extra,viewExtra(g){K.extra=g,r.redraw(),to()},change(g,y){no=null,vn().look("panel",g),y?r.redraw():r.refresh(),w3()},fieldRoles:()=>jd,picked:()=>K.selected,splitParts:g=>r3(g).map(y=>en[y]),splitPiece:g=>{let y=N0(g);if(!y)return;ur();let k=vn().dispatch({t:"split",piece:y});k.ok||(Pt(k.reason),r.redraw())},selectPiece(g){bo.post({t:"select",ref:{piece:g}})},pick(g){if(!g){ur(),bo.post({t:"select",ref:null}),r.redraw();return}let y=K.selected;if(y?.address===g){r.redraw();return}let k=y?y.parents.findIndex(S=>S.address===g):-1;y&&k>=0?K.selected={address:g,name:y.parents[k].name,parents:y.parents.slice(k+1),now:{...y.now,padX:0,padY:0,radius:0,color:"",background:""},seen:y.parents[k].seen,phone:y.phone}:K.selected={address:g,name:B0(g),parents:[],now:{size:0,weight:0,spacing:0,lineHeight:0,padX:0,padY:0,radius:0,opacity:0,color:"",background:"",width:0},phone:K.width==="phone"},K.selectedRef={address:g},bo.post({t:"select",ref:{address:g}}),r.redraw()},showColor(g,y){no={hex:g,kind:y,pages:["index","topic","profile","forum","members"].filter(k=>k!==K.page)},E0()},showPage(g){K.page!==g&&(K.page=g,K.scroll=null,to())},reset(){Pd()}});yl=()=>r.redraw(),R0=new ml(ve("pv-add"),ve("pv-drawer"),{spec:_n,lib:()=>gt,page:()=>K.page,phone:()=>K.width==="phone"||wl.matches,stage:()=>bo,componentName:(g,y)=>g==="wrapper"?"Header and menu":F0[g.split(":")[1]??""]??kd[y],arm:(g,y,k)=>Do=g?{entry:g,...y?{block:y}:{},...k?{settings:k}:{}}:null}),Pd=()=>{let g=Fe.spec??(pr.find(y=>y.id===K.spec)??pr[0]).spec;vn().load(g),fl()},ve("pv-back").addEventListener("click",()=>Pd()),addEventListener("keydown",g=>{g.key==="Escape"&&K.selected&&!g.target?.closest?.("input, textarea, wa-select, wa-dialog, .cp-panel")&&bo.post({t:"step",key:"Escape"})});let i=()=>r.redraw();Fe.member=await m0();let a=new URLSearchParams(location.search).get("skin"),l=y0();if(Fe.member){await Dd().catch(()=>{});let g=a??l?.savedId;if(g&&Fe.list.some(y=>y.id===g)){await S0(g,i);let y=l&&l.savedId===g?Nd(l.spec):null;l&&y&&(vn().load(y),ve("pv-name").value=l.name,Pt("Your unsaved changes are back. Press Save changes to keep them."))}}let c=!Fe.id&&l&&!l.savedId&&pr.some(g=>g.id===l.base)?Nd(l.spec):null;l&&c&&(K.spec=l.base,s.value=l.base,vn().load(c,!0),ve("pv-name").value=l.name,Pt(Fe.member?"Your unsaved changes are back. Press Save to keep them.":"Your changes from last time are back.")),vl(),ve("pv-name").addEventListener("input",Bd),ve("pv-save").addEventListener("click",()=>{C0(!1)}),ve("pv-save-new").addEventListener("click",()=>{C0(!0)}),ve("pv-saved").addEventListener("change",g=>{let y=g.target.value;y&&S0(y,i)}),ve("pv-delete").addEventListener("click",async()=>{let g=ve("pv-name").value||"this skin";if(!(!Fe.id||!confirm(`Delete ${g}? This can't be undone.`))){try{await w0(Fe.id),Fe.id="",Fe.spec=null,history.replaceState(null,"",location.pathname),await Dd(),Bd(),Pt(`Deleted ${g}. What's on screen stays until you leave or press Undo all changes.`)}catch(y){Pt(y.message)}vl()}}),ve("pv-zoom").addEventListener("click",()=>{K.zoom=!K.zoom,bl()}),new ResizeObserver(()=>bl()).observe(ve("pv-fit").parentElement);let p=()=>bl();wl.addEventListener("change",p),p();let d="musewith-preview-a11y",u={};try{u=JSON.parse(localStorage.getItem(d)??"{}")??{}}catch{u={}}u.calm===void 0&&matchMedia("(prefers-reduced-motion: reduce)").matches&&(u.calm=!0);let h=ve("pv-a11y-btn"),f=ve("pv-a11y-menu");for(let g of f.querySelectorAll("input[data-a11y]")){let y=g.dataset.a11y;g.checked=!!u[y],document.body.classList.toggle(`pv-${y}`,g.checked),g.addEventListener("change",()=>{u[y]=g.checked,document.body.classList.toggle(`pv-${y}`,g.checked);try{localStorage.setItem(d,JSON.stringify(u))}catch{}})}let m=g=>{f.hidden=!g,h.setAttribute("aria-expanded",String(g))};h.addEventListener("click",()=>{m(f.hasAttribute("hidden")),f.hidden||f.querySelector("input")?.focus()}),f.addEventListener("keydown",g=>{g.key==="Escape"&&(m(!1),h.focus())}),addEventListener("pointerdown",g=>{!f.hidden&&!g.target.closest?.(".pv-a11y")&&m(!1)});let w="musewith-preview-tips";try{ve("pv-tips").hidden=localStorage.getItem(w)==="seen"}catch{ve("pv-tips").hidden=!1}ve("pv-tips-ok").addEventListener("click",()=>{ve("pv-tips").hidden=!0;try{localStorage.setItem(w,"seen")}catch{}});let b=g=>g?vn().undo():vn().redo();ve("pv-undo").addEventListener("click",()=>b(!0)),ve("pv-redo").addEventListener("click",()=>b(!1));let v=g=>{if(!(g.ctrlKey||g.metaKey))return!1;let y=g.key.toLowerCase();if(y==="z")b(!g.shiftKey);else if(y==="y")b(!1);else return!1;return!0};addEventListener("keydown",g=>{let y=g.target;y&&(y.closest("input, textarea, [contenteditable]")||y.tagName==="WA-INPUT")||v(g)&&g.preventDefault()}),_0=v,Vd(),I0=()=>{if(r.redraw(),ve("pv-tune").scrollTo({top:0}),document.body.classList.contains("pv-keys")){let g=document.querySelector(".tune-inspect h3");g&&(g.tabIndex=-1,g.focus())}},s.addEventListener("change",()=>{K.spec=s.value,K.scroll=null,r.redraw(),to()}),document.addEventListener("click",g=>{let y=g.target.closest(".pv-tools button, .pv-framebar button");if(y){if(y.dataset.page)K.page=y.dataset.page,K.scroll=null;else if(y.dataset.themePick)K.theme=y.dataset.themePick,K.extra=null;else if(y.dataset.viewer)K.viewer=y.dataset.viewer;else if(y.dataset.width)K.width=y.dataset.width,K.zoom=!1;else return;r.redraw(),to()}}),await to(),r.redraw()}v3().catch(e=>{console.error(e),P0("The builder didn't load. Please refresh the page and try again.")});})();
