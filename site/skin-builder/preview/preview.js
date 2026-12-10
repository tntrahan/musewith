"use strict";(()=>{var mn=["top","under","left","right","bottom"],vr=["header","navigation","crumbs"],Sl=/^box:c([1-9]\d?)$/;var yr=e=>Sl.test(e),Cl=e=>vr.includes(e)||yr(e),vo=e=>`box-${e.slice(4)}`,xl=e=>`mw-c-${e.replace(":","-")}`;var Gd=e=>e&&"side"in e?"side":"bar",$s={top:"the top",under:"under the ad",left:"the left side",right:"the right side",bottom:"the bottom"},kl={header:"The header",navigation:"The menu",crumbs:"The breadcrumb"},wr=e=>yr(e)?"Your box":kl[e],Vo=e=>e?mn.flatMap(t=>e.regions[t].filter(yr)):[];function Zd(e){let t=new Set(Vo(e));if(t.size>=8)return null;for(let n=1;;n++)if(!t.has(`box:c${n}`))return`box:c${n}`}function El(e,t){return yr(e)?[...mn]:e==="header"?["top","under","left","right"]:e==="crumbs"?["top","under"]:t==="side"?["left","right"]:["top","under","bottom"]}function ki(e,t){let n={top:[],under:["crumbs"],left:[],right:[],bottom:[]};return e==="side"?(n.top=["header"],n[t.side==="right"?"right":"left"]=["navigation"]):n.top=t.place==="below"?["header","navigation"]:["navigation","header"],{regions:n}}function xr(e,t){let n=[];for(let r of vr){let i=mn.filter(a=>e.regions[a].includes(r));i.length!==1?n.push(`${kl[r]} must sit in exactly one region`):El(r,t).includes(i[0])||n.push(`${kl[r]} can't go in ${$s[i[0]]}`)}let o=mn.flatMap(r=>e.regions[r]);for(let r of o)Cl(r)||n.push(`There is no container "${r}"`);let s=o.filter(yr);new Set(s).size!==s.length&&n.push("A box shows twice"),s.length>8&&n.push("At most 8 boxes");for(let r of mn)new Set(e.regions[r]).size!==e.regions[r].length&&n.push(`A container shows twice in ${$s[r]}`);for(let[r,i]of Object.entries(e.sizes??{}))o.includes(r)||n.push(`Sizes for "${r}", which is not on the page`),typeof i?.width=="object"&&(i.width.px<200||i.width.px>2e3)&&n.push(`${wr(r)}: width runs 200 to 2000 px`),i?.minHeight!==void 0&&(i.minHeight<0||i.minHeight>800)&&n.push(`${wr(r)}: height runs 0 to 800 px`);for(let r of["left","right"]){let i=e.sideWidth?.[r];i!==void 0&&(i<140||i>480)&&n.push(`The ${r} side runs 140 to 480 px wide`)}return n}function Xd(e){let t=[];(e.regions.left.length||e.regions.right.length)&&t.push('.mwz-side > [class*="mw-c-"] { max-width: 100%; min-width: 0; }'),Vo(e).length&&t.push(".mw-ubox { display: flex; flex-wrap: wrap; width: 100%; align-items: center; gap: var(--spacing-sm, 8px); padding: var(--spacing-sm, 8px); box-sizing: border-box; }");for(let[n,o]of Object.entries(e.sizes??{})){let s=[];o.width==="full"?s.push("width: 100%","max-width: none"):o.width&&s.push("width: 100%",`max-width: min(100%, ${o.width.px}px)`,"box-sizing: border-box"),o.align&&s.push(`margin-left: ${o.align==="start"?"0":"auto"}`,`margin-right: ${o.align==="end"?"0":"auto"}`),o.minHeight&&s.push(`min-height: ${o.minHeight}px`),s.length&&t.push(`.${xl(n)} { ${s.map(r=>`${r} !important`).join("; ")}; }`)}for(let n of["left","right"]){let o=e.sideWidth?.[n];o&&t.push(`@media (min-width: 601px) { .mwz-${n} { width: ${o}px; } .mw-navigation-side-${n} { --sidebar-width: ${o}px; --rail-width: ${o}px; } }`)}return t.join(`
`)}function kr(e,t){return e.replace(/<([a-zA-Z][\w-]*)(\s[^>]*)?>/,(n,o,s="")=>/\sclass=(["'])/.test(s)?`<${o}${s.replace(/\sclass=(["'])/,(r,i)=>` class=${i}${xl(t)} `)}>`:`<${o} class="${xl(t)}"${s}>`)}function Kd(e){return Vo(e).map(t=>`
<!--mw-box:${t}--><div class="mw-ubox">{{slot:${vo(t)}}}</div><!--/mw-box-->`).join("")}var qd=/<!--mw-box:(box:c\d+)-->([\s\S]*?)<!--\/mw-box-->/g,Si={label:"Your box",template:"wrapper",blocks:{},default:[],axis:"row"};var Je=["header","navigation","index","postRow","profile","topicList","memberList","boardStats"],Yd={board:"Board name",nav:"Navigation",category:"Category headers",forum:"Forum titles",topic:"Topic titles",postname:"Names on posts",posttext:"Post text",profilename:"Profile names",membername:"Member list names"},Jd={board:".mw-f-board, .mw-f-board a",nav:".mw-f-nav, .mw-f-nav a",category:".mw-f-category, .mw-f-category span",forum:".mw-f-forum, .mw-f-forum a",topic:".mw-f-topic, .mw-f-topic a",postname:".mw-f-postname, .mw-f-postname a",posttext:".postcolor",profilename:".mw-f-profilename",membername:".mw-f-membername, .mw-f-membername a"},Qd={header:"Header",navigation:"Navigation and sidebar",category:"Category headers",forum:"Forums",topic:"Topics in a forum",post:"Posts",miniprofile:"Mini profiles on posts",profile:"Profiles",member:"Member list entries",stats:"Board stats"},Ci=["topLeft","topRight","bottomRight","bottomLeft"],ep={topLeft:"Top left",topRight:"Top right",bottomRight:"Bottom right",bottomLeft:"Bottom left"},tp=120,np=["boxed","wide","full"],op={boxed:"Boxed",wide:"Wide",full:"Full screen"},$l={boxed:["1200px","1100px"],wide:["1600px","1500px"],full:["100%","none"]},sp=["jcink","larger","largest"],rp={jcink:"Jcink's size",larger:"Larger",largest:"Largest"},ip={larger:12,largest:14},ap={post:"Pictures on posts",profile:"Profile pictures",member:"Member list pictures",small:"Small pictures (menu, last post, topic starter)"},lp={square:"Square corners",rounded:"Rounded corners",circle:"Circle",arch:"Arch (rounded top)"},cp={none:"No frame",thin:"Thin line",thick:"Thick line",double:"Double line",floating:"Floating line"},dp={border:"Strong lines",accent:"Accent",link:"Links",text:"Text"},pp={top:"Top",center:"Center",bottom:"Bottom"};var up={both:"Icons and words",icons:"Icons only"},hp={none:"No tile",round:"Round tile",soft:"Rounded square",square:"Square tile"},Ll=[14,32];var Al=3,mp=24;function fp(e){return/^https:\/\/[^\s"'<>()\\]+$/.test(e)||e.length<=12&&!/[<>"'&\\`]/.test(e)}var Wo={newTopic:{label:"New Topic",macros:["A_POST"],size:"large"},reply:{label:"Add Reply",macros:["A_REPLY"],size:"large"},poll:{label:"New Poll",macros:["A_POLL"],size:"large"},closed:{label:"Closed",macros:["A_LOCKED_B","A_POLLONLY_B"],size:"large"},fastReply:{label:"Fast Reply",macros:["T_QREPLY"],size:"large"},topicOptions:{label:"Topic Options",macros:["T_OPTS"],size:"large"},addEvent:{label:"Add Event",macros:["CAL_NEWEVENT"],size:"large"},quote:{label:"Quote",macros:["P_QUOTE"],size:"small"},edit:{label:"Edit",macros:["P_EDIT"],size:"small"},delete:{label:"Delete",macros:["P_DELETE"],size:"small"},report:{label:"Report",macros:["P_REPORT"],size:"small"},pm:{label:"PM",macros:["P_MSG"],size:"small"},email:{label:"Email",macros:["P_EMAIL"],size:"small"},website:{label:"Website",macros:["P_WEBSITE"],size:"small"},card:{label:"Card",macros:["ADDRESS_CARD"],size:"small"}},Ei=Object.keys(Wo),Ml={words:"Words",emoji:"Emoji",both:"Emoji and words"},gp=30;function $i(e){return e.length>=1&&e.length<=12&&!/[<>"'&\\`\s]/.test(e)}var en={portrait:"Portrait",name:"Character name",alias:"Writer's alias",group:"Member group",fields:"Character facts",stats:"Post count",date:"Post date",links:"Links",about:"About",history:"History",writer:"The writer (OOC)",allposts:"All posts link",fact:"Your own fact",link:"Your own link",image:"Header image",boardname:"Board name",tagline:"Tagline",text:"Your own words",quicklinks:"Board links",search:"Search bar",toggle:"Light and dark switch",divider:"Ornament divider",shaperect:"Box shape",shapecircle:"Circle shape",shapeline:"Line",shapecustom:"Your own shape",ornline:"Ornament line",orncenter:"Ornament centerpiece",ornmark:"Ornament mark",orncorner:"Ornament corner",cattitle:"Category name",staff:"Staff team",heading:"Heading",home:"Home link",active:"Active topics link",newposts:"New posts link",members:"Member list link",statslink:"Stats link",help:"Help link",searchlink:"Search page link",account:"Account menu",settings:"Settings link",messages:"Messages link",admincp:"Admin CP link",modcp:"Mod CP link",switcher:"Account switcher",logout:"Log out link",login:"Log in link",register:"Register link",forumtitle:"Forum name",forumimage:"Forum image",namepanel:"Name panel",description:"Forum description",subforums:"Subforums",forumstats:"Topic and reply counts",lastpost:"Last post",lastavatar:"Last poster's picture",lasttopic:"Last post's topic",lastby:"Last poster's name",lastdate:"Last post's date",leader:"Dotted leader line",topictitle:"Topic title",prefix:"Prefix",newmark:"New posts mark",modbox:"Moderator checkbox",pages:"Page links",topicdesc:"Topic description",starter:"Started by",topicstats:"Reply and view counts",replies:"Reply count",views:"View count",statstitle:"Stats title",activity:"Activity box",statlinks:"Stats links",totalposts:"Total posts",totaltopics:"Total topics",totalmembers:"Total members",onlinecount:"Online now count",recordonline:"Most online record",onlinelist:"Who is online",onlinetoday:"Online today",birthdays:"Birthdays",newest:"Newest member",listlinks:"Online list links",stafflink:"Staff list link",report:"Report link",delete:"Delete button",edit:"Edit button",quote:"Quote button",quoteline:"Quote under the name",status:"Online status",pm:"Message link",filetab:"File tab (group and number)",listtitle:"Forum title",activeusers:"Who is reading",sort:"Sort options",mltitle:"Directory title",mlsearch:"Search form",pagestop:"Page links (top)",pagesbottom:"Page links (bottom)",welcome:"Welcome and picture",hits:"Visit count",subtitle:"Subforums heading",entrytab:"Entry number tab",iclabel:"In character label",ooclabel:"Out of character label",accountfacts:"Played by, joined and last active",oocnotes:"Out of character notes",linked:"Linked accounts",starteravatar:"Topic starter's picture",startername:"Topic starter's name",startdate:"Date the topic started",topiccount:"Topic count",forumposts:"Post count (forum)",viewing:"Who is viewing count",playedby:"Played by",joined:"Joined date",lastactive:"Last active",myavatar:"Your picture (menu)",myname:"Welcome with your name"},Uo={lastpost:["lastavatar","lasttopic","lastby","lastdate"],starter:["starteravatar","startername","startdate"],forumstats:["topiccount","forumposts","viewing"],accountfacts:["playedby","joined","lastactive"],welcome:["myavatar","myname"],activity:["totalposts","totaltopics","totalmembers","newest"]},Sr={shaperect:"sh-rect",shapecircle:"sh-circle",shapeline:"sh-line",shapecustom:"sh-custom"},Go={ornline:"orn-line",orncenter:"orn-center",ornmark:"orn-mark",orncorner:"orn-corner"},yo=["botanical","celestial","deco","minimal"],Li={botanical:"Botanical",celestial:"Celestial",deco:"Art Deco",minimal:"Minimal line"},Ai=999999,bp={divider:"hd-divider"},xn=["fact","link","text"],wp={pill:"Pill",box:"Box",line:"Plain line"},vp={pill:"Pill",button:"Button",text:"Plain text link"},W0=40,yp=999;function Ls(e){return e.length<=300&&/^(https:\/\/|\/|index\.php|\?)/.test(e)&&!/["'<>\s\\`]/.test(e)}var Mi=400;function As(e){return e.trim().length>0&&e.length<=Mi&&!/[<>]/.test(e)}function kn(e){return e.trim().length>0&&e.length<=W0&&!/[<>]/.test(e)}var Dt=24,xp=5;var kp=["blur","field","image","color","gradient","group"],Sp={post:"Behind the portrait on posts",profile:"Behind the portrait on profiles",header:"Behind the header"},Cp={blur:"The portrait again, blurred",field:"A picture from each character's profile",image:"One picture for everyone",color:"A color",gradient:"A gradient",group:"The member's group color"},Ep={post:{section:"postRow",parts:["postRow.icon","postRow.jcink","postRow.side","postRow.top"]},profile:{section:"profile",parts:["profile.application","profile.cover","profile.jcink","profile.single","profile.split","profile.tabbed"]},header:{section:"header",parts:["header.arch","header.custom","header.foundation","header.jcink","header.hero","header.overlay","header.slim","header.split","header.tiny","header.words"]}},$p=["image","color","gradient"],oo=24,fn=10,Lp=99,Ge=400,Tl=8,Ms=64,U0=["navigation.foundation","navigation.jcink","navigation.none","navigation.centered","navigation.tworows","navigation.ribbons","navigation.dropdown","navigation.tabbed","navigation.sidebar","navigation.rail"],Ti=(e,t)=>e==="header"||e==="navigation"&&U0.includes(t),Oi={post:"Post text and signature",miniprofile:"Mini profile",boardmenu:"Board menu",moremenu:"More menu",tabs:"Tabs",closebutton:"Close button",guestbuttons:"Guest buttons",switchspot:"Account switcher",statsspot:"Stats"},Ht=48,xo=Tl,Cr=Ge,Ts=60,Er=1280;var G0=280,Ap=e=>e===Ht?Er:G0,Mp=-1,Tp=6,Ri=400,Sn=["start","center","end"];var Ol=/^[\w.-]+(~\d{1,2})?(\/[\w-]+)?@\d+(\.\d+)*$/;var Cn={text:{label:"Text",css:"var(--color-text)"},textMuted:{label:"Quiet text",css:"var(--color-text-light)"},accent:{label:"Accent",css:"var(--color-primary)"},onAccent:{label:"Text on accent",css:"var(--color-on-primary)"},link:{label:"Links",css:"var(--color-link)"},background:{label:"Page background",css:"var(--color-bg)"},surface:{label:"Panels",css:"var(--color-white)"},surfaceAlt:{label:"Boxes",css:"var(--color-accent)"},card:{label:"Cards",css:"var(--color-card-bg)"},border:{label:"Borders",css:"var(--color-border)"},borderStrong:{label:"Strong lines",css:"var(--color-border-dark)"},transparent:{label:"See-through",css:"transparent"}},Op={none:"As written",upper:"CAPITALS",lower:"lower case",title:"Each Word Capped",small:"Small capitals"},Rp={left:"Left",center:"Center",right:"Right",justify:"Both edges"},Rl={solid:"Solid",dashed:"Dashed",dotted:"Dotted",double:"Double",groove:"Grooved",ridge:"Ridged",inset:"Pressed in",outset:"Raised",none:"No border"},_p={soft:"Soft",glow:"Glow",offset:"Offset in the accent color",lift:"Lifted"},Pp=4,Ip={wave:"Waves",scallop:"Scallops",zigzag:"Zigzag",torn:"Torn paper",steps:"Notches",drip:"Drips"},zp={bottom:"Bottom",top:"Top",both:"Top and bottom"},_l=[4,48],Np={dots:"Dots",lines:"Fine lines",stripes:"Wide stripes",grid:"Grid",crosshatch:"Crosshatch",grain:"Paper grain"};var $r=[12,120],Fp={square:"Square",portrait:"Tall (3 by 4)",tall:"Taller (2 by 3)",landscape:"Wide (4 by 3)",wide:"Wider (16 by 9)",banner:"Banner (3 by 1)",circle:"Circle",free:"Its own shape"},so=[24,1200],Bp={top:"Top",center:"Middle",bottom:"Bottom",left:"Left",right:"Right"},Pl=80,Dp=20,Hp=4,jp=3,Vp=80,Lr=2e3,Wp={cover:"Fill the box",contain:"Show it whole",auto:"Its own size"},Up={none:"Once",both:"Tiled",x:"Across",y:"Down"},Gp={blur:{label:"Blur",min:0,max:20,unit:"px"},backdropBlur:{label:"Blur behind it",min:0,max:30,unit:"px"},rotate:{label:"Tilt",min:-15,max:15,unit:"\xB0"},brightness:{label:"Brightness",min:50,max:150,unit:"%"},contrast:{label:"Contrast",min:50,max:150,unit:"%"},saturate:{label:"Color strength",min:0,max:200,unit:"%"},grayscale:{label:"Gray",min:0,max:100,unit:"%"},sepia:{label:"Sepia",min:0,max:100,unit:"%"}};function Il(e){return e.length<=500&&/^https:\/\/[^\s]+$/.test(e)&&!/["'<>\\`()]/.test(e)}var zl=200;var Zo={cols:12,gapX:8,gapY:6,place:{}};function Pi(e){return e.fine?{gapY:0,rowMin:Tl,fine:!0}:{gapY:e.gapY,rowMin:e.rowMin}}var _i=(e,t,n,o)=>{let s=Math.round(Number(e));return Number.isFinite(s)?Math.max(t,Math.min(n,s)):o},Zp=e=>Sn.includes(e)?e:void 0;function Ii(e,t){if(!e)return null;let n=_i(e.c,1,t,0);if(!n)return null;let o={c:n,w:_i(e.w,1,t-n+1,1),r:_i(e.r,1,Ge,1),h:_i(e.h,1,Ge,1)},s=Zp(e.x),r=Zp(e.y);return s&&(o.x=s),r&&(o.y=r),o}var Xo=(e,t)=>e.c<t.c+t.w&&t.c<e.c+e.w&&e.r<t.r+t.h&&t.r<e.r+e.h,Ar=e=>e.reduce((t,n)=>Math.max(t,n.r+n.h-1),0);function Ko(e){if(!e)return{attrs:"",style:""};let t=e.order!==void 0&&Number.isInteger(e.order)?Math.max(0,Math.min(99,e.order)):void 0;return{attrs:`${e.hide?'data-mw-phone="hide"':""}${t!==void 0?`${e.hide?" ":""}data-mw-po`:""}`,style:t!==void 0?`--mw-po:${t}`:""}}var Kp=`/* Phone rules: pieces hidden on phones, and the phone order. */
@media (max-width: 600px), (max-device-width: 600px) {
  [data-mw-phone~="hide"] {
    display: none !important;
  }

  [data-mw-po] {
    order: var(--mw-po);
  }
}
`;function qp(e){return Object.values(e.layout?.boxes??{}).some(t=>t.pieces.some(n=>n.phone&&!n.hidden))}var Xp=(e,t,n)=>e&&t?`${e}${n}${t}`:e||t;function zi(e){let t=Ko(e.phone);if(!e.cell)return t;let n=K0(e.cell,e.layer);return{attrs:Xp(n.attrs,t.attrs," "),style:Xp(n.style,t.style,";")}}function Ni(e,t,n=!1){let o=`--mw-cols:${e.cols};--mw-rows:${e.rows};--mw-gx:${e.gapX}px;--mw-gy:${e.gapY}px;--mw-rmin:${e.rowMin}px${X0(e)}`;return`<div class="mw-grid${e.fill?" mw-grid-fill":""}${n?" mw-grid-plain":""}"${t?` data-mw-grid="${t}"`:""} style="${o}">`}var Z0=40;function X0(e){if(e.fill||e.fine)return"";let t=Ar(e.cells),n=new Set;for(let r of e.cells)for(let i=r.r;i<r.r+r.h;i++)n.add(i);let o=[],s=!1;for(let r=1;r<=t;r++)n.has(r)?o.push("minmax(var(--mw-rmin, 0px), auto)"):(o.push(`${Math.max(Z0,e.rowMin)}px`),s=!0);return s?`;--mw-trows:${o.join(" ")}`:""}function K0(e,t=0){return{attrs:`data-mw-cell${e.x?` data-mw-x="${e.x}"`:""}${e.y?` data-mw-y="${e.y}"`:""}`,style:`--mw-c:${e.c};--mw-w:${e.w};--mw-r:${e.r};--mw-h:${e.h}${t?`;z-index:${Math.round(t)}`:""}`}}function Nl(e,t,n=12){let o={};if(t==="column")e.forEach((r,i)=>o[r]={c:1,w:n,r:i+1,h:1});else for(let r=0,i=1;r<e.length;r+=n,i++){let a=e.slice(r,r+n),l=Math.floor(n/a.length),c=1;a.forEach((p,d)=>{let u=d===a.length-1?n-c+1:l;o[p]={c,w:u,r:i,h:1},c+=u})}let s=Object.values(o).reduce((r,i)=>Math.max(r,i.r+i.h-1),1);return{cols:n,rows:s,cells:o}}function Fi(e,t,n,o=[]){let s=e[t];return s?s.fits.includes(n):o.includes(n)}var mt="main",Yp=e=>`${e}/${mt}`;var Os=e=>!!e&&/^(?:main|top|c[123]|bottom|mini)$/.test(e);var Fl=(e,t)=>!t||!e.who||e.who===t,ro=(e,t)=>!e.who||!t.who||e.who===t.who,tt=e=>e.cols??Ht,qo={myavatar:{w:2,ratio:1}},Bl=["plate","namepanel","blocks","head","foot","id"],q0=e=>typeof e.entry=="string"?e.entry:e.entry.kind,xe=e=>Bl.includes(q0(e));var Jp=["boardname","tagline","text","link","fact","quicklinks","staff","myname"],Vt=e=>e.layer??(xe(e)?Mp:0);function $t(e,t=Ht){let n=Math.max(1,Math.min(t,Math.round(e.w))),o=Math.max(1,Math.min(Cr,Math.round(e.h))),s=Math.max(0,Math.min(t-n,Math.round(e.x))),r=Math.max(0,Math.min(Cr-o,Math.round(e.y)));return{x:s,y:r,w:n,h:o}}var Qp=(e,t)=>e.x<t.x+t.w&&t.x<e.x+e.w,Dl=(e,t)=>e.x>=t.x&&e.y>=t.y&&e.x+e.w<=t.x+t.w&&e.y+e.h<=t.y+t.h,jt=e=>e.y+e.h;function ko(e,t){let n=e.pieces.find(o=>o.id===t);return!n||!xe(n)?[]:e.pieces.filter(o=>o.id!==t&&!o.hidden&&Dl(o.frame,n.frame)).map(o=>o.id)}function Hl(e,t,n){let o=e.find(p=>p.id===t);if(!o)return e;let s=jt(o.frame)-jt(n);if(s<=0)return e;let r=e.map(p=>({...p,frame:{...p.frame}})),i=new Map(e.map(p=>[p.id,p.frame])),a=new Set([t]),l=[{...n,x:o.frame.x,w:o.frame.w}],c=p=>{a.add(p.id),l.push(i.get(p.id)),p.frame.y+=s};for(;l.length;){let p=l.shift();for(let d of r){if(a.has(d.id)||d.hidden||!ro(d,o))continue;let u=i.get(d.id);if(!(u.y<jt(p)||!Qp(u,p))&&(c(d),xe(d)))for(let h of ko({pieces:e},d.id)){let f=r.find(m=>m.id===h);a.has(h)||c(f)}}}return r}function eu(e,t){let n=e.map(i=>({...i,frame:{...i.frame}})),o=new Set(n.filter(xe).flatMap(i=>[i.id,...ko({pieces:n},i.id)])),s=(i,a)=>n.some(l=>l!==a&&!l.hidden&&ro(l,a)&&l.frame.x<i.x+i.w&&i.x<l.frame.x+l.frame.w&&l.frame.y<i.y+i.h&&i.y<l.frame.y+l.frame.h),r=n.filter(i=>!i.hidden&&!o.has(i.id)&&ro(i,t)&&i.frame.y>=jt(t.frame)&&Qp(i.frame,t.frame)).sort((i,a)=>i.frame.y-a.frame.y||i.frame.x-a.frame.x);for(let i of r){let a=0;for(let l=1;l<=t.frame.h&&i.frame.y-l>=0&&!s({...i.frame,y:i.frame.y-l},i);l++)a=l;i.frame.y-=a}return n}function tu(e){return e.map((t,n)=>({p:t,i:n})).sort((t,n)=>Vt(t.p)-Vt(n.p)||Number(xe(n.p))-Number(xe(t.p))||t.i-n.i).map(t=>t.p)}function In(e){let t=e.pieces.filter(l=>!l.hidden),n=(l,c)=>l.frame.y-c.frame.y||l.frame.x-c.frame.x,o=new Map,s=t.filter(xe).sort((l,c)=>c.frame.w*c.frame.h-l.frame.w*l.frame.h);for(let l of s)for(let c of ko(e,l.id))o.set(c,l.id);let r=[],i=l=>{r.push(l.id);for(let c of t.filter(p=>o.get(p.id)===l.id).sort(n))i(c)};for(let l of t.filter(c=>!o.has(c.id)).sort(n))i(l);let a=new Map(t.map(l=>[l.id,l.phone?.order]));return[...a.values()].some(l=>l!==void 0)?r.map((l,c)=>({id:l,k:a.get(l)??c,i:c})).sort((l,c)=>l.k-c.k||l.i-c.i).map(l=>l.id):r}function Mr(e,t){let n=Math.max(0,...e.pieces.filter(o=>!o.hidden&&Fl(o,t)).map(o=>jt(o.frame)));return Math.max(n,e.height??0)}function Tr(e,t){return xe(e)?Math.max(-fn,Math.min(-1,t)):Math.max(0,Math.min(fn,t))}var Rs=Ht;var rn=["c1","c2","c3"],Wt=["top","c1","c2","c3","bottom","mini"],Nn={top:"Top bar",c1:"First column",c2:"Second column",c3:"Third column",bottom:"Bottom bar",mini:"Mini profile"},nu=12,Fn=(e,t)=>t==="mini"?"mini_profile":e,So=(e,t)=>e==="mini"==(t==="mini"),zn=8,jl={postRow:"post_row",profile:"profile",index:"forum_row",topicList:"topic_row",memberList:"memberlist_row",boardStats:"board_stats"},Y0=["postRow.foundation","postRow.side","postRow.top","postRow.editorial","postRow.dossier","postRow.icon","profile.single","profile.split","profile.cover","profile.dossier","profile.foundation","profile.tabbed","profile.application","index.foundation","index.cards","index.contents","index.feature","index.grid","index.rows","topicList.cards","topicList.compact","topicList.foundation","topicList.timeline","memberList.foundation","memberList.playbill","memberList.portraits","boardStats.gazette","boardStats.medallions","boardStats.strip","boardStats.widget","boardStats.foundation"],_s=e=>Y0.includes(e),ou=e=>Wt.includes(e),su=(e,t)=>`${e}/${t}`,J0=["post","miniprofile","fields","about","history","writer","oocnotes","accountfacts","description","subforums","onlinelist","onlinetoday","birthdays"],Q0=e=>typeof e.entry=="string"?e.entry:e.entry.kind,Bn=e=>J0.includes(Q0(e));function Dn(e,t){return Wt.filter(n=>!!e?.[su(t,n)])}function Bi(e,t){return rn.flatMap(n=>{let o=e?.[su(t,n)];return o?[tt(o)]:[]})}function Vl(e,t,n){if(t<0||t>=e.length-1)return e;let o=e[t],s=e[t+1],r=Math.max(zn-o,Math.min(s-zn,Math.round(n))),i=[...e];return i[t]=o+r,i[t+1]=s-r,i}function ru(e,t){return{...e,cols:t,pieces:e.pieces.map(n=>({...n,frame:$t(n.frame,t)}))}}var e1=e=>[e.y,jt(e)-1];function Wl(e,t,n,o=!1){let s={...n},r=!1,i=e.pieces.find(a=>a.id===t);for(let a=0;a<20;a++){let l=e.pieces.find(c=>{if(c.id===t||c.hidden||!Bn(c)||i&&!ro(i,c))return!1;let p=s.x<c.frame.x+c.frame.w&&c.frame.x<s.x+s.w,[d,u]=e1(c.frame);return s.y<=u&&d<jt(s)&&(p||o)});if(!l)break;s={...s,y:jt(l.frame)},r=!0}return{frame:s,moved:r}}function iu(e,t,n){let o=new Set(e.pieces.filter(a=>!a.hidden&&Bn(a)).map(a=>jt(a.frame)));if(!o.size)return;let s=[],r=0,i=()=>{r&&s.push(r===1?`${n}px`:`repeat(${r}, ${n}px)`),r=0};for(let a=1;a<=t;a++)o.has(a)?(i(),s.push(`minmax(${n}px, auto)`)):r++;return i(),s.join(" ")}var Di=/^[a-z][a-z0-9-]{0,31}$/,Is=/^c\d+$/,t1=19,En=/^([a-z][a-z0-9-]{0,31})~([2-9]|1[0-9])$/,n1=e=>En.exec(e)?.[1]??e,Hi=/^[\w.-]+(?:\/[\w-]+)?(?:~\d{1,2})?@\d{1,3}(?:\.\d{1,3}){0,15}$/,Ce=e=>e.startsWith("el:")&&Hi.test(e.slice(3)),Yo="el",Ut=(e,t)=>`slot:${e}/${t}`;var Hn=e=>e.pieces.filter(t=>!t.hidden),$n=e=>e.pieces.filter(t=>t.hidden),o1=e=>e.pieces.some(t=>t.hidden)?{...e,pieces:Hn(e)}:e,pt=e=>typeof e=="string"?e:e.kind,je=e=>typeof e=="string",s1=e=>xn.includes(e),gn=(e,t)=>t.block??e.blocks[pt(t.entry)];function Rr(e,t,n){let o=pt(n.entry),s=gn(t,n);if(!s)return`does not take "${o}"`;if(!e.scope)return t.kinds.includes(o)&&!n.block?null:`does not take "${o}"`;let r=e.scope[s];return r?r.kind!==o?`block "${s}" is not a ${o}`:Fi(e.scope,s,t.template)?null:`"${o}" cannot go in ${t.template}`:`has no block "${s}"`}function jn(e,t){return t==="wrapper"&&(e==="header"||e==="navigation")?"wrapper":`${e}:${t}`}var Co=(e,t)=>e.r-t.r||e.c-t.c,r1=e=>e.reduce((t,n)=>Math.max(t,n.r+n.h-1),0);function Ps(e){let t={cols:e.cols,gapX:e.gapX??12,gapY:e.gapY??8,rowMin:e.rowMin??0};return e.rows&&(t.rows=e.rows),t}function ji(e,t,n,o=s=>s.cell){let s=[],r=[];e.forEach((i,a)=>{let l=o(i,a),c=Ii(l!==void 0?l:n[pt(i.entry)],t);c&&!s.some(p=>Xo(p.cell,c))?s.push({...i,cell:c}):r.push(i)});for(let i of r){let a=r1(s.map(l=>l.cell))+1;a>Ge||s.push({...i,cell:{c:1,w:t,r:a,h:1}})}return s.sort((i,a)=>Co(i.cell,a.cell))}function _r(e,t){let n=Hn(e).map(({cell:d,layer:u,...h})=>h),o=$n(e).map(({cell:d,layer:u,...h})=>h);if(t.grid)return{pieces:[...ji(n,t.grid.cols,t.grid.place,()=>{}),...o],grid:Ps(t.grid)};let s=t.layout??Nl(t.default,t.axis),r=n.filter(d=>je(d.entry)).map(d=>d.id),i=t.default.filter(d=>r.includes(d)),l=r.every((d,u)=>d===i[u]&&s.cells[d])?s:Nl(n.map(d=>d.id),t.axis,s.cols),c=n.reduce((d,u)=>l.cells[u.id]?Math.max(d,l.cells[u.id].r+l.cells[u.id].h-1):d,0),p=n.map(d=>({...d,cell:{...l.cells[d.id]??{c:1,w:s.cols,r:++c,h:1}}}));return p.sort((d,u)=>Co(d.cell,u.cell)),{pieces:[...p,...o],grid:{...Ps(Zo),cols:s.cols}}}function Vn(e){let t=e.default.map(n=>({id:n,entry:n}));return e.grid?{pieces:ji(t,e.grid.cols,e.grid.place,()=>{}),grid:Ps(e.grid)}:{pieces:t}}function an(e,t,n,o){let s=e.parts[t];return(s&&e.layout?.boxes[Ut(s.part,o)])??Vn(n)}function i1(e,t){let n=e.parts[t],o={};if(!n)return o;let s=`slot:${n.part}/`;for(let[r,i]of Object.entries(e.layout?.boxes??{}))r.startsWith(s)&&(o[r.slice(s.length)]=i);return o}function zs(e,t){let n=e.parts[t],o=Object.fromEntries(Object.entries(i1(e,t)).map(([l,c])=>[l,o1(c)])),s=e.layout?.canvases?.[`${n.part}/main`],r=Object.keys(o).length?{...n,slots:o}:n,i=Object.fromEntries(Wt.flatMap(l=>{let c=e.layout?.canvases?.[`${n.part}/${l}`];return c?[[l,c]]:[]})),a=Object.keys(i).length?{...r,zones:i}:r;return s?{...a,canvas:s}:a}function Or(e,t,n){if(n){e.layout??={boxes:{}},e.layout.boxes[t]=n;return}e.layout&&(delete e.layout.boxes[t],Vi(e.layout)&&delete e.layout)}var Vi=e=>!Object.keys(e.boxes).length&&!e.page&&!Object.keys(e.canvases??{}).length;function Wi(e){let t=new Set(Object.values(e.parts).map(s=>s?.part)),n=s=>{let r=/^([\w-]+\.[\w-]+)\//.exec(s)?.[1];return!!r&&!t.has(r)};for(let s of Object.keys(e.layout?.boxes??{})){let r=/^slot:([^/]+)\//.exec(s);if(r&&!t.has(r[1])||s.startsWith("el:")&&n(s.slice(3))){Or(e,s,null);continue}let i=e.layout.boxes[s];i.pieces.some(a=>Ce(a.id)&&n(a.id.slice(3)))&&Or(e,s,{...i,pieces:i.pieces.filter(a=>!(Ce(a.id)&&n(a.id.slice(3))))})}let o=e.layout?.canvases;if(o){for(let s of Object.keys(o))t.has(s.slice(0,s.lastIndexOf("/")))||delete o[s];Object.keys(o).length||delete e.layout.canvases,Vi(e.layout)&&delete e.layout}}function bn(e,t){let n=Vo(e.layout?.page),o=e.parts.header?.part,s=o?t.parts[o]:void 0;if(!n.length||!o||!s||n.every(i=>s.slots[vo(i)]))return t;let r={...s.slots};for(let i of n)r[vo(i)]={...Si,kinds:[],blocks:{},default:[]};return{...t,parts:{...t.parts,[o]:{...s,slots:r}}}}function Gt(e,t){let n=bn(e,t),o=new Map;for(let s of Je){let r=e.parts[s],i=r&&n.parts[r.part];if(!(!r||!i))for(let[a,l]of Object.entries(i.slots)){let c=jn(s,l.template),p=o.get(c)??[];p.push({section:s,slot:a,def:l,arrangement:an(e,s,l,a)}),o.set(c,p)}}return o}function a1(e){let t=new Map;for(let n of e)for(let o of n.def.default)t.set(o,(t.get(o)??0)+1);return t}function Ui(e){let t=0;for(let n of e){let o=/^c(\d+)$/.exec(n.id);o&&(t=Math.max(t,Number(o[1])))}return`c${t+1}`}function Gi(e,t){let n=new Set(e.map(o=>o.id));if(!n.has(t))return t;for(let o=2;o<=t1;o++)if(!n.has(`${t}~${o}`))return`${t}~${o}`;return null}var Ns=e=>e.flatMap(t=>t.arrangement.pieces),l1=e=>e==="post_row"||e==="mini_profile"?["post_row","mini_profile"]:[e],Zi=(e,t)=>e.elements?.[t.replace(/~\d{1,2}@/,"@")];function c1(e,t,n){let o=n.split("@")[0],s=o.replace(/~\d{1,2}$/,""),r=/~(\d{1,2})$/.exec(o)?.[1];for(let[,i]of Gt(e,t))for(let{def:a,arrangement:l}of i)for(let c of l.pieces)if(gn(a,c)===s&&(r?c.id.endsWith(`~${r}`):!En.test(c.id)))return a.template;return null}function Pr(e,t,n,o,s,r){let i=Zi(t,n);if(!i)return`has no element ${n}`;if(!i.movable)return"stays where it is";if(!i.fits.includes(r.template))return`cannot go in ${r.template}`;let a=i.home??c1(e,t,n);return a&&!l1(a).includes(r.template)?`stays in ${a}`:i.inner?.includes(`${o}/${s}`)||i.home===null&&i.inner?.includes(s)?"cannot move inside itself":i.stay&&!i.stay.includes(`${o}/${s}`)?"is read by a script where it is":null}function Ir(e,t){for(let[n,o]of Object.entries(e.layout?.boxes??{})){let s=o.pieces.find(r=>r.id===`el:${t}`);if(s)return{key:n,piece:s}}return null}function Xi(e,t,n){let o=bn(e,t),s=[],r=new Map;for(let l of Je){let c=e.parts[l];if(!c)continue;let p=o.parts[c.part];if(!p){s.push(`${l}: unknown part ${c.part}`);continue}p.section!==l&&s.push(`${l}: ${c.part} is a ${p.section} part`),r.set(c.part,l)}for(let l of Object.keys(e.layout?.boxes??{})){if(l.startsWith("el:")){Ce(l)||s.push(`unknown box "${l}"`);continue}let c=/^slot:([^/]+)\/([\w-]+)$/.exec(l);c?r.has(c[1])?o.parts[c[1]]?.slots[c[2]]||s.push(`${c[1]} has no slot "${c[2]}"`):s.push(`box "${l}": ${c[1]} is not picked`):s.push(`unknown box "${l}"`)}for(let[l,c]of Gt(e,o)){if(n&&!n.has(l))continue;let{kept:p}=Ul(e,c);s.push(...d1(l,p,o,c))}let i=new Set;for(let[l,c]of Object.entries(e.layout?.boxes??{})){let p=/^slot:([^/]+)\/([\w-]+)$/.exec(l);for(let d of c.pieces){if(!Ce(d.id))continue;i.has(d.id)&&s.push(`"${d.id}" sits in two boxes`),i.add(d.id);let u=p?o.parts[p[1]]?.slots[p[2]]:void 0;if(p&&u&&o.elements){let h=Pr(e,o,d.id.slice(3),p[1],p[2],u);h&&s.push(`${l}: ${d.id} ${h}`)}!p&&!d.hidden&&s.push(`${l}: elements only rest hidden here`)}}for(let[l,c]of Object.entries(e.layout?.canvases??{}))for(let p of c.pieces)Ce(p.id)&&(i.has(p.id)&&s.push(`"${p.id}" sits in two boxes`),i.add(p.id),o.elements&&!o.elements[p.id.slice(3).replace(/~\d{1,2}@/,"@")]&&s.push(`canvas ${l}: ${p.id} is no element`));let a=e.layout?.page;return a&&s.push(...xr(a,Jo(e,o))),s}function Jo(e,t){let n=e.parts.navigation;return n&&t.parts[n.part]?.options?.includes("side")?"side":"bar"}function au(e,t){let n=e.layout?.page;if(!n||!xr(n,Jo(e,t)).length)return;let o=e.parts.navigation?.modifiers??{};n.regions=ki(Jo(e,t),{place:o.place,side:o.side}).regions}function Ul(e,t){let n=a=>e.layout?.canvases?.[`${e.parts[a]?.part}/main`],o=a=>Wt.flatMap(l=>e.layout?.canvases?.[`${e.parts[a]?.part}/${l}`]??[]),s=a=>!!jl[a.section]&&Wt.some(l=>!!e.layout?.canvases?.[`${e.parts[a.section]?.part}/${l}`]&&Fn(jl[a.section],l)===a.def.template),r=a=>s(a)||!!n(a.section)&&a.def.template==="wrapper"&&!/^box-/.test(a.slot)&&!a.def.list,i=[...new Set(t.filter(r).map(a=>a.section))];return{kept:t.filter(a=>!r(a)),drawn:i.flatMap(a=>[...n(a)?.pieces??[],...o(a).flatMap(l=>l.pieces)].map(l=>l.id))}}function d1(e,t,n,o=t){let s=[],r=a1(o),i=new Map,a=new Set;for(let{section:l,slot:c,def:p,arrangement:d}of t){let u=`${l}/${c}`,h=d.pieces;h.length>Dt&&s.push(`${u}: more than ${Dt} pieces`);let f=new Set;for(let m of h){let g=pt(m.entry);if(Ce(m.id)||g===Yo){(!Ce(m.id)||g!==Yo)&&s.push(`${u}: element piece "${m.id}" is malformed`),f.has(m.id)&&s.push(`${u}: id "${m.id}" is used twice`),f.add(m.id);continue}let w=Rr(n,p,m);w&&s.push(`${u}: ${w}`),m.block&&m.block===p.blocks[g]&&s.push(`${u}: "${m.id}" names the block it has anyway`),je(m.entry)?(s1(g)&&s.push(`${u}: "${g}" needs its settings`),(n1(m.id)!==g||!(Di.test(m.id)||En.test(m.id)))&&s.push(`${u}: piece "${g}" has id "${m.id}"`),m.id!==g&&n.scope?.[gn(p,m)??""]?.copyable===!1&&s.push(`${u}: "${g}" cannot be copied`),i.set(m.id,(i.get(m.id)??0)+1)):(Is.test(m.id)||s.push(`${u}: buyer-made piece has id "${m.id}"`),a.has(m.id)&&s.push(`${e}: id "${m.id}" is used twice`),a.add(m.id),m.settings&&s.push(`${u}: "${m.id}" takes no settings`)),f.has(m.id)&&s.push(`${u}: id "${m.id}" is used twice`),f.add(m.id)}for(let m of d.pieces){let g=m.phone;g&&(!g.hide&&g.order===void 0&&s.push(`${u}: "${m.id}" has an empty phone rule`),g.order!==void 0&&!(Number.isInteger(g.order)&&g.order>=0&&g.order<=Lp)&&s.push(`${u}: "${m.id}" has phone order ${g.order}`))}if(d.grid){let m=d.grid;m.cols>=1&&m.cols<=oo||s.push(`${u}: ${m.cols} columns`),m.rows!==void 0&&!(m.rows>=1&&m.rows<=Ge)&&s.push(`${u}: ${m.rows} rows`),m.gapX>=0&&m.gapX<=Ms&&m.gapY>=0&&m.gapY<=Ms||s.push(`${u}: gaps out of range`),m.rowMin>=0&&m.rowMin<=Ri||s.push(`${u}: row height out of range`),d.lined&&s.push(`${u}: a grid cannot be lined up`);let g=Hn(d);g.forEach((y,b)=>{let v=y.cell;if(!v)return s.push(`${u}: "${y.id}" has no cell`);(v.c<1||v.w<1||v.c+v.w-1>m.cols||v.r<1||v.h<1||v.r+v.h-1>Ge)&&s.push(`${u}: "${y.id}" sits outside the grid`);let k=g[b-1]?.cell;k&&Co(k,v)>0&&s.push(`${u}: pieces are not in reading order`)});for(let y of $n(d)){let b=y.cell;b&&(b.c<1||b.w<1||b.c+b.w-1>m.cols||b.r<1||b.h<1||b.r+b.h-1>Ge)&&s.push(`${u}: "${y.id}" sits outside the grid`)}for(let y of d.pieces)y.layer!==void 0&&!(Number.isInteger(y.layer)&&Math.abs(y.layer)<=fn)&&s.push(`${u}: "${y.id}" has layer ${y.layer}`);let w=d.pieces.findIndex(y=>y.hidden);w>=0&&d.pieces.slice(w).some(y=>!y.hidden)&&s.push(`${u}: hidden pieces come last`)}else{for(let m of d.pieces)m.cell&&s.push(`${u}: "${m.id}" has a cell in a flow spot`);for(let m of d.pieces)m.layer!==void 0&&s.push(`${u}: "${m.id}" has a layer in a flow spot`)}}for(let[l,c]of i)c>Math.max(1,r.get(l)??0)&&s.push(`${e}: "${l}" shows ${c} times`);return s}var Eo=class extends Error{},lu=(e,t)=>Jo(e,t);function Ki(e,t){if(e.layout?.page)return e.layout.page;let n=e.parts.navigation?.modifiers??{};return ki(lu(e,t),{place:n.place,side:n.side})}var p1=(e,t)=>JSON.stringify(e)===JSON.stringify(t);function u1(e,t,n){n.sizes&&!Object.keys(n.sizes).length&&delete n.sizes,n.sideWidth&&!Object.keys(n.sideWidth).length&&delete n.sideWidth;let{page:o,...s}=e.layout??{boxes:{}},r={...e,layout:s};if(!n.sizes&&!n.sideWidth&&p1(n.regions,Ki(r,t).regions)){e.layout&&(delete e.layout.page,Object.keys(e.layout.boxes).length||delete e.layout);return}e.layout??={boxes:{}},e.layout.page=n}function cu(e,t,n,o){let s=lu(e,n),r=structuredClone(Ki(e,n));switch(t.t){case"region":{if(!El(t.container,s).includes(t.region))throw new Eo(`${wr(t.container)} can't go in ${$s[t.region]}`);for(let l of mn)r.regions[l]=r.regions[l].filter(c=>c!==t.container);let a=r.regions[t.region];if(a.splice(Math.max(0,Math.min(t.index,a.length)),0,t.container),t.container==="navigation"&&s==="side"){let l=e.parts.navigation;l.modifiers={...l.modifiers,side:t.region}}o.push(`${wr(t.container)} moved to ${$s[t.region]}`);break}case"size":{let a={...r.sizes??{}};t.size&&Object.keys(t.size).length?a[t.container]=t.size:delete a[t.container],r.sizes=a;break}case"addBox":{let a=Zd(r);if(!a)throw new Eo("A page holds 8 boxes at most");let l=r.regions[t.region];l.splice(Math.max(0,Math.min(t.index,l.length)),0,a),o.push(`A new box in ${$s[t.region]}`);break}case"removeBox":{if(!mn.some(p=>r.regions[p].includes(t.container)))throw new Eo("That box is not on the page");let a=e.parts.header?.part,l=a?Ut(a,vo(t.container)):"",c=e.layout?.boxes[l];if(c&&Hn(c).length)throw new Eo("Move its pieces out first");for(let p of mn)r.regions[p]=r.regions[p].filter(d=>d!==t.container);r.sizes&&delete r.sizes[t.container],c&&delete e.layout.boxes[l];break}case"sideWidth":{let a={...r.sideWidth??{}};t.px===null?delete a[t.side]:a[t.side]=Math.round(t.px),r.sideWidth=a;break}}let i=xr(r,s);if(i.length)throw new Eo(i[0]);u1(e,n,r)}var du=e=>e instanceof Eo;function qi(e){let t=/^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(e);if(!t)throw new Error(`Not a 6-digit hex color: ${e}`);return{r:parseInt(t[1],16),g:parseInt(t[2],16),b:parseInt(t[3],16)}}function Fs(e){let t=e/255;return t<=.04045?t/12.92:Math.pow((t+.055)/1.055,2.4)}function Gl(e){let{r:t,g:n,b:o}=qi(e);return .2126*Fs(t)+.7152*Fs(n)+.0722*Fs(o)}function ot(e,t){let n=Gl(e),o=Gl(t),[s,r]=n>=o?[n,o]:[o,n];return(s+.05)/(r+.05)}function Bs(e){let{r:t,g:n,b:o}=qi(e),s=Fs(t),r=Fs(n),i=Fs(o),a=(s*.4124+r*.3576+i*.1805)/.95047,l=s*.2126+r*.7152+i*.0722,c=(s*.0193+r*.1192+i*.9505)/1.08883,p=f=>f>.008856?Math.cbrt(f):7.787*f+16/116,d=p(a),u=p(l),h=p(c);return{l:116*u-16,a:500*(d-u),b:200*(u-h)}}function pu({r:e,g:t,b:n}){let o=s=>Math.round(Math.max(0,Math.min(255,s))).toString(16).padStart(2,"0");return`#${o(e)}${o(t)}${o(n)}`}function Wn(e,t,n){let o=qi(e),s=qi(t);return pu({r:o.r+(s.r-o.r)*n,g:o.g+(s.g-o.g)*n,b:o.b+(s.b-o.b)*n})}function Ds(e,t,n=4.5){let s=t.every(r=>Gl(r)<.18)?"#ffffff":"#000000";for(let r=0;r<=100;r++){let i=Wn(e,s,r/100);if(t.every(a=>ot(i,a)>=n))return i}return s}function Qo(e,t,n,o=4.5){for(let s=0;s<=100;s++){let r=Wn(e,n,s/100);if(t.every(i=>ot(r,i)>=o))return r}return null}function Yi(e){let t=(e.l+16)/116,n=t+e.a/500,o=t-e.b/200,s=u=>u**3>.008856?u**3:(u-16/116)/7.787,r=s(n)*.95047,i=s(t),a=s(o)*1.08883,l=[r*3.2406+i*-1.5372+a*-.4986,r*-.9689+i*1.8758+a*.0415,r*.0557+i*-.204+a*1.057],[c,p,d]=l.map(u=>{let h=Math.max(0,Math.min(1,u));return 255*(h<=.0031308?12.92*h:1.055*h**(1/2.4)-.055)});return pu({r:c,g:p,b:d})}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var uu=class extends Event{constructor(e){super("wa-tab-hide",{bubbles:!0,cancelable:!1,composed:!0}),this.detail=e}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var hu=class extends Event{constructor(e){super("wa-tab-show",{bubbles:!0,cancelable:!1,composed:!0}),this.detail=e}};/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Ji=globalThis,Qi=Ji.ShadowRoot&&(Ji.ShadyCSS===void 0||Ji.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Zl=Symbol(),mu=new WeakMap,zr=class{constructor(t,n,o){if(this._$cssResult$=!0,o!==Zl)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=n}get styleSheet(){let t=this.o,n=this.t;if(Qi&&t===void 0){let o=n!==void 0&&n.length===1;o&&(t=mu.get(n)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),o&&mu.set(n,t))}return t}toString(){return this.cssText}},fu=e=>new zr(typeof e=="string"?e:e+"",void 0,Zl),Ee=(e,...t)=>{let n=e.length===1?e[0]:t.reduce((o,s,r)=>o+(i=>{if(i._$cssResult$===!0)return i.cssText;if(typeof i=="number")return i;throw Error("Value passed to 'css' function must be a 'css' function result: "+i+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(s)+e[r+1],e[0]);return new zr(n,e,Zl)},gu=(e,t)=>{if(Qi)e.adoptedStyleSheets=t.map(n=>n instanceof CSSStyleSheet?n:n.styleSheet);else for(let n of t){let o=document.createElement("style"),s=Ji.litNonce;s!==void 0&&o.setAttribute("nonce",s),o.textContent=n.cssText,e.appendChild(o)}},Xl=Qi?e=>e:e=>e instanceof CSSStyleSheet?(t=>{let n="";for(let o of t.cssRules)n+=o.cssText;return fu(n)})(e):e;/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var{is:h1,defineProperty:m1,getOwnPropertyDescriptor:f1,getOwnPropertyNames:g1,getOwnPropertySymbols:b1,getPrototypeOf:w1}=Object,ea=globalThis,bu=ea.trustedTypes,v1=bu?bu.emptyScript:"",y1=ea.reactiveElementPolyfillSupport,Nr=(e,t)=>e,Fr={toAttribute(e,t){switch(t){case Boolean:e=e?v1:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,t){let n=e;switch(t){case Boolean:n=e!==null;break;case Number:n=e===null?null:Number(e);break;case Object:case Array:try{n=JSON.parse(e)}catch{n=null}}return n}},ta=(e,t)=>!h1(e,t),wu={attribute:!0,type:String,converter:Fr,reflect:!1,useDefault:!1,hasChanged:ta};Symbol.metadata??=Symbol("metadata"),ea.litPropertyMetadata??=new WeakMap;var io=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,n=wu){if(n.state&&(n.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((n=Object.create(n)).wrapped=!0),this.elementProperties.set(t,n),!n.noAccessor){let o=Symbol(),s=this.getPropertyDescriptor(t,o,n);s!==void 0&&m1(this.prototype,t,s)}}static getPropertyDescriptor(t,n,o){let{get:s,set:r}=f1(this.prototype,t)??{get(){return this[n]},set(i){this[n]=i}};return{get:s,set(i){let a=s?.call(this);r?.call(this,i),this.requestUpdate(t,a,o)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??wu}static _$Ei(){if(this.hasOwnProperty(Nr("elementProperties")))return;let t=w1(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(Nr("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(Nr("properties"))){let n=this.properties,o=[...g1(n),...b1(n)];for(let s of o)this.createProperty(s,n[s])}let t=this[Symbol.metadata];if(t!==null){let n=litPropertyMetadata.get(t);if(n!==void 0)for(let[o,s]of n)this.elementProperties.set(o,s)}this._$Eh=new Map;for(let[n,o]of this.elementProperties){let s=this._$Eu(n,o);s!==void 0&&this._$Eh.set(s,n)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){let n=[];if(Array.isArray(t)){let o=new Set(t.flat(1/0).reverse());for(let s of o)n.unshift(Xl(s))}else t!==void 0&&n.push(Xl(t));return n}static _$Eu(t,n){let o=n.attribute;return o===!1?void 0:typeof o=="string"?o:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),this.renderRoot!==void 0&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){let t=new Map,n=this.constructor.elementProperties;for(let o of n.keys())this.hasOwnProperty(o)&&(t.set(o,this[o]),delete this[o]);t.size>0&&(this._$Ep=t)}createRenderRoot(){let t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return gu(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,n,o){this._$AK(t,o)}_$ET(t,n){let o=this.constructor.elementProperties.get(t),s=this.constructor._$Eu(t,o);if(s!==void 0&&o.reflect===!0){let r=(o.converter?.toAttribute!==void 0?o.converter:Fr).toAttribute(n,o.type);this._$Em=t,r==null?this.removeAttribute(s):this.setAttribute(s,r),this._$Em=null}}_$AK(t,n){let o=this.constructor,s=o._$Eh.get(t);if(s!==void 0&&this._$Em!==s){let r=o.getPropertyOptions(s),i=typeof r.converter=="function"?{fromAttribute:r.converter}:r.converter?.fromAttribute!==void 0?r.converter:Fr;this._$Em=s;let a=i.fromAttribute(n,r.type);this[s]=a??this._$Ej?.get(s)??a,this._$Em=null}}requestUpdate(t,n,o,s=!1,r){if(t!==void 0){let i=this.constructor;if(s===!1&&(r=this[t]),o??=i.getPropertyOptions(t),!((o.hasChanged??ta)(r,n)||o.useDefault&&o.reflect&&r===this._$Ej?.get(t)&&!this.hasAttribute(i._$Eu(t,o))))return;this.C(t,n,o)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(t,n,{useDefault:o,reflect:s,wrapped:r},i){o&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,i??n??this[t]),r!==!0||i!==void 0)||(this._$AL.has(t)||(this.hasUpdated||o||(n=void 0),this._$AL.set(t,n)),s===!0&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(n){Promise.reject(n)}let t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[s,r]of this._$Ep)this[s]=r;this._$Ep=void 0}let o=this.constructor.elementProperties;if(o.size>0)for(let[s,r]of o){let{wrapped:i}=r,a=this[s];i!==!0||this._$AL.has(s)||a===void 0||this.C(s,void 0,r,a)}}let t=!1,n=this._$AL;try{t=this.shouldUpdate(n),t?(this.willUpdate(n),this._$EO?.forEach(o=>o.hostUpdate?.()),this.update(n)):this._$EM()}catch(o){throw t=!1,this._$EM(),o}t&&this._$AE(n)}willUpdate(t){}_$AE(t){this._$EO?.forEach(n=>n.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(n=>this._$ET(n,this[n])),this._$EM()}updated(t){}firstUpdated(t){}};io.elementStyles=[],io.shadowRootOptions={mode:"open"},io[Nr("elementProperties")]=new Map,io[Nr("finalized")]=new Map,y1?.({ReactiveElement:io}),(ea.reactiveElementVersions??=[]).push("2.1.2");/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var ql=globalThis,vu=e=>e,na=ql.trustedTypes,yu=na?na.createPolicy("lit-html",{createHTML:e=>e}):void 0,Yl="$lit$",ao=`lit$${Math.random().toFixed(9).slice(2)}$`,Jl="?"+ao,x1=`<${Jl}>`,ns=document,Dr=()=>ns.createComment(""),Hr=e=>e===null||typeof e!="object"&&typeof e!="function",Ql=Array.isArray,$u=e=>Ql(e)||typeof e?.[Symbol.iterator]=="function",Kl=`[ 	
\f\r]`,Br=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,xu=/-->/g,ku=/>/g,es=RegExp(`>|${Kl}(?:([^\\s"'>=/]+)(${Kl}*=${Kl}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Su=/'/g,Cu=/"/g,Lu=/^(?:script|style|textarea|title)$/i,ec=e=>(t,...n)=>({_$litType$:e,strings:t,values:n}),fe=ec(1),Au=ec(2),Mu=ec(3),Lt=Symbol.for("lit-noChange"),Ze=Symbol.for("lit-nothing"),Eu=new WeakMap,ts=ns.createTreeWalker(ns,129);function Tu(e,t){if(!Ql(e)||!e.hasOwnProperty("raw"))throw Error("invalid template strings array");return yu!==void 0?yu.createHTML(t):t}var Ou=(e,t)=>{let n=e.length-1,o=[],s,r=t===2?"<svg>":t===3?"<math>":"",i=Br;for(let a=0;a<n;a++){let l=e[a],c,p,d=-1,u=0;for(;u<l.length&&(i.lastIndex=u,p=i.exec(l),p!==null);)u=i.lastIndex,i===Br?p[1]==="!--"?i=xu:p[1]!==void 0?i=ku:p[2]!==void 0?(Lu.test(p[2])&&(s=RegExp("</"+p[2],"g")),i=es):p[3]!==void 0&&(i=es):i===es?p[0]===">"?(i=s??Br,d=-1):p[1]===void 0?d=-2:(d=i.lastIndex-p[2].length,c=p[1],i=p[3]===void 0?es:p[3]==='"'?Cu:Su):i===Cu||i===Su?i=es:i===xu||i===ku?i=Br:(i=es,s=void 0);let h=i===es&&e[a+1].startsWith("/>")?" ":"";r+=i===Br?l+x1:d>=0?(o.push(c),l.slice(0,d)+Yl+l.slice(d)+ao+h):l+ao+(d===-2?a:h)}return[Tu(e,r+(e[n]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),o]},jr=class e{constructor({strings:t,_$litType$:n},o){let s;this.parts=[];let r=0,i=0,a=t.length-1,l=this.parts,[c,p]=Ou(t,n);if(this.el=e.createElement(c,o),ts.currentNode=this.el.content,n===2||n===3){let d=this.el.content.firstChild;d.replaceWith(...d.childNodes)}for(;(s=ts.nextNode())!==null&&l.length<a;){if(s.nodeType===1){if(s.hasAttributes())for(let d of s.getAttributeNames())if(d.endsWith(Yl)){let u=p[i++],h=s.getAttribute(d).split(ao),f=/([.?@])?(.*)/.exec(u);l.push({type:1,index:r,name:f[2],strings:h,ctor:f[1]==="."?sa:f[1]==="?"?ra:f[1]==="@"?ia:ss}),s.removeAttribute(d)}else d.startsWith(ao)&&(l.push({type:6,index:r}),s.removeAttribute(d));if(Lu.test(s.tagName)){let d=s.textContent.split(ao),u=d.length-1;if(u>0){s.textContent=na?na.emptyScript:"";for(let h=0;h<u;h++)s.append(d[h],Dr()),ts.nextNode(),l.push({type:2,index:++r});s.append(d[u],Dr())}}}else if(s.nodeType===8)if(s.data===Jl)l.push({type:2,index:r});else{let d=-1;for(;(d=s.data.indexOf(ao,d+1))!==-1;)l.push({type:7,index:r}),d+=ao.length-1}r++}}static createElement(t,n){let o=ns.createElement("template");return o.innerHTML=t,o}};function os(e,t,n=e,o){if(t===Lt)return t;let s=o!==void 0?n._$Co?.[o]:n._$Cl,r=Hr(t)?void 0:t._$litDirective$;return s?.constructor!==r&&(s?._$AO?.(!1),r===void 0?s=void 0:(s=new r(e),s._$AT(e,n,o)),o!==void 0?(n._$Co??=[])[o]=s:n._$Cl=s),s!==void 0&&(t=os(e,s._$AS(e,t.values),s,o)),t}var oa=class{constructor(t,n){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=n}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){let{el:{content:n},parts:o}=this._$AD,s=(t?.creationScope??ns).importNode(n,!0);ts.currentNode=s;let r=ts.nextNode(),i=0,a=0,l=o[0];for(;l!==void 0;){if(i===l.index){let c;l.type===2?c=new Hs(r,r.nextSibling,this,t):l.type===1?c=new l.ctor(r,l.name,l.strings,this,t):l.type===6&&(c=new aa(r,this,t)),this._$AV.push(c),l=o[++a]}i!==l?.index&&(r=ts.nextNode(),i++)}return ts.currentNode=ns,s}p(t){let n=0;for(let o of this._$AV)o!==void 0&&(o.strings!==void 0?(o._$AI(t,o,n),n+=o.strings.length-2):o._$AI(t[n])),n++}},Hs=class e{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,n,o,s){this.type=2,this._$AH=Ze,this._$AN=void 0,this._$AA=t,this._$AB=n,this._$AM=o,this.options=s,this._$Cv=s?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode,n=this._$AM;return n!==void 0&&t?.nodeType===11&&(t=n.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,n=this){t=os(this,t,n),Hr(t)?t===Ze||t==null||t===""?(this._$AH!==Ze&&this._$AR(),this._$AH=Ze):t!==this._$AH&&t!==Lt&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):$u(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==Ze&&Hr(this._$AH)?this._$AA.nextSibling.data=t:this.T(ns.createTextNode(t)),this._$AH=t}$(t){let{values:n,_$litType$:o}=t,s=typeof o=="number"?this._$AC(t):(o.el===void 0&&(o.el=jr.createElement(Tu(o.h,o.h[0]),this.options)),o);if(this._$AH?._$AD===s)this._$AH.p(n);else{let r=new oa(s,this),i=r.u(this.options);r.p(n),this.T(i),this._$AH=r}}_$AC(t){let n=Eu.get(t.strings);return n===void 0&&Eu.set(t.strings,n=new jr(t)),n}k(t){Ql(this._$AH)||(this._$AH=[],this._$AR());let n=this._$AH,o,s=0;for(let r of t)s===n.length?n.push(o=new e(this.O(Dr()),this.O(Dr()),this,this.options)):o=n[s],o._$AI(r),s++;s<n.length&&(this._$AR(o&&o._$AB.nextSibling,s),n.length=s)}_$AR(t=this._$AA.nextSibling,n){for(this._$AP?.(!1,!0,n);t!==this._$AB;){let o=vu(t).nextSibling;vu(t).remove(),t=o}}setConnected(t){this._$AM===void 0&&(this._$Cv=t,this._$AP?.(t))}},ss=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,n,o,s,r){this.type=1,this._$AH=Ze,this._$AN=void 0,this.element=t,this.name=n,this._$AM=s,this.options=r,o.length>2||o[0]!==""||o[1]!==""?(this._$AH=Array(o.length-1).fill(new String),this.strings=o):this._$AH=Ze}_$AI(t,n=this,o,s){let r=this.strings,i=!1;if(r===void 0)t=os(this,t,n,0),i=!Hr(t)||t!==this._$AH&&t!==Lt,i&&(this._$AH=t);else{let a=t,l,c;for(t=r[0],l=0;l<r.length-1;l++)c=os(this,a[o+l],n,l),c===Lt&&(c=this._$AH[l]),i||=!Hr(c)||c!==this._$AH[l],c===Ze?t=Ze:t!==Ze&&(t+=(c??"")+r[l+1]),this._$AH[l]=c}i&&!s&&this.j(t)}j(t){t===Ze?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}},sa=class extends ss{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===Ze?void 0:t}},ra=class extends ss{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==Ze)}},ia=class extends ss{constructor(t,n,o,s,r){super(t,n,o,s,r),this.type=5}_$AI(t,n=this){if((t=os(this,t,n,0)??Ze)===Lt)return;let o=this._$AH,s=t===Ze&&o!==Ze||t.capture!==o.capture||t.once!==o.once||t.passive!==o.passive,r=t!==Ze&&(o===Ze||s);s&&this.element.removeEventListener(this.name,this,o),r&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}},aa=class{constructor(t,n,o){this.element=t,this.type=6,this._$AN=void 0,this._$AM=n,this.options=o}get _$AU(){return this._$AM._$AU}_$AI(t){os(this,t)}},Ru={M:Yl,P:ao,A:Jl,C:1,L:Ou,R:oa,D:$u,V:os,I:Hs,H:ss,N:ra,U:ia,B:sa,F:aa},k1=ql.litHtmlPolyfillSupport;k1?.(jr,Hs),(ql.litHtmlVersions??=[]).push("3.3.3");var _u=(e,t,n)=>{let o=n?.renderBefore??t,s=o._$litPart$;if(s===void 0){let r=n?.renderBefore??null;o._$litPart$=s=new Hs(t.insertBefore(Dr(),r),r,void 0,n??{})}return s._$AI(e),s};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var tc=globalThis,$o=class extends io{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){let n=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=_u(n,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return Lt}};$o._$litElement$=!0,$o.finalized=!0,tc.litElementHydrateSupport?.({LitElement:$o});var S1=tc.litElementPolyfillSupport;S1?.({LitElement:$o});(tc.litElementVersions??=[]).push("4.2.2");/**
 * @license
 * Copyright 2022 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Pu=Ee`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function C1(e,t){return{top:Math.round(e.getBoundingClientRect().top-t.getBoundingClientRect().top),left:Math.round(e.getBoundingClientRect().left-t.getBoundingClientRect().left)}}function rs(e,t,n="vertical",o="smooth"){let s=C1(e,t),r=s.top+t.scrollTop,i=s.left+t.scrollLeft,a=t.scrollLeft,l=t.scrollLeft+t.offsetWidth,c=t.scrollTop,p=t.scrollTop+t.offsetHeight;(n==="horizontal"||n==="both")&&(i<a?t.scrollTo({left:i,behavior:o}):i+e.clientWidth>l&&t.scrollTo({left:i-t.offsetWidth+e.clientWidth,behavior:o})),(n==="vertical"||n==="both")&&(r<c?t.scrollTo({top:r,behavior:o}):r+e.clientHeight>p&&t.scrollTo({top:r-t.offsetHeight+e.clientHeight,behavior:o}))}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function $e(e,t){let n={waitUntilFirstUpdate:!1,...t};return(o,s)=>{let{update:r}=o,i=Array.isArray(e)?e:[e];o.update=function(a){i.forEach(l=>{let c=l;if(a.has(c)){let p=a.get(c),d=this[c];p!==d&&(!n.waitUntilFirstUpdate||this.hasUpdated)&&this[s](p,d)}}),r.call(this,a)}}}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var E1=Object.defineProperty,$1=Object.getOwnPropertyDescriptor,Iu=e=>{throw TypeError(e)},x=(e,t,n,o)=>{for(var s=o>1?void 0:o?$1(t,n):t,r=e.length-1,i;r>=0;r--)(i=e[r])&&(s=(o?i(t,n,s):i(s))||s);return o&&s&&E1(t,n,s),s},zu=(e,t,n)=>t.has(e)||Iu("Cannot "+n),Nu=(e,t,n)=>(zu(e,t,"read from private field"),n?n.call(e):t.get(e)),Fu=(e,t,n)=>t.has(e)?Iu("Cannot add the same private member more than once"):t instanceof WeakSet?t.add(e):t.set(e,n),Bu=(e,t,n,o)=>(zu(e,t,"write to private field"),o?o.call(e,n):t.set(e,n),n);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Be=e=>(t,n)=>{n!==void 0?n.addInitializer(()=>{customElements.define(e,t)}):customElements.define(e,t)};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var L1={attribute:!0,type:String,converter:Fr,reflect:!1,hasChanged:ta},A1=(e=L1,t,n)=>{let{kind:o,metadata:s}=n,r=globalThis.litPropertyMetadata.get(s);if(r===void 0&&globalThis.litPropertyMetadata.set(s,r=new Map),o==="setter"&&((e=Object.create(e)).wrapped=!0),r.set(n.name,e),o==="accessor"){let{name:i}=n;return{set(a){let l=t.get.call(this);t.set.call(this,a),this.requestUpdate(i,l,e,!0,a)},init(a){return a!==void 0&&this.C(i,void 0,e,a),a}}}if(o==="setter"){let{name:i}=n;return function(a){let l=this[i];t.call(this,a),this.requestUpdate(i,l,e,!0,a)}}throw Error("Unsupported decorator location: "+o)};function E(e){return(t,n)=>typeof n=="object"?A1(e,t,n):((o,s,r)=>{let i=s.hasOwnProperty(r);return s.constructor.createProperty(r,o),i?Object.getOwnPropertyDescriptor(s,r):void 0})(e,t,n)}/**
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
 */var is=(e,t,n)=>(n.configurable=!0,n.enumerable=!0,Reflect.decorate&&typeof t!="object"&&Object.defineProperty(e,t,n),n);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function Se(e,t){return(n,o,s)=>{let r=i=>i.renderRoot?.querySelector(e)??null;if(t){let{get:i,set:a}=typeof o=="object"?n:s??(()=>{let l=Symbol();return{get(){return this[l]},set(c){this[l]=c}}})();return is(n,o,{get(){let l=i.call(this);return l===void 0&&(l=r(this),(l!==null||this.hasUpdated)&&a.call(this,l)),l}})}return is(n,o,{get(){return r(this)}})}}/**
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
 *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var M1=Ee`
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
`,T1=/;\s+$/;function O1(e){return e.replace(/[A-Z]/g,t=>`-${t.toLowerCase()}`)}function Du(e){let{property:t,value:n,element:o}=e;if(n){let s=o.getAttribute("style")||"";s&&(s.match(T1)||(s+=";"),s+=" ");let r=`${t}: ${n}`;return s.includes(r)?void 0:`${s}${r};`}return null}var la,Xe=class extends $o{constructor(){super(),Fu(this,la,!1),this.initialReflectedProperties=new Map,this.didSSR=!!this.shadowRoot,this.customStates={set:(t,n)=>{if(this.internals?.states)try{n?this.internals.states.add(t):this.internals.states.delete(t)}catch(o){if(String(o).includes("must start with '--'"))console.error("Your browser implements an outdated version of CustomStateSet. Consider using a polyfill");else throw o}},has:t=>{if(!this.internals?.states)return!1;try{return this.internals.states.has(t)}catch{return!1}}};try{this.internals=this.attachInternals()}catch{console.error("Element internals are not supported in your browser. Consider using a polyfill")}this.customStates.set("wa-defined",!0);let e=this.constructor;for(let[t,n]of e.elementProperties)n.default==="inherit"&&n.initial!==void 0&&typeof t=="string"&&this.customStates.set(`initial-${t}-${n.initial}`,!0)}static get styles(){let e=Array.isArray(this.css)?this.css:this.css?[this.css]:[];return[M1,...e]}connectedCallback(){super.connectedCallback(),this.didSSR||this.shadowRoot?.prepend(document.createComment(` Web Awesome: https://webawesome.com/docs/components/${this.localName.replace("wa-","")} `)),this.didSSR&&this.updateComplete.then(()=>{this.shadowRoot?.prepend(document.createComment(` Web Awesome: https://webawesome.com/docs/components/${this.localName.replace("wa-","")} `))})}attributeChangedCallback(e,t,n){Nu(this,la)||(this.constructor.elementProperties.forEach((o,s)=>{o.reflect&&this[s]!=null&&this.initialReflectedProperties.set(s,this[s])}),Bu(this,la,!0)),super.attributeChangedCallback(e,t,n)}willUpdate(e){super.willUpdate(e),this.initialReflectedProperties.forEach((t,n)=>{e.has(n)&&this[n]==null&&(this[n]=t)})}firstUpdated(e){super.firstUpdated(e),this.didSSR&&this.shadowRoot?.querySelectorAll("slot").forEach(t=>{t.dispatchEvent(new Event("slotchange",{bubbles:!0,composed:!1,cancelable:!1}))})}update(e){try{super.update(e)}catch(t){if(this.didSSR&&!this.hasUpdated){let n=new Event("lit-hydration-error",{bubbles:!0,composed:!0,cancelable:!1});n.error=t,this.dispatchEvent(n)}throw t}}setStyle(e,t){if(!this.style){let n=Du({property:O1(e),value:t,element:this});n&&this.setAttribute("style",n);return}this.style[e]=t}setStyleProperty(e,t){if(!this.style){let n=Du({property:e,value:t,element:this});n&&this.setAttribute("style",n);return}this.style.setProperty(e,t)}relayNativeEvent(e,t){e.stopImmediatePropagation(),this.dispatchEvent(new e.constructor(e.type,{...e,...t}))}};la=new WeakMap;x([E()],Xe.prototype,"dir",2);x([E()],Xe.prototype,"lang",2);x([E({type:Boolean,reflect:!0,attribute:"did-ssr"})],Xe.prototype,"didSSR",2);var nc=new Set,js=new Map,lo,oc="ltr",sc="en",Hu=typeof MutationObserver<"u"&&typeof document<"u"&&typeof document.documentElement<"u";if(Hu){let e=new MutationObserver(ju);oc=document.documentElement.dir||"ltr",sc=document.documentElement.lang||navigator.language,e.observe(document.documentElement,{attributes:!0,attributeFilter:["dir","lang"]})}function Vr(...e){e.map(t=>{let n=t.$code.toLowerCase();js.has(n)?js.set(n,Object.assign(Object.assign({},js.get(n)),t)):js.set(n,t),lo||(lo=t)}),ju()}function ju(){Hu&&(oc=document.documentElement.dir||"ltr",sc=document.documentElement.lang||navigator.language),[...nc.keys()].map(e=>{typeof e.requestUpdate=="function"&&e.requestUpdate()})}var ca=class{constructor(t){this.host=t,this.host.addController(this)}hostConnected(){nc.add(this.host)}hostDisconnected(){nc.delete(this.host)}dir(){return`${this.host.dir||oc}`.toLowerCase()}lang(){let t=`${this.host.lang||sc}`.toLowerCase().replace(/_/g,"-");try{return new Intl.Locale(t),t}catch{return lo?lo.$code.toLowerCase():"en"}}getTranslationData(t){var n,o;let s;try{s=new Intl.Locale(t.replace(/_/g,"-"))}catch{return{locale:void 0,language:"",region:"",primary:void 0,secondary:void 0}}let r=s.language.toLowerCase(),i=(o=(n=s.region)===null||n===void 0?void 0:n.toLowerCase())!==null&&o!==void 0?o:"",a=js.get(`${r}-${i}`),l=js.get(r);return{locale:s,language:r,region:i,primary:a,secondary:l}}exists(t,n){var o;let{primary:s,secondary:r}=this.getTranslationData((o=n.lang)!==null&&o!==void 0?o:this.lang());return n=Object.assign({includeFallback:!1},n),!!(s&&s[t]||r&&r[t]||n.includeFallback&&lo&&lo[t])}term(t,...n){let{primary:o,secondary:s}=this.getTranslationData(this.lang()),r;if(o&&o[t])r=o[t];else if(s&&s[t])r=s[t];else if(lo&&lo[t])r=lo[t];else return console.error(`No translation found for: ${String(t)}`),String(t);return typeof r=="function"?r(...n):r}date(t,n){return t=new Date(t),new Intl.DateTimeFormat(this.lang(),n).format(t)}number(t,n){return t=Number(t),isNaN(t)?"":new Intl.NumberFormat(this.lang(),n).format(t)}relativeTime(t,n,o){return new Intl.RelativeTimeFormat(this.lang(),o).format(t,n)}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Vu={$code:"en",$name:"English",$dir:"ltr",alignCenter:"Align center",alignEnd:"Align end",alignJustify:"Justify",alignment:"Alignment",alignStart:"Align start",allTagsRemoved:"All tags removed",alternativeText:"Alternative text",am:"AM",apply:"Apply",autosizeColumn:"Autosize column",blockquote:"Blockquote",bold:"Bold",bulletList:"Bulleted list",caption:"Caption",captions:"Captions",carousel:"Carousel",cell:"Cell",chooseDate:"Choose date",chooseDecade:"Choose decade",chooseMonth:"Choose month",chooseTime:"Choose time",chooseYear:"Choose year",clearEntry:"Clear entry",clearFilter:"Clear filter",clearFormatting:"Clear formatting",clearSort:"Clear sort",close:"Close",closeCalendar:"Close calendar",closeTimeInput:"Close time picker",code:"Code",codeBlock:"Code block",collapseRow:"Collapse row",colorBlue:"Blue",colorGray:"Gray",colorGreen:"Green",colorOrange:"Orange",colorPink:"Pink",colorPurple:"Purple",colorRed:"Red",colorYellow:"Yellow",column:"Column",columnMenu:"Column options",columnMovedToPosition:(e,t,n)=>`${e} moved to position ${t} of ${n}`,columns:"Columns",compactPageXOfY:(e,t)=>`${e} of ${t}`,completed:"Completed",copied:"Copied",copy:"Copy",createOption:e=>`Create "${e}"`,currentlyPlaying:"currently playing",currentValue:"Current value",date:"Date",datePickerKeyboardHelp:"Use arrow keys to change values; press Alt+Down Arrow to open the calendar.",day:"Day",dayPeriod:"AM/PM",decrement:"Decrement",deleteColumn:"Delete column",deleteRow:"Delete row",deleteTable:"Delete table",deselectAllRows:"Deselect all rows",disabled:"Disabled",dropFileHere:"Drop file here or click to browse",dropFilesHere:"Drop files here or click to browse",editEmbed:"Edit embed",editImage:"Edit image",editLink:"Edit link",embed:"Embed",embedPlaceholder:"Paste a URL or embed code",embedRemoved:"Embed removed",embedUrl:"Embed URL",empty:"Empty",endDate:"End date",enterAtLeastNumCharacters:e=>`Enter at least ${e} characters`,enterFullscreen:"Enter fullscreen",enterUpToNumCharacters:e=>`Enter up to ${e} characters`,error:"Error",exitFullscreen:"Exit fullscreen",expandRow:"Expand row",filterByColumn:e=>`Filter by ${e}`,filterFrom:"From",filterMax:"Max",filterMin:"Min",filterTo:"To",firstPage:"First page",formatMenu:"More formatting",formatting:"Formatting",goToSlide:(e,t)=>`Go to slide ${e} of ${t}`,heading:"Heading",headingLevel:e=>`Heading ${e}`,hideColumn:"Hide column",hidePassword:"Hide password",highlight:"Highlight",highlightColor:"Highlight color",horizontalRule:"Horizontal rule",hour:"Hour",image:"Image",imageRemoved:"Image removed",imageUrl:"Image URL",incompleteDate:"Enter a valid date.",increment:"Increment",indent:"Indent",inlineWithText:"In line with text",insertColumnAfter:"Insert column after",insertColumnBefore:"Insert column before",insertEmbed:"Insert embed",insertImage:"Insert image",insertLink:"Insert link",insertRowAbove:"Insert row above",insertRowBelow:"Insert row below",insertTable:"Insert table",insertTableOfSize:(e,t)=>`Insert ${e} by ${t} table`,italic:"Italic",jumpBackwardX:e=>`Jump back ${e} pages`,jumpForwardX:e=>`Jump forward ${e} pages`,keyAlt:"Alt",keyCtrl:"Ctrl",keyShift:"Shift",lastPage:"Last page",lightbox:"Lightbox",link:"Link",linkRemoved:"Link removed",linkUrl:"Link URL",lists:"Lists",loading:"Loading",locked:"Locked",mediaLoadError:"Unable to load media",mergeCells:"Merge cells",minute:"Minute",month:"Month",moreOptions:"More Options",moveColumnAfter:"Move column after",moveColumnBefore:"Move column before",moveRowDown:"Move row down",moveRowUp:"Move row up",mute:"Mute",nextDecade:"Next decade",nextMonth:"Next month",nextPage:"Next page",nextSlide:"Next slide",nextVideo:"Next Video",nextYear:"Next year",noColor:"No color",noData:"No data",noOptions:"No options",noResults:"No matching results",noSuggestions:"No suggestions",notCompleted:"Not completed",now:"Now",numCharacters:e=>e===1?"1 character":`${e} characters`,numCharactersRemaining:e=>e===1?"1 character remaining":`${e} characters remaining`,numOptionsAvailable:e=>e===0?"No options available":e===1?"1 option available":`${e} options available`,numOptionsSelected:e=>e===0?"No options selected":e===1?"1 option selected":`${e} options selected`,numRowsCopied:e=>e===1?"1 row copied":`${e} rows copied`,numRowsSelected:e=>e===1?"1 row selected":`${e} rows selected`,openInNewTab:"Open in new tab",openLink:"Open link",optionPosition:(e,t,n)=>`${e}, ${t} of ${n}`,optionsLoadError:"Options could not be loaded",orderedList:"Numbered list",outdent:"Outdent",pageXOfY:(e,t)=>`Page ${e} of ${t}`,pagination:"Pagination",paragraph:"Paragraph",pasteAsPlainText:"Paste as plain text",pause:"Pause",pauseAnimation:"Pause animation",pictureInPicture:"Picture in picture",pinLeft:"Pin left",pinRight:"Pin right",play:"Play",playAnimation:"Play animation",playbackSpeed:"Playback speed",playlist:"Playlist",pm:"PM",previousDecade:"Previous decade",previousMonth:"Previous month",previousPage:"Previous page",previousSlide:"Previous slide",previousVideo:"Previous video",previousYear:"Previous year",progress:"Progress",rangeTooLong:e=>e===1?"Select a range no longer than 1 day":`Select a range no longer than ${e} days`,rangeTooShort:e=>e===1?"Select a range at least 1 day long":`Select a range at least ${e} days long`,readonly:"Read-only",redo:"Redo",remove:"Remove",removeLink:"Remove link",resetColumns:"Reset columns",resize:"Resize",resizeColumn:"Resize column",row:"Row",rowsAndColumns:(e,t)=>`${e} rows, ${t} columns`,rowsPerPage:"Rows per page",scrollableRegion:"Scrollable region",scrollToEnd:"Scroll to end",scrollToStart:"Scroll to start",search:"Search",second:"Second",seek:"Seek",seekProgress:(e,t)=>`${e} of ${t}`,selectAColorFromTheScreen:"Select a color from the screen",selectAllRows:"Select all rows",selectCell:"Select cell",selected:"Selected",selectedDateLabel:e=>`Selected: ${e}`,selectedRangeLabel:e=>`Selected range: ${e}`,selectGroup:"Select group",selectionCleared:"Selection cleared",selectRow:"Select row",selectTable:"Select table",showingNofMRows:(e,t)=>`Showing ${e} of ${t} rows`,showingXtoYofZ:(e,t,n)=>`${e}\u2013${t} of ${n}`,showPassword:"Show password",slideNum:e=>`Slide ${e}`,sortAscending:"Sort ascending",sortColumn:"Sort column",sortDescending:"Sort descending",splitCell:"Split cell",startDate:"Start date",steps:"Steps",stepXOfY:(e,t)=>`Step ${e} of ${t}`,strikethrough:"Strikethrough",subscript:"Subscript",suggestions:"Suggestions",suggestionsAvailable:e=>e===1?"1 suggestion available":`${e} suggestions available`,suggestionsLoadError:"Suggestions could not be loaded",superscript:"Superscript",tableInserted:"Table inserted",tableOptions:"Table options",tableSize:"Table size",tagAdded:e=>`${e} added`,tagAlreadyAdded:e=>`${e} is already added`,tagInputKeyboardHelp:"Press Backspace or Delete to remove this tag.",tagRemoved:e=>`${e} removed`,textColor:"Text color",textStyle:"Text style",time:"Time",timeInputKeyboardHelp:"Use arrow keys to change values; press Alt+Down Arrow to open the time picker.",title:"Title",today:"Today",toggleColorFormat:"Toggle color format",toggleHeaderColumn:"Header column",toggleHeaderRow:"Header row",tooFewTags:e=>e===1?"Add at least 1 tag":`Add at least ${e} tags`,tooManyTags:e=>e===1?"Add no more than 1 tag":`Add no more than ${e} tags`,underline:"Underline",undo:"Undo",unmute:"Unmute",unpin:"Unpin",unpinColumn:"Unpin column",url:"URL",videoPlayer:"Video player",volume:"Volume",wrapTextEnd:"Image at end, text wraps",wrapTextStart:"Image at start, text wraps",year:"Year",zoomIn:"Zoom in",zoomOut:"Zoom out"};Vr(Vu);var Wu=Vu;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ft=class extends ca{lang(){return this.host.didSSR&&!this.host.hasUpdated?this.host.lang||"en":super.lang()}};Vr(Wu);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var ln={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},Lo=e=>(...t)=>({_$litDirective$:e,values:t}),Un=class{constructor(t){}get _$AU(){return this._$AM._$AU}_$AT(t,n,o){this._$Ct=t,this._$AM=n,this._$Ci=o}_$AS(t,n){return this.update(t,n)}update(t,n){return this.render(...n)}};/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Ke=Lo(class extends Un{constructor(e){if(super(e),e.type!==ln.ATTRIBUTE||e.name!=="class"||e.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(e){return" "+Object.keys(e).filter(t=>e[t]).join(" ")+" "}update(e,[t]){if(this.st===void 0){this.st=new Set,e.strings!==void 0&&(this.nt=new Set(e.strings.join(" ").split(/\s/).filter(o=>o!=="")));for(let o in t)t[o]&&!this.nt?.has(o)&&this.st.add(o);return this.render(t)}let n=e.element.classList;for(let o of this.st)o in t||(n.remove(o),this.st.delete(o));for(let o in t){let s=!!t[o];s===this.st.has(o)||this.nt?.has(o)||(s?(n.add(o),this.st.add(o)):(n.remove(o),this.st.delete(o)))}return Lt}});/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var nn=class extends Xe{constructor(){super(...arguments),this.tabs=[],this.focusableTabs=[],this.panels=[],this.localize=new ft(this),this.hasScrollControls=!1,this.active="",this.placement="top",this.activation="auto",this.withoutScrollControls=!1}connectedCallback(){super.connectedCallback(),!!1&&(this.resizeObserver=new ResizeObserver(()=>{this.updateScrollControls()}),this.mutationObserver=new MutationObserver(e=>{e.some(n=>!["aria-labelledby","aria-controls"].includes(n.attributeName))&&setTimeout(()=>this.setAriaLabels());let t=e.filter(n=>n.target.closest("wa-tab-group")===this);if(t.some(n=>n.attributeName==="disabled"))this.syncTabsAndPanels();else if(t.some(n=>n.attributeName==="active")){let o=t.filter(s=>s.attributeName==="active"&&s.target.tagName.toLowerCase()==="wa-tab").map(s=>s.target).find(s=>s.active);o&&o.closest("wa-tab-group")===this&&this.setActiveTab(o)}}),this.updateComplete.then(()=>{this.syncTabsAndPanels(),this.mutationObserver.observe(this,{attributes:!0,childList:!0,subtree:!0}),this.resizeObserver.observe(this.nav);let e=this.getActiveTab()??this.tabs[0];this.active&&(e=this.tabs.find(n=>n.panel===this.active)??e),e&&this.setActiveTab(e,{emitEvents:!1,scroll:!1}),new IntersectionObserver((n,o)=>{n[0].intersectionRatio>0&&(this.activeTab&&["top","bottom"].includes(this.placement)&&rs(this.activeTab,this.nav,"horizontal","auto"),o.unobserve(n[0].target))}).observe(this.tabGroup)}))}disconnectedCallback(){super.disconnectedCallback(),this.mutationObserver?.disconnect(),this.nav&&this.resizeObserver?.unobserve(this.nav)}getAllTabs(){return[...this.shadowRoot.querySelector('slot[name="nav"]').assignedElements()].filter(t=>t.tagName.toLowerCase()==="wa-tab")}getAllPanels(){return[...this.defaultSlot.assignedElements()].filter(e=>e.tagName.toLowerCase()==="wa-tab-panel")}getActiveTab(){return this.tabs.find(e=>e.active)}handleClick(e){let n=e.target.closest("wa-tab");n?.closest("wa-tab-group")===this&&n!==null&&this.setActiveTab(n,{scrollBehavior:"smooth"})}handleKeyDown(e){let n=e.target.closest("wa-tab");if(n?.closest("wa-tab-group")===this){if(["Enter"," "].includes(e.key)){n!==null&&(this.setActiveTab(n,{scrollBehavior:"smooth"}),e.preventDefault());return}if(["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Home","End"].includes(e.key)){let s=this.tabs.find(a=>a.matches(":focus")),r=this.localize.dir()==="rtl",i=null;if(s?.tagName.toLowerCase()==="wa-tab"){if(e.key==="Home")i=this.focusableTabs[0];else if(e.key==="End")i=this.focusableTabs[this.focusableTabs.length-1];else if(["top","bottom"].includes(this.placement)&&e.key===(r?"ArrowRight":"ArrowLeft")||["start","end"].includes(this.placement)&&e.key==="ArrowUp"){let a=this.tabs.findIndex(l=>l===s);i=this.findNextFocusableTab(a,"backward")}else if(["top","bottom"].includes(this.placement)&&e.key===(r?"ArrowLeft":"ArrowRight")||["start","end"].includes(this.placement)&&e.key==="ArrowDown"){let a=this.tabs.findIndex(l=>l===s);i=this.findNextFocusableTab(a,"forward")}if(!i)return;i.tabIndex=0,i.focus({preventScroll:!0}),this.activation==="auto"?this.setActiveTab(i,{scrollBehavior:"smooth"}):this.tabs.forEach(a=>{a.tabIndex=a===i?0:-1}),["top","bottom"].includes(this.placement)&&rs(i,this.nav,"horizontal"),e.preventDefault()}}}}findNextFocusableTab(e,t){let n=null,o=t==="forward"?1:-1,s=e+o;for(;e<this.tabs.length;){if(n=this.tabs[s]||null,n===null){t==="forward"?n=this.focusableTabs[0]:n=this.focusableTabs[this.focusableTabs.length-1];break}if(!n.disabled)break;s+=o}return n}handleScrollToStart(){this.nav.scroll({left:this.localize.dir()==="rtl"?this.nav.scrollLeft+this.nav.clientWidth:this.nav.scrollLeft-this.nav.clientWidth,behavior:"smooth"})}handleScrollToEnd(){this.nav.scroll({left:this.localize.dir()==="rtl"?this.nav.scrollLeft-this.nav.clientWidth:this.nav.scrollLeft+this.nav.clientWidth,behavior:"smooth"})}setActiveTab(e,t){if(t={emitEvents:!0,scrollBehavior:"auto",scroll:!0,...t},e.closest("wa-tab-group")===this&&e!==this.activeTab&&!e.disabled){let n=this.activeTab;this.active=e.panel,this.activeTab=e,this.tabs.forEach(o=>{o.active=o===this.activeTab,o.tabIndex=o===this.activeTab?0:-1}),this.panels.forEach(o=>o.active=o.name===this.activeTab?.panel),["top","bottom"].includes(this.placement)&&!t.scroll&&rs(this.activeTab,this.nav,"horizontal",t.scrollBehavior),t.emitEvents&&(n&&this.dispatchEvent(new uu({name:n.panel})),this.dispatchEvent(new hu({name:this.activeTab.panel})))}}setAriaLabels(){this.tabs.forEach(e=>{let t=this.panels.find(n=>n.name===e.panel);t&&(e.setAttribute("aria-controls",t.getAttribute("id")),t.setAttribute("aria-labelledby",e.getAttribute("id")))})}syncTabsAndPanels(){this.tabs=this.getAllTabs(),this.focusableTabs=this.tabs.filter(e=>!e.disabled),this.panels=this.getAllPanels(),this.setAriaLabels(),this.updateComplete.then(()=>this.updateScrollControls())}updateActiveTab(){let e=this.tabs.find(t=>t.panel===this.active);e&&this.setActiveTab(e,{scrollBehavior:"smooth"})}updateScrollControls(){this.withoutScrollControls?this.hasScrollControls=!1:this.hasScrollControls=["top","bottom"].includes(this.placement)&&this.nav.scrollWidth>this.nav.clientWidth+1}render(){let e=this.hasUpdated?this.localize.dir()==="rtl":this.dir==="rtl";return fe`
      <div
        part="base tab-group"
        class=${Ke({"tab-group":!0,"tab-group-top":this.placement==="top","tab-group-bottom":this.placement==="bottom","tab-group-start":this.placement==="start","tab-group-end":this.placement==="end","tab-group-has-scroll-controls":this.hasScrollControls})}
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
    `}};nn.css=Pu;x([Se(".tab-group")],nn.prototype,"tabGroup",2);x([Se(".body slot")],nn.prototype,"defaultSlot",2);x([Se(".nav")],nn.prototype,"nav",2);x([st()],nn.prototype,"hasScrollControls",2);x([E({reflect:!0})],nn.prototype,"active",2);x([E()],nn.prototype,"placement",2);x([E()],nn.prototype,"activation",2);x([E({attribute:"without-scroll-controls",type:Boolean})],nn.prototype,"withoutScrollControls",2);x([$e("active")],nn.prototype,"updateActiveTab",1);x([$e("withoutScrollControls",{waitUntilFirstUpdate:!0})],nn.prototype,"updateScrollControls",1);nn=x([Be("wa-tab-group")],nn);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Uu=Ee`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var R1=0,Ao=class extends Xe{constructor(){super(...arguments),this.attrId=++R1,this.componentId=`wa-tab-panel-${this.attrId}`,this.name="",this.active=!1,this.role="tabpanel"}connectedCallback(){super.connectedCallback(),this.id=(this.id||"").length>0?this.id:this.componentId}handleActiveChange(){this.setAttribute("aria-hidden",this.active?"false":"true")}render(){return fe`
      <div
        part="base tab-panel"
        class=${Ke({"tab-panel":!0,"tab-panel-active":this.active})}
      >
        <slot></slot>
      </div>
    `}};Ao.css=Uu;x([E({reflect:!0})],Ao.prototype,"name",2);x([E({type:Boolean,reflect:!0})],Ao.prototype,"active",2);x([E({reflect:!0})],Ao.prototype,"role",2);x([$e("active")],Ao.prototype,"handleActiveChange",1);Ao=x([Be("wa-tab-panel")],Ao);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Gu=Ee`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var _1=0,cn=class extends Xe{constructor(){super(...arguments),this.attrId=++_1,this.componentId=`wa-tab-${this.attrId}`,this.panel="",this.active=!1,this.disabled=!1,this.tabIndex=0,this.slot="nav",this.role="tab"}handleActiveChange(){this.setAttribute("aria-selected",this.active?"true":"false")}handleDisabledChange(){this.setAttribute("aria-disabled",this.disabled?"true":"false"),this.disabled&&!this.active?this.tabIndex=-1:this.tabIndex=0}render(){return this.id=this.id?.length>0?this.id:this.componentId,fe`
      <div
        part="base tab"
        class=${Ke({tab:!0,"tab-active":this.active})}
      >
        <slot></slot>
      </div>
    `}};cn.css=Gu;x([Se(".tab")],cn.prototype,"tab",2);x([E({reflect:!0})],cn.prototype,"panel",2);x([E({type:Boolean,reflect:!0})],cn.prototype,"active",2);x([E({type:Boolean,reflect:!0})],cn.prototype,"disabled",2);x([E({type:Number,reflect:!0})],cn.prototype,"tabIndex",2);x([E({reflect:!0})],cn.prototype,"slot",2);x([E({reflect:!0})],cn.prototype,"role",2);x([$e("active")],cn.prototype,"handleActiveChange",1);x([$e("disabled")],cn.prototype,"handleDisabledChange",1);cn=x([Be("wa-tab")],cn);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var da=()=>({checkValidity(e){let t=e.input,n={message:"",isValid:!0,invalidKeys:[]};if(!t)return n;let o=!0;if("checkValidity"in t&&(o=t.checkValidity()),o)return n;if(n.isValid=!1,"validationMessage"in t&&(n.message=t.validationMessage),!("validity"in t))return n.invalidKeys.push("customError"),n;for(let s in t.validity){if(s==="valid")continue;let r=s;t.validity[r]&&n.invalidKeys.push(r)}return n}});/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var pa=class extends Event{constructor(){super("wa-invalid",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var P1=()=>({observedAttributes:["custom-error"],checkValidity(e){let t={message:"",isValid:!0,invalidKeys:[]};return e.customError&&(t.message=e.customError,t.isValid=!1,t.invalidKeys=["customError"]),t}}),vt=class extends Xe{constructor(){super(),this.name=null,this.disabled=!1,this.required=!1,this.assumeInteractionOn=["input"],this.validators=[],this.valueHasChanged=!1,this.hasInteracted=!1,this.customError=null,this.emittedEvents=[],this.emitInvalid=e=>{e.target===this&&(this.hasInteracted=!0,this.dispatchEvent(new pa))},this.handleInteraction=e=>{let t=this.emittedEvents;t.includes(e.type)||t.push(e.type),t.length===this.assumeInteractionOn?.length&&(this.hasInteracted=!0)},"addEventListener"in this&&this.addEventListener("invalid",this.emitInvalid)}static get validators(){return[P1()]}static get observedAttributes(){let e=new Set(super.observedAttributes||[]);for(let t of this.validators)if(t.observedAttributes)for(let n of t.observedAttributes)e.add(n);return[...e]}connectedCallback(){super.connectedCallback(),this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>{this.updateValidity()}):this.updateValidity(),this.assumeInteractionOn.forEach(e=>{this.addEventListener?.(e,this.handleInteraction)})}firstUpdated(...e){super.firstUpdated(...e),this.updateValidity()}willUpdate(e){if(!!1&&e.has("customError")&&(this.customError||(this.customError=null),this.setCustomValidity(this.customError||"")),e.has("value")||e.has("disabled")||e.has("defaultValue")){let t=this.value;this.updateFormValue(t)}e.has("disabled")&&(this.customStates.set("disabled",this.disabled),(this.hasAttribute("disabled")||!!1&&!this.matches(":disabled"))&&this.toggleAttribute("disabled",this.disabled)),super.willUpdate(e),this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>this.updateValidity()):this.updateValidity()}updateFormValue(e){if(Array.isArray(e)){if(this.name){let t=new FormData;for(let n of e)t.append(this.name,n);this.setValue(t,t)}}else this.setValue(e,e)}get labels(){return this.internals.labels}getForm(){return this.internals.form}set form(e){e?this.setAttribute("form",e):this.removeAttribute("form")}get form(){return this.internals.form}get validity(){return this.internals.validity}get willValidate(){return this.internals.willValidate}get validationMessage(){return this.internals.validationMessage}checkValidity(){return this.updateValidity(),this.internals.checkValidity()}reportValidity(){return this.updateValidity(),this.hasInteracted=!0,this.internals.reportValidity()}get validationTarget(){return this.input||void 0}setValidity(...e){let t=e[0],n=e[1],o=e[2];o||(o=this.validationTarget),this.internals.setValidity(t,n,o||void 0),this.requestUpdate("validity"),this.setCustomStates()}setCustomStates(){let e=!!this.required,t=this.internals.validity.valid,n=this.hasInteracted;this.customStates.set("required",e),this.customStates.set("optional",!e),this.customStates.set("invalid",!t),this.customStates.set("valid",t),this.customStates.set("user-invalid",!t&&n),this.customStates.set("user-valid",t&&n)}setCustomValidity(e){if(!e){this.customError=null,this.setValidity({});return}this.customError=e,this.setValidity({customError:!0},e,this.validationTarget)}formResetCallback(){this.resetValidity(),this.hasInteracted=!1,this.valueHasChanged=!1,this.emittedEvents=[],this.updateValidity()}formDisabledCallback(e){this.disabled=e,this.updateValidity()}formStateRestoreCallback(e,t){this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>{this.value=e,t==="restore"&&this.resetValidity(),this.updateValidity()}):(this.value=e,t==="restore"&&this.resetValidity(),this.updateValidity())}setValue(...e){let[t,n]=e;this.internals.setFormValue(t,n)}get allValidators(){let e=this.constructor.validators||[],t=this.validators||[];return[...e,...t]}resetValidity(){this.setCustomValidity(""),this.setValidity({})}updateValidity(){if(this.disabled||this.hasAttribute("disabled")||!this.willValidate){this.resetValidity();return}let e=this.allValidators;if(!e?.length)return;let t={customError:!!this.customError},n=this.validationTarget||this.input||void 0,o="";for(let s of e){let{isValid:r,message:i,invalidKeys:a}=s.checkValidity(this);r||(o||(o=i),a?.length>=0&&a.forEach(l=>t[l]=!0))}o||(o=this.validationMessage),this.setValidity(t,o,n)}};vt.formAssociated=!0;x([E({reflect:!0})],vt.prototype,"name",2);x([E({type:Boolean})],vt.prototype,"disabled",2);x([E({state:!0,attribute:!1})],vt.prototype,"valueHasChanged",2);x([E({state:!0,attribute:!1})],vt.prototype,"hasInteracted",2);x([E({attribute:"custom-error",reflect:!0})],vt.prototype,"customError",2);x([E({attribute:!1,state:!0,type:Object})],vt.prototype,"validity",1);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Zu={small:"s",medium:"m",large:"l"},Xu=new Set;function Gn(e,t){t in Zu&&!Xu.has(`${e}:${t}`)&&(Xu.add(`${e}:${t}`),console.warn(`[${e}] size="${t}" is deprecated. Use size="${Zu[t]}" instead. The long-form value will be removed in the next major version.`))}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Mo=class{constructor(e,...t){this.slotNames=[],this.handleSlotChange=n=>{let o=n.target;(this.slotNames.includes("[default]")&&!o.name||o.name&&this.slotNames.includes(o.name))&&this.host.requestUpdate()},(this.host=e).addController(this),this.slotNames=t}hasDefaultSlot(){return this.host.childNodes?[...this.host.childNodes].some(e=>{if(e.nodeType===Node.TEXT_NODE&&e.textContent.trim()!=="")return!0;if(e.nodeType===Node.ELEMENT_NODE){let t=e;if(t.tagName.toLowerCase()==="wa-visually-hidden")return!1;if(!t.hasAttribute("slot"))return!0}return!1}):!1}hasNamedSlot(e){return this.host.querySelector?.(`:scope > [slot="${e}"]`)!==null}test(e,t){return t&&this.host.didSSR&&!this.host.hasUpdated?!!this.host[t]:e==="[default]"?this.hasDefaultSlot():this.hasNamedSlot(e)}hostConnected(){let e=this.host.shadowRoot;e&&"addEventListener"in e&&e.addEventListener("slotchange",this.handleSlotChange)}hostDisconnected(){let e=this.host.shadowRoot;e&&"removeEventListener"in e&&e.removeEventListener("slotchange",this.handleSlotChange)}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Zn=Ee`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ku=Ee`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ua=Ee`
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
 */var Zt=e=>e??Ze;/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Yu=Symbol.for(""),I1=e=>{if(e?.r===Yu)return e?._$litStatic$};var rc=(e,...t)=>({_$litStatic$:t.reduce((n,o,s)=>n+(r=>{if(r._$litStatic$!==void 0)return r._$litStatic$;throw Error(`Value passed to 'literal' function must be a 'literal' result: ${r}. Use 'unsafeStatic' to pass non-literal values, but
            take care to ensure page security.`)})(o)+e[s+1],e[0]),r:Yu}),qu=new Map,ic=e=>(t,...n)=>{let o=n.length,s,r,i=[],a=[],l,c=0,p=!1;for(;c<o;){for(l=t[c];c<o&&(r=n[c],(s=I1(r))!==void 0);)l+=s+t[++c],p=!0;c!==o&&a.push(r),i.push(l),c++}if(c===o&&i.push(t[o]),p){let d=i.join("$$lit$$");(t=qu.get(d))===void 0&&(i.raw=i,qu.set(d,t=i)),n=a}return e(t,...n)},ha=ic(fe),p6=ic(Au),u6=ic(Mu);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Te=class extends vt{constructor(){super(...arguments),this.assumeInteractionOn=["click"],this.hasSlotController=new Mo(this,"[default]","start","end"),this.localize=new ft(this),this.invalid=!1,this.isIconButton=!1,this.title="",this.variant="neutral",this.appearance="accent",this.size="m",this.withCaret=!1,this.withStart=!1,this.withEnd=!1,this.disabled=!1,this.loading=!1,this.pill=!1,this.type="button"}static get validators(){return[...super.validators,da()]}handleSizeChange(){Gn(this.localName,this.size)}constructLightDOMButton(){let e=document.createElement("button");for(let t of this.attributes)t.name!=="style"&&e.setAttribute(t.name,t.value);return e.type=this.type,e.style.position="absolute !important",e.style.width="0 !important",e.style.height="0 !important",e.style.clipPath="inset(50%) !important",e.style.overflow="hidden !important",e.style.whiteSpace="nowrap !important",this.name&&(e.name=this.name),e.value=this.value||"",e}handleClick(e){if(this.disabled||this.loading){e.preventDefault(),e.stopImmediatePropagation();return}if(this.type!=="submit"&&this.type!=="reset"||!this.getForm())return;let n=!1,o=()=>{if(n||(n=!0,window.removeEventListener("click",s),e.defaultPrevented))return;let r=this.constructLightDOMButton();this.parentElement?.append(r),r.click(),r.remove()},s=r=>{r===e&&o()};window.addEventListener("click",s),setTimeout(o)}handleInvalid(){this.dispatchEvent(new pa)}handleLabelSlotChange(){let e=this.labelSlot.assignedNodes({flatten:!0}),t=!1,n=!1,o=!1,s=!1;[...e].forEach(r=>{if(r.nodeType===Node.ELEMENT_NODE){let i=r;i.localName==="wa-icon"?(n=!0,t||(t=i.label!==void 0)):s=!0}else r.nodeType===Node.TEXT_NODE&&(r.textContent?.trim()||"").length>0&&(o=!0)}),this.isIconButton=n&&!o&&!s,this.customStates.set("icon-button",this.isIconButton),this.isIconButton&&!t&&console.warn('Icon buttons must have a label for screen readers. Add <wa-icon label="..."> to remove this warning.',this)}isButton(){return!this.href}isLink(){return!!this.href}handleDisabledChange(){this.customStates.set("disabled",this.disabled),this.updateValidity()}handleHrefChange(){this.customStates.set("link",this.isLink())}handleLoadingChange(){this.customStates.set("loading",this.loading)}setValue(...e){}click(){this.button.click()}focus(e){this.button.focus(e)}blur(){this.button.blur()}render(){let e=this.isLink(),t=e?rc`a`:rc`button`;return ha`
      <${t}
        part="base button"
        class=${Ke({button:!0,caret:this.withCaret,disabled:this.disabled,loading:this.loading,rtl:this.localize.dir()==="rtl","has-label":this.hasSlotController.test("[default]"),"has-start":this.hasSlotController.test("start","withStart"),"has-end":this.hasSlotController.test("end","withEnd"),"is-icon-button":this.isIconButton})}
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
        ${this.withCaret?ha`
                <wa-icon part="caret" class="caret" library="system" name="chevron-down" variant="solid"></wa-icon>
              `:""}
        ${this.loading?ha`<wa-spinner part="spinner"></wa-spinner>`:""}
      </${t}>
    `}};Te.shadowRootOptions={...vt.shadowRootOptions,delegatesFocus:!0};Te.css=[Ku,ua,Zn];x([Se(".button")],Te.prototype,"button",2);x([Se("slot:not([name])")],Te.prototype,"labelSlot",2);x([st()],Te.prototype,"invalid",2);x([st()],Te.prototype,"isIconButton",2);x([E()],Te.prototype,"title",2);x([E({reflect:!0})],Te.prototype,"variant",2);x([E({reflect:!0})],Te.prototype,"appearance",2);x([E({reflect:!0})],Te.prototype,"size",2);x([$e("size")],Te.prototype,"handleSizeChange",1);x([E({attribute:"with-caret",type:Boolean,reflect:!0})],Te.prototype,"withCaret",2);x([E({attribute:"with-start",type:Boolean})],Te.prototype,"withStart",2);x([E({attribute:"with-end",type:Boolean})],Te.prototype,"withEnd",2);x([E({type:Boolean})],Te.prototype,"disabled",2);x([E({type:Boolean,reflect:!0})],Te.prototype,"loading",2);x([E({type:Boolean,reflect:!0})],Te.prototype,"pill",2);x([E()],Te.prototype,"type",2);x([E({reflect:!0})],Te.prototype,"name",2);x([E({reflect:!0})],Te.prototype,"value",2);x([E({reflect:!0})],Te.prototype,"href",2);x([E()],Te.prototype,"target",2);x([E()],Te.prototype,"rel",2);x([E()],Te.prototype,"download",2);x([E({attribute:"formaction"})],Te.prototype,"formAction",2);x([E({attribute:"formenctype"})],Te.prototype,"formEnctype",2);x([E({attribute:"formmethod"})],Te.prototype,"formMethod",2);x([E({attribute:"formnovalidate",type:Boolean})],Te.prototype,"formNoValidate",2);x([E({attribute:"formtarget"})],Te.prototype,"formTarget",2);x([$e("disabled",{waitUntilFirstUpdate:!0})],Te.prototype,"handleDisabledChange",1);x([$e("href")],Te.prototype,"handleHrefChange",1);x([$e("loading",{waitUntilFirstUpdate:!0})],Te.prototype,"handleLoadingChange",1);Te=x([Be("wa-button")],Te);Te.disableWarning?.("change-in-update");/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ju=Ee`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ac=class extends Xe{constructor(){super(...arguments),this.localize=new ft(this)}render(){return fe`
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
    `}};ac.css=Ju;ac=x([Be("wa-spinner")],ac);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Qu=class extends Event{constructor(){super("wa-error",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var eh=class extends Event{constructor(){super("wa-load",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var th=Ee`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var lc="",cc="";function To(){return lc||(lc=document.querySelector("[data-fa-family]")?.getAttribute("data-fa-family")||"classic"),lc}function Wr(){return cc||(cc=document.querySelector("[data-fa-variant]")?.getAttribute("data-fa-variant")||"solid"),cc}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var z1="",dc="";function nh(){return z1.replace(/\/$/,"")}function N1(e){dc=e}function oh(){if(!dc){let e=document.querySelector("[data-fa-kit-code]");e&&N1(e.getAttribute("data-fa-kit-code")||"")}return dc}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var sh="7.3.0";function pc(e,t,n){let o="solid";return t==="chisel"&&(o="chisel-regular"),t==="etch"&&(o="etch-solid"),t==="graphite"&&(o="graphite-thin"),t==="jelly"&&(o="jelly-regular",n==="duo-regular"&&(o="jelly-duo-regular"),n==="fill-regular"&&(o="jelly-fill-regular")),t==="jelly-duo"&&(o="jelly-duo-regular"),t==="jelly-fill"&&(o="jelly-fill-regular"),t==="notdog"&&(n==="solid"&&(o="notdog-solid"),n==="duo-solid"&&(o="notdog-duo-solid")),t==="notdog-duo"&&(o="notdog-duo-solid"),t==="slab"&&((n==="solid"||n==="regular")&&(o="slab-regular"),n==="press-regular"&&(o="slab-press-regular")),t==="slab-press"&&(o="slab-press-regular"),t==="slab-duo"&&(o="slab-duo-regular"),t==="slab-press-duo"&&(o="slab-press-duo-regular"),t==="thumbprint"&&(o="thumbprint-light"),t==="utility"&&(o="utility-semibold"),t==="utility-duo"&&(o="utility-duo-semibold"),t==="utility-fill"&&(o="utility-fill-semibold"),t==="whiteboard"&&(o="whiteboard-semibold"),t==="mosaic"&&(o="mosaic-solid"),t==="pixel"&&(o="pixel-regular"),t==="vellum"&&(o="vellum-solid"),t==="classic"&&(n==="thin"&&(o="thin"),n==="light"&&(o="light"),n==="regular"&&(o="regular"),n==="solid"&&(o="solid")),t==="duotone"&&(n==="thin"&&(o="duotone-thin"),n==="light"&&(o="duotone-light"),n==="regular"&&(o="duotone-regular"),n==="solid"&&(o="duotone")),t==="sharp"&&(n==="thin"&&(o="sharp-thin"),n==="light"&&(o="sharp-light"),n==="regular"&&(o="sharp-regular"),n==="solid"&&(o="sharp-solid")),t==="sharp-duotone"&&(n==="thin"&&(o="sharp-duotone-thin"),n==="light"&&(o="sharp-duotone-light"),n==="regular"&&(o="sharp-duotone-regular"),n==="solid"&&(o="sharp-duotone-solid")),t==="brands"&&(o="brands"),o}function F1(e,t,n){let o=pc(e,t,n),s=nh();if(s)return`${s}/${o}/${e}.svg`;let r=oh();return r.length>0?`https://ka-p.fontawesome.com/releases/v${sh}/svgs/${o}/${e}.svg?token=${encodeURIComponent(r)}`:`https://ka-f.fontawesome.com/releases/v${sh}/svgs/${o}/${e}.svg`}var B1={name:"default",resolver:(e,t,n)=>F1(e,t||To(),n||Wr()),mutator:(e,t)=>{if(e.hasAttribute("fill")||e.setAttribute("fill","currentColor"),t&&!e.hasAttribute("data-duotone-initialized")){let n=t.family||To(),{variant:o}=t;if(n==="duotone"||n==="sharp-duotone"||n==="notdog-duo"||n==="notdog"&&o==="duo-solid"||n==="jelly-duo"||n==="jelly"&&o==="duo-regular"||n==="utility-duo"||n==="slab-duo"||n==="slab-press-duo"||n==="thumbprint"){let s=[...e.querySelectorAll("path")],r=s.find(a=>!a.hasAttribute("opacity")),i=s.find(a=>a.hasAttribute("opacity"));if(!r||!i)return;if(r.setAttribute("data-duotone-primary",""),i.setAttribute("data-duotone-secondary",""),t.swapOpacity&&r&&i){let a=i.getAttribute("opacity")||"0.4";r.style.setProperty("--path-opacity",a),i.style.setProperty("--path-opacity","1")}e.setAttribute("data-duotone-initialized","")}}}},rh=B1;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ih={};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function D1(e){return`data:image/svg+xml,${encodeURIComponent(e)}`}var Ur={solid:{"align-center":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M352 64c0-17.7-14.3-32-32-32L128 32c-17.7 0-32 14.3-32 32s14.3 32 32 32l192 0c17.7 0 32-14.3 32-32zm96 128c0-17.7-14.3-32-32-32L32 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32zM0 448c0 17.7 14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 416c-17.7 0-32 14.3-32 32zM352 320c0-17.7-14.3-32-32-32l-192 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l192 0c17.7 0 32-14.3 32-32z"/></svg>',"align-justify":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M448 64c0-17.7-14.3-32-32-32L32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l384 0c17.7 0 32-14.3 32-32zm0 256c0-17.7-14.3-32-32-32L32 288c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32zM0 192c0 17.7 14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 160c-17.7 0-32 14.3-32 32zM448 448c0-17.7-14.3-32-32-32L32 416c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32z"/></svg>',"align-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M288 64c0 17.7-14.3 32-32 32L32 96C14.3 96 0 81.7 0 64S14.3 32 32 32l224 0c17.7 0 32 14.3 32 32zm0 256c0 17.7-14.3 32-32 32L32 352c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32zM0 192c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 224c-17.7 0-32-14.3-32-32zM448 448c0 17.7-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"/></svg>',"align-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M448 64c0 17.7-14.3 32-32 32L192 96c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32zm0 256c0 17.7-14.3 32-32 32l-224 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32zM0 192c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 224c-17.7 0-32-14.3-32-32zM448 448c0 17.7-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"/></svg>',"arrow-down":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M169.4 502.6c12.5 12.5 32.8 12.5 45.3 0l160-160c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L224 402.7 224 32c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 370.7-105.4-105.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l160 160z"/></svg>',"arrow-up":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M214.6 9.4c-12.5-12.5-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L160 109.3 160 480c0 17.7 14.3 32 32 32s32-14.3 32-32l0-370.7 105.4 105.4c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-160-160z"/></svg>',"arrow-up-right-from-square":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M320 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l82.7 0-201.4 201.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L448 109.3 448 192c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160c0-17.7-14.3-32-32-32L320 0zM80 96C35.8 96 0 131.8 0 176L0 432c0 44.2 35.8 80 80 80l256 0c44.2 0 80-35.8 80-80l0-80c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 80c0 8.8-7.2 16-16 16L80 448c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l80 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L80 96z"/></svg>',backward:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M236.3 107.1C247.9 96 265 92.9 279.7 99.2C294.4 105.5 304 120 304 136L304 272.3L476.3 107.2C487.9 96 505 92.9 519.7 99.2C534.4 105.5 544 120 544 136L544 504C544 520 534.4 534.5 519.7 540.8C505 547.1 487.9 544 476.3 532.9L304 367.7L304 504C304 520 294.4 534.5 279.7 540.8C265 547.1 247.9 544 236.3 532.9L44.3 348.9C36.5 341.3 32 330.9 32 320C32 309.1 36.5 298.7 44.3 291.1L236.3 107.1z"/></svg>',"backward-step":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M491 100.8C478.1 93.8 462.3 94.5 450 102.6L192 272.1L192 128C192 110.3 177.7 96 160 96C142.3 96 128 110.3 128 128L128 512C128 529.7 142.3 544 160 544C177.7 544 192 529.7 192 512L192 367.9L450 537.5C462.3 545.6 478 546.3 491 539.3C504 532.3 512 518.8 512 504.1L512 136.1C512 121.4 503.9 107.9 491 100.9z"/></svg>',bars:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2026 Fonticons, Inc. --><path d="M0 96C0 78.3 14.3 64 32 64l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 128C14.3 128 0 113.7 0 96zM0 256c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32zM448 416c0 17.7-14.3 32-32 32L32 448c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"/></svg>',"angles-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M77.3 256 214.7 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256zm192 0L406.7 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L269.3 256z"/></svg>',"angles-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M434.7 256 297.3 118.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l160 160c12.5 12.5 12.5 32.8 0 45.3l-160 160c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L434.7 256zm-192 0L105.3 118.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l160 160c12.5 12.5 12.5 32.8 0 45.3l-160 160c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L242.7 256z"/></svg>',bold:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l32 0 0 320-32 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l224 0c70.7 0 128-57.3 128-128 0-46.5-24.8-87.3-62-109.7 18.7-22.3 30-51 30-82.3 0-70.7-57.3-128-128-128L32 32zM288 160c0 35.3-28.7 64-64 64l-96 0 0-128 96 0c35.3 0 64 28.7 64 64zM128 416l0-128 128 0c35.3 0 64 28.7 64 64s-28.7 64-64 64l-128 0z"/></svg>',check:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M434.8 70.1c14.3 10.4 17.5 30.4 7.1 44.7l-256 352c-5.5 7.6-14 12.3-23.4 13.1s-18.5-2.7-25.1-9.3l-128-128c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l101.5 101.5 234-321.7c10.4-14.3 30.4-17.5 44.7-7.1z"/></svg>',"chevron-down":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M201.4 406.6c12.5 12.5 32.8 12.5 45.3 0l192-192c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L224 338.7 54.6 169.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l192 192z"/></svg>',"chevron-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M9.4 233.4c-12.5 12.5-12.5 32.8 0 45.3l192 192c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256 246.6 86.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-192 192z"/></svg>',"chevron-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M311.1 233.4c12.5 12.5 12.5 32.8 0 45.3l-192 192c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L243.2 256 73.9 86.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l192 192z"/></svg>',circle:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z"/></svg>',"closed-captioning":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M64 192C64 156.7 92.7 128 128 128L512 128C547.3 128 576 156.7 576 192L576 448C576 483.3 547.3 512 512 512L128 512C92.7 512 64 483.3 64 448L64 192zM216 272L248 272C252.4 272 256 275.6 256 280C256 293.3 266.7 304 280 304C293.3 304 304 293.3 304 280C304 249.1 278.9 224 248 224L216 224C185.1 224 160 249.1 160 280L160 360C160 390.9 185.1 416 216 416L248 416C278.9 416 304 390.9 304 360C304 346.7 293.3 336 280 336C266.7 336 256 346.7 256 360C256 364.4 252.4 368 248 368L216 368C211.6 368 208 364.4 208 360L208 280C208 275.6 211.6 272 216 272zM384 280C384 275.6 387.6 272 392 272L424 272C428.4 272 432 275.6 432 280C432 293.3 442.7 304 456 304C469.3 304 480 293.3 480 280C480 249.1 454.9 224 424 224L392 224C361.1 224 336 249.1 336 280L336 360C336 390.9 361.1 416 392 416L424 416C454.9 416 480 390.9 480 360C480 346.7 469.3 336 456 336C442.7 336 432 346.7 432 360C432 364.4 428.4 368 424 368L392 368C387.6 368 384 364.4 384 360L384 280z"/></svg>',"closed-captioning-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M39 39.1C48.4 29.7 63.6 29.7 72.9 39.1L161.8 128L512 128C547.3 128 576 156.7 576 192L576 448C576 473.5 561.1 495.4 539.6 505.8L601 567.1C610.4 576.5 610.4 591.7 601 601C591.6 610.3 576.4 610.4 567.1 601L39 73.1C29.7 63.7 29.7 48.5 39 39.1zM384 350.1L384 279.9C384 275.5 387.6 271.9 392 271.9L424 271.9C428.4 271.9 432 275.5 432 279.9C432 293.2 442.7 303.9 456 303.9C469.3 303.9 480 293.2 480 279.9C480 249 454.9 223.9 424 223.9L392 223.9C361.1 223.9 336 249 336 279.9L336 302.1L384 350.1zM445.5 411.6C465.7 403.2 480 383.2 480 359.9C480 346.6 469.3 335.9 456 335.9C442.7 335.9 432 346.6 432 359.9C432 364.3 428.4 367.9 424 367.9L401.8 367.9L445.5 411.6zM162.3 264.1C160.8 269.1 160 274.5 160 280L160 360C160 390.9 185.1 416 216 416L248 416C266.1 416 282.1 407.5 292.4 394.2L410.2 512L128 512C92.7 512 64 483.3 64 448L64 192C64 184.2 65.4 176.7 68 169.8L162.3 264.1zM256.1 357.9C256 358.6 256 359.3 256 360C256 364.4 252.4 368 248 368L216 368C211.6 368 208 364.4 208 360L208 309.8L256.1 357.9z"/></svg>',code:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M360.8 1.2c-17-4.9-34.7 5-39.6 22l-128 448c-4.9 17 5 34.7 22 39.6s34.7-5 39.6-22l128-448c4.9-17-5-34.7-22-39.6zm64.6 136.1c-12.5 12.5-12.5 32.8 0 45.3l73.4 73.4-73.4 73.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l96-96c12.5-12.5 12.5-32.8 0-45.3l-96-96c-12.5-12.5-32.8-12.5-45.3 0zm-274.7 0c-12.5-12.5-32.8-12.5-45.3 0l-96 96c-12.5 12.5-12.5 32.8 0 45.3l96 96c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256 150.6 182.6c12.5-12.5 12.5-32.8 0-45.3z"/></svg>',compress:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M160 64c0-17.7-14.3-32-32-32S96 46.3 96 64l0 64-64 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l96 0c17.7 0 32-14.3 32-32l0-96zM32 320c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0 0 64c0 17.7 14.3 32 32 32s32-14.3 32-32l0-96c0-17.7-14.3-32-32-32l-96 0zM352 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 96c0 17.7 14.3 32 32 32l96 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-64 0 0-64zM320 320c-17.7 0-32 14.3-32 32l0 96c0 17.7 14.3 32 32 32s32-14.3 32-32l0-64 64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-96 0z"/></svg>',ellipsis:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.3.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M96 320C96 289.1 121.1 264 152 264C182.9 264 208 289.1 208 320C208 350.9 182.9 376 152 376C121.1 376 96 350.9 96 320zM264 320C264 289.1 289.1 264 320 264C350.9 264 376 289.1 376 320C376 350.9 350.9 376 320 376C289.1 376 264 350.9 264 320zM488 264C518.9 264 544 289.1 544 320C544 350.9 518.9 376 488 376C457.1 376 432 350.9 432 320C432 289.1 457.1 264 488 264z"/></svg>',"ellipsis-vertical":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M320 208C289.1 208 264 182.9 264 152C264 121.1 289.1 96 320 96C350.9 96 376 121.1 376 152C376 182.9 350.9 208 320 208zM320 432C350.9 432 376 457.1 376 488C376 518.9 350.9 544 320 544C289.1 544 264 518.9 264 488C264 457.1 289.1 432 320 432zM376 320C376 350.9 350.9 376 320 376C289.1 376 264 350.9 264 320C264 289.1 289.1 264 320 264C350.9 264 376 289.1 376 320z"/></svg>',eraser:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M178.5 416l123 0 65.3-65.3-173.5-173.5-126.7 126.7 112 112zM224 480l-45.5 0c-17 0-33.3-6.7-45.3-18.7L17 345C6.1 334.1 0 319.4 0 304s6.1-30.1 17-41L263 17C273.9 6.1 288.6 0 304 0s30.1 6.1 41 17L527 199c10.9 10.9 17 25.6 17 41s-6.1 30.1-17 41l-135 135 120 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-288 0z"/></svg>',expand:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 96C110.3 96 96 110.3 96 128L96 224C96 241.7 110.3 256 128 256C145.7 256 160 241.7 160 224L160 160L224 160C241.7 160 256 145.7 256 128C256 110.3 241.7 96 224 96L128 96zM160 416C160 398.3 145.7 384 128 384C110.3 384 96 398.3 96 416L96 512C96 529.7 110.3 544 128 544L224 544C241.7 544 256 529.7 256 512C256 494.3 241.7 480 224 480L160 480L160 416zM416 96C398.3 96 384 110.3 384 128C384 145.7 398.3 160 416 160L480 160L480 224C480 241.7 494.3 256 512 256C529.7 256 544 241.7 544 224L544 128C544 110.3 529.7 96 512 96L416 96zM544 416C544 398.3 529.7 384 512 384C494.3 384 480 398.3 480 416L480 480L416 480C398.3 480 384 494.3 384 512C384 529.7 398.3 544 416 544L512 544C529.7 544 544 529.7 544 512L544 416z"/></svg>',eyedropper:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M341.6 29.2l-101.6 101.6-9.4-9.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-9.4-9.4 101.6-101.6c39-39 39-102.2 0-141.1s-102.2-39-141.1 0zM55.4 323.3c-15 15-23.4 35.4-23.4 56.6l0 42.4-26.6 39.9c-8.5 12.7-6.8 29.6 4 40.4s27.7 12.5 40.4 4l39.9-26.6 42.4 0c21.2 0 41.6-8.4 56.6-23.4l109.4-109.4-45.3-45.3-109.4 109.4c-3 3-7.1 4.7-11.3 4.7l-36.1 0 0-36.1c0-4.2 1.7-8.3 4.7-11.3l109.4-109.4-45.3-45.3-109.4 109.4z"/></svg>',"fill-drip":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M309.7 71.6l-64.4 64.4 33.4 33.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0l-33.4-33.4-96.4 96.4c-2.9 2.9-5.1 6.5-6.3 10.3l321.5 0 53.7-53.7c4.9-4.9 7.6-11.5 7.6-18.3s-2.7-13.5-7.6-18.3L346.3 71.6C341.5 66.7 334.9 64 328 64s-13.5 2.7-18.3 7.6zM58.3 232.4l96.4-96.4-49.4-49.4c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0L200 90.7 264.4 26.3C281.3 9.5 304.1 0 328 0s46.7 9.5 63.6 26.3L517.7 152.4C534.5 169.3 544 192.1 544 216s-9.5 46.7-26.3 63.6L311.6 485.7C294.7 502.5 271.9 512 248 512s-46.7-9.5-63.6-26.3L58.3 359.6C41.5 342.7 32 319.9 32 296s9.5-46.7 26.3-63.6zM512 544c-35.3 0-64-28.7-64-64 0-25.2 32.6-79.6 51.2-108.7 6-9.4 19.5-9.4 25.5 0 18.7 29.1 51.2 83.5 51.2 108.7 0 35.3-28.7 64-64 64z"/></svg>',film:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 96C0 60.7 28.7 32 64 32l320 0c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96zM48 368l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0c-8.8 0-16 7.2-16 16zm304-16c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0zM48 240l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0c-8.8 0-16 7.2-16 16zm304-16c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0zM48 112l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16L64 96c-8.8 0-16 7.2-16 16zM352 96c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0z"/></svg>',filter:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 64C19.1 64 7.4 71.8 2.4 83.8S.2 109.5 9.4 118.6L192 301.3 192 416c0 8.5 3.4 16.6 9.4 22.6l64 64c9.2 9.2 22.9 11.9 34.9 6.9S320 492.9 320 480l0-178.7 182.6-182.6c9.2-9.2 11.9-22.9 6.9-34.9S492.9 64 480 64L32 64z"/></svg>',font:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M285.1 50.7C279.9 39.3 268.5 32 256 32s-23.9 7.3-29.1 18.7L59.5 416 48 416c-17.7 0-32 14.3-32 32s14.3 32 32 32l88 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-6.1 0 22-48 208.3 0 22 48-6.1 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l88 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-11.5 0-167.4-365.3zM330.8 304L181.2 304 256 140.8 330.8 304z"/></svg>',forward:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M403.7 107.1C392.1 96 375 92.9 360.3 99.2C345.6 105.5 336 120 336 136L336 272.3L163.7 107.2C152.1 96 135 92.9 120.3 99.2C105.6 105.5 96 120 96 136L96 504C96 520 105.6 534.5 120.3 540.8C135 547.1 152.1 544 163.7 532.9L336 367.7L336 504C336 520 345.6 534.5 360.3 540.8C375 547.1 392.1 544 403.7 532.9L595.7 348.9C603.6 341.4 608 330.9 608 320C608 309.1 603.5 298.7 595.7 291.1L403.7 107.1z"/></svg>',file:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M192 64C156.7 64 128 92.7 128 128L128 512C128 547.3 156.7 576 192 576L448 576C483.3 576 512 547.3 512 512L512 234.5C512 217.5 505.3 201.2 493.3 189.2L386.7 82.7C374.7 70.7 358.5 64 341.5 64L192 64zM453.5 240L360 240C346.7 240 336 229.3 336 216L336 122.5L453.5 240z"/></svg>',"file-audio":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM389.8 307.7C380.7 301.4 368.3 303.6 362 312.7C355.7 321.8 357.9 334.2 367 340.5C390.9 357.2 406.4 384.8 406.4 416C406.4 447.2 390.8 474.9 367 491.5C357.9 497.8 355.7 510.3 362 519.3C368.3 528.3 380.8 530.6 389.8 524.3C423.9 500.5 446.4 460.8 446.4 416C446.4 371.2 424 331.5 389.8 307.7zM208 376C199.2 376 192 383.2 192 392L192 440C192 448.8 199.2 456 208 456L232 456L259.2 490C262.2 493.8 266.8 496 271.7 496L272 496C280.8 496 288 488.8 288 480L288 352C288 343.2 280.8 336 272 336L271.7 336C266.8 336 262.2 338.2 259.2 342L232 376L208 376zM336 448.2C336 458.9 346.5 466.4 354.9 459.8C367.8 449.5 376 433.7 376 416C376 398.3 367.8 382.5 354.9 372.2C346.5 365.5 336 373.1 336 383.8L336 448.3z"/></svg>',"file-code":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM282.2 359.6C290.8 349.5 289.7 334.4 279.6 325.8C269.5 317.2 254.4 318.3 245.8 328.4L197.8 384.4C190.1 393.4 190.1 406.6 197.8 415.6L245.8 471.6C254.4 481.7 269.6 482.8 279.6 474.2C289.6 465.6 290.8 450.4 282.2 440.4L247.6 400L282.2 359.6zM394.2 328.4C385.6 318.3 370.4 317.2 360.4 325.8C350.4 334.4 349.2 349.6 357.8 359.6L392.4 400L357.8 440.4C349.2 450.5 350.3 465.6 360.4 474.2C370.5 482.8 385.6 481.7 394.2 471.6L442.2 415.6C449.9 406.6 449.9 393.4 442.2 384.4L394.2 328.4z"/></svg>',"file-excel":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM292 330.7C284.6 319.7 269.7 316.7 258.7 324C247.7 331.3 244.7 346.3 252 357.3L291.2 416L252 474.7C244.6 485.7 247.6 500.6 258.7 508C269.8 515.4 284.6 512.4 292 501.3L320 459.3L348 501.3C355.4 512.3 370.3 515.3 381.3 508C392.3 500.7 395.3 485.7 388 474.7L348.8 416L388 357.3C395.4 346.3 392.4 331.4 381.3 324C370.2 316.6 355.4 319.6 348 330.7L320 372.7L292 330.7z"/></svg>',"file-image":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM256 320C256 302.3 241.7 288 224 288C206.3 288 192 302.3 192 320C192 337.7 206.3 352 224 352C241.7 352 256 337.7 256 320zM220.6 512L419.4 512C435.2 512 448 499.2 448 483.4C448 476.1 445.2 469 440.1 463.7L343.3 361.9C337.3 355.6 328.9 352 320.1 352L319.8 352C311 352 302.7 355.6 296.6 361.9L199.9 463.7C194.8 469 192 476.1 192 483.4C192 499.2 204.8 512 220.6 512z"/></svg>',"file-pdf":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 64C92.7 64 64 92.7 64 128L64 512C64 547.3 92.7 576 128 576L208 576L208 464C208 428.7 236.7 400 272 400L448 400L448 234.5C448 217.5 441.3 201.2 429.3 189.2L322.7 82.7C310.7 70.7 294.5 64 277.5 64L128 64zM389.5 240L296 240C282.7 240 272 229.3 272 216L272 122.5L389.5 240zM272 444C261 444 252 453 252 464L252 592C252 603 261 612 272 612C283 612 292 603 292 592L292 564L304 564C337.1 564 364 537.1 364 504C364 470.9 337.1 444 304 444L272 444zM304 524L292 524L292 484L304 484C315 484 324 493 324 504C324 515 315 524 304 524zM400 444C389 444 380 453 380 464L380 592C380 603 389 612 400 612L432 612C460.7 612 484 588.7 484 560L484 496C484 467.3 460.7 444 432 444L400 444zM420 572L420 484L432 484C438.6 484 444 489.4 444 496L444 560C444 566.6 438.6 572 432 572L420 572zM508 464L508 592C508 603 517 612 528 612C539 612 548 603 548 592L548 548L576 548C587 548 596 539 596 528C596 517 587 508 576 508L548 508L548 484L576 484C587 484 596 475 596 464C596 453 587 444 576 444L528 444C517 444 508 453 508 464z"/></svg>',"file-powerpoint":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM280 320C266.7 320 256 330.7 256 344L256 488C256 501.3 266.7 512 280 512C293.3 512 304 501.3 304 488L304 464L328 464C367.8 464 400 431.8 400 392C400 352.2 367.8 320 328 320L280 320zM328 416L304 416L304 368L328 368C341.3 368 352 378.7 352 392C352 405.3 341.3 416 328 416z"/></svg>',"file-video":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM208 368L208 464C208 481.7 222.3 496 240 496L336 496C353.7 496 368 481.7 368 464L368 440L403 475C406.2 478.2 410.5 480 415 480C424.4 480 432 472.4 432 463L432 368.9C432 359.5 424.4 351.9 415 351.9C410.5 351.9 406.2 353.7 403 356.9L368 391.9L368 367.9C368 350.2 353.7 335.9 336 335.9L240 335.9C222.3 335.9 208 350.2 208 367.9z"/></svg>',"file-word":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM263.4 338.8C260.5 325.9 247.7 317.7 234.8 320.6C221.9 323.5 213.7 336.3 216.6 349.2L248.6 493.2C250.9 503.7 260 511.4 270.8 512C281.6 512.6 291.4 505.9 294.8 495.6L320 419.9L345.2 495.6C348.6 505.8 358.4 512.5 369.2 512C380 511.5 389.1 503.8 391.4 493.2L423.4 349.2C426.3 336.3 418.1 323.4 405.2 320.6C392.3 317.8 379.4 325.9 376.6 338.8L363.4 398.2L342.8 336.4C339.5 326.6 330.4 320 320 320C309.6 320 300.5 326.6 297.2 336.4L276.6 398.2L263.4 338.8z"/></svg>',"file-zipper":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM192 136C192 149.3 202.7 160 216 160L264 160C277.3 160 288 149.3 288 136C288 122.7 277.3 112 264 112L216 112C202.7 112 192 122.7 192 136zM192 232C192 245.3 202.7 256 216 256L264 256C277.3 256 288 245.3 288 232C288 218.7 277.3 208 264 208L216 208C202.7 208 192 218.7 192 232zM256 304L224 304C206.3 304 192 318.3 192 336L192 384C192 410.5 213.5 432 240 432C266.5 432 288 410.5 288 384L288 336C288 318.3 273.7 304 256 304zM240 368C248.8 368 256 375.2 256 384C256 392.8 248.8 400 240 400C231.2 400 224 392.8 224 384C224 375.2 231.2 368 240 368z"/></svg>',"forward-step":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M21 36.8c12.9-7 28.7-6.3 41 1.8L320 208.1 320 64c0-17.7 14.3-32 32-32s32 14.3 32 32l0 384c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-144.1-258 169.6c-12.3 8.1-28 8.8-41 1.8S0 454.7 0 440L0 72C0 57.3 8.1 43.8 21 36.8z"/></svg>',gauge:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zm320 96c0-26.9-16.5-49.9-40-59.3L280 120c0-13.3-10.7-24-24-24s-24 10.7-24 24l0 172.7c-23.5 9.5-40 32.5-40 59.3 0 35.3 28.7 64 64 64s64-28.7 64-64zM144 176a32 32 0 1 0 0-64 32 32 0 1 0 0 64zm-16 80a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm288 32a32 32 0 1 0 0-64 32 32 0 1 0 0 64zM400 144a32 32 0 1 0 -64 0 32 32 0 1 0 64 0z"/></svg>',gear:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M259.1 73.5C262.1 58.7 275.2 48 290.4 48L350.2 48C365.4 48 378.5 58.7 381.5 73.5L396 143.5C410.1 149.5 423.3 157.2 435.3 166.3L503.1 143.8C517.5 139 533.3 145 540.9 158.2L570.8 210C578.4 223.2 575.7 239.8 564.3 249.9L511 297.3C511.9 304.7 512.3 312.3 512.3 320C512.3 327.7 511.8 335.3 511 342.7L564.4 390.2C575.8 400.3 578.4 417 570.9 430.1L541 481.9C533.4 495 517.6 501.1 503.2 496.3L435.4 473.8C423.3 482.9 410.1 490.5 396.1 496.6L381.7 566.5C378.6 581.4 365.5 592 350.4 592L290.6 592C275.4 592 262.3 581.3 259.3 566.5L244.9 496.6C230.8 490.6 217.7 482.9 205.6 473.8L137.5 496.3C123.1 501.1 107.3 495.1 99.7 481.9L69.8 430.1C62.2 416.9 64.9 400.3 76.3 390.2L129.7 342.7C128.8 335.3 128.4 327.7 128.4 320C128.4 312.3 128.9 304.7 129.7 297.3L76.3 249.8C64.9 239.7 62.3 223 69.8 209.9L99.7 158.1C107.3 144.9 123.1 138.9 137.5 143.7L205.3 166.2C217.4 157.1 230.6 149.5 244.6 143.4L259.1 73.5zM320.3 400C364.5 399.8 400.2 363.9 400 319.7C399.8 275.5 363.9 239.8 319.7 240C275.5 240.2 239.8 276.1 240 320.3C240.2 364.5 276.1 400.2 320.3 400z"/></svg>',"grip-lines":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 288c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 288zm0-128c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 160z"/></svg>',"grip-vertical":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M128 40c0-22.1-17.9-40-40-40L40 0C17.9 0 0 17.9 0 40L0 88c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48zm0 192c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48zM0 424l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40zM320 40c0-22.1-17.9-40-40-40L232 0c-22.1 0-40 17.9-40 40l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48zM192 232l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40zM320 424c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48z"/></svg>',heading:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 64C0 46.3 14.3 32 32 32l96 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-16 0 0 112 224 0 0-112-16 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l96 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-16 0 0 320 16 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-96 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l16 0 0-144-224 0 0 144 16 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-96 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l16 0 0-320-16 0C14.3 96 0 81.7 0 64z"/></svg>',highlighter:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M315 315L473.4 99.9 444.1 70.6 229 229 315 315zm-187 5l0 0 0-71.7c0-15.3 7.2-29.6 19.5-38.6L420.6 8.4C428 2.9 437 0 446.2 0 457.6 0 468.5 4.5 476.6 12.6l54.8 54.8c8.1 8.1 12.6 19 12.6 30.5 0 9.2-2.9 18.2-8.4 25.6L334.4 396.5c-9 12.3-23.4 19.5-38.6 19.5l-71.7 0-25.4 25.4c-12.5 12.5-32.8 12.5-45.3 0l-50.7-50.7c-12.5-12.5-12.5-32.8 0-45.3L128 320zM7 466.3l51.7-51.7 70.6 70.6-19.7 19.7c-4.5 4.5-10.6 7-17 7L24 512c-13.3 0-24-10.7-24-24l0-4.7c0-6.4 2.5-12.5 7-17z"/></svg>',image:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M64 32C28.7 32 0 60.7 0 96L0 416c0 35.3 28.7 64 64 64l320 0c35.3 0 64-28.7 64-64l0-320c0-35.3-28.7-64-64-64L64 32zm64 80a48 48 0 1 1 0 96 48 48 0 1 1 0-96zM272 224c8.4 0 16.1 4.4 20.5 11.5l88 144c4.5 7.4 4.7 16.7 .5 24.3S368.7 416 360 416L88 416c-8.9 0-17.2-5-21.3-12.9s-3.5-17.5 1.6-24.8l56-80c4.5-6.4 11.8-10.2 19.7-10.2s15.2 3.8 19.7 10.2l26.4 37.8 61.4-100.5c4.4-7.1 12.1-11.5 20.5-11.5z"/></svg>',indent:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 64C0 46.3 14.3 32 32 32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 96C14.3 96 0 81.7 0 64zM192 192c0-17.7 14.3-32 32-32l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32zm32 96l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zM0 448c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32zM127.8 268.6L25.8 347.9C15.3 356.1 0 348.6 0 335.3L0 176.7c0-13.3 15.3-20.8 25.8-12.6l101.9 79.3c8.2 6.4 8.2 18.9 0 25.3z"/></svg>',indeterminate:'<svg part="indeterminate-icon" class="icon" viewBox="0 0 16 16"><g stroke="none" stroke-width="1" fill="none" fill-rule="evenodd" stroke-linecap="round"><g stroke="currentColor" stroke-width="2"><g transform="translate(2.285714 6.857143)"><path d="M10.2857143,1.14285714 L1.14285714,1.14285714"/></g></g></g></svg>',italic:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 64c0-17.7 14.3-32 32-32l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-58.7 0-133.3 320 64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l58.7 0 133.3-320-64 0c-17.7 0-32-14.3-32-32z"/></svg>',link:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M419.5 96c-16.6 0-32.7 4.5-46.8 12.7-15.8-16-34.2-29.4-54.5-39.5 28.2-24 64.1-37.2 101.3-37.2 86.4 0 156.5 70 156.5 156.5 0 41.5-16.5 81.3-45.8 110.6l-71.1 71.1c-29.3 29.3-69.1 45.8-110.6 45.8-86.4 0-156.5-70-156.5-156.5 0-1.5 0-3 .1-4.5 .5-17.7 15.2-31.6 32.9-31.1s31.6 15.2 31.1 32.9c0 .9 0 1.8 0 2.6 0 51.1 41.4 92.5 92.5 92.5 24.5 0 48-9.7 65.4-27.1l71.1-71.1c17.3-17.3 27.1-40.9 27.1-65.4 0-51.1-41.4-92.5-92.5-92.5zM275.2 173.3c-1.9-.8-3.8-1.9-5.5-3.1-12.6-6.5-27-10.2-42.1-10.2-24.5 0-48 9.7-65.4 27.1L91.1 258.2c-17.3 17.3-27.1 40.9-27.1 65.4 0 51.1 41.4 92.5 92.5 92.5 16.5 0 32.6-4.4 46.7-12.6 15.8 16 34.2 29.4 54.6 39.5-28.2 23.9-64 37.2-101.3 37.2-86.4 0-156.5-70-156.5-156.5 0-41.5 16.5-81.3 45.8-110.6l71.1-71.1c29.3-29.3 69.1-45.8 110.6-45.8 86.6 0 156.5 70.6 156.5 156.9 0 1.3 0 2.6 0 3.9-.4 17.7-15.1 31.6-32.8 31.2s-31.6-15.1-31.2-32.8c0-.8 0-1.5 0-2.3 0-33.7-18-63.3-44.8-79.6z"/></svg>',"link-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-122-122c4.2-3.4 8.3-7.1 12.1-10.9l71.1-71.1c29.3-29.3 45.8-69.1 45.8-110.6 0-86.4-70-156.5-156.5-156.5-37.3 0-73.1 13.3-101.3 37.2 20.3 10.1 38.7 23.5 54.5 39.5 14.1-8.3 30.2-12.7 46.8-12.7 51.1 0 92.5 41.4 92.5 92.5 0 24.5-9.7 48-27.1 65.4l-71.1 71.1c-3.9 3.9-8.1 7.4-12.6 10.5l-47.5-47.5c16.5-.9 29.7-14.4 30.2-31.1 0-1.3 0-2.6 0-3.9 0-86.3-69.9-156.9-156.5-156.9-19.2 0-37.9 3.5-55.5 10.2L41-24.9zM225.9 160c.6 0 1.1 0 1.7 0 15.1 0 29.5 3.7 42.1 10.2 1.8 1.2 3.6 2.3 5.5 3.1 26.8 16.3 44.8 45.9 44.8 79.6 0 .4 0 .8 0 1.2L225.9 160zM346.2 416L192 261.8c1.2 84.6 69.6 152.9 154.1 154.1zM139.7 209.5l-45.3-45.3-48.6 48.6c-29.3 29.3-45.8 69.1-45.8 110.6 0 86.4 70 156.5 156.5 156.5 37.2 0 73.1-13.3 101.3-37.2-20.3-10.1-38.8-23.5-54.6-39.5-14 8.2-30.1 12.6-46.7 12.6-51.1 0-92.5-41.4-92.5-92.5 0-24.5 9.7-48 27.1-65.4l48.6-48.6z"/></svg>',"list-ol":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 72C0 58.8 10.7 48 24 48l48 0c13.3 0 24 10.7 24 24l0 104 24 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-96 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l24 0 0-80-24 0C10.7 96 0 85.3 0 72zM30.4 301.2C41.8 292.6 55.7 288 70 288l4.9 0c33.7 0 61.1 27.4 61.1 61.1 0 19.6-9.4 37.9-25.2 49.4l-24 17.5 33.2 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-90.7 0C13.1 464 0 450.9 0 434.7 0 425.3 4.5 416.5 12.1 411l70.5-51.3c3.4-2.5 5.4-6.4 5.4-10.6 0-7.2-5.9-13.1-13.1-13.1L70 336c-3.9 0-7.7 1.3-10.8 3.6L38.4 355.2c-10.6 8-25.6 5.8-33.6-4.8S-1 324.8 9.6 316.8l20.8-15.6zM224 64l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zm0 160l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zm0 160l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32z"/></svg>',"list-ul":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 144a48 48 0 1 0 0-96 48 48 0 1 0 0 96zM192 64c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L192 64zm0 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-288 0zm0 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-288 0zM48 464a48 48 0 1 0 0-96 48 48 0 1 0 0 96zM96 256a48 48 0 1 0 -96 0 48 48 0 1 0 96 0z"/></svg>',"magnifying-glass":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM208 352a144 144 0 1 0 0-288 144 144 0 1 0 0 288z"/></svg>',"magnifying-glass-minus":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2026 Fonticons, Inc. --><path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM136 184c-13.3 0-24 10.7-24 24s10.7 24 24 24l144 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-144 0z"/></svg>',"magnifying-glass-plus":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2026 Fonticons, Inc. --><path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM208 112c-13.3 0-24 10.7-24 24l0 48-48 0c-13.3 0-24 10.7-24 24s10.7 24 24 24l48 0 0 48c0 13.3 10.7 24 24 24s24-10.7 24-24l0-48 48 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-48 0 0-48c0-13.3-10.7-24-24-24z"/></svg>',minus:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M0 256c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32z"/></svg>',outdent:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M.4 64c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-384 0C14.8 96 .4 81.7 .4 64zm192 128c0-17.7 14.3-32 32-32l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32zm32 96l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zM.4 448c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-384 0c-17.7 0-32-14.3-32-32zM.7 268.6c-8.2-6.4-8.2-18.9 0-25.3l101.9-79.3c10.5-8.2 25.8-.7 25.8 12.6l0 158.6c0 13.3-15.3 20.8-25.8 12.6L.7 268.6z"/></svg>',palette:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M512 256c0 .9 0 1.8 0 2.7-.4 36.5-33.6 61.3-70.1 61.3L344 320c-26.5 0-48 21.5-48 48 0 3.4 .4 6.7 1 9.9 2.1 10.2 6.5 20 10.8 29.9 6.1 13.8 12.1 27.5 12.1 42 0 31.8-21.6 60.7-53.4 62-3.5 .1-7 .2-10.6 .2-141.4 0-256-114.6-256-256S114.6 0 256 0 512 114.6 512 256zM128 288a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm0-96a32 32 0 1 0 0-64 32 32 0 1 0 0 64zM288 96a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm96 96a32 32 0 1 0 0-64 32 32 0 1 0 0 64z"/></svg>',paragraph:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M160 0L416 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-32 0 0 416c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-416-48 0 0 416c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-160-48 0C71.6 320 0 248.4 0 160S71.6 0 160 0z"/></svg>',paste:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M64 0C28.7 0 0 28.7 0 64L0 384c0 35.3 28.7 64 64 64l112 0 0-224c0-61.9 50.1-112 112-112l64 0 0-48c0-35.3-28.7-64-64-64L64 0zM248 112l-144 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l144 0c13.3 0 24 10.7 24 24s-10.7 24-24 24zm40 48c-35.3 0-64 28.7-64 64l0 224c0 35.3 28.7 64 64 64l160 0c35.3 0 64-28.7 64-64l0-165.5c0-17-6.7-33.3-18.7-45.3l-58.5-58.5c-12-12-28.3-18.7-45.3-18.7L288 160z"/></svg>',pause:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M48 32C21.5 32 0 53.5 0 80L0 432c0 26.5 21.5 48 48 48l64 0c26.5 0 48-21.5 48-48l0-352c0-26.5-21.5-48-48-48L48 32zm224 0c-26.5 0-48 21.5-48 48l0 352c0 26.5 21.5 48 48 48l64 0c26.5 0 48-21.5 48-48l0-352c0-26.5-21.5-48-48-48l-64 0z"/></svg>',"picture-in-picture":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M448 32c35.3 0 64 28.7 64 64l0 112-64 0 0-112-384 0 0 320 144 0 0 64-144 0-6.5-.3c-30.1-3.1-54.1-27-57.1-57.1L0 416 0 96C0 62.9 25.2 35.6 57.5 32.3L64 32 448 32zm16 224c26.5 0 48 21.5 48 48l0 128c0 26.5-21.5 48-48 48l-160 0c-26.5 0-48-21.5-48-48l0-128c0-26.5 21.5-48 48-48l160 0z"/></svg>',play:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M91.2 36.9c-12.4-6.8-27.4-6.5-39.6 .7S32 57.9 32 72l0 368c0 14.1 7.5 27.2 19.6 34.4s27.2 7.5 39.6 .7l336-184c12.8-7 20.8-20.5 20.8-35.1s-8-28.1-20.8-35.1l-336-184z"/></svg>',"play-circle":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zM188.3 147.1c-7.6 4.2-12.3 12.3-12.3 20.9l0 176c0 8.7 4.7 16.7 12.3 20.9s16.8 4.1 24.3-.5l144-88c7.1-4.4 11.5-12.1 11.5-20.5s-4.4-16.1-11.5-20.5l-144-88c-7.4-4.5-16.7-4.7-24.3-.5z"/></svg>',plus:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M352 128C352 110.3 337.7 96 320 96C302.3 96 288 110.3 288 128L288 288L128 288C110.3 288 96 302.3 96 320C96 337.7 110.3 352 128 352L288 352L288 512C288 529.7 302.3 544 320 544C337.7 544 352 529.7 352 512L352 352L512 352C529.7 352 544 337.7 544 320C544 302.3 529.7 288 512 288L352 288L352 128z"/></svg>',"quote-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 216C0 149.7 53.7 96 120 96l8 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-8 0c-30.9 0-56 25.1-56 56l0 8 64 0c35.3 0 64 28.7 64 64l0 64c0 35.3-28.7 64-64 64l-64 0c-35.3 0-64-28.7-64-64L0 216zm256 0c0-66.3 53.7-120 120-120l8 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-8 0c-30.9 0-56 25.1-56 56l0 8 64 0c35.3 0 64 28.7 64 64l0 64c0 35.3-28.7 64-64 64l-64 0c-35.3 0-64-28.7-64-64l0-136z"/></svg>',"rotate-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M24 192l144 0c9.7 0 18.5-5.8 22.2-14.8s1.7-19.3-5.2-26.2l-46.7-46.7c75.3-58.6 184.3-53.3 253.5 15.9 75 75 75 196.5 0 271.5s-196.5 75-271.5 0c-10.2-10.2-19-21.3-26.4-33-9.5-14.9-29.3-19.3-44.2-9.8s-19.3 29.3-9.8 44.2C49.7 408.7 61.4 423.5 75 437 175 537 337 537 437 437S537 175 437 75C342.8-19.3 193.3-24.7 92.7 58.8L41 7C34.1 .2 23.8-1.9 14.8 1.8S0 14.3 0 24L0 168c0 13.3 10.7 24 24 24z"/></svg>',"rotate-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M488 192l-144 0c-9.7 0-18.5-5.8-22.2-14.8s-1.7-19.3 5.2-26.2l46.7-46.7c-75.3-58.6-184.3-53.3-253.5 15.9-75 75-75 196.5 0 271.5s196.5 75 271.5 0c8.2-8.2 15.5-16.9 21.9-26.1 10.1-14.5 30.1-18 44.6-7.9s18 30.1 7.9 44.6c-8.5 12.2-18.2 23.8-29.1 34.7-100 100-262.1 100-362 0S-25 175 75 75c94.3-94.3 243.7-99.6 344.3-16.2L471 7c6.9-6.9 17.2-8.9 26.2-5.2S512 14.3 512 24l0 144c0 13.3-10.7 24-24 24z"/></svg>',star:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M309.5-18.9c-4.1-8-12.4-13.1-21.4-13.1s-17.3 5.1-21.4 13.1L193.1 125.3 33.2 150.7c-8.9 1.4-16.3 7.7-19.1 16.3s-.5 18 5.8 24.4l114.4 114.5-25.2 159.9c-1.4 8.9 2.3 17.9 9.6 23.2s16.9 6.1 25 2L288.1 417.6 432.4 491c8 4.1 17.7 3.3 25-2s11-14.2 9.6-23.2L441.7 305.9 556.1 191.4c6.4-6.4 8.6-15.8 5.8-24.4s-10.1-14.9-19.1-16.3L383 125.3 309.5-18.9z"/></svg>',strikethrough:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M96 157.5C96 88.2 152.2 32 221.5 32L368 32c17.7 0 32 14.3 32 32s-14.3 32-32 32L221.5 96c-34 0-61.5 27.5-61.5 61.5 0 31 23.1 57.2 53.9 61l44.1 5.5 222 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32s14.3-32 32-32l83.1 0C103 204.6 96 181.8 96 157.5zM349.2 336l65.5 0c.9 6.1 1.4 12.2 1.4 18.5 0 69.3-56.2 125.5-125.5 125.5L144 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l146.5 0c34 0 61.5-27.5 61.5-61.5 0-6.4-1-12.7-2.8-18.5z"/></svg>',subscript:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M96 64C78.3 64 64 78.3 64 96s14.3 32 32 32l15.3 0 89.6 128-89.6 128-15.3 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l32 0c10.4 0 20.2-5.1 26.2-13.6L240 311.8 325.8 434.4c6 8.6 15.8 13.6 26.2 13.6l32 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-15.3 0-89.6-128 89.6-128 15.3 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-32 0c-10.4 0-20.2 5.1-26.2 13.6L240 200.2 154.2 77.6C148.2 69.1 138.4 64 128 64L96 64zM544 320c0-11.1-5.7-21.4-15.2-27.2s-21.2-6.4-31.1-1.4l-32 16c-15.8 7.9-22.2 27.1-14.3 42.9 5.6 11.2 16.9 17.7 28.6 17.7l0 80c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l0-128z"/></svg>',superscript:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M544 32c0-11.1-5.7-21.4-15.2-27.2s-21.2-6.4-31.1-1.4l-32 16C449.9 27.3 443.5 46.5 451.4 62.3 457 73.5 468.3 80 480 80l0 80c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l0-128zM96 64C78.3 64 64 78.3 64 96s14.3 32 32 32l15.3 0 89.6 128-89.6 128-15.3 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l32 0c10.4 0 20.2-5.1 26.2-13.6L240 311.8 325.8 434.4c6 8.6 15.8 13.6 26.2 13.6l32 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-15.3 0-89.6-128 89.6-128 15.3 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-32 0c-10.4 0-20.2 5.1-26.2 13.6L240 200.2 154.2 77.6C148.2 69.1 138.4 64 128 64L96 64z"/></svg>',table:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M384 32c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64l-320 0-6.5-.3C25.2 476.4 0 449.1 0 416L0 96C0 60.7 28.7 32 64 32l320 0zM64 320l0 96 128 0 0-96-128 0zm192 0l0 96 128 0 0-96-128 0zM64 256l128 0 0-96-128 0 0 96zm192 0l128 0 0-96-128 0 0 96z"/></svg>',"table-cells":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M384 96l0 64-64 0 0-64 64 0zm0 128l0 64-64 0 0-64 64 0zm0 128l0 64-64 0 0-64 64 0zM256 288l-64 0 0-64 64 0 0 64zm-64 64l64 0 0 64-64 0 0-64zm-64-64l-64 0 0-64 64 0 0 64zM64 352l64 0 0 64-64 0 0-64zm0-192l0-64 64 0 0 64-64 0zm128 0l0-64 64 0 0 64-64 0zM64 32C28.7 32 0 60.7 0 96L0 416c0 35.3 28.7 64 64 64l320 0c35.3 0 64-28.7 64-64l0-320c0-35.3-28.7-64-64-64L64 32z"/></svg>',"table-cells-large":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M384 96l-128 0 0 128 128 0 0-128zm64 128l0 192c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96C0 60.7 28.7 32 64 32l320 0c35.3 0 64 28.7 64 64l0 128zM64 288l0 128 128 0 0-128-128 0zm128-64l0-128-128 0 0 128 128 0zm64 64l0 128 128 0 0-128-128 0z"/></svg>',"table-columns":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 96C0 60.7 28.7 32 64 32l320 0c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96zm64 64l0 256 128 0 0-256-128 0zm320 0l-128 0 0 256 128 0 0-256z"/></svg>',"text-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9L322.7 256.9 368.2 96 471 96 465 120.2c-4.3 17.1 6.1 34.5 23.3 38.8s34.5-6.1 38.8-23.3l11-44.1C545.6 61.3 522.7 32 491.5 32l-319 0c-19.8 0-37.3 12.1-44.5 30.1l-87-87zM180.4 114.5l4.6-18.5 116.7 0-30.8 109-90.5-90.5zM241 310.8L211.3 416 160 416c-17.7 0-32 14.3-32 32s14.3 32 32 32l160 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-42.2 0 15.1-53.3-51.9-51.9z"/></svg>',thumbtack:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 32C32 14.3 46.3 0 64 0L320 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-29.5 0 10.3 134.1c37.1 21.2 65.8 56.4 78.2 99.7l3.8 13.4c2.8 9.7 .8 20-5.2 28.1S362 352 352 352L32 352c-10 0-19.5-4.7-25.5-12.7s-8-18.4-5.2-28.1L5 297.8c12.4-43.3 41-78.5 78.2-99.7L93.5 64 64 64C46.3 64 32 49.7 32 32zM160 400l64 0 0 112c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-112z"/></svg>',trash:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M136.7 5.9L128 32 32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-96 0-8.7-26.1C306.9-7.2 294.7-16 280.9-16L167.1-16c-13.8 0-26 8.8-30.4 21.9zM416 144L32 144 53.1 467.1C54.7 492.4 75.7 512 101 512L347 512c25.3 0 46.3-19.6 47.9-44.9L416 144z"/></svg>',underline:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 32C0 14.3 14.3 0 32 0L96 0c17.7 0 32 14.3 32 32S113.7 64 96 64l0 160c0 53 43 96 96 96s96-43 96-96l0-160c-17.7 0-32-14.3-32-32S270.3 0 288 0l64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l0 160c0 88.4-71.6 160-160 160S32 312.4 32 224L32 64C14.3 64 0 49.7 0 32zM0 480c0-17.7 14.3-32 32-32l320 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 512c-17.7 0-32-14.3-32-32z"/></svg>',"up-down":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M406.6 502.6l96-96c9.2-9.2 11.9-22.9 6.9-34.9S492.9 352 480 352l-64 0 0-320c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 320-64 0c-12.9 0-24.6 7.8-29.6 19.8s-2.2 25.7 6.9 34.9l96 96c12.5 12.5 32.8 12.5 45.3 0zM150.6 9.4c-12.5-12.5-32.8-12.5-45.3 0l-96 96c-9.2 9.2-11.9 22.9-6.9 34.9S19.1 160 32 160l64 0 0 320c0 17.7 14.3 32 32 32s32-14.3 32-32l0-320 64 0c12.9 0 24.6-7.8 29.6-19.8s2.2-25.7-6.9-34.9l-96-96z"/></svg>',upload:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M352 173.3L352 384C352 401.7 337.7 416 320 416C302.3 416 288 401.7 288 384L288 173.3L246.6 214.7C234.1 227.2 213.8 227.2 201.3 214.7C188.8 202.2 188.8 181.9 201.3 169.4L297.3 73.4C309.8 60.9 330.1 60.9 342.6 73.4L438.6 169.4C451.1 181.9 451.1 202.2 438.6 214.7C426.1 227.2 405.8 227.2 393.3 214.7L352 173.3zM320 464C364.2 464 400 428.2 400 384L480 384C515.3 384 544 412.7 544 448L544 480C544 515.3 515.3 544 480 544L160 544C124.7 544 96 515.3 96 480L96 448C96 412.7 124.7 384 160 384L240 384C240 428.2 275.8 464 320 464zM464 488C477.3 488 488 477.3 488 464C488 450.7 477.3 440 464 440C450.7 440 440 450.7 440 464C440 477.3 450.7 488 464 488z"/></svg>',user:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M224 248a120 120 0 1 0 0-240 120 120 0 1 0 0 240zm-29.7 56C95.8 304 16 383.8 16 482.3 16 498.7 29.3 512 45.7 512l356.6 0c16.4 0 29.7-13.3 29.7-29.7 0-98.5-79.8-178.3-178.3-178.3l-59.4 0z"/></svg>',volume:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM441.1 107c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C443.3 170.7 464 210.9 464 256s-20.7 85.3-53.2 111.8c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5c43.2-35.2 70.9-88.9 70.9-149s-27.7-113.8-70.9-149zm-60.5 74.5c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C361.1 227.6 368 241 368 256s-6.9 28.4-17.7 37.3c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5C402.1 312.9 416 286.1 416 256s-13.9-56.9-35.5-74.5z"/></svg>',"volume-low":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM380.6 181.5c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C361.1 227.6 368 241 368 256s-6.9 28.4-17.7 37.3c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5C402.1 312.9 416 286.1 416 256s-13.9-56.9-35.5-74.5z"/></svg>',"volume-xmark":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM367 175c-9.4 9.4-9.4 24.6 0 33.9l47 47-47 47c-9.4 9.4-9.4 24.6 0 33.9s24.6 9.4 33.9 0l47-47 47 47c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-47-47 47-47c9.4-9.4 9.4-24.6 0-33.9s-24.6-9.4-33.9 0l-47 47-47-47c-9.4-9.4-24.6-9.4-33.9 0z"/></svg>',xmark:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M55.1 73.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L147.2 256 9.9 393.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192.5 301.3 329.9 438.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.8 256 375.1 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192.5 210.7 55.1 73.4z"/></svg>'},regular:{calendar:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M216 64C229.3 64 240 74.7 240 88L240 128L400 128L400 88C400 74.7 410.7 64 424 64C437.3 64 448 74.7 448 88L448 128L480 128C515.3 128 544 156.7 544 192L544 480C544 515.3 515.3 544 480 544L160 544C124.7 544 96 515.3 96 480L96 192C96 156.7 124.7 128 160 128L192 128L192 88C192 74.7 202.7 64 216 64zM216 176L160 176C151.2 176 144 183.2 144 192L144 240L496 240L496 192C496 183.2 488.8 176 480 176L216 176zM144 288L144 480C144 488.8 151.2 496 160 496L480 496C488.8 496 496 488.8 496 480L496 288L144 288z"/></svg>',"circle-question":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M464 256a208 208 0 1 0 -416 0 208 208 0 1 0 416 0zM0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zm256-80c-17.7 0-32 14.3-32 32 0 13.3-10.7 24-24 24s-24-10.7-24-24c0-44.2 35.8-80 80-80s80 35.8 80 80c0 47.2-36 67.2-56 74.5l0 3.8c0 13.3-10.7 24-24 24s-24-10.7-24-24l0-8.1c0-20.5 14.8-35.2 30.1-40.2 6.4-2.1 13.2-5.5 18.2-10.3 4.3-4.2 7.7-10 7.7-19.6 0-17.7-14.3-32-32-32zM224 368a32 32 0 1 1 64 0 32 32 0 1 1 -64 0z"/></svg>',"circle-xmark":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M256 48a208 208 0 1 1 0 416 208 208 0 1 1 0-416zm0 464a256 256 0 1 0 0-512 256 256 0 1 0 0 512zM167 167c-9.4 9.4-9.4 24.6 0 33.9l55 55-55 55c-9.4 9.4-9.4 24.6 0 33.9s24.6 9.4 33.9 0l55-55 55 55c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-55-55 55-55c9.4-9.4 9.4-24.6 0-33.9s-24.6-9.4-33.9 0l-55 55-55-55c-9.4-9.4-24.6-9.4-33.9 0z"/></svg>',clock:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M528 320C528 434.9 434.9 528 320 528C205.1 528 112 434.9 112 320C112 205.1 205.1 112 320 112C434.9 112 528 205.1 528 320zM64 320C64 461.4 178.6 576 320 576C461.4 576 576 461.4 576 320C576 178.6 461.4 64 320 64C178.6 64 64 178.6 64 320zM296 184L296 320C296 328 300 335.5 306.7 340L402.7 404C413.7 411.4 428.6 408.4 436 397.3C443.4 386.2 440.4 371.4 429.3 364L344 307.2L344 184C344 170.7 333.3 160 320 160C306.7 160 296 170.7 296 184z"/></svg>',copy:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M384 336l-192 0c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l133.5 0c4.2 0 8.3 1.7 11.3 4.7l58.5 58.5c3 3 4.7 7.1 4.7 11.3L400 320c0 8.8-7.2 16-16 16zM192 384l192 0c35.3 0 64-28.7 64-64l0-197.5c0-17-6.7-33.3-18.7-45.3L370.7 18.7C358.7 6.7 342.5 0 325.5 0L192 0c-35.3 0-64 28.7-64 64l0 256c0 35.3 28.7 64 64 64zM64 128c-35.3 0-64 28.7-64 64L0 448c0 35.3 28.7 64 64 64l192 0c35.3 0 64-28.7 64-64l0-16-48 0 0 16c0 8.8-7.2 16-16 16L64 464c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l16 0 0-48-16 0z"/></svg>',eye:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M288 80C222.8 80 169.2 109.6 128.1 147.7 89.6 183.5 63 226 49.4 256 63 286 89.6 328.5 128.1 364.3 169.2 402.4 222.8 432 288 432s118.8-29.6 159.9-67.7C486.4 328.5 513 286 526.6 256 513 226 486.4 183.5 447.9 147.7 406.8 109.6 353.2 80 288 80zM95.4 112.6C142.5 68.8 207.2 32 288 32s145.5 36.8 192.6 80.6c46.8 43.5 78.1 95.4 93 131.1 3.3 7.9 3.3 16.7 0 24.6-14.9 35.7-46.2 87.7-93 131.1-47.1 43.7-111.8 80.6-192.6 80.6S142.5 443.2 95.4 399.4c-46.8-43.5-78.1-95.4-93-131.1-3.3-7.9-3.3-16.7 0-24.6 14.9-35.7 46.2-87.7 93-131.1zM288 336c44.2 0 80-35.8 80-80 0-29.6-16.1-55.5-40-69.3-1.4 59.7-49.6 107.9-109.3 109.3 13.8 23.9 39.7 40 69.3 40zm-79.6-88.4c2.5 .3 5 .4 7.6 .4 35.3 0 64-28.7 64-64 0-2.6-.2-5.1-.4-7.6-37.4 3.9-67.2 33.7-71.1 71.1zm45.6-115c10.8-3 22.2-4.5 33.9-4.5 8.8 0 17.5 .9 25.8 2.6 .3 .1 .5 .1 .8 .2 57.9 12.2 101.4 63.7 101.4 125.2 0 70.7-57.3 128-128 128-61.6 0-113-43.5-125.2-101.4-1.8-8.6-2.8-17.5-2.8-26.6 0-11 1.4-21.8 4-32 .2-.7 .3-1.3 .5-1.9 11.9-43.4 46.1-77.6 89.5-89.5z"/></svg>',"eye-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-96.4-96.4c2.7-2.4 5.4-4.8 8-7.2 46.8-43.5 78.1-95.4 93-131.1 3.3-7.9 3.3-16.7 0-24.6-14.9-35.7-46.2-87.7-93-131.1-47.1-43.7-111.8-80.6-192.6-80.6-56.8 0-105.6 18.2-146 44.2L41-24.9zM176.9 111.1c32.1-18.9 69.2-31.1 111.1-31.1 65.2 0 118.8 29.6 159.9 67.7 38.5 35.7 65.1 78.3 78.6 108.3-13.6 30-40.2 72.5-78.6 108.3-3.1 2.8-6.2 5.6-9.4 8.4L393.8 328c14-20.5 22.2-45.3 22.2-72 0-70.7-57.3-128-128-128-26.7 0-51.5 8.2-72 22.2l-39.1-39.1zm182 182l-108-108c11.1-5.8 23.7-9.1 37.1-9.1 44.2 0 80 35.8 80 80 0 13.4-3.3 26-9.1 37.1zM103.4 173.2l-34-34c-32.6 36.8-55 75.8-66.9 104.5-3.3 7.9-3.3 16.7 0 24.6 14.9 35.7 46.2 87.7 93 131.1 47.1 43.7 111.8 80.6 192.6 80.6 37.3 0 71.2-7.9 101.5-20.6L352.2 422c-20 6.4-41.4 10-64.2 10-65.2 0-118.8-29.6-159.9-67.7-38.5-35.7-65.1-78.3-78.6-108.3 10.4-23.1 28.6-53.6 54-82.8z"/></svg>',star:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M288.1-32c9 0 17.3 5.1 21.4 13.1L383 125.3 542.9 150.7c8.9 1.4 16.3 7.7 19.1 16.3s.5 18-5.8 24.4L441.7 305.9 467 465.8c1.4 8.9-2.3 17.9-9.6 23.2s-17 6.1-25 2L288.1 417.6 143.8 491c-8 4.1-17.7 3.3-25-2s-11-14.2-9.6-23.2L134.4 305.9 20 191.4c-6.4-6.4-8.6-15.8-5.8-24.4s10.1-14.9 19.1-16.3l159.9-25.4 73.6-144.2c4.1-8 12.4-13.1 21.4-13.1zm0 76.8L230.3 158c-3.5 6.8-10 11.6-17.6 12.8l-125.5 20 89.8 89.9c5.4 5.4 7.9 13.1 6.7 20.7l-19.8 125.5 113.3-57.6c6.8-3.5 14.9-3.5 21.8 0l113.3 57.6-19.8-125.5c-1.2-7.6 1.3-15.3 6.7-20.7l89.8-89.9-125.5-20c-7.6-1.2-14.1-6-17.6-12.8L288.1 44.8z"/></svg>'}},ah=new Map,H1={name:"system",resolver:(e,t="classic",n="solid")=>{let o=a=>{let l=a?.[n]?.[e]??(Ur[n]??Ur.solid)[e]??Ur.regular[e]??Ur.regular["circle-question"];return l?D1(l):""},s=pc(e,To(),Wr()),r=ih[s];if(!r)return o();let i=ah.get(s);return i||(i=r().then(a=>a.default,()=>{}),ah.set(s,i)),i.then(o)},mutator:e=>{e.hasAttribute("fill")||e.setAttribute("fill","currentColor")}},Gr=H1;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ma=[rh,Gr],uc=new Set;function hc(e){uc.add(e)}function mc(e){uc.delete(e)}function Zr(e){return ma.find(t=>t.name===e)}function fa(e,t){lh(e),ma.push({name:e,resolver:t.resolver,mutator:t.mutator,spriteSheet:t.spriteSheet}),uc.forEach(n=>{n.library===e&&n.setIcon()})}function lh(e){ma=ma.filter(t=>t.name!==e)}/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var{I:px}=Ru;var ch=(e,t)=>t===void 0?e?._$litType$!==void 0:e?._$litType$===t;var dh=e=>e.strings===void 0;var j1={},ph=(e,t=j1)=>e._$AH=t;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Xr=Symbol(),ga=Symbol(),fc,gc=new Map,yt=class extends Xe{constructor(){super(...arguments),this.svg=null,this.autoWidth=!1,this.swapOpacity=!1,this.label="",this.library="default",this.rotate=0,this.resolveIcon=async(e,t)=>{let n;if(t?.spriteSheet){this.hasUpdated||await this.updateComplete,this.svg=fe`<svg part="svg">
        <use part="use" href="${e}"></use>
      </svg>`,await this.updateComplete;let o=this.shadowRoot.querySelector("[part='svg']");return typeof t.mutator=="function"&&t.mutator(o,this),this.svg}try{if(n=await fetch(e,{mode:"cors"}),!n.ok)return n.status===410?Xr:ga}catch{return ga}try{let o=document.createElement("div");o.innerHTML=await n.text();let s=o.firstElementChild;if(s?.tagName?.toLowerCase()!=="svg")return Xr;fc||(fc=new DOMParser);let i=fc.parseFromString(s.outerHTML,"text/html").body.querySelector("svg");return i?(i.part.add("svg"),document.adoptNode(i)):Xr}catch{return Xr}}}connectedCallback(){super.connectedCallback(),hc(this)}firstUpdated(e){super.firstUpdated(e),this.hasAttribute("rotate")&&this.style.setProperty("--rotate-angle",`${this.rotate}deg`),this.setIcon()}disconnectedCallback(){super.disconnectedCallback(),mc(this)}async getIconSource(){let e=Zr(this.library),t=this.family||To();if(this.name&&e){let n=this.canvas==="auto"||this.autoWidth,o;try{o=await e.resolver(this.name,t,this.variant,n)}catch{o=void 0}return{url:o,fromLibrary:!0}}return{url:this.src,fromLibrary:!1}}handleLabelChange(){typeof this.label=="string"&&this.label.length>0?(this.setAttribute("role","img"),this.setAttribute("aria-label",this.label),this.removeAttribute("aria-hidden")):(this.removeAttribute("role"),this.removeAttribute("aria-label"),this.setAttribute("aria-hidden","true"))}async setIcon(){let{url:e,fromLibrary:t}=await this.getIconSource(),n=t?Zr(this.library):void 0;if(!e){this.svg=null;return}let o=gc.get(e);o||(o=this.resolveIcon(e,n),gc.set(e,o));let s=await o;s===ga&&gc.delete(e);let r=await this.getIconSource();if(e===r.url){if(ch(s)){this.svg=s;return}switch(s){case ga:case Xr:this.svg=null,this.dispatchEvent(new Qu);break;default:this.svg=s.cloneNode(!0),n?.mutator?.(this.svg,this),this.dispatchEvent(new eh)}}}willUpdate(e){return this.style||this.setStyleProperty("--rotate-angle",`${this.rotate}deg`),super.willUpdate(e)}updated(e){super.updated(e);let t=Zr(this.library);this.hasAttribute("rotate")&&this.style.setProperty("--rotate-angle",`${this.rotate}deg`);let n=this.shadowRoot?.querySelector("svg");n&&t?.mutator?.(n,this)}render(){return this.hasUpdated?this.svg:fe`<svg part="svg" width="16" height="16" viewBox="0 0 16 16"></svg>`}};yt.css=th;x([st()],yt.prototype,"svg",2);x([E({reflect:!0})],yt.prototype,"name",2);x([E({reflect:!0})],yt.prototype,"family",2);x([E({reflect:!0})],yt.prototype,"variant",2);x([E({reflect:!0})],yt.prototype,"canvas",2);x([E({attribute:"auto-width",type:Boolean,reflect:!0})],yt.prototype,"autoWidth",2);x([E({attribute:"swap-opacity",type:Boolean,reflect:!0})],yt.prototype,"swapOpacity",2);x([E()],yt.prototype,"src",2);x([E()],yt.prototype,"label",2);x([E({reflect:!0})],yt.prototype,"library",2);x([E({type:Number,reflect:!0})],yt.prototype,"rotate",2);x([E({type:String,reflect:!0})],yt.prototype,"flip",2);x([E({type:String,reflect:!0})],yt.prototype,"animation",2);x([$e("label")],yt.prototype,"handleLabelChange",1);x([$e(["family","name","library","variant","src","autoWidth","canvas","swapOpacity"],{waitUntilFirstUpdate:!0})],yt.prototype,"setIcon",1);yt=x([Be("wa-icon")],yt);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var uh=Ee`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var hh=class extends Event{constructor(){super("wa-clear",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var mh=(e={})=>{let{validationElement:t,validationProperty:n}=e;t||typeof document<"u"&&"createElement"in document&&(t=Object.assign(document.createElement("input"),{required:!0})),n||(n="value");let o={observedAttributes:["required"],message:t?.validationMessage,checkValidity(s){let r={message:"",isValid:!0,invalidKeys:[]};return(s.required??s.hasAttribute("required"))&&!s[n]&&(r.message=typeof o.message=="function"?o.message(s):o.message||"",r.isValid=!1,r.invalidKeys.push("valueMissing")),r}};return o};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Vs=Ee`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ws=class extends Event{constructor(){super("wa-show",{bubbles:!0,cancelable:!0,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Us=class extends Event{constructor(e){super("wa-hide",{bubbles:!0,cancelable:!0,composed:!0}),this.detail=e}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Gs=class extends Event{constructor(){super("wa-after-hide",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Zs=class extends Event{constructor(){super("wa-after-show",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var as=[];function ba(e){Xs(e),as.push(e)}function Xs(e){for(let t=as.length-1;t>=0;t--)if(as[t]===e){as.splice(t,1);break}}function wa(e){return as.length>0&&as[as.length-1]===e}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function co(e,t){return new Promise(n=>{function o(s){s.target===e&&(e.removeEventListener(t,o),n())}e.addEventListener(t,o)})}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */async function bc(e,t,n){return e.animate(t,n).finished.catch(()=>{})}async function Ks(e,t){e.getAnimations(),e.classList.add(t),await new Promise(o=>requestAnimationFrame(()=>o()));let n=[];for(let o of e.getAnimations())o instanceof CSSAnimation&&o.effect?.getComputedTiming().endTime!==1/0&&n.push(o.finished);await Promise.allSettled(n),e.classList.remove(t)}function wc(e){return e=e.toString().toLowerCase(),e.indexOf("ms")>-1?parseFloat(e)||0:e.indexOf("s")>-1?(parseFloat(e)||0)*1e3:parseFloat(e)||0}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Kr=class extends Un{constructor(t){if(super(t),this.it=Ze,t.type!==ln.CHILD)throw Error(this.constructor.directiveName+"() can only be used in child bindings")}render(t){if(t===Ze||t==null)return this._t=void 0,this.it=t;if(t===Lt)return t;if(typeof t!="string")throw Error(this.constructor.directiveName+"() called with a non-string value");if(t===this.it)return this._t;this.it=t;let n=[t];return n.raw=n,this._t={_$litType$:this.constructor.resultType,strings:n,values:[]}}};Kr.directiveName="unsafeHTML",Kr.resultType=1;var fh=Lo(Kr);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Oe=class extends vt{constructor(){super(...arguments),this.assumeInteractionOn=["blur","input"],this.cachedOptions=null,this.hasSlotController=new Mo(this,"hint","label"),this.localize=new ft(this),this.selectionOrder=new Map,this.typeToSelectString="",this.slotChangePending=!1,this.displayLabel="",this.selectedOptions=[],this.name="",this._defaultValue=null,this.size="m",this.placeholder="",this.multiple=!1,this.maxOptionsVisible=3,this.disabled=!1,this.withClear=!1,this.open=!1,this.appearance="outlined",this.pill=!1,this.label="",this.placement="bottom",this.hint="",this.withLabel=!1,this.withHint=!1,this.required=!1,this.getTag=e=>fe`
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
      `,this.handleDocumentFocusIn=e=>{let t=e.composedPath();this&&!t.includes(this)&&this.hide()},this.handleDocumentKeyDown=e=>{let t=e.target,n=t.closest('[part~="clear-button"]')!==null,o=t.closest("wa-button")!==null;if(!(n||o)){if(e.key==="Escape"&&this.open&&wa(this)&&(e.preventDefault(),e.stopPropagation(),this.hide(),this.displayInput.focus({preventScroll:!0})),e.key==="Enter"||e.key===" "&&this.typeToSelectString===""){if(e.preventDefault(),e.stopImmediatePropagation(),!this.open){this.show();return}this.currentOption&&!this.currentOption.disabled&&(this.valueHasChanged=!0,this.hasInteracted=!0,this.multiple?this.toggleOptionSelection(this.currentOption):this.setSelectedOptions(this.currentOption),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.multiple||(this.hide(),this.displayInput.focus({preventScroll:!0})));return}if(["ArrowUp","ArrowDown","Home","End"].includes(e.key)){let s=this.getAllOptions(),r=s.indexOf(this.currentOption),i=Math.max(0,r);if(e.preventDefault(),!this.open&&(this.show(),this.currentOption))return;e.key==="ArrowDown"?(i=r+1,i>s.length-1&&(i=0)):e.key==="ArrowUp"?(i=r-1,i<0&&(i=s.length-1)):e.key==="Home"?i=0:e.key==="End"&&(i=s.length-1),this.setCurrentOption(s[i])}if(e.key?.length===1||e.key==="Backspace"){let s=this.getAllOptions();if(e.metaKey||e.ctrlKey||e.altKey)return;if(!this.open){if(e.key==="Backspace")return;this.show()}e.stopPropagation(),e.preventDefault(),clearTimeout(this.typeToSelectTimeout),this.typeToSelectTimeout=window.setTimeout(()=>this.typeToSelectString="",1e3),e.key==="Backspace"?this.typeToSelectString=this.typeToSelectString.slice(0,-1):this.typeToSelectString+=e.key.toLowerCase();for(let r of s)if(r.label.toLowerCase().startsWith(this.typeToSelectString)){this.setCurrentOption(r);break}}}},this.handleDocumentMouseDown=e=>{let t=e.composedPath();this&&!t.includes(this)&&this.hide()}}static get validators(){let e=[mh({validationElement:Object.assign(document.createElement("select"),{required:!0})})];return[...super.validators,...e]}get validationTarget(){return this.valueInput}set defaultValue(e){this._defaultValue=this.convertDefaultValue(e)}get defaultValue(){return this.convertDefaultValue(this._defaultValue)}rawValuesEqual(e,t){return e==null&&t==null?!0:e==null||t==null||e.length!==t.length?!1:e.every((n,o)=>n===t[o])}convertDefaultValue(e){return!(this.multiple||this.hasAttribute("multiple"))&&Array.isArray(e)&&(e=e[0]),e}set value(e){let t=this.value;e instanceof FormData&&(e=e.getAll(this.name)),e!=null&&!Array.isArray(e)&&(e=[e]);let n=this._value;this._value=e??null,this.rawValuesEqual(n,this._value)||(this.valueHasChanged=!0,this.requestUpdate("value",t))}get value(){let e=this._value??this.defaultValue??null;e!=null&&(e=Array.isArray(e)?e:[e]),this.optionValues=new Set(this.getAllOptions().filter(n=>!n.disabled).map(n=>n.value));let t=e;return e!=null&&(t=e.filter(n=>this.optionValues.has(n)),t=this.multiple?t:t[0],t=t??null),t}handleSizeChange(){Gn(this.localName,this.size)}connectedCallback(){super.connectedCallback(),this.processSlotChange(),this.open=!1}disconnectedCallback(){super.disconnectedCallback(),this.removeOpenListeners(),this.cachedOptions=null}updateDefaultValue(){let t=this.getAllOptions().filter(n=>n.hasAttribute("selected")||n.defaultSelected);if(t.length>0){let n=t.map(o=>o.value);this._defaultValue=this.multiple?n:n[0]}this.hasAttribute("value")&&(this._defaultValue=this.getAttribute("value")||null)}addOpenListeners(){document.addEventListener("focusin",this.handleDocumentFocusIn),document.addEventListener("keydown",this.handleDocumentKeyDown),document.addEventListener("mousedown",this.handleDocumentMouseDown),ba(this),this.getRootNode()!==document&&this.getRootNode().addEventListener("focusin",this.handleDocumentFocusIn)}removeOpenListeners(){document.removeEventListener("focusin",this.handleDocumentFocusIn),document.removeEventListener("keydown",this.handleDocumentKeyDown),document.removeEventListener("mousedown",this.handleDocumentMouseDown),Xs(this),this.getRootNode()!==document&&this.getRootNode().removeEventListener("focusin",this.handleDocumentFocusIn)}handleFocus(){this.displayInput.setSelectionRange(0,0)}handleLabelClick(){this.displayInput.focus()}handleComboboxClick(e){e.preventDefault()}handleComboboxMouseDown(e){let n=e.composedPath().some(o=>o instanceof Element&&o.tagName.toLowerCase()==="wa-button");this.disabled||n||(e.preventDefault(),this.displayInput.focus({preventScroll:!0}),this.open=!this.open)}handleComboboxKeyDown(e){e.stopPropagation(),this.handleDocumentKeyDown(e)}handleClearClick(e){e.stopPropagation(),this.hasInteracted=!0,this.valueHasChanged=!0,this.value!==null&&(this.displayLabel="",this.selectionOrder.clear(),this.setSelectedOptions([]),this.displayInput.focus({preventScroll:!0}),this.updateComplete.then(()=>{this.dispatchEvent(new hh),this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}))}handleClearMouseDown(e){e.stopPropagation(),e.preventDefault()}handleOptionClick(e){let n=e.target.closest("wa-option");n&&!n.disabled&&(this.hasInteracted=!0,this.valueHasChanged=!0,this.multiple?this.toggleOptionSelection(n):this.setSelectedOptions(n),this.updateComplete.then(()=>this.displayInput.focus({preventScroll:!0})),this.requestUpdate("value"),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.multiple||(this.hide(),this.displayInput.focus({preventScroll:!0})))}handleDefaultSlotChange(){this.slotChangePending||(this.slotChangePending=!0,queueMicrotask(()=>{this.slotChangePending=!1,this.processSlotChange()}))}processSlotChange(){if(customElements.get("wa-option")||customElements.whenDefined("wa-option").then(()=>this.handleDefaultSlotChange()),this.didSSR&&!this.hasUpdated){this.updateComplete.then(()=>{this.handleDefaultSlotChange()});return}this.cachedOptions=null;let e=this.getAllOptions();this.updateDefaultValue();let t=this.value;if(t==null||!this.valueHasChanged&&!this.hasInteracted){this.selectionChanged();return}Array.isArray(t)||(t=[t]);let n=e.filter(o=>t.includes(o.value));this.setSelectedOptions(n)}handleTagRemove(e,t){if(e.stopPropagation(),this.disabled)return;this.hasInteracted=!0,this.valueHasChanged=!0;let n=t;if(!n){let o=e.target.closest("wa-tag[data-value]");if(o){let s=o.dataset.value;n=this.selectedOptions.find(r=>r.value===s)}}n&&(this.toggleOptionSelection(n,!1),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}))}getAllOptions(){return this.cachedOptions?this.cachedOptions:this?.querySelectorAll?(this.cachedOptions=[...this.querySelectorAll("wa-option")],this.cachedOptions):[]}getFirstOption(){return this.querySelector("wa-option")}setCurrentOption(e){this.getAllOptions().forEach(n=>{n.current=!1,n.tabIndex=-1}),e&&(this.currentOption=e,e.current=!0,e.tabIndex=0,e.focus({preventScroll:!0}),this.open&&!this.listbox.hidden&&rs(e,this.listbox,"vertical","auto"))}setSelectedOptions(e){let t=this.getAllOptions(),n=Array.isArray(e)?e:[e];t.forEach(o=>{n.includes(o)||(o.selected=!1)}),n.length&&n.forEach(o=>o.selected=!0),this.selectionChanged()}toggleOptionSelection(e,t){t===!0||t===!1?e.selected=t:e.selected=!e.selected,this.selectionChanged()}selectionChanged(){let t=this.getAllOptions().filter(i=>{if(!this.hasInteracted&&!this.valueHasChanged){let a=this.defaultValue,l=Array.isArray(a)?a:[a];return i.hasAttribute("selected")||i.defaultSelected||i.selected||l?.includes(i.value)}return i.selected}),n=new Set(t.map(i=>i.value));for(let i of this.selectionOrder.keys())n.has(i)||this.selectionOrder.delete(i);let s=(this.selectionOrder.size>0?Math.max(...this.selectionOrder.values()):-1)+1;for(let i of t)this.selectionOrder.has(i.value)||this.selectionOrder.set(i.value,s++);this.selectedOptions=t.sort((i,a)=>{let l=this.selectionOrder.get(i.value)??0,c=this.selectionOrder.get(a.value)??0;return l-c});let r=new Set(this.selectedOptions.map(i=>i.value));if(r.size>0||this._value){let i=this._value;if(this._value==null){let a=this.defaultValue??[];this._value=Array.isArray(a)?a:[a]}this._value=this._value?.filter(a=>!this.optionValues?.has(a))??null,this._value?.unshift(...r),this.requestUpdate("value",i)}if(this.multiple)this.placeholder&&!this.value?.length?this.displayLabel="":this.displayLabel=this.localize.term("numOptionsSelected",this.selectedOptions.length);else{let i=this.selectedOptions[0];this.displayLabel=i?.label??""}this.updateComplete.then(()=>{this.updateValidity()})}get tags(){return this.selectedOptions.map((e,t)=>{if(t<this.maxOptionsVisible||this.maxOptionsVisible<=0){let n=this.getTag(e,t);return n?typeof n=="string"?fh(n):n:null}else if(t===this.maxOptionsVisible)return fe`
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
        `;return null})}updated(e){super.updated(e),(e.has("value")||e.has("displayLabel"))&&this.customStates.set("blank",!this.value&&!this.displayLabel)}handleDisabledChange(){this.disabled&&this.open&&(this.open=!1)}handleValueChange(){let e=this.getAllOptions(),t=Array.isArray(this.value)?this.value:[this.value],n=e.filter(o=>t.includes(o.value));this.setSelectedOptions(n),this.updateValidity()}async handleOpenChange(){if(this.open&&!this.disabled){this.setCurrentOption(this.selectedOptions[0]||this.getFirstOption());let e=new Ws;if(this.dispatchEvent(e),e.defaultPrevented){this.open=!1;return}this.addOpenListeners(),this.listbox.hidden=!1,this.popup.active=!0,requestAnimationFrame(()=>{this.setCurrentOption(this.currentOption)}),await Ks(this.popup.popup,"show"),this.currentOption&&rs(this.currentOption,this.listbox,"vertical","auto"),this.dispatchEvent(new Zs)}else{let e=new Us;if(this.dispatchEvent(e),e.defaultPrevented){this.open=!1;return}this.removeOpenListeners(),await Ks(this.popup.popup,"hide"),this.listbox.hidden=!0,this.popup.active=!1,this.dispatchEvent(new Gs)}}async show(){if(this.open||this.disabled){this.open=!1;return}return this.open=!0,co(this,"wa-after-show")}async hide(){if(!this.open||this.disabled){this.open=!1;return}return this.open=!1,co(this,"wa-after-hide")}focus(e){this.displayInput.focus(e)}blur(){this.displayInput.blur()}formResetCallback(){this.selectionOrder.clear(),this.value=this.defaultValue,super.formResetCallback(),this.handleValueChange(),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))})}render(){let e=this.hasSlotController.test("label","withLabel"),t=this.hasSlotController.test("hint","withHint"),n=this.label?!0:!!e,o=this.hint?!0:!!t,s=(this.hasUpdated||!1)&&this.withClear&&!this.disabled&&(this.displayLabel||this.value&&this.value.length>0);return fe`
      <div
        part="form-control"
        class=${Ke({"form-control":!0,"form-control-has-label":n})}
      >
        <label
          id="label"
          part="form-control-label label"
          class=${Ke({label:!0,"has-label":n})}
          aria-hidden=${n?"false":"true"}
          @click=${this.handleLabelClick}
        >
          <slot name="label">${this.label}</slot>
        </label>

        <div part="form-control-input" class="form-control-input">
          <wa-popup
            class=${Ke({select:!0,open:this.open,disabled:this.disabled,enabled:!this.disabled,multiple:this.multiple,"has-selection":this.selectedOptions.length>0})}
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
          class=${Ke({"has-slotted":o})}
          aria-hidden=${o?"false":"true"}
          >${this.hint}</slot
        >
      </div>
    `}};Oe.css=[uh,Vs,Zn];x([Se(".select")],Oe.prototype,"popup",2);x([Se(".combobox")],Oe.prototype,"combobox",2);x([Se(".display-input")],Oe.prototype,"displayInput",2);x([Se(".value-input")],Oe.prototype,"valueInput",2);x([Se(".listbox")],Oe.prototype,"listbox",2);x([st()],Oe.prototype,"displayLabel",2);x([st()],Oe.prototype,"currentOption",2);x([st()],Oe.prototype,"selectedOptions",2);x([E({reflect:!0})],Oe.prototype,"name",2);x([E({attribute:!1})],Oe.prototype,"defaultValue",1);x([E({attribute:"value",reflect:!1})],Oe.prototype,"value",1);x([E({reflect:!0})],Oe.prototype,"size",2);x([$e("size")],Oe.prototype,"handleSizeChange",1);x([E()],Oe.prototype,"placeholder",2);x([E({type:Boolean,reflect:!0})],Oe.prototype,"multiple",2);x([E({attribute:"max-options-visible",type:Number})],Oe.prototype,"maxOptionsVisible",2);x([E({type:Boolean})],Oe.prototype,"disabled",2);x([E({attribute:"with-clear",type:Boolean})],Oe.prototype,"withClear",2);x([E({type:Boolean,reflect:!0})],Oe.prototype,"open",2);x([E({reflect:!0})],Oe.prototype,"appearance",2);x([E({type:Boolean,reflect:!0})],Oe.prototype,"pill",2);x([E()],Oe.prototype,"label",2);x([E({reflect:!0})],Oe.prototype,"placement",2);x([E({attribute:"hint"})],Oe.prototype,"hint",2);x([E({attribute:"with-label",type:Boolean})],Oe.prototype,"withLabel",2);x([E({attribute:"with-hint",type:Boolean})],Oe.prototype,"withHint",2);x([E({type:Boolean,reflect:!0})],Oe.prototype,"required",2);x([E({attribute:!1})],Oe.prototype,"getTag",2);x([$e("disabled",{waitUntilFirstUpdate:!0})],Oe.prototype,"handleDisabledChange",1);x([$e("value",{waitUntilFirstUpdate:!0})],Oe.prototype,"handleValueChange",1);x([$e("open",{waitUntilFirstUpdate:!0})],Oe.prototype,"handleOpenChange",1);Oe=x([Be("wa-select")],Oe);Oe.disableWarning?.("change-in-update");/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var gh=class extends Event{constructor(){super("wa-remove",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var bh=Ee`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var po=class extends Xe{constructor(){super(...arguments),this.localize=new ft(this),this.variant="neutral",this.appearance="filled-outlined",this.size="m",this.pill=!1,this.withRemove=!1}handleSizeChange(){Gn(this.localName,this.size)}handleRemoveClick(){this.dispatchEvent(new gh)}render(){return fe`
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
    `}};po.css=[bh,ua,Zn];x([E({reflect:!0})],po.prototype,"variant",2);x([E({reflect:!0})],po.prototype,"appearance",2);x([E({reflect:!0})],po.prototype,"size",2);x([$e("size")],po.prototype,"handleSizeChange",1);x([E({type:Boolean,reflect:!0})],po.prototype,"pill",2);x([E({attribute:"with-remove",type:Boolean})],po.prototype,"withRemove",2);po=x([Be("wa-tag")],po);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var wh=Ee`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function qr(e,t=0){if(!e||!globalThis.Node)return"";if(typeof e[Symbol.iterator]=="function")return(Array.isArray(e)?e:[...e]).map(s=>qr(s,--t)).join("");let n=e;if(n.nodeType===Node.TEXT_NODE)return n.textContent??"";if(n.nodeType===Node.ELEMENT_NODE){let o=n;if(o.hasAttribute("slot")||o.matches("style, script"))return"";if(o instanceof HTMLSlotElement){let s=o.assignedNodes({flatten:!0});if(s.length>0)return qr(s,--t)}return t>-1?qr(o,--t):o.textContent??""}return n.hasChildNodes()?qr(n.childNodes,--t):""}var Ln=class extends Xe{constructor(){super(...arguments),this.localize=new ft(this),this.cachedDefaultLabel="",this.isInitialized=!1,this.isDefaultLabelDirty=!0,this.current=!1,this.value="",this.disabled=!1,this.selected=!1,this.defaultSelected=!1,this._label="",this.handleHover=e=>{e.type==="mouseenter"?this.customStates.set("hover",!0):e.type==="mouseleave"&&this.customStates.set("hover",!1)}}set label(e){let t=this._label;this._label=e||"",this._label!==t&&this.requestUpdate("label",t)}get label(){return this._label?this._label:this.defaultLabel}get defaultLabel(){return(this.isDefaultLabelDirty||!this.cachedDefaultLabel)&&this.updateDefaultLabel(),this.cachedDefaultLabel}connectedCallback(){super.connectedCallback(),this.setAttribute("role","option"),this.setAttribute("aria-selected","false"),this.addEventListener("mouseenter",this.handleHover),this.addEventListener("mouseleave",this.handleHover)}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener("mouseenter",this.handleHover),this.removeEventListener("mouseleave",this.handleHover)}handleDefaultSlotChange(){if(this.isDefaultLabelDirty=!0,!this.isInitialized){this.isInitialized=!0;return}let e=this.closest("wa-select, wa-combobox");e&&customElements.whenDefined(e.localName).then(()=>e.handleDefaultSlotChange?.())}willUpdate(e){e.has("defaultSelected")&&(this.didSSR&&this.hasUpdated||!this.didSSR)&&this.syncDefaultSelected(),super.willUpdate(e)}syncDefaultSelected(){if("closest"in this&&!this.closest("wa-combobox, wa-select")?.hasInteracted&&this.defaultSelected){let e=this.selected;this.selected=this.defaultSelected,this.requestUpdate("selected",e)}}updated(e){e.has("disabled")&&(this.setAttribute("aria-disabled",this.disabled?"true":"false"),this.customStates.set("disabled",this.disabled)),e.has("selected")&&(this.setAttribute("aria-selected",this.selected?"true":"false"),this.customStates.set("selected",this.selected)),e.has("value")&&(typeof this.value!="string"&&(this.value=String(this.value)),this.handleDefaultSlotChange()),e.has("current")&&this.customStates.set("current",this.current),super.updated(e)}async firstUpdated(e){if(super.firstUpdated(e),this.didSSR&&!this.hasUpdated?(await this.updateComplete,this.syncDefaultSelected()):this.syncDefaultSelected(),this.selected&&!this.defaultSelected){let t=this.closest("wa-select, wa-combobox");t&&!t.hasInteracted&&(await customElements.whenDefined(t?.localName),await t.updateComplete,t.selectionChanged?.())}}updateDefaultLabel(){let e=this.cachedDefaultLabel;this.cachedDefaultLabel=qr(this).trim(),this.isDefaultLabelDirty=!1;let t=this.cachedDefaultLabel!==e;return!this._label&&t&&this.requestUpdate("label",e),t}render(){let e=this.selected;return this.didSSR&&!this.hasUpdated?(this.updateComplete.then(()=>{this.requestUpdate()}),Ze):fe`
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
    `}};Ln.css=wh;x([Se(".label")],Ln.prototype,"defaultSlot",2);x([st()],Ln.prototype,"current",2);x([E({reflect:!0})],Ln.prototype,"value",2);x([E({type:Boolean})],Ln.prototype,"disabled",2);x([E({type:Boolean,attribute:!1})],Ln.prototype,"selected",2);x([E({type:Boolean,attribute:"selected"})],Ln.prototype,"defaultSelected",2);x([E()],Ln.prototype,"label",1);Ln=x([Be("wa-option")],Ln);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var vh=class extends Event{constructor(){super("wa-reposition",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var yh=Ee`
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
`;var Xn=Math.min,An=Math.max,Jr=Math.round,Qr=Math.floor,Kn=e=>({x:e,y:e}),V1={left:"right",right:"left",bottom:"top",top:"bottom"};function vc(e,t,n){return An(e,Xn(t,n))}function ls(e,t){return typeof e=="function"?e(t):e}function Oo(e){return e.split("-")[0]}function cs(e){return e.split("-")[1]}function yc(e){return e==="x"?"y":"x"}function ya(e){return e==="y"?"height":"width"}function qn(e){let t=e[0];return t==="t"||t==="b"?"y":"x"}function xa(e){return yc(qn(e))}function Sh(e,t,n){n===void 0&&(n=!1);let o=cs(e),s=xa(e),r=ya(s),i=s==="x"?o===(n?"end":"start")?"right":"left":o==="start"?"bottom":"top";return t.reference[r]>t.floating[r]&&(i=Yr(i)),[i,Yr(i)]}function Ch(e){let t=Yr(e);return[va(e),t,va(t)]}function va(e){return e.includes("start")?e.replace("start","end"):e.replace("end","start")}var xh=["left","right"],kh=["right","left"],W1=["top","bottom"],U1=["bottom","top"];function G1(e,t,n){switch(e){case"top":case"bottom":return n?t?kh:xh:t?xh:kh;case"left":case"right":return t?W1:U1;default:return[]}}function Eh(e,t,n,o){let s=cs(e),r=G1(Oo(e),n==="start",o);return s&&(r=r.map(i=>i+"-"+s),t&&(r=r.concat(r.map(va)))),r}function Yr(e){let t=Oo(e);return V1[t]+e.slice(t.length)}function Z1(e){var t,n,o,s;return{top:(t=e.top)!=null?t:0,right:(n=e.right)!=null?n:0,bottom:(o=e.bottom)!=null?o:0,left:(s=e.left)!=null?s:0}}function xc(e){return typeof e!="number"?Z1(e):{top:e,right:e,bottom:e,left:e}}function ds(e){let{x:t,y:n,width:o,height:s}=e;return{width:o,height:s,top:n,left:t,right:t+o,bottom:n+s,x:t,y:n}}function $h(e,t,n){let{reference:o,floating:s}=e,r=qn(t),i=xa(t),a=ya(i),l=Oo(t),c=r==="y",p=o.x+o.width/2-s.width/2,d=o.y+o.height/2-s.height/2,u=o[a]/2-s[a]/2,h;switch(l){case"top":h={x:p,y:o.y-s.height};break;case"bottom":h={x:p,y:o.y+o.height};break;case"right":h={x:o.x+o.width,y:d};break;case"left":h={x:o.x-s.width,y:d};break;default:h={x:o.x,y:o.y}}let f=cs(t);return f&&(h[i]+=u*(f==="end"?1:-1)*(n&&c?-1:1)),h}async function Lh(e,t){var n;t===void 0&&(t={});let{x:o,y:s,platform:r,rects:i,elements:a,strategy:l}=e,{boundary:c="clippingAncestors",rootBoundary:p="viewport",elementContext:d="floating",altBoundary:u=!1,padding:h=0}=ls(t,e),f=xc(h),g=a[u?d==="floating"?"reference":"floating":d],w=ds(await r.getClippingRect({element:(n=await(r.isElement==null?void 0:r.isElement(g)))==null||n?g:g.contextElement||await(r.getDocumentElement==null?void 0:r.getDocumentElement(a.floating)),boundary:c,rootBoundary:p,strategy:l})),y=d==="floating"?{x:o,y:s,width:i.floating.width,height:i.floating.height}:i.reference,b=await(r.getOffsetParent==null?void 0:r.getOffsetParent(a.floating)),v=await(r.isElement==null?void 0:r.isElement(b))&&await(r.getScale==null?void 0:r.getScale(b))||{x:1,y:1},k=ds(r.convertOffsetParentRelativeRectToViewportRelativeRect?await r.convertOffsetParentRelativeRectToViewportRelativeRect({elements:a,rect:y,offsetParent:b,strategy:l}):y);return{top:(w.top-k.top+f.top)/v.y,bottom:(k.bottom-w.bottom+f.bottom)/v.y,left:(w.left-k.left+f.left)/v.x,right:(k.right-w.right+f.right)/v.x}}var X1=50,Ah=async(e,t,n)=>{let{placement:o="bottom",strategy:s="absolute",middleware:r=[],platform:i}=n,a=i.detectOverflow?i:{...i,detectOverflow:Lh},l=await(i.isRTL==null?void 0:i.isRTL(t)),c=await i.getElementRects({reference:e,floating:t,strategy:s}),{x:p,y:d}=$h(c,o,l),u=o,h=0,f={};for(let m=0;m<r.length;m++){let g=r[m];if(!g)continue;let{name:w,fn:y}=g,{x:b,y:v,data:k,reset:C}=await y({x:p,y:d,initialPlacement:o,placement:u,strategy:s,middlewareData:f,rects:c,platform:a,elements:{reference:e,floating:t}});p=b??p,d=v??d,f[w]={...f[w],...k},C&&h<X1&&(h++,typeof C=="object"&&(C.placement&&(u=C.placement),C.rects&&(c=C.rects===!0?await i.getElementRects({reference:e,floating:t,strategy:s}):C.rects),{x:p,y:d}=$h(c,u,l)),m=-1)}return{x:p,y:d,placement:u,strategy:s,middlewareData:f}},Mh=e=>({name:"arrow",options:e,async fn(t){let{x:n,y:o,placement:s,rects:r,platform:i,elements:a,middlewareData:l}=t,{element:c,padding:p=0}=ls(e,t)||{};if(c==null)return{};let d=xc(p),u={x:n,y:o},h=xa(s),f=ya(h),m=await i.getDimensions(c),g=h==="y",w=g?"top":"left",y=g?"bottom":"right",b=g?"clientHeight":"clientWidth",v=r.reference[f]+r.reference[h]-u[h]-r.floating[f],k=u[h]-r.reference[h],C=await(i.getOffsetParent==null?void 0:i.getOffsetParent(c)),A=C?C[b]:0;(!A||!await(i.isElement==null?void 0:i.isElement(C)))&&(A=a.floating[b]||r.floating[f]);let L=v/2-k/2,V=A/2-m[f]/2-1,U=Xn(d[w],V),ne=Xn(d[y],V),ve=A-m[f]-ne,ye=A/2-m[f]/2+L,_=vc(U,ye,ve),B=!l.arrow&&cs(s)!=null&&ye!==_&&r.reference[f]/2-(ye<U?U:ne)-m[f]/2<0,X=B?ye<U?ye-U:ye-ve:0;return{[h]:u[h]+X,data:{[h]:_,centerOffset:ye-_-X,...B&&{alignmentOffset:X}},reset:B}}});var Th=function(e){return e===void 0&&(e={}),{name:"flip",options:e,async fn(t){var n,o;let{placement:s,middlewareData:r,rects:i,initialPlacement:a,platform:l,elements:c}=t,{mainAxis:p=!0,crossAxis:d=!0,fallbackPlacements:u,fallbackStrategy:h="bestFit",fallbackAxisSideDirection:f="none",flipAlignment:m=!0,...g}=ls(e,t);if((n=r.arrow)!=null&&n.alignmentOffset)return{};let w=Oo(s),y=qn(a),b=Oo(a)===a,v=await(l.isRTL==null?void 0:l.isRTL(c.floating)),k=u||(b||!m?[Yr(a)]:Ch(a)),C=f!=="none";!u&&C&&k.push(...Eh(a,m,f,v));let A=[a,...k],L=await l.detectOverflow(t,g),V=[],U=((o=r.flip)==null?void 0:o.overflows)||[];if(p&&V.push(L[w]),d){let _=Sh(s,i,v);V.push(L[_[0]],L[_[1]])}if(U=[...U,{placement:s,overflows:V}],!V.every(_=>_<=0)){var ne,ve;let _=(((ne=r.flip)==null?void 0:ne.index)||0)+1,B=A[_];if(B&&(!(d==="alignment"?y!==qn(B):!1)||U.every(Y=>qn(Y.placement)===y?Y.overflows[0]>0:!0)))return{data:{index:_,overflows:U},reset:{placement:B}};let X=(ve=U.filter(ee=>ee.overflows[0]<=0).sort((ee,Y)=>ee.overflows[1]-Y.overflows[1])[0])==null?void 0:ve.placement;if(!X)switch(h){case"bestFit":{var ye;let ee=(ye=U.filter(Y=>{if(C){let Q=qn(Y.placement);return Q===y||Q==="y"}return!0}).map(Y=>[Y.placement,Y.overflows.filter(Q=>Q>0).reduce((Q,We)=>Q+We,0)]).sort((Y,Q)=>Y[1]-Q[1])[0])==null?void 0:ye[0];ee&&(X=ee);break}case"initialPlacement":X=a;break}if(s!==X)return{reset:{placement:X}}}return{}}}};var K1=new Set(["left","top"]);async function q1(e,t){let{placement:n,platform:o,elements:s}=e,r=await(o.isRTL==null?void 0:o.isRTL(s.floating)),i=Oo(n),a=cs(n),l=qn(n)==="y",c=K1.has(i)?-1:1,p=r&&l?-1:1,d=ls(t,e),{mainAxis:u,crossAxis:h,alignmentAxis:f}=typeof d=="number"?{mainAxis:d,crossAxis:0,alignmentAxis:null}:{mainAxis:d.mainAxis||0,crossAxis:d.crossAxis||0,alignmentAxis:d.alignmentAxis};return a&&typeof f=="number"&&(h=a==="end"?f*-1:f),l?{x:h*p,y:u*c}:{x:u*c,y:h*p}}var Oh=function(e){return e===void 0&&(e=0),{name:"offset",options:e,async fn(t){var n,o;let{x:s,y:r,placement:i,middlewareData:a}=t,l=await q1(t,e);return i===((n=a.offset)==null?void 0:n.placement)&&(o=a.arrow)!=null&&o.alignmentOffset?{}:{x:s+l.x,y:r+l.y,data:{...l,placement:i}}}}},Rh=function(e){return e===void 0&&(e={}),{name:"shift",options:e,async fn(t){let{x:n,y:o,placement:s,platform:r}=t,{mainAxis:i=!0,crossAxis:a=!1,limiter:l={fn:y=>{let{x:b,y:v}=y;return{x:b,y:v}}},...c}=ls(e,t),p={x:n,y:o},d=await r.detectOverflow(t,c),u=qn(s),h=yc(u),f=p[h],m=p[u],g=(y,b)=>vc(b+d[y==="y"?"top":"left"],b,b-d[y==="y"?"bottom":"right"]);i&&(f=g(h,f)),a&&(m=g(u,m));let w=l.fn({...t,[h]:f,[u]:m});return{...w,data:{x:w.x-n,y:w.y-o,enabled:{[h]:i,[u]:a}}}}}};var _h=function(e){return e===void 0&&(e={}),{name:"size",options:e,async fn(t){let{placement:n,rects:o,platform:s,elements:r}=t,{apply:i=()=>{},...a}=ls(e,t),l=await s.detectOverflow(t,a),c=Oo(n),p=cs(n),d=qn(n)==="y",{width:u,height:h}=o.floating,f,m;c==="top"||c==="bottom"?(f=c,m=p===(await(s.isRTL==null?void 0:s.isRTL(r.floating))?"start":"end")?"left":"right"):(m=c,f=p==="end"?"top":"bottom");let g=h-l.top-l.bottom,w=u-l.left-l.right,y=Xn(h-l[f],g),b=Xn(u-l[m],w),v=t.middlewareData.shift,k=!v,C=y,A=b;v!=null&&v.enabled.x&&(A=w),v!=null&&v.enabled.y&&(C=g),k&&!p&&(d?A=u-2*An(l.left,l.right):C=h-2*An(l.top,l.bottom)),await i({...t,availableWidth:A,availableHeight:C});let L=await s.getDimensions(r.floating);return u!==L.width||h!==L.height?{reset:{rects:!0}}:{}}}};function ka(){return typeof window<"u"}function us(e){return Ih(e)?(e.nodeName||"").toLowerCase():"#document"}function Xt(e){var t;return(e==null||(t=e.ownerDocument)==null?void 0:t.defaultView)||window}function Yn(e){var t;return(t=(Ih(e)?e.ownerDocument:e.document)||window.document)==null?void 0:t.documentElement}function Ih(e){return ka()?e instanceof Node||e instanceof Xt(e).Node:!1}function Mn(e){return ka()?e instanceof Element||e instanceof Xt(e).Element:!1}function ho(e){return ka()?e instanceof HTMLElement||e instanceof Xt(e).HTMLElement:!1}function Ph(e){return!ka()||typeof ShadowRoot>"u"?!1:e instanceof ShadowRoot||e instanceof Xt(e).ShadowRoot}function ei(e){let{overflow:t,overflowX:n,overflowY:o,display:s}=Tn(e);return/auto|scroll|overlay|hidden|clip/.test(t+o+n)&&s!=="inline"&&s!=="contents"}function zh(e){return/^(table|td|th)$/.test(us(e))}function ti(e){try{if(e.matches(":popover-open"))return!0}catch{}try{return e.matches(":modal")}catch{return!1}}var Y1=/transform|translate|scale|rotate|perspective|filter/,J1=/paint|layout|strict|content/,ps=e=>!!e&&e!=="none",kc;function qs(e){let t=Mn(e)?Tn(e):e;return ps(t.transform)||ps(t.translate)||ps(t.scale)||ps(t.rotate)||ps(t.perspective)||!Sa()&&(ps(t.backdropFilter)||ps(t.filter))||Y1.test(t.willChange||"")||J1.test(t.contain||"")}function Nh(e){let t=Ro(e);for(;ho(t)&&!Ys(t);){if(qs(t))return t;if(ti(t))return null;t=Ro(t)}return null}function Sa(){return kc==null&&(kc=typeof CSS<"u"&&CSS.supports&&CSS.supports("-webkit-backdrop-filter","none")),kc}function Ys(e){return/^(html|body|#document)$/.test(us(e))}function Tn(e){return Xt(e).getComputedStyle(e)}function ni(e){return Mn(e)?{scrollLeft:e.scrollLeft,scrollTop:e.scrollTop}:{scrollLeft:e.scrollX,scrollTop:e.scrollY}}function Ro(e){if(us(e)==="html")return e;let t=e.assignedSlot||e.parentNode||Ph(e)&&e.host||Yn(e);return Ph(t)?t.host:t}function Fh(e){let t=Ro(e);return Ys(t)?(e.ownerDocument||e).body:ho(t)&&ei(t)?t:Fh(t)}function uo(e,t,n){var o;t===void 0&&(t=[]),n===void 0&&(n=!0);let s=Fh(e),r=s===((o=e.ownerDocument)==null?void 0:o.body),i=Xt(s);if(r){let a=Ca(i);return t.concat(i,i.visualViewport||[],ei(s)?s:[],a&&n?uo(a):[])}else return t.concat(s,uo(s,[],n))}function Ca(e){return e.parent&&Object.getPrototypeOf(e.parent)?e.frameElement:null}function Hh(e){let t=Tn(e),n=parseFloat(t.width)||0,o=parseFloat(t.height)||0,s=ho(e),r=s?e.offsetWidth:n,i=s?e.offsetHeight:o,a=Jr(n)!==r||Jr(o)!==i;return a&&(n=r,o=i),{width:n,height:o,$:a}}function Cc(e){return Mn(e)?e:e.contextElement}function Js(e){let t=Cc(e);if(!ho(t))return Kn(1);let n=t.getBoundingClientRect(),{width:o,height:s,$:r}=Hh(t),i=(r?Jr(n.width):n.width)/o,a=(r?Jr(n.height):n.height)/s;return(!i||!Number.isFinite(i))&&(i=1),(!a||!Number.isFinite(a))&&(a=1),{x:i,y:a}}var Q1=Kn(0);function jh(e){let t=Xt(e);return!Sa()||!t.visualViewport?Q1:{x:t.visualViewport.offsetLeft,y:t.visualViewport.offsetTop}}function e2(e,t,n){return t===void 0&&(t=!1),!!n&&t&&n===Xt(e)}function hs(e,t,n,o){t===void 0&&(t=!1),n===void 0&&(n=!1);let s=e.getBoundingClientRect(),r=Cc(e),i=Kn(1);t&&(o?Mn(o)&&(i=Js(o)):i=Js(e));let a=e2(r,n,o)?jh(r):Kn(0),l=(s.left+a.x)/i.x,c=(s.top+a.y)/i.y,p=s.width/i.x,d=s.height/i.y;if(r&&o){let u=Xt(r),h=Mn(o)?Xt(o):o,f=u,m=Ca(f);for(;m&&h!==f;){let g=Js(m),w=m.getBoundingClientRect(),y=Tn(m),b=w.left+(m.clientLeft+parseFloat(y.paddingLeft))*g.x,v=w.top+(m.clientTop+parseFloat(y.paddingTop))*g.y;l*=g.x,c*=g.y,p*=g.x,d*=g.y,l+=b,c+=v,f=Xt(m),m=Ca(f)}}return ds({width:p,height:d,x:l,y:c})}function Ea(e,t){let n=ni(e).scrollLeft;return t?t.left+n:hs(Yn(e)).left+n}function Vh(e,t){let n=e.getBoundingClientRect(),o=n.left+t.scrollLeft-Ea(e,n),s=n.top+t.scrollTop;return{x:o,y:s}}function t2(e){let{elements:t,rect:n,offsetParent:o,strategy:s}=e,r=s==="fixed",i=Yn(o),a=t?ti(t.floating):!1;if(o===i||a&&r)return n;let l={scrollLeft:0,scrollTop:0},c=Kn(1),p=Kn(0),d=ho(o);if((d||!r)&&((us(o)!=="body"||ei(i))&&(l=ni(o)),d)){let h=hs(o);c=Js(o),p.x=h.x+o.clientLeft,p.y=h.y+o.clientTop}let u=i&&!d&&!r?Vh(i,l):Kn(0);return{width:n.width*c.x,height:n.height*c.y,x:n.x*c.x-l.scrollLeft*c.x+p.x+u.x,y:n.y*c.y-l.scrollTop*c.y+p.y+u.y}}function n2(e){return e.getClientRects?Array.from(e.getClientRects()):[]}function o2(e){let t=ni(e),n=e.ownerDocument.body,o=An(e.scrollWidth,e.clientWidth,n.scrollWidth,n.clientWidth),s=An(e.scrollHeight,e.clientHeight,n.scrollHeight,n.clientHeight),r=-t.scrollLeft+Ea(e),i=-t.scrollTop;return Tn(n).direction==="rtl"&&(r+=An(e.clientWidth,n.clientWidth)-o),{width:o,height:s,x:r,y:i}}var s2=25;function r2(e,t,n){n===void 0&&(n="viewport");let o=n==="layoutViewport",s=Xt(e),r=Yn(e),i=s.visualViewport,a=r.clientWidth,l=r.clientHeight,c=0,p=0;if(i){let u=!Sa()||t==="fixed";o?u||(c=-i.offsetLeft,p=-i.offsetTop):(a=i.width,l=i.height,u&&(c=i.offsetLeft,p=i.offsetTop))}if(Ea(r)<=0){let u=r.ownerDocument,h=u.body,f=getComputedStyle(h),m=u.compatMode==="CSS1Compat"&&parseFloat(f.marginLeft)+parseFloat(f.marginRight)||0,g=Math.abs(r.clientWidth-h.clientWidth-m),w=getComputedStyle(r).scrollbarGutter==="stable both-edges"?g/2:g;w<=s2&&(a-=w)}return{width:a,height:l,x:c,y:p}}function i2(e,t){let n=hs(e,!0,t==="fixed"),o=n.top+e.clientTop,s=n.left+e.clientLeft,r=Js(e),i=e.clientWidth*r.x,a=e.clientHeight*r.y,l=s*r.x,c=o*r.y;return{width:i,height:a,x:l,y:c}}function Bh(e,t,n){let o;if(t==="viewport"||t==="layoutViewport")o=r2(e,n,t);else if(t==="document")o=o2(Yn(e));else if(Mn(t))o=i2(t,n);else{let s=jh(e);o={x:t.x-s.x,y:t.y-s.y,width:t.width,height:t.height}}return ds(o)}function a2(e,t){let n=t.get(e);if(n)return n;let o=uo(e,[],!1).filter(a=>Mn(a)&&us(a)!=="body"),s=null,r=Tn(e).position==="fixed",i=r?Ro(e):e;for(;Mn(i)&&!Ys(i);){let a=Tn(i),l=qs(i),c=s?s.position:r?"fixed":"";!l&&(c==="fixed"||c==="absolute"&&a.position==="static")?o=o.filter(d=>d!==i):s=a,i=Ro(i)}return t.set(e,o),o}function l2(e){let{element:t,boundary:n,rootBoundary:o,strategy:s}=e,i=[...n==="clippingAncestors"?ti(t)?[]:a2(t,this._c):[].concat(n),o],a=Bh(t,i[0],s),l=a.top,c=a.right,p=a.bottom,d=a.left;for(let u=1;u<i.length;u++){let h=Bh(t,i[u],s);l=An(h.top,l),c=Xn(h.right,c),p=Xn(h.bottom,p),d=An(h.left,d)}return{width:c-d,height:p-l,x:d,y:l}}function c2(e){let{width:t,height:n}=Hh(e);return{width:t,height:n}}function d2(e,t,n){let o=ho(t),s=Yn(t),r=n==="fixed",i=hs(e,!0,r,t),a={scrollLeft:0,scrollTop:0},l=Kn(0);if((o||!r)&&((us(t)!=="body"||ei(s))&&(a=ni(t)),o)){let u=hs(t,!0,r,t);l.x=u.x+t.clientLeft,l.y=u.y+t.clientTop}!o&&s&&(l.x=Ea(s));let c=s&&!o&&!r?Vh(s,a):Kn(0),p=i.left+a.scrollLeft-l.x-c.x,d=i.top+a.scrollTop-l.y-c.y;return{x:p,y:d,width:i.width,height:i.height}}function Sc(e){return Tn(e).position==="static"}function Dh(e,t){if(!ho(e)||Tn(e).position==="fixed")return null;if(t)return t(e);let n=e.offsetParent;return Yn(e)===n&&(n=n.ownerDocument.body),n}function Wh(e,t){let n=Xt(e);if(ti(e))return n;if(!ho(e)){let s=Ro(e);for(;s&&!Ys(s);){if(Mn(s)&&!Sc(s))return s;s=Ro(s)}return n}let o=Dh(e,t);for(;o&&zh(o)&&Sc(o);)o=Dh(o,t);return o&&Ys(o)&&Sc(o)&&!qs(o)?n:o||Nh(e)||n}var p2=async function(e){let t=this.getOffsetParent||Wh,n=this.getDimensions,o=await n(e.floating);return{reference:d2(e.reference,await t(e.floating),e.strategy),floating:{x:0,y:0,width:o.width,height:o.height}}};function u2(e){return Tn(e).direction==="rtl"}var oi={convertOffsetParentRelativeRectToViewportRelativeRect:t2,getDocumentElement:Yn,getClippingRect:l2,getOffsetParent:Wh,getElementRects:p2,getClientRects:n2,getDimensions:c2,getScale:Js,isElement:Mn,isRTL:u2};function Uh(e,t){return e.x===t.x&&e.y===t.y&&e.width===t.width&&e.height===t.height}function h2(e,t,n){let o=null,s,r=Yn(e);function i(){var p;clearTimeout(s),(p=o)==null||p.disconnect(),o=null}function a(p,d){p===void 0&&(p=!1),d===void 0&&(d=1),i();let u=e.getBoundingClientRect(),{left:h,top:f,width:m,height:g}=u;if(p||t(),!m||!g)return;let w=Qr(f),y=Qr(r.clientWidth-(h+m)),b=Qr(r.clientHeight-(f+g)),v=Qr(h),C={rootMargin:-w+"px "+-y+"px "+-b+"px "+-v+"px",threshold:An(0,Xn(1,d))||1},A=!0;function L(V){let U=V[0].intersectionRatio;if(!Uh(u,e.getBoundingClientRect()))return a();if(U!==d){if(!A)return a();U?a(!1,U):s=setTimeout(()=>{a(!1,1e-7)},1e3)}A=!1}try{o=new IntersectionObserver(L,{...C,root:r.ownerDocument})}catch{o=new IntersectionObserver(L,C)}o.observe(e)}let l=Xt(e),c=()=>a(n);return l.addEventListener("resize",c),a(!0),()=>{l.removeEventListener("resize",c),i()}}function Gh(e,t,n,o){o===void 0&&(o={});let{ancestorScroll:s=!0,ancestorResize:r=!0,elementResize:i=typeof ResizeObserver=="function",layoutShift:a=typeof IntersectionObserver=="function",animationFrame:l=!1}=o,c=Cc(e),p=s||r?[...c?uo(c):[],...t?uo(t):[]]:[];p.forEach(w=>{s&&w.addEventListener("scroll",n),r&&w.addEventListener("resize",n)});let d=c&&a?h2(c,n,r):null,u=-1,h=null;i&&(h=new ResizeObserver(w=>{let[y]=w;y&&y.target===c&&h&&t&&(h.unobserve(t),cancelAnimationFrame(u),u=requestAnimationFrame(()=>{var b;(b=h)==null||b.observe(t)})),n()}),c&&!l&&h.observe(c),t&&h.observe(t));let f,m=l?hs(e):null;l&&g();function g(){let w=hs(e);m&&!Uh(m,w)&&n(),m=w,f=requestAnimationFrame(g)}return n(),()=>{var w;p.forEach(y=>{s&&y.removeEventListener("scroll",n),r&&y.removeEventListener("resize",n)}),d?.(),(w=h)==null||w.disconnect(),h=null,l&&cancelAnimationFrame(f)}}var Zh=Oh;var Xh=Rh,Kh=Th,Ec=_h;var qh=Mh;var Yh=(e,t,n)=>{let o=new Map,s=n??{},r={...oi,...s.platform,_c:o};return Ah(e,t,{...s,platform:r})};function Jh(e){return m2(e)}function $c(e){return e.assignedSlot?e.assignedSlot:e.parentNode instanceof ShadowRoot?e.parentNode.host:e.parentNode}function m2(e){for(let t=e;t;t=$c(t))if(t instanceof Element&&getComputedStyle(t).display==="none")return null;for(let t=$c(e);t;t=$c(t)){if(!(t instanceof Element))continue;let n=getComputedStyle(t);if(n.display!=="contents"&&(n.position!=="static"||qs(n)||t.tagName==="BODY"))return t}return null}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Qh(e){return e!==null&&typeof e=="object"&&"getBoundingClientRect"in e&&("contextElement"in e?e instanceof Element:!0)}var f2=!!globalThis?.HTMLElement?.prototype.hasOwnProperty("popover"),De=class extends Xe{constructor(){super(...arguments),this.localize=new ft(this),this.SUPPORTS_POPOVER=!1,this.active=!1,this.placement="top",this.boundary="viewport",this.distance=0,this.skidding=0,this.arrow=!1,this.arrowPlacement="anchor",this.arrowPadding=10,this.flip=!1,this.flipFallbackPlacements="",this.flipFallbackStrategy="best-fit",this.flipPadding=0,this.shift=!1,this.shiftPadding=0,this.autoSizePadding=0,this.hoverBridge=!1,this.updateHoverBridge=()=>{if(this.hoverBridge&&this.anchorEl&&this.popup){let e=this.anchorEl.getBoundingClientRect(),t=this.popup.getBoundingClientRect(),n=this.placement.includes("top")||this.placement.includes("bottom"),o=0,s=0,r=0,i=0,a=0,l=0,c=0,p=0;n?e.top<t.top?(o=e.left,s=e.bottom,r=e.right,i=e.bottom,a=t.left,l=t.top,c=t.right,p=t.top):(o=t.left,s=t.bottom,r=t.right,i=t.bottom,a=e.left,l=e.top,c=e.right,p=e.top):e.left<t.left?(o=e.right,s=e.top,r=t.left,i=t.top,a=e.right,l=e.bottom,c=t.left,p=t.bottom):(o=t.right,s=t.top,r=e.left,i=e.top,a=t.right,l=t.bottom,c=e.left,p=e.bottom),this.style.setProperty("--hover-bridge-top-left-x",`${o}px`),this.style.setProperty("--hover-bridge-top-left-y",`${s}px`),this.style.setProperty("--hover-bridge-top-right-x",`${r}px`),this.style.setProperty("--hover-bridge-top-right-y",`${i}px`),this.style.setProperty("--hover-bridge-bottom-left-x",`${a}px`),this.style.setProperty("--hover-bridge-bottom-left-y",`${l}px`),this.style.setProperty("--hover-bridge-bottom-right-x",`${c}px`),this.style.setProperty("--hover-bridge-bottom-right-y",`${p}px`)}}}async connectedCallback(){super.connectedCallback(),await this.updateComplete,this.SUPPORTS_POPOVER=f2,this.start()}disconnectedCallback(){super.disconnectedCallback(),this.stop()}async updated(e){super.updated(e),e.has("active")&&(this.active?this.start():this.stop()),e.has("anchor")&&this.handleAnchorChange(),this.active&&(await this.updateComplete,this.reposition())}async handleAnchorChange(){if(await this.stop(),this.anchor&&typeof this.anchor=="string"){let e=this.getRootNode();this.anchorEl=e.getElementById(this.anchor)}else this.anchor instanceof Element||Qh(this.anchor)?this.anchorEl=this.anchor:this.anchorEl=this.querySelector('[slot="anchor"]');this.anchorEl instanceof HTMLSlotElement&&(this.anchorEl=this.anchorEl.assignedElements({flatten:!0})[0]),this.anchorEl&&this.start()}start(){if(!this.anchorEl||!this.active||!this.isConnected)return;this.cleanup?.(),this.cleanup=void 0,this.popup?.showPopover?.();let e=Gh(this.anchorEl,this.popup,()=>{this.reposition()});if(!this.active||!this.isConnected){e();return}this.cleanup=e}async stop(){return new Promise(e=>{this.popup?.hidePopover?.(),this.cleanup?(this.cleanup(),this.cleanup=void 0,this.removeAttribute("data-current-placement"),this.style.removeProperty("--auto-size-available-width"),this.style.removeProperty("--auto-size-available-height"),requestAnimationFrame(()=>e())):e()})}reposition(){if(!this.active||!this.anchorEl||!this.popup)return;let e=[Zh({mainAxis:this.distance,crossAxis:this.skidding})];this.sync?e.push(Ec({apply:({rects:o})=>{let s=this.sync==="width"||this.sync==="both",r=this.sync==="height"||this.sync==="both";this.popup.style.width=s?`${o.reference.width}px`:"",this.popup.style.height=r?`${o.reference.height}px`:""}})):(this.popup.style.width="",this.popup.style.height="");let t;this.SUPPORTS_POPOVER&&!Qh(this.anchor)&&this.boundary==="scroll"&&(t=uo(this.anchorEl).filter(o=>o instanceof Element)),this.flip&&e.push(Kh({boundary:this.flipBoundary||t,fallbackPlacements:this.flipFallbackPlacements,fallbackStrategy:this.flipFallbackStrategy==="best-fit"?"bestFit":"initialPlacement",padding:this.flipPadding})),this.shift&&e.push(Xh({boundary:this.shiftBoundary||t,padding:this.shiftPadding})),this.autoSize?e.push(Ec({boundary:this.autoSizeBoundary||t,padding:this.autoSizePadding,apply:({availableWidth:o,availableHeight:s})=>{this.autoSize==="vertical"||this.autoSize==="both"?this.style.setProperty("--auto-size-available-height",`${s}px`):this.style.removeProperty("--auto-size-available-height"),this.autoSize==="horizontal"||this.autoSize==="both"?this.style.setProperty("--auto-size-available-width",`${o}px`):this.style.removeProperty("--auto-size-available-width")}})):(this.style.removeProperty("--auto-size-available-width"),this.style.removeProperty("--auto-size-available-height")),this.arrow&&e.push(qh({element:this.arrowEl,padding:this.arrowPadding}));let n=this.SUPPORTS_POPOVER?o=>oi.getOffsetParent(o,Jh):oi.getOffsetParent;Yh(this.anchorEl,this.popup,{placement:this.placement,middleware:e,strategy:this.SUPPORTS_POPOVER?"absolute":"fixed",platform:{...oi,getOffsetParent:n}}).then(({x:o,y:s,middlewareData:r,placement:i})=>{let a=this.localize.dir()==="rtl",l={top:"bottom",right:"left",bottom:"top",left:"right"}[i.split("-")[0]];if(this.setAttribute("data-current-placement",i),Object.assign(this.popup.style,{left:`${o}px`,top:`${s}px`}),this.arrow){let c=r.arrow.x,p=r.arrow.y,d="",u="",h="",f="";if(this.arrowPlacement==="start"){let m=typeof c=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"";d=typeof p=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"",u=a?m:"",f=a?"":m}else if(this.arrowPlacement==="end"){let m=typeof c=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"";u=a?"":m,f=a?m:"",h=typeof p=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:""}else this.arrowPlacement==="center"?(f=typeof c=="number"?"calc(50% - var(--arrow-size-diagonal))":"",d=typeof p=="number"?"calc(50% - var(--arrow-size-diagonal))":""):(f=typeof c=="number"?`${c}px`:"",d=typeof p=="number"?`${p}px`:"");Object.assign(this.arrowEl.style,{top:d,right:u,bottom:h,left:f,[l]:"calc(var(--arrow-base-offset) - var(--arrow-size-diagonal))"})}}),requestAnimationFrame(()=>this.updateHoverBridge()),this.dispatchEvent(new vh)}render(){return fe`
      <slot name="anchor" @slotchange=${this.handleAnchorChange}></slot>

      <span
        part="hover-bridge"
        class=${Ke({"popup-hover-bridge":!0,"popup-hover-bridge-visible":this.hoverBridge&&this.active})}
      ></span>

      <div
        popover="manual"
        part="popup"
        class=${Ke({popup:!0,"popup-active":this.active,"popup-fixed":!this.SUPPORTS_POPOVER,"popup-has-arrow":this.arrow})}
      >
        <slot></slot>
        ${this.arrow?fe`<div part="arrow" class="arrow" role="presentation"></div>`:""}
      </div>
    `}};De.css=yh;x([Se(".popup")],De.prototype,"popup",2);x([Se(".arrow")],De.prototype,"arrowEl",2);x([E({attribute:!1,type:Boolean})],De.prototype,"SUPPORTS_POPOVER",2);x([E()],De.prototype,"anchor",2);x([E({type:Boolean,reflect:!0})],De.prototype,"active",2);x([E({reflect:!0})],De.prototype,"placement",2);x([E()],De.prototype,"boundary",2);x([E({type:Number})],De.prototype,"distance",2);x([E({type:Number})],De.prototype,"skidding",2);x([E({type:Boolean})],De.prototype,"arrow",2);x([E({attribute:"arrow-placement"})],De.prototype,"arrowPlacement",2);x([E({attribute:"arrow-padding",type:Number})],De.prototype,"arrowPadding",2);x([E({type:Boolean})],De.prototype,"flip",2);x([E({attribute:"flip-fallback-placements",converter:{fromAttribute:e=>e.split(" ").map(t=>t.trim()).filter(t=>t!==""),toAttribute:e=>e.join(" ")}})],De.prototype,"flipFallbackPlacements",2);x([E({attribute:"flip-fallback-strategy"})],De.prototype,"flipFallbackStrategy",2);x([E({type:Object})],De.prototype,"flipBoundary",2);x([E({attribute:"flip-padding",type:Number})],De.prototype,"flipPadding",2);x([E({type:Boolean})],De.prototype,"shift",2);x([E({type:Object})],De.prototype,"shiftBoundary",2);x([E({attribute:"shift-padding",type:Number})],De.prototype,"shiftPadding",2);x([E({attribute:"auto-size"})],De.prototype,"autoSize",2);x([E()],De.prototype,"sync",2);x([E({type:Object})],De.prototype,"autoSizeBoundary",2);x([E({attribute:"auto-size-padding",type:Number})],De.prototype,"autoSizePadding",2);x([E({attribute:"hover-bridge",type:Boolean})],De.prototype,"hoverBridge",2);De=x([Be("wa-popup")],De);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var em=Ee`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Jn=class extends Xe{constructor(){super(...arguments),this.disableRole=!1,this.hasOutlined=!1,this.label="",this.orientation="horizontal"}handleLabelChange(){this.internals&&(this.internals.role=this.disableRole?"presentation":"group",this.internals.ariaLabel=this.disableRole?null:this.label||null)}handleFocus(e){$a(e.target)?.classList.add("button-focus")}handleBlur(e){$a(e.target)?.classList.remove("button-focus")}handleMouseOver(e){$a(e.target)?.classList.add("button-hover")}handleMouseOut(e){$a(e.target)?.classList.remove("button-hover")}render(){return fe`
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
    `}};Jn.css=[em];x([Se("slot")],Jn.prototype,"defaultSlot",2);x([st()],Jn.prototype,"disableRole",2);x([st()],Jn.prototype,"hasOutlined",2);x([E()],Jn.prototype,"label",2);x([E({reflect:!0})],Jn.prototype,"orientation",2);x([$e(["label","disableRole"])],Jn.prototype,"handleLabelChange",1);Jn=x([Be("wa-button-group")],Jn);function $a(e){let t="wa-button, wa-radio-button";return e.closest(t)??e.querySelector(t)}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var tm=Ee`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Nt=class extends Xe{constructor(){super(...arguments),this.localize=new ft(this),this.animationGeneration=0,this.isAnimating=!1,this.open=!1,this.disabled=!1,this.appearance="outlined",this.iconPlacement="end"}disconnectedCallback(){super.disconnectedCallback(),this.detailsObserver?.disconnect()}firstUpdated(e){super.firstUpdated(e),this.body.style.height=this.open?"auto":"0",this.open&&(this.details.open=!0),this.detailsObserver=new MutationObserver(t=>{for(let n of t)n.type==="attributes"&&n.attributeName==="open"&&(this.details.open?this.show():this.hide())}),this.detailsObserver.observe(this.details,{attributes:!0})}updated(e){e.has("isAnimating")&&this.customStates.set("animating",this.isAnimating)}handleSummaryClick(e){e.composedPath().some(o=>{if(!(o instanceof HTMLElement))return!1;let s=o.tagName?.toLowerCase();return["a","button","input","textarea","select"].includes(s)?!0:o instanceof vt?!("disabled"in o)||!o.disabled:!1})||(e.preventDefault(),this.disabled||(this.open?this.hide():this.show(),this.header.focus()))}handleSummaryKeyDown(e){(e.key==="Enter"||e.key===" ")&&(e.preventDefault(),this.open?this.hide():this.show()),(e.key==="ArrowUp"||e.key==="ArrowLeft")&&(e.preventDefault(),this.hide()),(e.key==="ArrowDown"||e.key==="ArrowRight")&&(e.preventDefault(),this.show())}closeOthersWithSameName(){if(!this.name)return;this.getRootNode().querySelectorAll(`wa-details[name="${this.name}"]`).forEach(n=>{n!==this&&n.open&&(n.open=!1)})}async handleOpenChange(){this.animationGeneration++;let e=this.animationGeneration;if(this.open){this.details.open=!0;let t=new Ws;if(this.dispatchEvent(t),t.defaultPrevented){this.open=!1,this.details.open=!1;return}this.closeOthersWithSameName(),this.isAnimating=!0;let n=wc(getComputedStyle(this.body).getPropertyValue("--show-duration")),o=getComputedStyle(this.body).getPropertyValue("--wa-transition-easing")||"ease";if(await bc(this.body,[{height:"0",opacity:"0"},{height:`${this.body.scrollHeight}px`,opacity:"1"}],{duration:n,easing:o}),this.animationGeneration!==e)return;this.body.style.height="auto",this.isAnimating=!1,this.dispatchEvent(new Zs)}else{let t=new Us;if(this.dispatchEvent(t),t.defaultPrevented){this.details.open=!0,this.open=!0;return}this.isAnimating=!0;let n=wc(getComputedStyle(this.body).getPropertyValue("--hide-duration")),o=getComputedStyle(this.body).getPropertyValue("--wa-transition-easing")||"ease";if(await bc(this.body,[{height:`${this.body.scrollHeight}px`,opacity:"1"},{height:"0",opacity:"0"}],{duration:n,easing:o}),this.animationGeneration!==e)return;this.body.style.height="0",this.isAnimating=!1,this.details.open=!1,this.dispatchEvent(new Gs)}}async show(){if(!(this.open||this.disabled))return this.open=!0,co(this,"wa-after-show")}async hide(){if(!(!this.open||this.disabled))return this.open=!1,co(this,"wa-after-hide")}render(){let e=this.hasUpdated?this.localize.dir()==="rtl":this.dir==="rtl";return fe`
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
          class=${Ke({body:!0,animating:this.isAnimating})}
          role="region"
          aria-labelledby="header"
        >
          <slot part="content" id="content" class="content"></slot>
        </div>
      </details>
    `}};Nt.css=tm;x([Se("details")],Nt.prototype,"details",2);x([Se("summary")],Nt.prototype,"header",2);x([Se(".body")],Nt.prototype,"body",2);x([Se(".expand-icon-slot")],Nt.prototype,"expandIconSlot",2);x([st()],Nt.prototype,"isAnimating",2);x([E({type:Boolean,reflect:!0})],Nt.prototype,"open",2);x([E()],Nt.prototype,"summary",2);x([E({reflect:!0})],Nt.prototype,"name",2);x([E({type:Boolean,reflect:!0})],Nt.prototype,"disabled",2);x([E({reflect:!0})],Nt.prototype,"appearance",2);x([E({attribute:"icon-placement",reflect:!0})],Nt.prototype,"iconPlacement",2);x([$e("open",{waitUntilFirstUpdate:!0})],Nt.prototype,"handleOpenChange",1);Nt=x([Be("wa-details")],Nt);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var nm=Ee`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function*Lc(e=document.activeElement){e!=null&&(yield e,"shadowRoot"in e&&e.shadowRoot&&e.shadowRoot.mode!=="closed"&&(yield*Lc(e.shadowRoot.activeElement)))}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function om(e,t){let n=e.metaKey||e.ctrlKey||e.shiftKey||e.altKey;e.key==="Enter"&&!n&&setTimeout(()=>{!e.defaultPrevented&&!e.isComposing&&v2(t)})}var g2=new Map([["input",!0],["wa-input",!0],["wa-tag-input",!0],["wa-number-input",!0],["wa-otp-input",!0],["wa-slider",!0]]),b2=new Map([["button",!1],["checkbox",!1],["color",!1],["date",!1],["datetime-local",!1],["email",!0],["file",!1],["hidden",!1],["image",!1],["month",!1],["number",!0],["password",!0],["radio",!1],["range",!1],["reset",!0],["search",!0],["submit",!1],["tel",!0],["text",!0],["time",!1],["url",!0],["week",!1]]),w2=e=>{let t=e?.localName;if(!t||!!!g2.get(t))return!1;if(t!=="input"&&t!=="wa-input")return!0;let o=e.type;return!!b2.get(o)};function v2(e){let t=null;if("form"in e&&(t=e.form),!t&&"getForm"in e&&(t=e.getForm()),!t)return;let n=Array.from(t.elements),o=n.find(s=>s.type==="submit");if(o){if(o.matches(":disabled"))return;["input","button"].includes(o.localName)?t.requestSubmit(o):o.click();return}n.filter(w2).length===1&&t.requestSubmit(null)}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function y2(e,t){try{e.setPointerCapture(t.pointerId)}catch{}}var Ac=typeof window<"u"&&"ontouchstart"in window,si=class{constructor(e,t){this.isActive=!1,this.isDragging=!1,this.handleDragStart=n=>{let o="touches"in n?n.touches[0].clientX:n.clientX,s="touches"in n?n.touches[0].clientY:n.clientY;this.isDragging||!Ac&&n.buttons>1||(this.isDragging=!0,n instanceof PointerEvent&&y2(this.element,n),document.addEventListener("pointerup",this.handleDragStop),document.addEventListener("pointermove",this.handleDragMove),document.addEventListener("pointercancel",this.handleDragStop),document.addEventListener("touchend",this.handleDragStop),document.addEventListener("touchmove",this.handleDragMove),document.addEventListener("touchcancel",this.handleDragStop),this.options.start(o,s))},this.handleDragStop=n=>{let o="changedTouches"in n?n.changedTouches[0].clientX:n.clientX,s="changedTouches"in n?n.changedTouches[0].clientY:n.clientY;this.isDragging=!1,document.removeEventListener("pointerup",this.handleDragStop),document.removeEventListener("pointermove",this.handleDragMove),document.removeEventListener("pointercancel",this.handleDragStop),document.removeEventListener("touchend",this.handleDragStop),document.removeEventListener("touchmove",this.handleDragMove),document.removeEventListener("touchcancel",this.handleDragStop),this.options.stop(o,s)},this.handleDragMove=n=>{let o="touches"in n?n.touches[0].clientX:n.clientX,s="touches"in n?n.touches[0].clientY:n.clientY;window.getSelection()?.removeAllRanges(),this.options.move(o,s)},this.element=e,this.options={start:()=>{},stop:()=>{},move:()=>{},...t},this.start()}start(){this.isActive||(this.element.addEventListener("pointerdown",this.handleDragStart),Ac&&this.element.addEventListener("touchstart",this.handleDragStart),this.isActive=!0)}stop(){document.removeEventListener("pointerup",this.handleDragStop),document.removeEventListener("pointermove",this.handleDragMove),document.removeEventListener("pointercancel",this.handleDragStop),document.removeEventListener("touchend",this.handleDragStop),document.removeEventListener("touchmove",this.handleDragMove),document.removeEventListener("touchcancel",this.handleDragStop),this.element.removeEventListener("pointerdown",this.handleDragStart),Ac&&this.element.removeEventListener("touchstart",this.handleDragStart),this.isActive=!1,this.isDragging=!1}toggle(e){(e!==void 0?e:!this.isActive)?this.start():this.stop()}};var sm="useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict";var rm=(e=21)=>{let t="",n=crypto.getRandomValues(new Uint8Array(e|=0));for(;e--;)t+=sm[n[e]&63];return t};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function dn(e,t,n){let o=s=>Object.is(s,-0)?0:s;return e<t?o(t):e>n?o(n):o(e)}function im(e=""){return`${e}${rm()}`}/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var am="important",x2=" !"+am,ms=Lo(class extends Un{constructor(e){if(super(e),e.type!==ln.ATTRIBUTE||e.name!=="style"||e.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(e){return Object.keys(e).reduce((t,n)=>{let o=e[n];return o==null?t:t+`${n=n.includes("-")?n:n.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${o};`},"")}update(e,[t]){let{style:n}=e.element;if(this.ft===void 0)return this.ft=new Set(Object.keys(t)),this.render(t);for(let o of this.ft)t[o]==null&&(this.ft.delete(o),o.includes("-")?n.removeProperty(o):n[o]=null);for(let o in t){let s=t[o];if(s!=null){this.ft.add(o);let r=typeof s=="string"&&s.endsWith(x2);o.includes("-")||r?n.setProperty(o,r?s.slice(0,-11):s,r?am:""):n[o]=s}}return Lt}});/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Mc(e,t,n){let o=(e-t)/n;return Math.abs(o-Math.round(o))>1e-9}var k2=()=>({observedAttributes:["min","max","step"],checkValidity(e){let t={message:"",isValid:!0,invalidKeys:[]},n=(o,s,r,i)=>{if(typeof document>"u")return"";let a=document.createElement("input");return a.type="range",a.min=String(s),a.max=String(r),a.step=String(i),a.value=String(o),a.checkValidity(),a.validationMessage};if(e.isRange){let o=e.minValue,s=e.maxValue;if(o<e.min)return t.isValid=!1,t.invalidKeys.push("rangeUnderflow"),t.message=n(o,e.min,e.max,e.step)||`Value must be greater than or equal to ${e.min}.`,t;if(s>e.max)return t.isValid=!1,t.invalidKeys.push("rangeOverflow"),t.message=n(s,e.min,e.max,e.step)||`Value must be less than or equal to ${e.max}.`,t;if(e.step&&e.step!==1){let r=Mc(o,e.min,e.step),i=Mc(s,e.min,e.step);if(r||i){t.isValid=!1,t.invalidKeys.push("stepMismatch");let a=r?o:s;return t.message=n(a,e.min,e.max,e.step)||`Value must be a multiple of ${e.step}.`,t}}}else{let o=e.value;if(o<e.min)return t.isValid=!1,t.invalidKeys.push("rangeUnderflow"),t.message=n(o,e.min,e.max,e.step)||`Value must be greater than or equal to ${e.min}.`,t;if(o>e.max)return t.isValid=!1,t.invalidKeys.push("rangeOverflow"),t.message=n(o,e.min,e.max,e.step)||`Value must be less than or equal to ${e.max}.`,t;if(e.step&&e.step!==1&&Mc(o,e.min,e.step))return t.isValid=!1,t.invalidKeys.push("stepMismatch"),t.message=n(o,e.min,e.max,e.step)||`Value must be a multiple of ${e.step}.`,t}return t}}),Ae=class extends vt{constructor(){super(...arguments),this.draggableThumbMin=null,this.draggableThumbMax=null,this.hasSlotController=new Mo(this,"hint","label"),this.localize=new ft(this),this.activeThumb=null,this.lastTrackPosition=null,this.label="",this.hint="",this.minValue=0,this.maxValue=50,this.defaultValue=this.getAttribute("value")==null?this.minValue:Number(this.getAttribute("value")),this._value=null,this.range=!1,this.disabled=!1,this.readonly=!1,this.orientation="horizontal",this.size="m",this.min=0,this.max=100,this.step=1,this.tooltipDistance=8,this.tooltipPlacement="top",this.withMarkers=!1,this.withTooltip=!1,this.withLabel=!1,this.withHint=!1}static get validators(){return[...super.validators,k2()]}get focusableAnchor(){return this.isRange?this.thumbMin||this.slider:this.slider}get validationTarget(){return this.focusableAnchor}get value(){if(this.valueHasChanged){let t=this._value??this.minValue??0;return dn(t,this.min,this.max)}let e=this._value??this.defaultValue;return dn(e,this.min,this.max)}set value(e){e=Number(e)??this.minValue,this._value!==e&&(this.valueHasChanged=!0,this._value=e)}get isRange(){return this.range}handleSizeChange(){Gn(this.localName,this.size)}firstUpdated(e){super.firstUpdated(e),this.isRange?(this.draggableThumbMin=new si(this.thumbMin,{start:()=>{this.activeThumb="min",this.trackBoundingClientRect=this.track.getBoundingClientRect(),this.valueWhenDraggingStarted=this.minValue,this.customStates.set("dragging",!0),this.showRangeTooltips()},move:(t,n)=>{this.setThumbValueFromCoordinates(t,n,"min")},stop:()=>{this.minValue!==this.valueWhenDraggingStarted&&(this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0),this.hideRangeTooltips(),this.customStates.set("dragging",!1),this.valueWhenDraggingStarted=void 0,this.activeThumb=null}}),this.draggableThumbMax=new si(this.thumbMax,{start:()=>{this.activeThumb="max",this.trackBoundingClientRect=this.track.getBoundingClientRect(),this.valueWhenDraggingStarted=this.maxValue,this.customStates.set("dragging",!0),this.showRangeTooltips()},move:(t,n)=>{this.setThumbValueFromCoordinates(t,n,"max")},stop:()=>{this.maxValue!==this.valueWhenDraggingStarted&&(this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0),this.hideRangeTooltips(),this.customStates.set("dragging",!1),this.valueWhenDraggingStarted=void 0,this.activeThumb=null}}),this.draggableTrack=new si(this.track,{start:(t,n)=>{if(this.trackBoundingClientRect=this.track.getBoundingClientRect(),this.activeThumb)this.valueWhenDraggingStarted=this.activeThumb==="min"?this.minValue:this.maxValue;else{let o=this.getValueFromCoordinates(t,n),s=Math.abs(o-this.minValue),r=Math.abs(o-this.maxValue);if(s===r)if(o>this.maxValue)this.activeThumb="max";else if(o<this.minValue)this.activeThumb="min";else{let i=this.localize.dir()==="rtl",a=this.orientation==="vertical",l=a?n:t,c=this.lastTrackPosition||l;this.lastTrackPosition=l;let p=l>c!==i&&!a||l<c&&a;this.activeThumb=p?"max":"min"}else this.activeThumb=s<=r?"min":"max";this.valueWhenDraggingStarted=this.activeThumb==="min"?this.minValue:this.maxValue}this.customStates.set("dragging",!0),this.setThumbValueFromCoordinates(t,n,this.activeThumb),this.showRangeTooltips()},move:(t,n)=>{this.activeThumb&&this.setThumbValueFromCoordinates(t,n,this.activeThumb)},stop:()=>{this.activeThumb&&(this.activeThumb==="min"?this.minValue:this.maxValue)!==this.valueWhenDraggingStarted&&(this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0),this.hideRangeTooltips(),this.customStates.set("dragging",!1),this.valueWhenDraggingStarted=void 0,this.activeThumb=null}})):this.draggableTrack=new si(this.slider,{start:(t,n)=>{this.trackBoundingClientRect=this.track.getBoundingClientRect(),this.valueWhenDraggingStarted=this.value,this.customStates.set("dragging",!0),this.setValueFromCoordinates(t,n),this.showTooltip()},move:(t,n)=>{this.setValueFromCoordinates(t,n)},stop:()=>{this.value!==this.valueWhenDraggingStarted&&(this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0),this.hideTooltip(),this.customStates.set("dragging",!1),this.valueWhenDraggingStarted=void 0}})}willUpdate(e){this.isRange&&(e.has("minValue")||e.has("maxValue")||e.has("min")||e.has("max"))&&(this.minValue=dn(this.minValue,this.min,this.maxValue),this.maxValue=dn(this.maxValue,this.minValue,this.max)),super.willUpdate(e)}updated(e){if(this.isRange&&(e.has("minValue")||e.has("maxValue"))&&this.updateFormValue(),e.has("disabled")||e.has("readonly")){let t=!(this.disabled||this.readonly);this.isRange&&(this.draggableThumbMin&&this.draggableThumbMin.toggle(t),this.draggableThumbMax&&this.draggableThumbMax.toggle(t)),this.draggableTrack&&this.draggableTrack.toggle(t)}super.updated(e)}formDisabledCallback(e){this.disabled=e}formResetCallback(){this.isRange?(this.minValue=parseFloat(this.getAttribute("min-value")??String(this.min)),this.maxValue=parseFloat(this.getAttribute("max-value")??String(this.max))):(this._value=null,this.defaultValue=this.defaultValue??parseFloat(this.getAttribute("value")??String(this.min))),this.valueHasChanged=!1,this.hasInteracted=!1,super.formResetCallback()}clampAndRoundToStep(e){let t=Number(this.step),n=Number(this.min),o=Number(this.max);e=Math.round((e-n)/t)*t+n,e=dn(e,n,o);let s=r=>(String(r).split(".")[1]||"").replace(/0+$/g,"").length;return parseFloat(e.toFixed(Math.max(s(t),s(n))))}getPercentageFromValue(e){return(e-this.min)/(this.max-this.min)*100}getValueFromCoordinates(e,t){let n=this.localize.dir()==="rtl",o=this.orientation==="vertical",{top:s,right:r,bottom:i,left:a,height:l,width:c}=this.trackBoundingClientRect,p=o?t:e,d=o?{start:s,end:i,size:l}:{start:a,end:r,size:c},h=(o||n?d.end-p:p-d.start)/d.size;return this.clampAndRoundToStep(this.min+(this.max-this.min)*h)}handleBlur(){this.isRange?requestAnimationFrame(()=>{let e=this.shadowRoot?.activeElement;e===this.thumbMin||e===this.thumbMax||this.hideRangeTooltips()}):this.hideTooltip(),this.customStates.set("focused",!1),this.dispatchEvent(new FocusEvent("blur",{bubbles:!0,composed:!0}))}handleFocus(e){let t=e.target;this.isRange?(t===this.thumbMin?this.activeThumb="min":t===this.thumbMax&&(this.activeThumb="max"),this.showRangeTooltips()):this.showTooltip(),this.customStates.set("focused",!0),this.dispatchEvent(new FocusEvent("focus",{bubbles:!0,composed:!0}))}handleKeyDown(e){let t=this.localize.dir()==="rtl",n=e.target;if(this.disabled||this.readonly||this.isRange&&(n===this.thumbMin?this.activeThumb="min":n===this.thumbMax&&(this.activeThumb="max"),!this.activeThumb))return;let o=this.isRange?this.activeThumb==="min"?this.minValue:this.maxValue:this.value,s=o;switch(e.key){case"ArrowUp":case(t?"ArrowLeft":"ArrowRight"):e.preventDefault(),s=this.clampAndRoundToStep(o+this.step);break;case"ArrowDown":case(t?"ArrowRight":"ArrowLeft"):e.preventDefault(),s=this.clampAndRoundToStep(o-this.step);break;case"Home":e.preventDefault(),s=this.isRange&&this.activeThumb==="min"?this.min:this.isRange?this.minValue:this.min;break;case"End":e.preventDefault(),s=this.isRange&&this.activeThumb==="max"?this.max:this.isRange?this.maxValue:this.max;break;case"PageUp":e.preventDefault();let r=Math.max(o+(this.max-this.min)/10,o+this.step);s=this.clampAndRoundToStep(r);break;case"PageDown":e.preventDefault();let i=Math.min(o-(this.max-this.min)/10,o-this.step);s=this.clampAndRoundToStep(i);break;case"Enter":om(e,this);return}s!==o&&(this.isRange?(this.activeThumb==="min"?s>this.maxValue?(this.maxValue=s,this.minValue=s):this.minValue=Math.max(this.min,s):s<this.minValue?(this.minValue=s,this.maxValue=s):this.maxValue=Math.min(this.max,s),this.updateFormValue()):this.value=dn(s,this.min,this.max),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0)}handleLabelPointerDown(e){e.preventDefault(),this.disabled||(this.isRange?this.thumbMin?.focus():this.slider.focus())}setValueFromCoordinates(e,t){let n=this.value;this.value=this.getValueFromCoordinates(e,t),this.value!==n&&this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))})}setThumbValueFromCoordinates(e,t,n){let o=this.getValueFromCoordinates(e,t),s=n==="min"?this.minValue:this.maxValue;n==="min"?o>this.maxValue?(this.maxValue=o,this.minValue=o):this.minValue=Math.max(this.min,o):o<this.minValue?(this.minValue=o,this.maxValue=o):this.maxValue=Math.min(this.max,o),s!==(n==="min"?this.minValue:this.maxValue)&&(this.updateFormValue(),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))}))}showTooltip(){this.withTooltip&&this.tooltip&&(this.tooltip.open=!0)}hideTooltip(){this.withTooltip&&this.tooltip&&(this.tooltip.open=!1)}showRangeTooltips(){if(!this.withTooltip)return;let e=this.shadowRoot?.getElementById("tooltip-thumb-min"),t=this.shadowRoot?.getElementById("tooltip-thumb-max");this.activeThumb==="min"?(e&&(e.open=!0),t&&(t.open=!1)):this.activeThumb==="max"&&(t&&(t.open=!0),e&&(e.open=!1))}hideRangeTooltips(){if(!this.withTooltip)return;let e=this.shadowRoot?.getElementById("tooltip-thumb-min"),t=this.shadowRoot?.getElementById("tooltip-thumb-max");e&&(e.open=!1),t&&(t.open=!1)}updateFormValue(e){if(this.isRange){let t=new FormData;t.append(this.name||"",String(this.minValue)),t.append(this.name||"",String(this.maxValue)),this.setValue(t,t);return}super.updateFormValue(e)}focus(){this.isRange?this.thumbMin?.focus():this.slider.focus()}blur(){if(this.isRange){for(let e of Lc())if(e===this.thumbMin){this.thumbMin.blur();break}else if(e===this.thumbMax){this.thumbMax.blur();break}}else this.slider.blur()}stepDown(){if(this.isRange){let e=this.clampAndRoundToStep(this.minValue-this.step);this.minValue=dn(e,this.min,this.maxValue),this.updateFormValue()}else{let e=this.clampAndRoundToStep(this.value-this.step);this.value=e}}stepUp(){if(this.isRange){let e=this.clampAndRoundToStep(this.maxValue+this.step);this.maxValue=dn(e,this.minValue,this.max),this.updateFormValue()}else{let e=this.clampAndRoundToStep(this.value+this.step);this.value=e}}render(){let e=this.hasSlotController.test("label","withLabel"),t=this.hasSlotController.test("hint","withHint"),n=this.label?!0:!!e,o=this.hint?!0:!!t,s=this.hasSlotController.test("reference"),r=Ke({xs:this.size==="xs",s:this.size==="s"||this.size==="small",m:this.size==="m"||this.size==="medium",l:this.size==="l"||this.size==="large",xl:this.size==="xl",small:this.size==="small"||this.size==="s",medium:this.size==="medium"||this.size==="m",large:this.size==="large"||this.size==="l",horizontal:this.orientation==="horizontal",vertical:this.orientation==="vertical",disabled:this.disabled}),i=[];if(this.withMarkers)for(let u=this.min;u<=this.max;u+=this.step)i.push(this.getPercentageFromValue(u));let a=fe`
      <label
        id="label"
        part="label"
        for=${this.isRange?"thumb-min":"text-box"}
        class=${Ke({vh:!n,"has-label":n})}
        @pointerdown=${this.handleLabelPointerDown}
      >
        <slot name="label">${this.label}</slot>
      </label>
    `,l=fe`
      <div
        id="hint"
        part="hint"
        class=${Ke({"has-slotted":o})}
      >
        <slot name="hint">${this.hint}</slot>
      </div>
    `,c=this.withMarkers?fe`
          <div id="markers" part="markers">
            ${i.map(u=>fe`<span part="marker" class="marker" style=${ms({"--position":`${u}%`})}></span>`)}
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
          `:"";if(this.isRange){let u=dn(this.getPercentageFromValue(this.minValue),0,100),h=dn(this.getPercentageFromValue(this.maxValue),0,100);return fe`
        ${a}

        <div id="slider" part="slider" class=${r}>
          <div id="track" part="track">
            <div
              id="indicator"
              part="indicator"
              style=${ms({"--start":`${Math.min(u,h)}%`,"--end":`${Math.max(u,h)}%`})}
            ></div>

            ${c}

            <span
              id="thumb-min"
              part="thumb thumb-min"
              style=${ms({"--position":`${u}%`})}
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
              style=${ms({"--position":`${h}%`})}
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
      `}else{let u=dn(this.getPercentageFromValue(this.value),0,100),h=dn(this.getPercentageFromValue(typeof this.indicatorOffset=="number"?this.indicatorOffset:this.min),0,100);return fe`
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
              style=${ms({"--start":`${h}%`,"--end":`${u}%`})}
            ></div>

            ${c}
            <span id="thumb" part="thumb" style=${ms({"--position":`${u}%`})}></span>
          </div>

          ${p} ${l}
        </div>

        ${d("thumb",this.value)}
      `}}};Ae.formAssociated=!0;Ae.observeSlots=!0;Ae.css=[Zn,Vs,nm];x([Se("#slider")],Ae.prototype,"slider",2);x([Se("#thumb")],Ae.prototype,"thumb",2);x([Se("#thumb-min")],Ae.prototype,"thumbMin",2);x([Se("#thumb-max")],Ae.prototype,"thumbMax",2);x([Se("#track")],Ae.prototype,"track",2);x([Se("#tooltip")],Ae.prototype,"tooltip",2);x([E()],Ae.prototype,"label",2);x([E({attribute:"hint"})],Ae.prototype,"hint",2);x([E({reflect:!0})],Ae.prototype,"name",2);x([E({type:Number,attribute:"min-value"})],Ae.prototype,"minValue",2);x([E({type:Number,attribute:"max-value"})],Ae.prototype,"maxValue",2);x([E({attribute:"value",reflect:!0,type:Number})],Ae.prototype,"defaultValue",2);x([st()],Ae.prototype,"value",1);x([E({type:Boolean,reflect:!0})],Ae.prototype,"range",2);x([E({type:Boolean})],Ae.prototype,"disabled",2);x([E({type:Boolean,reflect:!0})],Ae.prototype,"readonly",2);x([E({reflect:!0})],Ae.prototype,"orientation",2);x([E({reflect:!0})],Ae.prototype,"size",2);x([$e("size")],Ae.prototype,"handleSizeChange",1);x([E({attribute:"indicator-offset",type:Number})],Ae.prototype,"indicatorOffset",2);x([E({type:Number})],Ae.prototype,"min",2);x([E({type:Number})],Ae.prototype,"max",2);x([E({type:Number})],Ae.prototype,"step",2);x([E({type:Boolean})],Ae.prototype,"autofocus",2);x([E({attribute:"tooltip-distance",type:Number})],Ae.prototype,"tooltipDistance",2);x([E({attribute:"tooltip-placement",reflect:!0})],Ae.prototype,"tooltipPlacement",2);x([E({attribute:"with-markers",type:Boolean})],Ae.prototype,"withMarkers",2);x([E({attribute:"with-tooltip",type:Boolean})],Ae.prototype,"withTooltip",2);x([E({attribute:"with-label",type:Boolean})],Ae.prototype,"withLabel",2);x([E({attribute:"with-hint",type:Boolean})],Ae.prototype,"withHint",2);x([E({attribute:!1})],Ae.prototype,"valueFormatter",2);Ae=x([Be("wa-slider")],Ae);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var lm=Ee`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function cm(e,t){for(;t;){if(t===e)return!0;t instanceof Element&&t.assignedSlot?t=t.assignedSlot:t.parentNode?t=t.parentNode:t instanceof ShadowRoot?t=t.host:t=null}return!1}var rt=class extends Xe{constructor(){super(...arguments),this.dismissedByPress=!1,this.placement="top",this.disabled=!1,this.distance=8,this.open=!1,this.skidding=0,this.showDelay=150,this.hideDelay=0,this.trigger="hover focus",this.withoutArrow=!1,this.for=null,this.anchor=null,this.eventController=new AbortController,this.handleBlur=()=>{this.dismissedByPress=!1,this.hasTrigger("focus")&&this.hide()},this.handleClick=e=>{if(this.hasTrigger("click")){this.open?this.hide():this.show();return}this.hasTrigger("manual")||e.detail===0&&this.lightDismiss()},this.handleFocus=()=>{this.dismissedByPress||this.hasTrigger("focus")&&this.show()},this.handlePointerDown=e=>{e.pointerType==="touch"||this.hasTrigger("click")||this.hasTrigger("manual")||this.lightDismiss()},this.handleDocumentKeyDown=e=>{this.hasTrigger("manual")||e.key==="Escape"&&this.open&&wa(this)&&(e.preventDefault(),e.stopPropagation(),this.hide())},this.handleDocumentClick=e=>{this.hasTrigger("manual")||this.anchor&&e.composedPath().includes(this.anchor)||this.hide()},this.handleMouseOver=()=>{this.dismissedByPress||this.hasTrigger("hover")&&(clearTimeout(this.hoverTimeout),this.hoverTimeout=window.setTimeout(()=>this.show(),this.showDelay))},this.handleMouseOut=e=>{let t=e.relatedTarget,n=!!(t&&this.anchor&&cm(this.anchor,t)),o=!!(t&&cm(this,t));n||o||(this.dismissedByPress=!1,this.hasTrigger("hover")&&(clearTimeout(this.hoverTimeout),this.hoverTimeout=window.setTimeout(()=>{this.hide()},this.hideDelay)))}}connectedCallback(){super.connectedCallback(),typeof document<"u"&&(this.eventController.signal.aborted&&(this.eventController=new AbortController),this.addEventListener("mouseout",this.handleMouseOut),this.dismissedByPress=!1,this.open&&(this.open=!1,this.updateComplete.then(()=>{this.disabled||(this.open=!0)})),this.id||(this.id=im("wa-tooltip-")),this.for&&this.anchor?(this.anchor=null,this.handleForChange()):this.for&&this.handleForChange())}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("keydown",this.handleDocumentKeyDown),document.removeEventListener("click",this.handleDocumentClick),Xs(this),this.eventController.abort(null),this.anchor&&this.removeFromAriaLabelledBy(this.anchor,this.id)}firstUpdated(e){this.body.hidden=!this.open,this.open&&(this.popup.active=!0,this.popup.reposition()),super.firstUpdated(e)}lightDismiss(){clearTimeout(this.hoverTimeout),this.dismissedByPress=!0,this.hide()}hasTrigger(e){return this.trigger.split(" ").includes(e)}addToAriaLabelledBy(e,t){let o=(e.getAttribute("aria-labelledby")||"").split(/\s+/).filter(Boolean);o.includes(t)||(o.push(t),e.setAttribute("aria-labelledby",o.join(" ")))}removeFromAriaLabelledBy(e,t){let s=(e.getAttribute("aria-labelledby")||"").split(/\s+/).filter(Boolean).filter(r=>r!==t);s.length>0?e.setAttribute("aria-labelledby",s.join(" ")):e.removeAttribute("aria-labelledby")}async handleOpenChange(){if(this.open){if(this.disabled){this.open=!1;return}let e=new Ws;if(this.dispatchEvent(e),e.defaultPrevented){this.open=!1;return}this.hasTrigger("manual")||(document.addEventListener("keydown",this.handleDocumentKeyDown,{signal:this.eventController.signal}),document.addEventListener("click",this.handleDocumentClick,{signal:this.eventController.signal}),ba(this)),this.body.hidden=!1,this.popup.active=!0,await Ks(this.popup.popup,"show-with-scale"),this.popup.reposition(),this.dispatchEvent(new Zs)}else{let e=new Us;if(this.dispatchEvent(e),e.defaultPrevented){this.open=!0;return}document.removeEventListener("keydown",this.handleDocumentKeyDown),document.removeEventListener("click",this.handleDocumentClick),Xs(this),await Ks(this.popup.popup,"hide-with-scale"),this.popup.active=!1,this.body.hidden=!0,this.dispatchEvent(new Gs)}}handleForChange(){let e=this.getRootNode?.();if(!e)return;let t=this.for?e.getElementById?.(this.for):null,n=this.anchor;if(t===n)return;this.dismissedByPress=!1;let{signal:o}=this.eventController;t&&(this.addToAriaLabelledBy(t,this.id),t.addEventListener("blur",this.handleBlur,{capture:!0,signal:o}),t.addEventListener("focus",this.handleFocus,{capture:!0,signal:o}),t.addEventListener("click",this.handleClick,{signal:o}),t.addEventListener("pointerdown",this.handlePointerDown,{signal:o}),t.addEventListener("mouseover",this.handleMouseOver,{signal:o}),t.addEventListener("mouseout",this.handleMouseOut,{signal:o})),n&&(this.removeFromAriaLabelledBy(n,this.id),n.removeEventListener("blur",this.handleBlur,{capture:!0}),n.removeEventListener("focus",this.handleFocus,{capture:!0}),n.removeEventListener("click",this.handleClick),n.removeEventListener("pointerdown",this.handlePointerDown),n.removeEventListener("mouseover",this.handleMouseOver),n.removeEventListener("mouseout",this.handleMouseOut)),this.anchor=t}async handleOptionsChange(){this.hasUpdated&&(await this.updateComplete,this.popup.reposition())}handleDisabledChange(){this.disabled&&this.open&&this.hide()}async show(){if(!(this.open||this.disabled))return this.open=!0,co(this,"wa-after-show")}async hide(){if(this.open)return this.open=!1,co(this,"wa-after-hide")}render(){return fe`
      <wa-popup
        part="base tooltip"
        exportparts="
          popup:base__popup,
          arrow:base__arrow,
          popup:tooltip__popup,
          arrow:tooltip__arrow
        "
        class=${Ke({tooltip:!0,"tooltip-open":this.open})}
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
    `}};rt.css=lm;rt.dependencies={"wa-popup":De};x([Se("slot:not([name])")],rt.prototype,"defaultSlot",2);x([Se(".body")],rt.prototype,"body",2);x([Se("wa-popup")],rt.prototype,"popup",2);x([E()],rt.prototype,"placement",2);x([E({type:Boolean,reflect:!0})],rt.prototype,"disabled",2);x([E({type:Number})],rt.prototype,"distance",2);x([E({type:Boolean,reflect:!0})],rt.prototype,"open",2);x([E({type:Number})],rt.prototype,"skidding",2);x([E({attribute:"show-delay",type:Number})],rt.prototype,"showDelay",2);x([E({attribute:"hide-delay",type:Number})],rt.prototype,"hideDelay",2);x([E()],rt.prototype,"trigger",2);x([E({attribute:"without-arrow",type:Boolean,reflect:!0})],rt.prototype,"withoutArrow",2);x([E()],rt.prototype,"for",2);x([st()],rt.prototype,"anchor",2);x([$e("open",{waitUntilFirstUpdate:!0})],rt.prototype,"handleOpenChange",1);x([$e("for")],rt.prototype,"handleForChange",1);x([$e(["distance","placement","skidding"])],rt.prototype,"handleOptionsChange",1);x([$e("disabled")],rt.prototype,"handleDisabledChange",1);rt=x([Be("wa-tooltip")],rt);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var dm=Ee`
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
 */var pm=Lo(class extends Un{constructor(e){if(super(e),e.type!==ln.PROPERTY&&e.type!==ln.ATTRIBUTE&&e.type!==ln.BOOLEAN_ATTRIBUTE)throw Error("The `live` directive is not allowed on child or event bindings");if(!dh(e))throw Error("`live` bindings can only contain a single expression")}render(e){return e}update(e,[t]){if(t===Lt||t===Ze)return t;let n=e.element,o=e.name;if(e.type===ln.PROPERTY){if(t===n[o])return Lt}else if(e.type===ln.BOOLEAN_ATTRIBUTE){if(!!t===n.hasAttribute(o))return Lt}else if(e.type===ln.ATTRIBUTE&&n.getAttribute(o)===t+"")return Lt;return ph(e),t}});/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var gt=class extends vt{constructor(){super(...arguments),this.hasSlotController=new Mo(this,"hint"),this.localize=new ft(this),this.title="",this.name=null,this._value=this.getAttribute("value")??null,this.size="m",this.disabled=!1,this._checked=null,this.defaultChecked=this.hasAttribute("checked"),this.required=!1,this.hint="",this.withHint=!1}static get validators(){return[...super.validators,da()]}get value(){return this._value??"on"}set value(e){this._value=e}handleSizeChange(){Gn(this.localName,this.size)}get checked(){return this.valueHasChanged?!!this._checked:this._checked??this.defaultChecked}set checked(e){this._checked=!!e,this.valueHasChanged=!0}handleClick(){this.hasInteracted=!0,this.checked=!this.checked,this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))})}handleKeyDown(e){let t=this.localize.dir()==="rtl";if(e.key==="ArrowLeft"){if(e.preventDefault(),this.checked===t)return;this.checked=t,this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0})),this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))})}if(e.key==="ArrowRight"){if(e.preventDefault(),this.checked===!t)return;this.checked=!t,this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0})),this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))})}}willUpdate(e){super.willUpdate(e),(e.has("value")||e.has("checked")||e.has("defaultChecked")||e.has("disabled"))&&this.handleValueOrCheckedChange()}handleValueOrCheckedChange(){if(this.didSSR&&!this.hasUpdated){this.updateComplete.then(()=>{this.handleValueOrCheckedChange()});return}this.setValue(this.checked?this.value:null,this._value),this.updateValidity()}handleStateChange(){this.hasUpdated&&(this.input.checked=this.checked),this.customStates.set("checked",this.checked),this.updateValidity()}handleDisabledChange(){this.updateValidity()}click(){this.input.click()}focus(e){this.input.focus(e)}blur(){this.input.blur()}setValue(e,t){if(!this.checked){this.internals.setFormValue(null,null);return}this.internals.setFormValue(e??"on",t)}formResetCallback(){this._checked=null,super.formResetCallback(),this.handleValueOrCheckedChange()}render(){let e=this.hasSlotController.test("hint","withHint"),t=this.hint?!0:!!e,n=this.didSSR&&!this.hasUpdated?this.checked:this.defaultChecked,o=this.didSSR&&!this.hasUpdated?null:pm(this.checked);return fe`
      <label
        part="base switch"
        class=${Ke({checked:this.checked,disabled:this.disabled})}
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
        class=${Ke({"has-slotted":t})}
        aria-hidden=${t?"false":"true"}
        >${this.hint}</slot
      >
    `}};gt.shadowRootOptions={...vt.shadowRootOptions,delegatesFocus:!0};gt.css=[Vs,Zn,dm];x([Se('input[type="checkbox"]')],gt.prototype,"input",2);x([E()],gt.prototype,"title",2);x([E({reflect:!0})],gt.prototype,"name",2);x([E({reflect:!0})],gt.prototype,"value",1);x([E({reflect:!0})],gt.prototype,"size",2);x([$e("size")],gt.prototype,"handleSizeChange",1);x([E({type:Boolean})],gt.prototype,"disabled",2);x([E({type:Boolean,attribute:!1})],gt.prototype,"checked",1);x([E({type:Boolean,attribute:"checked",reflect:!0})],gt.prototype,"defaultChecked",2);x([E({type:Boolean,reflect:!0})],gt.prototype,"required",2);x([E({attribute:"hint"})],gt.prototype,"hint",2);x([E({attribute:"with-hint",type:Boolean})],gt.prototype,"withHint",2);x([$e(["checked","defaultChecked"])],gt.prototype,"handleStateChange",1);x([$e("disabled",{waitUntilFirstUpdate:!0})],gt.prototype,"handleDisabledChange",1);gt=x([Be("wa-switch")],gt);gt.disableWarning?.("change-in-update");/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var um='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M213.66,101.66l-80,80a8,8,0,0,1-11.32,0l-80-80A8,8,0,0,1,53.66,90.34L128,164.69l74.34-74.35a8,8,0,0,1,11.32,11.32Z"/></svg>';var hm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M213.66,165.66a8,8,0,0,1-11.32,0L128,91.31,53.66,165.66a8,8,0,0,1-11.32-11.32l80-80a8,8,0,0,1,11.32,0l80,80A8,8,0,0,1,213.66,165.66Z"/></svg>';var mm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M165.66,202.34a8,8,0,0,1-11.32,11.32l-80-80a8,8,0,0,1,0-11.32l80-80a8,8,0,0,1,11.32,11.32L91.31,128Z"/></svg>';var fm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M181.66,133.66l-80,80a8,8,0,0,1-11.32-11.32L164.69,128,90.34,53.66a8,8,0,0,1,11.32-11.32l80,80A8,8,0,0,1,181.66,133.66Z"/></svg>';var gm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M229.66,77.66l-128,128a8,8,0,0,1-11.32,0l-56-56a8,8,0,0,1,11.32-11.32L96,188.69,218.34,66.34a8,8,0,0,1,11.32,11.32Z"/></svg>';var bm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z"/></svg>';var wm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M165.66,101.66,139.31,128l26.35,26.34a8,8,0,0,1-11.32,11.32L128,139.31l-26.34,26.35a8,8,0,0,1-11.32-11.32L116.69,128,90.34,101.66a8,8,0,0,1,11.32-11.32L128,116.69l26.34-26.35a8,8,0,0,1,11.32,11.32ZM232,128A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88,88,0,1,0-88,88A88.1,88.1,0,0,0,216,128Z"/></svg>';var vm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M224,128a8,8,0,0,1-8,8H40a8,8,0,0,1,0-16H216A8,8,0,0,1,224,128Z"/></svg>';var ym='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M224,128a8,8,0,0,1-8,8H136v80a8,8,0,0,1-16,0V136H40a8,8,0,0,1,0-16h80V40a8,8,0,0,1,16,0v80h80A8,8,0,0,1,224,128Z"/></svg>';var xm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M247.31,124.76c-.35-.79-8.82-19.58-27.65-38.41C194.57,61.26,162.88,48,128,48S61.43,61.26,36.34,86.35C17.51,105.18,9,124,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208s66.57-13.26,91.66-38.34c18.83-18.83,27.3-37.61,27.65-38.4A8,8,0,0,0,247.31,124.76ZM128,192c-30.78,0-57.67-11.19-79.93-33.25A133.47,133.47,0,0,1,25,128,133.33,133.33,0,0,1,48.07,97.25C70.33,75.19,97.22,64,128,64s57.67,11.19,79.93,33.25A133.46,133.46,0,0,1,231.05,128C223.84,141.46,192.43,192,128,192Zm0-112a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Z"/></svg>';var km='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M53.92,34.62A8,8,0,1,0,42.08,45.38L61.32,66.55C25,88.84,9.38,123.2,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208a127.11,127.11,0,0,0,52.07-10.83l22,24.21a8,8,0,1,0,11.84-10.76Zm47.33,75.84,41.67,45.85a32,32,0,0,1-41.67-45.85ZM128,192c-30.78,0-57.67-11.19-79.93-33.25A133.16,133.16,0,0,1,25,128c4.69-8.79,19.66-33.39,47.35-49.38l18,19.75a48,48,0,0,0,63.66,70l14.73,16.2A112,112,0,0,1,128,192Zm6-95.43a8,8,0,0,1,3-15.72,48.16,48.16,0,0,1,38.77,42.64,8,8,0,0,1-7.22,8.71,6.39,6.39,0,0,1-.75,0,8,8,0,0,1-8-7.26A32.09,32.09,0,0,0,134,96.57Zm113.28,34.69c-.42.94-10.55,23.37-33.36,43.8a8,8,0,1,1-10.67-11.92A132.77,132.77,0,0,0,231.05,128a133.15,133.15,0,0,0-23.12-30.77C185.67,75.19,158.78,64,128,64a118.37,118.37,0,0,0-19.36,1.57A8,8,0,1,1,106,49.79,134,134,0,0,1,128,48c34.88,0,66.57,13.26,91.66,38.35,18.83,18.83,27.3,37.62,27.65,38.41A8,8,0,0,1,247.31,131.26Z"/></svg>';var Sm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M104,60A12,12,0,1,1,92,48,12,12,0,0,1,104,60Zm60,12a12,12,0,1,0-12-12A12,12,0,0,0,164,72ZM92,116a12,12,0,1,0,12,12A12,12,0,0,0,92,116Zm72,0a12,12,0,1,0,12,12A12,12,0,0,0,164,116ZM92,184a12,12,0,1,0,12,12A12,12,0,0,0,92,184Zm72,0a12,12,0,1,0,12,12A12,12,0,0,0,164,184Z"/></svg>';var Cm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M140,128a12,12,0,1,1-12-12A12,12,0,0,1,140,128Zm56-12a12,12,0,1,0,12,12A12,12,0,0,0,196,116ZM60,116a12,12,0,1,0,12,12A12,12,0,0,0,60,116Z"/></svg>';var Em='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M205.66,117.66a8,8,0,0,1-11.32,0L136,59.31V216a8,8,0,0,1-16,0V59.31L61.66,117.66a8,8,0,0,1-11.32-11.32l72-72a8,8,0,0,1,11.32,0l72,72A8,8,0,0,1,205.66,117.66Z"/></svg>';var $m='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M205.66,149.66l-72,72a8,8,0,0,1-11.32,0l-72-72a8,8,0,0,1,11.32-11.32L120,196.69V40a8,8,0,0,1,16,0V196.69l58.34-58.35a8,8,0,0,1,11.32,11.32Z"/></svg>';var Lm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M224,128a8,8,0,0,1-8,8H59.31l58.35,58.34a8,8,0,0,1-11.32,11.32l-72-72a8,8,0,0,1,0-11.32l72-72a8,8,0,0,1,11.32,11.32L59.31,120H216A8,8,0,0,1,224,128Z"/></svg>';var Am='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M221.66,133.66l-72,72a8,8,0,0,1-11.32-11.32L196.69,136H40a8,8,0,0,1,0-16H196.69L138.34,61.66a8,8,0,0,1,11.32-11.32l72,72A8,8,0,0,1,221.66,133.66Z"/></svg>';var Mm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M216,48H176V40a24,24,0,0,0-24-24H104A24,24,0,0,0,80,40v8H40a8,8,0,0,0,0,16h8V208a16,16,0,0,0,16,16H192a16,16,0,0,0,16-16V64h8a8,8,0,0,0,0-16ZM96,40a8,8,0,0,1,8-8h48a8,8,0,0,1,8,8v8H96Zm96,168H64V64H192ZM112,104v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Zm48,0v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Z"/></svg>';var Tm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M227.31,73.37,182.63,28.68a16,16,0,0,0-22.63,0L36.69,152A15.86,15.86,0,0,0,32,163.31V208a16,16,0,0,0,16,16H92.69A15.86,15.86,0,0,0,104,219.31L227.31,96a16,16,0,0,0,0-22.63ZM92.69,208H48V163.31l88-88L180.69,120ZM192,108.68,147.31,64l24-24L216,84.68Z"/></svg>';var Om='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M224,128a96,96,0,0,1-94.71,96H128A95.38,95.38,0,0,1,62.1,197.8a8,8,0,0,1,11-11.63A80,80,0,1,0,71.43,71.39a3.07,3.07,0,0,1-.26.25L44.59,96H72a8,8,0,0,1,0,16H24a8,8,0,0,1-8-8V56a8,8,0,0,1,16,0V85.8L60.25,60A96,96,0,0,1,224,128Z"/></svg>';var Rm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M178.48,115.7A44,44,0,0,0,148,40H80a8,8,0,0,0-8,8V200a8,8,0,0,0,8,8h80a48,48,0,0,0,18.48-92.3ZM88,56h60a28,28,0,0,1,0,56H88Zm72,136H88V128h72a32,32,0,0,1,0,64Z"/></svg>';var _m='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M200,56a8,8,0,0,1-8,8H157.77L115.1,192H144a8,8,0,0,1,0,16H64a8,8,0,0,1,0-16H98.23L140.9,64H112a8,8,0,0,1,0-16h80A8,8,0,0,1,200,56Z"/></svg>';var Pm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M200,224a8,8,0,0,1-8,8H64a8,8,0,0,1,0-16H192A8,8,0,0,1,200,224Zm-72-24a64.07,64.07,0,0,0,64-64V56a8,8,0,0,0-16,0v80a48,48,0,0,1-96,0V56a8,8,0,0,0-16,0v80A64.07,64.07,0,0,0,128,200Z"/></svg>';var Im='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M87.24,52.59a8,8,0,0,0-14.48,0l-64,136a8,8,0,1,0,14.48,6.81L39.9,160h80.2l16.66,35.4a8,8,0,1,0,14.48-6.81ZM47.43,144,80,74.79,112.57,144ZM200,96c-12.76,0-22.73,3.47-29.63,10.32a8,8,0,0,0,11.26,11.36c3.8-3.77,10-5.68,18.37-5.68,13.23,0,24,9,24,20v3.22A42.76,42.76,0,0,0,200,128c-22.06,0-40,16.15-40,36s17.94,36,40,36a42.73,42.73,0,0,0,24-7.25,8,8,0,0,0,16-.75V132C240,112.15,222.06,96,200,96Zm0,88c-13.23,0-24-9-24-20s10.77-20,24-20,24,9,24,20S213.23,184,200,184Z"/></svg>';var zm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M32,64a8,8,0,0,1,8-8H216a8,8,0,0,1,0,16H40A8,8,0,0,1,32,64Zm8,48H168a8,8,0,0,0,0-16H40a8,8,0,0,0,0,16Zm176,24H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm-48,40H40a8,8,0,0,0,0,16H168a8,8,0,0,0,0-16Z"/></svg>';var Nm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M32,64a8,8,0,0,1,8-8H216a8,8,0,0,1,0,16H40A8,8,0,0,1,32,64ZM64,96a8,8,0,0,0,0,16H192a8,8,0,0,0,0-16Zm152,40H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm-24,40H64a8,8,0,0,0,0,16H192a8,8,0,0,0,0-16Z"/></svg>';var Fm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M32,64a8,8,0,0,1,8-8H216a8,8,0,0,1,0,16H40A8,8,0,0,1,32,64ZM216,96H88a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm0,40H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm0,40H88a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Z"/></svg>';var Bm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M32,64a8,8,0,0,1,8-8H216a8,8,0,0,1,0,16H40A8,8,0,0,1,32,64ZM216,96H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm0,40H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm0,40H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Z"/></svg>';/*! Phosphor Icons, MIT License, Copyright (c) 2023 Phosphor Icons. https://phosphoricons.com */var La={"chevron-down":um,"chevron-up":hm,"chevron-left":mm,"chevron-right":fm,check:gm,xmark:bm,"circle-xmark":wm,minus:vm,plus:ym,eye:xm,"eye-slash":km,"grip-vertical":Sm,ellipsis:Cm,"arrow-up":Em,"arrow-down":$m,"arrow-left":Lm,"arrow-right":Am,trash:Mm,pencil:Tm,undo:Om,"text-b":Rm,"text-italic":_m,"text-underline":Pm,"text-aa":Im,"text-align-left":zm,"text-align-center":Nm,"text-align-right":Fm,"text-align-justify":Bm},Dm=e=>`data:image/svg+xml,${encodeURIComponent(e)}`;fa("system",{resolver:(e,t,n,o)=>La[e]?Dm(La[e]):Gr.resolver(e,t,n,o),mutator:e=>e.setAttribute("fill","currentColor")});fa("default",{resolver:e=>Dm(La[e]??La.ellipsis),mutator:e=>e.setAttribute("fill","currentColor")});var Hm=matchMedia("(prefers-color-scheme: dark)"),jm=()=>document.documentElement.classList.toggle("wa-dark",Hm.matches);jm();Hm.addEventListener("change",jm);var Tc={home:'<path d="M219.31,108.68l-80-80a16,16,0,0,0-22.62,0l-80,80A15.87,15.87,0,0,0,32,120v96a8,8,0,0,0,8,8h64a8,8,0,0,0,8-8V160h32v56a8,8,0,0,0,8,8h64a8,8,0,0,0,8-8V120A15.87,15.87,0,0,0,219.31,108.68ZM208,208H160V152a8,8,0,0,0-8-8H104a8,8,0,0,0-8,8v56H48V120l80-80,80,80Z"/>',active:'<path d="M232.07,186.76a80,80,0,0,0-62.5-114.17A80,80,0,1,0,23.93,138.76l-7.27,24.71a16,16,0,0,0,19.87,19.87l24.71-7.27a80.39,80.39,0,0,0,25.18,7.35,80,80,0,0,0,108.34,40.65l24.71,7.27a16,16,0,0,0,19.87-19.86ZM62,159.5a8.28,8.28,0,0,0-2.26.32L32,168l8.17-27.76a8,8,0,0,0-.63-6,64,64,0,1,1,26.26,26.26A8,8,0,0,0,62,159.5Zm153.79,28.73L224,216l-27.76-8.17a8,8,0,0,0-6,.63,64.05,64.05,0,0,1-85.87-24.88A79.93,79.93,0,0,0,174.7,89.71a64,64,0,0,1,41.75,92.48A8,8,0,0,0,215.82,188.23Z"/>',newposts:'<path d="M197.58,129.06,146,110l-19-51.62a15.92,15.92,0,0,0-29.88,0L78,110l-51.62,19a15.92,15.92,0,0,0,0,29.88L78,178l19,51.62a15.92,15.92,0,0,0,29.88,0L146,178l51.62-19a15.92,15.92,0,0,0,0-29.88ZM137,164.22a8,8,0,0,0-4.74,4.74L112,223.85,91.78,169A8,8,0,0,0,87,164.22L32.15,144,87,123.78A8,8,0,0,0,91.78,119L112,64.15,132.22,119a8,8,0,0,0,4.74,4.74L191.85,144ZM144,40a8,8,0,0,1,8-8h16V16a8,8,0,0,1,16,0V32h16a8,8,0,0,1,0,16H184V64a8,8,0,0,1-16,0V48H152A8,8,0,0,1,144,40ZM248,88a8,8,0,0,1-8,8h-8v8a8,8,0,0,1-16,0V96h-8a8,8,0,0,1,0-16h8V72a8,8,0,0,1,16,0v8h8A8,8,0,0,1,248,88Z"/>',members:'<path d="M117.25,157.92a60,60,0,1,0-66.5,0A95.83,95.83,0,0,0,3.53,195.63a8,8,0,1,0,13.4,8.74,80,80,0,0,1,134.14,0,8,8,0,0,0,13.4-8.74A95.83,95.83,0,0,0,117.25,157.92ZM40,108a44,44,0,1,1,44,44A44.05,44.05,0,0,1,40,108Zm210.14,98.7a8,8,0,0,1-11.07-2.33A79.83,79.83,0,0,0,172,168a8,8,0,0,1,0-16,44,44,0,1,0-16.34-84.87,8,8,0,1,1-5.94-14.85,60,60,0,0,1,55.53,105.64,95.83,95.83,0,0,1,47.22,37.71A8,8,0,0,1,250.14,206.7Z"/>',statslink:'<path d="M224,200h-8V40a8,8,0,0,0-8-8H152a8,8,0,0,0-8,8V80H96a8,8,0,0,0-8,8v40H48a8,8,0,0,0-8,8v64H32a8,8,0,0,0,0,16H224a8,8,0,0,0,0-16ZM160,48h40V200H160ZM104,96h40V200H104ZM56,144H88v56H56Z"/>',help:'<path d="M140,180a12,12,0,1,1-12-12A12,12,0,0,1,140,180ZM128,72c-22.06,0-40,16.15-40,36v4a8,8,0,0,0,16,0v-4c0-11,10.77-20,24-20s24,9,24,20-10.77,20-24,20a8,8,0,0,0-8,8v8a8,8,0,0,0,16,0v-.72c18.24-3.35,32-17.9,32-35.28C168,88.15,150.06,72,128,72Zm104,56A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88,88,0,1,0-88,88A88.1,88.1,0,0,0,216,128Z"/>',searchlink:'<path d="M229.66,218.34l-50.07-50.06a88.11,88.11,0,1,0-11.31,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z"/>',account:'<path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24ZM74.08,197.5a64,64,0,0,1,107.84,0,87.83,87.83,0,0,1-107.84,0ZM96,120a32,32,0,1,1,32,32A32,32,0,0,1,96,120Zm97.76,66.41a79.66,79.66,0,0,0-36.06-28.75,48,48,0,1,0-59.4,0,79.66,79.66,0,0,0-36.06,28.75,88,88,0,1,1,131.52,0Z"/>',settings:'<path d="M128,80a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Zm109.94-52.79a8,8,0,0,0-3.89-5.4l-29.83-17-.12-33.62a8,8,0,0,0-2.83-6.08,111.91,111.91,0,0,0-36.72-20.67,8,8,0,0,0-6.46.59L128,41.85,97.88,25a8,8,0,0,0-6.47-.6A112.1,112.1,0,0,0,54.73,45.15a8,8,0,0,0-2.83,6.07l-.15,33.65-29.83,17a8,8,0,0,0-3.89,5.4,106.47,106.47,0,0,0,0,41.56,8,8,0,0,0,3.89,5.4l29.83,17,.12,33.62a8,8,0,0,0,2.83,6.08,111.91,111.91,0,0,0,36.72,20.67,8,8,0,0,0,6.46-.59L128,214.15,158.12,231a7.91,7.91,0,0,0,3.9,1,8.09,8.09,0,0,0,2.57-.42,112.1,112.1,0,0,0,36.68-20.73,8,8,0,0,0,2.83-6.07l.15-33.65,29.83-17a8,8,0,0,0,3.89-5.4A106.47,106.47,0,0,0,237.94,107.21Zm-15,34.91-28.57,16.25a8,8,0,0,0-3,3c-.58,1-1.19,2.06-1.81,3.06a7.94,7.94,0,0,0-1.22,4.21l-.15,32.25a95.89,95.89,0,0,1-25.37,14.3L134,199.13a8,8,0,0,0-3.91-1h-.19c-1.21,0-2.43,0-3.64,0a8.08,8.08,0,0,0-4.1,1l-28.84,16.1A96,96,0,0,1,67.88,201l-.11-32.2a8,8,0,0,0-1.22-4.22c-.62-1-1.23-2-1.8-3.06a8.09,8.09,0,0,0-3-3.06l-28.6-16.29a90.49,90.49,0,0,1,0-28.26L61.67,97.63a8,8,0,0,0,3-3c.58-1,1.19-2.06,1.81-3.06a7.94,7.94,0,0,0,1.22-4.21l.15-32.25a95.89,95.89,0,0,1,25.37-14.3L122,56.87a8,8,0,0,0,4.1,1c1.21,0,2.43,0,3.64,0a8.08,8.08,0,0,0,4.1-1l28.84-16.1A96,96,0,0,1,188.12,55l.11,32.2a8,8,0,0,0,1.22,4.22c.62,1,1.23,2,1.8,3.06a8.09,8.09,0,0,0,3,3.06l28.6,16.29A90.49,90.49,0,0,1,222.9,142.12Z"/>',messages:'<path d="M224,48H32a8,8,0,0,0-8,8V192a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A8,8,0,0,0,224,48ZM203.43,64,128,133.15,52.57,64ZM216,192H40V74.19l82.59,75.71a8,8,0,0,0,10.82,0L216,74.19V192Z"/>',admincp:'<path d="M80.57,117A8,8,0,0,1,91,112.57l29,11.61V96a8,8,0,0,1,16,0v28.18l29-11.61A8,8,0,1,1,171,127.43l-30.31,12.12L158.4,163.2a8,8,0,1,1-12.8,9.6L128,149.33,110.4,172.8a8,8,0,1,1-12.8-9.6l17.74-23.65L85,127.43A8,8,0,0,1,80.57,117ZM224,56v56c0,52.72-25.52,84.67-46.93,102.19-23.06,18.86-46,25.27-47,25.53a8,8,0,0,1-4.2,0c-1-.26-23.91-6.67-47-25.53C57.52,196.67,32,164.72,32,112V56A16,16,0,0,1,48,40H208A16,16,0,0,1,224,56Zm-16,0L48,56l0,56c0,37.3,13.82,67.51,41.07,89.81A128.25,128.25,0,0,0,128,223.62a129.3,129.3,0,0,0,39.41-22.2C194.34,179.16,208,149.07,208,112Z"/>',modcp:'<path d="M208,40H48A16,16,0,0,0,32,56v56c0,52.72,25.52,84.67,46.93,102.19,23.06,18.86,46,25.26,47,25.53a8,8,0,0,0,4.2,0c1-.27,23.91-6.67,47-25.53C198.48,196.67,224,164.72,224,112V56A16,16,0,0,0,208,40Zm0,72c0,37.07-13.66,67.16-40.6,89.42A129.3,129.3,0,0,1,128,223.62a128.25,128.25,0,0,1-38.92-21.81C61.82,179.51,48,149.3,48,112l0-56,160,0ZM82.34,141.66a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32l-56,56a8,8,0,0,1-11.32,0Z"/>',switcher:'<path d="M213.66,181.66l-32,32a8,8,0,0,1-11.32-11.32L188.69,184H48a8,8,0,0,1,0-16H188.69l-18.35-18.34a8,8,0,0,1,11.32-11.32l32,32A8,8,0,0,1,213.66,181.66Zm-139.32-64a8,8,0,0,0,11.32-11.32L67.31,88H208a8,8,0,0,0,0-16H67.31L85.66,53.66A8,8,0,0,0,74.34,42.34l-32,32a8,8,0,0,0,0,11.32Z"/>',logout:'<path d="M120,216a8,8,0,0,1-8,8H48a8,8,0,0,1-8-8V40a8,8,0,0,1,8-8h64a8,8,0,0,1,0,16H56V208h56A8,8,0,0,1,120,216Zm109.66-93.66-40-40a8,8,0,0,0-11.32,11.32L204.69,120H112a8,8,0,0,0,0,16h92.69l-26.35,26.34a8,8,0,0,0,11.32,11.32l40-40A8,8,0,0,0,229.66,122.34Z"/>',login:'<path d="M141.66,133.66l-40,40a8,8,0,0,1-11.32-11.32L116.69,136H24a8,8,0,0,1,0-16h92.69L90.34,93.66a8,8,0,0,1,11.32-11.32l40,40A8,8,0,0,1,141.66,133.66ZM200,32H136a8,8,0,0,0,0,16h56V208H136a8,8,0,0,0,0,16h64a8,8,0,0,0,8-8V40A8,8,0,0,0,200,32Z"/>',register:'<path d="M256,136a8,8,0,0,1-8,8H232v16a8,8,0,0,1-16,0V144H200a8,8,0,0,1,0-16h16V112a8,8,0,0,1,16,0v16h16A8,8,0,0,1,256,136Zm-57.87,58.85a8,8,0,0,1-12.26,10.3C165.75,181.19,138.09,168,108,168s-57.75,13.19-77.87,37.15a8,8,0,0,1-12.25-10.3c14.94-17.78,33.52-30.41,54.17-37.17a68,68,0,1,1,71.9,0C164.6,164.44,183.18,177.07,198.13,194.85ZM108,152a52,52,0,1,0-52-52A52.06,52.06,0,0,0,108,152Z"/>',link:'<path d="M165.66,90.34a8,8,0,0,1,0,11.32l-64,64a8,8,0,0,1-11.32-11.32l64-64A8,8,0,0,1,165.66,90.34ZM215.6,40.4a56,56,0,0,0-79.2,0L106.34,70.45a8,8,0,0,0,11.32,11.32l30.06-30a40,40,0,0,1,56.57,56.56l-30.07,30.06a8,8,0,0,0,11.31,11.32L215.6,119.6a56,56,0,0,0,0-79.2ZM138.34,174.22l-30.06,30.06a40,40,0,1,1-56.56-56.57l30.05-30.05a8,8,0,0,0-11.32-11.32L40.4,136.4a56,56,0,0,0,79.2,79.2l30.06-30.07a8,8,0,0,0-11.32-11.31Z"/>'};function Oc(e,t){return!Tc[t]||!/^\s*<a[\s>]/.test(e)?e:e.replace(/<a\b/,`<a data-mw-icon="${t}"`).replace(/<span (class="[^"]*\bnm-)/g,"<span data-mw-badge $1")}function Vm(e){return e.replace(/ data-mw-icon="[\w-]+"/g,"").replace(/<span data-mw-badge /g,"<span ")}var Y2=e=>`url("data:image/svg+xml,${`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 256 256'>${e.replace(/"/g,"'")}</svg>`.replace(/%/g,"%25").replace(/</g,"%3C").replace(/>/g,"%3E").replace(/#/g,"%23")}")`,J2={round:"999px",soft:"8px",square:"0"};function Wm(e){if(!e)return[];let t=e.show==="icons",n=e.size?`${e.size}px`:t?"20px":"1.15em",o=[];o.push(`[data-mw-icon] {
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
}`);for(let[s,r]of Object.entries(Tc))o.push(`[data-mw-icon="${s}"] {
  --mw-ic: ${Y2(r)};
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
  border-radius: ${J2[e.tile]} !important;
  text-decoration: none;
  box-sizing: border-box;
}`,`[data-mw-icon]:hover,
[data-mw-icon]:focus-visible {
  background: color-mix(in srgb, var(--color-primary) 26%, transparent) !important;
}`)}return o}function _o(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Rc(e,t){let n=e.fields[t];return n?`<!-- |field_${n}| -->`:null}function Um(e,t){let n=t.slice(4);if(!(n in e))throw new Error(`Missing renderer value {{${t}}}`);return e[n]}function Gm(e,t,n){if(n.includes("|"))return n.split("|").some(o=>Gm(e,t,o));if(n.startsWith("raw:"))return Um(t,n).trim()!=="";if(n.startsWith("field:"))return Rc(e,n.slice(6))!==null;if(n==="board.tagline")return e.board.tagline.trim()!=="";if(n==="board.name")return!0;if(n.startsWith("image:")){let o=n.slice(6);if(o!=="header"&&o!=="background")throw new Error(`Unknown image {{#if ${n}}}`);return!!e.images[o]}throw new Error(`Unknown condition {{#if ${n}}}`)}function Po(e,t,n={}){let o=/\{\{#(if|unless) ([\w:.|-]+)\}\}((?:(?!\{\{#(?:if|unless) )[\s\S])*?)\{\{\/\1\}\}/g,s=e;for(let r="";r!==s;)r=s,s=s.replace(o,(i,a,l,c)=>Gm(t,n,l)!==(a==="if")?"":a==="if"&&l.split("|").every(p=>p.startsWith("field:"))?c.replace(/^(\s*<[a-zA-Z][\w-]*)(?=[\s>])(?![^>]*data-mw-empty)/,"$1 data-mw-empty-group"):c);if(s=s.replace(/\{\{([\w:.-]+)\}\}/g,(r,i)=>{if(i.startsWith("raw:"))return Um(n,i);if(i==="board.name")return _o(t.board.name);if(i==="board.tagline")return _o(t.board.tagline);if(i.startsWith("field:")){let a=Rc(t,i.slice(6));return a?`<span class="mw-fv" data-mw-empty>${a}</span>`:""}if(i.startsWith("fieldlink:")){let a=Rc(t,i.slice(10));return a?`<span class="mw-link-src" data-mw-empty hidden>${a}</span>`:""}throw new Error(`Unknown placeholder {{${i}}}`)}),/\{\{[#/]?[\w:.-]/.test(s))throw new Error("Unclosed or malformed placeholder left in template");return s}function qm(e){return new Set(Object.keys(e.tokens.elements??{}))}var _c=e=>`[data-mw-el="${e}"]`;function ri(e,t){return typeof e=="string"?Cn[e].css:e[t]}var Q2={soft:"0 1px 3px rgba(0, 0, 0, 0.35)",glow:"0 0 8px color-mix(in srgb, var(--color-primary) 70%, transparent)",offset:"2px 2px 0 var(--color-primary)",lift:"0 3px 0 rgba(0, 0, 0, 0.2), 0 6px 12px rgba(0, 0, 0, 0.2)"},eb={soft:"drop-shadow(0 1px 2px rgba(0, 0, 0, 0.35))",glow:"drop-shadow(0 0 6px color-mix(in srgb, var(--color-primary) 70%, transparent))",offset:"drop-shadow(2px 2px 0 var(--color-primary))",lift:"drop-shadow(0 3px 0 rgba(0, 0, 0, 0.2)) drop-shadow(0 6px 8px rgba(0, 0, 0, 0.2))"},tb={none:["text-transform","none"],upper:["text-transform","uppercase"],lower:["text-transform","lowercase"],title:["text-transform","capitalize"],small:["font-variant","small-caps"]},At=e=>`${Math.round(e*100)/100}px`,nb=e=>/^[\w-]+$/.test(e)?e:`'${e.replace(/'/g,"")}'`;function ob(e){let t=[];if(e.hide&&t.push("display: none"),e.font&&t.push(`font-family: ${nb(e.font)}, var(--font-body)`),e.size!==void 0&&t.push(`font-size: ${At(e.size)}`),e.weight!==void 0&&t.push(`font-weight: ${e.weight}`),e.italic!==void 0&&t.push(`font-style: ${e.italic?"italic":"normal"}`),e.underline!==void 0&&t.push(`text-decoration-line: ${e.underline?"underline":"none"}`),e.case){let[o,s]=tb[e.case];t.push(`${o}: ${s}`),e.case==="small"&&t.push("text-transform: none")}e.spacing!==void 0&&t.push(`letter-spacing: ${At(e.spacing)}`),e.lineHeight!==void 0&&t.push(`line-height: ${e.lineHeight}`),e.align&&t.push(`text-align: ${e.align}`),t.push(...Xm("padding",e.padding,Zm)),t.push(...Xm("margin",e.margin,Zm)),t.push(...rb(e.corners)),e.shadows&&!Ym(e.shadows)&&t.push(`box-shadow: ${Jm(e.shadows,"light")}`),e.opacity!==void 0&&t.push(`opacity: ${e.opacity}`);let n=lb(e.effects);return e.textShadow&&e.textGradient?n.unshift(eb[e.textShadow]):e.textShadow&&t.push(`text-shadow: ${Q2[e.textShadow]}`),n.length&&t.push(`filter: ${n.join(" ")}`),e.effects?.backdropBlur&&t.push(`backdrop-filter: blur(${At(e.effects.backdropBlur)})`,`-webkit-backdrop-filter: blur(${At(e.effects.backdropBlur)})`),e.effects?.rotate&&t.push(`rotate: ${e.effects.rotate}deg`),t.push(...ab(e.box)),e.ratio&&e.ratio!=="free"&&t.push(`aspect-ratio: ${ub[e.ratio]}`,"height: auto","overflow: hidden","object-fit: cover"),e.ratio==="free"&&t.push("aspect-ratio: auto","height: auto"),e.ratio==="circle"?t.push("border-radius: 50%"):e.ratio&&!e.corners&&t.push("border-radius: 0"),e.focus&&t.push(`object-position: ${e.focus}`,`background-position: ${e.focus}`),t.push(...gb(e)),t}var Zm=[["all",""],["l","-left"],["r","-right"],["t","-top"],["b","-bottom"]];function Xm(e,t,n){return t?n.flatMap(([o,s])=>t[o]!==void 0?[`${e}${s}: ${At(t[o])}`]:[]):[]}var sb=[["all","border-radius"],["tl","border-top-left-radius"],["tr","border-top-right-radius"],["br","border-bottom-right-radius"],["bl","border-bottom-left-radius"]];function rb(e){return e?sb.flatMap(([t,n])=>e[t]!==void 0?[`${n}: ${At(e[t])}`]:[]):[]}var ib=["all","top","right","bottom","left"];function ab(e){if(!e)return[];let t=[];return e.w==="auto"?t.push("width: auto"):e.w&&"px"in e.w?t.push(`width: ${At(e.w.px)}`,e.maxW===void 0?"max-width: 100%":`max-width: min(${At(e.maxW)}, 100%)`):e.w&&t.push(`width: ${e.w.pct}%`),e.maxW!==void 0&&!(e.w&&e.w!=="auto"&&"px"in e.w)&&t.push(`max-width: min(${At(e.maxW)}, 100%)`),e.h==="auto"?t.push("height: auto"):e.h&&t.push(`height: ${At(e.h.px)}`),e.minH!==void 0&&t.push(`min-height: ${At(e.minH)}`),t}function lb(e){if(!e)return[];let t=[];e.blur&&t.push(`blur(${At(e.blur)})`);for(let n of["brightness","contrast","saturate","grayscale","sepia"])e[n]!==void 0&&t.push(`${n}(${e[n]}%)`);return t}var Aa=e=>{let t=Math.round(e*100)/100;return t===0?"0":`${t}px`},Ym=e=>e.some(t=>typeof t.color!="string"&&t.color.light.toLowerCase()!==t.color.dark.toLowerCase());function cb(e,t,n){let o=Math.round(t*100);if(typeof e=="string")return e==="transparent"?"transparent":`color-mix(in srgb, ${Cn[e].css} ${o}%, transparent)`;let s=e[n].replace("#",""),r=s.length===3?[...s].map(c=>c+c).join(""):s.slice(0,6),[i,a,l]=[0,2,4].map(c=>parseInt(r.slice(c,c+2),16));return`rgba(${i}, ${a}, ${l}, ${Math.round(t*100)/100})`}function Jm(e,t){return e.length?e.map(n=>{let o=n.angle*Math.PI/180,s=[Aa(Math.cos(o)*n.distance),Aa(Math.sin(o)*n.distance),Aa(n.blur)];return n.spread&&s.push(Aa(n.spread)),`${n.inset?"inset ":""}${s.join(" ")} ${cb(n.color,n.strength,t)}`}).join(", "):"none"}var db={none:"no-repeat",both:"repeat",x:"repeat-x",y:"repeat-y"},pb=e=>`url("${e.replace(/[\\"]/g,t=>`\\${t}`).replace(/[\n\r]/g,"")}")`,ub={square:"1 / 1",portrait:"3 / 4",tall:"2 / 3",landscape:"4 / 3",wide:"16 / 9",banner:"3 / 1",circle:"1 / 1"};function hb(e){let t=[];return e.ratio&&e.ratio!=="free"?t.push("width: 100%","height: 100%","max-width: none","object-fit: cover"):(e.ratio==="free"||e.box?.w!==void 0&&e.box.w!=="auto")&&t.push("width: 100%","height: auto","max-width: none"),e.ratio&&t.push("border-radius: inherit"),e.focus&&t.push(`object-position: ${e.focus}`),t}function Pc(e,t,n){let o=[];e.color&&o.push(`color: ${ri(e.color,t)}`);let s=n??fs,r=e.fill?.color?ri(e.fill.color,t):void 0,i=[];if(e.textGradient&&i.push({image:s(e.textGradient),size:"auto",clip:"text"}),e.texture)for(let[a,l]of mb(e.texture,t))i.push({image:a,size:l,clip:"padding-box"});for(let a of e.fill?.layers??[]){if(a.kind==="gradient"){i.push({image:s(a.gradient),size:"auto",clip:"padding-box"});continue}if(a.strength!==void 0&&a.strength<1){let c=`color-mix(in srgb, ${r??Cn.surface.css} ${Math.round((1-a.strength)*100)}%, transparent)`;i.push({image:`linear-gradient(${c}, ${c})`,size:"auto",clip:"padding-box"})}let l=typeof a.size=="string"?a.size:`${a.size.pct}%`;i.push({image:pb(a.url),size:l,clip:"padding-box",position:`${a.x}% ${a.y}%`,repeat:db[a.repeat],attach:a.fixed?"fixed":"scroll"})}if(!i.length)r&&o.push(`background: ${r}`);else if(i[i.length-1].clip==="text"&&i.push({image:"linear-gradient(transparent, transparent)",size:"auto",clip:"padding-box"}),r&&o.push(`background-color: ${r}`),o.push(`background-image: ${i.map(a=>a.image).join(", ")}`),o.push(`background-size: ${i.map(a=>a.size).join(", ")}`),i.some(a=>a.position)?(o.push(`background-repeat: ${i.map(a=>a.repeat??"repeat").join(", ")}`,`background-position: ${i.map(a=>a.position??"0 0").join(", ")}`),i.some(a=>a.attach==="fixed")&&o.push(`background-attachment: ${i.map(a=>a.attach??"scroll").join(", ")}`)):o.push("background-repeat: repeat","background-position: 0 0"),e.textGradient){let a=i.map(l=>l.clip).join(", ");o.push(`-webkit-background-clip: ${a}`,`background-clip: ${a}`),o.push("-webkit-text-fill-color: transparent","color: transparent")}e.stroke&&o.push(`-webkit-text-stroke: ${At(e.stroke.width*2)} ${ri(e.stroke.color,t)}`,"paint-order: stroke fill");for(let a of ib){let l=e.borders?.[a];l&&o.push(`${a==="all"?"border":`border-${a}`}: ${At(l.width)} ${l.style} ${ri(l.color,t)}`)}return e.outline&&o.push(`outline: ${At(e.outline.width)} ${e.outline.style} ${ri(e.outline.color,t)}`,`outline-offset: ${At(e.outline.offset)}`),e.shadows&&Ym(e.shadows)&&o.push(`box-shadow: ${Jm(e.shadows,t)}`),o}function mb(e,t){let n=`color-mix(in srgb, var(--color-text) ${Math.round(e.strength*100)}%, transparent)`;switch(e.kind){case"dots":return[[`radial-gradient(${n} 1px, transparent 1.6px)`,"10px 10px"]];case"lines":return[[`repeating-linear-gradient(45deg, ${n} 0 1px, transparent 1px 6px)`,"auto"]];case"stripes":return[[`repeating-linear-gradient(-45deg, ${n} 0 10px, transparent 10px 20px)`,"auto"]];case"grid":return[[`linear-gradient(${n} 1px, transparent 1px)`,"16px 16px"],[`linear-gradient(90deg, ${n} 1px, transparent 1px)`,"16px 16px"]];case"crosshatch":return[[`repeating-linear-gradient(45deg, ${n} 0 1px, transparent 1px 7px)`,"auto"],[`repeating-linear-gradient(-45deg, ${n} 0 1px, transparent 1px 7px)`,"auto"]];case"grain":{let o=t==="dark"?1:0,s=Math.round(e.strength*2*100)/100,r=`<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 ${o} 0 0 0 0 ${o} 0 0 0 0 ${o} ${s} 0 0 0 0'/></filter><rect width='100%' height='100%' filter='url(#n)'/></svg>`;return[[Qm(r),"160px 160px"]]}}}var Qm=e=>`url("data:image/svg+xml,${e.replace(/%/g,"%25").replace(/</g,"%3C").replace(/>/g,"%3E").replace(/#/g,"%23")}")`,fb={wave:"M0 0H40V10C35 0 25 0 20 10S5 20 0 10Z",scallop:"M0 0H40V6A10 10 0 0 1 20 6A10 10 0 0 1 0 6Z",zigzag:"M0 0H40V8L30 20L20 8L10 20L0 8Z",torn:"M0 0H40V12L37 15L33 11L29 17L25 12L21 16L17 10L13 14L9 11L5 16L0 12Z",steps:"M0 0H40V8H30V18H20V8H10V18H0Z",drip:"M0 0H40V6H35C35 6 35 17 32 17S29 6 29 6H17C17 6 17 12 15 12S13 6 13 6H0Z"};function Km(e,t){let n=`<path d='${fb[e]}'/>`;return Qm(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 20' preserveAspectRatio='none'>${t?`<g transform='matrix(1 0 0 -1 0 20)'>${n}</g>`:n}</svg>`)}function gb(e){let t=e.edge;if(!t)return[];let n=t.size,o=`${n*2}px ${n}px`,s=`${Km(t.shape,!0)} top center / ${o} repeat-x`,r=`${Km(t.shape,!1)} bottom center / ${o} repeat-x`,i=(p,d)=>`linear-gradient(#000 0 0) ${p} / 100% calc(100% - ${d}px) no-repeat`,a=t.side==="bottom"?[r,i("top",n-1)]:t.side==="top"?[s,i("bottom",n-1)]:[s,r,i("center",2*n-2)],l=[`-webkit-mask: ${a.join(", ")}`,`mask: ${a.join(", ")}`],c=p=>(e.padding?.[p]??e.padding?.all??6)+n;return t.side!=="top"&&l.push(`padding-bottom: ${At(c("b"))}`),t.side!=="bottom"&&l.push(`padding-top: ${At(c("t"))}`),l}var Ic=(e,t)=>t.length?`${e} {
${t.map(n=>`  ${n} !important;`).join(`
`)}
}`:"";function ef(e){let t=[],n=e.tokens.themes,o=n.defaultTheme,s=o==="light"?"dark":"light";for(let[r,i]of Object.entries(e.tokens.elements??{}))if(t.push(Ic(_c(r),[...ob(i),...Pc(i,o)])),t.push(Ic(`${_c(r)} img`,hb(i))),n[s]){let a=Pc(i,o).join(),l=Pc(i,s);l.join()!==a&&t.push(Ic(`:root[data-theme="${s}"] ${_c(r)}`,l))}return t.filter(Boolean)}function Ma(e){return/^[\w-]+$/.test(e)?e:`'${e.replace(/'/g,"")}'`}function Oa(e){return`${Math.round(e*1e3)/10}%`}function gs(e){let t=e.tokens.backdrop?.kind;return t==="gradient"&&e.tokens.backdrop?.gradient?"gradient":t==="plain"?"plain":e.images.background?"photo":"plain"}function on(e){return(e.stops?.length?[...e.stops]:[{color:e.from,at:0},{color:e.to,at:100}]).sort((n,o)=>n.at-o.at)}function fs(e,t=1){let n=r=>t>=1?r:`color-mix(in srgb, ${r} ${Oa(t)}, transparent)`,o=on(e).map(r=>`${n(r.color)} ${Math.round(r.at*10)/10}%`).join(", "),s=`at ${e.x??50}% ${e.y??50}%`;return e.shape==="radial"?`radial-gradient(circle ${s}, ${o})`:e.shape==="conic"?`conic-gradient(from ${e.angle}deg ${s}, ${o})`:`linear-gradient(${e.angle}deg, ${o})`}function bb(e){let t=[];for(let[n,o]of Object.entries(e)){let s=o.blur??(o.fill==="blur"||o.fill==="field"?24:0),r=s?`blur(${xt(s)}) saturate(1.1) var(--bg-filter)`:"none",i=o.fill==="image"&&o.image?`background: url("${o.image}") center / cover no-repeat;`:o.fill==="color"&&o.color?`background: ${o.color};`:o.fill==="gradient"&&o.gradient?`background: ${fs(o.gradient)};`:o.fill==="group"?"background: currentColor;":"";if(n==="header"){i&&t.push(`#logo .mw-box-header {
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
}`))}return t}function wb(e){if(e.gradient)return fs(e.gradient,e.strength);let t=`color-mix(in srgb, ${e.color} ${Oa(e.strength)}, transparent)`;return`linear-gradient(${t}, ${t})`}function Ta(e,t,n,o,s){return[...o?[`--bg-image: ${fs(o)};`,"--bg-filter: none;"]:[`--bg-filter: brightness(${t.brightness}) saturate(${t.saturation});`],...s&&!o?[`--bg-image: ${wb(s.layer)}, url("${s.photo}");`]:[],`--color-bg: ${e.background};`,`--color-white: ${e.surface};`,`--color-accent: ${e.surfaceAlt};`,`--color-primary: ${e.accent};`,`--color-on-primary: ${e.onAccent};`,`--color-secondary: ${e.link};`,`--color-text: ${e.text};`,`--color-text-light: ${e.textMuted};`,`--color-link: ${e.link};`,`--color-link-hover: ${e.accent};`,`--color-border: ${e.border};`,`--color-border-dark: ${e.borderStrong??`color-mix(in srgb, ${e.border} 70%, ${e.text})`};`,`--color-card-bg: color-mix(in srgb, ${e.card??e.surfaceAlt} ${Oa(n.card)}, transparent);`,`--color-card-bg-alt: color-mix(in srgb, ${e.panel??e.surface} ${Oa(n.panel)}, transparent);`]}var vb={compact:.75,cozy:1,spacious:1.3},yb={none:0,soft:.08,strong:.25};function xt(e){return`${Math.round(e*100)/100}px`}function nf(e){let t=e.tokens,n=t.typography,o=vb[t.shape.density],s=yb[t.shape.shadow],r=[`--font-decorative: ${Ma(n.headingFont)}, serif;`,`--font-display: ${Ma(n.labelFont??n.bodyFont)}, sans-serif;`,`--font-body: ${Ma(n.bodyFont)}, sans-serif;`,`--font-size-base: ${xt(n.baseSizePx)};`,`--font-size-small: ${xt(n.baseSizePx/n.scaleRatio)};`,`--font-size-medium: ${xt(n.baseSizePx)};`,`--font-size-large: ${xt(n.baseSizePx*n.scaleRatio)};`,"--font-shadow-small: none;",`--spacing-xs: ${xt(4*o)};`,`--spacing-sm: ${xt(8*o)};`,`--spacing-md: ${xt(16*o)};`,`--spacing-lg: ${xt(24*o)};`,`--spacing-xl: ${xt(36*o)};`,"--avatar-userbar: 75px;","--avatar-miniprofile: 200px;","--avatar-topic: 36px;",`--width-wrapper: ${$l[t.shape.pageWidth??"boxed"][0]};`,`--width-inner: ${$l[t.shape.pageWidth??"boxed"][1]};`,`--radius-sm: ${xt(t.shape.radiusPx)};`,`--radius-md: ${xt(t.shape.radiusPx*1.25)};`,"--radius-lg: 999px;",`--border-width: ${xt(t.shape.borderWidthPx)};`,"--transition-speed: 0.2s;",`--color-shadow: rgba(0, 0, 0, ${s});`,`--shadow-small: 0 2px 8px rgba(0, 0, 0, ${s});`,`--shadow-medium: -1px 3px 8px rgba(0, 0, 0, ${s*2});`,`--shadow-large: 5px 6px 8px rgba(0, 0, 0, ${s*2});`,`--bg-image: ${e.images.background&&gs(e)==="photo"?`url("${e.images.background}")`:"none"};`,`--header-image: ${e.images.header?`url("${e.images.header}")`:"none"};`],i=t.themes,a=i[i.defaultTheme],l=[],c=[],p=t.backgroundDim,d=g=>gs(e)==="gradient"?t.backdrop.gradient[g]:void 0,u=g=>{let w=t.backdrop?.overlay?.[g];return w&&e.images.background&&gs(e)==="photo"&&w.strength>0?{photo:e.images.background,layer:w}:void 0};l.push(`:root {
  ${[...r,...Ta(a,p[i.defaultTheme],t.panelOpacity[i.defaultTheme],d(i.defaultTheme),u(i.defaultTheme))].join(`
  `)}
}`);for(let g of["light","dark"]){let w=i[g];w&&l.push(`:root[data-theme="${g}"] {
  ${Ta(w,p[g],t.panelOpacity[g],d(g),u(g)).join(`
  `)}
}`)}if((i.extra??[]).forEach((g,w)=>{l.push(`:root[data-mw-theme="x${w+1}"] {
  ${Ta(g.colors,p[g.base],t.panelOpacity[g.base],d(g.base),u(g.base)).join(`
  `)}
}`)}),i.light&&i.dark)for(let g of["light","dark"]){let w=i[g];l.push(`@media (prefers-color-scheme: ${g}) {
  :root:has(#redirect-screen) {
    ${Ta(w,p[g],t.panelOpacity[g],d(g),u(g)).join(`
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
}`)}l.push(...bb(t.covers??{})),l.push(...Wm(t.menuIcons)),c.push(...ef(e));let f={topLeft:"top-left",topRight:"top-right",bottomRight:"bottom-right",bottomLeft:"bottom-left"};for(let[g,w]of Object.entries(t.shape.corners??{})){let y=Ci.filter(k=>w[k]!==void 0);if(!y.length)continue;let b=y.map(k=>`  border-${f[k]}-radius: ${xt(w[k])} !important;`).join(`
`),v=g==="header"||g==="navigation"?"":`
  overflow: clip;`;l.push(`.mw-box-${g} {
${b}${v}
}`)}for(let[g,w]of Object.entries(t.avatars??{})){let y=kb(w);y.length&&l.push(`.mw-av-${g} img:not([aria-hidden="true"] img) {
${y.map(b=>`  ${b} !important;`).join(`
`)}
}`)}for(let[g,w]of Object.entries(t.typography.spotFonts??{})){let y=Jd[g];y&&l.push(`${y} {
  font-family: ${Ma(w)}, var(--font-body) !important;
}`)}l.push(...c);let m=t.typography.copyrightSize;return m&&m!=="jcink"&&l.push(`.copyright {
  font-size: ${ip[m]}px;
  line-height: 1.4;
}`),t.extras.fontSizeToggle&&(tf.forEach((g,w)=>{l.push(`:root[data-mw-size="${w+1}"] {
  font-size: ${g*100}%;
  --font-size-base: ${xt(n.baseSizePx*g)};
  --font-size-small: ${xt(n.baseSizePx/n.scaleRatio*g)};
  --font-size-medium: ${xt(n.baseSizePx*g)};
  --font-size-large: ${xt(n.baseSizePx*n.scaleRatio*g)};
}`)}),l.push(`@media (max-width: 768px), (max-device-width: 768px) {
  :root[data-mw-size] {
    font-size: 100%;
  }
${tf.map((g,w)=>`  :root[data-mw-size="${w+1}"] body {
    font-size: ${xt(14*g)};
  }`).join(`
`)}
}`),l.push(`.mw-size-btn:not(:last-child) {
  margin-inline-end: 6px;
}`)),l.join(`

`)+`
`}var tf=[1.125,1.25];function of(e){let t=e.tokens.typography;return`https://fonts.googleapis.com/css2?${[...new Set([t.headingFont,t.bodyFont,t.labelFont,...Object.values(t.spotFonts??{}),...Object.values(e.tokens.elements??{}).map(s=>s.font)].filter(s=>!!s))].map(s=>`family=${encodeURIComponent(s).replace(/%20/g,"+")}`).join("&")}&display=swap`}var xb={border:"--color-border-dark",accent:"--color-accent",link:"--color-link",text:"--color-text"};function kb(e){let t=[],n=`var(${xb[e.frameColor??"border"]})`;return e.shape==="square"&&t.push("border-radius: 0"),e.shape==="rounded"&&t.push("border-radius: 14px"),e.shape==="arch"&&t.push("border-radius: 999px 999px 0 0"),e.shape==="circle"&&t.push("border-radius: 50%","aspect-ratio: 1 / 1","height: auto","object-fit: cover"),(e.shape==="arch"||e.focus)&&t.push("object-fit: cover"),e.focus&&t.push(`object-position: center ${e.focus}`),e.frame==="none"&&t.push("border: 0","outline: 0"),e.frame==="thin"&&t.push(`border: 2px solid ${n}`,"outline: 0"),e.frame==="thick"&&t.push(`border: 5px solid ${n}`,"outline: 0"),e.frame==="double"&&t.push(`border: 6px double ${n}`,"outline: 0"),e.frame==="floating"&&t.push("border: 0",`outline: 2px solid ${n}`,"outline-offset: 4px"),e.frameColor&&!e.frame&&t.push(`border-color: ${n}`,`outline-color: ${n}`),e.frame&&e.frame!=="none"&&t.push("box-sizing: border-box"),[...new Set(t)]}var Sb=new Set(["area","base","br","col","embed","hr","img","input","link","meta","param","source","track","wbr"]),zc=new Set(["script","style","textarea","title"]),Cb=new Set(["script","style","textarea","title","br","wbr","html","head","body","meta","link","base","template","noscript","option","source","track","param"]),Eb=e=>/\bid=["']pid_/.test(e)||/^<a\s+name=['"]entry/.test(e);function bs(e,t,n){let o=e.indexOf(n,t);return o<0?e.length:o+n.length}function $b(e,t){let n=t+1;for(;n<e.length;){let o=e[n];if(e.startsWith("<!--",n))n=bs(e,n+4,"-->");else if(e.startsWith("{{",n))n=bs(e,n+2,"}}");else if(o==='"'||o==="'"){let s=n+1;for(;s<e.length&&e[s]!==o;)s=e.startsWith("<!--",s)?bs(e,s+4,"-->"):s+1;n=s+1}else{if(o===">")return n;n++}}return e.length-1}function Lb(e,t){let n=[],o=new Map,s=[],r=[0],i=[],a="",l=p=>{a&&(n.push({k:"text",s:a}),s.push(i.map(d=>d.tok)),a=""),s.push(i.map(d=>d.tok)),n.push(p)},c=0;for(;c<e.length;){if(e.startsWith("<!--",c)){let C=bs(e,c+4,"-->");a+=e.slice(c,C),c=C;continue}if(e.startsWith("<%",c)){let C=bs(e,c+2,"%>");l({k:"raw",s:e.slice(c,C)}),c=C;continue}if(e.startsWith("{{",c)){let C=bs(e,c+2,"}}"),A=e.slice(c,C),L=/^\{\{slot:([\w-]+)\}\}$/.exec(A),V=/^\{\{#(if|unless) /.exec(A),U=/^\{\{\/(if|unless)\}\}$/.exec(A);L?l({k:"slot",name:L[1]}):V?l({k:"ifo",s:A,kind:V[1]}):U?l({k:"ifc",s:A,kind:U[1]}):a+=A,c=C;continue}if(e[c]!=="<"){a+=e[c],c++;continue}let p=/^<\/([a-zA-Z][\w:-]*)\s*>/.exec(e.slice(c,c+80));if(p){let C=p[1].toLowerCase(),A=i.map(L=>L.tag).lastIndexOf(C);A>=0?(l({k:"close",s:p[0],tag:C}),o.set(i[A].tok,n.length-1),i.length=A,r.length=A+1):a+=p[0],c+=p[0].length;continue}let d=/^<([a-zA-Z][\w:-]*)/.exec(e.slice(c,c+80));if(!d){a+=e[c],c++;continue}let u=d[1].toLowerCase(),h=$b(e,c),f=e.slice(c,h+1),m=Sb.has(u)||/\/\s*>$/.test(f),g=i[i.length-1],w=i.length,y=r[w];r[w]=y+1;let b=g?`${g.path}.${y}`:String(y),v=(g?.locked??!1)||Eb(f),k=!v&&!Cb.has(u)&&!u.startsWith("mw-")&&!(g&&g.tag==="svg")?`${t}@${b}`:null;if(c=h+1,zc.has(u)||u==="svg"){let C=u==="svg"?"</svg>":`</${u}`,A=e.indexOf(C,c),L=A<0?e.length:A,V=A<0?e.length:u==="svg"?A+6:bs(e,A,">");l({k:"open",s:f,tag:u,self:!1,inner:e.slice(c,L),close:e.slice(L,V),addr:k,jcink:v}),zc.has(u)&&(r.length=w+1),c=V;continue}l({k:"open",s:f,tag:u,self:m,addr:k,jcink:v}),m||(i.push({tag:u,path:b,locked:v,tok:n.length-1}),r.length=w+2,r[w+1]=0)}return l({k:"text",s:""}),{toks:n,closes:o,elStack:s}}var Ab=(e,t)=>e.length===t.length&&e.every((n,o)=>n===t[o]);function Mb(e){return e.replace(/<!--(?!\s*\|)[\s\S]*?-->/g,"").trim()!==""}function sf(e){return e.some(t=>t.t==="text"&&Mb(t.raw)||t.t==="if"&&sf(t.kids))}function mo(e,t){let{toks:n,closes:o,elStack:s}=Lb(e,t),r=new Set,i=new Set,a=[];n.forEach((h,f)=>{if(h.k==="ifo")a.push({tok:f,kind:h.kind});else if(h.k==="ifc"){let m=a.map(b=>b.kind).lastIndexOf(h.kind);if(m<0)return;let g=a[m].tok;a.length=m;let w=s[g],y=s[f];if(Ab(w,y))r.add(g),r.add(f);else for(let b of[...w.filter(v=>!y.includes(v)),...y.filter(v=>!w.includes(v))])i.add(b)}});let l=[],c=[],p=()=>c.length?c[c.length-1].node.kids:l,d=h=>{if(!h)return;let f=p(),m=f[f.length-1];m?.t==="text"?m.raw+=h:f.push({t:"text",raw:h})},u=[];n.forEach((h,f)=>{switch(h.k){case"text":d(h.s);break;case"raw":p().push({t:"raw",raw:h.s});break;case"slot":p().push({t:"slot",name:h.name});break;case"ifo":if(!r.has(f))d(h.s);else{let m={t:"if",open:h.s,close:"",kids:[]};p().push(m),c.push({node:m,tok:f})}break;case"ifc":if(!r.has(f))d(h.s);else{for(;c.length&&c[c.length-1].node.t!=="if";)c.pop();let m=c.pop();m.node.close=h.s}break;case"open":{let m={t:"el",tag:h.tag,open:h.s,close:"",kids:[],addr:h.addr,locked:h.jcink?"jcink":null};p().push(m),u.push({node:m,tok:f}),h.inner!==void 0?(h.inner&&m.kids.push({t:"raw",raw:h.inner}),m.close=h.close??"",zc.has(h.tag)&&!m.locked&&(m.locked="script")):h.self||c.push({node:m,tok:f});break}case"close":{let m=c.pop();for(;m&&!(m.node.t==="el"&&o.get(m.tok)===f);)m=c.pop();m&&(m.node.close=h.s);break}}});for(let{node:h,tok:f}of u)h.locked||(i.has(f)?h.locked="if-span":sf(h.kids)&&(h.locked="text-box"));return l}function Ft(e){let t="";for(let n of e)n.t==="text"||n.t==="raw"?t+=n.raw:n.t==="slot"?t+=`{{slot:${n.name}}}`:t+=n.open+Ft(n.kids)+n.close;return t}function ii(e,t,n,o={},s){let r=mo(e,t),i=r.findIndex(h=>h.t==="el"&&(!s||(ai(h.open)??"").split(/\s+/).includes(s)));if(i<0)throw new Error(`${t}: the wrapper has no outer element`);let a=r[i],l=new Map,c=[],p=[];for(let[h,f]of Object.entries(o)){if(f.tail){let m=Ra(a.kids,f.class,[]);if(!m)throw new Error(`${t}: no element of class ${f.class} for "${h}"`);p.push(Ft([m.el]));continue}for(;;){let m=Ra(a.kids,f.class,[]);if(!m||(f.after?c.push(Ft([m.el])):l.set(h,{html:Ft([m.el]),open:m.el.open,chain:m.chain}),!f.after))break}if(!f.after&&!l.has(h))throw new Error(`${t}: no element of class ${f.class} for "${h}"`)}let d=new Map;_a(a.kids,[],d);let u=[];cf(a.kids,u),u.push(...c);for(let h=0;h<4;h++)for(let f of n){let m=d.get(f.slot);if(!m||d.has(f.holds))continue;let g=new Map;_a(mo(f.html,`${t} block`),[],g);let w=g.get(f.holds);w&&d.set(f.holds,[...m,...w])}return{open:a.open,close:a.close,before:Ft(r.slice(0,i)),after:Ft(r.slice(i+1)),chains:d,kept:u,tail:p,openers:l,kids:a.kids}}function Qs(e,t){for(let n of e)if(n.t==="el"){if((ai(n.open)??"").split(/\s+/).includes(t))return n;let o=Qs(n.kids,t);if(o)return o}else if(n.t==="if"){let o=Qs(n.kids,t);if(o)return o}return null}function Ra(e,t,n){for(let o=0;o<e.length;o++){let s=e[o];if(s.t==="el"){if((ai(s.open)??"").split(/\s+/).includes(t))return e.splice(o,1),{el:s,chain:n};let r=Ra(s.kids,t,[...n,s]);if(r)return r}else if(s.t==="if"){let r=Ra(s.kids,t,n);if(r)return r}}return null}var lf=e=>e.some(t=>t.t==="slot"||(t.t==="el"||t.t==="if")&&lf(t.kids));function cf(e,t){for(let n of e)n.t==="el"&&(lf(n.kids)?cf(n.kids,t):/<%\s*[A-Z]|\{\{raw:core-/.test(Ft(n.kids))?t.push(Ft([n])):/\sname=(["'])entry/.test(n.open)&&t.push(Ft([n])))}function _a(e,t,n){for(let o of e)o.t==="slot"?n.set(o.name,t):o.t==="el"?_a(o.kids,[...t,o],n):o.t==="if"&&_a(o.kids,t,n)}var ai=e=>/\sclass=(["'])([\s\S]*?)\1/.exec(e)?.[2]?.trim()||void 0,Tb=new Set(["a","span","strong","em","b","i","small","label"]),Ob=/(?:^|\s)(?:m|g|acp|mcp)-(?:<!-- \|\w+\| -->|\d+)(?=\s|$)/g,Rb=e=>e?.replace(Ob," ").replace(/\s+/g," ").trim()||void 0;function rf(e,t){let n=t;for(let o=e.length-1;o>=0;o--){let s=Rb(ai(e[o].open));if(!s)continue;let r=Tb.has(e[o].tag)?"span":"div";n=`<${r} class="${s}" style="display:contents">${n}</${r}>`}return n}function af(e,t,n){let o=/<([a-zA-Z][\w-]*)((?:\s+[^>]*?)?)(\/?)>/.exec(e);if(!o)return e;let s=/\sstyle="([^"]*)"/.exec(o[2]),r=s?o[2].replace(s[0],""):o[2],i=s?`${n};${s[1]}`:n;return e.slice(0,o.index)+`<${o[1]} ${t} style="${i}"${r}${o[3]}>`+e.slice(o.index+o[0].length)}var _b=["welcome"],Pb=24,Ib=e=>Math.max(1,Math.min(Tp,Math.floor(e*xo/Pb)));function zb(e){let t=In(e),n=new Map,o=new Map;for(let r of e.pieces)xe(r)&&!r.hidden&&o.set(r.id,ko(e,r.id));let s=1;for(let r of t){if(n.has(r))continue;let i=o.get(r)?.filter(a=>t.includes(a))??[];if(i.length){n.set(r,{row:s,span:i.length});continue}n.set(r,{row:s,span:1}),s++}return n}function df(e,t,n,o){let s=e.open.replace(/^<([a-zA-Z][\w-]*)/,i=>`${i} data-mw-canvas-root`),r=e.kept.length?`
${e.kept.join(`
`)}`:"";return`${e.before}${s}
${pf(t,n,o)}${r}
${e.close}${e.after}`}function pf(e,t,n,o={}){let s=e.pieces.filter(h=>!h.hidden),r=zb(e),i=tu(s).map(h=>{let{html:f,chain:m}=t(h),g=h.frame,w=[`grid-area: ${g.y+1} / ${g.x+1} / span ${g.h} / span ${g.w}`,`z-index: ${Vt(h)}`];h.ratio&&w.push(`aspect-ratio: ${h.ratio}`);let y=r.get(h.id);y&&w.push(`--mw-pr: ${y.row}`,`--mw-ps: ${y.span}`);let b=Ko(h.phone?{hide:h.phone.hide}:void 0),v=typeof h.entry=="string"?h.entry:h.entry.kind,k=_b.includes(v)?Ib(g.h):0,C=k?["display: -webkit-box","-webkit-box-orient: vertical",`-webkit-line-clamp: ${k}`,"overflow: hidden","overflow-wrap: anywhere"]:[];h.who||w.push(...C);let A=["data-mw-cp",xe(h)?"data-mw-panel":"",Jp.includes(v)?"data-mw-words":"",Bn(h)?"data-mw-live":"",k?`data-mw-room="${k}"`:"",b.attrs,n?`data-mw-piece="${n}/${h.id}" data-mw-kind="${v}"`:""].filter(Boolean).join(" ");if(h.who){let L=h.who==="member"?"m-<!-- |g_id| -->":"g-<!-- |g_id| -->",V=h.who==="guest"?"display: none; ":"",U=C.length?af(f,"",C.join("; ")):f;return rf(m,`<div class="mw-cv-who ${L}" ${A} style="${V}${w.join("; ")}">${U}</div>`)}return rf(m,af(f,A,w.join("; ")))}),a=e.pieces.some(h=>h.who&&!h.hidden),l=a?`--mw-rows: ${Mr(e,"member")}; --mw-rows-g: ${Mr(e,"guest")}`:`--mw-rows: ${Mr(e)}`,c=e.cols?`; --mw-cols: ${e.cols}`:"",p=o.rows?`; grid-template-rows: ${o.rows}`:"",d=o.extra?`; ${o.extra}`:"";return`${`<div class="mw-canvas${o.cls?` ${o.cls}`:""}"${a?' data-mw-g="<!-- |g_id| -->"':""}${n?` data-mw-canvas="${n}"`:""} style="${l}${c}${p}${d}">`}
${i.join(`
`)}
</div>`}function Nb(e,t,n,o,s=!1){return pf(e,n,o?`${o}/${t}`:void 0,{rows:iu(e,Mr(e),xo),cls:`mw-zone mw-zone-${t}`,...s?{extra:`--mw-share: ${tt(e)}`}:{}})}function uf(e,t,n,o,s={}){let r=u=>{let h=t[u],f=rn.includes(u),m=Nb(h,u,n,o,f&&!s[u]),g=s[u];if(!g)return m;let w=g.open.replace(/^<([a-zA-Z][\w-]*)/,b=>`${b} data-mw-zone-box${f?` style="--mw-share: ${tt(h)}"`:""}`),y=g.kids.filter(b=>b.t==="el"&&/(^|\s)mw-orn(\s|$)/.test(ai(b.open)??""));return`${w}
${m}
${y.length?`${Ft(y)}
`:""}${g.close||`</${g.tag}>`}`},i=u=>!!t[u],a=[],l=e.kids.filter(u=>u.t==="el"&&/\sdata-mw-frame(\s|>|=)/.test(u.open));l.length&&a.push(Ft(l)),e.kept.length&&a.push(e.kept.join(`
`)),i("top")&&a.push(r("top"));let c=rn.filter(i),p=/\sdata-mw-frame-scope(\s|>|=)/.test(e.open)?" mw-frame-body":"";c.length&&a.push(`<div class="mw-card-body${p}">
${c.map(r).join(`
`)}
</div>`),i("bottom")&&a.push(r("bottom")),i("mini")&&a.push(r("mini")),e.tail.length&&a.push(e.tail.join(`
`));let d=e.open.replace(/^<([a-zA-Z][\w-]*)/,u=>`${u} data-mw-card`);return`${e.before}${d}
${a.join(`
`)}
${e.close}${e.after}`}var hf=`/* Canvases: every piece at its own place and size (docs/editor-plan-canvas.md). */
[data-mw-canvas-root] {
  display: block !important;
}

.mw-canvas {
  display: grid;
  grid-template-columns: repeat(var(--mw-cols, ${Ht}), minmax(0, 1fr));
  grid-auto-rows: ${xo}px;
  min-height: calc(var(--mw-rows) * ${xo}px);
  max-width: ${Er}px;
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
`;function mf(e){return!!e.layout?.canvases&&Object.keys(e.layout.canvases).length>0}var ff=`/* Mini profile on a toggle: the button and the closed state. */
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
`,gf=e=>e.includes("mw-postrow-miniprofile-collapsible")||e.includes("mw-postrow-miniprofile-toggle");var bf=e=>e.tokens.toggle?.look==="switch",wf=`/* The plain switch look: a track with a knob that slides right while the dark theme is on. */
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
`;var Fb=`/* Tabbed categories: one category at a time, picked from a row of tabs. */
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
`,Bb=`/* Folding categories: a button beside each category title opens and shuts its forums. */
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
`,vf=e=>[...e.includes("mw-index-categories-tabs")?[Fb]:[],...e.includes("mw-index-categories-fold")?[Bb]:[]];var Ia=["none","botanical","celestial","deco","minimal"];function Db(e){let t=e+1831565813>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}var Ie=e=>Number(e.toFixed(2));function sn(e,t,n){return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${e} ${t}" fill="none" stroke="#000" stroke-linecap="round" stroke-linejoin="round">${n}</svg>`}function Rt(e,t,n,o,s){let r=n*Math.PI/180,i=e+Math.cos(r)*o,a=t+Math.sin(r)*o,l=o*.38,c=-Math.sin(r)*l,p=Math.cos(r)*l,d=(e+i)/2,u=(t+a)/2;if(!s)return`<path fill="#000" stroke="none" d="M${Ie(e)} ${Ie(t)} Q${Ie(d+c)} ${Ie(u+p)} ${Ie(i)} ${Ie(a)} Q${Ie(d-c)} ${Ie(u-p)} ${Ie(e)} ${Ie(t)}Z"/>`;let h=-Math.sin(r)*.45,f=Math.cos(r)*.45,m=(g,w,y)=>`M${Ie(e+g)} ${Ie(t+w)} Q${Ie(d+c*y+g)} ${Ie(u+p*y+w)} ${Ie(i)} ${Ie(a)} L${Ie(e+g)} ${Ie(t+w)}Z`;return`<path fill="#000" stroke="none" d="${m(h,f,1)} ${m(-h,-f,-1)}"/>`}function Nc(e,t,n){return`M${Ie(e-n)} ${Ie(t)} a${n} ${n} 0 1 0 ${Ie(n*2)} 0 a${n} ${n} 0 1 0 ${Ie(-n*2)} 0Z`}function er(e,t,n,o,s,r=0,i=-90){let a=[];for(let c=0;c<n*2;c++){let p=c%2===0?o:s,d=(i+c*180/n)*Math.PI/180;a.push(`${Ie(e+Math.cos(d)*p)} ${Ie(t+Math.sin(d)*p)}`)}let l=`M${a.join(" L")}Z`;return r>0?`<path fill="#000" fill-rule="evenodd" stroke="none" d="${l} ${Nc(e,t,r)}"/>`:`<path fill="#000" stroke="none" d="${l}"/>`}function Hb(e,t){let n=t>.6,o=1+Math.round(t*3),s=e()<.5,r=e()<.5?1:3,i='<path stroke-width="1.4" d="M12 22 Q12 14 12 4"/>';r===1?i+=Rt(12,16,-60,9,n)+Rt(12,12,-120,9,n):i+=Rt(12,18,-35,8,n)+Rt(12,14,-145,8,n)+Rt(12,10,-90,7,n),s&&t>.3&&(i+='<circle fill="#000" stroke="none" cx="17" cy="6" r="1.6"/>');let a='<path stroke-width="1.2" d="M8 12 Q50 6 100 12 T192 12"/>';for(let p=1;p<=o;p++){let d=p*(70/(o+1));a+=Rt(100-d-10,10,-150-e()*20,8,n),a+=Rt(100+d+10,10,-30+e()*20,8,n)}let l=Math.floor(e()*3);if(l===0)a+=Rt(100,12,-90,10,n)+Rt(100,12,-45,9,n)+Rt(100,12,-135,9,n),s&&(a+='<circle fill="#000" stroke="none" cx="100" cy="17" r="2"/>');else if(l===1)a+=Rt(100,16,-60,12,n)+Rt(100,16,-120,12,n),a+='<circle fill="#000" stroke="none" cx="100" cy="16" r="2.2"/>';else{for(let p=0;p<5;p++)a+=Rt(100,12,-90+p*72,8,!1);a+=`<path fill="#000" fill-rule="evenodd" stroke="none" d="${Nc(100,12,3)} ${Nc(100,12,1.4)}"/>`}let c='<path stroke-width="1.4" d="M4 44 Q4 4 44 4"/>';return c+=Rt(6,30,-20,9,n)+Rt(18,8,70,9,n),t>.4&&(c+=Rt(9,18,-45,8,n)+Rt(30,6,30,8,n)),{divider:sn(200,24,a),mark:sn(24,24,i),corner:sn(48,48,c)}}function jb(e,t){let n=[4,5,6,8][Math.floor(e()*4)],o=e()<.4,s=o?'<path fill="#000" stroke="none" d="M15 3 A9 9 0 1 0 21 17 A7 7 0 1 1 15 3Z"/>'+er(19,6,4,2.6,.9):er(12,12,n,10,n>5?4.5:4,t>.6?1.6:0),r=2+Math.round(t*4),i='<path stroke-width="0.9" d="M6 12 H82 M118 12 H194"/>';for(let c=0;c<r;c++){let p=14+c*(62/r);i+=er(p,12+(e()-.5)*6,4,1.8+e()*1.4,.7),i+=er(200-p,12+(e()-.5)*6,4,1.8+e()*1.4,.7)}i+=o?'<path fill="#000" stroke="none" d="M103 3 A9 9 0 1 0 109 17 A7 7 0 1 1 103 3Z"/>':er(100,12,n,10,n>5?4.5:4);let a='<path stroke-width="0.9" d="M4 40 Q6 6 40 4"/>',l=2+Math.round(t*3);for(let c=0;c<=l;c++){let p=c/l,d=(1-p)*(1-p)*4+2*(1-p)*p*6+p*p*40,u=(1-p)*(1-p)*40+2*(1-p)*p*6+p*p*4;a+=er(d,u,4,c%2?2:3.2,.9)}return{divider:sn(200,24,i),mark:sn(24,24,s),corner:sn(48,48,a)}}function Vb(e,t){let n=3+Math.round(t*4),o=e()<.6,s=(p,d,u)=>{let f="";for(let m=0;m<n;m++){let g=Math.PI-m*Math.PI/n-(m===0?0:.035),w=Math.PI-(m+1)*Math.PI/n+(m===n-1?0:.07/2);f+=`M${Ie(p)} ${Ie(d)} L${Ie(p+Math.cos(g)*u)} ${Ie(d-Math.sin(g)*u)} A${u} ${u} 0 0 1 ${Ie(p+Math.cos(w)*u)} ${Ie(d-Math.sin(w)*u)}Z `}return`<path fill="#000" stroke="none" d="${f.trim()}"/>`},r=(p,d,u)=>`<path fill="#000" fill-rule="evenodd" stroke="none" d="M${p} ${d-u} L${p+u} ${d} L${p} ${d+u} L${p-u} ${d}Z M${p} ${d-u/2} L${p+u/2} ${d} L${p} ${d+u/2} L${p-u/2} ${d}Z M${p} ${d-u/5} L${p+u/5} ${d} L${p} ${d+u/5} L${p-u/5} ${d}Z"/>`,i=o?s(12,20,10):r(12,12,10),a='<path stroke-width="1" d="M6 10 H74 L80 7 H88 M6 14 H74 L80 17 H88 M194 10 H126 L120 7 H112 M194 14 H126 L120 17 H112"/>';a+=o?s(100,18,10):r(100,12,10),t>.5&&(a+='<polygon fill="#000" stroke="none" points="40,12 43,9 46,12 43,15"/><polygon fill="#000" stroke="none" points="154,12 157,9 160,12 157,15"/>');let l=2+Math.round(t*2),c="";for(let p=0;p<l;p++){let d=4+p*6;c+=`<path stroke-width="1.2" d="M${d} 44 V${d} H44"/>`}return t>.5&&(c+=`<polygon fill="#000" stroke="none" points="${4+l*6},${4+l*6} ${7+l*6},${1+l*6} ${10+l*6},${4+l*6} ${7+l*6},${7+l*6}"/>`),{divider:sn(200,24,a),mark:sn(24,24,i),corner:sn(48,48,c)}}function Wb(e,t){let n=["dot","diamond","bracket"][Math.floor(e()*3)],o=(a,l,c)=>n==="dot"?`<circle fill="#000" stroke="none" cx="${a}" cy="${l}" r="${c}"/>`:n==="diamond"?`<polygon fill="#000" stroke="none" points="${a},${l-c*1.4} ${a+c*1.4},${l} ${a},${l+c*1.4} ${a-c*1.4},${l}"/>`:`<path stroke-width="1.5" d="M${a-c} ${l-c*2} H${a-c*2} V${l+c*2} H${a-c} M${a+c} ${l-c*2} H${a+c*2} V${l+c*2} H${a+c}"/>`,s=o(12,12,4),r='<path stroke-width="1" d="M8 12 H88 M112 12 H192"/>'+o(100,12,4);t>.4&&(r+=o(8,12,1.6)+o(192,12,1.6)),t>.7&&(r+=o(94,12,1)+o(106,12,1));let i='<path stroke-width="1.2" d="M4 30 V4 H30"/>';return t>.5&&(i+='<path stroke-width="1" d="M10 22 V10 H22"/>'),{divider:sn(200,24,r),mark:sn(24,24,s),corner:sn(48,48,i)}}function Fc(e){let t=e.family;if(!Ia.includes(t))throw new Error(`Unknown ornament family "${e.family}"`);if(t==="none"||e.amount<=0&&!e.places)return null;let n=Db(e.seed),o=Math.min(1,Math.max(0,e.ornate??.5)),s=t==="botanical"?Hb(n,o):t==="celestial"?jb(n,o):t==="deco"?Vb(n,o):Wb(n,o);return{...s,corner:Ub(s.corner)}}function Ub(e){return e.replace(/stroke-width="([\d.]+)"/g,(t,n)=>`stroke-width="${Ie(Number(n)*1.9)}"`)}var Gb=["forums","posts","profile","topics","members","stats"];function tr(e){let t={header:!1,headings:!1,posts:!1,marks:!1,corners:[]};if(e.family==="none")return t;if(e.places)return e.places;if(e.amount<=0)return t;let n=Zb(e.amount);return{header:!0,headings:!0,posts:!0,marks:n!=="light",corners:n==="heavy"?[...Gb]:[]}}function xf(e){let t=[];for(let n of["header","headings","posts","marks"])e[n]&&t.push(`mw-orn-${n}`);return e.corners.length&&t.push("mw-orn-corners",...e.corners.map(n=>`mw-orn-corners-${n}`)),t}function Zb(e){return e<=0?"none":e<.4?"light":e<.75?"medium":"heavy"}var Xb=/^<svg xmlns="http:\/\/www\.w3\.org\/2000\/svg"[^>]*>(?:<(?:path|circle|polygon|line|rect)\b[^<>]*\/>)*<\/svg>$/;function ci(e,t){return Xb.test(t)?t.length>6e3?`${e} ornament is too large`:null:`${e} ornament uses elements outside the shape grammar`}function Io(e){return`url("data:image/svg+xml,${encodeURIComponent(e).replace(/'/g,"%27").replace(/"/g,"%22")}")`}var Kb={botanical:{from:8,line:'<path stroke-width="1.2" d="M0 12 H4"/>'},celestial:{from:6,line:'<path stroke-width="0.9" d="M0 12 H4"/>'},deco:{from:6,line:'<path stroke-width="1" d="M0 10 H4 M0 14 H4"/>'},minimal:{from:8,line:'<path stroke-width="1" d="M0 12 H4"/>'}},Pa=89,li={from:89,to:111},yf=(e,t,n)=>e.replace('viewBox="0 0 200 24"',`viewBox="${t} 0 ${n} 24"`);function kf(e,t,n=.5){if(!Ia.includes(e))throw new Error(`Unknown ornament family "${e}"`);if(e==="none")return null;let o=Fc({family:e,amount:1,seed:t,ornate:n}),s={...Kb[e]};return e==="minimal"&&n>.4&&(s.from=3),{arm:yf(o.divider,s.from,Pa-s.from),armLine:sn(4,24,s.line).replace('viewBox="0 0 4 24"','viewBox="0 0 4 24" preserveAspectRatio="none"'),armRatio:Ie((Pa-s.from)/24),armBox:sn(Pa-s.from,24,`<rect fill="#000" stroke="none" width="${Pa-s.from}" height="24"/>`),center:yf(o.divider,li.from,li.to-li.from),centerRatio:Ie((li.to-li.from)/24),mark:o.mark,corner:o.corner}}var Bc='data-mw-stamp=""';function Dc(e){let t=e?.family&&yo.includes(e.family)?e.family:"x",n=Number.isInteger(e?.seed)&&e.seed>=0?String(e.seed):"x",o=typeof e?.ornate=="number"&&e.ornate>=0&&e.ornate<=1?String(Math.round(e.ornate*100)):"x";return`${t}-${n}-${o}`}var Sf={ornline:["arm"],orncenter:["center"],ornmark:["mark"],orncorner:["corner"]},qb=e=>e in Sf;function Cf(e){let t=[];for(let n of[e?.canvases,e?.boxes])for(let o of Object.values(n??{}))for(let s of o.pieces)!s.hidden&&s.settings?.shape&&t.push(s.settings.shape);return t}function Ef(e){let t=[];for(let n of[e?.canvases,e?.boxes])for(let o of Object.values(n??{}))for(let s of o.pieces){let r=typeof s.entry=="string"?s.entry.replace(/~\d+$/,""):"";!s.hidden&&qb(r)&&t.push({key:Dc(s.settings?.stamp),kind:r})}return t}function $f(e,t,n=[]){let o=new Map;for(let r of e)o.has(r.key)||o.set(r.key,new Set),o.get(r.key).add(r.kind);let s=[];for(let r of[...o.keys()].sort()){let i=/^(x|[a-z]+)-(x|\d+)-(x|\d+)$/.exec(r);if(!i)throw new Error(`Bad stamp key "${r}"`);let a=i[1]!=="x"?i[1]:t.family==="none"?"minimal":t.family,l=i[2]!=="x"?Number(i[2]):t.seed,c=i[3]!=="x"?Number(i[3])/100:t.ornate??.5,p=kf(a,l,c),d=[...o.get(r)].sort().flatMap(h=>Sf[h]),u=[];for(let h of d){if(h==="arm")for(let m of["armBox","armLine"]){let g=ci(`stamp ${m}`,p[m]);g&&n.push({check:"ornament",message:g})}let f=ci(`stamp ${h}`,p[h]);f&&n.push({check:"ornament",message:f}),u.push(`  --st-${h}: ${Io(p[h])};`),h==="arm"&&u.push(`  --st-arm-box: ${Io(p.armBox)};`,`  --st-line: ${Io(p.armLine)};`)}s.push(`[data-mw-stamp="${r}"] {
${u.join(`
`)}
}
`)}return s.join("")}var it=1e3,di=3,Na=64,Fa=500,Ba=12,za=e=>typeof e=="number"&&Number.isInteger(e)&&e>=0&&e<=it;function nr(e){if(!e||typeof e!="object"||Array.isArray(e))return"A shape must be an object";let t=Object.keys(e);if(!t.includes("points")||t.some(s=>s!=="points"&&s!=="line"))return"A shape holds only its points and outline";let n=e.line;if(n!==void 0){let s=n;if(!s||typeof s!="object"||Array.isArray(s)||Object.keys(s).some(r=>r!=="w"&&r!=="color"))return"An outline holds only its width and color";if(!(typeof s.w=="number"&&Number.isInteger(s.w)&&s.w>=1&&s.w<=Ba))return`An outline is 1 to ${Ba} px wide`;if(typeof s.color!="string"||!Object.hasOwn(Cn,s.color))return"An outline takes one of the skin's colors"}let o=e.points;if(!Array.isArray(o))return"A shape's points must be a list";if(o.length<di)return`A shape needs at least ${di} points`;if(o.length>Na)return`A shape has at most ${Na} points`;for(let[s,r]of o.entries()){if(!r||typeof r!="object"||Array.isArray(r))return`Point ${s+1} must be an object`;for(let a of Object.keys(r))if(!["x","y","r","c"].includes(a))return`Point ${s+1} has an unknown setting "${a}"`;let i=r;if(!za(i.x)||!za(i.y))return`Point ${s+1} must sit inside the box, in whole numbers 0 to ${it}`;if(i.r!==void 0&&!(typeof i.r=="number"&&Number.isInteger(i.r)&&i.r>=0&&i.r<=Fa))return`Point ${s+1}'s roundness must be 0 to ${Fa}`;if(i.c!==void 0){let a=i.c;if(!a||typeof a!="object"||Array.isArray(a)||Object.keys(a).some(l=>l!=="x"&&l!=="y")||!za(a.x)||!za(a.y))return`Point ${s+1}'s curve handle must sit inside the box`}}return null}var Hc=(e,t)=>Math.hypot(t.x-e.x,t.y-e.y),Lf=(e,t,n)=>{let o=Hc(e,t);return o===0?{...e}:{x:e.x+(t.x-e.x)/o*n,y:e.y+(t.y-e.y)/o*n}};function jc(e,t=it,n=it,o=2){let s=e.points,r=s.length,i=t/it,a=n/it,l=h=>String(Number(h.toFixed(o))),c=h=>`${l(h.x*i)} ${l(h.y*a)}`,p=[],d=[];for(let h=0;h<r;h++){let f=s[h],m=s[(h-1+r)%r],g=s[(h+1)%r],w=f.r??0;if(w>0&&!m.c&&!f.c){let y=Math.min(w,Hc(f,m)/2,Hc(f,g)/2);p.push(Lf(f,m,y)),d.push(Lf(f,g,y))}else p.push({x:f.x,y:f.y}),d.push({x:f.x,y:f.y})}let u=[`M${c(d[0])}`];for(let h=1;h<=r;h++){let f=h%r,m=s[h-1];u.push(m.c?`Q${c(m.c)} ${c(p[f])}`:`L${c(p[f])}`);let g=s[f];(p[f].x!==d[f].x||p[f].y!==d[f].y)&&u.push(`Q${c(g)} ${c(d[f])}`)}return u.push("Z"),u.join("")}function Vc(e,t){let n=i=>t==="x"?{x:it-i.x,y:i.y}:{x:i.x,y:it-i.y},o=e.points,s=o.length,r=[];for(let i=0;i<s;i++){let a=o[s-1-i],l=o[(s-2-i+s)%s],c={...n(a)};a.r&&(c.r=a.r),l.c&&(c.c=n(l.c)),r.push(c)}return{points:r}}var Yb=()=>Array.from({length:10},(e,t)=>{let n=-Math.PI/2+t*Math.PI/5,o=t%2?200:500;return{x:Math.round(500+o*Math.cos(n)),y:Math.round(500+o*Math.sin(n))}}),Da={square:{label:"Square",shape:{points:[{x:0,y:0},{x:1e3,y:0},{x:1e3,y:1e3},{x:0,y:1e3}]}},ticket:{label:"Ticket",shape:{points:[{x:0,y:0},{x:1e3,y:0},{x:1e3,y:400},{x:920,y:500,r:60},{x:1e3,y:600},{x:1e3,y:1e3},{x:0,y:1e3},{x:0,y:600},{x:80,y:500,r:60},{x:0,y:400}]}},arch:{label:"Arch",shape:{points:[{x:0,y:1e3},{x:0,y:500,c:{x:0,y:0}},{x:500,y:0,c:{x:1e3,y:0}},{x:1e3,y:500},{x:1e3,y:1e3}]}},banner:{label:"Banner",shape:{points:[{x:0,y:0},{x:1e3,y:0},{x:880,y:500},{x:1e3,y:1e3},{x:0,y:1e3}]}},tab:{label:"Folder tab",shape:{points:[{x:0,y:1e3},{x:0,y:150},{x:60,y:0,r:30},{x:400,y:0,r:30},{x:460,y:150},{x:1e3,y:150},{x:1e3,y:1e3}]}},hexagon:{label:"Hexagon",shape:{points:[{x:250,y:0},{x:750,y:0},{x:1e3,y:500},{x:750,y:1e3},{x:250,y:1e3},{x:0,y:500}]}},star:{label:"Star",shape:{points:Yb()}},bubble:{label:"Speech bubble",shape:{points:[{x:0,y:0,r:60},{x:1e3,y:0,r:60},{x:1e3,y:750,r:60},{x:380,y:750},{x:200,y:1e3},{x:220,y:750},{x:0,y:750,r:60}]}},wave:{label:"Wavy bottom",shape:{points:[{x:0,y:0},{x:1e3,y:0},{x:1e3,y:850,c:{x:875,y:1e3}},{x:750,y:850,c:{x:625,y:700}},{x:500,y:850,c:{x:375,y:1e3}},{x:250,y:850,c:{x:125,y:700}},{x:0,y:850}]}}};function Wc(e){let t=2166136261;for(let n of JSON.stringify(e))t=Math.imul(t^n.charCodeAt(0),16777619)>>>0;return t.toString(36)}var Af=e=>`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${it} ${it}" preserveAspectRatio="none">${e}</svg>`).replace(/'/g,"%27")}")`,Mf=e=>`-webkit-mask: ${e} center / 100% 100% no-repeat;
  mask: ${e} center / 100% 100% no-repeat;`;function Tf(e){let t=new Set,n="";for(let o of e){let s=Wc(o);if(t.has(s))continue;t.add(s);let r=`.mwb-shape-custom[data-mw-shape="${s}"]`,i=jc(o);if(n+=`${r} {
  ${Mf(Af(`<path d="${i}"/>`))}
}
`,o.line){let a=Cn[o.line.color].css;n+=`${r}::after {
  content: "";
  position: absolute;
  inset: 0;
  background: ${a};
  ${Mf(Af(`<path d="${i}" fill="none" stroke="#000" stroke-width="${o.line.w*2}" vector-effect="non-scaling-stroke"/>`))}
}
`}}return n}var Of="/* mw:card-zones */",Rf="/* mw:card-zones end */";function Jb(e,t){let n=e.indexOf(`
${Of}
`),o=e.indexOf(`${Rf}
`,n);if(n<0||o<0)return e;let s=e.slice(n+Of.length+2,o);return e.slice(0,n)+(t?`
${s}`:"")+e.slice(o+Rf.length+1)}function Qb(e,t,n){let o=t.modifiers??{};for(let r of Object.keys(n))if(!(r in o))throw new Error(`${t.id} has no option "${r}"`);let s=t.bodyClass?[t.bodyClass]:[];for(let[r,i]of Object.entries(o)){let a=n[r]??i.default;if(!i.values.includes(a))throw new Error(`${t.id} option "${r}" must be one of ${i.values.join(", ")}, not ${String(a)}`);s.push(`mw-${e.toLowerCase()}-${r}-${String(a)}`)}return s}function ew(e,t,n){return(e.parts.navigation.modifiers.place??t.modifiers?.place?.default??"above")==="below"?{navigation:"","navigation-below":n}:{navigation:n,"navigation-below":""}}var tw=["above","under","left","right","footer"];function nw(e){let t=Object.fromEntries(tw.map(o=>[`zone-${o}`,""]));return{header:e.replace(/<!--mw-zone:(above|under|left|right|footer)-->([\s\S]*?)<!--\/mw-zone-->/g,(o,s,r)=>(/^\s*<(\w+)[^>]*>\s*<\/\1>\s*$/.test(r)||(t[`zone-${s}`]+=r),"")),...t}}function _f(e,t,n,o=!1){let s=(w,y)=>o?w.replace(/<([a-zA-Z][\w-]*)([^>]*)>/,(b,v,k)=>`<${v} data-mw-container="${y}"${/\sdata-mw-el=/.test(k)?"":` data-mw-el="page.${y.replace(":","-")}@0"`}${k}>`):w,r={},i=w=>o&&!w.includes("data-mw-piece")?w.replace(/^(\s*<div\b)/,'$1 style="min-height:40px"'):w,a=n.header.replace(qd,(w,y,b)=>(r[y]=kr(s(i(b),y),y),"")),l={...n,header:a,navigation:s(n.navigation,"navigation"),crumbs:s(n.crumbs,"crumbs")},c=nw(l.header),p=w=>`      <div id="logo"${o?' data-mw-container="header" data-mw-el="page.header@0"':""}>
${w}
      </div>`,d=e.layout?.page;if(!d)return{...c,...ew(e,t,l.navigation),logo:p(c.header),crumbs:l.crumbs};let u=Gd(t.modifiers),h={...r,header:kr(p(c.header),"header"),navigation:kr(l.navigation,"navigation"),crumbs:kr(l.crumbs,"crumbs")},f=w=>w.map(y=>h[y]??"").join(`
`),m={...c,navigation:"","navigation-below":"",logo:"",crumbs:""},g=[...d.regions.top];u==="side"?m.navigation=h.navigation:g[0]==="navigation"&&(m.navigation=h[g.shift()]),m.logo=f(g),m.crumbs=f(d.regions.under);for(let w of["left","right"]){let y=d.regions[w].filter(C=>!(C==="navigation"&&u==="side"));if(!y.length)continue;let b=`zone-${w}`,v=`<aside class="mwz mwz-side mwz-${w}" aria-label="${w==="left"?"Left":"Right"} side">`,k=m[b]&&/<aside\b[^>]*>/.exec(m[b]);m[b]=k?m[b].replace(k[0],`${k[0]}${f(y)}`):`${v}${f(y)}</aside>`}return d.regions.bottom.length&&(m["zone-footer"]=`${f(d.regions.bottom)}${m["zone-footer"]}`),m}function ow(e){let t=e.tokens.toggle??{spot:"corner",look:"icon"},n=(e.tokens.themes.extra??[]).map((s,r)=>({id:`x${r+1}`,name:s.name,base:s.base})),o=JSON.stringify({spot:t.spot,look:t.look,light:t.custom?.light??"",dark:t.custom?.dark??"",...n.length?{extras:n,hasLight:!!e.tokens.themes.light,hasDark:!!e.tokens.themes.dark}:{}});return JSON.stringify(o).slice(1,-1).replace(/</g,"\\u003c")}function sw(e){let t=e.tokens.themes.extra??[];return t.length?`
(function () {
  try {
    var bases = ${JSON.stringify(Object.fromEntries(t.map((o,s)=>[`x${s+1}`,o.base])))};
    var x = localStorage.getItem("mw-theme-x");
    if (x && bases[x]) {
      document.documentElement.setAttribute("data-theme", bases[x]);
      document.documentElement.setAttribute("data-mw-theme", x);
    }
  } catch (e) {}
})();`:""}function rw(e){return e.tokens.extras.fontSizeToggle?`
(function () {
  try {
    var z = localStorage.getItem("mw-size");
    if (z === "1" || z === "2") document.documentElement.setAttribute("data-mw-size", z);
  } catch (e) {}
})();`:""}function iw(e,t){if(!e.tokens.extras.fontSizeToggle)return"";let n=e.tokens.themes,s=n.light&&n.dark||n.extra?.length?e.tokens.toggle?.spot??"corner":"footer";return`
`+Po(t.textSizeJs,e,{"size-spot":s}).trim()}function Pf(e,t,n){let o=[],s=Je.flatMap(b=>Qb(b,t[b].manifest,e.parts[b].modifiers));for(let b of Je)s.push(`mw-part-${b}-${e.parts[b].part.split(".").pop()}`);let r=e.tokens.forumImages,i=r.style==="auto"?t.index.manifest.forumImageDefault??"banner":r.style,a={none:"wide",thumbnail:"square",banner:"wide",tile:"landscape"},l=r.place==="auto"||!r.place?t.index.manifest.forumImagePlace??"auto":r.place,c=l==="left"||l==="right"||l==="alternate",p=r.shape==="auto"?c&&i!=="thumbnail"?"landscape":a[i]:r.shape;s.push(`mw-forumimg-${i}`,`mw-forumimg-shape-${p}`,`mw-forumimg-focus-${r.focus}`,`mw-forumimg-place-${l}`);let d=e.tokens.ornament,u=Object.values(e.layout?.canvases??{}).some(b=>b.pieces.some(v=>!v.hidden&&(typeof v.entry=="string"?v.entry:v.id)==="divider")),h=Fc(u&&d.amount<=0&&!d.places?{...d,places:tr(d)}:d);h&&s.push(`mw-ornament-${d.family}`,...xf(tr(d)));for(let[b,v]of Object.entries(h??{})){let k=ci(b,v);k&&o.push({check:"ornament",message:k})}let f=$f(Ef(e.layout),d,o)+Tf(Cf(e.layout)),m=(h?`:root {
  --orn-divider: ${Io(h.divider)};
  --orn-mark: ${Io(h.mark)};
  --orn-corner: ${Io(h.corner)};
}
`:`:root {
  --orn-divider: none;
  --orn-mark: none;
  --orn-corner: none;
}
`)+f,g=e.tokens.themes,w={"theme-init":n.themeInit.trim()+sw(e)+rw(e),"fonts-href":of(e),"body-class":s.join(" "),"theme-toggle":g.light&&g.dark||g.extra?.length?"yes":"",phonebar:(e.parts.navigation.modifiers.phonebar??t.navigation.manifest.modifiers?.phonebar?.default)===!0?"yes":"","base-script":Po(n.baseJs,e,{"default-theme":g.defaultTheme,"toggle-config":ow(e)}).trim()+iw(e,n),"native-script":n.nativeJs.trim()};return{css:[nf(e),n.css.base,n.css.extra,n.css.native,n.css.frames,n.css.subforums,n.css.stock,m+n.css.ornament,...Je.map(b=>Jb(t[b].css,Dn(e.layout?.canvases,e.parts[b].part).length>0)),...e.layout?.page?[Xd(e.layout.page)]:[],...qp(e)?[Kp]:[],...mf(e)?[hf]:[],...gf(s)?[ff]:[],...bf(e)?[wf]:[],...vf(s)].join(`
`),bodyClasses:s,raw:w,issues:o}}function Ha(e,t){let n=e.section==="header"?Vo(t):[];if(!n.length)return e;let o=Object.fromEntries(n.map(s=>[vo(s),{...Si,blocks:{},default:[]}]));return{...e,slots:{...e.slots??{},...o}}}var pi=e=>`<mw-elp a="${e}"></mw-elp>`,aw=new Set(["a","abbr","b","bdi","bdo","cite","code","em","i","img","kbd","label","mark","q","s","small","span","strong","sub","sup","time","u","var","svg","button","input","select"]),lw=new Set(["area","base","br","col","embed","hr","img","input","link","meta","param","source","track","wbr"]),cw=new Set(["a","button","label","select","table","thead","tbody","tr","ul","ol","p","h1","h2","h3","h4","h5","h6","svg"]);function zf(e){let t=e?.boxes??{},n=Object.entries(e?.canvases??{}).map(([o,s])=>[`canvas:${o}`,{pieces:s.pieces.filter(r=>Ce(r.id)).map(r=>({id:r.id,entry:"el",...r.hidden?{hidden:!0}:{}}))}]).filter(([,o])=>o.pieces.length);return n.length?{...t,...Object.fromEntries(n)}:t}function dw(e){let t=new Set;for(let n of Object.values(e))for(let o of n.pieces)Ce(o.id)&&t.add(o.id.slice(3));return t}var pw=(e,t)=>e&&e.split("@")[0].includes("/")?e.split("@")[0]:t,Uc=(e,t)=>new RegExp(`\\s${t}="([^"]*)"`).exec(e)?.[1];function Gc(e,t,n,o,s,r,i){let a=l=>{let c=o.length;for(;c>0&&o[c-1]===l;)c--;return c};for(let l of t)if(l.t==="el"){if(l.tag==="mw-elp"){let d=Uc(l.open,"a");d&&i.set(d,{tree:e,node:l,chain:n,siblings:t,tpl:s,tplStart:a(s)});continue}let c=Uc(l.open,"data-mw-el"),p=pw(c,s);c&&!r.has(c)&&r.set(c,{tree:e,node:l,chain:n,siblings:t,tpl:p,tplStart:a(p)}),Gc(e,l.kids,[...n,l],[...o,p],p,r,i)}else l.t==="if"&&Gc(e,l.kids,[...n,l],[...o,s],s,r,i)}function uw(e,t,n){if(!t&&!n)return e;let o=/^<([a-zA-Z][\w:-]*)/.exec(e),s=e.slice(o[0].length);if(n){let r=/\sstyle="([^"]*)"/.exec(s);r?s=s.replace(r[0],` style="${n};${r[1]}"`):t=`${t} style="${n}"`.trim()}return`<${o[1]}${t?` ${t}`:""}${s}`}function hw(e){let t=e.replace(/^<mw-elp/,"").replace(/\/?>$/,""),n=/\sstyle="([^"]*)"/.exec(t)?.[1]??"";return{attrs:t.replace(/\sa="[^"]*"/,"").replace(/\sstyle="[^"]*"/,"").trim(),style:n}}function If(e,t,n,o){let s=e.tplStart;if(e.tree===t.tree&&e.tpl===t.tpl)for(s=0;s<e.chain.length&&s<t.chain.length&&e.chain[s]===t.chain[s];)s++;let r={...e.node,open:uw(e.node.open,n,o)},i=aw.has(e.node.tag)?"span":"div";for(let a=e.chain.length-1;a>=s;a--){let l=e.chain[a];if(l.t==="if")r={t:"if",open:l.open,close:l.close,kids:[r]};else{let c=/\sclass=(["'])([\s\S]*?)\1/.exec(l.open)?.[2]?.trim();c&&(r={t:"el",tag:i,open:`<${i} class="${c}" style="display:contents">`,close:`</${i}>`,kids:[r],addr:null,locked:null})}}return r}function Nf(e,t){for(let n=e.length-1;n>=0;n--){let o=e[n];o.t!=="el"&&o.t!=="if"||(Nf(o.kids,t),o.t==="if"&&t.has(o)&&o.kids.every(s=>s.t==="text"&&!s.raw.trim())&&e.splice(n,1))}}var mw=e=>{let t=e.siblings.indexOf(e.node);t>=0&&e.siblings.splice(t,1)};function Zc(e,t){let n=dw(t),o=Object.entries(t).filter(([p])=>p.startsWith("el:"));if(!n.size&&!o.length)return e;let s={},r=new Map,i=new Map;for(let[p,d]of Object.entries(e))!d.includes("data-mw-el=")&&!d.includes("<mw-elp")||(s[p]=mo(d,p),Gc(p,s[p],[],[],"",r,i));if(!Object.keys(s).length)return e;for(let p of n){let d=r.get(p);if(!d)continue;let u=[i.get(p),...o.filter(([,h])=>h.pieces.some(f=>f.id===`el:${p}`)).map(([h])=>r.get(h.slice(3)))];for(let h of u)if(h&&(h.node===d.node||h.chain.includes(d.node)))throw new Error(`${p} cannot move inside itself`)}let a=[];for(let[p,d]of o){let u=r.get(p.slice(3));if(!u)continue;let h=d.pieces.filter(w=>!w.hidden&&Ce(w.id)&&r.has(w.id.slice(3)));if(h.length&&(u.node.locked||lw.has(u.node.tag)||cw.has(u.node.tag)))throw new Error(`${p} cannot hold other elements`);let f={t:"raw",raw:""},m=u.node.kids.findIndex(w=>w.t==="el"&&d.pieces.some(y=>y.id===`el:${Uc(w.open,"data-mw-el")}`));u.node.kids.splice(m>=0?m:u.node.kids.length,0,f);let g={tree:u.tree,tpl:u.tpl,chain:[...u.chain,u.node]};a.push({into:u.node.kids,at:f,node:()=>fw(d,h,(w,y,b)=>If(r.get(w.id.slice(3)),g,y,b))})}for(let[p,d]of i){let u=r.get(p),{attrs:h,style:f}=hw(d.node.open);a.push({into:d.siblings,at:d.node,node:()=>u?If(u,d,h,f):{t:"text",raw:""}})}let l=new Set;for(let p of n){let d=r.get(p);if(d){mw(d);for(let u of d.chain)u.t==="if"&&l.add(u)}}for(let p of Object.values(s))Nf(p,l);for(let p of a){let d=p.into.indexOf(p.at);d>=0&&p.into.splice(d,1,p.node())}let c={...e};for(let[p,d]of Object.entries(s))c[p]=Ft(d);return c}function fw(e,t,n){let o=()=>({t:"text",raw:`
`}),s=l=>l.flatMap((c,p)=>p?[o(),c]:[c]);if(!e.grid)return{t:"if",open:"",close:"",kids:s(t.map(l=>{let{attrs:c,style:p}=Ko(l.phone);return n(l,c,p)}))};let r=t.map(l=>l.cell).filter(Boolean),i={cols:e.grid.cols,rows:Math.max(e.grid.rows??1,Ar(r)),fill:!1,gapX:e.grid.gapX,...Pi(e.grid),cells:r},a=t.map(l=>{let{attrs:c,style:p}=zi(l);return n(l,c,p)});return{t:"el",tag:"div",open:Ni(i,void 0,!0),close:"</div>",kids:[o(),...s(a),o()],addr:null,locked:null}}function Ff(e,t){let n=Object.fromEntries(Object.entries(e.blocks).filter(o=>typeof o[1]=="string"));return{label:e.label,template:e.template,kinds:Object.keys(n),blocks:n,default:[...e.default],axis:e.axis??"column",...e.grid?{grid:e.grid}:{},...t?{layout:t}:{},...e.who?{who:e.who}:{},...e.list?{list:!0}:{}}}var Bf=(e,t)=>t.length&&e.wrap?`${e.wrap[0]}${t.join(`
`)}${e.wrap[1]}`:t.join(`
`),Df=e=>typeof e=="string"?e:e.kind;function gw(e,t){return e.replace(/<([a-zA-Z][\w-]*)/,n=>`${n} ${t}`)}function Vf(e,t,n,o,s){let r=(a,l)=>{let c=n(a);e.template==="wrapper"&&(c=Oc(c,Df(a.entry))),l&&(c=l(c));let p=s??o;return p&&(c=gw(c,`data-mw-piece="${p}/${a.id}" data-mw-kind="${Df(a.entry)}"`)),c};if(t.grid){if(!t.pieces.length&&!o)return"";let a=t.grid,l=e.grid??Zo,c=t.pieces.map(u=>u.cell),p={cols:a.cols,rows:Math.max(a.rows??1,Ar(c)),fill:!!l.fill&&!!e.grid,gapX:a.gapX,...Pi(a),cells:c},d=t.pieces.map(u=>r(u,h=>{let{attrs:f,style:m}=zi(u);return Hf(h,f,m)}));return Bf(e,[`${Ni(p,o,!e.grid)}
${d.join(`
`)}
</div>`])}if(o&&!t.pieces.length)return`<mw-drop data-mw-slot="${o}"></mw-drop>`;let i=t.pieces.map(a=>r(a,l=>{let{attrs:c,style:p}=Ko(a.phone);return c?Hf(l,c,p):l}));return Bf(e,o&&i.length?[`<!--mw-slot ${o}-->`,...i,"<!--/mw-slot-->"]:i)}function Hf(e,t,n){let o=/<([a-zA-Z][\w-]*)((?:\s+[^>]*?)?)(\/?)>/.exec(e);if(!o)return e;let s=/\sstyle="([^"]*)"/.exec(o[2]),r=s?o[2].replace(s[0],""):o[2],i=s?n?`${n};${s[1]}`:s[1]:n;return e.slice(0,o.index)+`<${o[1]} ${t}${i?` style="${i}"`:""}${r}${o[3]}>`+e.slice(o.index+o[0].length)}var Wf=/\{\{label:(\w+)\|([^}]*)\}\}/g,bw=/\{\{#if field:(\w+)\}\}((?:(?!\{\{#if|\{\{\/if\}\})[\s\S])*?)\{\{\/if\}\}/g;function Xc(e){return[...e.matchAll(Wf)].map(t=>({role:t[1],label:t[2]}))}function ui(e,t,n){let o=new Set(t.map(s=>s.role));for(let s of[...n.hide??[],...Object.keys(n.labels??{})])if(!o.has(s))throw new Error(`${e} has no fact "${s}"`);for(let s of Object.values(n.labels??{}))if(!kn(s))throw new Error(`${e}: bad words for a fact`);if(t.length&&t.every(s=>n.hide?.includes(s.role)))throw new Error(`${e} hides every fact. Take the piece out instead.`)}function Uf(e,t){if(!e.includes(Bc)){if(t?.stamp)throw new Error("Only an ornament stamp takes stamp settings");return e}let n=t?.stamp?.turn;return e.replace(Bc,`data-mw-stamp="${Dc(t?.stamp)}"${n?` data-mw-turn="${n}"`:""}`)}var jf='data-mw-shape=""';function Gf(e,t){if(!t?.shape)return e;if(!e.includes(jf))throw new Error("Only a drawn shape takes shape settings");let n=nr(t.shape);if(n)throw new Error(`Bad shape: ${n}`);return e.replace(jf,`data-mw-shape="${Wc(t.shape)}"`)}function Kc(e,t){let n=new Set(t?.hide??[]);return Gf(Uf(e,t),t).replace(bw,(o,s)=>n.has(s)&&o.includes(`{{label:${s}|`)?"":o).replace(Wf,(o,s,r)=>t?.labels?.[s]!==void 0?_o(t.labels[s]):r)}function qc(e,t){let n=new Set(t?.hide??[]);return Gf(Uf(e,t),t).replace(/<mw-f k="(\w+)">([\s\S]*?)<\/mw-f>/g,(o,s,r)=>n.has(s)?"":r).replace(/<mw-l k="(\w+)">([\s\S]*?)<\/mw-l>/g,(o,s,r)=>t?.labels?.[s]!==void 0?_o(t.labels[s]):r)}var or=e=>typeof e=="string"?e:e.kind,Jc=e=>xn.includes(e),ww={fact:"fact",link:"link"},Zf=e=>typeof e=="string"||e.kind==="text"?void 0:e.style;function vw(e,t){let n=or(t);return Zf(t)?ww[n]:e.blocks[n]}var zo=(e,t)=>t.block??vw(e,t.entry),Yc=e=>e.block?`b:${e.block}`:Zf(e.entry)?`${or(e.entry)}-styled`:or(e.entry);function sr(e,t,n){let o=En.exec(n)?.[2];return o?e.replaceAll(`data-mw-el="${t}@`,`data-mw-el="${t}~${o}@`).replace(/(\s(?:id|for))="([^"]+)"/g,(s,r,i)=>`${r}="${i}-${o}"`).replace(/(\saria-(?:labelledby|describedby|controls|owns))="([^"]+)"/g,(s,r,i)=>`${r}="${i.split(/\s+/).map(a=>`${a}-${o}`).join(" ")}"`).replace(/(\shref)="#([^"]+)"/g,(s,r,i)=>`${r}="#${i}-${o}"`):e}function Qc(e){if(typeof e=="string")throw new Error(`"${e}" needs its settings`);if(e.kind==="text"){if(!As(e.text))throw new Error("Bad words for a text piece");return}if(!kn(e.label))throw new Error(`Bad label for a ${e.kind}`);if(e.kind==="fact"&&!(Number.isInteger(e.field)&&e.field>=1&&e.field<=yp))throw new Error(`Bad field number ${String(e.field)}`);if(e.kind==="link"&&!Ls(e.href))throw new Error("Bad link address");let t=e.kind==="fact"?wp:vp;if(e.style!==void 0&&!Object.hasOwn(t,e.style))throw new Error(`Bad style for a ${e.kind}`)}function rr(e,t,n){return typeof t=="string"?e:e.replace(/\{\{custom:(\w+)\}\}|<mw-cv k="(\w+)"><\/mw-cv>/g,(o,s,r)=>{let i=s??r;if(t.kind==="text"){if(i==="text")return _o(t.text).replace(/\r?\n/g,"<br>");throw new Error(`{{custom:${i}}} does not fit a text piece`)}if(i==="label")return _o(t.label);if(i==="style")return t.style?` mwb-s-${t.style}`:"";if(i==="href"&&t.kind==="link")return _o(t.href);if(i==="value"&&t.kind==="fact")return`<span class="mw-fv" data-mw-empty>${n(t.field)}</span>`;throw new Error(`{{custom:${i}}} does not fit a ${t.kind}`)})}var yw=/\{\{slot:([\w-]+)\}\}/g;function Va(e,t){let n=e.slots??{};for(let s of Object.keys(t.slots??{}))if(!(s in n))throw new Error(`${e.id} has no slot "${s}"`);let o={};for(let[s,r]of Object.entries(n)){let i=t.slots?.[s]??Vn(Ff(r));if(i.pieces.length>Dt)throw new Error(`${e.id} slot "${s}" holds more than ${Dt} pieces`);let a=new Set;for(let l of i.pieces){let c=or(l.entry);if(Ce(l.id)){if(a.has(l.id))throw new Error(`${e.id} slot "${s}" holds "${l.id}" twice`);a.add(l.id);continue}if(!(c in en))throw new Error(`Unknown piece "${c}"`);if(!l.block&&!r.blocks[c])throw new Error(`${e.id} slot "${s}" cannot hold "${c}"`);if(l.block&&!/^[\w-]+$/.test(l.block))throw new Error(`Bad block id ${l.block}`);if(Jc(c)){Qc(l.entry);continue}if(typeof l.entry!="string")throw new Error(`"${c}" takes no settings`);if(a.has(l.id))throw new Error(`${e.id} slot "${s}" holds "${l.id}" twice`);a.add(l.id)}if(i.grid){for(let l of i.pieces)if(!l.cell)throw new Error(`${e.id} slot "${s}": "${l.id}" has no cell`)}o[s]=i}return o}function xw(e,t,n){let o=e.slots?.[t];if(!o)throw new Error(`${e.id} uses {{slot:${t}}} but part.json has no such slot`);if(o.template!==n)throw new Error(`${e.id} slot "${t}" sits in ${n}, not ${o.template}`);return o}function ed(e,t){let n=e.card;if(!n)return;let o=Object.fromEntries(Object.entries(n.zones).filter(([s])=>Fn(n.template,s)===t));if(Object.keys(o).length)return{template:t,openers:t===n.template?n.openers:{},zones:o,...t===n.template&&n.keep?{keep:n.keep}:{},...t===n.template&&n.rest?{rest:n.rest}:{},...t===n.template&&n.panels?{panels:n.panels}:{}}}function Xf(e,t){let n=Object.keys(e.zones)[0],o=Object.fromEntries(Object.entries(t??{}).filter(([s])=>So(s,n)));return Object.keys(o).length?o:void 0}function Kf(e,t,n,o,s,r=!1){let i=ed(n,t),a=i&&Xf(i,o.zones);if(i&&a){let y=td(e,{...n,card:i},a,r,(b,v)=>{let k=zo(v,b),C=sr(s(k),k,b.id);return typeof b.entry!="string"?rr(C,b.entry,A=>`<!-- |field_${A}| -->`):(b.settings&&ui(`${n.id} card ${b.entry}`,Xc(C),b.settings),Kc(C,b.settings))});if(!i.rest?.length)return y;e=y}let l=t==="wrapper"&&!!o.canvas;l&&(e=kw(e,n,o.canvas,s,r));let c=Va(n,o),p=r&&!l&&t==="wrapper"&&Ti(n.section,n.id)&&Object.keys(n.slots??{}).length>0,d=y=>p&&!/^box-/.test(y)&&!n.slots?.[y]?.list,u=`${n.section}/main`,h="";if(p){let{chains:y,openers:b,open:v}=ii(e,n.id,[],n.openers,n.canvasRoot);h=v;for(let[k,C]of b)e.includes(C.open)&&(e=e.replace(C.open,C.open.replace(/^<[a-zA-Z][\w-]*/,A=>`${A} data-mw-piece="${u}/${k}" data-mw-kind="${k}"`)));for(let k of Object.keys(n.slots??{})){let C=Bl.includes(k)?y.get(k)?.at(-1):void 0;C&&e.includes(C.open)&&(e=e.replace(C.open,C.open.replace(/^<[a-zA-Z][\w-]*/,A=>`${A} data-mw-piece="${u}/${k}" data-mw-kind="${k}"`)))}}let f=e,m=new Set;for(;/\{\{slot:/.test(f);)if(f=f.replace(yw,(y,b)=>{if(m.has(b)&&t!=="wrapper")throw new Error(`${n.id} slot "${b}" shows twice`);return m.add(b),w(b)}),m.size>Object.keys(n.slots??{}).length+1)throw new Error(`${n.id}: slots inside slots go too deep`);if(!p)return f;let g=y=>y.replace(/^<([a-zA-Z][\w-]*)/,b=>`${b} data-mw-canvas="${u}" data-mw-canvas-pre`);return h&&f.includes(h)?f.replace(h,g(h)):f.replace(/<([a-zA-Z][\w-]*)/,y=>g(y));function w(y){let b=xw(n,y,t);return Vf(b,c[y],v=>{if(Ce(v.id))return pi(v.id.slice(3));let k=zo(b,v),C=sr(s(k),k,v.id);return typeof v.entry!="string"?rr(C,v.entry,A=>`<!-- |field_${A}| -->`):(v.settings&&ui(`${n.id} slot "${y}" ${v.entry}`,Xc(C),v.settings),Kc(C,v.settings))},r&&!d(y)?`${n.section}/${y}`:void 0,d(y)?u:void 0)}}function kw(e,t,n,o,s){let r=t.slots??{},i=[];for(let[u,h]of Object.entries(r))for(let f of Object.values(h.blocks)){let m=o(f),g=/\{\{slot:([\w-]+)\}\}/.exec(m);g&&i.push({slot:u,holds:g[1],html:m})}let a=ii(e,t.id,i,t.openers,t.canvasRoot),l=u=>Object.keys(r).find(h=>r[h].default.includes(u))??Object.keys(r).find(h=>!!r[h].blocks[u]),c=new Set,p=u=>{if(c.has(u.id))throw new Error(`${t.id} canvas holds "${u.id}" twice`);return c.add(u.id),d(u)},d=u=>{let h=or(u.entry),f=a.openers.get(u.id);if(f&&h===u.id)return{html:f.html,chain:f.chain};if(h===u.id&&r[u.id]&&a.chains.get(u.id)?.length){let v=a.chains.get(u.id),k=v[v.length-1];return{html:`${k.open}${k.close||`</${k.tag}>`}`,chain:v.slice(0,-1)}}if(Ce(u.id))return{html:pi(u.id.slice(3)),chain:[]};if(!(h in en))throw new Error(`Unknown piece "${h}"`);let m=u.block?Object.keys(r)[0]:l(h),g=m?r[m]:void 0;if(!m||!g||!u.block&&!g.blocks[h])throw new Error(`${t.id} has no place for "${h}"`);if(u.block&&!/^[\w-]+$/.test(u.block))throw new Error(`Bad block id ${u.block}`);let y=zo(g,u),b=sr(o(y),y,u.id).replace(/\s*\{\{slot:([\w-]+)\}\}\s*/g,(v,k)=>r[k]?.list?v:"");if(Jc(h))Qc(u.entry),b=rr(b,u.entry,v=>`<!-- |field_${v}| -->`);else{if(typeof u.entry!="string")throw new Error(`"${h}" takes no settings`);u.settings&&ui(`${t.id} canvas ${u.entry}`,Xc(b),u.settings),b=Kc(b,u.settings)}return{html:Oc(b,h),chain:a.chains.get(m)??[]}};return t.phoneMenu&&(a.after=Sw(a.after,t,n,u=>d(u).html)),df(a,n,p,s?`${t.section}/main`:void 0)}function td(e,t,n,o,s){let r=t.card,i=Object.fromEntries(Object.entries(t.slots??{}).filter(([,f])=>f.template===r.template)),a=Object.fromEntries((r.keep??[]).map(f=>[`keep:${f}`,{class:f,after:!0}])),l=Object.fromEntries((r.rest??[]).map(f=>[`rest:${f}`,{class:f,tail:!0}])),c=ii(e,t.id,[],{...r.openers,...a,...l}),p=f=>Object.keys(i).find(m=>i[m].default.includes(f))??Object.keys(i).find(m=>!!i[m].blocks[f]),d=new Set,u=f=>{if(d.has(f.id))throw new Error(`${t.id} card holds "${f.id}" twice`);d.add(f.id);let m=or(f.entry),g=c.openers.get(f.id);if(g&&m===f.id)return{html:g.html,chain:g.chain};if(xe(f)&&m===f.id&&i[f.id]&&c.chains.get(f.id)?.length){let b=c.chains.get(f.id),v=b[b.length-1];return{html:`${v.open}${v.close||`</${v.tag}>`}`,chain:b.slice(0,-1)}}if(Ce(f.id))return{html:pi(f.id.slice(3)),chain:[]};if(!(m in en))throw new Error(`Unknown piece "${m}"`);let w=f.block?Object.keys(i)[0]:p(m),y=w?i[w]:void 0;if(!w||!y||!f.block&&!y.blocks[m])throw new Error(`${t.id} has no place for "${m}"`);if(f.block&&!/^[\w-]+$/.test(f.block))throw new Error(`Bad block id ${f.block}`);if(Jc(m))Qc(f.entry);else if(typeof f.entry!="string")throw new Error(`"${m}" takes no settings`);return{html:s(f,y,w),chain:c.chains.get(w)??[]}};for(let[f]of Object.entries(r.openers))if(f==="post"&&!Object.values(n).some(m=>m?.pieces.some(g=>g.id==="post"&&!g.hidden)))throw new Error(`${t.id}: the post text must stay on the card`);let h=Object.fromEntries(Object.entries(r.zones).flatMap(([f,m])=>{let g=Qs(c.kids,m);return g?[[f,g]]:[]}));return uf(c,n,u,o?t.section:void 0,h)}function Sw(e,t,n,o){let s=t.phoneMenu,r=mo(e,`${t.id} phone menu`),i=u=>{for(let h of u){if(h.t!=="el")continue;if((/\sclass=(["'])([\s\S]*?)\1/.exec(h.open)?.[2]??"").split(/\s+/).includes(s.list))return h;let f=i(h.kids);if(f)return f}return null},a=i(r);if(!a)throw new Error(`${t.id}: no phone menu .${s.list}`);let l=new Map(n.pieces.map(u=>[u.id,u])),c=[];for(let u of In(n)){let h=l.get(u);if(h.phone?.hide||xe(h)||Ce(h.id))continue;let f=o(h).trim();!/^<a\b/.test(f)&&!/data-mw-switcher/.test(f)||c.push(h.who==="member"?`<div class="m-<!-- |g_id| -->">${f}</div>`:h.who==="guest"?`<div class="g-<!-- |g_id| -->" style="display: none;">${f}</div>`:f)}let p=0,d=[];for(let u of a.kids)u.t==="el"&&p>=s.keep||(u.t==="el"&&p++,d.push(u));return d.push({t:"raw",raw:`<div class="${s.section}">
${c.join(`
`)}
</div>
`}),a.kids=d,a.open=a.open.replace(/^<([a-zA-Z][\w-]*)/,u=>`${u} data-mw-phonemenu`),Ft(r)}function ja(e,t,n,o=!1,s=()=>{},r=!1){if(!e.includes("<mw-slotset"))return e;!r&&t.card?.root&&(e=Ew(e,t,d=>ja(d,t,n,o,s,!0)));let i=Va(t,n),a=t.card,l=a&&ed(t,a.template),c=l&&Xf(l,n.zones);if(l&&c){let d=Object.entries(t.slots??{}).filter(([,u])=>u.template===l.template).map(([u])=>u);if(d.some(u=>e.includes(`<mw-slotset n="${u}">`))){let u=new Map,h=[],f=e.replace(/<mw-slotset n="([\w-]+)">([\s\S]*?)<\/mw-slotset>/g,(y,b,v)=>d.includes(b)?(u.set(b,v),`{{slot:${b}}}`):(h.push(y),`<mw-hold i="${h.length-1}"></mw-hold>`)),m=td(f,{...t,card:l},c,o,(y,b,v)=>{let k=u.get(v)??"",C=new Map;for(let ve of k.matchAll(/<mw-b k="([\w:-]+)">([\s\S]*?)<\/mw-b>/g))C.set(ve[1],ve[2]);let A=/<mw-fieldvals>([\s\S]*?)<\/mw-fieldvals>/.exec(k)?.[1],L=A?JSON.parse(A):{},V=y,U=zo(b,V),ne=sr(C.get(Yc(V))??(y.block?s(y.block):void 0)??"",U,y.id);return typeof y.entry!="string"?rr(ne,y.entry,ve=>L[ve]??""):(y.settings&&ui(`${t.id} card ${y.entry}`,[...ne.matchAll(/<mw-f k="(\w+)">/g)].map(ve=>({role:ve[1],label:""})),y.settings),qc(ne,y.settings))}),g=a&&{...a,zones:Object.fromEntries(Object.entries(a.zones).filter(([y])=>!(y in l.zones)))},w=m.replace(/\{\{slot:([\w-]+)\}\}/g,(y,b)=>u.has(b)?`<mw-slotset n="${b}">${u.get(b)}</mw-slotset>`:y);return ja(w.replace(/<mw-hold i="(\d+)"><\/mw-hold>/g,(y,b)=>h[Number(b)]),{...t,card:g&&Object.keys(g.zones).length?g:void 0},n,o,s)}}let p=new Map;return a&&(e=Cw(e,t,n,o,s,p)),o&&l&&!c&&_s(t.id)&&(e=$w(e,{...t,card:l},p)),e.replace(/<mw-slotset n="([\w-]+)">([\s\S]*?)<\/mw-slotset>/g,(d,u,h)=>{let f=new Map;for(let b of h.matchAll(/<mw-b k="([\w:-]+)">([\s\S]*?)<\/mw-b>/g))f.set(b[1],b[2]);let m=/<mw-fieldvals>([\s\S]*?)<\/mw-fieldvals>/.exec(h)?.[1],g=m?JSON.parse(m):{},w=i[u];if(!w)throw new Error(`${t.id} has no slot "${u}"`);let y=t.slots[u];return Vf(y,w,b=>{if(Ce(b.id))return pi(b.id.slice(3));let v=zo(y,b),k=sr(f.get(Yc(b))??(b.block?s(b.block):void 0)??"",v,b.id);return typeof b.entry!="string"?rr(k,b.entry,C=>g[C]??""):(b.settings&&ui(`${t.id} slot "${u}" ${b.entry}`,[...k.matchAll(/<mw-f k="(\w+)">/g)].map(C=>({role:C[1],label:""})),b.settings),qc(k,b.settings))},o&&!p.has(u)?`${t.section}/${u}`:void 0,p.has(u)?`${t.section}/${p.get(u)}`:void 0)})}function Cw(e,t,n,o,s,r){let i=t.card;for(let[a,l]of Object.entries(i.zones)){let c=Fn(i.template,a);if(c===i.template)continue;let p=Object.entries(t.slots??{}).filter(([,g])=>g.template===c).map(([g])=>g),d=Math.min(...p.map(g=>e.indexOf(`<mw-slotset n="${g}">`)).filter(g=>g>=0));if(!Number.isFinite(d))continue;let u=[...e.slice(0,d).matchAll(/<([a-zA-Z][\w-]*)\b[^>]*\sclass=(["'])([^"']*)\2[^>]*>/g)].filter(g=>g[3].split(/\s+/).includes(l)),h=u[u.length-1];if(!h||h[0].includes("data-mw-canvas")||h[0].includes("data-mw-card"))continue;let f=n.zones?.[a],m=ed(t,c);if(f&&m){let g=new Map,w=[],y=e.replace(/<mw-slotset n="([\w-]+)">([\s\S]*?)<\/mw-slotset>/g,(C,A,L)=>p.includes(A)&&!g.has(A)?(g.set(A,L),`{{slot:${A}}}`):(w.push(C),`<mw-hold i="${w.length-1}"></mw-hold>`)),b=y.indexOf(h[0]),v=qf(y,b,h[1]),k=td(y.slice(b,v),{...t,card:m},{[a]:f},o,(C,A,L)=>{let V=g.get(L)??"",U=new Map;for(let X of V.matchAll(/<mw-b k="([\w:-]+)">([\s\S]*?)<\/mw-b>/g))U.set(X[1],X[2]);let ne=/<mw-fieldvals>([\s\S]*?)<\/mw-fieldvals>/.exec(V)?.[1],ve=ne?JSON.parse(ne):{},ye=C,_=zo(A,ye),B=sr(U.get(Yc(ye))??(C.block?s(C.block):void 0)??"",_,C.id);return typeof C.entry!="string"?rr(B,C.entry,X=>ve[X]??""):qc(B,C.settings)});e=(y.slice(0,b)+k+y.slice(v)).replace(/<mw-hold i="(\d+)"><\/mw-hold>/g,(C,A)=>w[Number(A)])}else if(o&&_s(t.id)){for(let w of p)r.set(w,a);let g=h.index;e=e.slice(0,g)+h[0].replace(/^<[a-zA-Z][\w-]*/,w=>`${w} data-mw-canvas="${t.section}/${a}" data-mw-canvas-pre`)+e.slice(g+h[0].length)}}return e}function Ew(e,t,n){let o=t.card,s=Object.entries(t.slots??{}).filter(([,p])=>p.template===o.template).map(([p])=>p),r=[],i=e.replace(/<mw-slotset n="([\w-]+)">[\s\S]*?<\/mw-slotset>/g,(p,d)=>(r.push(p),`<mw-hold i="${r.length-1}"${s.includes(d)?" mine":""}></mw-hold>`)),a=p=>p.replace(/<mw-hold i="(\d+)"( mine)?><\/mw-hold>/g,(d,u)=>r[Number(u)]),l="",c=i;for(;;){let p=c.search(/<mw-hold i="\d+" mine>/);if(p<0)break;let d=[...c.slice(0,p).matchAll(/<([a-zA-Z][\w-]*)\b[^>]*\sclass=(["'])([^"']*)\2[^>]*>/g)].filter(m=>m[3].split(/\s+/).includes(o.root)),u=d[d.length-1];if(!u)break;let h=u.index,f=qf(c,h,u[1]);if(f<=p)break;l+=a(c.slice(0,h))+n(a(c.slice(h,f))),c=c.slice(f)}return l+a(c)}function qf(e,t,n){let o=new RegExp(`<(/?)${n}\\b[^>]*>`,"gi");o.lastIndex=t;let s=0;for(let r=o.exec(e);r;r=o.exec(e))if(s+=r[1]?-1:1,s===0)return r.index+r[0].length;throw new Error(`no close for <${n}>`)}function $w(e,t,n){let o=t.card,s=Object.entries(t.slots??{}).filter(([,m])=>m.template===o.template).map(([m])=>m);if(!s.some(m=>e.includes(`<mw-slotset n="${m}">`)))return e;let r=[],i=e.replace(/<mw-slotset n="([\w-]+)">[\s\S]*?<\/mw-slotset>/g,(m,g)=>(r.push(m),s.includes(g)?`{{slot:${g}}}<mw-hold i="${r.length-1}"></mw-hold>`:`<mw-hold i="${r.length-1}"></mw-hold>`)),a=ii(i,t.id,[],o.openers),l=new Map(Object.entries(o.zones).map(([m,g])=>[g,m])),c=m=>{for(let g=m.length-1;g>=0;g--)for(let w of(/\sclass=(["'])([\s\S]*?)\1/.exec(m[g].open)?.[2]??"").split(/\s+/))if(l.has(w))return l.get(w)},p=new Map,d=(m,g)=>p.set(m,[...p.get(m)??[],g]),u={t:"el",open:a.open};for(let m of s){let g=c([u,...a.chains.get(m)??[]]);g&&n.set(m,g)}for(let[m,g]of a.openers){let w=mo(g.html,t.id)[0],y=c([u,...g.chain,...w&&w.t==="el"?[w]:[]])??o.openers[m]?.zone;y&&d(g.open,`data-mw-piece="${t.section}/${y}/${m}" data-mw-kind="${m}"`)}let h=mo(i,t.id);for(let[m,g]of Object.entries(o.zones)){let w=Qs(h,g);if(w){d(w.open,`data-mw-canvas="${t.section}/${m}" data-mw-canvas-pre`);for(let[y,b]of Object.entries(o.panels??{})){let v=Qs(w.kids,b);v&&d(v.open,`data-mw-piece="${t.section}/${m}/${y}" data-mw-kind="${y}"`)}}}let f=i;for(let[m,g]of p)f=f.replace(m,m.replace(/^<[a-zA-Z][\w-]*/,w=>`${w} ${g.join(" ")}`));return f.replace(/\{\{slot:[\w-]+\}\}/g,"").replace(/<mw-hold i="(\d+)"><\/mw-hold>/g,(m,g)=>r[Number(g)])}function Yf(e,t,n,o){if(!e.slots)return t;let s=Va(e,n),r=new Set;for(let[a,l]of Object.entries(s))for(let c of l.pieces)Ce(c.id)||r.add(zo(e.slots[a],c));for(let a of[n.canvas,...Object.values(n.zones??{})])for(let l of a?.pieces??[])l.block&&!l.hidden&&/^[\w-]+$/.test(l.block)&&r.add(l.block);let i=[...r].sort().map(o).filter(a=>a.trim());return i.length?[t,...i].join(`
`):t}function Jf(e,t,n){let o={...e.fields};if(!e.slots)return o;let s=Va(e,t);for(let[r,i]of Object.entries(s))for(let a of i.pieces){if(Ce(a.id))continue;let l=a.entry,c=typeof l=="string"?a.settings:void 0;for(let[p,d]of Object.entries(n(zo(e.slots[r],a))??{}))c?.hide?.includes(p)||(o[p]=c?.labels?.[p]?{...d,label:c.labels[p]}:d);typeof l!="string"&&l.kind==="fact"&&(o[`field_${l.field}`]={label:`${l.label} (field ${l.field})`,kind:"text"})}return o}function Qf(e){return Object.values(e.covers??{}).some(t=>t?.fill==="field")}var eg=e=>e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;");function tg(e){let t=Wo[e];return t.size==="large"?`<div class='button-large${e==="closed"?" closed":""}'>${t.label}</div>`:`<span class='button-small'>${t.label}</span>`}function Lw(e,t){let n=Wo[e],o=eg(t?.words?.trim()||n.label),s=t?.emoji?.trim(),r=t&&s&&$i(s)?t.show:"words";if(r==="words"&&o===n.label)return tg(e);let i=n.size==="large"?"div":"span",a=[n.size==="large"?"button-large":"button-small",e==="closed"?"closed":"","mw-btn",r==="emoji"?"mw-btn-emoji":""].filter(Boolean).join(" "),l=r==="words"?"":`<span class='mw-btn-icon' aria-hidden='true'>${eg(s)}</span>`,c=r==="emoji"?`<span class='mw-btn-sr'>${o}</span>`:r==="both"?` <span class='mw-btn-words'>${o}</span>`:o;return`<${i} class='${a}' data-mw-btn='${e}'>${l}${c}</${i}>`}function ng(e,t){if(!t)return e;for(let n of Ei){let o=Lw(n,t[n]),s=tg(n);o!==s&&(e=Aw(e,s,o))}return e}function Aw(e,t,n){return e.split(t).join(n).split(t.replace(/'/g,'"')).join(n)}var Mw=/ ?data-mw-el="([^"]*)"(?=\s*\/?>)/g;function og(e,t){return t==="all"?e:e.replace(Mw,(n,o)=>t.has(o)?n:"")}function sg(e,t,n,o={}){let s={};for(let y of Je){let b=e.parts[y].part,v=t.parts[b];if(!v)throw new Error(`Preview data for ${b} is not loaded`);if(v.manifest.section!==y)throw new Error(`${b} is a ${v.manifest.section} part, not ${y}`);s[y]=v}let r=e.layout?.page,i=Kd(r);i&&(s.header={...s.header,manifest:Ha(s.header.manifest,r)});let a=Object.fromEntries(Je.map(y=>{let b=s[y];return[y,{manifest:b.manifest,css:Yf(b.manifest,b.css,zs(e,y),v=>b.blocks[v]?.css??t.blocks?.[v]?.css??"")}]})),l=Pf(e,a,{...t.base,wrapper:""}),c=y=>s[y].pages[n],p={...t.page.cores,"core-CSS":`<style>
${l.css}
</style>`};if(o.markPieces){let y=b=>`<mw-mark data-k="${b}" style="display:block;height:0;margin:0"></mw-mark>`;p["core-BOARD_HEADER"]=`${y("ad")}${p["core-BOARD_HEADER"]??""}${y("adend")}`,p["core-COPYRIGHT"]!==void 0&&(p["core-COPYRIGHT"]=`${y("cr")}${p["core-COPYRIGHT"]}${y("crend")}`)}let d=zf(e.layout),u={};for(let y of["header","navigation"]){let b=Je.find(A=>s[A].manifest.slot===y),v=b?c(b)?.wrapper:void 0,k=v!==void 0&&b==="header"?v+i:v;if(!b||!k)continue;let C=s[b];u[y]=Kf(k,"wrapper",C.manifest,zs(e,b),A=>t.page.blocks?.[A]??C.blocks[A]?.html??t.blocks?.[A]?.html??"",o.markPieces).replaceAll("<!-- |g_id| -->","2")}let h=Zc(u,d),f=y=>h[y]!==void 0?Po(h[y],e,p):"",m=Je.map(y=>{let b=c(y)?.crumbs;return b?Po(b,e,p):""}).join(""),g=t.page.board.replace(/<mw-region s="(\w+)" i="(\d+)"><\/mw-region>/g,(y,b,v)=>{let k=c(b),C=k?.regions[Number(v)];if(C===void 0)throw new Error(`${s[b].manifest.id} has no region ${v} on the ${n} page`);let A=b,L=ja(C,s[A].manifest,zs(e,A),o.markPieces,V=>t.blocks?.[V]?.html);return Po(Zc({r:L},d).r,e,k.values)}),w=Po(t.page.shell,e,{...l.raw,...p,"core-BOARD":g,..._f(e,s.navigation.manifest,{header:f("header"),navigation:f("navigation"),crumbs:m},o.markPieces),"license-comment":""});return w=og(w,o.inspect?"all":qm(e)),e.tokens.menuIcons||(w=Vm(w)),w=ng(w,e.tokens.buttons),o.theme&&(w=w.replace("<html",`<html data-theme="${o.theme}"${o.extra?` data-mw-theme="x${o.extra}"`:""}`)),{html:w,issues:l.issues}}var rg="A-Za-z0-9_-",nd=/(\sclass\s*=\s*)(["'])([^"']*)\2/gi,Wa=/(<style\b[^>]*>)([\s\S]*?)(<\/style>)/gi;function ig(e,t){return e.replace(/\/\*[\s\S]*?\*\/|url\([^)]*\)|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\.(-?[A-Za-z_][A-Za-z0-9_-]*)/g,(n,o)=>o?`.${t(o)}`:n)}function ag(e,t=Math.random){let n=new Set;for(let u of e.matchAll(nd))for(let h of u[3].split(/\s+/))h&&n.add(h);let o=new Set,s=[];for(let u of e.matchAll(Wa)){ig(u[2],h=>(o.add(h),h));for(let h of u[2].matchAll(/\[class\s*[*^$|~]?=\s*["']?([^"'\]]+)["']?\s*\]/g))s.push(h[1])}let r=e.replace(Wa,"").replace(nd," "),i=u=>new RegExp(`(^|[^${rg}])${u.replace(/[-]/g,"\\-")}($|[^${rg}])`).test(r),a={},l=new Map,c=new Set([...n,...o]);for(let u of n){if(!o.has(u)||/^\d/.test(u)||s.some(f=>u.includes(f))||i(u))continue;let h;do h="x"+Math.floor(t()*36**5).toString(36).padStart(5,"0");while(c.has(h));c.add(h),l.set(u,h),a[h]=u}let p=u=>l.get(u)??u;return{html:e.replace(nd,(u,h,f,m)=>`${h}${f}${m.split(/(\s+)/).map(p).join("")}${f}`).replace(Wa,(u,h,f,m)=>h+ig(f,p)+m),map:a}}function lg(e){return e.replace(Wa,(t,n,o,s)=>{let r=o.replace(/\/\*[\s\S]*?\*\/|url\([^)]*\)|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'/g,i=>i.startsWith("/*")?"":i);return n+r.replace(/\n\s*\n+/g,`
`).trim()+s})}var Tw={wrapper:"details for the whole page",cat_head:"category details",subf_head:"subforum details",forum_row:"forum details",redirect_row:"redirect forum details",topic_list_head:"topic list details",topic_row:"topic details",post_row:"post details",mini_profile:"the poster's details",profile:"profile details",memberlist_head:"member list details",memberlist_row:"member details",board_stats:"board stats"},Ow=["wrapper","profile","memberlist_row","mini_profile","post_row"],wn="Can't go here.";function Ua(e){return{fits:[...e.fits],...e.fields.length?{fields:!0}:{},...e.macros.some(t=>t.startsWith("<%"))?{frame:!0}:{}}}function od(e,t){if(e.fields&&!Ow.includes(t))return`${wn} Profile fields only show in posts, profiles, the member list and the page frame.`;if(e.frame)return`${wn} This piece only works in the page frame.`;let n=e.fits.find(s=>s!==t)??e.fits[0],o=n?Tw[n]:void 0;return o?`${wn} This piece shows ${o}.`:`${wn} This spot does not take this piece.`}function ir(e,t,n){if(!e)return;e.hide&&!e.hide.every(s=>/^\w+$/.test(s))&&n("Unknown fact"),e.labels&&!Object.entries(e.labels).every(([s,r])=>/^\w+$/.test(s)&&kn(r))&&n("A label needs 1 to 40 characters, with no < or >");let o={};if(e.hide?.length&&(o.hide=[...e.hide]),e.labels&&Object.keys(e.labels).length&&(o.labels={...e.labels}),e.stamp){t in Go||n("Only an ornament stamp takes these settings");let s=e.stamp,r={};s.family!==void 0&&(yo.includes(s.family)?r.family=s.family:n("Unknown ornament style")),s.seed!==void 0&&(Number.isInteger(s.seed)&&s.seed>=0&&s.seed<=Ai?r.seed=s.seed:n("Unknown design")),s.ornate!==void 0&&(typeof s.ornate=="number"&&s.ornate>=0&&s.ornate<=1?r.ornate=Math.round(s.ornate*100)/100:n("Detail runs from 0 to 1")),s.turn!==void 0&&(Number.isInteger(s.turn)&&s.turn>=1&&s.turn<=3?r.turn=s.turn:n("Unknown turn")),t!=="orncorner"&&(r.turn??0)>1&&n("Only a corner turns to every corner"),(t==="orncenter"||t==="ornmark")&&delete r.turn,Object.keys(r).length&&(o.stamp=r)}if(e.shape){t.replace(/~\d+$/,"")!=="shapecustom"&&n("Only a drawn shape takes a shape");let s=nr(e.shape);s&&n(s),o.shape=structuredClone(e.shape)}return Object.keys(o).length?o:void 0}var hi=class extends Error{},de=e=>{throw new hi(e)},Rw=(e,t)=>n=>{if(!n||!Os(n.slot))return!1;let o=e.parts[n.section]?.part;return!!o&&(!!e.layout?.canvases?.[`${o}/${n.slot}`]||!!t.canvases?.[`${o}/${n.slot}`])},Qe=e=>e==="navigation"?"menu bar":e==="header"?"header":e==="postRow"?"post":e==="index"?"forum row":e==="profile"?"profile":e==="topicList"?"topic row":e==="memberList"?"member row":e==="boardStats"?"board stats":"card",_w=19,Pw=.25,Iw=4,zw=e=>Ap(tt(e))/tt(e);function pn(e,t,n=mt){let o=e.parts[t]?.card,s=n===mt?"wrapper":o?Fn(o,n):void 0,r=n===mt?[]:e.parts[t]?.restSlots??[];return Object.entries(e.parts[t]?.slots??{}).filter(([i,a])=>a.template===s&&!/^box-/.test(i)&&!a.list&&!r.includes(i))}function Qn(e,t,n){return xe(n)&&e.parts[t]?.slots[n.id]?"panel":e.parts[t]?.openers?.includes(n.id)&&(typeof n.entry=="string"?n.entry:n.entry.kind)===n.id?"menu":null}var Nw=(e,t,n=mt)=>n===mt?Object.entries(e.parts[t]?.slots??{}).filter(([o,s])=>s.template==="wrapper"&&!/^box-/.test(o)):pn(e,t,n);function ad(e,t,n,o,s=mt){let r=e.parts[t]?.part;if(!r)return de("There is no part here");let i=`${r}/${s}`,a=e.layout?.canvases?.[i];!a&&s!==mt&&Dn(e.layout?.canvases,r).some(c=>So(c,s))&&de(`The ${Qe(t)} has no ${Nn[s]?.toLowerCase()??"such zone"}`);let l=a??(s===mt?Bw(e,t,r,i,n,o):Fw(e,t,r,s,n,o));return{key:i,part:r,section:t,zone:s,canvas:structuredClone(l)}}var Mt=(e,t,n,o)=>ad(e,t.section,n,o,t.slot);function Fw(e,t,n,o,s,r){let i=Wt.filter(d=>s.canvases?.[`${n}/${d}`]&&So(d,o));if(!i.length||!s.parts[n]?.card)return de(`This ${Qe(t)} can't be placed freely yet`);if(!i.includes(o))return de(`The ${Qe(t)} has no such zone`);let a=Object.fromEntries(i.map(d=>[d,structuredClone(s.canvases[`${n}/${d}`])])),l=a[o]?.pieces.some(xe);for(let d of l?[]:r?.cells??[]){let u=a[o],h=u.pieces.find(m=>m.id===d.id),f=$t({x:d.cell.c-1,y:d.cell.r-1,w:d.cell.w,h:d.cell.h},tt(u));h&&(h.frame={...f,...Bn(h)?{h:h.frame.h}:{}})}let c=d=>i.find(u=>a[u].pieces.some(h=>h.id===d)),p=Object.fromEntries(i.map(d=>[d,[]]));for(let[d,u]of pn(s,n,o)){let h=an(e,t,u,d).pieces,f=h.map(m=>c(m.id)).find(Boolean)??u.default.map(c).find(Boolean)??i[0];for(let m of h){if(Ce(m.id)||i.some(b=>p[b].some(v=>v.id===m.id)))continue;let g=c(m.id)??f,w=a[g].pieces.find(b=>b.id===m.id),y=Math.max(0,...a[g].pieces.map(b=>jt(b.frame)),...p[g].map(b=>jt(b.frame)));p[g].push({id:m.id,entry:structuredClone(m.entry),frame:w?{...w.frame}:$t({x:0,y,w:12,h:4},tt(a[g])),...w?.ratio?{ratio:w.ratio}:{},...m.block?{block:m.block}:{},...m.settings?{settings:structuredClone(m.settings)}:{},...m.hidden?{hidden:!0}:{},...m.phone?{phone:{...m.phone}}:{},...m.layer?{layer:m.layer}:{}})}}for(let d of i)for(let u of a[d].pieces)Qn(s,n,u)&&!p[d].some(h=>h.id===u.id)&&p[d].push(structuredClone(u));for(let d of i)for(let u of a[d].pieces)u.id.includes("~")&&!i.some(h=>p[h].some(f=>f.id===u.id))&&p[d].push(structuredClone(u));for(let[d]of pn(s,n,o))delete e.layout?.boxes[Ut(n,d)];e.layout??={boxes:{}},e.layout.canvases??={};for(let d of i)d!==o&&(e.layout.canvases[`${n}/${d}`]={pieces:p[d],...a[d].cols?{cols:a[d].cols}:{}});return{pieces:p[o],...a[o].cols?{cols:a[o].cols}:{}}}function Bw(e,t,n,o,s,r){let i=s.canvases?.[o];if(!i)return de(`This ${Qe(t)} can't be placed freely yet`);let a=structuredClone(i);for(let d of r?.cells??[]){let u=a.pieces.find(f=>f.id===d.id),h=$t({x:d.cell.c-1,y:d.cell.r-1,w:d.cell.w,h:d.cell.h},tt(a));u?u.frame=h:a.pieces.push({id:d.id,entry:d.id,frame:h})}let l=new Map(a.pieces.map(d=>[d.id,d])),c=[],p=Math.max(0,...a.pieces.map(d=>jt(d.frame)));for(let[d,u]of pn(s,n))for(let h of an(e,t,u,d).pieces){if(Ce(h.id)||c.some(g=>g.id===h.id))continue;let f=l.get(h.id),m=f?{...f.frame}:{x:0,y:p,w:12,h:4};f||(p+=4),c.push({id:h.id,entry:structuredClone(h.entry),frame:m,...f?.ratio?{ratio:f.ratio}:{},...h.block?{block:h.block}:{},...h.settings?{settings:structuredClone(h.settings)}:{},...h.hidden?{hidden:!0}:{},...h.phone?{phone:{...h.phone}}:{},...h.layer?{layer:h.layer}:{},...u.who?{who:u.who}:f?.who?{who:f.who}:{}})}for(let d of a.pieces)Qn(s,n,d)&&!c.some(u=>u.id===d.id)&&c.push(structuredClone(d));for(let[d]of pn(s,n))delete e.layout?.boxes[Ut(n,d)];return{pieces:c,...a.cols?{cols:a.cols}:{}}}function cg(e,t,n){let o=e.layout?.canvases?.[t];o&&(o.pieces=o.pieces.filter(s=>s.id!==n))}function at(e,t){e.layout??={boxes:{}},e.layout.canvases??={},e.layout.canvases[t.key]=t.canvas}function Bt(e,t){return e.canvas.pieces.find(n=>n.id===t)??de("That piece is gone")}function Dw(e,t,n,o=mt){if(Qn(e,t,n))return null;let s=Nw(e,t,o).map(([,r])=>Rr(e,r,n));return s.includes(null)?null:s[0]??"does not take it"}var rd=(e,t,n)=>e.ratio?Math.max(1,Math.round(t*zw(n)/e.ratio/xo)):void 0;function dg(e,t,n,o){let s=Bt(e,t),r=xe(s)?ko(e.canvas,t):[],i=s.frame;s.frame=$t({...i,x:n,y:o},tt(e.canvas)),r.length||(s.frame=Wl(e.canvas,s.id,s.frame,Bn(s)).frame);let a=s.frame.x-i.x,l=s.frame.y-i.y;for(let p of r){let d=Bt(e,p);d.frame=$t({...d.frame,x:d.frame.x+a,y:d.frame.y+l},tt(e.canvas))}let c=e.canvas.pieces.filter(p=>p!==s&&!p.hidden&&!r.includes(p.id)&&xe(p)===xe(s)&&ro(p,s)&&Za(p.frame,s.frame)).map(Vt);c.length&&Math.max(...c)>=Vt(s)&&(s.layer=Tr(s,Math.max(...c)+1),(s.layer===0||xe(s)&&s.layer===-1)&&delete s.layer)}var id=e=>new Set(e.canvas.pieces.map(t=>t.id));function Ga(e,t){let n=id(e);if(je(t)){if(!n.has(t))return t;for(let o=2;o<=_w;o++)if(!n.has(`${t}~${o}`))return`${t}~${o}`;return de(`The ${Qe(e.section)} has this piece as many times as it can`)}for(let o=1;o<=Ts;o++)if(!n.has(`c${o}`))return`c${o}`;return de(`The ${Qe(e.section)} holds as many pieces as it can`)}function sd(e,t,n,o){o.kind!=="cell"&&de(`Drop it on the ${Qe(e.section)} where it shows`);let s=Dw(t,e.part,n,e.zone);s&&de(`The ${Qe(e.section)} ${s}`),e.canvas.pieces.length>=Ts&&de(`The ${Qe(e.section)} holds as many pieces as it can`),Bn(n)&&(e.zone==="top"||e.zone==="bottom")&&!t.parts[e.part]?.growBars?.includes(e.zone)&&de(`The ${Nn[e.zone].toLowerCase()} is for short pieces. Put this in a column.`);let r=o.cell;n.frame=$t({x:r.c-1,y:r.r-1,w:r.w,h:rd(n,r.w,e.canvas)??r.h},tt(e.canvas)),n.frame=Wl(e.canvas,n.id,n.frame,Bn(n)).frame,n.layer=Tr(n,Math.max(-1,...e.canvas.pieces.filter(i=>!i.hidden&&!xe(i)&&ro(i,n)&&Za(i.frame,n.frame)).map(Vt))+1),(n.layer===0||xe(n)&&n.layer===-1)&&delete n.layer,e.canvas.pieces.push(n)}var Za=(e,t)=>e.x<t.x+t.w&&t.x<e.x+e.w&&e.y<t.y+t.h&&t.y<e.y+e.h;function Hw(e,t){for(let[n,o]of Object.entries(e.parts))if(o)for(let s of[mt,...Wt]){let r=`${o.part}/${s}`,i=e.layout?.canvases?.[r]?.pieces.find(a=>a.id===`el:${t}`);if(i)return{section:n,key:r,piece:i}}return null}function jw(e,t,n,o,s=mt){let r=pn(t,o,s),i=t.elements?.[n.replace(/~\d{1,2}@/,"@")];if(r.some(([c])=>i?.inner?.includes(`${o}/${c}`)))return"That spot is inside it";let a=r.map(([c,p])=>Pr(e,t,n,o,c,p));if(a.includes(null))return null;let l=a[0]??"";return l.startsWith("stays in")?"It stays with the rest of its template":l.startsWith("is read by a script")?"The skin's script looks for it where it is":"This part stays where it is"}function Vw(e,t){let n=Ir(e,t);if(!n||!e.layout)return;let o=e.layout.boxes[n.key];o.pieces=o.pieces.filter(s=>s.id!==`el:${t}`),n.key.startsWith("el:")&&!o.pieces.length&&delete e.layout.boxes[n.key]}function ug(e,t,n,o,s){let r=Rw(e,n),i="piece"in t?t.piece:void 0,a="target"in t?t.target:void 0;if(t.t==="dropEl"||t.t==="hideEl"||t.t==="showEl"){let l=Hw(e,t.el);if(t.t==="dropEl"&&r(t.target.slot)){t.target.kind!=="cell"&&de(`Drop it on the ${Qe(t.target.slot.section)} where it shows`);let c=t.target,p=Mt(e,c.slot,n,c.fine);if(l&&l.key===p.key)return dg(p,`el:${t.el}`,c.cell.c-1,c.cell.r-1),at(e,p),!0;n.elements||de("This library cannot move elements");let d=jw(e,n,t.el,p.part,p.zone);d&&de(d),p.canvas.pieces.length>=Ts&&de(`The ${Qe(p.section)} holds as many pieces as it can`),l&&cg(e,l.key,`el:${t.el}`),Vw(e,t.el);let u={id:`el:${t.el}`,entry:Yo,frame:$t({x:c.cell.c-1,y:c.cell.r-1,w:c.cell.w,h:c.cell.h},tt(p.canvas))};return u.layer=Tr(u,Math.max(-1,...p.canvas.pieces.filter(h=>!h.hidden&&!xe(h)&&Za(h.frame,u.frame)).map(Vt))+1),u.layer===0&&delete u.layer,p.canvas.pieces.push(u),at(e,p),!0}return l?t.t==="dropEl"?(cg(e,l.key,`el:${t.el}`),!1):((t.t==="hideEl"?l.piece.hidden:!l.piece.hidden)&&de(t.t==="hideEl"?"It is hidden already":"It shows already"),t.t==="hideEl"?l.piece.hidden=!0:delete l.piece.hidden,!0):!1}if(!r(i)&&!r(a?.slot)&&!(t.t==="reset"&&r(t.slot))&&t.t!=="fit"&&t.t!=="zone")return!1;switch(t.t){case"drop":{if(r(i)&&r(a.slot)){a.kind!=="cell"&&de(`Drop it on the ${Qe(a.slot.section)} where it shows`);let p=a;if(i.section!==a.slot.section||i.slot!==a.slot.slot){let u=Mt(e,i,n),h=Bt(u,i.id),f=i.section===a.slot.section&&So(i.slot,a.slot.slot);Qn(n,u.part,h)&&!f&&de(`This ${Qn(n,u.part,h)} belongs to the ${Qe(u.section)}`);let m=Mt(e,a.slot,n,p.fine),g=id(m).has(h.id)?Ga(m,h.entry):h.id,w=typeof h.entry=="string"?h.entry:h.entry.kind,y=pn(n,m.part,m.zone).some(([,L])=>L.blocks[w]),b=pn(n,u.part,u.zone).find(([,L])=>L.blocks[w])?.[1],v=h.block??(y?void 0:b?.blocks[w]),k=pn(n,m.part,m.zone)[0]?.[1].template,C=b?.template;v&&k&&C&&k!==C&&!Ce(h.id)&&!Fi(n.scope??{},v,k,[C])&&de(wn);let A={...structuredClone(h),id:g,...v?{block:v}:{}};return delete A.layer,delete A.phone,u.canvas.pieces=u.canvas.pieces.filter(L=>L!==h),sd(m,n,A,a),at(e,u),at(e,m),!0}let d=Mt(e,i,n,p.fine);return dg(d,i.id,p.cell.c-1,p.cell.r-1),at(e,d),!0}if(r(a.slot)){let p=s(t.piece);p||de("That piece is gone");let d=Mt(e,a.slot,n,a.kind==="cell"?a.fine:void 0),u=typeof p.entry=="string"?p.entry:p.entry.kind,h=n.parts[e.parts[t.piece.section]?.part??""]?.slots[t.piece.slot],f=pn(n,d.part,d.zone).some(([,w])=>w.blocks[u]),m=p.block??(f?void 0:h?.blocks[u]),g={id:Ga(d,p.entry),entry:structuredClone(p.entry),frame:{x:0,y:0,w:1,h:1},...m?{block:m}:{},...p.settings?{settings:structuredClone(p.settings)}:{},...h?.who?{who:h.who}:{}};return sd(d,n,g,a),at(e,d),o({t:"remove",piece:t.piece}),!0}let l=Mt(e,i,n),c=Bt(l,i.id);return Ce(c.id)?(l.canvas.pieces=l.canvas.pieces.filter(p=>p!==c),at(e,l),o({t:"dropEl",el:c.id.slice(3),target:a}),!0):(Qn(n,l.part,c)&&de(`This ${Qn(n,l.part,c)} belongs to the ${Qe(l.section)}`),l.canvas.pieces=l.canvas.pieces.filter(p=>p!==c),at(e,l),o({t:"add",entry:c.entry,...c.block?{block:c.block}:{},target:a}),!0)}case"add":{let l=Mt(e,t.target.slot,n,t.target.kind==="cell"?t.target.fine:void 0),c=structuredClone(t.entry),p=typeof c=="string"?c:c.kind,d=qo[p],u=n.scope?.[t.block??""]?.who,h=t.settings?ir(t.settings,p,de):void 0;return sd(l,n,{id:Ga(l,c),entry:c,frame:{x:0,y:0,w:1,h:1},...t.block?{block:t.block}:{},...h?{settings:h}:{},...d?{ratio:d.ratio}:{},...u?{who:u}:{}},t.target),at(e,l),!0}case"resize":{let l=Mt(e,t.piece,n,t.fine),c=Bt(l,t.piece.id),p=t.c??c.frame.x+1,d=t.r??c.frame.y+1,u=$t({x:p-1,y:d-1,w:t.w,h:t.h},tt(l.canvas)),h=rd(c,u.w,l.canvas);if(h&&(u=$t({...u,h},tt(l.canvas))),xe(c)){let f=ko(l.canvas,c.id).map(m=>Bt(l,m).frame);if(f.length&&!f.every(m=>Dl(m,u))){let m=Math.min(u.x,...f.map(b=>b.x)),g=Math.min(u.y,...f.map(b=>b.y)),w=Math.max(u.x+u.w,...f.map(b=>b.x+b.w)),y=Math.max(u.y+u.h,...f.map(b=>b.y+b.h));u=$t({x:m,y:g,w:w-m,h:y-g},tt(l.canvas))}}return c.frame=u,at(e,l),!0}case"fit":{let l=e.parts[t.section]?.part;if(!l)return!0;for(let c of[mt,...Wt]){if(!e.layout?.canvases?.[`${l}/${c}`])continue;let p=ad(e,t.section,n,void 0,c),d=p.canvas.pieces;for(let{id:u,h}of t.sizes){let f=d.find(g=>g.id===u);if(!f||Bn(f)||!Number.isInteger(h)||h<=f.frame.h)continue;let m=f.frame;d=d.map(g=>g===f?{...g,frame:$t({...m,h},tt(p.canvas))}:g),d=Hl(d,u,m)}p.canvas.pieces=d.map(u=>({...u,frame:$t(u.frame,tt(p.canvas))})),at(e,p)}return!0}case"who":{let l=Mt(e,t.piece,n),c=Bt(l,t.piece.id);return xe(c)&&de("A panel shows to everyone"),(c.who??null)===t.who&&de("It shows to them already"),t.who?c.who=t.who:delete c.who,at(e,l),!0}case"ratio":{let l=Mt(e,t.piece,n),c=Bt(l,t.piece.id);xe(c)&&de("A panel takes its shape from its frame");let p=c.frame;t.ratio===null?delete c.ratio:t.ratio>=Pw&&t.ratio<=Iw?c.ratio=t.ratio:de("That shape is too narrow or too wide");let d=rd(c,p.w,l.canvas);return d&&(c.frame=$t({...p,h:d},tt(l.canvas)),l.canvas.pieces=Hl(l.canvas.pieces,c.id,p).map(u=>({...u,frame:$t(u.frame,tt(l.canvas))}))),at(e,l),!0}case"remove":{let l=Mt(e,t.piece,n),c=Bt(l,t.piece.id);return c.id==="post"&&l.zone!==mt&&de("Jcink needs the post text on every post, so it stays"),Ce(c.id)||Qn(n,l.part,c)==="menu"?c.hidden=!0:l.canvas.pieces=l.canvas.pieces.filter(p=>p!==c),xe(c)||(l.canvas.pieces=eu(l.canvas.pieces,c)),at(e,l),!0}case"hide":case"show":{let l=Mt(e,t.piece,n),c=Bt(l,t.piece.id);return t.t==="hide"?c.hidden=!0:delete c.hidden,at(e,l),!0}case"layer":{let l=Mt(e,t.piece,n),c=Bt(l,t.piece.id),p=l.canvas.pieces.filter(g=>g!==c&&!g.hidden&&xe(g)===xe(c)).map(Vt),d=Vt(c),u=l.canvas.pieces.filter(g=>g!==c&&!g.hidden&&xe(g)===xe(c)&&ro(g,c)&&Za(g.frame,c.frame)).map(Vt),h=u.filter(g=>g>=d),f=u.filter(g=>g<=d);t.to==="forward"&&!h.length&&de("Nothing it overlaps is in front of it"),t.to==="backward"&&!f.length&&de("Nothing it overlaps is behind it");let m=t.to==="front"?Math.max(d,...p)+1:t.to==="back"?Math.min(d,...p)-1:t.to==="forward"?Math.min(...h)+1:Math.max(...f)-1;return c.layer=Tr(c,Math.max(-fn,Math.min(fn,m))),at(e,l),!0}case"copy":{let l=Mt(e,t.piece,n),c=Bt(l,t.piece.id);Qn(n,l.part,c)&&de(`This ${Qn(n,l.part,c)} belongs to the ${Qe(l.section)}, so it can't be copied`);let p=Ga(l,c.entry);return l.canvas.pieces.push({...structuredClone(c),id:p,frame:$t({...c.frame,x:c.frame.x+2,y:c.frame.y+2},tt(l.canvas))}),at(e,l),!0}case"settings":{let l=Mt(e,t.piece,n),c=Bt(l,t.piece.id);je(c.entry)||de("Edit this piece's words instead");let p=ir(t.settings,typeof c.entry=="string"?c.entry:c.entry.kind,de);return p?c.settings=p:delete c.settings,at(e,l),!0}case"phoneHide":{let l=Mt(e,t.piece,n),c=Bt(l,t.piece.id);return t.hide?c.phone={...c.phone,hide:!0}:c.phone&&(delete c.phone.hide,Object.keys(c.phone).length||delete c.phone),at(e,l),!0}case"phoneOrder":{let l=Mt(e,t.piece,n),c=Bt(l,t.piece.id);c.phone?.hide&&de("It does not show on phones");let p=new Map(l.canvas.pieces.map(w=>[w.id,w])),d=In(l.canvas).filter(w=>!p.get(w).phone?.hide),u=d.indexOf(c.id),h=t.dir==="up"?u-1:u+1;(h<0||h>=d.length)&&de(t.dir==="up"?"It is first on phones already":"It is last on phones already"),[d[u],d[h]]=[d[h],d[u]];let f={...l.canvas,pieces:l.canvas.pieces.map(w=>({...w,...w.phone?{phone:{...w.phone.hide?{hide:!0}:{}}}:{}}))},g=In(f).filter(w=>!p.get(w).phone?.hide).every((w,y)=>d[y]===w);for(let w of l.canvas.pieces){let y=d.indexOf(w.id),b={...w.phone?.hide?{hide:!0}:{},...!g&&y>=0?{order:y}:{}};b.hide||b.order!==void 0?w.phone=b:delete w.phone}return at(e,l),!0}case"split":{let l=Mt(e,t.piece,n),c=Bt(l,t.piece.id),p=typeof c.entry=="string"?Uo[c.entry]:void 0;p||de("This piece does not split");let d=new Set(pn(n,l.part,l.zone).flatMap(([,g])=>g.kinds)),u=id(l),h=p.filter(g=>d.has(g)&&!u.has(g));h.length||de("Nothing to split into here"),c.frame.w<h.length&&de(`Make it at least ${h.length} columns wide first`);let f=Math.floor(c.frame.w/h.length),m=h.map((g,w)=>({id:g,entry:g,frame:{...c.frame,x:c.frame.x+w*f,w:w===h.length-1?c.frame.w-w*f:f},...c.layer?{layer:c.layer}:{},...c.phone?.hide?{phone:{hide:!0}}:{}}));return l.canvas.pieces.splice(l.canvas.pieces.indexOf(c),1,...m),at(e,l),!0}case"zone":return Ww(e,t.section,t.op,n),!0;case"reset":{let l=e.parts[t.slot.section]?.part;if(l)for(let c of[mt,...Wt])delete e.layout?.canvases?.[`${l}/${c}`];return e.layout?.canvases&&!Object.keys(e.layout.canvases).length&&delete e.layout.canvases,!0}default:return de("It places its pieces freely already")}}var pg=5;function Ww(e,t,n,o){let s=e.parts[t]?.part;if(!s||!o.parts[s]?.card)return de(`This ${Qe(t)} has no zones`);if(!Dn(e.layout?.canvases,s).some(p=>p!=="mini")){let p=Wt.find(d=>d!=="mini"&&o.canvases?.[`${s}/${d}`]);if(!p)return de(`This ${Qe(t)} can't be placed freely yet`);at(e,ad(e,t,o,void 0,p))}let r=e.layout.canvases,i=p=>`${s}/${p}`,a=rn.filter(p=>r[i(p)]),l=Bi(r,s),c=(p,d)=>p.forEach((u,h)=>r[i(u)]=ru(r[i(u)],d[h]));switch(n.op){case"addColumn":{if(a.length>=rn.length)return de(`A ${Qe(t)} has at most ${rn.length} columns`);let p=l.indexOf(Math.max(...l)),d=Math.floor(l[p]/2);if(d<zn)return de("No column is wide enough to share");let u=rn.filter(w=>!r[i(w)]),h=a[a.length-1],f=u.find(w=>!h||w>h)??u[0];r[i(f)]={pieces:[],height:pg};let m=rn.filter(w=>r[i(w)]),g=m.map(w=>w===f?d:w===a[p]?l[p]-d:l[a.indexOf(w)]);c(m,g);return}case"removeColumn":{let p=a.indexOf(n.zone);if(p<0)return de("That column is gone");if(a.length===1)return de(`A ${Qe(t)} needs at least one column`);let d=a[p>0?p-1:1],u=r[i(a[p])],h=r[i(d)];if(u.pieces.some(w=>h.pieces.some(y=>y.id===w.id)))return de("The column beside it holds the same piece");let f=Math.max(0,...h.pieces.map(w=>jt(w.frame))),m=Math.min(...u.pieces.map(w=>w.frame.y),1/0);h.pieces=[...h.pieces,...u.pieces.map(w=>({...w,frame:{...w.frame,y:w.frame.y-(Number.isFinite(m)?m:0)+f}}))],delete r[i(a[p])];let g=a.filter((w,y)=>y!==p);c(g,g.map(w=>l[a.indexOf(w)]+(w===d?l[p]:0)));return}case"width":{let p=a.indexOf(n.zone);if(p<0)return de("That column is gone");if(a.length===1)return de(`One column fills the ${Qe(t)}`);let d=Math.round(n.cols)-l[p],u=p<a.length-1?Vl(l,p,d):Vl(l,p-1,-d);if(u.every((h,f)=>h===l[f]))return de(`Each column is at least ${zn} of ${Rs} wide`);c(a,u);return}case"bar":{let p=i(n.bar);if(n.show){if(r[p])return de("It shows already");r[p]={pieces:[],height:pg};return}let d=r[p];if(!d)return de("It is hidden already");if(d.pieces.some(u=>!u.hidden))return de(`Move its pieces out first: only an empty ${Nn[n.bar].toLowerCase()} can be hidden`);delete r[p];return}}}var Ka=class extends Error{},ge=e=>{throw new Ka(e)};function ut(e){let t=e.entry;return typeof t=="string"?en[t]??Oi[t]??t:t.kind==="link"?`Link "${t.label}"`:t.kind==="fact"?`Fact "${t.label}"`:"Your words"}function ud(e,t,n){let o=structuredClone(e),s=[],r=new Set;try{Xa(o,t,bn(o,n),s,r)}catch(a){if(a instanceof Ka||a instanceof hi||du(a))return{ok:!1,reason:a.message};throw a}let i=Xi(o,n,r);return i.length?{ok:!1,reason:i[0]}:{ok:!0,spec:o,notes:s}}function hg(e,t,n){let o=/^slot:([^/]+)\/([\w-]+)$/.exec(n);if(!o)return null;let s=t.parts[o[1]]?.section;return s&&e.parts[s]?.part===o[1]?{section:s,slot:o[2]}:null}function ld(e,t,n){let o=n(e.layout?.boxes[t]?.pieces??[]);Or(e,t,o.length?{pieces:o}:null)}function kt(e,t,n,o){let s=e.parts[t.section],r=s&&n.parts[s.part]?.slots[t.slot];if(!s||!r)return ge(`There is no spot "${t.slot}" here`);let i=jn(t.section,r.template);return o.add(i),{spec:e,ref:t,pick:s,def:r,a:structuredClone(an(e,t.section,r,t.slot)),component:i,lib:n}}function St(e){let t=e.a;if(t.grid){let n=t.pieces.filter(o=>!o.hidden).sort((o,s)=>Co(o.cell,s.cell));t.pieces=[...n,...t.pieces.filter(o=>o.hidden)]}for(let n of t.pieces)n.layer===0&&delete n.layer;Or(e.spec,Ut(e.pick.part,e.ref.slot),JSON.stringify(t)===JSON.stringify(Vn(e.def))?null:t)}function dd(e){e.a.grid||(e.a.lined&&ge("This spot keeps its pieces in a line. Turn on Place freely first."),e.a=_r(e.a,e.def))}function bg(e,t){let n=e.a.grid;if(!(!t||!n||n.fine)){Number.isInteger(t.rows)&&t.rows>=1&&t.rows<=Ge||ge("That place is outside the grid");for(let o of e.a.pieces){let s=t.cells.find(a=>a.id===o.id)?.cell;if(!o.cell||!s)continue;let r=Math.round(s.r),i=Math.round(s.h);r>=1&&i>=1&&r+i-1<=Ge||ge("That place is outside the grid"),o.cell={...o.cell,r,h:i}}e.a.grid={...n,rows:t.rows,fine:!0}}}var wg=e=>e.reduce((t,n)=>n.cell&&!n.hidden?Math.max(t,n.cell.r+n.cell.h-1):t,0),pd=(e,t)=>e.section===t.section&&e.slot===t.slot;function On(e,t){let n=e.a.pieces.findIndex(s=>s.id===t);if(n<0)return ge("That piece is not in this spot");let o=e.a.pieces[n];return{list:o.hidden?"held":"pieces",i:n,piece:o}}function mg(e){return e.filter(n=>!n.hidden&&!n.phone?.hide).map((n,o)=>({p:n,k:n.phone?.order??o,i:o})).sort((n,o)=>n.k-o.k||n.i-o.i).map(n=>n.p)}function fg(e,t){let n=t.every((o,s)=>o===e.filter(r=>!r.hidden&&!r.phone?.hide)[s]);for(let o=0;o<e.length;o++){let s=e[o],r=t.indexOf(s),i={...s.phone?.hide?{hide:!0}:{},...!n&&r>=0?{order:r}:{}},a={...s};i.hide||i.order!==void 0?a.phone=i:delete a.phone,e[o]=a;let l=t.indexOf(s);l>=0&&(t[l]=a)}}function gg(e,t){let n=On(e,t);e.a.pieces.splice(n.i,1);let{cell:o,hidden:s,layer:r,phone:i,...a}=n.piece;return i?.hide?{...a,phone:{hide:!0}}:a}function cd(e,t,n){e.a.pieces.some(a=>a.id===t.id)&&ge(`${ut(t)} is already in this spot`);let o=Ce(t.id)?Uw(e,t.id.slice(3)):Gw(e.lib,e.def,t);if(o&&ge(o),n.kind==="insert"){e.a.grid&&ge("This spot places pieces freely. Drop it on the cells.");let a=e.a.pieces.filter(p=>!p.hidden),l=Math.max(0,Math.min(a.length,Math.round(n.index))),c=l<a.length?e.a.pieces.indexOf(a[l]):e.a.pieces.length;e.a.pieces.splice(c,0,t);return}dd(e),bg(e,n.fine);let s=Ii(n.cell,e.a.grid.cols),r=n.cell;if(!s||s.c!==r.c||s.w!==r.w||s.r!==r.r||s.h!==r.h||s.r+s.h-1>Ge)return ge("That place is outside the grid");let i=yg(e.a.pieces,s);e.a.pieces.push({...t,cell:s,...i?{layer:i}:{}})}function Uw(e,t){let n=Pr(e.spec,e.lib,t,e.pick.part,e.ref.slot,e.def);return n?n.startsWith("cannot go in")?od({fits:e.lib.elements?.[t.replace(/~\d{1,2}@/,"@")]?.fits??[]},e.def.template):n.startsWith("stays in")?`${wn} It stays with the rest of its template.`:n==="cannot move inside itself"?`${wn} That spot is inside it.`:n.startsWith("is read by a script")?`${wn} The skin's script looks for it where it is.`:`${wn} This part stays where it is.`:null}function Gw(e,t,n){if(!Rr(e,t,n))return null;let o=gn(t,n),s=o?e.scope?.[o]:void 0;return s?od(Ua(s),t.template):`${wn} This spot does not take ${ut(n)}.`}function vg(e,t){return(Gt(e.spec,e.lib).get(e.component)??[]).flatMap(o=>o.arrangement.pieces.filter(s=>!(t&&pd(o,t.slot)&&s.id===t.id)))}function Zw(e,t,n,o,s){let r=pt(e.entry),i=gn(t.def,e),{block:a,...l}=e,c=n.def.blocks[r]?l:{...l,...i?{block:i}:{}};gn(n.def,c)!==i&&c.settings&&(delete c.settings,s.push(`${ut(c)} takes this spot's look, so its settings start fresh`));let p=vg(n,{slot:o,id:o.id});if(p.some(d=>d.id===c.id)){let d=je(c.entry)?Gi(p,r):Ui(p);if(!d)return ge(`This part of the skin has ${ut(c)} as many times as it can`);c.id=d}return c}function Xw(e,t){let n=e.grid.cols,o=e.pieces.filter(r=>!r.hidden&&r.cell).map(r=>r.cell),s={...t,c:t.c+t.w};return s.c+s.w-1<=n&&!o.some(r=>Xo(r,s))?s:{...t,r:Math.min(Ge-t.h+1,wg(e.pieces)+1)}}function yg(e,t){let n=e.filter(o=>!o.hidden&&o.cell&&Xo(o.cell,t));return n.length?Math.min(fn,Math.max(...n.map(o=>o.layer??0))+1):0}function Kw(e,t,n,o,s){let r=Math.floor(t/e),i=1;return Array.from({length:e},(a,l)=>{let c=l===e-1?t-i+1:r,p={c:i,w:c,r:n,h:1};return o&&(p.x=o),s&&(p.y=s),i+=c,p})}function Xa(e,t,n,o,s){if(!ug(e,t,n,i=>Xa(e,i,n,o,s),i=>{let a=e.parts[i.section],l=a&&n.parts[a.part]?.slots[i.slot];return l?an(e,i.section,l,i.slot).pieces.find(c=>c.id===i.id)??null:null}))switch(t.t){case"ratio":return ge("Pick its shape in Style. Only pieces on a canvas keep a shape of their own");case"who":return ge("Only pieces on a canvas pick who sees them");case"region":case"size":case"sideWidth":case"addBox":case"removeBox":return cu(e,t,n,o);case"drop":{let i=kt(e,t.piece,n,s),a=pd(t.piece,t.target.slot),l=a?i:kt(e,t.target.slot,n,s),c=gg(i,t.piece.id),p=a||Ce(c.id)?c:Zw(c,i,l,t.piece,o);cd(l,p,t.target),St(i),a||St(l);return}case"add":{let i=kt(e,t.target.slot,n,s),a=structuredClone(t.entry);je(a)||(a.kind==="link"?kn(a.label)&&Ls(a.href):a.kind==="fact"?kn(a.label)&&Number.isInteger(a.field)&&a.field>0:As(a.text))||ge("That piece needs its words checked");let l=Gt(e,n).get(i.component)??[],c=pt(a),{kept:p,drawn:d}=Ul(e,l),u=[...Ns(p),...d.map(w=>({id:w,entry:w}))],h=je(a)?Gi(u,c):Ui(u);if(!h)return ge(`This part of the skin has ${ut({entry:a})} as many times as it can`);let f=i.def.blocks[c]?void 0:t.block??l.map(w=>w.def.blocks[c]).find(w=>w),m=f?{block:f}:{},g=t.settings?ir(t.settings,c,ge):void 0;cd(i,{id:h,entry:a,...m,...g?{settings:g}:{}},t.target),St(i);return}case"copy":{let i=kt(e,t.piece,n,s),a=On(i,t.piece.id);a.list!=="pieces"&&ge("Show it first");let l=gn(i.def,a.piece);l&&n.scope?.[l]?.copyable===!1&&ge(`${ut(a.piece)} holds a spot of its own, so it can't be copied`);let c=vg(i),p=je(a.piece.entry)?Gi(c,pt(a.piece.entry)):Ui(c);if(!p)return ge(`This part of the skin has ${ut(a.piece)} as many times as it can`);let{cell:d,layer:u,hidden:h,...f}=structuredClone(a.piece),m={...f,id:p};if(i.a.grid&&d){let g=Xw(i.a,d),w=yg(i.a.pieces,g);i.a.pieces.push({...m,cell:g,...w?{layer:w}:{}})}else i.a.pieces.splice(a.i+1,0,m);o.push(`${ut(m)} copied`),St(i);return}case"resize":{let i=kt(e,t.piece,n,s);dd(i),bg(i,t.fine);let a=On(i,t.piece.id);a.list!=="pieces"&&ge("Show it first");let l=a.piece.cell,c={...l,c:Math.round(t.c??l.c),r:Math.round(t.r??l.r),w:Math.round(t.w),h:Math.round(t.h)};(c.c<1||c.r<1)&&ge("It does not fit there"),(c.w<1||c.h<1||c.c+c.w-1>i.a.grid.cols||c.r+c.h-1>Ge)&&ge("It does not fit there"),a.piece.cell=c,St(i);return}case"align":{let i=kt(e,t.piece,n,s);dd(i);let a=On(i,t.piece.id);a.list!=="pieces"&&ge("Show it first");let l={...a.piece.cell};for(let c of["x","y"]){if(!(c in t))continue;let p=t[c];p===void 0?delete l[c]:Sn.includes(p)?l[c]=p:ge("Unknown line-up")}a.piece.cell=l,St(i);return}case"remove":{let i=kt(e,t.piece,n,s);if(Ce(t.piece.id)){let a=On(i,t.piece.id);i.a.pieces[a.i]={...a.piece,hidden:!0}}else gg(i,t.piece.id);St(i);return}case"dropEl":{if(!n.elements)return ge("This library cannot move elements");let i=Ir(e,t.el),a=i&&hg(e,n,i.key);if(a)return Xa(e,{t:"drop",piece:{...a,id:`el:${t.el}`},target:t.target},n,o,s);i&&ld(e,i.key,c=>c.filter(p=>p.id!==`el:${t.el}`));let l=kt(e,t.target.slot,n,s);cd(l,{id:`el:${t.el}`,entry:Yo},t.target),St(l);return}case"hideEl":case"showEl":{let i=Ir(e,t.el),a=i&&hg(e,n,i.key);if(a)return Xa(e,{t:t.t==="hideEl"?"hide":"show",piece:{...a,id:`el:${t.el}`}},n,o,s);let l=`el:${t.el}`;if(t.t==="showEl"){if(!i)return ge("It shows already");ld(e,i.key,p=>p.filter(d=>d.id!==l));return}if(i)return ge("It is hidden already");if(!n.elements?.[t.el.replace(/~\d{1,2}@/,"@")]?.movable)return ge("This part stays where it is");let c=t.el.replace(/\.\d+$/,"");if(c===t.el)return ge("Hide the whole piece instead");ld(e,`el:${c}`,p=>[...p,{id:l,entry:Yo,hidden:!0}]);return}case"hide":case"show":{let i=kt(e,t.piece,n,s),a=On(i,t.piece.id);if(a.list==="held"==(t.t==="hide"))return ge(t.t==="hide"?"It is hidden already":"It shows already");let l={...a.piece};t.t==="hide"?l.hidden=!0:(delete l.hidden,i.a.grid&&(!l.cell||l.cell.c+l.cell.w-1>i.a.grid.cols)&&(l.cell={c:1,w:i.a.grid.cols,r:Math.min(Ge,wg(i.a.pieces)+1),h:1})),i.a.pieces[a.i]=l,St(i);return}case"layer":{let i=kt(e,t.piece,n,s);if(!i.a.grid)return ge("Only pieces placed freely stack");let a=On(i,t.piece.id);a.list!=="pieces"&&ge("Show it first");let l=a.piece.layer??0,c=i.a.pieces.filter(u=>u!==a.piece&&!u.hidden).map(u=>u.layer??0),p={front:Math.max(l,...c.map(u=>u+1)),back:Math.min(l,...c.map(u=>u-1)),forward:l+1,backward:l-1}[t.to],d=Math.max(-fn,Math.min(fn,p));if(d===l)return ge(t.to==="front"||t.to==="forward"?"It is on top already":"It is at the back already");a.piece.layer=d,St(i);return}case"phoneHide":{let i=kt(e,t.piece,n,s),a=On(i,t.piece.id);if(a.list==="held")return ge("It is hidden everywhere already");if(!!a.piece.phone?.hide===t.hide)return ge(t.hide?"It is hidden on phones already":"It shows on phones already");let l={...a.piece};t.hide?l.phone={hide:!0}:delete l.phone,i.a.pieces[a.i]=l,fg(i.a.pieces,mg(i.a.pieces)),St(i);return}case"phoneOrder":{let i=kt(e,t.piece,n,s),a=On(i,t.piece.id);if(a.list==="held"||a.piece.phone?.hide)return ge("It does not show on phones");let l=mg(i.a.pieces),c=l.indexOf(a.piece),p=t.dir==="up"?c-1:c+1;if(p<0||p>=l.length)return ge(t.dir==="up"?"It is first on phones already":"It is last on phones already");[l[c],l[p]]=[l[p],l[c]],fg(i.a.pieces,l),St(i);return}case"freeUp":{let i=kt(e,t.slot,n,s);if(i.a.grid)return ge("This spot already places pieces freely");let{lined:a,...l}=i.a;i.a=_r(l,i.def),St(i);return}case"lineUp":{let i=kt(e,t.slot,n,s);if(!i.a.grid&&i.a.lined)return ge("This spot already keeps its pieces in a line");let a=({cell:c,layer:p,...d})=>d,l=i.a.pieces.filter(c=>!c.hidden);i.a.grid&&l.sort((c,p)=>Co(c.cell,p.cell)),i.a={pieces:[...l.map(a),...i.a.pieces.filter(c=>c.hidden).map(a)],lined:!0},St(i);return}case"finer":{let i=kt(e,t.slot,n,s);if(!i.a.grid)return ge("Turn on Place freely first");if(i.a.grid.cols*2>oo)return ge("The grid is as fine as it goes");i.a.grid={...i.a.grid,cols:i.a.grid.cols*2};for(let a of i.a.pieces)a.cell&&(a.cell={...a.cell,c:a.cell.c*2-1,w:a.cell.w*2});St(i);return}case"split":{let i=kt(e,t.piece,n,s),a=On(i,t.piece.id);a.list!=="pieces"&&ge("Show it first");let l=pt(a.piece.entry),c=Uo[l];if(!c)return ge(`${ut(a.piece)} does not split`);let p=Gt(e,n).get(i.component)??[],d=new Set(Ns(p).map(h=>h.id)),u=c.filter(h=>i.def.kinds.includes(h)&&!d.has(h));if(u.length||ge("Nothing to split into here"),i.a.grid){let h=a.piece.cell;h.w<u.length&&ge(`Make it at least ${u.length} columns wide first`);let f=Kw(u.length,h.w,h.r,"start").map(m=>({...m,c:m.c+h.c-1,h:h.h}));i.a.pieces.splice(a.i,1,...u.map((m,g)=>({id:m,entry:m,cell:f[g]})))}else i.a.pieces.splice(a.i,1,...u.map(h=>({id:h,entry:h})));St(i);return}case"settings":{let i=kt(e,t.piece,n,s),a=On(i,t.piece.id);je(a.piece.entry)||ge("Edit this piece's words instead");let l=ir(t.settings,pt(a.piece.entry),ge);l?a.piece.settings=l:delete a.piece.settings,St(i);return}case"box":{let i=kt(e,t.slot,n,s);if(!i.a.grid)return ge("Turn on Place freely first");let a={...i.a.grid},l=t.box,c=(p,d,u)=>p===void 0||Number.isInteger(p)&&p>=d&&p<=u;if((!c(l.cols,1,oo)||!c(l.rows,1,Ge)||!c(l.gapX,0,Ms)||!c(l.gapY,0,Ms)||!c(l.rowMin,0,Ri))&&ge("That setting is out of range"),l.rows!==void 0&&(a.rows=l.rows),"rows"in l&&l.rows===void 0&&delete a.rows,l.gapX!==void 0&&(a.gapX=l.gapX),l.gapY!==void 0&&(a.gapY=l.gapY),l.rowMin!==void 0&&(a.rowMin=l.rowMin),l.cols!==void 0&&l.cols!==a.cols){let p=a.cols,d=l.cols,u=h=>{let f=Math.min(d,Math.floor((h.c-1)*d/p)+1),m=Math.max(1,Math.min(d-f+1,Math.round(h.w*d/p)));return{...h,c:f,w:m}};a.cols=d;for(let h of i.a.pieces)h.cell&&(h.cell=u(h.cell))}i.a.grid=a,St(i);return}case"reset":{let i=kt(e,t.slot,n,s),a=(Gt(e,n).get(i.component)??[]).filter(h=>!pd(h,t.slot)),l=new Map;for(let h of Gt(e,n).get(i.component)??[])for(let f of h.def.default)l.set(f,(l.get(f)??0)+1);let c=new Map;for(let h of Ns(a))je(h.entry)&&c.set(h.id,(c.get(h.id)??0)+1);let p=Vn(i.def),d=h=>(c.get(h.id)??0)<Math.max(1,l.get(h.id)??0),u=p.pieces.filter(h=>!d(h));for(let h of u)o.push(`${ut(h)} stays where you put it`);i.a={...p,pieces:p.pieces.filter(d)},St(i);return}}}var Re=(e,t={},...n)=>{let o=document.createElement(e);for(let[s,r]of Object.entries(t))o.setAttribute(s,r);return o.append(...n),o},qw=e=>e.replace(/^mwb?-/,"").replace(/[-_]+/g," ").replace(/^./,t=>t.toUpperCase());function mi(e,t){let n=Zi(e,t);return n?.cls?qw(n.cls.split(/\s+/)[0]):n?.tag?`${n.tag} element`:"Element"}var fo=(e,t)=>Ce(t.id)?mi(e,t.id.slice(3)):ut(t);function hd(e,t,n,o){let s=Re("div",{class:"tune-layers",role:"tree","aria-label":"Layers"});e.append(s);let r=()=>{s.replaceChildren();let i=Gt(n.spec(),o).get(t)??[],a=n.selected(),l=(d,u)=>{let h=n.dispatch(d);if(!h.ok){u.append(Re("p",{class:"tune-note tune-slot-error",role:"alert"},h.reason));return}r()},c=new Set;for(let{section:d,slot:u,def:h,arrangement:f}of i){c.add(h.template);let m=Re("li",{role:"treeitem","aria-expanded":"true",class:"tune-layers-box"},Re("span",{class:"tune-layers-label"},h.label)),g=Re("ul",{role:"group"});if(m.append(g),n.phone){let y=h.kinds.filter(b=>!xn.includes(b));if(y.length){let b=Re("select",{class:"tune-layers-add","aria-label":`Add a piece to ${h.label}`},Re("option",{value:""},"Add a piece\u2026"),...y.map(v=>Re("option",{value:v},ut({entry:v}))));b.addEventListener("change",()=>{let v=b.value;if(!v)return;let k=Hn(f),C=f.grid?{kind:"cell",slot:{section:d,slot:u},cell:{c:1,w:f.grid.cols,r:Math.min(Ge,k.reduce((A,L)=>Math.max(A,L.cell?L.cell.r+L.cell.h-1:0),0)+1),h:1}}:{kind:"insert",slot:{section:d,slot:u},index:k.length};l({t:"add",entry:v,target:C},m)}),m.insertBefore(b,g)}}let w=Hn(f);f.grid&&w.sort((y,b)=>Co(y.cell,b.cell));for(let y of w){let b={section:d,slot:u,id:y.id},v=`${d}/${u}/${y.id}`,k=Re("li",{role:"treeitem",class:"tune-layers-row","data-piece":v});a===v&&k.setAttribute("aria-selected","true");let C=Re("button",{type:"button",class:"tune-link"},fo(o,y));C.addEventListener("click",()=>n.select(b));let A=Re("button",{type:"button",class:"pv-btn tune-small","aria-label":`Hide ${fo(o,y)}`},"Hide");if(A.addEventListener("click",()=>l(Ce(y.id)?{t:"hideEl",el:y.id.slice(3)}:{t:"hide",piece:b},k)),k.append(C,A),!Ce(y.id)){let L=fo(o,y),V=!!y.phone?.hide,U=Re("button",{type:"button",class:"pv-btn tune-small","aria-pressed":String(V),"aria-label":`${V?"Show":"Hide"} ${L} on phones`},V?"Show on phones":"Hide on phones");if(U.addEventListener("click",()=>l({t:"phoneHide",piece:b,hide:!V},k)),k.append(U),!V){let ne=Re("button",{type:"button",class:"pv-btn tune-small","aria-label":`Move ${L} up on phones`},"Phone \u2191");ne.addEventListener("click",()=>l({t:"phoneOrder",piece:b,dir:"up"},k));let ve=Re("button",{type:"button",class:"pv-btn tune-small","aria-label":`Move ${L} down on phones`},"Phone \u2193");ve.addEventListener("click",()=>l({t:"phoneOrder",piece:b,dir:"down"},k)),k.append(ne,ve)}if(n.phone&&(je(y.entry)||En.test(y.id))){let ne=Re("button",{type:"button",class:"pv-btn tune-small","aria-label":`Copy ${L}`},"Copy");ne.addEventListener("click",()=>l({t:"copy",piece:b},k)),k.append(ne)}}if(f.grid&&!n.phone){let L=Re("button",{type:"button",class:"pv-btn tune-small","aria-label":`Bring ${fo(o,y)} forward`},"\u2191");L.addEventListener("click",()=>l({t:"layer",piece:b,to:"forward"},k));let V=Re("button",{type:"button",class:"pv-btn tune-small","aria-label":`Send ${fo(o,y)} back`},"\u2193");V.addEventListener("click",()=>l({t:"layer",piece:b,to:"backward"},k)),k.append(L,V)}if(Is.test(y.id)||En.test(y.id)){let L=Re("button",{type:"button",class:"pv-btn tune-small","aria-label":`Delete ${fo(o,y)}`},"Delete");L.addEventListener("click",()=>l({t:"remove",piece:b},k)),k.append(L)}g.append(k)}for(let y of $n(f)){let b={section:d,slot:u,id:y.id},v=Re("li",{role:"treeitem",class:"tune-layers-row tune-layers-hidden","data-piece":`${d}/${u}/${y.id}`}),k=Re("button",{type:"button",class:"pv-btn tune-small","aria-label":`Show ${fo(o,y)}`},"Show");k.addEventListener("click",()=>l(Ce(y.id)?{t:"showEl",el:y.id.slice(3)}:{t:"show",piece:b},v)),v.append(Re("span",{},`${fo(o,y)} (hidden)`),k),g.append(v)}s.append(m)}let p=[];for(let[d,u]of Object.entries(n.spec().layout?.boxes??{}))if(d.startsWith("el:"))for(let h of $n(u)){let f=Zi(o,h.id.slice(3));f&&f.fits.some(m=>c.has(m))&&p.push(h.id.slice(3))}if(p.length){let d=Re("li",{role:"treeitem","aria-expanded":"true",class:"tune-layers-box"},Re("span",{class:"tune-layers-label"},"Hidden parts")),u=Re("ul",{role:"group"});for(let h of p){let f=Re("li",{role:"treeitem",class:"tune-layers-row tune-layers-hidden","data-el":h}),m=Re("button",{type:"button",class:"pv-btn tune-small","aria-label":`Show ${mi(o,h)}`},"Show");m.addEventListener("click",()=>l({t:"showEl",el:h},f)),f.append(Re("span",{},`${mi(o,h)} (hidden)`),m),u.append(f)}d.append(u),s.append(d)}};return r(),e.append(Re("p",{class:"tune-note"},"Phone \u2191 and Phone \u2193 change what phones show first. Screen readers keep the order the page has on a computer.")),{draw:r}}function xg(e,t,n,o){let s=Re("div",{class:"tune-layers",role:"tree","aria-label":"Layers"});e.append(s);let r=()=>{s.replaceChildren();let i=`${t.part}/${t.slot}`,a=n.spec().layout?.canvases?.[i]??o.canvases?.[i];if(!a)return;let l=Re("ul",{role:"group"});s.append(l);let c=new Map(a.pieces.map(u=>[u.id,u])),p=[...In(a),...a.pieces.filter(u=>!u.hidden&&!In(a).includes(u.id)).map(u=>u.id)],d=n.selected();for(let u of p){let h=c.get(u);if(Ce(h.id))continue;let f={section:t.section,slot:t.slot,id:u},m=`${t.section}/${t.slot}/${u}`,g=fo(o,h),w=Re("li",{role:"treeitem",class:"tune-layers-row","data-piece":m});d===m&&w.setAttribute("aria-selected","true");let y=C=>{let A=n.dispatch(C);A.ok?r():w.append(Re("p",{class:"tune-note tune-slot-error",role:"alert"},A.reason))},b=Re("button",{type:"button",class:"tune-link"},g);b.addEventListener("click",()=>n.select(f));let v=!!h.phone?.hide,k=Re("button",{type:"button",class:"pv-btn tune-small","aria-pressed":String(v),"aria-label":`${v?"Show":"Hide"} ${g} on phones`},v?"Show on phones":"Hide on phones");if(k.addEventListener("click",()=>y({t:"phoneHide",piece:f,hide:!v})),w.append(b,k),!v){let C=Re("button",{type:"button",class:"pv-btn tune-small","aria-label":`Move ${g} up on phones`},"Phone \u2191");C.addEventListener("click",()=>y({t:"phoneOrder",piece:f,dir:"up"}));let A=Re("button",{type:"button",class:"pv-btn tune-small","aria-label":`Move ${g} down on phones`},"Phone \u2193");A.addEventListener("click",()=>y({t:"phoneOrder",piece:f,dir:"down"})),w.append(C,A)}l.append(w)}};r()}var Yw="http://www.w3.org/2000/svg",md=50,lt=(e,t={},...n)=>{let o=document.createElement(e);for(let[s,r]of Object.entries(t))o.setAttribute(s,r);return o.append(...n),o},fi=(e,t)=>{let n=document.createElementNS(Yw,e);for(let[o,s]of Object.entries(t))n.setAttribute(o,s);return n},go=e=>Math.max(0,Math.min(it,Math.round(e))),qa=(e,t)=>go(t?Math.round(e/md)*md:e),kg=new Map;function Jw(e,t){let n=e.points;if(n.length>=Na)return{shape:e,index:-1};let o=0,s=1/0;for(let i=0;i<n.length;i++){let a=n[i],l=n[(i+1)%n.length],c=l.x-a.x,p=l.y-a.y,d=c||p?Math.max(0,Math.min(1,((t.x-a.x)*c+(t.y-a.y)*p)/(c*c+p*p))):0,u=Math.hypot(a.x+d*c-t.x,a.y+d*p-t.y);u<s&&([o,s]=[i,u])}let r=n.map(i=>({...i}));return delete r[o].c,r.splice(o+1,0,{x:go(t.x),y:go(t.y)}),{shape:{...e,points:r},index:o+1}}function Sg(e,t){return e.points.length<=di?e:{...e,points:e.points.filter((n,o)=>o!==t)}}function Qw(e,t){let n=e.points[t];return n.x===it/2?-1:e.points.findIndex((o,s)=>s!==t&&Math.abs(o.x-(it-n.x))<=1&&Math.abs(o.y-n.y)<=1)}function Cg(e,t,n,o){let s=o?Qw(e,t):-1,r=e.points.map(i=>({...i}));return r[t]={...r[t],x:go(n.x),y:go(n.y)},s>=0&&(r[s]={...r[s],x:go(it-n.x),y:go(n.y)}),{...e,points:r}}function ev(e,t){let n=e.points.map(s=>({...s})),o=n[t];if(o.c)delete o.c;else{let s=n[(t+1)%n.length],r=(o.x+s.x)/2,i=(o.y+s.y)/2,a=r-it/2,l=i-it/2,c=Math.hypot(a,l)||1;o.c={x:go(r+a/c*150),y:go(i+l/c*150)},delete o.r}return{...e,points:n}}function Eg(e,t,n){let o=kg.get(e)??{picked:0,snap:!0,mirror:!1};kg.set(e,o);let s=t??Da.square.shape;o.picked>=s.points.length&&(o.picked=0);let r=lt("div",{class:"tune-shape",role:"group","aria-label":"Shape"}),i=g=>{nr(g)||n(g,r)},a=lt("label",{class:"tune-row tune-shape-start"},lt("span",{class:"tune-slot-name"},"Start from")),l=lt("select",{});l.append(lt("option",{value:""},"Pick a starting shape"));for(let[g,w]of Object.entries(Da))l.append(lt("option",{value:g},w.label));l.addEventListener("change",()=>{let g=Da[l.value];g&&(o.picked=0,i(s.line?{...g.shape,line:s.line}:g.shape))}),a.append(l);let c=fi("svg",{class:"tune-shape-board",viewBox:`-40 -40 ${it+80} ${it+80}`,tabindex:"0",role:"application","aria-label":"Shape points. Arrow keys move the picked point, Delete removes it."}),p=g=>{let w=c.getBoundingClientRect();if(!w.width||!w.height)return{x:0,y:0};let y=it+80;return{x:(g.clientX-w.left)/w.width*y-40,y:(g.clientY-w.top)/w.height*y-40}},d=()=>{c.replaceChildren(fi("rect",{x:"0",y:"0",width:String(it),height:String(it),class:"tune-shape-frame"}),fi("path",{d:jc(s),class:"tune-shape-fill"})),s.points.forEach((w,y)=>{let b=fi("circle",{cx:String(w.x),cy:String(w.y),r:y===o.picked?"34":"26",class:`tune-shape-point${y===o.picked?" is-picked":""}`,"data-i":String(y)});c.append(b)});let g=s.points[o.picked]?.c;g&&c.append(fi("rect",{x:String(g.x-24),y:String(g.y-24),width:"48",height:"48",class:"tune-shape-handle","data-handle":"1"}))},u=null;c.addEventListener("pointerdown",g=>{let w=g.target;if(w.getAttribute("data-handle"))u={i:o.picked,handle:!0};else if(w.hasAttribute("data-i"))o.picked=Number(w.getAttribute("data-i")),u={i:o.picked,handle:!1};else if(w.classList.contains("tune-shape-fill")||w.classList.contains("tune-shape-frame")){let y=p(g),b=Jw(s,{x:qa(y.x,o.snap&&!g.altKey),y:qa(y.y,o.snap&&!g.altKey)});b.index>=0&&(o.picked=b.index,i(b.shape));return}u&&c.setPointerCapture?.(g.pointerId),d(),m()}),c.addEventListener("pointermove",g=>{if(!u)return;let w=p(g),y=o.snap&&!g.altKey,b={x:qa(w.x,y),y:qa(w.y,y)};if(u.handle){let v=s.points.map(k=>({...k}));v[u.i]={...v[u.i],c:b},s={...s,points:v}}else s=Cg(s,u.i,b,o.mirror);u.moved=!0,d()});let h=()=>{if(!u)return;let g=u.moved;u=null,g&&i(s)};c.addEventListener("pointerup",h),c.addEventListener("pointercancel",h),c.addEventListener("keydown",g=>{let w=s.points[o.picked];if(!w)return;let y=o.snap&&!g.altKey?md:10,b={ArrowLeft:[-y,0],ArrowRight:[y,0],ArrowUp:[0,-y],ArrowDown:[0,y]};if(b[g.key]){g.preventDefault();let[v,k]=b[g.key];i(Cg(s,o.picked,{x:w.x+v,y:w.y+k},o.mirror))}else g.key==="Delete"||g.key==="Backspace"?(g.preventDefault(),i(Sg(s,o.picked))):g.key==="Tab"&&!g.shiftKey&&o.picked<s.points.length-1?(g.preventDefault(),o.picked++,d(),m()):g.key==="Tab"&&g.shiftKey&&o.picked>0&&(g.preventDefault(),o.picked--,d(),m())});let f=lt("div",{class:"tune-shape-tools"}),m=()=>{f.replaceChildren();let g=s.points[o.picked],w=(A,L,V,U=!1,ne)=>{let ve=lt("button",{type:"button",class:`pv-btn tune-small ${L}`},A);return U&&(ve.disabled=!0),ne!==void 0&&ve.setAttribute("aria-pressed",String(ne)),ve.addEventListener("click",V),ve};if(f.append(lt("p",{class:"tune-note"},`Point ${o.picked+1} of ${s.points.length}. Drag points to move them. Click the outline to add one.`),lt("div",{class:"tune-row"},w("Remove point","tune-shape-remove",()=>i(Sg(s,o.picked)),s.points.length<=di),w(g?.c?"Straight line":"Curve the line after it","tune-shape-curve",()=>i(ev(s,o.picked))),w("Flip left to right","tune-shape-flip",()=>i(Vc(s,"x"))),w("Flip top to bottom","tune-shape-flipy",()=>i(Vc(s,"y"))))),g&&!g.c){let A=lt("label",{class:"tune-row tune-shape-round"},lt("span",{class:"tune-slot-name"},"Roundness")),L=lt("input",{type:"range",min:"0",max:String(Fa),step:"10",value:String(g.r??0)});L.addEventListener("change",()=>{let V=s.points.map(ne=>({...ne})),U=Number(L.value);U?V[o.picked].r=U:delete V[o.picked].r,i({...s,points:V})}),A.append(L),f.append(A)}let y=(A,L,V)=>{let U=lt("label",{class:`tune-row ${L}`}),ne=lt("input",{type:"checkbox"});return ne.checked=o[V],ne.addEventListener("change",()=>o[V]=ne.checked),U.append(ne,` ${A}`),U};f.append(y("Snap to a 5% grid (hold Alt to place freely)","tune-shape-snap","snap"),y("Mirror: move the matching point on the other side too","tune-shape-mirror","mirror"));let b=lt("div",{class:"tune-row tune-shape-line"},lt("span",{class:"tune-slot-name"},"Outline")),v=lt("select",{"aria-label":"Outline width"});for(let A of[0,1,2,3,4,6,8,Ba]){let L=lt("option",{value:String(A)},A?`${A} px`:"None");(s.line?.w??0)===A&&(L.selected=!0),v.append(L)}let k=lt("select",{"aria-label":"Outline color"});for(let[A,L]of Object.entries(Cn)){if(A==="transparent")continue;let V=lt("option",{value:A},L.label);(s.line?.color??"border")===A&&(V.selected=!0),k.append(V)}let C=()=>{let A=Number(v.value),L={points:s.points};A&&(L.line={w:A,color:k.value}),i(L)};v.addEventListener("change",C),k.addEventListener("change",C),b.append(v,k),f.append(b),t&&f.append(lt("div",{class:"tune-row"},w("Back to a plain box","tune-shape-reset",()=>n(null,r))))};return d(),m(),r.append(a,c,f),r}var fd=/image|portrait|avatar|picture|photo/,tv=[{ratio:null,label:"Its own shape"},{ratio:1,label:"Square"},{ratio:3/4,label:"Tall (3 by 4)"},{ratio:2/3,label:"Taller (2 by 3)"},{ratio:4/3,label:"Wide (4 by 3)"},{ratio:16/9,label:"Wider (16 by 9)"},{ratio:3,label:"Banner (3 by 1)"}],ue=(e,t={},...n)=>{let o=document.createElement(e);for(let[s,r]of Object.entries(t))o.setAttribute(s,r);return o.append(...n),o};function Lg(e,t,n,o,s="main"){let r=e.parts[n]?.part;if(!r)return null;let i=`${r}/${s}`;return(e.layout?.canvases?.[i]??t.canvases?.[i])?.pieces.find(l=>l.id===o)??null}var gd=e=>typeof e.entry=="string"?e.entry:e.entry.kind,nv=(e,t)=>e.x<t.x+t.w&&t.x<e.x+e.w&&e.y<t.y+t.h&&t.y<e.y+e.h;function ov(e,t,n){if(n.block)return n.block;for(let o of Object.values(e.parts[t]?.slots??{}))if(o.blocks[gd(n)])return o.blocks[gd(n)];return null}function Ag(e,t,n,o,s={}){let r=ue("div",{class:"tune-slot tune-canvas-card"});e.append(r);let i=()=>{r.replaceChildren();let a=Lg(n.spec(),o,t.section,t.id,t.slot),l=a?typeof a.entry=="string"?a.entry:a.entry.kind:t.id,c=Qe(t.section);r.append(ue("p",{class:"tune-note"},`Drag it anywhere in the ${c}. Drag a handle to resize it.`));let p=(b,v)=>{let k=n.dispatch(b);if(!k.ok){let C=v.querySelector(":scope > .tune-slot-error");C||v.append(C=ue("p",{class:"tune-note tune-slot-error",role:"alert"})),C.textContent=k.reason;return}r.isConnected&&i()};if(fd.test(l)&&!(a&&xe(a))){let b=ue("div",{class:"tune-row tune-canvas-shape",role:"group","aria-label":"Shape"});b.append(ue("span",{class:"tune-slot-name"},"Shape"));for(let v of tv){let k=v.ratio===null?!a?.ratio:!!a?.ratio&&Math.abs(a.ratio-v.ratio)<.001,C=ue("button",{type:"button",class:"pv-btn tune-small","data-ratio":v.ratio===null?"own":String(+v.ratio.toFixed(4)),"aria-pressed":String(k)},v.label);C.addEventListener("click",()=>p({t:"ratio",piece:t,ratio:v.ratio},b)),b.append(C)}r.append(b)}if(a&&l in Go&&r.append(Tg(a,l,t,p)),a&&l.replace(/~\d+$/,"")==="shapecustom"&&r.append(iv(a,t,p)),l==="image"&&t.section==="header"&&s.headerImage){let b=s.headerImage,v="Upload it to your board's File Manager, then paste its address.",k=ue("input",{type:"text",inputmode:"url",placeholder:"https://",spellcheck:"false","aria-label":"Header image address",class:"tune-canvas-pic"});k.value=b.get();let C=ue("p",{class:"tune-note"},b.get()?v:`No picture yet. ${v}`);k.addEventListener("change",()=>{let L=b.set(k.value.trim());C.textContent=L??v});let A=ue("div",{class:"tune-row"},ue("span",{class:"tune-slot-name"},"Picture"),k);r.append(A,C)}let d=n.spec().parts[t.section]?.part,u=d?`${d}/${t.slot}`:"",h=d?(n.spec().layout?.canvases?.[u]??o.canvases?.[u])?.pieces??[]:[];if(a&&d&&!fd.test(l)&&!xe(a)&&h.some(b=>b!==a&&!b.hidden&&fd.test(gd(b))&&!xe(b)&&nv(b.frame,a.frame))){let b=ue("div",{class:"tune-slot-advice",role:"note"},ue("p",{class:"tune-note"},"Words over a picture can be hard to read. Check them in light and dark.")),v=ov(o,d,a);if(v&&s.shade){let k=`${v}@0`,C=s.shaded?.(k)??!1,A=ue("button",{type:"button",class:"pv-btn tune-small","aria-label":"Add a shade behind the words"},C?"Shade added":"Add a shade behind the words");A.disabled=C,A.addEventListener("click",()=>{s.shade(k),r.isConnected&&i()}),b.append(A)}r.append(b)}if(a&&!xe(a)){let b=ue("div",{class:"tune-row tune-canvas-who",role:"group","aria-label":"Shows to"});b.append(ue("span",{class:"tune-slot-name"},"Shows to"));for(let[v,k]of[[null,"Everyone"],["member","Members"],["guest","Guests"]]){let C=ue("button",{type:"button",class:"pv-btn tune-small","data-who":v??"all","aria-pressed":String((a.who??null)===v)},k);C.addEventListener("click",()=>p({t:"who",piece:t,who:v},b)),b.append(C)}r.append(b)}d&&ou(t.slot)&&o.parts[d]?.card&&sv(r,n,o,t.section,d,t.slot,p);let f=ue("div",{class:"tune-row tune-canvas-layer"}),m=ue("button",{type:"button",class:"pv-btn tune-small"},"Bring forward"),g=ue("button",{type:"button",class:"pv-btn tune-small"},"Send back");m.addEventListener("click",()=>p({t:"layer",piece:t,to:"forward"},f)),g.addEventListener("click",()=>p({t:"layer",piece:t,to:"backward"},f)),f.append(m,g),r.append(f);let y=!!(d&&n.spec().layout?.canvases?.[u])||!d?h.filter(b=>b.hidden):pn(o,d,t.slot).flatMap(([b,v])=>$n(an(n.spec(),t.section,v,b)));if(y.length){let b=ue("ul",{class:"tune-slot-held"});for(let v of y){let k=v.id.startsWith("el:")?mi(o,v.id.slice(3)):ut({entry:v.entry}),C=ue("li",{"data-piece":v.id},ue("span",{class:"tune-slot-name"},k)),A=ue("button",{type:"button",class:"pv-btn tune-small","aria-label":`Show ${k}`},"Show");A.addEventListener("click",()=>p({t:"show",piece:{section:t.section,slot:t.slot,id:v.id}},C)),C.append(A),b.append(C)}r.append(ue("p",{class:"tune-slot-title"},`Taken off the ${c}`),b)}};i()}function sv(e,t,n,o,s,r,i){let a=t.spec().layout?.canvases,l=Dn(a,s).length?a:n.canvases,c=Dn(l,s),p=rn.filter(g=>c.includes(g)),d=Bi(l,s),u=g=>({t:"zone",section:o,op:g}),h=ue("div",{class:"tune-canvas-zones",role:"group","aria-label":"Columns and bars"});h.append(ue("p",{class:"tune-slot-title"},"Columns and bars"));let f=p.indexOf(r);if(f>=0&&p.length>1){let g=ue("div",{class:"tune-row tune-zone-width"}),w=`Width of the ${Nn[r].toLowerCase()}`,y=Rs-zn*(p.length-1),b=ue("input",{type:"range",min:String(zn),max:String(y),step:"1","aria-label":w}),v=ue("input",{type:"number",min:String(zn),max:String(y),step:"1","aria-label":`${w}, of ${Rs}`,class:"tune-num"});b.value=v.value=String(d[f]);let k=C=>i(u({op:"width",zone:r,cols:Math.max(zn,Math.min(y,Math.round(C)))}),g);b.addEventListener("input",()=>v.value=b.value),b.addEventListener("change",()=>k(Number(b.value))),v.addEventListener("change",()=>k(Number(v.value))),g.append(ue("span",{class:"tune-slot-name"},"Width"),b,v,ue("span",{class:"tune-note"},`of ${Rs}`)),h.append(g)}let m=ue("div",{class:"tune-row"});if(p.length<rn.length){let g=ue("button",{type:"button",class:"pv-btn tune-small","data-zone-op":"add"},"Add a column");g.addEventListener("click",()=>i(u({op:"addColumn"}),h)),m.append(g)}if(p.length>1)for(let g of p){let w=ue("button",{type:"button",class:"pv-btn tune-small","data-zone-op":`remove-${g}`},`Remove the ${Nn[g].toLowerCase()}`);w.addEventListener("click",()=>i(u({op:"removeColumn",zone:g}),h)),m.append(w)}for(let g of["top","bottom"]){let w=c.includes(g),y=Nn[g].toLowerCase(),b=ue("button",{type:"button",class:"pv-btn tune-small","data-zone-op":`${g}-${w?"hide":"show"}`},w?`Hide the ${y}`:`Show the ${y}`);b.addEventListener("click",()=>i(u({op:"bar",bar:g,show:!w}),h)),m.append(b)}h.append(m),c.some(g=>g==="top"||g==="bottom")&&h.append(ue("p",{class:"tune-note"},"Only an empty bar can be hidden.")),e.append(h)}function Mg(e,t,n,o){let s=ue("div",{class:"tune-slot tune-stamp-card"}),r=()=>{s.replaceChildren();let i=Lg(n.spec(),o,t.section,t.id,t.slot),a=i?typeof i.entry=="string"?i.entry:i.entry.kind:"";!i||!(a in Go)||s.append(Tg(i,a,t,(l,c)=>{let p=n.dispatch(l);p.ok?s.isConnected&&r():c.append(ue("p",{class:"tune-note tune-slot-error",role:"alert"},p.reason))}))};r(),s.childElementCount&&e.prepend(s)}var $g=[{v:null,label:"The skin's own"},{v:0,label:"Plain"},{v:.35,label:"Light"},{v:.7,label:"Rich"},{v:1,label:"Full"}],rv={ornline:[{v:void 0,label:"Points right"},{v:1,label:"Points left"}],orncorner:[{v:void 0,label:"Top left"},{v:1,label:"Top right"},{v:2,label:"Bottom right"},{v:3,label:"Bottom left"}]};function iv(e,t,n){return Eg(`${t.section}/${t.slot??""}/${e.id}`,e.settings?.shape,(o,s)=>{let r={...e.settings??{}};delete r.shape;let i=o?{...r,shape:o}:r;n({t:"settings",piece:t,settings:Object.keys(i).length?i:null},s)})}function Tg(e,t,n,o){let s=ue("div",{class:"tune-stamp",role:"group","aria-label":"Ornament"}),r={...e.settings?.stamp??{}},i=(d,u)=>{let h=Object.fromEntries(Object.entries(d).filter(([,g])=>g!==void 0)),f={...e.settings??{}};delete f.stamp;let m=Object.keys(h).length?{...f,stamp:h}:f;o({t:"settings",piece:n,settings:Object.keys(m).length?m:null},u)},a=(d,u,h,f,m)=>{let g=ue("label",{class:`tune-row ${u}`},ue("span",{class:"tune-slot-name"},d)),w=ue("select",{});for(let[y,b]of h){let v=ue("option",{value:y},b);y===f&&(v.selected=!0),w.append(v)}return w.addEventListener("change",()=>m(w.value,g)),g.append(w),g};s.append(a("Style","tune-stamp-family",[["","The skin's own"],...yo.map(d=>[d,Li[d]])],r.family??"",(d,u)=>i({...r,family:d||void 0},u)),a("Detail","tune-stamp-detail",$g.map(d=>[d.v===null?"":String(d.v),d.label]),r.ornate===void 0?"":String($g.find(d=>d.v===r.ornate)?.v??""),(d,u)=>i({...r,ornate:d===""?void 0:Number(d)},u)));let l=ue("div",{class:"tune-row tune-stamp-design"},ue("span",{class:"tune-slot-name"},"Design")),c=ue("button",{type:"button",class:"pv-btn tune-small"},"Another design");if(c.addEventListener("click",()=>i({...r,seed:Math.floor(Math.random()*Ai)},l)),l.append(c),r.seed!==void 0){let d=ue("button",{type:"button",class:"pv-btn tune-small"},"The skin's own");d.addEventListener("click",()=>i({...r,seed:void 0},l)),l.append(d)}s.append(l);let p=rv[t];if(p){let d=ue("div",{class:"tune-row tune-stamp-turn",role:"group","aria-label":t==="ornline"?"Which way it points":"Which corner"});d.append(ue("span",{class:"tune-slot-name"},t==="ornline"?"Points":"Corner"));for(let u of p){let h=ue("button",{type:"button",class:"pv-btn tune-small","data-turn":String(u.v??0),"aria-pressed":String(r.turn===u.v)},u.label);h.addEventListener("click",()=>i({...r,turn:u.v},d)),d.append(h)}s.append(d)}return s.append(ue("p",{class:"tune-note"},"Its color is the Fill color in Style.")),s}var Og=/image|portrait|avatar|picture|photo/,av={start:"Start",center:"Middle",end:"End"},ar=null,ke=(e,t={},...n)=>{let o=document.createElement(e);for(let[s,r]of Object.entries(t))o.setAttribute(s,r);return o.append(...n),o};function Rn(e,t,n=!1){let o=ke("button",{type:"button",class:"pv-btn tune-small","aria-label":t},e);return o.disabled=n,o}function Rg(e,t,n,o,s={}){let r=ke("div",{class:"tune-slot"});e.append(r);let i="id"in t?t.id:null,a=()=>{r.replaceChildren();let l=n.spec().parts[t.section],c=l&&o.parts[l.part]?.slots[t.slot];if(!l||!c)return;let p={section:t.section,slot:t.slot},d=an(n.spec(),t.section,c,t.slot),u=`${p.section}/${p.slot}`,h=s.label??c.label;r.classList.toggle("tune-grid",!!d.grid);let f=(v,k,C)=>{let A=n.dispatch(v);if(!A.ok){let L=k.querySelector(":scope > .tune-slot-error");L||k.append(L=ke("p",{class:"tune-note tune-slot-error",role:"alert"})),L.textContent=A.reason;return}C&&(ar=`${u}/${C}`),r.isConnected&&a()};r.append(ke("p",{class:"tune-slot-title"},`${h}: ${d.grid?"pieces placed freely":"pieces in order"}`));let m=ke("div",{class:"tune-row tune-slot-free"}),g=ke("input",{type:"checkbox",id:`free-${u.replace("/","-")}`});if(g.checked=!!d.grid,g.addEventListener("change",()=>f(g.checked?{t:"freeUp",slot:p}:{t:"lineUp",slot:p},m)),m.append(g,ke("label",{for:g.id},"Place freely")),d.grid&&d.grid.cols*2<=oo){let v=Rn("Finer grid",`Finer grid: ${d.grid.cols*2} columns`);v.addEventListener("click",()=>f({t:"finer",slot:p},m)),m.append(v)}r.append(m),!d.grid&&!d.lined&&r.append(ke("p",{class:"tune-note"},"Drop a piece anywhere in this spot to place it freely."));let w=ke("ol",{class:"tune-slot-list"}),y=Hn(d),b=$n(d);if((!i||!y.some(v=>v.id===i))&&(i=y[0]?.id??null),y.forEach((v,k)=>{let C={...p,id:v.id},A=ut(v),L=ke("li",{tabindex:"0","data-piece":v.id,"aria-label":A});"id"in t&&v.id===t.id&&L.classList.add("tune-slot-focus"),L.append(ke("span",{class:"tune-slot-name"},A));let V=ke("div",{class:"tune-piece-tools"});if(d.grid){if(v.id!==i){let ye=Rn("Place",`Place ${A}`);ye.addEventListener("click",()=>{i=v.id,ar=`${u}/${v.id}`,a()}),V.append(ye)}}else{let ye=Rn("\u2191",`Move ${A} up`,k===0),_=Rn("\u2193",`Move ${A} down`,k===y.length-1);ye.addEventListener("click",()=>f({t:"drop",piece:C,target:{kind:"insert",slot:p,index:k-1}},L)),_.addEventListener("click",()=>f({t:"drop",piece:C,target:{kind:"insert",slot:p,index:k+1}},L)),V.append(ye,_)}let U=Rn("Hide",`Hide ${A}`);U.addEventListener("click",()=>f({t:"hide",piece:C},L));let ne=Rn("Take out",`Take out ${A}`);if(ne.addEventListener("click",()=>f({t:"remove",piece:C},L)),V.append(U,ne),L.append(V),L.addEventListener("keydown",ye=>{if(ye.target!==L)return;let _=v.cell,B=null;if(!d.grid)ye.key==="ArrowUp"&&k>0&&(B={t:"drop",piece:C,target:{kind:"insert",slot:p,index:k-1}}),ye.key==="ArrowDown"&&k<y.length-1&&(B={t:"drop",piece:C,target:{kind:"insert",slot:p,index:k+1}});else if(_){let ee={ArrowLeft:{c:_.c-1},ArrowRight:{c:_.c+1},ArrowUp:{r:_.r-1},ArrowDown:{r:_.r+1}}[ye.key];ee&&(B={t:"drop",piece:C,target:{kind:"cell",slot:p,cell:{..._,...ee}}})}B&&(ye.preventDefault(),f(B,L,v.id))}),d.grid&&v.cell&&v.id===i){L.append(lv(C,v.cell,d.grid.cols,f));let ye=ke("div",{class:"tune-row tune-slot-layer"},ke("span",{},`Layer ${v.layer??0}`));for(let[ee,Y]of[["forward","Bring forward"],["backward","Send back"]]){let Q=Rn(Y,`${Y}: ${A}`);Q.addEventListener("click",()=>f({t:"layer",piece:C,to:ee},ye,C.id)),ye.append(Q)}L.append(ye);let _=pt(v.entry),B=y.filter(ee=>ee!==v&&ee.cell&&Xo(ee.cell,v.cell)).map(ee=>pt(ee.entry));if(Og.test(_)?null:B.some(ee=>Og.test(ee))?v:null){let ee=ke("div",{class:"tune-slot-advice",role:"note"},ke("p",{class:"tune-note"},"Words over a picture can be hard to read. Check them in light and dark.")),Y=c.blocks[_]?`${c.blocks[_]}@0`:null;if(Y&&s.shade){let Q=s.shaded?.(Y)??!1,We=Rn(Q?"Shade added":"Add a shade behind the words","Add a shade behind the words",Q);We.addEventListener("click",()=>{s.shade(Y),ar=`${u}/${v.id}`,a()}),ee.append(We)}L.append(ee)}}let ve=typeof v.entry=="string"?s.facts?.[pt(v.entry)]:void 0;ve&&L.append(cv(C,v.settings??{},ve,f)),w.append(L)}),r.append(w),y.length||r.append(ke("p",{class:"tune-note"},"This spot is empty. Drag a piece here from Add pieces.")),b.length){let v=ke("div",{class:"tune-slot-held"},ke("p",{class:"tune-slot-title"},"Hidden")),k=ke("ul",{class:"tune-slot-list"});for(let C of b){let A={...p,id:C.id},L=ut(C),V=ke("li",{tabindex:"0","data-piece":C.id,"aria-label":`${L}, hidden. Press Enter to show it.`}),U=()=>f({t:"show",piece:A},V,C.id),ne=Rn("Show",`Show ${L}`);ne.addEventListener("click",U),V.addEventListener("keydown",ve=>{ve.key==="Enter"&&ve.target===V&&(ve.preventDefault(),U())}),V.append(ke("span",{class:"tune-slot-name"},L),ke("div",{class:"tune-piece-tools"},ne)),k.append(V)}v.append(k),r.append(v)}if(n.spec().layout?.boxes[Ut(l.part,t.slot)]){let v=ke("button",{type:"button",class:"tune-slot-reset"},"Back to the layout's own pieces"),k=ke("div",{},v);v.addEventListener("click",()=>f({t:"reset",slot:p},k)),r.append(k)}if(ar?.startsWith(`${u}/`)){let v=ar.slice(u.length+1);ar=null,[...r.querySelectorAll("li[data-piece]")].find(k=>k.dataset.piece===v)?.focus()}};a()}function lv(e,t,n,o){let s=ke("div",{class:"tune-cell"}),r={section:e.section,slot:e.slot},i=l=>({t:"drop",piece:e,target:{kind:"cell",slot:r,cell:{...t,...l}}}),a=[["Column",t.c,1,n-t.w+1,l=>i({c:l})],["Width",t.w,1,n-t.c+1,l=>({t:"resize",piece:e,w:l,h:t.h})],["Row",t.r,1,1/0,l=>i({r:l})],["Height",t.h,1,1/0,l=>({t:"resize",piece:e,w:t.w,h:l})]];for(let[l,c,p,d,u]of a){let h=ke("div",{class:"tune-row tune-stepper"},ke("span",{},l)),f=Rn("\u2212",`${l} down`,c<=p),m=Rn("+",`${l} up`,c>=d);f.addEventListener("click",()=>o(u(c-1),h,e.id)),m.addEventListener("click",()=>o(u(c+1),h,e.id)),h.append(f,ke("output",{"aria-label":l},String(c)),m),s.append(h)}for(let[l,c]of[["x","Line up across"],["y","Line up top to bottom"]]){let p=ke("div",{class:"tune-row"}),d=ke("select",{"aria-label":c});d.append(ke("option",{value:""},"Fill its cells"),...Sn.map(u=>ke("option",{value:u},av[u]))),d.value=t[l]??"",d.addEventListener("change",()=>o({t:"align",piece:e,[l]:d.value||void 0},p,e.id)),p.append(ke("label",{},c),d),s.append(p)}return s}function cv(e,t,n,o){let s=ke("details",{class:"tune-slot-piece"},ke("summary",{},"Which facts show, and their words")),r=i=>{let a=structuredClone(t);i(a),a.hide&&!a.hide.length&&delete a.hide,a.labels&&!Object.keys(a.labels).length&&delete a.labels,o({t:"settings",piece:e,settings:a.hide||a.labels?a:null},s)};for(let i of n){let a=ke("div",{class:"tune-slot-fact"}),l=ke("input",{type:"checkbox","aria-label":`Show ${i.label}`});l.checked=!t.hide?.includes(i.role),l.addEventListener("change",()=>{let p=new Set(t.hide??[]);if(l.checked?p.delete(i.role):p.add(i.role),n.every(d=>p.has(d.role))){l.checked=!0;let d=s.querySelector(":scope > .tune-slot-error");d||s.append(d=ke("p",{class:"tune-note tune-slot-error",role:"alert"})),d.textContent="Keep at least one fact. To show none, take the piece out.";return}r(d=>d.hide=n.map(u=>u.role).filter(u=>p.has(u)))});let c=ke("input",{type:"text",maxlength:"40",placeholder:i.label,"aria-label":`Words for ${i.label}`});c.value=t.labels?.[i.role]??"",c.addEventListener("change",()=>{let p=c.value.trim();r(d=>{let u={...d.labels??{}};p&&p!==i.label?u[i.role]=p:delete u[i.role],d.labels=u})}),a.append(l,c),s.append(a)}return s.append(ke("p",{class:"tune-note"},"Leave the words blank to keep the layout's own.")),s}var Ya="The layout's own",Kt=e=>`${e} px`,No=e=>e&&Object.values(e).some(t=>t!==void 0)?e:void 0,Ja=[["top","Top"],["right","Right"],["bottom","Bottom"],["left","Left"]],Qa=[["tl","Top left"],["tr","Top right"],["br","Bottom right"],["bl","Bottom left"]],bd=[["t","Top"],["r","Right"],["b","Bottom"],["l","Left"]];function Pg(e,t){uv();let{el:n,row:o}=e,{now:s,set:r}=t,i=(_,B,X,ee,Y,Q,We,Pe,Ue,ae=!1)=>{let be=Math.min(Q,Math.max(Y,Math.round(ee/We)*We)),ht=o(_,B,e.slider(Y,Q,We,X??be,Pe,Qt=>{ht.classList.remove("tune-unset"),r(ur=>Ue(ur,Qt))}));if(ae&&ht.querySelectorAll("wa-slider, input").forEach(Qt=>Qt.disabled=!0),X===void 0)ht.classList.add("tune-unset");else if(!ae){let Qt=n("button",{type:"button",class:"tune-link"},"Use the layout's own");Qt.addEventListener("click",()=>r(ur=>Ue(ur,void 0),!0)),ht.append(Qt)}return ht},a=(_,B,X,ee)=>o(_,B,e.checkbox(X,ee)),l=e.group("Fill",!1);e.color("Fill color",s.fill?.color,"",(_,B)=>_.fill=No({..._.fill,color:B}));let c=s.fill?.layers??[],p=(_,B)=>_.fill=No({..._.fill,layers:B.length?B:void 0});if(c.forEach((_,B)=>{let X=n("div",{class:"tune-layer-head"});X.append(n("strong",{},`Layer ${B+1}: ${_.kind==="gradient"?"gradient":"picture"}`));let ee=ae=>()=>r(be=>{let ht=[...be.fill?.layers??[]],[Qt]=ht.splice(B,1);ht.splice(ae,0,Qt),p(be,ht)},!0);for(let[ae,be,ht]of[["Up",B-1,B===0],["Down",B+1,B===c.length-1]]){let Qt=n("button",{type:"button",class:"tune-link"},ae);Qt.disabled=ht,Qt.addEventListener("click",ee(be)),X.append(Qt)}let Y=n("button",{type:"button",class:"tune-link"},"Remove");Y.addEventListener("click",()=>r(ae=>p(ae,(ae.fill?.layers??[]).filter((be,ht)=>ht!==B)),!0)),X.append(Y),l.append(X);let Q=(ae,be=!1)=>r(ht=>ae(ht.fill.layers[B]),be);if(_.kind==="gradient"){e.gradient(l,_.gradient,(ae,be)=>Q(ht=>ht.kind==="gradient"&&ae(ht.gradient),be));return}let We=n("input",{type:"url",class:"tune-text",placeholder:"https://",value:_.url,"aria-label":"Picture address"}),Pe=n("p",{class:"tune-note"});We.addEventListener("change",()=>{let ae=We.value.trim();Pe.textContent=Il(ae)?"":"Use an address that starts with https:// and has no spaces, quotes or brackets.",Il(ae)&&Q(be=>be.kind==="image"&&(be.url=ae))}),o(l,"Picture address",We).append(Pe);let Ue=typeof _.size=="string"?_.size:"pct";o(l,"Picture size",e.select([...Object.entries(Wp).map(([ae,be])=>({value:ae,label:be})),{value:"pct",label:"A size I pick"}],Ue,ae=>Q(be=>be.kind==="image"&&(be.size=ae==="pct"?{pct:100}:ae),!0))),typeof _.size!="string"&&o(l,"Size",e.slider(10,400,5,_.size.pct,ae=>`${ae} %`,ae=>Q(be=>be.kind==="image"&&(be.size={pct:ae})))),o(l,"Across",e.slider(0,100,1,_.x,ae=>`${ae} %`,ae=>Q(be=>be.kind==="image"&&(be.x=ae)))),o(l,"Down",e.slider(0,100,1,_.y,ae=>`${ae} %`,ae=>Q(be=>be.kind==="image"&&(be.y=ae)))),o(l,"Repeat",e.select(Object.entries(Up).map(([ae,be])=>({value:ae,label:be})),_.repeat,ae=>Q(be=>be.kind==="image"&&(be.repeat=ae)))),o(l,"Stays put while scrolling",e.checkbox(!!_.fixed,ae=>Q(be=>be.kind==="image"&&(ae?be.fixed=!0:delete be.fixed)))),o(l,"Picture strength",e.slider(0,100,5,Math.round((_.strength??1)*100),ae=>`${ae} %`,ae=>Q(be=>be.kind==="image"&&(ae>=100?delete be.strength:be.strength=ae/100))))}),c.length<jp){let _=n("div",{class:"tune-actions"}),B=(ee,Y)=>{let Q=n("button",{type:"button",class:"pv-btn"},ee);Q.addEventListener("click",()=>r(We=>p(We,[...We.fill?.layers??[],Y()]),!0)),_.append(Q)},X=t.roles;B("Add a gradient",()=>({kind:"gradient",gradient:{from:X.accent,to:X.surface,angle:135,shape:"linear",stops:[{color:X.accent,at:0},{color:X.surface,at:100}]}})),B("Add a picture",()=>({kind:"image",url:"https://",size:"cover",x:50,y:50,repeat:"none"})),l.append(_),l.append(n("p",{class:"tune-note"},"Layers sit top first. A picture needs its own https address. Pictures from Jcink's File Manager work."))}let d=e.group("Border",!1),u=s.borders,h=!Ja.some(([_])=>u?.[_])&&!t.memo.has(`split:border:${t.id}`),f=(_,B)=>{let X=u?.[_];o(d,B,e.select([{value:"",label:Ya},...Object.entries(Rl).map(([ee,Y])=>({value:ee,label:Y}))],X?X.width===0?"none":X.style:"",ee=>r(Y=>{let Q={...Y.borders};ee?Q[_]=ee==="none"?{width:0,style:"none",color:"border"}:{width:Q[_]?.width||2,style:ee,color:Q[_]?.color??"border"}:delete Q[_],Y.borders=No(Q)},!0))),X&&X.width>0&&(o(d,`${B} width`,e.slider(1,Dp,1,X.width,Kt,ee=>r(Y=>Y.borders[_].width=ee))),e.color(`${B} color`,X.color,t.roles.border,(ee,Y)=>ee.borders[_].color=Y??"border"))};if(a(d,"Same on every side",h,_=>r(B=>{_?t.memo.delete(`split:border:${t.id}`):t.memo.add(`split:border:${t.id}`);let X=B.borders;if(X)if(_){let ee=X.all??Ja.map(([Y])=>X[Y]).find(Boolean);B.borders=ee?{all:ee}:void 0}else X.all&&(B.borders=Object.fromEntries(Ja.map(([ee])=>[ee,{...X.all}])))},!0)),h)f("all","Border");else for(let[_,B]of Ja)f(_,`${B} border`);let m=s.outline;o(d,"Outline",e.select([{value:"",label:"None"},...Object.entries(Rl).filter(([_])=>_!=="none").map(([_,B])=>({value:_,label:B}))],m?.style??"",_=>r(B=>B.outline=_?{width:B.outline?.width??2,style:_,color:B.outline?.color??"accent",offset:B.outline?.offset??2}:void 0,!0))),m&&(o(d,"Outline width",e.slider(0,10,1,m.width,Kt,_=>r(B=>B.outline.width=_))),o(d,"Outline gap",e.slider(-10,20,1,m.offset,Kt,_=>r(B=>B.outline.offset=_))),e.color("Outline color",m.color,t.roles.accent,(_,B)=>_.outline.color=B??"accent"));let g=e.group("Corners",!1),w=s.corners,y=!Qa.some(([_])=>w?.[_]!==void 0)&&!t.memo.has(`split:corner:${t.id}`);a(g,"Same on every corner",y,_=>r(B=>{if(_?t.memo.delete(`split:corner:${t.id}`):t.memo.add(`split:corner:${t.id}`),!B.corners)return;let X=B.corners??{},ee=X.all??Qa.map(([Y])=>X[Y]).find(Y=>Y!==void 0)??t.seen.radius;B.corners=_?{all:ee}:Object.fromEntries(Qa.map(([Y])=>[Y,X[Y]??ee]))},!0));let b=_=>(B,X)=>B.corners=No({...B.corners,[_]:X});if(y)i(g,"Corners",w?.all,t.seen.radius,0,zl,1,Kt,b("all"));else for(let[_,B]of Qa)i(g,B,w?.[_],w?.all??t.seen.radius,0,zl,1,Kt,b(_));let v=e.group("Shadow",!1),k=s.shadows;if(o(v,"Shadow",e.select([{value:"",label:Ya},{value:"none",label:"No shadow"},{value:"own",label:"My own shadows"}],k===void 0?"":k.length?"own":"none",_=>r(B=>B.shadows=_===""?void 0:_==="none"?[]:B.shadows?.length?B.shadows:[_g()],!0))),(k??[]).forEach((_,B)=>{let X=(Pe,Ue=!1)=>r(ae=>Pe(ae.shadows[B]),Ue),ee=n("div",{class:"tune-layer-head"});ee.append(n("strong",{},`Shadow ${B+1}`));let Y=n("button",{type:"button",class:"tune-link"},"Remove");Y.addEventListener("click",()=>r(Pe=>Pe.shadows=Pe.shadows.filter((Ue,ae)=>ae!==B),!0)),ee.append(Y),v.append(ee);let Q=o(v,"Where it falls",e.slider(0,359,1,_.angle,Pe=>`${Pe}\xB0`,Pe=>{We.set(Pe),X(Ue=>Ue.angle=Pe)})),We=dv(n,_.angle,Pe=>{let Ue=Q.querySelector("input.tune-num");Ue&&(Ue.value=String(Pe));let ae=Q.querySelector("wa-slider");ae&&(ae.value=Pe),X(be=>be.angle=Pe)});Q.prepend(We.node),o(v,"Distance",e.slider(0,60,1,_.distance,Kt,Pe=>X(Ue=>Ue.distance=Pe))),o(v,"Softness",e.slider(0,80,1,_.blur,Kt,Pe=>X(Ue=>Ue.blur=Pe))),o(v,"Spread",e.slider(-20,40,1,_.spread,Kt,Pe=>X(Ue=>Ue.spread=Pe))),o(v,"Strength",e.slider(0,100,1,Math.round(_.strength*100),Pe=>`${Pe} %`,Pe=>X(Ue=>Ue.strength=Pe/100))),e.color("Shadow color",_.color,"#000000",(Pe,Ue)=>Pe.shadows[B].color=Ue??{light:"#000000",dark:"#000000"}),o(v,"Inside the box",e.checkbox(!!_.inset,Pe=>X(Ue=>Pe?Ue.inset=!0:delete Ue.inset)))}),k?.length&&k.length<Hp){let _=n("button",{type:"button",class:"pv-btn"},"Add another shadow");_.addEventListener("click",()=>r(B=>B.shadows=[...B.shadows??[],_g()],!0)),v.append(_)}let C=e.group("Spacing",!1),A=s.padding,L=!bd.some(([_])=>A?.[_]!==void 0)&&!t.memo.has(`split:pad:${t.id}`);a(C,"Same room on every side",L,_=>r(B=>{if(_?t.memo.delete(`split:pad:${t.id}`):t.memo.add(`split:pad:${t.id}`),!B.padding)return;let X=B.padding??{};B.padding=_?{all:X.t??X.l??X.all??t.seen.padY}:{t:X.all??t.seen.padY,r:X.all??t.seen.padX,b:X.all??t.seen.padY,l:X.all??t.seen.padX}},!0));let V=_=>(B,X)=>B.padding=No({...B.padding,[_]:X});if(L)i(C,"Room inside",A?.all,t.seen.padY,0,Pl,1,Kt,V("all"));else for(let[_,B]of bd)i(C,`Room inside, ${B.toLowerCase()}`,A?.[_],_==="l"||_==="r"?t.seen.padX:t.seen.padY,0,Pl,1,Kt,V(_));for(let[_,B]of bd)i(C,`Room outside, ${B.toLowerCase()}`,s.margin?.[_],0,0,Vp,1,Kt,(X,ee)=>X.margin=No({...X.margin,[_]:ee}));let U=e.group("Size",!1),ne=s.box;if(t.framed){if(U.append(n("p",{class:"tune-note"},"Its frame on the page sets its size. Drag a handle to resize it, and the pieces under it move down to make room.")),ne){let _=n("button",{type:"button",class:"tune-link"},"Clear the old size settings");_.addEventListener("click",()=>r(B=>delete B.box,!0)),U.append(_)}}else{let _=Y=>Q=>{let We={...Q.box};Y(We),Q.box=No(We)},B=ne?.w;o(U,"Width",e.select([{value:"",label:Ya},{value:"auto",label:"As wide as its words"},{value:"px",label:"Pixels"},{value:"pct",label:"A share of the space"}],B===void 0?"":B==="auto"?"auto":"px"in B?"px":"pct",Y=>r(_(Q=>Q.w=Y===""?void 0:Y==="auto"?"auto":Y==="px"?{px:Math.max(so[0],Math.round(t.seen.width??200))}:{pct:100}),!0))),B&&B!=="auto"&&"px"in B&&o(U,"Width in pixels",e.slider(so[0],Lr,1,B.px,Kt,Y=>r(_(Q=>Q.w={px:Y})))),B&&B!=="auto"&&"pct"in B&&o(U,"Share",e.slider(1,100,1,B.pct,Y=>`${Y} %`,Y=>r(_(Q=>Q.w={pct:Y}))));let X=ne?.h,ee=e.select([{value:"",label:Ya},{value:"auto",label:"As tall as what it holds"},{value:"px",label:"Pixels"}],X===void 0?"":X==="auto"?"auto":"px",Y=>r(_(Q=>Q.h=Y===""?void 0:Y==="auto"?"auto":{px:120}),!0));ee.disabled=t.guarded,o(U,"Height",ee),X&&X!=="auto"&&!t.guarded&&o(U,"Height in pixels",e.slider(1,Lr,1,X.px,Kt,Y=>r(_(Q=>Q.h={px:Y})))),i(U,"Least height",ne?.minH,0,0,Lr,1,Kt,(Y,Q)=>_(We=>We.minH=Q)(Y)),i(U,"Most width",ne?.maxW,t.seen.width??600,so[0],Lr,1,Kt,(Y,Q)=>_(We=>We.maxW=Q)(Y)),U.append(n("p",{class:"tune-note"},"On phones nothing runs wider than the screen."))}let ve=e.group("Effects",!1),ye=["blur","rotate"];for(let[_,B]of Object.entries(Gp)){let X=t.guarded&&ye.includes(_),ee=_==="brightness"||_==="contrast"||_==="saturate"?100:0;i(ve,B.label,s.effects?.[_],ee,B.min,B.max,1,Y=>`${Y} ${B.unit}`,(Y,Q)=>Y.effects=No({...Y.effects,[_]:Q}),X)}return t.guarded&&ve.append(n("p",{class:"tune-note"},"This holds Jcink's ad or copyright notice, so it can't be hidden, faded, blurred, tilted or cut.")),ve}var _g=()=>({angle:90,distance:4,blur:12,spread:0,color:{light:"#000000",dark:"#000000"},strength:.2});function dv(e,t,n){let o=e("div",{class:"tune-dial",role:"slider",tabindex:"0","aria-label":"Where the shadow falls","aria-valuemin":"0","aria-valuemax":"359"}),s=e("span",{class:"tune-dial-dot","aria-hidden":"true"});o.append(s);let r=t,i=l=>{r=(Math.round(l)%360+360)%360,o.setAttribute("aria-valuenow",String(r)),o.setAttribute("aria-valuetext",`${r} degrees`),s.style.transform=`rotate(${r}deg) translateX(14px)`};i(t);let a=l=>{let c=o.getBoundingClientRect();i(Math.atan2(l.clientY-(c.top+c.height/2),l.clientX-(c.left+c.width/2))*180/Math.PI),n(r)};return o.addEventListener("pointerdown",l=>{o.setPointerCapture(l.pointerId),a(l);let c=p=>a(p);o.addEventListener("pointermove",c),o.addEventListener("pointerup",()=>o.removeEventListener("pointermove",c),{once:!0})}),o.addEventListener("keydown",l=>{let c=l.shiftKey?15:5;if(l.key==="ArrowRight"||l.key==="ArrowUp")i(r+c);else if(l.key==="ArrowLeft"||l.key==="ArrowDown")i(r-c);else return;l.preventDefault(),n(r)}),{node:o,set:i}}var pv=[".tune-layer-head { display: flex; align-items: center; gap: 8px; margin: 10px 0 4px; }",".tune-layer-head strong { flex: 1; font-size: 13px; }",".tune-text { width: 100%; box-sizing: border-box; font: inherit; padding: 4px 6px; border: 1px solid currentColor; border-radius: 4px; }",".tune-dial { position: relative; width: 36px; height: 36px; flex: none; border-radius: 50%; border: 2px solid currentColor; cursor: grab; touch-action: none; margin-right: 8px; }",".tune-dial:focus-visible { outline: 2px solid currentColor; outline-offset: 2px; }",".tune-dial-dot { position: absolute; left: 50%; top: 50%; width: 8px; height: 8px; margin: -4px 0 0 -4px; border-radius: 50%; background: currentColor; }"].join(`
`);function uv(){if(document.getElementById("mw-style-box-css"))return;let e=document.createElement("style");e.id="mw-style-box-css",e.textContent=pv,document.head.append(e)}function el(e){return e.split(/[:(]/)[0].trim()}var wd=e=>e.toLowerCase().replace(/[’']s\b/g,"").split(/[^a-z0-9]+/).filter(t=>t&&!["the","a","an","of","link","full","web","address","text","long"].includes(t));function hv(e,t,n){let o=wd(n);if(!o.length)return 0;let s=[wd(el(t)),wd(e.replace(/([a-z])([A-Z])/g,"$1 $2"))],r=0;for(let i of s){if(!i.length)continue;if(i.join(" ")===o.join(" "))return 1;let a=i.filter(l=>o.includes(l)).length;r=Math.max(r,a/Math.max(i.length,o.length))}return r}function Ig(e,t,n={}){let o={},s=new Set;for(let[i,a]of Object.entries(n))i in e&&(o[i]=a,s.add(a));let r=[];for(let[i,a]of Object.entries(e))if(!(i in o||i.startsWith("field_")))for(let l of t){let c=hv(i,a.label,l.name);c>=.5&&r.push({role:i,id:l.id,s:c})}r.sort((i,a)=>a.s-i.s);for(let i of r)i.role in o||s.has(i.id)||(o[i.role]=i.id,s.add(i.id));return o}function zg(){try{return(JSON.parse(localStorage.getItem("musewith-brief")??"{}").board?.fields??[]).flatMap(t=>Number.isInteger(t.id)&&t.id>0&&t.id<1e3?[{id:t.id,name:typeof t.name=="string"?t.name.slice(0,60):""}]:[])}catch{return[]}}var mv={text:"A short answer, one line",long:"Long text, several paragraphs",url:"A full web address, starting with https://"};function Ng(e,t){return Object.entries(e).map(([n,o])=>{let s=n.match(/^field_(\d+)$/),r=s?o.label.replace(/\s*\(field \d+\)$/,""):o.label.split(/[:(]/)[0].trim(),i=o.label.indexOf(":"),a=s||i<0?"":o.label.slice(i+1).trim();return{role:n,name:r,about:a?a.charAt(0).toUpperCase()+a.slice(1):"",answer:mv[o.kind],field:s?Number(s[1]):t[n]??null}})}var gi=e=>e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");function Fg(e,t){let n=t.filter(r=>r.field!==null),o=t.filter(r=>r.field===null),s=r=>`<li><h3>${gi(r.name)}${r.field!==null?` <span class="num">field ${r.field}</span>`:""}</h3>${r.about?`<p>${gi(r.about)}</p>`:""}<p class="kind">${gi(r.answer)}</p></li>`;return`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${gi(e)}: field sheet</title>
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
<h1>${gi(e)}: field sheet</h1>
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
`}var qt=4.5,Bg=12,vd=[["text","background"],["text","surface"],["text","card"],["textMuted","background"],["textMuted","surface"],["link","background"],["link","surface"],["onAccent","accent"],["text","panel"]];function Fo(e,t,n){let o=n??e.tokens.themes[t];if(!o)return null;let s=e.tokens.panelOpacity[t];return{...o,panel:Wn(o.background,o.panel??o.surface,s.panel),card:Wn(o.background,o.card??o.surfaceAlt,s.card)}}function Dg(e){let t=[],n=[...["light","dark"].map(o=>({label:o,name:o,roles:Fo(e,o)})),...(e.tokens.themes.extra??[]).map(o=>({label:o.name,name:o.base,roles:Fo(e,o.base,o.colors)}))];for(let{label:o,name:s,roles:r}of n){if(!r)continue;for(let[a,l]of vd){let c=ot(r[a],r[l]);c<qt&&t.push({check:"contrast",severity:"advice",message:`${o} theme: ${a} on ${l} is ${c.toFixed(2)}:1, needs ${qt}:1`})}let i=e.tokens.backdrop?.kind==="gradient"?e.tokens.backdrop.gradient?.[s]:void 0;if(i){let a=on(i);a.forEach((l,c)=>{let p=c===0?"start":c===a.length-1?"end":`color ${c+1}`,d=ot(r.text,l.color);d<qt&&t.push({check:"contrast",severity:"advice",message:`${o} theme: text on the gradient's ${p} ${p.startsWith("color")?"":"color "}is ${d.toFixed(2)}:1, needs ${qt}:1`.replace("  "," ")})})}for(let[a,l]of Object.entries(e.tokens.groupColors)){let c=typeof l=="string"?l:l[s];for(let p of["background","surface"]){let d=ot(c,r[p]);d<qt&&t.push({check:"contrast",severity:"advice",message:`${o} theme: group ${a} color on ${p} is ${d.toFixed(2)}:1, needs ${qt}:1`})}}for(let a of e.tokens.prefixes){let l=ot(a.color,r.surface);l<qt&&t.push({check:"contrast",severity:"advice",message:`${o} theme: prefix "${a.label}" on surface is ${l.toFixed(2)}:1, needs ${qt}:1`})}}return t.push(...fv(e)),t}function bi(e,t,n){if(!t)return null;if(typeof t!="string")return t[n];let o=Fo(e,n);return!o||t==="transparent"?null:t==="borderStrong"?o.borderStrong??Wn(o.border,o.text,.5):o[t]??null}function tl(e,t,n,o){let s=e.tokens.elements?.[t];if(!s||s.hide||!e.tokens.themes[n])return null;let r=s.fill?.layers??[],i=r.flatMap(d=>d.kind==="gradient"?[d.gradient]:[]),a=r.some(d=>d.kind==="image");if(!s.color&&!s.fill?.color&&!i.length&&!s.textGradient)return null;let l=a?[]:i.length?i.flatMap(d=>on(d).map(u=>u.color)):s.fill?.color?[bi(e,s.fill.color,n)]:[],c=l.length&&l.every(Boolean)?l:o?.behind?[o.behind]:[];if(!c.length)return null;if(s.textGradient){let d=on(s.textGradient).map(u=>({fg:u.color,ratio:Math.min(...c.map(h=>ot(u.color,h)))})).sort((u,h)=>u.ratio-h.ratio)[0];return{ratio:d.ratio,fg:d.fg,bgs:c,letters:!0}}let p=s.color?bi(e,s.color,n):o?.color||Fo(e,n).text;return p?{ratio:Math.min(...c.map(d=>ot(p,d))),fg:p,bgs:c}:null}function fv(e){let t=[];for(let n of["light","dark"])for(let o of Object.keys(e.tokens.elements??{})){let s=tl(e,o,n);s&&s.ratio<qt&&t.push({check:"contrast",severity:"advice",message:`${n} theme: element ${o} text on its fill is ${s.ratio.toFixed(2)}:1, needs ${qt}:1`})}return t}function gv(e){let t=e.tokens.typography;return t.baseSizePx/t.scaleRatio}function Hg(e){let t=gv(e);return t+1e-9<Bg?[{check:"font-floor",message:`Smallest text is ${t.toFixed(2)}px, the floor is ${Bg}px`}]:[]}var bv=e=>({check:"copyright",severity:"hard",message:e});function wv(e,t,n){let o=gs(e);if(o==="gradient"){let s=e.tokens.backdrop?.gradient?.[t];if(s)return on(s).map((r,i,a)=>({what:i===0?"the gradient's start":i===a.length-1?"the gradient's end":`the gradient's color ${i+1}`,color:r.color}))}if(o==="photo"){let r=`#${Math.round(255*Math.min(1,e.tokens.backgroundDim[t].brightness)).toString(16).padStart(2,"0").repeat(3)}`.toUpperCase();return[{what:"a dark photo",color:"#000000",photo:!0},{what:"a light photo",color:r,photo:!0}]}return[{what:"the page background",color:n}]}function jg(e){let t=[],n=[...["light","dark"].map(o=>({label:o,base:o,own:void 0})),...(e.tokens.themes.extra??[]).map(o=>({label:o.name,base:o.base,own:o.colors}))];for(let{label:o,base:s,own:r}of n){let i=Fo(e,s,r);if(!i)continue;let a=r??e.tokens.themes[s],l=e.tokens.panelOpacity[s].panel;for(let c of wv(e,s,a.background)){let p=Wn(c.color,a.panel??a.surface,l);for(let[d,u]of[["words",i.text],["links",i.link]]){let h=ot(u,p);if(h<qt){let f=c.what==="the page background"?"the page panel":`the page panel over ${c.what}`,m=`${o} theme: Jcink's copyright ${d} on ${f} are ${h.toFixed(2)}:1, need ${qt}:1`;t.push(c.photo?{check:"copyright",severity:"soft",message:`${m}. Check it over the real photo`}:bv(m))}}}}return t}var Wg=/^#[0-9a-f]{6}$/,vv=e=>Wg.test(e);function nl(e){let t=e.trim().toLowerCase();return t.startsWith("#")||(t=`#${t}`),/^#[0-9a-f]{3}$/.test(t)&&(t=`#${t[1]}${t[1]}${t[2]}${t[2]}${t[3]}${t[3]}`),Wg.test(t)?t:null}function Vg(e){let t=parseInt(e.slice(1),16),n=(t>>16&255)/255,o=(t>>8&255)/255,s=(t&255)/255,r=Math.max(n,o,s),i=r-Math.min(n,o,s),a=0;return i&&(r===n?a=(o-s)/i%6:r===o?a=(s-n)/i+2:a=(n-o)/i+4,a*=60,a<0&&(a+=360)),{h:a,s:r?i/r:0,v:r}}function ol(e,t,n){let o=s=>{let r=(s+e/60)%6;return Math.round((n-n*t*Math.max(0,Math.min(r,4-r,1)))*255)};return`#${[o(5),o(3),o(1)].map(s=>s.toString(16).padStart(2,"0")).join("")}`}function yv(e,t=7){let n=Bs(e);return Array.from({length:t},(o,s)=>Yi({...n,l:92-77*s/(t-1)}))}function xv(){try{let e=localStorage.getItem("musewith-brief"),t=e?JSON.parse(e).palette:[];return Array.isArray(t)?t.filter(n=>typeof n=="string"&&vv(n)).slice(0,12):[]}catch{return[]}}var Ct=(e,t={},n)=>{let o=document.createElement(e);for(let[s,r]of Object.entries(t))o.setAttribute(s,r);return n!==void 0&&(o.textContent=n),o},sl=null;function ws(e){let t=nl(e.value)??"#000000",n=Vg(t),o=Ct("div",{class:"cp"}),s=Ct("button",{type:"button",class:"cp-button","aria-expanded":"false","aria-label":`${e.label}: ${t}. Change color`}),r=Ct("span",{class:"cp-chip","aria-hidden":"true"}),i=Ct("span",{class:"cp-code"});s.append(r,i);let a=Ct("div",{class:"cp-panel",role:"group","aria-label":`${e.label} color`});a.hidden=!0,o.append(s,a);let l=Ct("div",{class:"cp-square",role:"slider",tabindex:"0","aria-label":"Shade: left to right is color strength, top to bottom is brightness"}),c=Ct("span",{class:"cp-dot","aria-hidden":"true"});l.append(c);let p=Ct("input",{type:"range",min:"0",max:"359",step:"1",class:"cp-hue","aria-label":"Hue"}),d=Ct("input",{type:"text",class:"cp-hex",maxlength:"7",spellcheck:"false",autocomplete:"off","aria-label":"Hex code"}),u=Ct("div",{class:"cp-tools"});u.append(d);let h=window.EyeDropper;if(h){let L=Ct("button",{type:"button",class:"cp-small"},"Pick from screen");L.addEventListener("click",()=>{new h().open().then(V=>{let U=nl(V.sRGBHex);U&&v(U)}).catch(()=>{})}),u.append(L)}let f=Ct("div",{class:"cp-swatches",role:"list","aria-label":"Lighter and darker"}),m=Ct("div",{class:"cp-reuse"}),g=Ct("p",{class:"cp-contrast","aria-live":"polite"}),w=Ct("button",{type:"button",class:"cp-small cp-done"},"Done");a.append(l,p,u,Ct("p",{class:"cp-head"},"Lighter and darker"),f,m,g,w);let y=(L,V)=>{let U=Ct("button",{type:"button",class:"cp-swatch",role:"listitem",title:`${V} ${L}`,"aria-label":`${V} ${L}`});return U.style.background=L,L===t&&U.setAttribute("aria-current","true"),U.addEventListener("click",()=>v(L)),U};function b(L=!1){r.style.background=t,i.textContent=t,s.setAttribute("aria-label",`${e.label}: ${t}. Change color`),l.style.background=`linear-gradient(to top, #000, transparent), linear-gradient(to right, #fff, ${ol(n.h,1,1)})`,c.style.left=`${n.s*100}%`,c.style.top=`${(1-n.v)*100}%`,c.style.background=t,l.setAttribute("aria-valuetext",`${Math.round(n.s*100)}% strength, ${Math.round(n.v*100)}% brightness`),L||(p.value=String(Math.round(n.h))),document.activeElement!==d&&(d.value=t),f.replaceChildren(...yv(t).map((U,ne)=>y(U,ne<3?"Lighter":ne>3?"Darker":"Middle")));let V=e.against?.();if(V){let U=ot(t,V.hex);g.textContent=`Against ${V.label}: ${U.toFixed(1)} to 1. ${U>=4.5?"Easy to read.":U>=3?"Fine for big text only.":"Hard to read."}`,g.className=`cp-contrast ${U>=4.5?"cp-ok":"cp-low"}`}else g.textContent=""}function v(L,V){t=L,n=V??Vg(L),b(!!V),e.onInput(t)}function k(){m.replaceChildren();let L=[["Your skin's colors",e.palette?.()??[]],["Your mood colors",xv().map(V=>({label:"Mood color",hex:V}))]];for(let[V,U]of L){let ne=new Set,ve=U.flatMap(_=>{let B=nl(_.hex);return!B||ne.has(B)?[]:(ne.add(B),[{label:_.label,hex:B}])});if(!ve.length)continue;let ye=Ct("div",{class:"cp-swatches",role:"list","aria-label":V});ye.append(...ve.map(_=>y(_.hex,_.label))),m.append(Ct("p",{class:"cp-head"},V),ye)}}let C=L=>{let V=l.getBoundingClientRect(),U=Math.min(1,Math.max(0,(L.clientX-V.left)/V.width)),ne=1-Math.min(1,Math.max(0,(L.clientY-V.top)/V.height)),ve={h:n.h,s:U,v:ne};v(ol(ve.h,U,ne),ve)};l.addEventListener("pointerdown",L=>{l.setPointerCapture(L.pointerId),C(L)}),l.addEventListener("pointermove",L=>{l.hasPointerCapture(L.pointerId)&&C(L)}),l.addEventListener("keydown",L=>{let V=L.shiftKey?.1:.02,U={...n};if(L.key==="ArrowLeft")U.s=Math.max(0,U.s-V);else if(L.key==="ArrowRight")U.s=Math.min(1,U.s+V);else if(L.key==="ArrowUp")U.v=Math.min(1,U.v+V);else if(L.key==="ArrowDown")U.v=Math.max(0,U.v-V);else return;L.preventDefault(),v(ol(U.h,U.s,U.v),U)}),p.addEventListener("input",()=>{let L={...n,h:Number(p.value)};v(ol(L.h,L.s,L.v),L)}),d.addEventListener("input",()=>{let L=nl(d.value);d.setAttribute("aria-invalid",L?"false":"true"),L&&L!==t&&v(L)}),d.addEventListener("blur",()=>{d.value=t,d.setAttribute("aria-invalid","false")});let A=()=>{a.hidden=!0,s.setAttribute("aria-expanded","false"),sl===A&&(sl=null)};return s.addEventListener("click",()=>{if(!a.hidden)return A();sl?.(),sl=A,k(),b(),a.hidden=!1,s.setAttribute("aria-expanded","true"),e.onOpen?.()}),w.addEventListener("click",()=>{A(),s.focus()}),a.addEventListener("keydown",L=>{L.key==="Escape"&&(A(),s.focus())}),b(),o}var vs=(e,t,n)=>Math.max(t,Math.min(n,e));function ys(e,t,n){let o=Bs(e);return Yi({l:t(o.l),a:o.a*n,b:o.b*n})}function Ug(e,t){let n=t==="dark",o=n?.8:.6,s=Bs(e.background).l,r=n?vs(100-s,6,16):vs(100-s,92,97),i=p=>Math.abs(Bs(p).l-s),a={...e};a.background=ys(e.background,()=>r,o);for(let p of["surface","panel"]){let d=e[p];d&&(a[p]=ys(d,()=>n?vs(r+i(d)*1.2,r,26):vs(r+i(d)*1.2,r,100),o))}for(let p of["surfaceAlt","card"]){let d=e[p];d&&(a[p]=ys(d,()=>n?vs(r+i(d)*1.2,r+3,30):vs(r-i(d)*.4,82,r-3),o))}let l=(p,d)=>u=>vs(100-u,p,d);a.border=ys(e.border,n?l(22,40):l(72,88),o),e.borderStrong&&(a.borderStrong=ys(e.borderStrong,n?l(32,58):l(55,78),o)),a.text=ys(e.text,n?l(82,94):l(8,22),o),a.textMuted=ys(e.textMuted,n?l(62,76):l(34,48),o);let c=[a.background,a.surface,a.surfaceAlt,a.panel,a.card].filter(p=>!!p);return a.text=Ds(a.text,c,7),a.textMuted=Ds(a.textMuted,c,4.5),a.link=Ds(e.link,c,4.5),a.accent=Ds(e.accent,[a.background,a.surface],3),a.onAccent=Ds(e.onAccent,[a.accent],4.5),a}var kv={300:"Light",400:"Regular",500:"Medium",600:"Semibold",700:"Bold",800:"Extra bold",900:"Black"},yd={header:"Header",navigation:"Navigation",index:"Forum index",postRow:"Posts",profile:"Profile",topicList:"Topic list",memberList:"Member list",boardStats:"Board stats"},xs={skin:"Whole skin",header:"Wrapper: header and menu",index:"Forum rows and stats",topics:"Topic rows",posts:"Post rows and mini profiles",profile:"Profile",members:"Member list rows"},Sv={index:"index",topics:"forum",posts:"topic",profile:"profile",members:"members"},Gg={header:"header",navigation:"header",index:"index",boardStats:"index",topicList:"topics",postRow:"posts",profile:"profile",memberList:"members"},_n={background:"Page background",surface:"Panels",surfaceAlt:"Boxes",text:"Text",textMuted:"Quiet text",accent:"Accent",onAccent:"Text on accent",link:"Links",border:"Borders",panel:"Large panel tint",card:"Card tint",borderStrong:"Strong lines"},Zg=["background","surface","surfaceAlt","text","textMuted","accent","onAccent","link","border"],Xg=["panel","card","borderStrong"],Cv={background:"text",surface:"text",surfaceAlt:"text",panel:"text",card:"text",text:"surface",textMuted:"surface",link:"surface",accent:"onAccent",onAccent:"accent"},Ev={text:"text",textMuted:"text",link:"text",onAccent:"text",border:"line",borderStrong:"line"},$v={forums:"Forums",posts:"Posts",profile:"Profile",topics:"Topics",members:"Members",stats:"Stats"},Lv={above:"Above the header",below:"Under the header",tworows:"Two rows",collapsible:"Open, can close",toggle:"Closed, opens on tap",all:"All shown, one after another",tabs:"Tabs, one at a time",fold:"Each folds open and shut",click:"On a tap or click",hover:"Under the pointer",board:"Board panel open",shut:"Shut until tapped"},rl=e=>e===!0?"On":e===!1?"Off":String(e).replace(/[-_]/g," ").replace(/^./,t=>t.toUpperCase());function R(e,t={},n){let o=document.createElement(e);for(let[s,r]of Object.entries(t))o.setAttribute(s,r);return n!==void 0&&(o.textContent=n),o}function Ye(e,t={},n){let o=document.createElement(e);for(let[s,r]of Object.entries(t))o.setAttribute(s,r);return n!==void 0&&(o.textContent=n),o}var Av=0;function q(e,t,n){let o=R("div",{class:"tune-row"});o.dataset.find=t;let s=n.matches("wa-select, wa-slider, wa-switch")?n:n.querySelector(":scope > wa-select, :scope > wa-slider, :scope > wa-switch");if(s?.tagName==="WA-SWITCH")s.textContent=t;else if(s)s.setAttribute("label",t);else{let r=`tune-${++Av}`;(n.matches("input, select")?n:n.querySelector("input, select")??n).id=r,o.append(R("label",{for:r},t))}return o.append(n),e.append(o),o}var xd="(max-width: 699px)",Yt="__none";function Le(e,t,n){let o=e[0]?.value===""&&e[0].label.endsWith("\u2026")?e[0].label:"",s=Ye("wa-select",{size:"small"});o&&s.setAttribute("placeholder",o);for(let i of o?e.slice(1):e)s.append(Ye("wa-option",{value:i.value||Yt},i.label));return(i=>{let a=i||(o?"":Yt);s.setAttribute("value",a),s.value=a})(t),s.addEventListener("change",()=>n(s.value===Yt?"":s.value)),s}function et(e,t,n,o,s,r){let i=R("span",{class:"tune-slider"}),a=Ye("wa-slider",{min:String(e),max:String(t),step:String(n),value:String(o),size:"small"}),l=R("input",{type:"number",min:String(e),max:String(t),step:String(n),class:"tune-num","aria-label":"Type a number"}),c=R("output",{}),p=(String(n).split(".")[1]??"").length,d=u=>{let h=s(u),f=h.match(/^-?[\d.]+\s*([a-z%°]*)$/i);c.textContent=f?f[1]:h};return l.value=String(o),d(o),a.addEventListener("input",()=>{let u=Number(a.value);l.value=String(u),d(u),r(u)}),l.addEventListener("change",()=>{let u=Number(l.value);if(!Number.isFinite(u)||l.value.trim()===""){l.value=String(a.value);return}let h=Number((Math.round((Math.min(t,Math.max(e,u))-e)/n)*n+e).toFixed(p));l.value=String(h),a.value=h,d(h),r(h)}),i.append(a,l,c),i}function lr(e,t){let n=Ye("wa-switch",{size:"small"});return e&&n.setAttribute("checked",""),n.checked=e,n.addEventListener("change",()=>t(n.checked)),n}function Kg(e,t,n,o){let s=Ye("wa-button",{size:"small",appearance:"outlined",class:"tune-icon-btn",title:t});return s.append(Ye("wa-icon",{name:e,label:t})),s.disabled=n,s.addEventListener("click",o),s}function wi(e,t,n,o){let s=Ye("wa-details",{class:e,summary:t,appearance:"plain"});return n&&s.setAttribute("open",""),o&&(s.addEventListener("wa-show",r=>r.target===s&&o(!0)),s.addEventListener("wa-hide",r=>r.target===s&&o(!1))),s}function vi(e,t,n,o){let s=R("div",{class:"tune-grad"}),r=R("div",{class:"tune-grad-strip",role:"img","aria-label":"How the gradient looks"});r.style.background=fs({...t,shape:"linear",angle:90}),s.append(r);let i=(l,c)=>{l.stops=c.map(d=>({color:d.color,at:Math.round(d.at)}));let p=on(l);l.from=p[0].color,l.to=p[p.length-1].color},a=on(t);if(a.forEach((l,c)=>{let p=R("div",{class:"tune-grad-stop"}),d=`Color ${c+1}`;p.append(R("span",{class:"tune-grad-name"},d),ws({label:d,value:l.color,palette:o,onInput:h=>n(f=>{let m=on(f);m[c].color=h,i(f,m)})}));let u=et(0,100,1,l.at,h=>`${Math.round(h)}%`,h=>n(f=>{let m=on(f);m[c].at=h,i(f,m)}));if(u.classList.add("tune-grad-at"),p.append(u),a.length>2){let h=R("button",{type:"button",class:"pv-btn tune-small"},"Remove");h.setAttribute("aria-label",`Remove ${d.toLowerCase()}`),h.addEventListener("click",()=>n(f=>{let m=on(f);m.splice(c,1),i(f,m)},!0)),p.append(h)}s.append(p)}),a.length<xp){let l=R("button",{type:"button",class:"pv-btn tune-small"},"Add a color");l.addEventListener("click",()=>n(c=>{let p=on(c),d=0;for(let m=1;m<p.length;m++)p[m].at-p[m-1].at>p[d+1].at-p[d].at&&(d=m-1);let u=p[d],h=p[d+1],f=[1,3,5].map(m=>Math.round((parseInt(u.color.slice(m,m+2),16)+parseInt(h.color.slice(m,m+2),16))/2).toString(16).padStart(2,"0"));p.splice(d+1,0,{color:`#${f.join("")}`,at:(u.at+h.at)/2}),i(c,p)},!0)),s.append(l)}q(s,"Shape",Le([{value:"linear",label:"In a line"},{value:"radial",label:"In circles from a point"},{value:"conic",label:"Sweeping around a point"}],t.shape,l=>n(c=>c.shape=l,!0))),t.shape!=="radial"&&q(s,t.shape==="conic"?"Starting angle":"Direction",et(0,360,1,t.angle,l=>`${Math.round(l)}\xB0`,l=>n(c=>c.angle=Math.round(l)))),t.shape!=="linear"&&(q(s,"Center, left to right",et(0,100,1,t.x??50,l=>`${Math.round(l)}%`,l=>n(c=>c.x=Math.round(l)))),q(s,"Center, top to bottom",et(0,100,1,t.y??50,l=>`${Math.round(l)}%`,l=>n(c=>c.y=Math.round(l))))),e.append(s)}function qg(e,t){let n={},o=new Set,s="skin",r="",i=new Set,a=new Set,l=matchMedia("(min-width: 1100px)");l.addEventListener("change",()=>Cs());let c=matchMedia(xd);c.addEventListener("change",()=>Cs());let p=null,d=null,u=null,h=null;function f($,S,N,T){let M=`${s}:${S}`,z=o.has(M)||!a.has(s)&&!$.querySelector("wa-details.tune-group");z&&o.add(M);let W=wi("tune-group",S,z,G=>G?o.add(M):o.delete(M));return T&&W.append(R("p",{class:"tune-also"},`Also changes: ${T}.`)),N&&W.append(R("p",{class:"tune-note"},N)),$.append(W),W}function m($,S,N){let T=Ye("wa-select",{size:"small",value:$||Yt});S&&T.append(Ye("wa-option",{value:Yt},typeof S=="string"?S:"Same as body text"));let M=t.fonts.some(z=>z.fonts.includes($??""));$&&!M&&T.append(Ye("wa-option",{value:$},$));for(let z of t.fonts){T.append(R("small",{},z.label));for(let W of z.fonts)T.append(Ye("wa-option",{value:W},W))}return T.value=$||Yt,T.addEventListener("change",()=>N(T.value===Yt?"":T.value)),T}let g=!1;function w(){if(g)return;g=!0;let $=t.fonts.flatMap(T=>T.fonts),S=[...new Set($.join(""))].join(""),N=document.createElement("link");N.rel="stylesheet",N.href=`https://fonts.googleapis.com/css2?${$.map(T=>`family=${encodeURIComponent(T).replace(/%20/g,"+")}`).join("&")}&text=${encodeURIComponent(S)}&display=swap`,document.head.append(N)}function y($,S,N){let T=R("div",{class:"tune-words",role:"toolbar","aria-label":"Words"}),M=Ye("wa-select",{size:"small",value:$.font||Yt,class:"tune-words-font","aria-label":"Font"});M.append(Ye("wa-option",{value:Yt},"The layout's font"));for(let he of t.fonts){M.append(R("small",{},he.label));for(let ce of he.fonts){let Ne=Ye("wa-option",{value:ce},ce);Ne.style.fontFamily=`"${ce}", system-ui, sans-serif`,M.append(Ne)}}$.font&&!t.fonts.some(he=>he.fonts.includes($.font))&&M.append(Ye("wa-option",{value:$.font},$.font)),M.value=$.font||Yt,$.font&&(M.style.fontFamily=`"${$.font}", system-ui, sans-serif`),M.addEventListener("wa-show",w),M.addEventListener("pointerenter",w,{once:!0}),M.addEventListener("focusin",w,{once:!0}),M.addEventListener("change",()=>N(he=>he.font=M.value===Yt?void 0:M.value,!0)),T.append(M);let z=R("div",{class:"tune-words-strip"}),W=(he,ce,Ne,nt)=>{let wt=Ye("wa-button",{size:"small",appearance:Ne?"accent":"outlined",variant:Ne?"brand":"neutral",class:"tune-icon-btn",title:ce});return wt.setAttribute("aria-pressed",String(Ne)),wt.append(Ye("wa-icon",{name:he,label:ce})),wt.addEventListener("click",nt),wt},G=Ye("wa-button-group",{label:"Bold, italic, underline"}),F=($.weight??S.weight)>=600;G.append(W("text-b","Bold",F,()=>N(he=>he.weight=F?400:700,!0)),W("text-italic","Italic",$.italic===!0,()=>N(he=>he.italic=$.italic?void 0:!0,!0)),W("text-underline","Underline",$.underline===!0,()=>N(he=>he.underline=$.underline?void 0:!0,!0))),z.append(G);let O=Ye("wa-select",{size:"small",value:$.case??Yt,class:"tune-words-case","aria-label":"Letters",title:"Letters"});O.append(Ye("wa-option",{value:Yt},"Aa"));for(let[he,ce]of Object.entries(Op))O.append(Ye("wa-option",{value:he},ce));O.value=$.case??Yt,O.addEventListener("change",()=>N(he=>he.case=O.value===Yt?void 0:O.value,!0)),z.append(O);let j=Ye("wa-button-group",{label:"Line up"});for(let[he,ce]of[["left","text-align-left"],["center","text-align-center"],["right","text-align-right"],["justify","text-align-justify"]]){let Ne=$.align===he;j.append(W(ce,`Line up: ${Rp[he]}`,Ne,()=>N(nt=>nt.align=Ne?void 0:he,!0)))}z.append(j);let Z=$.size??(Math.round(S.size)||16),se=R("span",{class:"tune-words-size",role:"group","aria-label":"Text size"}),J=R("output",{"aria-live":"polite"},`${Z} px`);$.size===void 0&&J.classList.add("tune-unset-out");let pe=he=>N(ce=>ce.size=Math.min($r[1],Math.max($r[0],Z+he)),!0);if(se.append(Kg("minus","Smaller text",Z<=$r[0],()=>pe(-1)),J,Kg("plus","Bigger text",Z>=$r[1],()=>pe(1))),z.append(se),T.append(z),$.size!==void 0||$.font||$.weight!==void 0||$.italic!==void 0||$.underline!==void 0||$.case||$.align){let he=R("button",{type:"button",class:"tune-link"},"Words back to the layout's own");he.addEventListener("click",()=>N(ce=>{for(let Ne of["size","font","weight","italic","underline","case","align"])delete ce[Ne]},!0)),T.append(he)}return T}function b($,S){let N=R("section",{class:"tune-inspect","aria-label":"The element you picked"}),T=N,M={layout:R("div",{class:"tune-inspect-pane",role:"tabpanel",id:"tune-pane-layout"}),style:R("div",{class:"tune-inspect-pane",role:"tabpanel",id:"tune-pane-style"})},z=o.has("insp-tab:style")||S.phone&&!o.has("insp-tab:layout")?"style":"layout",W=(I,D,te=M.style)=>{let re=`insp:${I}`,le=wi("tune-inspect-group",I,o.has(re)||D&&!o.has(`!${re}`),Ve=>{o.delete(Ve?`!${re}`:re),o.add(Ve?re:`!${re}`)});return te.append(le),T=le,le},G=R("div",{class:"tune-inspect-head"}),F=S.name.indexOf(": "),O=R("div");O.append(R("h3",{},F>0?S.name.slice(0,F):S.name)),F>0&&O.append(R("p",{class:"tune-note tune-inspect-what"},S.name.slice(F+2))),G.append(O);let j=R("button",{type:"button",class:"pv-btn"},"Done");j.addEventListener("click",()=>t.pick?.(null)),G.append(j),T.append(G);let Z=R("div",{class:"tune-inspect-tabs",role:"tablist","aria-label":"Settings for it"});for(let[I,D]of[["layout","Layout"],["style","Style"]]){let te=R("button",{type:"button",role:"tab",id:`tune-tab-${I}`,"aria-controls":`tune-pane-${I}`,"aria-selected":String(I===z)},D);te.tabIndex=I===z?0:-1,te.addEventListener("click",()=>{o.delete("insp-tab:layout"),o.delete("insp-tab:style"),o.add(`insp-tab:${I}`);for(let[re,le]of Object.entries(M))le.hidden=re!==I;for(let re of Z.querySelectorAll("[role=tab]")){let le=re===te;re.setAttribute("aria-selected",String(le)),re.tabIndex=le?0:-1}}),te.addEventListener("keydown",re=>{if(re.key!=="ArrowLeft"&&re.key!=="ArrowRight")return;let le=Z.querySelector(`[role=tab]:not(#${te.id})`);le.click(),le.focus()}),Z.append(te)}N.append(Z);for(let[I,D]of Object.entries(M))D.setAttribute("aria-labelledby",`tune-tab-${I}`),D.hidden=I!==z,N.append(D);if(T=M.layout,!S.phone&&S.piece){let[I,D,...te]=S.piece.split("/"),re=te.join("/"),le=t.parts.find(H=>H.id===t.spec().parts[I]?.part),Ve=le?.slots?.[D],P=le?`${le.id}/${D}`:"";if(le&&Os(D)&&(!Ve||t.spec().layout?.canvases?.[P]||t.lib.canvases?.[P])){let H=R("div",{class:"tune-inspect-place"});H.append(R("p",{class:"tune-inspect-sub"},D===mt?"Where it sits in the header":`Where it sits in the ${Qe(I)}: ${Nn[D].toLowerCase()}`)),Ag(H,{section:I,slot:D,id:re},{spec:t.spec,dispatch:ie=>t.dispatch(ie)},t.lib,{shade:V,shaded:U,headerImage:{get:()=>t.spec().images.header??"",set:ie=>ie&&!/^https:\/\/[^\s"'<>()]+$/.test(ie)?"That address won't work. It must start with https:// and have no spaces, quotes or brackets.":(t.change(_e=>{ie?_e.images.header=ie:delete _e.images.header},!0),null)}});let oe=D===mt?[]:t.splitParts?.(S.piece)??[];if(oe.length){let ie=S.piece,_e=R("button",{type:"button",class:"pv-btn"},"Split into pieces");_e.addEventListener("click",()=>t.splitPiece?.(ie)),H.append(R("p",{class:"tune-note"},`Split it into ${oe.join(", ")}, so each moves on its own.`),_e)}M.layout.append(H)}if(Ve){let H=R("div",{class:"tune-inspect-place"});H.append(R("p",{class:"tune-inspect-sub"},`Where it sits in ${Ve.label.replace(/^The /,"the ")}`)),L(H,I,D,Ve,re);let oe=R("button",{type:"button",class:"tune-link"},`Every piece in ${Ve.label.replace(/^The /,"the ")}`);oe.addEventListener("click",()=>{let me=Gg[I];me&&(s=me),o.add(`${s}:Layout`),Cs(),e.querySelector(".tune-area")?.scrollIntoView({block:"start"})}),H.append(oe);let ie=t.splitParts?.(S.piece)??[];if(ie.length){let me=S.piece,He=R("button",{type:"button",class:"pv-btn"},"Split into pieces");He.addEventListener("click",()=>t.splitPiece?.(me)),H.append(R("p",{class:"tune-note"},`Split it into ${ie.join(", ")}, so each moves on its own.`),He)}M.layout.append(H);let _e=bn(t.spec(),t.lib).parts[t.spec().parts[I].part]?.slots[D]?.template,ct=jn(I,_e??""),Me=R("details",{class:"tune-inspect-layers",open:""});Me.append(R("summary",{},"Layers")),hd(Me,ct,{spec:t.spec,dispatch:me=>t.dispatch(me),select:me=>me&&t.selectPiece?.(me),selected:()=>S.piece??null},bn(t.spec(),t.lib)),M.layout.append(Me)}}let se=S.address,J=t.spec().tokens.elements?.[se]??{},pe=t.theme(),he=t.spec().tokens.themes[pe],ce=(I,D=!1)=>t.change(te=>{let re=te.tokens.elements??={},le=re[se]??={};I(le);for(let Ve of Object.keys(le))le[Ve]===void 0&&delete le[Ve];Object.keys(le).length||delete re[se],Object.keys(re).length||delete te.tokens.elements},D),Ne=I=>I===""?void 0:I;if(q(M.layout,"Hide it",lr(!!J.hide,I=>ce(D=>D.hide=I||void 0))),S.phone&&S.piece){let[I,D,...te]=S.piece.split("/");Os(D)&&Mg(M.style,{section:I,slot:D,id:te.join("/")},{spec:t.spec,dispatch:re=>t.dispatch(re)},t.lib)}if(S.phone&&(M.layout.append(R("p",{class:"tune-note"},"Dragging and resizing need a tablet or computer. Here you can hide pieces, hide them on phones, change their phone order, copy and delete.")),S.piece)){let[I,D]=S.piece.split("/"),te=bn(t.spec(),t.lib).parts[t.spec().parts[I]?.part??""]?.slots[D]?.template;if(te){let re=R("details",{class:"tune-inspect-layers",open:""});re.append(R("summary",{},"Layers")),hd(re,jn(I,te),{spec:t.spec,dispatch:le=>t.dispatch(le),select:le=>le&&t.selectPiece?.(le),selected:()=>S.piece??null,phone:!0},bn(t.spec(),t.lib)),M.layout.append(re)}else if(Os(D)&&D!==mt&&t.spec().parts[I]){let re=R("details",{class:"tune-inspect-layers",open:""});re.append(R("summary",{},"Layers")),xg(re,{section:I,slot:D,part:t.spec().parts[I].part},{spec:t.spec,dispatch:le=>t.dispatch(le),select:le=>le&&t.selectPiece?.(le),selected:()=>S.piece??null,phone:!0},t.lib),M.layout.append(re)}}let nt=(I,D,te,re)=>{let le=D===void 0?"":typeof D=="string"?D:"own";q(T,I,Le([{value:"",label:"The layout's own"},...Object.entries(Cn).map(([Ve,P])=>({value:Ve,label:P.label})),{value:"own",label:"A color of my own"}],le,Ve=>ce(P=>{if(Ve==="own"){let H=/^#[0-9a-f]{6}$/i.test(te)?te.toLowerCase():he.accent;re(P,{light:H,dark:H})}else re(P,Ne(Ve))},!0))),D&&typeof D!="string"&&q(T,`${I}, ${pe} theme`,ws({label:I,value:D[pe],palette:ne,onInput:Ve=>ce(P=>re(P,{...D,[pe]:Ve}))}))};W("Colors",!1),S.now.words!==!1&&nt("Text color",J.color,S.now.color,(I,D)=>I.color=D),T.append(R("p",{class:"tune-note"},/ornament/i.test(S.name)?t.spec().tokens.ornament.family==="none"&&!/^Ornament (line|centerpiece|mark|corner)/.test(S.name)?"Pick an ornament style in Whole skin, Ornaments, and the motif shows here. It shows in its Fill color.":"The ornament shows in its Fill color. Pick it under Fill.":"The fill, its gradients and pictures are under Fill."));let wt=R("div",{class:"tune-warnings","aria-live":"polite"});T.append(wt),d=()=>{if(wt.textContent="",S.now.words===!1)return;let I=t.spec(),D=t.theme(),te=tl(I,se,D,S.seen?.theme===D?S.seen:void 0);if(!te)return;let re=te.ratio.toFixed(2);if(te.ratio>=qt){wt.append(R("p",{class:"tune-ok"},`Easy to read: ${re} to 1.`));return}wt.append(R("p",{class:"tune-warn-head"},`This text may be hard to read: ${re} to 1. Easy reading starts at 4.5 to 1. A fix is recommended, not required.`));let le=I.tokens.elements?.[se]??{},Ve=D==="light"?"dark":"light",P=(me,He)=>{let Fe=I.tokens.themes[Ve]?bi(I,me,Ve):null;return D==="light"?{light:He,dark:Fe??He}:{light:Fe??He,dark:He}},H=R("div",{class:"tune-choices",role:"group","aria-label":"Ways to make it easier to read"}),oe=new Set,ie=(me,He,Fe,dt)=>{if(!He||oe.has(me+He+Fe))return;oe.add(me+He+Fe);let zt=R("button",{type:"button",class:"tune-choice"}),hn=R("span",{class:"tune-sample","aria-hidden":"true"},"Aa");hn.style.color=He,hn.style.background=Fe,zt.append(hn,R("span",{},me)),zt.addEventListener("click",()=>ce(dt,!0)),H.append(zt)},_e=te.bgs[0],ct=te.bgs.every(me=>ot(me,"#000000")<ot(me,"#ffffff"));if(te.letters){wt.append(R("p",{class:"tune-note"},"The hardest part is the gradient color "+te.fg+". Move that color in Text effects, or keep it as it is."));return}for(let[me,He,Fe]of[["Darker text","#000000",4.5],["Lighter text","#ffffff",4.5],["Extra clear text",ct?"#ffffff":"#000000",7]]){let dt=Qo(te.fg,te.bgs,He,Fe);dt&&ie(me,dt,_e,zt=>zt.color=P(le.color,dt))}let Me=!le.fill?.layers?.length&&le.fill?.color?bi(I,le.fill.color,D):null;if(Me){let me=ot(te.fg,"#000000")<ot(te.fg,"#ffffff"),He=Qo(Me,[te.fg],me?"#ffffff":"#000000");He&&ie(me?"Lighter fill":"Darker fill",te.fg,He,Fe=>Fe.fill={...Fe.fill,color:P(le.fill?.color,He)})}H.childElementCount&&(wt.append(R("p",{class:"tune-note"},"Pick one, or keep your colors as they are.")),wt.append(H))},d(),W("Words",!S.now.pic).hidden=S.now.words===!1,M.style.prepend(T),T.append(y(J,S.now,ce));let mr=(I,D,te,re,le,Ve,P)=>{let H=J[D]??Math.min(re,Math.max(te,Math.round(Ve/le)*le)),oe=q(T,I,et(te,re,le,H,P,ie=>{oe.classList.remove("tune-unset"),ce(_e=>_e[D]=ie)}));if(J[D]===void 0)oe.classList.add("tune-unset");else{let ie=R("button",{type:"button",class:"tune-link"},"Use the layout's own");ie.addEventListener("click",()=>ce(_e=>delete _e[D],!0)),oe.append(ie)}},fr=wi("tune-inspect-group tune-more","More word settings",o.has("insp:more"),I=>I?o.add("insp:more"):o.delete("insp:more"));T.append(fr);let gr=T;T=fr,q(T,"Weight",Le([{value:"",label:"The layout's own"},...[300,400,500,600,700,800,900].map(I=>({value:String(I),label:kv[I]??String(I)}))],J.weight?String(J.weight):"",I=>ce(D=>D.weight=I?Number(I):void 0))),mr("Letter spacing","spacing",-2,20,.5,S.now.spacing,I=>`${I} px`),mr("Line height","lineHeight",.8,3,.05,S.now.lineHeight||1.4,I=>`${I}\xD7`),T=gr;let br=wi("tune-inspect-group tune-more","Text effects",o.has("insp:fx")||!!(J.textGradient||J.stroke||J.textShadow),I=>I?o.add("insp:fx"):o.delete("insp:fx"));T.append(br),T=br,q(T,"Gradient letters",lr(!!J.textGradient,I=>ce(D=>{I?D.textGradient={from:he.accent,to:he.text,angle:90,shape:"linear",stops:[{color:he.accent,at:0},{color:he.text,at:100}]}:delete D.textGradient},!0))),J.textGradient&&(T.append(R("p",{class:"tune-note"},"Check it in both themes. Every color of the gradient has to read well on what sits behind it.")),vi(T,J.textGradient,(I,D)=>ce(te=>I(te.textGradient),D),ne));let Et=J.stroke?.width??0;if(q(T,"Outline",et(0,Pp,.5,Et,I=>I?`${I} px`:"None",I=>ce(D=>{I?D.stroke={width:I,color:D.stroke?.color??"text"}:delete D.stroke},!!I!=!!Et))),J.stroke&&nt("Outline color",J.stroke.color,he.text,(I,D)=>I.stroke={width:I.stroke?.width??1,color:D??"text"}),q(T,"Text shadow",Le([{value:"",label:"None"},...Object.entries(_p).map(([I,D])=>({value:I,label:D}))],J.textShadow??"",I=>ce(D=>D.textShadow=Ne(I)))),T=gr,S.now.pic){if(W("Picture",!0),q(T,"Shape",Le([{value:"",label:"The layout's own"},...Object.entries(Fp).map(([I,D])=>({value:I,label:D}))],J.ratio??"",I=>ce(D=>D.ratio=Ne(I),!0))),!S.now.framed){let I=Math.round(Math.min(so[1],Math.max(so[0],S.now.width||200))),D=J.box?.w&&J.box.w!=="auto"&&"px"in J.box.w?J.box.w.px:void 0,te=q(T,"Width",et(so[0],so[1],1,D??I,re=>`${re} px`,re=>{te.classList.remove("tune-unset"),ce(le=>le.box={...le.box,w:{px:re}})}));if(D===void 0)te.classList.add("tune-unset");else{let re=R("button",{type:"button",class:"tune-link"},"Use the layout's own");re.addEventListener("click",()=>ce(le=>{let{w:Ve,...P}=le.box??{};le.box=Object.keys(P).length?P:void 0},!0)),te.append(re)}}q(T,"What stays in view",Le([{value:"",label:"The layout's own"},...Object.entries(Bp).map(([I,D])=>({value:I,label:D}))],J.focus??"",I=>ce(D=>D.focus=Ne(I),!0))),T.append(R("p",{class:"tune-note"},"On phones a picture never runs wider than the screen. Images of any size are trimmed to fit the shape.")),M.style.prepend(T)}if(T=Pg({el:R,row:q,select:Le,slider:et,checkbox:lr,group:(I,D)=>W(I,D),color:(I,D,te,re)=>nt(I,D,te,re),gradient:(I,D,te)=>vi(I,D,te,ne)},{now:J,seen:{padX:S.now.padX,padY:S.now.padY,radius:S.now.radius,width:S.now.width},roles:{accent:he.accent,surface:he.surface,text:he.text,border:he.border},set:ce,guarded:!!S.now.guard,framed:!!S.now.framed,memo:o,id:se}),q(T,"Edge shape",Le([{value:"",label:"Straight (the layout's own)"},...Object.entries(Ip).map(([I,D])=>({value:I,label:D}))],J.edge?.shape??"",I=>ce(D=>{I?D.edge={shape:I,side:D.edge?.side??"bottom",size:D.edge?.size??12}:delete D.edge},!0))),J.edge){let I=J.edge;q(T,"Shaped side",Le(Object.entries(zp).map(([D,te])=>({value:D,label:te})),I.side,D=>ce(te=>te.edge={...I,side:D}))),q(T,"Edge size",et(_l[0],_l[1],1,I.size,D=>`${D} px`,D=>ce(te=>te.edge={...te.edge,size:D}))),T.append(R("p",{class:"tune-note"},"The shape trims the box's own edge, its shadow included. Room for it is added inside, so the words stay clear."))}q(T,"Texture",Le([{value:"",label:"None"},...Object.entries(Np).map(([I,D])=>({value:I,label:D}))],J.texture?.kind??"",I=>ce(D=>{I?D.texture={kind:I,strength:D.texture?.strength??.12}:delete D.texture},!0))),J.texture&&q(T,"Texture strength",et(3,50,1,Math.round(J.texture.strength*100),I=>`${I} %`,I=>ce(D=>D.texture={...D.texture,strength:I/100})));{let I=q(T,"How solid",et(10,100,5,Math.round((J.opacity??(S.now.opacity||1))*100),D=>`${D} %`,D=>{I.classList.remove("tune-unset"),ce(te=>te.opacity=D/100)}));J.opacity===void 0&&I.classList.add("tune-unset")}let jo=R("div",{class:"tune-inspect-foot"});S.parents.length&&q(jo,"Pick the box around it",Le([{value:"",label:"Choose a bigger box\u2026"},...S.parents.map(I=>({value:I.address,label:I.name}))],"",I=>I&&t.pick?.(I))),M.layout.append(jo),N.append(R("p",{class:"tune-note"},"Settings here apply everywhere this shows, like every post's date."));let Es=R("button",{type:"button",class:"pv-btn tune-fix"},"Use the layout's own look for this element");Es.disabled=!t.spec().tokens.elements?.[se],Es.addEventListener("click",()=>t.change(I=>{delete I.tokens.elements?.[se],I.tokens.elements&&!Object.keys(I.tokens.elements).length&&delete I.tokens.elements},!0)),N.append(Es),$.append(N)}function v($,S,N,T){let M=[],z=vd.filter(([pe])=>pe===$).map(([,pe])=>pe),W=z.map(pe=>S[pe]),G=S[T[0]??z[0]],F=(pe,he,ce,Ne,nt)=>{!ce||M.some(wt=>wt.role===he&&wt.color===ce)||M.push({label:pe,role:he,color:ce,fg:Ne,bg:nt})},O=_n[$].toLowerCase(),j=Qo(S[$],W,"#000000"),Z=Qo(S[$],W,"#ffffff");F(`Darker ${O}`,$,j,j??"",G),F(`Lighter ${O}`,$,Z,Z??"",G);let se=W.every(pe=>ot(pe,"#000000")<ot(pe,"#ffffff")),J=Qo(S[$],W,se?"#ffffff":"#000000",7);F(`Extra clear ${O}`,$,J,J??"",G);for(let pe of T){if(pe==="panel"||pe==="card"||!N[pe])continue;let he=ot(S[$],"#000000")<ot(S[$],"#ffffff"),ce=Qo(N[pe],[S[$]],he?"#ffffff":"#000000");F(`${he?"Lighter":"Darker"} ${_n[pe].toLowerCase()}`,pe,ce,S[$],ce??"")}return M}function k(){let $=t.spec(),S=t.theme();if(d?.(),p){p.textContent="";let N=Dg($).filter(T=>T.message.startsWith(`${S} theme`));if(!N.length)h=null,p.append(R("p",{class:"tune-ok"},"All text is easy to read on its background."));else{p.append(R("p",{class:"tune-warn-head"},"Some text may be hard to read. A fix is recommended, not required. You confirm your choice once at checkout."));let T=R("ul",{class:"tune-warn"}),M=Fo($,S),z=$.tokens.themes[S],W=new Map;for(let G of N){let F=G.message.match(/: (\w+) on (\w+) is ([\d.]+):1/);if(F&&F[1]in _n){let O=F[1];W.set(O,[...W.get(O)??[],F[2]]),T.append(R("li",{},`${_n[O]} on ${_n[F[2]].toLowerCase()}: ${F[3]} to 1. Easy reading starts at 4.5 to 1.`))}else if(F=G.message.match(/element (\S+) text on its fill is ([\d.]+):1/)){let O=F[1],j=R("li",{},`Text you styled yourself, on its fill: ${F[2]} to 1. `);if(t.pick){let Z=R("button",{type:"button",class:"tune-link"},"Show it");Z.addEventListener("click",()=>t.pick?.(O)),j.append(Z)}T.append(j)}else T.append(R("li",{},G.message.replace(/^\w+ theme: /,"")))}p.append(T),h&&!W.has(h)&&(h=null);for(let[G,F]of W){let O=R("button",{type:"button",class:"pv-btn tune-fix","aria-expanded":String(h===G)},`Fix ${_n[G].toLowerCase()}`);O.addEventListener("click",()=>{h=h===G?null:G,k()}),p.append(O)}if(h){let G=h,F=R("div",{class:"tune-choices",role:"group","aria-label":`Ways to fix ${_n[G].toLowerCase()}`});F.append(R("p",{class:"tune-note"},"Pick one, or keep your colors as they are."));for(let j of v(G,M,z,W.get(G))){let Z=R("button",{type:"button",class:"tune-choice"}),se=R("span",{class:"tune-sample","aria-hidden":"true"},"Aa");se.style.color=j.fg,se.style.background=j.bg,Z.append(se,R("span",{},j.label)),Z.addEventListener("click",()=>{h=null,t.change(J=>{J.tokens.themes[S][j.role]=j.color},!0)}),F.append(Z)}let O=R("button",{type:"button",class:"pv-btn"},"Keep my colors");O.addEventListener("click",()=>{h=null,k()}),F.append(O),p.append(F)}}}if(p){let N=jg($).filter(T=>T.severity==="hard");if(N.length){let T=R("div",{class:"tune-copyright",role:"status"});T.append(R("p",{class:"tune-warn-head"},"Jcink's copyright notice at the bottom of the page must stay readable. Jcink's terms require it, so this one must be fixed before checkout. Change the text, link or Large panels color."));let M=R("ul");for(let z of N)M.append(R("li",{},z.message.replace("Jcink's copyright ","")));T.append(M),p.prepend(T)}}if(u){let N=Hg($);u.textContent=N.length?"The smallest text would fall under 12px. Raise the text size or lower the step between sizes.":"",u.hidden=!N.length}}let C;function A($,S){let T=t.spec().parts[S],M="navigation.none",z=R("div",{class:"tune-part"});if(S==="navigation"&&t.parts.some(F=>F.id===M)){let F=T.part===M,O=R("label",{class:"tune-check"});O.append(lr(F,j=>t.change(Z=>{if(j){C=Z.parts.navigation;let se=Z.parts.navigation.modifiers.phonebar;Z.parts.navigation={part:M,modifiers:se===void 0?{}:{phonebar:se}}}else Z.parts.navigation=C??{part:"navigation.foundation",modifiers:{}}},!0)),document.createTextNode("No navigation bar (keeps a small line of account links)")),z.append(O)}let W=t.parts.filter(F=>F.section===S&&F.id!==M);T.part!==M&&q(z,yd[S],Le(W.map(F=>({value:F.id,label:F.name})),T.part,F=>t.change(O=>{let j=t.parts.find(Ne=>Ne.id===F)?.modifiers??{},Z=Object.fromEntries(Object.entries(O.parts[S].modifiers).filter(([Ne,nt])=>j[Ne]?.values.includes(nt))),se=O.parts[S].part;O.parts[S]={part:F,modifiers:Z};let J=O.layout?.boxes??{},pe=`slot:${se}/`,he=t.lib.parts[F]?.slots??{},ce=[];for(let Ne of Object.keys(J)){let nt=Ne.startsWith(pe)?Ne.slice(pe.length):null;nt===null||!(nt in he)||(J[Ut(F,nt)]=J[Ne],ce.push(Ut(F,nt)))}if(Wi(O),au(O,t.lib),ce.length&&Xi(O,t.lib).length)for(let Ne of ce)delete O.layout?.boxes[Ne];O.layout&&Vi(O.layout)&&delete O.layout},!0)));let G=t.parts.find(F=>F.id===T.part);for(let[F,O]of Object.entries(G?.modifiers??{})){let j=T.modifiers[F]??O.default;q(z,O.label,Le(O.values.map(Z=>({value:String(Z),label:Lv[String(Z)]??rl(Z)})),String(j),Z=>t.change(se=>{let J=O.values.find(pe=>String(pe)===Z);se.parts[S].modifiers[F]=J}))).classList.add("tune-sub")}for(let[F,O]of Object.entries(G?.slots??{}))L(z,S,F,O);$.append(z)}function L($,S,N,T,M){Rg($,M!==void 0?{section:S,slot:N,id:M}:{section:S,slot:N},{spec:t.spec,dispatch:W=>t.dispatch(W)},bn(t.spec(),t.lib),{label:T.label,...T.facts?{facts:T.facts}:{},shade:V,shaded:U})}function V($){t.change(S=>{let N=S.tokens.elements??={};N[$]={...N[$],fill:{color:"surface"},padding:{l:8,r:8,t:4,b:4},corners:{all:4}}})}function U($){return!!t.spec().tokens.elements?.[$]?.fill?.color}function ne(){let $=t.spec().tokens.themes[t.theme()];return $?[...Zg,...Xg].flatMap(S=>$[S]?[{label:_n[S],hex:$[S]}]:[]):[]}function ve($){let S=t.spec().tokens.toggle??{spot:"corner",look:"icon"},N=(T,M=!1)=>t.change(z=>T(z.tokens.toggle??={spot:"corner",look:"icon"}),M);if(q($,"Toggle sits",Le([{value:"corner",label:"Floating in the corner"},{value:"nav",label:"In the navigation"},{value:"header",label:"In the header"},{value:"footer",label:"At the bottom of the page"}],S.spot,T=>N(M=>M.spot=T))).classList.add("tune-sub"),q($,"Toggle shows",Le([{value:"icon",label:"Moon and sun"},{value:"words",label:"Words (Dark, Light)"},{value:"both",label:"Moon and sun with words"},{value:"switch",label:"A simple switch"},{value:"custom",label:"My own emoji, word or image"}],S.look,T=>N(M=>M.look=T,!0))).classList.add("tune-sub"),S.look==="custom"){let T="An emoji, a word up to 12 letters, or an image address that starts with https://",M=R("p",{class:"tune-note"},T);for(let[z,W]of[["light","Shown in light theme"],["dark","Shown in dark theme"]]){let G=R("input",{type:"text",maxlength:"300",spellcheck:"false",placeholder:z==="light"?"\u{1F319}":"\u2600\uFE0F"});G.value=S.custom?.[z]??"",G.addEventListener("change",()=>{let F=G.value.trim();if(F&&!fp(F)){M.textContent="That won't work. Use an emoji, a short word with no quotes or brackets, or an https:// image address.";return}M.textContent=T,N(O=>{O.custom??={},F?O.custom[z]=F:delete O.custom[z]})}),q($,W,G).classList.add("tune-sub")}$.append(M)}$.append(R("p",{class:"tune-note"},"When the spot you pick isn't on screen (some headers hide on phones), the toggle floats in the corner instead."))}function ye($,S){if(c.matches)return;let N=f($,"Layout","A layout change after purchase carries a small fee. Everything else here is free to change.");for(let T of S)A(N,T)}function _($,S,N){let T=t.spec().tokens.typography,M=f($,"Fonts","Give these spots a font of their own. The skin's main fonts are under Whole skin.",N);for(let z of S)q(M,Yd[z],m(T.spotFonts?.[z],"Keep the skin's font",W=>t.change(G=>{let F=G.tokens.typography,O={...F.spotFonts??{}};W?O[z]=W:delete O[z],Object.keys(O).length?F.spotFonts=O:delete F.spotFonts})))}function B($,S){let N=t.spec().tokens.shape,T=f($,"Corners","Each corner starts at the skin's roundness (Whole skin, Shape). A corner shows only where the box has a background or border.");for(let M of S){T.append(R("p",{class:"tune-sub-head"},Qd[M]));let z=N.corners?.[M]??{},W=R("button",{type:"button",class:"pv-btn tune-fix"},"Use the skin's corners");for(let G of Ci){let F=q(T,ep[G],et(0,tp,1,z[G]??N.radiusPx,O=>`${O}px`,O=>t.change(j=>{let Z=j.tokens.shape.corners??={};(Z[M]??={})[G]=O})));F.classList.add("tune-corner"),z[G]===void 0&&F.classList.add("tune-unset"),F.querySelector(".tune-slider").addEventListener("input",()=>{F.classList.remove("tune-unset"),W.disabled=!1})}W.disabled=!N.corners?.[M],W.addEventListener("click",()=>t.change(G=>{let F=G.tokens.shape.corners;F&&(delete F[M],Object.keys(F).length||delete G.tokens.shape.corners)},!0)),T.append(W)}}function X($,S,N){let T=t.spec(),M=f($,S==="small"?"Small pictures":ap[S],`Anything left on "The layout's own" keeps the layout's look. Size stays with the layout.`,N),z=T.tokens.avatars?.[S]??{},W=(O,j)=>t.change(Z=>{let se=Z.tokens.avatars??={},J=se[S]??={};j?J[O]=j:delete J[O],Object.keys(J).length||delete se[S],Object.keys(se).length||delete Z.tokens.avatars},!0),G=O=>[{value:"",label:"The layout's own"},...Object.entries(O).map(([j,Z])=>({value:j,label:Z}))];q(M,"Shape",Le(G(lp),z.shape??"",O=>W("shape",O))),q(M,"Frame",Le(G(cp),z.frame??"",O=>W("frame",O))),q(M,"Frame color",Le(G(dp),z.frameColor??"",O=>W("frameColor",O))),q(M,"Keep in view",Le(G(pp),z.focus??"",O=>W("focus",O)));let F=R("button",{type:"button",class:"pv-btn tune-fix"},"Use the layout's own look here");F.disabled=!T.tokens.avatars?.[S],F.addEventListener("click",()=>t.change(O=>{O.tokens.avatars&&(delete O.tokens.avatars[S],Object.keys(O.tokens.avatars).length||delete O.tokens.avatars)},!0)),M.append(F)}function ee($,S){let N=t.spec(),T=Ep[S];if(!T.parts.includes(N.parts[T.section].part))return;let M=f($,Sp[S],S==="header"?"What fills the header's box. A header photo still sits on top.":"The big picture behind the framed portrait. The framed portrait stays as it is."),z=N.tokens.covers?.[S],W=N.tokens.themes[N.tokens.themes.light?"light":"dark"],G=S==="header"?$p:[...kp],F=(O,j=!1)=>t.change(Z=>O(Z.tokens.covers[S]),j);if(q(M,"Fill",Le([{value:"",label:"The layout's own"},...G.map(O=>({value:O,label:Cp[O]}))],z?.fill??"",O=>t.change(j=>{let Z=j.tokens.covers??={};if(!O)delete Z[S];else{let se=Z[S]??{fill:O};se.fill=O,O==="color"&&(se.color??=W.accent),O==="gradient"&&(se.gradient??={from:W.accent,to:W.background,angle:180,shape:"linear",stops:[{color:W.accent,at:0},{color:W.background,at:100}]}),Z[S]=se}Object.keys(Z).length||delete j.tokens.covers},!0))),!!z){if(z.fill==="image"){let O=R("input",{type:"text",inputmode:"url",placeholder:"https://",spellcheck:"false"});O.value=z.image??"";let j="Upload it to your board's File Manager, then paste its address.",Z=R("p",{class:"tune-note"},j);O.addEventListener("change",()=>{let se=O.value.trim();if(se&&!/^https:\/\/[^\s"'<>()]+$/.test(se))return void(Z.textContent="That address won't work. It must start with https:// and have no spaces, quotes or brackets.");Z.textContent=j,F(J=>{se?J.image=se:delete J.image},!0)}),q(M,"Picture address",O),M.append(Z)}if(z.fill==="field"&&M.append(R("p",{class:"tune-note"},"Each character pastes a picture address into a profile field. Pick that field under Whole skin, Custom profile fields. A blank field shows the blurred portrait.")),z.fill==="group"&&M.append(R("p",{class:"tune-note"},"Uses the colors under Whole skin, Member group colors. A group with no color there uses the text color.")),z.fill==="color"&&q(M,"Color",ws({label:"Cover color",value:z.color??W.accent,palette:ne,onInput:O=>F(j=>j.color=O)})),z.fill==="gradient"&&z.gradient&&vi(M,z.gradient,(O,j)=>F(Z=>O(Z.gradient),j),ne),z.fill==="blur"||z.fill==="field"||z.fill==="image"){let O=z.blur??(z.fill==="image"?0:24);q(M,"Blur",et(0,40,1,O,j=>j?`${j}px`:"Sharp",j=>F(Z=>Z.blur=j)))}}}let Y={header:"Under the header",headings:"Under headings",posts:"Between posts",marks:"Marks before headings"};function Q($,S,N,T="Ornaments"){let M=t.spec().tokens.ornament,z=f($,T,"");if(M.family==="none"){z.append(R("p",{class:"tune-note"},"Pick an ornament style under Whole skin first."));return}let W=M.places??tr(M),G=O=>t.change(j=>{let Z=structuredClone(j.tokens.ornament.places??tr(j.tokens.ornament));O(Z),j.tokens.ornament.places=Z}),F=(O,j,Z)=>{let se=R("label",{class:"tune-check"});se.append(lr(j,Z),document.createTextNode(O)),z.append(se)};for(let O of S)F(Y[O],W[O],j=>G(Z=>Z[O]=j));for(let O of N)F(`Corners on ${$v[O].toLowerCase()}`,W.corners.includes(O),j=>G(Z=>{Z.corners=j?[...new Set([...Z.corners,O])]:Z.corners.filter(se=>se!==O)}))}function We($){let S=t.spec(),N=t.theme(),T=f($,"Board name","Your own words."),M=R("input",{type:"text",maxlength:"80"});M.value=S.board.name,M.addEventListener("input",()=>t.change(P=>P.board.name=M.value.trim()||"Your Board")),q(T,"Name",M);let z=R("input",{type:"text",maxlength:"160"});z.value=S.board.tagline,z.addEventListener("input",()=>t.change(P=>P.board.tagline=z.value.trim())),q(T,"Tagline",z);let W=f($,"Themes","Both gives visitors a light and dark toggle. A visitor's own pick wins over the first theme."),G=S.tokens.themes,F=G.light&&G.dark?"both":G.light?"light":"dark";q(W,"This skin has",Le([{value:"both",label:"Light and dark, with a toggle"},{value:"light",label:"Light only"},{value:"dark",label:"Dark only"}],F,P=>t.change(H=>{let oe=H.tokens.themes;for(let ie of["light","dark"]){let _e=ie==="light"?"dark":"light",ct=P==="both"||P===ie;ct&&!oe[ie]&&(oe[ie]=n[ie]??Ug(oe[_e],ie)),!ct&&oe[ie]&&(n[ie]=oe[ie],delete oe[ie])}oe[oe.defaultTheme]||(oe.defaultTheme=oe.light?"light":"dark")},!0))),F==="both"&&(q(W,"First theme",Le([{value:"light",label:"Light"},{value:"dark",label:"Dark"}],G.defaultTheme,P=>t.change(H=>H.tokens.themes.defaultTheme=P))),ve(W)),W.append(R("p",{class:"tune-note"},"A new theme starts from your other theme's colors, flipped. Tune it under Colors."));let O=S.tokens.themes.extra??[],j=t.extra?.()??null,Z=f($,"Extra themes",`Up to ${Al} more themes, each with a name you pick. An extra theme keeps the background and group colors of the theme it is built on. Only its colors are its own. The switch steps through every theme.`);if(O.forEach((P,H)=>{let oe=R("input",{type:"text",maxlength:String(mp),"aria-label":`Name of extra theme ${H+1}`});oe.value=P.name,oe.addEventListener("change",()=>{let Me=oe.value.replace(/[<>]/g,"").trim();Me&&Me!==P.name&&t.change(me=>me.tokens.themes.extra[H].name=Me,!0)}),q(Z,`Theme ${H+1} name`,oe),q(Z,"Built on",Le([{value:"light",label:"Light"},{value:"dark",label:"Dark"}],P.base,Me=>t.change(me=>me.tokens.themes.extra[H].base=Me,!0)));let ie=R("div",{class:"tune-row tune-add"}),_e=R("button",{type:"button",class:"pv-btn"},j===H+1?"On screen":"View this theme");_e.setAttribute("aria-pressed",String(j===H+1)),_e.addEventListener("click",()=>t.viewExtra?.(j===H+1?null:H+1));let ct=R("button",{type:"button",class:"pv-btn"},"Remove");ct.addEventListener("click",()=>{j&&t.viewExtra?.(null),t.change(Me=>{Me.tokens.themes.extra.splice(H,1),Me.tokens.themes.extra.length||delete Me.tokens.themes.extra},!0)}),ie.append(_e,ct),Z.append(ie)}),O.length<Al){let P=R("button",{type:"button",class:"pv-btn"},"Add a theme");P.addEventListener("click",()=>{let oe=O.length+1;t.change(ie=>{let _e=ie.tokens.themes,ct=_e[N]?N:_e.defaultTheme;(_e.extra??=[]).push({name:`Theme ${oe+2}`,base:ct,colors:JSON.parse(JSON.stringify(_e[ct]))})},!0),t.viewExtra?.(oe)});let H=R("div",{class:"tune-row tune-add"});H.append(P),Z.append(H)}F!=="both"&&O.length&&ve(Z);let se=j?O[j-1]:void 0,J=P=>se?P.tokens.themes.extra[j-1].colors:P.tokens.themes[N],pe=f($,`Colors (${se?se.name:N} theme)`,"Switch the view to Light or Dark to edit that theme. View this theme, under Extra themes, edits an extra theme."),he=J(S),ce=R("div",{class:"tune-colors"});for(let P of[...Zg,...Xg.filter(H=>he[H])]){let H=Cv[P],oe=ws({label:_n[P],value:he[P],onInput:ie=>t.change(_e=>J(_e)[P]=ie),onOpen:()=>t.showColor?.(J(t.spec())[P],Ev[P]??"fill"),palette:ne,against:()=>{let ie=H&&J(t.spec())[H];return ie?{label:_n[H].toLowerCase(),hex:ie}:void 0}});q(ce,_n[P],oe)}pe.append(ce),p=R("div",{class:"tune-warnings","aria-live":"polite"}),pe.append(p);let Ne={1:"Validating",2:"Guests",3:"Members",4:"Admin",5:"Banned"},nt={};try{let P=JSON.parse(localStorage.getItem("musewith-brief")??"{}");for(let H of P.board?.groups??[])Number.isInteger(H.id)&&H.id>0&&H.id<1e3&&(nt[String(H.id)]=typeof H.name=="string"?H.name.slice(0,40):"")}catch{}let wt=f($,`Member group colors (${N} theme)`,"Names of members in a group show in its color. Use the group numbers from your Admin CP.");for(let[P,H]of Object.entries(S.tokens.groupColors).sort((oe,ie)=>Number(oe[0])-Number(ie[0]))){let oe=ws({label:`Group ${P}`,value:typeof H=="string"?H:H[N],onInput:Me=>t.change(me=>{let He=me.tokens.groupColors[P],Fe=typeof He=="string"?{light:He,dark:He}:{...He};Fe[N]=Me,me.tokens.groupColors[P]=Fe}),onOpen:()=>{let Me=t.spec().tokens.groupColors[P];Me&&t.showColor?.(typeof Me=="string"?Me:Me[N],"text")},palette:ne,against:()=>({label:"panels",hex:t.spec().tokens.themes[N].surface})}),ie=nt[P]||Ne[P],_e=q(wt,ie?`Group ${P} (${ie})`:`Group ${P}`,oe),ct=R("button",{type:"button",class:"pv-btn tune-small","aria-label":`Remove group ${P}`},"Remove");ct.addEventListener("click",()=>t.change(Me=>delete Me.tokens.groupColors[P],!0)),_e.classList.add("tune-gc"),_e.append(ct)}let mr=R("div",{class:"tune-row tune-add"}),fr=R("input",{type:"number",min:"1",max:"999",step:"1",placeholder:"Group number","aria-label":"Group number"}),gr=R("button",{type:"button",class:"pv-btn"},"Add a group");gr.addEventListener("click",()=>{let P=String(Math.trunc(Number(fr.value)));if(!/^[1-9]\d{0,2}$/.test(P)||P in S.tokens.groupColors)return;let H=S.tokens.themes[N].link;t.change(oe=>oe.tokens.groupColors[P]=H,!0)}),mr.append(fr,gr),wt.append(mr);let br=Object.keys(nt).filter(P=>!(P in S.tokens.groupColors));if(br.length){let P=R("div",{class:"tune-row tune-add"});P.append(R("span",{class:"tune-note"},"From your brief:"));for(let H of br){let oe=R("button",{type:"button",class:"pv-btn"},nt[H]?`Add ${nt[H]} (${H})`:`Add group ${H}`);oe.addEventListener("click",()=>t.change(ie=>ie.tokens.groupColors[H]=S.tokens.themes[N].link,!0)),P.append(oe)}wt.append(P)}let Et=f($,"Background and panels",`What sits behind the page. The photo is shared by both themes. Gradients and panels are set for the ${N} theme.`),jo=gs(S);if(q(Et,"Behind the page",Le([{value:"photo",label:"A photo"},{value:"gradient",label:"A gradient"},{value:"plain",label:"Plain color"}],jo,P=>t.change(H=>{let oe=H.tokens.backdrop??={kind:"plain"};if(oe.kind=P,P==="gradient"&&!oe.gradient){let ie=_e=>{let ct=H.tokens.themes[_e]??H.tokens.themes[_e==="light"?"dark":"light"];return{from:ct.background,to:ct.surfaceAlt,angle:180,shape:"linear"}};oe.gradient={light:ie("light"),dark:ie("dark")}}},!0))),jo==="photo"||jo==="plain"&&S.tokens.backdrop?.kind!=="plain"){let P=R("input",{type:"text",inputmode:"url",placeholder:"https://",spellcheck:"false"});P.value=S.images.background?.startsWith("blob:")?"":S.images.background??"";let H="Upload it to your board's File Manager, then paste its address.",oe=R("p",{class:"tune-note"},H);P.addEventListener("change",()=>{let Me=P.value.trim();if(Me&&!/^https:\/\/[^\s"'<>()]+$/.test(Me)){oe.textContent="That address won't work. It must start with https:// and have no spaces, quotes or brackets.";return}oe.textContent=H,t.change(me=>{Me?me.images.background=Me:delete me.images.background,me.tokens.backdrop&&(me.tokens.backdrop.kind="photo")},!0)}),q(Et,"Background photo",P),Et.append(oe);let ie=R("input",{type:"file",accept:"image/png, image/jpeg, image/webp, image/gif",class:"tune-file"});ie.addEventListener("change",()=>{let Me=ie.files?.[0];Me&&t.change(me=>{me.images.background?.startsWith("blob:")&&URL.revokeObjectURL(me.images.background),me.images.background=URL.createObjectURL(Me),me.tokens.backdrop&&(me.tokens.backdrop.kind="photo")},!0)});let _e=R("label",{class:"pv-btn tune-file-btn"},"Try a picture from this device");_e.append(ie);let ct=R("div",{class:"tune-row"});if(ct.append(_e),Et.append(ct),S.images.background?.startsWith("blob:")&&Et.append(R("p",{class:"tune-note"},"Showing a picture from this device, in this preview only. For your skin, upload it to your board's File Manager and paste its address above.")),S.images.background){let Me=S.tokens.backgroundDim[N];q(Et,"Photo brightness",et(.1,1.5,.05,Me.brightness,Fe=>`${Math.round(Fe*100)}%`,Fe=>t.change(dt=>dt.tokens.backgroundDim[N].brightness=Fe))),q(Et,"Photo color",et(0,2,.05,Me.saturation,Fe=>Fe===0?"Gray":`${Math.round(Fe*100)}%`,Fe=>t.change(dt=>dt.tokens.backgroundDim[N].saturation=Fe)));let me=S.tokens.backdrop?.overlay?.[N],He=S.tokens.themes[N];if(q(Et,`Over the photo (${N} theme)`,Le([{value:"none",label:"Nothing"},{value:"color",label:"A color"},{value:"gradient",label:"A gradient"}],me?me.gradient?"gradient":"color":"none",Fe=>t.change(dt=>{let zt=dt.tokens.backdrop??={kind:"photo"},hn=zt.overlay??={};if(Fe==="none")delete hn[N];else{let yl=hn[N]??{color:He.background,strength:.4};Fe==="gradient"?yl.gradient??={from:He.background,to:He.text,angle:180,shape:"linear",stops:[{color:He.background,at:0},{color:He.text,at:100}]}:delete yl.gradient,hn[N]=yl}Object.keys(hn).length||delete zt.overlay},!0))),me){let Fe=(dt,zt=!1)=>t.change(hn=>dt(hn.tokens.backdrop.overlay[N]),zt);me.gradient?vi(Et,me.gradient,(dt,zt)=>Fe(hn=>dt(hn.gradient),zt),ne):q(Et,"Overlay color",ws({label:"Overlay color",value:me.color,palette:ne,onInput:dt=>Fe(zt=>zt.color=dt)})),q(Et,"How strongly it covers the photo",et(0,1,.05,me.strength,dt=>`${Math.round(dt*100)}%`,dt=>Fe(zt=>zt.strength=dt)))}}}jo==="gradient"&&vi(Et,S.tokens.backdrop.gradient[N],(P,H)=>t.change(oe=>P(oe.tokens.backdrop.gradient[N]),H),ne);let Es=S.tokens.panelOpacity[N];q(Et,"Cards",et(0,1,.05,Es.card,P=>`${Math.round(P*100)}% solid`,P=>t.change(H=>H.tokens.panelOpacity[N].card=P))),q(Et,"Large panels",et(0,1,.05,Es.panel,P=>`${Math.round(P*100)}% solid`,P=>t.change(H=>H.tokens.panelOpacity[N].panel=P))),Et.append(R("p",{class:"tune-note"},"Below 100% the background shows through. Readability tips under Colors update as you go."));let I=S.tokens.typography,D=f($,"Fonts and sizes","Each area can also give single spots a font of their own.");q(D,"Headings",m(I.headingFont,!1,P=>t.change(H=>H.tokens.typography.headingFont=P))),q(D,"Body text",m(I.bodyFont,!1,P=>t.change(H=>H.tokens.typography.bodyFont=P))),q(D,"Labels and buttons",m(I.labelFont,!0,P=>t.change(H=>{P?H.tokens.typography.labelFont=P:delete H.tokens.typography.labelFont}))),q(D,"Text size",et(13,20,.5,I.baseSizePx,P=>`${P}px`,P=>t.change(H=>H.tokens.typography.baseSizePx=P))),q(D,"Step between sizes",et(1.1,1.4,.01,I.scaleRatio,P=>P.toFixed(2),P=>t.change(H=>H.tokens.typography.scaleRatio=P))),q(D,"Text size button",lr(S.tokens.extras.fontSizeToggle,P=>t.change(H=>H.tokens.extras.fontSizeToggle=P))),D.append(R("p",{class:"tune-note"},"Readers can make the text larger with an Aa button above the footer, and beside the light and dark switch in the menu or header. Their pick stays in their browser.")),q(D,"Jcink copyright notice",Le(sp.map(P=>({value:P,label:rp[P]})),I.copyrightSize??"jcink",P=>t.change(H=>{P==="jcink"?delete H.tokens.typography.copyrightSize:H.tokens.typography.copyrightSize=P}))),u=R("p",{class:"tune-warn-head",role:"status"}),D.append(u);let te=S.tokens.shape,re=f($,"Shape and spacing","Each area can also shape the corners of its own boxes.");q(re,"Corner roundness",et(0,32,1,te.radiusPx,P=>`${P}px`,P=>t.change(H=>H.tokens.shape.radiusPx=P))),q(re,"Border width",et(0,4,.5,te.borderWidthPx,P=>`${P}px`,P=>t.change(H=>H.tokens.shape.borderWidthPx=P))),q(re,"Shadows",Le(["none","soft","strong"].map(P=>({value:P,label:rl(P)})),te.shadow,P=>t.change(H=>H.tokens.shape.shadow=P))),q(re,"Spacing",Le([{value:"compact",label:"Compact"},{value:"cozy",label:"Cozy"},{value:"spacious",label:"Spacious"}],te.density,P=>t.change(H=>H.tokens.shape.density=P))),q(re,"Page width",Le(np.map(P=>({value:P,label:op[P]})),te.pageWidth??"boxed",P=>t.change(H=>{P==="boxed"?delete H.tokens.shape.pageWidth:H.tokens.shape.pageWidth=P})));let le=S.tokens.ornament,Ve=f($,"Ornaments","Each design is drawn from our own shape rules, never by AI. Each area picks where its ornaments show.");if(q(Ve,"Style",Le(Ia.map(P=>({value:P,label:P==="deco"?"Art Deco":rl(P)})),le.family,P=>t.change(H=>{H.tokens.ornament.family=P,P!=="none"&&H.tokens.ornament.amount<=0&&!H.tokens.ornament.places&&(H.tokens.ornament.amount=.3)},!0))),le.family!=="none"){q(Ve,"Detail",et(0,1,.05,le.ornate??.5,oe=>oe<.34?"Plain":oe<.67?"Medium":"Ornate",oe=>t.change(ie=>ie.tokens.ornament.ornate=oe)));let P=R("button",{type:"button",class:"pv-btn"},"Try another design");P.addEventListener("click",()=>t.change(oe=>oe.tokens.ornament.seed=(oe.tokens.ornament.seed+1+Math.floor(Math.random()*997))%1e5));let H=R("div",{class:"tune-row"});H.append(P),Ve.append(H)}Q($,["headings","marks"],[],"Ornaments on every heading"),Pe($),Ue($)}function Pe($){let S=Object.entries(t.fieldRoles?.()??{}).filter(([F])=>!F.startsWith("field_"));if(!S.length)return;let N=t.spec(),T=zg(),M=f($,"Custom profile fields","Pick the field from your board that fills each spot. A spot set to Not on my board stays out of the skin. The preview shows sample answers, so it looks the same whatever number you pick."),z=(F,O)=>t.change(j=>{O?j.fields[F]=O:delete j.fields[F]},!0);if(T.length){let F=R("button",{type:"button",class:"pv-btn"},"Match my fields by name"),O=R("p",{class:"tune-note",role:"status"});F.addEventListener("click",()=>{let Z=Ig(Object.fromEntries(S),T);t.change(se=>{for(let[J]of S)delete se.fields[J];Object.assign(se.fields,Z)},!0),O.textContent=`Matched ${Object.keys(Z).length} of ${S.length} spots. Check each one below.`});let j=R("div",{class:"tune-row"});j.append(F),M.append(j,O)}else{let F=R("p",{class:"tune-note"}),O=R("a",{href:"/skin-builder/brief/"},"your brief");F.append("List your board's fields in ",O," to pick them by name. Or type each field's number from your Admin CP."),M.append(F)}for(let[F,O]of S){let j=N.fields[F],Z;if(T.length){let J=[{value:"",label:"Not on my board"},...T.map(pe=>({value:String(pe.id),label:pe.name?`Field ${pe.id}: ${pe.name}`:`Field ${pe.id}`}))];j&&!T.some(pe=>pe.id===j)&&J.push({value:String(j),label:`Field ${j}`}),Z=Le(J,j?String(j):"",pe=>z(F,pe?Number(pe):null))}else{let J=R("input",{type:"number",min:"1",max:"999",step:"1",inputmode:"numeric",placeholder:"Not on my board"});J.value=j?String(j):"",J.addEventListener("change",()=>{let pe=Math.trunc(Number(J.value));z(F,J.value.trim()&&pe>=1&&pe<=999?pe:null)}),Z=J}let se=q(M,el(O.label),Z);O.label!==el(O.label)&&(se.title=O.label)}let W=R("button",{type:"button",class:"pv-btn"},"Download field sheet");W.addEventListener("click",()=>{let F=t.spec(),O=Fg(F.skinName,Ng(t.fieldRoles?.()??{},F.fields)),j=R("a",{href:URL.createObjectURL(new Blob([O],{type:"text/html"})),download:`${F.skinName.replace(/[^\w -]+/g,"").trim()||"skin"} field sheet.html`});document.body.append(j),j.click(),j.remove(),setTimeout(()=>URL.revokeObjectURL(j.href),1e3)});let G=R("div",{class:"tune-row"});G.append(W),M.append(G)}function Ue($){let S=t.spec().tokens.buttons??{},N=f($,"Buttons","Each button can show its words, an emoji, or both. Paste or type any emoji. Emoji-only buttons keep their words for screen readers."),T=(M,z,W=!1)=>t.change(G=>{let F=G.tokens.buttons??={},O=F[M]??{show:"words"};z(O),O.show==="words"&&!O.words&&!O.emoji?delete F[M]:F[M]=O,Object.keys(F).length||delete G.tokens.buttons},W);for(let[M,z]of[["large","Topic and forum buttons"],["small","Post buttons"]]){N.append(R("p",{class:"tune-subhead"},z));for(let W of Ei.filter(G=>Wo[G].size===M)){let G=S[W],F=Wo[W].label;q(N,F,Le(Object.keys(Ml).map(j=>({value:j,label:Ml[j]})),G?.show??"words",j=>T(W,Z=>Z.show=j,!0)));let O=G?.show??"words";if(O!=="emoji"){let j=R("input",{type:"text",maxlength:String(gp),placeholder:F});j.value=G?.words??"",j.addEventListener("change",()=>{let Z=j.value.trim().replace(/[<>]/g,"");j.value=Z,T(W,se=>{Z&&Z!==F?se.words=Z:delete se.words})}),q(N,"Words",j).classList.add("tune-sub")}if(O!=="words"){let j=R("p",{class:"tune-note"}),Z=R("input",{type:"text",maxlength:"12",spellcheck:"false"});Z.value=G?.emoji??"",Z.addEventListener("change",()=>{let J=Z.value.trim();if(J&&!$i(J)){j.textContent="That won't work. Use one emoji or a few characters, with no spaces, quotes or brackets.";return}j.textContent=J?"":"Add an emoji. Until then the button shows its words.",T(W,pe=>{J?pe.emoji=J:delete pe.emoji})}),G?.emoji||(j.textContent="Add an emoji. Until then the button shows its words.");let se=q(N,"Emoji",Z);se.classList.add("tune-sub"),j.id=`${Z.id}-note`,Z.setAttribute("aria-describedby",j.id),se.after(j)}}}}function ae($){let S=t.spec().tokens.menuIcons,N=f($,"Menu icons","Icons for every menu and header link. Icons only keeps the words for screen readers, and the new messages count sits on the envelope.");if(q(N,"Menu links show",Le([{value:"",label:"Words only (the layout's own)"},...Object.entries(up).map(([M,z])=>({value:M,label:z}))],S?.show??"",M=>t.change(z=>{M?z.tokens.menuIcons={...z.tokens.menuIcons??{tile:"none"},show:M}:delete z.tokens.menuIcons},!0))),!S)return;q(N,"Tile",Le(Object.entries(hp).map(([M,z])=>({value:M,label:z})),S.tile,M=>t.change(z=>z.tokens.menuIcons.tile=M)));let T=S.size??(S.show==="icons"?20:16);q(N,"Icon size",et(Ll[0],Ll[1],1,T,M=>`${M} px`,M=>t.change(z=>z.tokens.menuIcons.size=M)))}function be($){ye($,["header","navigation"]),_($,["board","nav"]),ae($),B($,["header","navigation"]),ee($,"header"),Q($,["header"],[])}function ht($){let S=t.spec().tokens.forumImages;ye($,["index","boardStats"]),_($,["category","forum"],"forum titles on the Topic list too");let N=f($,"Forum images","Admins paste an image into each forum's description.");q(N,"Style",Le([{value:"auto",label:"The layout's own style"},{value:"none",label:"None"},{value:"thumbnail",label:"Thumbnail"},{value:"banner",label:"Banner"},{value:"tile",label:"Tile"}],S.style,M=>t.change(z=>z.tokens.forumImages.style=M))),q(N,"Shape",Le([{value:"auto",label:"Fit the style"},{value:"wide",label:"Wide"},{value:"landscape",label:"Landscape"},{value:"square",label:"Square"}],S.shape,M=>t.change(z=>z.tokens.forumImages.shape=M))),!!t.parts.find(M=>M.id===t.spec().parts.index.part)?.slots?.row?.grid?N.append(R("p",{class:"tune-note"},"This forum layout places its image as a piece: drag the Forum image piece in the preview, or set its cells under Index.")):q(N,"Where it sits",Le([{value:"auto",label:"The layout's own spot"},{value:"top",label:"Top"},{value:"left",label:"Left"},{value:"right",label:"Right"},{value:"alternate",label:"Left and right, taking turns"},{value:"center",label:"Center, under the description"},{value:"bottom",label:"Bottom"},{value:"behind",label:"Behind the words"}],S.place??"auto",M=>t.change(z=>z.tokens.forumImages.place=M))),q(N,"Keep in view",Le(["top","center","bottom"].map(M=>({value:M,label:rl(M)})),S.focus,M=>t.change(z=>z.tokens.forumImages.focus=M))),B($,["category","forum","stats"]),X($,"small","Header and menu, Topic list, Posts"),Q($,[],["forums","stats"])}function Qt($){ye($,["topicList"]),_($,["topic"]),B($,["topic"]),Q($,[],["topics"])}function ur($){ye($,["postRow"]),_($,["postname","posttext"]),B($,["post","miniprofile"]),X($,"post"),ee($,"post"),Q($,["posts"],["posts"])}function D0($){ye($,["profile"]),_($,["profilename"]),B($,["profile"]),X($,"profile"),ee($,"profile"),Q($,[],["profile"])}function H0($){ye($,["memberList"]),_($,["membername"]),B($,["member"]),X($,"member"),Q($,[],["members"])}let wl={skin:We,header:be,index:ht,topics:Qt,posts:ur,profile:D0,members:H0};function Cs(){let $=e.scrollTop,S=window.scrollY;e.style.minHeight=`${e.offsetHeight}px`;let N=()=>{e.scrollTop=$,Math.abs(window.scrollY-S)>1&&window.scrollTo(window.scrollX,S)};requestAnimationFrame(()=>{N(),requestAnimationFrame(()=>{N(),e.style.minHeight=""})}),e.textContent="",p=null,u=null,d=null;let T=R("div",{class:"tune-head"});T.append(R("h2",{},"Fine-tune")),e.append(T),e.append(V0());let M=t.picked?.();if(M&&M.address!==r){r=M.address;let z=(M.piece??M.address).split(/[.@/]/)[0],W=Gg[z];W&&W!==s&&(s=W,i.add(W))}if(M||(r=""),M&&b(e,M),c.matches&&e.append(R("p",{class:"tune-note tune-phone"},"On a phone you can change colors, fonts, sizes, pictures, words and other looks. Tap a piece to hide it, hide it on phones only or change its phone order. Layouts, dragging and resizing need a tablet or computer.")),l.matches){let z=Ye("wa-tab-group",{class:"tune-tabs",active:s,"aria-label":"Areas of the skin"}),W=R("div");for(let[G,F]of Object.entries(xs)){z.append(Ye("wa-tab",{slot:"nav",panel:G},F));let O=Ye("wa-tab-panel",{name:G});G===s&&(W=R("div",{class:"tune-area",id:"tune-area","data-area":G}),O.append(W)),z.append(O)}z.addEventListener("wa-tab-show",G=>{let F=G.detail?.name;!F||F===s||!(F in xs)||(s=F,vl(F),setTimeout(()=>{Cs(),e.querySelector(`wa-tab[panel="${F}"]`)?.focus()}))}),e.append(z),wl[s](W),a.add(s)}else for(let[z,W]of Object.entries(xs)){let G=wi("tune-area-fold",W,i.has(z),j=>{j?(i.add(z),vl(z)):i.delete(z)});G.setAttribute("appearance","outlined");let F=R("div",{class:"tune-area","data-area":z});G.append(F),e.append(G);let O=s;s=z,wl[z](F),a.add(z),s=O}k()}let hr=[],wo="",j0={colour:"color",radius:"corner",rounded:"corner",round:"corner",typeface:"font",bold:"weight",padding:"room",margin:"room",avatar:"picture",portrait:"picture",photo:"picture",nav:"menu",navigation:"menu",divider:"ornament",toggle:"switch"};function jd($){for(let S=$.previousElementSibling;S;S=S.previousElementSibling)if(S.classList.contains("tune-sub-head"))return`${S.textContent}: ${$.dataset.find}`.trim();return($.dataset.find??"").trim()}function Vd(){let $={open:new Set(o),area:s,warnBox:p,floorBox:u},S=[];for(let N of Object.keys(xs)){let T=R("div");s=N;try{wl[N](T)}catch{continue}for(let M of T.querySelectorAll("wa-details.tune-group")){let z=M.getAttribute("summary")??"";S.push({area:N,group:z,label:""});for(let W of M.querySelectorAll(".tune-row[data-find]")){let G=jd(W);G&&!S.some(F=>F.area===N&&F.group===z&&F.label===G)&&S.push({area:N,group:z,label:G})}}}o.clear();for(let N of $.open)o.add(N);s=$.area,p=$.warnBox,u=$.floorBox,hr=S}function Wd($){let S=$.toLowerCase().split(/\s+/).filter(Boolean).map(T=>j0[T]??T);if(!S.length)return[];let N=hr.map(T=>{let M=`${T.label} ${T.group} ${xs[T.area]}`.toLowerCase();if(!S.every(W=>M.includes(W)))return null;let z=(T.label||T.group).toLowerCase();return{f:T,score:S.every(W=>z.includes(W))?T.label?1:0:2}}).filter(T=>!!T);return N.sort((T,M)=>T.score-M.score),N.slice(0,12).map(T=>T.f)}function Ud($){s=$.area,i.add($.area),o.add(`${$.area}:${$.group}`),wo="",vl($.area),Cs(),setTimeout(()=>{let S=[...e.querySelectorAll(`.tune-area[data-area="${$.area}"] wa-details.tune-group`)].find(T=>T.getAttribute("summary")===$.group);if(!S)return;S.open=!0;let N=$.label&&[...S.querySelectorAll(".tune-row[data-find]")].find(T=>jd(T)===$.label)||S;N.scrollIntoView({block:"center",behavior:document.body.classList.contains("pv-calm")?"auto":"smooth"}),N.classList.add("tune-found"),setTimeout(()=>N.classList.remove("tune-found"),2400),N.querySelector("input, select, wa-select, wa-slider, wa-switch, button")?.focus({preventScroll:!0})},80)}function V0(){let $=R("div",{class:"tune-search",role:"search"}),S=R("input",{type:"search",placeholder:"Find a setting: font, corners, buttons\u2026","aria-label":"Find a setting",autocomplete:"off","aria-controls":"tune-search-results"});S.value=wo;let N=R("div",{class:"tune-search-results",id:"tune-search-results",role:"group","aria-label":"Settings found"}),T=()=>{if(N.textContent="",!wo.trim())return;let M=Wd(wo);if(!M.length){N.append(R("p",{class:"tune-note"},"No setting by that name. Try another word, like color, font or corners."));return}for(let z of M){let W=R("button",{type:"button",class:"tune-search-hit"});W.append(R("span",{class:"tune-search-name"},z.label||z.group),R("span",{class:"tune-search-where"},z.label?`${xs[z.area]} \u203A ${z.group}`:xs[z.area])),W.addEventListener("click",()=>Ud(z)),W.addEventListener("keydown",G=>{let F=[...N.querySelectorAll(".tune-search-hit")],O=F.indexOf(W);if(G.key==="ArrowDown")(F[O+1]??F[0])?.focus();else if(G.key==="ArrowUp")(O===0?S:F[O-1])?.focus();else if(G.key==="Escape")S.focus();else return;G.preventDefault()}),N.append(W)}};return S.addEventListener("focus",()=>{hr=[],setTimeout(()=>{hr.length||Vd(),T()})}),S.addEventListener("input",()=>{wo=S.value,hr.length||Vd(),T()}),S.addEventListener("keydown",M=>{if(M.key==="Enter"){let z=Wd(wo)[0];z&&Ud(z),M.preventDefault()}else M.key==="ArrowDown"?(N.querySelector(".tune-search-hit")?.focus(),M.preventDefault()):M.key==="Escape"&&wo&&(wo="",S.value="",T(),M.preventDefault())}),$.append(S,N),$}function vl($){let S=Sv[$];S&&t.showPage?.(S)}return{refresh:k,redraw:Cs}}var Mv="<svg xmlns='http://www.w3.org/2000/svg' width='260' height='160'><text x='10' y='90' transform='rotate(-24 130 80)' font-family='sans-serif' font-size='18' fill='rgba(128,128,128,0.16)'>MuseWith preview</text></svg>",Tv=`<style>
html::after{content:"";position:fixed;inset:0;z-index:2147483647;pointer-events:none;background-image:url("data:image/svg+xml,${encodeURIComponent(Mv)}");}
body{-webkit-user-select:none;user-select:none;}
html[data-mw-dragging],html[data-mw-dragging] *{cursor:grabbing!important;}
</style>`,Ov=e=>e.replace(/<\/(script)/gi,"<\\/$1").replace(/<!--/g,"<\\!--");function Yg(e,t,n){let o=`<script>window.__MW=${JSON.stringify(t).replace(/</g,"\\u003c")}<\/script><script>${Ov(n)}<\/script>`;return e.replace("</head>",()=>`${Tv}</head>`).replace(/<\/body>(?![\s\S]*<\/body>)/,()=>`${o}</body>`)}var ks=e=>!!e&&typeof e=="object"&&!Array.isArray(e),kd={light:"#000000",dark:"#000000"},Rv={none:[],soft:[{angle:90,distance:2,blur:8,spread:0,color:kd,strength:.12}],strong:[{angle:90,distance:6,blur:18,spread:0,color:kd,strength:.3}],glow:[{angle:0,distance:0,blur:12,spread:0,color:"accent",strength:.6}],inset:[{angle:90,distance:2,blur:6,spread:0,color:kd,strength:.25,inset:!0}]},_v={all:"all",top:"top",right:"right",bottom:"bottom",left:"left"};function Pv(e){let t={};for(let[n,o]of Object.entries(e))switch(n){case"background":e.gradient||(t.fill?t.fill.color=o:t.fill={color:o});break;case"gradient":t.fill={...ks(t.fill)?t.fill:{},layers:[{kind:"gradient",gradient:o}]};break;case"padX":t.padding={...ks(t.padding)?t.padding:{},l:o,r:o};break;case"padY":t.padding={...ks(t.padding)?t.padding:{},t:o,b:o};break;case"border":{if(!ks(o))break;let{sides:s,...r}=o;t.borders={[_v[String(s)]??"all"]:r};break}case"radius":t.corners={all:o};break;case"width":t.box={w:{px:o}};break;case"shadow":t.shadows=structuredClone(Rv[String(o)]??[]);break;default:t[n]=o}return t}function Jg(e){let t=ks(e.tokens)?e.tokens:void 0;!t||!ks(t.elements)||(t.elements=Object.fromEntries(Object.entries(t.elements).map(([n,o])=>[n,ks(o)?Pv(o):o])))}var yi=2,Iv=3;var Qg=5,un={nudges:"Small nudges on pieces were removed. Pieces now line up on a grid instead.",order:"Element order inside pieces was reset. Move whole pieces instead.",elementNudges:"Small nudges on elements were removed.",positions:"Moved boxes went back to their layout's own place.",dropped:"Some pieces no longer fit their spot and were taken out.",retired:"A retired option was turned into its piece."},Ss=class extends Error{},qe=e=>!!e&&typeof e=="object"&&!Array.isArray(e),zv=(e,t)=>JSON.stringify(e)===JSON.stringify(t),e0=e=>xn.includes(e),r0=e=>Sn.includes(e)?e:void 0;function i0(e,t){if(!qe(e))throw new Ss("This is not a saved skin.");let n=e.specVersion??1;if(n!==1&&n!==2&&n!==3&&n!==4&&n!==5)throw typeof n=="number"&&n>Qg?new Ss(`This skin was saved by a newer MuseWith (version ${n}). Reload the page and try again.`):new Ss(`Unknown skin version: ${String(n)}`);let o=structuredClone(e),s=new Set,r=d=>(n!==4&&n!==5&&Jg(d),d.specVersion=Qg,{spec:d,notes:[...s]});if(n===3||n===4||n===5){if(Fv(o,t)){let d=qe(o.layout)?o.layout:null,u=d?.canvases;d&&delete d.canvases,Nv(o),s0(o,t,s),Sd(o),u!==void 0&&qe(o.layout)&&(o.layout.canvases=u)}return Wi(o),r(o)}if(n===2)return s0(o,t,s),Sd(o),r(n0(o));let i=qe(o.parts)?o.parts:{},a={},l=t.migrations.filter(d=>d.version<=yi);for(let d of Je){let u=i[d];if(!qe(u))continue;let h=t.parts[u.part];for(let f of l)Bv(u,f.slotRenames[u.part]??{},f.oldDefaults[u.part]??{},h,s);a[d]=Dv(u,h,s)}for(let d of t0(a,t).values()){let u=0;for(let h of d){let f=a[h.section]?.slots?.[h.slot];if(f)for(let m of[...f.pieces,...f.held??[]])je(m.entry)||(m.id=`c${++u}`)}}for(let d of l){for(let u of Je){let h=a[u];if(h){for(let[f,m]of Object.entries(d.retired[h.part]??{}))if(f in h.modifiers){if(h.modifiers[f]===!1){let g=t.parts[h.part];for(let[w,y]of Object.entries(g?.slots??{})){let b=h.slots?.[w]??Vn(y);if(!b.pieces.some(k=>k.id===m)&&!b.held?.some(k=>k.id===m))continue;let v={...b,pieces:b.pieces.filter(k=>k.id!==m)};b.held&&(v.held=b.held.filter(k=>k.id!==m)),Cd(h,w,y,v)}s.add(un.retired)}delete h.modifiers[f]}}}a0(o,d.addressRenames)}for(let d of t0(a,t).values()){let u=new Map;for(let f of d)for(let m of f.def.default)u.set(m,(u.get(m)??0)+1);let h=new Map;for(let f of d){let m=a[f.section],g=v=>{if(!je(v.entry))return!0;let k=(h.get(v.id)??0)+1;return h.set(v.id,k),k<=Math.max(1,u.get(v.id)??0)?!0:(s.add(un.dropped),!1)},w=f.arrangement,y=w.pieces.filter(g),b=w.held?.filter(g);(y.length!==w.pieces.length||b?.length!==w.held?.length)&&Cd(m,f.slot,f.def,{...w,pieces:y,...b?{held:b}:{}})}}for(let d of Je)a[d]&&(i[d]=a[d]);let c=o.moves;if(qe(c))for(let d of Object.values(c))qe(d)&&Array.isArray(d.order)&&s.add(un.order),qe(d)&&Array.isArray(d.nudge)&&(d.nudge[0]||d.nudge[1])&&s.add(un.elementNudges);delete o.moves;let p=o.tokens;if(qe(p)&&"positions"in p){let d=p.positions;qe(d)&&Object.keys(d).length&&s.add(un.positions),delete p.positions}return o.specVersion=yi,o.libraryVersion=t.version,Sd(o),r(n0(o))}function t0(e,t){let n=new Map;for(let o of Je){let s=e[o],r=s&&t.parts[s.part];if(!(!s||!r))for(let[i,a]of Object.entries(r.slots)){let l=a.template==="wrapper"&&(o==="header"||o==="navigation")?"wrapper":`${o}:${a.template}`,c=n.get(l)??[];c.push({section:o,slot:i,def:a,arrangement:s.slots?.[i]??Vn(a)}),n.set(l,c)}}return n}function Sd(e){let t=qe(e.parts)?e.parts:{},n=qe(e.layout)&&qe(e.layout.boxes)?e.layout.boxes:{};for(let s of Object.values(t))if(qe(s)){for(let[r,i]of Object.entries(s.slots??{})){let a=i.held??[],l=i.grid?i.pieces.reduce((u,h)=>Math.max(u,h.cell?h.cell.r+h.cell.h-1:0),0):0,c=a.map(({cell:u,...h})=>{let f={...h,hidden:!0};return i.grid&&l<Ge&&(f.cell={c:1,w:i.grid.cols,r:++l,h:1}),f}),{held:p,...d}=i;n[Ut(s.part,r)]={...d,pieces:[...i.pieces,...c]}}delete s.slots}let o=qe(e.layout)?e.layout.page:void 0;Object.keys(n).length||o?e.layout={boxes:n,...o?{page:o}:{}}:delete e.layout,e.specVersion=Iv}function Nv(e){let t=qe(e.parts)?e.parts:{},n=qe(e.layout)&&qe(e.layout.boxes)?e.layout.boxes:{};for(let s of Object.values(t)){if(!qe(s))continue;let r=`slot:${s.part}/`;for(let[i,a]of Object.entries(n)){if(!i.startsWith(r))continue;let l=a.pieces.filter(c=>c.hidden).map(({cell:c,hidden:p,...d})=>d);(s.slots??={})[i.slice(r.length)]={...a,pieces:a.pieces.filter(c=>!c.hidden),...l.length?{held:l}:{}}}}let o=qe(e.layout)?e.layout.page:void 0;o?e.layout={boxes:{},page:o}:delete e.layout,e.specVersion=yi}function Fv(e,t){let n=typeof e.libraryVersion=="number"?e.libraryVersion:yi;return t.migrations.some(o=>o.version>n)}function n0(e){let{specVersion:t,libraryVersion:n,...o}=e;return{specVersion:t,libraryVersion:n,...o}}function Bv(e,t,n,o,s){let r=new Map;for(let[i,a]of Object.entries(t))r.set(a,[...r.get(a)??[],i]);for(let[i,a]of r)if(a.filter(c=>e.slots?.[c]||e.layout?.[c]||e.grid?.[c]||e.pieces?.[c]).length){if(a.some(c=>e.slots?.[c])){let c=[...e.slots?.[i]??[]],p=d=>{if(je(d)&&c.includes(d))return s.add(un.dropped);c.push(d)};for(let d of a)for(let u of e.slots?.[d]??n[d]??[])p(u);if(!e.slots?.[i]){let d=new Set(a.flatMap(u=>n[u]??[]));(o?.slots[i]?.default??[]).forEach((u,h)=>{!d.has(u)&&!c.includes(u)&&c.splice(Math.min(h,c.length),0,u)})}(e.slots??={})[i]=c.slice(0,Dt)}for(let c of a)e.pieces?.[c]&&(e.pieces[i]={...e.pieces[c],...e.pieces[i]??{}}),e.layout?.[c]?.nudge&&Object.keys(e.layout[c].nudge).length&&s.add(un.nudges),delete e.slots?.[c],delete e.layout?.[c],delete e.grid?.[c],delete e.pieces?.[c]}}function Dv(e,t,n){let o={part:e.part,modifiers:{...qe(e.modifiers)?e.modifiers:{}}},s=new Set([...Object.keys(e.slots??{}),...Object.keys(e.layout??{}),...Object.keys(e.grid??{}),...Object.keys(e.pieces??{})]);for(let r of s){let i=t?.slots[r];if(!i){(e.slots?.[r]?.length||e.grid?.[r]?.held?.length)&&n.add(un.dropped);continue}Cd(o,r,i,Hv(i,e.slots?.[r],e.layout?.[r],e.grid?.[r],e.pieces?.[r],n))}return o}function Cd(e,t,n,o){if(zv(o,Vn(n))){delete e.slots?.[t],e.slots&&!Object.keys(e.slots).length&&delete e.slots;return}(e.slots??={})[t]=o}function Hv(e,t,n,o,s,r){let i=[],a=new Set;(t??e.default).forEach((m,g)=>{let w=pt(m);if(!(e.kinds.includes(w)&&(je(m)?!e0(w)&&!a.has(w):e0(w))))return r.add(un.dropped);je(m)&&a.add(w),i.push({piece:o0({id:je(m)?w:"c0",entry:structuredClone(m)},s),index:g})}),n?.nudge&&Object.values(n.nudge).some(m=>Array.isArray(m)&&(m[0]||m[1]))&&r.add(un.nudges);let c=i.slice(0,Dt),p=(o?.held??[]).map(m=>m.entry).filter(m=>{let g=m!==void 0&&e.kinds.includes(pt(m))&&(!je(m)||!a.has(m));return g?je(m)&&a.add(m):r.add(un.dropped),g}).map(m=>o0({id:je(m)?m:"c0",entry:structuredClone(m)},s)).slice(0,Math.max(0,Dt-c.length)),d=e.grid??(o?Zo:void 0);if(d){let m={...Ps(d)};return o&&(o.cols&&(m.cols=o.cols),o.rows&&(m.rows=o.rows),o.gapX!==void 0&&(m.gapX=o.gapX),o.gapY!==void 0&&(m.gapY=o.gapY),o.rowMin!==void 0&&(m.rowMin=o.rowMin)),{pieces:ji(c.map(w=>w.piece),m.cols,d.place,(w,y)=>o?.cells?.[c[y].index]),grid:m,...p.length?{held:p}:{}}}p.length&&r.add(un.dropped);let u=jv(c,n);if(u.every(m=>m.items.length===1&&!m.align))return{pieces:c.map(m=>m.piece)};let h=[],f=0;for(let m of u)for(let g=0;g<m.items.length;g+=12){let w=m.items.slice(g,g+12);f+=1;let y=w.length,b=Math.floor(12/y),v=1;w.forEach((k,C)=>{let A=C===y-1?13-v:b,L={c:v,w:A,r:f,h:1},V=m.align==="between"?C===0?"start":C===y-1?"end":"center":r0(m.align);V&&(L.x=V),h.push({...k,cell:L}),v+=A})}return{pieces:h,grid:Ps(Zo)}}function o0(e,t){let n=je(e.entry)?t?.[e.entry]:void 0;return n&&(n.hide?.length||n.labels&&Object.keys(n.labels).length)&&(e.settings=structuredClone(n)),e}function jv(e,t){let n=[],o=0;return e.forEach(({piece:s,index:r},i)=>{let a=t?.row?.[r];for(i>0&&(a===void 0||a>o)&&(o+=1);n.length<=o;)n.push({items:[]});n[o].items.push(s)}),n.forEach((s,r)=>{let i=t?.align?.[String(r)];(i==="between"||r0(i))&&(s.align=i)}),n.filter(s=>s.items.length)}function a0(e,t){let n=e.tokens;if(!qe(n)||!qe(n.elements)||!Object.keys(t).length)return;let o=n.elements;n.elements=Object.fromEntries(Object.entries(o).map(([s,r])=>[t[s]??s,r]))}function s0(e,t,n){let o=typeof e.libraryVersion=="number"?e.libraryVersion:yi,s=t.migrations.filter(i=>i.version>o);if(!s.length)return;let r=qe(e.parts)?e.parts:{};for(let i of s){for(let a of Object.values(r))if(qe(a)){for(let[l,c]of Object.entries(i.slotRenames[a.part]??{})){let p=a.slots?.[l];if(p)if(delete a.slots[l],a.slots[c]){let d=a.slots[c],u=new Set([...d.pieces,...d.held??[]].map(f=>f.id)),h=[...p.pieces,...p.held??[]].filter(f=>!u.has(f.id)).map(({cell:f,...m})=>m);h.length<p.pieces.length+(p.held?.length??0)&&n.add(un.dropped),d.grid?d.held=[...d.held??[],...h].slice(0,Dt):d.pieces=[...d.pieces,...h].slice(0,Dt)}else a.slots[c]=p}for(let[l,c]of Object.entries(i.retired[a.part]??{}))if(!(!qe(a.modifiers)||!(l in a.modifiers))){if(a.modifiers[l]===!1)for(let p of Object.values(a.slots??{}))p.pieces=p.pieces.filter(d=>d.id!==c),p.held&&(p.held=p.held.filter(d=>d.id!==c));delete a.modifiers[l]}}a0(e,i.addressRenames)}e.libraryVersion=t.version}var il=class{past=[];future=[];lastKey=null;lastAt=0;record(t,n,o=Date.now()){n!==void 0&&n===this.lastKey&&o-this.lastAt<700&&this.past.length>0||(this.past.push(JSON.stringify(t)),this.past.length>60&&this.past.shift()),this.future=[],this.lastKey=n??null,this.lastAt=o}undo(t){let n=this.past.pop();return n===void 0?null:(this.future.push(JSON.stringify(t)),this.lastKey=null,JSON.parse(n))}redo(t){let n=this.future.pop();return n===void 0?null:(this.past.push(JSON.stringify(t)),this.lastKey=null,JSON.parse(n))}canUndo(){return this.past.length>0}canRedo(){return this.future.length>0}clear(){this.past=[],this.future=[],this.lastKey=null}};var al=class{constructor(t,n,o=()=>{}){this.lib=t;this.onChange=o;this.current=structuredClone(n)}lib;onChange;current;history=new il;spec(){return this.current}dispatch(t){let n=ud(this.current,t,this.lib);return n.ok&&(this.history.record(this.current),this.current=n.spec,this.onChange(this.current,"edit")),n}amend(t){let n=ud(this.current,t,this.lib);!n.ok||JSON.stringify(n.spec)===JSON.stringify(this.current)||(this.current=n.spec,this.onChange(this.current,"edit"))}look(t,n){let o=JSON.stringify(this.current);n(this.current),JSON.stringify(this.current)!==o&&(this.history.record(JSON.parse(o),t),this.onChange(this.current,"look"))}load(t,n=!1){n?this.history.clear():this.history.record(this.current),this.current=structuredClone(t),this.onChange(this.current,"load")}undo(){let t=this.history.undo(this.current);t&&(this.current=t,this.onChange(this.current,"undo"))}redo(){let t=this.history.redo(this.current);t&&(this.current=t,this.onChange(this.current,"redo"))}canUndo(){return this.history.canUndo()}canRedo(){return this.history.canRedo()}};var Gv=["index","forum","topic","profile","members"],ll=class extends Error{},Pt=()=>{throw new ll},_t=e=>e&&typeof e=="object"&&!Array.isArray(e)?e:Pt(),Tt=(e,t,n)=>typeof e=="number"&&Number.isInteger(e)&&e>=t&&e<=n?e:Pt(),Ld=e=>typeof e=="number"&&Number.isFinite(e)?e:Pt(),Ed=e=>typeof e=="boolean"?e:Pt(),Jt=(e,t,n)=>typeof e=="string"&&e.length<=t&&(!n||n.test(e))?e:Pt(),vn=(e,t)=>t.includes(e)?e:Pt();function Ad(e){let t=_t(e);return{section:vn(t.section,Je),slot:Jt(t.slot,40,/^[\w-]+$/)}}function Bo(e){let t=_t(e),n=Jt(t.id,200);return!Di.test(n)&&!Is.test(n)&&!En.test(n)&&!Ce(n)&&Pt(),{...Ad(t),id:n}}function Zv(e){let t=_t(e);return t.piece!==void 0?{piece:Bo(t.piece)}:{address:Jt(t.address,200,Ol)}}var cl=Math.max(oo,Ht);function c0(e){let t=_t(e),n={c:Tt(t.c,1,cl),w:Tt(t.w,1,cl),r:Tt(t.r,1,Ge),h:Tt(t.h,1,Ge)};return t.x!==void 0&&(n.x=vn(t.x,Sn)),t.y!==void 0&&(n.y=vn(t.y,Sn)),n}function d0(e){let t=Jt(e,200);return!Di.test(t)&&!Is.test(t)&&!En.test(t)&&!Ce(t)&&Pt(),t}function p0(e){let t=_t(e);return(!Array.isArray(t.cells)||t.cells.length>Dt)&&Pt(),{rows:Tt(t.rows,1,Ge),cells:t.cells.map(n=>({id:d0(_t(n).id),cell:c0(_t(n).cell)}))}}function $d(e){let t=_t(e);return t.kind==="insert"?{kind:"insert",slot:Ad(t.slot),index:Tt(t.index,0,Dt)}:t.kind==="cell"?{kind:"cell",slot:Ad(t.slot),cell:c0(t.cell),...t.fine!==void 0?{fine:p0(t.fine)}:{}}:Pt()}function Xv(e){let t=_t(e);if(t.t==="addBox")return{t:"addBox",region:vn(t.region,mn),index:Tt(t.index,0,vr.length+8)};let n=typeof t.container=="string"&&Cl(t.container)?t.container:Pt();switch(t.t){case"removeBox":return Sl.test(n)?{t:"removeBox",container:n}:Pt();case"region":return{t:"region",container:n,region:vn(t.region,mn),index:Tt(t.index,0,vr.length+8)};case"size":{if(t.size===null)return{t:"size",container:n,size:null};let o=_t(t.size),s={};return o.width!==void 0&&(s.width=o.width==="full"?"full":{px:Tt(_t(o.width).px,200,2e3)}),o.align!==void 0&&(s.align=vn(o.align,["start","center","end"])),o.minHeight!==void 0&&(s.minHeight=Tt(o.minHeight,0,800)),{t:"size",container:n,size:s}}}return Pt()}function Kv(e){let t=_t(e),n={a:Jt(t.a,200,Ol),tag:Jt(t.tag,20,/^[a-z][a-z0-9-]*$/)};if(t.text!==void 0&&(n.text=Jt(t.text,200)),t.fg!==void 0&&(n.fg=Jt(t.fg,80)),t.bg!==void 0&&((!Array.isArray(t.bg)||t.bg.length>40)&&Pt(),n.bg=t.bg.map(o=>Jt(o,200))),t.theme!==void 0&&(n.theme=vn(t.theme,["light","dark"])),t.now!==void 0){let o=_t(t.now);Object.keys(o).length>30&&Pt(),n.now=Object.fromEntries(Object.entries(o).map(([s,r])=>[Jt(s,30,/^\w+$/),typeof r=="number"?Ld(r):Jt(r,80)]))}return n}function u0(e){try{let t=_t(e),n=Tt(t.gen,0,Number.MAX_SAFE_INTEGER);switch(t.t){case"ready":return{t:"ready",gen:n};case"drop":return{t:"drop",gen:n,piece:Bo(t.piece),target:$d(t.target)};case"add":return{t:"add",gen:n,target:t.target===null?null:$d(t.target)};case"dropEl":return{t:"dropEl",gen:n,el:Jt(t.el,200,Hi),target:$d(t.target)};case"hideEl":return{t:"hideEl",gen:n,el:Jt(t.el,200,Hi)};case"page":return{t:"page",gen:n,edit:Xv(t.edit)};case"resize":return{t:"resize",gen:n,piece:Bo(t.piece),c:Tt(t.c,1,cl),r:Tt(t.r,1,Ge),w:Tt(t.w,1,cl),h:Tt(t.h,1,Ge),...t.fine!==void 0?{fine:p0(t.fine)}:{}};case"remove":return{t:"remove",gen:n,piece:Bo(t.piece)};case"copy":return{t:"copy",gen:n,piece:Bo(t.piece)};case"layer":return{t:"layer",gen:n,piece:Bo(t.piece),to:vn(t.to,["front","back","forward","backward"])};case"select":{let o=t.ref===null?null:Zv(t.ref);if(!Array.isArray(t.chain)||t.chain.length>13||o&&!t.chain.length||!o&&t.chain.length)return Pt();let s={t:"select",gen:n,ref:o,chain:t.chain.map(Kv)};return t.piece!==void 0&&t.piece!==null&&(s.piece=Bo(t.piece)),t.open===!0&&(s.open=!0),s}case"scroll":{let o=_t(t.anchor);return{t:"scroll",gen:n,anchor:{value:o.value===null?null:Jt(o.value,200),offset:Ld(o.offset),top:Ld(o.top)}}}case"key":return{t:"key",gen:n,key:Jt(t.key,20),ctrl:Ed(t.ctrl),meta:Ed(t.meta),shift:Ed(t.shift)};case"found":return{t:"found",gen:n,count:Tt(t.count,0,1e6)};case"lost":return{t:"lost",gen:n,piece:Bo(t.piece)};case"go":return{t:"go",gen:n,page:vn(t.page,Gv)};case"colWidth":return{t:"colWidth",gen:n,section:vn(t.section,Je),zone:vn(t.zone,["c1","c2","c3"]),cols:Tt(t.cols,1,48)};case"fit":{let o=Array.isArray(t.sizes)&&t.sizes.length<=Ts?t.sizes:Pt();return{t:"fit",gen:n,section:vn(t.section,Je),sizes:o.map(s=>({id:d0(_t(s).id),h:Tt(_t(s).h,1,Cr)}))}}default:return null}}catch(t){if(t instanceof ll)return null;throw t}}var qv=4e3,dl=class{constructor(t,n,o,s=()=>{}){this.onMessage=o;this.onShow=s;let r=n.cloneNode(!1);r.id=`${n.id}-b`,n.after(r),this.frames=[n,r],t.style.position="relative";for(let i of this.frames)Object.assign(i.style,{position:"absolute",top:"0",left:"0"});this.hide(r),addEventListener("message",i=>this.receive(i))}onMessage;onShow;frames;front=0;shown=-1;pending=-1;timer;all(){return[...this.frames]}shownFrame(){return this.frames[this.front]}get gen(){return this.shown}show(t,n){this.pending=n;let o=this.frames[1-this.front];o.srcdoc=t,clearTimeout(this.timer),this.timer=setTimeout(()=>this.swap(n),qv)}toFrame(t,n){let o=this.shownFrame(),s=o.getBoundingClientRect(),r=o.offsetWidth?s.width/o.offsetWidth:1;return{x:(t-s.left)/r,y:(n-s.top)/r}}post(t){this.shown<0||this.shownFrame().contentWindow?.postMessage({...t,gen:this.shown},"*")}hide(t){t.style.visibility="hidden",t.style.pointerEvents="none",t.setAttribute("aria-hidden","true"),t.tabIndex=-1}swap(t){if(t!==this.pending)return;clearTimeout(this.timer);let n=this.frames[this.front];this.front=1-this.front;let o=this.frames[this.front];this.shown=t,this.pending=-1,o.style.visibility="",o.style.pointerEvents="",o.removeAttribute("aria-hidden"),o.removeAttribute("tabindex"),this.hide(n),this.onShow()}receive(t){let n=this.frames.findIndex(s=>s.contentWindow===t.source);if(n<0)return;let o=u0(t.data);if(o){if(o.t==="ready"){n!==this.front&&o.gen===this.pending&&this.swap(o.gen);return}n===this.front&&o.gen===this.shown&&this.onMessage(o)}}};var Yv={index:["header","navigation","index","boardStats"],forum:["header","navigation","topicList"],topic:["header","navigation","postRow"],profile:["header","navigation","profile"],members:["header","navigation","memberList"]},Jv={link:"Your own link",fact:"Your own fact",text:"Your own words"},Ot=(e,t={},...n)=>{let o=document.createElement(e);for(let[s,r]of Object.entries(t))o.setAttribute(s,r);return o.append(...n),o},pl=class{constructor(t,n,o){this.button=t;this.box=n;this.host=o;t.addEventListener("click",()=>this.toggle(!this.open))}button;box;host;note=null;noteTimer;open=!1;form=null;made=new Map;stampFamily="";toggle(t){this.open=t,this.draw()}draw(){let{button:t,box:n}=this;if(n.hidden=!this.open,t.setAttribute("aria-pressed",String(this.open)),t.textContent=this.open?"Close pieces":"Add pieces",!this.open)return;n.replaceChildren();let o=Ot("button",{type:"button",class:"pv-btn tune-small pv-drawer-close","aria-label":"Close the pieces drawer"},"Close");if(o.addEventListener("click",()=>{this.toggle(!1),t.focus()}),n.append(o),this.host.phone()){n.append(Ot("p",{class:"small pv-drawer-note"},"Switch to Desktop or Tablet to add pieces. Phones get the look settings."));return}this.note=Ot("p",{class:"small pv-drawer-note",role:"status"},"Drag a piece onto the page. A pink bar or box shows where it lands. Let go anywhere else to stop."),n.append(this.note);let s=this.host.spec(),r=this.host.lib(),i=new Set(Yv[this.host.page()]),a=[];for(let[l,c]of Gt(s,r)){let p=c.filter(k=>i.has(k.section));if(!p.length)continue;let d=p[0].section,u=Ot("div",{class:"pv-drawer-group"},Ot("h3",{},this.host.componentName(l,d)));for(let k of p)for(let C of $n(k.arrangement)){let A=this.chip(`\u21A9 ${ut(C)}`,"pv-chip pv-chip-back"),L={section:k.section,slot:k.slot,id:C.id};this.drag(A,()=>({entry:null,kind:pt(C.entry),own:je(C.entry),piece:L})),u.append(A)}let h=new Set(Ns(c).filter(k=>je(k.entry)).map(k=>pt(k.entry))),f=[...new Set(p.flatMap(k=>k.def.kinds))],m=k=>en[k]??k,g=k=>p.some(C=>r.scope?.[C.def.blocks[k]??""]?.copyable!==!1),w=f.filter(k=>!xn.includes(k));for(let k of[...w.filter(C=>!h.has(C)),...w.filter(C=>h.has(C)&&g(C))]){let C=this.chip(h.has(k)?`${m(k)} (another)`:m(k),"pv-chip");C.dataset.kind=k;let A=p.map(L=>L.def.blocks[k]).find(L=>L);this.drag(C,()=>({entry:k,kind:k,own:!0,...A?{block:A}:{}})),u.append(C)}let y=p[0].def.template,b=new Map;for(let[,k]of Gt(s,r))for(let C of k)for(let A of C.arrangement.pieces){let L=pt(A.entry),V=bp[L]??gn(C.def,A),U=V?r.scope?.[V]:void 0;!V||!U||!je(A.entry)||f.includes(L)||b.has(L)||!U.copyable||!U.fits.includes(y)||b.set(L,V)}for(let[k,C]of b){let A=this.chip(m(k),"pv-chip");A.dataset.kind=k,A.dataset.block=C,this.drag(A,()=>({entry:k,kind:k,own:!0,block:C})),u.append(A)}for(let[k,C]of Object.entries(Sr)){let A=r.scope?.[C];if(!A||f.includes(k)||!A.fits.includes(y))continue;let L=this.chip(m(k),"pv-chip pv-chip-shape");L.dataset.kind=k,L.dataset.block=C,this.drag(L,()=>({entry:k,kind:k,own:!0,block:C})),u.append(L)}let v=Object.entries(Go).filter(([k,C])=>!f.includes(k)&&r.scope?.[C]?.fits?.includes(y));if(v.length){let k=Ot("select",{class:"pv-stamp-family","aria-label":"Ornament style for new stamps"});for(let[C,A]of[["","Ornaments: the skin's own"],...yo.map(L=>[L,`Ornaments: ${Li[L]}`])]){let L=Ot("option",{value:C},A);C===this.stampFamily&&(L.selected=!0),k.append(L)}k.addEventListener("change",()=>this.stampFamily=k.value),u.append(k);for(let[C,A]of v){let L=this.chip(m(C),"pv-chip pv-chip-shape pv-chip-stamp");L.dataset.kind=C,L.dataset.block=A,this.drag(L,()=>({entry:C,kind:C,own:!0,block:A,...this.stampFamily?{settings:{stamp:{family:this.stampFamily}}}:{}})),u.append(L)}}for(let k of xn){if(!f.includes(k))continue;let C=this.made.get(`${l}:${k}`);if(C){let L=this.chip(`${ut({entry:C})}`,"pv-chip pv-chip-own");this.drag(L,()=>({entry:C,kind:k,own:!1})),u.append(L)}let A=Ot("button",{type:"button",class:"pv-chip pv-chip-own","aria-expanded":String(this.form?.key===l&&this.form.kind===k)},`${Jv[k]}\u2026`);A.addEventListener("click",()=>{this.form=this.form?.key===l&&this.form.kind===k?null:{key:l,kind:k},this.draw()}),u.append(A),this.form?.key===l&&this.form.kind===k&&u.append(this.ownForm(l,k))}u.children.length>1&&a.push(u)}a.length||n.append(Ot("p",{class:"small"},"Every piece on this page is in place.")),n.append(...a)}tapped(t){let n=this.note;n&&(n.textContent=`To add "${t.textContent??""}", hold it and drag it onto the page. A pink bar or box shows where it lands.`,n.classList.add("pv-drawer-held"),n.scrollIntoView({block:"nearest"}),clearTimeout(this.noteTimer),this.noteTimer=setTimeout(()=>n.classList.remove("pv-drawer-held"),2500))}chip(t,n){return Ot("button",{type:"button",class:n},t)}ownForm(t,n){let o=Ot("form",{class:"pv-drawer-form"}),s=Ot("p",{class:"tune-note tune-slot-error",role:"alert"}),r=(a,l)=>{let c=Ot("input",l);return o.append(Ot("label",{class:"tune-row"},a,c)),c},i;if(n==="link"){let a=r("Words",{type:"text",maxlength:"40",name:"label",required:""}),l=r("Address",{type:"text",name:"href",placeholder:"https://\u2026 or index.php?\u2026",required:""});i=()=>kn(a.value.trim())?Ls(l.value.trim())?{kind:"link",label:a.value.trim(),href:l.value.trim()}:"Start the address with https://, /, index.php or ?, with no spaces or quotes.":"Type 1 to 40 characters, with no < or >."}else if(n==="fact"){let a=r("Words beside it",{type:"text",maxlength:"40",name:"label",required:""}),l=r("Custom field number",{type:"number",min:"1",step:"1",name:"field",required:""});i=()=>kn(a.value.trim())?Number.isInteger(Number(l.value))&&Number(l.value)>0?{kind:"fact",label:a.value.trim(),field:Number(l.value)}:"Type the field's number from your Admin CP.":"Type 1 to 40 characters, with no < or >."}else{let a=Ot("textarea",{name:"text",maxlength:String(Mi),rows:"3",required:""});o.append(Ot("label",{class:"tune-row"},"Your words",a)),i=()=>As(a.value.trim())?{kind:"text",text:a.value.trim()}:`Type up to ${Mi} characters, with no < or >.`}return o.append(Ot("button",{type:"submit",class:"pv-btn"},"Make the piece"),s),o.addEventListener("submit",a=>{a.preventDefault();let l=i();if(typeof l=="string")return void(s.textContent=l);this.made.set(`${t}:${n}`,l),this.form=null,this.draw()}),o}drag(t,n){t.style.touchAction="none",t.addEventListener("pointerdown",o=>{if(o.button!==0)return;let s=o.pointerId,r=o.clientX,i=o.clientY,a=null;try{t.setPointerCapture(s)}catch{}let l=this.host.stage(),c=l.shownFrame().parentElement,p=(w,y)=>{let b=c.getBoundingClientRect();return w<b.left||w>b.right||y<b.top||y>b.bottom?{x:-1e5,y:-1e5}:l.toFrame(w,y)},d=w=>{if(w.pointerId===s){if(!a){if(Math.hypot(w.clientX-r,w.clientY-i)<4)return;let y=n();this.host.arm(y.entry,y.block,y.settings),l.post({t:"armAdd",kind:y.kind,own:y.own,...y.block?{block:y.block}:{},...y.piece?{piece:y.piece}:{}}),a=Ot("div",{class:"pv-ghost"},t.textContent??""),document.body.append(a),this.box.classList.add("pv-drawer-away")}a.style.left=`${w.clientX}px`,a.style.top=`${w.clientY}px`,l.post({t:"pointer",phase:"move",...p(w.clientX,w.clientY)})}},u=w=>{if(t.removeEventListener("pointermove",d),t.removeEventListener("pointerup",h),t.removeEventListener("pointercancel",f),removeEventListener("keydown",m,!0),removeEventListener("blur",g),!a){w&&this.tapped(t);return}a.remove(),w?(l.post({t:"pointer",phase:"up",...p(w.clientX,w.clientY)}),this.box.classList.remove("pv-drawer-away"),this.toggle(!1)):(this.host.arm(null),l.post({t:"pointer",phase:"cancel",x:0,y:0}),this.box.classList.remove("pv-drawer-away"))},h=w=>w.pointerId===s&&u(w),f=w=>w.pointerId===s&&u(null),m=w=>{w.key==="Escape"&&a&&(w.preventDefault(),w.stopImmediatePropagation(),u(null))},g=()=>u(null);t.addEventListener("pointermove",d),t.addEventListener("pointerup",h),t.addEventListener("pointercancel",f),addEventListener("keydown",m,!0),addEventListener("blur",g)})}};async function xi(e,t={}){let n=await fetch(e,{credentials:"same-origin",...t,headers:{"content-type":"application/json",...t.headers??{}}}),o=await n.json().catch(()=>({}));if(!n.ok)throw new Error(o.error||"Something went wrong. Please try again.");return o}async function h0(){try{return!!(await xi("/api/me")).user}catch{return!1}}var m0=()=>xi("/api/skins"),f0=e=>xi(`/api/skins/${encodeURIComponent(e)}`),g0=(e,t,n)=>xi("/api/skins",{method:"POST",body:JSON.stringify({...n?{id:n}:{},name:e,spec:w0(t)})}),b0=e=>xi(`/api/skins/${encodeURIComponent(e)}`,{method:"DELETE"});function Md(e){return!!e.images.background?.startsWith("blob:")}function w0(e){if(!Md(e))return e;let t=structuredClone(e);return delete t.images.background,t}var Td="musewith-preview-draft";function v0(){try{let e=JSON.parse(localStorage.getItem(Td)??"null");return e&&typeof e.base=="string"&&e.spec&&typeof e.spec=="object"?e:null}catch{return null}}function y0(e){try{localStorage.setItem(Td,JSON.stringify({...e,spec:w0(e.spec)}))}catch{}}function ul(){try{localStorage.removeItem(Td)}catch{}}var fl=matchMedia(xd),Qv="/skin-builder/preview/pack/",Od=new Map;function Ho(e){return Od.has(e)||Od.set(e,fetch(`${Qv}${e}?v=d2381e062b5b`).then(t=>{if(!t.ok)throw new Error(`Could not load ${e}`);return t.json()})),Od.get(e)}var K={spec:"",page:"index",theme:"light",extra:null,viewer:"member",width:matchMedia("(max-width: 699px)").matches?"phone":"desktop",zoom:!1,scroll:null,selected:null,selectedRef:null},_d=new Map,bt,dr=[],e3=`data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><rect width="80" height="80" fill="#8a9bb0"/><circle cx="40" cy="31" r="15" fill="#dfe5ec"/><path d="M12 80c3-18 15-27 28-27s25 9 28 27z" fill="#dfe5ec"/></svg>')}`;function t3(e){let t={"m-2":"m-4","g-2":"g-4","acp-0":"acp-1","mcp-0":"mcp-1","group-2":"group-4"};return e=e.replace(/(<span\b[^>]*\bclass="[\w-]*username\b[^"]*"[^>]*>)\s*(<\/span>)/g,"$1Member Name$2"),e=e.replace(/(\bWelcome(?: back)?,?\s*<span\b[^>]*>)\s*(<\/span>)/g,"$1Member Name$2"),e=e.replaceAll("<!--mw:me-->",`<img src="${e3}" alt="">`),e=e.replace(/\bdata-mw-g="2"/g,'data-mw-g="4"'),e.replace(/\bclass=(["'])([^"']*)\1/g,(n,o,s)=>`class=${o}${s.split(/(\s+)/).map(r=>t[r]??r).join("")}${o}`)}var we=e=>document.getElementById(e);function yn(){let e=_d.get(K.spec);if(!e){let t=(dr.find(n=>n.id===K.spec)??dr[0]).spec;_d.set(K.spec,e=new al(bt,t,n3))}return e}var Pn=()=>yn().spec(),Pd="load";function n3(e,t){Pd=t,t!=="load"&&Nd(),Hd(),t!=="look"&&(t!=="edit"&&pr(),bl?.(),to())}function Id(e,t=[]){try{let n=i0(e,bt),o=[...new Set([...t,...n.notes])];return o.length&&It(o.join(" ")),n.spec}catch(n){return It(n instanceof Ss?n.message:"This skin couldn't be opened."),null}}var bo,T0={ornline:{w:12,h:3},orncenter:{w:3,h:4},ornmark:{w:2,h:3},orncorner:{w:4,h:6}},Do=null,O0=null,R0=()=>!1,hl=e=>`${e.section}/${e.slot}/${e.id}`;function o3(e){switch(e.t){case"scroll":K.scroll=e.anchor;return;case"select":if(!e.ref){if(!K.selected)return;pr(),bl?.();return}K.selected=c3(e.chain,e.piece?hl(e.piece):void 0),K.selectedRef=e.ref,P0?.();return;case"drop":{let t=K.selectedRef;t&&"piece"in t&&hl(t.piece)===hl(e.piece)&&(K.selectedRef={piece:{...e.target.slot,id:e.piece.id}}),eo({t:"drop",piece:e.piece,target:e.target})&&(zd={...e.target.slot,id:e.piece.id});return}case"add":Do&&e.target&&eo({t:"add",entry:Do.entry,...Do.block?{block:Do.block}:{},...Do.settings?{settings:Do.settings}:{},target:e.target}),Do=null;return;case"resize":eo({t:"resize",piece:e.piece,c:e.c,r:e.r,w:e.w,h:e.h,...e.fine?{fine:e.fine}:{}});return;case"remove":K.selected?.piece?.startsWith(hl(e.piece))&&pr(),eo({t:"remove",piece:e.piece});return;case"dropEl":eo({t:"dropEl",el:e.el,target:e.target});return;case"page":eo(e.edit);return;case"hideEl":pr(),eo({t:"hideEl",el:e.el});return;case"layer":eo({t:"layer",piece:e.piece,to:e.to});return;case"copy":eo({t:"copy",piece:e.piece});return;case"key":R0({key:e.key,ctrlKey:e.ctrl,metaKey:e.meta,shiftKey:e.shift});return;case"lost":It("That piece landed where it can't be seen. Press Undo to bring it back.");return;case"found":{if(!no)return;let t=e.count===0?no.pages.shift():void 0;t?(K.page=t,K.scroll=null,to()):no=null;return}case"colWidth":eo({t:"zone",section:e.section,op:{op:"width",zone:e.zone,cols:e.cols}});return;case"fit":(Pd==="edit"||Pd==="look")&&yn().amend({t:"fit",section:e.section,sizes:e.sizes});return;case"go":K.page=e.page,K.scroll=null,to();return}}function eo(e){no=null;let t=yn().dispatch(e);return t.ok?t.notes.length&&It(t.notes.join(". ")+"."):It(t.reason),t.ok}var zd=null,ze={id:"",spec:null,list:[],max:25,member:!1},It=e=>we("pv-save-status").textContent=e;function _0(e){let t=we("pv-status"),n=document.createElement("button");n.type="button",n.textContent="Refresh page",n.addEventListener("click",()=>location.reload()),t.replaceChildren(e+" ",n),t.classList.add("pv-problem")}function Hd(){let e=_d.get(K.spec);we("pv-undo").disabled=!e?.canUndo(),we("pv-redo").disabled=!e?.canRedo()}var x0;function Nd(){clearTimeout(x0),x0=setTimeout(()=>y0({base:K.spec,...ze.id?{savedId:ze.id}:{},name:we("pv-name").value,spec:Pn()}),400)}var Rd=()=>{};function gl(){if(we("pv-back").textContent=ze.id?"Back to saved":"Start over",we("pv-login").hidden=ze.member,we("pv-save-tools").hidden=!ze.member,!ze.member)return;we("pv-save").textContent=ze.id?"Save changes":"Save",we("pv-save-new").hidden=!ze.id,we("pv-delete").hidden=!ze.id;let e=we("pv-saved");e.replaceChildren(Object.assign(document.createElement("option"),{value:"",textContent:ze.list.length?`Your saved skins (${ze.list.length} of ${ze.max})`:"No saved skins yet"}),...ze.list.map(t=>Object.assign(document.createElement("option"),{value:t.id,textContent:t.name}))),e.value=ze.id,e.disabled=!ze.list.length}async function Fd(){let e=await m0();ze.list=e.skins,ze.max=e.max}async function k0(e,t){It("Opening\u2026");try{let n=await f0(e);It(`Opened ${n.name}.`);let o=Id(n.spec,n.notes);if(!o)return;ze.id=n.id,ze.spec=structuredClone(o),we("pv-name").value=n.name,history.replaceState(null,"",`?skin=${encodeURIComponent(n.id)}`),ul(),yn().load(o,!0)}catch(n){It(n.message)}gl(),t(),to()}async function S0(e){let t=we("pv-name"),n=t.value.trim()||Pn().board.name;t.value=n;let o=Pn();It("Saving\u2026");try{let s=await g0(n,o,e?void 0:ze.id||void 0);ze.id=s.id,ze.spec=structuredClone(o),history.replaceState(null,"",`?skin=${encodeURIComponent(s.id)}`),await Fd(),ul(),It(`Saved ${s.name}.${Md(o)?" The picture from this device stays here only. Paste its address from your board's File Manager to keep it.":""}`)}catch(s){It(s.message)}gl()}var no=null;function C0(){no&&bo.post({t:"find",hex:no.hex,kind:no.kind})}var P0;function pr(){K.selected=null,K.selectedRef=null}var I0=new Map;function z0(e){let[t,n,...o]=e.split("/"),s=o.join("/");return!t||!n||!s||!Je.includes(t)?null:{section:t,slot:n,id:s}}function s3(e){let t=z0(e);if(!t)return[];let n=Pn().parts[t.section],o=bt.parts[n.part]?.card;if(o&&_s(n.part)&&Wt.includes(t.slot)){let i=`${n.part}/${t.slot}`,a=Pn().layout?.canvases?.[i]??bt.canvases?.[i],l=a?.pieces.find(u=>u.id===t.id);if(!a||!l||typeof l.entry!="string")return[];let c=Fn(o,t.slot),p=new Set(Object.values(bt.parts[n.part].slots).filter(u=>u.template===c).flatMap(u=>u.kinds)),d=new Set(a.pieces.map(u=>u.id));return(Uo[l.entry]??[]).filter(u=>p.has(u)&&!d.has(u))}let s=bn(Pn(),bt).parts[n.part]?.slots[t.slot];if(!s)return[];let r=an(Pn(),t.section,s,t.slot).pieces.find(i=>i.id===t.id);return!r||typeof r.entry!="string"?[]:(Uo[r.entry]??[]).filter(i=>s.kinds.includes(i))}var N0={mini_profile:"Mini profile",post_row:"Post",profile:"Profile",forum_row:"Forum row",cat_head:"Category",topic_row:"Topic row",topic_list_head:"Topic list",board_stats:"Board stats",memberlist_row:"Member list entry",memberlist_head:"Member list",subf_head:"Subforums",redirect_row:"Link forum",crumbs:"Breadcrumb"},r3={a:"link",img:"picture",p:"words",ul:"list",ol:"list",li:"line in a list",button:"button",input:"box to type in",form:"form",nav:"menu",span:"words",strong:"bold words",b:"bold words",em:"words",i:"words",time:"date",table:"table",tr:"table row",td:"table cell",th:"table cell",label:"label",svg:"drawing",details:"drop-down",summary:"drop-down title",select:"menu",h1:"heading",h2:"heading",h3:"heading",h4:"heading",h5:"heading",h6:"heading"},i3=new Set(["span","p","em","i"]);function F0(e){let t=e.split("@")[0];if(t==="zones/wrapper")return"Page zone";if(t.includes("/")){let[s,r]=t.split("/");return r==="wrapper"?a3[s.split(".")[0]]??"Page":N0[r]??"Page"}let n=t.replace(/~\d+$/,""),o=I0.get(n)??bt.scope?.[n]?.kind;return o?en[o]??"Piece":"Piece"}var a3={header:"Header",navigation:"Menu"};function E0(e){let t=(e.text??"").replace(/\s+/g," ").trim(),n=t.length>28?`${t.slice(0,26)}\u2026`:t,o=!n&&i3.has(e.tag)?"shape":r3[e.tag]??"box";return`${F0(e.a)}: ${o}${n?` "${n}"`:""}`}function B0(e){let t=s=>"#"+s.map(r=>Math.max(0,Math.min(255,Math.round(r))).toString(16).padStart(2,"0")).join(""),n=/^color\(srgb ([\d.e-]+) ([\d.e-]+) ([\d.e-]+)(?: \/ ([\d.]+))?\)/.exec(e??"");if(n)return{hex:t([n[1],n[2],n[3]].map(s=>Number(s)*255)),alpha:n[4]===void 0?1:Number(n[4])};let o=/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?/.exec(e??"");return o?{hex:t([o[1],o[2],o[3]].map(Number)),alpha:o[4]===void 0?1:Number(o[4])}:null}var Bd=e=>{let t=B0(e);return t&&t.alpha>0?t.hex:""};function l3(e){if(!Array.isArray(e))return"";let t=e.map(o=>B0(String(o))).filter(o=>!!o&&o.alpha>0);if(!t.length)return"";let n=t[t.length-1].hex;for(let o=t.length-2;o>=0;o--)n=Wn(n,t[o].hex,Math.min(1,t[o].alpha));return n}function $0(e,t){let n=Bd(String(e.fg??"")),o=l3(e.bg);return n&&o&&(t==="light"||t==="dark")?{theme:t,color:n,behind:o}:void 0}function c3(e,t){let n=e[0],o=n.now??{},s=r=>typeof o[r]=="number"&&Number.isFinite(o[r])?o[r]:0;return{address:n.a,name:E0(n),parents:e.slice(1).map(r=>({address:r.a,name:E0(r),seen:$0(r,n.theme)})),seen:$0(n,n.theme),now:{size:s("size"),weight:s("weight"),spacing:s("spacing"),lineHeight:Math.round(s("lineHeight")*20)/20,padX:s("padX"),padY:s("padY"),radius:s("radius"),opacity:s("opacity"),color:Bd(String(o.color??"")),background:Bd(String(o.background??"")),width:s("width"),pic:o.pic===1,words:o.words!==0,guard:o.guard===1,framed:o.framed===1},phone:K.width==="phone",...t?{piece:t}:{}}}var L0=0,d3=0;function p3(e,t){for(let n of["header","navigation"])u3(e,t,n);cr(e,t,"postRow"),cr(e,t,"profile"),cr(e,t,"index"),cr(e,t,"topicList"),cr(e,t,"memberList"),cr(e,t,"boardStats")}function cr(e,t,n){let o=e.parts[n]?.part,s=o?bt.parts[o]:void 0;if(!o||!s?.card||!_s(o))return;let r=Dn(e.layout?.canvases,o);for(let i of Wt){let a=`${o}/${i}`,l=r.some(m=>So(m,i)),c=l?e.layout?.canvases?.[a]:bt.canvases?.[a];if(!c)continue;let p=Fn(s.card,i),d=Object.entries(s.slots).filter(([,m])=>m.template===p);for(let[m]of d)delete t[`${n}/${m}`];let u=c.pieces.filter(m=>!m.hidden),h=Object.fromEntries(u.map(m=>[m.id,Vt(m)]).filter(([,m])=>m!==0)),f=c.cols??(i==="mini"?nu:Ht);t[`${n}/${i}`]={component:jn(n,p),takes:[...new Set(d.flatMap(([,m])=>m.kinds).concat(p===s.card?s.openers??[]:[],u.filter(xe).map(m=>m.id)))],template:p,mode:"grid",axis:"row",part:o,cols:f,fine:!0,cells:u.map(m=>({id:m.id,cell:{c:m.frame.x+1,r:m.frame.y+1,w:m.frame.w,h:m.frame.h}})),sizes:Object.fromEntries(Object.keys(en).map(m=>[m,{w:Math.max(1,Math.min(f,T0[m]?.w??(m in Sr?6:12))),h:3}])),...Object.keys(h).length?{layers:h}:{},pieceBlocks:Object.fromEntries(u.flatMap(m=>{let g=typeof m.entry=="string"?m.entry:m.entry.kind,w=m.block??d.map(([,y])=>y.blocks[g]).find(Boolean);return w?[[m.id,w]]:[]})),canvas:{...l?{}:{pre:!0},panels:u.filter(xe).map(m=>m.id)}}}}function u3(e,t,n){let o=e.parts[n]?.part;if(!o||!Ti(n,o))return;let s=Yp(o),r=e.layout?.canvases?.[s]??bt.canvases?.[s],i=bt.parts[o];if(!r||!i)return;let a=Object.entries(i.slots).filter(([d,u])=>u.template==="wrapper"&&!/^box-/.test(d)&&!u.list);for(let[d]of a)delete t[`${n}/${d}`];let l=Object.entries(i.slots).filter(([,d])=>d.template==="wrapper"&&d.list),c=r.pieces.filter(d=>!d.hidden&&Fl(d,K.viewer)),p=Object.fromEntries(c.map(d=>[d.id,Vt(d)]).filter(([,d])=>d!==0));t[`${n}/main`]={component:jn(n,"wrapper"),takes:[...new Set([...a,...l].flatMap(([,d])=>d.kinds).concat(i.openers??[]))],template:"wrapper",mode:"grid",axis:"row",part:o,cols:r.cols??Ht,fine:!0,cells:c.map(d=>({id:d.id,cell:{c:d.frame.x+1,r:d.frame.y+1,w:d.frame.w,h:d.frame.h}})),sizes:Object.fromEntries(Object.keys(en).map(d=>[d,qo[d]?{w:qo[d].w,h:Math.max(1,Math.round(qo[d].w*Er/Ht/qo[d].ratio/8))}:T0[d]??{w:d in Sr?6:12,h:1}]).map(([d,u])=>[d,r.cols?{w:Math.max(1,Math.round(u.w*r.cols/Ht)),h:u.h}:u])),...Object.keys(p).length?{layers:p}:{},pieceBlocks:Object.fromEntries(c.flatMap(d=>{let u=typeof d.entry=="string"?d.entry:d.entry.kind,h=d.block??[...a,...l].map(([,f])=>f.blocks[u]).find(Boolean);return h?[[d.id,h]]:[]})),canvas:{...e.layout?.canvases?.[s]?{}:{pre:!0},panels:c.filter(xe).map(d=>d.id)}}}function h3(e,t,n=""){let o=zd;zd=null;let s={};for(let[,r]of Gt(e,bt))for(let{section:i,slot:a,def:l,arrangement:c}of r){let p={component:jn(i,l.template),takes:l.kinds,template:l.template,mode:c.grid?"grid":"flow",axis:l.axis,part:e.parts[i]?.part},d=Object.fromEntries(c.pieces.flatMap(h=>{let f=gn(l,h);return f?[[h.id,f]]:[]}));Object.keys(d).length&&(p.pieceBlocks=d),c.lined&&(p.lined=!0),c.grid?.fine&&(p.fine=!0);let u=c.grid||c.lined?c:_r(c,l);if(u.grid){p.cols=u.grid.cols;let h=u.pieces.filter(g=>!g.hidden);p.cells=h.map(g=>({id:g.id,cell:g.cell}));let f=Object.fromEntries(h.filter(g=>g.layer).map(g=>[g.id,g.layer]));Object.keys(f).length&&(p.layers=f);let m=l.grid?.place??l.layout?.cells??{};p.sizes=Object.fromEntries(Object.entries(m).map(([g,w])=>[g,{w:w.w,h:w.h}]))}s[`${i}/${a}`]=p}return p3(e,s),{gen:t,mode:K.width==="phone"||fl.matches?"pick":"edit",slots:s,scope:g3(),...bt.elements?{elements:m3(n)}:{},page:Ki(e,bt),nav:Jo(e,bt),names:{...Oi,...en},selected:K.selectedRef??(K.selected?{address:K.selected.address}:null),scroll:K.scroll,...o?{landed:o}:{}}}function m3(e){let t={};for(let n of e.matchAll(/data-mw-el="([^"]+)"/g)){let o=n[1].replace(/~\d{1,2}@/,"@"),s=bt.elements?.[o];s&&(t[o]=s)}return t}var f3=null;function g3(){return f3??=Object.fromEntries(Object.entries(bt.scope??{}).map(([e,t])=>[e,Ua(t)]))}var Dd={},bl=null;async function to(){let e=++L0,t=we("pv-status");t.textContent="Loading\u2026",t.classList.remove("pv-problem");try{let n=Pn();Hd();let[o,s,r]=await Promise.all([Ho("base.json"),Ho(`pages/${K.page}.json`),Ho("blocks.json")]),i=Object.values(n.parts).map(g=>g.part),a={};await Promise.all(i.map(async g=>a[g]=await Ho(`parts/${g}.json`)));for(let g of Object.values(a))for(let w of Object.values(g.manifest.slots??{}))for(let[y,b]of Object.entries(w.blocks))b&&I0.set(b,y);if(e!==L0)return;let l={};for(let g of Je){let w=a[n.parts[g].part];Object.assign(l,Jf(Ha(w.manifest,n.layout?.page),zs(n,g),y=>w.blocks[y]?.fields??r[y]?.fields))}Qf(n.tokens)||delete l.cover,JSON.stringify(l)!==JSON.stringify(Dd)&&(Dd=l,bl?.());let c=n.tokens.themes,p=!!c.light,d=!!c.dark;K.theme==="dark"&&!d&&(K.theme="light"),K.theme==="light"&&!p&&(K.theme="dark");for(let g of document.querySelectorAll("[data-theme-pick]")){let w=g.dataset.themePick;g.hidden=w==="dark"?!d:!p}let u=K.extra?n.tokens.themes.extra?.[K.extra-1]:void 0;K.extra&&!u&&(K.extra=null);let h=sg(n,{base:o,page:s,parts:a,blocks:r},K.page,{theme:u?u.base:K.theme,extra:u?K.extra:void 0,markPieces:!0,inspect:!0}).html,f=K.viewer==="member"?t3(h):h.replaceAll("<!--mw:me-->",""),m=++d3;bo.show(Yg(lg(ag(f).html),h3(n,m,f),'"use strict";(()=>{var xn=Object.defineProperty;var yn=(t,e,n)=>e in t?xn(t,e,{enumerable:!0,configurable:!0,writable:!0,value:n}):t[e]=n;var L=(t,e,n)=>yn(t,typeof e!="symbol"?e+"":e,n);var lt=["top","under","left","right","bottom"],ct=["header","navigation","crumbs"],dt=/^box:c([1-9]\\d?)$/;var te=t=>dt.test(t),De=t=>ct.includes(t)||te(t);var ut={top:"the top",under:"under the ad",left:"the left side",right:"the right side",bottom:"the bottom"},wn={header:"The header",navigation:"The menu",crumbs:"The breadcrumb"},ge=t=>te(t)?"Your box":wn[t];function pt(t,e){return te(t)?[...lt]:t==="header"?["top","under","left","right"]:t==="crumbs"?["top","under"]:e==="side"?["left","right"]:["top","under","bottom"]}var Be=["header","navigation","index","postRow","profile","topicList","memberList","boardStats"];var Sn={newTopic:{label:"New Topic",macros:["A_POST"],size:"large"},reply:{label:"Add Reply",macros:["A_REPLY"],size:"large"},poll:{label:"New Poll",macros:["A_POLL"],size:"large"},closed:{label:"Closed",macros:["A_LOCKED_B","A_POLLONLY_B"],size:"large"},fastReply:{label:"Fast Reply",macros:["T_QREPLY"],size:"large"},topicOptions:{label:"Topic Options",macros:["T_OPTS"],size:"large"},addEvent:{label:"Add Event",macros:["CAL_NEWEVENT"],size:"large"},quote:{label:"Quote",macros:["P_QUOTE"],size:"small"},edit:{label:"Edit",macros:["P_EDIT"],size:"small"},delete:{label:"Delete",macros:["P_DELETE"],size:"small"},report:{label:"Report",macros:["P_REPORT"],size:"small"},pm:{label:"PM",macros:["P_MSG"],size:"small"},email:{label:"Email",macros:["P_EMAIL"],size:"small"},website:{label:"Website",macros:["P_WEBSITE"],size:"small"},card:{label:"Card",macros:["ADDRESS_CARD"],size:"small"}},Eo=Object.keys(Sn);var Ge=24;var ne=400,B=8;var U=48,z=B;var be=1280;var ft=/^[\\w.-]+(~\\d{1,2})?(\\/[\\w-]+)?@\\d+(\\.\\d+)*$/;var mt=["plate","namepanel","blocks","head","foot","id"];var ht=4,gt=6,xe=["boardname","tagline","text","link","fact","quicklinks","staff","myname"];var de=U;var bt=["top","c1","c2","c3","bottom","mini"];var We=8;var ze=t=>bt.includes(t);var kn=5,vn="html[data-mw-edge],html[data-mw-edge] *{cursor:col-resize!important}";function An(t){let e=[];for(let n of t.querySelectorAll("[data-mw-canvas]")){let o=/^(\\w+)\\/(c[123])$/.exec(n.getAttribute("data-mw-canvas")??"");if(!o)continue;let r=n.closest("[data-mw-zone-box]")??n;e.push({box:r,zone:o[2],section:o[1],r:r.getBoundingClientRect()})}e.sort((n,o)=>n.r.left-o.r.left);for(let n=1;n<e.length;n++)if(e[n].r.left<e[n-1].r.right-2)return[];return e}function xt(t,e,n){for(let o of t.querySelectorAll("[data-mw-card], [data-mw-canvas-pre][data-mw-canvas$=\'/c1\']")){let r=o.hasAttribute("data-mw-card")?o:o.parentElement;if(!r)continue;let i=An(r);if(i.length<2)continue;let s=i[0].r.left,l=i[i.length-1].r.right-s;for(let a=0;a<i.length-1;a++){let d=i[a],m=i[a+1],h=(d.r.right+m.r.left)/2,g=Math.max(d.r.top,m.r.top),f=Math.max(d.r.bottom,m.r.bottom);if(Math.abs(e-h)<=kn&&n>=g&&n<=f&&l>0)return{left:d,right:m,first:d.r.left,total:l,cols:Math.round((d.r.right-s)/l*de)-Math.round((d.r.left-s)/l*de)}}}return null}function yt(t,e,n){let o=t.defaultView,r=t.createElement("style");r.textContent=vn,t.head.append(r);let i=null,s=!1;o.addEventListener("pointermove",a=>{if(i){let m=i.total/de,h=Math.round((a.clientX-i.left.r.left)/m);i.now=Math.max(We,Math.min(i.span-We,h)),i.line.style.left=`${i.left.r.left+i.now*m-1}px`,a.preventDefault();return}(e()&&a.buttons===0?xt(t,a.clientX,a.clientY):null)?t.documentElement.setAttribute("data-mw-edge",""):t.documentElement.removeAttribute("data-mw-edge")},!0),o.addEventListener("pointerdown",a=>{if(a.button!==0||!e())return;let d=xt(t,a.clientX,a.clientY);if(!d)return;a.preventDefault(),a.stopImmediatePropagation();let m=d.total/de,h=Math.round((d.right.r.right-d.left.r.left)/m),g=t.createElement("mw-edge"),f=Math.min(d.left.r.top,d.right.r.top),y=Math.max(d.left.r.bottom,d.right.r.bottom);g.setAttribute("style",`position:fixed;z-index:2147483646;width:2px;background:#ff2e88;pointer-events:none;top:${f}px;height:${y-f}px;left:${d.left.r.right-1}px`),t.body.append(g),i={...d,span:h,line:g,now:d.cols},a.target?.setPointerCapture?.(a.pointerId)},!0);let l=(a,d)=>{if(!i)return;let m=i;i=null,m.line.remove(),t.documentElement.removeAttribute("data-mw-edge"),a.preventDefault(),a.stopImmediatePropagation(),s=!0,setTimeout(()=>s=!1,0),d&&m.now!==m.cols&&n({t:"colWidth",section:m.left.section,zone:m.left.zone,cols:m.now})};o.addEventListener("pointerup",a=>l(a,!0),!0),o.addEventListener("pointercancel",a=>l(a,!1),!0),o.addEventListener("click",a=>{s&&(s=!1,a.preventDefault(),a.stopImmediatePropagation())},!0)}var Fe="[data-mw-el],[data-mw-piece]";function F(t){let e=t&&/^(\\w+)\\/([\\w-]+)\\/(el:[\\w.\\/~@-]+|[\\w-]+(?:~\\d{1,2})?)$/.exec(t);return e?{section:e[1],slot:e[2],id:e[3]}:null}var Rn=t=>`${t.section}/${t.slot}/${t.id}`;function He(t){return(t&&t.nodeType===1?t:t?.parentElement??null)?.closest?.(Fe)??null}function Z(t){let e=F(t.getAttribute("data-mw-piece"));return e?{piece:e}:{address:t.getAttribute("data-mw-el")}}function oe(t,e){let[n,o]="piece"in e?["data-mw-piece",Rn(e.piece)]:["data-mw-el",e.address];return[...t.querySelectorAll(`[${n}]`)].filter(r=>r.getAttribute(n)===o&&!("address"in e&&r.hasAttribute("data-mw-piece")))}function D(t){let e=t.getBoundingClientRect();if(e.width>0||e.height>0)return{left:e.left,top:e.top,right:e.right,bottom:e.bottom};let n=null;for(let o of t.children){let r=D(o);r&&(n=n?{left:Math.min(n.left,r.left),top:Math.min(n.top,r.top),right:Math.max(n.right,r.right),bottom:Math.max(n.bottom,r.bottom)}:r)}return n}function ue(t,e){return e.find(n=>{let o=D(n);return o&&o.bottom>0&&o.top<t.innerHeight})??e[0]??null}function q(t){return t.parentElement?.closest(Fe)??null}var ye=t=>t.hasAttribute("data-mw-lock");function wt(t,e){let n=t.defaultView,o=i=>{let s=oe(t,i),l=e();if(l){let a=s.find(d=>d===l||d.contains(l)||l.contains(d));if(a)return a}return ue(n,s)},r=i=>{let s=i??t.body;return s?[...s.querySelectorAll(Fe)].filter(l=>q(l)===i&&D(l)).map(Z):[]};return{parent:i=>{let s=o(i),l=s&&q(s);return l?Z(l):null},children:i=>r(i?o(i):null),exists:i=>{let s=o(i);return!!s&&!!D(s)},locked:i=>{let s=o(i);return!s||ye(s)}}}var St=10;function Q(t){let e=t?.getAttribute("data-mw-container");return e&&De(e)?e:null}function Et(t){let e=t.getElementById("innerwrapper"),n=e&&D(e);if(!n)return null;let o=l=>t.querySelector(`mw-mark[data-k="${l}"]`)?.getBoundingClientRect().top,r=o("ad")??n.top,i=o("adend")??r,s=t.defaultView;return{board:n,ad:r,adEnd:i,view:{w:s.innerWidth,h:s.innerHeight}}}function Cn(t,e,n){let o=t.board;return e<o.left?"left":e>o.right?"right":n>o.bottom?"bottom":n<t.ad?"top":n<o.top?"under":null}function Tn(t,e){let n=t.board;switch(e){case"top":return{left:n.left,right:n.right,top:Math.max(0,t.ad-40),bottom:t.ad};case"under":return{left:n.left,right:n.right,top:t.adEnd,bottom:Math.max(t.adEnd+4,n.top)};case"bottom":return{left:n.left,right:n.right,top:n.bottom,bottom:n.bottom+40};case"left":return{left:Math.max(0,n.left-160),right:n.left,top:n.top,bottom:n.bottom};case"right":return{left:n.right,right:Math.min(t.view.w,n.right+160),top:n.top,bottom:n.bottom}}}var Xe=(t,e)=>t.querySelector(`[data-mw-container="${e}"]`);function At(t,e,n,o){if(!Et(t))return null;let r=Object.keys(n.regions).find(i=>n.regions[i].includes(e));return{kind:"page",track:(i,s)=>{let l=Et(t),a=l&&Cn(l,i,s);if(!l||!a)return{fb:{target:null,spots:[]},edit:null};let d=Tn(l,a);if(!pt(e,o).includes(a))return{fb:{target:null,spots:[],refused:{...d,reason:`${ge(e)} can\'t go in ${ut[a]}`}},edit:null};let m=n.regions[a].filter(k=>k!==e).map(k=>({o:k,b:Xe(t,k)&&D(Xe(t,k))})),h=m.filter(k=>!!k.b),g=h.filter(k=>(k.b.top+k.b.bottom)/2<s).length,f=h[g]?.b,y=h[h.length-1]?.b,w=f?f.top:y?y.bottom:(d.top+d.bottom)/2,v=f??y??d,T={left:v.left,right:v.right,top:w-2,bottom:w+2},R=r===a&&h.length===m.length&&g===n.regions[a].indexOf(e);return{fb:{target:null,spots:[],bar:T},edit:R?null:{t:"region",container:e,region:a,index:g}}}}}function _n(t,e,n,o,r){let i=a=>Math.round(a/St)*St,s={...r??{}};if(t==="s")return s.minHeight=Math.max(0,Math.min(800,i(o-e.top))),s.minHeight||delete s.minHeight,s;let l=t==="e"?n-e.left:e.right-n;return s.width={px:Math.max(200,Math.min(2e3,i(l)))},s}function Rt(t,e,n,o){let r=Xe(t,e),i=r&&D(r);if(!i)return null;let s=o.sizes?.[e];return{kind:"page",track:(l,a)=>{let d=_n(n,i,l,a,s),m=n==="s"?{...i,bottom:i.top+Math.max(d.minHeight??0,4)}:n==="e"?{...i,right:i.left+d.width.px}:{...i,left:i.right-d.width.px},h=n==="s"?`${d.minHeight??0} px tall`:`${d.width.px} px wide`;return{fb:{target:null,spots:[],box:m,label:h},edit:{t:"size",container:e,size:d}}}}}function Ct(t,e,n){let o={...t.sizes?.[e]??{}};return n==="full"?o.width==="full"?delete o.width:o.width="full":o.align===n?delete o.align:o.align=n,{t:"size",container:e,size:Object.keys(o).length?o:null}}var Tt=/^[a-z][a-z0-9-]{0,31}$/,we=/^c\\d+$/;var _t=/^([a-z][a-z0-9-]{0,31})~([2-9]|1[0-9])$/;var Lt=/^[\\w.-]+(?:\\/[\\w-]+)?(?:~\\d{1,2})?@\\d{1,3}(?:\\.\\d{1,3}){0,15}$/,Pt=t=>t.startsWith("el:")&&Lt.test(t.slice(3));var Ot=t=>t==="post_row"||t==="mini_profile"?["post_row","mini_profile"]:[t];var Ee=class extends Error{},ie=()=>{throw new Ee},Me=t=>t&&typeof t=="object"&&!Array.isArray(t)?t:ie();var $t=t=>typeof t=="number"&&Number.isFinite(t)?t:ie(),On=t=>typeof t=="boolean"?t:ie(),re=(t,e,n)=>typeof t=="string"&&t.length<=e&&(!n||n.test(t))?t:ie(),Se=(t,e)=>e.includes(t)?t:ie();function $n(t){let e=Me(t);return{section:Se(e.section,Be),slot:re(e.slot,40,/^[\\w-]+$/)}}function It(t){let e=Me(t),n=re(e.id,200);return!Tt.test(n)&&!we.test(n)&&!_t.test(n)&&!Pt(n)&&ie(),{...$n(e),id:n}}function In(t){let e=Me(t);return e.piece!==void 0?{piece:It(e.piece)}:{address:re(e.address,200,ft)}}var xr=Math.max(Ge,U);function Nt(t,e){try{let n=Me(t);if(n.gen!==e)return null;switch(n.t){case"armAdd":{let o={t:"armAdd",gen:e,kind:re(n.kind,40,/^[\\w-]+$/),own:On(n.own)};return n.piece!==void 0&&(o.piece=It(n.piece)),n.block!==void 0&&(o.block=re(n.block,64,/^[\\w-]+$/)),o}case"pointer":return{t:"pointer",gen:e,phase:Se(n.phase,["move","up","cancel"]),x:$t(n.x),y:$t(n.y)};case"find":return{t:"find",gen:e,hex:re(n.hex,7,/^#[0-9a-fA-F]{6}$/),kind:Se(n.kind,["text","fill","line"])};case"select":return{t:"select",gen:e,ref:n.ref===null?null:In(n.ref)};case"step":return{t:"step",gen:e,key:Se(n.key,["Escape"])};default:return null}}catch(n){if(n instanceof Ee)return null;throw n}}var Nn={wrapper:"details for the whole page",cat_head:"category details",subf_head:"subforum details",forum_row:"forum details",redirect_row:"redirect forum details",topic_list_head:"topic list details",topic_row:"topic details",post_row:"post details",mini_profile:"the poster\'s details",profile:"profile details",memberlist_head:"member list details",memberlist_row:"member details",board_stats:"board stats"},Dn=["wrapper","profile","memberlist_row","mini_profile","post_row"],W="Can\'t go here.";function Ke(t,e){if(t.fields&&!Dn.includes(e))return`${W} Profile fields only show in posts, profiles, the member list and the page frame.`;if(t.frame)return`${W} This piece only works in the page frame.`;let n=t.fits.find(r=>r!==e)??t.fits[0],o=n?Nn[n]:void 0;return o?`${W} This piece shows ${o}.`:`${W} This spot does not take this piece.`}var ke=12,se=24,Gt=48,Bn={w:4,h:1},Ye=(t,e)=>t.section===e.section&&t.slot===e.slot,ve=t=>(t.right-t.left)*(t.bottom-t.top),Wt=(t,e)=>t.left>=e.left-1&&t.right<=e.right+1&&t.top>=e.top-1&&t.bottom<=e.bottom+1;function Gn(t){let e={left:t.left-ke,top:t.top-ke,right:t.right+ke,bottom:t.bottom+ke};if(e.bottom-e.top<se){let n=(e.top+e.bottom)/2;e.top=n-se/2,e.bottom=n+se/2}if(e.right-e.left<se){let n=(e.left+e.right)/2;e.left=n-se/2,e.right=n+se/2}return e}var zt=(t,e,n)=>{let o=!!n?.piece&&Ye(n.piece,t.slot),r=Gn(o||!t.base?t.rect:t.base);return e.x>=r.left&&e.x<=r.right&&e.y>=r.top&&e.y<=r.bottom};function pe(t,e,n){let o=e.el;if(o){if(!t.template)return`${W} This spot does not take this piece.`;if(!o.fits.includes(t.template))return Ke({fits:o.fits},t.template);if(o.from&&!Ot(o.from).includes(t.template))return`${W} It stays with the rest of its template.`;let i=`${t.part}/${t.slot.slot}`;return o.inner?.includes(i)?`${W} That spot is inside it.`:o.stay&&!o.stay.includes(i)?`${W} The skin\'s script looks for it where it is.`:null}if(t.takes.includes(e.kind))return null;if(!e.block)return`${W} This spot does not take this piece.`;let r=n?.[e.block];return!r||!t.template?`${W} This spot does not take this piece.`:r.fits.includes(t.template)?null:Ke(r,t.template)}function Wn(t,e,n,o){return!(!zt(t,e,n)||pe(t,n,o)||n.self?.some(r=>Wt(t.rect,r)))}function Ft(t,e,n,o){let r=t.filter(i=>zt(i,e,n)&&!n.self?.some(s=>Wt(i.rect,s))).map(i=>({at:i,reason:pe(i,n,o)})).filter(i=>!!i.reason);return r.sort((i,s)=>s.at.depth-i.at.depth||ve(i.at.rect)-ve(s.at.rect)),r[0]??null}function Ht(t,e,n,o){let r=t.filter(a=>Wn(a,e,n,o));if(!r.length)return null;r.sort((a,d)=>d.depth-a.depth||ve(a.rect)-ve(d.rect));let i=a=>e.x>=a.left&&e.x<=a.right&&e.y>=a.top&&e.y<=a.bottom,s=r[0];if(s.empty){let a=s,d=h=>h.left>a.rect.left+2&&h.top<=a.rect.top+2&&h.bottom>a.rect.top,m=r.find(h=>!h.empty&&h.depth>=a.depth&&i(h.base??h.rect)&&d(h.base??h.rect));m&&(s=m)}if(!s.empty&&!i(s.base??s.rect)&&t.some(a=>a!==s&&a.depth>=s.depth&&i(a.rect)&&pe(a,n,o)))return null;let l=s.mode==="grid"||s.xs?Xn(s,e,n):Fn(s,e,n);return l.kind==="cell"&&s.fine&&(l.fine=s.fine),{target:l,at:s}}function zn(t,e,n){return n==="column"?(t.top+t.bottom)/2<e.y:e.y>t.bottom?!0:e.y<t.top?!1:(t.left+t.right)/2<e.x}function Fn(t,e,n){let o=n.piece&&Ye(n.piece,t.slot)?n.piece.id:void 0,r=t.pieces.filter(i=>i.id!==o&&zn(i.rect,e,t.axis)).length;return{kind:"insert",slot:t.slot,index:r}}function Dt(t,e){let n=0,o=1/0;return t.forEach(([r,i],s)=>{let l=e<r?r-e:e>i?e-i:0;l<o&&(o=l,n=s)}),n+1}function Bt(t,e){let n=0;return t.forEach(([o],r)=>{Math.abs(o-e)<Math.abs(t[n][0]-e)&&(n=r)}),n+1}var Hn=(t,e)=>t.c<e.c+e.w&&e.c<t.c+t.w&&t.r<e.r+e.h&&e.r<t.r+t.h;function Ve(t,e,n){return(t.cells??[]).filter(o=>o.id!==n&&Hn(o.cell,e)).map(o=>o.id)}function Xn(t,e,n){let o=t.xs??[[t.rect.left,t.rect.right]],r=t.ys??[[t.rect.top,t.rect.bottom]],i=o.length,s=r.length,l=!!n.piece&&Ye(n.piece,t.slot),a=l?n.piece.id:void 0,d=n.self?.[0]?n.self[0].bottom-n.self[0].top:40,m=!l&&!!n.piece&&!!n.self?.[0]&&n.piece.section===t.slot.section&&ze(n.piece.slot)&&ze(t.slot.slot),h=o[0]?o[0][1]-o[0][0]:0,g=m&&h>0?{w:Math.max(1,Math.ceil((n.self[0].right-n.self[0].left-1)/h)),h:1}:null,f=l&&n.size?n.size:g??t.sizes?.[n.kind]??Bn,y=t.fineRows&&!l?{w:f.w,h:Math.max(1,Math.round(d/B))}:f,w=Math.max(1,Math.min(i,y.w)),v=Math.max(1,Math.min(s,y.h)),T=(O,N)=>l&&n.grab?n.grab:[Math.floor((O-1)/2),Math.floor((N-1)/2)],R=Dt(o,e.x),k=Dt(r,e.y),A=l?n.corner:void 0,$=(O,N)=>A?{c:Math.max(1,Math.min(i-O+1,Bt(o,A.x))),w:O,r:Math.max(1,Math.min(s-N+1,Bt(r,A.y))),h:N}:{c:Math.max(1,Math.min(i-O+1,R-Math.min(T(O,N)[0],O-1))),w:O,r:Math.max(1,Math.min(s-N+1,k-Math.min(T(O,N)[1],N-1))),h:N},I=$(w,v);if(!l&&!Ve(t,{c:R,w:1,r:k,h:1}).length){for(;w>1&&Ve(t,I=$(w,v)).length;)w--;for(;!t.fineRows&&v>1&&Ve(t,I=$(w,v)).length;)v--;I=$(w,v)}return{kind:"cell",slot:t.slot,cell:I}}var Kn=4;function fe(t,e){let n=0,o=1/0;return t.forEach(([r,i],s)=>{let l=e<r?r-e:e>i?e-i:0;l<o&&(o=l,n=s)}),n+1}function me(t,e,n){let o=t[Math.min(t.length,n.c)-1],r=t[Math.min(t.length,n.c+n.w-1)-1],i=e[Math.min(e.length,n.r)-1],s=e[Math.min(e.length,n.r+n.h-1)-1];return{left:o[0],top:i[0],right:r[1],bottom:s[1]}}var Xt=(t,e)=>t.section===e.section&&t.slot===e.slot;function Vn(t,e,n,o,r,i){let s=t.filter(y=>y.empty&&!pe(y,o,r)).map(y=>({...y.rect,key:`${y.slot.section}/${y.slot.slot}`}));if(!n||!e){let y=i?Ft(t,i,o,r):null;return{target:null,spots:s,...y?{refused:{...y.at.rect,reason:y.reason}}:{}}}if(n.kind==="cell"){let y=e.xs??[[e.rect.left,e.rect.right]],w=e.ys??[[e.rect.top,e.rect.bottom]],v={target:n,spots:s,box:me(y,w,n.cell)},T=o.piece&&Xt(o.piece,e.slot)?o.piece.id:void 0,R=e.cells?.length?e.cells.filter(A=>A.id!==T).map(A=>me(y,w,A.cell)):e.pieces.filter(A=>A.id!==T).map(A=>A.rect),k=Yn(v.box,e.rect,R);k.length&&(v.guides=k);{let A=w[0][0],$=w[Math.max(0,w.length-1-(e.spare??2))][1];v.grid=y.map(([I,O])=>({left:I,right:O,top:A,bottom:Math.max($,A+24)}))}return v}let l=o.piece&&Xt(o.piece,e.slot)?o.piece.id:void 0,a=e.pieces.filter(y=>y.id!==l);if(!a.length)return{target:n,spots:s,box:e.rect};let d=3,m=a[n.index],h=a[n.index-1];if(e.axis==="column"){let y=m?m.rect.top-d:h.rect.bottom+d,w=(m??h).rect;return{target:n,spots:s,bar:{left:w.left,right:w.right,top:y-2,bottom:y+2}}}let g=(m??h).rect,f=m?g.left-d:g.right+d;return{target:n,spots:s,bar:{left:f-2,right:f+2,top:g.top,bottom:g.bottom}}}var je=2;function Yn(t,e,n){let o=[],r=d=>[d.left,(d.left+d.right)/2,d.right],i=d=>[d.top,(d.top+d.bottom)/2,d.bottom],s=new Set,l=d=>{let m=`${Math.round(d.left)},${Math.round(d.top)},${Math.round(d.right)},${Math.round(d.bottom)}`;s.has(m)||(s.add(m),o.push(d))};for(let d of n){for(let m of r(t))for(let h of r(d))Math.abs(m-h)<=je&&l({left:h-.5,right:h+.5,top:Math.min(t.top,d.top),bottom:Math.max(t.bottom,d.bottom)});for(let m of i(t))for(let h of i(d))Math.abs(m-h)<=je&&l({top:h-.5,bottom:h+.5,left:Math.min(t.left,d.left),right:Math.max(t.right,d.right)})}let a=(e.left+e.right)/2;return Math.abs((t.left+t.right)/2-a)<=je&&l({left:a-.5,right:a+.5,top:e.top,bottom:e.bottom}),o}function jn(t,e,n,o,r,i){let{c:s,r:l}=t,a=t.c+t.w-1,d=t.r+t.h-1;return e.includes("e")&&(a=Math.max(s,Math.min(r,n))),e.includes("w")&&(s=Math.min(a,Math.max(1,n))),e.includes("s")&&(d=Math.max(l,Math.min(i,o))),e.includes("n")&&(l=Math.min(d,Math.max(1,o))),{...t,c:s,r:l,w:a-s+1,h:d-l+1}}function Un(t,e,n,o,r){let i=t.c,s=t.c+t.w-1,l=t.r,a=t.r+t.h-1;return o&&s-i+1<o&&(e.includes("w")?i=Math.max(1,s-o+1):s=Math.min(n,i+o-1)),r&&(i=Math.min(i,r.c),l=Math.min(l,r.r),s=Math.max(s,r.c+r.w-1),a=Math.max(a,r.r+r.h-1)),{...t,c:i,r:l,w:s-i+1,h:a-l+1}}var Ae=class{constructor(e){L(this,"host",e);L(this,"state","idle");L(this,"pointer",-1);L(this,"from",{x:0,y:0});L(this,"grab",null);L(this,"scene",[]);L(this,"now",null);L(this,"pageEdit",null)}press(e,n,o,r,i=!1){return this.state!=="idle"?!1:(this.pointer=e,this.from={x:n,y:o},this.grab=r,this.state="pressed",i&&this.begin(n,o),!0)}move(e,n,o){if(!(this.state==="idle"||e!==this.pointer)){if(this.state==="pressed"){if(Math.hypot(n-this.from.x,o-this.from.y)<Kn)return;this.begin(n,o);return}this.track(n,o)}}release(e,n,o){if(this.state==="idle"||e!==this.pointer)return;let r=this.state==="dragging";r&&this.track(n,o);let i=this.now,s=this.grab,l=this.pageEdit;if(this.end(r&&s.kind==="move"&&!!i?.target),!(!r||!i)){if(s.kind==="page"){l&&this.host.send({t:"page",edit:l});return}if(s.kind==="resize"){let a=i.size;a&&(a.c!==s.cell.c||a.r!==s.cell.r||a.w!==s.cell.w||a.h!==s.cell.h)&&this.host.send({t:"resize",piece:s.piece,c:a.c,r:a.r,w:a.w,h:a.h,...s.fine?{fine:s.fine}:{}});return}i.target&&(s.kind==="move"?this.host.send(s.el||!s.piece?{t:"dropEl",el:s.el,target:i.target}:{t:"drop",piece:s.piece,target:i.target}):this.host.send({t:"add",target:i.target}))}}cancel(){this.state!=="idle"&&this.end()}rescan(){this.state==="dragging"&&(this.scene=this.host.scene())}listen(e){e.addEventListener("pointermove",n=>this.move(n.pointerId,n.clientX,n.clientY),!0),e.addEventListener("pointerup",n=>this.release(n.pointerId,n.clientX,n.clientY),!0),e.addEventListener("pointercancel",n=>{n.pointerId===this.pointer&&this.cancel()},!0),e.addEventListener("keydown",n=>{n.key==="Escape"&&this.state!=="idle"&&(n.preventDefault(),n.stopImmediatePropagation(),this.cancel())},!0),e.addEventListener("blur",()=>this.cancel()),e.addEventListener("scroll",()=>this.rescan(),!0)}lost(e){e===this.pointer&&this.cancel()}begin(e,n){this.state="dragging";let o=this.grab;o.kind==="move"&&o.node&&this.host.follow?.(o.node,e-this.from.x,n-this.from.y),this.scene=this.host.scene(),this.track(e,n)}track(e,n){let o=this.grab;if(o.kind==="page"){let r=o.track(e,n);this.now=r.fb,this.pageEdit=r.edit}else if(o.kind==="resize"){let r=Un(jn(o.cell,o.edge,fe(o.xs,e),fe(o.ys,n),o.xs.length,o.ys.length),o.edge,o.xs.length,o.least,o.hold);this.now={target:null,spots:[],box:me(o.xs,o.ys,r),size:r}}else{if(o.kind==="move"&&o.node){this.host.follow?.(o.node,e-this.from.x,n-this.from.y);let a=o.info.cells??o.info.self?.[0];a&&(o.info.corner={x:a.left+e-this.from.x,y:a.top+n-this.from.y})}let r=o.kind==="move"&&o.node?o.info.self?.[0]:void 0,i=r?{x:(r.left+r.right)/2+e-this.from.x,y:(r.top+r.bottom)/2+n-this.from.y}:{x:e,y:n},s=this.host.scope?.(),l=Ht(this.scene,i,o.info,s);this.now=Vn(this.scene,l?.at??null,l?.target??null,o.info,s,i)}this.host.draw(this.now)}end(e=!1){this.host.unfollow?.(e),this.state="idle",this.pointer=-1,this.grab=null,this.now=null,this.pageEdit=null,this.scene=[],this.host.draw(null)}};var Zn="@keyframes mwpvhl{0%,100%{outline-color:rgba(255,46,136,.95)}50%{outline-color:rgba(255,46,136,.25)}}[data-mw-found]{outline:3px solid #ff2e88!important;outline-offset:2px!important;animation:mwpvhl .7s ease-in-out 4}";function Kt(t,e,n){let o=t.defaultView;if(!t.querySelector("style[data-mw-find]")){let a=t.createElement("style");a.setAttribute("data-mw-find",""),a.textContent=Zn,t.head.appendChild(a)}for(let a of t.querySelectorAll("[data-mw-found]"))a.removeAttribute("data-mw-found");let r=parseInt(e.slice(1),16),i=`rgb(${r>>16&255}, ${r>>8&255}, ${r&255})`,s=[],l=t.body.getElementsByTagName("*");for(let a=0;a<l.length&&s.length<60;a++){let d=l[a],m=o.getComputedStyle(d);if(m.display==="none"||m.visibility==="hidden")continue;let h=d.getBoundingClientRect();if(h.width<2||h.height<2)continue;let g=!1;n==="text"?g=m.color===i&&[...d.childNodes].some(f=>f.nodeType===3&&!!f.textContent?.trim()):n==="line"?g=["Top","Right","Bottom","Left"].some(f=>parseFloat(m.getPropertyValue(`border-${f.toLowerCase()}-width`))>0&&m.getPropertyValue(`border-${f.toLowerCase()}-color`)===i):g=m.backgroundColor===i&&!s.some(f=>f.contains(d)),g&&s.push(d)}for(let a of s)a.setAttribute("data-mw-found","");return s[0]?.scrollIntoView({block:"center",behavior:"smooth"}),setTimeout(()=>s.forEach(a=>a.removeAttribute("data-mw-found")),3e3),s.length}function Vt(t,e=400){let n=t.ownerDocument,o=n.createTreeWalker(t,4),r=n.createRange(),i=0,s=0;for(let l=o.nextNode();l&&s<e;l=o.nextNode()){let a=l.textContent??"";for(let d of a.matchAll(/\\S+/g)){if(++s>e)break;r.setStart(l,d.index),r.setEnd(l,d.index+d[0].length);let m=0;for(let h of r.getClientRects())m+=h.width;i=Math.max(i,m)}}return i}function Yt(t,e,n){let o=[];for(let r of t.querySelectorAll(`[data-mw-piece^="${e}/"]`)){if(!n.includes(r.getAttribute("data-mw-kind")??""))continue;let i=r.getBoundingClientRect();if(!i.height)continue;let s=r.ownerDocument.createRange();s.selectNodeContents(r);let l=[...s.getClientRects()].reduce((h,g)=>g.height>0?Math.max(h,g.bottom):h,i.bottom),a=Math.ceil((l-i.top-ht)/z),d=/span\\s+(\\d+)/.exec(r.ownerDocument.defaultView.getComputedStyle(r).gridRowEnd),m=d?Number(d[1]):Math.round(i.height/z);a>m&&o.push({id:r.getAttribute("data-mw-piece").slice(e.length+1),h:a})}return o}function jt(t){let e=null,n=[],o={dx:0,dy:0},r,i=a=>n.push({el:a,style:a.getAttribute("style")}),s=()=>{for(let a of n.reverse())a.style===null?a.el.removeAttribute("style"):a.el.setAttribute("style",a.style);n=[],e=null},l=()=>{e&&e.style.setProperty("translate",`${o.dx}px ${o.dy}px`,"important")};return{follow(a,d,m){if(e!==a){clearTimeout(r),s(),e=a,i(a);let h=t.defaultView;for(let f=a.parentElement;f&&f!==t.body&&f!==t.documentElement;f=f.parentElement){let y=h.getComputedStyle(f);(y.overflow!=="visible"||y.overflowX!=="visible"||y.overflowY!=="visible"||y.contain.includes("paint"))&&(i(f),f.style.setProperty("overflow","visible","important"),f.style.setProperty("contain","none","important"))}let g=a.style;h.getComputedStyle(a).position==="static"&&g.setProperty("position","relative","important"),g.setProperty("z-index","2147483000","important"),g.setProperty("pointer-events","none","important"),g.setProperty("opacity","0.88","important"),g.setProperty("box-shadow","0 12px 32px rgba(0,0,0,.35)","important"),g.setProperty("cursor","grabbing","important"),g.setProperty("transition","none","important")}o={dx:d,dy:m},l()},end(a){clearTimeout(r),e&&(a?r=setTimeout(s,1500):s())},without(a){if(!e)return a();e.style.removeProperty("translate");try{return a()}finally{l()}}}}var Ut="This link works on your real board. The preview shows five sample pages: Index, Forum, Topic, Profile and Member list.";function qn(t){let e;try{e=new URL(t,"https://board.example/")}catch{return null}if(!(e.pathname.endsWith("index.php")||e.pathname.endsWith("/")))return null;let n=e.searchParams,o=n.get("act");return n.get("showforum")?"forum":n.get("showtopic")?"topic":n.get("showuser")?"profile":o==="Members"?"members":!o||o==="idx"?"index":null}function Zt(t,e,n){t.addEventListener("click",o=>{let r=o.target?.closest?.("a[href]");if(!r)return;let i=(r.getAttribute("href")??"").trim(),s=i.toLowerCase();if(!s||s.startsWith("#")||s.startsWith("javascript:"))return;o.preventDefault();let l=qn(i);l?e(l):n(Ut,o.clientY)},!0),t.addEventListener("submit",o=>{o.preventDefault(),n(Ut,o.target.getBoundingClientRect().bottom)},!0)}var Y="#c2185b",Qn=`\n:host{all:initial}\n*{box-sizing:border-box}\n#tools,#fb{position:fixed;inset:0;pointer-events:none}\nbutton{all:initial;position:fixed;display:none;align-items:center;justify-content:center;pointer-events:auto;touch-action:none;\n  min-width:24px;height:24px;padding:0 6px;border-radius:6px;background:${Y};color:#fff;font:600 12px/1 system-ui,sans-serif;\n  box-shadow:0 2px 6px rgba(0,0,0,.35);cursor:grab;white-space:nowrap;user-select:none;-webkit-user-select:none}\nbutton:focus-visible{outline:2px solid #fff;outline-offset:1px}\n#sel{position:fixed;display:none;border:2px solid ${Y};border-radius:2px}\n#ghosts>div{position:fixed;border:1px dashed rgba(194,24,91,.55);border-radius:2px}\n#tb{position:fixed;display:none;gap:3px;align-items:center;pointer-events:auto;padding:2px;border-radius:8px;background:#fff;box-shadow:0 2px 8px rgba(0,0,0,.35)}\n#tb button{position:static;display:flex;min-width:28px;height:28px}\n#tb button[hidden]{display:none}\n#tb button:disabled{opacity:.45;cursor:default}\n#trash{background:#b71c1c;cursor:pointer}\n#move{cursor:grab}\n#name,#parent,#settings{cursor:pointer}\n#tbnote{display:none;padding:0 6px;color:#333;font:12px/1 system-ui,sans-serif;white-space:nowrap}\n#menu{position:fixed;display:none;flex-direction:column;gap:2px;padding:4px;border-radius:8px;background:#fff;pointer-events:auto;box-shadow:0 2px 8px rgba(0,0,0,.35)}\n#menu button{position:static;display:flex;justify-content:flex-start;height:28px;cursor:pointer}\n.h{min-width:0;width:24px;height:24px;padding:0;background:transparent;box-shadow:none;border-radius:0}\n.h::after{content:"";width:10px;height:10px;background:#fff;border:2px solid ${Y};border-radius:2px}\n@media (pointer:coarse){#tb button,#menu button{min-width:44px;height:44px}.h{width:44px;height:44px}}\n#tag{position:fixed;display:none;padding:2px 8px;border-radius:6px;background:${Y};color:#fff;font:600 12px/1.5 system-ui,sans-serif;white-space:nowrap;box-shadow:0 2px 6px rgba(0,0,0,.3)}\n#bar{position:fixed;display:none;background:${Y};border-radius:2px;box-shadow:0 0 0 1px #fff}\n#box{position:fixed;display:none;border:2px solid ${Y};background:rgba(194,24,91,.14);border-radius:4px}\n#grid>div{position:fixed;border-left:1px dashed rgba(194,24,91,.35);border-right:1px dashed rgba(194,24,91,.35);background:rgba(194,24,91,.04)}\n#grid>div.guide{border:0;background:#0a84c6;box-shadow:0 0 0 .5px #fff}\n#note{position:fixed;display:none;left:50%;transform:translateX(-50%);max-width:min(92vw,420px);padding:12px 16px;border-radius:8px;background:#1f2a2e;color:#fff;font:15px/1.45 system-ui,sans-serif;box-shadow:0 6px 24px rgba(0,0,0,.3)}\n#spots>div{position:fixed;border:2px dashed rgba(194,24,91,.7);border-radius:4px;background:rgba(194,24,91,.06)}\n#box span{position:absolute;left:0;top:-26px;padding:2px 8px;border-radius:6px;background:${Y};color:#fff;font:600 12px/1.5 system-ui,sans-serif;white-space:nowrap}\n#refused{position:fixed;display:none;border:2px solid #b71c1c;background:rgba(183,28,28,.08);border-radius:4px}\n#refused span{position:absolute;left:0;top:-26px;max-width:320px;padding:2px 8px;border-radius:6px;background:#b71c1c;color:#fff;font:600 12px/1.5 system-ui,sans-serif;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n`,Re=["n","ne","e","se","s","sw","w","nw"];function V(t,e){t.style.display="block",t.style.left=`${e.left}px`,t.style.top=`${e.top}px`,t.style.width=`${Math.max(0,e.right-e.left)}px`,t.style.height=`${Math.max(0,e.bottom-e.top)}px`}var Ce=class{constructor(e){L(this,"host");L(this,"root");L(this,"tools");L(this,"tag");L(this,"sel");L(this,"ghosts");L(this,"tbnote");L(this,"view",null);L(this,"bar");L(this,"box");L(this,"grid");L(this,"spots");L(this,"boxWords");L(this,"refused");L(this,"refusedWords");L(this,"noteEl");L(this,"noteTimer");this.host=e.createElement("mw-overlay"),this.host.setAttribute("aria-hidden","true"),this.host.style.cssText="all:initial;position:fixed;inset:0;z-index:2147483646;pointer-events:none;display:block",this.root=this.host.attachShadow({mode:"open"});let n=e.createElement("style");n.textContent=Qn;let o=(a,d,m,h="")=>{let g=e.createElement(a);return g.id=d,h&&(g.textContent=h),m.appendChild(g),g};this.root.appendChild(n);let r=o("div","fb",this.root);this.spots=o("div","spots",r),this.grid=o("div","grid",r),this.box=o("div","box",r),this.boxWords=o("span","boxwords",this.box),this.bar=o("div","bar",r),this.refused=o("div","refused",r),this.refusedWords=o("span","refusedwords",this.refused);let i=o("div","tools",this.root);this.ghosts=o("div","ghosts",i),this.sel=o("div","sel",i);let s={};for(let a of Re){let d=o("button",`h-${a}`,i);d.className="h",d.dataset.edge=a,d.title="Drag to resize",d.style.cursor=`${a}-resize`,s[a]=d}let l=o("div","tb",i);l.setAttribute("role","toolbar"),this.tools={bar:l,move:o("button","move",l,"\\u283F"),name:o("button","name",l),parent:o("button","parent",l,"\\u2934"),settings:o("button","settings",l,"\\u2699"),forward:o("button","forward",l),backward:o("button","backward",l),copy:o("button","copy",l,"\\u29C9"),full:o("button","full",l,"\\u2194"),alStart:o("button","al-start",l,"\\u21E4"),alCenter:o("button","al-center",l,"\\u21B9"),alEnd:o("button","al-end",l,"\\u21E5"),addBox:o("button","add-box",l,"\\uFF0B\\u25A2"),trash:o("button","trash",l,"\\u{1F5D1}"),menu:o("div","menu",i),handles:s},this.tbnote=o("span","tbnote",l),this.tools.move.title="Drag to move",this.tools.name.title="The boxes around it",this.tools.parent.title="Select the box around it",this.tools.settings.title="Its settings",this.tools.trash.title="Take it out",this.tools.forward.title="Bring forward",this.tools.backward.title="Send back",this.tools.forward.append(qt(e,"forward")),this.tools.backward.append(qt(e,"backward")),this.tools.copy.title="Copy (Ctrl+D)",this.tools.full.title="Full width",this.tools.alStart.title="Line up on the left",this.tools.alCenter.title="Center it",this.tools.alEnd.title="Line up on the right",this.tools.addBox.title="Add a box after it",this.tag=o("div","tag",this.root),this.noteEl=o("div","note",this.root),this.noteEl.setAttribute("role","status"),e.documentElement.appendChild(this.host)}showSelection(e,n=this.view){let{bar:o,menu:r,handles:i,move:s,trash:l}=this.tools;this.view=e?n:null,this.ghosts.replaceChildren();for(let k of Object.values(i))k.style.display="none";if(!e||!n){this.sel.style.display="none",delete this.sel.dataset.ref,o.style.display="none",r.style.display="none";return}let a=this.host.ownerDocument,d=a.defaultView;this.sel.dataset.ref=n.ref,V(this.sel,{left:e.left-2,top:e.top-2,right:e.right+2,bottom:e.bottom+2});for(let k of n.others){let A=a.createElement("div");V(A,k),this.ghosts.appendChild(A)}this.tools.name.textContent=n.name,this.tools.parent.disabled=!n.chain.length,s.hidden=!n.move,l.hidden=!n.remove,this.tools.forward.hidden=this.tools.backward.hidden=!n.layers;let{forward:m,backward:h}=this.tools;m.disabled=!!n.stack&&!n.stack.up,h.disabled=!!n.stack&&!n.stack.down,m.title=m.disabled?"Bring forward: nothing it overlaps is in front of it":"Bring forward",h.title=h.disabled?"Send back: nothing it overlaps is behind it":"Send back",this.tools.copy.hidden=!n.copy;for(let k of[this.tools.full,this.tools.alStart,this.tools.alCenter,this.tools.alEnd])k.hidden=!n.sizing;this.tools.addBox.hidden=!n.addBox,this.tbnote.textContent=n.note??"",this.tbnote.style.display=n.note?"block":"none",o.style.display="flex";let g=o.offsetWidth,f=o.offsetHeight,y=e.top-f-6;if(y<2&&(y=e.top<2&&e.bottom>f+12?4:e.bottom+6),o.style.left=`${Math.max(2,Math.min(d.innerWidth-g-2,e.left))}px`,o.style.top=`${Math.max(2,Math.min(d.innerHeight-f-2,y))}px`,r.style.display!=="none"&&this.placeMenu(),!n.handles)return;let w=i.n.offsetWidth||24,v=e.right-e.left<40||e.bottom-e.top<40?w/2:0,T={w:e.left-v,c:(e.left+e.right)/2,e:e.right+v},R={n:e.top-v,c:(e.top+e.bottom)/2,s:e.bottom+v};for(let k of n.edges??Re){let A=k.includes("w")?T.w:k.includes("e")?T.e:T.c,$=k.includes("n")?R.n:k.includes("s")?R.s:R.c,I=i[k];I.style.display="flex",I.style.left=`${A-w/2}px`,I.style.top=`${$-w/2}px`}}toggleMenu(e=this.tools.menu.style.display==="none"){let{menu:n}=this.tools;if(!e||!this.view?.chain.length){n.style.display="none";return}let o=this.host.ownerDocument;n.replaceChildren(...this.view.chain.map((r,i)=>{let s=o.createElement("button");return s.textContent=r,s.dataset.level=String(i+1),s})),n.style.display="flex",this.placeMenu()}placeMenu(){let{menu:e,name:n}=this.tools,o=this.host.ownerDocument.defaultView,r=n.getBoundingClientRect();e.style.left=`${Math.max(2,Math.min(o.innerWidth-e.offsetWidth-2,r.left))}px`;let i=r.bottom+4;e.style.top=`${i+e.offsetHeight<o.innerHeight?i:Math.max(2,r.top-e.offsetHeight-4)}px`}showTag(e,n=0,o=0){if(!e){this.tag.style.display="none";return}let r=this.host.ownerDocument.defaultView;this.tag.textContent=e,this.tag.style.display="block";let i=this.tag.offsetWidth;this.tag.style.left=`${Math.max(4,Math.min(r.innerWidth-i-4,n+14))}px`,this.tag.style.top=`${Math.max(4,o-28)}px`}note(e,n){let o=this.host.ownerDocument.defaultView;this.noteEl.textContent=e,this.noteEl.style.display="block",this.noteEl.style.top=`${Math.max(8,Math.min(o.innerHeight-130,n+18))}px`,clearTimeout(this.noteTimer),this.noteTimer=setTimeout(()=>this.noteEl.style.display="none",3500)}draw(e){if(this.bar.style.display="none",this.box.style.display="none",this.refused.style.display="none",this.spots.replaceChildren(),this.grid.replaceChildren(),!e)return;let n=this.host.ownerDocument;for(let o of e.spots){let r=n.createElement("div");r.dataset.slot=o.key,V(r,o),this.spots.appendChild(r)}for(let o of e.grid??[]){let r=n.createElement("div");V(r,o),this.grid.appendChild(r)}for(let o of e.guides??[]){let r=n.createElement("div");r.className="guide",V(r,o),this.grid.appendChild(r)}e.bar&&V(this.bar,e.bar),e.box&&V(this.box,e.box),this.boxWords.textContent=e.label??"",this.boxWords.style.display=e.label?"":"none",e.refused&&(V(this.refused,e.refused),this.refusedWords.textContent=e.refused.reason)}};function qt(t,e){let n="http://www.w3.org/2000/svg",o=t.createElementNS(n,"svg");o.setAttribute("viewBox","0 0 22 16"),o.setAttribute("width","22"),o.setAttribute("height","16"),o.setAttribute("aria-hidden","true");let r=(s,l,a)=>{let d=t.createElementNS(n,"rect");for(let[m,h]of Object.entries({x:s,y:l,width:8,height:8,rx:1,"stroke-width":1.6,stroke:"#fff",fill:a?"#fff":Y}))d.setAttribute(m,String(h));return d},i=t.createElementNS(n,"path");i.setAttribute("d",e==="forward"?"M18 13V3M15 6l3-3 3 3":"M18 3v10M15 10l3 3 3-3");for(let[s,l]of Object.entries({fill:"none",stroke:"#fff","stroke-width":1.6,"stroke-linecap":"round","stroke-linejoin":"round"}))i.setAttribute(s,String(l));return e==="forward"?o.append(r(2,2,!1),r(6,6,!0),i):o.append(r(2,2,!0),r(6,6,!1),i),o}var Jn=\'[data-mw-hover]{outline:2px dashed #ff2e88!important;outline-offset:1px!important;cursor:pointer!important}[data-mw-piece][data-mw-kind="image"]:empty:not([role]){background:repeating-linear-gradient(135deg,rgba(255,46,136,.12) 0 8px,rgba(255,46,136,.03) 8px 16px)!important;outline:1px dashed rgba(255,46,136,.7);outline-offset:-1px;min-height:16px}[data-mw-card] [data-mw-canvas]{outline:1px dashed rgba(255,46,136,.28);outline-offset:-1px}\';function eo(t){if(t==="transparent")return 0;let e=t.indexOf("/");return e>=0?parseFloat(t.slice(e+1)):t.startsWith("rgba(")?parseFloat(t.slice(5,-1).split(",")[3]):1}function to(t,e){let n=[];for(;e;e=e.parentElement){let o=t.getComputedStyle(e).backgroundColor,r=eo(o);if(r>0&&n.push(o),r>=1)return n}return n.push("rgb(255, 255, 255)"),n}var Te=t=>{let e=t;for(;e&&e.nodeType===1&&!e.hasAttribute("data-mw-el");)e=e.parentElement;return e&&e.nodeType===1?e:null};function no(t){let e=t.tagName.toLowerCase();return e==="a"?"Link":e==="img"?"Picture":/^h[1-6]$/.test(e)?"Heading":e==="button"?"Button":e==="input"||e==="select"||e==="textarea"?"Box to type in":["p","span","b","i","em","strong"].includes(e)?(t.textContent??"").trim()?"Words":"Box":e==="ul"||e==="ol"?"List":e==="li"?"List item":"Box"}function Ue(t,e){let n=t.closest("[data-mw-piece]"),o=n&&e[n.getAttribute("data-mw-kind")??""];return n===t&&o?o:no(t)+(o?` in ${o}`:"")}function Qt(t,e){let n=t.document,o=[];for(let l=Te(e);l&&(o.push({a:l.getAttribute("data-mw-el"),tag:l.tagName.toLowerCase(),text:(l.textContent??"").trim().slice(0,60),fg:t.getComputedStyle(l).color,bg:to(t,l)}),!(o.length>12));l=Te(l.parentElement));if(!o.length)return o;let r=Te(e),i=t.getComputedStyle(r),s=l=>parseFloat(l)||0;return o[0].theme=n.documentElement.getAttribute("data-theme")==="dark"?"dark":"light",o[0].now={size:s(i.fontSize),weight:s(i.fontWeight),spacing:s(i.letterSpacing),lineHeight:i.lineHeight==="normal"?1.3:s(i.lineHeight)/(s(i.fontSize)||16),padX:s(i.paddingLeft),padY:s(i.paddingTop),radius:s(i.borderTopLeftRadius),opacity:s(i.opacity),color:i.color,background:i.backgroundColor,width:Math.round(r.getBoundingClientRect().width),pic:r.tagName==="IMG"||r.querySelector("img")||i.backgroundImage.includes("url(")?1:0,words:(r.textContent??"").trim()||r.matches("input, textarea, select")||r.querySelector("input, textarea, select")?1:0,guard:r.querySelector(\'mw-mark[data-k="ad"], mw-mark[data-k="cr"]\')?1:0,framed:r.matches("[data-mw-cp], [data-mw-cp] > *")||r.hasAttribute("data-mw-piece")&&r.closest("[data-mw-canvas]")?1:0},o}function Jt(t,e,n,o){let r=t.defaultView,i=t.createElement("style");i.setAttribute("data-mw-frame",""),i.textContent=Jn,t.head.append(i);let s=null,l=(a,d,m)=>{if(a===n.host){n.showTag(null);return}let h=o()?null:Te(a);h!==s&&(s?.removeAttribute("data-mw-hover"),s=h,s?.setAttribute("data-mw-hover","")),n.showTag(h?Ue(h,e.names):null,d,m)};return t.addEventListener("mouseleave",()=>l(null,0,0)),r.addEventListener("submit",a=>{a.preventDefault(),a.stopImmediatePropagation()},!0),{hover:l}}function en(t,e){for(let n of["contextmenu","copy","cut","dragstart"])t.addEventListener(n,o=>o.preventDefault(),!0);t.addEventListener("keydown",n=>{let o=n.key.toLowerCase();(n.ctrlKey||n.metaKey)&&(o==="z"||o==="y")&&(n.preventDefault(),e({key:n.key,ctrl:n.ctrlKey,meta:n.metaKey,shift:n.shiftKey}))},!0)}var Ze={w:160,wMax:480},nn=40,ae=12;function qe(t,e,n){if(!t.ys||!t.ys.length)return;let o=t.ys.slice(0,t.ys.length-n),r=t.ys[0][0],i=(o[o.length-1]??t.ys[0])[1],s=e.fine?o:[];if(!e.fine){let a=Math.max(1,Math.round((i-r)/B));if(a+ae>ne)return;for(let m=0;m<a;m++)s.push([r+m*B,r+(m+1)*B]);let d=(t.cells??[]).map(({id:m,cell:h})=>{let g=o[Math.min(o.length,h.r)-1]??t.ys[0],f=o[Math.min(o.length,h.r+h.h-1)-1]??g,y=Math.max(1,Math.min(a,Math.round((g[0]-r)/B)+1)),w=Math.max(1,Math.min(ne-y+1,Math.round((f[1]-g[0])/B)));return{id:m,cell:{...h,r:y,h:w}}});t.cells=d,t.fine={rows:a,cells:d}}let l=s[s.length-1][1];for(let a=0;a<ae;a++)s.push([l+a*B,l+(a+1)*B]);t.ys=s,t.spare=ae,t.fineRows=!0,t.rect={...t.rect,bottom:Math.max(t.rect.bottom,l+ae*B)}}var X="data-mw-piece";function J(t){let e=t.getBoundingClientRect();return e.width<=0&&e.height<=0?null:{left:e.left,top:e.top,right:e.right,bottom:e.bottom}}var oo=t=>t.length?t.reduce((e,n)=>({left:Math.min(e.left,n.left),top:Math.min(e.top,n.top),right:Math.max(e.right,n.right),bottom:Math.max(e.bottom,n.bottom)})):null;function _e(t){let e=0;for(let n=t.parentElement;n;n=n.parentElement)n.hasAttribute(X)&&e++;return e}function ro(t){let[e,n]=t.split("/");return{section:e,slot:n}}function on(t,e){let n=[];for(let o of t){let r=o.getAttribute(X);if(!r||!r.startsWith(e+"/"))continue;let i=J(o);i&&n.push({id:r.slice(e.length+1),rect:i,el:o})}return n}function Le(t,e,n,o,r){return{slot:ro(t),component:e.component,rect:o,depth:r,takes:e.takes,template:e.template,...e.part?{part:e.part}:{},mode:e.mode,axis:e.axis,pieces:[],...e.sizes?{sizes:e.sizes}:{}}}function tn(t,e,n,o,r){let i=t&&t!=="none"?t.split(/\\s+/).map(a=>parseFloat(a)).filter(a=>Number.isFinite(a)):[],s=i.length?i:Array.from({length:Math.max(1,r)},()=>(n-o*(r-1))/Math.max(1,r)),l=e;return s.map(a=>{let d=[l,l+a];return l+=a+o,d})}function Qe(t,e,n,o){let r=J(t);if(!r)return null;let i=t.ownerDocument.defaultView.getComputedStyle(t),s=T=>parseFloat(T)||0,l=r.left+s(i.paddingLeft)+s(i.borderLeftWidth),a=r.top+s(i.paddingTop)+s(i.borderTopWidth),d=r.right-r.left-s(i.paddingLeft)-s(i.paddingRight),m=r.bottom-r.top-s(i.paddingTop)-s(i.paddingBottom),h=s(i.columnGap),g=s(i.rowGap),f=(n.cells??[]).reduce((T,R)=>Math.max(T,R.cell.r+R.cell.h-1),1),y=tn(i.gridTemplateColumns,l,d,h,n.cols??12),w=tn(i.gridTemplateRows,a,m,g,f);for(let T=0;T<2;T++){let R=w[w.length-1][1];w.push([R+g,R+g+nn])}let v=Le(e,n,o,{...r,bottom:Math.max(r.bottom,w[w.length-1][1])},_e(t));return v.base=r,v.pieces=on([...t.children],e).map(({id:T,rect:R})=>({id:T,rect:R})),v.xs=y,v.ys=w,v.cells=n.cells??[],qe(v,n,2),v}function Pe(t,e,n,o){let r=Math.max(1,(e-t-o*(n-1))/n);return Array.from({length:n},(i,s)=>[t+s*(r+o),t+s*(r+o)+r])}function io(t,e){if(e.mode!=="flow"||e.lined||!e.cells||!e.cols)return;let n=e.cells.reduce((o,r)=>Math.max(o,r.cell.r+r.cell.h-1),1);t.xs=Pe(t.rect.left,t.rect.right,e.cols,8),t.ys=so(t,e.cells,n);for(let o=0;o<2;o++){let r=t.ys[t.ys.length-1][1];t.ys.push([r+6,r+6+nn])}t.base=t.rect,t.rect={...t.rect,bottom:Math.max(t.rect.bottom,t.ys[t.ys.length-1][1])},t.cells=e.cells,qe(t,e,2)}function so(t,e,n){let o=Array(n+2).fill(void 0),r=Array(n+2).fill(void 0);for(let l of t.pieces){let a=e.find(m=>m.id===l.id)?.cell;if(!a)continue;o[a.r]=Math.min(o[a.r]??1/0,l.rect.top);let d=a.r+a.h-1;r[d]=Math.max(r[d]??-1/0,l.rect.bottom)}let i=Pe(t.rect.top,t.rect.bottom,n,6),s=[];for(let l=1;l<=n;l++){let a=s[l-2]?.[1]??t.rect.top-6,d=Math.max(o[l]??i[l-1][0],a+1),m=r[l]??(o[l+1]!==void 0?o[l+1]-6:i[l-1][1]);m<=d&&(m=d+8),s.push([d,m])}return s}function ao(t,e,n,o){let r=J(t);if(!r)return null;let i=t.hasAttribute("data-mw-canvas-pre"),s=t.ownerDocument.defaultView.getComputedStyle(t),l=T=>parseFloat(T)||0,a=r.left,d=r.right,m=r.top;if(i){a+=l(s.paddingLeft)+l(s.borderLeftWidth),d-=l(s.paddingRight)+l(s.borderRightWidth),m+=l(s.paddingTop)+l(s.borderTopWidth);let T=d-a;T>be&&(a+=(T-be)/2,d=a+be)}let h=n.cols??U,g=(n.cells??[]).reduce((T,R)=>Math.max(T,R.cell.r+R.cell.h-1),1),f=Math.max(g,Math.ceil((r.bottom-m)/z)),y=(d-a)/h,w=Le(e,n,o,{left:a,top:m,right:d,bottom:m+f*z},_e(t));w.base={...w.rect};let v=()=>[...t.matches(`[${X}^="${e}/"]`)?[t]:[],...t.querySelectorAll(`[${X}^="${e}/"]`)];if(w.pieces=v().flatMap(T=>{let R=J(T);return R?[{id:T.getAttribute(X).slice(e.length+1),rect:R}]:[]}),w.xs=Array.from({length:h},(T,R)=>[a+R*y,a+(R+1)*y]),w.ys=Array.from({length:f+ae},(T,R)=>[m+R*z,m+(R+1)*z]),w.spare=ae,w.fineRows=!0,w.cells=n.cells??[],i){let T=new Map(v().map(k=>[k.getAttribute(X).slice(e.length+1),k.getAttribute("data-mw-kind")??""])),R=w.pieces.map(({id:k,rect:A})=>{let $=xe.includes(T.get(k)??""),I=Math.max(1,Math.min(h,$?Math.ceil((A.right-A.left+gt)/y):Math.round((A.right-A.left)/y))),O=Math.max(1,Math.round((A.left-a)/y)+1),N=Math.min(O,Math.max(1,h-Math.round((A.right-A.left)/y)+1)),G=Math.max(1,Math.min(I,h-N+1)),K=Math.max(1,Math.round((A.top-m)/z)+1),ee=(A.bottom-A.top)/z;return{id:k,cell:{c:N,w:G,r:K,h:Math.max(1,$?Math.ceil(ee-.05):Math.round(ee))}}});for(let k of v()){let A=k===t?null:k.parentElement?.closest(`[${X}^="${e}/"]`),$=R.find(O=>O.id===k.getAttribute(X).slice(e.length+1)),I=A&&R.find(O=>O.id===A.getAttribute(X).slice(e.length+1));$&&I&&($.cell=lo($.cell,I.cell))}w.cells=[...R,...w.cells.filter(k=>!R.some(A=>A.id===k.id))],w.fine={rows:f,cells:R}}return w.rect={...w.rect,bottom:w.ys[w.ys.length-1][1]},w}function lo(t,e){let n=Math.min(t.w,e.w),o=Math.min(t.h,e.h);return{...t,w:n,h:o,c:Math.max(e.c,Math.min(t.c,e.c+e.w-n)),r:Math.max(e.r,Math.min(t.r,e.r+e.h-o))}}function Je(t,e){let n=[];for(let r of t.querySelectorAll("[data-mw-canvas]")){let i=r.getAttribute("data-mw-canvas"),s=e.slots[i],l=s?.canvas&&ao(r,i,s,e);l&&n.push(l)}let o=t.createTreeWalker(t.body??t.documentElement,128);for(let r=o.nextNode();r;r=o.nextNode()){let i=/^mw-slot (\\w+\\/[\\w-]+)$/.exec(r.data.trim()),s=i&&e.slots[i[1]];if(!i||!s)continue;let l=i[1],a=[];for(let g=r.nextSibling;g&&!(g.nodeType===8&&g.data.trim()==="/mw-slot");g=g.nextSibling)g.nodeType===1&&a.push(g);let d=on(a,l),m=oo(d.map(g=>g.rect));if(!m)continue;let h=Le(l,s,e,m,_e(r));h.pieces=d.map(({id:g,rect:f})=>({id:g,rect:f})),io(h,s),n.push(h)}for(let r of t.querySelectorAll("[data-mw-grid]")){let i=r.getAttribute("data-mw-grid"),s=e.slots[i],l=s&&Qe(r,i,s,e);l&&n.push(l)}for(let r of t.querySelectorAll("mw-drop[data-mw-slot]")){let i=r.getAttribute("data-mw-slot"),s=e.slots[i];if(!s)continue;let l=r.getBoundingClientRect();if(!l.left&&!l.top&&!l.width&&!l.height&&!r.offsetParent)continue;let a=r.parentElement;for(;a&&t.defaultView.getComputedStyle(a).display==="contents";)a=a.parentElement;let d=a?a.getBoundingClientRect().right-l.left:Ze.w,m=Math.max(Ze.w,Math.min(Ze.wMax,d)),h=Le(i,s,e,{left:l.left,top:l.top,right:l.left+m,bottom:l.top+Gt},_e(r));if(s.mode==="flow"&&!s.lined&&s.cols){h.xs=Pe(h.rect.left,h.rect.right,s.cols,8),h.ys=[[h.rect.top,h.rect.bottom]],h.cells=[];let g=h.rect;qe(h,s,0),h.rect=g}h.empty=!0,n.push(h)}return co(n.filter(r=>r.empty)),n}function co(t){let e=new Set;for(let n of t){if(e.has(n))continue;let o=t.filter(l=>Math.abs(l.rect.left-n.rect.left)<1&&Math.abs(l.rect.top-n.rect.top)<1);if(o.forEach(l=>e.add(l)),o.length<2)continue;let{left:r,right:i}=n.rect,s=(i-r-4*(o.length-1))/o.length;o.forEach((l,a)=>{l.rect={...l.rect,left:r+a*(s+4),right:r+a*(s+4)+s},l.xs&&(l.xs=Pe(l.rect.left,l.rect.right,l.xs.length,8))})}}var rn=["data-mw-piece","data-mw-el"];function uo(t,e){for(let n=e;n;n=n.parentElement){let o=t.getComputedStyle(n).position;if(o==="fixed"||o==="sticky")return!0}return!1}function po(t,e,n,o){let r=0;for(let i of t.querySelectorAll(`[${e}]`)){if(i===o)return r;i.getAttribute(e)===n&&r++}return 0}function fo(t){let e=t.defaultView,n=e.scrollY;for(let o of[.15,.3,.5]){let r=t.elementFromPoint(e.innerWidth/2,e.innerHeight*o);for(;r&&!rn.some(l=>r.hasAttribute(l));)r=r.parentElement;if(!r||uo(e,r))continue;let i=rn.find(l=>r.hasAttribute(l)),s=r.getAttribute(i);return{value:`${i==="data-mw-piece"?"p":"e"}:${s}#${po(t,i,s,r)}`,offset:r.getBoundingClientRect().top,top:n}}return{value:null,offset:0,top:n}}function mo(t,e){for(let n=e.parentElement;n&&n!==n.ownerDocument.body&&n!==n.ownerDocument.documentElement;n=n.parentElement){let o=t.getComputedStyle(n).overflowY;if((o==="auto"||o==="scroll")&&n.scrollHeight>n.clientHeight)return n}return null}function sn(t,e){if(!e)return;let n=t.defaultView,o=e.value&&/^([pe]):(.+)#(\\d+)$/.exec(e.value);if(o){let r=o[1]==="p"?"data-mw-piece":"data-mw-el",i=[...t.querySelectorAll(`[${r}]`)].filter(s=>s.getAttribute(r)===o[2])[Number(o[3])];if(i){let s=i.getBoundingClientRect().top-e.offset,l=mo(n,i);l?l.scrollTop+=s:n.scrollBy(0,s);return}}n.scrollTo(0,e.top)}function an(t,e){let n;t.addEventListener("scroll",()=>{clearTimeout(n),n=setTimeout(()=>e(fo(t)),100)},!0)}var he=t=>t?"address"in t?`a:${t.address}`:`p:${t.piece.section}/${t.piece.slot}/${t.piece.id}`:"",Oe=(t,e)=>he(t)===he(e);function ln(t,e){let n=e;for(let o=0;n&&o<64;o++){if(t.exists(n)&&!t.locked(n))return n;n=t.parent(n)}return null}function cn(t,e,n){let o=t.children(e?t.parent(e):null).filter(i=>!t.locked(i));if(!o.length)return e;if(!e)return n===1?o[0]:o[o.length-1];let r=o.findIndex(i=>Oe(i,e));return r<0?o[0]:o[(r+n+o.length)%o.length]}function et(t,e,n){let o=t.selected&&n.exists(t.selected)?t.selected:null;switch(e.t){case"click":return{selected:ln(n,e.target)};case"background":return{selected:null};case"escape":return{selected:o?ln(n,n.parent(o)):null};case"tab":return{selected:cn(n,o,1)};case"shiftTab":return{selected:cn(n,o,-1)};case"enter":return o?{selected:n.children(o).find(i=>!n.locked(i))??o}:{selected:null};case"redraw":return{selected:o}}}var tt=-2,ho=1500,go=4;function bo(t){let e=t.__MW;if(!e)return;let n=e,o=t.document,r=c=>t.parent.postMessage({...c,gen:n.gen},"*"),i=n.mode==="edit",s=new Ce(o),l=!1,a=jt(o),d=new Ae({scene:()=>a.without(()=>Je(o,n)),follow:(c,u,p)=>a.follow(c,u,p),unfollow:c=>a.end(c),scope:()=>n.scope,send:c=>r(c),draw:c=>{s.draw(c),c?(o.documentElement.setAttribute("data-mw-dragging",""),l=!0,y&&(G(y,!1),y=null),s.showSelection(null)):(o.documentElement.removeAttribute("data-mw-dragging"),ee())}}),m=()=>d.state==="dragging";d.listen(t),en(o,c=>r({t:"key",...c})),Zt(o,c=>r({t:"go",page:c}),(c,u)=>s.note(c,u));let h=Jt(o,n,s,m);i&&yt(o,()=>!m(),c=>r(c));let g=null,f=null,y=null,w=wt(o,()=>f),v=c=>c?.closest("[data-mw-piece]")??null,T=c=>c.parentElement?.hasAttribute("data-mw-grid")?c.parentElement:null,R=c=>Ue(c,n.names),k=c=>n.elements?.[c.replace(/~\\d{1,2}@/,"@")],A=c=>{if(!c||c.hasAttribute("data-mw-piece"))return null;let u=c.getAttribute("data-mw-el");return u&&k(u)?.movable?u:null},$=c=>{let u=c&&!c.hasAttribute("data-mw-piece")?c.getAttribute("data-mw-el"):null;return!!u&&k(u)?.movable===!1},I=(c,u)=>{let p=k(c);return{address:c,fits:p.fits,from:p.home??u,...p.inner?{inner:p.inner}:{},...p.stay?{stay:p.stay}:{}}},O=c=>{let u=A(c);if(!u)return null;let p=F(v(c)?.getAttribute("data-mw-piece")??null),b=p?n.slots[`${p.section}/${p.slot}`]?.template??null:null,S=J(c);return{kind:"move",piece:null,el:u,node:c,info:{kind:"el",own:!0,el:I(u,b),...S?{self:[S]}:{}}}},N=(c=!1)=>{if(!g||!f){r({t:"select",ref:null,chain:[]});return}let u=Qt(t,f);if(!u.length)return;let p=F(v(f)?.getAttribute("data-mw-piece")??null);r({t:"select",ref:g,chain:u,...p?{piece:p}:{},...c?{open:!0}:{}})};function G(c,u=!0){let p=c?Z(c):null,b=!Oe(p,g)||c!==f;g=p,f=c,s.toggleMenu(!1),ee(),u&&b&&N()}function K(c){let u=et({selected:g},c,w).selected;if(!u)return G(null);let p=oe(o,u),b=f?p.find(S=>S.contains(f)||f.contains(S)):void 0;G(b??ue(t,p))}function ee(){if(m())return;let c=f&&f.isConnected?D(f):null;if(!f||!c){s.showSelection(null);return}let u=Q(f);if(u){let C=i&&!!n.page;s.showSelection(c,{name:ge(u).replace(/^The /,""),chain:[],move:C,remove:C&&te(u),addBox:C,handles:C,edges:["e","w","s"],sizing:C,layers:!1,copy:!1,others:[],ref:he(g)});return}let p=v(f),b=p===f,S=b?null:A(f),x=!b&&$(f),M=oe(o,Z(f)).filter(C=>C!==f).map(D).filter(C=>!!C),E=[];for(let C=q(f);C&&E.length<12;C=q(C))!ye(C)&&D(C)&&E.push(R(C));let _=[];x?_.push("Moves with the words around it"):p&&!b&&!S&&_.push(`Moves the ${R(p)}`),M.length&&_.push(`Changes every one (${M.length+1})`),s.showSelection(c,{name:R(f),chain:E,move:i&&!x&&(S?!!O(f):!!p&&!!$e(p,c.left,c.top)),remove:i&&!x&&(!!S||!!p),handles:i&&b&&!!ot(p,"se"),layers:i&&!S&&!!p&&(!!T(p)||!!p.closest("[data-mw-canvas]")),...p&&b?{stack:dn(p)}:{},copy:i&&!S&&!!p,..._.length?{note:_.join(" \\xB7 ")}:{},others:M,ref:he(g)})}let dn=c=>{let u={up:!1,down:!1},p=c.closest("[data-mw-canvas]")??c.parentElement;if(!p)return u;let b=E=>mt.includes(E.getAttribute("data-mw-kind")??""),S=E=>parseInt(t.getComputedStyle(E).zIndex,10)||0,x=c.getBoundingClientRect(),M=E=>p.hasAttribute("data-mw-canvas")?E.closest("[data-mw-canvas]")===p:E.parentElement===p;for(let E of p.querySelectorAll("[data-mw-piece]")){if(E===c||!M(E)||E.contains(c)||c.contains(E)||b(E)!==b(c))continue;let _=E.getBoundingClientRect();if(_.width<=0||_.height<=0||_.right<=x.left||_.left>=x.right||_.bottom<=x.top||_.top>=x.bottom)continue;let C=!!(c.compareDocumentPosition(E)&Node.DOCUMENT_POSITION_FOLLOWING);S(E)>S(c)||S(E)===S(c)&&C?u.up=!0:u.down=!0}return u},nt=(c,u,p)=>{let b=`${u.section}/${u.slot}`,S=T(c);return S?Qe(S,b,p,n):Je(o,n).find(x=>x.xs&&`${x.slot.section}/${x.slot.slot}`===b&&x.pieces.some(M=>M.id===u.id))??null},$e=(c,u,p)=>{let b=F(c.getAttribute("data-mw-piece")),S=b&&n.slots[`${b.section}/${b.slot}`];if(!b||!S)return null;let x=c.getAttribute("data-mw-kind")??b.id,M=J(c),E={kind:"move",piece:b,node:c,info:{piece:b,component:S.component,kind:x,own:!we.test(b.id),...S.pieceBlocks?.[b.id]?{block:S.pieceBlocks[b.id]}:{},...M?{self:[M]}:{}}};b.id.startsWith("el:")&&k(b.id.slice(3))&&(E.info.el=I(b.id.slice(3),S.template));let _=S.cells?.some(P=>P.id===b.id)?nt(c,b,S):null,C=_?.cells?.find(P=>P.id===b.id)?.cell;return C&&_?.xs&&_.ys&&(E.info.size={w:C.w,h:C.h},E.info.cells=me(_.xs,_.ys,C),E.info.grab=[Math.max(0,Math.min(C.w-1,fe(_.xs,u)-C.c)),Math.max(0,Math.min(C.h-1,fe(_.ys,p)-C.r))]),E},ot=(c,u)=>{let p=F(c.getAttribute("data-mw-piece")),b=p&&n.slots[`${p.section}/${p.slot}`],S=p&&b?.cells?.some(E=>E.id===p.id)?nt(c,p,b):null,x=S?.cells?.find(E=>E.id===p.id)?.cell;if(!S||!x||!S.xs||!S.ys)return null;let M={kind:"resize",piece:p,cell:x,edge:u,xs:S.xs,ys:S.ys,...S.fine?{fine:S.fine}:{}};return b?.canvas&&Object.assign(M,un(c,p.id,x,S.cells??[],S.xs,!!b.canvas.panels?.includes(p.id))),M},un=(c,u,p,b,S,x)=>{let M={},E=S.length?S[0][1]-S[0][0]:0,_=Vt(c);if(E>0&&_>0&&(M.least=Math.max(1,Math.ceil(_/E))),x){let C=b.filter(P=>P.id!==u&&P.cell.c>=p.c&&P.cell.r>=p.r&&P.cell.c+P.cell.w<=p.c+p.w&&P.cell.r+P.cell.h<=p.r+p.h).map(P=>P.cell);if(C.length){let P=Math.min(...C.map(H=>H.c)),ce=Math.min(...C.map(H=>H.r));M.hold={c:P,r:ce,w:Math.max(...C.map(H=>H.c+H.w))-P,h:Math.max(...C.map(H=>H.r+H.h))-ce}}}return M},rt=(c,u)=>{let p=Q(f);return!!p&&!!n.page&&j(u,At(o,p,n.page,n.nav??"bar"),c)},j=(c,u,p)=>{if(!u||!d.press(c.pointerId,c.clientX,c.clientY,u))return!1;c.preventDefault(),t.focus();try{p?.setPointerCapture(c.pointerId)}catch{}return!0},it=()=>{if($(f))return;let c=Q(f);if(c){i&&te(c)&&r({t:"page",edit:{t:"removeBox",container:c}});return}let u=A(f);if(i&&u&&v(f)!==f){r({t:"hideEl",el:u}),G(null,!1);return}let p=F(v(f)?.getAttribute("data-mw-piece")??null);!i||!p||(r({t:"remove",piece:p}),G(null,!1))};if(i){let{move:c,trash:u,handles:p}=s.tools;c.addEventListener("pointerdown",x=>{let M=v(f);x.button===0&&($(f)||rt(c,x)||(f&&A(f)?j(x,O(f),c):M&&j(x,$e(M,x.clientX,x.clientY),c)))});for(let x of Re)p[x].addEventListener("pointerdown",M=>{let E=v(f),_=Q(f);M.button===0&&_&&n.page&&(x==="e"||x==="w"||x==="s")?j(M,Rt(o,_,x,n.page),p[x]):M.button===0&&E&&E===f&&j(M,ot(E,x),p[x])});for(let x of[c,...Object.values(p)])x.addEventListener("lostpointercapture",M=>d.lost(M.pointerId));u.addEventListener("click",()=>it());let b=x=>{let M=Q(f);M&&n.page&&r({t:"page",edit:Ct(n.page,M,x)})};s.tools.full.addEventListener("click",()=>b("full")),s.tools.alStart.addEventListener("click",()=>b("start")),s.tools.alCenter.addEventListener("click",()=>b("center")),s.tools.alEnd.addEventListener("click",()=>b("end")),s.tools.addBox.addEventListener("click",()=>{let x=Q(f),M=n.page,E=x&&M&&Object.keys(M.regions).find(_=>M.regions[_].includes(x));E&&r({t:"page",edit:{t:"addBox",region:E,index:M.regions[E].indexOf(x)+1}})});let S=x=>{let M=F(v(f)?.getAttribute("data-mw-piece")??null);M&&r({t:"layer",piece:M,to:x})};s.tools.copy.addEventListener("click",()=>st()),s.tools.forward.addEventListener("click",()=>S("forward")),s.tools.backward.addEventListener("click",()=>S("backward")),o.addEventListener("pointerdown",x=>{if(x.button!==0||x.target===s.host||d.state!=="idle")return;let M=He(x.target);if(!M)return;let E=f&&(f===M||f.contains(M));if(E&&$(f))return;if(f===M&&rt(null,x)){y=null;return}if(E&&A(f)){y=null,j(x,O(f),null);return}let _=E?v(f):null,C=_??v(M);C&&(y=_?null:C,j(x,$e(C,x.clientX,x.clientY),null)||(y=null))},!0)}let Ie={x:0,y:0};o.addEventListener("pointerdown",c=>Ie={x:c.clientX,y:c.clientY},!0),t.addEventListener("click",c=>{if(c.target===s.host){l=!1;return}if(c.preventDefault(),c.stopImmediatePropagation(),y=null,l){l=!1;return}if(Math.hypot(c.clientX-Ie.x,c.clientY-Ie.y)>go)return;let u=He(c.target);if(!u)return K({t:"background"});let p=et({selected:g},{t:"click",target:Z(u)},w).selected,b=u;for(;b&&p&&!Oe(Z(b),p);)b=q(b);G(p?b:null)},!0);let{name:pn,parent:fn,settings:mn,menu:hn}=s.tools;pn.addEventListener("click",()=>s.toggleMenu()),fn.addEventListener("click",()=>K({t:"escape"})),mn.addEventListener("click",()=>N(!0)),hn.addEventListener("click",c=>{let u=Number(c.composedPath()[0]?.dataset?.level??0),p=f;for(let b=0;p&&b<u;)p=q(p),p&&!ye(p)&&D(p)&&b++;p&&G(p)}),t.addEventListener("keydown",c=>{if(d.state!=="idle")return;let u=c.key;if(u==="Escape"&&g)K({t:"escape"});else if(u==="Tab"&&g)K({t:c.shiftKey?"shiftTab":"tab"});else if(u==="Enter"&&g)K({t:"enter"});else if((u==="Delete"||u==="Backspace")&&g&&i)it();else if(u.toLowerCase()==="d"&&(c.ctrlKey||c.metaKey)&&g&&i)st();else if(u.startsWith("Arrow")&&g&&i)gn(u,c.shiftKey);else return;c.preventDefault(),c.stopImmediatePropagation()},!0);function st(){let c=F(v(f)?.getAttribute("data-mw-piece")??null);c&&r({t:"copy",piece:c})}function gn(c,u){let p=v(f),b=F(p?.getAttribute("data-mw-piece")??null),S=b&&n.slots[`${b.section}/${b.slot}`],x=S?.cells?.find(P=>P.id===b.id)?.cell;if(!b||!S||!x||!S.cols)return;let M=c==="ArrowLeft"?-1:c==="ArrowRight"?1:0,E=c==="ArrowUp"?-1:c==="ArrowDown"?1:0;if(u){let P=x.w+M,ce=x.h+E;P>=1&&ce>=1&&x.c+P-1<=S.cols&&r({t:"resize",piece:b,c:x.c,r:x.r,w:P,h:ce});return}let _=x.c+M,C=x.r+E;_<1||C<1||_+x.w-1>S.cols||r({t:"drop",piece:b,target:{kind:"cell",slot:{section:b.section,slot:b.slot},cell:{...x,c:_,r:C}}})}let Ne=0,at=()=>{Ne||(Ne=t.requestAnimationFrame(()=>{Ne=0,d.state==="idle"&&ee()}))};t.addEventListener("scroll",at,!0),t.addEventListener("resize",at),o.addEventListener("pointermove",c=>h.hover(c.target,c.clientX,c.clientY),!0);let le=null,bn=c=>{let u=c.block?{block:c.block}:{};if(!c.piece)return{kind:"add",info:{kind:c.kind,own:c.own,...u}};let p=n.slots[`${c.piece.section}/${c.piece.slot}`],b=p?.pieceBlocks?.[c.piece.id];return p?{kind:"move",piece:c.piece,info:{piece:c.piece,component:p.component,kind:c.kind,own:c.own,...b?{block:b}:u}}:null};t.addEventListener("message",c=>{if(c.source!==t.parent)return;let u=Nt(c.data,n.gen);if(u){if(u.t==="select")G(u.ref?ue(t,oe(o,u.ref)):null,!!u.ref&&"piece"in u.ref);else if(u.t==="step")K({t:"escape"});else if(u.t==="find")r({t:"found",count:Kt(o,u.hex,u.kind)});else if(u.t==="armAdd")le=i?{kind:u.kind,own:u.own,...u.block?{block:u.block}:{},...u.piece?{piece:u.piece}:{}}:null;else if(u.t==="pointer")if(u.phase==="cancel")le=null,d.cancel();else if(d.state==="idle"&&le&&u.phase==="move"){let p=bn(le);p&&d.press(tt,u.x,u.y,p,!0)}else u.phase==="move"?d.move(tt,u.x,u.y):(le=null,d.release(tt,u.x,u.y))}}),an(o,c=>r({t:"scroll",anchor:c})),new Promise(c=>o.readyState==="complete"?c():t.addEventListener("load",()=>c())).then(()=>Promise.race([o.fonts?.ready??Promise.resolve(),new Promise(c=>setTimeout(c,ho))])).then(()=>{if(sn(o,n.scroll),n.selected){let c=ue(t,oe(o,n.selected));c&&D(c)?G(c,!1):r({t:"select",ref:null,chain:[]})}if(n.landed){let c=n.landed;[...o.querySelectorAll("[data-mw-piece]")].filter(p=>p.getAttribute("data-mw-piece")===`${c.section}/${c.slot}/${c.id}`).some(p=>xo(t,p))||r({t:"lost",piece:c})}if(r({t:"ready"}),i)for(let c of o.querySelectorAll("[data-mw-canvas]:not([data-mw-canvas-pre])")){let u=c.getAttribute("data-mw-canvas"),p=Yt(c,u,xe);p.length&&r({t:"fit",section:u.split("/")[0],sizes:p})}})}function xo(t,e){let n=e.getBoundingClientRect();if(n.width<2||n.height<2)return!1;let o=t.getComputedStyle(e);if(o.visibility==="hidden"||Number(o.opacity)===0)return!1;let r=n.left+n.width/2,i=n.top+n.height/2;if(r<0||i<0||r>t.innerWidth||i>t.innerHeight)return!0;let s=t.document.elementFromPoint(r,i);return!!s&&(s===e||e.contains(s)||s.closest("mw-overlay")!==null)}bo(window);})();\n'),m),ml(),t.textContent=""}catch(n){console.error(n),_0("The preview didn't load. Please refresh the page and try again.")}O0?.draw();for(let n of document.querySelectorAll("[data-page]"))n.setAttribute("aria-pressed",String(n.dataset.page===K.page));for(let n of document.querySelectorAll("[data-theme-pick]"))n.setAttribute("aria-pressed",String(!K.extra&&n.dataset.themePick===K.theme));for(let n of document.querySelectorAll("[data-viewer]"))n.setAttribute("aria-pressed",String(n.dataset.viewer===K.viewer));for(let n of document.querySelectorAll("[data-width]"))n.setAttribute("aria-pressed",String(n.dataset.width===K.width))}var A0={desktop:1280,tablet:768,phone:375};function ml(){let e=we("pv-fit"),t=we("pv-zoom"),n=e.parentElement,o=parseFloat(getComputedStyle(n).paddingLeft)+parseFloat(getComputedStyle(n).paddingRight),s=Math.max(200,n.clientWidth-o),r=K.width==="desktop"?Math.max(s,A0.desktop):A0[K.width],i=s<r,a=i&&!K.zoom?s/r:1,l=Math.round(innerHeight*(fl.matches?.42:.8));for(let c of bo.all())c.style.width=`${r}px`,c.style.height=`${Math.round(l/a)}px`,c.style.transform=a<1?`scale(${a})`:"";e.style.width=`${Math.min(s,r*a)}px`,e.style.height=`${l}px`,e.classList.toggle("pv-zoomed",i&&K.zoom),t.hidden=!i,t.setAttribute("aria-pressed",String(K.zoom)),t.textContent=K.zoom?"Fit to screen":"Zoom in"}var M0,b3=()=>{clearTimeout(M0),M0=setTimeout(()=>{to()},180)};async function w3(){let[e,t,n,o]=await Promise.all([Ho("specs.json"),Ho("parts.json"),Ho("fonts.json"),Ho("library.json")]);bt=o,dr=e,bo=new dl(we("pv-fit"),we("pv-frame"),o3,C0);let s=we("pv-spec");for(let b of e)s.append(Object.assign(document.createElement("option"),{value:b.id,textContent:b.name}));e.length===1&&(s.hidden=!0,s.previousElementSibling?.removeAttribute("for"),Object.assign(we("pv-base"),{hidden:!1,textContent:e[0].name})),K.spec=e[0].id,e[0].spec.tokens.themes.defaultTheme==="dark"&&(K.theme="dark");let r=qg(we("pv-tune"),{parts:t,lib:bt,dispatch(b){no=null;let v=yn().dispatch(b);return v.ok&&v.notes.length&&It(v.notes.join(". ")+"."),v},fonts:n.groups,spec:Pn,theme:()=>{let b=Pn().tokens.themes;return b[K.theme]||(K.theme=b.light?"light":"dark"),K.theme},extra:()=>K.extra,viewExtra(b){K.extra=b,r.redraw(),to()},change(b,v){no=null,yn().look("panel",b),v?r.redraw():r.refresh(),b3()},fieldRoles:()=>Dd,picked:()=>K.selected,splitParts:b=>s3(b).map(v=>en[v]),splitPiece:b=>{let v=z0(b);if(!v)return;pr();let k=yn().dispatch({t:"split",piece:v});k.ok||(It(k.reason),r.redraw())},selectPiece(b){bo.post({t:"select",ref:{piece:b}})},pick(b){if(!b){pr(),bo.post({t:"select",ref:null}),r.redraw();return}let v=K.selected;if(v?.address===b){r.redraw();return}let k=v?v.parents.findIndex(C=>C.address===b):-1;v&&k>=0?K.selected={address:b,name:v.parents[k].name,parents:v.parents.slice(k+1),now:{...v.now,padX:0,padY:0,radius:0,color:"",background:""},seen:v.parents[k].seen,phone:v.phone}:K.selected={address:b,name:F0(b),parents:[],now:{size:0,weight:0,spacing:0,lineHeight:0,padX:0,padY:0,radius:0,opacity:0,color:"",background:"",width:0},phone:K.width==="phone"},K.selectedRef={address:b},bo.post({t:"select",ref:{address:b}}),r.redraw()},showColor(b,v){no={hex:b,kind:v,pages:["index","topic","profile","forum","members"].filter(k=>k!==K.page)},C0()},showPage(b){K.page!==b&&(K.page=b,K.scroll=null,to())},reset(){Rd()}});bl=()=>r.redraw(),O0=new pl(we("pv-add"),we("pv-drawer"),{spec:Pn,lib:()=>bt,page:()=>K.page,phone:()=>K.width==="phone"||fl.matches,stage:()=>bo,componentName:(b,v)=>b==="wrapper"?"Header and menu":N0[b.split(":")[1]??""]??yd[v],arm:(b,v,k)=>Do=b?{entry:b,...v?{block:v}:{},...k?{settings:k}:{}}:null}),Rd=()=>{let b=ze.spec??(dr.find(v=>v.id===K.spec)??dr[0]).spec;yn().load(b),ul()},we("pv-back").addEventListener("click",()=>Rd()),addEventListener("keydown",b=>{b.key==="Escape"&&K.selected&&!b.target?.closest?.("input, textarea, wa-select, wa-dialog, .cp-panel")&&bo.post({t:"step",key:"Escape"})});let i=()=>r.redraw();ze.member=await h0();let a=new URLSearchParams(location.search).get("skin"),l=v0();if(ze.member){await Fd().catch(()=>{});let b=a??l?.savedId;if(b&&ze.list.some(v=>v.id===b)){await k0(b,i);let v=l&&l.savedId===b?Id(l.spec):null;l&&v&&(yn().load(v),we("pv-name").value=l.name,It("Your unsaved changes are back. Press Save changes to keep them."))}}let c=!ze.id&&l&&!l.savedId&&dr.some(b=>b.id===l.base)?Id(l.spec):null;l&&c&&(K.spec=l.base,s.value=l.base,yn().load(c,!0),we("pv-name").value=l.name,It(ze.member?"Your unsaved changes are back. Press Save to keep them.":"Your changes from last time are back.")),gl(),we("pv-name").addEventListener("input",Nd),we("pv-save").addEventListener("click",()=>{S0(!1)}),we("pv-save-new").addEventListener("click",()=>{S0(!0)}),we("pv-saved").addEventListener("change",b=>{let v=b.target.value;v&&k0(v,i)}),we("pv-delete").addEventListener("click",async()=>{let b=we("pv-name").value||"this skin";if(!(!ze.id||!confirm(`Delete ${b}? This can't be undone.`))){try{await b0(ze.id),ze.id="",ze.spec=null,history.replaceState(null,"",location.pathname),await Fd(),Nd(),It(`Deleted ${b}. What's on screen stays until you leave or press Undo all changes.`)}catch(v){It(v.message)}gl()}}),we("pv-zoom").addEventListener("click",()=>{K.zoom=!K.zoom,ml()}),new ResizeObserver(()=>ml()).observe(we("pv-fit").parentElement);let p=()=>ml();fl.addEventListener("change",p),p();let d="musewith-preview-a11y",u={};try{u=JSON.parse(localStorage.getItem(d)??"{}")??{}}catch{u={}}u.calm===void 0&&matchMedia("(prefers-reduced-motion: reduce)").matches&&(u.calm=!0);let h=we("pv-a11y-btn"),f=we("pv-a11y-menu");for(let b of f.querySelectorAll("input[data-a11y]")){let v=b.dataset.a11y;b.checked=!!u[v],document.body.classList.toggle(`pv-${v}`,b.checked),b.addEventListener("change",()=>{u[v]=b.checked,document.body.classList.toggle(`pv-${v}`,b.checked);try{localStorage.setItem(d,JSON.stringify(u))}catch{}})}let m=b=>{f.hidden=!b,h.setAttribute("aria-expanded",String(b))};h.addEventListener("click",()=>{m(f.hasAttribute("hidden")),f.hidden||f.querySelector("input")?.focus()}),f.addEventListener("keydown",b=>{b.key==="Escape"&&(m(!1),h.focus())}),addEventListener("pointerdown",b=>{!f.hidden&&!b.target.closest?.(".pv-a11y")&&m(!1)});let g="musewith-preview-tips";try{we("pv-tips").hidden=localStorage.getItem(g)==="seen"}catch{we("pv-tips").hidden=!1}we("pv-tips-ok").addEventListener("click",()=>{we("pv-tips").hidden=!0;try{localStorage.setItem(g,"seen")}catch{}});let w=b=>b?yn().undo():yn().redo();we("pv-undo").addEventListener("click",()=>w(!0)),we("pv-redo").addEventListener("click",()=>w(!1));let y=b=>{if(!(b.ctrlKey||b.metaKey))return!1;let v=b.key.toLowerCase();if(v==="z")w(!b.shiftKey);else if(v==="y")w(!1);else return!1;return!0};addEventListener("keydown",b=>{let v=b.target;v&&(v.closest("input, textarea, [contenteditable]")||v.tagName==="WA-INPUT")||y(b)&&b.preventDefault()}),R0=y,Hd(),P0=()=>{if(r.redraw(),we("pv-tune").scrollTo({top:0}),document.body.classList.contains("pv-keys")){let b=document.querySelector(".tune-inspect h3");b&&(b.tabIndex=-1,b.focus())}},s.addEventListener("change",()=>{K.spec=s.value,K.scroll=null,r.redraw(),to()}),document.addEventListener("click",b=>{let v=b.target.closest(".pv-tools button, .pv-framebar button");if(v){if(v.dataset.page)K.page=v.dataset.page,K.scroll=null;else if(v.dataset.themePick)K.theme=v.dataset.themePick,K.extra=null;else if(v.dataset.viewer)K.viewer=v.dataset.viewer;else if(v.dataset.width)K.width=v.dataset.width,K.zoom=!1;else return;r.redraw(),to()}}),await to(),r.redraw()}w3().catch(e=>{console.error(e),_0("The builder didn't load. Please refresh the page and try again.")});})();
