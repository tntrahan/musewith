"use strict";(()=>{var uo=["top","under","left","right","bottom"],dr=["header","navigation","crumbs"],sl=/^box:c([1-9]\d?)$/;var pr=e=>sl.test(e),rl=e=>dr.includes(e)||pr(e),fn=e=>`box-${e.slice(4)}`,ol=e=>`mw-c-${e.replace(":","-")}`;var Sd=e=>e&&"side"in e?"side":"bar",vs={top:"the top",under:"under the ad",left:"the left side",right:"the right side",bottom:"the bottom"},nl={header:"The header",navigation:"The menu",crumbs:"The breadcrumb"},cr=e=>pr(e)?"Your box":nl[e],zn=e=>e?uo.flatMap(t=>e.regions[t].filter(pr)):[];function Cd(e){let t=new Set(zn(e));if(t.size>=8)return null;for(let o=1;;o++)if(!t.has(`box:c${o}`))return`box:c${o}`}function il(e,t){return pr(e)?[...uo]:e==="header"?["top","under","left","right"]:e==="crumbs"?["top","under"]:t==="side"?["left","right"]:["top","under","bottom"]}function ui(e,t){let o={top:[],under:["crumbs"],left:[],right:[],bottom:[]};return e==="side"?(o.top=["header"],o[t.side==="right"?"right":"left"]=["navigation"]):o.top=t.place==="below"?["header","navigation"]:["navigation","header"],{regions:o}}function ur(e,t){let o=[];for(let r of dr){let i=uo.filter(l=>e.regions[l].includes(r));i.length!==1?o.push(`${nl[r]} must sit in exactly one region`):il(r,t).includes(i[0])||o.push(`${nl[r]} can't go in ${vs[i[0]]}`)}let n=uo.flatMap(r=>e.regions[r]);for(let r of n)rl(r)||o.push(`There is no container "${r}"`);let s=n.filter(pr);new Set(s).size!==s.length&&o.push("A box shows twice"),s.length>8&&o.push("At most 8 boxes");for(let r of uo)new Set(e.regions[r]).size!==e.regions[r].length&&o.push(`A container shows twice in ${vs[r]}`);for(let[r,i]of Object.entries(e.sizes??{}))n.includes(r)||o.push(`Sizes for "${r}", which is not on the page`),typeof i?.width=="object"&&(i.width.px<200||i.width.px>2e3)&&o.push(`${cr(r)}: width runs 200 to 2000 px`),i?.minHeight!==void 0&&(i.minHeight<0||i.minHeight>800)&&o.push(`${cr(r)}: height runs 0 to 800 px`);for(let r of["left","right"]){let i=e.sideWidth?.[r];i!==void 0&&(i<140||i>480)&&o.push(`The ${r} side runs 140 to 480 px wide`)}return o}function Ed(e){let t=[];(e.regions.left.length||e.regions.right.length)&&t.push('.mwz-side > [class*="mw-c-"] { max-width: 100%; min-width: 0; }'),zn(e).length&&t.push(".mw-ubox { display: flex; flex-wrap: wrap; width: 100%; align-items: center; gap: var(--spacing-sm, 8px); padding: var(--spacing-sm, 8px); box-sizing: border-box; }");for(let[o,n]of Object.entries(e.sizes??{})){let s=[];n.width==="full"?s.push("width: 100%","max-width: none"):n.width&&s.push("width: 100%",`max-width: min(100%, ${n.width.px}px)`,"box-sizing: border-box"),n.align&&s.push(`margin-left: ${n.align==="start"?"0":"auto"}`,`margin-right: ${n.align==="end"?"0":"auto"}`),n.minHeight&&s.push(`min-height: ${n.minHeight}px`),s.length&&t.push(`.${ol(o)} { ${s.map(r=>`${r} !important`).join("; ")}; }`)}for(let o of["left","right"]){let n=e.sideWidth?.[o];n&&t.push(`@media (min-width: 601px) { .mwz-${o} { width: ${n}px; } .mw-navigation-side-${o} { --sidebar-width: ${n}px; --rail-width: ${n}px; } }`)}return t.join(`
`)}function hr(e,t){return e.replace(/<([a-zA-Z][\w-]*)(\s[^>]*)?>/,(o,n,s="")=>/\sclass=(["'])/.test(s)?`<${n}${s.replace(/\sclass=(["'])/,(r,i)=>` class=${i}${ol(t)} `)}>`:`<${n} class="${ol(t)}"${s}>`)}function $d(e){return zn(e).map(t=>`
<!--mw-box:${t}--><div class="mw-ubox">{{slot:${fn(t)}}}</div><!--/mw-box-->`).join("")}var Ld=/<!--mw-box:(box:c\d+)-->([\s\S]*?)<!--\/mw-box-->/g,hi={label:"Your box",template:"wrapper",blocks:{},default:[],axis:"row"};var Je=["header","navigation","index","postRow","profile","topicList","memberList","boardStats"],Ad={board:"Board name",nav:"Navigation",category:"Category headers",forum:"Forum titles",topic:"Topic titles",postname:"Names on posts",posttext:"Post text",profilename:"Profile names",membername:"Member list names"},Md={board:".mw-f-board, .mw-f-board a",nav:".mw-f-nav, .mw-f-nav a",category:".mw-f-category, .mw-f-category span",forum:".mw-f-forum, .mw-f-forum a",topic:".mw-f-topic, .mw-f-topic a",postname:".mw-f-postname, .mw-f-postname a",posttext:".postcolor",profilename:".mw-f-profilename",membername:".mw-f-membername, .mw-f-membername a"},Td={header:"Header",navigation:"Navigation and sidebar",category:"Category headers",forum:"Forums",topic:"Topics in a forum",post:"Posts",miniprofile:"Mini profiles on posts",profile:"Profiles",member:"Member list entries",stats:"Board stats"},mi=["topLeft","topRight","bottomRight","bottomLeft"],Od={topLeft:"Top left",topRight:"Top right",bottomRight:"Bottom right",bottomLeft:"Bottom left"},Rd=120,_d=["boxed","wide","full"],Pd={boxed:"Boxed",wide:"Wide",full:"Full screen"},al={boxed:["1200px","1100px"],wide:["1600px","1500px"],full:["100%","none"]},Id=["jcink","larger","largest"],zd={jcink:"Jcink's size",larger:"Larger",largest:"Largest"},Fd={larger:12,largest:14},Nd={post:"Pictures on posts",profile:"Profile pictures",member:"Member list pictures",small:"Small pictures (menu, last post, topic starter)"},Bd={square:"Square corners",rounded:"Rounded corners",circle:"Circle",arch:"Arch (rounded top)"},Dd={none:"No frame",thin:"Thin line",thick:"Thick line",double:"Double line",floating:"Floating line"},Hd={border:"Strong lines",accent:"Accent",link:"Links",text:"Text"},Vd={top:"Top",center:"Center",bottom:"Bottom"};var jd={both:"Icons and words",icons:"Icons only"},Wd={none:"No tile",round:"Round tile",soft:"Rounded square",square:"Square tile"},ll=[14,32];var cl=3,Ud=24;function Gd(e){return/^https:\/\/[^\s"'<>()\\]+$/.test(e)||e.length<=12&&!/[<>"'&\\`]/.test(e)}var Fn={newTopic:{label:"New Topic",macros:["A_POST"],size:"large"},reply:{label:"Add Reply",macros:["A_REPLY"],size:"large"},poll:{label:"New Poll",macros:["A_POLL"],size:"large"},closed:{label:"Closed",macros:["A_LOCKED_B","A_POLLONLY_B"],size:"large"},fastReply:{label:"Fast Reply",macros:["T_QREPLY"],size:"large"},topicOptions:{label:"Topic Options",macros:["T_OPTS"],size:"large"},addEvent:{label:"Add Event",macros:["CAL_NEWEVENT"],size:"large"},quote:{label:"Quote",macros:["P_QUOTE"],size:"small"},edit:{label:"Edit",macros:["P_EDIT"],size:"small"},delete:{label:"Delete",macros:["P_DELETE"],size:"small"},report:{label:"Report",macros:["P_REPORT"],size:"small"},pm:{label:"PM",macros:["P_MSG"],size:"small"},email:{label:"Email",macros:["P_EMAIL"],size:"small"},website:{label:"Website",macros:["P_WEBSITE"],size:"small"},card:{label:"Card",macros:["ADDRESS_CARD"],size:"small"}},fi=Object.keys(Fn),dl={words:"Words",emoji:"Emoji",both:"Emoji and words"},Zd=30;function gi(e){return e.length>=1&&e.length<=12&&!/[<>"'&\\`\s]/.test(e)}var Jt={portrait:"Portrait",name:"Character name",alias:"Writer's alias",group:"Member group",fields:"Character facts",stats:"Post count",date:"Post date",links:"Links",about:"About",history:"History",writer:"The writer (OOC)",allposts:"All posts link",fact:"Your own fact",link:"Your own link",image:"Header image",boardname:"Board name",tagline:"Tagline",text:"Your own words",quicklinks:"Board links",search:"Search bar",toggle:"Light and dark switch",divider:"Ornament divider",shaperect:"Box shape",shapecircle:"Circle shape",shapeline:"Line",ornline:"Ornament line",orncenter:"Ornament centerpiece",ornmark:"Ornament mark",orncorner:"Ornament corner",cattitle:"Category name",staff:"Staff team",heading:"Heading",home:"Home link",active:"Active topics link",newposts:"New posts link",members:"Member list link",statslink:"Stats link",help:"Help link",searchlink:"Search page link",account:"Account menu",settings:"Settings link",messages:"Messages link",admincp:"Admin CP link",modcp:"Mod CP link",switcher:"Account switcher",logout:"Log out link",login:"Log in link",register:"Register link",forumtitle:"Forum name",forumimage:"Forum image",namepanel:"Name panel",description:"Forum description",subforums:"Subforums",forumstats:"Topic and reply counts",lastpost:"Last post",lastavatar:"Last poster's picture",lasttopic:"Last post's topic",lastby:"Last poster's name",lastdate:"Last post's date",leader:"Dotted leader line",topictitle:"Topic title",prefix:"Prefix",newmark:"New posts mark",modbox:"Moderator checkbox",pages:"Page links",topicdesc:"Topic description",starter:"Started by",topicstats:"Reply and view counts",replies:"Reply count",views:"View count",statstitle:"Stats title",activity:"Activity box",statlinks:"Stats links",totalposts:"Total posts",totaltopics:"Total topics",totalmembers:"Total members",onlinecount:"Online now count",recordonline:"Most online record",onlinelist:"Who is online",onlinetoday:"Online today",birthdays:"Birthdays",newest:"Newest member",listlinks:"Online list links",stafflink:"Staff list link",report:"Report link",delete:"Delete button",edit:"Edit button",quote:"Quote button",quoteline:"Quote under the name",status:"Online status",pm:"Message link",filetab:"File tab (group and number)",listtitle:"Forum title",activeusers:"Who is reading",sort:"Sort options",mltitle:"Directory title",mlsearch:"Search form",pagestop:"Page links (top)",pagesbottom:"Page links (bottom)",welcome:"Welcome and picture",hits:"Visit count",subtitle:"Subforums heading",entrytab:"Entry number tab",iclabel:"In character label",ooclabel:"Out of character label",accountfacts:"Played by, joined and last active",oocnotes:"Out of character notes",linked:"Linked accounts",starteravatar:"Topic starter's picture",startername:"Topic starter's name",startdate:"Date the topic started",topiccount:"Topic count",forumposts:"Post count (forum)",viewing:"Who is viewing count",playedby:"Played by",joined:"Joined date",lastactive:"Last active",myavatar:"Your picture (menu)",myname:"Welcome with your name"},Nn={lastpost:["lastavatar","lasttopic","lastby","lastdate"],starter:["starteravatar","startername","startdate"],forumstats:["topiccount","forumposts","viewing"],accountfacts:["playedby","joined","lastactive"],welcome:["myavatar","myname"],activity:["totalposts","totaltopics","totalmembers","newest"]},mr={shaperect:"sh-rect",shapecircle:"sh-circle",shapeline:"sh-line"};var Kd=["botanical","celestial","deco","minimal"];var Xd={divider:"hd-divider"},yo=["fact","link","text"],qd={pill:"Pill",box:"Box",line:"Plain line"},Yd={pill:"Pill",button:"Button",text:"Plain text link"},a0=40,Jd=999;function ys(e){return e.length<=300&&/^(https:\/\/|\/|index\.php|\?)/.test(e)&&!/["'<>\s\\`]/.test(e)}var bi=400;function xs(e){return e.trim().length>0&&e.length<=bi&&!/[<>]/.test(e)}function ho(e){return e.trim().length>0&&e.length<=a0&&!/[<>]/.test(e)}var Ft=24,Qd=5;var ep=["blur","field","image","color","gradient","group"],tp={post:"Behind the portrait on posts",profile:"Behind the portrait on profiles",header:"Behind the header"},op={blur:"The portrait again, blurred",field:"A picture from each character's profile",image:"One picture for everyone",color:"A color",gradient:"A gradient",group:"The member's group color"},np={post:{section:"postRow",parts:["postRow.icon","postRow.jcink","postRow.side","postRow.top"]},profile:{section:"profile",parts:["profile.application","profile.cover","profile.jcink","profile.single","profile.split","profile.tabbed"]},header:{section:"header",parts:["header.arch","header.custom","header.foundation","header.jcink","header.hero","header.overlay","header.slim","header.split","header.tiny","header.words"]}},sp=["image","color","gradient"],en=24,mo=10,rp=99,Ge=400,pl=8,ks=64,l0=["navigation.foundation","navigation.jcink","navigation.none","navigation.centered","navigation.tworows","navigation.ribbons","navigation.dropdown","navigation.tabbed","navigation.sidebar","navigation.rail"],wi=(e,t)=>e==="header"||e==="navigation"&&l0.includes(t),vi={post:"Post text and signature",miniprofile:"Mini profile",boardmenu:"Board menu",moremenu:"More menu",tabs:"Tabs",closebutton:"Close button",guestbuttons:"Guest buttons",switchspot:"Account switcher",statsspot:"Stats"},Nt=48,gn=pl,fr=Ge,Ss=60,gr=1280;var c0=280,ip=e=>e===Nt?gr:c0,ap=-1,lp=6,yi=400,xo=["start","center","end"];var ul=/^[\w.-]+(~\d{1,2})?(\/[\w-]+)?@\d+(\.\d+)*$/;var Cs={text:{label:"Text",css:"var(--color-text)"},textMuted:{label:"Quiet text",css:"var(--color-text-light)"},accent:{label:"Accent",css:"var(--color-primary)"},onAccent:{label:"Text on accent",css:"var(--color-on-primary)"},link:{label:"Links",css:"var(--color-link)"},background:{label:"Page background",css:"var(--color-bg)"},surface:{label:"Panels",css:"var(--color-white)"},surfaceAlt:{label:"Boxes",css:"var(--color-accent)"},card:{label:"Cards",css:"var(--color-card-bg)"},border:{label:"Borders",css:"var(--color-border)"},borderStrong:{label:"Strong lines",css:"var(--color-border-dark)"},transparent:{label:"See-through",css:"transparent"}},cp={none:"As written",upper:"CAPITALS",lower:"lower case",title:"Each Word Capped",small:"Small capitals"},dp={left:"Left",center:"Center",right:"Right",justify:"Both edges"},hl={solid:"Solid",dashed:"Dashed",dotted:"Dotted",double:"Double",groove:"Grooved",ridge:"Ridged",inset:"Pressed in",outset:"Raised",none:"No border"},pp={soft:"Soft",glow:"Glow",offset:"Offset in the accent color",lift:"Lifted"},up=4,hp={wave:"Waves",scallop:"Scallops",zigzag:"Zigzag",torn:"Torn paper",steps:"Notches",drip:"Drips"},mp={bottom:"Bottom",top:"Top",both:"Top and bottom"},ml=[4,48],fp={dots:"Dots",lines:"Fine lines",stripes:"Wide stripes",grid:"Grid",crosshatch:"Crosshatch",grain:"Paper grain"};var br=[12,120],gp={square:"Square",portrait:"Tall (3 by 4)",tall:"Taller (2 by 3)",landscape:"Wide (4 by 3)",wide:"Wider (16 by 9)",banner:"Banner (3 by 1)",circle:"Circle",free:"Its own shape"},tn=[24,1200],bp={top:"Top",center:"Middle",bottom:"Bottom",left:"Left",right:"Right"},fl=80,wp=20,vp=4,yp=3,xp=80,wr=2e3,kp={cover:"Fill the box",contain:"Show it whole",auto:"Its own size"},Sp={none:"Once",both:"Tiled",x:"Across",y:"Down"},Cp={blur:{label:"Blur",min:0,max:20,unit:"px"},backdropBlur:{label:"Blur behind it",min:0,max:30,unit:"px"},rotate:{label:"Tilt",min:-15,max:15,unit:"\xB0"},brightness:{label:"Brightness",min:50,max:150,unit:"%"},contrast:{label:"Contrast",min:50,max:150,unit:"%"},saturate:{label:"Color strength",min:0,max:200,unit:"%"},grayscale:{label:"Gray",min:0,max:100,unit:"%"},sepia:{label:"Sepia",min:0,max:100,unit:"%"}};function gl(e){return e.length<=500&&/^https:\/\/[^\s]+$/.test(e)&&!/["'<>\\`()]/.test(e)}var bl=200;var Bn={cols:12,gapX:8,gapY:6,place:{}};function ki(e){return e.fine?{gapY:0,rowMin:pl,fine:!0}:{gapY:e.gapY,rowMin:e.rowMin}}var xi=(e,t,o,n)=>{let s=Math.round(Number(e));return Number.isFinite(s)?Math.max(t,Math.min(o,s)):n},Ep=e=>xo.includes(e)?e:void 0;function Si(e,t){if(!e)return null;let o=xi(e.c,1,t,0);if(!o)return null;let n={c:o,w:xi(e.w,1,t-o+1,1),r:xi(e.r,1,Ge,1),h:xi(e.h,1,Ge,1)},s=Ep(e.x),r=Ep(e.y);return s&&(n.x=s),r&&(n.y=r),n}var Dn=(e,t)=>e.c<t.c+t.w&&t.c<e.c+e.w&&e.r<t.r+t.h&&t.r<e.r+e.h,vr=e=>e.reduce((t,o)=>Math.max(t,o.r+o.h-1),0);function Hn(e){if(!e)return{attrs:"",style:""};let t=e.order!==void 0&&Number.isInteger(e.order)?Math.max(0,Math.min(99,e.order)):void 0;return{attrs:`${e.hide?'data-mw-phone="hide"':""}${t!==void 0?`${e.hide?" ":""}data-mw-po`:""}`,style:t!==void 0?`--mw-po:${t}`:""}}var Lp=`/* Phone rules: pieces hidden on phones, and the phone order. */
@media (max-width: 600px), (max-device-width: 600px) {
  [data-mw-phone~="hide"] {
    display: none !important;
  }

  [data-mw-po] {
    order: var(--mw-po);
  }
}
`;function Ap(e){return Object.values(e.layout?.boxes??{}).some(t=>t.pieces.some(o=>o.phone&&!o.hidden))}var $p=(e,t,o)=>e&&t?`${e}${o}${t}`:e||t;function Ci(e){let t=Hn(e.phone);if(!e.cell)return t;let o=u0(e.cell,e.layer);return{attrs:$p(o.attrs,t.attrs," "),style:$p(o.style,t.style,";")}}function Ei(e,t,o=!1){let n=`--mw-cols:${e.cols};--mw-rows:${e.rows};--mw-gx:${e.gapX}px;--mw-gy:${e.gapY}px;--mw-rmin:${e.rowMin}px${p0(e)}`;return`<div class="mw-grid${e.fill?" mw-grid-fill":""}${o?" mw-grid-plain":""}"${t?` data-mw-grid="${t}"`:""} style="${n}">`}var d0=40;function p0(e){if(e.fill||e.fine)return"";let t=vr(e.cells),o=new Set;for(let r of e.cells)for(let i=r.r;i<r.r+r.h;i++)o.add(i);let n=[],s=!1;for(let r=1;r<=t;r++)o.has(r)?n.push("minmax(var(--mw-rmin, 0px), auto)"):(n.push(`${Math.max(d0,e.rowMin)}px`),s=!0);return s?`;--mw-trows:${n.join(" ")}`:""}function u0(e,t=0){return{attrs:`data-mw-cell${e.x?` data-mw-x="${e.x}"`:""}${e.y?` data-mw-y="${e.y}"`:""}`,style:`--mw-c:${e.c};--mw-w:${e.w};--mw-r:${e.r};--mw-h:${e.h}${t?`;z-index:${Math.round(t)}`:""}`}}function wl(e,t,o=12){let n={};if(t==="column")e.forEach((r,i)=>n[r]={c:1,w:o,r:i+1,h:1});else for(let r=0,i=1;r<e.length;r+=o,i++){let l=e.slice(r,r+o),a=Math.floor(o/l.length),c=1;l.forEach((d,p)=>{let u=p===l.length-1?o-c+1:a;n[d]={c,w:u,r:i,h:1},c+=u})}let s=Object.values(n).reduce((r,i)=>Math.max(r,i.r+i.h-1),1);return{cols:o,rows:s,cells:n}}function $i(e,t,o,n=[]){let s=e[t];return s?s.fits.includes(o):n.includes(o)}var gt="main",Mp=e=>`${e}/${gt}`;var yr=e=>!!e&&/^(?:main|top|c[123]|bottom|mini)$/.test(e);var vl=(e,t)=>!t||!e.who||e.who===t,on=(e,t)=>!e.who||!t.who||e.who===t.who,tt=e=>e.cols??Nt,Vn={myavatar:{w:2,ratio:1}},yl=["plate","namepanel","blocks"],h0=e=>typeof e.entry=="string"?e.entry:e.entry.kind,ye=e=>yl.includes(h0(e));var Tp=["boardname","tagline","text","link","fact","quicklinks","staff","myname"],Dt=e=>e.layer??(ye(e)?ap:0);function Ct(e,t=Nt){let o=Math.max(1,Math.min(t,Math.round(e.w))),n=Math.max(1,Math.min(fr,Math.round(e.h))),s=Math.max(0,Math.min(t-o,Math.round(e.x))),r=Math.max(0,Math.min(fr-n,Math.round(e.y)));return{x:s,y:r,w:o,h:n}}var Op=(e,t)=>e.x<t.x+t.w&&t.x<e.x+e.w,xl=(e,t)=>e.x>=t.x&&e.y>=t.y&&e.x+e.w<=t.x+t.w&&e.y+e.h<=t.y+t.h,Bt=e=>e.y+e.h;function bn(e,t){let o=e.pieces.find(n=>n.id===t);return!o||!ye(o)?[]:e.pieces.filter(n=>n.id!==t&&!n.hidden&&xl(n.frame,o.frame)).map(n=>n.id)}function kl(e,t,o){let n=e.find(d=>d.id===t);if(!n)return e;let s=Bt(n.frame)-Bt(o);if(s<=0)return e;let r=e.map(d=>({...d,frame:{...d.frame}})),i=new Map(e.map(d=>[d.id,d.frame])),l=new Set([t]),a=[{...o,x:n.frame.x,w:n.frame.w}],c=d=>{l.add(d.id),a.push(i.get(d.id)),d.frame.y+=s};for(;a.length;){let d=a.shift();for(let p of r){if(l.has(p.id)||p.hidden||!on(p,n))continue;let u=i.get(p.id);if(!(u.y<Bt(d)||!Op(u,d))&&(c(p),ye(p)))for(let h of bn({pieces:e},p.id)){let f=r.find(m=>m.id===h);l.has(h)||c(f)}}}return r}function Rp(e,t){let o=e.map(i=>({...i,frame:{...i.frame}})),n=new Set(o.filter(ye).flatMap(i=>[i.id,...bn({pieces:o},i.id)])),s=(i,l)=>o.some(a=>a!==l&&!a.hidden&&on(a,l)&&a.frame.x<i.x+i.w&&i.x<a.frame.x+a.frame.w&&a.frame.y<i.y+i.h&&i.y<a.frame.y+a.frame.h),r=o.filter(i=>!i.hidden&&!n.has(i.id)&&on(i,t)&&i.frame.y>=Bt(t.frame)&&Op(i.frame,t.frame)).sort((i,l)=>i.frame.y-l.frame.y||i.frame.x-l.frame.x);for(let i of r){let l=0;for(let a=1;a<=t.frame.h&&i.frame.y-a>=0&&!s({...i.frame,y:i.frame.y-a},i);a++)l=a;i.frame.y-=l}return o}function _p(e){return e.map((t,o)=>({p:t,i:o})).sort((t,o)=>Dt(t.p)-Dt(o.p)||Number(ye(o.p))-Number(ye(t.p))||t.i-o.i).map(t=>t.p)}function Ro(e){let t=e.pieces.filter(a=>!a.hidden),o=(a,c)=>a.frame.y-c.frame.y||a.frame.x-c.frame.x,n=new Map,s=t.filter(ye).sort((a,c)=>c.frame.w*c.frame.h-a.frame.w*a.frame.h);for(let a of s)for(let c of bn(e,a.id))n.set(c,a.id);let r=[],i=a=>{r.push(a.id);for(let c of t.filter(d=>n.get(d.id)===a.id).sort(o))i(c)};for(let a of t.filter(c=>!n.has(c.id)).sort(o))i(a);let l=new Map(t.map(a=>[a.id,a.phone?.order]));return[...l.values()].some(a=>a!==void 0)?r.map((a,c)=>({id:a,k:l.get(a)??c,i:c})).sort((a,c)=>a.k-c.k||a.i-c.i).map(a=>a.id):r}function xr(e,t){let o=Math.max(0,...e.pieces.filter(n=>!n.hidden&&vl(n,t)).map(n=>Bt(n.frame)));return Math.max(o,e.height??0)}function kr(e,t){return ye(e)?Math.max(-mo,Math.min(-1,t)):Math.max(0,Math.min(mo,t))}var Es=Nt;var oo=["c1","c2","c3"],Ht=["top","c1","c2","c3","bottom","mini"],Po={top:"Top bar",c1:"First column",c2:"Second column",c3:"Third column",bottom:"Bottom bar",mini:"Mini profile"},Pp=12,Io=(e,t)=>t==="mini"?"mini_profile":e,wn=(e,t)=>e==="mini"==(t==="mini"),_o=8,Sl={postRow:"post_row",profile:"profile",index:"forum_row",topicList:"topic_row",memberList:"memberlist_row",boardStats:"board_stats"},m0=["postRow.foundation","postRow.side","postRow.top","postRow.editorial","profile.single","profile.split","index.foundation","index.cards","index.contents","index.feature","index.grid","index.rows","topicList.cards","topicList.compact","topicList.foundation","topicList.timeline","memberList.foundation","memberList.playbill","memberList.portraits","boardStats.gazette","boardStats.medallions","boardStats.strip","boardStats.widget","boardStats.foundation"],$s=e=>m0.includes(e),Ip=e=>Ht.includes(e),zp=(e,t)=>`${e}/${t}`,f0=["post","miniprofile","fields","about","history","writer","oocnotes","accountfacts","description","subforums","onlinelist","onlinetoday","birthdays"],g0=e=>typeof e.entry=="string"?e.entry:e.entry.kind,zo=e=>f0.includes(g0(e));function Fo(e,t){return Ht.filter(o=>!!e?.[zp(t,o)])}function Li(e,t){return oo.flatMap(o=>{let n=e?.[zp(t,o)];return n?[tt(n)]:[]})}function Cl(e,t,o){if(t<0||t>=e.length-1)return e;let n=e[t],s=e[t+1],r=Math.max(_o-n,Math.min(s-_o,Math.round(o))),i=[...e];return i[t]=n+r,i[t+1]=s-r,i}function Fp(e,t){return{...e,cols:t,pieces:e.pieces.map(o=>({...o,frame:Ct(o.frame,t)}))}}var b0=e=>[e.y,Bt(e)-1];function El(e,t,o,n=!1){let s={...o},r=!1,i=e.pieces.find(l=>l.id===t);for(let l=0;l<20;l++){let a=e.pieces.find(c=>{if(c.id===t||c.hidden||!zo(c)||i&&!on(i,c))return!1;let d=s.x<c.frame.x+c.frame.w&&c.frame.x<s.x+s.w,[p,u]=b0(c.frame);return s.y<=u&&p<Bt(s)&&(d||n)});if(!a)break;s={...s,y:Bt(a.frame)},r=!0}return{frame:s,moved:r}}function Np(e,t,o){let n=new Set(e.pieces.filter(l=>!l.hidden&&zo(l)).map(l=>Bt(l.frame)));if(!n.size)return;let s=[],r=0,i=()=>{r&&s.push(r===1?`${o}px`:`repeat(${r}, ${o}px)`),r=0};for(let l=1;l<=t;l++)n.has(l)?(i(),s.push(`minmax(${o}px, auto)`)):r++;return i(),s.join(" ")}var Ai=/^[a-z][a-z0-9-]{0,31}$/,As=/^c\d+$/,w0=19,ko=/^([a-z][a-z0-9-]{0,31})~([2-9]|1[0-9])$/,v0=e=>ko.exec(e)?.[1]??e,Mi=/^[\w.-]+(?:\/[\w-]+)?(?:~\d{1,2})?@\d{1,3}(?:\.\d{1,3}){0,15}$/,ke=e=>e.startsWith("el:")&&Mi.test(e.slice(3)),jn="el",Vt=(e,t)=>`slot:${e}/${t}`;var No=e=>e.pieces.filter(t=>!t.hidden),So=e=>e.pieces.filter(t=>t.hidden),y0=e=>e.pieces.some(t=>t.hidden)?{...e,pieces:No(e)}:e,pt=e=>typeof e=="string"?e:e.kind,Ve=e=>typeof e=="string",x0=e=>yo.includes(e),fo=(e,t)=>t.block??e.blocks[pt(t.entry)];function Cr(e,t,o){let n=pt(o.entry),s=fo(t,o);if(!s)return`does not take "${n}"`;if(!e.scope)return t.kinds.includes(n)&&!o.block?null:`does not take "${n}"`;let r=e.scope[s];return r?r.kind!==n?`block "${s}" is not a ${n}`:$i(e.scope,s,t.template)?null:`"${n}" cannot go in ${t.template}`:`has no block "${s}"`}function Bo(e,t){return t==="wrapper"&&(e==="header"||e==="navigation")?"wrapper":`${e}:${t}`}var vn=(e,t)=>e.r-t.r||e.c-t.c,k0=e=>e.reduce((t,o)=>Math.max(t,o.r+o.h-1),0);function Ls(e){let t={cols:e.cols,gapX:e.gapX??12,gapY:e.gapY??8,rowMin:e.rowMin??0};return e.rows&&(t.rows=e.rows),t}function Ti(e,t,o,n=s=>s.cell){let s=[],r=[];e.forEach((i,l)=>{let a=n(i,l),c=Si(a!==void 0?a:o[pt(i.entry)],t);c&&!s.some(d=>Dn(d.cell,c))?s.push({...i,cell:c}):r.push(i)});for(let i of r){let l=k0(s.map(a=>a.cell))+1;l>Ge||s.push({...i,cell:{c:1,w:t,r:l,h:1}})}return s.sort((i,l)=>vn(i.cell,l.cell))}function Er(e,t){let o=No(e).map(({cell:p,layer:u,...h})=>h),n=So(e).map(({cell:p,layer:u,...h})=>h);if(t.grid)return{pieces:[...Ti(o,t.grid.cols,t.grid.place,()=>{}),...n],grid:Ls(t.grid)};let s=t.layout??wl(t.default,t.axis),r=o.filter(p=>Ve(p.entry)).map(p=>p.id),i=t.default.filter(p=>r.includes(p)),a=r.every((p,u)=>p===i[u]&&s.cells[p])?s:wl(o.map(p=>p.id),t.axis,s.cols),c=o.reduce((p,u)=>a.cells[u.id]?Math.max(p,a.cells[u.id].r+a.cells[u.id].h-1):p,0),d=o.map(p=>({...p,cell:{...a.cells[p.id]??{c:1,w:s.cols,r:++c,h:1}}}));return d.sort((p,u)=>vn(p.cell,u.cell)),{pieces:[...d,...n],grid:{...Ls(Bn),cols:s.cols}}}function Do(e){let t=e.default.map(o=>({id:o,entry:o}));return e.grid?{pieces:Ti(t,e.grid.cols,e.grid.place,()=>{}),grid:Ls(e.grid)}:{pieces:t}}function no(e,t,o,n){let s=e.parts[t];return(s&&e.layout?.boxes[Vt(s.part,n)])??Do(o)}function S0(e,t){let o=e.parts[t],n={};if(!o)return n;let s=`slot:${o.part}/`;for(let[r,i]of Object.entries(e.layout?.boxes??{}))r.startsWith(s)&&(n[r.slice(s.length)]=i);return n}function Ms(e,t){let o=e.parts[t],n=Object.fromEntries(Object.entries(S0(e,t)).map(([a,c])=>[a,y0(c)])),s=e.layout?.canvases?.[`${o.part}/main`],r=Object.keys(n).length?{...o,slots:n}:o,i=Object.fromEntries(Ht.flatMap(a=>{let c=e.layout?.canvases?.[`${o.part}/${a}`];return c?[[a,c]]:[]})),l=Object.keys(i).length?{...r,zones:i}:r;return s?{...l,canvas:s}:l}function Sr(e,t,o){if(o){e.layout??={boxes:{}},e.layout.boxes[t]=o;return}e.layout&&(delete e.layout.boxes[t],Oi(e.layout)&&delete e.layout)}var Oi=e=>!Object.keys(e.boxes).length&&!e.page&&!Object.keys(e.canvases??{}).length;function Ri(e){let t=new Set(Object.values(e.parts).map(s=>s?.part)),o=s=>{let r=/^([\w-]+\.[\w-]+)\//.exec(s)?.[1];return!!r&&!t.has(r)};for(let s of Object.keys(e.layout?.boxes??{})){let r=/^slot:([^/]+)\//.exec(s);if(r&&!t.has(r[1])||s.startsWith("el:")&&o(s.slice(3))){Sr(e,s,null);continue}let i=e.layout.boxes[s];i.pieces.some(l=>ke(l.id)&&o(l.id.slice(3)))&&Sr(e,s,{...i,pieces:i.pieces.filter(l=>!(ke(l.id)&&o(l.id.slice(3))))})}let n=e.layout?.canvases;if(n){for(let s of Object.keys(n))t.has(s.slice(0,s.lastIndexOf("/")))||delete n[s];Object.keys(n).length||delete e.layout.canvases,Oi(e.layout)&&delete e.layout}}function go(e,t){let o=zn(e.layout?.page),n=e.parts.header?.part,s=n?t.parts[n]:void 0;if(!o.length||!n||!s||o.every(i=>s.slots[fn(i)]))return t;let r={...s.slots};for(let i of o)r[fn(i)]={...hi,kinds:[],blocks:{},default:[]};return{...t,parts:{...t.parts,[n]:{...s,slots:r}}}}function jt(e,t){let o=go(e,t),n=new Map;for(let s of Je){let r=e.parts[s],i=r&&o.parts[r.part];if(!(!r||!i))for(let[l,a]of Object.entries(i.slots)){let c=Bo(s,a.template),d=n.get(c)??[];d.push({section:s,slot:l,def:a,arrangement:no(e,s,a,l)}),n.set(c,d)}}return n}function C0(e){let t=new Map;for(let o of e)for(let n of o.def.default)t.set(n,(t.get(n)??0)+1);return t}function _i(e){let t=0;for(let o of e){let n=/^c(\d+)$/.exec(o.id);n&&(t=Math.max(t,Number(n[1])))}return`c${t+1}`}function Pi(e,t){let o=new Set(e.map(n=>n.id));if(!o.has(t))return t;for(let n=2;n<=w0;n++)if(!o.has(`${t}~${n}`))return`${t}~${n}`;return null}var Ts=e=>e.flatMap(t=>t.arrangement.pieces),E0=e=>e==="post_row"||e==="mini_profile"?["post_row","mini_profile"]:[e],Ii=(e,t)=>e.elements?.[t.replace(/~\d{1,2}@/,"@")];function $0(e,t,o){let n=o.split("@")[0],s=n.replace(/~\d{1,2}$/,""),r=/~(\d{1,2})$/.exec(n)?.[1];for(let[,i]of jt(e,t))for(let{def:l,arrangement:a}of i)for(let c of a.pieces)if(fo(l,c)===s&&(r?c.id.endsWith(`~${r}`):!ko.test(c.id)))return l.template;return null}function $r(e,t,o,n,s,r){let i=Ii(t,o);if(!i)return`has no element ${o}`;if(!i.movable)return"stays where it is";if(!i.fits.includes(r.template))return`cannot go in ${r.template}`;let l=i.home??$0(e,t,o);return l&&!E0(l).includes(r.template)?`stays in ${l}`:i.inner?.includes(`${n}/${s}`)||i.home===null&&i.inner?.includes(s)?"cannot move inside itself":i.stay&&!i.stay.includes(`${n}/${s}`)?"is read by a script where it is":null}function Lr(e,t){for(let[o,n]of Object.entries(e.layout?.boxes??{})){let s=n.pieces.find(r=>r.id===`el:${t}`);if(s)return{key:o,piece:s}}return null}function zi(e,t,o){let n=go(e,t),s=[],r=new Map;for(let a of Je){let c=e.parts[a];if(!c)continue;let d=n.parts[c.part];if(!d){s.push(`${a}: unknown part ${c.part}`);continue}d.section!==a&&s.push(`${a}: ${c.part} is a ${d.section} part`),r.set(c.part,a)}for(let a of Object.keys(e.layout?.boxes??{})){if(a.startsWith("el:")){ke(a)||s.push(`unknown box "${a}"`);continue}let c=/^slot:([^/]+)\/([\w-]+)$/.exec(a);c?r.has(c[1])?n.parts[c[1]]?.slots[c[2]]||s.push(`${c[1]} has no slot "${c[2]}"`):s.push(`box "${a}": ${c[1]} is not picked`):s.push(`unknown box "${a}"`)}for(let[a,c]of jt(e,n)){if(o&&!o.has(a))continue;let{kept:d}=$l(e,c);s.push(...L0(a,d,n,c))}let i=new Set;for(let[a,c]of Object.entries(e.layout?.boxes??{})){let d=/^slot:([^/]+)\/([\w-]+)$/.exec(a);for(let p of c.pieces){if(!ke(p.id))continue;i.has(p.id)&&s.push(`"${p.id}" sits in two boxes`),i.add(p.id);let u=d?n.parts[d[1]]?.slots[d[2]]:void 0;if(d&&u&&n.elements){let h=$r(e,n,p.id.slice(3),d[1],d[2],u);h&&s.push(`${a}: ${p.id} ${h}`)}!d&&!p.hidden&&s.push(`${a}: elements only rest hidden here`)}}for(let[a,c]of Object.entries(e.layout?.canvases??{}))for(let d of c.pieces)ke(d.id)&&(i.has(d.id)&&s.push(`"${d.id}" sits in two boxes`),i.add(d.id),n.elements&&!n.elements[d.id.slice(3).replace(/~\d{1,2}@/,"@")]&&s.push(`canvas ${a}: ${d.id} is no element`));let l=e.layout?.page;return l&&s.push(...ur(l,Wn(e,n))),s}function Wn(e,t){let o=e.parts.navigation;return o&&t.parts[o.part]?.options?.includes("side")?"side":"bar"}function Bp(e,t){let o=e.layout?.page;if(!o||!ur(o,Wn(e,t)).length)return;let n=e.parts.navigation?.modifiers??{};o.regions=ui(Wn(e,t),{place:n.place,side:n.side}).regions}function $l(e,t){let o=l=>e.layout?.canvases?.[`${e.parts[l]?.part}/main`],n=l=>Ht.flatMap(a=>e.layout?.canvases?.[`${e.parts[l]?.part}/${a}`]??[]),s=l=>!!Sl[l.section]&&Ht.some(a=>!!e.layout?.canvases?.[`${e.parts[l.section]?.part}/${a}`]&&Io(Sl[l.section],a)===l.def.template),r=l=>s(l)||!!o(l.section)&&l.def.template==="wrapper"&&!/^box-/.test(l.slot)&&!l.def.list,i=[...new Set(t.filter(r).map(l=>l.section))];return{kept:t.filter(l=>!r(l)),drawn:i.flatMap(l=>[...o(l)?.pieces??[],...n(l).flatMap(a=>a.pieces)].map(a=>a.id))}}function L0(e,t,o,n=t){let s=[],r=C0(n),i=new Map,l=new Set;for(let{section:a,slot:c,def:d,arrangement:p}of t){let u=`${a}/${c}`,h=p.pieces;h.length>Ft&&s.push(`${u}: more than ${Ft} pieces`);let f=new Set;for(let m of h){let g=pt(m.entry);if(ke(m.id)||g===jn){(!ke(m.id)||g!==jn)&&s.push(`${u}: element piece "${m.id}" is malformed`),f.has(m.id)&&s.push(`${u}: id "${m.id}" is used twice`),f.add(m.id);continue}let v=Cr(o,d,m);v&&s.push(`${u}: ${v}`),m.block&&m.block===d.blocks[g]&&s.push(`${u}: "${m.id}" names the block it has anyway`),Ve(m.entry)?(x0(g)&&s.push(`${u}: "${g}" needs its settings`),(v0(m.id)!==g||!(Ai.test(m.id)||ko.test(m.id)))&&s.push(`${u}: piece "${g}" has id "${m.id}"`),m.id!==g&&o.scope?.[fo(d,m)??""]?.copyable===!1&&s.push(`${u}: "${g}" cannot be copied`),i.set(m.id,(i.get(m.id)??0)+1)):(As.test(m.id)||s.push(`${u}: buyer-made piece has id "${m.id}"`),l.has(m.id)&&s.push(`${e}: id "${m.id}" is used twice`),l.add(m.id),m.settings&&s.push(`${u}: "${m.id}" takes no settings`)),f.has(m.id)&&s.push(`${u}: id "${m.id}" is used twice`),f.add(m.id)}for(let m of p.pieces){let g=m.phone;g&&(!g.hide&&g.order===void 0&&s.push(`${u}: "${m.id}" has an empty phone rule`),g.order!==void 0&&!(Number.isInteger(g.order)&&g.order>=0&&g.order<=rp)&&s.push(`${u}: "${m.id}" has phone order ${g.order}`))}if(p.grid){let m=p.grid;m.cols>=1&&m.cols<=en||s.push(`${u}: ${m.cols} columns`),m.rows!==void 0&&!(m.rows>=1&&m.rows<=Ge)&&s.push(`${u}: ${m.rows} rows`),m.gapX>=0&&m.gapX<=ks&&m.gapY>=0&&m.gapY<=ks||s.push(`${u}: gaps out of range`),m.rowMin>=0&&m.rowMin<=yi||s.push(`${u}: row height out of range`),p.lined&&s.push(`${u}: a grid cannot be lined up`);let g=No(p);g.forEach((y,b)=>{let w=y.cell;if(!w)return s.push(`${u}: "${y.id}" has no cell`);(w.c<1||w.w<1||w.c+w.w-1>m.cols||w.r<1||w.h<1||w.r+w.h-1>Ge)&&s.push(`${u}: "${y.id}" sits outside the grid`);let k=g[b-1]?.cell;k&&vn(k,w)>0&&s.push(`${u}: pieces are not in reading order`)});for(let y of So(p)){let b=y.cell;b&&(b.c<1||b.w<1||b.c+b.w-1>m.cols||b.r<1||b.h<1||b.r+b.h-1>Ge)&&s.push(`${u}: "${y.id}" sits outside the grid`)}for(let y of p.pieces)y.layer!==void 0&&!(Number.isInteger(y.layer)&&Math.abs(y.layer)<=mo)&&s.push(`${u}: "${y.id}" has layer ${y.layer}`);let v=p.pieces.findIndex(y=>y.hidden);v>=0&&p.pieces.slice(v).some(y=>!y.hidden)&&s.push(`${u}: hidden pieces come last`)}else{for(let m of p.pieces)m.cell&&s.push(`${u}: "${m.id}" has a cell in a flow spot`);for(let m of p.pieces)m.layer!==void 0&&s.push(`${u}: "${m.id}" has a layer in a flow spot`)}}for(let[a,c]of i)c>Math.max(1,r.get(a)??0)&&s.push(`${e}: "${a}" shows ${c} times`);return s}var yn=class extends Error{},Dp=(e,t)=>Wn(e,t);function Fi(e,t){if(e.layout?.page)return e.layout.page;let o=e.parts.navigation?.modifiers??{};return ui(Dp(e,t),{place:o.place,side:o.side})}var A0=(e,t)=>JSON.stringify(e)===JSON.stringify(t);function M0(e,t,o){o.sizes&&!Object.keys(o.sizes).length&&delete o.sizes,o.sideWidth&&!Object.keys(o.sideWidth).length&&delete o.sideWidth;let{page:n,...s}=e.layout??{boxes:{}},r={...e,layout:s};if(!o.sizes&&!o.sideWidth&&A0(o.regions,Fi(r,t).regions)){e.layout&&(delete e.layout.page,Object.keys(e.layout.boxes).length||delete e.layout);return}e.layout??={boxes:{}},e.layout.page=o}function Hp(e,t,o,n){let s=Dp(e,o),r=structuredClone(Fi(e,o));switch(t.t){case"region":{if(!il(t.container,s).includes(t.region))throw new yn(`${cr(t.container)} can't go in ${vs[t.region]}`);for(let a of uo)r.regions[a]=r.regions[a].filter(c=>c!==t.container);let l=r.regions[t.region];if(l.splice(Math.max(0,Math.min(t.index,l.length)),0,t.container),t.container==="navigation"&&s==="side"){let a=e.parts.navigation;a.modifiers={...a.modifiers,side:t.region}}n.push(`${cr(t.container)} moved to ${vs[t.region]}`);break}case"size":{let l={...r.sizes??{}};t.size&&Object.keys(t.size).length?l[t.container]=t.size:delete l[t.container],r.sizes=l;break}case"addBox":{let l=Cd(r);if(!l)throw new yn("A page holds 8 boxes at most");let a=r.regions[t.region];a.splice(Math.max(0,Math.min(t.index,a.length)),0,l),n.push(`A new box in ${vs[t.region]}`);break}case"removeBox":{if(!uo.some(d=>r.regions[d].includes(t.container)))throw new yn("That box is not on the page");let l=e.parts.header?.part,a=l?Vt(l,fn(t.container)):"",c=e.layout?.boxes[a];if(c&&No(c).length)throw new yn("Move its pieces out first");for(let d of uo)r.regions[d]=r.regions[d].filter(p=>p!==t.container);r.sizes&&delete r.sizes[t.container],c&&delete e.layout.boxes[a];break}case"sideWidth":{let l={...r.sideWidth??{}};t.px===null?delete l[t.side]:l[t.side]=Math.round(t.px),r.sideWidth=l;break}}let i=ur(r,s);if(i.length)throw new yn(i[0]);M0(e,o,r)}var Vp=e=>e instanceof yn;function Ni(e){let t=/^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(e);if(!t)throw new Error(`Not a 6-digit hex color: ${e}`);return{r:parseInt(t[1],16),g:parseInt(t[2],16),b:parseInt(t[3],16)}}function Os(e){let t=e/255;return t<=.04045?t/12.92:Math.pow((t+.055)/1.055,2.4)}function Ll(e){let{r:t,g:o,b:n}=Ni(e);return .2126*Os(t)+.7152*Os(o)+.0722*Os(n)}function nt(e,t){let o=Ll(e),n=Ll(t),[s,r]=o>=n?[o,n]:[n,o];return(s+.05)/(r+.05)}function Rs(e){let{r:t,g:o,b:n}=Ni(e),s=Os(t),r=Os(o),i=Os(n),l=(s*.4124+r*.3576+i*.1805)/.95047,a=s*.2126+r*.7152+i*.0722,c=(s*.0193+r*.1192+i*.9505)/1.08883,d=f=>f>.008856?Math.cbrt(f):7.787*f+16/116,p=d(l),u=d(a),h=d(c);return{l:116*u-16,a:500*(p-u),b:200*(u-h)}}function jp({r:e,g:t,b:o}){let n=s=>Math.round(Math.max(0,Math.min(255,s))).toString(16).padStart(2,"0");return`#${n(e)}${n(t)}${n(o)}`}function Ho(e,t,o){let n=Ni(e),s=Ni(t);return jp({r:n.r+(s.r-n.r)*o,g:n.g+(s.g-n.g)*o,b:n.b+(s.b-n.b)*o})}function _s(e,t,o=4.5){let s=t.every(r=>Ll(r)<.18)?"#ffffff":"#000000";for(let r=0;r<=100;r++){let i=Ho(e,s,r/100);if(t.every(l=>nt(i,l)>=o))return i}return s}function Un(e,t,o,n=4.5){for(let s=0;s<=100;s++){let r=Ho(e,o,s/100);if(t.every(i=>nt(r,i)>=n))return r}return null}function Bi(e){let t=(e.l+16)/116,o=t+e.a/500,n=t-e.b/200,s=u=>u**3>.008856?u**3:(u-16/116)/7.787,r=s(o)*.95047,i=s(t),l=s(n)*1.08883,a=[r*3.2406+i*-1.5372+l*-.4986,r*-.9689+i*1.8758+l*.0415,r*.0557+i*-.204+l*1.057],[c,d,p]=a.map(u=>{let h=Math.max(0,Math.min(1,u));return 255*(h<=.0031308?12.92*h:1.055*h**(1/2.4)-.055)});return jp({r:c,g:d,b:p})}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Wp=class extends Event{constructor(e){super("wa-tab-hide",{bubbles:!0,cancelable:!1,composed:!0}),this.detail=e}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Up=class extends Event{constructor(e){super("wa-tab-show",{bubbles:!0,cancelable:!1,composed:!0}),this.detail=e}};/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Di=globalThis,Hi=Di.ShadowRoot&&(Di.ShadyCSS===void 0||Di.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Al=Symbol(),Gp=new WeakMap,Ar=class{constructor(t,o,n){if(this._$cssResult$=!0,n!==Al)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=o}get styleSheet(){let t=this.o,o=this.t;if(Hi&&t===void 0){let n=o!==void 0&&o.length===1;n&&(t=Gp.get(o)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),n&&Gp.set(o,t))}return t}toString(){return this.cssText}},Zp=e=>new Ar(typeof e=="string"?e:e+"",void 0,Al),Se=(e,...t)=>{let o=e.length===1?e[0]:t.reduce((n,s,r)=>n+(i=>{if(i._$cssResult$===!0)return i.cssText;if(typeof i=="number")return i;throw Error("Value passed to 'css' function must be a 'css' function result: "+i+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(s)+e[r+1],e[0]);return new Ar(o,e,Al)},Kp=(e,t)=>{if(Hi)e.adoptedStyleSheets=t.map(o=>o instanceof CSSStyleSheet?o:o.styleSheet);else for(let o of t){let n=document.createElement("style"),s=Di.litNonce;s!==void 0&&n.setAttribute("nonce",s),n.textContent=o.cssText,e.appendChild(n)}},Ml=Hi?e=>e:e=>e instanceof CSSStyleSheet?(t=>{let o="";for(let n of t.cssRules)o+=n.cssText;return Zp(o)})(e):e;/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var{is:T0,defineProperty:O0,getOwnPropertyDescriptor:R0,getOwnPropertyNames:_0,getOwnPropertySymbols:P0,getPrototypeOf:I0}=Object,Vi=globalThis,Xp=Vi.trustedTypes,z0=Xp?Xp.emptyScript:"",F0=Vi.reactiveElementPolyfillSupport,Mr=(e,t)=>e,Tr={toAttribute(e,t){switch(t){case Boolean:e=e?z0:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,t){let o=e;switch(t){case Boolean:o=e!==null;break;case Number:o=e===null?null:Number(e);break;case Object:case Array:try{o=JSON.parse(e)}catch{o=null}}return o}},ji=(e,t)=>!T0(e,t),qp={attribute:!0,type:String,converter:Tr,reflect:!1,useDefault:!1,hasChanged:ji};Symbol.metadata??=Symbol("metadata"),Vi.litPropertyMetadata??=new WeakMap;var nn=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,o=qp){if(o.state&&(o.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((o=Object.create(o)).wrapped=!0),this.elementProperties.set(t,o),!o.noAccessor){let n=Symbol(),s=this.getPropertyDescriptor(t,n,o);s!==void 0&&O0(this.prototype,t,s)}}static getPropertyDescriptor(t,o,n){let{get:s,set:r}=R0(this.prototype,t)??{get(){return this[o]},set(i){this[o]=i}};return{get:s,set(i){let l=s?.call(this);r?.call(this,i),this.requestUpdate(t,l,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??qp}static _$Ei(){if(this.hasOwnProperty(Mr("elementProperties")))return;let t=I0(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(Mr("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(Mr("properties"))){let o=this.properties,n=[..._0(o),...P0(o)];for(let s of n)this.createProperty(s,o[s])}let t=this[Symbol.metadata];if(t!==null){let o=litPropertyMetadata.get(t);if(o!==void 0)for(let[n,s]of o)this.elementProperties.set(n,s)}this._$Eh=new Map;for(let[o,n]of this.elementProperties){let s=this._$Eu(o,n);s!==void 0&&this._$Eh.set(s,o)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){let o=[];if(Array.isArray(t)){let n=new Set(t.flat(1/0).reverse());for(let s of n)o.unshift(Ml(s))}else t!==void 0&&o.push(Ml(t));return o}static _$Eu(t,o){let n=o.attribute;return n===!1?void 0:typeof n=="string"?n:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),this.renderRoot!==void 0&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){let t=new Map,o=this.constructor.elementProperties;for(let n of o.keys())this.hasOwnProperty(n)&&(t.set(n,this[n]),delete this[n]);t.size>0&&(this._$Ep=t)}createRenderRoot(){let t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Kp(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,o,n){this._$AK(t,n)}_$ET(t,o){let n=this.constructor.elementProperties.get(t),s=this.constructor._$Eu(t,n);if(s!==void 0&&n.reflect===!0){let r=(n.converter?.toAttribute!==void 0?n.converter:Tr).toAttribute(o,n.type);this._$Em=t,r==null?this.removeAttribute(s):this.setAttribute(s,r),this._$Em=null}}_$AK(t,o){let n=this.constructor,s=n._$Eh.get(t);if(s!==void 0&&this._$Em!==s){let r=n.getPropertyOptions(s),i=typeof r.converter=="function"?{fromAttribute:r.converter}:r.converter?.fromAttribute!==void 0?r.converter:Tr;this._$Em=s;let l=i.fromAttribute(o,r.type);this[s]=l??this._$Ej?.get(s)??l,this._$Em=null}}requestUpdate(t,o,n,s=!1,r){if(t!==void 0){let i=this.constructor;if(s===!1&&(r=this[t]),n??=i.getPropertyOptions(t),!((n.hasChanged??ji)(r,o)||n.useDefault&&n.reflect&&r===this._$Ej?.get(t)&&!this.hasAttribute(i._$Eu(t,n))))return;this.C(t,o,n)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(t,o,{useDefault:n,reflect:s,wrapped:r},i){n&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,i??o??this[t]),r!==!0||i!==void 0)||(this._$AL.has(t)||(this.hasUpdated||n||(o=void 0),this._$AL.set(t,o)),s===!0&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(o){Promise.reject(o)}let t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[s,r]of this._$Ep)this[s]=r;this._$Ep=void 0}let n=this.constructor.elementProperties;if(n.size>0)for(let[s,r]of n){let{wrapped:i}=r,l=this[s];i!==!0||this._$AL.has(s)||l===void 0||this.C(s,void 0,r,l)}}let t=!1,o=this._$AL;try{t=this.shouldUpdate(o),t?(this.willUpdate(o),this._$EO?.forEach(n=>n.hostUpdate?.()),this.update(o)):this._$EM()}catch(n){throw t=!1,this._$EM(),n}t&&this._$AE(o)}willUpdate(t){}_$AE(t){this._$EO?.forEach(o=>o.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(o=>this._$ET(o,this[o])),this._$EM()}updated(t){}firstUpdated(t){}};nn.elementStyles=[],nn.shadowRootOptions={mode:"open"},nn[Mr("elementProperties")]=new Map,nn[Mr("finalized")]=new Map,F0?.({ReactiveElement:nn}),(Vi.reactiveElementVersions??=[]).push("2.1.2");/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Ol=globalThis,Yp=e=>e,Wi=Ol.trustedTypes,Jp=Wi?Wi.createPolicy("lit-html",{createHTML:e=>e}):void 0,Rl="$lit$",sn=`lit$${Math.random().toFixed(9).slice(2)}$`,_l="?"+sn,N0=`<${_l}>`,Kn=document,Rr=()=>Kn.createComment(""),_r=e=>e===null||typeof e!="object"&&typeof e!="function",Pl=Array.isArray,su=e=>Pl(e)||typeof e?.[Symbol.iterator]=="function",Tl=`[ 	
\f\r]`,Or=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Qp=/-->/g,eu=/>/g,Gn=RegExp(`>|${Tl}(?:([^\\s"'>=/]+)(${Tl}*=${Tl}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),tu=/'/g,ou=/"/g,ru=/^(?:script|style|textarea|title)$/i,Il=e=>(t,...o)=>({_$litType$:e,strings:t,values:o}),me=Il(1),iu=Il(2),au=Il(3),Et=Symbol.for("lit-noChange"),Ze=Symbol.for("lit-nothing"),nu=new WeakMap,Zn=Kn.createTreeWalker(Kn,129);function lu(e,t){if(!Pl(e)||!e.hasOwnProperty("raw"))throw Error("invalid template strings array");return Jp!==void 0?Jp.createHTML(t):t}var cu=(e,t)=>{let o=e.length-1,n=[],s,r=t===2?"<svg>":t===3?"<math>":"",i=Or;for(let l=0;l<o;l++){let a=e[l],c,d,p=-1,u=0;for(;u<a.length&&(i.lastIndex=u,d=i.exec(a),d!==null);)u=i.lastIndex,i===Or?d[1]==="!--"?i=Qp:d[1]!==void 0?i=eu:d[2]!==void 0?(ru.test(d[2])&&(s=RegExp("</"+d[2],"g")),i=Gn):d[3]!==void 0&&(i=Gn):i===Gn?d[0]===">"?(i=s??Or,p=-1):d[1]===void 0?p=-2:(p=i.lastIndex-d[2].length,c=d[1],i=d[3]===void 0?Gn:d[3]==='"'?ou:tu):i===ou||i===tu?i=Gn:i===Qp||i===eu?i=Or:(i=Gn,s=void 0);let h=i===Gn&&e[l+1].startsWith("/>")?" ":"";r+=i===Or?a+N0:p>=0?(n.push(c),a.slice(0,p)+Rl+a.slice(p)+sn+h):a+sn+(p===-2?l:h)}return[lu(e,r+(e[o]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),n]},Pr=class e{constructor({strings:t,_$litType$:o},n){let s;this.parts=[];let r=0,i=0,l=t.length-1,a=this.parts,[c,d]=cu(t,o);if(this.el=e.createElement(c,n),Zn.currentNode=this.el.content,o===2||o===3){let p=this.el.content.firstChild;p.replaceWith(...p.childNodes)}for(;(s=Zn.nextNode())!==null&&a.length<l;){if(s.nodeType===1){if(s.hasAttributes())for(let p of s.getAttributeNames())if(p.endsWith(Rl)){let u=d[i++],h=s.getAttribute(p).split(sn),f=/([.?@])?(.*)/.exec(u);a.push({type:1,index:r,name:f[2],strings:h,ctor:f[1]==="."?Gi:f[1]==="?"?Zi:f[1]==="@"?Ki:qn}),s.removeAttribute(p)}else p.startsWith(sn)&&(a.push({type:6,index:r}),s.removeAttribute(p));if(ru.test(s.tagName)){let p=s.textContent.split(sn),u=p.length-1;if(u>0){s.textContent=Wi?Wi.emptyScript:"";for(let h=0;h<u;h++)s.append(p[h],Rr()),Zn.nextNode(),a.push({type:2,index:++r});s.append(p[u],Rr())}}}else if(s.nodeType===8)if(s.data===_l)a.push({type:2,index:r});else{let p=-1;for(;(p=s.data.indexOf(sn,p+1))!==-1;)a.push({type:7,index:r}),p+=sn.length-1}r++}}static createElement(t,o){let n=Kn.createElement("template");return n.innerHTML=t,n}};function Xn(e,t,o=e,n){if(t===Et)return t;let s=n!==void 0?o._$Co?.[n]:o._$Cl,r=_r(t)?void 0:t._$litDirective$;return s?.constructor!==r&&(s?._$AO?.(!1),r===void 0?s=void 0:(s=new r(e),s._$AT(e,o,n)),n!==void 0?(o._$Co??=[])[n]=s:o._$Cl=s),s!==void 0&&(t=Xn(e,s._$AS(e,t.values),s,n)),t}var Ui=class{constructor(t,o){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=o}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){let{el:{content:o},parts:n}=this._$AD,s=(t?.creationScope??Kn).importNode(o,!0);Zn.currentNode=s;let r=Zn.nextNode(),i=0,l=0,a=n[0];for(;a!==void 0;){if(i===a.index){let c;a.type===2?c=new Ps(r,r.nextSibling,this,t):a.type===1?c=new a.ctor(r,a.name,a.strings,this,t):a.type===6&&(c=new Xi(r,this,t)),this._$AV.push(c),a=n[++l]}i!==a?.index&&(r=Zn.nextNode(),i++)}return Zn.currentNode=Kn,s}p(t){let o=0;for(let n of this._$AV)n!==void 0&&(n.strings!==void 0?(n._$AI(t,n,o),o+=n.strings.length-2):n._$AI(t[o])),o++}},Ps=class e{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,o,n,s){this.type=2,this._$AH=Ze,this._$AN=void 0,this._$AA=t,this._$AB=o,this._$AM=n,this.options=s,this._$Cv=s?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode,o=this._$AM;return o!==void 0&&t?.nodeType===11&&(t=o.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,o=this){t=Xn(this,t,o),_r(t)?t===Ze||t==null||t===""?(this._$AH!==Ze&&this._$AR(),this._$AH=Ze):t!==this._$AH&&t!==Et&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):su(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==Ze&&_r(this._$AH)?this._$AA.nextSibling.data=t:this.T(Kn.createTextNode(t)),this._$AH=t}$(t){let{values:o,_$litType$:n}=t,s=typeof n=="number"?this._$AC(t):(n.el===void 0&&(n.el=Pr.createElement(lu(n.h,n.h[0]),this.options)),n);if(this._$AH?._$AD===s)this._$AH.p(o);else{let r=new Ui(s,this),i=r.u(this.options);r.p(o),this.T(i),this._$AH=r}}_$AC(t){let o=nu.get(t.strings);return o===void 0&&nu.set(t.strings,o=new Pr(t)),o}k(t){Pl(this._$AH)||(this._$AH=[],this._$AR());let o=this._$AH,n,s=0;for(let r of t)s===o.length?o.push(n=new e(this.O(Rr()),this.O(Rr()),this,this.options)):n=o[s],n._$AI(r),s++;s<o.length&&(this._$AR(n&&n._$AB.nextSibling,s),o.length=s)}_$AR(t=this._$AA.nextSibling,o){for(this._$AP?.(!1,!0,o);t!==this._$AB;){let n=Yp(t).nextSibling;Yp(t).remove(),t=n}}setConnected(t){this._$AM===void 0&&(this._$Cv=t,this._$AP?.(t))}},qn=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,o,n,s,r){this.type=1,this._$AH=Ze,this._$AN=void 0,this.element=t,this.name=o,this._$AM=s,this.options=r,n.length>2||n[0]!==""||n[1]!==""?(this._$AH=Array(n.length-1).fill(new String),this.strings=n):this._$AH=Ze}_$AI(t,o=this,n,s){let r=this.strings,i=!1;if(r===void 0)t=Xn(this,t,o,0),i=!_r(t)||t!==this._$AH&&t!==Et,i&&(this._$AH=t);else{let l=t,a,c;for(t=r[0],a=0;a<r.length-1;a++)c=Xn(this,l[n+a],o,a),c===Et&&(c=this._$AH[a]),i||=!_r(c)||c!==this._$AH[a],c===Ze?t=Ze:t!==Ze&&(t+=(c??"")+r[a+1]),this._$AH[a]=c}i&&!s&&this.j(t)}j(t){t===Ze?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}},Gi=class extends qn{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===Ze?void 0:t}},Zi=class extends qn{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==Ze)}},Ki=class extends qn{constructor(t,o,n,s,r){super(t,o,n,s,r),this.type=5}_$AI(t,o=this){if((t=Xn(this,t,o,0)??Ze)===Et)return;let n=this._$AH,s=t===Ze&&n!==Ze||t.capture!==n.capture||t.once!==n.once||t.passive!==n.passive,r=t!==Ze&&(n===Ze||s);s&&this.element.removeEventListener(this.name,this,n),r&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}},Xi=class{constructor(t,o,n){this.element=t,this.type=6,this._$AN=void 0,this._$AM=o,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(t){Xn(this,t)}},du={M:Rl,P:sn,A:_l,C:1,L:cu,R:Ui,D:su,V:Xn,I:Ps,H:qn,N:Zi,U:Ki,B:Gi,F:Xi},B0=Ol.litHtmlPolyfillSupport;B0?.(Pr,Ps),(Ol.litHtmlVersions??=[]).push("3.3.3");var pu=(e,t,o)=>{let n=o?.renderBefore??t,s=n._$litPart$;if(s===void 0){let r=o?.renderBefore??null;n._$litPart$=s=new Ps(t.insertBefore(Rr(),r),r,void 0,o??{})}return s._$AI(e),s};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var zl=globalThis,xn=class extends nn{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){let o=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=pu(o,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return Et}};xn._$litElement$=!0,xn.finalized=!0,zl.litElementHydrateSupport?.({LitElement:xn});var D0=zl.litElementPolyfillSupport;D0?.({LitElement:xn});(zl.litElementVersions??=[]).push("4.2.2");/**
 * @license
 * Copyright 2022 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var uu=Se`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function H0(e,t){return{top:Math.round(e.getBoundingClientRect().top-t.getBoundingClientRect().top),left:Math.round(e.getBoundingClientRect().left-t.getBoundingClientRect().left)}}function Yn(e,t,o="vertical",n="smooth"){let s=H0(e,t),r=s.top+t.scrollTop,i=s.left+t.scrollLeft,l=t.scrollLeft,a=t.scrollLeft+t.offsetWidth,c=t.scrollTop,d=t.scrollTop+t.offsetHeight;(o==="horizontal"||o==="both")&&(i<l?t.scrollTo({left:i,behavior:n}):i+e.clientWidth>a&&t.scrollTo({left:i-t.offsetWidth+e.clientWidth,behavior:n})),(o==="vertical"||o==="both")&&(r<c?t.scrollTo({top:r,behavior:n}):r+e.clientHeight>d&&t.scrollTo({top:r-t.offsetHeight+e.clientHeight,behavior:n}))}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Ce(e,t){let o={waitUntilFirstUpdate:!1,...t};return(n,s)=>{let{update:r}=n,i=Array.isArray(e)?e:[e];n.update=function(l){i.forEach(a=>{let c=a;if(l.has(c)){let d=l.get(c),p=this[c];d!==p&&(!o.waitUntilFirstUpdate||this.hasUpdated)&&this[s](d,p)}}),r.call(this,l)}}}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var V0=Object.defineProperty,j0=Object.getOwnPropertyDescriptor,hu=e=>{throw TypeError(e)},x=(e,t,o,n)=>{for(var s=n>1?void 0:n?j0(t,o):t,r=e.length-1,i;r>=0;r--)(i=e[r])&&(s=(n?i(t,o,s):i(s))||s);return n&&s&&V0(t,o,s),s},mu=(e,t,o)=>t.has(e)||hu("Cannot "+o),fu=(e,t,o)=>(mu(e,t,"read from private field"),o?o.call(e):t.get(e)),gu=(e,t,o)=>t.has(e)?hu("Cannot add the same private member more than once"):t instanceof WeakSet?t.add(e):t.set(e,o),bu=(e,t,o,n)=>(mu(e,t,"write to private field"),n?n.call(e,o):t.set(e,o),o);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Be=e=>(t,o)=>{o!==void 0?o.addInitializer(()=>{customElements.define(e,t)}):customElements.define(e,t)};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var W0={attribute:!0,type:String,converter:Tr,reflect:!1,hasChanged:ji},U0=(e=W0,t,o)=>{let{kind:n,metadata:s}=o,r=globalThis.litPropertyMetadata.get(s);if(r===void 0&&globalThis.litPropertyMetadata.set(s,r=new Map),n==="setter"&&((e=Object.create(e)).wrapped=!0),r.set(o.name,e),n==="accessor"){let{name:i}=o;return{set(l){let a=t.get.call(this);t.set.call(this,l),this.requestUpdate(i,a,e,!0,l)},init(l){return l!==void 0&&this.C(i,void 0,e,l),l}}}if(n==="setter"){let{name:i}=o;return function(l){let a=this[i];t.call(this,l),this.requestUpdate(i,a,e,!0,l)}}throw Error("Unsupported decorator location: "+n)};function C(e){return(t,o)=>typeof o=="object"?U0(e,t,o):((n,s,r)=>{let i=s.hasOwnProperty(r);return s.constructor.createProperty(r,n),i?Object.getOwnPropertyDescriptor(s,r):void 0})(e,t,o)}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function st(e){return C({...e,state:!0,attribute:!1})}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 *//**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Jn=(e,t,o)=>(o.configurable=!0,o.enumerable=!0,Reflect.decorate&&typeof t!="object"&&Object.defineProperty(e,t,o),o);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function xe(e,t){return(o,n,s)=>{let r=i=>i.renderRoot?.querySelector(e)??null;if(t){let{get:i,set:l}=typeof n=="object"?o:s??(()=>{let a=Symbol();return{get(){return this[a]},set(c){this[a]=c}}})();return Jn(o,n,{get(){let a=i.call(this);return a===void 0&&(a=r(this),(a!==null||this.hasUpdated)&&l.call(this,a)),a}})}return Jn(o,n,{get(){return r(this)}})}}/**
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
 *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var G0=Se`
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
`,Z0=/;\s+$/;function K0(e){return e.replace(/[A-Z]/g,t=>`-${t.toLowerCase()}`)}function wu(e){let{property:t,value:o,element:n}=e;if(o){let s=n.getAttribute("style")||"";s&&(s.match(Z0)||(s+=";"),s+=" ");let r=`${t}: ${o}`;return s.includes(r)?void 0:`${s}${r};`}return null}var qi,Ke=class extends xn{constructor(){super(),gu(this,qi,!1),this.initialReflectedProperties=new Map,this.didSSR=!!this.shadowRoot,this.customStates={set:(t,o)=>{if(this.internals?.states)try{o?this.internals.states.add(t):this.internals.states.delete(t)}catch(n){if(String(n).includes("must start with '--'"))console.error("Your browser implements an outdated version of CustomStateSet. Consider using a polyfill");else throw n}},has:t=>{if(!this.internals?.states)return!1;try{return this.internals.states.has(t)}catch{return!1}}};try{this.internals=this.attachInternals()}catch{console.error("Element internals are not supported in your browser. Consider using a polyfill")}this.customStates.set("wa-defined",!0);let e=this.constructor;for(let[t,o]of e.elementProperties)o.default==="inherit"&&o.initial!==void 0&&typeof t=="string"&&this.customStates.set(`initial-${t}-${o.initial}`,!0)}static get styles(){let e=Array.isArray(this.css)?this.css:this.css?[this.css]:[];return[G0,...e]}connectedCallback(){super.connectedCallback(),this.didSSR||this.shadowRoot?.prepend(document.createComment(` Web Awesome: https://webawesome.com/docs/components/${this.localName.replace("wa-","")} `)),this.didSSR&&this.updateComplete.then(()=>{this.shadowRoot?.prepend(document.createComment(` Web Awesome: https://webawesome.com/docs/components/${this.localName.replace("wa-","")} `))})}attributeChangedCallback(e,t,o){fu(this,qi)||(this.constructor.elementProperties.forEach((n,s)=>{n.reflect&&this[s]!=null&&this.initialReflectedProperties.set(s,this[s])}),bu(this,qi,!0)),super.attributeChangedCallback(e,t,o)}willUpdate(e){super.willUpdate(e),this.initialReflectedProperties.forEach((t,o)=>{e.has(o)&&this[o]==null&&(this[o]=t)})}firstUpdated(e){super.firstUpdated(e),this.didSSR&&this.shadowRoot?.querySelectorAll("slot").forEach(t=>{t.dispatchEvent(new Event("slotchange",{bubbles:!0,composed:!1,cancelable:!1}))})}update(e){try{super.update(e)}catch(t){if(this.didSSR&&!this.hasUpdated){let o=new Event("lit-hydration-error",{bubbles:!0,composed:!0,cancelable:!1});o.error=t,this.dispatchEvent(o)}throw t}}setStyle(e,t){if(!this.style){let o=wu({property:K0(e),value:t,element:this});o&&this.setAttribute("style",o);return}this.style[e]=t}setStyleProperty(e,t){if(!this.style){let o=wu({property:e,value:t,element:this});o&&this.setAttribute("style",o);return}this.style.setProperty(e,t)}relayNativeEvent(e,t){e.stopImmediatePropagation(),this.dispatchEvent(new e.constructor(e.type,{...e,...t}))}};qi=new WeakMap;x([C()],Ke.prototype,"dir",2);x([C()],Ke.prototype,"lang",2);x([C({type:Boolean,reflect:!0,attribute:"did-ssr"})],Ke.prototype,"didSSR",2);var Fl=new Set,Is=new Map,rn,Nl="ltr",Bl="en",vu=typeof MutationObserver<"u"&&typeof document<"u"&&typeof document.documentElement<"u";if(vu){let e=new MutationObserver(yu);Nl=document.documentElement.dir||"ltr",Bl=document.documentElement.lang||navigator.language,e.observe(document.documentElement,{attributes:!0,attributeFilter:["dir","lang"]})}function Ir(...e){e.map(t=>{let o=t.$code.toLowerCase();Is.has(o)?Is.set(o,Object.assign(Object.assign({},Is.get(o)),t)):Is.set(o,t),rn||(rn=t)}),yu()}function yu(){vu&&(Nl=document.documentElement.dir||"ltr",Bl=document.documentElement.lang||navigator.language),[...Fl.keys()].map(e=>{typeof e.requestUpdate=="function"&&e.requestUpdate()})}var Yi=class{constructor(t){this.host=t,this.host.addController(this)}hostConnected(){Fl.add(this.host)}hostDisconnected(){Fl.delete(this.host)}dir(){return`${this.host.dir||Nl}`.toLowerCase()}lang(){let t=`${this.host.lang||Bl}`.toLowerCase().replace(/_/g,"-");try{return new Intl.Locale(t),t}catch{return rn?rn.$code.toLowerCase():"en"}}getTranslationData(t){var o,n;let s;try{s=new Intl.Locale(t.replace(/_/g,"-"))}catch{return{locale:void 0,language:"",region:"",primary:void 0,secondary:void 0}}let r=s.language.toLowerCase(),i=(n=(o=s.region)===null||o===void 0?void 0:o.toLowerCase())!==null&&n!==void 0?n:"",l=Is.get(`${r}-${i}`),a=Is.get(r);return{locale:s,language:r,region:i,primary:l,secondary:a}}exists(t,o){var n;let{primary:s,secondary:r}=this.getTranslationData((n=o.lang)!==null&&n!==void 0?n:this.lang());return o=Object.assign({includeFallback:!1},o),!!(s&&s[t]||r&&r[t]||o.includeFallback&&rn&&rn[t])}term(t,...o){let{primary:n,secondary:s}=this.getTranslationData(this.lang()),r;if(n&&n[t])r=n[t];else if(s&&s[t])r=s[t];else if(rn&&rn[t])r=rn[t];else return console.error(`No translation found for: ${String(t)}`),String(t);return typeof r=="function"?r(...o):r}date(t,o){return t=new Date(t),new Intl.DateTimeFormat(this.lang(),o).format(t)}number(t,o){return t=Number(t),isNaN(t)?"":new Intl.NumberFormat(this.lang(),o).format(t)}relativeTime(t,o,n){return new Intl.RelativeTimeFormat(this.lang(),n).format(t,o)}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var xu={$code:"en",$name:"English",$dir:"ltr",alignCenter:"Align center",alignEnd:"Align end",alignJustify:"Justify",alignment:"Alignment",alignStart:"Align start",allTagsRemoved:"All tags removed",alternativeText:"Alternative text",am:"AM",apply:"Apply",autosizeColumn:"Autosize column",blockquote:"Blockquote",bold:"Bold",bulletList:"Bulleted list",caption:"Caption",captions:"Captions",carousel:"Carousel",cell:"Cell",chooseDate:"Choose date",chooseDecade:"Choose decade",chooseMonth:"Choose month",chooseTime:"Choose time",chooseYear:"Choose year",clearEntry:"Clear entry",clearFilter:"Clear filter",clearFormatting:"Clear formatting",clearSort:"Clear sort",close:"Close",closeCalendar:"Close calendar",closeTimeInput:"Close time picker",code:"Code",codeBlock:"Code block",collapseRow:"Collapse row",colorBlue:"Blue",colorGray:"Gray",colorGreen:"Green",colorOrange:"Orange",colorPink:"Pink",colorPurple:"Purple",colorRed:"Red",colorYellow:"Yellow",column:"Column",columnMenu:"Column options",columnMovedToPosition:(e,t,o)=>`${e} moved to position ${t} of ${o}`,columns:"Columns",compactPageXOfY:(e,t)=>`${e} of ${t}`,completed:"Completed",copied:"Copied",copy:"Copy",createOption:e=>`Create "${e}"`,currentlyPlaying:"currently playing",currentValue:"Current value",date:"Date",datePickerKeyboardHelp:"Use arrow keys to change values; press Alt+Down Arrow to open the calendar.",day:"Day",dayPeriod:"AM/PM",decrement:"Decrement",deleteColumn:"Delete column",deleteRow:"Delete row",deleteTable:"Delete table",deselectAllRows:"Deselect all rows",disabled:"Disabled",dropFileHere:"Drop file here or click to browse",dropFilesHere:"Drop files here or click to browse",editEmbed:"Edit embed",editImage:"Edit image",editLink:"Edit link",embed:"Embed",embedPlaceholder:"Paste a URL or embed code",embedRemoved:"Embed removed",embedUrl:"Embed URL",empty:"Empty",endDate:"End date",enterAtLeastNumCharacters:e=>`Enter at least ${e} characters`,enterFullscreen:"Enter fullscreen",enterUpToNumCharacters:e=>`Enter up to ${e} characters`,error:"Error",exitFullscreen:"Exit fullscreen",expandRow:"Expand row",filterByColumn:e=>`Filter by ${e}`,filterFrom:"From",filterMax:"Max",filterMin:"Min",filterTo:"To",firstPage:"First page",formatMenu:"More formatting",formatting:"Formatting",goToSlide:(e,t)=>`Go to slide ${e} of ${t}`,heading:"Heading",headingLevel:e=>`Heading ${e}`,hideColumn:"Hide column",hidePassword:"Hide password",highlight:"Highlight",highlightColor:"Highlight color",horizontalRule:"Horizontal rule",hour:"Hour",image:"Image",imageRemoved:"Image removed",imageUrl:"Image URL",incompleteDate:"Enter a valid date.",increment:"Increment",indent:"Indent",inlineWithText:"In line with text",insertColumnAfter:"Insert column after",insertColumnBefore:"Insert column before",insertEmbed:"Insert embed",insertImage:"Insert image",insertLink:"Insert link",insertRowAbove:"Insert row above",insertRowBelow:"Insert row below",insertTable:"Insert table",insertTableOfSize:(e,t)=>`Insert ${e} by ${t} table`,italic:"Italic",jumpBackwardX:e=>`Jump back ${e} pages`,jumpForwardX:e=>`Jump forward ${e} pages`,keyAlt:"Alt",keyCtrl:"Ctrl",keyShift:"Shift",lastPage:"Last page",lightbox:"Lightbox",link:"Link",linkRemoved:"Link removed",linkUrl:"Link URL",lists:"Lists",loading:"Loading",locked:"Locked",mediaLoadError:"Unable to load media",mergeCells:"Merge cells",minute:"Minute",month:"Month",moreOptions:"More Options",moveColumnAfter:"Move column after",moveColumnBefore:"Move column before",moveRowDown:"Move row down",moveRowUp:"Move row up",mute:"Mute",nextDecade:"Next decade",nextMonth:"Next month",nextPage:"Next page",nextSlide:"Next slide",nextVideo:"Next Video",nextYear:"Next year",noColor:"No color",noData:"No data",noOptions:"No options",noResults:"No matching results",noSuggestions:"No suggestions",notCompleted:"Not completed",now:"Now",numCharacters:e=>e===1?"1 character":`${e} characters`,numCharactersRemaining:e=>e===1?"1 character remaining":`${e} characters remaining`,numOptionsAvailable:e=>e===0?"No options available":e===1?"1 option available":`${e} options available`,numOptionsSelected:e=>e===0?"No options selected":e===1?"1 option selected":`${e} options selected`,numRowsCopied:e=>e===1?"1 row copied":`${e} rows copied`,numRowsSelected:e=>e===1?"1 row selected":`${e} rows selected`,openInNewTab:"Open in new tab",openLink:"Open link",optionPosition:(e,t,o)=>`${e}, ${t} of ${o}`,optionsLoadError:"Options could not be loaded",orderedList:"Numbered list",outdent:"Outdent",pageXOfY:(e,t)=>`Page ${e} of ${t}`,pagination:"Pagination",paragraph:"Paragraph",pasteAsPlainText:"Paste as plain text",pause:"Pause",pauseAnimation:"Pause animation",pictureInPicture:"Picture in picture",pinLeft:"Pin left",pinRight:"Pin right",play:"Play",playAnimation:"Play animation",playbackSpeed:"Playback speed",playlist:"Playlist",pm:"PM",previousDecade:"Previous decade",previousMonth:"Previous month",previousPage:"Previous page",previousSlide:"Previous slide",previousVideo:"Previous video",previousYear:"Previous year",progress:"Progress",rangeTooLong:e=>e===1?"Select a range no longer than 1 day":`Select a range no longer than ${e} days`,rangeTooShort:e=>e===1?"Select a range at least 1 day long":`Select a range at least ${e} days long`,readonly:"Read-only",redo:"Redo",remove:"Remove",removeLink:"Remove link",resetColumns:"Reset columns",resize:"Resize",resizeColumn:"Resize column",row:"Row",rowsAndColumns:(e,t)=>`${e} rows, ${t} columns`,rowsPerPage:"Rows per page",scrollableRegion:"Scrollable region",scrollToEnd:"Scroll to end",scrollToStart:"Scroll to start",search:"Search",second:"Second",seek:"Seek",seekProgress:(e,t)=>`${e} of ${t}`,selectAColorFromTheScreen:"Select a color from the screen",selectAllRows:"Select all rows",selectCell:"Select cell",selected:"Selected",selectedDateLabel:e=>`Selected: ${e}`,selectedRangeLabel:e=>`Selected range: ${e}`,selectGroup:"Select group",selectionCleared:"Selection cleared",selectRow:"Select row",selectTable:"Select table",showingNofMRows:(e,t)=>`Showing ${e} of ${t} rows`,showingXtoYofZ:(e,t,o)=>`${e}\u2013${t} of ${o}`,showPassword:"Show password",slideNum:e=>`Slide ${e}`,sortAscending:"Sort ascending",sortColumn:"Sort column",sortDescending:"Sort descending",splitCell:"Split cell",startDate:"Start date",steps:"Steps",stepXOfY:(e,t)=>`Step ${e} of ${t}`,strikethrough:"Strikethrough",subscript:"Subscript",suggestions:"Suggestions",suggestionsAvailable:e=>e===1?"1 suggestion available":`${e} suggestions available`,suggestionsLoadError:"Suggestions could not be loaded",superscript:"Superscript",tableInserted:"Table inserted",tableOptions:"Table options",tableSize:"Table size",tagAdded:e=>`${e} added`,tagAlreadyAdded:e=>`${e} is already added`,tagInputKeyboardHelp:"Press Backspace or Delete to remove this tag.",tagRemoved:e=>`${e} removed`,textColor:"Text color",textStyle:"Text style",time:"Time",timeInputKeyboardHelp:"Use arrow keys to change values; press Alt+Down Arrow to open the time picker.",title:"Title",today:"Today",toggleColorFormat:"Toggle color format",toggleHeaderColumn:"Header column",toggleHeaderRow:"Header row",tooFewTags:e=>e===1?"Add at least 1 tag":`Add at least ${e} tags`,tooManyTags:e=>e===1?"Add no more than 1 tag":`Add no more than ${e} tags`,underline:"Underline",undo:"Undo",unmute:"Unmute",unpin:"Unpin",unpinColumn:"Unpin column",url:"URL",videoPlayer:"Video player",volume:"Volume",wrapTextEnd:"Image at end, text wraps",wrapTextStart:"Image at start, text wraps",year:"Year",zoomIn:"Zoom in",zoomOut:"Zoom out"};Ir(xu);var ku=xu;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ut=class extends Yi{lang(){return this.host.didSSR&&!this.host.hasUpdated?this.host.lang||"en":super.lang()}};Ir(ku);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var so={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},kn=e=>(...t)=>({_$litDirective$:e,values:t}),Vo=class{constructor(t){}get _$AU(){return this._$AM._$AU}_$AT(t,o,n){this._$Ct=t,this._$AM=o,this._$Ci=n}_$AS(t,o){return this.update(t,o)}update(t,o){return this.render(...o)}};/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Xe=kn(class extends Vo{constructor(e){if(super(e),e.type!==so.ATTRIBUTE||e.name!=="class"||e.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(e){return" "+Object.keys(e).filter(t=>e[t]).join(" ")+" "}update(e,[t]){if(this.st===void 0){this.st=new Set,e.strings!==void 0&&(this.nt=new Set(e.strings.join(" ").split(/\s/).filter(n=>n!=="")));for(let n in t)t[n]&&!this.nt?.has(n)&&this.st.add(n);return this.render(t)}let o=e.element.classList;for(let n of this.st)n in t||(o.remove(n),this.st.delete(n));for(let n in t){let s=!!t[n];s===this.st.has(n)||this.nt?.has(n)||(s?(o.add(n),this.st.add(n)):(o.remove(n),this.st.delete(n)))}return Et}});/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var eo=class extends Ke{constructor(){super(...arguments),this.tabs=[],this.focusableTabs=[],this.panels=[],this.localize=new ut(this),this.hasScrollControls=!1,this.active="",this.placement="top",this.activation="auto",this.withoutScrollControls=!1}connectedCallback(){super.connectedCallback(),!!1&&(this.resizeObserver=new ResizeObserver(()=>{this.updateScrollControls()}),this.mutationObserver=new MutationObserver(e=>{e.some(o=>!["aria-labelledby","aria-controls"].includes(o.attributeName))&&setTimeout(()=>this.setAriaLabels());let t=e.filter(o=>o.target.closest("wa-tab-group")===this);if(t.some(o=>o.attributeName==="disabled"))this.syncTabsAndPanels();else if(t.some(o=>o.attributeName==="active")){let n=t.filter(s=>s.attributeName==="active"&&s.target.tagName.toLowerCase()==="wa-tab").map(s=>s.target).find(s=>s.active);n&&n.closest("wa-tab-group")===this&&this.setActiveTab(n)}}),this.updateComplete.then(()=>{this.syncTabsAndPanels(),this.mutationObserver.observe(this,{attributes:!0,childList:!0,subtree:!0}),this.resizeObserver.observe(this.nav);let e=this.getActiveTab()??this.tabs[0];this.active&&(e=this.tabs.find(o=>o.panel===this.active)??e),e&&this.setActiveTab(e,{emitEvents:!1,scroll:!1}),new IntersectionObserver((o,n)=>{o[0].intersectionRatio>0&&(this.activeTab&&["top","bottom"].includes(this.placement)&&Yn(this.activeTab,this.nav,"horizontal","auto"),n.unobserve(o[0].target))}).observe(this.tabGroup)}))}disconnectedCallback(){super.disconnectedCallback(),this.mutationObserver?.disconnect(),this.nav&&this.resizeObserver?.unobserve(this.nav)}getAllTabs(){return[...this.shadowRoot.querySelector('slot[name="nav"]').assignedElements()].filter(t=>t.tagName.toLowerCase()==="wa-tab")}getAllPanels(){return[...this.defaultSlot.assignedElements()].filter(e=>e.tagName.toLowerCase()==="wa-tab-panel")}getActiveTab(){return this.tabs.find(e=>e.active)}handleClick(e){let o=e.target.closest("wa-tab");o?.closest("wa-tab-group")===this&&o!==null&&this.setActiveTab(o,{scrollBehavior:"smooth"})}handleKeyDown(e){let o=e.target.closest("wa-tab");if(o?.closest("wa-tab-group")===this){if(["Enter"," "].includes(e.key)){o!==null&&(this.setActiveTab(o,{scrollBehavior:"smooth"}),e.preventDefault());return}if(["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Home","End"].includes(e.key)){let s=this.tabs.find(l=>l.matches(":focus")),r=this.localize.dir()==="rtl",i=null;if(s?.tagName.toLowerCase()==="wa-tab"){if(e.key==="Home")i=this.focusableTabs[0];else if(e.key==="End")i=this.focusableTabs[this.focusableTabs.length-1];else if(["top","bottom"].includes(this.placement)&&e.key===(r?"ArrowRight":"ArrowLeft")||["start","end"].includes(this.placement)&&e.key==="ArrowUp"){let l=this.tabs.findIndex(a=>a===s);i=this.findNextFocusableTab(l,"backward")}else if(["top","bottom"].includes(this.placement)&&e.key===(r?"ArrowLeft":"ArrowRight")||["start","end"].includes(this.placement)&&e.key==="ArrowDown"){let l=this.tabs.findIndex(a=>a===s);i=this.findNextFocusableTab(l,"forward")}if(!i)return;i.tabIndex=0,i.focus({preventScroll:!0}),this.activation==="auto"?this.setActiveTab(i,{scrollBehavior:"smooth"}):this.tabs.forEach(l=>{l.tabIndex=l===i?0:-1}),["top","bottom"].includes(this.placement)&&Yn(i,this.nav,"horizontal"),e.preventDefault()}}}}findNextFocusableTab(e,t){let o=null,n=t==="forward"?1:-1,s=e+n;for(;e<this.tabs.length;){if(o=this.tabs[s]||null,o===null){t==="forward"?o=this.focusableTabs[0]:o=this.focusableTabs[this.focusableTabs.length-1];break}if(!o.disabled)break;s+=n}return o}handleScrollToStart(){this.nav.scroll({left:this.localize.dir()==="rtl"?this.nav.scrollLeft+this.nav.clientWidth:this.nav.scrollLeft-this.nav.clientWidth,behavior:"smooth"})}handleScrollToEnd(){this.nav.scroll({left:this.localize.dir()==="rtl"?this.nav.scrollLeft-this.nav.clientWidth:this.nav.scrollLeft+this.nav.clientWidth,behavior:"smooth"})}setActiveTab(e,t){if(t={emitEvents:!0,scrollBehavior:"auto",scroll:!0,...t},e.closest("wa-tab-group")===this&&e!==this.activeTab&&!e.disabled){let o=this.activeTab;this.active=e.panel,this.activeTab=e,this.tabs.forEach(n=>{n.active=n===this.activeTab,n.tabIndex=n===this.activeTab?0:-1}),this.panels.forEach(n=>n.active=n.name===this.activeTab?.panel),["top","bottom"].includes(this.placement)&&!t.scroll&&Yn(this.activeTab,this.nav,"horizontal",t.scrollBehavior),t.emitEvents&&(o&&this.dispatchEvent(new Wp({name:o.panel})),this.dispatchEvent(new Up({name:this.activeTab.panel})))}}setAriaLabels(){this.tabs.forEach(e=>{let t=this.panels.find(o=>o.name===e.panel);t&&(e.setAttribute("aria-controls",t.getAttribute("id")),t.setAttribute("aria-labelledby",e.getAttribute("id")))})}syncTabsAndPanels(){this.tabs=this.getAllTabs(),this.focusableTabs=this.tabs.filter(e=>!e.disabled),this.panels=this.getAllPanels(),this.setAriaLabels(),this.updateComplete.then(()=>this.updateScrollControls())}updateActiveTab(){let e=this.tabs.find(t=>t.panel===this.active);e&&this.setActiveTab(e,{scrollBehavior:"smooth"})}updateScrollControls(){this.withoutScrollControls?this.hasScrollControls=!1:this.hasScrollControls=["top","bottom"].includes(this.placement)&&this.nav.scrollWidth>this.nav.clientWidth+1}render(){let e=this.hasUpdated?this.localize.dir()==="rtl":this.dir==="rtl";return me`
      <div
        part="base tab-group"
        class=${Xe({"tab-group":!0,"tab-group-top":this.placement==="top","tab-group-bottom":this.placement==="bottom","tab-group-start":this.placement==="start","tab-group-end":this.placement==="end","tab-group-has-scroll-controls":this.hasScrollControls})}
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
    `}};eo.css=uu;x([xe(".tab-group")],eo.prototype,"tabGroup",2);x([xe(".body slot")],eo.prototype,"defaultSlot",2);x([xe(".nav")],eo.prototype,"nav",2);x([st()],eo.prototype,"hasScrollControls",2);x([C({reflect:!0})],eo.prototype,"active",2);x([C()],eo.prototype,"placement",2);x([C()],eo.prototype,"activation",2);x([C({attribute:"without-scroll-controls",type:Boolean})],eo.prototype,"withoutScrollControls",2);x([Ce("active")],eo.prototype,"updateActiveTab",1);x([Ce("withoutScrollControls",{waitUntilFirstUpdate:!0})],eo.prototype,"updateScrollControls",1);eo=x([Be("wa-tab-group")],eo);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Su=Se`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var X0=0,Sn=class extends Ke{constructor(){super(...arguments),this.attrId=++X0,this.componentId=`wa-tab-panel-${this.attrId}`,this.name="",this.active=!1,this.role="tabpanel"}connectedCallback(){super.connectedCallback(),this.id=(this.id||"").length>0?this.id:this.componentId}handleActiveChange(){this.setAttribute("aria-hidden",this.active?"false":"true")}render(){return me`
      <div
        part="base tab-panel"
        class=${Xe({"tab-panel":!0,"tab-panel-active":this.active})}
      >
        <slot></slot>
      </div>
    `}};Sn.css=Su;x([C({reflect:!0})],Sn.prototype,"name",2);x([C({type:Boolean,reflect:!0})],Sn.prototype,"active",2);x([C({reflect:!0})],Sn.prototype,"role",2);x([Ce("active")],Sn.prototype,"handleActiveChange",1);Sn=x([Be("wa-tab-panel")],Sn);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Cu=Se`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var q0=0,ro=class extends Ke{constructor(){super(...arguments),this.attrId=++q0,this.componentId=`wa-tab-${this.attrId}`,this.panel="",this.active=!1,this.disabled=!1,this.tabIndex=0,this.slot="nav",this.role="tab"}handleActiveChange(){this.setAttribute("aria-selected",this.active?"true":"false")}handleDisabledChange(){this.setAttribute("aria-disabled",this.disabled?"true":"false"),this.disabled&&!this.active?this.tabIndex=-1:this.tabIndex=0}render(){return this.id=this.id?.length>0?this.id:this.componentId,me`
      <div
        part="base tab"
        class=${Xe({tab:!0,"tab-active":this.active})}
      >
        <slot></slot>
      </div>
    `}};ro.css=Cu;x([xe(".tab")],ro.prototype,"tab",2);x([C({reflect:!0})],ro.prototype,"panel",2);x([C({type:Boolean,reflect:!0})],ro.prototype,"active",2);x([C({type:Boolean,reflect:!0})],ro.prototype,"disabled",2);x([C({type:Number,reflect:!0})],ro.prototype,"tabIndex",2);x([C({reflect:!0})],ro.prototype,"slot",2);x([C({reflect:!0})],ro.prototype,"role",2);x([Ce("active")],ro.prototype,"handleActiveChange",1);x([Ce("disabled")],ro.prototype,"handleDisabledChange",1);ro=x([Be("wa-tab")],ro);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ji=()=>({checkValidity(e){let t=e.input,o={message:"",isValid:!0,invalidKeys:[]};if(!t)return o;let n=!0;if("checkValidity"in t&&(n=t.checkValidity()),n)return o;if(o.isValid=!1,"validationMessage"in t&&(o.message=t.validationMessage),!("validity"in t))return o.invalidKeys.push("customError"),o;for(let s in t.validity){if(s==="valid")continue;let r=s;t.validity[r]&&o.invalidKeys.push(r)}return o}});/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Qi=class extends Event{constructor(){super("wa-invalid",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Y0=()=>({observedAttributes:["custom-error"],checkValidity(e){let t={message:"",isValid:!0,invalidKeys:[]};return e.customError&&(t.message=e.customError,t.isValid=!1,t.invalidKeys=["customError"]),t}}),bt=class extends Ke{constructor(){super(),this.name=null,this.disabled=!1,this.required=!1,this.assumeInteractionOn=["input"],this.validators=[],this.valueHasChanged=!1,this.hasInteracted=!1,this.customError=null,this.emittedEvents=[],this.emitInvalid=e=>{e.target===this&&(this.hasInteracted=!0,this.dispatchEvent(new Qi))},this.handleInteraction=e=>{let t=this.emittedEvents;t.includes(e.type)||t.push(e.type),t.length===this.assumeInteractionOn?.length&&(this.hasInteracted=!0)},"addEventListener"in this&&this.addEventListener("invalid",this.emitInvalid)}static get validators(){return[Y0()]}static get observedAttributes(){let e=new Set(super.observedAttributes||[]);for(let t of this.validators)if(t.observedAttributes)for(let o of t.observedAttributes)e.add(o);return[...e]}connectedCallback(){super.connectedCallback(),this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>{this.updateValidity()}):this.updateValidity(),this.assumeInteractionOn.forEach(e=>{this.addEventListener?.(e,this.handleInteraction)})}firstUpdated(...e){super.firstUpdated(...e),this.updateValidity()}willUpdate(e){if(!!1&&e.has("customError")&&(this.customError||(this.customError=null),this.setCustomValidity(this.customError||"")),e.has("value")||e.has("disabled")||e.has("defaultValue")){let t=this.value;this.updateFormValue(t)}e.has("disabled")&&(this.customStates.set("disabled",this.disabled),(this.hasAttribute("disabled")||!!1&&!this.matches(":disabled"))&&this.toggleAttribute("disabled",this.disabled)),super.willUpdate(e),this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>this.updateValidity()):this.updateValidity()}updateFormValue(e){if(Array.isArray(e)){if(this.name){let t=new FormData;for(let o of e)t.append(this.name,o);this.setValue(t,t)}}else this.setValue(e,e)}get labels(){return this.internals.labels}getForm(){return this.internals.form}set form(e){e?this.setAttribute("form",e):this.removeAttribute("form")}get form(){return this.internals.form}get validity(){return this.internals.validity}get willValidate(){return this.internals.willValidate}get validationMessage(){return this.internals.validationMessage}checkValidity(){return this.updateValidity(),this.internals.checkValidity()}reportValidity(){return this.updateValidity(),this.hasInteracted=!0,this.internals.reportValidity()}get validationTarget(){return this.input||void 0}setValidity(...e){let t=e[0],o=e[1],n=e[2];n||(n=this.validationTarget),this.internals.setValidity(t,o,n||void 0),this.requestUpdate("validity"),this.setCustomStates()}setCustomStates(){let e=!!this.required,t=this.internals.validity.valid,o=this.hasInteracted;this.customStates.set("required",e),this.customStates.set("optional",!e),this.customStates.set("invalid",!t),this.customStates.set("valid",t),this.customStates.set("user-invalid",!t&&o),this.customStates.set("user-valid",t&&o)}setCustomValidity(e){if(!e){this.customError=null,this.setValidity({});return}this.customError=e,this.setValidity({customError:!0},e,this.validationTarget)}formResetCallback(){this.resetValidity(),this.hasInteracted=!1,this.valueHasChanged=!1,this.emittedEvents=[],this.updateValidity()}formDisabledCallback(e){this.disabled=e,this.updateValidity()}formStateRestoreCallback(e,t){this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>{this.value=e,t==="restore"&&this.resetValidity(),this.updateValidity()}):(this.value=e,t==="restore"&&this.resetValidity(),this.updateValidity())}setValue(...e){let[t,o]=e;this.internals.setFormValue(t,o)}get allValidators(){let e=this.constructor.validators||[],t=this.validators||[];return[...e,...t]}resetValidity(){this.setCustomValidity(""),this.setValidity({})}updateValidity(){if(this.disabled||this.hasAttribute("disabled")||!this.willValidate){this.resetValidity();return}let e=this.allValidators;if(!e?.length)return;let t={customError:!!this.customError},o=this.validationTarget||this.input||void 0,n="";for(let s of e){let{isValid:r,message:i,invalidKeys:l}=s.checkValidity(this);r||(n||(n=i),l?.length>=0&&l.forEach(a=>t[a]=!0))}n||(n=this.validationMessage),this.setValidity(t,n,o)}};bt.formAssociated=!0;x([C({reflect:!0})],bt.prototype,"name",2);x([C({type:Boolean})],bt.prototype,"disabled",2);x([C({state:!0,attribute:!1})],bt.prototype,"valueHasChanged",2);x([C({state:!0,attribute:!1})],bt.prototype,"hasInteracted",2);x([C({attribute:"custom-error",reflect:!0})],bt.prototype,"customError",2);x([C({attribute:!1,state:!0,type:Object})],bt.prototype,"validity",1);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Eu={small:"s",medium:"m",large:"l"},$u=new Set;function jo(e,t){t in Eu&&!$u.has(`${e}:${t}`)&&($u.add(`${e}:${t}`),console.warn(`[${e}] size="${t}" is deprecated. Use size="${Eu[t]}" instead. The long-form value will be removed in the next major version.`))}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Cn=class{constructor(e,...t){this.slotNames=[],this.handleSlotChange=o=>{let n=o.target;(this.slotNames.includes("[default]")&&!n.name||n.name&&this.slotNames.includes(n.name))&&this.host.requestUpdate()},(this.host=e).addController(this),this.slotNames=t}hasDefaultSlot(){return this.host.childNodes?[...this.host.childNodes].some(e=>{if(e.nodeType===Node.TEXT_NODE&&e.textContent.trim()!=="")return!0;if(e.nodeType===Node.ELEMENT_NODE){let t=e;if(t.tagName.toLowerCase()==="wa-visually-hidden")return!1;if(!t.hasAttribute("slot"))return!0}return!1}):!1}hasNamedSlot(e){return this.host.querySelector?.(`:scope > [slot="${e}"]`)!==null}test(e,t){return t&&this.host.didSSR&&!this.host.hasUpdated?!!this.host[t]:e==="[default]"?this.hasDefaultSlot():this.hasNamedSlot(e)}hostConnected(){let e=this.host.shadowRoot;e&&"addEventListener"in e&&e.addEventListener("slotchange",this.handleSlotChange)}hostDisconnected(){let e=this.host.shadowRoot;e&&"removeEventListener"in e&&e.removeEventListener("slotchange",this.handleSlotChange)}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Wo=Se`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Lu=Se`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ea=Se`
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
 */var Mu=Symbol.for(""),J0=e=>{if(e?.r===Mu)return e?._$litStatic$};var Dl=(e,...t)=>({_$litStatic$:t.reduce((o,n,s)=>o+(r=>{if(r._$litStatic$!==void 0)return r._$litStatic$;throw Error(`Value passed to 'literal' function must be a 'literal' result: ${r}. Use 'unsafeStatic' to pass non-literal values, but
            take care to ensure page security.`)})(n)+e[s+1],e[0]),r:Mu}),Au=new Map,Hl=e=>(t,...o)=>{let n=o.length,s,r,i=[],l=[],a,c=0,d=!1;for(;c<n;){for(a=t[c];c<n&&(r=o[c],(s=J0(r))!==void 0);)a+=s+t[++c],d=!0;c!==n&&l.push(r),i.push(a),c++}if(c===n&&i.push(t[n]),d){let p=i.join("$$lit$$");(t=Au.get(p))===void 0&&(i.raw=i,Au.set(p,t=i)),o=l}return e(t,...o)},ta=Hl(me),x4=Hl(iu),k4=Hl(au);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ae=class extends bt{constructor(){super(...arguments),this.assumeInteractionOn=["click"],this.hasSlotController=new Cn(this,"[default]","start","end"),this.localize=new ut(this),this.invalid=!1,this.isIconButton=!1,this.title="",this.variant="neutral",this.appearance="accent",this.size="m",this.withCaret=!1,this.withStart=!1,this.withEnd=!1,this.disabled=!1,this.loading=!1,this.pill=!1,this.type="button"}static get validators(){return[...super.validators,Ji()]}handleSizeChange(){jo(this.localName,this.size)}constructLightDOMButton(){let e=document.createElement("button");for(let t of this.attributes)t.name!=="style"&&e.setAttribute(t.name,t.value);return e.type=this.type,e.style.position="absolute !important",e.style.width="0 !important",e.style.height="0 !important",e.style.clipPath="inset(50%) !important",e.style.overflow="hidden !important",e.style.whiteSpace="nowrap !important",this.name&&(e.name=this.name),e.value=this.value||"",e}handleClick(e){if(this.disabled||this.loading){e.preventDefault(),e.stopImmediatePropagation();return}if(this.type!=="submit"&&this.type!=="reset"||!this.getForm())return;let o=!1,n=()=>{if(o||(o=!0,window.removeEventListener("click",s),e.defaultPrevented))return;let r=this.constructLightDOMButton();this.parentElement?.append(r),r.click(),r.remove()},s=r=>{r===e&&n()};window.addEventListener("click",s),setTimeout(n)}handleInvalid(){this.dispatchEvent(new Qi)}handleLabelSlotChange(){let e=this.labelSlot.assignedNodes({flatten:!0}),t=!1,o=!1,n=!1,s=!1;[...e].forEach(r=>{if(r.nodeType===Node.ELEMENT_NODE){let i=r;i.localName==="wa-icon"?(o=!0,t||(t=i.label!==void 0)):s=!0}else r.nodeType===Node.TEXT_NODE&&(r.textContent?.trim()||"").length>0&&(n=!0)}),this.isIconButton=o&&!n&&!s,this.customStates.set("icon-button",this.isIconButton),this.isIconButton&&!t&&console.warn('Icon buttons must have a label for screen readers. Add <wa-icon label="..."> to remove this warning.',this)}isButton(){return!this.href}isLink(){return!!this.href}handleDisabledChange(){this.customStates.set("disabled",this.disabled),this.updateValidity()}handleHrefChange(){this.customStates.set("link",this.isLink())}handleLoadingChange(){this.customStates.set("loading",this.loading)}setValue(...e){}click(){this.button.click()}focus(e){this.button.focus(e)}blur(){this.button.blur()}render(){let e=this.isLink(),t=e?Dl`a`:Dl`button`;return ta`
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
        ${this.withCaret?ta`
                <wa-icon part="caret" class="caret" library="system" name="chevron-down" variant="solid"></wa-icon>
              `:""}
        ${this.loading?ta`<wa-spinner part="spinner"></wa-spinner>`:""}
      </${t}>
    `}};Ae.shadowRootOptions={...bt.shadowRootOptions,delegatesFocus:!0};Ae.css=[Lu,ea,Wo];x([xe(".button")],Ae.prototype,"button",2);x([xe("slot:not([name])")],Ae.prototype,"labelSlot",2);x([st()],Ae.prototype,"invalid",2);x([st()],Ae.prototype,"isIconButton",2);x([C()],Ae.prototype,"title",2);x([C({reflect:!0})],Ae.prototype,"variant",2);x([C({reflect:!0})],Ae.prototype,"appearance",2);x([C({reflect:!0})],Ae.prototype,"size",2);x([Ce("size")],Ae.prototype,"handleSizeChange",1);x([C({attribute:"with-caret",type:Boolean,reflect:!0})],Ae.prototype,"withCaret",2);x([C({attribute:"with-start",type:Boolean})],Ae.prototype,"withStart",2);x([C({attribute:"with-end",type:Boolean})],Ae.prototype,"withEnd",2);x([C({type:Boolean})],Ae.prototype,"disabled",2);x([C({type:Boolean,reflect:!0})],Ae.prototype,"loading",2);x([C({type:Boolean,reflect:!0})],Ae.prototype,"pill",2);x([C()],Ae.prototype,"type",2);x([C({reflect:!0})],Ae.prototype,"name",2);x([C({reflect:!0})],Ae.prototype,"value",2);x([C({reflect:!0})],Ae.prototype,"href",2);x([C()],Ae.prototype,"target",2);x([C()],Ae.prototype,"rel",2);x([C()],Ae.prototype,"download",2);x([C({attribute:"formaction"})],Ae.prototype,"formAction",2);x([C({attribute:"formenctype"})],Ae.prototype,"formEnctype",2);x([C({attribute:"formmethod"})],Ae.prototype,"formMethod",2);x([C({attribute:"formnovalidate",type:Boolean})],Ae.prototype,"formNoValidate",2);x([C({attribute:"formtarget"})],Ae.prototype,"formTarget",2);x([Ce("disabled",{waitUntilFirstUpdate:!0})],Ae.prototype,"handleDisabledChange",1);x([Ce("href")],Ae.prototype,"handleHrefChange",1);x([Ce("loading",{waitUntilFirstUpdate:!0})],Ae.prototype,"handleLoadingChange",1);Ae=x([Be("wa-button")],Ae);Ae.disableWarning?.("change-in-update");/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Tu=Se`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Vl=class extends Ke{constructor(){super(...arguments),this.localize=new ut(this)}render(){return me`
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
    `}};Vl.css=Tu;Vl=x([Be("wa-spinner")],Vl);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ou=class extends Event{constructor(){super("wa-error",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ru=class extends Event{constructor(){super("wa-load",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var _u=Se`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var jl="",Wl="";function En(){return jl||(jl=document.querySelector("[data-fa-family]")?.getAttribute("data-fa-family")||"classic"),jl}function zr(){return Wl||(Wl=document.querySelector("[data-fa-variant]")?.getAttribute("data-fa-variant")||"solid"),Wl}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Q0="",Ul="";function Pu(){return Q0.replace(/\/$/,"")}function e1(e){Ul=e}function Iu(){if(!Ul){let e=document.querySelector("[data-fa-kit-code]");e&&e1(e.getAttribute("data-fa-kit-code")||"")}return Ul}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var zu="7.3.0";function Gl(e,t,o){let n="solid";return t==="chisel"&&(n="chisel-regular"),t==="etch"&&(n="etch-solid"),t==="graphite"&&(n="graphite-thin"),t==="jelly"&&(n="jelly-regular",o==="duo-regular"&&(n="jelly-duo-regular"),o==="fill-regular"&&(n="jelly-fill-regular")),t==="jelly-duo"&&(n="jelly-duo-regular"),t==="jelly-fill"&&(n="jelly-fill-regular"),t==="notdog"&&(o==="solid"&&(n="notdog-solid"),o==="duo-solid"&&(n="notdog-duo-solid")),t==="notdog-duo"&&(n="notdog-duo-solid"),t==="slab"&&((o==="solid"||o==="regular")&&(n="slab-regular"),o==="press-regular"&&(n="slab-press-regular")),t==="slab-press"&&(n="slab-press-regular"),t==="slab-duo"&&(n="slab-duo-regular"),t==="slab-press-duo"&&(n="slab-press-duo-regular"),t==="thumbprint"&&(n="thumbprint-light"),t==="utility"&&(n="utility-semibold"),t==="utility-duo"&&(n="utility-duo-semibold"),t==="utility-fill"&&(n="utility-fill-semibold"),t==="whiteboard"&&(n="whiteboard-semibold"),t==="mosaic"&&(n="mosaic-solid"),t==="pixel"&&(n="pixel-regular"),t==="vellum"&&(n="vellum-solid"),t==="classic"&&(o==="thin"&&(n="thin"),o==="light"&&(n="light"),o==="regular"&&(n="regular"),o==="solid"&&(n="solid")),t==="duotone"&&(o==="thin"&&(n="duotone-thin"),o==="light"&&(n="duotone-light"),o==="regular"&&(n="duotone-regular"),o==="solid"&&(n="duotone")),t==="sharp"&&(o==="thin"&&(n="sharp-thin"),o==="light"&&(n="sharp-light"),o==="regular"&&(n="sharp-regular"),o==="solid"&&(n="sharp-solid")),t==="sharp-duotone"&&(o==="thin"&&(n="sharp-duotone-thin"),o==="light"&&(n="sharp-duotone-light"),o==="regular"&&(n="sharp-duotone-regular"),o==="solid"&&(n="sharp-duotone-solid")),t==="brands"&&(n="brands"),n}function t1(e,t,o){let n=Gl(e,t,o),s=Pu();if(s)return`${s}/${n}/${e}.svg`;let r=Iu();return r.length>0?`https://ka-p.fontawesome.com/releases/v${zu}/svgs/${n}/${e}.svg?token=${encodeURIComponent(r)}`:`https://ka-f.fontawesome.com/releases/v${zu}/svgs/${n}/${e}.svg`}var o1={name:"default",resolver:(e,t,o)=>t1(e,t||En(),o||zr()),mutator:(e,t)=>{if(e.hasAttribute("fill")||e.setAttribute("fill","currentColor"),t&&!e.hasAttribute("data-duotone-initialized")){let o=t.family||En(),{variant:n}=t;if(o==="duotone"||o==="sharp-duotone"||o==="notdog-duo"||o==="notdog"&&n==="duo-solid"||o==="jelly-duo"||o==="jelly"&&n==="duo-regular"||o==="utility-duo"||o==="slab-duo"||o==="slab-press-duo"||o==="thumbprint"){let s=[...e.querySelectorAll("path")],r=s.find(l=>!l.hasAttribute("opacity")),i=s.find(l=>l.hasAttribute("opacity"));if(!r||!i)return;if(r.setAttribute("data-duotone-primary",""),i.setAttribute("data-duotone-secondary",""),t.swapOpacity&&r&&i){let l=i.getAttribute("opacity")||"0.4";r.style.setProperty("--path-opacity",l),i.style.setProperty("--path-opacity","1")}e.setAttribute("data-duotone-initialized","")}}}},Fu=o1;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Nu={};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function n1(e){return`data:image/svg+xml,${encodeURIComponent(e)}`}var Fr={solid:{"align-center":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M352 64c0-17.7-14.3-32-32-32L128 32c-17.7 0-32 14.3-32 32s14.3 32 32 32l192 0c17.7 0 32-14.3 32-32zm96 128c0-17.7-14.3-32-32-32L32 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32zM0 448c0 17.7 14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 416c-17.7 0-32 14.3-32 32zM352 320c0-17.7-14.3-32-32-32l-192 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l192 0c17.7 0 32-14.3 32-32z"/></svg>',"align-justify":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M448 64c0-17.7-14.3-32-32-32L32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l384 0c17.7 0 32-14.3 32-32zm0 256c0-17.7-14.3-32-32-32L32 288c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32zM0 192c0 17.7 14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 160c-17.7 0-32 14.3-32 32zM448 448c0-17.7-14.3-32-32-32L32 416c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32z"/></svg>',"align-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M288 64c0 17.7-14.3 32-32 32L32 96C14.3 96 0 81.7 0 64S14.3 32 32 32l224 0c17.7 0 32 14.3 32 32zm0 256c0 17.7-14.3 32-32 32L32 352c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32zM0 192c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 224c-17.7 0-32-14.3-32-32zM448 448c0 17.7-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"/></svg>',"align-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M448 64c0 17.7-14.3 32-32 32L192 96c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32zm0 256c0 17.7-14.3 32-32 32l-224 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32zM0 192c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 224c-17.7 0-32-14.3-32-32zM448 448c0 17.7-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"/></svg>',"arrow-down":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M169.4 502.6c12.5 12.5 32.8 12.5 45.3 0l160-160c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L224 402.7 224 32c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 370.7-105.4-105.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l160 160z"/></svg>',"arrow-up":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M214.6 9.4c-12.5-12.5-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L160 109.3 160 480c0 17.7 14.3 32 32 32s32-14.3 32-32l0-370.7 105.4 105.4c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-160-160z"/></svg>',"arrow-up-right-from-square":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M320 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l82.7 0-201.4 201.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L448 109.3 448 192c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160c0-17.7-14.3-32-32-32L320 0zM80 96C35.8 96 0 131.8 0 176L0 432c0 44.2 35.8 80 80 80l256 0c44.2 0 80-35.8 80-80l0-80c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 80c0 8.8-7.2 16-16 16L80 448c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l80 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L80 96z"/></svg>',backward:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M236.3 107.1C247.9 96 265 92.9 279.7 99.2C294.4 105.5 304 120 304 136L304 272.3L476.3 107.2C487.9 96 505 92.9 519.7 99.2C534.4 105.5 544 120 544 136L544 504C544 520 534.4 534.5 519.7 540.8C505 547.1 487.9 544 476.3 532.9L304 367.7L304 504C304 520 294.4 534.5 279.7 540.8C265 547.1 247.9 544 236.3 532.9L44.3 348.9C36.5 341.3 32 330.9 32 320C32 309.1 36.5 298.7 44.3 291.1L236.3 107.1z"/></svg>',"backward-step":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M491 100.8C478.1 93.8 462.3 94.5 450 102.6L192 272.1L192 128C192 110.3 177.7 96 160 96C142.3 96 128 110.3 128 128L128 512C128 529.7 142.3 544 160 544C177.7 544 192 529.7 192 512L192 367.9L450 537.5C462.3 545.6 478 546.3 491 539.3C504 532.3 512 518.8 512 504.1L512 136.1C512 121.4 503.9 107.9 491 100.9z"/></svg>',bars:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2026 Fonticons, Inc. --><path d="M0 96C0 78.3 14.3 64 32 64l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 128C14.3 128 0 113.7 0 96zM0 256c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32zM448 416c0 17.7-14.3 32-32 32L32 448c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"/></svg>',"angles-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M77.3 256 214.7 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256zm192 0L406.7 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L269.3 256z"/></svg>',"angles-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M434.7 256 297.3 118.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l160 160c12.5 12.5 12.5 32.8 0 45.3l-160 160c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L434.7 256zm-192 0L105.3 118.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l160 160c12.5 12.5 12.5 32.8 0 45.3l-160 160c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L242.7 256z"/></svg>',bold:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l32 0 0 320-32 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l224 0c70.7 0 128-57.3 128-128 0-46.5-24.8-87.3-62-109.7 18.7-22.3 30-51 30-82.3 0-70.7-57.3-128-128-128L32 32zM288 160c0 35.3-28.7 64-64 64l-96 0 0-128 96 0c35.3 0 64 28.7 64 64zM128 416l0-128 128 0c35.3 0 64 28.7 64 64s-28.7 64-64 64l-128 0z"/></svg>',check:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M434.8 70.1c14.3 10.4 17.5 30.4 7.1 44.7l-256 352c-5.5 7.6-14 12.3-23.4 13.1s-18.5-2.7-25.1-9.3l-128-128c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l101.5 101.5 234-321.7c10.4-14.3 30.4-17.5 44.7-7.1z"/></svg>',"chevron-down":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M201.4 406.6c12.5 12.5 32.8 12.5 45.3 0l192-192c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L224 338.7 54.6 169.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l192 192z"/></svg>',"chevron-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M9.4 233.4c-12.5 12.5-12.5 32.8 0 45.3l192 192c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256 246.6 86.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-192 192z"/></svg>',"chevron-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M311.1 233.4c12.5 12.5 12.5 32.8 0 45.3l-192 192c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L243.2 256 73.9 86.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l192 192z"/></svg>',circle:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z"/></svg>',"closed-captioning":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M64 192C64 156.7 92.7 128 128 128L512 128C547.3 128 576 156.7 576 192L576 448C576 483.3 547.3 512 512 512L128 512C92.7 512 64 483.3 64 448L64 192zM216 272L248 272C252.4 272 256 275.6 256 280C256 293.3 266.7 304 280 304C293.3 304 304 293.3 304 280C304 249.1 278.9 224 248 224L216 224C185.1 224 160 249.1 160 280L160 360C160 390.9 185.1 416 216 416L248 416C278.9 416 304 390.9 304 360C304 346.7 293.3 336 280 336C266.7 336 256 346.7 256 360C256 364.4 252.4 368 248 368L216 368C211.6 368 208 364.4 208 360L208 280C208 275.6 211.6 272 216 272zM384 280C384 275.6 387.6 272 392 272L424 272C428.4 272 432 275.6 432 280C432 293.3 442.7 304 456 304C469.3 304 480 293.3 480 280C480 249.1 454.9 224 424 224L392 224C361.1 224 336 249.1 336 280L336 360C336 390.9 361.1 416 392 416L424 416C454.9 416 480 390.9 480 360C480 346.7 469.3 336 456 336C442.7 336 432 346.7 432 360C432 364.4 428.4 368 424 368L392 368C387.6 368 384 364.4 384 360L384 280z"/></svg>',"closed-captioning-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M39 39.1C48.4 29.7 63.6 29.7 72.9 39.1L161.8 128L512 128C547.3 128 576 156.7 576 192L576 448C576 473.5 561.1 495.4 539.6 505.8L601 567.1C610.4 576.5 610.4 591.7 601 601C591.6 610.3 576.4 610.4 567.1 601L39 73.1C29.7 63.7 29.7 48.5 39 39.1zM384 350.1L384 279.9C384 275.5 387.6 271.9 392 271.9L424 271.9C428.4 271.9 432 275.5 432 279.9C432 293.2 442.7 303.9 456 303.9C469.3 303.9 480 293.2 480 279.9C480 249 454.9 223.9 424 223.9L392 223.9C361.1 223.9 336 249 336 279.9L336 302.1L384 350.1zM445.5 411.6C465.7 403.2 480 383.2 480 359.9C480 346.6 469.3 335.9 456 335.9C442.7 335.9 432 346.6 432 359.9C432 364.3 428.4 367.9 424 367.9L401.8 367.9L445.5 411.6zM162.3 264.1C160.8 269.1 160 274.5 160 280L160 360C160 390.9 185.1 416 216 416L248 416C266.1 416 282.1 407.5 292.4 394.2L410.2 512L128 512C92.7 512 64 483.3 64 448L64 192C64 184.2 65.4 176.7 68 169.8L162.3 264.1zM256.1 357.9C256 358.6 256 359.3 256 360C256 364.4 252.4 368 248 368L216 368C211.6 368 208 364.4 208 360L208 309.8L256.1 357.9z"/></svg>',code:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M360.8 1.2c-17-4.9-34.7 5-39.6 22l-128 448c-4.9 17 5 34.7 22 39.6s34.7-5 39.6-22l128-448c4.9-17-5-34.7-22-39.6zm64.6 136.1c-12.5 12.5-12.5 32.8 0 45.3l73.4 73.4-73.4 73.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l96-96c12.5-12.5 12.5-32.8 0-45.3l-96-96c-12.5-12.5-32.8-12.5-45.3 0zm-274.7 0c-12.5-12.5-32.8-12.5-45.3 0l-96 96c-12.5 12.5-12.5 32.8 0 45.3l96 96c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256 150.6 182.6c12.5-12.5 12.5-32.8 0-45.3z"/></svg>',compress:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M160 64c0-17.7-14.3-32-32-32S96 46.3 96 64l0 64-64 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l96 0c17.7 0 32-14.3 32-32l0-96zM32 320c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0 0 64c0 17.7 14.3 32 32 32s32-14.3 32-32l0-96c0-17.7-14.3-32-32-32l-96 0zM352 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 96c0 17.7 14.3 32 32 32l96 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-64 0 0-64zM320 320c-17.7 0-32 14.3-32 32l0 96c0 17.7 14.3 32 32 32s32-14.3 32-32l0-64 64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-96 0z"/></svg>',ellipsis:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.3.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M96 320C96 289.1 121.1 264 152 264C182.9 264 208 289.1 208 320C208 350.9 182.9 376 152 376C121.1 376 96 350.9 96 320zM264 320C264 289.1 289.1 264 320 264C350.9 264 376 289.1 376 320C376 350.9 350.9 376 320 376C289.1 376 264 350.9 264 320zM488 264C518.9 264 544 289.1 544 320C544 350.9 518.9 376 488 376C457.1 376 432 350.9 432 320C432 289.1 457.1 264 488 264z"/></svg>',"ellipsis-vertical":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M320 208C289.1 208 264 182.9 264 152C264 121.1 289.1 96 320 96C350.9 96 376 121.1 376 152C376 182.9 350.9 208 320 208zM320 432C350.9 432 376 457.1 376 488C376 518.9 350.9 544 320 544C289.1 544 264 518.9 264 488C264 457.1 289.1 432 320 432zM376 320C376 350.9 350.9 376 320 376C289.1 376 264 350.9 264 320C264 289.1 289.1 264 320 264C350.9 264 376 289.1 376 320z"/></svg>',eraser:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M178.5 416l123 0 65.3-65.3-173.5-173.5-126.7 126.7 112 112zM224 480l-45.5 0c-17 0-33.3-6.7-45.3-18.7L17 345C6.1 334.1 0 319.4 0 304s6.1-30.1 17-41L263 17C273.9 6.1 288.6 0 304 0s30.1 6.1 41 17L527 199c10.9 10.9 17 25.6 17 41s-6.1 30.1-17 41l-135 135 120 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-288 0z"/></svg>',expand:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 96C110.3 96 96 110.3 96 128L96 224C96 241.7 110.3 256 128 256C145.7 256 160 241.7 160 224L160 160L224 160C241.7 160 256 145.7 256 128C256 110.3 241.7 96 224 96L128 96zM160 416C160 398.3 145.7 384 128 384C110.3 384 96 398.3 96 416L96 512C96 529.7 110.3 544 128 544L224 544C241.7 544 256 529.7 256 512C256 494.3 241.7 480 224 480L160 480L160 416zM416 96C398.3 96 384 110.3 384 128C384 145.7 398.3 160 416 160L480 160L480 224C480 241.7 494.3 256 512 256C529.7 256 544 241.7 544 224L544 128C544 110.3 529.7 96 512 96L416 96zM544 416C544 398.3 529.7 384 512 384C494.3 384 480 398.3 480 416L480 480L416 480C398.3 480 384 494.3 384 512C384 529.7 398.3 544 416 544L512 544C529.7 544 544 529.7 544 512L544 416z"/></svg>',eyedropper:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M341.6 29.2l-101.6 101.6-9.4-9.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-9.4-9.4 101.6-101.6c39-39 39-102.2 0-141.1s-102.2-39-141.1 0zM55.4 323.3c-15 15-23.4 35.4-23.4 56.6l0 42.4-26.6 39.9c-8.5 12.7-6.8 29.6 4 40.4s27.7 12.5 40.4 4l39.9-26.6 42.4 0c21.2 0 41.6-8.4 56.6-23.4l109.4-109.4-45.3-45.3-109.4 109.4c-3 3-7.1 4.7-11.3 4.7l-36.1 0 0-36.1c0-4.2 1.7-8.3 4.7-11.3l109.4-109.4-45.3-45.3-109.4 109.4z"/></svg>',"fill-drip":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M309.7 71.6l-64.4 64.4 33.4 33.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0l-33.4-33.4-96.4 96.4c-2.9 2.9-5.1 6.5-6.3 10.3l321.5 0 53.7-53.7c4.9-4.9 7.6-11.5 7.6-18.3s-2.7-13.5-7.6-18.3L346.3 71.6C341.5 66.7 334.9 64 328 64s-13.5 2.7-18.3 7.6zM58.3 232.4l96.4-96.4-49.4-49.4c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0L200 90.7 264.4 26.3C281.3 9.5 304.1 0 328 0s46.7 9.5 63.6 26.3L517.7 152.4C534.5 169.3 544 192.1 544 216s-9.5 46.7-26.3 63.6L311.6 485.7C294.7 502.5 271.9 512 248 512s-46.7-9.5-63.6-26.3L58.3 359.6C41.5 342.7 32 319.9 32 296s9.5-46.7 26.3-63.6zM512 544c-35.3 0-64-28.7-64-64 0-25.2 32.6-79.6 51.2-108.7 6-9.4 19.5-9.4 25.5 0 18.7 29.1 51.2 83.5 51.2 108.7 0 35.3-28.7 64-64 64z"/></svg>',film:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 96C0 60.7 28.7 32 64 32l320 0c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96zM48 368l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0c-8.8 0-16 7.2-16 16zm304-16c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0zM48 240l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0c-8.8 0-16 7.2-16 16zm304-16c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0zM48 112l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16L64 96c-8.8 0-16 7.2-16 16zM352 96c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0z"/></svg>',filter:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 64C19.1 64 7.4 71.8 2.4 83.8S.2 109.5 9.4 118.6L192 301.3 192 416c0 8.5 3.4 16.6 9.4 22.6l64 64c9.2 9.2 22.9 11.9 34.9 6.9S320 492.9 320 480l0-178.7 182.6-182.6c9.2-9.2 11.9-22.9 6.9-34.9S492.9 64 480 64L32 64z"/></svg>',font:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M285.1 50.7C279.9 39.3 268.5 32 256 32s-23.9 7.3-29.1 18.7L59.5 416 48 416c-17.7 0-32 14.3-32 32s14.3 32 32 32l88 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-6.1 0 22-48 208.3 0 22 48-6.1 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l88 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-11.5 0-167.4-365.3zM330.8 304L181.2 304 256 140.8 330.8 304z"/></svg>',forward:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M403.7 107.1C392.1 96 375 92.9 360.3 99.2C345.6 105.5 336 120 336 136L336 272.3L163.7 107.2C152.1 96 135 92.9 120.3 99.2C105.6 105.5 96 120 96 136L96 504C96 520 105.6 534.5 120.3 540.8C135 547.1 152.1 544 163.7 532.9L336 367.7L336 504C336 520 345.6 534.5 360.3 540.8C375 547.1 392.1 544 403.7 532.9L595.7 348.9C603.6 341.4 608 330.9 608 320C608 309.1 603.5 298.7 595.7 291.1L403.7 107.1z"/></svg>',file:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M192 64C156.7 64 128 92.7 128 128L128 512C128 547.3 156.7 576 192 576L448 576C483.3 576 512 547.3 512 512L512 234.5C512 217.5 505.3 201.2 493.3 189.2L386.7 82.7C374.7 70.7 358.5 64 341.5 64L192 64zM453.5 240L360 240C346.7 240 336 229.3 336 216L336 122.5L453.5 240z"/></svg>',"file-audio":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM389.8 307.7C380.7 301.4 368.3 303.6 362 312.7C355.7 321.8 357.9 334.2 367 340.5C390.9 357.2 406.4 384.8 406.4 416C406.4 447.2 390.8 474.9 367 491.5C357.9 497.8 355.7 510.3 362 519.3C368.3 528.3 380.8 530.6 389.8 524.3C423.9 500.5 446.4 460.8 446.4 416C446.4 371.2 424 331.5 389.8 307.7zM208 376C199.2 376 192 383.2 192 392L192 440C192 448.8 199.2 456 208 456L232 456L259.2 490C262.2 493.8 266.8 496 271.7 496L272 496C280.8 496 288 488.8 288 480L288 352C288 343.2 280.8 336 272 336L271.7 336C266.8 336 262.2 338.2 259.2 342L232 376L208 376zM336 448.2C336 458.9 346.5 466.4 354.9 459.8C367.8 449.5 376 433.7 376 416C376 398.3 367.8 382.5 354.9 372.2C346.5 365.5 336 373.1 336 383.8L336 448.3z"/></svg>',"file-code":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM282.2 359.6C290.8 349.5 289.7 334.4 279.6 325.8C269.5 317.2 254.4 318.3 245.8 328.4L197.8 384.4C190.1 393.4 190.1 406.6 197.8 415.6L245.8 471.6C254.4 481.7 269.6 482.8 279.6 474.2C289.6 465.6 290.8 450.4 282.2 440.4L247.6 400L282.2 359.6zM394.2 328.4C385.6 318.3 370.4 317.2 360.4 325.8C350.4 334.4 349.2 349.6 357.8 359.6L392.4 400L357.8 440.4C349.2 450.5 350.3 465.6 360.4 474.2C370.5 482.8 385.6 481.7 394.2 471.6L442.2 415.6C449.9 406.6 449.9 393.4 442.2 384.4L394.2 328.4z"/></svg>',"file-excel":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM292 330.7C284.6 319.7 269.7 316.7 258.7 324C247.7 331.3 244.7 346.3 252 357.3L291.2 416L252 474.7C244.6 485.7 247.6 500.6 258.7 508C269.8 515.4 284.6 512.4 292 501.3L320 459.3L348 501.3C355.4 512.3 370.3 515.3 381.3 508C392.3 500.7 395.3 485.7 388 474.7L348.8 416L388 357.3C395.4 346.3 392.4 331.4 381.3 324C370.2 316.6 355.4 319.6 348 330.7L320 372.7L292 330.7z"/></svg>',"file-image":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM256 320C256 302.3 241.7 288 224 288C206.3 288 192 302.3 192 320C192 337.7 206.3 352 224 352C241.7 352 256 337.7 256 320zM220.6 512L419.4 512C435.2 512 448 499.2 448 483.4C448 476.1 445.2 469 440.1 463.7L343.3 361.9C337.3 355.6 328.9 352 320.1 352L319.8 352C311 352 302.7 355.6 296.6 361.9L199.9 463.7C194.8 469 192 476.1 192 483.4C192 499.2 204.8 512 220.6 512z"/></svg>',"file-pdf":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 64C92.7 64 64 92.7 64 128L64 512C64 547.3 92.7 576 128 576L208 576L208 464C208 428.7 236.7 400 272 400L448 400L448 234.5C448 217.5 441.3 201.2 429.3 189.2L322.7 82.7C310.7 70.7 294.5 64 277.5 64L128 64zM389.5 240L296 240C282.7 240 272 229.3 272 216L272 122.5L389.5 240zM272 444C261 444 252 453 252 464L252 592C252 603 261 612 272 612C283 612 292 603 292 592L292 564L304 564C337.1 564 364 537.1 364 504C364 470.9 337.1 444 304 444L272 444zM304 524L292 524L292 484L304 484C315 484 324 493 324 504C324 515 315 524 304 524zM400 444C389 444 380 453 380 464L380 592C380 603 389 612 400 612L432 612C460.7 612 484 588.7 484 560L484 496C484 467.3 460.7 444 432 444L400 444zM420 572L420 484L432 484C438.6 484 444 489.4 444 496L444 560C444 566.6 438.6 572 432 572L420 572zM508 464L508 592C508 603 517 612 528 612C539 612 548 603 548 592L548 548L576 548C587 548 596 539 596 528C596 517 587 508 576 508L548 508L548 484L576 484C587 484 596 475 596 464C596 453 587 444 576 444L528 444C517 444 508 453 508 464z"/></svg>',"file-powerpoint":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM280 320C266.7 320 256 330.7 256 344L256 488C256 501.3 266.7 512 280 512C293.3 512 304 501.3 304 488L304 464L328 464C367.8 464 400 431.8 400 392C400 352.2 367.8 320 328 320L280 320zM328 416L304 416L304 368L328 368C341.3 368 352 378.7 352 392C352 405.3 341.3 416 328 416z"/></svg>',"file-video":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM208 368L208 464C208 481.7 222.3 496 240 496L336 496C353.7 496 368 481.7 368 464L368 440L403 475C406.2 478.2 410.5 480 415 480C424.4 480 432 472.4 432 463L432 368.9C432 359.5 424.4 351.9 415 351.9C410.5 351.9 406.2 353.7 403 356.9L368 391.9L368 367.9C368 350.2 353.7 335.9 336 335.9L240 335.9C222.3 335.9 208 350.2 208 367.9z"/></svg>',"file-word":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM263.4 338.8C260.5 325.9 247.7 317.7 234.8 320.6C221.9 323.5 213.7 336.3 216.6 349.2L248.6 493.2C250.9 503.7 260 511.4 270.8 512C281.6 512.6 291.4 505.9 294.8 495.6L320 419.9L345.2 495.6C348.6 505.8 358.4 512.5 369.2 512C380 511.5 389.1 503.8 391.4 493.2L423.4 349.2C426.3 336.3 418.1 323.4 405.2 320.6C392.3 317.8 379.4 325.9 376.6 338.8L363.4 398.2L342.8 336.4C339.5 326.6 330.4 320 320 320C309.6 320 300.5 326.6 297.2 336.4L276.6 398.2L263.4 338.8z"/></svg>',"file-zipper":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM192 136C192 149.3 202.7 160 216 160L264 160C277.3 160 288 149.3 288 136C288 122.7 277.3 112 264 112L216 112C202.7 112 192 122.7 192 136zM192 232C192 245.3 202.7 256 216 256L264 256C277.3 256 288 245.3 288 232C288 218.7 277.3 208 264 208L216 208C202.7 208 192 218.7 192 232zM256 304L224 304C206.3 304 192 318.3 192 336L192 384C192 410.5 213.5 432 240 432C266.5 432 288 410.5 288 384L288 336C288 318.3 273.7 304 256 304zM240 368C248.8 368 256 375.2 256 384C256 392.8 248.8 400 240 400C231.2 400 224 392.8 224 384C224 375.2 231.2 368 240 368z"/></svg>',"forward-step":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M21 36.8c12.9-7 28.7-6.3 41 1.8L320 208.1 320 64c0-17.7 14.3-32 32-32s32 14.3 32 32l0 384c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-144.1-258 169.6c-12.3 8.1-28 8.8-41 1.8S0 454.7 0 440L0 72C0 57.3 8.1 43.8 21 36.8z"/></svg>',gauge:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zm320 96c0-26.9-16.5-49.9-40-59.3L280 120c0-13.3-10.7-24-24-24s-24 10.7-24 24l0 172.7c-23.5 9.5-40 32.5-40 59.3 0 35.3 28.7 64 64 64s64-28.7 64-64zM144 176a32 32 0 1 0 0-64 32 32 0 1 0 0 64zm-16 80a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm288 32a32 32 0 1 0 0-64 32 32 0 1 0 0 64zM400 144a32 32 0 1 0 -64 0 32 32 0 1 0 64 0z"/></svg>',gear:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M259.1 73.5C262.1 58.7 275.2 48 290.4 48L350.2 48C365.4 48 378.5 58.7 381.5 73.5L396 143.5C410.1 149.5 423.3 157.2 435.3 166.3L503.1 143.8C517.5 139 533.3 145 540.9 158.2L570.8 210C578.4 223.2 575.7 239.8 564.3 249.9L511 297.3C511.9 304.7 512.3 312.3 512.3 320C512.3 327.7 511.8 335.3 511 342.7L564.4 390.2C575.8 400.3 578.4 417 570.9 430.1L541 481.9C533.4 495 517.6 501.1 503.2 496.3L435.4 473.8C423.3 482.9 410.1 490.5 396.1 496.6L381.7 566.5C378.6 581.4 365.5 592 350.4 592L290.6 592C275.4 592 262.3 581.3 259.3 566.5L244.9 496.6C230.8 490.6 217.7 482.9 205.6 473.8L137.5 496.3C123.1 501.1 107.3 495.1 99.7 481.9L69.8 430.1C62.2 416.9 64.9 400.3 76.3 390.2L129.7 342.7C128.8 335.3 128.4 327.7 128.4 320C128.4 312.3 128.9 304.7 129.7 297.3L76.3 249.8C64.9 239.7 62.3 223 69.8 209.9L99.7 158.1C107.3 144.9 123.1 138.9 137.5 143.7L205.3 166.2C217.4 157.1 230.6 149.5 244.6 143.4L259.1 73.5zM320.3 400C364.5 399.8 400.2 363.9 400 319.7C399.8 275.5 363.9 239.8 319.7 240C275.5 240.2 239.8 276.1 240 320.3C240.2 364.5 276.1 400.2 320.3 400z"/></svg>',"grip-lines":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 288c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 288zm0-128c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 160z"/></svg>',"grip-vertical":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M128 40c0-22.1-17.9-40-40-40L40 0C17.9 0 0 17.9 0 40L0 88c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48zm0 192c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48zM0 424l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40zM320 40c0-22.1-17.9-40-40-40L232 0c-22.1 0-40 17.9-40 40l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48zM192 232l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40zM320 424c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48z"/></svg>',heading:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 64C0 46.3 14.3 32 32 32l96 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-16 0 0 112 224 0 0-112-16 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l96 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-16 0 0 320 16 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-96 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l16 0 0-144-224 0 0 144 16 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-96 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l16 0 0-320-16 0C14.3 96 0 81.7 0 64z"/></svg>',highlighter:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M315 315L473.4 99.9 444.1 70.6 229 229 315 315zm-187 5l0 0 0-71.7c0-15.3 7.2-29.6 19.5-38.6L420.6 8.4C428 2.9 437 0 446.2 0 457.6 0 468.5 4.5 476.6 12.6l54.8 54.8c8.1 8.1 12.6 19 12.6 30.5 0 9.2-2.9 18.2-8.4 25.6L334.4 396.5c-9 12.3-23.4 19.5-38.6 19.5l-71.7 0-25.4 25.4c-12.5 12.5-32.8 12.5-45.3 0l-50.7-50.7c-12.5-12.5-12.5-32.8 0-45.3L128 320zM7 466.3l51.7-51.7 70.6 70.6-19.7 19.7c-4.5 4.5-10.6 7-17 7L24 512c-13.3 0-24-10.7-24-24l0-4.7c0-6.4 2.5-12.5 7-17z"/></svg>',image:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M64 32C28.7 32 0 60.7 0 96L0 416c0 35.3 28.7 64 64 64l320 0c35.3 0 64-28.7 64-64l0-320c0-35.3-28.7-64-64-64L64 32zm64 80a48 48 0 1 1 0 96 48 48 0 1 1 0-96zM272 224c8.4 0 16.1 4.4 20.5 11.5l88 144c4.5 7.4 4.7 16.7 .5 24.3S368.7 416 360 416L88 416c-8.9 0-17.2-5-21.3-12.9s-3.5-17.5 1.6-24.8l56-80c4.5-6.4 11.8-10.2 19.7-10.2s15.2 3.8 19.7 10.2l26.4 37.8 61.4-100.5c4.4-7.1 12.1-11.5 20.5-11.5z"/></svg>',indent:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 64C0 46.3 14.3 32 32 32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 96C14.3 96 0 81.7 0 64zM192 192c0-17.7 14.3-32 32-32l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32zm32 96l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zM0 448c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32zM127.8 268.6L25.8 347.9C15.3 356.1 0 348.6 0 335.3L0 176.7c0-13.3 15.3-20.8 25.8-12.6l101.9 79.3c8.2 6.4 8.2 18.9 0 25.3z"/></svg>',indeterminate:'<svg part="indeterminate-icon" class="icon" viewBox="0 0 16 16"><g stroke="none" stroke-width="1" fill="none" fill-rule="evenodd" stroke-linecap="round"><g stroke="currentColor" stroke-width="2"><g transform="translate(2.285714 6.857143)"><path d="M10.2857143,1.14285714 L1.14285714,1.14285714"/></g></g></g></svg>',italic:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 64c0-17.7 14.3-32 32-32l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-58.7 0-133.3 320 64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l58.7 0 133.3-320-64 0c-17.7 0-32-14.3-32-32z"/></svg>',link:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M419.5 96c-16.6 0-32.7 4.5-46.8 12.7-15.8-16-34.2-29.4-54.5-39.5 28.2-24 64.1-37.2 101.3-37.2 86.4 0 156.5 70 156.5 156.5 0 41.5-16.5 81.3-45.8 110.6l-71.1 71.1c-29.3 29.3-69.1 45.8-110.6 45.8-86.4 0-156.5-70-156.5-156.5 0-1.5 0-3 .1-4.5 .5-17.7 15.2-31.6 32.9-31.1s31.6 15.2 31.1 32.9c0 .9 0 1.8 0 2.6 0 51.1 41.4 92.5 92.5 92.5 24.5 0 48-9.7 65.4-27.1l71.1-71.1c17.3-17.3 27.1-40.9 27.1-65.4 0-51.1-41.4-92.5-92.5-92.5zM275.2 173.3c-1.9-.8-3.8-1.9-5.5-3.1-12.6-6.5-27-10.2-42.1-10.2-24.5 0-48 9.7-65.4 27.1L91.1 258.2c-17.3 17.3-27.1 40.9-27.1 65.4 0 51.1 41.4 92.5 92.5 92.5 16.5 0 32.6-4.4 46.7-12.6 15.8 16 34.2 29.4 54.6 39.5-28.2 23.9-64 37.2-101.3 37.2-86.4 0-156.5-70-156.5-156.5 0-41.5 16.5-81.3 45.8-110.6l71.1-71.1c29.3-29.3 69.1-45.8 110.6-45.8 86.6 0 156.5 70.6 156.5 156.9 0 1.3 0 2.6 0 3.9-.4 17.7-15.1 31.6-32.8 31.2s-31.6-15.1-31.2-32.8c0-.8 0-1.5 0-2.3 0-33.7-18-63.3-44.8-79.6z"/></svg>',"link-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-122-122c4.2-3.4 8.3-7.1 12.1-10.9l71.1-71.1c29.3-29.3 45.8-69.1 45.8-110.6 0-86.4-70-156.5-156.5-156.5-37.3 0-73.1 13.3-101.3 37.2 20.3 10.1 38.7 23.5 54.5 39.5 14.1-8.3 30.2-12.7 46.8-12.7 51.1 0 92.5 41.4 92.5 92.5 0 24.5-9.7 48-27.1 65.4l-71.1 71.1c-3.9 3.9-8.1 7.4-12.6 10.5l-47.5-47.5c16.5-.9 29.7-14.4 30.2-31.1 0-1.3 0-2.6 0-3.9 0-86.3-69.9-156.9-156.5-156.9-19.2 0-37.9 3.5-55.5 10.2L41-24.9zM225.9 160c.6 0 1.1 0 1.7 0 15.1 0 29.5 3.7 42.1 10.2 1.8 1.2 3.6 2.3 5.5 3.1 26.8 16.3 44.8 45.9 44.8 79.6 0 .4 0 .8 0 1.2L225.9 160zM346.2 416L192 261.8c1.2 84.6 69.6 152.9 154.1 154.1zM139.7 209.5l-45.3-45.3-48.6 48.6c-29.3 29.3-45.8 69.1-45.8 110.6 0 86.4 70 156.5 156.5 156.5 37.2 0 73.1-13.3 101.3-37.2-20.3-10.1-38.8-23.5-54.6-39.5-14 8.2-30.1 12.6-46.7 12.6-51.1 0-92.5-41.4-92.5-92.5 0-24.5 9.7-48 27.1-65.4l48.6-48.6z"/></svg>',"list-ol":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 72C0 58.8 10.7 48 24 48l48 0c13.3 0 24 10.7 24 24l0 104 24 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-96 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l24 0 0-80-24 0C10.7 96 0 85.3 0 72zM30.4 301.2C41.8 292.6 55.7 288 70 288l4.9 0c33.7 0 61.1 27.4 61.1 61.1 0 19.6-9.4 37.9-25.2 49.4l-24 17.5 33.2 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-90.7 0C13.1 464 0 450.9 0 434.7 0 425.3 4.5 416.5 12.1 411l70.5-51.3c3.4-2.5 5.4-6.4 5.4-10.6 0-7.2-5.9-13.1-13.1-13.1L70 336c-3.9 0-7.7 1.3-10.8 3.6L38.4 355.2c-10.6 8-25.6 5.8-33.6-4.8S-1 324.8 9.6 316.8l20.8-15.6zM224 64l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zm0 160l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zm0 160l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32z"/></svg>',"list-ul":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 144a48 48 0 1 0 0-96 48 48 0 1 0 0 96zM192 64c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L192 64zm0 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-288 0zm0 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-288 0zM48 464a48 48 0 1 0 0-96 48 48 0 1 0 0 96zM96 256a48 48 0 1 0 -96 0 48 48 0 1 0 96 0z"/></svg>',"magnifying-glass":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM208 352a144 144 0 1 0 0-288 144 144 0 1 0 0 288z"/></svg>',"magnifying-glass-minus":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2026 Fonticons, Inc. --><path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM136 184c-13.3 0-24 10.7-24 24s10.7 24 24 24l144 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-144 0z"/></svg>',"magnifying-glass-plus":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2026 Fonticons, Inc. --><path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM208 112c-13.3 0-24 10.7-24 24l0 48-48 0c-13.3 0-24 10.7-24 24s10.7 24 24 24l48 0 0 48c0 13.3 10.7 24 24 24s24-10.7 24-24l0-48 48 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-48 0 0-48c0-13.3-10.7-24-24-24z"/></svg>',minus:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M0 256c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32z"/></svg>',outdent:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M.4 64c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-384 0C14.8 96 .4 81.7 .4 64zm192 128c0-17.7 14.3-32 32-32l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32zm32 96l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zM.4 448c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-384 0c-17.7 0-32-14.3-32-32zM.7 268.6c-8.2-6.4-8.2-18.9 0-25.3l101.9-79.3c10.5-8.2 25.8-.7 25.8 12.6l0 158.6c0 13.3-15.3 20.8-25.8 12.6L.7 268.6z"/></svg>',palette:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M512 256c0 .9 0 1.8 0 2.7-.4 36.5-33.6 61.3-70.1 61.3L344 320c-26.5 0-48 21.5-48 48 0 3.4 .4 6.7 1 9.9 2.1 10.2 6.5 20 10.8 29.9 6.1 13.8 12.1 27.5 12.1 42 0 31.8-21.6 60.7-53.4 62-3.5 .1-7 .2-10.6 .2-141.4 0-256-114.6-256-256S114.6 0 256 0 512 114.6 512 256zM128 288a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm0-96a32 32 0 1 0 0-64 32 32 0 1 0 0 64zM288 96a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm96 96a32 32 0 1 0 0-64 32 32 0 1 0 0 64z"/></svg>',paragraph:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M160 0L416 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-32 0 0 416c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-416-48 0 0 416c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-160-48 0C71.6 320 0 248.4 0 160S71.6 0 160 0z"/></svg>',paste:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M64 0C28.7 0 0 28.7 0 64L0 384c0 35.3 28.7 64 64 64l112 0 0-224c0-61.9 50.1-112 112-112l64 0 0-48c0-35.3-28.7-64-64-64L64 0zM248 112l-144 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l144 0c13.3 0 24 10.7 24 24s-10.7 24-24 24zm40 48c-35.3 0-64 28.7-64 64l0 224c0 35.3 28.7 64 64 64l160 0c35.3 0 64-28.7 64-64l0-165.5c0-17-6.7-33.3-18.7-45.3l-58.5-58.5c-12-12-28.3-18.7-45.3-18.7L288 160z"/></svg>',pause:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M48 32C21.5 32 0 53.5 0 80L0 432c0 26.5 21.5 48 48 48l64 0c26.5 0 48-21.5 48-48l0-352c0-26.5-21.5-48-48-48L48 32zm224 0c-26.5 0-48 21.5-48 48l0 352c0 26.5 21.5 48 48 48l64 0c26.5 0 48-21.5 48-48l0-352c0-26.5-21.5-48-48-48l-64 0z"/></svg>',"picture-in-picture":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M448 32c35.3 0 64 28.7 64 64l0 112-64 0 0-112-384 0 0 320 144 0 0 64-144 0-6.5-.3c-30.1-3.1-54.1-27-57.1-57.1L0 416 0 96C0 62.9 25.2 35.6 57.5 32.3L64 32 448 32zm16 224c26.5 0 48 21.5 48 48l0 128c0 26.5-21.5 48-48 48l-160 0c-26.5 0-48-21.5-48-48l0-128c0-26.5 21.5-48 48-48l160 0z"/></svg>',play:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M91.2 36.9c-12.4-6.8-27.4-6.5-39.6 .7S32 57.9 32 72l0 368c0 14.1 7.5 27.2 19.6 34.4s27.2 7.5 39.6 .7l336-184c12.8-7 20.8-20.5 20.8-35.1s-8-28.1-20.8-35.1l-336-184z"/></svg>',"play-circle":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zM188.3 147.1c-7.6 4.2-12.3 12.3-12.3 20.9l0 176c0 8.7 4.7 16.7 12.3 20.9s16.8 4.1 24.3-.5l144-88c7.1-4.4 11.5-12.1 11.5-20.5s-4.4-16.1-11.5-20.5l-144-88c-7.4-4.5-16.7-4.7-24.3-.5z"/></svg>',plus:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M352 128C352 110.3 337.7 96 320 96C302.3 96 288 110.3 288 128L288 288L128 288C110.3 288 96 302.3 96 320C96 337.7 110.3 352 128 352L288 352L288 512C288 529.7 302.3 544 320 544C337.7 544 352 529.7 352 512L352 352L512 352C529.7 352 544 337.7 544 320C544 302.3 529.7 288 512 288L352 288L352 128z"/></svg>',"quote-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 216C0 149.7 53.7 96 120 96l8 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-8 0c-30.9 0-56 25.1-56 56l0 8 64 0c35.3 0 64 28.7 64 64l0 64c0 35.3-28.7 64-64 64l-64 0c-35.3 0-64-28.7-64-64L0 216zm256 0c0-66.3 53.7-120 120-120l8 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-8 0c-30.9 0-56 25.1-56 56l0 8 64 0c35.3 0 64 28.7 64 64l0 64c0 35.3-28.7 64-64 64l-64 0c-35.3 0-64-28.7-64-64l0-136z"/></svg>',"rotate-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M24 192l144 0c9.7 0 18.5-5.8 22.2-14.8s1.7-19.3-5.2-26.2l-46.7-46.7c75.3-58.6 184.3-53.3 253.5 15.9 75 75 75 196.5 0 271.5s-196.5 75-271.5 0c-10.2-10.2-19-21.3-26.4-33-9.5-14.9-29.3-19.3-44.2-9.8s-19.3 29.3-9.8 44.2C49.7 408.7 61.4 423.5 75 437 175 537 337 537 437 437S537 175 437 75C342.8-19.3 193.3-24.7 92.7 58.8L41 7C34.1 .2 23.8-1.9 14.8 1.8S0 14.3 0 24L0 168c0 13.3 10.7 24 24 24z"/></svg>',"rotate-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M488 192l-144 0c-9.7 0-18.5-5.8-22.2-14.8s-1.7-19.3 5.2-26.2l46.7-46.7c-75.3-58.6-184.3-53.3-253.5 15.9-75 75-75 196.5 0 271.5s196.5 75 271.5 0c8.2-8.2 15.5-16.9 21.9-26.1 10.1-14.5 30.1-18 44.6-7.9s18 30.1 7.9 44.6c-8.5 12.2-18.2 23.8-29.1 34.7-100 100-262.1 100-362 0S-25 175 75 75c94.3-94.3 243.7-99.6 344.3-16.2L471 7c6.9-6.9 17.2-8.9 26.2-5.2S512 14.3 512 24l0 144c0 13.3-10.7 24-24 24z"/></svg>',star:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M309.5-18.9c-4.1-8-12.4-13.1-21.4-13.1s-17.3 5.1-21.4 13.1L193.1 125.3 33.2 150.7c-8.9 1.4-16.3 7.7-19.1 16.3s-.5 18 5.8 24.4l114.4 114.5-25.2 159.9c-1.4 8.9 2.3 17.9 9.6 23.2s16.9 6.1 25 2L288.1 417.6 432.4 491c8 4.1 17.7 3.3 25-2s11-14.2 9.6-23.2L441.7 305.9 556.1 191.4c6.4-6.4 8.6-15.8 5.8-24.4s-10.1-14.9-19.1-16.3L383 125.3 309.5-18.9z"/></svg>',strikethrough:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M96 157.5C96 88.2 152.2 32 221.5 32L368 32c17.7 0 32 14.3 32 32s-14.3 32-32 32L221.5 96c-34 0-61.5 27.5-61.5 61.5 0 31 23.1 57.2 53.9 61l44.1 5.5 222 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32s14.3-32 32-32l83.1 0C103 204.6 96 181.8 96 157.5zM349.2 336l65.5 0c.9 6.1 1.4 12.2 1.4 18.5 0 69.3-56.2 125.5-125.5 125.5L144 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l146.5 0c34 0 61.5-27.5 61.5-61.5 0-6.4-1-12.7-2.8-18.5z"/></svg>',subscript:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M96 64C78.3 64 64 78.3 64 96s14.3 32 32 32l15.3 0 89.6 128-89.6 128-15.3 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l32 0c10.4 0 20.2-5.1 26.2-13.6L240 311.8 325.8 434.4c6 8.6 15.8 13.6 26.2 13.6l32 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-15.3 0-89.6-128 89.6-128 15.3 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-32 0c-10.4 0-20.2 5.1-26.2 13.6L240 200.2 154.2 77.6C148.2 69.1 138.4 64 128 64L96 64zM544 320c0-11.1-5.7-21.4-15.2-27.2s-21.2-6.4-31.1-1.4l-32 16c-15.8 7.9-22.2 27.1-14.3 42.9 5.6 11.2 16.9 17.7 28.6 17.7l0 80c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l0-128z"/></svg>',superscript:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M544 32c0-11.1-5.7-21.4-15.2-27.2s-21.2-6.4-31.1-1.4l-32 16C449.9 27.3 443.5 46.5 451.4 62.3 457 73.5 468.3 80 480 80l0 80c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l0-128zM96 64C78.3 64 64 78.3 64 96s14.3 32 32 32l15.3 0 89.6 128-89.6 128-15.3 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l32 0c10.4 0 20.2-5.1 26.2-13.6L240 311.8 325.8 434.4c6 8.6 15.8 13.6 26.2 13.6l32 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-15.3 0-89.6-128 89.6-128 15.3 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-32 0c-10.4 0-20.2 5.1-26.2 13.6L240 200.2 154.2 77.6C148.2 69.1 138.4 64 128 64L96 64z"/></svg>',table:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M384 32c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64l-320 0-6.5-.3C25.2 476.4 0 449.1 0 416L0 96C0 60.7 28.7 32 64 32l320 0zM64 320l0 96 128 0 0-96-128 0zm192 0l0 96 128 0 0-96-128 0zM64 256l128 0 0-96-128 0 0 96zm192 0l128 0 0-96-128 0 0 96z"/></svg>',"table-cells":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M384 96l0 64-64 0 0-64 64 0zm0 128l0 64-64 0 0-64 64 0zm0 128l0 64-64 0 0-64 64 0zM256 288l-64 0 0-64 64 0 0 64zm-64 64l64 0 0 64-64 0 0-64zm-64-64l-64 0 0-64 64 0 0 64zM64 352l64 0 0 64-64 0 0-64zm0-192l0-64 64 0 0 64-64 0zm128 0l0-64 64 0 0 64-64 0zM64 32C28.7 32 0 60.7 0 96L0 416c0 35.3 28.7 64 64 64l320 0c35.3 0 64-28.7 64-64l0-320c0-35.3-28.7-64-64-64L64 32z"/></svg>',"table-cells-large":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M384 96l-128 0 0 128 128 0 0-128zm64 128l0 192c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96C0 60.7 28.7 32 64 32l320 0c35.3 0 64 28.7 64 64l0 128zM64 288l0 128 128 0 0-128-128 0zm128-64l0-128-128 0 0 128 128 0zm64 64l0 128 128 0 0-128-128 0z"/></svg>',"table-columns":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 96C0 60.7 28.7 32 64 32l320 0c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96zm64 64l0 256 128 0 0-256-128 0zm320 0l-128 0 0 256 128 0 0-256z"/></svg>',"text-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9L322.7 256.9 368.2 96 471 96 465 120.2c-4.3 17.1 6.1 34.5 23.3 38.8s34.5-6.1 38.8-23.3l11-44.1C545.6 61.3 522.7 32 491.5 32l-319 0c-19.8 0-37.3 12.1-44.5 30.1l-87-87zM180.4 114.5l4.6-18.5 116.7 0-30.8 109-90.5-90.5zM241 310.8L211.3 416 160 416c-17.7 0-32 14.3-32 32s14.3 32 32 32l160 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-42.2 0 15.1-53.3-51.9-51.9z"/></svg>',thumbtack:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 32C32 14.3 46.3 0 64 0L320 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-29.5 0 10.3 134.1c37.1 21.2 65.8 56.4 78.2 99.7l3.8 13.4c2.8 9.7 .8 20-5.2 28.1S362 352 352 352L32 352c-10 0-19.5-4.7-25.5-12.7s-8-18.4-5.2-28.1L5 297.8c12.4-43.3 41-78.5 78.2-99.7L93.5 64 64 64C46.3 64 32 49.7 32 32zM160 400l64 0 0 112c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-112z"/></svg>',trash:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M136.7 5.9L128 32 32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-96 0-8.7-26.1C306.9-7.2 294.7-16 280.9-16L167.1-16c-13.8 0-26 8.8-30.4 21.9zM416 144L32 144 53.1 467.1C54.7 492.4 75.7 512 101 512L347 512c25.3 0 46.3-19.6 47.9-44.9L416 144z"/></svg>',underline:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 32C0 14.3 14.3 0 32 0L96 0c17.7 0 32 14.3 32 32S113.7 64 96 64l0 160c0 53 43 96 96 96s96-43 96-96l0-160c-17.7 0-32-14.3-32-32S270.3 0 288 0l64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l0 160c0 88.4-71.6 160-160 160S32 312.4 32 224L32 64C14.3 64 0 49.7 0 32zM0 480c0-17.7 14.3-32 32-32l320 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 512c-17.7 0-32-14.3-32-32z"/></svg>',"up-down":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M406.6 502.6l96-96c9.2-9.2 11.9-22.9 6.9-34.9S492.9 352 480 352l-64 0 0-320c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 320-64 0c-12.9 0-24.6 7.8-29.6 19.8s-2.2 25.7 6.9 34.9l96 96c12.5 12.5 32.8 12.5 45.3 0zM150.6 9.4c-12.5-12.5-32.8-12.5-45.3 0l-96 96c-9.2 9.2-11.9 22.9-6.9 34.9S19.1 160 32 160l64 0 0 320c0 17.7 14.3 32 32 32s32-14.3 32-32l0-320 64 0c12.9 0 24.6-7.8 29.6-19.8s2.2-25.7-6.9-34.9l-96-96z"/></svg>',upload:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M352 173.3L352 384C352 401.7 337.7 416 320 416C302.3 416 288 401.7 288 384L288 173.3L246.6 214.7C234.1 227.2 213.8 227.2 201.3 214.7C188.8 202.2 188.8 181.9 201.3 169.4L297.3 73.4C309.8 60.9 330.1 60.9 342.6 73.4L438.6 169.4C451.1 181.9 451.1 202.2 438.6 214.7C426.1 227.2 405.8 227.2 393.3 214.7L352 173.3zM320 464C364.2 464 400 428.2 400 384L480 384C515.3 384 544 412.7 544 448L544 480C544 515.3 515.3 544 480 544L160 544C124.7 544 96 515.3 96 480L96 448C96 412.7 124.7 384 160 384L240 384C240 428.2 275.8 464 320 464zM464 488C477.3 488 488 477.3 488 464C488 450.7 477.3 440 464 440C450.7 440 440 450.7 440 464C440 477.3 450.7 488 464 488z"/></svg>',user:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M224 248a120 120 0 1 0 0-240 120 120 0 1 0 0 240zm-29.7 56C95.8 304 16 383.8 16 482.3 16 498.7 29.3 512 45.7 512l356.6 0c16.4 0 29.7-13.3 29.7-29.7 0-98.5-79.8-178.3-178.3-178.3l-59.4 0z"/></svg>',volume:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM441.1 107c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C443.3 170.7 464 210.9 464 256s-20.7 85.3-53.2 111.8c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5c43.2-35.2 70.9-88.9 70.9-149s-27.7-113.8-70.9-149zm-60.5 74.5c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C361.1 227.6 368 241 368 256s-6.9 28.4-17.7 37.3c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5C402.1 312.9 416 286.1 416 256s-13.9-56.9-35.5-74.5z"/></svg>',"volume-low":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM380.6 181.5c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C361.1 227.6 368 241 368 256s-6.9 28.4-17.7 37.3c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5C402.1 312.9 416 286.1 416 256s-13.9-56.9-35.5-74.5z"/></svg>',"volume-xmark":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM367 175c-9.4 9.4-9.4 24.6 0 33.9l47 47-47 47c-9.4 9.4-9.4 24.6 0 33.9s24.6 9.4 33.9 0l47-47 47 47c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-47-47 47-47c9.4-9.4 9.4-24.6 0-33.9s-24.6-9.4-33.9 0l-47 47-47-47c-9.4-9.4-24.6-9.4-33.9 0z"/></svg>',xmark:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M55.1 73.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L147.2 256 9.9 393.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192.5 301.3 329.9 438.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.8 256 375.1 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192.5 210.7 55.1 73.4z"/></svg>'},regular:{calendar:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M216 64C229.3 64 240 74.7 240 88L240 128L400 128L400 88C400 74.7 410.7 64 424 64C437.3 64 448 74.7 448 88L448 128L480 128C515.3 128 544 156.7 544 192L544 480C544 515.3 515.3 544 480 544L160 544C124.7 544 96 515.3 96 480L96 192C96 156.7 124.7 128 160 128L192 128L192 88C192 74.7 202.7 64 216 64zM216 176L160 176C151.2 176 144 183.2 144 192L144 240L496 240L496 192C496 183.2 488.8 176 480 176L216 176zM144 288L144 480C144 488.8 151.2 496 160 496L480 496C488.8 496 496 488.8 496 480L496 288L144 288z"/></svg>',"circle-question":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M464 256a208 208 0 1 0 -416 0 208 208 0 1 0 416 0zM0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zm256-80c-17.7 0-32 14.3-32 32 0 13.3-10.7 24-24 24s-24-10.7-24-24c0-44.2 35.8-80 80-80s80 35.8 80 80c0 47.2-36 67.2-56 74.5l0 3.8c0 13.3-10.7 24-24 24s-24-10.7-24-24l0-8.1c0-20.5 14.8-35.2 30.1-40.2 6.4-2.1 13.2-5.5 18.2-10.3 4.3-4.2 7.7-10 7.7-19.6 0-17.7-14.3-32-32-32zM224 368a32 32 0 1 1 64 0 32 32 0 1 1 -64 0z"/></svg>',"circle-xmark":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M256 48a208 208 0 1 1 0 416 208 208 0 1 1 0-416zm0 464a256 256 0 1 0 0-512 256 256 0 1 0 0 512zM167 167c-9.4 9.4-9.4 24.6 0 33.9l55 55-55 55c-9.4 9.4-9.4 24.6 0 33.9s24.6 9.4 33.9 0l55-55 55 55c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-55-55 55-55c9.4-9.4 9.4-24.6 0-33.9s-24.6-9.4-33.9 0l-55 55-55-55c-9.4-9.4-24.6-9.4-33.9 0z"/></svg>',clock:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M528 320C528 434.9 434.9 528 320 528C205.1 528 112 434.9 112 320C112 205.1 205.1 112 320 112C434.9 112 528 205.1 528 320zM64 320C64 461.4 178.6 576 320 576C461.4 576 576 461.4 576 320C576 178.6 461.4 64 320 64C178.6 64 64 178.6 64 320zM296 184L296 320C296 328 300 335.5 306.7 340L402.7 404C413.7 411.4 428.6 408.4 436 397.3C443.4 386.2 440.4 371.4 429.3 364L344 307.2L344 184C344 170.7 333.3 160 320 160C306.7 160 296 170.7 296 184z"/></svg>',copy:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M384 336l-192 0c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l133.5 0c4.2 0 8.3 1.7 11.3 4.7l58.5 58.5c3 3 4.7 7.1 4.7 11.3L400 320c0 8.8-7.2 16-16 16zM192 384l192 0c35.3 0 64-28.7 64-64l0-197.5c0-17-6.7-33.3-18.7-45.3L370.7 18.7C358.7 6.7 342.5 0 325.5 0L192 0c-35.3 0-64 28.7-64 64l0 256c0 35.3 28.7 64 64 64zM64 128c-35.3 0-64 28.7-64 64L0 448c0 35.3 28.7 64 64 64l192 0c35.3 0 64-28.7 64-64l0-16-48 0 0 16c0 8.8-7.2 16-16 16L64 464c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l16 0 0-48-16 0z"/></svg>',eye:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M288 80C222.8 80 169.2 109.6 128.1 147.7 89.6 183.5 63 226 49.4 256 63 286 89.6 328.5 128.1 364.3 169.2 402.4 222.8 432 288 432s118.8-29.6 159.9-67.7C486.4 328.5 513 286 526.6 256 513 226 486.4 183.5 447.9 147.7 406.8 109.6 353.2 80 288 80zM95.4 112.6C142.5 68.8 207.2 32 288 32s145.5 36.8 192.6 80.6c46.8 43.5 78.1 95.4 93 131.1 3.3 7.9 3.3 16.7 0 24.6-14.9 35.7-46.2 87.7-93 131.1-47.1 43.7-111.8 80.6-192.6 80.6S142.5 443.2 95.4 399.4c-46.8-43.5-78.1-95.4-93-131.1-3.3-7.9-3.3-16.7 0-24.6 14.9-35.7 46.2-87.7 93-131.1zM288 336c44.2 0 80-35.8 80-80 0-29.6-16.1-55.5-40-69.3-1.4 59.7-49.6 107.9-109.3 109.3 13.8 23.9 39.7 40 69.3 40zm-79.6-88.4c2.5 .3 5 .4 7.6 .4 35.3 0 64-28.7 64-64 0-2.6-.2-5.1-.4-7.6-37.4 3.9-67.2 33.7-71.1 71.1zm45.6-115c10.8-3 22.2-4.5 33.9-4.5 8.8 0 17.5 .9 25.8 2.6 .3 .1 .5 .1 .8 .2 57.9 12.2 101.4 63.7 101.4 125.2 0 70.7-57.3 128-128 128-61.6 0-113-43.5-125.2-101.4-1.8-8.6-2.8-17.5-2.8-26.6 0-11 1.4-21.8 4-32 .2-.7 .3-1.3 .5-1.9 11.9-43.4 46.1-77.6 89.5-89.5z"/></svg>',"eye-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-96.4-96.4c2.7-2.4 5.4-4.8 8-7.2 46.8-43.5 78.1-95.4 93-131.1 3.3-7.9 3.3-16.7 0-24.6-14.9-35.7-46.2-87.7-93-131.1-47.1-43.7-111.8-80.6-192.6-80.6-56.8 0-105.6 18.2-146 44.2L41-24.9zM176.9 111.1c32.1-18.9 69.2-31.1 111.1-31.1 65.2 0 118.8 29.6 159.9 67.7 38.5 35.7 65.1 78.3 78.6 108.3-13.6 30-40.2 72.5-78.6 108.3-3.1 2.8-6.2 5.6-9.4 8.4L393.8 328c14-20.5 22.2-45.3 22.2-72 0-70.7-57.3-128-128-128-26.7 0-51.5 8.2-72 22.2l-39.1-39.1zm182 182l-108-108c11.1-5.8 23.7-9.1 37.1-9.1 44.2 0 80 35.8 80 80 0 13.4-3.3 26-9.1 37.1zM103.4 173.2l-34-34c-32.6 36.8-55 75.8-66.9 104.5-3.3 7.9-3.3 16.7 0 24.6 14.9 35.7 46.2 87.7 93 131.1 47.1 43.7 111.8 80.6 192.6 80.6 37.3 0 71.2-7.9 101.5-20.6L352.2 422c-20 6.4-41.4 10-64.2 10-65.2 0-118.8-29.6-159.9-67.7-38.5-35.7-65.1-78.3-78.6-108.3 10.4-23.1 28.6-53.6 54-82.8z"/></svg>',star:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M288.1-32c9 0 17.3 5.1 21.4 13.1L383 125.3 542.9 150.7c8.9 1.4 16.3 7.7 19.1 16.3s.5 18-5.8 24.4L441.7 305.9 467 465.8c1.4 8.9-2.3 17.9-9.6 23.2s-17 6.1-25 2L288.1 417.6 143.8 491c-8 4.1-17.7 3.3-25-2s-11-14.2-9.6-23.2L134.4 305.9 20 191.4c-6.4-6.4-8.6-15.8-5.8-24.4s10.1-14.9 19.1-16.3l159.9-25.4 73.6-144.2c4.1-8 12.4-13.1 21.4-13.1zm0 76.8L230.3 158c-3.5 6.8-10 11.6-17.6 12.8l-125.5 20 89.8 89.9c5.4 5.4 7.9 13.1 6.7 20.7l-19.8 125.5 113.3-57.6c6.8-3.5 14.9-3.5 21.8 0l113.3 57.6-19.8-125.5c-1.2-7.6 1.3-15.3 6.7-20.7l89.8-89.9-125.5-20c-7.6-1.2-14.1-6-17.6-12.8L288.1 44.8z"/></svg>'}},Bu=new Map,s1={name:"system",resolver:(e,t="classic",o="solid")=>{let n=l=>{let a=l?.[o]?.[e]??(Fr[o]??Fr.solid)[e]??Fr.regular[e]??Fr.regular["circle-question"];return a?n1(a):""},s=Gl(e,En(),zr()),r=Nu[s];if(!r)return n();let i=Bu.get(s);return i||(i=r().then(l=>l.default,()=>{}),Bu.set(s,i)),i.then(n)},mutator:e=>{e.hasAttribute("fill")||e.setAttribute("fill","currentColor")}},Nr=s1;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var oa=[Fu,Nr],Zl=new Set;function Kl(e){Zl.add(e)}function Xl(e){Zl.delete(e)}function Br(e){return oa.find(t=>t.name===e)}function na(e,t){Du(e),oa.push({name:e,resolver:t.resolver,mutator:t.mutator,spriteSheet:t.spriteSheet}),Zl.forEach(o=>{o.library===e&&o.setIcon()})}function Du(e){oa=oa.filter(t=>t.name!==e)}/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var{I:x6}=du;var Hu=(e,t)=>t===void 0?e?._$litType$!==void 0:e?._$litType$===t;var Vu=e=>e.strings===void 0;var r1={},ju=(e,t=r1)=>e._$AH=t;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Dr=Symbol(),sa=Symbol(),ql,Yl=new Map,wt=class extends Ke{constructor(){super(...arguments),this.svg=null,this.autoWidth=!1,this.swapOpacity=!1,this.label="",this.library="default",this.rotate=0,this.resolveIcon=async(e,t)=>{let o;if(t?.spriteSheet){this.hasUpdated||await this.updateComplete,this.svg=me`<svg part="svg">
        <use part="use" href="${e}"></use>
      </svg>`,await this.updateComplete;let n=this.shadowRoot.querySelector("[part='svg']");return typeof t.mutator=="function"&&t.mutator(n,this),this.svg}try{if(o=await fetch(e,{mode:"cors"}),!o.ok)return o.status===410?Dr:sa}catch{return sa}try{let n=document.createElement("div");n.innerHTML=await o.text();let s=n.firstElementChild;if(s?.tagName?.toLowerCase()!=="svg")return Dr;ql||(ql=new DOMParser);let i=ql.parseFromString(s.outerHTML,"text/html").body.querySelector("svg");return i?(i.part.add("svg"),document.adoptNode(i)):Dr}catch{return Dr}}}connectedCallback(){super.connectedCallback(),Kl(this)}firstUpdated(e){super.firstUpdated(e),this.hasAttribute("rotate")&&this.style.setProperty("--rotate-angle",`${this.rotate}deg`),this.setIcon()}disconnectedCallback(){super.disconnectedCallback(),Xl(this)}async getIconSource(){let e=Br(this.library),t=this.family||En();if(this.name&&e){let o=this.canvas==="auto"||this.autoWidth,n;try{n=await e.resolver(this.name,t,this.variant,o)}catch{n=void 0}return{url:n,fromLibrary:!0}}return{url:this.src,fromLibrary:!1}}handleLabelChange(){typeof this.label=="string"&&this.label.length>0?(this.setAttribute("role","img"),this.setAttribute("aria-label",this.label),this.removeAttribute("aria-hidden")):(this.removeAttribute("role"),this.removeAttribute("aria-label"),this.setAttribute("aria-hidden","true"))}async setIcon(){let{url:e,fromLibrary:t}=await this.getIconSource(),o=t?Br(this.library):void 0;if(!e){this.svg=null;return}let n=Yl.get(e);n||(n=this.resolveIcon(e,o),Yl.set(e,n));let s=await n;s===sa&&Yl.delete(e);let r=await this.getIconSource();if(e===r.url){if(Hu(s)){this.svg=s;return}switch(s){case sa:case Dr:this.svg=null,this.dispatchEvent(new Ou);break;default:this.svg=s.cloneNode(!0),o?.mutator?.(this.svg,this),this.dispatchEvent(new Ru)}}}willUpdate(e){return this.style||this.setStyleProperty("--rotate-angle",`${this.rotate}deg`),super.willUpdate(e)}updated(e){super.updated(e);let t=Br(this.library);this.hasAttribute("rotate")&&this.style.setProperty("--rotate-angle",`${this.rotate}deg`);let o=this.shadowRoot?.querySelector("svg");o&&t?.mutator?.(o,this)}render(){return this.hasUpdated?this.svg:me`<svg part="svg" width="16" height="16" viewBox="0 0 16 16"></svg>`}};wt.css=_u;x([st()],wt.prototype,"svg",2);x([C({reflect:!0})],wt.prototype,"name",2);x([C({reflect:!0})],wt.prototype,"family",2);x([C({reflect:!0})],wt.prototype,"variant",2);x([C({reflect:!0})],wt.prototype,"canvas",2);x([C({attribute:"auto-width",type:Boolean,reflect:!0})],wt.prototype,"autoWidth",2);x([C({attribute:"swap-opacity",type:Boolean,reflect:!0})],wt.prototype,"swapOpacity",2);x([C()],wt.prototype,"src",2);x([C()],wt.prototype,"label",2);x([C({reflect:!0})],wt.prototype,"library",2);x([C({type:Number,reflect:!0})],wt.prototype,"rotate",2);x([C({type:String,reflect:!0})],wt.prototype,"flip",2);x([C({type:String,reflect:!0})],wt.prototype,"animation",2);x([Ce("label")],wt.prototype,"handleLabelChange",1);x([Ce(["family","name","library","variant","src","autoWidth","canvas","swapOpacity"],{waitUntilFirstUpdate:!0})],wt.prototype,"setIcon",1);wt=x([Be("wa-icon")],wt);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Wu=Se`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Uu=class extends Event{constructor(){super("wa-clear",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Gu=(e={})=>{let{validationElement:t,validationProperty:o}=e;t||typeof document<"u"&&"createElement"in document&&(t=Object.assign(document.createElement("input"),{required:!0})),o||(o="value");let n={observedAttributes:["required"],message:t?.validationMessage,checkValidity(s){let r={message:"",isValid:!0,invalidKeys:[]};return(s.required??s.hasAttribute("required"))&&!s[o]&&(r.message=typeof n.message=="function"?n.message(s):n.message||"",r.isValid=!1,r.invalidKeys.push("valueMissing")),r}};return n};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var zs=Se`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Fs=class extends Event{constructor(){super("wa-show",{bubbles:!0,cancelable:!0,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ns=class extends Event{constructor(e){super("wa-hide",{bubbles:!0,cancelable:!0,composed:!0}),this.detail=e}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Bs=class extends Event{constructor(){super("wa-after-hide",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ds=class extends Event{constructor(){super("wa-after-show",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Qn=[];function ra(e){Hs(e),Qn.push(e)}function Hs(e){for(let t=Qn.length-1;t>=0;t--)if(Qn[t]===e){Qn.splice(t,1);break}}function ia(e){return Qn.length>0&&Qn[Qn.length-1]===e}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function an(e,t){return new Promise(o=>{function n(s){s.target===e&&(e.removeEventListener(t,n),o())}e.addEventListener(t,n)})}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */async function Jl(e,t,o){return e.animate(t,o).finished.catch(()=>{})}async function Vs(e,t){e.getAnimations(),e.classList.add(t),await new Promise(n=>requestAnimationFrame(()=>n()));let o=[];for(let n of e.getAnimations())n instanceof CSSAnimation&&n.effect?.getComputedTiming().endTime!==1/0&&o.push(n.finished);await Promise.allSettled(o),e.classList.remove(t)}function Ql(e){return e=e.toString().toLowerCase(),e.indexOf("ms")>-1?parseFloat(e)||0:e.indexOf("s")>-1?(parseFloat(e)||0)*1e3:parseFloat(e)||0}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Hr=class extends Vo{constructor(t){if(super(t),this.it=Ze,t.type!==so.CHILD)throw Error(this.constructor.directiveName+"() can only be used in child bindings")}render(t){if(t===Ze||t==null)return this._t=void 0,this.it=t;if(t===Et)return t;if(typeof t!="string")throw Error(this.constructor.directiveName+"() called with a non-string value");if(t===this.it)return this._t;this.it=t;let o=[t];return o.raw=o,this._t={_$litType$:this.constructor.resultType,strings:o,values:[]}}};Hr.directiveName="unsafeHTML",Hr.resultType=1;var Zu=kn(Hr);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Me=class extends bt{constructor(){super(...arguments),this.assumeInteractionOn=["blur","input"],this.cachedOptions=null,this.hasSlotController=new Cn(this,"hint","label"),this.localize=new ut(this),this.selectionOrder=new Map,this.typeToSelectString="",this.slotChangePending=!1,this.displayLabel="",this.selectedOptions=[],this.name="",this._defaultValue=null,this.size="m",this.placeholder="",this.multiple=!1,this.maxOptionsVisible=3,this.disabled=!1,this.withClear=!1,this.open=!1,this.appearance="outlined",this.pill=!1,this.label="",this.placement="bottom",this.hint="",this.withLabel=!1,this.withHint=!1,this.required=!1,this.getTag=e=>me`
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
      `,this.handleDocumentFocusIn=e=>{let t=e.composedPath();this&&!t.includes(this)&&this.hide()},this.handleDocumentKeyDown=e=>{let t=e.target,o=t.closest('[part~="clear-button"]')!==null,n=t.closest("wa-button")!==null;if(!(o||n)){if(e.key==="Escape"&&this.open&&ia(this)&&(e.preventDefault(),e.stopPropagation(),this.hide(),this.displayInput.focus({preventScroll:!0})),e.key==="Enter"||e.key===" "&&this.typeToSelectString===""){if(e.preventDefault(),e.stopImmediatePropagation(),!this.open){this.show();return}this.currentOption&&!this.currentOption.disabled&&(this.valueHasChanged=!0,this.hasInteracted=!0,this.multiple?this.toggleOptionSelection(this.currentOption):this.setSelectedOptions(this.currentOption),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.multiple||(this.hide(),this.displayInput.focus({preventScroll:!0})));return}if(["ArrowUp","ArrowDown","Home","End"].includes(e.key)){let s=this.getAllOptions(),r=s.indexOf(this.currentOption),i=Math.max(0,r);if(e.preventDefault(),!this.open&&(this.show(),this.currentOption))return;e.key==="ArrowDown"?(i=r+1,i>s.length-1&&(i=0)):e.key==="ArrowUp"?(i=r-1,i<0&&(i=s.length-1)):e.key==="Home"?i=0:e.key==="End"&&(i=s.length-1),this.setCurrentOption(s[i])}if(e.key?.length===1||e.key==="Backspace"){let s=this.getAllOptions();if(e.metaKey||e.ctrlKey||e.altKey)return;if(!this.open){if(e.key==="Backspace")return;this.show()}e.stopPropagation(),e.preventDefault(),clearTimeout(this.typeToSelectTimeout),this.typeToSelectTimeout=window.setTimeout(()=>this.typeToSelectString="",1e3),e.key==="Backspace"?this.typeToSelectString=this.typeToSelectString.slice(0,-1):this.typeToSelectString+=e.key.toLowerCase();for(let r of s)if(r.label.toLowerCase().startsWith(this.typeToSelectString)){this.setCurrentOption(r);break}}}},this.handleDocumentMouseDown=e=>{let t=e.composedPath();this&&!t.includes(this)&&this.hide()}}static get validators(){let e=[Gu({validationElement:Object.assign(document.createElement("select"),{required:!0})})];return[...super.validators,...e]}get validationTarget(){return this.valueInput}set defaultValue(e){this._defaultValue=this.convertDefaultValue(e)}get defaultValue(){return this.convertDefaultValue(this._defaultValue)}rawValuesEqual(e,t){return e==null&&t==null?!0:e==null||t==null||e.length!==t.length?!1:e.every((o,n)=>o===t[n])}convertDefaultValue(e){return!(this.multiple||this.hasAttribute("multiple"))&&Array.isArray(e)&&(e=e[0]),e}set value(e){let t=this.value;e instanceof FormData&&(e=e.getAll(this.name)),e!=null&&!Array.isArray(e)&&(e=[e]);let o=this._value;this._value=e??null,this.rawValuesEqual(o,this._value)||(this.valueHasChanged=!0,this.requestUpdate("value",t))}get value(){let e=this._value??this.defaultValue??null;e!=null&&(e=Array.isArray(e)?e:[e]),this.optionValues=new Set(this.getAllOptions().filter(o=>!o.disabled).map(o=>o.value));let t=e;return e!=null&&(t=e.filter(o=>this.optionValues.has(o)),t=this.multiple?t:t[0],t=t??null),t}handleSizeChange(){jo(this.localName,this.size)}connectedCallback(){super.connectedCallback(),this.processSlotChange(),this.open=!1}disconnectedCallback(){super.disconnectedCallback(),this.removeOpenListeners(),this.cachedOptions=null}updateDefaultValue(){let t=this.getAllOptions().filter(o=>o.hasAttribute("selected")||o.defaultSelected);if(t.length>0){let o=t.map(n=>n.value);this._defaultValue=this.multiple?o:o[0]}this.hasAttribute("value")&&(this._defaultValue=this.getAttribute("value")||null)}addOpenListeners(){document.addEventListener("focusin",this.handleDocumentFocusIn),document.addEventListener("keydown",this.handleDocumentKeyDown),document.addEventListener("mousedown",this.handleDocumentMouseDown),ra(this),this.getRootNode()!==document&&this.getRootNode().addEventListener("focusin",this.handleDocumentFocusIn)}removeOpenListeners(){document.removeEventListener("focusin",this.handleDocumentFocusIn),document.removeEventListener("keydown",this.handleDocumentKeyDown),document.removeEventListener("mousedown",this.handleDocumentMouseDown),Hs(this),this.getRootNode()!==document&&this.getRootNode().removeEventListener("focusin",this.handleDocumentFocusIn)}handleFocus(){this.displayInput.setSelectionRange(0,0)}handleLabelClick(){this.displayInput.focus()}handleComboboxClick(e){e.preventDefault()}handleComboboxMouseDown(e){let o=e.composedPath().some(n=>n instanceof Element&&n.tagName.toLowerCase()==="wa-button");this.disabled||o||(e.preventDefault(),this.displayInput.focus({preventScroll:!0}),this.open=!this.open)}handleComboboxKeyDown(e){e.stopPropagation(),this.handleDocumentKeyDown(e)}handleClearClick(e){e.stopPropagation(),this.hasInteracted=!0,this.valueHasChanged=!0,this.value!==null&&(this.displayLabel="",this.selectionOrder.clear(),this.setSelectedOptions([]),this.displayInput.focus({preventScroll:!0}),this.updateComplete.then(()=>{this.dispatchEvent(new Uu),this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}))}handleClearMouseDown(e){e.stopPropagation(),e.preventDefault()}handleOptionClick(e){let o=e.target.closest("wa-option");o&&!o.disabled&&(this.hasInteracted=!0,this.valueHasChanged=!0,this.multiple?this.toggleOptionSelection(o):this.setSelectedOptions(o),this.updateComplete.then(()=>this.displayInput.focus({preventScroll:!0})),this.requestUpdate("value"),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.multiple||(this.hide(),this.displayInput.focus({preventScroll:!0})))}handleDefaultSlotChange(){this.slotChangePending||(this.slotChangePending=!0,queueMicrotask(()=>{this.slotChangePending=!1,this.processSlotChange()}))}processSlotChange(){if(customElements.get("wa-option")||customElements.whenDefined("wa-option").then(()=>this.handleDefaultSlotChange()),this.didSSR&&!this.hasUpdated){this.updateComplete.then(()=>{this.handleDefaultSlotChange()});return}this.cachedOptions=null;let e=this.getAllOptions();this.updateDefaultValue();let t=this.value;if(t==null||!this.valueHasChanged&&!this.hasInteracted){this.selectionChanged();return}Array.isArray(t)||(t=[t]);let o=e.filter(n=>t.includes(n.value));this.setSelectedOptions(o)}handleTagRemove(e,t){if(e.stopPropagation(),this.disabled)return;this.hasInteracted=!0,this.valueHasChanged=!0;let o=t;if(!o){let n=e.target.closest("wa-tag[data-value]");if(n){let s=n.dataset.value;o=this.selectedOptions.find(r=>r.value===s)}}o&&(this.toggleOptionSelection(o,!1),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}))}getAllOptions(){return this.cachedOptions?this.cachedOptions:this?.querySelectorAll?(this.cachedOptions=[...this.querySelectorAll("wa-option")],this.cachedOptions):[]}getFirstOption(){return this.querySelector("wa-option")}setCurrentOption(e){this.getAllOptions().forEach(o=>{o.current=!1,o.tabIndex=-1}),e&&(this.currentOption=e,e.current=!0,e.tabIndex=0,e.focus({preventScroll:!0}),this.open&&!this.listbox.hidden&&Yn(e,this.listbox,"vertical","auto"))}setSelectedOptions(e){let t=this.getAllOptions(),o=Array.isArray(e)?e:[e];t.forEach(n=>{o.includes(n)||(n.selected=!1)}),o.length&&o.forEach(n=>n.selected=!0),this.selectionChanged()}toggleOptionSelection(e,t){t===!0||t===!1?e.selected=t:e.selected=!e.selected,this.selectionChanged()}selectionChanged(){let t=this.getAllOptions().filter(i=>{if(!this.hasInteracted&&!this.valueHasChanged){let l=this.defaultValue,a=Array.isArray(l)?l:[l];return i.hasAttribute("selected")||i.defaultSelected||i.selected||a?.includes(i.value)}return i.selected}),o=new Set(t.map(i=>i.value));for(let i of this.selectionOrder.keys())o.has(i)||this.selectionOrder.delete(i);let s=(this.selectionOrder.size>0?Math.max(...this.selectionOrder.values()):-1)+1;for(let i of t)this.selectionOrder.has(i.value)||this.selectionOrder.set(i.value,s++);this.selectedOptions=t.sort((i,l)=>{let a=this.selectionOrder.get(i.value)??0,c=this.selectionOrder.get(l.value)??0;return a-c});let r=new Set(this.selectedOptions.map(i=>i.value));if(r.size>0||this._value){let i=this._value;if(this._value==null){let l=this.defaultValue??[];this._value=Array.isArray(l)?l:[l]}this._value=this._value?.filter(l=>!this.optionValues?.has(l))??null,this._value?.unshift(...r),this.requestUpdate("value",i)}if(this.multiple)this.placeholder&&!this.value?.length?this.displayLabel="":this.displayLabel=this.localize.term("numOptionsSelected",this.selectedOptions.length);else{let i=this.selectedOptions[0];this.displayLabel=i?.label??""}this.updateComplete.then(()=>{this.updateValidity()})}get tags(){return this.selectedOptions.map((e,t)=>{if(t<this.maxOptionsVisible||this.maxOptionsVisible<=0){let o=this.getTag(e,t);return o?typeof o=="string"?Zu(o):o:null}else if(t===this.maxOptionsVisible)return me`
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
        `;return null})}updated(e){super.updated(e),(e.has("value")||e.has("displayLabel"))&&this.customStates.set("blank",!this.value&&!this.displayLabel)}handleDisabledChange(){this.disabled&&this.open&&(this.open=!1)}handleValueChange(){let e=this.getAllOptions(),t=Array.isArray(this.value)?this.value:[this.value],o=e.filter(n=>t.includes(n.value));this.setSelectedOptions(o),this.updateValidity()}async handleOpenChange(){if(this.open&&!this.disabled){this.setCurrentOption(this.selectedOptions[0]||this.getFirstOption());let e=new Fs;if(this.dispatchEvent(e),e.defaultPrevented){this.open=!1;return}this.addOpenListeners(),this.listbox.hidden=!1,this.popup.active=!0,requestAnimationFrame(()=>{this.setCurrentOption(this.currentOption)}),await Vs(this.popup.popup,"show"),this.currentOption&&Yn(this.currentOption,this.listbox,"vertical","auto"),this.dispatchEvent(new Ds)}else{let e=new Ns;if(this.dispatchEvent(e),e.defaultPrevented){this.open=!1;return}this.removeOpenListeners(),await Vs(this.popup.popup,"hide"),this.listbox.hidden=!0,this.popup.active=!1,this.dispatchEvent(new Bs)}}async show(){if(this.open||this.disabled){this.open=!1;return}return this.open=!0,an(this,"wa-after-show")}async hide(){if(!this.open||this.disabled){this.open=!1;return}return this.open=!1,an(this,"wa-after-hide")}focus(e){this.displayInput.focus(e)}blur(){this.displayInput.blur()}formResetCallback(){this.selectionOrder.clear(),this.value=this.defaultValue,super.formResetCallback(),this.handleValueChange(),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))})}render(){let e=this.hasSlotController.test("label","withLabel"),t=this.hasSlotController.test("hint","withHint"),o=this.label?!0:!!e,n=this.hint?!0:!!t,s=(this.hasUpdated||!1)&&this.withClear&&!this.disabled&&(this.displayLabel||this.value&&this.value.length>0);return me`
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
          class=${Xe({"has-slotted":n})}
          aria-hidden=${n?"false":"true"}
          >${this.hint}</slot
        >
      </div>
    `}};Me.css=[Wu,zs,Wo];x([xe(".select")],Me.prototype,"popup",2);x([xe(".combobox")],Me.prototype,"combobox",2);x([xe(".display-input")],Me.prototype,"displayInput",2);x([xe(".value-input")],Me.prototype,"valueInput",2);x([xe(".listbox")],Me.prototype,"listbox",2);x([st()],Me.prototype,"displayLabel",2);x([st()],Me.prototype,"currentOption",2);x([st()],Me.prototype,"selectedOptions",2);x([C({reflect:!0})],Me.prototype,"name",2);x([C({attribute:!1})],Me.prototype,"defaultValue",1);x([C({attribute:"value",reflect:!1})],Me.prototype,"value",1);x([C({reflect:!0})],Me.prototype,"size",2);x([Ce("size")],Me.prototype,"handleSizeChange",1);x([C()],Me.prototype,"placeholder",2);x([C({type:Boolean,reflect:!0})],Me.prototype,"multiple",2);x([C({attribute:"max-options-visible",type:Number})],Me.prototype,"maxOptionsVisible",2);x([C({type:Boolean})],Me.prototype,"disabled",2);x([C({attribute:"with-clear",type:Boolean})],Me.prototype,"withClear",2);x([C({type:Boolean,reflect:!0})],Me.prototype,"open",2);x([C({reflect:!0})],Me.prototype,"appearance",2);x([C({type:Boolean,reflect:!0})],Me.prototype,"pill",2);x([C()],Me.prototype,"label",2);x([C({reflect:!0})],Me.prototype,"placement",2);x([C({attribute:"hint"})],Me.prototype,"hint",2);x([C({attribute:"with-label",type:Boolean})],Me.prototype,"withLabel",2);x([C({attribute:"with-hint",type:Boolean})],Me.prototype,"withHint",2);x([C({type:Boolean,reflect:!0})],Me.prototype,"required",2);x([C({attribute:!1})],Me.prototype,"getTag",2);x([Ce("disabled",{waitUntilFirstUpdate:!0})],Me.prototype,"handleDisabledChange",1);x([Ce("value",{waitUntilFirstUpdate:!0})],Me.prototype,"handleValueChange",1);x([Ce("open",{waitUntilFirstUpdate:!0})],Me.prototype,"handleOpenChange",1);Me=x([Be("wa-select")],Me);Me.disableWarning?.("change-in-update");/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ku=class extends Event{constructor(){super("wa-remove",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Xu=Se`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ln=class extends Ke{constructor(){super(...arguments),this.localize=new ut(this),this.variant="neutral",this.appearance="filled-outlined",this.size="m",this.pill=!1,this.withRemove=!1}handleSizeChange(){jo(this.localName,this.size)}handleRemoveClick(){this.dispatchEvent(new Ku)}render(){return me`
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
    `}};ln.css=[Xu,ea,Wo];x([C({reflect:!0})],ln.prototype,"variant",2);x([C({reflect:!0})],ln.prototype,"appearance",2);x([C({reflect:!0})],ln.prototype,"size",2);x([Ce("size")],ln.prototype,"handleSizeChange",1);x([C({type:Boolean,reflect:!0})],ln.prototype,"pill",2);x([C({attribute:"with-remove",type:Boolean})],ln.prototype,"withRemove",2);ln=x([Be("wa-tag")],ln);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var qu=Se`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Vr(e,t=0){if(!e||!globalThis.Node)return"";if(typeof e[Symbol.iterator]=="function")return(Array.isArray(e)?e:[...e]).map(s=>Vr(s,--t)).join("");let o=e;if(o.nodeType===Node.TEXT_NODE)return o.textContent??"";if(o.nodeType===Node.ELEMENT_NODE){let n=o;if(n.hasAttribute("slot")||n.matches("style, script"))return"";if(n instanceof HTMLSlotElement){let s=n.assignedNodes({flatten:!0});if(s.length>0)return Vr(s,--t)}return t>-1?Vr(n,--t):n.textContent??""}return o.hasChildNodes()?Vr(o.childNodes,--t):""}var Co=class extends Ke{constructor(){super(...arguments),this.localize=new ut(this),this.cachedDefaultLabel="",this.isInitialized=!1,this.isDefaultLabelDirty=!0,this.current=!1,this.value="",this.disabled=!1,this.selected=!1,this.defaultSelected=!1,this._label="",this.handleHover=e=>{e.type==="mouseenter"?this.customStates.set("hover",!0):e.type==="mouseleave"&&this.customStates.set("hover",!1)}}set label(e){let t=this._label;this._label=e||"",this._label!==t&&this.requestUpdate("label",t)}get label(){return this._label?this._label:this.defaultLabel}get defaultLabel(){return(this.isDefaultLabelDirty||!this.cachedDefaultLabel)&&this.updateDefaultLabel(),this.cachedDefaultLabel}connectedCallback(){super.connectedCallback(),this.setAttribute("role","option"),this.setAttribute("aria-selected","false"),this.addEventListener("mouseenter",this.handleHover),this.addEventListener("mouseleave",this.handleHover)}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener("mouseenter",this.handleHover),this.removeEventListener("mouseleave",this.handleHover)}handleDefaultSlotChange(){if(this.isDefaultLabelDirty=!0,!this.isInitialized){this.isInitialized=!0;return}let e=this.closest("wa-select, wa-combobox");e&&customElements.whenDefined(e.localName).then(()=>e.handleDefaultSlotChange?.())}willUpdate(e){e.has("defaultSelected")&&(this.didSSR&&this.hasUpdated||!this.didSSR)&&this.syncDefaultSelected(),super.willUpdate(e)}syncDefaultSelected(){if("closest"in this&&!this.closest("wa-combobox, wa-select")?.hasInteracted&&this.defaultSelected){let e=this.selected;this.selected=this.defaultSelected,this.requestUpdate("selected",e)}}updated(e){e.has("disabled")&&(this.setAttribute("aria-disabled",this.disabled?"true":"false"),this.customStates.set("disabled",this.disabled)),e.has("selected")&&(this.setAttribute("aria-selected",this.selected?"true":"false"),this.customStates.set("selected",this.selected)),e.has("value")&&(typeof this.value!="string"&&(this.value=String(this.value)),this.handleDefaultSlotChange()),e.has("current")&&this.customStates.set("current",this.current),super.updated(e)}async firstUpdated(e){if(super.firstUpdated(e),this.didSSR&&!this.hasUpdated?(await this.updateComplete,this.syncDefaultSelected()):this.syncDefaultSelected(),this.selected&&!this.defaultSelected){let t=this.closest("wa-select, wa-combobox");t&&!t.hasInteracted&&(await customElements.whenDefined(t?.localName),await t.updateComplete,t.selectionChanged?.())}}updateDefaultLabel(){let e=this.cachedDefaultLabel;this.cachedDefaultLabel=Vr(this).trim(),this.isDefaultLabelDirty=!1;let t=this.cachedDefaultLabel!==e;return!this._label&&t&&this.requestUpdate("label",e),t}render(){let e=this.selected;return this.didSSR&&!this.hasUpdated?(this.updateComplete.then(()=>{this.requestUpdate()}),Ze):me`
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
    `}};Co.css=qu;x([xe(".label")],Co.prototype,"defaultSlot",2);x([st()],Co.prototype,"current",2);x([C({reflect:!0})],Co.prototype,"value",2);x([C({type:Boolean})],Co.prototype,"disabled",2);x([C({type:Boolean,attribute:!1})],Co.prototype,"selected",2);x([C({type:Boolean,attribute:"selected"})],Co.prototype,"defaultSelected",2);x([C()],Co.prototype,"label",1);Co=x([Be("wa-option")],Co);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Yu=class extends Event{constructor(){super("wa-reposition",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ju=Se`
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
`;var Uo=Math.min,Eo=Math.max,Wr=Math.round,Ur=Math.floor,Go=e=>({x:e,y:e}),i1={left:"right",right:"left",bottom:"top",top:"bottom"};function ec(e,t,o){return Eo(e,Uo(t,o))}function es(e,t){return typeof e=="function"?e(t):e}function $n(e){return e.split("-")[0]}function ts(e){return e.split("-")[1]}function tc(e){return e==="x"?"y":"x"}function la(e){return e==="y"?"height":"width"}function Zo(e){let t=e[0];return t==="t"||t==="b"?"y":"x"}function ca(e){return tc(Zo(e))}function th(e,t,o){o===void 0&&(o=!1);let n=ts(e),s=ca(e),r=la(s),i=s==="x"?n===(o?"end":"start")?"right":"left":n==="start"?"bottom":"top";return t.reference[r]>t.floating[r]&&(i=jr(i)),[i,jr(i)]}function oh(e){let t=jr(e);return[aa(e),t,aa(t)]}function aa(e){return e.includes("start")?e.replace("start","end"):e.replace("end","start")}var Qu=["left","right"],eh=["right","left"],a1=["top","bottom"],l1=["bottom","top"];function c1(e,t,o){switch(e){case"top":case"bottom":return o?t?eh:Qu:t?Qu:eh;case"left":case"right":return t?a1:l1;default:return[]}}function nh(e,t,o,n){let s=ts(e),r=c1($n(e),o==="start",n);return s&&(r=r.map(i=>i+"-"+s),t&&(r=r.concat(r.map(aa)))),r}function jr(e){let t=$n(e);return i1[t]+e.slice(t.length)}function d1(e){var t,o,n,s;return{top:(t=e.top)!=null?t:0,right:(o=e.right)!=null?o:0,bottom:(n=e.bottom)!=null?n:0,left:(s=e.left)!=null?s:0}}function oc(e){return typeof e!="number"?d1(e):{top:e,right:e,bottom:e,left:e}}function os(e){let{x:t,y:o,width:n,height:s}=e;return{width:n,height:s,top:o,left:t,right:t+n,bottom:o+s,x:t,y:o}}function sh(e,t,o){let{reference:n,floating:s}=e,r=Zo(t),i=ca(t),l=la(i),a=$n(t),c=r==="y",d=n.x+n.width/2-s.width/2,p=n.y+n.height/2-s.height/2,u=n[l]/2-s[l]/2,h;switch(a){case"top":h={x:d,y:n.y-s.height};break;case"bottom":h={x:d,y:n.y+n.height};break;case"right":h={x:n.x+n.width,y:p};break;case"left":h={x:n.x-s.width,y:p};break;default:h={x:n.x,y:n.y}}let f=ts(t);return f&&(h[i]+=u*(f==="end"?1:-1)*(o&&c?-1:1)),h}async function rh(e,t){var o;t===void 0&&(t={});let{x:n,y:s,platform:r,rects:i,elements:l,strategy:a}=e,{boundary:c="clippingAncestors",rootBoundary:d="viewport",elementContext:p="floating",altBoundary:u=!1,padding:h=0}=es(t,e),f=oc(h),g=l[u?p==="floating"?"reference":"floating":p],v=os(await r.getClippingRect({element:(o=await(r.isElement==null?void 0:r.isElement(g)))==null||o?g:g.contextElement||await(r.getDocumentElement==null?void 0:r.getDocumentElement(l.floating)),boundary:c,rootBoundary:d,strategy:a})),y=p==="floating"?{x:n,y:s,width:i.floating.width,height:i.floating.height}:i.reference,b=await(r.getOffsetParent==null?void 0:r.getOffsetParent(l.floating)),w=await(r.isElement==null?void 0:r.isElement(b))&&await(r.getScale==null?void 0:r.getScale(b))||{x:1,y:1},k=os(r.convertOffsetParentRelativeRectToViewportRelativeRect?await r.convertOffsetParentRelativeRectToViewportRelativeRect({elements:l,rect:y,offsetParent:b,strategy:a}):y);return{top:(v.top-k.top+f.top)/w.y,bottom:(k.bottom-v.bottom+f.bottom)/w.y,left:(v.left-k.left+f.left)/w.x,right:(k.right-v.right+f.right)/w.x}}var p1=50,ih=async(e,t,o)=>{let{placement:n="bottom",strategy:s="absolute",middleware:r=[],platform:i}=o,l=i.detectOverflow?i:{...i,detectOverflow:rh},a=await(i.isRTL==null?void 0:i.isRTL(t)),c=await i.getElementRects({reference:e,floating:t,strategy:s}),{x:d,y:p}=sh(c,n,a),u=n,h=0,f={};for(let m=0;m<r.length;m++){let g=r[m];if(!g)continue;let{name:v,fn:y}=g,{x:b,y:w,data:k,reset:$}=await y({x:d,y:p,initialPlacement:n,placement:u,strategy:s,middlewareData:f,rects:c,platform:l,elements:{reference:e,floating:t}});d=b??d,p=w??p,f[v]={...f[v],...k},$&&h<p1&&(h++,typeof $=="object"&&($.placement&&(u=$.placement),$.rects&&(c=$.rects===!0?await i.getElementRects({reference:e,floating:t,strategy:s}):$.rects),{x:d,y:p}=sh(c,u,a)),m=-1)}return{x:d,y:p,placement:u,strategy:s,middlewareData:f}},ah=e=>({name:"arrow",options:e,async fn(t){let{x:o,y:n,placement:s,rects:r,platform:i,elements:l,middlewareData:a}=t,{element:c,padding:d=0}=es(e,t)||{};if(c==null)return{};let p=oc(d),u={x:o,y:n},h=ca(s),f=la(h),m=await i.getDimensions(c),g=h==="y",v=g?"top":"left",y=g?"bottom":"right",b=g?"clientHeight":"clientWidth",w=r.reference[f]+r.reference[h]-u[h]-r.floating[f],k=u[h]-r.reference[h],$=await(i.getOffsetParent==null?void 0:i.getOffsetParent(c)),N=$?$[b]:0;(!N||!await(i.isElement==null?void 0:i.isElement($)))&&(N=l.floating[b]||r.floating[f]);let P=w/2-k/2,G=N/2-m[f]/2-1,K=Uo(p[v],G),le=Uo(p[y],G),ze=N-m[f]-le,we=N/2-m[f]/2+P,O=ec(K,we,ze),B=!a.arrow&&ts(s)!=null&&we!==O&&r.reference[f]/2-(we<K?K:le)-m[f]/2<0,Z=B?we<K?we-K:we-ze:0;return{[h]:u[h]+Z,data:{[h]:O,centerOffset:we-O-Z,...B&&{alignmentOffset:Z}},reset:B}}});var lh=function(e){return e===void 0&&(e={}),{name:"flip",options:e,async fn(t){var o,n;let{placement:s,middlewareData:r,rects:i,initialPlacement:l,platform:a,elements:c}=t,{mainAxis:d=!0,crossAxis:p=!0,fallbackPlacements:u,fallbackStrategy:h="bestFit",fallbackAxisSideDirection:f="none",flipAlignment:m=!0,...g}=es(e,t);if((o=r.arrow)!=null&&o.alignmentOffset)return{};let v=$n(s),y=Zo(l),b=$n(l)===l,w=await(a.isRTL==null?void 0:a.isRTL(c.floating)),k=u||(b||!m?[jr(l)]:oh(l)),$=f!=="none";!u&&$&&k.push(...nh(l,m,f,w));let N=[l,...k],P=await a.detectOverflow(t,g),G=[],K=((n=r.flip)==null?void 0:n.overflows)||[];if(d&&G.push(P[v]),p){let O=th(s,i,w);G.push(P[O[0]],P[O[1]])}if(K=[...K,{placement:s,overflows:G}],!G.every(O=>O<=0)){var le,ze;let O=(((le=r.flip)==null?void 0:le.index)||0)+1,B=N[O];if(B&&(!(p==="alignment"?y!==Zo(B):!1)||K.every(Y=>Zo(Y.placement)===y?Y.overflows[0]>0:!0)))return{data:{index:O,overflows:K},reset:{placement:B}};let Z=(ze=K.filter(ee=>ee.overflows[0]<=0).sort((ee,Y)=>ee.overflows[1]-Y.overflows[1])[0])==null?void 0:ze.placement;if(!Z)switch(h){case"bestFit":{var we;let ee=(we=K.filter(Y=>{if($){let Q=Zo(Y.placement);return Q===y||Q==="y"}return!0}).map(Y=>[Y.placement,Y.overflows.filter(Q=>Q>0).reduce((Q,We)=>Q+We,0)]).sort((Y,Q)=>Y[1]-Q[1])[0])==null?void 0:we[0];ee&&(Z=ee);break}case"initialPlacement":Z=l;break}if(s!==Z)return{reset:{placement:Z}}}return{}}}};var u1=new Set(["left","top"]);async function h1(e,t){let{placement:o,platform:n,elements:s}=e,r=await(n.isRTL==null?void 0:n.isRTL(s.floating)),i=$n(o),l=ts(o),a=Zo(o)==="y",c=u1.has(i)?-1:1,d=r&&a?-1:1,p=es(t,e),{mainAxis:u,crossAxis:h,alignmentAxis:f}=typeof p=="number"?{mainAxis:p,crossAxis:0,alignmentAxis:null}:{mainAxis:p.mainAxis||0,crossAxis:p.crossAxis||0,alignmentAxis:p.alignmentAxis};return l&&typeof f=="number"&&(h=l==="end"?f*-1:f),a?{x:h*d,y:u*c}:{x:u*c,y:h*d}}var ch=function(e){return e===void 0&&(e=0),{name:"offset",options:e,async fn(t){var o,n;let{x:s,y:r,placement:i,middlewareData:l}=t,a=await h1(t,e);return i===((o=l.offset)==null?void 0:o.placement)&&(n=l.arrow)!=null&&n.alignmentOffset?{}:{x:s+a.x,y:r+a.y,data:{...a,placement:i}}}}},dh=function(e){return e===void 0&&(e={}),{name:"shift",options:e,async fn(t){let{x:o,y:n,placement:s,platform:r}=t,{mainAxis:i=!0,crossAxis:l=!1,limiter:a={fn:y=>{let{x:b,y:w}=y;return{x:b,y:w}}},...c}=es(e,t),d={x:o,y:n},p=await r.detectOverflow(t,c),u=Zo(s),h=tc(u),f=d[h],m=d[u],g=(y,b)=>ec(b+p[y==="y"?"top":"left"],b,b-p[y==="y"?"bottom":"right"]);i&&(f=g(h,f)),l&&(m=g(u,m));let v=a.fn({...t,[h]:f,[u]:m});return{...v,data:{x:v.x-o,y:v.y-n,enabled:{[h]:i,[u]:l}}}}}};var ph=function(e){return e===void 0&&(e={}),{name:"size",options:e,async fn(t){let{placement:o,rects:n,platform:s,elements:r}=t,{apply:i=()=>{},...l}=es(e,t),a=await s.detectOverflow(t,l),c=$n(o),d=ts(o),p=Zo(o)==="y",{width:u,height:h}=n.floating,f,m;c==="top"||c==="bottom"?(f=c,m=d===(await(s.isRTL==null?void 0:s.isRTL(r.floating))?"start":"end")?"left":"right"):(m=c,f=d==="end"?"top":"bottom");let g=h-a.top-a.bottom,v=u-a.left-a.right,y=Uo(h-a[f],g),b=Uo(u-a[m],v),w=t.middlewareData.shift,k=!w,$=y,N=b;w!=null&&w.enabled.x&&(N=v),w!=null&&w.enabled.y&&($=g),k&&!d&&(p?N=u-2*Eo(a.left,a.right):$=h-2*Eo(a.top,a.bottom)),await i({...t,availableWidth:N,availableHeight:$});let P=await s.getDimensions(r.floating);return u!==P.width||h!==P.height?{reset:{rects:!0}}:{}}}};function da(){return typeof window<"u"}function ss(e){return hh(e)?(e.nodeName||"").toLowerCase():"#document"}function Ut(e){var t;return(e==null||(t=e.ownerDocument)==null?void 0:t.defaultView)||window}function Ko(e){var t;return(t=(hh(e)?e.ownerDocument:e.document)||window.document)==null?void 0:t.documentElement}function hh(e){return da()?e instanceof Node||e instanceof Ut(e).Node:!1}function $o(e){return da()?e instanceof Element||e instanceof Ut(e).Element:!1}function dn(e){return da()?e instanceof HTMLElement||e instanceof Ut(e).HTMLElement:!1}function uh(e){return!da()||typeof ShadowRoot>"u"?!1:e instanceof ShadowRoot||e instanceof Ut(e).ShadowRoot}function Gr(e){let{overflow:t,overflowX:o,overflowY:n,display:s}=Lo(e);return/auto|scroll|overlay|hidden|clip/.test(t+n+o)&&s!=="inline"&&s!=="contents"}function mh(e){return/^(table|td|th)$/.test(ss(e))}function Zr(e){try{if(e.matches(":popover-open"))return!0}catch{}try{return e.matches(":modal")}catch{return!1}}var m1=/transform|translate|scale|rotate|perspective|filter/,f1=/paint|layout|strict|content/,ns=e=>!!e&&e!=="none",nc;function js(e){let t=$o(e)?Lo(e):e;return ns(t.transform)||ns(t.translate)||ns(t.scale)||ns(t.rotate)||ns(t.perspective)||!pa()&&(ns(t.backdropFilter)||ns(t.filter))||m1.test(t.willChange||"")||f1.test(t.contain||"")}function fh(e){let t=Ln(e);for(;dn(t)&&!Ws(t);){if(js(t))return t;if(Zr(t))return null;t=Ln(t)}return null}function pa(){return nc==null&&(nc=typeof CSS<"u"&&CSS.supports&&CSS.supports("-webkit-backdrop-filter","none")),nc}function Ws(e){return/^(html|body|#document)$/.test(ss(e))}function Lo(e){return Ut(e).getComputedStyle(e)}function Kr(e){return $o(e)?{scrollLeft:e.scrollLeft,scrollTop:e.scrollTop}:{scrollLeft:e.scrollX,scrollTop:e.scrollY}}function Ln(e){if(ss(e)==="html")return e;let t=e.assignedSlot||e.parentNode||uh(e)&&e.host||Ko(e);return uh(t)?t.host:t}function gh(e){let t=Ln(e);return Ws(t)?(e.ownerDocument||e).body:dn(t)&&Gr(t)?t:gh(t)}function cn(e,t,o){var n;t===void 0&&(t=[]),o===void 0&&(o=!0);let s=gh(e),r=s===((n=e.ownerDocument)==null?void 0:n.body),i=Ut(s);if(r){let l=ua(i);return t.concat(i,i.visualViewport||[],Gr(s)?s:[],l&&o?cn(l):[])}else return t.concat(s,cn(s,[],o))}function ua(e){return e.parent&&Object.getPrototypeOf(e.parent)?e.frameElement:null}function vh(e){let t=Lo(e),o=parseFloat(t.width)||0,n=parseFloat(t.height)||0,s=dn(e),r=s?e.offsetWidth:o,i=s?e.offsetHeight:n,l=Wr(o)!==r||Wr(n)!==i;return l&&(o=r,n=i),{width:o,height:n,$:l}}function rc(e){return $o(e)?e:e.contextElement}function Us(e){let t=rc(e);if(!dn(t))return Go(1);let o=t.getBoundingClientRect(),{width:n,height:s,$:r}=vh(t),i=(r?Wr(o.width):o.width)/n,l=(r?Wr(o.height):o.height)/s;return(!i||!Number.isFinite(i))&&(i=1),(!l||!Number.isFinite(l))&&(l=1),{x:i,y:l}}var g1=Go(0);function yh(e){let t=Ut(e);return!pa()||!t.visualViewport?g1:{x:t.visualViewport.offsetLeft,y:t.visualViewport.offsetTop}}function b1(e,t,o){return t===void 0&&(t=!1),!!o&&t&&o===Ut(e)}function rs(e,t,o,n){t===void 0&&(t=!1),o===void 0&&(o=!1);let s=e.getBoundingClientRect(),r=rc(e),i=Go(1);t&&(n?$o(n)&&(i=Us(n)):i=Us(e));let l=b1(r,o,n)?yh(r):Go(0),a=(s.left+l.x)/i.x,c=(s.top+l.y)/i.y,d=s.width/i.x,p=s.height/i.y;if(r&&n){let u=Ut(r),h=$o(n)?Ut(n):n,f=u,m=ua(f);for(;m&&h!==f;){let g=Us(m),v=m.getBoundingClientRect(),y=Lo(m),b=v.left+(m.clientLeft+parseFloat(y.paddingLeft))*g.x,w=v.top+(m.clientTop+parseFloat(y.paddingTop))*g.y;a*=g.x,c*=g.y,d*=g.x,p*=g.y,a+=b,c+=w,f=Ut(m),m=ua(f)}}return os({width:d,height:p,x:a,y:c})}function ha(e,t){let o=Kr(e).scrollLeft;return t?t.left+o:rs(Ko(e)).left+o}function xh(e,t){let o=e.getBoundingClientRect(),n=o.left+t.scrollLeft-ha(e,o),s=o.top+t.scrollTop;return{x:n,y:s}}function w1(e){let{elements:t,rect:o,offsetParent:n,strategy:s}=e,r=s==="fixed",i=Ko(n),l=t?Zr(t.floating):!1;if(n===i||l&&r)return o;let a={scrollLeft:0,scrollTop:0},c=Go(1),d=Go(0),p=dn(n);if((p||!r)&&((ss(n)!=="body"||Gr(i))&&(a=Kr(n)),p)){let h=rs(n);c=Us(n),d.x=h.x+n.clientLeft,d.y=h.y+n.clientTop}let u=i&&!p&&!r?xh(i,a):Go(0);return{width:o.width*c.x,height:o.height*c.y,x:o.x*c.x-a.scrollLeft*c.x+d.x+u.x,y:o.y*c.y-a.scrollTop*c.y+d.y+u.y}}function v1(e){return e.getClientRects?Array.from(e.getClientRects()):[]}function y1(e){let t=Kr(e),o=e.ownerDocument.body,n=Eo(e.scrollWidth,e.clientWidth,o.scrollWidth,o.clientWidth),s=Eo(e.scrollHeight,e.clientHeight,o.scrollHeight,o.clientHeight),r=-t.scrollLeft+ha(e),i=-t.scrollTop;return Lo(o).direction==="rtl"&&(r+=Eo(e.clientWidth,o.clientWidth)-n),{width:n,height:s,x:r,y:i}}var x1=25;function k1(e,t,o){o===void 0&&(o="viewport");let n=o==="layoutViewport",s=Ut(e),r=Ko(e),i=s.visualViewport,l=r.clientWidth,a=r.clientHeight,c=0,d=0;if(i){let u=!pa()||t==="fixed";n?u||(c=-i.offsetLeft,d=-i.offsetTop):(l=i.width,a=i.height,u&&(c=i.offsetLeft,d=i.offsetTop))}if(ha(r)<=0){let u=r.ownerDocument,h=u.body,f=getComputedStyle(h),m=u.compatMode==="CSS1Compat"&&parseFloat(f.marginLeft)+parseFloat(f.marginRight)||0,g=Math.abs(r.clientWidth-h.clientWidth-m),v=getComputedStyle(r).scrollbarGutter==="stable both-edges"?g/2:g;v<=x1&&(l-=v)}return{width:l,height:a,x:c,y:d}}function S1(e,t){let o=rs(e,!0,t==="fixed"),n=o.top+e.clientTop,s=o.left+e.clientLeft,r=Us(e),i=e.clientWidth*r.x,l=e.clientHeight*r.y,a=s*r.x,c=n*r.y;return{width:i,height:l,x:a,y:c}}function bh(e,t,o){let n;if(t==="viewport"||t==="layoutViewport")n=k1(e,o,t);else if(t==="document")n=y1(Ko(e));else if($o(t))n=S1(t,o);else{let s=yh(e);n={x:t.x-s.x,y:t.y-s.y,width:t.width,height:t.height}}return os(n)}function C1(e,t){let o=t.get(e);if(o)return o;let n=cn(e,[],!1).filter(l=>$o(l)&&ss(l)!=="body"),s=null,r=Lo(e).position==="fixed",i=r?Ln(e):e;for(;$o(i)&&!Ws(i);){let l=Lo(i),a=js(i),c=s?s.position:r?"fixed":"";!a&&(c==="fixed"||c==="absolute"&&l.position==="static")?n=n.filter(p=>p!==i):s=l,i=Ln(i)}return t.set(e,n),n}function E1(e){let{element:t,boundary:o,rootBoundary:n,strategy:s}=e,i=[...o==="clippingAncestors"?Zr(t)?[]:C1(t,this._c):[].concat(o),n],l=bh(t,i[0],s),a=l.top,c=l.right,d=l.bottom,p=l.left;for(let u=1;u<i.length;u++){let h=bh(t,i[u],s);a=Eo(h.top,a),c=Uo(h.right,c),d=Uo(h.bottom,d),p=Eo(h.left,p)}return{width:c-p,height:d-a,x:p,y:a}}function $1(e){let{width:t,height:o}=vh(e);return{width:t,height:o}}function L1(e,t,o){let n=dn(t),s=Ko(t),r=o==="fixed",i=rs(e,!0,r,t),l={scrollLeft:0,scrollTop:0},a=Go(0);if((n||!r)&&((ss(t)!=="body"||Gr(s))&&(l=Kr(t)),n)){let u=rs(t,!0,r,t);a.x=u.x+t.clientLeft,a.y=u.y+t.clientTop}!n&&s&&(a.x=ha(s));let c=s&&!n&&!r?xh(s,l):Go(0),d=i.left+l.scrollLeft-a.x-c.x,p=i.top+l.scrollTop-a.y-c.y;return{x:d,y:p,width:i.width,height:i.height}}function sc(e){return Lo(e).position==="static"}function wh(e,t){if(!dn(e)||Lo(e).position==="fixed")return null;if(t)return t(e);let o=e.offsetParent;return Ko(e)===o&&(o=o.ownerDocument.body),o}function kh(e,t){let o=Ut(e);if(Zr(e))return o;if(!dn(e)){let s=Ln(e);for(;s&&!Ws(s);){if($o(s)&&!sc(s))return s;s=Ln(s)}return o}let n=wh(e,t);for(;n&&mh(n)&&sc(n);)n=wh(n,t);return n&&Ws(n)&&sc(n)&&!js(n)?o:n||fh(e)||o}var A1=async function(e){let t=this.getOffsetParent||kh,o=this.getDimensions,n=await o(e.floating);return{reference:L1(e.reference,await t(e.floating),e.strategy),floating:{x:0,y:0,width:n.width,height:n.height}}};function M1(e){return Lo(e).direction==="rtl"}var Xr={convertOffsetParentRelativeRectToViewportRelativeRect:w1,getDocumentElement:Ko,getClippingRect:E1,getOffsetParent:kh,getElementRects:A1,getClientRects:v1,getDimensions:$1,getScale:Us,isElement:$o,isRTL:M1};function Sh(e,t){return e.x===t.x&&e.y===t.y&&e.width===t.width&&e.height===t.height}function T1(e,t,o){let n=null,s,r=Ko(e);function i(){var d;clearTimeout(s),(d=n)==null||d.disconnect(),n=null}function l(d,p){d===void 0&&(d=!1),p===void 0&&(p=1),i();let u=e.getBoundingClientRect(),{left:h,top:f,width:m,height:g}=u;if(d||t(),!m||!g)return;let v=Ur(f),y=Ur(r.clientWidth-(h+m)),b=Ur(r.clientHeight-(f+g)),w=Ur(h),$={rootMargin:-v+"px "+-y+"px "+-b+"px "+-w+"px",threshold:Eo(0,Uo(1,p))||1},N=!0;function P(G){let K=G[0].intersectionRatio;if(!Sh(u,e.getBoundingClientRect()))return l();if(K!==p){if(!N)return l();K?l(!1,K):s=setTimeout(()=>{l(!1,1e-7)},1e3)}N=!1}try{n=new IntersectionObserver(P,{...$,root:r.ownerDocument})}catch{n=new IntersectionObserver(P,$)}n.observe(e)}let a=Ut(e),c=()=>l(o);return a.addEventListener("resize",c),l(!0),()=>{a.removeEventListener("resize",c),i()}}function Ch(e,t,o,n){n===void 0&&(n={});let{ancestorScroll:s=!0,ancestorResize:r=!0,elementResize:i=typeof ResizeObserver=="function",layoutShift:l=typeof IntersectionObserver=="function",animationFrame:a=!1}=n,c=rc(e),d=s||r?[...c?cn(c):[],...t?cn(t):[]]:[];d.forEach(v=>{s&&v.addEventListener("scroll",o),r&&v.addEventListener("resize",o)});let p=c&&l?T1(c,o,r):null,u=-1,h=null;i&&(h=new ResizeObserver(v=>{let[y]=v;y&&y.target===c&&h&&t&&(h.unobserve(t),cancelAnimationFrame(u),u=requestAnimationFrame(()=>{var b;(b=h)==null||b.observe(t)})),o()}),c&&!a&&h.observe(c),t&&h.observe(t));let f,m=a?rs(e):null;a&&g();function g(){let v=rs(e);m&&!Sh(m,v)&&o(),m=v,f=requestAnimationFrame(g)}return o(),()=>{var v;d.forEach(y=>{s&&y.removeEventListener("scroll",o),r&&y.removeEventListener("resize",o)}),p?.(),(v=h)==null||v.disconnect(),h=null,a&&cancelAnimationFrame(f)}}var Eh=ch;var $h=dh,Lh=lh,ic=ph;var Ah=ah;var Mh=(e,t,o)=>{let n=new Map,s=o??{},r={...Xr,...s.platform,_c:n};return ih(e,t,{...s,platform:r})};function Th(e){return O1(e)}function ac(e){return e.assignedSlot?e.assignedSlot:e.parentNode instanceof ShadowRoot?e.parentNode.host:e.parentNode}function O1(e){for(let t=e;t;t=ac(t))if(t instanceof Element&&getComputedStyle(t).display==="none")return null;for(let t=ac(e);t;t=ac(t)){if(!(t instanceof Element))continue;let o=getComputedStyle(t);if(o.display!=="contents"&&(o.position!=="static"||js(o)||t.tagName==="BODY"))return t}return null}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Oh(e){return e!==null&&typeof e=="object"&&"getBoundingClientRect"in e&&("contextElement"in e?e instanceof Element:!0)}var R1=!!globalThis?.HTMLElement?.prototype.hasOwnProperty("popover"),De=class extends Ke{constructor(){super(...arguments),this.localize=new ut(this),this.SUPPORTS_POPOVER=!1,this.active=!1,this.placement="top",this.boundary="viewport",this.distance=0,this.skidding=0,this.arrow=!1,this.arrowPlacement="anchor",this.arrowPadding=10,this.flip=!1,this.flipFallbackPlacements="",this.flipFallbackStrategy="best-fit",this.flipPadding=0,this.shift=!1,this.shiftPadding=0,this.autoSizePadding=0,this.hoverBridge=!1,this.updateHoverBridge=()=>{if(this.hoverBridge&&this.anchorEl&&this.popup){let e=this.anchorEl.getBoundingClientRect(),t=this.popup.getBoundingClientRect(),o=this.placement.includes("top")||this.placement.includes("bottom"),n=0,s=0,r=0,i=0,l=0,a=0,c=0,d=0;o?e.top<t.top?(n=e.left,s=e.bottom,r=e.right,i=e.bottom,l=t.left,a=t.top,c=t.right,d=t.top):(n=t.left,s=t.bottom,r=t.right,i=t.bottom,l=e.left,a=e.top,c=e.right,d=e.top):e.left<t.left?(n=e.right,s=e.top,r=t.left,i=t.top,l=e.right,a=e.bottom,c=t.left,d=t.bottom):(n=t.right,s=t.top,r=e.left,i=e.top,l=t.right,a=t.bottom,c=e.left,d=e.bottom),this.style.setProperty("--hover-bridge-top-left-x",`${n}px`),this.style.setProperty("--hover-bridge-top-left-y",`${s}px`),this.style.setProperty("--hover-bridge-top-right-x",`${r}px`),this.style.setProperty("--hover-bridge-top-right-y",`${i}px`),this.style.setProperty("--hover-bridge-bottom-left-x",`${l}px`),this.style.setProperty("--hover-bridge-bottom-left-y",`${a}px`),this.style.setProperty("--hover-bridge-bottom-right-x",`${c}px`),this.style.setProperty("--hover-bridge-bottom-right-y",`${d}px`)}}}async connectedCallback(){super.connectedCallback(),await this.updateComplete,this.SUPPORTS_POPOVER=R1,this.start()}disconnectedCallback(){super.disconnectedCallback(),this.stop()}async updated(e){super.updated(e),e.has("active")&&(this.active?this.start():this.stop()),e.has("anchor")&&this.handleAnchorChange(),this.active&&(await this.updateComplete,this.reposition())}async handleAnchorChange(){if(await this.stop(),this.anchor&&typeof this.anchor=="string"){let e=this.getRootNode();this.anchorEl=e.getElementById(this.anchor)}else this.anchor instanceof Element||Oh(this.anchor)?this.anchorEl=this.anchor:this.anchorEl=this.querySelector('[slot="anchor"]');this.anchorEl instanceof HTMLSlotElement&&(this.anchorEl=this.anchorEl.assignedElements({flatten:!0})[0]),this.anchorEl&&this.start()}start(){if(!this.anchorEl||!this.active||!this.isConnected)return;this.cleanup?.(),this.cleanup=void 0,this.popup?.showPopover?.();let e=Ch(this.anchorEl,this.popup,()=>{this.reposition()});if(!this.active||!this.isConnected){e();return}this.cleanup=e}async stop(){return new Promise(e=>{this.popup?.hidePopover?.(),this.cleanup?(this.cleanup(),this.cleanup=void 0,this.removeAttribute("data-current-placement"),this.style.removeProperty("--auto-size-available-width"),this.style.removeProperty("--auto-size-available-height"),requestAnimationFrame(()=>e())):e()})}reposition(){if(!this.active||!this.anchorEl||!this.popup)return;let e=[Eh({mainAxis:this.distance,crossAxis:this.skidding})];this.sync?e.push(ic({apply:({rects:n})=>{let s=this.sync==="width"||this.sync==="both",r=this.sync==="height"||this.sync==="both";this.popup.style.width=s?`${n.reference.width}px`:"",this.popup.style.height=r?`${n.reference.height}px`:""}})):(this.popup.style.width="",this.popup.style.height="");let t;this.SUPPORTS_POPOVER&&!Oh(this.anchor)&&this.boundary==="scroll"&&(t=cn(this.anchorEl).filter(n=>n instanceof Element)),this.flip&&e.push(Lh({boundary:this.flipBoundary||t,fallbackPlacements:this.flipFallbackPlacements,fallbackStrategy:this.flipFallbackStrategy==="best-fit"?"bestFit":"initialPlacement",padding:this.flipPadding})),this.shift&&e.push($h({boundary:this.shiftBoundary||t,padding:this.shiftPadding})),this.autoSize?e.push(ic({boundary:this.autoSizeBoundary||t,padding:this.autoSizePadding,apply:({availableWidth:n,availableHeight:s})=>{this.autoSize==="vertical"||this.autoSize==="both"?this.style.setProperty("--auto-size-available-height",`${s}px`):this.style.removeProperty("--auto-size-available-height"),this.autoSize==="horizontal"||this.autoSize==="both"?this.style.setProperty("--auto-size-available-width",`${n}px`):this.style.removeProperty("--auto-size-available-width")}})):(this.style.removeProperty("--auto-size-available-width"),this.style.removeProperty("--auto-size-available-height")),this.arrow&&e.push(Ah({element:this.arrowEl,padding:this.arrowPadding}));let o=this.SUPPORTS_POPOVER?n=>Xr.getOffsetParent(n,Th):Xr.getOffsetParent;Mh(this.anchorEl,this.popup,{placement:this.placement,middleware:e,strategy:this.SUPPORTS_POPOVER?"absolute":"fixed",platform:{...Xr,getOffsetParent:o}}).then(({x:n,y:s,middlewareData:r,placement:i})=>{let l=this.localize.dir()==="rtl",a={top:"bottom",right:"left",bottom:"top",left:"right"}[i.split("-")[0]];if(this.setAttribute("data-current-placement",i),Object.assign(this.popup.style,{left:`${n}px`,top:`${s}px`}),this.arrow){let c=r.arrow.x,d=r.arrow.y,p="",u="",h="",f="";if(this.arrowPlacement==="start"){let m=typeof c=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"";p=typeof d=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"",u=l?m:"",f=l?"":m}else if(this.arrowPlacement==="end"){let m=typeof c=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"";u=l?"":m,f=l?m:"",h=typeof d=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:""}else this.arrowPlacement==="center"?(f=typeof c=="number"?"calc(50% - var(--arrow-size-diagonal))":"",p=typeof d=="number"?"calc(50% - var(--arrow-size-diagonal))":""):(f=typeof c=="number"?`${c}px`:"",p=typeof d=="number"?`${d}px`:"");Object.assign(this.arrowEl.style,{top:p,right:u,bottom:h,left:f,[a]:"calc(var(--arrow-base-offset) - var(--arrow-size-diagonal))"})}}),requestAnimationFrame(()=>this.updateHoverBridge()),this.dispatchEvent(new Yu)}render(){return me`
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
        ${this.arrow?me`<div part="arrow" class="arrow" role="presentation"></div>`:""}
      </div>
    `}};De.css=Ju;x([xe(".popup")],De.prototype,"popup",2);x([xe(".arrow")],De.prototype,"arrowEl",2);x([C({attribute:!1,type:Boolean})],De.prototype,"SUPPORTS_POPOVER",2);x([C()],De.prototype,"anchor",2);x([C({type:Boolean,reflect:!0})],De.prototype,"active",2);x([C({reflect:!0})],De.prototype,"placement",2);x([C()],De.prototype,"boundary",2);x([C({type:Number})],De.prototype,"distance",2);x([C({type:Number})],De.prototype,"skidding",2);x([C({type:Boolean})],De.prototype,"arrow",2);x([C({attribute:"arrow-placement"})],De.prototype,"arrowPlacement",2);x([C({attribute:"arrow-padding",type:Number})],De.prototype,"arrowPadding",2);x([C({type:Boolean})],De.prototype,"flip",2);x([C({attribute:"flip-fallback-placements",converter:{fromAttribute:e=>e.split(" ").map(t=>t.trim()).filter(t=>t!==""),toAttribute:e=>e.join(" ")}})],De.prototype,"flipFallbackPlacements",2);x([C({attribute:"flip-fallback-strategy"})],De.prototype,"flipFallbackStrategy",2);x([C({type:Object})],De.prototype,"flipBoundary",2);x([C({attribute:"flip-padding",type:Number})],De.prototype,"flipPadding",2);x([C({type:Boolean})],De.prototype,"shift",2);x([C({type:Object})],De.prototype,"shiftBoundary",2);x([C({attribute:"shift-padding",type:Number})],De.prototype,"shiftPadding",2);x([C({attribute:"auto-size"})],De.prototype,"autoSize",2);x([C()],De.prototype,"sync",2);x([C({type:Object})],De.prototype,"autoSizeBoundary",2);x([C({attribute:"auto-size-padding",type:Number})],De.prototype,"autoSizePadding",2);x([C({attribute:"hover-bridge",type:Boolean})],De.prototype,"hoverBridge",2);De=x([Be("wa-popup")],De);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Rh=Se`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Xo=class extends Ke{constructor(){super(...arguments),this.disableRole=!1,this.hasOutlined=!1,this.label="",this.orientation="horizontal"}handleLabelChange(){this.internals&&(this.internals.role=this.disableRole?"presentation":"group",this.internals.ariaLabel=this.disableRole?null:this.label||null)}handleFocus(e){ma(e.target)?.classList.add("button-focus")}handleBlur(e){ma(e.target)?.classList.remove("button-focus")}handleMouseOver(e){ma(e.target)?.classList.add("button-hover")}handleMouseOut(e){ma(e.target)?.classList.remove("button-hover")}render(){return me`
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
    `}};Xo.css=[Rh];x([xe("slot")],Xo.prototype,"defaultSlot",2);x([st()],Xo.prototype,"disableRole",2);x([st()],Xo.prototype,"hasOutlined",2);x([C()],Xo.prototype,"label",2);x([C({reflect:!0})],Xo.prototype,"orientation",2);x([Ce(["label","disableRole"])],Xo.prototype,"handleLabelChange",1);Xo=x([Be("wa-button-group")],Xo);function ma(e){let t="wa-button, wa-radio-button";return e.closest(t)??e.querySelector(t)}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var _h=Se`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Pt=class extends Ke{constructor(){super(...arguments),this.localize=new ut(this),this.animationGeneration=0,this.isAnimating=!1,this.open=!1,this.disabled=!1,this.appearance="outlined",this.iconPlacement="end"}disconnectedCallback(){super.disconnectedCallback(),this.detailsObserver?.disconnect()}firstUpdated(e){super.firstUpdated(e),this.body.style.height=this.open?"auto":"0",this.open&&(this.details.open=!0),this.detailsObserver=new MutationObserver(t=>{for(let o of t)o.type==="attributes"&&o.attributeName==="open"&&(this.details.open?this.show():this.hide())}),this.detailsObserver.observe(this.details,{attributes:!0})}updated(e){e.has("isAnimating")&&this.customStates.set("animating",this.isAnimating)}handleSummaryClick(e){e.composedPath().some(n=>{if(!(n instanceof HTMLElement))return!1;let s=n.tagName?.toLowerCase();return["a","button","input","textarea","select"].includes(s)?!0:n instanceof bt?!("disabled"in n)||!n.disabled:!1})||(e.preventDefault(),this.disabled||(this.open?this.hide():this.show(),this.header.focus()))}handleSummaryKeyDown(e){(e.key==="Enter"||e.key===" ")&&(e.preventDefault(),this.open?this.hide():this.show()),(e.key==="ArrowUp"||e.key==="ArrowLeft")&&(e.preventDefault(),this.hide()),(e.key==="ArrowDown"||e.key==="ArrowRight")&&(e.preventDefault(),this.show())}closeOthersWithSameName(){if(!this.name)return;this.getRootNode().querySelectorAll(`wa-details[name="${this.name}"]`).forEach(o=>{o!==this&&o.open&&(o.open=!1)})}async handleOpenChange(){this.animationGeneration++;let e=this.animationGeneration;if(this.open){this.details.open=!0;let t=new Fs;if(this.dispatchEvent(t),t.defaultPrevented){this.open=!1,this.details.open=!1;return}this.closeOthersWithSameName(),this.isAnimating=!0;let o=Ql(getComputedStyle(this.body).getPropertyValue("--show-duration")),n=getComputedStyle(this.body).getPropertyValue("--wa-transition-easing")||"ease";if(await Jl(this.body,[{height:"0",opacity:"0"},{height:`${this.body.scrollHeight}px`,opacity:"1"}],{duration:o,easing:n}),this.animationGeneration!==e)return;this.body.style.height="auto",this.isAnimating=!1,this.dispatchEvent(new Ds)}else{let t=new Ns;if(this.dispatchEvent(t),t.defaultPrevented){this.details.open=!0,this.open=!0;return}this.isAnimating=!0;let o=Ql(getComputedStyle(this.body).getPropertyValue("--hide-duration")),n=getComputedStyle(this.body).getPropertyValue("--wa-transition-easing")||"ease";if(await Jl(this.body,[{height:`${this.body.scrollHeight}px`,opacity:"1"},{height:"0",opacity:"0"}],{duration:o,easing:n}),this.animationGeneration!==e)return;this.body.style.height="0",this.isAnimating=!1,this.details.open=!1,this.dispatchEvent(new Bs)}}async show(){if(!(this.open||this.disabled))return this.open=!0,an(this,"wa-after-show")}async hide(){if(!(!this.open||this.disabled))return this.open=!1,an(this,"wa-after-hide")}render(){let e=this.hasUpdated?this.localize.dir()==="rtl":this.dir==="rtl";return me`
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
    `}};Pt.css=_h;x([xe("details")],Pt.prototype,"details",2);x([xe("summary")],Pt.prototype,"header",2);x([xe(".body")],Pt.prototype,"body",2);x([xe(".expand-icon-slot")],Pt.prototype,"expandIconSlot",2);x([st()],Pt.prototype,"isAnimating",2);x([C({type:Boolean,reflect:!0})],Pt.prototype,"open",2);x([C()],Pt.prototype,"summary",2);x([C({reflect:!0})],Pt.prototype,"name",2);x([C({type:Boolean,reflect:!0})],Pt.prototype,"disabled",2);x([C({reflect:!0})],Pt.prototype,"appearance",2);x([C({attribute:"icon-placement",reflect:!0})],Pt.prototype,"iconPlacement",2);x([Ce("open",{waitUntilFirstUpdate:!0})],Pt.prototype,"handleOpenChange",1);Pt=x([Be("wa-details")],Pt);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ph=Se`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function*lc(e=document.activeElement){e!=null&&(yield e,"shadowRoot"in e&&e.shadowRoot&&e.shadowRoot.mode!=="closed"&&(yield*lc(e.shadowRoot.activeElement)))}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Ih(e,t){let o=e.metaKey||e.ctrlKey||e.shiftKey||e.altKey;e.key==="Enter"&&!o&&setTimeout(()=>{!e.defaultPrevented&&!e.isComposing&&z1(t)})}var _1=new Map([["input",!0],["wa-input",!0],["wa-tag-input",!0],["wa-number-input",!0],["wa-otp-input",!0],["wa-slider",!0]]),P1=new Map([["button",!1],["checkbox",!1],["color",!1],["date",!1],["datetime-local",!1],["email",!0],["file",!1],["hidden",!1],["image",!1],["month",!1],["number",!0],["password",!0],["radio",!1],["range",!1],["reset",!0],["search",!0],["submit",!1],["tel",!0],["text",!0],["time",!1],["url",!0],["week",!1]]),I1=e=>{let t=e?.localName;if(!t||!!!_1.get(t))return!1;if(t!=="input"&&t!=="wa-input")return!0;let n=e.type;return!!P1.get(n)};function z1(e){let t=null;if("form"in e&&(t=e.form),!t&&"getForm"in e&&(t=e.getForm()),!t)return;let o=Array.from(t.elements),n=o.find(s=>s.type==="submit");if(n){if(n.matches(":disabled"))return;["input","button"].includes(n.localName)?t.requestSubmit(n):n.click();return}o.filter(I1).length===1&&t.requestSubmit(null)}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function F1(e,t){try{e.setPointerCapture(t.pointerId)}catch{}}var cc=typeof window<"u"&&"ontouchstart"in window,qr=class{constructor(e,t){this.isActive=!1,this.isDragging=!1,this.handleDragStart=o=>{let n="touches"in o?o.touches[0].clientX:o.clientX,s="touches"in o?o.touches[0].clientY:o.clientY;this.isDragging||!cc&&o.buttons>1||(this.isDragging=!0,o instanceof PointerEvent&&F1(this.element,o),document.addEventListener("pointerup",this.handleDragStop),document.addEventListener("pointermove",this.handleDragMove),document.addEventListener("pointercancel",this.handleDragStop),document.addEventListener("touchend",this.handleDragStop),document.addEventListener("touchmove",this.handleDragMove),document.addEventListener("touchcancel",this.handleDragStop),this.options.start(n,s))},this.handleDragStop=o=>{let n="changedTouches"in o?o.changedTouches[0].clientX:o.clientX,s="changedTouches"in o?o.changedTouches[0].clientY:o.clientY;this.isDragging=!1,document.removeEventListener("pointerup",this.handleDragStop),document.removeEventListener("pointermove",this.handleDragMove),document.removeEventListener("pointercancel",this.handleDragStop),document.removeEventListener("touchend",this.handleDragStop),document.removeEventListener("touchmove",this.handleDragMove),document.removeEventListener("touchcancel",this.handleDragStop),this.options.stop(n,s)},this.handleDragMove=o=>{let n="touches"in o?o.touches[0].clientX:o.clientX,s="touches"in o?o.touches[0].clientY:o.clientY;window.getSelection()?.removeAllRanges(),this.options.move(n,s)},this.element=e,this.options={start:()=>{},stop:()=>{},move:()=>{},...t},this.start()}start(){this.isActive||(this.element.addEventListener("pointerdown",this.handleDragStart),cc&&this.element.addEventListener("touchstart",this.handleDragStart),this.isActive=!0)}stop(){document.removeEventListener("pointerup",this.handleDragStop),document.removeEventListener("pointermove",this.handleDragMove),document.removeEventListener("pointercancel",this.handleDragStop),document.removeEventListener("touchend",this.handleDragStop),document.removeEventListener("touchmove",this.handleDragMove),document.removeEventListener("touchcancel",this.handleDragStop),this.element.removeEventListener("pointerdown",this.handleDragStart),cc&&this.element.removeEventListener("touchstart",this.handleDragStart),this.isActive=!1,this.isDragging=!1}toggle(e){(e!==void 0?e:!this.isActive)?this.start():this.stop()}};var zh="useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict";var Fh=(e=21)=>{let t="",o=crypto.getRandomValues(new Uint8Array(e|=0));for(;e--;)t+=zh[o[e]&63];return t};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function io(e,t,o){let n=s=>Object.is(s,-0)?0:s;return e<t?n(t):e>o?n(o):n(e)}function Nh(e=""){return`${e}${Fh()}`}/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Bh="important",N1=" !"+Bh,is=kn(class extends Vo{constructor(e){if(super(e),e.type!==so.ATTRIBUTE||e.name!=="style"||e.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(e){return Object.keys(e).reduce((t,o)=>{let n=e[o];return n==null?t:t+`${o=o.includes("-")?o:o.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${n};`},"")}update(e,[t]){let{style:o}=e.element;if(this.ft===void 0)return this.ft=new Set(Object.keys(t)),this.render(t);for(let n of this.ft)t[n]==null&&(this.ft.delete(n),n.includes("-")?o.removeProperty(n):o[n]=null);for(let n in t){let s=t[n];if(s!=null){this.ft.add(n);let r=typeof s=="string"&&s.endsWith(N1);n.includes("-")||r?o.setProperty(n,r?s.slice(0,-11):s,r?Bh:""):o[n]=s}}return Et}});/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function dc(e,t,o){let n=(e-t)/o;return Math.abs(n-Math.round(n))>1e-9}var B1=()=>({observedAttributes:["min","max","step"],checkValidity(e){let t={message:"",isValid:!0,invalidKeys:[]},o=(n,s,r,i)=>{if(typeof document>"u")return"";let l=document.createElement("input");return l.type="range",l.min=String(s),l.max=String(r),l.step=String(i),l.value=String(n),l.checkValidity(),l.validationMessage};if(e.isRange){let n=e.minValue,s=e.maxValue;if(n<e.min)return t.isValid=!1,t.invalidKeys.push("rangeUnderflow"),t.message=o(n,e.min,e.max,e.step)||`Value must be greater than or equal to ${e.min}.`,t;if(s>e.max)return t.isValid=!1,t.invalidKeys.push("rangeOverflow"),t.message=o(s,e.min,e.max,e.step)||`Value must be less than or equal to ${e.max}.`,t;if(e.step&&e.step!==1){let r=dc(n,e.min,e.step),i=dc(s,e.min,e.step);if(r||i){t.isValid=!1,t.invalidKeys.push("stepMismatch");let l=r?n:s;return t.message=o(l,e.min,e.max,e.step)||`Value must be a multiple of ${e.step}.`,t}}}else{let n=e.value;if(n<e.min)return t.isValid=!1,t.invalidKeys.push("rangeUnderflow"),t.message=o(n,e.min,e.max,e.step)||`Value must be greater than or equal to ${e.min}.`,t;if(n>e.max)return t.isValid=!1,t.invalidKeys.push("rangeOverflow"),t.message=o(n,e.min,e.max,e.step)||`Value must be less than or equal to ${e.max}.`,t;if(e.step&&e.step!==1&&dc(n,e.min,e.step))return t.isValid=!1,t.invalidKeys.push("stepMismatch"),t.message=o(n,e.min,e.max,e.step)||`Value must be a multiple of ${e.step}.`,t}return t}}),$e=class extends bt{constructor(){super(...arguments),this.draggableThumbMin=null,this.draggableThumbMax=null,this.hasSlotController=new Cn(this,"hint","label"),this.localize=new ut(this),this.activeThumb=null,this.lastTrackPosition=null,this.label="",this.hint="",this.minValue=0,this.maxValue=50,this.defaultValue=this.getAttribute("value")==null?this.minValue:Number(this.getAttribute("value")),this._value=null,this.range=!1,this.disabled=!1,this.readonly=!1,this.orientation="horizontal",this.size="m",this.min=0,this.max=100,this.step=1,this.tooltipDistance=8,this.tooltipPlacement="top",this.withMarkers=!1,this.withTooltip=!1,this.withLabel=!1,this.withHint=!1}static get validators(){return[...super.validators,B1()]}get focusableAnchor(){return this.isRange?this.thumbMin||this.slider:this.slider}get validationTarget(){return this.focusableAnchor}get value(){if(this.valueHasChanged){let t=this._value??this.minValue??0;return io(t,this.min,this.max)}let e=this._value??this.defaultValue;return io(e,this.min,this.max)}set value(e){e=Number(e)??this.minValue,this._value!==e&&(this.valueHasChanged=!0,this._value=e)}get isRange(){return this.range}handleSizeChange(){jo(this.localName,this.size)}firstUpdated(e){super.firstUpdated(e),this.isRange?(this.draggableThumbMin=new qr(this.thumbMin,{start:()=>{this.activeThumb="min",this.trackBoundingClientRect=this.track.getBoundingClientRect(),this.valueWhenDraggingStarted=this.minValue,this.customStates.set("dragging",!0),this.showRangeTooltips()},move:(t,o)=>{this.setThumbValueFromCoordinates(t,o,"min")},stop:()=>{this.minValue!==this.valueWhenDraggingStarted&&(this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0),this.hideRangeTooltips(),this.customStates.set("dragging",!1),this.valueWhenDraggingStarted=void 0,this.activeThumb=null}}),this.draggableThumbMax=new qr(this.thumbMax,{start:()=>{this.activeThumb="max",this.trackBoundingClientRect=this.track.getBoundingClientRect(),this.valueWhenDraggingStarted=this.maxValue,this.customStates.set("dragging",!0),this.showRangeTooltips()},move:(t,o)=>{this.setThumbValueFromCoordinates(t,o,"max")},stop:()=>{this.maxValue!==this.valueWhenDraggingStarted&&(this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0),this.hideRangeTooltips(),this.customStates.set("dragging",!1),this.valueWhenDraggingStarted=void 0,this.activeThumb=null}}),this.draggableTrack=new qr(this.track,{start:(t,o)=>{if(this.trackBoundingClientRect=this.track.getBoundingClientRect(),this.activeThumb)this.valueWhenDraggingStarted=this.activeThumb==="min"?this.minValue:this.maxValue;else{let n=this.getValueFromCoordinates(t,o),s=Math.abs(n-this.minValue),r=Math.abs(n-this.maxValue);if(s===r)if(n>this.maxValue)this.activeThumb="max";else if(n<this.minValue)this.activeThumb="min";else{let i=this.localize.dir()==="rtl",l=this.orientation==="vertical",a=l?o:t,c=this.lastTrackPosition||a;this.lastTrackPosition=a;let d=a>c!==i&&!l||a<c&&l;this.activeThumb=d?"max":"min"}else this.activeThumb=s<=r?"min":"max";this.valueWhenDraggingStarted=this.activeThumb==="min"?this.minValue:this.maxValue}this.customStates.set("dragging",!0),this.setThumbValueFromCoordinates(t,o,this.activeThumb),this.showRangeTooltips()},move:(t,o)=>{this.activeThumb&&this.setThumbValueFromCoordinates(t,o,this.activeThumb)},stop:()=>{this.activeThumb&&(this.activeThumb==="min"?this.minValue:this.maxValue)!==this.valueWhenDraggingStarted&&(this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0),this.hideRangeTooltips(),this.customStates.set("dragging",!1),this.valueWhenDraggingStarted=void 0,this.activeThumb=null}})):this.draggableTrack=new qr(this.slider,{start:(t,o)=>{this.trackBoundingClientRect=this.track.getBoundingClientRect(),this.valueWhenDraggingStarted=this.value,this.customStates.set("dragging",!0),this.setValueFromCoordinates(t,o),this.showTooltip()},move:(t,o)=>{this.setValueFromCoordinates(t,o)},stop:()=>{this.value!==this.valueWhenDraggingStarted&&(this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0),this.hideTooltip(),this.customStates.set("dragging",!1),this.valueWhenDraggingStarted=void 0}})}willUpdate(e){this.isRange&&(e.has("minValue")||e.has("maxValue")||e.has("min")||e.has("max"))&&(this.minValue=io(this.minValue,this.min,this.maxValue),this.maxValue=io(this.maxValue,this.minValue,this.max)),super.willUpdate(e)}updated(e){if(this.isRange&&(e.has("minValue")||e.has("maxValue"))&&this.updateFormValue(),e.has("disabled")||e.has("readonly")){let t=!(this.disabled||this.readonly);this.isRange&&(this.draggableThumbMin&&this.draggableThumbMin.toggle(t),this.draggableThumbMax&&this.draggableThumbMax.toggle(t)),this.draggableTrack&&this.draggableTrack.toggle(t)}super.updated(e)}formDisabledCallback(e){this.disabled=e}formResetCallback(){this.isRange?(this.minValue=parseFloat(this.getAttribute("min-value")??String(this.min)),this.maxValue=parseFloat(this.getAttribute("max-value")??String(this.max))):(this._value=null,this.defaultValue=this.defaultValue??parseFloat(this.getAttribute("value")??String(this.min))),this.valueHasChanged=!1,this.hasInteracted=!1,super.formResetCallback()}clampAndRoundToStep(e){let t=Number(this.step),o=Number(this.min),n=Number(this.max);e=Math.round((e-o)/t)*t+o,e=io(e,o,n);let s=r=>(String(r).split(".")[1]||"").replace(/0+$/g,"").length;return parseFloat(e.toFixed(Math.max(s(t),s(o))))}getPercentageFromValue(e){return(e-this.min)/(this.max-this.min)*100}getValueFromCoordinates(e,t){let o=this.localize.dir()==="rtl",n=this.orientation==="vertical",{top:s,right:r,bottom:i,left:l,height:a,width:c}=this.trackBoundingClientRect,d=n?t:e,p=n?{start:s,end:i,size:a}:{start:l,end:r,size:c},h=(n||o?p.end-d:d-p.start)/p.size;return this.clampAndRoundToStep(this.min+(this.max-this.min)*h)}handleBlur(){this.isRange?requestAnimationFrame(()=>{let e=this.shadowRoot?.activeElement;e===this.thumbMin||e===this.thumbMax||this.hideRangeTooltips()}):this.hideTooltip(),this.customStates.set("focused",!1),this.dispatchEvent(new FocusEvent("blur",{bubbles:!0,composed:!0}))}handleFocus(e){let t=e.target;this.isRange?(t===this.thumbMin?this.activeThumb="min":t===this.thumbMax&&(this.activeThumb="max"),this.showRangeTooltips()):this.showTooltip(),this.customStates.set("focused",!0),this.dispatchEvent(new FocusEvent("focus",{bubbles:!0,composed:!0}))}handleKeyDown(e){let t=this.localize.dir()==="rtl",o=e.target;if(this.disabled||this.readonly||this.isRange&&(o===this.thumbMin?this.activeThumb="min":o===this.thumbMax&&(this.activeThumb="max"),!this.activeThumb))return;let n=this.isRange?this.activeThumb==="min"?this.minValue:this.maxValue:this.value,s=n;switch(e.key){case"ArrowUp":case(t?"ArrowLeft":"ArrowRight"):e.preventDefault(),s=this.clampAndRoundToStep(n+this.step);break;case"ArrowDown":case(t?"ArrowRight":"ArrowLeft"):e.preventDefault(),s=this.clampAndRoundToStep(n-this.step);break;case"Home":e.preventDefault(),s=this.isRange&&this.activeThumb==="min"?this.min:this.isRange?this.minValue:this.min;break;case"End":e.preventDefault(),s=this.isRange&&this.activeThumb==="max"?this.max:this.isRange?this.maxValue:this.max;break;case"PageUp":e.preventDefault();let r=Math.max(n+(this.max-this.min)/10,n+this.step);s=this.clampAndRoundToStep(r);break;case"PageDown":e.preventDefault();let i=Math.min(n-(this.max-this.min)/10,n-this.step);s=this.clampAndRoundToStep(i);break;case"Enter":Ih(e,this);return}s!==n&&(this.isRange?(this.activeThumb==="min"?s>this.maxValue?(this.maxValue=s,this.minValue=s):this.minValue=Math.max(this.min,s):s<this.minValue?(this.minValue=s,this.maxValue=s):this.maxValue=Math.min(this.max,s),this.updateFormValue()):this.value=io(s,this.min,this.max),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0)}handleLabelPointerDown(e){e.preventDefault(),this.disabled||(this.isRange?this.thumbMin?.focus():this.slider.focus())}setValueFromCoordinates(e,t){let o=this.value;this.value=this.getValueFromCoordinates(e,t),this.value!==o&&this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))})}setThumbValueFromCoordinates(e,t,o){let n=this.getValueFromCoordinates(e,t),s=o==="min"?this.minValue:this.maxValue;o==="min"?n>this.maxValue?(this.maxValue=n,this.minValue=n):this.minValue=Math.max(this.min,n):n<this.minValue?(this.minValue=n,this.maxValue=n):this.maxValue=Math.min(this.max,n),s!==(o==="min"?this.minValue:this.maxValue)&&(this.updateFormValue(),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))}))}showTooltip(){this.withTooltip&&this.tooltip&&(this.tooltip.open=!0)}hideTooltip(){this.withTooltip&&this.tooltip&&(this.tooltip.open=!1)}showRangeTooltips(){if(!this.withTooltip)return;let e=this.shadowRoot?.getElementById("tooltip-thumb-min"),t=this.shadowRoot?.getElementById("tooltip-thumb-max");this.activeThumb==="min"?(e&&(e.open=!0),t&&(t.open=!1)):this.activeThumb==="max"&&(t&&(t.open=!0),e&&(e.open=!1))}hideRangeTooltips(){if(!this.withTooltip)return;let e=this.shadowRoot?.getElementById("tooltip-thumb-min"),t=this.shadowRoot?.getElementById("tooltip-thumb-max");e&&(e.open=!1),t&&(t.open=!1)}updateFormValue(e){if(this.isRange){let t=new FormData;t.append(this.name||"",String(this.minValue)),t.append(this.name||"",String(this.maxValue)),this.setValue(t,t);return}super.updateFormValue(e)}focus(){this.isRange?this.thumbMin?.focus():this.slider.focus()}blur(){if(this.isRange){for(let e of lc())if(e===this.thumbMin){this.thumbMin.blur();break}else if(e===this.thumbMax){this.thumbMax.blur();break}}else this.slider.blur()}stepDown(){if(this.isRange){let e=this.clampAndRoundToStep(this.minValue-this.step);this.minValue=io(e,this.min,this.maxValue),this.updateFormValue()}else{let e=this.clampAndRoundToStep(this.value-this.step);this.value=e}}stepUp(){if(this.isRange){let e=this.clampAndRoundToStep(this.maxValue+this.step);this.maxValue=io(e,this.minValue,this.max),this.updateFormValue()}else{let e=this.clampAndRoundToStep(this.value+this.step);this.value=e}}render(){let e=this.hasSlotController.test("label","withLabel"),t=this.hasSlotController.test("hint","withHint"),o=this.label?!0:!!e,n=this.hint?!0:!!t,s=this.hasSlotController.test("reference"),r=Xe({xs:this.size==="xs",s:this.size==="s"||this.size==="small",m:this.size==="m"||this.size==="medium",l:this.size==="l"||this.size==="large",xl:this.size==="xl",small:this.size==="small"||this.size==="s",medium:this.size==="medium"||this.size==="m",large:this.size==="large"||this.size==="l",horizontal:this.orientation==="horizontal",vertical:this.orientation==="vertical",disabled:this.disabled}),i=[];if(this.withMarkers)for(let u=this.min;u<=this.max;u+=this.step)i.push(this.getPercentageFromValue(u));let l=me`
      <label
        id="label"
        part="label"
        for=${this.isRange?"thumb-min":"text-box"}
        class=${Xe({vh:!o,"has-label":o})}
        @pointerdown=${this.handleLabelPointerDown}
      >
        <slot name="label">${this.label}</slot>
      </label>
    `,a=me`
      <div
        id="hint"
        part="hint"
        class=${Xe({"has-slotted":n})}
      >
        <slot name="hint">${this.hint}</slot>
      </div>
    `,c=this.withMarkers?me`
          <div id="markers" part="markers">
            ${i.map(u=>me`<span part="marker" class="marker" style=${is({"--position":`${u}%`})}></span>`)}
          </div>
        `:"",d=s?me`
          <div id="references" part="references" aria-hidden="true">
            <slot name="reference"></slot>
          </div>
        `:"",p=(u,h)=>this.withTooltip?me`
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
          `:"";if(this.isRange){let u=io(this.getPercentageFromValue(this.minValue),0,100),h=io(this.getPercentageFromValue(this.maxValue),0,100);return me`
        ${l}

        <div id="slider" part="slider" class=${r}>
          <div id="track" part="track">
            <div
              id="indicator"
              part="indicator"
              style=${is({"--start":`${Math.min(u,h)}%`,"--end":`${Math.max(u,h)}%`})}
            ></div>

            ${c}

            <span
              id="thumb-min"
              part="thumb thumb-min"
              style=${is({"--position":`${u}%`})}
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
              style=${is({"--position":`${h}%`})}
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
      `}else{let u=io(this.getPercentageFromValue(this.value),0,100),h=io(this.getPercentageFromValue(typeof this.indicatorOffset=="number"?this.indicatorOffset:this.min),0,100);return me`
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
              style=${is({"--start":`${h}%`,"--end":`${u}%`})}
            ></div>

            ${c}
            <span id="thumb" part="thumb" style=${is({"--position":`${u}%`})}></span>
          </div>

          ${d} ${a}
        </div>

        ${p("thumb",this.value)}
      `}}};$e.formAssociated=!0;$e.observeSlots=!0;$e.css=[Wo,zs,Ph];x([xe("#slider")],$e.prototype,"slider",2);x([xe("#thumb")],$e.prototype,"thumb",2);x([xe("#thumb-min")],$e.prototype,"thumbMin",2);x([xe("#thumb-max")],$e.prototype,"thumbMax",2);x([xe("#track")],$e.prototype,"track",2);x([xe("#tooltip")],$e.prototype,"tooltip",2);x([C()],$e.prototype,"label",2);x([C({attribute:"hint"})],$e.prototype,"hint",2);x([C({reflect:!0})],$e.prototype,"name",2);x([C({type:Number,attribute:"min-value"})],$e.prototype,"minValue",2);x([C({type:Number,attribute:"max-value"})],$e.prototype,"maxValue",2);x([C({attribute:"value",reflect:!0,type:Number})],$e.prototype,"defaultValue",2);x([st()],$e.prototype,"value",1);x([C({type:Boolean,reflect:!0})],$e.prototype,"range",2);x([C({type:Boolean})],$e.prototype,"disabled",2);x([C({type:Boolean,reflect:!0})],$e.prototype,"readonly",2);x([C({reflect:!0})],$e.prototype,"orientation",2);x([C({reflect:!0})],$e.prototype,"size",2);x([Ce("size")],$e.prototype,"handleSizeChange",1);x([C({attribute:"indicator-offset",type:Number})],$e.prototype,"indicatorOffset",2);x([C({type:Number})],$e.prototype,"min",2);x([C({type:Number})],$e.prototype,"max",2);x([C({type:Number})],$e.prototype,"step",2);x([C({type:Boolean})],$e.prototype,"autofocus",2);x([C({attribute:"tooltip-distance",type:Number})],$e.prototype,"tooltipDistance",2);x([C({attribute:"tooltip-placement",reflect:!0})],$e.prototype,"tooltipPlacement",2);x([C({attribute:"with-markers",type:Boolean})],$e.prototype,"withMarkers",2);x([C({attribute:"with-tooltip",type:Boolean})],$e.prototype,"withTooltip",2);x([C({attribute:"with-label",type:Boolean})],$e.prototype,"withLabel",2);x([C({attribute:"with-hint",type:Boolean})],$e.prototype,"withHint",2);x([C({attribute:!1})],$e.prototype,"valueFormatter",2);$e=x([Be("wa-slider")],$e);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Dh=Se`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Hh(e,t){for(;t;){if(t===e)return!0;t instanceof Element&&t.assignedSlot?t=t.assignedSlot:t.parentNode?t=t.parentNode:t instanceof ShadowRoot?t=t.host:t=null}return!1}var rt=class extends Ke{constructor(){super(...arguments),this.dismissedByPress=!1,this.placement="top",this.disabled=!1,this.distance=8,this.open=!1,this.skidding=0,this.showDelay=150,this.hideDelay=0,this.trigger="hover focus",this.withoutArrow=!1,this.for=null,this.anchor=null,this.eventController=new AbortController,this.handleBlur=()=>{this.dismissedByPress=!1,this.hasTrigger("focus")&&this.hide()},this.handleClick=e=>{if(this.hasTrigger("click")){this.open?this.hide():this.show();return}this.hasTrigger("manual")||e.detail===0&&this.lightDismiss()},this.handleFocus=()=>{this.dismissedByPress||this.hasTrigger("focus")&&this.show()},this.handlePointerDown=e=>{e.pointerType==="touch"||this.hasTrigger("click")||this.hasTrigger("manual")||this.lightDismiss()},this.handleDocumentKeyDown=e=>{this.hasTrigger("manual")||e.key==="Escape"&&this.open&&ia(this)&&(e.preventDefault(),e.stopPropagation(),this.hide())},this.handleDocumentClick=e=>{this.hasTrigger("manual")||this.anchor&&e.composedPath().includes(this.anchor)||this.hide()},this.handleMouseOver=()=>{this.dismissedByPress||this.hasTrigger("hover")&&(clearTimeout(this.hoverTimeout),this.hoverTimeout=window.setTimeout(()=>this.show(),this.showDelay))},this.handleMouseOut=e=>{let t=e.relatedTarget,o=!!(t&&this.anchor&&Hh(this.anchor,t)),n=!!(t&&Hh(this,t));o||n||(this.dismissedByPress=!1,this.hasTrigger("hover")&&(clearTimeout(this.hoverTimeout),this.hoverTimeout=window.setTimeout(()=>{this.hide()},this.hideDelay)))}}connectedCallback(){super.connectedCallback(),typeof document<"u"&&(this.eventController.signal.aborted&&(this.eventController=new AbortController),this.addEventListener("mouseout",this.handleMouseOut),this.dismissedByPress=!1,this.open&&(this.open=!1,this.updateComplete.then(()=>{this.disabled||(this.open=!0)})),this.id||(this.id=Nh("wa-tooltip-")),this.for&&this.anchor?(this.anchor=null,this.handleForChange()):this.for&&this.handleForChange())}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("keydown",this.handleDocumentKeyDown),document.removeEventListener("click",this.handleDocumentClick),Hs(this),this.eventController.abort(null),this.anchor&&this.removeFromAriaLabelledBy(this.anchor,this.id)}firstUpdated(e){this.body.hidden=!this.open,this.open&&(this.popup.active=!0,this.popup.reposition()),super.firstUpdated(e)}lightDismiss(){clearTimeout(this.hoverTimeout),this.dismissedByPress=!0,this.hide()}hasTrigger(e){return this.trigger.split(" ").includes(e)}addToAriaLabelledBy(e,t){let n=(e.getAttribute("aria-labelledby")||"").split(/\s+/).filter(Boolean);n.includes(t)||(n.push(t),e.setAttribute("aria-labelledby",n.join(" ")))}removeFromAriaLabelledBy(e,t){let s=(e.getAttribute("aria-labelledby")||"").split(/\s+/).filter(Boolean).filter(r=>r!==t);s.length>0?e.setAttribute("aria-labelledby",s.join(" ")):e.removeAttribute("aria-labelledby")}async handleOpenChange(){if(this.open){if(this.disabled){this.open=!1;return}let e=new Fs;if(this.dispatchEvent(e),e.defaultPrevented){this.open=!1;return}this.hasTrigger("manual")||(document.addEventListener("keydown",this.handleDocumentKeyDown,{signal:this.eventController.signal}),document.addEventListener("click",this.handleDocumentClick,{signal:this.eventController.signal}),ra(this)),this.body.hidden=!1,this.popup.active=!0,await Vs(this.popup.popup,"show-with-scale"),this.popup.reposition(),this.dispatchEvent(new Ds)}else{let e=new Ns;if(this.dispatchEvent(e),e.defaultPrevented){this.open=!0;return}document.removeEventListener("keydown",this.handleDocumentKeyDown),document.removeEventListener("click",this.handleDocumentClick),Hs(this),await Vs(this.popup.popup,"hide-with-scale"),this.popup.active=!1,this.body.hidden=!0,this.dispatchEvent(new Bs)}}handleForChange(){let e=this.getRootNode?.();if(!e)return;let t=this.for?e.getElementById?.(this.for):null,o=this.anchor;if(t===o)return;this.dismissedByPress=!1;let{signal:n}=this.eventController;t&&(this.addToAriaLabelledBy(t,this.id),t.addEventListener("blur",this.handleBlur,{capture:!0,signal:n}),t.addEventListener("focus",this.handleFocus,{capture:!0,signal:n}),t.addEventListener("click",this.handleClick,{signal:n}),t.addEventListener("pointerdown",this.handlePointerDown,{signal:n}),t.addEventListener("mouseover",this.handleMouseOver,{signal:n}),t.addEventListener("mouseout",this.handleMouseOut,{signal:n})),o&&(this.removeFromAriaLabelledBy(o,this.id),o.removeEventListener("blur",this.handleBlur,{capture:!0}),o.removeEventListener("focus",this.handleFocus,{capture:!0}),o.removeEventListener("click",this.handleClick),o.removeEventListener("pointerdown",this.handlePointerDown),o.removeEventListener("mouseover",this.handleMouseOver),o.removeEventListener("mouseout",this.handleMouseOut)),this.anchor=t}async handleOptionsChange(){this.hasUpdated&&(await this.updateComplete,this.popup.reposition())}handleDisabledChange(){this.disabled&&this.open&&this.hide()}async show(){if(!(this.open||this.disabled))return this.open=!0,an(this,"wa-after-show")}async hide(){if(this.open)return this.open=!1,an(this,"wa-after-hide")}render(){return me`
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
    `}};rt.css=Dh;rt.dependencies={"wa-popup":De};x([xe("slot:not([name])")],rt.prototype,"defaultSlot",2);x([xe(".body")],rt.prototype,"body",2);x([xe("wa-popup")],rt.prototype,"popup",2);x([C()],rt.prototype,"placement",2);x([C({type:Boolean,reflect:!0})],rt.prototype,"disabled",2);x([C({type:Number})],rt.prototype,"distance",2);x([C({type:Boolean,reflect:!0})],rt.prototype,"open",2);x([C({type:Number})],rt.prototype,"skidding",2);x([C({attribute:"show-delay",type:Number})],rt.prototype,"showDelay",2);x([C({attribute:"hide-delay",type:Number})],rt.prototype,"hideDelay",2);x([C()],rt.prototype,"trigger",2);x([C({attribute:"without-arrow",type:Boolean,reflect:!0})],rt.prototype,"withoutArrow",2);x([C()],rt.prototype,"for",2);x([st()],rt.prototype,"anchor",2);x([Ce("open",{waitUntilFirstUpdate:!0})],rt.prototype,"handleOpenChange",1);x([Ce("for")],rt.prototype,"handleForChange",1);x([Ce(["distance","placement","skidding"])],rt.prototype,"handleOptionsChange",1);x([Ce("disabled")],rt.prototype,"handleDisabledChange",1);rt=x([Be("wa-tooltip")],rt);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Vh=Se`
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
 */var jh=kn(class extends Vo{constructor(e){if(super(e),e.type!==so.PROPERTY&&e.type!==so.ATTRIBUTE&&e.type!==so.BOOLEAN_ATTRIBUTE)throw Error("The `live` directive is not allowed on child or event bindings");if(!Vu(e))throw Error("`live` bindings can only contain a single expression")}render(e){return e}update(e,[t]){if(t===Et||t===Ze)return t;let o=e.element,n=e.name;if(e.type===so.PROPERTY){if(t===o[n])return Et}else if(e.type===so.BOOLEAN_ATTRIBUTE){if(!!t===o.hasAttribute(n))return Et}else if(e.type===so.ATTRIBUTE&&o.getAttribute(n)===t+"")return Et;return ju(e),t}});/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ht=class extends bt{constructor(){super(...arguments),this.hasSlotController=new Cn(this,"hint"),this.localize=new ut(this),this.title="",this.name=null,this._value=this.getAttribute("value")??null,this.size="m",this.disabled=!1,this._checked=null,this.defaultChecked=this.hasAttribute("checked"),this.required=!1,this.hint="",this.withHint=!1}static get validators(){return[...super.validators,Ji()]}get value(){return this._value??"on"}set value(e){this._value=e}handleSizeChange(){jo(this.localName,this.size)}get checked(){return this.valueHasChanged?!!this._checked:this._checked??this.defaultChecked}set checked(e){this._checked=!!e,this.valueHasChanged=!0}handleClick(){this.hasInteracted=!0,this.checked=!this.checked,this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))})}handleKeyDown(e){let t=this.localize.dir()==="rtl";if(e.key==="ArrowLeft"){if(e.preventDefault(),this.checked===t)return;this.checked=t,this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0})),this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))})}if(e.key==="ArrowRight"){if(e.preventDefault(),this.checked===!t)return;this.checked=!t,this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0})),this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))})}}willUpdate(e){super.willUpdate(e),(e.has("value")||e.has("checked")||e.has("defaultChecked")||e.has("disabled"))&&this.handleValueOrCheckedChange()}handleValueOrCheckedChange(){if(this.didSSR&&!this.hasUpdated){this.updateComplete.then(()=>{this.handleValueOrCheckedChange()});return}this.setValue(this.checked?this.value:null,this._value),this.updateValidity()}handleStateChange(){this.hasUpdated&&(this.input.checked=this.checked),this.customStates.set("checked",this.checked),this.updateValidity()}handleDisabledChange(){this.updateValidity()}click(){this.input.click()}focus(e){this.input.focus(e)}blur(){this.input.blur()}setValue(e,t){if(!this.checked){this.internals.setFormValue(null,null);return}this.internals.setFormValue(e??"on",t)}formResetCallback(){this._checked=null,super.formResetCallback(),this.handleValueOrCheckedChange()}render(){let e=this.hasSlotController.test("hint","withHint"),t=this.hint?!0:!!e,o=this.didSSR&&!this.hasUpdated?this.checked:this.defaultChecked,n=this.didSSR&&!this.hasUpdated?null:jh(this.checked);return me`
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
          .checked=${Wt(n)}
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
    `}};ht.shadowRootOptions={...bt.shadowRootOptions,delegatesFocus:!0};ht.css=[zs,Wo,Vh];x([xe('input[type="checkbox"]')],ht.prototype,"input",2);x([C()],ht.prototype,"title",2);x([C({reflect:!0})],ht.prototype,"name",2);x([C({reflect:!0})],ht.prototype,"value",1);x([C({reflect:!0})],ht.prototype,"size",2);x([Ce("size")],ht.prototype,"handleSizeChange",1);x([C({type:Boolean})],ht.prototype,"disabled",2);x([C({type:Boolean,attribute:!1})],ht.prototype,"checked",1);x([C({type:Boolean,attribute:"checked",reflect:!0})],ht.prototype,"defaultChecked",2);x([C({type:Boolean,reflect:!0})],ht.prototype,"required",2);x([C({attribute:"hint"})],ht.prototype,"hint",2);x([C({attribute:"with-hint",type:Boolean})],ht.prototype,"withHint",2);x([Ce(["checked","defaultChecked"])],ht.prototype,"handleStateChange",1);x([Ce("disabled",{waitUntilFirstUpdate:!0})],ht.prototype,"handleDisabledChange",1);ht=x([Be("wa-switch")],ht);ht.disableWarning?.("change-in-update");/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Wh='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M213.66,101.66l-80,80a8,8,0,0,1-11.32,0l-80-80A8,8,0,0,1,53.66,90.34L128,164.69l74.34-74.35a8,8,0,0,1,11.32,11.32Z"/></svg>';var Uh='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M213.66,165.66a8,8,0,0,1-11.32,0L128,91.31,53.66,165.66a8,8,0,0,1-11.32-11.32l80-80a8,8,0,0,1,11.32,0l80,80A8,8,0,0,1,213.66,165.66Z"/></svg>';var Gh='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M165.66,202.34a8,8,0,0,1-11.32,11.32l-80-80a8,8,0,0,1,0-11.32l80-80a8,8,0,0,1,11.32,11.32L91.31,128Z"/></svg>';var Zh='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M181.66,133.66l-80,80a8,8,0,0,1-11.32-11.32L164.69,128,90.34,53.66a8,8,0,0,1,11.32-11.32l80,80A8,8,0,0,1,181.66,133.66Z"/></svg>';var Kh='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M229.66,77.66l-128,128a8,8,0,0,1-11.32,0l-56-56a8,8,0,0,1,11.32-11.32L96,188.69,218.34,66.34a8,8,0,0,1,11.32,11.32Z"/></svg>';var Xh='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z"/></svg>';var qh='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M165.66,101.66,139.31,128l26.35,26.34a8,8,0,0,1-11.32,11.32L128,139.31l-26.34,26.35a8,8,0,0,1-11.32-11.32L116.69,128,90.34,101.66a8,8,0,0,1,11.32-11.32L128,116.69l26.34-26.35a8,8,0,0,1,11.32,11.32ZM232,128A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88,88,0,1,0-88,88A88.1,88.1,0,0,0,216,128Z"/></svg>';var Yh='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M224,128a8,8,0,0,1-8,8H40a8,8,0,0,1,0-16H216A8,8,0,0,1,224,128Z"/></svg>';var Jh='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M224,128a8,8,0,0,1-8,8H136v80a8,8,0,0,1-16,0V136H40a8,8,0,0,1,0-16h80V40a8,8,0,0,1,16,0v80h80A8,8,0,0,1,224,128Z"/></svg>';var Qh='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M247.31,124.76c-.35-.79-8.82-19.58-27.65-38.41C194.57,61.26,162.88,48,128,48S61.43,61.26,36.34,86.35C17.51,105.18,9,124,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208s66.57-13.26,91.66-38.34c18.83-18.83,27.3-37.61,27.65-38.4A8,8,0,0,0,247.31,124.76ZM128,192c-30.78,0-57.67-11.19-79.93-33.25A133.47,133.47,0,0,1,25,128,133.33,133.33,0,0,1,48.07,97.25C70.33,75.19,97.22,64,128,64s57.67,11.19,79.93,33.25A133.46,133.46,0,0,1,231.05,128C223.84,141.46,192.43,192,128,192Zm0-112a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Z"/></svg>';var em='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M53.92,34.62A8,8,0,1,0,42.08,45.38L61.32,66.55C25,88.84,9.38,123.2,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208a127.11,127.11,0,0,0,52.07-10.83l22,24.21a8,8,0,1,0,11.84-10.76Zm47.33,75.84,41.67,45.85a32,32,0,0,1-41.67-45.85ZM128,192c-30.78,0-57.67-11.19-79.93-33.25A133.16,133.16,0,0,1,25,128c4.69-8.79,19.66-33.39,47.35-49.38l18,19.75a48,48,0,0,0,63.66,70l14.73,16.2A112,112,0,0,1,128,192Zm6-95.43a8,8,0,0,1,3-15.72,48.16,48.16,0,0,1,38.77,42.64,8,8,0,0,1-7.22,8.71,6.39,6.39,0,0,1-.75,0,8,8,0,0,1-8-7.26A32.09,32.09,0,0,0,134,96.57Zm113.28,34.69c-.42.94-10.55,23.37-33.36,43.8a8,8,0,1,1-10.67-11.92A132.77,132.77,0,0,0,231.05,128a133.15,133.15,0,0,0-23.12-30.77C185.67,75.19,158.78,64,128,64a118.37,118.37,0,0,0-19.36,1.57A8,8,0,1,1,106,49.79,134,134,0,0,1,128,48c34.88,0,66.57,13.26,91.66,38.35,18.83,18.83,27.3,37.62,27.65,38.41A8,8,0,0,1,247.31,131.26Z"/></svg>';var tm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M104,60A12,12,0,1,1,92,48,12,12,0,0,1,104,60Zm60,12a12,12,0,1,0-12-12A12,12,0,0,0,164,72ZM92,116a12,12,0,1,0,12,12A12,12,0,0,0,92,116Zm72,0a12,12,0,1,0,12,12A12,12,0,0,0,164,116ZM92,184a12,12,0,1,0,12,12A12,12,0,0,0,92,184Zm72,0a12,12,0,1,0,12,12A12,12,0,0,0,164,184Z"/></svg>';var om='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M140,128a12,12,0,1,1-12-12A12,12,0,0,1,140,128Zm56-12a12,12,0,1,0,12,12A12,12,0,0,0,196,116ZM60,116a12,12,0,1,0,12,12A12,12,0,0,0,60,116Z"/></svg>';var nm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M205.66,117.66a8,8,0,0,1-11.32,0L136,59.31V216a8,8,0,0,1-16,0V59.31L61.66,117.66a8,8,0,0,1-11.32-11.32l72-72a8,8,0,0,1,11.32,0l72,72A8,8,0,0,1,205.66,117.66Z"/></svg>';var sm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M205.66,149.66l-72,72a8,8,0,0,1-11.32,0l-72-72a8,8,0,0,1,11.32-11.32L120,196.69V40a8,8,0,0,1,16,0V196.69l58.34-58.35a8,8,0,0,1,11.32,11.32Z"/></svg>';var rm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M224,128a8,8,0,0,1-8,8H59.31l58.35,58.34a8,8,0,0,1-11.32,11.32l-72-72a8,8,0,0,1,0-11.32l72-72a8,8,0,0,1,11.32,11.32L59.31,120H216A8,8,0,0,1,224,128Z"/></svg>';var im='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M221.66,133.66l-72,72a8,8,0,0,1-11.32-11.32L196.69,136H40a8,8,0,0,1,0-16H196.69L138.34,61.66a8,8,0,0,1,11.32-11.32l72,72A8,8,0,0,1,221.66,133.66Z"/></svg>';var am='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M216,48H176V40a24,24,0,0,0-24-24H104A24,24,0,0,0,80,40v8H40a8,8,0,0,0,0,16h8V208a16,16,0,0,0,16,16H192a16,16,0,0,0,16-16V64h8a8,8,0,0,0,0-16ZM96,40a8,8,0,0,1,8-8h48a8,8,0,0,1,8,8v8H96Zm96,168H64V64H192ZM112,104v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Zm48,0v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Z"/></svg>';var lm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M227.31,73.37,182.63,28.68a16,16,0,0,0-22.63,0L36.69,152A15.86,15.86,0,0,0,32,163.31V208a16,16,0,0,0,16,16H92.69A15.86,15.86,0,0,0,104,219.31L227.31,96a16,16,0,0,0,0-22.63ZM92.69,208H48V163.31l88-88L180.69,120ZM192,108.68,147.31,64l24-24L216,84.68Z"/></svg>';var cm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M224,128a96,96,0,0,1-94.71,96H128A95.38,95.38,0,0,1,62.1,197.8a8,8,0,0,1,11-11.63A80,80,0,1,0,71.43,71.39a3.07,3.07,0,0,1-.26.25L44.59,96H72a8,8,0,0,1,0,16H24a8,8,0,0,1-8-8V56a8,8,0,0,1,16,0V85.8L60.25,60A96,96,0,0,1,224,128Z"/></svg>';var dm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M178.48,115.7A44,44,0,0,0,148,40H80a8,8,0,0,0-8,8V200a8,8,0,0,0,8,8h80a48,48,0,0,0,18.48-92.3ZM88,56h60a28,28,0,0,1,0,56H88Zm72,136H88V128h72a32,32,0,0,1,0,64Z"/></svg>';var pm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M200,56a8,8,0,0,1-8,8H157.77L115.1,192H144a8,8,0,0,1,0,16H64a8,8,0,0,1,0-16H98.23L140.9,64H112a8,8,0,0,1,0-16h80A8,8,0,0,1,200,56Z"/></svg>';var um='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M200,224a8,8,0,0,1-8,8H64a8,8,0,0,1,0-16H192A8,8,0,0,1,200,224Zm-72-24a64.07,64.07,0,0,0,64-64V56a8,8,0,0,0-16,0v80a48,48,0,0,1-96,0V56a8,8,0,0,0-16,0v80A64.07,64.07,0,0,0,128,200Z"/></svg>';var hm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M87.24,52.59a8,8,0,0,0-14.48,0l-64,136a8,8,0,1,0,14.48,6.81L39.9,160h80.2l16.66,35.4a8,8,0,1,0,14.48-6.81ZM47.43,144,80,74.79,112.57,144ZM200,96c-12.76,0-22.73,3.47-29.63,10.32a8,8,0,0,0,11.26,11.36c3.8-3.77,10-5.68,18.37-5.68,13.23,0,24,9,24,20v3.22A42.76,42.76,0,0,0,200,128c-22.06,0-40,16.15-40,36s17.94,36,40,36a42.73,42.73,0,0,0,24-7.25,8,8,0,0,0,16-.75V132C240,112.15,222.06,96,200,96Zm0,88c-13.23,0-24-9-24-20s10.77-20,24-20,24,9,24,20S213.23,184,200,184Z"/></svg>';var mm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M32,64a8,8,0,0,1,8-8H216a8,8,0,0,1,0,16H40A8,8,0,0,1,32,64Zm8,48H168a8,8,0,0,0,0-16H40a8,8,0,0,0,0,16Zm176,24H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm-48,40H40a8,8,0,0,0,0,16H168a8,8,0,0,0,0-16Z"/></svg>';var fm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M32,64a8,8,0,0,1,8-8H216a8,8,0,0,1,0,16H40A8,8,0,0,1,32,64ZM64,96a8,8,0,0,0,0,16H192a8,8,0,0,0,0-16Zm152,40H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm-24,40H64a8,8,0,0,0,0,16H192a8,8,0,0,0,0-16Z"/></svg>';var gm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M32,64a8,8,0,0,1,8-8H216a8,8,0,0,1,0,16H40A8,8,0,0,1,32,64ZM216,96H88a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm0,40H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm0,40H88a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Z"/></svg>';var bm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M32,64a8,8,0,0,1,8-8H216a8,8,0,0,1,0,16H40A8,8,0,0,1,32,64ZM216,96H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm0,40H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm0,40H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Z"/></svg>';/*! Phosphor Icons, MIT License, Copyright (c) 2023 Phosphor Icons. https://phosphoricons.com */var fa={"chevron-down":Wh,"chevron-up":Uh,"chevron-left":Gh,"chevron-right":Zh,check:Kh,xmark:Xh,"circle-xmark":qh,minus:Yh,plus:Jh,eye:Qh,"eye-slash":em,"grip-vertical":tm,ellipsis:om,"arrow-up":nm,"arrow-down":sm,"arrow-left":rm,"arrow-right":im,trash:am,pencil:lm,undo:cm,"text-b":dm,"text-italic":pm,"text-underline":um,"text-aa":hm,"text-align-left":mm,"text-align-center":fm,"text-align-right":gm,"text-align-justify":bm},wm=e=>`data:image/svg+xml,${encodeURIComponent(e)}`;na("system",{resolver:(e,t,o,n)=>fa[e]?wm(fa[e]):Nr.resolver(e,t,o,n),mutator:e=>e.setAttribute("fill","currentColor")});na("default",{resolver:e=>wm(fa[e]??fa.ellipsis),mutator:e=>e.setAttribute("fill","currentColor")});var vm=matchMedia("(prefers-color-scheme: dark)"),ym=()=>document.documentElement.classList.toggle("wa-dark",vm.matches);ym();vm.addEventListener("change",ym);var pc={home:'<path d="M219.31,108.68l-80-80a16,16,0,0,0-22.62,0l-80,80A15.87,15.87,0,0,0,32,120v96a8,8,0,0,0,8,8h64a8,8,0,0,0,8-8V160h32v56a8,8,0,0,0,8,8h64a8,8,0,0,0,8-8V120A15.87,15.87,0,0,0,219.31,108.68ZM208,208H160V152a8,8,0,0,0-8-8H104a8,8,0,0,0-8,8v56H48V120l80-80,80,80Z"/>',active:'<path d="M232.07,186.76a80,80,0,0,0-62.5-114.17A80,80,0,1,0,23.93,138.76l-7.27,24.71a16,16,0,0,0,19.87,19.87l24.71-7.27a80.39,80.39,0,0,0,25.18,7.35,80,80,0,0,0,108.34,40.65l24.71,7.27a16,16,0,0,0,19.87-19.86ZM62,159.5a8.28,8.28,0,0,0-2.26.32L32,168l8.17-27.76a8,8,0,0,0-.63-6,64,64,0,1,1,26.26,26.26A8,8,0,0,0,62,159.5Zm153.79,28.73L224,216l-27.76-8.17a8,8,0,0,0-6,.63,64.05,64.05,0,0,1-85.87-24.88A79.93,79.93,0,0,0,174.7,89.71a64,64,0,0,1,41.75,92.48A8,8,0,0,0,215.82,188.23Z"/>',newposts:'<path d="M197.58,129.06,146,110l-19-51.62a15.92,15.92,0,0,0-29.88,0L78,110l-51.62,19a15.92,15.92,0,0,0,0,29.88L78,178l19,51.62a15.92,15.92,0,0,0,29.88,0L146,178l51.62-19a15.92,15.92,0,0,0,0-29.88ZM137,164.22a8,8,0,0,0-4.74,4.74L112,223.85,91.78,169A8,8,0,0,0,87,164.22L32.15,144,87,123.78A8,8,0,0,0,91.78,119L112,64.15,132.22,119a8,8,0,0,0,4.74,4.74L191.85,144ZM144,40a8,8,0,0,1,8-8h16V16a8,8,0,0,1,16,0V32h16a8,8,0,0,1,0,16H184V64a8,8,0,0,1-16,0V48H152A8,8,0,0,1,144,40ZM248,88a8,8,0,0,1-8,8h-8v8a8,8,0,0,1-16,0V96h-8a8,8,0,0,1,0-16h8V72a8,8,0,0,1,16,0v8h8A8,8,0,0,1,248,88Z"/>',members:'<path d="M117.25,157.92a60,60,0,1,0-66.5,0A95.83,95.83,0,0,0,3.53,195.63a8,8,0,1,0,13.4,8.74,80,80,0,0,1,134.14,0,8,8,0,0,0,13.4-8.74A95.83,95.83,0,0,0,117.25,157.92ZM40,108a44,44,0,1,1,44,44A44.05,44.05,0,0,1,40,108Zm210.14,98.7a8,8,0,0,1-11.07-2.33A79.83,79.83,0,0,0,172,168a8,8,0,0,1,0-16,44,44,0,1,0-16.34-84.87,8,8,0,1,1-5.94-14.85,60,60,0,0,1,55.53,105.64,95.83,95.83,0,0,1,47.22,37.71A8,8,0,0,1,250.14,206.7Z"/>',statslink:'<path d="M224,200h-8V40a8,8,0,0,0-8-8H152a8,8,0,0,0-8,8V80H96a8,8,0,0,0-8,8v40H48a8,8,0,0,0-8,8v64H32a8,8,0,0,0,0,16H224a8,8,0,0,0,0-16ZM160,48h40V200H160ZM104,96h40V200H104ZM56,144H88v56H56Z"/>',help:'<path d="M140,180a12,12,0,1,1-12-12A12,12,0,0,1,140,180ZM128,72c-22.06,0-40,16.15-40,36v4a8,8,0,0,0,16,0v-4c0-11,10.77-20,24-20s24,9,24,20-10.77,20-24,20a8,8,0,0,0-8,8v8a8,8,0,0,0,16,0v-.72c18.24-3.35,32-17.9,32-35.28C168,88.15,150.06,72,128,72Zm104,56A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88,88,0,1,0-88,88A88.1,88.1,0,0,0,216,128Z"/>',searchlink:'<path d="M229.66,218.34l-50.07-50.06a88.11,88.11,0,1,0-11.31,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z"/>',account:'<path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24ZM74.08,197.5a64,64,0,0,1,107.84,0,87.83,87.83,0,0,1-107.84,0ZM96,120a32,32,0,1,1,32,32A32,32,0,0,1,96,120Zm97.76,66.41a79.66,79.66,0,0,0-36.06-28.75,48,48,0,1,0-59.4,0,79.66,79.66,0,0,0-36.06,28.75,88,88,0,1,1,131.52,0Z"/>',settings:'<path d="M128,80a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Zm109.94-52.79a8,8,0,0,0-3.89-5.4l-29.83-17-.12-33.62a8,8,0,0,0-2.83-6.08,111.91,111.91,0,0,0-36.72-20.67,8,8,0,0,0-6.46.59L128,41.85,97.88,25a8,8,0,0,0-6.47-.6A112.1,112.1,0,0,0,54.73,45.15a8,8,0,0,0-2.83,6.07l-.15,33.65-29.83,17a8,8,0,0,0-3.89,5.4,106.47,106.47,0,0,0,0,41.56,8,8,0,0,0,3.89,5.4l29.83,17,.12,33.62a8,8,0,0,0,2.83,6.08,111.91,111.91,0,0,0,36.72,20.67,8,8,0,0,0,6.46-.59L128,214.15,158.12,231a7.91,7.91,0,0,0,3.9,1,8.09,8.09,0,0,0,2.57-.42,112.1,112.1,0,0,0,36.68-20.73,8,8,0,0,0,2.83-6.07l.15-33.65,29.83-17a8,8,0,0,0,3.89-5.4A106.47,106.47,0,0,0,237.94,107.21Zm-15,34.91-28.57,16.25a8,8,0,0,0-3,3c-.58,1-1.19,2.06-1.81,3.06a7.94,7.94,0,0,0-1.22,4.21l-.15,32.25a95.89,95.89,0,0,1-25.37,14.3L134,199.13a8,8,0,0,0-3.91-1h-.19c-1.21,0-2.43,0-3.64,0a8.08,8.08,0,0,0-4.1,1l-28.84,16.1A96,96,0,0,1,67.88,201l-.11-32.2a8,8,0,0,0-1.22-4.22c-.62-1-1.23-2-1.8-3.06a8.09,8.09,0,0,0-3-3.06l-28.6-16.29a90.49,90.49,0,0,1,0-28.26L61.67,97.63a8,8,0,0,0,3-3c.58-1,1.19-2.06,1.81-3.06a7.94,7.94,0,0,0,1.22-4.21l.15-32.25a95.89,95.89,0,0,1,25.37-14.3L122,56.87a8,8,0,0,0,4.1,1c1.21,0,2.43,0,3.64,0a8.08,8.08,0,0,0,4.1-1l28.84-16.1A96,96,0,0,1,188.12,55l.11,32.2a8,8,0,0,0,1.22,4.22c.62,1,1.23,2,1.8,3.06a8.09,8.09,0,0,0,3,3.06l28.6,16.29A90.49,90.49,0,0,1,222.9,142.12Z"/>',messages:'<path d="M224,48H32a8,8,0,0,0-8,8V192a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A8,8,0,0,0,224,48ZM203.43,64,128,133.15,52.57,64ZM216,192H40V74.19l82.59,75.71a8,8,0,0,0,10.82,0L216,74.19V192Z"/>',admincp:'<path d="M80.57,117A8,8,0,0,1,91,112.57l29,11.61V96a8,8,0,0,1,16,0v28.18l29-11.61A8,8,0,1,1,171,127.43l-30.31,12.12L158.4,163.2a8,8,0,1,1-12.8,9.6L128,149.33,110.4,172.8a8,8,0,1,1-12.8-9.6l17.74-23.65L85,127.43A8,8,0,0,1,80.57,117ZM224,56v56c0,52.72-25.52,84.67-46.93,102.19-23.06,18.86-46,25.27-47,25.53a8,8,0,0,1-4.2,0c-1-.26-23.91-6.67-47-25.53C57.52,196.67,32,164.72,32,112V56A16,16,0,0,1,48,40H208A16,16,0,0,1,224,56Zm-16,0L48,56l0,56c0,37.3,13.82,67.51,41.07,89.81A128.25,128.25,0,0,0,128,223.62a129.3,129.3,0,0,0,39.41-22.2C194.34,179.16,208,149.07,208,112Z"/>',modcp:'<path d="M208,40H48A16,16,0,0,0,32,56v56c0,52.72,25.52,84.67,46.93,102.19,23.06,18.86,46,25.26,47,25.53a8,8,0,0,0,4.2,0c1-.27,23.91-6.67,47-25.53C198.48,196.67,224,164.72,224,112V56A16,16,0,0,0,208,40Zm0,72c0,37.07-13.66,67.16-40.6,89.42A129.3,129.3,0,0,1,128,223.62a128.25,128.25,0,0,1-38.92-21.81C61.82,179.51,48,149.3,48,112l0-56,160,0ZM82.34,141.66a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32l-56,56a8,8,0,0,1-11.32,0Z"/>',switcher:'<path d="M213.66,181.66l-32,32a8,8,0,0,1-11.32-11.32L188.69,184H48a8,8,0,0,1,0-16H188.69l-18.35-18.34a8,8,0,0,1,11.32-11.32l32,32A8,8,0,0,1,213.66,181.66Zm-139.32-64a8,8,0,0,0,11.32-11.32L67.31,88H208a8,8,0,0,0,0-16H67.31L85.66,53.66A8,8,0,0,0,74.34,42.34l-32,32a8,8,0,0,0,0,11.32Z"/>',logout:'<path d="M120,216a8,8,0,0,1-8,8H48a8,8,0,0,1-8-8V40a8,8,0,0,1,8-8h64a8,8,0,0,1,0,16H56V208h56A8,8,0,0,1,120,216Zm109.66-93.66-40-40a8,8,0,0,0-11.32,11.32L204.69,120H112a8,8,0,0,0,0,16h92.69l-26.35,26.34a8,8,0,0,0,11.32,11.32l40-40A8,8,0,0,0,229.66,122.34Z"/>',login:'<path d="M141.66,133.66l-40,40a8,8,0,0,1-11.32-11.32L116.69,136H24a8,8,0,0,1,0-16h92.69L90.34,93.66a8,8,0,0,1,11.32-11.32l40,40A8,8,0,0,1,141.66,133.66ZM200,32H136a8,8,0,0,0,0,16h56V208H136a8,8,0,0,0,0,16h64a8,8,0,0,0,8-8V40A8,8,0,0,0,200,32Z"/>',register:'<path d="M256,136a8,8,0,0,1-8,8H232v16a8,8,0,0,1-16,0V144H200a8,8,0,0,1,0-16h16V112a8,8,0,0,1,16,0v16h16A8,8,0,0,1,256,136Zm-57.87,58.85a8,8,0,0,1-12.26,10.3C165.75,181.19,138.09,168,108,168s-57.75,13.19-77.87,37.15a8,8,0,0,1-12.25-10.3c14.94-17.78,33.52-30.41,54.17-37.17a68,68,0,1,1,71.9,0C164.6,164.44,183.18,177.07,198.13,194.85ZM108,152a52,52,0,1,0-52-52A52.06,52.06,0,0,0,108,152Z"/>',link:'<path d="M165.66,90.34a8,8,0,0,1,0,11.32l-64,64a8,8,0,0,1-11.32-11.32l64-64A8,8,0,0,1,165.66,90.34ZM215.6,40.4a56,56,0,0,0-79.2,0L106.34,70.45a8,8,0,0,0,11.32,11.32l30.06-30a40,40,0,0,1,56.57,56.56l-30.07,30.06a8,8,0,0,0,11.31,11.32L215.6,119.6a56,56,0,0,0,0-79.2ZM138.34,174.22l-30.06,30.06a40,40,0,1,1-56.56-56.57l30.05-30.05a8,8,0,0,0-11.32-11.32L40.4,136.4a56,56,0,0,0,79.2,79.2l30.06-30.07a8,8,0,0,0-11.32-11.31Z"/>'};function uc(e,t){return!pc[t]||!/^\s*<a[\s>]/.test(e)?e:e.replace(/<a\b/,`<a data-mw-icon="${t}"`).replace(/<span (class="[^"]*\bnm-)/g,"<span data-mw-badge $1")}function xm(e){return e.replace(/ data-mw-icon="[\w-]+"/g,"").replace(/<span data-mw-badge /g,"<span ")}var m2=e=>`url("data:image/svg+xml,${`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 256 256'>${e.replace(/"/g,"'")}</svg>`.replace(/%/g,"%25").replace(/</g,"%3C").replace(/>/g,"%3E").replace(/#/g,"%23")}")`,f2={round:"999px",soft:"8px",square:"0"};function km(e){if(!e)return[];let t=e.show==="icons",o=e.size?`${e.size}px`:t?"20px":"1.15em",n=[];n.push(`[data-mw-icon] {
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
}`);for(let[s,r]of Object.entries(pc))n.push(`[data-mw-icon="${s}"] {
  --mw-ic: ${m2(r)};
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
  border-radius: ${f2[e.tile]} !important;
  text-decoration: none;
  box-sizing: border-box;
}`,`[data-mw-icon]:hover,
[data-mw-icon]:focus-visible {
  background: color-mix(in srgb, var(--color-primary) 26%, transparent) !important;
}`)}return n}function An(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function hc(e,t){let o=e.fields[t];return o?`<!-- |field_${o}| -->`:null}function Sm(e,t){let o=t.slice(4);if(!(o in e))throw new Error(`Missing renderer value {{${t}}}`);return e[o]}function Cm(e,t,o){if(o.includes("|"))return o.split("|").some(n=>Cm(e,t,n));if(o.startsWith("raw:"))return Sm(t,o).trim()!=="";if(o.startsWith("field:"))return hc(e,o.slice(6))!==null;if(o==="board.tagline")return e.board.tagline.trim()!=="";if(o==="board.name")return!0;if(o.startsWith("image:")){let n=o.slice(6);if(n!=="header"&&n!=="background")throw new Error(`Unknown image {{#if ${o}}}`);return!!e.images[n]}throw new Error(`Unknown condition {{#if ${o}}}`)}function Mn(e,t,o={}){let n=/\{\{#(if|unless) ([\w:.|-]+)\}\}((?:(?!\{\{#(?:if|unless) )[\s\S])*?)\{\{\/\1\}\}/g,s=e;for(let r="";r!==s;)r=s,s=s.replace(n,(i,l,a,c)=>Cm(t,o,a)!==(l==="if")?"":l==="if"&&a.split("|").every(d=>d.startsWith("field:"))?c.replace(/^(\s*<[a-zA-Z][\w-]*)(?=[\s>])(?![^>]*data-mw-empty)/,"$1 data-mw-empty-group"):c);if(s=s.replace(/\{\{([\w:.-]+)\}\}/g,(r,i)=>{if(i.startsWith("raw:"))return Sm(o,i);if(i==="board.name")return An(t.board.name);if(i==="board.tagline")return An(t.board.tagline);if(i.startsWith("field:")){let l=hc(t,i.slice(6));return l?`<span class="mw-fv" data-mw-empty>${l}</span>`:""}if(i.startsWith("fieldlink:")){let l=hc(t,i.slice(10));return l?`<span class="mw-link-src" data-mw-empty hidden>${l}</span>`:""}throw new Error(`Unknown placeholder {{${i}}}`)}),/\{\{[#/]?[\w:.-]/.test(s))throw new Error("Unclosed or malformed placeholder left in template");return s}function Am(e){return new Set(Object.keys(e.tokens.elements??{}))}var mc=e=>`[data-mw-el="${e}"]`;function Yr(e,t){return typeof e=="string"?Cs[e].css:e[t]}var g2={soft:"0 1px 3px rgba(0, 0, 0, 0.35)",glow:"0 0 8px color-mix(in srgb, var(--color-primary) 70%, transparent)",offset:"2px 2px 0 var(--color-primary)",lift:"0 3px 0 rgba(0, 0, 0, 0.2), 0 6px 12px rgba(0, 0, 0, 0.2)"},b2={soft:"drop-shadow(0 1px 2px rgba(0, 0, 0, 0.35))",glow:"drop-shadow(0 0 6px color-mix(in srgb, var(--color-primary) 70%, transparent))",offset:"drop-shadow(2px 2px 0 var(--color-primary))",lift:"drop-shadow(0 3px 0 rgba(0, 0, 0, 0.2)) drop-shadow(0 6px 8px rgba(0, 0, 0, 0.2))"},w2={none:["text-transform","none"],upper:["text-transform","uppercase"],lower:["text-transform","lowercase"],title:["text-transform","capitalize"],small:["font-variant","small-caps"]},$t=e=>`${Math.round(e*100)/100}px`,v2=e=>/^[\w-]+$/.test(e)?e:`'${e.replace(/'/g,"")}'`;function y2(e){let t=[];if(e.hide&&t.push("display: none"),e.font&&t.push(`font-family: ${v2(e.font)}, var(--font-body)`),e.size!==void 0&&t.push(`font-size: ${$t(e.size)}`),e.weight!==void 0&&t.push(`font-weight: ${e.weight}`),e.italic!==void 0&&t.push(`font-style: ${e.italic?"italic":"normal"}`),e.underline!==void 0&&t.push(`text-decoration-line: ${e.underline?"underline":"none"}`),e.case){let[n,s]=w2[e.case];t.push(`${n}: ${s}`),e.case==="small"&&t.push("text-transform: none")}e.spacing!==void 0&&t.push(`letter-spacing: ${$t(e.spacing)}`),e.lineHeight!==void 0&&t.push(`line-height: ${e.lineHeight}`),e.align&&t.push(`text-align: ${e.align}`),t.push(...$m("padding",e.padding,Em)),t.push(...$m("margin",e.margin,Em)),t.push(...k2(e.corners)),e.shadows&&!Mm(e.shadows)&&t.push(`box-shadow: ${Tm(e.shadows,"light")}`),e.opacity!==void 0&&t.push(`opacity: ${e.opacity}`);let o=E2(e.effects);return e.textShadow&&e.textGradient?o.unshift(b2[e.textShadow]):e.textShadow&&t.push(`text-shadow: ${g2[e.textShadow]}`),o.length&&t.push(`filter: ${o.join(" ")}`),e.effects?.backdropBlur&&t.push(`backdrop-filter: blur(${$t(e.effects.backdropBlur)})`,`-webkit-backdrop-filter: blur(${$t(e.effects.backdropBlur)})`),e.effects?.rotate&&t.push(`rotate: ${e.effects.rotate}deg`),t.push(...C2(e.box)),e.ratio&&e.ratio!=="free"&&t.push(`aspect-ratio: ${M2[e.ratio]}`,"height: auto","overflow: hidden","object-fit: cover"),e.ratio==="free"&&t.push("aspect-ratio: auto","height: auto"),e.ratio==="circle"?t.push("border-radius: 50%"):e.ratio&&!e.corners&&t.push("border-radius: 0"),e.focus&&t.push(`object-position: ${e.focus}`,`background-position: ${e.focus}`),t.push(..._2(e)),t}var Em=[["all",""],["l","-left"],["r","-right"],["t","-top"],["b","-bottom"]];function $m(e,t,o){return t?o.flatMap(([n,s])=>t[n]!==void 0?[`${e}${s}: ${$t(t[n])}`]:[]):[]}var x2=[["all","border-radius"],["tl","border-top-left-radius"],["tr","border-top-right-radius"],["br","border-bottom-right-radius"],["bl","border-bottom-left-radius"]];function k2(e){return e?x2.flatMap(([t,o])=>e[t]!==void 0?[`${o}: ${$t(e[t])}`]:[]):[]}var S2=["all","top","right","bottom","left"];function C2(e){if(!e)return[];let t=[];return e.w==="auto"?t.push("width: auto"):e.w&&"px"in e.w?t.push(`width: ${$t(e.w.px)}`,e.maxW===void 0?"max-width: 100%":`max-width: min(${$t(e.maxW)}, 100%)`):e.w&&t.push(`width: ${e.w.pct}%`),e.maxW!==void 0&&!(e.w&&e.w!=="auto"&&"px"in e.w)&&t.push(`max-width: min(${$t(e.maxW)}, 100%)`),e.h==="auto"?t.push("height: auto"):e.h&&t.push(`height: ${$t(e.h.px)}`),e.minH!==void 0&&t.push(`min-height: ${$t(e.minH)}`),t}function E2(e){if(!e)return[];let t=[];e.blur&&t.push(`blur(${$t(e.blur)})`);for(let o of["brightness","contrast","saturate","grayscale","sepia"])e[o]!==void 0&&t.push(`${o}(${e[o]}%)`);return t}var ga=e=>{let t=Math.round(e*100)/100;return t===0?"0":`${t}px`},Mm=e=>e.some(t=>typeof t.color!="string"&&t.color.light.toLowerCase()!==t.color.dark.toLowerCase());function $2(e,t,o){let n=Math.round(t*100);if(typeof e=="string")return e==="transparent"?"transparent":`color-mix(in srgb, ${Cs[e].css} ${n}%, transparent)`;let s=e[o].replace("#",""),r=s.length===3?[...s].map(c=>c+c).join(""):s.slice(0,6),[i,l,a]=[0,2,4].map(c=>parseInt(r.slice(c,c+2),16));return`rgba(${i}, ${l}, ${a}, ${Math.round(t*100)/100})`}function Tm(e,t){return e.length?e.map(o=>{let n=o.angle*Math.PI/180,s=[ga(Math.cos(n)*o.distance),ga(Math.sin(n)*o.distance),ga(o.blur)];return o.spread&&s.push(ga(o.spread)),`${o.inset?"inset ":""}${s.join(" ")} ${$2(o.color,o.strength,t)}`}).join(", "):"none"}var L2={none:"no-repeat",both:"repeat",x:"repeat-x",y:"repeat-y"},A2=e=>`url("${e.replace(/[\\"]/g,t=>`\\${t}`).replace(/[\n\r]/g,"")}")`,M2={square:"1 / 1",portrait:"3 / 4",tall:"2 / 3",landscape:"4 / 3",wide:"16 / 9",banner:"3 / 1",circle:"1 / 1"};function T2(e){let t=[];return e.ratio&&e.ratio!=="free"?t.push("width: 100%","height: 100%","max-width: none","object-fit: cover"):(e.ratio==="free"||e.box?.w!==void 0&&e.box.w!=="auto")&&t.push("width: 100%","height: auto","max-width: none"),e.ratio&&t.push("border-radius: inherit"),e.focus&&t.push(`object-position: ${e.focus}`),t}function fc(e,t,o){let n=[];e.color&&n.push(`color: ${Yr(e.color,t)}`);let s=o??as,r=e.fill?.color?Yr(e.fill.color,t):void 0,i=[];if(e.textGradient&&i.push({image:s(e.textGradient),size:"auto",clip:"text"}),e.texture)for(let[l,a]of O2(e.texture,t))i.push({image:l,size:a,clip:"padding-box"});for(let l of e.fill?.layers??[]){if(l.kind==="gradient"){i.push({image:s(l.gradient),size:"auto",clip:"padding-box"});continue}if(l.strength!==void 0&&l.strength<1){let c=`color-mix(in srgb, ${r??Cs.surface.css} ${Math.round((1-l.strength)*100)}%, transparent)`;i.push({image:`linear-gradient(${c}, ${c})`,size:"auto",clip:"padding-box"})}let a=typeof l.size=="string"?l.size:`${l.size.pct}%`;i.push({image:A2(l.url),size:a,clip:"padding-box",position:`${l.x}% ${l.y}%`,repeat:L2[l.repeat],attach:l.fixed?"fixed":"scroll"})}if(!i.length)r&&n.push(`background: ${r}`);else if(i[i.length-1].clip==="text"&&i.push({image:"linear-gradient(transparent, transparent)",size:"auto",clip:"padding-box"}),r&&n.push(`background-color: ${r}`),n.push(`background-image: ${i.map(l=>l.image).join(", ")}`),n.push(`background-size: ${i.map(l=>l.size).join(", ")}`),i.some(l=>l.position)?(n.push(`background-repeat: ${i.map(l=>l.repeat??"repeat").join(", ")}`,`background-position: ${i.map(l=>l.position??"0 0").join(", ")}`),i.some(l=>l.attach==="fixed")&&n.push(`background-attachment: ${i.map(l=>l.attach??"scroll").join(", ")}`)):n.push("background-repeat: repeat","background-position: 0 0"),e.textGradient){let l=i.map(a=>a.clip).join(", ");n.push(`-webkit-background-clip: ${l}`,`background-clip: ${l}`),n.push("-webkit-text-fill-color: transparent","color: transparent")}e.stroke&&n.push(`-webkit-text-stroke: ${$t(e.stroke.width*2)} ${Yr(e.stroke.color,t)}`,"paint-order: stroke fill");for(let l of S2){let a=e.borders?.[l];a&&n.push(`${l==="all"?"border":`border-${l}`}: ${$t(a.width)} ${a.style} ${Yr(a.color,t)}`)}return e.outline&&n.push(`outline: ${$t(e.outline.width)} ${e.outline.style} ${Yr(e.outline.color,t)}`,`outline-offset: ${$t(e.outline.offset)}`),e.shadows&&Mm(e.shadows)&&n.push(`box-shadow: ${Tm(e.shadows,t)}`),n}function O2(e,t){let o=`color-mix(in srgb, var(--color-text) ${Math.round(e.strength*100)}%, transparent)`;switch(e.kind){case"dots":return[[`radial-gradient(${o} 1px, transparent 1.6px)`,"10px 10px"]];case"lines":return[[`repeating-linear-gradient(45deg, ${o} 0 1px, transparent 1px 6px)`,"auto"]];case"stripes":return[[`repeating-linear-gradient(-45deg, ${o} 0 10px, transparent 10px 20px)`,"auto"]];case"grid":return[[`linear-gradient(${o} 1px, transparent 1px)`,"16px 16px"],[`linear-gradient(90deg, ${o} 1px, transparent 1px)`,"16px 16px"]];case"crosshatch":return[[`repeating-linear-gradient(45deg, ${o} 0 1px, transparent 1px 7px)`,"auto"],[`repeating-linear-gradient(-45deg, ${o} 0 1px, transparent 1px 7px)`,"auto"]];case"grain":{let n=t==="dark"?1:0,s=Math.round(e.strength*2*100)/100,r=`<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 ${n} 0 0 0 0 ${n} 0 0 0 0 ${n} ${s} 0 0 0 0'/></filter><rect width='100%' height='100%' filter='url(#n)'/></svg>`;return[[Om(r),"160px 160px"]]}}}var Om=e=>`url("data:image/svg+xml,${e.replace(/%/g,"%25").replace(/</g,"%3C").replace(/>/g,"%3E").replace(/#/g,"%23")}")`,R2={wave:"M0 0H40V10C35 0 25 0 20 10S5 20 0 10Z",scallop:"M0 0H40V6A10 10 0 0 1 20 6A10 10 0 0 1 0 6Z",zigzag:"M0 0H40V8L30 20L20 8L10 20L0 8Z",torn:"M0 0H40V12L37 15L33 11L29 17L25 12L21 16L17 10L13 14L9 11L5 16L0 12Z",steps:"M0 0H40V8H30V18H20V8H10V18H0Z",drip:"M0 0H40V6H35C35 6 35 17 32 17S29 6 29 6H17C17 6 17 12 15 12S13 6 13 6H0Z"};function Lm(e,t){let o=`<path d='${R2[e]}'/>`;return Om(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 20' preserveAspectRatio='none'>${t?`<g transform='matrix(1 0 0 -1 0 20)'>${o}</g>`:o}</svg>`)}function _2(e){let t=e.edge;if(!t)return[];let o=t.size,n=`${o*2}px ${o}px`,s=`${Lm(t.shape,!0)} top center / ${n} repeat-x`,r=`${Lm(t.shape,!1)} bottom center / ${n} repeat-x`,i=(d,p)=>`linear-gradient(#000 0 0) ${d} / 100% calc(100% - ${p}px) no-repeat`,l=t.side==="bottom"?[r,i("top",o-1)]:t.side==="top"?[s,i("bottom",o-1)]:[s,r,i("center",2*o-2)],a=[`-webkit-mask: ${l.join(", ")}`,`mask: ${l.join(", ")}`],c=d=>(e.padding?.[d]??e.padding?.all??6)+o;return t.side!=="top"&&a.push(`padding-bottom: ${$t(c("b"))}`),t.side!=="bottom"&&a.push(`padding-top: ${$t(c("t"))}`),a}var gc=(e,t)=>t.length?`${e} {
${t.map(o=>`  ${o} !important;`).join(`
`)}
}`:"";function Rm(e){let t=[],o=e.tokens.themes,n=o.defaultTheme,s=n==="light"?"dark":"light";for(let[r,i]of Object.entries(e.tokens.elements??{}))if(t.push(gc(mc(r),[...y2(i),...fc(i,n)])),t.push(gc(`${mc(r)} img`,T2(i))),o[s]){let l=fc(i,n).join(),a=fc(i,s);a.join()!==l&&t.push(gc(`:root[data-theme="${s}"] ${mc(r)}`,a))}return t.filter(Boolean)}function ba(e){return/^[\w-]+$/.test(e)?e:`'${e.replace(/'/g,"")}'`}function va(e){return`${Math.round(e*1e3)/10}%`}function ls(e){let t=e.tokens.backdrop?.kind;return t==="gradient"&&e.tokens.backdrop?.gradient?"gradient":t==="plain"?"plain":e.images.background?"photo":"plain"}function to(e){return(e.stops?.length?[...e.stops]:[{color:e.from,at:0},{color:e.to,at:100}]).sort((o,n)=>o.at-n.at)}function as(e,t=1){let o=r=>t>=1?r:`color-mix(in srgb, ${r} ${va(t)}, transparent)`,n=to(e).map(r=>`${o(r.color)} ${Math.round(r.at*10)/10}%`).join(", "),s=`at ${e.x??50}% ${e.y??50}%`;return e.shape==="radial"?`radial-gradient(circle ${s}, ${n})`:e.shape==="conic"?`conic-gradient(from ${e.angle}deg ${s}, ${n})`:`linear-gradient(${e.angle}deg, ${n})`}function P2(e){let t=[];for(let[o,n]of Object.entries(e)){let s=n.blur??(n.fill==="blur"||n.fill==="field"?24:0),r=s?`blur(${vt(s)}) saturate(1.1) var(--bg-filter)`:"none",i=n.fill==="image"&&n.image?`background: url("${n.image}") center / cover no-repeat;`:n.fill==="color"&&n.color?`background: ${n.color};`:n.fill==="gradient"&&n.gradient?`background: ${as(n.gradient)};`:n.fill==="group"?"background: currentColor;":"";if(o==="header"){i&&t.push(`#logo .mw-box-header {
  ${i.replace(";"," !important;")}
}`);continue}let l=`.mw-cover-${o}`;if(n.fill==="blur"){n.blur!==void 0&&t.push(`${l} .mw-cover-back img {
  filter: ${r} !important;
}`);continue}if(n.fill==="field"){t.push(`${l}.mw-cover-has .mw-cover-back img {
  display: none !important;
}`),t.push(`${l}.mw-cover-has .mw-cover-back {
  background: var(--mw-cover-img) center / cover no-repeat;
  filter: ${r};
}`),n.blur!==void 0&&t.push(`${l}:not(.mw-cover-has) .mw-cover-back img {
  filter: ${r} !important;
}`);continue}i&&(t.push(`${l} .mw-cover-back img {
  display: none !important;
}`),t.push(`${l} .mw-cover-back {
  ${i}
  filter: ${n.fill==="image"?r:"none"};
}`))}return t}function I2(e){if(e.gradient)return as(e.gradient,e.strength);let t=`color-mix(in srgb, ${e.color} ${va(e.strength)}, transparent)`;return`linear-gradient(${t}, ${t})`}function wa(e,t,o,n,s){return[...n?[`--bg-image: ${as(n)};`,"--bg-filter: none;"]:[`--bg-filter: brightness(${t.brightness}) saturate(${t.saturation});`],...s&&!n?[`--bg-image: ${I2(s.layer)}, url("${s.photo}");`]:[],`--color-bg: ${e.background};`,`--color-white: ${e.surface};`,`--color-accent: ${e.surfaceAlt};`,`--color-primary: ${e.accent};`,`--color-on-primary: ${e.onAccent};`,`--color-secondary: ${e.link};`,`--color-text: ${e.text};`,`--color-text-light: ${e.textMuted};`,`--color-link: ${e.link};`,`--color-link-hover: ${e.accent};`,`--color-border: ${e.border};`,`--color-border-dark: ${e.borderStrong??`color-mix(in srgb, ${e.border} 70%, ${e.text})`};`,`--color-card-bg: color-mix(in srgb, ${e.card??e.surfaceAlt} ${va(o.card)}, transparent);`,`--color-card-bg-alt: color-mix(in srgb, ${e.panel??e.surface} ${va(o.panel)}, transparent);`]}var z2={compact:.75,cozy:1,spacious:1.3},F2={none:0,soft:.08,strong:.25};function vt(e){return`${Math.round(e*100)/100}px`}function Pm(e){let t=e.tokens,o=t.typography,n=z2[t.shape.density],s=F2[t.shape.shadow],r=[`--font-decorative: ${ba(o.headingFont)}, serif;`,`--font-display: ${ba(o.labelFont??o.bodyFont)}, sans-serif;`,`--font-body: ${ba(o.bodyFont)}, sans-serif;`,`--font-size-base: ${vt(o.baseSizePx)};`,`--font-size-small: ${vt(o.baseSizePx/o.scaleRatio)};`,`--font-size-medium: ${vt(o.baseSizePx)};`,`--font-size-large: ${vt(o.baseSizePx*o.scaleRatio)};`,"--font-shadow-small: none;",`--spacing-xs: ${vt(4*n)};`,`--spacing-sm: ${vt(8*n)};`,`--spacing-md: ${vt(16*n)};`,`--spacing-lg: ${vt(24*n)};`,`--spacing-xl: ${vt(36*n)};`,"--avatar-userbar: 75px;","--avatar-miniprofile: 200px;","--avatar-topic: 36px;",`--width-wrapper: ${al[t.shape.pageWidth??"boxed"][0]};`,`--width-inner: ${al[t.shape.pageWidth??"boxed"][1]};`,`--radius-sm: ${vt(t.shape.radiusPx)};`,`--radius-md: ${vt(t.shape.radiusPx*1.25)};`,"--radius-lg: 999px;",`--border-width: ${vt(t.shape.borderWidthPx)};`,"--transition-speed: 0.2s;",`--color-shadow: rgba(0, 0, 0, ${s});`,`--shadow-small: 0 2px 8px rgba(0, 0, 0, ${s});`,`--shadow-medium: -1px 3px 8px rgba(0, 0, 0, ${s*2});`,`--shadow-large: 5px 6px 8px rgba(0, 0, 0, ${s*2});`,`--bg-image: ${e.images.background&&ls(e)==="photo"?`url("${e.images.background}")`:"none"};`,`--header-image: ${e.images.header?`url("${e.images.header}")`:"none"};`],i=t.themes,l=i[i.defaultTheme],a=[],c=[],d=t.backgroundDim,p=g=>ls(e)==="gradient"?t.backdrop.gradient[g]:void 0,u=g=>{let v=t.backdrop?.overlay?.[g];return v&&e.images.background&&ls(e)==="photo"&&v.strength>0?{photo:e.images.background,layer:v}:void 0};a.push(`:root {
  ${[...r,...wa(l,d[i.defaultTheme],t.panelOpacity[i.defaultTheme],p(i.defaultTheme),u(i.defaultTheme))].join(`
  `)}
}`);for(let g of["light","dark"]){let v=i[g];v&&a.push(`:root[data-theme="${g}"] {
  ${wa(v,d[g],t.panelOpacity[g],p(g),u(g)).join(`
  `)}
}`)}if((i.extra??[]).forEach((g,v)=>{a.push(`:root[data-mw-theme="x${v+1}"] {
  ${wa(g.colors,d[g.base],t.panelOpacity[g.base],p(g.base),u(g.base)).join(`
  `)}
}`)}),i.light&&i.dark)for(let g of["light","dark"]){let v=i[g];a.push(`@media (prefers-color-scheme: ${g}) {
  :root:has(#redirect-screen) {
    ${wa(v,d[g],t.panelOpacity[g],p(g),u(g)).join(`
    `)}
  }
}`)}let h=g=>Object.entries(t.groupColors).map(([v,y])=>`--group-${v}: ${typeof y=="string"?y:y[g]};`);if(Object.keys(t.groupColors).length){a.push(`:root {
  ${h(i.defaultTheme).join(`
  `)}
}`);for(let g of["light","dark"])i[g]&&a.push(`:root[data-theme="${g}"] {
  ${h(g).join(`
  `)}
}`)}for(let g of Object.keys(t.groupColors)){let v=`.group-${g}`;a.push(`${v},
${v} a:link,
${v} a:visited,
${v} a:hover,
${v} a:focus,
${v} a:active {
  color: var(--group-${g});
}`)}a.push(...P2(t.covers??{})),a.push(...km(t.menuIcons)),c.push(...Rm(e));let f={topLeft:"top-left",topRight:"top-right",bottomRight:"bottom-right",bottomLeft:"bottom-left"};for(let[g,v]of Object.entries(t.shape.corners??{})){let y=mi.filter(k=>v[k]!==void 0);if(!y.length)continue;let b=y.map(k=>`  border-${f[k]}-radius: ${vt(v[k])} !important;`).join(`
`),w=g==="header"||g==="navigation"?"":`
  overflow: clip;`;a.push(`.mw-box-${g} {
${b}${w}
}`)}for(let[g,v]of Object.entries(t.avatars??{})){let y=B2(v);y.length&&a.push(`.mw-av-${g} img:not([aria-hidden="true"] img) {
${y.map(b=>`  ${b} !important;`).join(`
`)}
}`)}for(let[g,v]of Object.entries(t.typography.spotFonts??{})){let y=Md[g];y&&a.push(`${y} {
  font-family: ${ba(v)}, var(--font-body) !important;
}`)}a.push(...c);let m=t.typography.copyrightSize;return m&&m!=="jcink"&&a.push(`.copyright {
  font-size: ${Fd[m]}px;
  line-height: 1.4;
}`),t.extras.fontSizeToggle&&(_m.forEach((g,v)=>{a.push(`:root[data-mw-size="${v+1}"] {
  font-size: ${g*100}%;
  --font-size-base: ${vt(o.baseSizePx*g)};
  --font-size-small: ${vt(o.baseSizePx/o.scaleRatio*g)};
  --font-size-medium: ${vt(o.baseSizePx*g)};
  --font-size-large: ${vt(o.baseSizePx*o.scaleRatio*g)};
}`)}),a.push(`@media (max-width: 768px), (max-device-width: 768px) {
  :root[data-mw-size] {
    font-size: 100%;
  }
${_m.map((g,v)=>`  :root[data-mw-size="${v+1}"] body {
    font-size: ${vt(14*g)};
  }`).join(`
`)}
}`),a.push(`.mw-size-btn:not(:last-child) {
  margin-inline-end: 6px;
}`)),a.join(`

`)+`
`}var _m=[1.125,1.25];function Im(e){let t=e.tokens.typography;return`https://fonts.googleapis.com/css2?${[...new Set([t.headingFont,t.bodyFont,t.labelFont,...Object.values(t.spotFonts??{}),...Object.values(e.tokens.elements??{}).map(s=>s.font)].filter(s=>!!s))].map(s=>`family=${encodeURIComponent(s).replace(/%20/g,"+")}`).join("&")}&display=swap`}var N2={border:"--color-border-dark",accent:"--color-accent",link:"--color-link",text:"--color-text"};function B2(e){let t=[],o=`var(${N2[e.frameColor??"border"]})`;return e.shape==="square"&&t.push("border-radius: 0"),e.shape==="rounded"&&t.push("border-radius: 14px"),e.shape==="arch"&&t.push("border-radius: 999px 999px 0 0"),e.shape==="circle"&&t.push("border-radius: 50%","aspect-ratio: 1 / 1","height: auto","object-fit: cover"),(e.shape==="arch"||e.focus)&&t.push("object-fit: cover"),e.focus&&t.push(`object-position: center ${e.focus}`),e.frame==="none"&&t.push("border: 0","outline: 0"),e.frame==="thin"&&t.push(`border: 2px solid ${o}`,"outline: 0"),e.frame==="thick"&&t.push(`border: 5px solid ${o}`,"outline: 0"),e.frame==="double"&&t.push(`border: 6px double ${o}`,"outline: 0"),e.frame==="floating"&&t.push("border: 0",`outline: 2px solid ${o}`,"outline-offset: 4px"),e.frameColor&&!e.frame&&t.push(`border-color: ${o}`,`outline-color: ${o}`),e.frame&&e.frame!=="none"&&t.push("box-sizing: border-box"),[...new Set(t)]}var D2=new Set(["area","base","br","col","embed","hr","img","input","link","meta","param","source","track","wbr"]),bc=new Set(["script","style","textarea","title"]),H2=new Set(["script","style","textarea","title","br","wbr","html","head","body","meta","link","base","template","noscript","option","source","track","param"]),V2=e=>/\bid=["']pid_/.test(e)||/^<a\s+name=['"]entry/.test(e);function cs(e,t,o){let n=e.indexOf(o,t);return n<0?e.length:n+o.length}function j2(e,t){let o=t+1;for(;o<e.length;){let n=e[o];if(e.startsWith("<!--",o))o=cs(e,o+4,"-->");else if(e.startsWith("{{",o))o=cs(e,o+2,"}}");else if(n==='"'||n==="'"){let s=o+1;for(;s<e.length&&e[s]!==n;)s=e.startsWith("<!--",s)?cs(e,s+4,"-->"):s+1;o=s+1}else{if(n===">")return o;o++}}return e.length-1}function W2(e,t){let o=[],n=new Map,s=[],r=[0],i=[],l="",a=d=>{l&&(o.push({k:"text",s:l}),s.push(i.map(p=>p.tok)),l=""),s.push(i.map(p=>p.tok)),o.push(d)},c=0;for(;c<e.length;){if(e.startsWith("<!--",c)){let $=cs(e,c+4,"-->");l+=e.slice(c,$),c=$;continue}if(e.startsWith("<%",c)){let $=cs(e,c+2,"%>");a({k:"raw",s:e.slice(c,$)}),c=$;continue}if(e.startsWith("{{",c)){let $=cs(e,c+2,"}}"),N=e.slice(c,$),P=/^\{\{slot:([\w-]+)\}\}$/.exec(N),G=/^\{\{#(if|unless) /.exec(N),K=/^\{\{\/(if|unless)\}\}$/.exec(N);P?a({k:"slot",name:P[1]}):G?a({k:"ifo",s:N,kind:G[1]}):K?a({k:"ifc",s:N,kind:K[1]}):l+=N,c=$;continue}if(e[c]!=="<"){l+=e[c],c++;continue}let d=/^<\/([a-zA-Z][\w:-]*)\s*>/.exec(e.slice(c,c+80));if(d){let $=d[1].toLowerCase(),N=i.map(P=>P.tag).lastIndexOf($);N>=0?(a({k:"close",s:d[0],tag:$}),n.set(i[N].tok,o.length-1),i.length=N,r.length=N+1):l+=d[0],c+=d[0].length;continue}let p=/^<([a-zA-Z][\w:-]*)/.exec(e.slice(c,c+80));if(!p){l+=e[c],c++;continue}let u=p[1].toLowerCase(),h=j2(e,c),f=e.slice(c,h+1),m=D2.has(u)||/\/\s*>$/.test(f),g=i[i.length-1],v=i.length,y=r[v];r[v]=y+1;let b=g?`${g.path}.${y}`:String(y),w=(g?.locked??!1)||V2(f),k=!w&&!H2.has(u)&&!u.startsWith("mw-")&&!(g&&g.tag==="svg")?`${t}@${b}`:null;if(c=h+1,bc.has(u)||u==="svg"){let $=u==="svg"?"</svg>":`</${u}`,N=e.indexOf($,c),P=N<0?e.length:N,G=N<0?e.length:u==="svg"?N+6:cs(e,N,">");a({k:"open",s:f,tag:u,self:!1,inner:e.slice(c,P),close:e.slice(P,G),addr:k,jcink:w}),bc.has(u)&&(r.length=v+1),c=G;continue}a({k:"open",s:f,tag:u,self:m,addr:k,jcink:w}),m||(i.push({tag:u,path:b,locked:w,tok:o.length-1}),r.length=v+2,r[v+1]=0)}return a({k:"text",s:""}),{toks:o,closes:n,elStack:s}}var U2=(e,t)=>e.length===t.length&&e.every((o,n)=>o===t[n]);function G2(e){return e.replace(/<!--(?!\s*\|)[\s\S]*?-->/g,"").trim()!==""}function zm(e){return e.some(t=>t.t==="text"&&G2(t.raw)||t.t==="if"&&zm(t.kids))}function pn(e,t){let{toks:o,closes:n,elStack:s}=W2(e,t),r=new Set,i=new Set,l=[];o.forEach((h,f)=>{if(h.k==="ifo")l.push({tok:f,kind:h.kind});else if(h.k==="ifc"){let m=l.map(b=>b.kind).lastIndexOf(h.kind);if(m<0)return;let g=l[m].tok;l.length=m;let v=s[g],y=s[f];if(U2(v,y))r.add(g),r.add(f);else for(let b of[...v.filter(w=>!y.includes(w)),...y.filter(w=>!v.includes(w))])i.add(b)}});let a=[],c=[],d=()=>c.length?c[c.length-1].node.kids:a,p=h=>{if(!h)return;let f=d(),m=f[f.length-1];m?.t==="text"?m.raw+=h:f.push({t:"text",raw:h})},u=[];o.forEach((h,f)=>{switch(h.k){case"text":p(h.s);break;case"raw":d().push({t:"raw",raw:h.s});break;case"slot":d().push({t:"slot",name:h.name});break;case"ifo":if(!r.has(f))p(h.s);else{let m={t:"if",open:h.s,close:"",kids:[]};d().push(m),c.push({node:m,tok:f})}break;case"ifc":if(!r.has(f))p(h.s);else{for(;c.length&&c[c.length-1].node.t!=="if";)c.pop();let m=c.pop();m.node.close=h.s}break;case"open":{let m={t:"el",tag:h.tag,open:h.s,close:"",kids:[],addr:h.addr,locked:h.jcink?"jcink":null};d().push(m),u.push({node:m,tok:f}),h.inner!==void 0?(h.inner&&m.kids.push({t:"raw",raw:h.inner}),m.close=h.close??"",bc.has(h.tag)&&!m.locked&&(m.locked="script")):h.self||c.push({node:m,tok:f});break}case"close":{let m=c.pop();for(;m&&!(m.node.t==="el"&&n.get(m.tok)===f);)m=c.pop();m&&(m.node.close=h.s);break}}});for(let{node:h,tok:f}of u)h.locked||(i.has(f)?h.locked="if-span":zm(h.kids)&&(h.locked="text-box"));return a}function Gt(e){let t="";for(let o of e)o.t==="text"||o.t==="raw"?t+=o.raw:o.t==="slot"?t+=`{{slot:${o.name}}}`:t+=o.open+Gt(o.kids)+o.close;return t}function Qr(e,t,o,n={},s){let r=pn(e,t),i=r.findIndex(u=>u.t==="el"&&(!s||(ei(u.open)??"").split(/\s+/).includes(s)));if(i<0)throw new Error(`${t}: the wrapper has no outer element`);let l=r[i],a=new Map,c=[];for(let[u,h]of Object.entries(n)){for(;;){let f=wc(l.kids,h.class,[]);if(!f||(h.after?c.push(Gt([f.el])):a.set(u,{html:Gt([f.el]),open:f.el.open,chain:f.chain}),!h.after))break}if(!h.after&&!a.has(u))throw new Error(`${t}: no element of class ${h.class} for "${u}"`)}let d=new Map;ya(l.kids,[],d);let p=[];Dm(l.kids,p),p.push(...c);for(let u=0;u<4;u++)for(let h of o){let f=d.get(h.slot);if(!f||d.has(h.holds))continue;let m=new Map;ya(pn(h.html,`${t} block`),[],m);let g=m.get(h.holds);g&&d.set(h.holds,[...f,...g])}return{open:l.open,close:l.close,before:Gt(r.slice(0,i)),after:Gt(r.slice(i+1)),chains:d,kept:p,openers:a,kids:l.kids}}function Jr(e,t){for(let o of e)if(o.t==="el"){if((ei(o.open)??"").split(/\s+/).includes(t))return o;let n=Jr(o.kids,t);if(n)return n}else if(o.t==="if"){let n=Jr(o.kids,t);if(n)return n}return null}function wc(e,t,o){for(let n=0;n<e.length;n++){let s=e[n];if(s.t==="el"){if((ei(s.open)??"").split(/\s+/).includes(t))return e.splice(n,1),{el:s,chain:o};let r=wc(s.kids,t,[...o,s]);if(r)return r}else if(s.t==="if"){let r=wc(s.kids,t,o);if(r)return r}}return null}var Bm=e=>e.some(t=>t.t==="slot"||(t.t==="el"||t.t==="if")&&Bm(t.kids));function Dm(e,t){for(let o of e)o.t==="el"&&(Bm(o.kids)?Dm(o.kids,t):/<%\s*[A-Z]|\{\{raw:core-/.test(Gt(o.kids))?t.push(Gt([o])):/\sname=(["'])entry/.test(o.open)&&t.push(Gt([o])))}function ya(e,t,o){for(let n of e)n.t==="slot"?o.set(n.name,t):n.t==="el"?ya(n.kids,[...t,n],o):n.t==="if"&&ya(n.kids,t,o)}var ei=e=>/\sclass=(["'])([\s\S]*?)\1/.exec(e)?.[2]?.trim()||void 0,Z2=new Set(["a","span","strong","em","b","i","small","label"]),K2=/(?:^|\s)(?:m|g|acp|mcp)-(?:<!-- \|\w+\| -->|\d+)(?=\s|$)/g,X2=e=>e?.replace(K2," ").replace(/\s+/g," ").trim()||void 0;function Fm(e,t){let o=t;for(let n=e.length-1;n>=0;n--){let s=X2(ei(e[n].open));if(!s)continue;let r=Z2.has(e[n].tag)?"span":"div";o=`<${r} class="${s}" style="display:contents">${o}</${r}>`}return o}function Nm(e,t,o){let n=/<([a-zA-Z][\w-]*)((?:\s+[^>]*?)?)(\/?)>/.exec(e);if(!n)return e;let s=/\sstyle="([^"]*)"/.exec(n[2]),r=s?n[2].replace(s[0],""):n[2],i=s?`${o};${s[1]}`:o;return e.slice(0,n.index)+`<${n[1]} ${t} style="${i}"${r}${n[3]}>`+e.slice(n.index+n[0].length)}var q2=["welcome"],Y2=24,J2=e=>Math.max(1,Math.min(lp,Math.floor(e*gn/Y2)));function Q2(e){let t=Ro(e),o=new Map,n=new Map;for(let r of e.pieces)ye(r)&&!r.hidden&&n.set(r.id,bn(e,r.id));let s=1;for(let r of t){if(o.has(r))continue;let i=n.get(r)?.filter(l=>t.includes(l))??[];if(i.length){o.set(r,{row:s,span:i.length});continue}o.set(r,{row:s,span:1}),s++}return o}function Hm(e,t,o,n){let s=e.open.replace(/^<([a-zA-Z][\w-]*)/,i=>`${i} data-mw-canvas-root`),r=e.kept.length?`
${e.kept.join(`
`)}`:"";return`${e.before}${s}
${Vm(t,o,n)}${r}
${e.close}${e.after}`}function Vm(e,t,o,n={}){let s=e.pieces.filter(h=>!h.hidden),r=Q2(e),i=_p(s).map(h=>{let{html:f,chain:m}=t(h),g=h.frame,v=[`grid-area: ${g.y+1} / ${g.x+1} / span ${g.h} / span ${g.w}`,`z-index: ${Dt(h)}`];h.ratio&&v.push(`aspect-ratio: ${h.ratio}`);let y=r.get(h.id);y&&v.push(`--mw-pr: ${y.row}`,`--mw-ps: ${y.span}`);let b=Hn(h.phone?{hide:h.phone.hide}:void 0),w=typeof h.entry=="string"?h.entry:h.entry.kind,k=q2.includes(w)?J2(g.h):0,$=k?["display: -webkit-box","-webkit-box-orient: vertical",`-webkit-line-clamp: ${k}`,"overflow: hidden","overflow-wrap: anywhere"]:[];h.who||v.push(...$);let N=["data-mw-cp",ye(h)?"data-mw-panel":"",Tp.includes(w)?"data-mw-words":"",zo(h)?"data-mw-live":"",k?`data-mw-room="${k}"`:"",b.attrs,o?`data-mw-piece="${o}/${h.id}" data-mw-kind="${w}"`:""].filter(Boolean).join(" ");if(h.who){let P=h.who==="member"?"m-<!-- |g_id| -->":"g-<!-- |g_id| -->",G=h.who==="guest"?"display: none; ":"",K=$.length?Nm(f,"",$.join("; ")):f;return Fm(m,`<div class="mw-cv-who ${P}" ${N} style="${G}${v.join("; ")}">${K}</div>`)}return Fm(m,Nm(f,N,v.join("; ")))}),l=e.pieces.some(h=>h.who&&!h.hidden),a=l?`--mw-rows: ${xr(e,"member")}; --mw-rows-g: ${xr(e,"guest")}`:`--mw-rows: ${xr(e)}`,c=e.cols?`; --mw-cols: ${e.cols}`:"",d=n.rows?`; grid-template-rows: ${n.rows}`:"",p=n.extra?`; ${n.extra}`:"";return`${`<div class="mw-canvas${n.cls?` ${n.cls}`:""}"${l?' data-mw-g="<!-- |g_id| -->"':""}${o?` data-mw-canvas="${o}"`:""} style="${a}${c}${d}${p}">`}
${i.join(`
`)}
</div>`}function eb(e,t,o,n,s=!1){return Vm(e,o,n?`${n}/${t}`:void 0,{rows:Np(e,xr(e),gn),cls:`mw-zone mw-zone-${t}`,...s?{extra:`--mw-share: ${tt(e)}`}:{}})}function jm(e,t,o,n,s={}){let r=u=>{let h=t[u],f=oo.includes(u),m=eb(h,u,o,n,f&&!s[u]),g=s[u];if(!g)return m;let v=g.open.replace(/^<([a-zA-Z][\w-]*)/,b=>`${b} data-mw-zone-box${f?` style="--mw-share: ${tt(h)}"`:""}`),y=g.kids.filter(b=>b.t==="el"&&/(^|\s)mw-orn(\s|$)/.test(ei(b.open)??""));return`${v}
${m}
${y.length?`${Gt(y)}
`:""}${g.close||`</${g.tag}>`}`},i=u=>!!t[u],l=[],a=e.kids.filter(u=>u.t==="el"&&/\sdata-mw-frame(\s|>|=)/.test(u.open));a.length&&l.push(Gt(a)),e.kept.length&&l.push(e.kept.join(`
`)),i("top")&&l.push(r("top"));let c=oo.filter(i),d=/\sdata-mw-frame-scope(\s|>|=)/.test(e.open)?" mw-frame-body":"";c.length&&l.push(`<div class="mw-card-body${d}">
${c.map(r).join(`
`)}
</div>`),i("bottom")&&l.push(r("bottom")),i("mini")&&l.push(r("mini"));let p=e.open.replace(/^<([a-zA-Z][\w-]*)/,u=>`${u} data-mw-card`);return`${e.before}${p}
${l.join(`
`)}
${e.close}${e.after}`}var Wm=`/* Canvases: every piece at its own place and size (docs/editor-plan-canvas.md). */
[data-mw-canvas-root] {
  display: block !important;
}

.mw-canvas {
  display: grid;
  grid-template-columns: repeat(var(--mw-cols, ${Nt}), minmax(0, 1fr));
  grid-auto-rows: ${gn}px;
  min-height: calc(var(--mw-rows) * ${gn}px);
  max-width: ${gr}px;
  margin-inline: auto;
  position: relative;
  isolation: isolate;
}

.mw-canvas[data-mw-g='2'] {
  min-height: calc(var(--mw-rows-g) * ${gn}px);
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
`;function Um(e){return!!e.layout?.canvases&&Object.keys(e.layout.canvases).length>0}var Gm=`/* Mini profile on a toggle: the button and the closed state. */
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
`,Zm=e=>e.includes("mw-postrow-miniprofile-collapsible")||e.includes("mw-postrow-miniprofile-toggle");var Km=e=>e.tokens.toggle?.look==="switch",Xm=`/* The plain switch look: a track with a knob that slides right while the dark theme is on. */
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
`;var tb=`/* Tabbed categories: one category at a time, picked from a row of tabs. */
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
`,ob=`/* Folding categories: a button beside each category title opens and shuts its forums. */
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
`,qm=e=>[...e.includes("mw-index-categories-tabs")?[tb]:[],...e.includes("mw-index-categories-fold")?[ob]:[]];var xa=["none","botanical","celestial","deco","minimal"];function nb(e){let t=e+1831565813>>>0;return()=>{t=t+1831565813>>>0;let o=t;return o=Math.imul(o^o>>>15,o|1),o^=o+Math.imul(o^o>>>7,o|61),((o^o>>>14)>>>0)/4294967296}}var Pe=e=>Number(e.toFixed(2));function ao(e,t,o){return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${e} ${t}" fill="none" stroke="#000" stroke-linecap="round" stroke-linejoin="round">${o}</svg>`}function Mt(e,t,o,n,s){let r=o*Math.PI/180,i=e+Math.cos(r)*n,l=t+Math.sin(r)*n,a=n*.38,c=-Math.sin(r)*a,d=Math.cos(r)*a,p=(e+i)/2,u=(t+l)/2;if(!s)return`<path fill="#000" stroke="none" d="M${Pe(e)} ${Pe(t)} Q${Pe(p+c)} ${Pe(u+d)} ${Pe(i)} ${Pe(l)} Q${Pe(p-c)} ${Pe(u-d)} ${Pe(e)} ${Pe(t)}Z"/>`;let h=-Math.sin(r)*.45,f=Math.cos(r)*.45,m=(g,v,y)=>`M${Pe(e+g)} ${Pe(t+v)} Q${Pe(p+c*y+g)} ${Pe(u+d*y+v)} ${Pe(i)} ${Pe(l)} L${Pe(e+g)} ${Pe(t+v)}Z`;return`<path fill="#000" stroke="none" d="${m(h,f,1)} ${m(-h,-f,-1)}"/>`}function vc(e,t,o){return`M${Pe(e-o)} ${Pe(t)} a${o} ${o} 0 1 0 ${Pe(o*2)} 0 a${o} ${o} 0 1 0 ${Pe(-o*2)} 0Z`}function Gs(e,t,o,n,s,r=0,i=-90){let l=[];for(let c=0;c<o*2;c++){let d=c%2===0?n:s,p=(i+c*180/o)*Math.PI/180;l.push(`${Pe(e+Math.cos(p)*d)} ${Pe(t+Math.sin(p)*d)}`)}let a=`M${l.join(" L")}Z`;return r>0?`<path fill="#000" fill-rule="evenodd" stroke="none" d="${a} ${vc(e,t,r)}"/>`:`<path fill="#000" stroke="none" d="${a}"/>`}function sb(e,t){let o=t>.6,n=1+Math.round(t*3),s=e()<.5,r=e()<.5?1:3,i='<path stroke-width="1.4" d="M12 22 Q12 14 12 4"/>';r===1?i+=Mt(12,16,-60,9,o)+Mt(12,12,-120,9,o):i+=Mt(12,18,-35,8,o)+Mt(12,14,-145,8,o)+Mt(12,10,-90,7,o),s&&t>.3&&(i+='<circle fill="#000" stroke="none" cx="17" cy="6" r="1.6"/>');let l='<path stroke-width="1.2" d="M8 12 Q50 6 100 12 T192 12"/>';for(let d=1;d<=n;d++){let p=d*(70/(n+1));l+=Mt(100-p-10,10,-150-e()*20,8,o),l+=Mt(100+p+10,10,-30+e()*20,8,o)}let a=Math.floor(e()*3);if(a===0)l+=Mt(100,12,-90,10,o)+Mt(100,12,-45,9,o)+Mt(100,12,-135,9,o),s&&(l+='<circle fill="#000" stroke="none" cx="100" cy="17" r="2"/>');else if(a===1)l+=Mt(100,16,-60,12,o)+Mt(100,16,-120,12,o),l+='<circle fill="#000" stroke="none" cx="100" cy="16" r="2.2"/>';else{for(let d=0;d<5;d++)l+=Mt(100,12,-90+d*72,8,!1);l+=`<path fill="#000" fill-rule="evenodd" stroke="none" d="${vc(100,12,3)} ${vc(100,12,1.4)}"/>`}let c='<path stroke-width="1.4" d="M4 44 Q4 4 44 4"/>';return c+=Mt(6,30,-20,9,o)+Mt(18,8,70,9,o),t>.4&&(c+=Mt(9,18,-45,8,o)+Mt(30,6,30,8,o)),{divider:ao(200,24,l),mark:ao(24,24,i),corner:ao(48,48,c)}}function rb(e,t){let o=[4,5,6,8][Math.floor(e()*4)],n=e()<.4,s=n?'<path fill="#000" stroke="none" d="M15 3 A9 9 0 1 0 21 17 A7 7 0 1 1 15 3Z"/>'+Gs(19,6,4,2.6,.9):Gs(12,12,o,10,o>5?4.5:4,t>.6?1.6:0),r=2+Math.round(t*4),i='<path stroke-width="0.9" d="M6 12 H82 M118 12 H194"/>';for(let c=0;c<r;c++){let d=14+c*(62/r);i+=Gs(d,12+(e()-.5)*6,4,1.8+e()*1.4,.7),i+=Gs(200-d,12+(e()-.5)*6,4,1.8+e()*1.4,.7)}i+=n?'<path fill="#000" stroke="none" d="M103 3 A9 9 0 1 0 109 17 A7 7 0 1 1 103 3Z"/>':Gs(100,12,o,10,o>5?4.5:4);let l='<path stroke-width="0.9" d="M4 40 Q6 6 40 4"/>',a=2+Math.round(t*3);for(let c=0;c<=a;c++){let d=c/a,p=(1-d)*(1-d)*4+2*(1-d)*d*6+d*d*40,u=(1-d)*(1-d)*40+2*(1-d)*d*6+d*d*4;l+=Gs(p,u,4,c%2?2:3.2,.9)}return{divider:ao(200,24,i),mark:ao(24,24,s),corner:ao(48,48,l)}}function ib(e,t){let o=3+Math.round(t*4),n=e()<.6,s=(d,p,u)=>{let f="";for(let m=0;m<o;m++){let g=Math.PI-m*Math.PI/o-(m===0?0:.035),v=Math.PI-(m+1)*Math.PI/o+(m===o-1?0:.07/2);f+=`M${Pe(d)} ${Pe(p)} L${Pe(d+Math.cos(g)*u)} ${Pe(p-Math.sin(g)*u)} A${u} ${u} 0 0 1 ${Pe(d+Math.cos(v)*u)} ${Pe(p-Math.sin(v)*u)}Z `}return`<path fill="#000" stroke="none" d="${f.trim()}"/>`},r=(d,p,u)=>`<path fill="#000" fill-rule="evenodd" stroke="none" d="M${d} ${p-u} L${d+u} ${p} L${d} ${p+u} L${d-u} ${p}Z M${d} ${p-u/2} L${d+u/2} ${p} L${d} ${p+u/2} L${d-u/2} ${p}Z M${d} ${p-u/5} L${d+u/5} ${p} L${d} ${p+u/5} L${d-u/5} ${p}Z"/>`,i=n?s(12,20,10):r(12,12,10),l='<path stroke-width="1" d="M6 10 H74 L80 7 H88 M6 14 H74 L80 17 H88 M194 10 H126 L120 7 H112 M194 14 H126 L120 17 H112"/>';l+=n?s(100,18,10):r(100,12,10),t>.5&&(l+='<polygon fill="#000" stroke="none" points="40,12 43,9 46,12 43,15"/><polygon fill="#000" stroke="none" points="154,12 157,9 160,12 157,15"/>');let a=2+Math.round(t*2),c="";for(let d=0;d<a;d++){let p=4+d*6;c+=`<path stroke-width="1.2" d="M${p} 44 V${p} H44"/>`}return t>.5&&(c+=`<polygon fill="#000" stroke="none" points="${4+a*6},${4+a*6} ${7+a*6},${1+a*6} ${10+a*6},${4+a*6} ${7+a*6},${7+a*6}"/>`),{divider:ao(200,24,l),mark:ao(24,24,i),corner:ao(48,48,c)}}function ab(e,t){let o=["dot","diamond","bracket"][Math.floor(e()*3)],n=(l,a,c)=>o==="dot"?`<circle fill="#000" stroke="none" cx="${l}" cy="${a}" r="${c}"/>`:o==="diamond"?`<polygon fill="#000" stroke="none" points="${l},${a-c*1.4} ${l+c*1.4},${a} ${l},${a+c*1.4} ${l-c*1.4},${a}"/>`:`<path stroke-width="1.5" d="M${l-c} ${a-c*2} H${l-c*2} V${a+c*2} H${l-c} M${l+c} ${a-c*2} H${l+c*2} V${a+c*2} H${l+c}"/>`,s=n(12,12,4),r='<path stroke-width="1" d="M8 12 H88 M112 12 H192"/>'+n(100,12,4);t>.4&&(r+=n(8,12,1.6)+n(192,12,1.6)),t>.7&&(r+=n(94,12,1)+n(106,12,1));let i='<path stroke-width="1.2" d="M4 30 V4 H30"/>';return t>.5&&(i+='<path stroke-width="1" d="M10 22 V10 H22"/>'),{divider:ao(200,24,r),mark:ao(24,24,s),corner:ao(48,48,i)}}function yc(e){let t=e.family;if(!xa.includes(t))throw new Error(`Unknown ornament family "${e.family}"`);if(t==="none"||e.amount<=0&&!e.places)return null;let o=nb(e.seed),n=Math.min(1,Math.max(0,e.ornate??.5)),s=t==="botanical"?sb(o,n):t==="celestial"?rb(o,n):t==="deco"?ib(o,n):ab(o,n);return{...s,corner:lb(s.corner)}}function lb(e){return e.replace(/stroke-width="([\d.]+)"/g,(t,o)=>`stroke-width="${Pe(Number(o)*1.9)}"`)}var cb=["forums","posts","profile","topics","members","stats"];function Zs(e){let t={header:!1,headings:!1,posts:!1,marks:!1,corners:[]};if(e.family==="none")return t;if(e.places)return e.places;if(e.amount<=0)return t;let o=db(e.amount);return{header:!0,headings:!0,posts:!0,marks:o!=="light",corners:o==="heavy"?[...cb]:[]}}function Qm(e){let t=[];for(let o of["header","headings","posts","marks"])e[o]&&t.push(`mw-orn-${o}`);return e.corners.length&&t.push("mw-orn-corners",...e.corners.map(o=>`mw-orn-corners-${o}`)),t}function db(e){return e<=0?"none":e<.4?"light":e<.75?"medium":"heavy"}var pb=/^<svg xmlns="http:\/\/www\.w3\.org\/2000\/svg"[^>]*>(?:<(?:path|circle|polygon|line|rect)\b[^<>]*\/>)*<\/svg>$/;function ka(e,t){return pb.test(t)?t.length>6e3?`${e} ornament is too large`:null:`${e} ornament uses elements outside the shape grammar`}function ds(e){return`url("data:image/svg+xml,${encodeURIComponent(e).replace(/'/g,"%27").replace(/"/g,"%22")}")`}var ub={botanical:{from:8,line:'<path stroke-width="1.2" d="M0 12 H4"/>'},celestial:{from:6,line:'<path stroke-width="0.9" d="M0 12 H4"/>'},deco:{from:6,line:'<path stroke-width="1" d="M0 10 H4 M0 14 H4"/>'},minimal:{from:8,line:'<path stroke-width="1" d="M0 12 H4"/>'}},Ym=89,ti={from:89,to:111},Jm=(e,t,o)=>e.replace('viewBox="0 0 200 24"',`viewBox="${t} 0 ${o} 24"`);function ef(e,t,o=.5){if(!xa.includes(e))throw new Error(`Unknown ornament family "${e}"`);if(e==="none")return null;let n=yc({family:e,amount:1,seed:t,ornate:o}),s={...ub[e]};return e==="minimal"&&o>.4&&(s.from=3),{arm:Jm(n.divider,s.from,Ym-s.from),armLine:ao(4,24,s.line).replace('viewBox="0 0 4 24"','viewBox="0 0 4 24" preserveAspectRatio="none"'),armRatio:Pe((Ym-s.from)/24),center:Jm(n.divider,ti.from,ti.to-ti.from),centerRatio:Pe((ti.to-ti.from)/24),mark:n.mark,corner:n.corner}}var xc='data-mw-stamp=""';function kc(e){let t=e?.family&&Kd.includes(e.family)?e.family:"x",o=Number.isInteger(e?.seed)&&e.seed>=0?String(e.seed):"x",n=typeof e?.ornate=="number"&&e.ornate>=0&&e.ornate<=1?String(Math.round(e.ornate*100)):"x";return`${t}-${o}-${n}`}var tf={ornline:["arm"],orncenter:["center"],ornmark:["mark"],orncorner:["corner"]},hb=e=>e in tf;function of(e){let t=[];for(let o of[e?.canvases,e?.boxes])for(let n of Object.values(o??{}))for(let s of n.pieces){let r=typeof s.entry=="string"?s.entry.replace(/~\d+$/,""):"";!s.hidden&&hb(r)&&t.push({key:kc(s.settings?.stamp),kind:r})}return t}function nf(e,t,o=[]){let n=new Map;for(let r of e)n.has(r.key)||n.set(r.key,new Set),n.get(r.key).add(r.kind);let s=[];for(let r of[...n.keys()].sort()){let i=/^(x|[a-z]+)-(x|\d+)-(x|\d+)$/.exec(r);if(!i)throw new Error(`Bad stamp key "${r}"`);let l=i[1]!=="x"?i[1]:t.family==="none"?"minimal":t.family,a=i[2]!=="x"?Number(i[2]):t.seed,c=i[3]!=="x"?Number(i[3])/100:t.ornate??.5,d=ef(l,a,c),p=[...n.get(r)].sort().flatMap(h=>tf[h]),u=[];for(let h of p){let f=ka(`stamp ${h}`,d[h]);f&&o.push({check:"ornament",message:f}),u.push(`  --st-${h}: ${ds(d[h])};`),h==="arm"&&u.push(`  --st-arm-r: ${d.armRatio};`,`  --st-line: ${ds(d.armLine)};`)}s.push(`[data-mw-stamp="${r}"] {
${u.join(`
`)}
}
`)}return s.join("")}var sf="/* mw:card-zones */",rf="/* mw:card-zones end */";function mb(e,t){let o=e.indexOf(`
${sf}
`),n=e.indexOf(`${rf}
`,o);if(o<0||n<0)return e;let s=e.slice(o+sf.length+2,n);return e.slice(0,o)+(t?`
${s}`:"")+e.slice(n+rf.length+1)}function fb(e,t,o){let n=t.modifiers??{};for(let r of Object.keys(o))if(!(r in n))throw new Error(`${t.id} has no option "${r}"`);let s=t.bodyClass?[t.bodyClass]:[];for(let[r,i]of Object.entries(n)){let l=o[r]??i.default;if(!i.values.includes(l))throw new Error(`${t.id} option "${r}" must be one of ${i.values.join(", ")}, not ${String(l)}`);s.push(`mw-${e.toLowerCase()}-${r}-${String(l)}`)}return s}function gb(e,t,o){return(e.parts.navigation.modifiers.place??t.modifiers?.place?.default??"above")==="below"?{navigation:"","navigation-below":o}:{navigation:o,"navigation-below":""}}var bb=["above","under","left","right","footer"];function wb(e){let t=Object.fromEntries(bb.map(n=>[`zone-${n}`,""]));return{header:e.replace(/<!--mw-zone:(above|under|left|right|footer)-->([\s\S]*?)<!--\/mw-zone-->/g,(n,s,r)=>(/^\s*<(\w+)[^>]*>\s*<\/\1>\s*$/.test(r)||(t[`zone-${s}`]+=r),"")),...t}}function af(e,t,o,n=!1){let s=(v,y)=>n?v.replace(/<([a-zA-Z][\w-]*)([^>]*)>/,(b,w,k)=>`<${w} data-mw-container="${y}"${/\sdata-mw-el=/.test(k)?"":` data-mw-el="page.${y.replace(":","-")}@0"`}${k}>`):v,r={},i=v=>n&&!v.includes("data-mw-piece")?v.replace(/^(\s*<div\b)/,'$1 style="min-height:40px"'):v,l=o.header.replace(Ld,(v,y,b)=>(r[y]=hr(s(i(b),y),y),"")),a={...o,header:l,navigation:s(o.navigation,"navigation"),crumbs:s(o.crumbs,"crumbs")},c=wb(a.header),d=v=>`      <div id="logo"${n?' data-mw-container="header" data-mw-el="page.header@0"':""}>
${v}
      </div>`,p=e.layout?.page;if(!p)return{...c,...gb(e,t,a.navigation),logo:d(c.header),crumbs:a.crumbs};let u=Sd(t.modifiers),h={...r,header:hr(d(c.header),"header"),navigation:hr(a.navigation,"navigation"),crumbs:hr(a.crumbs,"crumbs")},f=v=>v.map(y=>h[y]??"").join(`
`),m={...c,navigation:"","navigation-below":"",logo:"",crumbs:""},g=[...p.regions.top];u==="side"?m.navigation=h.navigation:g[0]==="navigation"&&(m.navigation=h[g.shift()]),m.logo=f(g),m.crumbs=f(p.regions.under);for(let v of["left","right"]){let y=p.regions[v].filter($=>!($==="navigation"&&u==="side"));if(!y.length)continue;let b=`zone-${v}`,w=`<aside class="mwz mwz-side mwz-${v}" aria-label="${v==="left"?"Left":"Right"} side">`,k=m[b]&&/<aside\b[^>]*>/.exec(m[b]);m[b]=k?m[b].replace(k[0],`${k[0]}${f(y)}`):`${w}${f(y)}</aside>`}return p.regions.bottom.length&&(m["zone-footer"]=`${f(p.regions.bottom)}${m["zone-footer"]}`),m}function vb(e){let t=e.tokens.toggle??{spot:"corner",look:"icon"},o=(e.tokens.themes.extra??[]).map((s,r)=>({id:`x${r+1}`,name:s.name,base:s.base})),n=JSON.stringify({spot:t.spot,look:t.look,light:t.custom?.light??"",dark:t.custom?.dark??"",...o.length?{extras:o,hasLight:!!e.tokens.themes.light,hasDark:!!e.tokens.themes.dark}:{}});return JSON.stringify(n).slice(1,-1).replace(/</g,"\\u003c")}function yb(e){let t=e.tokens.themes.extra??[];return t.length?`
(function () {
  try {
    var bases = ${JSON.stringify(Object.fromEntries(t.map((n,s)=>[`x${s+1}`,n.base])))};
    var x = localStorage.getItem("mw-theme-x");
    if (x && bases[x]) {
      document.documentElement.setAttribute("data-theme", bases[x]);
      document.documentElement.setAttribute("data-mw-theme", x);
    }
  } catch (e) {}
})();`:""}function xb(e){return e.tokens.extras.fontSizeToggle?`
(function () {
  try {
    var z = localStorage.getItem("mw-size");
    if (z === "1" || z === "2") document.documentElement.setAttribute("data-mw-size", z);
  } catch (e) {}
})();`:""}function kb(e,t){if(!e.tokens.extras.fontSizeToggle)return"";let o=e.tokens.themes,s=o.light&&o.dark||o.extra?.length?e.tokens.toggle?.spot??"corner":"footer";return`
`+Mn(t.textSizeJs,e,{"size-spot":s}).trim()}function lf(e,t,o){let n=[],s=Je.flatMap(b=>fb(b,t[b].manifest,e.parts[b].modifiers));for(let b of Je)s.push(`mw-part-${b}-${e.parts[b].part.split(".").pop()}`);let r=e.tokens.forumImages,i=r.style==="auto"?t.index.manifest.forumImageDefault??"banner":r.style,l={none:"wide",thumbnail:"square",banner:"wide",tile:"landscape"},a=r.place==="auto"||!r.place?t.index.manifest.forumImagePlace??"auto":r.place,c=a==="left"||a==="right"||a==="alternate",d=r.shape==="auto"?c&&i!=="thumbnail"?"landscape":l[i]:r.shape;s.push(`mw-forumimg-${i}`,`mw-forumimg-shape-${d}`,`mw-forumimg-focus-${r.focus}`,`mw-forumimg-place-${a}`);let p=e.tokens.ornament,u=Object.values(e.layout?.canvases??{}).some(b=>b.pieces.some(w=>!w.hidden&&(typeof w.entry=="string"?w.entry:w.id)==="divider")),h=yc(u&&p.amount<=0&&!p.places?{...p,places:Zs(p)}:p);h&&s.push(`mw-ornament-${p.family}`,...Qm(Zs(p)));for(let[b,w]of Object.entries(h??{})){let k=ka(b,w);k&&n.push({check:"ornament",message:k})}let f=nf(of(e.layout),p,n),m=(h?`:root {
  --orn-divider: ${ds(h.divider)};
  --orn-mark: ${ds(h.mark)};
  --orn-corner: ${ds(h.corner)};
}
`:`:root {
  --orn-divider: none;
  --orn-mark: none;
  --orn-corner: none;
}
`)+f,g=e.tokens.themes,v={"theme-init":o.themeInit.trim()+yb(e)+xb(e),"fonts-href":Im(e),"body-class":s.join(" "),"theme-toggle":g.light&&g.dark||g.extra?.length?"yes":"",phonebar:(e.parts.navigation.modifiers.phonebar??t.navigation.manifest.modifiers?.phonebar?.default)===!0?"yes":"","base-script":Mn(o.baseJs,e,{"default-theme":g.defaultTheme,"toggle-config":vb(e)}).trim()+kb(e,o),"native-script":o.nativeJs.trim()};return{css:[Pm(e),o.css.base,o.css.extra,o.css.native,o.css.frames,o.css.subforums,o.css.stock,m+o.css.ornament,...Je.map(b=>mb(t[b].css,Fo(e.layout?.canvases,e.parts[b].part).length>0)),...e.layout?.page?[Ed(e.layout.page)]:[],...Ap(e)?[Lp]:[],...Um(e)?[Wm]:[],...Zm(s)?[Gm]:[],...Km(e)?[Xm]:[],...qm(s)].join(`
`),bodyClasses:s,raw:v,issues:n}}function Sa(e,t){let o=e.section==="header"?zn(t):[];if(!o.length)return e;let n=Object.fromEntries(o.map(s=>[fn(s),{...hi,blocks:{},default:[]}]));return{...e,slots:{...e.slots??{},...n}}}var oi=e=>`<mw-elp a="${e}"></mw-elp>`,Sb=new Set(["a","abbr","b","bdi","bdo","cite","code","em","i","img","kbd","label","mark","q","s","small","span","strong","sub","sup","time","u","var","svg","button","input","select"]),Cb=new Set(["area","base","br","col","embed","hr","img","input","link","meta","param","source","track","wbr"]),Eb=new Set(["a","button","label","select","table","thead","tbody","tr","ul","ol","p","h1","h2","h3","h4","h5","h6","svg"]);function df(e){let t=e?.boxes??{},o=Object.entries(e?.canvases??{}).map(([n,s])=>[`canvas:${n}`,{pieces:s.pieces.filter(r=>ke(r.id)).map(r=>({id:r.id,entry:"el",...r.hidden?{hidden:!0}:{}}))}]).filter(([,n])=>n.pieces.length);return o.length?{...t,...Object.fromEntries(o)}:t}function $b(e){let t=new Set;for(let o of Object.values(e))for(let n of o.pieces)ke(n.id)&&t.add(n.id.slice(3));return t}var Lb=(e,t)=>e&&e.split("@")[0].includes("/")?e.split("@")[0]:t,Sc=(e,t)=>new RegExp(`\\s${t}="([^"]*)"`).exec(e)?.[1];function Cc(e,t,o,n,s,r,i){let l=a=>{let c=n.length;for(;c>0&&n[c-1]===a;)c--;return c};for(let a of t)if(a.t==="el"){if(a.tag==="mw-elp"){let p=Sc(a.open,"a");p&&i.set(p,{tree:e,node:a,chain:o,siblings:t,tpl:s,tplStart:l(s)});continue}let c=Sc(a.open,"data-mw-el"),d=Lb(c,s);c&&!r.has(c)&&r.set(c,{tree:e,node:a,chain:o,siblings:t,tpl:d,tplStart:l(d)}),Cc(e,a.kids,[...o,a],[...n,d],d,r,i)}else a.t==="if"&&Cc(e,a.kids,[...o,a],[...n,s],s,r,i)}function Ab(e,t,o){if(!t&&!o)return e;let n=/^<([a-zA-Z][\w:-]*)/.exec(e),s=e.slice(n[0].length);if(o){let r=/\sstyle="([^"]*)"/.exec(s);r?s=s.replace(r[0],` style="${o};${r[1]}"`):t=`${t} style="${o}"`.trim()}return`<${n[1]}${t?` ${t}`:""}${s}`}function Mb(e){let t=e.replace(/^<mw-elp/,"").replace(/\/?>$/,""),o=/\sstyle="([^"]*)"/.exec(t)?.[1]??"";return{attrs:t.replace(/\sa="[^"]*"/,"").replace(/\sstyle="[^"]*"/,"").trim(),style:o}}function cf(e,t,o,n){let s=e.tplStart;if(e.tree===t.tree&&e.tpl===t.tpl)for(s=0;s<e.chain.length&&s<t.chain.length&&e.chain[s]===t.chain[s];)s++;let r={...e.node,open:Ab(e.node.open,o,n)},i=Sb.has(e.node.tag)?"span":"div";for(let l=e.chain.length-1;l>=s;l--){let a=e.chain[l];if(a.t==="if")r={t:"if",open:a.open,close:a.close,kids:[r]};else{let c=/\sclass=(["'])([\s\S]*?)\1/.exec(a.open)?.[2]?.trim();c&&(r={t:"el",tag:i,open:`<${i} class="${c}" style="display:contents">`,close:`</${i}>`,kids:[r],addr:null,locked:null})}}return r}function pf(e,t){for(let o=e.length-1;o>=0;o--){let n=e[o];n.t!=="el"&&n.t!=="if"||(pf(n.kids,t),n.t==="if"&&t.has(n)&&n.kids.every(s=>s.t==="text"&&!s.raw.trim())&&e.splice(o,1))}}var Tb=e=>{let t=e.siblings.indexOf(e.node);t>=0&&e.siblings.splice(t,1)};function Ec(e,t){let o=$b(t),n=Object.entries(t).filter(([d])=>d.startsWith("el:"));if(!o.size&&!n.length)return e;let s={},r=new Map,i=new Map;for(let[d,p]of Object.entries(e))!p.includes("data-mw-el=")&&!p.includes("<mw-elp")||(s[d]=pn(p,d),Cc(d,s[d],[],[],"",r,i));if(!Object.keys(s).length)return e;for(let d of o){let p=r.get(d);if(!p)continue;let u=[i.get(d),...n.filter(([,h])=>h.pieces.some(f=>f.id===`el:${d}`)).map(([h])=>r.get(h.slice(3)))];for(let h of u)if(h&&(h.node===p.node||h.chain.includes(p.node)))throw new Error(`${d} cannot move inside itself`)}let l=[];for(let[d,p]of n){let u=r.get(d.slice(3));if(!u)continue;let h=p.pieces.filter(v=>!v.hidden&&ke(v.id)&&r.has(v.id.slice(3)));if(h.length&&(u.node.locked||Cb.has(u.node.tag)||Eb.has(u.node.tag)))throw new Error(`${d} cannot hold other elements`);let f={t:"raw",raw:""},m=u.node.kids.findIndex(v=>v.t==="el"&&p.pieces.some(y=>y.id===`el:${Sc(v.open,"data-mw-el")}`));u.node.kids.splice(m>=0?m:u.node.kids.length,0,f);let g={tree:u.tree,tpl:u.tpl,chain:[...u.chain,u.node]};l.push({into:u.node.kids,at:f,node:()=>Ob(p,h,(v,y,b)=>cf(r.get(v.id.slice(3)),g,y,b))})}for(let[d,p]of i){let u=r.get(d),{attrs:h,style:f}=Mb(p.node.open);l.push({into:p.siblings,at:p.node,node:()=>u?cf(u,p,h,f):{t:"text",raw:""}})}let a=new Set;for(let d of o){let p=r.get(d);if(p){Tb(p);for(let u of p.chain)u.t==="if"&&a.add(u)}}for(let d of Object.values(s))pf(d,a);for(let d of l){let p=d.into.indexOf(d.at);p>=0&&d.into.splice(p,1,d.node())}let c={...e};for(let[d,p]of Object.entries(s))c[d]=Gt(p);return c}function Ob(e,t,o){let n=()=>({t:"text",raw:`
`}),s=a=>a.flatMap((c,d)=>d?[n(),c]:[c]);if(!e.grid)return{t:"if",open:"",close:"",kids:s(t.map(a=>{let{attrs:c,style:d}=Hn(a.phone);return o(a,c,d)}))};let r=t.map(a=>a.cell).filter(Boolean),i={cols:e.grid.cols,rows:Math.max(e.grid.rows??1,vr(r)),fill:!1,gapX:e.grid.gapX,...ki(e.grid),cells:r},l=t.map(a=>{let{attrs:c,style:d}=Ci(a);return o(a,c,d)});return{t:"el",tag:"div",open:Ei(i,void 0,!0),close:"</div>",kids:[n(),...s(l),n()],addr:null,locked:null}}function uf(e,t){let o=Object.fromEntries(Object.entries(e.blocks).filter(n=>typeof n[1]=="string"));return{label:e.label,template:e.template,kinds:Object.keys(o),blocks:o,default:[...e.default],axis:e.axis??"column",...e.grid?{grid:e.grid}:{},...t?{layout:t}:{},...e.who?{who:e.who}:{},...e.list?{list:!0}:{}}}var hf=(e,t)=>t.length&&e.wrap?`${e.wrap[0]}${t.join(`
`)}${e.wrap[1]}`:t.join(`
`),mf=e=>typeof e=="string"?e:e.kind;function Rb(e,t){return e.replace(/<([a-zA-Z][\w-]*)/,o=>`${o} ${t}`)}function gf(e,t,o,n,s){let r=(l,a)=>{let c=o(l);e.template==="wrapper"&&(c=uc(c,mf(l.entry))),a&&(c=a(c));let d=s??n;return d&&(c=Rb(c,`data-mw-piece="${d}/${l.id}" data-mw-kind="${mf(l.entry)}"`)),c};if(t.grid){if(!t.pieces.length&&!n)return"";let l=t.grid,a=e.grid??Bn,c=t.pieces.map(u=>u.cell),d={cols:l.cols,rows:Math.max(l.rows??1,vr(c)),fill:!!a.fill&&!!e.grid,gapX:l.gapX,...ki(l),cells:c},p=t.pieces.map(u=>r(u,h=>{let{attrs:f,style:m}=Ci(u);return ff(h,f,m)}));return hf(e,[`${Ei(d,n,!e.grid)}
${p.join(`
`)}
</div>`])}if(n&&!t.pieces.length)return`<mw-drop data-mw-slot="${n}"></mw-drop>`;let i=t.pieces.map(l=>r(l,a=>{let{attrs:c,style:d}=Hn(l.phone);return c?ff(a,c,d):a}));return hf(e,n&&i.length?[`<!--mw-slot ${n}-->`,...i,"<!--/mw-slot-->"]:i)}function ff(e,t,o){let n=/<([a-zA-Z][\w-]*)((?:\s+[^>]*?)?)(\/?)>/.exec(e);if(!n)return e;let s=/\sstyle="([^"]*)"/.exec(n[2]),r=s?n[2].replace(s[0],""):n[2],i=s?o?`${o};${s[1]}`:s[1]:o;return e.slice(0,n.index)+`<${n[1]} ${t}${i?` style="${i}"`:""}${r}${n[3]}>`+e.slice(n.index+n[0].length)}var bf=/\{\{label:(\w+)\|([^}]*)\}\}/g,_b=/\{\{#if field:(\w+)\}\}((?:(?!\{\{#if|\{\{\/if\}\})[\s\S])*?)\{\{\/if\}\}/g;function $c(e){return[...e.matchAll(bf)].map(t=>({role:t[1],label:t[2]}))}function ni(e,t,o){let n=new Set(t.map(s=>s.role));for(let s of[...o.hide??[],...Object.keys(o.labels??{})])if(!n.has(s))throw new Error(`${e} has no fact "${s}"`);for(let s of Object.values(o.labels??{}))if(!ho(s))throw new Error(`${e}: bad words for a fact`);if(t.length&&t.every(s=>o.hide?.includes(s.role)))throw new Error(`${e} hides every fact. Take the piece out instead.`)}function wf(e,t){if(!e.includes(xc)){if(t?.stamp)throw new Error("Only an ornament stamp takes stamp settings");return e}let o=t?.stamp?.turn;return e.replace(xc,`data-mw-stamp="${kc(t?.stamp)}"${o?` data-mw-turn="${o}"`:""}`)}function Lc(e,t){let o=new Set(t?.hide??[]);return wf(e,t).replace(_b,(n,s)=>o.has(s)&&n.includes(`{{label:${s}|`)?"":n).replace(bf,(n,s,r)=>t?.labels?.[s]!==void 0?An(t.labels[s]):r)}function Ac(e,t){let o=new Set(t?.hide??[]);return wf(e,t).replace(/<mw-f k="(\w+)">([\s\S]*?)<\/mw-f>/g,(n,s,r)=>o.has(s)?"":r).replace(/<mw-l k="(\w+)">([\s\S]*?)<\/mw-l>/g,(n,s,r)=>t?.labels?.[s]!==void 0?An(t.labels[s]):r)}var Ks=e=>typeof e=="string"?e:e.kind,Tc=e=>yo.includes(e),Pb={fact:"fact",link:"link"},vf=e=>typeof e=="string"||e.kind==="text"?void 0:e.style;function Ib(e,t){let o=Ks(t);return vf(t)?Pb[o]:e.blocks[o]}var Tn=(e,t)=>t.block??Ib(e,t.entry),Mc=e=>e.block?`b:${e.block}`:vf(e.entry)?`${Ks(e.entry)}-styled`:Ks(e.entry);function Xs(e,t,o){let n=ko.exec(o)?.[2];return n?e.replaceAll(`data-mw-el="${t}@`,`data-mw-el="${t}~${n}@`).replace(/(\s(?:id|for))="([^"]+)"/g,(s,r,i)=>`${r}="${i}-${n}"`).replace(/(\saria-(?:labelledby|describedby|controls|owns))="([^"]+)"/g,(s,r,i)=>`${r}="${i.split(/\s+/).map(l=>`${l}-${n}`).join(" ")}"`).replace(/(\shref)="#([^"]+)"/g,(s,r,i)=>`${r}="#${i}-${n}"`):e}function Oc(e){if(typeof e=="string")throw new Error(`"${e}" needs its settings`);if(e.kind==="text"){if(!xs(e.text))throw new Error("Bad words for a text piece");return}if(!ho(e.label))throw new Error(`Bad label for a ${e.kind}`);if(e.kind==="fact"&&!(Number.isInteger(e.field)&&e.field>=1&&e.field<=Jd))throw new Error(`Bad field number ${String(e.field)}`);if(e.kind==="link"&&!ys(e.href))throw new Error("Bad link address");let t=e.kind==="fact"?qd:Yd;if(e.style!==void 0&&!Object.hasOwn(t,e.style))throw new Error(`Bad style for a ${e.kind}`)}function qs(e,t,o){return typeof t=="string"?e:e.replace(/\{\{custom:(\w+)\}\}|<mw-cv k="(\w+)"><\/mw-cv>/g,(n,s,r)=>{let i=s??r;if(t.kind==="text"){if(i==="text")return An(t.text).replace(/\r?\n/g,"<br>");throw new Error(`{{custom:${i}}} does not fit a text piece`)}if(i==="label")return An(t.label);if(i==="style")return t.style?` mwb-s-${t.style}`:"";if(i==="href"&&t.kind==="link")return An(t.href);if(i==="value"&&t.kind==="fact")return`<span class="mw-fv" data-mw-empty>${o(t.field)}</span>`;throw new Error(`{{custom:${i}}} does not fit a ${t.kind}`)})}var zb=/\{\{slot:([\w-]+)\}\}/g;function Ea(e,t){let o=e.slots??{};for(let s of Object.keys(t.slots??{}))if(!(s in o))throw new Error(`${e.id} has no slot "${s}"`);let n={};for(let[s,r]of Object.entries(o)){let i=t.slots?.[s]??Do(uf(r));if(i.pieces.length>Ft)throw new Error(`${e.id} slot "${s}" holds more than ${Ft} pieces`);let l=new Set;for(let a of i.pieces){let c=Ks(a.entry);if(ke(a.id)){if(l.has(a.id))throw new Error(`${e.id} slot "${s}" holds "${a.id}" twice`);l.add(a.id);continue}if(!(c in Jt))throw new Error(`Unknown piece "${c}"`);if(!a.block&&!r.blocks[c])throw new Error(`${e.id} slot "${s}" cannot hold "${c}"`);if(a.block&&!/^[\w-]+$/.test(a.block))throw new Error(`Bad block id ${a.block}`);if(Tc(c)){Oc(a.entry);continue}if(typeof a.entry!="string")throw new Error(`"${c}" takes no settings`);if(l.has(a.id))throw new Error(`${e.id} slot "${s}" holds "${a.id}" twice`);l.add(a.id)}if(i.grid){for(let a of i.pieces)if(!a.cell)throw new Error(`${e.id} slot "${s}": "${a.id}" has no cell`)}n[s]=i}return n}function Fb(e,t,o){let n=e.slots?.[t];if(!n)throw new Error(`${e.id} uses {{slot:${t}}} but part.json has no such slot`);if(n.template!==o)throw new Error(`${e.id} slot "${t}" sits in ${o}, not ${n.template}`);return n}function Rc(e,t){let o=e.card;if(!o)return;let n=Object.fromEntries(Object.entries(o.zones).filter(([s])=>Io(o.template,s)===t));if(Object.keys(n).length)return{template:t,openers:t===o.template?o.openers:{},zones:n,...t===o.template&&o.keep?{keep:o.keep}:{}}}function yf(e,t){let o=Object.keys(e.zones)[0],n=Object.fromEntries(Object.entries(t??{}).filter(([s])=>wn(s,o)));return Object.keys(n).length?n:void 0}function xf(e,t,o,n,s,r=!1){let i=Rc(o,t),l=i&&yf(i,n.zones);if(i&&l)return _c(e,{...o,card:i},l,r,(y,b)=>{let w=Tn(b,y),k=Xs(s(w),w,y.id);return typeof y.entry!="string"?qs(k,y.entry,$=>`<!-- |field_${$}| -->`):(y.settings&&ni(`${o.id} card ${y.entry}`,$c(k),y.settings),Lc(k,y.settings))});let a=t==="wrapper"&&!!n.canvas;a&&(e=Nb(e,o,n.canvas,s,r));let c=Ea(o,n),d=r&&!a&&t==="wrapper"&&wi(o.section,o.id)&&Object.keys(o.slots??{}).length>0,p=y=>d&&!/^box-/.test(y)&&!o.slots?.[y]?.list,u=`${o.section}/main`,h="";if(d){let{chains:y,openers:b,open:w}=Qr(e,o.id,[],o.openers,o.canvasRoot);h=w;for(let[k,$]of b)e.includes($.open)&&(e=e.replace($.open,$.open.replace(/^<[a-zA-Z][\w-]*/,N=>`${N} data-mw-piece="${u}/${k}" data-mw-kind="${k}"`)));for(let k of Object.keys(o.slots??{})){let $=yl.includes(k)?y.get(k)?.at(-1):void 0;$&&e.includes($.open)&&(e=e.replace($.open,$.open.replace(/^<[a-zA-Z][\w-]*/,N=>`${N} data-mw-piece="${u}/${k}" data-mw-kind="${k}"`)))}}let f=e,m=new Set;for(;/\{\{slot:/.test(f);)if(f=f.replace(zb,(y,b)=>{if(m.has(b)&&t!=="wrapper")throw new Error(`${o.id} slot "${b}" shows twice`);return m.add(b),v(b)}),m.size>Object.keys(o.slots??{}).length+1)throw new Error(`${o.id}: slots inside slots go too deep`);if(!d)return f;let g=y=>y.replace(/^<([a-zA-Z][\w-]*)/,b=>`${b} data-mw-canvas="${u}" data-mw-canvas-pre`);return h&&f.includes(h)?f.replace(h,g(h)):f.replace(/<([a-zA-Z][\w-]*)/,y=>g(y));function v(y){let b=Fb(o,y,t);return gf(b,c[y],w=>{if(ke(w.id))return oi(w.id.slice(3));let k=Tn(b,w),$=Xs(s(k),k,w.id);return typeof w.entry!="string"?qs($,w.entry,N=>`<!-- |field_${N}| -->`):(w.settings&&ni(`${o.id} slot "${y}" ${w.entry}`,$c($),w.settings),Lc($,w.settings))},r&&!p(y)?`${o.section}/${y}`:void 0,p(y)?u:void 0)}}function Nb(e,t,o,n,s){let r=t.slots??{},i=[];for(let[u,h]of Object.entries(r))for(let f of Object.values(h.blocks)){let m=n(f),g=/\{\{slot:([\w-]+)\}\}/.exec(m);g&&i.push({slot:u,holds:g[1],html:m})}let l=Qr(e,t.id,i,t.openers,t.canvasRoot),a=u=>Object.keys(r).find(h=>r[h].default.includes(u))??Object.keys(r).find(h=>!!r[h].blocks[u]),c=new Set,d=u=>{if(c.has(u.id))throw new Error(`${t.id} canvas holds "${u.id}" twice`);return c.add(u.id),p(u)},p=u=>{let h=Ks(u.entry),f=l.openers.get(u.id);if(f&&h===u.id)return{html:f.html,chain:f.chain};if(h===u.id&&r[u.id]&&l.chains.get(u.id)?.length){let w=l.chains.get(u.id),k=w[w.length-1];return{html:`${k.open}${k.close||`</${k.tag}>`}`,chain:w.slice(0,-1)}}if(ke(u.id))return{html:oi(u.id.slice(3)),chain:[]};if(!(h in Jt))throw new Error(`Unknown piece "${h}"`);let m=u.block?Object.keys(r)[0]:a(h),g=m?r[m]:void 0;if(!m||!g||!u.block&&!g.blocks[h])throw new Error(`${t.id} has no place for "${h}"`);if(u.block&&!/^[\w-]+$/.test(u.block))throw new Error(`Bad block id ${u.block}`);let y=Tn(g,u),b=Xs(n(y),y,u.id).replace(/\s*\{\{slot:([\w-]+)\}\}\s*/g,(w,k)=>r[k]?.list?w:"");if(Tc(h))Oc(u.entry),b=qs(b,u.entry,w=>`<!-- |field_${w}| -->`);else{if(typeof u.entry!="string")throw new Error(`"${h}" takes no settings`);u.settings&&ni(`${t.id} canvas ${u.entry}`,$c(b),u.settings),b=Lc(b,u.settings)}return{html:uc(b,h),chain:l.chains.get(m)??[]}};return t.phoneMenu&&(l.after=Bb(l.after,t,o,u=>p(u).html)),Hm(l,o,d,s?`${t.section}/main`:void 0)}function _c(e,t,o,n,s){let r=t.card,i=Object.fromEntries(Object.entries(t.slots??{}).filter(([,h])=>h.template===r.template)),l=Object.fromEntries((r.keep??[]).map(h=>[`keep:${h}`,{class:h,after:!0}])),a=Qr(e,t.id,[],{...r.openers,...l}),c=h=>Object.keys(i).find(f=>i[f].default.includes(h))??Object.keys(i).find(f=>!!i[f].blocks[h]),d=new Set,p=h=>{if(d.has(h.id))throw new Error(`${t.id} card holds "${h.id}" twice`);d.add(h.id);let f=Ks(h.entry),m=a.openers.get(h.id);if(m&&f===h.id)return{html:m.html,chain:m.chain};if(ye(h)&&f===h.id&&i[h.id]&&a.chains.get(h.id)?.length){let y=a.chains.get(h.id),b=y[y.length-1];return{html:`${b.open}${b.close||`</${b.tag}>`}`,chain:y.slice(0,-1)}}if(ke(h.id))return{html:oi(h.id.slice(3)),chain:[]};if(!(f in Jt))throw new Error(`Unknown piece "${f}"`);let g=h.block?Object.keys(i)[0]:c(f),v=g?i[g]:void 0;if(!g||!v||!h.block&&!v.blocks[f])throw new Error(`${t.id} has no place for "${f}"`);if(h.block&&!/^[\w-]+$/.test(h.block))throw new Error(`Bad block id ${h.block}`);if(Tc(f))Oc(h.entry);else if(typeof h.entry!="string")throw new Error(`"${f}" takes no settings`);return{html:s(h,v,g),chain:a.chains.get(g)??[]}};for(let[h]of Object.entries(r.openers))if(h==="post"&&!Object.values(o).some(f=>f?.pieces.some(m=>m.id==="post"&&!m.hidden)))throw new Error(`${t.id}: the post text must stay on the card`);let u=Object.fromEntries(Object.entries(r.zones).flatMap(([h,f])=>{let m=Jr(a.kids,f);return m?[[h,m]]:[]}));return jm(a,o,p,n?t.section:void 0,u)}function Bb(e,t,o,n){let s=t.phoneMenu,r=pn(e,`${t.id} phone menu`),i=u=>{for(let h of u){if(h.t!=="el")continue;if((/\sclass=(["'])([\s\S]*?)\1/.exec(h.open)?.[2]??"").split(/\s+/).includes(s.list))return h;let f=i(h.kids);if(f)return f}return null},l=i(r);if(!l)throw new Error(`${t.id}: no phone menu .${s.list}`);let a=new Map(o.pieces.map(u=>[u.id,u])),c=[];for(let u of Ro(o)){let h=a.get(u);if(h.phone?.hide||ye(h)||ke(h.id))continue;let f=n(h).trim();!/^<a\b/.test(f)&&!/data-mw-switcher/.test(f)||c.push(h.who==="member"?`<div class="m-<!-- |g_id| -->">${f}</div>`:h.who==="guest"?`<div class="g-<!-- |g_id| -->" style="display: none;">${f}</div>`:f)}let d=0,p=[];for(let u of l.kids)u.t==="el"&&d>=s.keep||(u.t==="el"&&d++,p.push(u));return p.push({t:"raw",raw:`<div class="${s.section}">
${c.join(`
`)}
</div>
`}),l.kids=p,l.open=l.open.replace(/^<([a-zA-Z][\w-]*)/,u=>`${u} data-mw-phonemenu`),Gt(r)}function Ca(e,t,o,n=!1,s=()=>{},r=!1){if(!e.includes("<mw-slotset"))return e;!r&&t.card?.root&&(e=Hb(e,t,p=>Ca(p,t,o,n,s,!0)));let i=Ea(t,o),l=t.card,a=l&&Rc(t,l.template),c=a&&yf(a,o.zones);if(a&&c){let p=Object.entries(t.slots??{}).filter(([,u])=>u.template===a.template).map(([u])=>u);if(p.some(u=>e.includes(`<mw-slotset n="${u}">`))){let u=new Map,h=[],f=e.replace(/<mw-slotset n="([\w-]+)">([\s\S]*?)<\/mw-slotset>/g,(v,y,b)=>p.includes(y)?(u.set(y,b),`{{slot:${y}}}`):(h.push(v),`<mw-hold i="${h.length-1}"></mw-hold>`)),m=_c(f,{...t,card:a},c,n,(v,y,b)=>{let w=u.get(b)??"",k=new Map;for(let le of w.matchAll(/<mw-b k="([\w:-]+)">([\s\S]*?)<\/mw-b>/g))k.set(le[1],le[2]);let $=/<mw-fieldvals>([\s\S]*?)<\/mw-fieldvals>/.exec(w)?.[1],N=$?JSON.parse($):{},P=v,G=Tn(y,P),K=Xs(k.get(Mc(P))??(v.block?s(v.block):void 0)??"",G,v.id);return typeof v.entry!="string"?qs(K,v.entry,le=>N[le]??""):(v.settings&&ni(`${t.id} card ${v.entry}`,[...K.matchAll(/<mw-f k="(\w+)">/g)].map(le=>({role:le[1],label:""})),v.settings),Ac(K,v.settings))}),g=l&&{...l,zones:Object.fromEntries(Object.entries(l.zones).filter(([v])=>!(v in a.zones)))};return Ca(m.replace(/<mw-hold i="(\d+)"><\/mw-hold>/g,(v,y)=>h[Number(y)]),{...t,card:g&&Object.keys(g.zones).length?g:void 0},o,n,s)}}let d=new Map;return l&&(e=Db(e,t,o,n,s,d)),n&&a&&!c&&$s(t.id)&&(e=Vb(e,{...t,card:a},d)),e.replace(/<mw-slotset n="([\w-]+)">([\s\S]*?)<\/mw-slotset>/g,(p,u,h)=>{let f=new Map;for(let b of h.matchAll(/<mw-b k="([\w:-]+)">([\s\S]*?)<\/mw-b>/g))f.set(b[1],b[2]);let m=/<mw-fieldvals>([\s\S]*?)<\/mw-fieldvals>/.exec(h)?.[1],g=m?JSON.parse(m):{},v=i[u];if(!v)throw new Error(`${t.id} has no slot "${u}"`);let y=t.slots[u];return gf(y,v,b=>{if(ke(b.id))return oi(b.id.slice(3));let w=Tn(y,b),k=Xs(f.get(Mc(b))??(b.block?s(b.block):void 0)??"",w,b.id);return typeof b.entry!="string"?qs(k,b.entry,$=>g[$]??""):(b.settings&&ni(`${t.id} slot "${u}" ${b.entry}`,[...k.matchAll(/<mw-f k="(\w+)">/g)].map($=>({role:$[1],label:""})),b.settings),Ac(k,b.settings))},n&&!d.has(u)?`${t.section}/${u}`:void 0,d.has(u)?`${t.section}/${d.get(u)}`:void 0)})}function Db(e,t,o,n,s,r){let i=t.card;for(let[l,a]of Object.entries(i.zones)){let c=Io(i.template,l);if(c===i.template)continue;let d=Object.entries(t.slots??{}).filter(([,g])=>g.template===c).map(([g])=>g),p=Math.min(...d.map(g=>e.indexOf(`<mw-slotset n="${g}">`)).filter(g=>g>=0));if(!Number.isFinite(p))continue;let u=[...e.slice(0,p).matchAll(/<([a-zA-Z][\w-]*)\b[^>]*\sclass=(["'])([^"']*)\2[^>]*>/g)].filter(g=>g[3].split(/\s+/).includes(a)),h=u[u.length-1];if(!h||h[0].includes("data-mw-canvas")||h[0].includes("data-mw-card"))continue;let f=o.zones?.[l],m=Rc(t,c);if(f&&m){let g=new Map,v=[],y=e.replace(/<mw-slotset n="([\w-]+)">([\s\S]*?)<\/mw-slotset>/g,($,N,P)=>d.includes(N)&&!g.has(N)?(g.set(N,P),`{{slot:${N}}}`):(v.push($),`<mw-hold i="${v.length-1}"></mw-hold>`)),b=y.indexOf(h[0]),w=kf(y,b,h[1]),k=_c(y.slice(b,w),{...t,card:m},{[l]:f},n,($,N,P)=>{let G=g.get(P)??"",K=new Map;for(let Z of G.matchAll(/<mw-b k="([\w:-]+)">([\s\S]*?)<\/mw-b>/g))K.set(Z[1],Z[2]);let le=/<mw-fieldvals>([\s\S]*?)<\/mw-fieldvals>/.exec(G)?.[1],ze=le?JSON.parse(le):{},we=$,O=Tn(N,we),B=Xs(K.get(Mc(we))??($.block?s($.block):void 0)??"",O,$.id);return typeof $.entry!="string"?qs(B,$.entry,Z=>ze[Z]??""):Ac(B,$.settings)});e=(y.slice(0,b)+k+y.slice(w)).replace(/<mw-hold i="(\d+)"><\/mw-hold>/g,($,N)=>v[Number(N)])}else if(n&&$s(t.id)){for(let v of d)r.set(v,l);let g=h.index;e=e.slice(0,g)+h[0].replace(/^<[a-zA-Z][\w-]*/,v=>`${v} data-mw-canvas="${t.section}/${l}" data-mw-canvas-pre`)+e.slice(g+h[0].length)}}return e}function Hb(e,t,o){let n=t.card,s=Object.entries(t.slots??{}).filter(([,d])=>d.template===n.template).map(([d])=>d),r=[],i=e.replace(/<mw-slotset n="([\w-]+)">[\s\S]*?<\/mw-slotset>/g,(d,p)=>(r.push(d),`<mw-hold i="${r.length-1}"${s.includes(p)?" mine":""}></mw-hold>`)),l=d=>d.replace(/<mw-hold i="(\d+)"( mine)?><\/mw-hold>/g,(p,u)=>r[Number(u)]),a="",c=i;for(;;){let d=c.search(/<mw-hold i="\d+" mine>/);if(d<0)break;let p=[...c.slice(0,d).matchAll(/<([a-zA-Z][\w-]*)\b[^>]*\sclass=(["'])([^"']*)\2[^>]*>/g)].filter(m=>m[3].split(/\s+/).includes(n.root)),u=p[p.length-1];if(!u)break;let h=u.index,f=kf(c,h,u[1]);if(f<=d)break;a+=l(c.slice(0,h))+o(l(c.slice(h,f))),c=c.slice(f)}return a+l(c)}function kf(e,t,o){let n=new RegExp(`<(/?)${o}\\b[^>]*>`,"gi");n.lastIndex=t;let s=0;for(let r=n.exec(e);r;r=n.exec(e))if(s+=r[1]?-1:1,s===0)return r.index+r[0].length;throw new Error(`no close for <${o}>`)}function Vb(e,t,o){let n=t.card,s=Object.entries(t.slots??{}).filter(([,f])=>f.template===n.template).map(([f])=>f);if(!s.some(f=>e.includes(`<mw-slotset n="${f}">`)))return e;let r=[],i=e.replace(/<mw-slotset n="([\w-]+)">[\s\S]*?<\/mw-slotset>/g,(f,m)=>(r.push(f),s.includes(m)?`{{slot:${m}}}<mw-hold i="${r.length-1}"></mw-hold>`:`<mw-hold i="${r.length-1}"></mw-hold>`)),l=Qr(i,t.id,[],n.openers),a=new Map(Object.entries(n.zones).map(([f,m])=>[m,f])),c=f=>{for(let m=f.length-1;m>=0;m--)for(let g of(/\sclass=(["'])([\s\S]*?)\1/.exec(f[m].open)?.[2]??"").split(/\s+/))if(a.has(g))return a.get(g)},d=new Map,p=(f,m)=>d.set(f,[...d.get(f)??[],m]),u={t:"el",open:l.open};for(let f of s){let m=c([u,...l.chains.get(f)??[]]);m&&o.set(f,m)}for(let[f,m]of l.openers){let g=pn(m.html,t.id)[0],v=c([u,...m.chain,...g&&g.t==="el"?[g]:[]]);v&&p(m.open,`data-mw-piece="${t.section}/${v}/${f}" data-mw-kind="${f}"`)}for(let[f,m]of Object.entries(n.zones)){let g=Jr(pn(i,t.id),m);g&&p(g.open,`data-mw-canvas="${t.section}/${f}" data-mw-canvas-pre`)}let h=i;for(let[f,m]of d)h=h.replace(f,f.replace(/^<[a-zA-Z][\w-]*/,g=>`${g} ${m.join(" ")}`));return h.replace(/\{\{slot:[\w-]+\}\}/g,"").replace(/<mw-hold i="(\d+)"><\/mw-hold>/g,(f,m)=>r[Number(m)])}function Sf(e,t,o,n){if(!e.slots)return t;let s=Ea(e,o),r=new Set;for(let[l,a]of Object.entries(s))for(let c of a.pieces)ke(c.id)||r.add(Tn(e.slots[l],c));for(let l of[o.canvas,...Object.values(o.zones??{})])for(let a of l?.pieces??[])a.block&&!a.hidden&&/^[\w-]+$/.test(a.block)&&r.add(a.block);let i=[...r].sort().map(n).filter(l=>l.trim());return i.length?[t,...i].join(`
`):t}function Cf(e,t,o){let n={...e.fields};if(!e.slots)return n;let s=Ea(e,t);for(let[r,i]of Object.entries(s))for(let l of i.pieces){if(ke(l.id))continue;let a=l.entry,c=typeof a=="string"?l.settings:void 0;for(let[d,p]of Object.entries(o(Tn(e.slots[r],l))??{}))c?.hide?.includes(d)||(n[d]=c?.labels?.[d]?{...p,label:c.labels[d]}:p);typeof a!="string"&&a.kind==="fact"&&(n[`field_${a.field}`]={label:`${a.label} (field ${a.field})`,kind:"text"})}return n}function Ef(e){return Object.values(e.covers??{}).some(t=>t?.fill==="field")}var $f=e=>e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;");function Lf(e){let t=Fn[e];return t.size==="large"?`<div class='button-large${e==="closed"?" closed":""}'>${t.label}</div>`:`<span class='button-small'>${t.label}</span>`}function jb(e,t){let o=Fn[e],n=$f(t?.words?.trim()||o.label),s=t?.emoji?.trim(),r=t&&s&&gi(s)?t.show:"words";if(r==="words"&&n===o.label)return Lf(e);let i=o.size==="large"?"div":"span",l=[o.size==="large"?"button-large":"button-small",e==="closed"?"closed":"","mw-btn",r==="emoji"?"mw-btn-emoji":""].filter(Boolean).join(" "),a=r==="words"?"":`<span class='mw-btn-icon' aria-hidden='true'>${$f(s)}</span>`,c=r==="emoji"?`<span class='mw-btn-sr'>${n}</span>`:r==="both"?` <span class='mw-btn-words'>${n}</span>`:n;return`<${i} class='${l}' data-mw-btn='${e}'>${a}${c}</${i}>`}function Af(e,t){if(!t)return e;for(let o of fi){let n=jb(o,t[o]),s=Lf(o);n!==s&&(e=Wb(e,s,n))}return e}function Wb(e,t,o){return e.split(t).join(o).split(t.replace(/'/g,'"')).join(o)}var Ub=/ ?data-mw-el="([^"]*)"(?=\s*\/?>)/g;function Mf(e,t){return t==="all"?e:e.replace(Ub,(o,n)=>t.has(n)?o:"")}function Tf(e,t,o,n={}){let s={};for(let y of Je){let b=e.parts[y].part,w=t.parts[b];if(!w)throw new Error(`Preview data for ${b} is not loaded`);if(w.manifest.section!==y)throw new Error(`${b} is a ${w.manifest.section} part, not ${y}`);s[y]=w}let r=e.layout?.page,i=$d(r);i&&(s.header={...s.header,manifest:Sa(s.header.manifest,r)});let l=Object.fromEntries(Je.map(y=>{let b=s[y];return[y,{manifest:b.manifest,css:Sf(b.manifest,b.css,Ms(e,y),w=>b.blocks[w]?.css??t.blocks?.[w]?.css??"")}]})),a=lf(e,l,{...t.base,wrapper:""}),c=y=>s[y].pages[o],d={...t.page.cores,"core-CSS":`<style>
${a.css}
</style>`};if(n.markPieces){let y=b=>`<mw-mark data-k="${b}" style="display:block;height:0;margin:0"></mw-mark>`;d["core-BOARD_HEADER"]=`${y("ad")}${d["core-BOARD_HEADER"]??""}${y("adend")}`,d["core-COPYRIGHT"]!==void 0&&(d["core-COPYRIGHT"]=`${y("cr")}${d["core-COPYRIGHT"]}${y("crend")}`)}let p=df(e.layout),u={};for(let y of["header","navigation"]){let b=Je.find(N=>s[N].manifest.slot===y),w=b?c(b)?.wrapper:void 0,k=w!==void 0&&b==="header"?w+i:w;if(!b||!k)continue;let $=s[b];u[y]=xf(k,"wrapper",$.manifest,Ms(e,b),N=>t.page.blocks?.[N]??$.blocks[N]?.html??t.blocks?.[N]?.html??"",n.markPieces).replaceAll("<!-- |g_id| -->","2")}let h=Ec(u,p),f=y=>h[y]!==void 0?Mn(h[y],e,d):"",m=Je.map(y=>{let b=c(y)?.crumbs;return b?Mn(b,e,d):""}).join(""),g=t.page.board.replace(/<mw-region s="(\w+)" i="(\d+)"><\/mw-region>/g,(y,b,w)=>{let k=c(b),$=k?.regions[Number(w)];if($===void 0)throw new Error(`${s[b].manifest.id} has no region ${w} on the ${o} page`);let N=b,P=Ca($,s[N].manifest,Ms(e,N),n.markPieces,G=>t.blocks?.[G]?.html);return Mn(Ec({r:P},p).r,e,k.values)}),v=Mn(t.page.shell,e,{...a.raw,...d,"core-BOARD":g,...af(e,s.navigation.manifest,{header:f("header"),navigation:f("navigation"),crumbs:m},n.markPieces),"license-comment":""});return v=Mf(v,n.inspect?"all":Am(e)),e.tokens.menuIcons||(v=xm(v)),v=Af(v,e.tokens.buttons),n.theme&&(v=v.replace("<html",`<html data-theme="${n.theme}"${n.extra?` data-mw-theme="x${n.extra}"`:""}`)),{html:v,issues:a.issues}}var Of="A-Za-z0-9_-",Pc=/(\sclass\s*=\s*)(["'])([^"']*)\2/gi,$a=/(<style\b[^>]*>)([\s\S]*?)(<\/style>)/gi;function Rf(e,t){return e.replace(/\/\*[\s\S]*?\*\/|url\([^)]*\)|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\.(-?[A-Za-z_][A-Za-z0-9_-]*)/g,(o,n)=>n?`.${t(n)}`:o)}function _f(e,t=Math.random){let o=new Set;for(let u of e.matchAll(Pc))for(let h of u[3].split(/\s+/))h&&o.add(h);let n=new Set,s=[];for(let u of e.matchAll($a)){Rf(u[2],h=>(n.add(h),h));for(let h of u[2].matchAll(/\[class\s*[*^$|~]?=\s*["']?([^"'\]]+)["']?\s*\]/g))s.push(h[1])}let r=e.replace($a,"").replace(Pc," "),i=u=>new RegExp(`(^|[^${Of}])${u.replace(/[-]/g,"\\-")}($|[^${Of}])`).test(r),l={},a=new Map,c=new Set([...o,...n]);for(let u of o){if(!n.has(u)||/^\d/.test(u)||s.some(f=>u.includes(f))||i(u))continue;let h;do h="x"+Math.floor(t()*36**5).toString(36).padStart(5,"0");while(c.has(h));c.add(h),a.set(u,h),l[h]=u}let d=u=>a.get(u)??u;return{html:e.replace(Pc,(u,h,f,m)=>`${h}${f}${m.split(/(\s+)/).map(d).join("")}${f}`).replace($a,(u,h,f,m)=>h+Rf(f,d)+m),map:l}}function Pf(e){return e.replace($a,(t,o,n,s)=>{let r=n.replace(/\/\*[\s\S]*?\*\/|url\([^)]*\)|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'/g,i=>i.startsWith("/*")?"":i);return o+r.replace(/\n\s*\n+/g,`
`).trim()+s})}var Gb={wrapper:"details for the whole page",cat_head:"category details",subf_head:"subforum details",forum_row:"forum details",redirect_row:"redirect forum details",topic_list_head:"topic list details",topic_row:"topic details",post_row:"post details",mini_profile:"the poster's details",profile:"profile details",memberlist_head:"member list details",memberlist_row:"member details",board_stats:"board stats"},Zb=["wrapper","profile","memberlist_row","mini_profile","post_row"],bo="Can't go here.";function La(e){return{fits:[...e.fits],...e.fields.length?{fields:!0}:{},...e.macros.some(t=>t.startsWith("<%"))?{frame:!0}:{}}}function Ic(e,t){if(e.fields&&!Zb.includes(t))return`${bo} Profile fields only show in posts, profiles, the member list and the page frame.`;if(e.frame)return`${bo} This piece only works in the page frame.`;let o=e.fits.find(s=>s!==t)??e.fits[0],n=o?Gb[o]:void 0;return n?`${bo} This piece shows ${n}.`:`${bo} This spot does not take this piece.`}var si=class extends Error{},de=e=>{throw new si(e)},Kb=(e,t)=>o=>{if(!o||!yr(o.slot))return!1;let n=e.parts[o.section]?.part;return!!n&&(!!e.layout?.canvases?.[`${n}/${o.slot}`]||!!t.canvases?.[`${n}/${o.slot}`])},Qe=e=>e==="navigation"?"menu bar":e==="header"?"header":e==="postRow"?"post":e==="index"?"forum row":e==="profile"?"profile":e==="topicList"?"topic row":e==="memberList"?"member row":e==="boardStats"?"board stats":"card",Xb=19,qb=.25,Yb=4,Jb=e=>ip(tt(e))/tt(e);function lo(e,t,o=gt){let n=e.parts[t]?.card,s=o===gt?"wrapper":n?Io(n,o):void 0;return Object.entries(e.parts[t]?.slots??{}).filter(([r,i])=>i.template===s&&!/^box-/.test(r)&&!i.list)}function qo(e,t,o){return ye(o)&&e.parts[t]?.slots[o.id]?"panel":e.parts[t]?.openers?.includes(o.id)&&(typeof o.entry=="string"?o.entry:o.entry.kind)===o.id?"menu":null}var Qb=(e,t,o=gt)=>o===gt?Object.entries(e.parts[t]?.slots??{}).filter(([n,s])=>s.template==="wrapper"&&!/^box-/.test(n)):lo(e,t,o);function Bc(e,t,o,n,s=gt){let r=e.parts[t]?.part;if(!r)return de("There is no part here");let i=`${r}/${s}`,l=e.layout?.canvases?.[i];!l&&s!==gt&&Fo(e.layout?.canvases,r).some(c=>wn(c,s))&&de(`The ${Qe(t)} has no ${Po[s]?.toLowerCase()??"such zone"}`);let a=l??(s===gt?tw(e,t,r,i,o,n):ew(e,t,r,s,o,n));return{key:i,part:r,section:t,zone:s,canvas:structuredClone(a)}}var Lt=(e,t,o,n)=>Bc(e,t.section,o,n,t.slot);function ew(e,t,o,n,s,r){let i=Ht.filter(d=>s.canvases?.[`${o}/${d}`]&&wn(d,n));if(!i.length||!s.parts[o]?.card)return de(`This ${Qe(t)} can't be placed freely yet`);if(!i.includes(n))return de(`The ${Qe(t)} has no such zone`);let l=Object.fromEntries(i.map(d=>[d,structuredClone(s.canvases[`${o}/${d}`])]));for(let d of r?.cells??[]){let p=l[n],u=p.pieces.find(f=>f.id===d.id),h=Ct({x:d.cell.c-1,y:d.cell.r-1,w:d.cell.w,h:d.cell.h},tt(p));u&&(u.frame={...h,...zo(u)?{h:u.frame.h}:{}})}let a=d=>i.find(p=>l[p].pieces.some(u=>u.id===d)),c=Object.fromEntries(i.map(d=>[d,[]]));for(let[d,p]of lo(s,o,n)){let u=no(e,t,p,d).pieces,h=u.map(f=>a(f.id)).find(Boolean)??p.default.map(a).find(Boolean)??i[0];for(let f of u){if(ke(f.id)||i.some(y=>c[y].some(b=>b.id===f.id)))continue;let m=a(f.id)??h,g=l[m].pieces.find(y=>y.id===f.id),v=Math.max(0,...l[m].pieces.map(y=>Bt(y.frame)),...c[m].map(y=>Bt(y.frame)));c[m].push({id:f.id,entry:structuredClone(f.entry),frame:g?{...g.frame}:Ct({x:0,y:v,w:12,h:4},tt(l[m])),...g?.ratio?{ratio:g.ratio}:{},...f.block?{block:f.block}:{},...f.settings?{settings:structuredClone(f.settings)}:{},...f.hidden?{hidden:!0}:{},...f.phone?{phone:{...f.phone}}:{},...f.layer?{layer:f.layer}:{}})}}for(let d of i)for(let p of l[d].pieces)qo(s,o,p)&&!c[d].some(u=>u.id===p.id)&&c[d].push(structuredClone(p));for(let d of i)for(let p of l[d].pieces)p.id.includes("~")&&!i.some(u=>c[u].some(h=>h.id===p.id))&&c[d].push(structuredClone(p));for(let[d]of lo(s,o,n))delete e.layout?.boxes[Vt(o,d)];e.layout??={boxes:{}},e.layout.canvases??={};for(let d of i)d!==n&&(e.layout.canvases[`${o}/${d}`]={pieces:c[d],...l[d].cols?{cols:l[d].cols}:{}});return{pieces:c[n],...l[n].cols?{cols:l[n].cols}:{}}}function tw(e,t,o,n,s,r){let i=s.canvases?.[n];if(!i)return de(`This ${Qe(t)} can't be placed freely yet`);let l=structuredClone(i);for(let p of r?.cells??[]){let u=l.pieces.find(f=>f.id===p.id),h=Ct({x:p.cell.c-1,y:p.cell.r-1,w:p.cell.w,h:p.cell.h},tt(l));u?u.frame=h:l.pieces.push({id:p.id,entry:p.id,frame:h})}let a=new Map(l.pieces.map(p=>[p.id,p])),c=[],d=Math.max(0,...l.pieces.map(p=>Bt(p.frame)));for(let[p,u]of lo(s,o))for(let h of no(e,t,u,p).pieces){if(ke(h.id)||c.some(g=>g.id===h.id))continue;let f=a.get(h.id),m=f?{...f.frame}:{x:0,y:d,w:12,h:4};f||(d+=4),c.push({id:h.id,entry:structuredClone(h.entry),frame:m,...f?.ratio?{ratio:f.ratio}:{},...h.block?{block:h.block}:{},...h.settings?{settings:structuredClone(h.settings)}:{},...h.hidden?{hidden:!0}:{},...h.phone?{phone:{...h.phone}}:{},...h.layer?{layer:h.layer}:{},...u.who?{who:u.who}:f?.who?{who:f.who}:{}})}for(let p of l.pieces)qo(s,o,p)&&!c.some(u=>u.id===p.id)&&c.push(structuredClone(p));for(let[p]of lo(s,o))delete e.layout?.boxes[Vt(o,p)];return{pieces:c,...l.cols?{cols:l.cols}:{}}}function If(e,t,o){let n=e.layout?.canvases?.[t];n&&(n.pieces=n.pieces.filter(s=>s.id!==o))}function it(e,t){e.layout??={boxes:{}},e.layout.canvases??={},e.layout.canvases[t.key]=t.canvas}function It(e,t){return e.canvas.pieces.find(o=>o.id===t)??de("That piece is gone")}function ow(e,t,o,n=gt){if(qo(e,t,o))return null;let s=Qb(e,t,n).map(([,r])=>Cr(e,r,o));return s.includes(null)?null:s[0]??"does not take it"}var Fc=(e,t,o)=>e.ratio?Math.max(1,Math.round(t*Jb(o)/e.ratio/gn)):void 0;function zf(e,t,o,n){let s=It(e,t),r=ye(s)?bn(e.canvas,t):[],i=s.frame;s.frame=Ct({...i,x:o,y:n},tt(e.canvas)),r.length||(s.frame=El(e.canvas,s.id,s.frame,zo(s)).frame);let l=s.frame.x-i.x,a=s.frame.y-i.y;for(let d of r){let p=It(e,d);p.frame=Ct({...p.frame,x:p.frame.x+l,y:p.frame.y+a},tt(e.canvas))}let c=e.canvas.pieces.filter(d=>d!==s&&!d.hidden&&!r.includes(d.id)&&ye(d)===ye(s)&&on(d,s)&&Ma(d.frame,s.frame)).map(Dt);c.length&&Math.max(...c)>=Dt(s)&&(s.layer=kr(s,Math.max(...c)+1),(s.layer===0||ye(s)&&s.layer===-1)&&delete s.layer)}var Nc=e=>new Set(e.canvas.pieces.map(t=>t.id));function Aa(e,t){let o=Nc(e);if(Ve(t)){if(!o.has(t))return t;for(let n=2;n<=Xb;n++)if(!o.has(`${t}~${n}`))return`${t}~${n}`;return de(`The ${Qe(e.section)} has this piece as many times as it can`)}for(let n=1;n<=Ss;n++)if(!o.has(`c${n}`))return`c${n}`;return de(`The ${Qe(e.section)} holds as many pieces as it can`)}function zc(e,t,o,n){n.kind!=="cell"&&de(`Drop it on the ${Qe(e.section)} where it shows`);let s=ow(t,e.part,o,e.zone);s&&de(`The ${Qe(e.section)} ${s}`),e.canvas.pieces.length>=Ss&&de(`The ${Qe(e.section)} holds as many pieces as it can`),zo(o)&&(e.zone==="top"||e.zone==="bottom")&&de(`The ${Po[e.zone].toLowerCase()} is for short pieces. Put this in a column.`);let r=n.cell;o.frame=Ct({x:r.c-1,y:r.r-1,w:r.w,h:Fc(o,r.w,e.canvas)??r.h},tt(e.canvas)),o.frame=El(e.canvas,o.id,o.frame,zo(o)).frame,o.layer=kr(o,Math.max(-1,...e.canvas.pieces.filter(i=>!i.hidden&&!ye(i)&&on(i,o)&&Ma(i.frame,o.frame)).map(Dt))+1),(o.layer===0||ye(o)&&o.layer===-1)&&delete o.layer,e.canvas.pieces.push(o)}var Ma=(e,t)=>e.x<t.x+t.w&&t.x<e.x+e.w&&e.y<t.y+t.h&&t.y<e.y+e.h;function nw(e,t){for(let[o,n]of Object.entries(e.parts))if(n)for(let s of[gt,...Ht]){let r=`${n.part}/${s}`,i=e.layout?.canvases?.[r]?.pieces.find(l=>l.id===`el:${t}`);if(i)return{section:o,key:r,piece:i}}return null}function sw(e,t,o,n,s=gt){let r=lo(t,n,s),i=t.elements?.[o.replace(/~\d{1,2}@/,"@")];if(r.some(([c])=>i?.inner?.includes(`${n}/${c}`)))return"That spot is inside it";let l=r.map(([c,d])=>$r(e,t,o,n,c,d));if(l.includes(null))return null;let a=l[0]??"";return a.startsWith("stays in")?"It stays with the rest of its template":a.startsWith("is read by a script")?"The skin's script looks for it where it is":"This part stays where it is"}function rw(e,t){let o=Lr(e,t);if(!o||!e.layout)return;let n=e.layout.boxes[o.key];n.pieces=n.pieces.filter(s=>s.id!==`el:${t}`),o.key.startsWith("el:")&&!n.pieces.length&&delete e.layout.boxes[o.key]}function Nf(e,t,o,n,s){let r=Kb(e,o),i="piece"in t?t.piece:void 0,l="target"in t?t.target:void 0;if(t.t==="dropEl"||t.t==="hideEl"||t.t==="showEl"){let a=nw(e,t.el);if(t.t==="dropEl"&&r(t.target.slot)){t.target.kind!=="cell"&&de(`Drop it on the ${Qe(t.target.slot.section)} where it shows`);let c=t.target,d=Lt(e,c.slot,o,c.fine);if(a&&a.key===d.key)return zf(d,`el:${t.el}`,c.cell.c-1,c.cell.r-1),it(e,d),!0;o.elements||de("This library cannot move elements");let p=sw(e,o,t.el,d.part,d.zone);p&&de(p),d.canvas.pieces.length>=Ss&&de(`The ${Qe(d.section)} holds as many pieces as it can`),a&&If(e,a.key,`el:${t.el}`),rw(e,t.el);let u={id:`el:${t.el}`,entry:jn,frame:Ct({x:c.cell.c-1,y:c.cell.r-1,w:c.cell.w,h:c.cell.h},tt(d.canvas))};return u.layer=kr(u,Math.max(-1,...d.canvas.pieces.filter(h=>!h.hidden&&!ye(h)&&Ma(h.frame,u.frame)).map(Dt))+1),u.layer===0&&delete u.layer,d.canvas.pieces.push(u),it(e,d),!0}return a?t.t==="dropEl"?(If(e,a.key,`el:${t.el}`),!1):((t.t==="hideEl"?a.piece.hidden:!a.piece.hidden)&&de(t.t==="hideEl"?"It is hidden already":"It shows already"),t.t==="hideEl"?a.piece.hidden=!0:delete a.piece.hidden,!0):!1}if(!r(i)&&!r(l?.slot)&&!(t.t==="reset"&&r(t.slot))&&t.t!=="fit"&&t.t!=="zone")return!1;switch(t.t){case"drop":{if(r(i)&&r(l.slot)){l.kind!=="cell"&&de(`Drop it on the ${Qe(l.slot.section)} where it shows`);let d=l;if(i.section!==l.slot.section||i.slot!==l.slot.slot){let u=Lt(e,i,o),h=It(u,i.id),f=i.section===l.slot.section&&wn(i.slot,l.slot.slot);qo(o,u.part,h)&&!f&&de(`This ${qo(o,u.part,h)} belongs to the ${Qe(u.section)}`);let m=Lt(e,l.slot,o,d.fine),g=Nc(m).has(h.id)?Aa(m,h.entry):h.id,v=typeof h.entry=="string"?h.entry:h.entry.kind,y=lo(o,m.part,m.zone).some(([,P])=>P.blocks[v]),b=lo(o,u.part,u.zone).find(([,P])=>P.blocks[v])?.[1],w=h.block??(y?void 0:b?.blocks[v]),k=lo(o,m.part,m.zone)[0]?.[1].template,$=b?.template;w&&k&&$&&k!==$&&!ke(h.id)&&!$i(o.scope??{},w,k,[$])&&de(bo);let N={...structuredClone(h),id:g,...w?{block:w}:{}};return delete N.layer,delete N.phone,u.canvas.pieces=u.canvas.pieces.filter(P=>P!==h),zc(m,o,N,l),it(e,u),it(e,m),!0}let p=Lt(e,i,o,d.fine);return zf(p,i.id,d.cell.c-1,d.cell.r-1),it(e,p),!0}if(r(l.slot)){let d=s(t.piece);d||de("That piece is gone");let p=Lt(e,l.slot,o,l.kind==="cell"?l.fine:void 0),u=typeof d.entry=="string"?d.entry:d.entry.kind,h=o.parts[e.parts[t.piece.section]?.part??""]?.slots[t.piece.slot],f=lo(o,p.part,p.zone).some(([,v])=>v.blocks[u]),m=d.block??(f?void 0:h?.blocks[u]),g={id:Aa(p,d.entry),entry:structuredClone(d.entry),frame:{x:0,y:0,w:1,h:1},...m?{block:m}:{},...d.settings?{settings:structuredClone(d.settings)}:{},...h?.who?{who:h.who}:{}};return zc(p,o,g,l),it(e,p),n({t:"remove",piece:t.piece}),!0}let a=Lt(e,i,o),c=It(a,i.id);return ke(c.id)?(a.canvas.pieces=a.canvas.pieces.filter(d=>d!==c),it(e,a),n({t:"dropEl",el:c.id.slice(3),target:l}),!0):(qo(o,a.part,c)&&de(`This ${qo(o,a.part,c)} belongs to the ${Qe(a.section)}`),a.canvas.pieces=a.canvas.pieces.filter(d=>d!==c),it(e,a),n({t:"add",entry:c.entry,...c.block?{block:c.block}:{},target:l}),!0)}case"add":{let a=Lt(e,t.target.slot,o,t.target.kind==="cell"?t.target.fine:void 0),c=structuredClone(t.entry),d=typeof c=="string"?c:c.kind,p=Vn[d],u=o.scope?.[t.block??""]?.who;return zc(a,o,{id:Aa(a,c),entry:c,frame:{x:0,y:0,w:1,h:1},...t.block?{block:t.block}:{},...p?{ratio:p.ratio}:{},...u?{who:u}:{}},t.target),it(e,a),!0}case"resize":{let a=Lt(e,t.piece,o,t.fine),c=It(a,t.piece.id),d=t.c??c.frame.x+1,p=t.r??c.frame.y+1,u=Ct({x:d-1,y:p-1,w:t.w,h:t.h},tt(a.canvas)),h=Fc(c,u.w,a.canvas);if(h&&(u=Ct({...u,h},tt(a.canvas))),ye(c)){let f=bn(a.canvas,c.id).map(m=>It(a,m).frame);if(f.length&&!f.every(m=>xl(m,u))){let m=Math.min(u.x,...f.map(b=>b.x)),g=Math.min(u.y,...f.map(b=>b.y)),v=Math.max(u.x+u.w,...f.map(b=>b.x+b.w)),y=Math.max(u.y+u.h,...f.map(b=>b.y+b.h));u=Ct({x:m,y:g,w:v-m,h:y-g},tt(a.canvas))}}return c.frame=u,it(e,a),!0}case"fit":{let a=e.parts[t.section]?.part;if(!a)return!0;for(let c of[gt,...Ht]){if(!e.layout?.canvases?.[`${a}/${c}`])continue;let d=Bc(e,t.section,o,void 0,c),p=d.canvas.pieces;for(let{id:u,h}of t.sizes){let f=p.find(g=>g.id===u);if(!f||zo(f)||!Number.isInteger(h)||h<=f.frame.h)continue;let m=f.frame;p=p.map(g=>g===f?{...g,frame:Ct({...m,h},tt(d.canvas))}:g),p=kl(p,u,m)}d.canvas.pieces=p.map(u=>({...u,frame:Ct(u.frame,tt(d.canvas))})),it(e,d)}return!0}case"who":{let a=Lt(e,t.piece,o),c=It(a,t.piece.id);return ye(c)&&de("A panel shows to everyone"),(c.who??null)===t.who&&de("It shows to them already"),t.who?c.who=t.who:delete c.who,it(e,a),!0}case"ratio":{let a=Lt(e,t.piece,o),c=It(a,t.piece.id);ye(c)&&de("A panel takes its shape from its frame");let d=c.frame;t.ratio===null?delete c.ratio:t.ratio>=qb&&t.ratio<=Yb?c.ratio=t.ratio:de("That shape is too narrow or too wide");let p=Fc(c,d.w,a.canvas);return p&&(c.frame=Ct({...d,h:p},tt(a.canvas)),a.canvas.pieces=kl(a.canvas.pieces,c.id,d).map(u=>({...u,frame:Ct(u.frame,tt(a.canvas))}))),it(e,a),!0}case"remove":{let a=Lt(e,t.piece,o),c=It(a,t.piece.id);return c.id==="post"&&a.zone!==gt&&de("Jcink needs the post text on every post, so it stays"),ke(c.id)||qo(o,a.part,c)==="menu"?c.hidden=!0:a.canvas.pieces=a.canvas.pieces.filter(d=>d!==c),ye(c)||(a.canvas.pieces=Rp(a.canvas.pieces,c)),it(e,a),!0}case"hide":case"show":{let a=Lt(e,t.piece,o),c=It(a,t.piece.id);return t.t==="hide"?c.hidden=!0:delete c.hidden,it(e,a),!0}case"layer":{let a=Lt(e,t.piece,o),c=It(a,t.piece.id),d=a.canvas.pieces.filter(g=>g!==c&&!g.hidden&&ye(g)===ye(c)).map(Dt),p=Dt(c),u=a.canvas.pieces.filter(g=>g!==c&&!g.hidden&&ye(g)===ye(c)&&on(g,c)&&Ma(g.frame,c.frame)).map(Dt),h=u.filter(g=>g>=p),f=u.filter(g=>g<=p);t.to==="forward"&&!h.length&&de("Nothing it overlaps is in front of it"),t.to==="backward"&&!f.length&&de("Nothing it overlaps is behind it");let m=t.to==="front"?Math.max(p,...d)+1:t.to==="back"?Math.min(p,...d)-1:t.to==="forward"?Math.min(...h)+1:Math.max(...f)-1;return c.layer=kr(c,Math.max(-mo,Math.min(mo,m))),it(e,a),!0}case"copy":{let a=Lt(e,t.piece,o),c=It(a,t.piece.id);qo(o,a.part,c)&&de(`This ${qo(o,a.part,c)} belongs to the ${Qe(a.section)}, so it can't be copied`);let d=Aa(a,c.entry);return a.canvas.pieces.push({...structuredClone(c),id:d,frame:Ct({...c.frame,x:c.frame.x+2,y:c.frame.y+2},tt(a.canvas))}),it(e,a),!0}case"settings":{let a=Lt(e,t.piece,o),c=It(a,t.piece.id);Ve(c.entry)||de("Edit this piece's words instead");let d=t.settings;if(!d||!d.hide?.length&&!(d.labels&&Object.keys(d.labels).length))delete c.settings;else{d.hide&&!d.hide.every(u=>/^\w+$/.test(u))&&de("Unknown fact"),d.labels&&!Object.entries(d.labels).every(([u,h])=>/^\w+$/.test(u)&&ho(h))&&de("A label needs 1 to 40 characters, with no < or >");let p={};d.hide?.length&&(p.hide=[...d.hide]),d.labels&&Object.keys(d.labels).length&&(p.labels={...d.labels}),c.settings=p}return it(e,a),!0}case"phoneHide":{let a=Lt(e,t.piece,o),c=It(a,t.piece.id);return t.hide?c.phone={...c.phone,hide:!0}:c.phone&&(delete c.phone.hide,Object.keys(c.phone).length||delete c.phone),it(e,a),!0}case"phoneOrder":{let a=Lt(e,t.piece,o),c=It(a,t.piece.id);c.phone?.hide&&de("It does not show on phones");let d=new Map(a.canvas.pieces.map(v=>[v.id,v])),p=Ro(a.canvas).filter(v=>!d.get(v).phone?.hide),u=p.indexOf(c.id),h=t.dir==="up"?u-1:u+1;(h<0||h>=p.length)&&de(t.dir==="up"?"It is first on phones already":"It is last on phones already"),[p[u],p[h]]=[p[h],p[u]];let f={...a.canvas,pieces:a.canvas.pieces.map(v=>({...v,...v.phone?{phone:{...v.phone.hide?{hide:!0}:{}}}:{}}))},g=Ro(f).filter(v=>!d.get(v).phone?.hide).every((v,y)=>p[y]===v);for(let v of a.canvas.pieces){let y=p.indexOf(v.id),b={...v.phone?.hide?{hide:!0}:{},...!g&&y>=0?{order:y}:{}};b.hide||b.order!==void 0?v.phone=b:delete v.phone}return it(e,a),!0}case"split":{let a=Lt(e,t.piece,o),c=It(a,t.piece.id),d=typeof c.entry=="string"?Nn[c.entry]:void 0;d||de("This piece does not split");let p=new Set(lo(o,a.part,a.zone).flatMap(([,g])=>g.kinds)),u=Nc(a),h=d.filter(g=>p.has(g)&&!u.has(g));h.length||de("Nothing to split into here"),c.frame.w<h.length&&de(`Make it at least ${h.length} columns wide first`);let f=Math.floor(c.frame.w/h.length),m=h.map((g,v)=>({id:g,entry:g,frame:{...c.frame,x:c.frame.x+v*f,w:v===h.length-1?c.frame.w-v*f:f},...c.layer?{layer:c.layer}:{},...c.phone?.hide?{phone:{hide:!0}}:{}}));return a.canvas.pieces.splice(a.canvas.pieces.indexOf(c),1,...m),it(e,a),!0}case"zone":return iw(e,t.section,t.op,o),!0;case"reset":{let a=e.parts[t.slot.section]?.part;if(a)for(let c of[gt,...Ht])delete e.layout?.canvases?.[`${a}/${c}`];return e.layout?.canvases&&!Object.keys(e.layout.canvases).length&&delete e.layout.canvases,!0}default:return de("It places its pieces freely already")}}var Ff=5;function iw(e,t,o,n){let s=e.parts[t]?.part;if(!s||!n.parts[s]?.card)return de(`This ${Qe(t)} has no zones`);if(!Fo(e.layout?.canvases,s).some(d=>d!=="mini")){let d=Ht.find(p=>p!=="mini"&&n.canvases?.[`${s}/${p}`]);if(!d)return de(`This ${Qe(t)} can't be placed freely yet`);it(e,Bc(e,t,n,void 0,d))}let r=e.layout.canvases,i=d=>`${s}/${d}`,l=oo.filter(d=>r[i(d)]),a=Li(r,s),c=(d,p)=>d.forEach((u,h)=>r[i(u)]=Fp(r[i(u)],p[h]));switch(o.op){case"addColumn":{if(l.length>=oo.length)return de(`A ${Qe(t)} has at most ${oo.length} columns`);let d=a.indexOf(Math.max(...a)),p=Math.floor(a[d]/2);if(p<_o)return de("No column is wide enough to share");let u=oo.filter(v=>!r[i(v)]),h=l[l.length-1],f=u.find(v=>!h||v>h)??u[0];r[i(f)]={pieces:[],height:Ff};let m=oo.filter(v=>r[i(v)]),g=m.map(v=>v===f?p:v===l[d]?a[d]-p:a[l.indexOf(v)]);c(m,g);return}case"removeColumn":{let d=l.indexOf(o.zone);if(d<0)return de("That column is gone");if(l.length===1)return de(`A ${Qe(t)} needs at least one column`);let p=l[d>0?d-1:1],u=r[i(l[d])],h=r[i(p)];if(u.pieces.some(v=>h.pieces.some(y=>y.id===v.id)))return de("The column beside it holds the same piece");let f=Math.max(0,...h.pieces.map(v=>Bt(v.frame))),m=Math.min(...u.pieces.map(v=>v.frame.y),1/0);h.pieces=[...h.pieces,...u.pieces.map(v=>({...v,frame:{...v.frame,y:v.frame.y-(Number.isFinite(m)?m:0)+f}}))],delete r[i(l[d])];let g=l.filter((v,y)=>y!==d);c(g,g.map(v=>a[l.indexOf(v)]+(v===p?a[d]:0)));return}case"width":{let d=l.indexOf(o.zone);if(d<0)return de("That column is gone");if(l.length===1)return de(`One column fills the ${Qe(t)}`);let p=Math.round(o.cols)-a[d],u=d<l.length-1?Cl(a,d,p):Cl(a,d-1,-p);if(u.every((h,f)=>h===a[f]))return de(`Each column is at least ${_o} of ${Es} wide`);c(l,u);return}case"bar":{let d=i(o.bar);if(o.show){if(r[d])return de("It shows already");r[d]={pieces:[],height:Ff};return}let p=r[d];if(!p)return de("It is hidden already");if(p.pieces.some(u=>!u.hidden))return de(`Move its pieces out first: only an empty ${Po[o.bar].toLowerCase()} can be hidden`);delete r[d];return}}}var Oa=class extends Error{},fe=e=>{throw new Oa(e)};function ct(e){let t=e.entry;return typeof t=="string"?Jt[t]??vi[t]??t:t.kind==="link"?`Link "${t.label}"`:t.kind==="fact"?`Fact "${t.label}"`:"Your words"}function Wc(e,t,o){let n=structuredClone(e),s=[],r=new Set;try{Ta(n,t,go(n,o),s,r)}catch(l){if(l instanceof Oa||l instanceof si||Vp(l))return{ok:!1,reason:l.message};throw l}let i=zi(n,o,r);return i.length?{ok:!1,reason:i[0]}:{ok:!0,spec:n,notes:s}}function Bf(e,t,o){let n=/^slot:([^/]+)\/([\w-]+)$/.exec(o);if(!n)return null;let s=t.parts[n[1]]?.section;return s&&e.parts[s]?.part===n[1]?{section:s,slot:n[2]}:null}function Dc(e,t,o){let n=o(e.layout?.boxes[t]?.pieces??[]);Sr(e,t,n.length?{pieces:n}:null)}function yt(e,t,o,n){let s=e.parts[t.section],r=s&&o.parts[s.part]?.slots[t.slot];if(!s||!r)return fe(`There is no spot "${t.slot}" here`);let i=Bo(t.section,r.template);return n.add(i),{spec:e,ref:t,pick:s,def:r,a:structuredClone(no(e,t.section,r,t.slot)),component:i,lib:o}}function xt(e){let t=e.a;if(t.grid){let o=t.pieces.filter(n=>!n.hidden).sort((n,s)=>vn(n.cell,s.cell));t.pieces=[...o,...t.pieces.filter(n=>n.hidden)]}for(let o of t.pieces)o.layer===0&&delete o.layer;Sr(e.spec,Vt(e.pick.part,e.ref.slot),JSON.stringify(t)===JSON.stringify(Do(e.def))?null:t)}function Vc(e){e.a.grid||(e.a.lined&&fe("This spot keeps its pieces in a line. Turn on Place freely first."),e.a=Er(e.a,e.def))}function jf(e,t){let o=e.a.grid;if(!(!t||!o||o.fine)){Number.isInteger(t.rows)&&t.rows>=1&&t.rows<=Ge||fe("That place is outside the grid");for(let n of e.a.pieces){let s=t.cells.find(l=>l.id===n.id)?.cell;if(!n.cell||!s)continue;let r=Math.round(s.r),i=Math.round(s.h);r>=1&&i>=1&&r+i-1<=Ge||fe("That place is outside the grid"),n.cell={...n.cell,r,h:i}}e.a.grid={...o,rows:t.rows,fine:!0}}}var Wf=e=>e.reduce((t,o)=>o.cell&&!o.hidden?Math.max(t,o.cell.r+o.cell.h-1):t,0),jc=(e,t)=>e.section===t.section&&e.slot===t.slot;function Ao(e,t){let o=e.a.pieces.findIndex(s=>s.id===t);if(o<0)return fe("That piece is not in this spot");let n=e.a.pieces[o];return{list:n.hidden?"held":"pieces",i:o,piece:n}}function Df(e){return e.filter(o=>!o.hidden&&!o.phone?.hide).map((o,n)=>({p:o,k:o.phone?.order??n,i:n})).sort((o,n)=>o.k-n.k||o.i-n.i).map(o=>o.p)}function Hf(e,t){let o=t.every((n,s)=>n===e.filter(r=>!r.hidden&&!r.phone?.hide)[s]);for(let n=0;n<e.length;n++){let s=e[n],r=t.indexOf(s),i={...s.phone?.hide?{hide:!0}:{},...!o&&r>=0?{order:r}:{}},l={...s};i.hide||i.order!==void 0?l.phone=i:delete l.phone,e[n]=l;let a=t.indexOf(s);a>=0&&(t[a]=l)}}function Vf(e,t){let o=Ao(e,t);e.a.pieces.splice(o.i,1);let{cell:n,hidden:s,layer:r,phone:i,...l}=o.piece;return i?.hide?{...l,phone:{hide:!0}}:l}function Hc(e,t,o){e.a.pieces.some(l=>l.id===t.id)&&fe(`${ct(t)} is already in this spot`);let n=ke(t.id)?aw(e,t.id.slice(3)):lw(e.lib,e.def,t);if(n&&fe(n),o.kind==="insert"){e.a.grid&&fe("This spot places pieces freely. Drop it on the cells.");let l=e.a.pieces.filter(d=>!d.hidden),a=Math.max(0,Math.min(l.length,Math.round(o.index))),c=a<l.length?e.a.pieces.indexOf(l[a]):e.a.pieces.length;e.a.pieces.splice(c,0,t);return}Vc(e),jf(e,o.fine);let s=Si(o.cell,e.a.grid.cols),r=o.cell;if(!s||s.c!==r.c||s.w!==r.w||s.r!==r.r||s.h!==r.h||s.r+s.h-1>Ge)return fe("That place is outside the grid");let i=Gf(e.a.pieces,s);e.a.pieces.push({...t,cell:s,...i?{layer:i}:{}})}function aw(e,t){let o=$r(e.spec,e.lib,t,e.pick.part,e.ref.slot,e.def);return o?o.startsWith("cannot go in")?Ic({fits:e.lib.elements?.[t.replace(/~\d{1,2}@/,"@")]?.fits??[]},e.def.template):o.startsWith("stays in")?`${bo} It stays with the rest of its template.`:o==="cannot move inside itself"?`${bo} That spot is inside it.`:o.startsWith("is read by a script")?`${bo} The skin's script looks for it where it is.`:`${bo} This part stays where it is.`:null}function lw(e,t,o){if(!Cr(e,t,o))return null;let n=fo(t,o),s=n?e.scope?.[n]:void 0;return s?Ic(La(s),t.template):`${bo} This spot does not take ${ct(o)}.`}function Uf(e,t){return(jt(e.spec,e.lib).get(e.component)??[]).flatMap(n=>n.arrangement.pieces.filter(s=>!(t&&jc(n,t.slot)&&s.id===t.id)))}function cw(e,t,o,n,s){let r=pt(e.entry),i=fo(t.def,e),{block:l,...a}=e,c=o.def.blocks[r]?a:{...a,...i?{block:i}:{}};fo(o.def,c)!==i&&c.settings&&(delete c.settings,s.push(`${ct(c)} takes this spot's look, so its settings start fresh`));let d=Uf(o,{slot:n,id:n.id});if(d.some(p=>p.id===c.id)){let p=Ve(c.entry)?Pi(d,r):_i(d);if(!p)return fe(`This part of the skin has ${ct(c)} as many times as it can`);c.id=p}return c}function dw(e,t){let o=e.grid.cols,n=e.pieces.filter(r=>!r.hidden&&r.cell).map(r=>r.cell),s={...t,c:t.c+t.w};return s.c+s.w-1<=o&&!n.some(r=>Dn(r,s))?s:{...t,r:Math.min(Ge-t.h+1,Wf(e.pieces)+1)}}function Gf(e,t){let o=e.filter(n=>!n.hidden&&n.cell&&Dn(n.cell,t));return o.length?Math.min(mo,Math.max(...o.map(n=>n.layer??0))+1):0}function pw(e,t,o,n,s){let r=Math.floor(t/e),i=1;return Array.from({length:e},(l,a)=>{let c=a===e-1?t-i+1:r,d={c:i,w:c,r:o,h:1};return n&&(d.x=n),s&&(d.y=s),i+=c,d})}function Ta(e,t,o,n,s){if(!Nf(e,t,o,i=>Ta(e,i,o,n,s),i=>{let l=e.parts[i.section],a=l&&o.parts[l.part]?.slots[i.slot];return a?no(e,i.section,a,i.slot).pieces.find(c=>c.id===i.id)??null:null}))switch(t.t){case"ratio":return fe("Pick its shape in Style. Only pieces on a canvas keep a shape of their own");case"who":return fe("Only pieces on a canvas pick who sees them");case"region":case"size":case"sideWidth":case"addBox":case"removeBox":return Hp(e,t,o,n);case"drop":{let i=yt(e,t.piece,o,s),l=jc(t.piece,t.target.slot),a=l?i:yt(e,t.target.slot,o,s),c=Vf(i,t.piece.id),d=l||ke(c.id)?c:cw(c,i,a,t.piece,n);Hc(a,d,t.target),xt(i),l||xt(a);return}case"add":{let i=yt(e,t.target.slot,o,s),l=structuredClone(t.entry);Ve(l)||(l.kind==="link"?ho(l.label)&&ys(l.href):l.kind==="fact"?ho(l.label)&&Number.isInteger(l.field)&&l.field>0:xs(l.text))||fe("That piece needs its words checked");let a=jt(e,o).get(i.component)??[],c=pt(l),{kept:d,drawn:p}=$l(e,a),u=[...Ts(d),...p.map(g=>({id:g,entry:g}))],h=Ve(l)?Pi(u,c):_i(u);if(!h)return fe(`This part of the skin has ${ct({entry:l})} as many times as it can`);let f=i.def.blocks[c]?void 0:t.block??a.map(g=>g.def.blocks[c]).find(g=>g);Hc(i,{id:h,entry:l,...f?{block:f}:{}},t.target),xt(i);return}case"copy":{let i=yt(e,t.piece,o,s),l=Ao(i,t.piece.id);l.list!=="pieces"&&fe("Show it first");let a=fo(i.def,l.piece);a&&o.scope?.[a]?.copyable===!1&&fe(`${ct(l.piece)} holds a spot of its own, so it can't be copied`);let c=Uf(i),d=Ve(l.piece.entry)?Pi(c,pt(l.piece.entry)):_i(c);if(!d)return fe(`This part of the skin has ${ct(l.piece)} as many times as it can`);let{cell:p,layer:u,hidden:h,...f}=structuredClone(l.piece),m={...f,id:d};if(i.a.grid&&p){let g=dw(i.a,p),v=Gf(i.a.pieces,g);i.a.pieces.push({...m,cell:g,...v?{layer:v}:{}})}else i.a.pieces.splice(l.i+1,0,m);n.push(`${ct(m)} copied`),xt(i);return}case"resize":{let i=yt(e,t.piece,o,s);Vc(i),jf(i,t.fine);let l=Ao(i,t.piece.id);l.list!=="pieces"&&fe("Show it first");let a=l.piece.cell,c={...a,c:Math.round(t.c??a.c),r:Math.round(t.r??a.r),w:Math.round(t.w),h:Math.round(t.h)};(c.c<1||c.r<1)&&fe("It does not fit there"),(c.w<1||c.h<1||c.c+c.w-1>i.a.grid.cols||c.r+c.h-1>Ge)&&fe("It does not fit there"),l.piece.cell=c,xt(i);return}case"align":{let i=yt(e,t.piece,o,s);Vc(i);let l=Ao(i,t.piece.id);l.list!=="pieces"&&fe("Show it first");let a={...l.piece.cell};for(let c of["x","y"]){if(!(c in t))continue;let d=t[c];d===void 0?delete a[c]:xo.includes(d)?a[c]=d:fe("Unknown line-up")}l.piece.cell=a,xt(i);return}case"remove":{let i=yt(e,t.piece,o,s);if(ke(t.piece.id)){let l=Ao(i,t.piece.id);i.a.pieces[l.i]={...l.piece,hidden:!0}}else Vf(i,t.piece.id);xt(i);return}case"dropEl":{if(!o.elements)return fe("This library cannot move elements");let i=Lr(e,t.el),l=i&&Bf(e,o,i.key);if(l)return Ta(e,{t:"drop",piece:{...l,id:`el:${t.el}`},target:t.target},o,n,s);i&&Dc(e,i.key,c=>c.filter(d=>d.id!==`el:${t.el}`));let a=yt(e,t.target.slot,o,s);Hc(a,{id:`el:${t.el}`,entry:jn},t.target),xt(a);return}case"hideEl":case"showEl":{let i=Lr(e,t.el),l=i&&Bf(e,o,i.key);if(l)return Ta(e,{t:t.t==="hideEl"?"hide":"show",piece:{...l,id:`el:${t.el}`}},o,n,s);let a=`el:${t.el}`;if(t.t==="showEl"){if(!i)return fe("It shows already");Dc(e,i.key,d=>d.filter(p=>p.id!==a));return}if(i)return fe("It is hidden already");if(!o.elements?.[t.el.replace(/~\d{1,2}@/,"@")]?.movable)return fe("This part stays where it is");let c=t.el.replace(/\.\d+$/,"");if(c===t.el)return fe("Hide the whole piece instead");Dc(e,`el:${c}`,d=>[...d,{id:a,entry:jn,hidden:!0}]);return}case"hide":case"show":{let i=yt(e,t.piece,o,s),l=Ao(i,t.piece.id);if(l.list==="held"==(t.t==="hide"))return fe(t.t==="hide"?"It is hidden already":"It shows already");let a={...l.piece};t.t==="hide"?a.hidden=!0:(delete a.hidden,i.a.grid&&(!a.cell||a.cell.c+a.cell.w-1>i.a.grid.cols)&&(a.cell={c:1,w:i.a.grid.cols,r:Math.min(Ge,Wf(i.a.pieces)+1),h:1})),i.a.pieces[l.i]=a,xt(i);return}case"layer":{let i=yt(e,t.piece,o,s);if(!i.a.grid)return fe("Only pieces placed freely stack");let l=Ao(i,t.piece.id);l.list!=="pieces"&&fe("Show it first");let a=l.piece.layer??0,c=i.a.pieces.filter(u=>u!==l.piece&&!u.hidden).map(u=>u.layer??0),d={front:Math.max(a,...c.map(u=>u+1)),back:Math.min(a,...c.map(u=>u-1)),forward:a+1,backward:a-1}[t.to],p=Math.max(-mo,Math.min(mo,d));if(p===a)return fe(t.to==="front"||t.to==="forward"?"It is on top already":"It is at the back already");l.piece.layer=p,xt(i);return}case"phoneHide":{let i=yt(e,t.piece,o,s),l=Ao(i,t.piece.id);if(l.list==="held")return fe("It is hidden everywhere already");if(!!l.piece.phone?.hide===t.hide)return fe(t.hide?"It is hidden on phones already":"It shows on phones already");let a={...l.piece};t.hide?a.phone={hide:!0}:delete a.phone,i.a.pieces[l.i]=a,Hf(i.a.pieces,Df(i.a.pieces)),xt(i);return}case"phoneOrder":{let i=yt(e,t.piece,o,s),l=Ao(i,t.piece.id);if(l.list==="held"||l.piece.phone?.hide)return fe("It does not show on phones");let a=Df(i.a.pieces),c=a.indexOf(l.piece),d=t.dir==="up"?c-1:c+1;if(d<0||d>=a.length)return fe(t.dir==="up"?"It is first on phones already":"It is last on phones already");[a[c],a[d]]=[a[d],a[c]],Hf(i.a.pieces,a),xt(i);return}case"freeUp":{let i=yt(e,t.slot,o,s);if(i.a.grid)return fe("This spot already places pieces freely");let{lined:l,...a}=i.a;i.a=Er(a,i.def),xt(i);return}case"lineUp":{let i=yt(e,t.slot,o,s);if(!i.a.grid&&i.a.lined)return fe("This spot already keeps its pieces in a line");let l=({cell:c,layer:d,...p})=>p,a=i.a.pieces.filter(c=>!c.hidden);i.a.grid&&a.sort((c,d)=>vn(c.cell,d.cell)),i.a={pieces:[...a.map(l),...i.a.pieces.filter(c=>c.hidden).map(l)],lined:!0},xt(i);return}case"finer":{let i=yt(e,t.slot,o,s);if(!i.a.grid)return fe("Turn on Place freely first");if(i.a.grid.cols*2>en)return fe("The grid is as fine as it goes");i.a.grid={...i.a.grid,cols:i.a.grid.cols*2};for(let l of i.a.pieces)l.cell&&(l.cell={...l.cell,c:l.cell.c*2-1,w:l.cell.w*2});xt(i);return}case"split":{let i=yt(e,t.piece,o,s),l=Ao(i,t.piece.id);l.list!=="pieces"&&fe("Show it first");let a=pt(l.piece.entry),c=Nn[a];if(!c)return fe(`${ct(l.piece)} does not split`);let d=jt(e,o).get(i.component)??[],p=new Set(Ts(d).map(h=>h.id)),u=c.filter(h=>i.def.kinds.includes(h)&&!p.has(h));if(u.length||fe("Nothing to split into here"),i.a.grid){let h=l.piece.cell;h.w<u.length&&fe(`Make it at least ${u.length} columns wide first`);let f=pw(u.length,h.w,h.r,"start").map(m=>({...m,c:m.c+h.c-1,h:h.h}));i.a.pieces.splice(l.i,1,...u.map((m,g)=>({id:m,entry:m,cell:f[g]})))}else i.a.pieces.splice(l.i,1,...u.map(h=>({id:h,entry:h})));xt(i);return}case"settings":{let i=yt(e,t.piece,o,s),l=Ao(i,t.piece.id);Ve(l.piece.entry)||fe("Edit this piece's words instead");let a=t.settings;if(!a||!a.hide?.length&&!(a.labels&&Object.keys(a.labels).length))delete l.piece.settings;else{a.hide&&!a.hide.every(d=>/^\w+$/.test(d))&&fe("Unknown fact"),a.labels&&!Object.entries(a.labels).every(([d,p])=>/^\w+$/.test(d)&&ho(p))&&fe("A label needs 1 to 40 characters, with no < or >");let c={};a.hide?.length&&(c.hide=[...a.hide]),a.labels&&Object.keys(a.labels).length&&(c.labels={...a.labels}),l.piece.settings=c}xt(i);return}case"box":{let i=yt(e,t.slot,o,s);if(!i.a.grid)return fe("Turn on Place freely first");let l={...i.a.grid},a=t.box,c=(d,p,u)=>d===void 0||Number.isInteger(d)&&d>=p&&d<=u;if((!c(a.cols,1,en)||!c(a.rows,1,Ge)||!c(a.gapX,0,ks)||!c(a.gapY,0,ks)||!c(a.rowMin,0,yi))&&fe("That setting is out of range"),a.rows!==void 0&&(l.rows=a.rows),"rows"in a&&a.rows===void 0&&delete l.rows,a.gapX!==void 0&&(l.gapX=a.gapX),a.gapY!==void 0&&(l.gapY=a.gapY),a.rowMin!==void 0&&(l.rowMin=a.rowMin),a.cols!==void 0&&a.cols!==l.cols){let d=l.cols,p=a.cols,u=h=>{let f=Math.min(p,Math.floor((h.c-1)*p/d)+1),m=Math.max(1,Math.min(p-f+1,Math.round(h.w*p/d)));return{...h,c:f,w:m}};l.cols=p;for(let h of i.a.pieces)h.cell&&(h.cell=u(h.cell))}i.a.grid=l,xt(i);return}case"reset":{let i=yt(e,t.slot,o,s),l=(jt(e,o).get(i.component)??[]).filter(h=>!jc(h,t.slot)),a=new Map;for(let h of jt(e,o).get(i.component)??[])for(let f of h.def.default)a.set(f,(a.get(f)??0)+1);let c=new Map;for(let h of Ts(l))Ve(h.entry)&&c.set(h.id,(c.get(h.id)??0)+1);let d=Do(i.def),p=h=>(c.get(h.id)??0)<Math.max(1,a.get(h.id)??0),u=d.pieces.filter(h=>!p(h));for(let h of u)n.push(`${ct(h)} stays where you put it`);i.a={...d,pieces:d.pieces.filter(p)},xt(i);return}}}var Te=(e,t={},...o)=>{let n=document.createElement(e);for(let[s,r]of Object.entries(t))n.setAttribute(s,r);return n.append(...o),n},uw=e=>e.replace(/^mwb?-/,"").replace(/[-_]+/g," ").replace(/^./,t=>t.toUpperCase());function ri(e,t){let o=Ii(e,t);return o?.cls?uw(o.cls.split(/\s+/)[0]):o?.tag?`${o.tag} element`:"Element"}var un=(e,t)=>ke(t.id)?ri(e,t.id.slice(3)):ct(t);function Uc(e,t,o,n){let s=Te("div",{class:"tune-layers",role:"tree","aria-label":"Layers"});e.append(s);let r=()=>{s.replaceChildren();let i=jt(o.spec(),n).get(t)??[],l=o.selected(),a=(p,u)=>{let h=o.dispatch(p);if(!h.ok){u.append(Te("p",{class:"tune-note tune-slot-error",role:"alert"},h.reason));return}r()},c=new Set;for(let{section:p,slot:u,def:h,arrangement:f}of i){c.add(h.template);let m=Te("li",{role:"treeitem","aria-expanded":"true",class:"tune-layers-box"},Te("span",{class:"tune-layers-label"},h.label)),g=Te("ul",{role:"group"});if(m.append(g),o.phone){let y=h.kinds.filter(b=>!yo.includes(b));if(y.length){let b=Te("select",{class:"tune-layers-add","aria-label":`Add a piece to ${h.label}`},Te("option",{value:""},"Add a piece\u2026"),...y.map(w=>Te("option",{value:w},ct({entry:w}))));b.addEventListener("change",()=>{let w=b.value;if(!w)return;let k=No(f),$=f.grid?{kind:"cell",slot:{section:p,slot:u},cell:{c:1,w:f.grid.cols,r:Math.min(Ge,k.reduce((N,P)=>Math.max(N,P.cell?P.cell.r+P.cell.h-1:0),0)+1),h:1}}:{kind:"insert",slot:{section:p,slot:u},index:k.length};a({t:"add",entry:w,target:$},m)}),m.insertBefore(b,g)}}let v=No(f);f.grid&&v.sort((y,b)=>vn(y.cell,b.cell));for(let y of v){let b={section:p,slot:u,id:y.id},w=`${p}/${u}/${y.id}`,k=Te("li",{role:"treeitem",class:"tune-layers-row","data-piece":w});l===w&&k.setAttribute("aria-selected","true");let $=Te("button",{type:"button",class:"tune-link"},un(n,y));$.addEventListener("click",()=>o.select(b));let N=Te("button",{type:"button",class:"pv-btn tune-small","aria-label":`Hide ${un(n,y)}`},"Hide");if(N.addEventListener("click",()=>a(ke(y.id)?{t:"hideEl",el:y.id.slice(3)}:{t:"hide",piece:b},k)),k.append($,N),!ke(y.id)){let P=un(n,y),G=!!y.phone?.hide,K=Te("button",{type:"button",class:"pv-btn tune-small","aria-pressed":String(G),"aria-label":`${G?"Show":"Hide"} ${P} on phones`},G?"Show on phones":"Hide on phones");if(K.addEventListener("click",()=>a({t:"phoneHide",piece:b,hide:!G},k)),k.append(K),!G){let le=Te("button",{type:"button",class:"pv-btn tune-small","aria-label":`Move ${P} up on phones`},"Phone \u2191");le.addEventListener("click",()=>a({t:"phoneOrder",piece:b,dir:"up"},k));let ze=Te("button",{type:"button",class:"pv-btn tune-small","aria-label":`Move ${P} down on phones`},"Phone \u2193");ze.addEventListener("click",()=>a({t:"phoneOrder",piece:b,dir:"down"},k)),k.append(le,ze)}if(o.phone&&(Ve(y.entry)||ko.test(y.id))){let le=Te("button",{type:"button",class:"pv-btn tune-small","aria-label":`Copy ${P}`},"Copy");le.addEventListener("click",()=>a({t:"copy",piece:b},k)),k.append(le)}}if(f.grid&&!o.phone){let P=Te("button",{type:"button",class:"pv-btn tune-small","aria-label":`Bring ${un(n,y)} forward`},"\u2191");P.addEventListener("click",()=>a({t:"layer",piece:b,to:"forward"},k));let G=Te("button",{type:"button",class:"pv-btn tune-small","aria-label":`Send ${un(n,y)} back`},"\u2193");G.addEventListener("click",()=>a({t:"layer",piece:b,to:"backward"},k)),k.append(P,G)}if(As.test(y.id)||ko.test(y.id)){let P=Te("button",{type:"button",class:"pv-btn tune-small","aria-label":`Delete ${un(n,y)}`},"Delete");P.addEventListener("click",()=>a({t:"remove",piece:b},k)),k.append(P)}g.append(k)}for(let y of So(f)){let b={section:p,slot:u,id:y.id},w=Te("li",{role:"treeitem",class:"tune-layers-row tune-layers-hidden","data-piece":`${p}/${u}/${y.id}`}),k=Te("button",{type:"button",class:"pv-btn tune-small","aria-label":`Show ${un(n,y)}`},"Show");k.addEventListener("click",()=>a(ke(y.id)?{t:"showEl",el:y.id.slice(3)}:{t:"show",piece:b},w)),w.append(Te("span",{},`${un(n,y)} (hidden)`),k),g.append(w)}s.append(m)}let d=[];for(let[p,u]of Object.entries(o.spec().layout?.boxes??{}))if(p.startsWith("el:"))for(let h of So(u)){let f=Ii(n,h.id.slice(3));f&&f.fits.some(m=>c.has(m))&&d.push(h.id.slice(3))}if(d.length){let p=Te("li",{role:"treeitem","aria-expanded":"true",class:"tune-layers-box"},Te("span",{class:"tune-layers-label"},"Hidden parts")),u=Te("ul",{role:"group"});for(let h of d){let f=Te("li",{role:"treeitem",class:"tune-layers-row tune-layers-hidden","data-el":h}),m=Te("button",{type:"button",class:"pv-btn tune-small","aria-label":`Show ${ri(n,h)}`},"Show");m.addEventListener("click",()=>a({t:"showEl",el:h},f)),f.append(Te("span",{},`${ri(n,h)} (hidden)`),m),u.append(f)}p.append(u),s.append(p)}};return r(),e.append(Te("p",{class:"tune-note"},"Phone \u2191 and Phone \u2193 change what phones show first. Screen readers keep the order the page has on a computer.")),{draw:r}}function Zf(e,t,o,n){let s=Te("div",{class:"tune-layers",role:"tree","aria-label":"Layers"});e.append(s);let r=()=>{s.replaceChildren();let i=`${t.part}/${t.slot}`,l=o.spec().layout?.canvases?.[i]??n.canvases?.[i];if(!l)return;let a=Te("ul",{role:"group"});s.append(a);let c=new Map(l.pieces.map(u=>[u.id,u])),d=[...Ro(l),...l.pieces.filter(u=>!u.hidden&&!Ro(l).includes(u.id)).map(u=>u.id)],p=o.selected();for(let u of d){let h=c.get(u);if(ke(h.id))continue;let f={section:t.section,slot:t.slot,id:u},m=`${t.section}/${t.slot}/${u}`,g=un(n,h),v=Te("li",{role:"treeitem",class:"tune-layers-row","data-piece":m});p===m&&v.setAttribute("aria-selected","true");let y=$=>{let N=o.dispatch($);N.ok?r():v.append(Te("p",{class:"tune-note tune-slot-error",role:"alert"},N.reason))},b=Te("button",{type:"button",class:"tune-link"},g);b.addEventListener("click",()=>o.select(f));let w=!!h.phone?.hide,k=Te("button",{type:"button",class:"pv-btn tune-small","aria-pressed":String(w),"aria-label":`${w?"Show":"Hide"} ${g} on phones`},w?"Show on phones":"Hide on phones");if(k.addEventListener("click",()=>y({t:"phoneHide",piece:f,hide:!w})),v.append(b,k),!w){let $=Te("button",{type:"button",class:"pv-btn tune-small","aria-label":`Move ${g} up on phones`},"Phone \u2191");$.addEventListener("click",()=>y({t:"phoneOrder",piece:f,dir:"up"}));let N=Te("button",{type:"button",class:"pv-btn tune-small","aria-label":`Move ${g} down on phones`},"Phone \u2193");N.addEventListener("click",()=>y({t:"phoneOrder",piece:f,dir:"down"})),v.append($,N)}a.append(v)}};r()}var Gc=/image|portrait|avatar|picture|photo/,hw=[{ratio:null,label:"Its own shape"},{ratio:1,label:"Square"},{ratio:3/4,label:"Tall (3 by 4)"},{ratio:2/3,label:"Taller (2 by 3)"},{ratio:4/3,label:"Wide (4 by 3)"},{ratio:16/9,label:"Wider (16 by 9)"},{ratio:3,label:"Banner (3 by 1)"}],Oe=(e,t={},...o)=>{let n=document.createElement(e);for(let[s,r]of Object.entries(t))n.setAttribute(s,r);return n.append(...o),n};function mw(e,t,o,n,s="main"){let r=e.parts[o]?.part;if(!r)return null;let i=`${r}/${s}`;return(e.layout?.canvases?.[i]??t.canvases?.[i])?.pieces.find(a=>a.id===n)??null}var Zc=e=>typeof e.entry=="string"?e.entry:e.entry.kind,fw=(e,t)=>e.x<t.x+t.w&&t.x<e.x+e.w&&e.y<t.y+t.h&&t.y<e.y+e.h;function gw(e,t,o){if(o.block)return o.block;for(let n of Object.values(e.parts[t]?.slots??{}))if(n.blocks[Zc(o)])return n.blocks[Zc(o)];return null}function Kf(e,t,o,n,s={}){let r=Oe("div",{class:"tune-slot tune-canvas-card"});e.append(r);let i=()=>{r.replaceChildren();let l=mw(o.spec(),n,t.section,t.id,t.slot),a=l?typeof l.entry=="string"?l.entry:l.entry.kind:t.id,c=Qe(t.section);r.append(Oe("p",{class:"tune-note"},`Drag it anywhere in the ${c}. Drag a handle to resize it.`));let d=(b,w)=>{let k=o.dispatch(b);if(!k.ok){let $=w.querySelector(":scope > .tune-slot-error");$||w.append($=Oe("p",{class:"tune-note tune-slot-error",role:"alert"})),$.textContent=k.reason;return}r.isConnected&&i()};if(Gc.test(a)&&!(l&&ye(l))){let b=Oe("div",{class:"tune-row tune-canvas-shape",role:"group","aria-label":"Shape"});b.append(Oe("span",{class:"tune-slot-name"},"Shape"));for(let w of hw){let k=w.ratio===null?!l?.ratio:!!l?.ratio&&Math.abs(l.ratio-w.ratio)<.001,$=Oe("button",{type:"button",class:"pv-btn tune-small","data-ratio":w.ratio===null?"own":String(+w.ratio.toFixed(4)),"aria-pressed":String(k)},w.label);$.addEventListener("click",()=>d({t:"ratio",piece:t,ratio:w.ratio},b)),b.append($)}r.append(b)}if(a==="image"&&t.section==="header"&&s.headerImage){let b=s.headerImage,w="Upload it to your board's File Manager, then paste its address.",k=Oe("input",{type:"text",inputmode:"url",placeholder:"https://",spellcheck:"false","aria-label":"Header image address",class:"tune-canvas-pic"});k.value=b.get();let $=Oe("p",{class:"tune-note"},b.get()?w:`No picture yet. ${w}`);k.addEventListener("change",()=>{let P=b.set(k.value.trim());$.textContent=P??w});let N=Oe("div",{class:"tune-row"},Oe("span",{class:"tune-slot-name"},"Picture"),k);r.append(N,$)}let p=o.spec().parts[t.section]?.part,u=p?`${p}/${t.slot}`:"",h=p?(o.spec().layout?.canvases?.[u]??n.canvases?.[u])?.pieces??[]:[];if(l&&p&&!Gc.test(a)&&!ye(l)&&h.some(b=>b!==l&&!b.hidden&&Gc.test(Zc(b))&&!ye(b)&&fw(b.frame,l.frame))){let b=Oe("div",{class:"tune-slot-advice",role:"note"},Oe("p",{class:"tune-note"},"Words over a picture can be hard to read. Check them in light and dark.")),w=gw(n,p,l);if(w&&s.shade){let k=`${w}@0`,$=s.shaded?.(k)??!1,N=Oe("button",{type:"button",class:"pv-btn tune-small","aria-label":"Add a shade behind the words"},$?"Shade added":"Add a shade behind the words");N.disabled=$,N.addEventListener("click",()=>{s.shade(k),r.isConnected&&i()}),b.append(N)}r.append(b)}if(l&&!ye(l)){let b=Oe("div",{class:"tune-row tune-canvas-who",role:"group","aria-label":"Shows to"});b.append(Oe("span",{class:"tune-slot-name"},"Shows to"));for(let[w,k]of[[null,"Everyone"],["member","Members"],["guest","Guests"]]){let $=Oe("button",{type:"button",class:"pv-btn tune-small","data-who":w??"all","aria-pressed":String((l.who??null)===w)},k);$.addEventListener("click",()=>d({t:"who",piece:t,who:w},b)),b.append($)}r.append(b)}p&&Ip(t.slot)&&n.parts[p]?.card&&bw(r,o,n,t.section,p,t.slot,d);let f=Oe("div",{class:"tune-row tune-canvas-layer"}),m=Oe("button",{type:"button",class:"pv-btn tune-small"},"Bring forward"),g=Oe("button",{type:"button",class:"pv-btn tune-small"},"Send back");m.addEventListener("click",()=>d({t:"layer",piece:t,to:"forward"},f)),g.addEventListener("click",()=>d({t:"layer",piece:t,to:"backward"},f)),f.append(m,g),r.append(f);let y=!!(p&&o.spec().layout?.canvases?.[u])||!p?h.filter(b=>b.hidden):lo(n,p,t.slot).flatMap(([b,w])=>So(no(o.spec(),t.section,w,b)));if(y.length){let b=Oe("ul",{class:"tune-slot-held"});for(let w of y){let k=w.id.startsWith("el:")?ri(n,w.id.slice(3)):ct({entry:w.entry}),$=Oe("li",{"data-piece":w.id},Oe("span",{class:"tune-slot-name"},k)),N=Oe("button",{type:"button",class:"pv-btn tune-small","aria-label":`Show ${k}`},"Show");N.addEventListener("click",()=>d({t:"show",piece:{section:t.section,slot:t.slot,id:w.id}},$)),$.append(N),b.append($)}r.append(Oe("p",{class:"tune-slot-title"},`Taken off the ${c}`),b)}};i()}function bw(e,t,o,n,s,r,i){let l=t.spec().layout?.canvases,a=Fo(l,s).length?l:o.canvases,c=Fo(a,s),d=oo.filter(g=>c.includes(g)),p=Li(a,s),u=g=>({t:"zone",section:n,op:g}),h=Oe("div",{class:"tune-canvas-zones",role:"group","aria-label":"Columns and bars"});h.append(Oe("p",{class:"tune-slot-title"},"Columns and bars"));let f=d.indexOf(r);if(f>=0&&d.length>1){let g=Oe("div",{class:"tune-row tune-zone-width"}),v=`Width of the ${Po[r].toLowerCase()}`,y=Es-_o*(d.length-1),b=Oe("input",{type:"range",min:String(_o),max:String(y),step:"1","aria-label":v}),w=Oe("input",{type:"number",min:String(_o),max:String(y),step:"1","aria-label":`${v}, of ${Es}`,class:"tune-num"});b.value=w.value=String(p[f]);let k=$=>i(u({op:"width",zone:r,cols:Math.max(_o,Math.min(y,Math.round($)))}),g);b.addEventListener("input",()=>w.value=b.value),b.addEventListener("change",()=>k(Number(b.value))),w.addEventListener("change",()=>k(Number(w.value))),g.append(Oe("span",{class:"tune-slot-name"},"Width"),b,w,Oe("span",{class:"tune-note"},`of ${Es}`)),h.append(g)}let m=Oe("div",{class:"tune-row"});if(d.length<oo.length){let g=Oe("button",{type:"button",class:"pv-btn tune-small","data-zone-op":"add"},"Add a column");g.addEventListener("click",()=>i(u({op:"addColumn"}),h)),m.append(g)}if(d.length>1)for(let g of d){let v=Oe("button",{type:"button",class:"pv-btn tune-small","data-zone-op":`remove-${g}`},`Remove the ${Po[g].toLowerCase()}`);v.addEventListener("click",()=>i(u({op:"removeColumn",zone:g}),h)),m.append(v)}for(let g of["top","bottom"]){let v=c.includes(g),y=Po[g].toLowerCase(),b=Oe("button",{type:"button",class:"pv-btn tune-small","data-zone-op":`${g}-${v?"hide":"show"}`},v?`Hide the ${y}`:`Show the ${y}`);b.addEventListener("click",()=>i(u({op:"bar",bar:g,show:!v}),h)),m.append(b)}h.append(m),c.some(g=>g==="top"||g==="bottom")&&h.append(Oe("p",{class:"tune-note"},"Only an empty bar can be hidden.")),e.append(h)}var Xf=/image|portrait|avatar|picture|photo/,ww={start:"Start",center:"Middle",end:"End"},Ys=null,ve=(e,t={},...o)=>{let n=document.createElement(e);for(let[s,r]of Object.entries(t))n.setAttribute(s,r);return n.append(...o),n};function Mo(e,t,o=!1){let n=ve("button",{type:"button",class:"pv-btn tune-small","aria-label":t},e);return n.disabled=o,n}function qf(e,t,o,n,s={}){let r=ve("div",{class:"tune-slot"});e.append(r);let i="id"in t?t.id:null,l=()=>{r.replaceChildren();let a=o.spec().parts[t.section],c=a&&n.parts[a.part]?.slots[t.slot];if(!a||!c)return;let d={section:t.section,slot:t.slot},p=no(o.spec(),t.section,c,t.slot),u=`${d.section}/${d.slot}`,h=s.label??c.label;r.classList.toggle("tune-grid",!!p.grid);let f=(w,k,$)=>{let N=o.dispatch(w);if(!N.ok){let P=k.querySelector(":scope > .tune-slot-error");P||k.append(P=ve("p",{class:"tune-note tune-slot-error",role:"alert"})),P.textContent=N.reason;return}$&&(Ys=`${u}/${$}`),r.isConnected&&l()};r.append(ve("p",{class:"tune-slot-title"},`${h}: ${p.grid?"pieces placed freely":"pieces in order"}`));let m=ve("div",{class:"tune-row tune-slot-free"}),g=ve("input",{type:"checkbox",id:`free-${u.replace("/","-")}`});if(g.checked=!!p.grid,g.addEventListener("change",()=>f(g.checked?{t:"freeUp",slot:d}:{t:"lineUp",slot:d},m)),m.append(g,ve("label",{for:g.id},"Place freely")),p.grid&&p.grid.cols*2<=en){let w=Mo("Finer grid",`Finer grid: ${p.grid.cols*2} columns`);w.addEventListener("click",()=>f({t:"finer",slot:d},m)),m.append(w)}r.append(m),!p.grid&&!p.lined&&r.append(ve("p",{class:"tune-note"},"Drop a piece anywhere in this spot to place it freely."));let v=ve("ol",{class:"tune-slot-list"}),y=No(p),b=So(p);if((!i||!y.some(w=>w.id===i))&&(i=y[0]?.id??null),y.forEach((w,k)=>{let $={...d,id:w.id},N=ct(w),P=ve("li",{tabindex:"0","data-piece":w.id,"aria-label":N});"id"in t&&w.id===t.id&&P.classList.add("tune-slot-focus"),P.append(ve("span",{class:"tune-slot-name"},N));let G=ve("div",{class:"tune-piece-tools"});if(p.grid){if(w.id!==i){let we=Mo("Place",`Place ${N}`);we.addEventListener("click",()=>{i=w.id,Ys=`${u}/${w.id}`,l()}),G.append(we)}}else{let we=Mo("\u2191",`Move ${N} up`,k===0),O=Mo("\u2193",`Move ${N} down`,k===y.length-1);we.addEventListener("click",()=>f({t:"drop",piece:$,target:{kind:"insert",slot:d,index:k-1}},P)),O.addEventListener("click",()=>f({t:"drop",piece:$,target:{kind:"insert",slot:d,index:k+1}},P)),G.append(we,O)}let K=Mo("Hide",`Hide ${N}`);K.addEventListener("click",()=>f({t:"hide",piece:$},P));let le=Mo("Take out",`Take out ${N}`);if(le.addEventListener("click",()=>f({t:"remove",piece:$},P)),G.append(K,le),P.append(G),P.addEventListener("keydown",we=>{if(we.target!==P)return;let O=w.cell,B=null;if(!p.grid)we.key==="ArrowUp"&&k>0&&(B={t:"drop",piece:$,target:{kind:"insert",slot:d,index:k-1}}),we.key==="ArrowDown"&&k<y.length-1&&(B={t:"drop",piece:$,target:{kind:"insert",slot:d,index:k+1}});else if(O){let ee={ArrowLeft:{c:O.c-1},ArrowRight:{c:O.c+1},ArrowUp:{r:O.r-1},ArrowDown:{r:O.r+1}}[we.key];ee&&(B={t:"drop",piece:$,target:{kind:"cell",slot:d,cell:{...O,...ee}}})}B&&(we.preventDefault(),f(B,P,w.id))}),p.grid&&w.cell&&w.id===i){P.append(vw($,w.cell,p.grid.cols,f));let we=ve("div",{class:"tune-row tune-slot-layer"},ve("span",{},`Layer ${w.layer??0}`));for(let[ee,Y]of[["forward","Bring forward"],["backward","Send back"]]){let Q=Mo(Y,`${Y}: ${N}`);Q.addEventListener("click",()=>f({t:"layer",piece:$,to:ee},we,$.id)),we.append(Q)}P.append(we);let O=pt(w.entry),B=y.filter(ee=>ee!==w&&ee.cell&&Dn(ee.cell,w.cell)).map(ee=>pt(ee.entry));if(Xf.test(O)?null:B.some(ee=>Xf.test(ee))?w:null){let ee=ve("div",{class:"tune-slot-advice",role:"note"},ve("p",{class:"tune-note"},"Words over a picture can be hard to read. Check them in light and dark.")),Y=c.blocks[O]?`${c.blocks[O]}@0`:null;if(Y&&s.shade){let Q=s.shaded?.(Y)??!1,We=Mo(Q?"Shade added":"Add a shade behind the words","Add a shade behind the words",Q);We.addEventListener("click",()=>{s.shade(Y),Ys=`${u}/${w.id}`,l()}),ee.append(We)}P.append(ee)}}let ze=typeof w.entry=="string"?s.facts?.[pt(w.entry)]:void 0;ze&&P.append(yw($,w.settings??{},ze,f)),v.append(P)}),r.append(v),y.length||r.append(ve("p",{class:"tune-note"},"This spot is empty. Drag a piece here from Add pieces.")),b.length){let w=ve("div",{class:"tune-slot-held"},ve("p",{class:"tune-slot-title"},"Hidden")),k=ve("ul",{class:"tune-slot-list"});for(let $ of b){let N={...d,id:$.id},P=ct($),G=ve("li",{tabindex:"0","data-piece":$.id,"aria-label":`${P}, hidden. Press Enter to show it.`}),K=()=>f({t:"show",piece:N},G,$.id),le=Mo("Show",`Show ${P}`);le.addEventListener("click",K),G.addEventListener("keydown",ze=>{ze.key==="Enter"&&ze.target===G&&(ze.preventDefault(),K())}),G.append(ve("span",{class:"tune-slot-name"},P),ve("div",{class:"tune-piece-tools"},le)),k.append(G)}w.append(k),r.append(w)}if(o.spec().layout?.boxes[Vt(a.part,t.slot)]){let w=ve("button",{type:"button",class:"tune-slot-reset"},"Back to the layout's own pieces"),k=ve("div",{},w);w.addEventListener("click",()=>f({t:"reset",slot:d},k)),r.append(k)}if(Ys?.startsWith(`${u}/`)){let w=Ys.slice(u.length+1);Ys=null,[...r.querySelectorAll("li[data-piece]")].find(k=>k.dataset.piece===w)?.focus()}};l()}function vw(e,t,o,n){let s=ve("div",{class:"tune-cell"}),r={section:e.section,slot:e.slot},i=a=>({t:"drop",piece:e,target:{kind:"cell",slot:r,cell:{...t,...a}}}),l=[["Column",t.c,1,o-t.w+1,a=>i({c:a})],["Width",t.w,1,o-t.c+1,a=>({t:"resize",piece:e,w:a,h:t.h})],["Row",t.r,1,1/0,a=>i({r:a})],["Height",t.h,1,1/0,a=>({t:"resize",piece:e,w:t.w,h:a})]];for(let[a,c,d,p,u]of l){let h=ve("div",{class:"tune-row tune-stepper"},ve("span",{},a)),f=Mo("\u2212",`${a} down`,c<=d),m=Mo("+",`${a} up`,c>=p);f.addEventListener("click",()=>n(u(c-1),h,e.id)),m.addEventListener("click",()=>n(u(c+1),h,e.id)),h.append(f,ve("output",{"aria-label":a},String(c)),m),s.append(h)}for(let[a,c]of[["x","Line up across"],["y","Line up top to bottom"]]){let d=ve("div",{class:"tune-row"}),p=ve("select",{"aria-label":c});p.append(ve("option",{value:""},"Fill its cells"),...xo.map(u=>ve("option",{value:u},ww[u]))),p.value=t[a]??"",p.addEventListener("change",()=>n({t:"align",piece:e,[a]:p.value||void 0},d,e.id)),d.append(ve("label",{},c),p),s.append(d)}return s}function yw(e,t,o,n){let s=ve("details",{class:"tune-slot-piece"},ve("summary",{},"Which facts show, and their words")),r=i=>{let l=structuredClone(t);i(l),l.hide&&!l.hide.length&&delete l.hide,l.labels&&!Object.keys(l.labels).length&&delete l.labels,n({t:"settings",piece:e,settings:l.hide||l.labels?l:null},s)};for(let i of o){let l=ve("div",{class:"tune-slot-fact"}),a=ve("input",{type:"checkbox","aria-label":`Show ${i.label}`});a.checked=!t.hide?.includes(i.role),a.addEventListener("change",()=>{let d=new Set(t.hide??[]);if(a.checked?d.delete(i.role):d.add(i.role),o.every(p=>d.has(p.role))){a.checked=!0;let p=s.querySelector(":scope > .tune-slot-error");p||s.append(p=ve("p",{class:"tune-note tune-slot-error",role:"alert"})),p.textContent="Keep at least one fact. To show none, take the piece out.";return}r(p=>p.hide=o.map(u=>u.role).filter(u=>d.has(u)))});let c=ve("input",{type:"text",maxlength:"40",placeholder:i.label,"aria-label":`Words for ${i.label}`});c.value=t.labels?.[i.role]??"",c.addEventListener("change",()=>{let d=c.value.trim();r(p=>{let u={...p.labels??{}};d&&d!==i.label?u[i.role]=d:delete u[i.role],p.labels=u})}),l.append(a,c),s.append(l)}return s.append(ve("p",{class:"tune-note"},"Leave the words blank to keep the layout's own.")),s}var Ra="The layout's own",Zt=e=>`${e} px`,On=e=>e&&Object.values(e).some(t=>t!==void 0)?e:void 0,_a=[["top","Top"],["right","Right"],["bottom","Bottom"],["left","Left"]],Pa=[["tl","Top left"],["tr","Top right"],["br","Bottom right"],["bl","Bottom left"]],Kc=[["t","Top"],["r","Right"],["b","Bottom"],["l","Left"]];function Jf(e,t){Sw();let{el:o,row:n}=e,{now:s,set:r}=t,i=(O,B,Z,ee,Y,Q,We,_e,Ue,ie=!1)=>{let ge=Math.min(Q,Math.max(Y,Math.round(ee/We)*We)),dt=n(O,B,e.slider(Y,Q,We,Z??ge,_e,Yt=>{dt.classList.remove("tune-unset"),r(nr=>Ue(nr,Yt))}));if(ie&&dt.querySelectorAll("wa-slider, input").forEach(Yt=>Yt.disabled=!0),Z===void 0)dt.classList.add("tune-unset");else if(!ie){let Yt=o("button",{type:"button",class:"tune-link"},"Use the layout's own");Yt.addEventListener("click",()=>r(nr=>Ue(nr,void 0),!0)),dt.append(Yt)}return dt},l=(O,B,Z,ee)=>n(O,B,e.checkbox(Z,ee)),a=e.group("Fill",!1);e.color("Fill color",s.fill?.color,"",(O,B)=>O.fill=On({...O.fill,color:B}));let c=s.fill?.layers??[],d=(O,B)=>O.fill=On({...O.fill,layers:B.length?B:void 0});if(c.forEach((O,B)=>{let Z=o("div",{class:"tune-layer-head"});Z.append(o("strong",{},`Layer ${B+1}: ${O.kind==="gradient"?"gradient":"picture"}`));let ee=ie=>()=>r(ge=>{let dt=[...ge.fill?.layers??[]],[Yt]=dt.splice(B,1);dt.splice(ie,0,Yt),d(ge,dt)},!0);for(let[ie,ge,dt]of[["Up",B-1,B===0],["Down",B+1,B===c.length-1]]){let Yt=o("button",{type:"button",class:"tune-link"},ie);Yt.disabled=dt,Yt.addEventListener("click",ee(ge)),Z.append(Yt)}let Y=o("button",{type:"button",class:"tune-link"},"Remove");Y.addEventListener("click",()=>r(ie=>d(ie,(ie.fill?.layers??[]).filter((ge,dt)=>dt!==B)),!0)),Z.append(Y),a.append(Z);let Q=(ie,ge=!1)=>r(dt=>ie(dt.fill.layers[B]),ge);if(O.kind==="gradient"){e.gradient(a,O.gradient,(ie,ge)=>Q(dt=>dt.kind==="gradient"&&ie(dt.gradient),ge));return}let We=o("input",{type:"url",class:"tune-text",placeholder:"https://",value:O.url,"aria-label":"Picture address"}),_e=o("p",{class:"tune-note"});We.addEventListener("change",()=>{let ie=We.value.trim();_e.textContent=gl(ie)?"":"Use an address that starts with https:// and has no spaces, quotes or brackets.",gl(ie)&&Q(ge=>ge.kind==="image"&&(ge.url=ie))}),n(a,"Picture address",We).append(_e);let Ue=typeof O.size=="string"?O.size:"pct";n(a,"Picture size",e.select([...Object.entries(kp).map(([ie,ge])=>({value:ie,label:ge})),{value:"pct",label:"A size I pick"}],Ue,ie=>Q(ge=>ge.kind==="image"&&(ge.size=ie==="pct"?{pct:100}:ie),!0))),typeof O.size!="string"&&n(a,"Size",e.slider(10,400,5,O.size.pct,ie=>`${ie} %`,ie=>Q(ge=>ge.kind==="image"&&(ge.size={pct:ie})))),n(a,"Across",e.slider(0,100,1,O.x,ie=>`${ie} %`,ie=>Q(ge=>ge.kind==="image"&&(ge.x=ie)))),n(a,"Down",e.slider(0,100,1,O.y,ie=>`${ie} %`,ie=>Q(ge=>ge.kind==="image"&&(ge.y=ie)))),n(a,"Repeat",e.select(Object.entries(Sp).map(([ie,ge])=>({value:ie,label:ge})),O.repeat,ie=>Q(ge=>ge.kind==="image"&&(ge.repeat=ie)))),n(a,"Stays put while scrolling",e.checkbox(!!O.fixed,ie=>Q(ge=>ge.kind==="image"&&(ie?ge.fixed=!0:delete ge.fixed)))),n(a,"Picture strength",e.slider(0,100,5,Math.round((O.strength??1)*100),ie=>`${ie} %`,ie=>Q(ge=>ge.kind==="image"&&(ie>=100?delete ge.strength:ge.strength=ie/100))))}),c.length<yp){let O=o("div",{class:"tune-actions"}),B=(ee,Y)=>{let Q=o("button",{type:"button",class:"pv-btn"},ee);Q.addEventListener("click",()=>r(We=>d(We,[...We.fill?.layers??[],Y()]),!0)),O.append(Q)},Z=t.roles;B("Add a gradient",()=>({kind:"gradient",gradient:{from:Z.accent,to:Z.surface,angle:135,shape:"linear",stops:[{color:Z.accent,at:0},{color:Z.surface,at:100}]}})),B("Add a picture",()=>({kind:"image",url:"https://",size:"cover",x:50,y:50,repeat:"none"})),a.append(O),a.append(o("p",{class:"tune-note"},"Layers sit top first. A picture needs its own https address. Pictures from Jcink's File Manager work."))}let p=e.group("Border",!1),u=s.borders,h=!_a.some(([O])=>u?.[O])&&!t.memo.has(`split:border:${t.id}`),f=(O,B)=>{let Z=u?.[O];n(p,B,e.select([{value:"",label:Ra},...Object.entries(hl).map(([ee,Y])=>({value:ee,label:Y}))],Z?Z.width===0?"none":Z.style:"",ee=>r(Y=>{let Q={...Y.borders};ee?Q[O]=ee==="none"?{width:0,style:"none",color:"border"}:{width:Q[O]?.width||2,style:ee,color:Q[O]?.color??"border"}:delete Q[O],Y.borders=On(Q)},!0))),Z&&Z.width>0&&(n(p,`${B} width`,e.slider(1,wp,1,Z.width,Zt,ee=>r(Y=>Y.borders[O].width=ee))),e.color(`${B} color`,Z.color,t.roles.border,(ee,Y)=>ee.borders[O].color=Y??"border"))};if(l(p,"Same on every side",h,O=>r(B=>{O?t.memo.delete(`split:border:${t.id}`):t.memo.add(`split:border:${t.id}`);let Z=B.borders;if(Z)if(O){let ee=Z.all??_a.map(([Y])=>Z[Y]).find(Boolean);B.borders=ee?{all:ee}:void 0}else Z.all&&(B.borders=Object.fromEntries(_a.map(([ee])=>[ee,{...Z.all}])))},!0)),h)f("all","Border");else for(let[O,B]of _a)f(O,`${B} border`);let m=s.outline;n(p,"Outline",e.select([{value:"",label:"None"},...Object.entries(hl).filter(([O])=>O!=="none").map(([O,B])=>({value:O,label:B}))],m?.style??"",O=>r(B=>B.outline=O?{width:B.outline?.width??2,style:O,color:B.outline?.color??"accent",offset:B.outline?.offset??2}:void 0,!0))),m&&(n(p,"Outline width",e.slider(0,10,1,m.width,Zt,O=>r(B=>B.outline.width=O))),n(p,"Outline gap",e.slider(-10,20,1,m.offset,Zt,O=>r(B=>B.outline.offset=O))),e.color("Outline color",m.color,t.roles.accent,(O,B)=>O.outline.color=B??"accent"));let g=e.group("Corners",!1),v=s.corners,y=!Pa.some(([O])=>v?.[O]!==void 0)&&!t.memo.has(`split:corner:${t.id}`);l(g,"Same on every corner",y,O=>r(B=>{if(O?t.memo.delete(`split:corner:${t.id}`):t.memo.add(`split:corner:${t.id}`),!B.corners)return;let Z=B.corners??{},ee=Z.all??Pa.map(([Y])=>Z[Y]).find(Y=>Y!==void 0)??t.seen.radius;B.corners=O?{all:ee}:Object.fromEntries(Pa.map(([Y])=>[Y,Z[Y]??ee]))},!0));let b=O=>(B,Z)=>B.corners=On({...B.corners,[O]:Z});if(y)i(g,"Corners",v?.all,t.seen.radius,0,bl,1,Zt,b("all"));else for(let[O,B]of Pa)i(g,B,v?.[O],v?.all??t.seen.radius,0,bl,1,Zt,b(O));let w=e.group("Shadow",!1),k=s.shadows;if(n(w,"Shadow",e.select([{value:"",label:Ra},{value:"none",label:"No shadow"},{value:"own",label:"My own shadows"}],k===void 0?"":k.length?"own":"none",O=>r(B=>B.shadows=O===""?void 0:O==="none"?[]:B.shadows?.length?B.shadows:[Yf()],!0))),(k??[]).forEach((O,B)=>{let Z=(_e,Ue=!1)=>r(ie=>_e(ie.shadows[B]),Ue),ee=o("div",{class:"tune-layer-head"});ee.append(o("strong",{},`Shadow ${B+1}`));let Y=o("button",{type:"button",class:"tune-link"},"Remove");Y.addEventListener("click",()=>r(_e=>_e.shadows=_e.shadows.filter((Ue,ie)=>ie!==B),!0)),ee.append(Y),w.append(ee);let Q=n(w,"Where it falls",e.slider(0,359,1,O.angle,_e=>`${_e}\xB0`,_e=>{We.set(_e),Z(Ue=>Ue.angle=_e)})),We=xw(o,O.angle,_e=>{let Ue=Q.querySelector("input.tune-num");Ue&&(Ue.value=String(_e));let ie=Q.querySelector("wa-slider");ie&&(ie.value=_e),Z(ge=>ge.angle=_e)});Q.prepend(We.node),n(w,"Distance",e.slider(0,60,1,O.distance,Zt,_e=>Z(Ue=>Ue.distance=_e))),n(w,"Softness",e.slider(0,80,1,O.blur,Zt,_e=>Z(Ue=>Ue.blur=_e))),n(w,"Spread",e.slider(-20,40,1,O.spread,Zt,_e=>Z(Ue=>Ue.spread=_e))),n(w,"Strength",e.slider(0,100,1,Math.round(O.strength*100),_e=>`${_e} %`,_e=>Z(Ue=>Ue.strength=_e/100))),e.color("Shadow color",O.color,"#000000",(_e,Ue)=>_e.shadows[B].color=Ue??{light:"#000000",dark:"#000000"}),n(w,"Inside the box",e.checkbox(!!O.inset,_e=>Z(Ue=>_e?Ue.inset=!0:delete Ue.inset)))}),k?.length&&k.length<vp){let O=o("button",{type:"button",class:"pv-btn"},"Add another shadow");O.addEventListener("click",()=>r(B=>B.shadows=[...B.shadows??[],Yf()],!0)),w.append(O)}let $=e.group("Spacing",!1),N=s.padding,P=!Kc.some(([O])=>N?.[O]!==void 0)&&!t.memo.has(`split:pad:${t.id}`);l($,"Same room on every side",P,O=>r(B=>{if(O?t.memo.delete(`split:pad:${t.id}`):t.memo.add(`split:pad:${t.id}`),!B.padding)return;let Z=B.padding??{};B.padding=O?{all:Z.t??Z.l??Z.all??t.seen.padY}:{t:Z.all??t.seen.padY,r:Z.all??t.seen.padX,b:Z.all??t.seen.padY,l:Z.all??t.seen.padX}},!0));let G=O=>(B,Z)=>B.padding=On({...B.padding,[O]:Z});if(P)i($,"Room inside",N?.all,t.seen.padY,0,fl,1,Zt,G("all"));else for(let[O,B]of Kc)i($,`Room inside, ${B.toLowerCase()}`,N?.[O],O==="l"||O==="r"?t.seen.padX:t.seen.padY,0,fl,1,Zt,G(O));for(let[O,B]of Kc)i($,`Room outside, ${B.toLowerCase()}`,s.margin?.[O],0,0,xp,1,Zt,(Z,ee)=>Z.margin=On({...Z.margin,[O]:ee}));let K=e.group("Size",!1),le=s.box;if(t.framed){if(K.append(o("p",{class:"tune-note"},"Its frame on the page sets its size. Drag a handle to resize it, and the pieces under it move down to make room.")),le){let O=o("button",{type:"button",class:"tune-link"},"Clear the old size settings");O.addEventListener("click",()=>r(B=>delete B.box,!0)),K.append(O)}}else{let O=Y=>Q=>{let We={...Q.box};Y(We),Q.box=On(We)},B=le?.w;n(K,"Width",e.select([{value:"",label:Ra},{value:"auto",label:"As wide as its words"},{value:"px",label:"Pixels"},{value:"pct",label:"A share of the space"}],B===void 0?"":B==="auto"?"auto":"px"in B?"px":"pct",Y=>r(O(Q=>Q.w=Y===""?void 0:Y==="auto"?"auto":Y==="px"?{px:Math.max(tn[0],Math.round(t.seen.width??200))}:{pct:100}),!0))),B&&B!=="auto"&&"px"in B&&n(K,"Width in pixels",e.slider(tn[0],wr,1,B.px,Zt,Y=>r(O(Q=>Q.w={px:Y})))),B&&B!=="auto"&&"pct"in B&&n(K,"Share",e.slider(1,100,1,B.pct,Y=>`${Y} %`,Y=>r(O(Q=>Q.w={pct:Y}))));let Z=le?.h,ee=e.select([{value:"",label:Ra},{value:"auto",label:"As tall as what it holds"},{value:"px",label:"Pixels"}],Z===void 0?"":Z==="auto"?"auto":"px",Y=>r(O(Q=>Q.h=Y===""?void 0:Y==="auto"?"auto":{px:120}),!0));ee.disabled=t.guarded,n(K,"Height",ee),Z&&Z!=="auto"&&!t.guarded&&n(K,"Height in pixels",e.slider(1,wr,1,Z.px,Zt,Y=>r(O(Q=>Q.h={px:Y})))),i(K,"Least height",le?.minH,0,0,wr,1,Zt,(Y,Q)=>O(We=>We.minH=Q)(Y)),i(K,"Most width",le?.maxW,t.seen.width??600,tn[0],wr,1,Zt,(Y,Q)=>O(We=>We.maxW=Q)(Y)),K.append(o("p",{class:"tune-note"},"On phones nothing runs wider than the screen."))}let ze=e.group("Effects",!1),we=["blur","rotate"];for(let[O,B]of Object.entries(Cp)){let Z=t.guarded&&we.includes(O),ee=O==="brightness"||O==="contrast"||O==="saturate"?100:0;i(ze,B.label,s.effects?.[O],ee,B.min,B.max,1,Y=>`${Y} ${B.unit}`,(Y,Q)=>Y.effects=On({...Y.effects,[O]:Q}),Z)}return t.guarded&&ze.append(o("p",{class:"tune-note"},"This holds Jcink's ad or copyright notice, so it can't be hidden, faded, blurred, tilted or cut.")),ze}var Yf=()=>({angle:90,distance:4,blur:12,spread:0,color:{light:"#000000",dark:"#000000"},strength:.2});function xw(e,t,o){let n=e("div",{class:"tune-dial",role:"slider",tabindex:"0","aria-label":"Where the shadow falls","aria-valuemin":"0","aria-valuemax":"359"}),s=e("span",{class:"tune-dial-dot","aria-hidden":"true"});n.append(s);let r=t,i=a=>{r=(Math.round(a)%360+360)%360,n.setAttribute("aria-valuenow",String(r)),n.setAttribute("aria-valuetext",`${r} degrees`),s.style.transform=`rotate(${r}deg) translateX(14px)`};i(t);let l=a=>{let c=n.getBoundingClientRect();i(Math.atan2(a.clientY-(c.top+c.height/2),a.clientX-(c.left+c.width/2))*180/Math.PI),o(r)};return n.addEventListener("pointerdown",a=>{n.setPointerCapture(a.pointerId),l(a);let c=d=>l(d);n.addEventListener("pointermove",c),n.addEventListener("pointerup",()=>n.removeEventListener("pointermove",c),{once:!0})}),n.addEventListener("keydown",a=>{let c=a.shiftKey?15:5;if(a.key==="ArrowRight"||a.key==="ArrowUp")i(r+c);else if(a.key==="ArrowLeft"||a.key==="ArrowDown")i(r-c);else return;a.preventDefault(),o(r)}),{node:n,set:i}}var kw=[".tune-layer-head { display: flex; align-items: center; gap: 8px; margin: 10px 0 4px; }",".tune-layer-head strong { flex: 1; font-size: 13px; }",".tune-text { width: 100%; box-sizing: border-box; font: inherit; padding: 4px 6px; border: 1px solid currentColor; border-radius: 4px; }",".tune-dial { position: relative; width: 36px; height: 36px; flex: none; border-radius: 50%; border: 2px solid currentColor; cursor: grab; touch-action: none; margin-right: 8px; }",".tune-dial:focus-visible { outline: 2px solid currentColor; outline-offset: 2px; }",".tune-dial-dot { position: absolute; left: 50%; top: 50%; width: 8px; height: 8px; margin: -4px 0 0 -4px; border-radius: 50%; background: currentColor; }"].join(`
`);function Sw(){if(document.getElementById("mw-style-box-css"))return;let e=document.createElement("style");e.id="mw-style-box-css",e.textContent=kw,document.head.append(e)}function Ia(e){return e.split(/[:(]/)[0].trim()}var Xc=e=>e.toLowerCase().replace(/[’']s\b/g,"").split(/[^a-z0-9]+/).filter(t=>t&&!["the","a","an","of","link","full","web","address","text","long"].includes(t));function Cw(e,t,o){let n=Xc(o);if(!n.length)return 0;let s=[Xc(Ia(t)),Xc(e.replace(/([a-z])([A-Z])/g,"$1 $2"))],r=0;for(let i of s){if(!i.length)continue;if(i.join(" ")===n.join(" "))return 1;let l=i.filter(a=>n.includes(a)).length;r=Math.max(r,l/Math.max(i.length,n.length))}return r}function Qf(e,t,o={}){let n={},s=new Set;for(let[i,l]of Object.entries(o))i in e&&(n[i]=l,s.add(l));let r=[];for(let[i,l]of Object.entries(e))if(!(i in n||i.startsWith("field_")))for(let a of t){let c=Cw(i,l.label,a.name);c>=.5&&r.push({role:i,id:a.id,s:c})}r.sort((i,l)=>l.s-i.s);for(let i of r)i.role in n||s.has(i.id)||(n[i.role]=i.id,s.add(i.id));return n}function eg(){try{return(JSON.parse(localStorage.getItem("musewith-brief")??"{}").board?.fields??[]).flatMap(t=>Number.isInteger(t.id)&&t.id>0&&t.id<1e3?[{id:t.id,name:typeof t.name=="string"?t.name.slice(0,60):""}]:[])}catch{return[]}}var Ew={text:"A short answer, one line",long:"Long text, several paragraphs",url:"A full web address, starting with https://"};function tg(e,t){return Object.entries(e).map(([o,n])=>{let s=o.match(/^field_(\d+)$/),r=s?n.label.replace(/\s*\(field \d+\)$/,""):n.label.split(/[:(]/)[0].trim(),i=n.label.indexOf(":"),l=s||i<0?"":n.label.slice(i+1).trim();return{role:o,name:r,about:l?l.charAt(0).toUpperCase()+l.slice(1):"",answer:Ew[n.kind],field:s?Number(s[1]):t[o]??null}})}var ii=e=>e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");function og(e,t){let o=t.filter(r=>r.field!==null),n=t.filter(r=>r.field===null),s=r=>`<li><h3>${ii(r.name)}${r.field!==null?` <span class="num">field ${r.field}</span>`:""}</h3>${r.about?`<p>${ii(r.about)}</p>`:""}<p class="kind">${ii(r.answer)}</p></li>`;return`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${ii(e)}: field sheet</title>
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
<h1>${ii(e)}: field sheet</h1>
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
`}var Kt=4.5,ng=12,qc=[["text","background"],["text","surface"],["text","card"],["textMuted","background"],["textMuted","surface"],["link","background"],["link","surface"],["onAccent","accent"],["text","panel"]];function Rn(e,t,o){let n=o??e.tokens.themes[t];if(!n)return null;let s=e.tokens.panelOpacity[t];return{...n,panel:Ho(n.background,n.panel??n.surface,s.panel),card:Ho(n.background,n.card??n.surfaceAlt,s.card)}}function sg(e){let t=[],o=[...["light","dark"].map(n=>({label:n,name:n,roles:Rn(e,n)})),...(e.tokens.themes.extra??[]).map(n=>({label:n.name,name:n.base,roles:Rn(e,n.base,n.colors)}))];for(let{label:n,name:s,roles:r}of o){if(!r)continue;for(let[l,a]of qc){let c=nt(r[l],r[a]);c<Kt&&t.push({check:"contrast",severity:"advice",message:`${n} theme: ${l} on ${a} is ${c.toFixed(2)}:1, needs ${Kt}:1`})}let i=e.tokens.backdrop?.kind==="gradient"?e.tokens.backdrop.gradient?.[s]:void 0;if(i){let l=to(i);l.forEach((a,c)=>{let d=c===0?"start":c===l.length-1?"end":`color ${c+1}`,p=nt(r.text,a.color);p<Kt&&t.push({check:"contrast",severity:"advice",message:`${n} theme: text on the gradient's ${d} ${d.startsWith("color")?"":"color "}is ${p.toFixed(2)}:1, needs ${Kt}:1`.replace("  "," ")})})}for(let[l,a]of Object.entries(e.tokens.groupColors)){let c=typeof a=="string"?a:a[s];for(let d of["background","surface"]){let p=nt(c,r[d]);p<Kt&&t.push({check:"contrast",severity:"advice",message:`${n} theme: group ${l} color on ${d} is ${p.toFixed(2)}:1, needs ${Kt}:1`})}}for(let l of e.tokens.prefixes){let a=nt(l.color,r.surface);a<Kt&&t.push({check:"contrast",severity:"advice",message:`${n} theme: prefix "${l.label}" on surface is ${a.toFixed(2)}:1, needs ${Kt}:1`})}}return t.push(...$w(e)),t}function ai(e,t,o){if(!t)return null;if(typeof t!="string")return t[o];let n=Rn(e,o);return!n||t==="transparent"?null:t==="borderStrong"?n.borderStrong??Ho(n.border,n.text,.5):n[t]??null}function za(e,t,o,n){let s=e.tokens.elements?.[t];if(!s||s.hide||!e.tokens.themes[o])return null;let r=s.fill?.layers??[],i=r.flatMap(p=>p.kind==="gradient"?[p.gradient]:[]),l=r.some(p=>p.kind==="image");if(!s.color&&!s.fill?.color&&!i.length&&!s.textGradient)return null;let a=l?[]:i.length?i.flatMap(p=>to(p).map(u=>u.color)):s.fill?.color?[ai(e,s.fill.color,o)]:[],c=a.length&&a.every(Boolean)?a:n?.behind?[n.behind]:[];if(!c.length)return null;if(s.textGradient){let p=to(s.textGradient).map(u=>({fg:u.color,ratio:Math.min(...c.map(h=>nt(u.color,h)))})).sort((u,h)=>u.ratio-h.ratio)[0];return{ratio:p.ratio,fg:p.fg,bgs:c,letters:!0}}let d=s.color?ai(e,s.color,o):n?.color||Rn(e,o).text;return d?{ratio:Math.min(...c.map(p=>nt(d,p))),fg:d,bgs:c}:null}function $w(e){let t=[];for(let o of["light","dark"])for(let n of Object.keys(e.tokens.elements??{})){let s=za(e,n,o);s&&s.ratio<Kt&&t.push({check:"contrast",severity:"advice",message:`${o} theme: element ${n} text on its fill is ${s.ratio.toFixed(2)}:1, needs ${Kt}:1`})}return t}function Lw(e){let t=e.tokens.typography;return t.baseSizePx/t.scaleRatio}function rg(e){let t=Lw(e);return t+1e-9<ng?[{check:"font-floor",message:`Smallest text is ${t.toFixed(2)}px, the floor is ${ng}px`}]:[]}var Aw=e=>({check:"copyright",severity:"hard",message:e});function Mw(e,t,o){let n=ls(e);if(n==="gradient"){let s=e.tokens.backdrop?.gradient?.[t];if(s)return to(s).map((r,i,l)=>({what:i===0?"the gradient's start":i===l.length-1?"the gradient's end":`the gradient's color ${i+1}`,color:r.color}))}if(n==="photo"){let r=`#${Math.round(255*Math.min(1,e.tokens.backgroundDim[t].brightness)).toString(16).padStart(2,"0").repeat(3)}`.toUpperCase();return[{what:"a dark photo",color:"#000000",photo:!0},{what:"a light photo",color:r,photo:!0}]}return[{what:"the page background",color:o}]}function ig(e){let t=[],o=[...["light","dark"].map(n=>({label:n,base:n,own:void 0})),...(e.tokens.themes.extra??[]).map(n=>({label:n.name,base:n.base,own:n.colors}))];for(let{label:n,base:s,own:r}of o){let i=Rn(e,s,r);if(!i)continue;let l=r??e.tokens.themes[s],a=e.tokens.panelOpacity[s].panel;for(let c of Mw(e,s,l.background)){let d=Ho(c.color,l.panel??l.surface,a);for(let[p,u]of[["words",i.text],["links",i.link]]){let h=nt(u,d);if(h<Kt){let f=c.what==="the page background"?"the page panel":`the page panel over ${c.what}`,m=`${n} theme: Jcink's copyright ${p} on ${f} are ${h.toFixed(2)}:1, need ${Kt}:1`;t.push(c.photo?{check:"copyright",severity:"soft",message:`${m}. Check it over the real photo`}:Aw(m))}}}}return t}var lg=/^#[0-9a-f]{6}$/,Tw=e=>lg.test(e);function Fa(e){let t=e.trim().toLowerCase();return t.startsWith("#")||(t=`#${t}`),/^#[0-9a-f]{3}$/.test(t)&&(t=`#${t[1]}${t[1]}${t[2]}${t[2]}${t[3]}${t[3]}`),lg.test(t)?t:null}function ag(e){let t=parseInt(e.slice(1),16),o=(t>>16&255)/255,n=(t>>8&255)/255,s=(t&255)/255,r=Math.max(o,n,s),i=r-Math.min(o,n,s),l=0;return i&&(r===o?l=(n-s)/i%6:r===n?l=(s-o)/i+2:l=(o-n)/i+4,l*=60,l<0&&(l+=360)),{h:l,s:r?i/r:0,v:r}}function Na(e,t,o){let n=s=>{let r=(s+e/60)%6;return Math.round((o-o*t*Math.max(0,Math.min(r,4-r,1)))*255)};return`#${[n(5),n(3),n(1)].map(s=>s.toString(16).padStart(2,"0")).join("")}`}function Ow(e,t=7){let o=Rs(e);return Array.from({length:t},(n,s)=>Bi({...o,l:92-77*s/(t-1)}))}function Rw(){try{let e=localStorage.getItem("musewith-brief"),t=e?JSON.parse(e).palette:[];return Array.isArray(t)?t.filter(o=>typeof o=="string"&&Tw(o)).slice(0,12):[]}catch{return[]}}var kt=(e,t={},o)=>{let n=document.createElement(e);for(let[s,r]of Object.entries(t))n.setAttribute(s,r);return o!==void 0&&(n.textContent=o),n},Ba=null;function ps(e){let t=Fa(e.value)??"#000000",o=ag(t),n=kt("div",{class:"cp"}),s=kt("button",{type:"button",class:"cp-button","aria-expanded":"false","aria-label":`${e.label}: ${t}. Change color`}),r=kt("span",{class:"cp-chip","aria-hidden":"true"}),i=kt("span",{class:"cp-code"});s.append(r,i);let l=kt("div",{class:"cp-panel",role:"group","aria-label":`${e.label} color`});l.hidden=!0,n.append(s,l);let a=kt("div",{class:"cp-square",role:"slider",tabindex:"0","aria-label":"Shade: left to right is color strength, top to bottom is brightness"}),c=kt("span",{class:"cp-dot","aria-hidden":"true"});a.append(c);let d=kt("input",{type:"range",min:"0",max:"359",step:"1",class:"cp-hue","aria-label":"Hue"}),p=kt("input",{type:"text",class:"cp-hex",maxlength:"7",spellcheck:"false",autocomplete:"off","aria-label":"Hex code"}),u=kt("div",{class:"cp-tools"});u.append(p);let h=window.EyeDropper;if(h){let P=kt("button",{type:"button",class:"cp-small"},"Pick from screen");P.addEventListener("click",()=>{new h().open().then(G=>{let K=Fa(G.sRGBHex);K&&w(K)}).catch(()=>{})}),u.append(P)}let f=kt("div",{class:"cp-swatches",role:"list","aria-label":"Lighter and darker"}),m=kt("div",{class:"cp-reuse"}),g=kt("p",{class:"cp-contrast","aria-live":"polite"}),v=kt("button",{type:"button",class:"cp-small cp-done"},"Done");l.append(a,d,u,kt("p",{class:"cp-head"},"Lighter and darker"),f,m,g,v);let y=(P,G)=>{let K=kt("button",{type:"button",class:"cp-swatch",role:"listitem",title:`${G} ${P}`,"aria-label":`${G} ${P}`});return K.style.background=P,P===t&&K.setAttribute("aria-current","true"),K.addEventListener("click",()=>w(P)),K};function b(P=!1){r.style.background=t,i.textContent=t,s.setAttribute("aria-label",`${e.label}: ${t}. Change color`),a.style.background=`linear-gradient(to top, #000, transparent), linear-gradient(to right, #fff, ${Na(o.h,1,1)})`,c.style.left=`${o.s*100}%`,c.style.top=`${(1-o.v)*100}%`,c.style.background=t,a.setAttribute("aria-valuetext",`${Math.round(o.s*100)}% strength, ${Math.round(o.v*100)}% brightness`),P||(d.value=String(Math.round(o.h))),document.activeElement!==p&&(p.value=t),f.replaceChildren(...Ow(t).map((K,le)=>y(K,le<3?"Lighter":le>3?"Darker":"Middle")));let G=e.against?.();if(G){let K=nt(t,G.hex);g.textContent=`Against ${G.label}: ${K.toFixed(1)} to 1. ${K>=4.5?"Easy to read.":K>=3?"Fine for big text only.":"Hard to read."}`,g.className=`cp-contrast ${K>=4.5?"cp-ok":"cp-low"}`}else g.textContent=""}function w(P,G){t=P,o=G??ag(P),b(!!G),e.onInput(t)}function k(){m.replaceChildren();let P=[["Your skin's colors",e.palette?.()??[]],["Your mood colors",Rw().map(G=>({label:"Mood color",hex:G}))]];for(let[G,K]of P){let le=new Set,ze=K.flatMap(O=>{let B=Fa(O.hex);return!B||le.has(B)?[]:(le.add(B),[{label:O.label,hex:B}])});if(!ze.length)continue;let we=kt("div",{class:"cp-swatches",role:"list","aria-label":G});we.append(...ze.map(O=>y(O.hex,O.label))),m.append(kt("p",{class:"cp-head"},G),we)}}let $=P=>{let G=a.getBoundingClientRect(),K=Math.min(1,Math.max(0,(P.clientX-G.left)/G.width)),le=1-Math.min(1,Math.max(0,(P.clientY-G.top)/G.height)),ze={h:o.h,s:K,v:le};w(Na(ze.h,K,le),ze)};a.addEventListener("pointerdown",P=>{a.setPointerCapture(P.pointerId),$(P)}),a.addEventListener("pointermove",P=>{a.hasPointerCapture(P.pointerId)&&$(P)}),a.addEventListener("keydown",P=>{let G=P.shiftKey?.1:.02,K={...o};if(P.key==="ArrowLeft")K.s=Math.max(0,K.s-G);else if(P.key==="ArrowRight")K.s=Math.min(1,K.s+G);else if(P.key==="ArrowUp")K.v=Math.min(1,K.v+G);else if(P.key==="ArrowDown")K.v=Math.max(0,K.v-G);else return;P.preventDefault(),w(Na(K.h,K.s,K.v),K)}),d.addEventListener("input",()=>{let P={...o,h:Number(d.value)};w(Na(P.h,P.s,P.v),P)}),p.addEventListener("input",()=>{let P=Fa(p.value);p.setAttribute("aria-invalid",P?"false":"true"),P&&P!==t&&w(P)}),p.addEventListener("blur",()=>{p.value=t,p.setAttribute("aria-invalid","false")});let N=()=>{l.hidden=!0,s.setAttribute("aria-expanded","false"),Ba===N&&(Ba=null)};return s.addEventListener("click",()=>{if(!l.hidden)return N();Ba?.(),Ba=N,k(),b(),l.hidden=!1,s.setAttribute("aria-expanded","true"),e.onOpen?.()}),v.addEventListener("click",()=>{N(),s.focus()}),l.addEventListener("keydown",P=>{P.key==="Escape"&&(N(),s.focus())}),b(),n}var us=(e,t,o)=>Math.max(t,Math.min(o,e));function hs(e,t,o){let n=Rs(e);return Bi({l:t(n.l),a:n.a*o,b:n.b*o})}function cg(e,t){let o=t==="dark",n=o?.8:.6,s=Rs(e.background).l,r=o?us(100-s,6,16):us(100-s,92,97),i=d=>Math.abs(Rs(d).l-s),l={...e};l.background=hs(e.background,()=>r,n);for(let d of["surface","panel"]){let p=e[d];p&&(l[d]=hs(p,()=>o?us(r+i(p)*1.2,r,26):us(r+i(p)*1.2,r,100),n))}for(let d of["surfaceAlt","card"]){let p=e[d];p&&(l[d]=hs(p,()=>o?us(r+i(p)*1.2,r+3,30):us(r-i(p)*.4,82,r-3),n))}let a=(d,p)=>u=>us(100-u,d,p);l.border=hs(e.border,o?a(22,40):a(72,88),n),e.borderStrong&&(l.borderStrong=hs(e.borderStrong,o?a(32,58):a(55,78),n)),l.text=hs(e.text,o?a(82,94):a(8,22),n),l.textMuted=hs(e.textMuted,o?a(62,76):a(34,48),n);let c=[l.background,l.surface,l.surfaceAlt,l.panel,l.card].filter(d=>!!d);return l.text=_s(l.text,c,7),l.textMuted=_s(l.textMuted,c,4.5),l.link=_s(e.link,c,4.5),l.accent=_s(e.accent,[l.background,l.surface],3),l.onAccent=_s(e.onAccent,[l.accent],4.5),l}var _w={300:"Light",400:"Regular",500:"Medium",600:"Semibold",700:"Bold",800:"Extra bold",900:"Black"},Yc={header:"Header",navigation:"Navigation",index:"Forum index",postRow:"Posts",profile:"Profile",topicList:"Topic list",memberList:"Member list",boardStats:"Board stats"},ms={skin:"Whole skin",header:"Wrapper: header and menu",index:"Forum rows and stats",topics:"Topic rows",posts:"Post rows and mini profiles",profile:"Profile",members:"Member list rows"},Pw={index:"index",topics:"forum",posts:"topic",profile:"profile",members:"members"},dg={header:"header",navigation:"header",index:"index",boardStats:"index",topicList:"topics",postRow:"posts",profile:"profile",memberList:"members"},To={background:"Page background",surface:"Panels",surfaceAlt:"Boxes",text:"Text",textMuted:"Quiet text",accent:"Accent",onAccent:"Text on accent",link:"Links",border:"Borders",panel:"Large panel tint",card:"Card tint",borderStrong:"Strong lines"},pg=["background","surface","surfaceAlt","text","textMuted","accent","onAccent","link","border"],ug=["panel","card","borderStrong"],Iw={background:"text",surface:"text",surfaceAlt:"text",panel:"text",card:"text",text:"surface",textMuted:"surface",link:"surface",accent:"onAccent",onAccent:"accent"},zw={text:"text",textMuted:"text",link:"text",onAccent:"text",border:"line",borderStrong:"line"},Fw={forums:"Forums",posts:"Posts",profile:"Profile",topics:"Topics",members:"Members",stats:"Stats"},Nw={above:"Above the header",below:"Under the header",tworows:"Two rows",collapsible:"Open, can close",toggle:"Closed, opens on tap",all:"All shown, one after another",tabs:"Tabs, one at a time",fold:"Each folds open and shut",click:"On a tap or click",hover:"Under the pointer",board:"Board panel open",shut:"Shut until tapped"},Da=e=>e===!0?"On":e===!1?"Off":String(e).replace(/[-_]/g," ").replace(/^./,t=>t.toUpperCase());function T(e,t={},o){let n=document.createElement(e);for(let[s,r]of Object.entries(t))n.setAttribute(s,r);return o!==void 0&&(n.textContent=o),n}function Ye(e,t={},o){let n=document.createElement(e);for(let[s,r]of Object.entries(t))n.setAttribute(s,r);return o!==void 0&&(n.textContent=o),n}var Bw=0;function q(e,t,o){let n=T("div",{class:"tune-row"});n.dataset.find=t;let s=o.matches("wa-select, wa-slider, wa-switch")?o:o.querySelector(":scope > wa-select, :scope > wa-slider, :scope > wa-switch");if(s?.tagName==="WA-SWITCH")s.textContent=t;else if(s)s.setAttribute("label",t);else{let r=`tune-${++Bw}`;(o.matches("input, select")?o:o.querySelector("input, select")??o).id=r,n.append(T("label",{for:r},t))}return n.append(o),e.append(n),n}var Jc="(max-width: 699px)",Xt="__none";function Ee(e,t,o){let n=e[0]?.value===""&&e[0].label.endsWith("\u2026")?e[0].label:"",s=Ye("wa-select",{size:"small"});n&&s.setAttribute("placeholder",n);for(let i of n?e.slice(1):e)s.append(Ye("wa-option",{value:i.value||Xt},i.label));return(i=>{let l=i||(n?"":Xt);s.setAttribute("value",l),s.value=l})(t),s.addEventListener("change",()=>o(s.value===Xt?"":s.value)),s}function et(e,t,o,n,s,r){let i=T("span",{class:"tune-slider"}),l=Ye("wa-slider",{min:String(e),max:String(t),step:String(o),value:String(n),size:"small"}),a=T("input",{type:"number",min:String(e),max:String(t),step:String(o),class:"tune-num","aria-label":"Type a number"}),c=T("output",{}),d=(String(o).split(".")[1]??"").length,p=u=>{let h=s(u),f=h.match(/^-?[\d.]+\s*([a-z%°]*)$/i);c.textContent=f?f[1]:h};return a.value=String(n),p(n),l.addEventListener("input",()=>{let u=Number(l.value);a.value=String(u),p(u),r(u)}),a.addEventListener("change",()=>{let u=Number(a.value);if(!Number.isFinite(u)||a.value.trim()===""){a.value=String(l.value);return}let h=Number((Math.round((Math.min(t,Math.max(e,u))-e)/o)*o+e).toFixed(d));a.value=String(h),l.value=h,p(h),r(h)}),i.append(l,a,c),i}function Js(e,t){let o=Ye("wa-switch",{size:"small"});return e&&o.setAttribute("checked",""),o.checked=e,o.addEventListener("change",()=>t(o.checked)),o}function hg(e,t,o,n){let s=Ye("wa-button",{size:"small",appearance:"outlined",class:"tune-icon-btn",title:t});return s.append(Ye("wa-icon",{name:e,label:t})),s.disabled=o,s.addEventListener("click",n),s}function li(e,t,o,n){let s=Ye("wa-details",{class:e,summary:t,appearance:"plain"});return o&&s.setAttribute("open",""),n&&(s.addEventListener("wa-show",r=>r.target===s&&n(!0)),s.addEventListener("wa-hide",r=>r.target===s&&n(!1))),s}function ci(e,t,o,n){let s=T("div",{class:"tune-grad"}),r=T("div",{class:"tune-grad-strip",role:"img","aria-label":"How the gradient looks"});r.style.background=as({...t,shape:"linear",angle:90}),s.append(r);let i=(a,c)=>{a.stops=c.map(p=>({color:p.color,at:Math.round(p.at)}));let d=to(a);a.from=d[0].color,a.to=d[d.length-1].color},l=to(t);if(l.forEach((a,c)=>{let d=T("div",{class:"tune-grad-stop"}),p=`Color ${c+1}`;d.append(T("span",{class:"tune-grad-name"},p),ps({label:p,value:a.color,palette:n,onInput:h=>o(f=>{let m=to(f);m[c].color=h,i(f,m)})}));let u=et(0,100,1,a.at,h=>`${Math.round(h)}%`,h=>o(f=>{let m=to(f);m[c].at=h,i(f,m)}));if(u.classList.add("tune-grad-at"),d.append(u),l.length>2){let h=T("button",{type:"button",class:"pv-btn tune-small"},"Remove");h.setAttribute("aria-label",`Remove ${p.toLowerCase()}`),h.addEventListener("click",()=>o(f=>{let m=to(f);m.splice(c,1),i(f,m)},!0)),d.append(h)}s.append(d)}),l.length<Qd){let a=T("button",{type:"button",class:"pv-btn tune-small"},"Add a color");a.addEventListener("click",()=>o(c=>{let d=to(c),p=0;for(let m=1;m<d.length;m++)d[m].at-d[m-1].at>d[p+1].at-d[p].at&&(p=m-1);let u=d[p],h=d[p+1],f=[1,3,5].map(m=>Math.round((parseInt(u.color.slice(m,m+2),16)+parseInt(h.color.slice(m,m+2),16))/2).toString(16).padStart(2,"0"));d.splice(p+1,0,{color:`#${f.join("")}`,at:(u.at+h.at)/2}),i(c,d)},!0)),s.append(a)}q(s,"Shape",Ee([{value:"linear",label:"In a line"},{value:"radial",label:"In circles from a point"},{value:"conic",label:"Sweeping around a point"}],t.shape,a=>o(c=>c.shape=a,!0))),t.shape!=="radial"&&q(s,t.shape==="conic"?"Starting angle":"Direction",et(0,360,1,t.angle,a=>`${Math.round(a)}\xB0`,a=>o(c=>c.angle=Math.round(a)))),t.shape!=="linear"&&(q(s,"Center, left to right",et(0,100,1,t.x??50,a=>`${Math.round(a)}%`,a=>o(c=>c.x=Math.round(a)))),q(s,"Center, top to bottom",et(0,100,1,t.y??50,a=>`${Math.round(a)}%`,a=>o(c=>c.y=Math.round(a))))),e.append(s)}function mg(e,t){let o={},n=new Set,s="skin",r="",i=new Set,l=new Set,a=matchMedia("(min-width: 1100px)");a.addEventListener("change",()=>bs());let c=matchMedia(Jc);c.addEventListener("change",()=>bs());let d=null,p=null,u=null,h=null;function f(E,S,I,A){let L=`${s}:${S}`,_=n.has(L)||!l.has(s)&&!E.querySelector("wa-details.tune-group");_&&n.add(L);let j=li("tune-group",S,_,W=>W?n.add(L):n.delete(L));return A&&j.append(T("p",{class:"tune-also"},`Also changes: ${A}.`)),I&&j.append(T("p",{class:"tune-note"},I)),E.append(j),j}function m(E,S,I){let A=Ye("wa-select",{size:"small",value:E||Xt});S&&A.append(Ye("wa-option",{value:Xt},typeof S=="string"?S:"Same as body text"));let L=t.fonts.some(_=>_.fonts.includes(E??""));E&&!L&&A.append(Ye("wa-option",{value:E},E));for(let _ of t.fonts){A.append(T("small",{},_.label));for(let j of _.fonts)A.append(Ye("wa-option",{value:j},j))}return A.value=E||Xt,A.addEventListener("change",()=>I(A.value===Xt?"":A.value)),A}let g=!1;function v(){if(g)return;g=!0;let E=t.fonts.flatMap(A=>A.fonts),S=[...new Set(E.join(""))].join(""),I=document.createElement("link");I.rel="stylesheet",I.href=`https://fonts.googleapis.com/css2?${E.map(A=>`family=${encodeURIComponent(A).replace(/%20/g,"+")}`).join("&")}&text=${encodeURIComponent(S)}&display=swap`,document.head.append(I)}function y(E,S,I){let A=T("div",{class:"tune-words",role:"toolbar","aria-label":"Words"}),L=Ye("wa-select",{size:"small",value:E.font||Xt,class:"tune-words-font","aria-label":"Font"});L.append(Ye("wa-option",{value:Xt},"The layout's font"));for(let ue of t.fonts){L.append(T("small",{},ue.label));for(let ce of ue.fonts){let Fe=Ye("wa-option",{value:ce},ce);Fe.style.fontFamily=`"${ce}", system-ui, sans-serif`,L.append(Fe)}}E.font&&!t.fonts.some(ue=>ue.fonts.includes(E.font))&&L.append(Ye("wa-option",{value:E.font},E.font)),L.value=E.font||Xt,E.font&&(L.style.fontFamily=`"${E.font}", system-ui, sans-serif`),L.addEventListener("wa-show",v),L.addEventListener("pointerenter",v,{once:!0}),L.addEventListener("focusin",v,{once:!0}),L.addEventListener("change",()=>I(ue=>ue.font=L.value===Xt?void 0:L.value,!0)),A.append(L);let _=T("div",{class:"tune-words-strip"}),j=(ue,ce,Fe,ot)=>{let ft=Ye("wa-button",{size:"small",appearance:Fe?"accent":"outlined",variant:Fe?"brand":"neutral",class:"tune-icon-btn",title:ce});return ft.setAttribute("aria-pressed",String(Fe)),ft.append(Ye("wa-icon",{name:ue,label:ce})),ft.addEventListener("click",ot),ft},W=Ye("wa-button-group",{label:"Bold, italic, underline"}),F=(E.weight??S.weight)>=600;W.append(j("text-b","Bold",F,()=>I(ue=>ue.weight=F?400:700,!0)),j("text-italic","Italic",E.italic===!0,()=>I(ue=>ue.italic=E.italic?void 0:!0,!0)),j("text-underline","Underline",E.underline===!0,()=>I(ue=>ue.underline=E.underline?void 0:!0,!0))),_.append(W);let M=Ye("wa-select",{size:"small",value:E.case??Xt,class:"tune-words-case","aria-label":"Letters",title:"Letters"});M.append(Ye("wa-option",{value:Xt},"Aa"));for(let[ue,ce]of Object.entries(cp))M.append(Ye("wa-option",{value:ue},ce));M.value=E.case??Xt,M.addEventListener("change",()=>I(ue=>ue.case=M.value===Xt?void 0:M.value,!0)),_.append(M);let V=Ye("wa-button-group",{label:"Line up"});for(let[ue,ce]of[["left","text-align-left"],["center","text-align-center"],["right","text-align-right"],["justify","text-align-justify"]]){let Fe=E.align===ue;V.append(j(ce,`Line up: ${dp[ue]}`,Fe,()=>I(ot=>ot.align=Fe?void 0:ue,!0)))}_.append(V);let U=E.size??(Math.round(S.size)||16),ne=T("span",{class:"tune-words-size",role:"group","aria-label":"Text size"}),J=T("output",{"aria-live":"polite"},`${U} px`);E.size===void 0&&J.classList.add("tune-unset-out");let pe=ue=>I(ce=>ce.size=Math.min(br[1],Math.max(br[0],U+ue)),!0);if(ne.append(hg("minus","Smaller text",U<=br[0],()=>pe(-1)),J,hg("plus","Bigger text",U>=br[1],()=>pe(1))),_.append(ne),A.append(_),E.size!==void 0||E.font||E.weight!==void 0||E.italic!==void 0||E.underline!==void 0||E.case||E.align){let ue=T("button",{type:"button",class:"tune-link"},"Words back to the layout's own");ue.addEventListener("click",()=>I(ce=>{for(let Fe of["size","font","weight","italic","underline","case","align"])delete ce[Fe]},!0)),A.append(ue)}return A}function b(E,S){let I=T("section",{class:"tune-inspect","aria-label":"The element you picked"}),A=I,L={layout:T("div",{class:"tune-inspect-pane",role:"tabpanel",id:"tune-pane-layout"}),style:T("div",{class:"tune-inspect-pane",role:"tabpanel",id:"tune-pane-style"})},_=n.has("insp-tab:style")||S.phone&&!n.has("insp-tab:layout")?"style":"layout",j=(z,D,te=L.style)=>{let re=`insp:${z}`,ae=li("tune-inspect-group",z,n.has(re)||D&&!n.has(`!${re}`),je=>{n.delete(je?`!${re}`:re),n.add(je?re:`!${re}`)});return te.append(ae),A=ae,ae},W=T("div",{class:"tune-inspect-head"}),F=S.name.indexOf(": "),M=T("div");M.append(T("h3",{},F>0?S.name.slice(0,F):S.name)),F>0&&M.append(T("p",{class:"tune-note tune-inspect-what"},S.name.slice(F+2))),W.append(M);let V=T("button",{type:"button",class:"pv-btn"},"Done");V.addEventListener("click",()=>t.pick?.(null)),W.append(V),A.append(W);let U=T("div",{class:"tune-inspect-tabs",role:"tablist","aria-label":"Settings for it"});for(let[z,D]of[["layout","Layout"],["style","Style"]]){let te=T("button",{type:"button",role:"tab",id:`tune-tab-${z}`,"aria-controls":`tune-pane-${z}`,"aria-selected":String(z===_)},D);te.tabIndex=z===_?0:-1,te.addEventListener("click",()=>{n.delete("insp-tab:layout"),n.delete("insp-tab:style"),n.add(`insp-tab:${z}`);for(let[re,ae]of Object.entries(L))ae.hidden=re!==z;for(let re of U.querySelectorAll("[role=tab]")){let ae=re===te;re.setAttribute("aria-selected",String(ae)),re.tabIndex=ae?0:-1}}),te.addEventListener("keydown",re=>{if(re.key!=="ArrowLeft"&&re.key!=="ArrowRight")return;let ae=U.querySelector(`[role=tab]:not(#${te.id})`);ae.click(),ae.focus()}),U.append(te)}I.append(U);for(let[z,D]of Object.entries(L))D.setAttribute("aria-labelledby",`tune-tab-${z}`),D.hidden=z!==_,I.append(D);if(A=L.layout,!S.phone&&S.piece){let[z,D,...te]=S.piece.split("/"),re=te.join("/"),ae=t.parts.find(H=>H.id===t.spec().parts[z]?.part),je=ae?.slots?.[D],R=ae?`${ae.id}/${D}`:"";if(ae&&yr(D)&&(!je||t.spec().layout?.canvases?.[R]||t.lib.canvases?.[R])){let H=T("div",{class:"tune-inspect-place"});H.append(T("p",{class:"tune-inspect-sub"},D===gt?"Where it sits in the header":`Where it sits in the ${Qe(z)}: ${Po[D].toLowerCase()}`)),Kf(H,{section:z,slot:D,id:re},{spec:t.spec,dispatch:se=>t.dispatch(se)},t.lib,{shade:G,shaded:K,headerImage:{get:()=>t.spec().images.header??"",set:se=>se&&!/^https:\/\/[^\s"'<>()]+$/.test(se)?"That address won't work. It must start with https:// and have no spaces, quotes or brackets.":(t.change(Re=>{se?Re.images.header=se:delete Re.images.header},!0),null)}});let oe=D===gt?[]:t.splitParts?.(S.piece)??[];if(oe.length){let se=S.piece,Re=T("button",{type:"button",class:"pv-btn"},"Split into pieces");Re.addEventListener("click",()=>t.splitPiece?.(se)),H.append(T("p",{class:"tune-note"},`Split it into ${oe.join(", ")}, so each moves on its own.`),Re)}L.layout.append(H)}if(je){let H=T("div",{class:"tune-inspect-place"});H.append(T("p",{class:"tune-inspect-sub"},`Where it sits in ${je.label.replace(/^The /,"the ")}`)),P(H,z,D,je,re);let oe=T("button",{type:"button",class:"tune-link"},`Every piece in ${je.label.replace(/^The /,"the ")}`);oe.addEventListener("click",()=>{let he=dg[z];he&&(s=he),n.add(`${s}:Layout`),bs(),e.querySelector(".tune-area")?.scrollIntoView({block:"start"})}),H.append(oe);let se=t.splitParts?.(S.piece)??[];if(se.length){let he=S.piece,He=T("button",{type:"button",class:"pv-btn"},"Split into pieces");He.addEventListener("click",()=>t.splitPiece?.(he)),H.append(T("p",{class:"tune-note"},`Split it into ${se.join(", ")}, so each moves on its own.`),He)}L.layout.append(H);let Re=go(t.spec(),t.lib).parts[t.spec().parts[z].part]?.slots[D]?.template,at=Bo(z,Re??""),Le=T("details",{class:"tune-inspect-layers",open:""});Le.append(T("summary",{},"Layers")),Uc(Le,at,{spec:t.spec,dispatch:he=>t.dispatch(he),select:he=>he&&t.selectPiece?.(he),selected:()=>S.piece??null},go(t.spec(),t.lib)),L.layout.append(Le)}}let ne=S.address,J=t.spec().tokens.elements?.[ne]??{},pe=t.theme(),ue=t.spec().tokens.themes[pe],ce=(z,D=!1)=>t.change(te=>{let re=te.tokens.elements??={},ae=re[ne]??={};z(ae);for(let je of Object.keys(ae))ae[je]===void 0&&delete ae[je];Object.keys(ae).length||delete re[ne],Object.keys(re).length||delete te.tokens.elements},D),Fe=z=>z===""?void 0:z;if(q(L.layout,"Hide it",Js(!!J.hide,z=>ce(D=>D.hide=z||void 0))),S.phone&&(L.layout.append(T("p",{class:"tune-note"},"Dragging and resizing need a tablet or computer. Here you can hide pieces, hide them on phones, change their phone order, copy and delete.")),S.piece)){let[z,D]=S.piece.split("/"),te=go(t.spec(),t.lib).parts[t.spec().parts[z]?.part??""]?.slots[D]?.template;if(te){let re=T("details",{class:"tune-inspect-layers",open:""});re.append(T("summary",{},"Layers")),Uc(re,Bo(z,te),{spec:t.spec,dispatch:ae=>t.dispatch(ae),select:ae=>ae&&t.selectPiece?.(ae),selected:()=>S.piece??null,phone:!0},go(t.spec(),t.lib)),L.layout.append(re)}else if(yr(D)&&D!==gt&&t.spec().parts[z]){let re=T("details",{class:"tune-inspect-layers",open:""});re.append(T("summary",{},"Layers")),Zf(re,{section:z,slot:D,part:t.spec().parts[z].part},{spec:t.spec,dispatch:ae=>t.dispatch(ae),select:ae=>ae&&t.selectPiece?.(ae),selected:()=>S.piece??null,phone:!0},t.lib),L.layout.append(re)}}let ot=(z,D,te,re)=>{let ae=D===void 0?"":typeof D=="string"?D:"own";q(A,z,Ee([{value:"",label:"The layout's own"},...Object.entries(Cs).map(([je,R])=>({value:je,label:R.label})),{value:"own",label:"A color of my own"}],ae,je=>ce(R=>{if(je==="own"){let H=/^#[0-9a-f]{6}$/i.test(te)?te.toLowerCase():ue.accent;re(R,{light:H,dark:H})}else re(R,Fe(je))},!0))),D&&typeof D!="string"&&q(A,`${z}, ${pe} theme`,ps({label:z,value:D[pe],palette:le,onInput:je=>ce(R=>re(R,{...D,[pe]:je}))}))};j("Colors",!1),S.now.words!==!1&&ot("Text color",J.color,S.now.color,(z,D)=>z.color=D),A.append(T("p",{class:"tune-note"},/ornament/i.test(S.name)?t.spec().tokens.ornament.family==="none"?"Pick an ornament style in Whole skin, Ornaments, and the motif shows here. It shows in its Fill color.":"The ornament shows in its Fill color. Pick it under Fill.":"The fill, its gradients and pictures are under Fill."));let ft=T("div",{class:"tune-warnings","aria-live":"polite"});A.append(ft),p=()=>{if(ft.textContent="",S.now.words===!1)return;let z=t.spec(),D=t.theme(),te=za(z,ne,D,S.seen?.theme===D?S.seen:void 0);if(!te)return;let re=te.ratio.toFixed(2);if(te.ratio>=Kt){ft.append(T("p",{class:"tune-ok"},`Easy to read: ${re} to 1.`));return}ft.append(T("p",{class:"tune-warn-head"},`This text may be hard to read: ${re} to 1. Easy reading starts at 4.5 to 1. A fix is recommended, not required.`));let ae=z.tokens.elements?.[ne]??{},je=D==="light"?"dark":"light",R=(he,He)=>{let Ne=z.tokens.themes[je]?ai(z,he,je):null;return D==="light"?{light:He,dark:Ne??He}:{light:Ne??He,dark:He}},H=T("div",{class:"tune-choices",role:"group","aria-label":"Ways to make it easier to read"}),oe=new Set,se=(he,He,Ne,lt)=>{if(!He||oe.has(he+He+Ne))return;oe.add(he+He+Ne);let _t=T("button",{type:"button",class:"tune-choice"}),po=T("span",{class:"tune-sample","aria-hidden":"true"},"Aa");po.style.color=He,po.style.background=Ne,_t.append(po,T("span",{},he)),_t.addEventListener("click",()=>ce(lt,!0)),H.append(_t)},Re=te.bgs[0],at=te.bgs.every(he=>nt(he,"#000000")<nt(he,"#ffffff"));if(te.letters){ft.append(T("p",{class:"tune-note"},"The hardest part is the gradient color "+te.fg+". Move that color in Text effects, or keep it as it is."));return}for(let[he,He,Ne]of[["Darker text","#000000",4.5],["Lighter text","#ffffff",4.5],["Extra clear text",at?"#ffffff":"#000000",7]]){let lt=Un(te.fg,te.bgs,He,Ne);lt&&se(he,lt,Re,_t=>_t.color=R(ae.color,lt))}let Le=!ae.fill?.layers?.length&&ae.fill?.color?ai(z,ae.fill.color,D):null;if(Le){let he=nt(te.fg,"#000000")<nt(te.fg,"#ffffff"),He=Un(Le,[te.fg],he?"#ffffff":"#000000");He&&se(he?"Lighter fill":"Darker fill",te.fg,He,Ne=>Ne.fill={...Ne.fill,color:R(ae.fill?.color,He)})}H.childElementCount&&(ft.append(T("p",{class:"tune-note"},"Pick one, or keep your colors as they are.")),ft.append(H))},p(),j("Words",!S.now.pic).hidden=S.now.words===!1,L.style.prepend(A),A.append(y(J,S.now,ce));let rr=(z,D,te,re,ae,je,R)=>{let H=J[D]??Math.min(re,Math.max(te,Math.round(je/ae)*ae)),oe=q(A,z,et(te,re,ae,H,R,se=>{oe.classList.remove("tune-unset"),ce(Re=>Re[D]=se)}));if(J[D]===void 0)oe.classList.add("tune-unset");else{let se=T("button",{type:"button",class:"tune-link"},"Use the layout's own");se.addEventListener("click",()=>ce(Re=>delete Re[D],!0)),oe.append(se)}},ir=li("tune-inspect-group tune-more","More word settings",n.has("insp:more"),z=>z?n.add("insp:more"):n.delete("insp:more"));A.append(ir);let ar=A;A=ir,q(A,"Weight",Ee([{value:"",label:"The layout's own"},...[300,400,500,600,700,800,900].map(z=>({value:String(z),label:_w[z]??String(z)}))],J.weight?String(J.weight):"",z=>ce(D=>D.weight=z?Number(z):void 0))),rr("Letter spacing","spacing",-2,20,.5,S.now.spacing,z=>`${z} px`),rr("Line height","lineHeight",.8,3,.05,S.now.lineHeight||1.4,z=>`${z}\xD7`),A=ar;let lr=li("tune-inspect-group tune-more","Text effects",n.has("insp:fx")||!!(J.textGradient||J.stroke||J.textShadow),z=>z?n.add("insp:fx"):n.delete("insp:fx"));A.append(lr),A=lr,q(A,"Gradient letters",Js(!!J.textGradient,z=>ce(D=>{z?D.textGradient={from:ue.accent,to:ue.text,angle:90,shape:"linear",stops:[{color:ue.accent,at:0},{color:ue.text,at:100}]}:delete D.textGradient},!0))),J.textGradient&&(A.append(T("p",{class:"tune-note"},"Check it in both themes. Every color of the gradient has to read well on what sits behind it.")),ci(A,J.textGradient,(z,D)=>ce(te=>z(te.textGradient),D),le));let St=J.stroke?.width??0;if(q(A,"Outline",et(0,up,.5,St,z=>z?`${z} px`:"None",z=>ce(D=>{z?D.stroke={width:z,color:D.stroke?.color??"text"}:delete D.stroke},!!z!=!!St))),J.stroke&&ot("Outline color",J.stroke.color,ue.text,(z,D)=>z.stroke={width:z.stroke?.width??1,color:D??"text"}),q(A,"Text shadow",Ee([{value:"",label:"None"},...Object.entries(pp).map(([z,D])=>({value:z,label:D}))],J.textShadow??"",z=>ce(D=>D.textShadow=Fe(z)))),A=ar,S.now.pic){if(j("Picture",!0),q(A,"Shape",Ee([{value:"",label:"The layout's own"},...Object.entries(gp).map(([z,D])=>({value:z,label:D}))],J.ratio??"",z=>ce(D=>D.ratio=Fe(z),!0))),!S.now.framed){let z=Math.round(Math.min(tn[1],Math.max(tn[0],S.now.width||200))),D=J.box?.w&&J.box.w!=="auto"&&"px"in J.box.w?J.box.w.px:void 0,te=q(A,"Width",et(tn[0],tn[1],1,D??z,re=>`${re} px`,re=>{te.classList.remove("tune-unset"),ce(ae=>ae.box={...ae.box,w:{px:re}})}));if(D===void 0)te.classList.add("tune-unset");else{let re=T("button",{type:"button",class:"tune-link"},"Use the layout's own");re.addEventListener("click",()=>ce(ae=>{let{w:je,...R}=ae.box??{};ae.box=Object.keys(R).length?R:void 0},!0)),te.append(re)}}q(A,"What stays in view",Ee([{value:"",label:"The layout's own"},...Object.entries(bp).map(([z,D])=>({value:z,label:D}))],J.focus??"",z=>ce(D=>D.focus=Fe(z),!0))),A.append(T("p",{class:"tune-note"},"On phones a picture never runs wider than the screen. Images of any size are trimmed to fit the shape.")),L.style.prepend(A)}if(A=Jf({el:T,row:q,select:Ee,slider:et,checkbox:Js,group:(z,D)=>j(z,D),color:(z,D,te,re)=>ot(z,D,te,re),gradient:(z,D,te)=>ci(z,D,te,le)},{now:J,seen:{padX:S.now.padX,padY:S.now.padY,radius:S.now.radius,width:S.now.width},roles:{accent:ue.accent,surface:ue.surface,text:ue.text,border:ue.border},set:ce,guarded:!!S.now.guard,framed:!!S.now.framed,memo:n,id:ne}),q(A,"Edge shape",Ee([{value:"",label:"Straight (the layout's own)"},...Object.entries(hp).map(([z,D])=>({value:z,label:D}))],J.edge?.shape??"",z=>ce(D=>{z?D.edge={shape:z,side:D.edge?.side??"bottom",size:D.edge?.size??12}:delete D.edge},!0))),J.edge){let z=J.edge;q(A,"Shaped side",Ee(Object.entries(mp).map(([D,te])=>({value:D,label:te})),z.side,D=>ce(te=>te.edge={...z,side:D}))),q(A,"Edge size",et(ml[0],ml[1],1,z.size,D=>`${D} px`,D=>ce(te=>te.edge={...te.edge,size:D}))),A.append(T("p",{class:"tune-note"},"The shape trims the box's own edge, its shadow included. Room for it is added inside, so the words stay clear."))}q(A,"Texture",Ee([{value:"",label:"None"},...Object.entries(fp).map(([z,D])=>({value:z,label:D}))],J.texture?.kind??"",z=>ce(D=>{z?D.texture={kind:z,strength:D.texture?.strength??.12}:delete D.texture},!0))),J.texture&&q(A,"Texture strength",et(3,50,1,Math.round(J.texture.strength*100),z=>`${z} %`,z=>ce(D=>D.texture={...D.texture,strength:z/100})));{let z=q(A,"How solid",et(10,100,5,Math.round((J.opacity??(S.now.opacity||1))*100),D=>`${D} %`,D=>{z.classList.remove("tune-unset"),ce(te=>te.opacity=D/100)}));J.opacity===void 0&&z.classList.add("tune-unset")}let In=T("div",{class:"tune-inspect-foot"});S.parents.length&&q(In,"Pick the box around it",Ee([{value:"",label:"Choose a bigger box\u2026"},...S.parents.map(z=>({value:z.address,label:z.name}))],"",z=>z&&t.pick?.(z))),L.layout.append(In),I.append(T("p",{class:"tune-note"},"Settings here apply everywhere this shows, like every post's date."));let ws=T("button",{type:"button",class:"pv-btn tune-fix"},"Use the layout's own look for this element");ws.disabled=!t.spec().tokens.elements?.[ne],ws.addEventListener("click",()=>t.change(z=>{delete z.tokens.elements?.[ne],z.tokens.elements&&!Object.keys(z.tokens.elements).length&&delete z.tokens.elements},!0)),I.append(ws),E.append(I)}function w(E,S,I,A){let L=[],_=qc.filter(([pe])=>pe===E).map(([,pe])=>pe),j=_.map(pe=>S[pe]),W=S[A[0]??_[0]],F=(pe,ue,ce,Fe,ot)=>{!ce||L.some(ft=>ft.role===ue&&ft.color===ce)||L.push({label:pe,role:ue,color:ce,fg:Fe,bg:ot})},M=To[E].toLowerCase(),V=Un(S[E],j,"#000000"),U=Un(S[E],j,"#ffffff");F(`Darker ${M}`,E,V,V??"",W),F(`Lighter ${M}`,E,U,U??"",W);let ne=j.every(pe=>nt(pe,"#000000")<nt(pe,"#ffffff")),J=Un(S[E],j,ne?"#ffffff":"#000000",7);F(`Extra clear ${M}`,E,J,J??"",W);for(let pe of A){if(pe==="panel"||pe==="card"||!I[pe])continue;let ue=nt(S[E],"#000000")<nt(S[E],"#ffffff"),ce=Un(I[pe],[S[E]],ue?"#ffffff":"#000000");F(`${ue?"Lighter":"Darker"} ${To[pe].toLowerCase()}`,pe,ce,S[E],ce??"")}return L}function k(){let E=t.spec(),S=t.theme();if(p?.(),d){d.textContent="";let I=sg(E).filter(A=>A.message.startsWith(`${S} theme`));if(!I.length)h=null,d.append(T("p",{class:"tune-ok"},"All text is easy to read on its background."));else{d.append(T("p",{class:"tune-warn-head"},"Some text may be hard to read. A fix is recommended, not required. You confirm your choice once at checkout."));let A=T("ul",{class:"tune-warn"}),L=Rn(E,S),_=E.tokens.themes[S],j=new Map;for(let W of I){let F=W.message.match(/: (\w+) on (\w+) is ([\d.]+):1/);if(F&&F[1]in To){let M=F[1];j.set(M,[...j.get(M)??[],F[2]]),A.append(T("li",{},`${To[M]} on ${To[F[2]].toLowerCase()}: ${F[3]} to 1. Easy reading starts at 4.5 to 1.`))}else if(F=W.message.match(/element (\S+) text on its fill is ([\d.]+):1/)){let M=F[1],V=T("li",{},`Text you styled yourself, on its fill: ${F[2]} to 1. `);if(t.pick){let U=T("button",{type:"button",class:"tune-link"},"Show it");U.addEventListener("click",()=>t.pick?.(M)),V.append(U)}A.append(V)}else A.append(T("li",{},W.message.replace(/^\w+ theme: /,"")))}d.append(A),h&&!j.has(h)&&(h=null);for(let[W,F]of j){let M=T("button",{type:"button",class:"pv-btn tune-fix","aria-expanded":String(h===W)},`Fix ${To[W].toLowerCase()}`);M.addEventListener("click",()=>{h=h===W?null:W,k()}),d.append(M)}if(h){let W=h,F=T("div",{class:"tune-choices",role:"group","aria-label":`Ways to fix ${To[W].toLowerCase()}`});F.append(T("p",{class:"tune-note"},"Pick one, or keep your colors as they are."));for(let V of w(W,L,_,j.get(W))){let U=T("button",{type:"button",class:"tune-choice"}),ne=T("span",{class:"tune-sample","aria-hidden":"true"},"Aa");ne.style.color=V.fg,ne.style.background=V.bg,U.append(ne,T("span",{},V.label)),U.addEventListener("click",()=>{h=null,t.change(J=>{J.tokens.themes[S][V.role]=V.color},!0)}),F.append(U)}let M=T("button",{type:"button",class:"pv-btn"},"Keep my colors");M.addEventListener("click",()=>{h=null,k()}),F.append(M),d.append(F)}}}if(d){let I=ig(E).filter(A=>A.severity==="hard");if(I.length){let A=T("div",{class:"tune-copyright",role:"status"});A.append(T("p",{class:"tune-warn-head"},"Jcink's copyright notice at the bottom of the page must stay readable. Jcink's terms require it, so this one must be fixed before checkout. Change the text, link or Large panels color."));let L=T("ul");for(let _ of I)L.append(T("li",{},_.message.replace("Jcink's copyright ","")));A.append(L),d.prepend(A)}}if(u){let I=rg(E);u.textContent=I.length?"The smallest text would fall under 12px. Raise the text size or lower the step between sizes.":"",u.hidden=!I.length}}let $;function N(E,S){let A=t.spec().parts[S],L="navigation.none",_=T("div",{class:"tune-part"});if(S==="navigation"&&t.parts.some(F=>F.id===L)){let F=A.part===L,M=T("label",{class:"tune-check"});M.append(Js(F,V=>t.change(U=>{if(V){$=U.parts.navigation;let ne=U.parts.navigation.modifiers.phonebar;U.parts.navigation={part:L,modifiers:ne===void 0?{}:{phonebar:ne}}}else U.parts.navigation=$??{part:"navigation.foundation",modifiers:{}}},!0)),document.createTextNode("No navigation bar (keeps a small line of account links)")),_.append(M)}let j=t.parts.filter(F=>F.section===S&&F.id!==L);A.part!==L&&q(_,Yc[S],Ee(j.map(F=>({value:F.id,label:F.name})),A.part,F=>t.change(M=>{let V=t.parts.find(Fe=>Fe.id===F)?.modifiers??{},U=Object.fromEntries(Object.entries(M.parts[S].modifiers).filter(([Fe,ot])=>V[Fe]?.values.includes(ot))),ne=M.parts[S].part;M.parts[S]={part:F,modifiers:U};let J=M.layout?.boxes??{},pe=`slot:${ne}/`,ue=t.lib.parts[F]?.slots??{},ce=[];for(let Fe of Object.keys(J)){let ot=Fe.startsWith(pe)?Fe.slice(pe.length):null;ot===null||!(ot in ue)||(J[Vt(F,ot)]=J[Fe],ce.push(Vt(F,ot)))}if(Ri(M),Bp(M,t.lib),ce.length&&zi(M,t.lib).length)for(let Fe of ce)delete M.layout?.boxes[Fe];M.layout&&Oi(M.layout)&&delete M.layout},!0)));let W=t.parts.find(F=>F.id===A.part);for(let[F,M]of Object.entries(W?.modifiers??{})){let V=A.modifiers[F]??M.default;q(_,M.label,Ee(M.values.map(U=>({value:String(U),label:Nw[String(U)]??Da(U)})),String(V),U=>t.change(ne=>{let J=M.values.find(pe=>String(pe)===U);ne.parts[S].modifiers[F]=J}))).classList.add("tune-sub")}for(let[F,M]of Object.entries(W?.slots??{}))P(_,S,F,M);E.append(_)}function P(E,S,I,A,L){qf(E,L!==void 0?{section:S,slot:I,id:L}:{section:S,slot:I},{spec:t.spec,dispatch:j=>t.dispatch(j)},go(t.spec(),t.lib),{label:A.label,...A.facts?{facts:A.facts}:{},shade:G,shaded:K})}function G(E){t.change(S=>{let I=S.tokens.elements??={};I[E]={...I[E],fill:{color:"surface"},padding:{l:8,r:8,t:4,b:4},corners:{all:4}}})}function K(E){return!!t.spec().tokens.elements?.[E]?.fill?.color}function le(){let E=t.spec().tokens.themes[t.theme()];return E?[...pg,...ug].flatMap(S=>E[S]?[{label:To[S],hex:E[S]}]:[]):[]}function ze(E){let S=t.spec().tokens.toggle??{spot:"corner",look:"icon"},I=(A,L=!1)=>t.change(_=>A(_.tokens.toggle??={spot:"corner",look:"icon"}),L);if(q(E,"Toggle sits",Ee([{value:"corner",label:"Floating in the corner"},{value:"nav",label:"In the navigation"},{value:"header",label:"In the header"},{value:"footer",label:"At the bottom of the page"}],S.spot,A=>I(L=>L.spot=A))).classList.add("tune-sub"),q(E,"Toggle shows",Ee([{value:"icon",label:"Moon and sun"},{value:"words",label:"Words (Dark, Light)"},{value:"both",label:"Moon and sun with words"},{value:"switch",label:"A simple switch"},{value:"custom",label:"My own emoji, word or image"}],S.look,A=>I(L=>L.look=A,!0))).classList.add("tune-sub"),S.look==="custom"){let A="An emoji, a word up to 12 letters, or an image address that starts with https://",L=T("p",{class:"tune-note"},A);for(let[_,j]of[["light","Shown in light theme"],["dark","Shown in dark theme"]]){let W=T("input",{type:"text",maxlength:"300",spellcheck:"false",placeholder:_==="light"?"\u{1F319}":"\u2600\uFE0F"});W.value=S.custom?.[_]??"",W.addEventListener("change",()=>{let F=W.value.trim();if(F&&!Gd(F)){L.textContent="That won't work. Use an emoji, a short word with no quotes or brackets, or an https:// image address.";return}L.textContent=A,I(M=>{M.custom??={},F?M.custom[_]=F:delete M.custom[_]})}),q(E,j,W).classList.add("tune-sub")}E.append(L)}E.append(T("p",{class:"tune-note"},"When the spot you pick isn't on screen (some headers hide on phones), the toggle floats in the corner instead."))}function we(E,S){if(c.matches)return;let I=f(E,"Layout","A layout change after purchase carries a small fee. Everything else here is free to change.");for(let A of S)N(I,A)}function O(E,S,I){let A=t.spec().tokens.typography,L=f(E,"Fonts","Give these spots a font of their own. The skin's main fonts are under Whole skin.",I);for(let _ of S)q(L,Ad[_],m(A.spotFonts?.[_],"Keep the skin's font",j=>t.change(W=>{let F=W.tokens.typography,M={...F.spotFonts??{}};j?M[_]=j:delete M[_],Object.keys(M).length?F.spotFonts=M:delete F.spotFonts})))}function B(E,S){let I=t.spec().tokens.shape,A=f(E,"Corners","Each corner starts at the skin's roundness (Whole skin, Shape). A corner shows only where the box has a background or border.");for(let L of S){A.append(T("p",{class:"tune-sub-head"},Td[L]));let _=I.corners?.[L]??{},j=T("button",{type:"button",class:"pv-btn tune-fix"},"Use the skin's corners");for(let W of mi){let F=q(A,Od[W],et(0,Rd,1,_[W]??I.radiusPx,M=>`${M}px`,M=>t.change(V=>{let U=V.tokens.shape.corners??={};(U[L]??={})[W]=M})));F.classList.add("tune-corner"),_[W]===void 0&&F.classList.add("tune-unset"),F.querySelector(".tune-slider").addEventListener("input",()=>{F.classList.remove("tune-unset"),j.disabled=!1})}j.disabled=!I.corners?.[L],j.addEventListener("click",()=>t.change(W=>{let F=W.tokens.shape.corners;F&&(delete F[L],Object.keys(F).length||delete W.tokens.shape.corners)},!0)),A.append(j)}}function Z(E,S,I){let A=t.spec(),L=f(E,S==="small"?"Small pictures":Nd[S],`Anything left on "The layout's own" keeps the layout's look. Size stays with the layout.`,I),_=A.tokens.avatars?.[S]??{},j=(M,V)=>t.change(U=>{let ne=U.tokens.avatars??={},J=ne[S]??={};V?J[M]=V:delete J[M],Object.keys(J).length||delete ne[S],Object.keys(ne).length||delete U.tokens.avatars},!0),W=M=>[{value:"",label:"The layout's own"},...Object.entries(M).map(([V,U])=>({value:V,label:U}))];q(L,"Shape",Ee(W(Bd),_.shape??"",M=>j("shape",M))),q(L,"Frame",Ee(W(Dd),_.frame??"",M=>j("frame",M))),q(L,"Frame color",Ee(W(Hd),_.frameColor??"",M=>j("frameColor",M))),q(L,"Keep in view",Ee(W(Vd),_.focus??"",M=>j("focus",M)));let F=T("button",{type:"button",class:"pv-btn tune-fix"},"Use the layout's own look here");F.disabled=!A.tokens.avatars?.[S],F.addEventListener("click",()=>t.change(M=>{M.tokens.avatars&&(delete M.tokens.avatars[S],Object.keys(M.tokens.avatars).length||delete M.tokens.avatars)},!0)),L.append(F)}function ee(E,S){let I=t.spec(),A=np[S];if(!A.parts.includes(I.parts[A.section].part))return;let L=f(E,tp[S],S==="header"?"What fills the header's box. A header photo still sits on top.":"The big picture behind the framed portrait. The framed portrait stays as it is."),_=I.tokens.covers?.[S],j=I.tokens.themes[I.tokens.themes.light?"light":"dark"],W=S==="header"?sp:[...ep],F=(M,V=!1)=>t.change(U=>M(U.tokens.covers[S]),V);if(q(L,"Fill",Ee([{value:"",label:"The layout's own"},...W.map(M=>({value:M,label:op[M]}))],_?.fill??"",M=>t.change(V=>{let U=V.tokens.covers??={};if(!M)delete U[S];else{let ne=U[S]??{fill:M};ne.fill=M,M==="color"&&(ne.color??=j.accent),M==="gradient"&&(ne.gradient??={from:j.accent,to:j.background,angle:180,shape:"linear",stops:[{color:j.accent,at:0},{color:j.background,at:100}]}),U[S]=ne}Object.keys(U).length||delete V.tokens.covers},!0))),!!_){if(_.fill==="image"){let M=T("input",{type:"text",inputmode:"url",placeholder:"https://",spellcheck:"false"});M.value=_.image??"";let V="Upload it to your board's File Manager, then paste its address.",U=T("p",{class:"tune-note"},V);M.addEventListener("change",()=>{let ne=M.value.trim();if(ne&&!/^https:\/\/[^\s"'<>()]+$/.test(ne))return void(U.textContent="That address won't work. It must start with https:// and have no spaces, quotes or brackets.");U.textContent=V,F(J=>{ne?J.image=ne:delete J.image},!0)}),q(L,"Picture address",M),L.append(U)}if(_.fill==="field"&&L.append(T("p",{class:"tune-note"},"Each character pastes a picture address into a profile field. Pick that field under Whole skin, Custom profile fields. A blank field shows the blurred portrait.")),_.fill==="group"&&L.append(T("p",{class:"tune-note"},"Uses the colors under Whole skin, Member group colors. A group with no color there uses the text color.")),_.fill==="color"&&q(L,"Color",ps({label:"Cover color",value:_.color??j.accent,palette:le,onInput:M=>F(V=>V.color=M)})),_.fill==="gradient"&&_.gradient&&ci(L,_.gradient,(M,V)=>F(U=>M(U.gradient),V),le),_.fill==="blur"||_.fill==="field"||_.fill==="image"){let M=_.blur??(_.fill==="image"?0:24);q(L,"Blur",et(0,40,1,M,V=>V?`${V}px`:"Sharp",V=>F(U=>U.blur=V)))}}}let Y={header:"Under the header",headings:"Under headings",posts:"Between posts",marks:"Marks before headings"};function Q(E,S,I,A="Ornaments"){let L=t.spec().tokens.ornament,_=f(E,A,"");if(L.family==="none"){_.append(T("p",{class:"tune-note"},"Pick an ornament style under Whole skin first."));return}let j=L.places??Zs(L),W=M=>t.change(V=>{let U=structuredClone(V.tokens.ornament.places??Zs(V.tokens.ornament));M(U),V.tokens.ornament.places=U}),F=(M,V,U)=>{let ne=T("label",{class:"tune-check"});ne.append(Js(V,U),document.createTextNode(M)),_.append(ne)};for(let M of S)F(Y[M],j[M],V=>W(U=>U[M]=V));for(let M of I)F(`Corners on ${Fw[M].toLowerCase()}`,j.corners.includes(M),V=>W(U=>{U.corners=V?[...new Set([...U.corners,M])]:U.corners.filter(ne=>ne!==M)}))}function We(E){let S=t.spec(),I=t.theme(),A=f(E,"Board name","Your own words."),L=T("input",{type:"text",maxlength:"80"});L.value=S.board.name,L.addEventListener("input",()=>t.change(R=>R.board.name=L.value.trim()||"Your Board")),q(A,"Name",L);let _=T("input",{type:"text",maxlength:"160"});_.value=S.board.tagline,_.addEventListener("input",()=>t.change(R=>R.board.tagline=_.value.trim())),q(A,"Tagline",_);let j=f(E,"Themes","Both gives visitors a light and dark toggle. A visitor's own pick wins over the first theme."),W=S.tokens.themes,F=W.light&&W.dark?"both":W.light?"light":"dark";q(j,"This skin has",Ee([{value:"both",label:"Light and dark, with a toggle"},{value:"light",label:"Light only"},{value:"dark",label:"Dark only"}],F,R=>t.change(H=>{let oe=H.tokens.themes;for(let se of["light","dark"]){let Re=se==="light"?"dark":"light",at=R==="both"||R===se;at&&!oe[se]&&(oe[se]=o[se]??cg(oe[Re],se)),!at&&oe[se]&&(o[se]=oe[se],delete oe[se])}oe[oe.defaultTheme]||(oe.defaultTheme=oe.light?"light":"dark")},!0))),F==="both"&&(q(j,"First theme",Ee([{value:"light",label:"Light"},{value:"dark",label:"Dark"}],W.defaultTheme,R=>t.change(H=>H.tokens.themes.defaultTheme=R))),ze(j)),j.append(T("p",{class:"tune-note"},"A new theme starts from your other theme's colors, flipped. Tune it under Colors."));let M=S.tokens.themes.extra??[],V=t.extra?.()??null,U=f(E,"Extra themes",`Up to ${cl} more themes, each with a name you pick. An extra theme keeps the background and group colors of the theme it is built on. Only its colors are its own. The switch steps through every theme.`);if(M.forEach((R,H)=>{let oe=T("input",{type:"text",maxlength:String(Ud),"aria-label":`Name of extra theme ${H+1}`});oe.value=R.name,oe.addEventListener("change",()=>{let Le=oe.value.replace(/[<>]/g,"").trim();Le&&Le!==R.name&&t.change(he=>he.tokens.themes.extra[H].name=Le,!0)}),q(U,`Theme ${H+1} name`,oe),q(U,"Built on",Ee([{value:"light",label:"Light"},{value:"dark",label:"Dark"}],R.base,Le=>t.change(he=>he.tokens.themes.extra[H].base=Le,!0)));let se=T("div",{class:"tune-row tune-add"}),Re=T("button",{type:"button",class:"pv-btn"},V===H+1?"On screen":"View this theme");Re.setAttribute("aria-pressed",String(V===H+1)),Re.addEventListener("click",()=>t.viewExtra?.(V===H+1?null:H+1));let at=T("button",{type:"button",class:"pv-btn"},"Remove");at.addEventListener("click",()=>{V&&t.viewExtra?.(null),t.change(Le=>{Le.tokens.themes.extra.splice(H,1),Le.tokens.themes.extra.length||delete Le.tokens.themes.extra},!0)}),se.append(Re,at),U.append(se)}),M.length<cl){let R=T("button",{type:"button",class:"pv-btn"},"Add a theme");R.addEventListener("click",()=>{let oe=M.length+1;t.change(se=>{let Re=se.tokens.themes,at=Re[I]?I:Re.defaultTheme;(Re.extra??=[]).push({name:`Theme ${oe+2}`,base:at,colors:JSON.parse(JSON.stringify(Re[at]))})},!0),t.viewExtra?.(oe)});let H=T("div",{class:"tune-row tune-add"});H.append(R),U.append(H)}F!=="both"&&M.length&&ze(U);let ne=V?M[V-1]:void 0,J=R=>ne?R.tokens.themes.extra[V-1].colors:R.tokens.themes[I],pe=f(E,`Colors (${ne?ne.name:I} theme)`,"Switch the view to Light or Dark to edit that theme. View this theme, under Extra themes, edits an extra theme."),ue=J(S),ce=T("div",{class:"tune-colors"});for(let R of[...pg,...ug.filter(H=>ue[H])]){let H=Iw[R],oe=ps({label:To[R],value:ue[R],onInput:se=>t.change(Re=>J(Re)[R]=se),onOpen:()=>t.showColor?.(J(t.spec())[R],zw[R]??"fill"),palette:le,against:()=>{let se=H&&J(t.spec())[H];return se?{label:To[H].toLowerCase(),hex:se}:void 0}});q(ce,To[R],oe)}pe.append(ce),d=T("div",{class:"tune-warnings","aria-live":"polite"}),pe.append(d);let Fe={1:"Validating",2:"Guests",3:"Members",4:"Admin",5:"Banned"},ot={};try{let R=JSON.parse(localStorage.getItem("musewith-brief")??"{}");for(let H of R.board?.groups??[])Number.isInteger(H.id)&&H.id>0&&H.id<1e3&&(ot[String(H.id)]=typeof H.name=="string"?H.name.slice(0,40):"")}catch{}let ft=f(E,`Member group colors (${I} theme)`,"Names of members in a group show in its color. Use the group numbers from your Admin CP.");for(let[R,H]of Object.entries(S.tokens.groupColors).sort((oe,se)=>Number(oe[0])-Number(se[0]))){let oe=ps({label:`Group ${R}`,value:typeof H=="string"?H:H[I],onInput:Le=>t.change(he=>{let He=he.tokens.groupColors[R],Ne=typeof He=="string"?{light:He,dark:He}:{...He};Ne[I]=Le,he.tokens.groupColors[R]=Ne}),onOpen:()=>{let Le=t.spec().tokens.groupColors[R];Le&&t.showColor?.(typeof Le=="string"?Le:Le[I],"text")},palette:le,against:()=>({label:"panels",hex:t.spec().tokens.themes[I].surface})}),se=ot[R]||Fe[R],Re=q(ft,se?`Group ${R} (${se})`:`Group ${R}`,oe),at=T("button",{type:"button",class:"pv-btn tune-small","aria-label":`Remove group ${R}`},"Remove");at.addEventListener("click",()=>t.change(Le=>delete Le.tokens.groupColors[R],!0)),Re.classList.add("tune-gc"),Re.append(at)}let rr=T("div",{class:"tune-row tune-add"}),ir=T("input",{type:"number",min:"1",max:"999",step:"1",placeholder:"Group number","aria-label":"Group number"}),ar=T("button",{type:"button",class:"pv-btn"},"Add a group");ar.addEventListener("click",()=>{let R=String(Math.trunc(Number(ir.value)));if(!/^[1-9]\d{0,2}$/.test(R)||R in S.tokens.groupColors)return;let H=S.tokens.themes[I].link;t.change(oe=>oe.tokens.groupColors[R]=H,!0)}),rr.append(ir,ar),ft.append(rr);let lr=Object.keys(ot).filter(R=>!(R in S.tokens.groupColors));if(lr.length){let R=T("div",{class:"tune-row tune-add"});R.append(T("span",{class:"tune-note"},"From your brief:"));for(let H of lr){let oe=T("button",{type:"button",class:"pv-btn"},ot[H]?`Add ${ot[H]} (${H})`:`Add group ${H}`);oe.addEventListener("click",()=>t.change(se=>se.tokens.groupColors[H]=S.tokens.themes[I].link,!0)),R.append(oe)}ft.append(R)}let St=f(E,"Background and panels",`What sits behind the page. The photo is shared by both themes. Gradients and panels are set for the ${I} theme.`),In=ls(S);if(q(St,"Behind the page",Ee([{value:"photo",label:"A photo"},{value:"gradient",label:"A gradient"},{value:"plain",label:"Plain color"}],In,R=>t.change(H=>{let oe=H.tokens.backdrop??={kind:"plain"};if(oe.kind=R,R==="gradient"&&!oe.gradient){let se=Re=>{let at=H.tokens.themes[Re]??H.tokens.themes[Re==="light"?"dark":"light"];return{from:at.background,to:at.surfaceAlt,angle:180,shape:"linear"}};oe.gradient={light:se("light"),dark:se("dark")}}},!0))),In==="photo"||In==="plain"&&S.tokens.backdrop?.kind!=="plain"){let R=T("input",{type:"text",inputmode:"url",placeholder:"https://",spellcheck:"false"});R.value=S.images.background?.startsWith("blob:")?"":S.images.background??"";let H="Upload it to your board's File Manager, then paste its address.",oe=T("p",{class:"tune-note"},H);R.addEventListener("change",()=>{let Le=R.value.trim();if(Le&&!/^https:\/\/[^\s"'<>()]+$/.test(Le)){oe.textContent="That address won't work. It must start with https:// and have no spaces, quotes or brackets.";return}oe.textContent=H,t.change(he=>{Le?he.images.background=Le:delete he.images.background,he.tokens.backdrop&&(he.tokens.backdrop.kind="photo")},!0)}),q(St,"Background photo",R),St.append(oe);let se=T("input",{type:"file",accept:"image/png, image/jpeg, image/webp, image/gif",class:"tune-file"});se.addEventListener("change",()=>{let Le=se.files?.[0];Le&&t.change(he=>{he.images.background?.startsWith("blob:")&&URL.revokeObjectURL(he.images.background),he.images.background=URL.createObjectURL(Le),he.tokens.backdrop&&(he.tokens.backdrop.kind="photo")},!0)});let Re=T("label",{class:"pv-btn tune-file-btn"},"Try a picture from this device");Re.append(se);let at=T("div",{class:"tune-row"});if(at.append(Re),St.append(at),S.images.background?.startsWith("blob:")&&St.append(T("p",{class:"tune-note"},"Showing a picture from this device, in this preview only. For your skin, upload it to your board's File Manager and paste its address above.")),S.images.background){let Le=S.tokens.backgroundDim[I];q(St,"Photo brightness",et(.1,1.5,.05,Le.brightness,Ne=>`${Math.round(Ne*100)}%`,Ne=>t.change(lt=>lt.tokens.backgroundDim[I].brightness=Ne))),q(St,"Photo color",et(0,2,.05,Le.saturation,Ne=>Ne===0?"Gray":`${Math.round(Ne*100)}%`,Ne=>t.change(lt=>lt.tokens.backgroundDim[I].saturation=Ne)));let he=S.tokens.backdrop?.overlay?.[I],He=S.tokens.themes[I];if(q(St,`Over the photo (${I} theme)`,Ee([{value:"none",label:"Nothing"},{value:"color",label:"A color"},{value:"gradient",label:"A gradient"}],he?he.gradient?"gradient":"color":"none",Ne=>t.change(lt=>{let _t=lt.tokens.backdrop??={kind:"photo"},po=_t.overlay??={};if(Ne==="none")delete po[I];else{let tl=po[I]??{color:He.background,strength:.4};Ne==="gradient"?tl.gradient??={from:He.background,to:He.text,angle:180,shape:"linear",stops:[{color:He.background,at:0},{color:He.text,at:100}]}:delete tl.gradient,po[I]=tl}Object.keys(po).length||delete _t.overlay},!0))),he){let Ne=(lt,_t=!1)=>t.change(po=>lt(po.tokens.backdrop.overlay[I]),_t);he.gradient?ci(St,he.gradient,(lt,_t)=>Ne(po=>lt(po.gradient),_t),le):q(St,"Overlay color",ps({label:"Overlay color",value:he.color,palette:le,onInput:lt=>Ne(_t=>_t.color=lt)})),q(St,"How strongly it covers the photo",et(0,1,.05,he.strength,lt=>`${Math.round(lt*100)}%`,lt=>Ne(_t=>_t.strength=lt)))}}}In==="gradient"&&ci(St,S.tokens.backdrop.gradient[I],(R,H)=>t.change(oe=>R(oe.tokens.backdrop.gradient[I]),H),le);let ws=S.tokens.panelOpacity[I];q(St,"Cards",et(0,1,.05,ws.card,R=>`${Math.round(R*100)}% solid`,R=>t.change(H=>H.tokens.panelOpacity[I].card=R))),q(St,"Large panels",et(0,1,.05,ws.panel,R=>`${Math.round(R*100)}% solid`,R=>t.change(H=>H.tokens.panelOpacity[I].panel=R))),St.append(T("p",{class:"tune-note"},"Below 100% the background shows through. Readability tips under Colors update as you go."));let z=S.tokens.typography,D=f(E,"Fonts and sizes","Each area can also give single spots a font of their own.");q(D,"Headings",m(z.headingFont,!1,R=>t.change(H=>H.tokens.typography.headingFont=R))),q(D,"Body text",m(z.bodyFont,!1,R=>t.change(H=>H.tokens.typography.bodyFont=R))),q(D,"Labels and buttons",m(z.labelFont,!0,R=>t.change(H=>{R?H.tokens.typography.labelFont=R:delete H.tokens.typography.labelFont}))),q(D,"Text size",et(13,20,.5,z.baseSizePx,R=>`${R}px`,R=>t.change(H=>H.tokens.typography.baseSizePx=R))),q(D,"Step between sizes",et(1.1,1.4,.01,z.scaleRatio,R=>R.toFixed(2),R=>t.change(H=>H.tokens.typography.scaleRatio=R))),q(D,"Text size button",Js(S.tokens.extras.fontSizeToggle,R=>t.change(H=>H.tokens.extras.fontSizeToggle=R))),D.append(T("p",{class:"tune-note"},"Readers can make the text larger with an Aa button above the footer, and beside the light and dark switch in the menu or header. Their pick stays in their browser.")),q(D,"Jcink copyright notice",Ee(Id.map(R=>({value:R,label:zd[R]})),z.copyrightSize??"jcink",R=>t.change(H=>{R==="jcink"?delete H.tokens.typography.copyrightSize:H.tokens.typography.copyrightSize=R}))),u=T("p",{class:"tune-warn-head",role:"status"}),D.append(u);let te=S.tokens.shape,re=f(E,"Shape and spacing","Each area can also shape the corners of its own boxes.");q(re,"Corner roundness",et(0,32,1,te.radiusPx,R=>`${R}px`,R=>t.change(H=>H.tokens.shape.radiusPx=R))),q(re,"Border width",et(0,4,.5,te.borderWidthPx,R=>`${R}px`,R=>t.change(H=>H.tokens.shape.borderWidthPx=R))),q(re,"Shadows",Ee(["none","soft","strong"].map(R=>({value:R,label:Da(R)})),te.shadow,R=>t.change(H=>H.tokens.shape.shadow=R))),q(re,"Spacing",Ee([{value:"compact",label:"Compact"},{value:"cozy",label:"Cozy"},{value:"spacious",label:"Spacious"}],te.density,R=>t.change(H=>H.tokens.shape.density=R))),q(re,"Page width",Ee(_d.map(R=>({value:R,label:Pd[R]})),te.pageWidth??"boxed",R=>t.change(H=>{R==="boxed"?delete H.tokens.shape.pageWidth:H.tokens.shape.pageWidth=R})));let ae=S.tokens.ornament,je=f(E,"Ornaments","Each design is drawn from our own shape rules, never by AI. Each area picks where its ornaments show.");if(q(je,"Style",Ee(xa.map(R=>({value:R,label:R==="deco"?"Art Deco":Da(R)})),ae.family,R=>t.change(H=>{H.tokens.ornament.family=R,R!=="none"&&H.tokens.ornament.amount<=0&&!H.tokens.ornament.places&&(H.tokens.ornament.amount=.3)},!0))),ae.family!=="none"){q(je,"Detail",et(0,1,.05,ae.ornate??.5,oe=>oe<.34?"Plain":oe<.67?"Medium":"Ornate",oe=>t.change(se=>se.tokens.ornament.ornate=oe)));let R=T("button",{type:"button",class:"pv-btn"},"Try another design");R.addEventListener("click",()=>t.change(oe=>oe.tokens.ornament.seed=(oe.tokens.ornament.seed+1+Math.floor(Math.random()*997))%1e5));let H=T("div",{class:"tune-row"});H.append(R),je.append(H)}Q(E,["headings","marks"],[],"Ornaments on every heading"),_e(E),Ue(E)}function _e(E){let S=Object.entries(t.fieldRoles?.()??{}).filter(([F])=>!F.startsWith("field_"));if(!S.length)return;let I=t.spec(),A=eg(),L=f(E,"Custom profile fields","Pick the field from your board that fills each spot. A spot set to Not on my board stays out of the skin. The preview shows sample answers, so it looks the same whatever number you pick."),_=(F,M)=>t.change(V=>{M?V.fields[F]=M:delete V.fields[F]},!0);if(A.length){let F=T("button",{type:"button",class:"pv-btn"},"Match my fields by name"),M=T("p",{class:"tune-note",role:"status"});F.addEventListener("click",()=>{let U=Qf(Object.fromEntries(S),A);t.change(ne=>{for(let[J]of S)delete ne.fields[J];Object.assign(ne.fields,U)},!0),M.textContent=`Matched ${Object.keys(U).length} of ${S.length} spots. Check each one below.`});let V=T("div",{class:"tune-row"});V.append(F),L.append(V,M)}else{let F=T("p",{class:"tune-note"}),M=T("a",{href:"/skin-builder/brief/"},"your brief");F.append("List your board's fields in ",M," to pick them by name. Or type each field's number from your Admin CP."),L.append(F)}for(let[F,M]of S){let V=I.fields[F],U;if(A.length){let J=[{value:"",label:"Not on my board"},...A.map(pe=>({value:String(pe.id),label:pe.name?`Field ${pe.id}: ${pe.name}`:`Field ${pe.id}`}))];V&&!A.some(pe=>pe.id===V)&&J.push({value:String(V),label:`Field ${V}`}),U=Ee(J,V?String(V):"",pe=>_(F,pe?Number(pe):null))}else{let J=T("input",{type:"number",min:"1",max:"999",step:"1",inputmode:"numeric",placeholder:"Not on my board"});J.value=V?String(V):"",J.addEventListener("change",()=>{let pe=Math.trunc(Number(J.value));_(F,J.value.trim()&&pe>=1&&pe<=999?pe:null)}),U=J}let ne=q(L,Ia(M.label),U);M.label!==Ia(M.label)&&(ne.title=M.label)}let j=T("button",{type:"button",class:"pv-btn"},"Download field sheet");j.addEventListener("click",()=>{let F=t.spec(),M=og(F.skinName,tg(t.fieldRoles?.()??{},F.fields)),V=T("a",{href:URL.createObjectURL(new Blob([M],{type:"text/html"})),download:`${F.skinName.replace(/[^\w -]+/g,"").trim()||"skin"} field sheet.html`});document.body.append(V),V.click(),V.remove(),setTimeout(()=>URL.revokeObjectURL(V.href),1e3)});let W=T("div",{class:"tune-row"});W.append(j),L.append(W)}function Ue(E){let S=t.spec().tokens.buttons??{},I=f(E,"Buttons","Each button can show its words, an emoji, or both. Paste or type any emoji. Emoji-only buttons keep their words for screen readers."),A=(L,_,j=!1)=>t.change(W=>{let F=W.tokens.buttons??={},M=F[L]??{show:"words"};_(M),M.show==="words"&&!M.words&&!M.emoji?delete F[L]:F[L]=M,Object.keys(F).length||delete W.tokens.buttons},j);for(let[L,_]of[["large","Topic and forum buttons"],["small","Post buttons"]]){I.append(T("p",{class:"tune-subhead"},_));for(let j of fi.filter(W=>Fn[W].size===L)){let W=S[j],F=Fn[j].label;q(I,F,Ee(Object.keys(dl).map(V=>({value:V,label:dl[V]})),W?.show??"words",V=>A(j,U=>U.show=V,!0)));let M=W?.show??"words";if(M!=="emoji"){let V=T("input",{type:"text",maxlength:String(Zd),placeholder:F});V.value=W?.words??"",V.addEventListener("change",()=>{let U=V.value.trim().replace(/[<>]/g,"");V.value=U,A(j,ne=>{U&&U!==F?ne.words=U:delete ne.words})}),q(I,"Words",V).classList.add("tune-sub")}if(M!=="words"){let V=T("p",{class:"tune-note"}),U=T("input",{type:"text",maxlength:"12",spellcheck:"false"});U.value=W?.emoji??"",U.addEventListener("change",()=>{let J=U.value.trim();if(J&&!gi(J)){V.textContent="That won't work. Use one emoji or a few characters, with no spaces, quotes or brackets.";return}V.textContent=J?"":"Add an emoji. Until then the button shows its words.",A(j,pe=>{J?pe.emoji=J:delete pe.emoji})}),W?.emoji||(V.textContent="Add an emoji. Until then the button shows its words.");let ne=q(I,"Emoji",U);ne.classList.add("tune-sub"),V.id=`${U.id}-note`,U.setAttribute("aria-describedby",V.id),ne.after(V)}}}}function ie(E){let S=t.spec().tokens.menuIcons,I=f(E,"Menu icons","Icons for every menu and header link. Icons only keeps the words for screen readers, and the new messages count sits on the envelope.");if(q(I,"Menu links show",Ee([{value:"",label:"Words only (the layout's own)"},...Object.entries(jd).map(([L,_])=>({value:L,label:_}))],S?.show??"",L=>t.change(_=>{L?_.tokens.menuIcons={..._.tokens.menuIcons??{tile:"none"},show:L}:delete _.tokens.menuIcons},!0))),!S)return;q(I,"Tile",Ee(Object.entries(Wd).map(([L,_])=>({value:L,label:_})),S.tile,L=>t.change(_=>_.tokens.menuIcons.tile=L)));let A=S.size??(S.show==="icons"?20:16);q(I,"Icon size",et(ll[0],ll[1],1,A,L=>`${L} px`,L=>t.change(_=>_.tokens.menuIcons.size=L)))}function ge(E){we(E,["header","navigation"]),O(E,["board","nav"]),ie(E),B(E,["header","navigation"]),ee(E,"header"),Q(E,["header"],[])}function dt(E){let S=t.spec().tokens.forumImages;we(E,["index","boardStats"]),O(E,["category","forum"],"forum titles on the Topic list too");let I=f(E,"Forum images","Admins paste an image into each forum's description.");q(I,"Style",Ee([{value:"auto",label:"The layout's own style"},{value:"none",label:"None"},{value:"thumbnail",label:"Thumbnail"},{value:"banner",label:"Banner"},{value:"tile",label:"Tile"}],S.style,L=>t.change(_=>_.tokens.forumImages.style=L))),q(I,"Shape",Ee([{value:"auto",label:"Fit the style"},{value:"wide",label:"Wide"},{value:"landscape",label:"Landscape"},{value:"square",label:"Square"}],S.shape,L=>t.change(_=>_.tokens.forumImages.shape=L))),!!t.parts.find(L=>L.id===t.spec().parts.index.part)?.slots?.row?.grid?I.append(T("p",{class:"tune-note"},"This forum layout places its image as a piece: drag the Forum image piece in the preview, or set its cells under Index.")):q(I,"Where it sits",Ee([{value:"auto",label:"The layout's own spot"},{value:"top",label:"Top"},{value:"left",label:"Left"},{value:"right",label:"Right"},{value:"alternate",label:"Left and right, taking turns"},{value:"center",label:"Center, under the description"},{value:"bottom",label:"Bottom"},{value:"behind",label:"Behind the words"}],S.place??"auto",L=>t.change(_=>_.tokens.forumImages.place=L))),q(I,"Keep in view",Ee(["top","center","bottom"].map(L=>({value:L,label:Da(L)})),S.focus,L=>t.change(_=>_.tokens.forumImages.focus=L))),B(E,["category","forum","stats"]),Z(E,"small","Header and menu, Topic list, Posts"),Q(E,[],["forums","stats"])}function Yt(E){we(E,["topicList"]),O(E,["topic"]),B(E,["topic"]),Q(E,[],["topics"])}function nr(E){we(E,["postRow"]),O(E,["postname","posttext"]),B(E,["post","miniprofile"]),Z(E,"post"),ee(E,"post"),Q(E,["posts"],["posts"])}function n0(E){we(E,["profile"]),O(E,["profilename"]),B(E,["profile"]),Z(E,"profile"),ee(E,"profile"),Q(E,[],["profile"])}function s0(E){we(E,["memberList"]),O(E,["membername"]),B(E,["member"]),Z(E,"member"),Q(E,[],["members"])}let Qa={skin:We,header:ge,index:dt,topics:Yt,posts:nr,profile:n0,members:s0};function bs(){let E=e.scrollTop,S=window.scrollY;e.style.minHeight=`${e.offsetHeight}px`;let I=()=>{e.scrollTop=E,Math.abs(window.scrollY-S)>1&&window.scrollTo(window.scrollX,S)};requestAnimationFrame(()=>{I(),requestAnimationFrame(()=>{I(),e.style.minHeight=""})}),e.textContent="",d=null,u=null,p=null;let A=T("div",{class:"tune-head"});A.append(T("h2",{},"Fine-tune")),e.append(A),e.append(i0());let L=t.picked?.();if(L&&L.address!==r){r=L.address;let _=(L.piece??L.address).split(/[.@/]/)[0],j=dg[_];j&&j!==s&&(s=j,i.add(j))}if(L||(r=""),L&&b(e,L),c.matches&&e.append(T("p",{class:"tune-note tune-phone"},"On a phone you can change colors, fonts, sizes, pictures, words and other looks. Tap a piece to hide it, hide it on phones only or change its phone order. Layouts, dragging and resizing need a tablet or computer.")),a.matches){let _=Ye("wa-tab-group",{class:"tune-tabs",active:s,"aria-label":"Areas of the skin"}),j=T("div");for(let[W,F]of Object.entries(ms)){_.append(Ye("wa-tab",{slot:"nav",panel:W},F));let M=Ye("wa-tab-panel",{name:W});W===s&&(j=T("div",{class:"tune-area",id:"tune-area","data-area":W}),M.append(j)),_.append(M)}_.addEventListener("wa-tab-show",W=>{let F=W.detail?.name;!F||F===s||!(F in ms)||(s=F,el(F),setTimeout(()=>{bs(),e.querySelector(`wa-tab[panel="${F}"]`)?.focus()}))}),e.append(_),Qa[s](j),l.add(s)}else for(let[_,j]of Object.entries(ms)){let W=li("tune-area-fold",j,i.has(_),V=>{V?(i.add(_),el(_)):i.delete(_)});W.setAttribute("appearance","outlined");let F=T("div",{class:"tune-area","data-area":_});W.append(F),e.append(W);let M=s;s=_,Qa[_](F),l.add(_),s=M}k()}let sr=[],mn="",r0={colour:"color",radius:"corner",rounded:"corner",round:"corner",typeface:"font",bold:"weight",padding:"room",margin:"room",avatar:"picture",portrait:"picture",photo:"picture",nav:"menu",navigation:"menu",divider:"ornament",toggle:"switch"};function vd(E){for(let S=E.previousElementSibling;S;S=S.previousElementSibling)if(S.classList.contains("tune-sub-head"))return`${S.textContent}: ${E.dataset.find}`.trim();return(E.dataset.find??"").trim()}function yd(){let E={open:new Set(n),area:s,warnBox:d,floorBox:u},S=[];for(let I of Object.keys(ms)){let A=T("div");s=I;try{Qa[I](A)}catch{continue}for(let L of A.querySelectorAll("wa-details.tune-group")){let _=L.getAttribute("summary")??"";S.push({area:I,group:_,label:""});for(let j of L.querySelectorAll(".tune-row[data-find]")){let W=vd(j);W&&!S.some(F=>F.area===I&&F.group===_&&F.label===W)&&S.push({area:I,group:_,label:W})}}}n.clear();for(let I of E.open)n.add(I);s=E.area,d=E.warnBox,u=E.floorBox,sr=S}function xd(E){let S=E.toLowerCase().split(/\s+/).filter(Boolean).map(A=>r0[A]??A);if(!S.length)return[];let I=sr.map(A=>{let L=`${A.label} ${A.group} ${ms[A.area]}`.toLowerCase();if(!S.every(j=>L.includes(j)))return null;let _=(A.label||A.group).toLowerCase();return{f:A,score:S.every(j=>_.includes(j))?A.label?1:0:2}}).filter(A=>!!A);return I.sort((A,L)=>A.score-L.score),I.slice(0,12).map(A=>A.f)}function kd(E){s=E.area,i.add(E.area),n.add(`${E.area}:${E.group}`),mn="",el(E.area),bs(),setTimeout(()=>{let S=[...e.querySelectorAll(`.tune-area[data-area="${E.area}"] wa-details.tune-group`)].find(A=>A.getAttribute("summary")===E.group);if(!S)return;S.open=!0;let I=E.label&&[...S.querySelectorAll(".tune-row[data-find]")].find(A=>vd(A)===E.label)||S;I.scrollIntoView({block:"center",behavior:document.body.classList.contains("pv-calm")?"auto":"smooth"}),I.classList.add("tune-found"),setTimeout(()=>I.classList.remove("tune-found"),2400),I.querySelector("input, select, wa-select, wa-slider, wa-switch, button")?.focus({preventScroll:!0})},80)}function i0(){let E=T("div",{class:"tune-search",role:"search"}),S=T("input",{type:"search",placeholder:"Find a setting: font, corners, buttons\u2026","aria-label":"Find a setting",autocomplete:"off","aria-controls":"tune-search-results"});S.value=mn;let I=T("div",{class:"tune-search-results",id:"tune-search-results",role:"group","aria-label":"Settings found"}),A=()=>{if(I.textContent="",!mn.trim())return;let L=xd(mn);if(!L.length){I.append(T("p",{class:"tune-note"},"No setting by that name. Try another word, like color, font or corners."));return}for(let _ of L){let j=T("button",{type:"button",class:"tune-search-hit"});j.append(T("span",{class:"tune-search-name"},_.label||_.group),T("span",{class:"tune-search-where"},_.label?`${ms[_.area]} \u203A ${_.group}`:ms[_.area])),j.addEventListener("click",()=>kd(_)),j.addEventListener("keydown",W=>{let F=[...I.querySelectorAll(".tune-search-hit")],M=F.indexOf(j);if(W.key==="ArrowDown")(F[M+1]??F[0])?.focus();else if(W.key==="ArrowUp")(M===0?S:F[M-1])?.focus();else if(W.key==="Escape")S.focus();else return;W.preventDefault()}),I.append(j)}};return S.addEventListener("focus",()=>{sr=[],setTimeout(()=>{sr.length||yd(),A()})}),S.addEventListener("input",()=>{mn=S.value,sr.length||yd(),A()}),S.addEventListener("keydown",L=>{if(L.key==="Enter"){let _=xd(mn)[0];_&&kd(_),L.preventDefault()}else L.key==="ArrowDown"?(I.querySelector(".tune-search-hit")?.focus(),L.preventDefault()):L.key==="Escape"&&mn&&(mn="",S.value="",A(),L.preventDefault())}),E.append(S,I),E}function el(E){let S=Pw[E];S&&t.showPage?.(S)}return{refresh:k,redraw:bs}}var Dw="<svg xmlns='http://www.w3.org/2000/svg' width='260' height='160'><text x='10' y='90' transform='rotate(-24 130 80)' font-family='sans-serif' font-size='18' fill='rgba(128,128,128,0.16)'>MuseWith preview</text></svg>",Hw=`<style>
html::after{content:"";position:fixed;inset:0;z-index:2147483647;pointer-events:none;background-image:url("data:image/svg+xml,${encodeURIComponent(Dw)}");}
body{-webkit-user-select:none;user-select:none;}
html[data-mw-dragging],html[data-mw-dragging] *{cursor:grabbing!important;}
</style>`,Vw=e=>e.replace(/<\/(script)/gi,"<\\/$1").replace(/<!--/g,"<\\!--");function fg(e,t,o){let n=`<script>window.__MW=${JSON.stringify(t).replace(/</g,"\\u003c")}<\/script><script>${Vw(o)}<\/script>`;return e.replace("</head>",()=>`${Hw}</head>`).replace(/<\/body>(?![\s\S]*<\/body>)/,()=>`${n}</body>`)}var fs=e=>!!e&&typeof e=="object"&&!Array.isArray(e),Qc={light:"#000000",dark:"#000000"},jw={none:[],soft:[{angle:90,distance:2,blur:8,spread:0,color:Qc,strength:.12}],strong:[{angle:90,distance:6,blur:18,spread:0,color:Qc,strength:.3}],glow:[{angle:0,distance:0,blur:12,spread:0,color:"accent",strength:.6}],inset:[{angle:90,distance:2,blur:6,spread:0,color:Qc,strength:.25,inset:!0}]},Ww={all:"all",top:"top",right:"right",bottom:"bottom",left:"left"};function Uw(e){let t={};for(let[o,n]of Object.entries(e))switch(o){case"background":e.gradient||(t.fill?t.fill.color=n:t.fill={color:n});break;case"gradient":t.fill={...fs(t.fill)?t.fill:{},layers:[{kind:"gradient",gradient:n}]};break;case"padX":t.padding={...fs(t.padding)?t.padding:{},l:n,r:n};break;case"padY":t.padding={...fs(t.padding)?t.padding:{},t:n,b:n};break;case"border":{if(!fs(n))break;let{sides:s,...r}=n;t.borders={[Ww[String(s)]??"all"]:r};break}case"radius":t.corners={all:n};break;case"width":t.box={w:{px:n}};break;case"shadow":t.shadows=structuredClone(jw[String(n)]??[]);break;default:t[o]=n}return t}function gg(e){let t=fs(e.tokens)?e.tokens:void 0;!t||!fs(t.elements)||(t.elements=Object.fromEntries(Object.entries(t.elements).map(([o,n])=>[o,fs(n)?Uw(n):n])))}var di=2,Gw=3;var bg=5,co={nudges:"Small nudges on pieces were removed. Pieces now line up on a grid instead.",order:"Element order inside pieces was reset. Move whole pieces instead.",elementNudges:"Small nudges on elements were removed.",positions:"Moved boxes went back to their layout's own place.",dropped:"Some pieces no longer fit their spot and were taken out.",retired:"A retired option was turned into its piece."},gs=class extends Error{},qe=e=>!!e&&typeof e=="object"&&!Array.isArray(e),Zw=(e,t)=>JSON.stringify(e)===JSON.stringify(t),wg=e=>yo.includes(e),Sg=e=>xo.includes(e)?e:void 0;function Cg(e,t){if(!qe(e))throw new gs("This is not a saved skin.");let o=e.specVersion??1;if(o!==1&&o!==2&&o!==3&&o!==4&&o!==5)throw typeof o=="number"&&o>bg?new gs(`This skin was saved by a newer MuseWith (version ${o}). Reload the page and try again.`):new gs(`Unknown skin version: ${String(o)}`);let n=structuredClone(e),s=new Set,r=p=>(o!==4&&o!==5&&gg(p),p.specVersion=bg,{spec:p,notes:[...s]});if(o===3||o===4||o===5){if(Xw(n,t)){let p=qe(n.layout)?n.layout:null,u=p?.canvases;p&&delete p.canvases,Kw(n),kg(n,t,s),ed(n),u!==void 0&&qe(n.layout)&&(n.layout.canvases=u)}return Ri(n),r(n)}if(o===2)return kg(n,t,s),ed(n),r(yg(n));let i=qe(n.parts)?n.parts:{},l={},a=t.migrations.filter(p=>p.version<=di);for(let p of Je){let u=i[p];if(!qe(u))continue;let h=t.parts[u.part];for(let f of a)qw(u,f.slotRenames[u.part]??{},f.oldDefaults[u.part]??{},h,s);l[p]=Yw(u,h,s)}for(let p of vg(l,t).values()){let u=0;for(let h of p){let f=l[h.section]?.slots?.[h.slot];if(f)for(let m of[...f.pieces,...f.held??[]])Ve(m.entry)||(m.id=`c${++u}`)}}for(let p of a){for(let u of Je){let h=l[u];if(h){for(let[f,m]of Object.entries(p.retired[h.part]??{}))if(f in h.modifiers){if(h.modifiers[f]===!1){let g=t.parts[h.part];for(let[v,y]of Object.entries(g?.slots??{})){let b=h.slots?.[v]??Do(y);if(!b.pieces.some(k=>k.id===m)&&!b.held?.some(k=>k.id===m))continue;let w={...b,pieces:b.pieces.filter(k=>k.id!==m)};b.held&&(w.held=b.held.filter(k=>k.id!==m)),td(h,v,y,w)}s.add(co.retired)}delete h.modifiers[f]}}}Eg(n,p.addressRenames)}for(let p of vg(l,t).values()){let u=new Map;for(let f of p)for(let m of f.def.default)u.set(m,(u.get(m)??0)+1);let h=new Map;for(let f of p){let m=l[f.section],g=w=>{if(!Ve(w.entry))return!0;let k=(h.get(w.id)??0)+1;return h.set(w.id,k),k<=Math.max(1,u.get(w.id)??0)?!0:(s.add(co.dropped),!1)},v=f.arrangement,y=v.pieces.filter(g),b=v.held?.filter(g);(y.length!==v.pieces.length||b?.length!==v.held?.length)&&td(m,f.slot,f.def,{...v,pieces:y,...b?{held:b}:{}})}}for(let p of Je)l[p]&&(i[p]=l[p]);let c=n.moves;if(qe(c))for(let p of Object.values(c))qe(p)&&Array.isArray(p.order)&&s.add(co.order),qe(p)&&Array.isArray(p.nudge)&&(p.nudge[0]||p.nudge[1])&&s.add(co.elementNudges);delete n.moves;let d=n.tokens;if(qe(d)&&"positions"in d){let p=d.positions;qe(p)&&Object.keys(p).length&&s.add(co.positions),delete d.positions}return n.specVersion=di,n.libraryVersion=t.version,ed(n),r(yg(n))}function vg(e,t){let o=new Map;for(let n of Je){let s=e[n],r=s&&t.parts[s.part];if(!(!s||!r))for(let[i,l]of Object.entries(r.slots)){let a=l.template==="wrapper"&&(n==="header"||n==="navigation")?"wrapper":`${n}:${l.template}`,c=o.get(a)??[];c.push({section:n,slot:i,def:l,arrangement:s.slots?.[i]??Do(l)}),o.set(a,c)}}return o}function ed(e){let t=qe(e.parts)?e.parts:{},o=qe(e.layout)&&qe(e.layout.boxes)?e.layout.boxes:{};for(let s of Object.values(t))if(qe(s)){for(let[r,i]of Object.entries(s.slots??{})){let l=i.held??[],a=i.grid?i.pieces.reduce((u,h)=>Math.max(u,h.cell?h.cell.r+h.cell.h-1:0),0):0,c=l.map(({cell:u,...h})=>{let f={...h,hidden:!0};return i.grid&&a<Ge&&(f.cell={c:1,w:i.grid.cols,r:++a,h:1}),f}),{held:d,...p}=i;o[Vt(s.part,r)]={...p,pieces:[...i.pieces,...c]}}delete s.slots}let n=qe(e.layout)?e.layout.page:void 0;Object.keys(o).length||n?e.layout={boxes:o,...n?{page:n}:{}}:delete e.layout,e.specVersion=Gw}function Kw(e){let t=qe(e.parts)?e.parts:{},o=qe(e.layout)&&qe(e.layout.boxes)?e.layout.boxes:{};for(let s of Object.values(t)){if(!qe(s))continue;let r=`slot:${s.part}/`;for(let[i,l]of Object.entries(o)){if(!i.startsWith(r))continue;let a=l.pieces.filter(c=>c.hidden).map(({cell:c,hidden:d,...p})=>p);(s.slots??={})[i.slice(r.length)]={...l,pieces:l.pieces.filter(c=>!c.hidden),...a.length?{held:a}:{}}}}let n=qe(e.layout)?e.layout.page:void 0;n?e.layout={boxes:{},page:n}:delete e.layout,e.specVersion=di}function Xw(e,t){let o=typeof e.libraryVersion=="number"?e.libraryVersion:di;return t.migrations.some(n=>n.version>o)}function yg(e){let{specVersion:t,libraryVersion:o,...n}=e;return{specVersion:t,libraryVersion:o,...n}}function qw(e,t,o,n,s){let r=new Map;for(let[i,l]of Object.entries(t))r.set(l,[...r.get(l)??[],i]);for(let[i,l]of r)if(l.filter(c=>e.slots?.[c]||e.layout?.[c]||e.grid?.[c]||e.pieces?.[c]).length){if(l.some(c=>e.slots?.[c])){let c=[...e.slots?.[i]??[]],d=p=>{if(Ve(p)&&c.includes(p))return s.add(co.dropped);c.push(p)};for(let p of l)for(let u of e.slots?.[p]??o[p]??[])d(u);if(!e.slots?.[i]){let p=new Set(l.flatMap(u=>o[u]??[]));(n?.slots[i]?.default??[]).forEach((u,h)=>{!p.has(u)&&!c.includes(u)&&c.splice(Math.min(h,c.length),0,u)})}(e.slots??={})[i]=c.slice(0,Ft)}for(let c of l)e.pieces?.[c]&&(e.pieces[i]={...e.pieces[c],...e.pieces[i]??{}}),e.layout?.[c]?.nudge&&Object.keys(e.layout[c].nudge).length&&s.add(co.nudges),delete e.slots?.[c],delete e.layout?.[c],delete e.grid?.[c],delete e.pieces?.[c]}}function Yw(e,t,o){let n={part:e.part,modifiers:{...qe(e.modifiers)?e.modifiers:{}}},s=new Set([...Object.keys(e.slots??{}),...Object.keys(e.layout??{}),...Object.keys(e.grid??{}),...Object.keys(e.pieces??{})]);for(let r of s){let i=t?.slots[r];if(!i){(e.slots?.[r]?.length||e.grid?.[r]?.held?.length)&&o.add(co.dropped);continue}td(n,r,i,Jw(i,e.slots?.[r],e.layout?.[r],e.grid?.[r],e.pieces?.[r],o))}return n}function td(e,t,o,n){if(Zw(n,Do(o))){delete e.slots?.[t],e.slots&&!Object.keys(e.slots).length&&delete e.slots;return}(e.slots??={})[t]=n}function Jw(e,t,o,n,s,r){let i=[],l=new Set;(t??e.default).forEach((m,g)=>{let v=pt(m);if(!(e.kinds.includes(v)&&(Ve(m)?!wg(v)&&!l.has(v):wg(v))))return r.add(co.dropped);Ve(m)&&l.add(v),i.push({piece:xg({id:Ve(m)?v:"c0",entry:structuredClone(m)},s),index:g})}),o?.nudge&&Object.values(o.nudge).some(m=>Array.isArray(m)&&(m[0]||m[1]))&&r.add(co.nudges);let c=i.slice(0,Ft),d=(n?.held??[]).map(m=>m.entry).filter(m=>{let g=m!==void 0&&e.kinds.includes(pt(m))&&(!Ve(m)||!l.has(m));return g?Ve(m)&&l.add(m):r.add(co.dropped),g}).map(m=>xg({id:Ve(m)?m:"c0",entry:structuredClone(m)},s)).slice(0,Math.max(0,Ft-c.length)),p=e.grid??(n?Bn:void 0);if(p){let m={...Ls(p)};return n&&(n.cols&&(m.cols=n.cols),n.rows&&(m.rows=n.rows),n.gapX!==void 0&&(m.gapX=n.gapX),n.gapY!==void 0&&(m.gapY=n.gapY),n.rowMin!==void 0&&(m.rowMin=n.rowMin)),{pieces:Ti(c.map(v=>v.piece),m.cols,p.place,(v,y)=>n?.cells?.[c[y].index]),grid:m,...d.length?{held:d}:{}}}d.length&&r.add(co.dropped);let u=Qw(c,o);if(u.every(m=>m.items.length===1&&!m.align))return{pieces:c.map(m=>m.piece)};let h=[],f=0;for(let m of u)for(let g=0;g<m.items.length;g+=12){let v=m.items.slice(g,g+12);f+=1;let y=v.length,b=Math.floor(12/y),w=1;v.forEach((k,$)=>{let N=$===y-1?13-w:b,P={c:w,w:N,r:f,h:1},G=m.align==="between"?$===0?"start":$===y-1?"end":"center":Sg(m.align);G&&(P.x=G),h.push({...k,cell:P}),w+=N})}return{pieces:h,grid:Ls(Bn)}}function xg(e,t){let o=Ve(e.entry)?t?.[e.entry]:void 0;return o&&(o.hide?.length||o.labels&&Object.keys(o.labels).length)&&(e.settings=structuredClone(o)),e}function Qw(e,t){let o=[],n=0;return e.forEach(({piece:s,index:r},i)=>{let l=t?.row?.[r];for(i>0&&(l===void 0||l>n)&&(n+=1);o.length<=n;)o.push({items:[]});o[n].items.push(s)}),o.forEach((s,r)=>{let i=t?.align?.[String(r)];(i==="between"||Sg(i))&&(s.align=i)}),o.filter(s=>s.items.length)}function Eg(e,t){let o=e.tokens;if(!qe(o)||!qe(o.elements)||!Object.keys(t).length)return;let n=o.elements;o.elements=Object.fromEntries(Object.entries(n).map(([s,r])=>[t[s]??s,r]))}function kg(e,t,o){let n=typeof e.libraryVersion=="number"?e.libraryVersion:di,s=t.migrations.filter(i=>i.version>n);if(!s.length)return;let r=qe(e.parts)?e.parts:{};for(let i of s){for(let l of Object.values(r))if(qe(l)){for(let[a,c]of Object.entries(i.slotRenames[l.part]??{})){let d=l.slots?.[a];if(d)if(delete l.slots[a],l.slots[c]){let p=l.slots[c],u=new Set([...p.pieces,...p.held??[]].map(f=>f.id)),h=[...d.pieces,...d.held??[]].filter(f=>!u.has(f.id)).map(({cell:f,...m})=>m);h.length<d.pieces.length+(d.held?.length??0)&&o.add(co.dropped),p.grid?p.held=[...p.held??[],...h].slice(0,Ft):p.pieces=[...p.pieces,...h].slice(0,Ft)}else l.slots[c]=d}for(let[a,c]of Object.entries(i.retired[l.part]??{}))if(!(!qe(l.modifiers)||!(a in l.modifiers))){if(l.modifiers[a]===!1)for(let d of Object.values(l.slots??{}))d.pieces=d.pieces.filter(p=>p.id!==c),d.held&&(d.held=d.held.filter(p=>p.id!==c));delete l.modifiers[a]}}Eg(e,i.addressRenames)}e.libraryVersion=t.version}var Ha=class{past=[];future=[];lastKey=null;lastAt=0;record(t,o,n=Date.now()){o!==void 0&&o===this.lastKey&&n-this.lastAt<700&&this.past.length>0||(this.past.push(JSON.stringify(t)),this.past.length>60&&this.past.shift()),this.future=[],this.lastKey=o??null,this.lastAt=n}undo(t){let o=this.past.pop();return o===void 0?null:(this.future.push(JSON.stringify(t)),this.lastKey=null,JSON.parse(o))}redo(t){let o=this.future.pop();return o===void 0?null:(this.past.push(JSON.stringify(t)),this.lastKey=null,JSON.parse(o))}canUndo(){return this.past.length>0}canRedo(){return this.future.length>0}clear(){this.past=[],this.future=[],this.lastKey=null}};var Va=class{constructor(t,o,n=()=>{}){this.lib=t;this.onChange=n;this.current=structuredClone(o)}lib;onChange;current;history=new Ha;spec(){return this.current}dispatch(t){let o=Wc(this.current,t,this.lib);return o.ok&&(this.history.record(this.current),this.current=o.spec,this.onChange(this.current,"edit")),o}amend(t){let o=Wc(this.current,t,this.lib);!o.ok||JSON.stringify(o.spec)===JSON.stringify(this.current)||(this.current=o.spec,this.onChange(this.current,"edit"))}look(t,o){let n=JSON.stringify(this.current);o(this.current),JSON.stringify(this.current)!==n&&(this.history.record(JSON.parse(n),t),this.onChange(this.current,"look"))}load(t,o=!1){o?this.history.clear():this.history.record(this.current),this.current=structuredClone(t),this.onChange(this.current,"load")}undo(){let t=this.history.undo(this.current);t&&(this.current=t,this.onChange(this.current,"undo"))}redo(){let t=this.history.redo(this.current);t&&(this.current=t,this.onChange(this.current,"redo"))}canUndo(){return this.history.canUndo()}canRedo(){return this.history.canRedo()}};var n3=["index","forum","topic","profile","members"],ja=class extends Error{},Ot=()=>{throw new ja},Tt=e=>e&&typeof e=="object"&&!Array.isArray(e)?e:Ot(),At=(e,t,o)=>typeof e=="number"&&Number.isInteger(e)&&e>=t&&e<=o?e:Ot(),sd=e=>typeof e=="number"&&Number.isFinite(e)?e:Ot(),od=e=>typeof e=="boolean"?e:Ot(),qt=(e,t,o)=>typeof e=="string"&&e.length<=t&&(!o||o.test(e))?e:Ot(),wo=(e,t)=>t.includes(e)?e:Ot();function rd(e){let t=Tt(e);return{section:wo(t.section,Je),slot:qt(t.slot,40,/^[\w-]+$/)}}function _n(e){let t=Tt(e),o=qt(t.id,200);return!Ai.test(o)&&!As.test(o)&&!ko.test(o)&&!ke(o)&&Ot(),{...rd(t),id:o}}function s3(e){let t=Tt(e);return t.piece!==void 0?{piece:_n(t.piece)}:{address:qt(t.address,200,ul)}}var Wa=Math.max(en,Nt);function Lg(e){let t=Tt(e),o={c:At(t.c,1,Wa),w:At(t.w,1,Wa),r:At(t.r,1,Ge),h:At(t.h,1,Ge)};return t.x!==void 0&&(o.x=wo(t.x,xo)),t.y!==void 0&&(o.y=wo(t.y,xo)),o}function Ag(e){let t=qt(e,200);return!Ai.test(t)&&!As.test(t)&&!ko.test(t)&&!ke(t)&&Ot(),t}function Mg(e){let t=Tt(e);return(!Array.isArray(t.cells)||t.cells.length>Ft)&&Ot(),{rows:At(t.rows,1,Ge),cells:t.cells.map(o=>({id:Ag(Tt(o).id),cell:Lg(Tt(o).cell)}))}}function nd(e){let t=Tt(e);return t.kind==="insert"?{kind:"insert",slot:rd(t.slot),index:At(t.index,0,Ft)}:t.kind==="cell"?{kind:"cell",slot:rd(t.slot),cell:Lg(t.cell),...t.fine!==void 0?{fine:Mg(t.fine)}:{}}:Ot()}function r3(e){let t=Tt(e);if(t.t==="addBox")return{t:"addBox",region:wo(t.region,uo),index:At(t.index,0,dr.length+8)};let o=typeof t.container=="string"&&rl(t.container)?t.container:Ot();switch(t.t){case"removeBox":return sl.test(o)?{t:"removeBox",container:o}:Ot();case"region":return{t:"region",container:o,region:wo(t.region,uo),index:At(t.index,0,dr.length+8)};case"size":{if(t.size===null)return{t:"size",container:o,size:null};let n=Tt(t.size),s={};return n.width!==void 0&&(s.width=n.width==="full"?"full":{px:At(Tt(n.width).px,200,2e3)}),n.align!==void 0&&(s.align=wo(n.align,["start","center","end"])),n.minHeight!==void 0&&(s.minHeight=At(n.minHeight,0,800)),{t:"size",container:o,size:s}}}return Ot()}function i3(e){let t=Tt(e),o={a:qt(t.a,200,ul),tag:qt(t.tag,20,/^[a-z][a-z0-9-]*$/)};if(t.text!==void 0&&(o.text=qt(t.text,200)),t.fg!==void 0&&(o.fg=qt(t.fg,80)),t.bg!==void 0&&((!Array.isArray(t.bg)||t.bg.length>40)&&Ot(),o.bg=t.bg.map(n=>qt(n,200))),t.theme!==void 0&&(o.theme=wo(t.theme,["light","dark"])),t.now!==void 0){let n=Tt(t.now);Object.keys(n).length>30&&Ot(),o.now=Object.fromEntries(Object.entries(n).map(([s,r])=>[qt(s,30,/^\w+$/),typeof r=="number"?sd(r):qt(r,80)]))}return o}function Tg(e){try{let t=Tt(e),o=At(t.gen,0,Number.MAX_SAFE_INTEGER);switch(t.t){case"ready":return{t:"ready",gen:o};case"drop":return{t:"drop",gen:o,piece:_n(t.piece),target:nd(t.target)};case"add":return{t:"add",gen:o,target:t.target===null?null:nd(t.target)};case"dropEl":return{t:"dropEl",gen:o,el:qt(t.el,200,Mi),target:nd(t.target)};case"hideEl":return{t:"hideEl",gen:o,el:qt(t.el,200,Mi)};case"page":return{t:"page",gen:o,edit:r3(t.edit)};case"resize":return{t:"resize",gen:o,piece:_n(t.piece),c:At(t.c,1,Wa),r:At(t.r,1,Ge),w:At(t.w,1,Wa),h:At(t.h,1,Ge),...t.fine!==void 0?{fine:Mg(t.fine)}:{}};case"remove":return{t:"remove",gen:o,piece:_n(t.piece)};case"copy":return{t:"copy",gen:o,piece:_n(t.piece)};case"layer":return{t:"layer",gen:o,piece:_n(t.piece),to:wo(t.to,["front","back","forward","backward"])};case"select":{let n=t.ref===null?null:s3(t.ref);if(!Array.isArray(t.chain)||t.chain.length>13||n&&!t.chain.length||!n&&t.chain.length)return Ot();let s={t:"select",gen:o,ref:n,chain:t.chain.map(i3)};return t.piece!==void 0&&t.piece!==null&&(s.piece=_n(t.piece)),t.open===!0&&(s.open=!0),s}case"scroll":{let n=Tt(t.anchor);return{t:"scroll",gen:o,anchor:{value:n.value===null?null:qt(n.value,200),offset:sd(n.offset),top:sd(n.top)}}}case"key":return{t:"key",gen:o,key:qt(t.key,20),ctrl:od(t.ctrl),meta:od(t.meta),shift:od(t.shift)};case"found":return{t:"found",gen:o,count:At(t.count,0,1e6)};case"lost":return{t:"lost",gen:o,piece:_n(t.piece)};case"go":return{t:"go",gen:o,page:wo(t.page,n3)};case"colWidth":return{t:"colWidth",gen:o,section:wo(t.section,Je),zone:wo(t.zone,["c1","c2","c3"]),cols:At(t.cols,1,48)};case"fit":{let n=Array.isArray(t.sizes)&&t.sizes.length<=Ss?t.sizes:Ot();return{t:"fit",gen:o,section:wo(t.section,Je),sizes:n.map(s=>({id:Ag(Tt(s).id),h:At(Tt(s).h,1,fr)}))}}default:return null}}catch(t){if(t instanceof ja)return null;throw t}}var a3=4e3,Ua=class{constructor(t,o,n,s=()=>{}){this.onMessage=n;this.onShow=s;let r=o.cloneNode(!1);r.id=`${o.id}-b`,o.after(r),this.frames=[o,r],t.style.position="relative";for(let i of this.frames)Object.assign(i.style,{position:"absolute",top:"0",left:"0"});this.hide(r),addEventListener("message",i=>this.receive(i))}onMessage;onShow;frames;front=0;shown=-1;pending=-1;timer;all(){return[...this.frames]}shownFrame(){return this.frames[this.front]}get gen(){return this.shown}show(t,o){this.pending=o;let n=this.frames[1-this.front];n.srcdoc=t,clearTimeout(this.timer),this.timer=setTimeout(()=>this.swap(o),a3)}toFrame(t,o){let n=this.shownFrame(),s=n.getBoundingClientRect(),r=n.offsetWidth?s.width/n.offsetWidth:1;return{x:(t-s.left)/r,y:(o-s.top)/r}}post(t){this.shown<0||this.shownFrame().contentWindow?.postMessage({...t,gen:this.shown},"*")}hide(t){t.style.visibility="hidden",t.style.pointerEvents="none",t.setAttribute("aria-hidden","true"),t.tabIndex=-1}swap(t){if(t!==this.pending)return;clearTimeout(this.timer);let o=this.frames[this.front];this.front=1-this.front;let n=this.frames[this.front];this.shown=t,this.pending=-1,n.style.visibility="",n.style.pointerEvents="",n.removeAttribute("aria-hidden"),n.removeAttribute("tabindex"),this.hide(o),this.onShow()}receive(t){let o=this.frames.findIndex(s=>s.contentWindow===t.source);if(o<0)return;let n=Tg(t.data);if(n){if(n.t==="ready"){o!==this.front&&n.gen===this.pending&&this.swap(n.gen);return}o===this.front&&n.gen===this.shown&&this.onMessage(n)}}};var l3={index:["header","navigation","index","boardStats"],forum:["header","navigation","topicList"],topic:["header","navigation","postRow"],profile:["header","navigation","profile"],members:["header","navigation","memberList"]},c3={link:"Your own link",fact:"Your own fact",text:"Your own words"},zt=(e,t={},...o)=>{let n=document.createElement(e);for(let[s,r]of Object.entries(t))n.setAttribute(s,r);return n.append(...o),n},Ga=class{constructor(t,o,n){this.button=t;this.box=o;this.host=n;t.addEventListener("click",()=>this.toggle(!this.open))}button;box;host;note=null;noteTimer;open=!1;form=null;made=new Map;toggle(t){this.open=t,this.draw()}draw(){let{button:t,box:o}=this;if(o.hidden=!this.open,t.setAttribute("aria-pressed",String(this.open)),t.textContent=this.open?"Close pieces":"Add pieces",!this.open)return;o.replaceChildren();let n=zt("button",{type:"button",class:"pv-btn tune-small pv-drawer-close","aria-label":"Close the pieces drawer"},"Close");if(n.addEventListener("click",()=>{this.toggle(!1),t.focus()}),o.append(n),this.host.phone()){o.append(zt("p",{class:"small pv-drawer-note"},"Switch to Desktop or Tablet to add pieces. Phones get the look settings."));return}this.note=zt("p",{class:"small pv-drawer-note",role:"status"},"Drag a piece onto the page. A pink bar or box shows where it lands. Let go anywhere else to stop."),o.append(this.note);let s=this.host.spec(),r=this.host.lib(),i=new Set(l3[this.host.page()]),l=[];for(let[a,c]of jt(s,r)){let d=c.filter(w=>i.has(w.section));if(!d.length)continue;let p=d[0].section,u=zt("div",{class:"pv-drawer-group"},zt("h3",{},this.host.componentName(a,p)));for(let w of d)for(let k of So(w.arrangement)){let $=this.chip(`\u21A9 ${ct(k)}`,"pv-chip pv-chip-back"),N={section:w.section,slot:w.slot,id:k.id};this.drag($,()=>({entry:null,kind:pt(k.entry),own:Ve(k.entry),piece:N})),u.append($)}let h=new Set(Ts(c).filter(w=>Ve(w.entry)).map(w=>pt(w.entry))),f=[...new Set(d.flatMap(w=>w.def.kinds))],m=w=>Jt[w]??w,g=w=>d.some(k=>r.scope?.[k.def.blocks[w]??""]?.copyable!==!1),v=f.filter(w=>!yo.includes(w));for(let w of[...v.filter(k=>!h.has(k)),...v.filter(k=>h.has(k)&&g(k))]){let k=this.chip(h.has(w)?`${m(w)} (another)`:m(w),"pv-chip");k.dataset.kind=w;let $=d.map(N=>N.def.blocks[w]).find(N=>N);this.drag(k,()=>({entry:w,kind:w,own:!0,...$?{block:$}:{}})),u.append(k)}let y=d[0].def.template,b=new Map;for(let[,w]of jt(s,r))for(let k of w)for(let $ of k.arrangement.pieces){let N=pt($.entry),P=Xd[N]??fo(k.def,$),G=P?r.scope?.[P]:void 0;!P||!G||!Ve($.entry)||f.includes(N)||b.has(N)||!G.copyable||!G.fits.includes(y)||b.set(N,P)}for(let[w,k]of b){let $=this.chip(m(w),"pv-chip");$.dataset.kind=w,$.dataset.block=k,this.drag($,()=>({entry:w,kind:w,own:!0,block:k})),u.append($)}for(let[w,k]of Object.entries(mr)){let $=r.scope?.[k];if(!$||f.includes(w)||!$.fits.includes(y))continue;let N=this.chip(m(w),"pv-chip pv-chip-shape");N.dataset.kind=w,N.dataset.block=k,this.drag(N,()=>({entry:w,kind:w,own:!0,block:k})),u.append(N)}for(let w of yo){if(!f.includes(w))continue;let k=this.made.get(`${a}:${w}`);if(k){let N=this.chip(`${ct({entry:k})}`,"pv-chip pv-chip-own");this.drag(N,()=>({entry:k,kind:w,own:!1})),u.append(N)}let $=zt("button",{type:"button",class:"pv-chip pv-chip-own","aria-expanded":String(this.form?.key===a&&this.form.kind===w)},`${c3[w]}\u2026`);$.addEventListener("click",()=>{this.form=this.form?.key===a&&this.form.kind===w?null:{key:a,kind:w},this.draw()}),u.append($),this.form?.key===a&&this.form.kind===w&&u.append(this.ownForm(a,w))}u.children.length>1&&l.push(u)}l.length||o.append(zt("p",{class:"small"},"Every piece on this page is in place.")),o.append(...l)}tapped(t){let o=this.note;o&&(o.textContent=`To add "${t.textContent??""}", hold it and drag it onto the page. A pink bar or box shows where it lands.`,o.classList.add("pv-drawer-held"),o.scrollIntoView({block:"nearest"}),clearTimeout(this.noteTimer),this.noteTimer=setTimeout(()=>o.classList.remove("pv-drawer-held"),2500))}chip(t,o){return zt("button",{type:"button",class:o},t)}ownForm(t,o){let n=zt("form",{class:"pv-drawer-form"}),s=zt("p",{class:"tune-note tune-slot-error",role:"alert"}),r=(l,a)=>{let c=zt("input",a);return n.append(zt("label",{class:"tune-row"},l,c)),c},i;if(o==="link"){let l=r("Words",{type:"text",maxlength:"40",name:"label",required:""}),a=r("Address",{type:"text",name:"href",placeholder:"https://\u2026 or index.php?\u2026",required:""});i=()=>ho(l.value.trim())?ys(a.value.trim())?{kind:"link",label:l.value.trim(),href:a.value.trim()}:"Start the address with https://, /, index.php or ?, with no spaces or quotes.":"Type 1 to 40 characters, with no < or >."}else if(o==="fact"){let l=r("Words beside it",{type:"text",maxlength:"40",name:"label",required:""}),a=r("Custom field number",{type:"number",min:"1",step:"1",name:"field",required:""});i=()=>ho(l.value.trim())?Number.isInteger(Number(a.value))&&Number(a.value)>0?{kind:"fact",label:l.value.trim(),field:Number(a.value)}:"Type the field's number from your Admin CP.":"Type 1 to 40 characters, with no < or >."}else{let l=zt("textarea",{name:"text",maxlength:String(bi),rows:"3",required:""});n.append(zt("label",{class:"tune-row"},"Your words",l)),i=()=>xs(l.value.trim())?{kind:"text",text:l.value.trim()}:`Type up to ${bi} characters, with no < or >.`}return n.append(zt("button",{type:"submit",class:"pv-btn"},"Make the piece"),s),n.addEventListener("submit",l=>{l.preventDefault();let a=i();if(typeof a=="string")return void(s.textContent=a);this.made.set(`${t}:${o}`,a),this.form=null,this.draw()}),n}drag(t,o){t.style.touchAction="none",t.addEventListener("pointerdown",n=>{if(n.button!==0)return;let s=n.pointerId,r=n.clientX,i=n.clientY,l=null;try{t.setPointerCapture(s)}catch{}let a=this.host.stage(),c=a.shownFrame().parentElement,d=(v,y)=>{let b=c.getBoundingClientRect();return v<b.left||v>b.right||y<b.top||y>b.bottom?{x:-1e5,y:-1e5}:a.toFrame(v,y)},p=v=>{if(v.pointerId===s){if(!l){if(Math.hypot(v.clientX-r,v.clientY-i)<4)return;let y=o();this.host.arm(y.entry,y.block),a.post({t:"armAdd",kind:y.kind,own:y.own,...y.block?{block:y.block}:{},...y.piece?{piece:y.piece}:{}}),l=zt("div",{class:"pv-ghost"},t.textContent??""),document.body.append(l),this.box.classList.add("pv-drawer-away")}l.style.left=`${v.clientX}px`,l.style.top=`${v.clientY}px`,a.post({t:"pointer",phase:"move",...d(v.clientX,v.clientY)})}},u=v=>{if(t.removeEventListener("pointermove",p),t.removeEventListener("pointerup",h),t.removeEventListener("pointercancel",f),removeEventListener("keydown",m,!0),removeEventListener("blur",g),!l){v&&this.tapped(t);return}l.remove(),v?(a.post({t:"pointer",phase:"up",...d(v.clientX,v.clientY)}),this.box.classList.remove("pv-drawer-away"),this.toggle(!1)):(this.host.arm(null),a.post({t:"pointer",phase:"cancel",x:0,y:0}),this.box.classList.remove("pv-drawer-away"))},h=v=>v.pointerId===s&&u(v),f=v=>v.pointerId===s&&u(null),m=v=>{v.key==="Escape"&&l&&(v.preventDefault(),v.stopImmediatePropagation(),u(null))},g=()=>u(null);t.addEventListener("pointermove",p),t.addEventListener("pointerup",h),t.addEventListener("pointercancel",f),addEventListener("keydown",m,!0),addEventListener("blur",g)})}};async function pi(e,t={}){let o=await fetch(e,{credentials:"same-origin",...t,headers:{"content-type":"application/json",...t.headers??{}}}),n=await o.json().catch(()=>({}));if(!o.ok)throw new Error(n.error||"Something went wrong. Please try again.");return n}async function Og(){try{return!!(await pi("/api/me")).user}catch{return!1}}var Rg=()=>pi("/api/skins"),_g=e=>pi(`/api/skins/${encodeURIComponent(e)}`),Pg=(e,t,o)=>pi("/api/skins",{method:"POST",body:JSON.stringify({...o?{id:o}:{},name:e,spec:zg(t)})}),Ig=e=>pi(`/api/skins/${encodeURIComponent(e)}`,{method:"DELETE"});function id(e){return!!e.images.background?.startsWith("blob:")}function zg(e){if(!id(e))return e;let t=structuredClone(e);return delete t.images.background,t}var ad="musewith-preview-draft";function Fg(){try{let e=JSON.parse(localStorage.getItem(ad)??"null");return e&&typeof e.base=="string"&&e.spec&&typeof e.spec=="object"?e:null}catch{return null}}function Ng(e){try{localStorage.setItem(ad,JSON.stringify({...e,spec:zg(e.spec)}))}catch{}}function Za(){try{localStorage.removeItem(ad)}catch{}}var qa=matchMedia(Jc),d3="/skin-builder/preview/pack/",ld=new Map;function Pn(e){return ld.has(e)||ld.set(e,fetch(`${d3}${e}?v=3996912aabf9`).then(t=>{if(!t.ok)throw new Error(`Could not load ${e}`);return t.json()})),ld.get(e)}var X={spec:"",page:"index",theme:"light",extra:null,viewer:"member",width:matchMedia("(max-width: 699px)").matches?"phone":"desktop",zoom:!1,scroll:null,selected:null,selectedRef:null},dd=new Map,mt,tr=[],p3=`data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><rect width="80" height="80" fill="#8a9bb0"/><circle cx="40" cy="31" r="15" fill="#dfe5ec"/><path d="M12 80c3-18 15-27 28-27s25 9 28 27z" fill="#dfe5ec"/></svg>')}`;function u3(e){let t={"m-2":"m-4","g-2":"g-4","acp-0":"acp-1","mcp-0":"mcp-1","group-2":"group-4"};return e=e.replace(/(<span\b[^>]*\bclass="[\w-]*username\b[^"]*"[^>]*>)\s*(<\/span>)/g,"$1Member Name$2"),e=e.replace(/(\bWelcome(?: back)?,?\s*<span\b[^>]*>)\s*(<\/span>)/g,"$1Member Name$2"),e=e.replaceAll("<!--mw:me-->",`<img src="${p3}" alt="">`),e=e.replace(/\bdata-mw-g="2"/g,'data-mw-g="4"'),e.replace(/\bclass=(["'])([^"']*)\1/g,(o,n,s)=>`class=${n}${s.split(/(\s+)/).map(r=>t[r]??r).join("")}${n}`)}var be=e=>document.getElementById(e);function vo(){let e=dd.get(X.spec);if(!e){let t=(tr.find(o=>o.id===X.spec)??tr[0]).spec;dd.set(X.spec,e=new Va(mt,t,h3))}return e}var Oo=()=>vo().spec(),pd="load";function h3(e,t){pd=t,t!=="load"&&md(),wd(),t!=="look"&&(t!=="edit"&&or(),Ja?.(),Jo())}function ud(e,t=[]){try{let o=Cg(e,mt),n=[...new Set([...t,...o.notes])];return n.length&&Rt(n.join(" ")),o.spec}catch(o){return Rt(o instanceof gs?o.message:"This skin couldn't be opened."),null}}var hn,er=null,Kg=null,Xg=()=>!1,Ka=e=>`${e.section}/${e.slot}/${e.id}`;function m3(e){switch(e.t){case"scroll":X.scroll=e.anchor;return;case"select":if(!e.ref){if(!X.selected)return;or(),Ja?.();return}X.selected=v3(e.chain,e.piece?Ka(e.piece):void 0),X.selectedRef=e.ref,Yg?.();return;case"drop":{let t=X.selectedRef;t&&"piece"in t&&Ka(t.piece)===Ka(e.piece)&&(X.selectedRef={piece:{...e.target.slot,id:e.piece.id}}),Yo({t:"drop",piece:e.piece,target:e.target})&&(hd={...e.target.slot,id:e.piece.id});return}case"add":er&&e.target&&Yo({t:"add",entry:er.entry,...er.block?{block:er.block}:{},target:e.target}),er=null;return;case"resize":Yo({t:"resize",piece:e.piece,c:e.c,r:e.r,w:e.w,h:e.h,...e.fine?{fine:e.fine}:{}});return;case"remove":X.selected?.piece?.startsWith(Ka(e.piece))&&or(),Yo({t:"remove",piece:e.piece});return;case"dropEl":Yo({t:"dropEl",el:e.el,target:e.target});return;case"page":Yo(e.edit);return;case"hideEl":or(),Yo({t:"hideEl",el:e.el});return;case"layer":Yo({t:"layer",piece:e.piece,to:e.to});return;case"copy":Yo({t:"copy",piece:e.piece});return;case"key":Xg({key:e.key,ctrlKey:e.ctrl,metaKey:e.meta,shiftKey:e.shift});return;case"lost":Rt("That piece landed where it can't be seen. Press Undo to bring it back.");return;case"found":{if(!Qo)return;let t=e.count===0?Qo.pages.shift():void 0;t?(X.page=t,X.scroll=null,Jo()):Qo=null;return}case"colWidth":Yo({t:"zone",section:e.section,op:{op:"width",zone:e.zone,cols:e.cols}});return;case"fit":(pd==="edit"||pd==="look")&&vo().amend({t:"fit",section:e.section,sizes:e.sizes});return;case"go":X.page=e.page,X.scroll=null,Jo();return}}function Yo(e){Qo=null;let t=vo().dispatch(e);return t.ok?t.notes.length&&Rt(t.notes.join(". ")+"."):Rt(t.reason),t.ok}var hd=null,Ie={id:"",spec:null,list:[],max:25,member:!1},Rt=e=>be("pv-save-status").textContent=e;function qg(e){let t=be("pv-status"),o=document.createElement("button");o.type="button",o.textContent="Refresh page",o.addEventListener("click",()=>location.reload()),t.replaceChildren(e+" ",o),t.classList.add("pv-problem")}function wd(){let e=dd.get(X.spec);be("pv-undo").disabled=!e?.canUndo(),be("pv-redo").disabled=!e?.canRedo()}var Bg;function md(){clearTimeout(Bg),Bg=setTimeout(()=>Ng({base:X.spec,...Ie.id?{savedId:Ie.id}:{},name:be("pv-name").value,spec:Oo()}),400)}var cd=()=>{};function Ya(){if(be("pv-back").textContent=Ie.id?"Back to saved":"Start over",be("pv-login").hidden=Ie.member,be("pv-save-tools").hidden=!Ie.member,!Ie.member)return;be("pv-save").textContent=Ie.id?"Save changes":"Save",be("pv-save-new").hidden=!Ie.id,be("pv-delete").hidden=!Ie.id;let e=be("pv-saved");e.replaceChildren(Object.assign(document.createElement("option"),{value:"",textContent:Ie.list.length?`Your saved skins (${Ie.list.length} of ${Ie.max})`:"No saved skins yet"}),...Ie.list.map(t=>Object.assign(document.createElement("option"),{value:t.id,textContent:t.name}))),e.value=Ie.id,e.disabled=!Ie.list.length}async function fd(){let e=await Rg();Ie.list=e.skins,Ie.max=e.max}async function Dg(e,t){Rt("Opening\u2026");try{let o=await _g(e);Rt(`Opened ${o.name}.`);let n=ud(o.spec,o.notes);if(!n)return;Ie.id=o.id,Ie.spec=structuredClone(n),be("pv-name").value=o.name,history.replaceState(null,"",`?skin=${encodeURIComponent(o.id)}`),Za(),vo().load(n,!0)}catch(o){Rt(o.message)}Ya(),t(),Jo()}async function Hg(e){let t=be("pv-name"),o=t.value.trim()||Oo().board.name;t.value=o;let n=Oo();Rt("Saving\u2026");try{let s=await Pg(o,n,e?void 0:Ie.id||void 0);Ie.id=s.id,Ie.spec=structuredClone(n),history.replaceState(null,"",`?skin=${encodeURIComponent(s.id)}`),await fd(),Za(),Rt(`Saved ${s.name}.${id(n)?" The picture from this device stays here only. Paste its address from your board's File Manager to keep it.":""}`)}catch(s){Rt(s.message)}Ya()}var Qo=null;function Vg(){Qo&&hn.post({t:"find",hex:Qo.hex,kind:Qo.kind})}var Yg;function or(){X.selected=null,X.selectedRef=null}var Jg=new Map;function Qg(e){let[t,o,...n]=e.split("/"),s=n.join("/");return!t||!o||!s||!Je.includes(t)?null:{section:t,slot:o,id:s}}function f3(e){let t=Qg(e);if(!t)return[];let o=Oo().parts[t.section],n=mt.parts[o.part]?.card;if(n&&$s(o.part)&&Ht.includes(t.slot)){let i=`${o.part}/${t.slot}`,l=Oo().layout?.canvases?.[i]??mt.canvases?.[i],a=l?.pieces.find(u=>u.id===t.id);if(!l||!a||typeof a.entry!="string")return[];let c=Io(n,t.slot),d=new Set(Object.values(mt.parts[o.part].slots).filter(u=>u.template===c).flatMap(u=>u.kinds)),p=new Set(l.pieces.map(u=>u.id));return(Nn[a.entry]??[]).filter(u=>d.has(u)&&!p.has(u))}let s=go(Oo(),mt).parts[o.part]?.slots[t.slot];if(!s)return[];let r=no(Oo(),t.section,s,t.slot).pieces.find(i=>i.id===t.id);return!r||typeof r.entry!="string"?[]:(Nn[r.entry]??[]).filter(i=>s.kinds.includes(i))}var e0={mini_profile:"Mini profile",post_row:"Post",profile:"Profile",forum_row:"Forum row",cat_head:"Category",topic_row:"Topic row",topic_list_head:"Topic list",board_stats:"Board stats",memberlist_row:"Member list entry",memberlist_head:"Member list",subf_head:"Subforums",redirect_row:"Link forum",crumbs:"Breadcrumb"},g3={a:"link",img:"picture",p:"words",ul:"list",ol:"list",li:"line in a list",button:"button",input:"box to type in",form:"form",nav:"menu",span:"words",strong:"bold words",b:"bold words",em:"words",i:"words",time:"date",table:"table",tr:"table row",td:"table cell",th:"table cell",label:"label",svg:"drawing",details:"drop-down",summary:"drop-down title",select:"menu",h1:"heading",h2:"heading",h3:"heading",h4:"heading",h5:"heading",h6:"heading"};function t0(e){let t=e.split("@")[0];if(t==="zones/wrapper")return"Page zone";if(t.includes("/")){let[s,r]=t.split("/");return r==="wrapper"?b3[s.split(".")[0]]??"Page":e0[r]??"Page"}let o=t.replace(/~\d+$/,""),n=Jg.get(o)??mt.scope?.[o]?.kind;return n?Jt[n]??"Piece":"Piece"}var b3={header:"Header",navigation:"Menu"};function jg(e){let t=(e.text??"").replace(/\s+/g," ").trim(),o=t.length>28?`${t.slice(0,26)}\u2026`:t;return`${t0(e.a)}: ${g3[e.tag]??"box"}${o?` "${o}"`:""}`}function o0(e){let t=s=>"#"+s.map(r=>Math.max(0,Math.min(255,Math.round(r))).toString(16).padStart(2,"0")).join(""),o=/^color\(srgb ([\d.e-]+) ([\d.e-]+) ([\d.e-]+)(?: \/ ([\d.]+))?\)/.exec(e??"");if(o)return{hex:t([o[1],o[2],o[3]].map(s=>Number(s)*255)),alpha:o[4]===void 0?1:Number(o[4])};let n=/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?/.exec(e??"");return n?{hex:t([n[1],n[2],n[3]].map(Number)),alpha:n[4]===void 0?1:Number(n[4])}:null}var gd=e=>{let t=o0(e);return t&&t.alpha>0?t.hex:""};function w3(e){if(!Array.isArray(e))return"";let t=e.map(n=>o0(String(n))).filter(n=>!!n&&n.alpha>0);if(!t.length)return"";let o=t[t.length-1].hex;for(let n=t.length-2;n>=0;n--)o=Ho(o,t[n].hex,Math.min(1,t[n].alpha));return o}function Wg(e,t){let o=gd(String(e.fg??"")),n=w3(e.bg);return o&&n&&(t==="light"||t==="dark")?{theme:t,color:o,behind:n}:void 0}function v3(e,t){let o=e[0],n=o.now??{},s=r=>typeof n[r]=="number"&&Number.isFinite(n[r])?n[r]:0;return{address:o.a,name:jg(o),parents:e.slice(1).map(r=>({address:r.a,name:jg(r),seen:Wg(r,o.theme)})),seen:Wg(o,o.theme),now:{size:s("size"),weight:s("weight"),spacing:s("spacing"),lineHeight:Math.round(s("lineHeight")*20)/20,padX:s("padX"),padY:s("padY"),radius:s("radius"),opacity:s("opacity"),color:gd(String(n.color??"")),background:gd(String(n.background??"")),width:s("width"),pic:n.pic===1,words:n.words!==0,guard:n.guard===1,framed:n.framed===1},phone:X.width==="phone",...t?{piece:t}:{}}}var Ug=0,y3=0;function x3(e,t){for(let o of["header","navigation"])k3(e,t,o);Qs(e,t,"postRow"),Qs(e,t,"profile"),Qs(e,t,"index"),Qs(e,t,"topicList"),Qs(e,t,"memberList"),Qs(e,t,"boardStats")}function Qs(e,t,o){let n=e.parts[o]?.part,s=n?mt.parts[n]:void 0;if(!n||!s?.card||!$s(n))return;let r=Fo(e.layout?.canvases,n);for(let i of Ht){let l=`${n}/${i}`,a=r.some(m=>wn(m,i)),c=a?e.layout?.canvases?.[l]:mt.canvases?.[l];if(!c)continue;let d=Io(s.card,i),p=Object.entries(s.slots).filter(([,m])=>m.template===d);for(let[m]of p)delete t[`${o}/${m}`];let u=c.pieces.filter(m=>!m.hidden),h=Object.fromEntries(u.map(m=>[m.id,Dt(m)]).filter(([,m])=>m!==0)),f=c.cols??(i==="mini"?Pp:Nt);t[`${o}/${i}`]={component:Bo(o,d),takes:[...new Set(p.flatMap(([,m])=>m.kinds).concat(d===s.card?s.openers??[]:[],u.filter(ye).map(m=>m.id)))],template:d,mode:"grid",axis:"row",part:n,cols:f,fine:!0,cells:u.map(m=>({id:m.id,cell:{c:m.frame.x+1,r:m.frame.y+1,w:m.frame.w,h:m.frame.h}})),sizes:Object.fromEntries(Object.keys(Jt).map(m=>[m,{w:Math.max(1,Math.min(f,m in mr?6:12)),h:3}])),...Object.keys(h).length?{layers:h}:{},pieceBlocks:Object.fromEntries(u.flatMap(m=>{let g=typeof m.entry=="string"?m.entry:m.entry.kind,v=m.block??p.map(([,y])=>y.blocks[g]).find(Boolean);return v?[[m.id,v]]:[]})),canvas:{...a?{}:{pre:!0},panels:u.filter(ye).map(m=>m.id)}}}}function k3(e,t,o){let n=e.parts[o]?.part;if(!n||!wi(o,n))return;let s=Mp(n),r=e.layout?.canvases?.[s]??mt.canvases?.[s],i=mt.parts[n];if(!r||!i)return;let l=Object.entries(i.slots).filter(([p,u])=>u.template==="wrapper"&&!/^box-/.test(p)&&!u.list);for(let[p]of l)delete t[`${o}/${p}`];let a=Object.entries(i.slots).filter(([,p])=>p.template==="wrapper"&&p.list),c=r.pieces.filter(p=>!p.hidden&&vl(p,X.viewer)),d=Object.fromEntries(c.map(p=>[p.id,Dt(p)]).filter(([,p])=>p!==0));t[`${o}/main`]={component:Bo(o,"wrapper"),takes:[...new Set([...l,...a].flatMap(([,p])=>p.kinds).concat(i.openers??[]))],template:"wrapper",mode:"grid",axis:"row",part:n,cols:r.cols??Nt,fine:!0,cells:c.map(p=>({id:p.id,cell:{c:p.frame.x+1,r:p.frame.y+1,w:p.frame.w,h:p.frame.h}})),sizes:Object.fromEntries(Object.keys(Jt).map(p=>[p,Vn[p]?{w:Vn[p].w,h:Math.max(1,Math.round(Vn[p].w*gr/Nt/Vn[p].ratio/8))}:{w:p in mr?6:12,h:1}]).map(([p,u])=>[p,r.cols?{w:Math.max(1,Math.round(u.w*r.cols/Nt)),h:u.h}:u])),...Object.keys(d).length?{layers:d}:{},pieceBlocks:Object.fromEntries(c.flatMap(p=>{let u=typeof p.entry=="string"?p.entry:p.entry.kind,h=p.block??[...l,...a].map(([,f])=>f.blocks[u]).find(Boolean);return h?[[p.id,h]]:[]})),canvas:{...e.layout?.canvases?.[s]?{}:{pre:!0},panels:c.filter(ye).map(p=>p.id)}}}function S3(e,t,o=""){let n=hd;hd=null;let s={};for(let[,r]of jt(e,mt))for(let{section:i,slot:l,def:a,arrangement:c}of r){let d={component:Bo(i,a.template),takes:a.kinds,template:a.template,mode:c.grid?"grid":"flow",axis:a.axis,part:e.parts[i]?.part},p=Object.fromEntries(c.pieces.flatMap(h=>{let f=fo(a,h);return f?[[h.id,f]]:[]}));Object.keys(p).length&&(d.pieceBlocks=p),c.lined&&(d.lined=!0),c.grid?.fine&&(d.fine=!0);let u=c.grid||c.lined?c:Er(c,a);if(u.grid){d.cols=u.grid.cols;let h=u.pieces.filter(g=>!g.hidden);d.cells=h.map(g=>({id:g.id,cell:g.cell}));let f=Object.fromEntries(h.filter(g=>g.layer).map(g=>[g.id,g.layer]));Object.keys(f).length&&(d.layers=f);let m=a.grid?.place??a.layout?.cells??{};d.sizes=Object.fromEntries(Object.entries(m).map(([g,v])=>[g,{w:v.w,h:v.h}]))}s[`${i}/${l}`]=d}return x3(e,s),{gen:t,mode:X.width==="phone"||qa.matches?"pick":"edit",slots:s,scope:$3(),...mt.elements?{elements:C3(o)}:{},page:Fi(e,mt),nav:Wn(e,mt),names:{...vi,...Jt},selected:X.selectedRef??(X.selected?{address:X.selected.address}:null),scroll:X.scroll,...n?{landed:n}:{}}}function C3(e){let t={};for(let o of e.matchAll(/data-mw-el="([^"]+)"/g)){let n=o[1].replace(/~\d{1,2}@/,"@"),s=mt.elements?.[n];s&&(t[n]=s)}return t}var E3=null;function $3(){return E3??=Object.fromEntries(Object.entries(mt.scope??{}).map(([e,t])=>[e,La(t)]))}var bd={},Ja=null;async function Jo(){let e=++Ug,t=be("pv-status");t.textContent="Loading\u2026",t.classList.remove("pv-problem");try{let o=Oo();wd();let[n,s,r]=await Promise.all([Pn("base.json"),Pn(`pages/${X.page}.json`),Pn("blocks.json")]),i=Object.values(o.parts).map(g=>g.part),l={};await Promise.all(i.map(async g=>l[g]=await Pn(`parts/${g}.json`)));for(let g of Object.values(l))for(let v of Object.values(g.manifest.slots??{}))for(let[y,b]of Object.entries(v.blocks))b&&Jg.set(b,y);if(e!==Ug)return;let a={};for(let g of Je){let v=l[o.parts[g].part];Object.assign(a,Cf(Sa(v.manifest,o.layout?.page),Ms(o,g),y=>v.blocks[y]?.fields??r[y]?.fields))}Ef(o.tokens)||delete a.cover,JSON.stringify(a)!==JSON.stringify(bd)&&(bd=a,Ja?.());let c=o.tokens.themes,d=!!c.light,p=!!c.dark;X.theme==="dark"&&!p&&(X.theme="light"),X.theme==="light"&&!d&&(X.theme="dark");for(let g of document.querySelectorAll("[data-theme-pick]")){let v=g.dataset.themePick;g.hidden=v==="dark"?!p:!d}let u=X.extra?o.tokens.themes.extra?.[X.extra-1]:void 0;X.extra&&!u&&(X.extra=null);let h=Tf(o,{base:n,page:s,parts:l,blocks:r},X.page,{theme:u?u.base:X.theme,extra:u?X.extra:void 0,markPieces:!0,inspect:!0}).html,f=X.viewer==="member"?u3(h):h.replaceAll("<!--mw:me-->",""),m=++y3;hn.show(fg(Pf(_f(f).html),S3(o,m,f),'"use strict";(()=>{var bn=Object.defineProperty;var xn=(t,e,n)=>e in t?bn(t,e,{enumerable:!0,configurable:!0,writable:!0,value:n}):t[e]=n;var L=(t,e,n)=>xn(t,typeof e!="symbol"?e+"":e,n);var lt=["top","under","left","right","bottom"],ct=["header","navigation","crumbs"],dt=/^box:c([1-9]\\d?)$/;var te=t=>dt.test(t),De=t=>ct.includes(t)||te(t);var ut={top:"the top",under:"under the ad",left:"the left side",right:"the right side",bottom:"the bottom"},yn={header:"The header",navigation:"The menu",crumbs:"The breadcrumb"},ge=t=>te(t)?"Your box":yn[t];function pt(t,e){return te(t)?[...lt]:t==="header"?["top","under","left","right"]:t==="crumbs"?["top","under"]:e==="side"?["left","right"]:["top","under","bottom"]}var Be=["header","navigation","index","postRow","profile","topicList","memberList","boardStats"];var wn={newTopic:{label:"New Topic",macros:["A_POST"],size:"large"},reply:{label:"Add Reply",macros:["A_REPLY"],size:"large"},poll:{label:"New Poll",macros:["A_POLL"],size:"large"},closed:{label:"Closed",macros:["A_LOCKED_B","A_POLLONLY_B"],size:"large"},fastReply:{label:"Fast Reply",macros:["T_QREPLY"],size:"large"},topicOptions:{label:"Topic Options",macros:["T_OPTS"],size:"large"},addEvent:{label:"Add Event",macros:["CAL_NEWEVENT"],size:"large"},quote:{label:"Quote",macros:["P_QUOTE"],size:"small"},edit:{label:"Edit",macros:["P_EDIT"],size:"small"},delete:{label:"Delete",macros:["P_DELETE"],size:"small"},report:{label:"Report",macros:["P_REPORT"],size:"small"},pm:{label:"PM",macros:["P_MSG"],size:"small"},email:{label:"Email",macros:["P_EMAIL"],size:"small"},website:{label:"Website",macros:["P_WEBSITE"],size:"small"},card:{label:"Card",macros:["ADDRESS_CARD"],size:"small"}},So=Object.keys(wn);var Ge=24;var ne=400,B=8;var U=48,W=B;var be=1280;var ft=/^[\\w.-]+(~\\d{1,2})?(\\/[\\w-]+)?@\\d+(\\.\\d+)*$/;var mt=4,ht=6,xe=["boardname","tagline","text","link","fact","quicklinks","staff","myname"];var de=U;var gt=["top","c1","c2","c3","bottom","mini"];var ze=8;var We=t=>gt.includes(t);var Mn=5,kn="html[data-mw-edge],html[data-mw-edge] *{cursor:col-resize!important}";function vn(t){let e=[];for(let n of t.querySelectorAll("[data-mw-canvas]")){let o=/^(\\w+)\\/(c[123])$/.exec(n.getAttribute("data-mw-canvas")??"");if(!o)continue;let r=n.closest("[data-mw-zone-box]")??n;e.push({box:r,zone:o[2],section:o[1],r:r.getBoundingClientRect()})}e.sort((n,o)=>n.r.left-o.r.left);for(let n=1;n<e.length;n++)if(e[n].r.left<e[n-1].r.right-2)return[];return e}function bt(t,e,n){for(let o of t.querySelectorAll("[data-mw-card], [data-mw-canvas-pre][data-mw-canvas$=\'/c1\']")){let r=o.hasAttribute("data-mw-card")?o:o.parentElement;if(!r)continue;let i=vn(r);if(i.length<2)continue;let s=i[0].r.left,l=i[i.length-1].r.right-s;for(let a=0;a<i.length-1;a++){let d=i[a],m=i[a+1],h=(d.r.right+m.r.left)/2,g=Math.max(d.r.top,m.r.top),f=Math.max(d.r.bottom,m.r.bottom);if(Math.abs(e-h)<=Mn&&n>=g&&n<=f&&l>0)return{left:d,right:m,first:d.r.left,total:l,cols:Math.round((d.r.right-s)/l*de)-Math.round((d.r.left-s)/l*de)}}}return null}function xt(t,e,n){let o=t.defaultView,r=t.createElement("style");r.textContent=kn,t.head.append(r);let i=null,s=!1;o.addEventListener("pointermove",a=>{if(i){let m=i.total/de,h=Math.round((a.clientX-i.left.r.left)/m);i.now=Math.max(ze,Math.min(i.span-ze,h)),i.line.style.left=`${i.left.r.left+i.now*m-1}px`,a.preventDefault();return}(e()&&a.buttons===0?bt(t,a.clientX,a.clientY):null)?t.documentElement.setAttribute("data-mw-edge",""):t.documentElement.removeAttribute("data-mw-edge")},!0),o.addEventListener("pointerdown",a=>{if(a.button!==0||!e())return;let d=bt(t,a.clientX,a.clientY);if(!d)return;a.preventDefault(),a.stopImmediatePropagation();let m=d.total/de,h=Math.round((d.right.r.right-d.left.r.left)/m),g=t.createElement("mw-edge"),f=Math.min(d.left.r.top,d.right.r.top),y=Math.max(d.left.r.bottom,d.right.r.bottom);g.setAttribute("style",`position:fixed;z-index:2147483646;width:2px;background:#ff2e88;pointer-events:none;top:${f}px;height:${y-f}px;left:${d.left.r.right-1}px`),t.body.append(g),i={...d,span:h,line:g,now:d.cols},a.target?.setPointerCapture?.(a.pointerId)},!0);let l=(a,d)=>{if(!i)return;let m=i;i=null,m.line.remove(),t.documentElement.removeAttribute("data-mw-edge"),a.preventDefault(),a.stopImmediatePropagation(),s=!0,setTimeout(()=>s=!1,0),d&&m.now!==m.cols&&n({t:"colWidth",section:m.left.section,zone:m.left.zone,cols:m.now})};o.addEventListener("pointerup",a=>l(a,!0),!0),o.addEventListener("pointercancel",a=>l(a,!1),!0),o.addEventListener("click",a=>{s&&(s=!1,a.preventDefault(),a.stopImmediatePropagation())},!0)}var Fe="[data-mw-el],[data-mw-piece]";function F(t){let e=t&&/^(\\w+)\\/([\\w-]+)\\/(el:[\\w.\\/~@-]+|[\\w-]+(?:~\\d{1,2})?)$/.exec(t);return e?{section:e[1],slot:e[2],id:e[3]}:null}var Rn=t=>`${t.section}/${t.slot}/${t.id}`;function He(t){return(t&&t.nodeType===1?t:t?.parentElement??null)?.closest?.(Fe)??null}function Z(t){let e=F(t.getAttribute("data-mw-piece"));return e?{piece:e}:{address:t.getAttribute("data-mw-el")}}function oe(t,e){let[n,o]="piece"in e?["data-mw-piece",Rn(e.piece)]:["data-mw-el",e.address];return[...t.querySelectorAll(`[${n}]`)].filter(r=>r.getAttribute(n)===o&&!("address"in e&&r.hasAttribute("data-mw-piece")))}function D(t){let e=t.getBoundingClientRect();if(e.width>0||e.height>0)return{left:e.left,top:e.top,right:e.right,bottom:e.bottom};let n=null;for(let o of t.children){let r=D(o);r&&(n=n?{left:Math.min(n.left,r.left),top:Math.min(n.top,r.top),right:Math.max(n.right,r.right),bottom:Math.max(n.bottom,r.bottom)}:r)}return n}function ue(t,e){return e.find(n=>{let o=D(n);return o&&o.bottom>0&&o.top<t.innerHeight})??e[0]??null}function q(t){return t.parentElement?.closest(Fe)??null}var ye=t=>t.hasAttribute("data-mw-lock");function yt(t,e){let n=t.defaultView,o=i=>{let s=oe(t,i),l=e();if(l){let a=s.find(d=>d===l||d.contains(l)||l.contains(d));if(a)return a}return ue(n,s)},r=i=>{let s=i??t.body;return s?[...s.querySelectorAll(Fe)].filter(l=>q(l)===i&&D(l)).map(Z):[]};return{parent:i=>{let s=o(i),l=s&&q(s);return l?Z(l):null},children:i=>r(i?o(i):null),exists:i=>{let s=o(i);return!!s&&!!D(s)},locked:i=>{let s=o(i);return!s||ye(s)}}}var wt=10;function Q(t){let e=t?.getAttribute("data-mw-container");return e&&De(e)?e:null}function St(t){let e=t.getElementById("innerwrapper"),n=e&&D(e);if(!n)return null;let o=l=>t.querySelector(`mw-mark[data-k="${l}"]`)?.getBoundingClientRect().top,r=o("ad")??n.top,i=o("adend")??r,s=t.defaultView;return{board:n,ad:r,adEnd:i,view:{w:s.innerWidth,h:s.innerHeight}}}function An(t,e,n){let o=t.board;return e<o.left?"left":e>o.right?"right":n>o.bottom?"bottom":n<t.ad?"top":n<o.top?"under":null}function Cn(t,e){let n=t.board;switch(e){case"top":return{left:n.left,right:n.right,top:Math.max(0,t.ad-40),bottom:t.ad};case"under":return{left:n.left,right:n.right,top:t.adEnd,bottom:Math.max(t.adEnd+4,n.top)};case"bottom":return{left:n.left,right:n.right,top:n.bottom,bottom:n.bottom+40};case"left":return{left:Math.max(0,n.left-160),right:n.left,top:n.top,bottom:n.bottom};case"right":return{left:n.right,right:Math.min(t.view.w,n.right+160),top:n.top,bottom:n.bottom}}}var Xe=(t,e)=>t.querySelector(`[data-mw-container="${e}"]`);function vt(t,e,n,o){if(!St(t))return null;let r=Object.keys(n.regions).find(i=>n.regions[i].includes(e));return{kind:"page",track:(i,s)=>{let l=St(t),a=l&&An(l,i,s);if(!l||!a)return{fb:{target:null,spots:[]},edit:null};let d=Cn(l,a);if(!pt(e,o).includes(a))return{fb:{target:null,spots:[],refused:{...d,reason:`${ge(e)} can\'t go in ${ut[a]}`}},edit:null};let m=n.regions[a].filter(k=>k!==e).map(k=>({o:k,b:Xe(t,k)&&D(Xe(t,k))})),h=m.filter(k=>!!k.b),g=h.filter(k=>(k.b.top+k.b.bottom)/2<s).length,f=h[g]?.b,y=h[h.length-1]?.b,w=f?f.top:y?y.bottom:(d.top+d.bottom)/2,v=f??y??d,T={left:v.left,right:v.right,top:w-2,bottom:w+2},A=r===a&&h.length===m.length&&g===n.regions[a].indexOf(e);return{fb:{target:null,spots:[],bar:T},edit:A?null:{t:"region",container:e,region:a,index:g}}}}}function Tn(t,e,n,o,r){let i=a=>Math.round(a/wt)*wt,s={...r??{}};if(t==="s")return s.minHeight=Math.max(0,Math.min(800,i(o-e.top))),s.minHeight||delete s.minHeight,s;let l=t==="e"?n-e.left:e.right-n;return s.width={px:Math.max(200,Math.min(2e3,i(l)))},s}function Rt(t,e,n,o){let r=Xe(t,e),i=r&&D(r);if(!i)return null;let s=o.sizes?.[e];return{kind:"page",track:(l,a)=>{let d=Tn(n,i,l,a,s),m=n==="s"?{...i,bottom:i.top+Math.max(d.minHeight??0,4)}:n==="e"?{...i,right:i.left+d.width.px}:{...i,left:i.right-d.width.px},h=n==="s"?`${d.minHeight??0} px tall`:`${d.width.px} px wide`;return{fb:{target:null,spots:[],box:m,label:h},edit:{t:"size",container:e,size:d}}}}}function At(t,e,n){let o={...t.sizes?.[e]??{}};return n==="full"?o.width==="full"?delete o.width:o.width="full":o.align===n?delete o.align:o.align=n,{t:"size",container:e,size:Object.keys(o).length?o:null}}var Ct=/^[a-z][a-z0-9-]{0,31}$/,we=/^c\\d+$/;var Tt=/^([a-z][a-z0-9-]{0,31})~([2-9]|1[0-9])$/;var _t=/^[\\w.-]+(?:\\/[\\w-]+)?(?:~\\d{1,2})?@\\d{1,3}(?:\\.\\d{1,3}){0,15}$/,Lt=t=>t.startsWith("el:")&&_t.test(t.slice(3));var Pt=t=>t==="post_row"||t==="mini_profile"?["post_row","mini_profile"]:[t];var Ee=class extends Error{},ie=()=>{throw new Ee},Me=t=>t&&typeof t=="object"&&!Array.isArray(t)?t:ie();var Ot=t=>typeof t=="number"&&Number.isFinite(t)?t:ie(),Pn=t=>typeof t=="boolean"?t:ie(),re=(t,e,n)=>typeof t=="string"&&t.length<=e&&(!n||n.test(t))?t:ie(),Se=(t,e)=>e.includes(t)?t:ie();function On(t){let e=Me(t);return{section:Se(e.section,Be),slot:re(e.slot,40,/^[\\w-]+$/)}}function $t(t){let e=Me(t),n=re(e.id,200);return!Ct.test(n)&&!we.test(n)&&!Tt.test(n)&&!Lt(n)&&ie(),{...On(e),id:n}}function $n(t){let e=Me(t);return e.piece!==void 0?{piece:$t(e.piece)}:{address:re(e.address,200,ft)}}var br=Math.max(Ge,U);function It(t,e){try{let n=Me(t);if(n.gen!==e)return null;switch(n.t){case"armAdd":{let o={t:"armAdd",gen:e,kind:re(n.kind,40,/^[\\w-]+$/),own:Pn(n.own)};return n.piece!==void 0&&(o.piece=$t(n.piece)),n.block!==void 0&&(o.block=re(n.block,64,/^[\\w-]+$/)),o}case"pointer":return{t:"pointer",gen:e,phase:Se(n.phase,["move","up","cancel"]),x:Ot(n.x),y:Ot(n.y)};case"find":return{t:"find",gen:e,hex:re(n.hex,7,/^#[0-9a-fA-F]{6}$/),kind:Se(n.kind,["text","fill","line"])};case"select":return{t:"select",gen:e,ref:n.ref===null?null:$n(n.ref)};case"step":return{t:"step",gen:e,key:Se(n.key,["Escape"])};default:return null}}catch(n){if(n instanceof Ee)return null;throw n}}var In={wrapper:"details for the whole page",cat_head:"category details",subf_head:"subforum details",forum_row:"forum details",redirect_row:"redirect forum details",topic_list_head:"topic list details",topic_row:"topic details",post_row:"post details",mini_profile:"the poster\'s details",profile:"profile details",memberlist_head:"member list details",memberlist_row:"member details",board_stats:"board stats"},Nn=["wrapper","profile","memberlist_row","mini_profile","post_row"],z="Can\'t go here.";function Ke(t,e){if(t.fields&&!Nn.includes(e))return`${z} Profile fields only show in posts, profiles, the member list and the page frame.`;if(t.frame)return`${z} This piece only works in the page frame.`;let n=t.fits.find(r=>r!==e)??t.fits[0],o=n?In[n]:void 0;return o?`${z} This piece shows ${o}.`:`${z} This spot does not take this piece.`}var ke=12,se=24,Bt=48,Dn={w:4,h:1},Ye=(t,e)=>t.section===e.section&&t.slot===e.slot,ve=t=>(t.right-t.left)*(t.bottom-t.top),Gt=(t,e)=>t.left>=e.left-1&&t.right<=e.right+1&&t.top>=e.top-1&&t.bottom<=e.bottom+1;function Bn(t){let e={left:t.left-ke,top:t.top-ke,right:t.right+ke,bottom:t.bottom+ke};if(e.bottom-e.top<se){let n=(e.top+e.bottom)/2;e.top=n-se/2,e.bottom=n+se/2}if(e.right-e.left<se){let n=(e.left+e.right)/2;e.left=n-se/2,e.right=n+se/2}return e}var zt=(t,e,n)=>{let o=!!n?.piece&&Ye(n.piece,t.slot),r=Bn(o||!t.base?t.rect:t.base);return e.x>=r.left&&e.x<=r.right&&e.y>=r.top&&e.y<=r.bottom};function pe(t,e,n){let o=e.el;if(o){if(!t.template)return`${z} This spot does not take this piece.`;if(!o.fits.includes(t.template))return Ke({fits:o.fits},t.template);if(o.from&&!Pt(o.from).includes(t.template))return`${z} It stays with the rest of its template.`;let i=`${t.part}/${t.slot.slot}`;return o.inner?.includes(i)?`${z} That spot is inside it.`:o.stay&&!o.stay.includes(i)?`${z} The skin\'s script looks for it where it is.`:null}if(t.takes.includes(e.kind))return null;if(!e.block)return`${z} This spot does not take this piece.`;let r=n?.[e.block];return!r||!t.template?`${z} This spot does not take this piece.`:r.fits.includes(t.template)?null:Ke(r,t.template)}function Gn(t,e,n,o){return!(!zt(t,e,n)||pe(t,n,o)||n.self?.some(r=>Gt(t.rect,r)))}function Wt(t,e,n,o){let r=t.filter(i=>zt(i,e,n)&&!n.self?.some(s=>Gt(i.rect,s))).map(i=>({at:i,reason:pe(i,n,o)})).filter(i=>!!i.reason);return r.sort((i,s)=>s.at.depth-i.at.depth||ve(i.at.rect)-ve(s.at.rect)),r[0]??null}function Ft(t,e,n,o){let r=t.filter(a=>Gn(a,e,n,o));if(!r.length)return null;r.sort((a,d)=>d.depth-a.depth||ve(a.rect)-ve(d.rect));let i=a=>e.x>=a.left&&e.x<=a.right&&e.y>=a.top&&e.y<=a.bottom,s=r[0];if(s.empty){let a=s,d=h=>h.left>a.rect.left+2&&h.top<=a.rect.top+2&&h.bottom>a.rect.top,m=r.find(h=>!h.empty&&h.depth>=a.depth&&i(h.base??h.rect)&&d(h.base??h.rect));m&&(s=m)}if(!s.empty&&!i(s.base??s.rect)&&t.some(a=>a!==s&&a.depth>=s.depth&&i(a.rect)&&pe(a,n,o)))return null;let l=s.mode==="grid"||s.xs?Hn(s,e,n):Wn(s,e,n);return l.kind==="cell"&&s.fine&&(l.fine=s.fine),{target:l,at:s}}function zn(t,e,n){return n==="column"?(t.top+t.bottom)/2<e.y:e.y>t.bottom?!0:e.y<t.top?!1:(t.left+t.right)/2<e.x}function Wn(t,e,n){let o=n.piece&&Ye(n.piece,t.slot)?n.piece.id:void 0,r=t.pieces.filter(i=>i.id!==o&&zn(i.rect,e,t.axis)).length;return{kind:"insert",slot:t.slot,index:r}}function Nt(t,e){let n=0,o=1/0;return t.forEach(([r,i],s)=>{let l=e<r?r-e:e>i?e-i:0;l<o&&(o=l,n=s)}),n+1}function Dt(t,e){let n=0;return t.forEach(([o],r)=>{Math.abs(o-e)<Math.abs(t[n][0]-e)&&(n=r)}),n+1}var Fn=(t,e)=>t.c<e.c+e.w&&e.c<t.c+t.w&&t.r<e.r+e.h&&e.r<t.r+t.h;function Ve(t,e,n){return(t.cells??[]).filter(o=>o.id!==n&&Fn(o.cell,e)).map(o=>o.id)}function Hn(t,e,n){let o=t.xs??[[t.rect.left,t.rect.right]],r=t.ys??[[t.rect.top,t.rect.bottom]],i=o.length,s=r.length,l=!!n.piece&&Ye(n.piece,t.slot),a=l?n.piece.id:void 0,d=n.self?.[0]?n.self[0].bottom-n.self[0].top:40,m=!l&&!!n.piece&&!!n.self?.[0]&&n.piece.section===t.slot.section&&We(n.piece.slot)&&We(t.slot.slot),h=o[0]?o[0][1]-o[0][0]:0,g=m&&h>0?{w:Math.max(1,Math.ceil((n.self[0].right-n.self[0].left-1)/h)),h:1}:null,f=l&&n.size?n.size:g??t.sizes?.[n.kind]??Dn,y=t.fineRows&&!l?{w:f.w,h:Math.max(1,Math.round(d/B))}:f,w=Math.max(1,Math.min(i,y.w)),v=Math.max(1,Math.min(s,y.h)),T=(O,N)=>l&&n.grab?n.grab:[Math.floor((O-1)/2),Math.floor((N-1)/2)],A=Nt(o,e.x),k=Nt(r,e.y),R=l?n.corner:void 0,$=(O,N)=>R?{c:Math.max(1,Math.min(i-O+1,Dt(o,R.x))),w:O,r:Math.max(1,Math.min(s-N+1,Dt(r,R.y))),h:N}:{c:Math.max(1,Math.min(i-O+1,A-Math.min(T(O,N)[0],O-1))),w:O,r:Math.max(1,Math.min(s-N+1,k-Math.min(T(O,N)[1],N-1))),h:N},I=$(w,v);if(!l&&!Ve(t,{c:A,w:1,r:k,h:1}).length){for(;w>1&&Ve(t,I=$(w,v)).length;)w--;for(;!t.fineRows&&v>1&&Ve(t,I=$(w,v)).length;)v--;I=$(w,v)}return{kind:"cell",slot:t.slot,cell:I}}var Xn=4;function fe(t,e){let n=0,o=1/0;return t.forEach(([r,i],s)=>{let l=e<r?r-e:e>i?e-i:0;l<o&&(o=l,n=s)}),n+1}function me(t,e,n){let o=t[Math.min(t.length,n.c)-1],r=t[Math.min(t.length,n.c+n.w-1)-1],i=e[Math.min(e.length,n.r)-1],s=e[Math.min(e.length,n.r+n.h-1)-1];return{left:o[0],top:i[0],right:r[1],bottom:s[1]}}var Ht=(t,e)=>t.section===e.section&&t.slot===e.slot;function Kn(t,e,n,o,r,i){let s=t.filter(y=>y.empty&&!pe(y,o,r)).map(y=>({...y.rect,key:`${y.slot.section}/${y.slot.slot}`}));if(!n||!e){let y=i?Wt(t,i,o,r):null;return{target:null,spots:s,...y?{refused:{...y.at.rect,reason:y.reason}}:{}}}if(n.kind==="cell"){let y=e.xs??[[e.rect.left,e.rect.right]],w=e.ys??[[e.rect.top,e.rect.bottom]],v={target:n,spots:s,box:me(y,w,n.cell)},T=o.piece&&Ht(o.piece,e.slot)?o.piece.id:void 0,A=e.cells?.length?e.cells.filter(R=>R.id!==T).map(R=>me(y,w,R.cell)):e.pieces.filter(R=>R.id!==T).map(R=>R.rect),k=Vn(v.box,e.rect,A);k.length&&(v.guides=k);{let R=w[0][0],$=w[Math.max(0,w.length-1-(e.spare??2))][1];v.grid=y.map(([I,O])=>({left:I,right:O,top:R,bottom:Math.max($,R+24)}))}return v}let l=o.piece&&Ht(o.piece,e.slot)?o.piece.id:void 0,a=e.pieces.filter(y=>y.id!==l);if(!a.length)return{target:n,spots:s,box:e.rect};let d=3,m=a[n.index],h=a[n.index-1];if(e.axis==="column"){let y=m?m.rect.top-d:h.rect.bottom+d,w=(m??h).rect;return{target:n,spots:s,bar:{left:w.left,right:w.right,top:y-2,bottom:y+2}}}let g=(m??h).rect,f=m?g.left-d:g.right+d;return{target:n,spots:s,bar:{left:f-2,right:f+2,top:g.top,bottom:g.bottom}}}var je=2;function Vn(t,e,n){let o=[],r=d=>[d.left,(d.left+d.right)/2,d.right],i=d=>[d.top,(d.top+d.bottom)/2,d.bottom],s=new Set,l=d=>{let m=`${Math.round(d.left)},${Math.round(d.top)},${Math.round(d.right)},${Math.round(d.bottom)}`;s.has(m)||(s.add(m),o.push(d))};for(let d of n){for(let m of r(t))for(let h of r(d))Math.abs(m-h)<=je&&l({left:h-.5,right:h+.5,top:Math.min(t.top,d.top),bottom:Math.max(t.bottom,d.bottom)});for(let m of i(t))for(let h of i(d))Math.abs(m-h)<=je&&l({top:h-.5,bottom:h+.5,left:Math.min(t.left,d.left),right:Math.max(t.right,d.right)})}let a=(e.left+e.right)/2;return Math.abs((t.left+t.right)/2-a)<=je&&l({left:a-.5,right:a+.5,top:e.top,bottom:e.bottom}),o}function Yn(t,e,n,o,r,i){let{c:s,r:l}=t,a=t.c+t.w-1,d=t.r+t.h-1;return e.includes("e")&&(a=Math.max(s,Math.min(r,n))),e.includes("w")&&(s=Math.min(a,Math.max(1,n))),e.includes("s")&&(d=Math.max(l,Math.min(i,o))),e.includes("n")&&(l=Math.min(d,Math.max(1,o))),{...t,c:s,r:l,w:a-s+1,h:d-l+1}}function jn(t,e,n,o,r){let i=t.c,s=t.c+t.w-1,l=t.r,a=t.r+t.h-1;return o&&s-i+1<o&&(e.includes("w")?i=Math.max(1,s-o+1):s=Math.min(n,i+o-1)),r&&(i=Math.min(i,r.c),l=Math.min(l,r.r),s=Math.max(s,r.c+r.w-1),a=Math.max(a,r.r+r.h-1)),{...t,c:i,r:l,w:s-i+1,h:a-l+1}}var Re=class{constructor(e){L(this,"host",e);L(this,"state","idle");L(this,"pointer",-1);L(this,"from",{x:0,y:0});L(this,"grab",null);L(this,"scene",[]);L(this,"now",null);L(this,"pageEdit",null)}press(e,n,o,r,i=!1){return this.state!=="idle"?!1:(this.pointer=e,this.from={x:n,y:o},this.grab=r,this.state="pressed",i&&this.begin(n,o),!0)}move(e,n,o){if(!(this.state==="idle"||e!==this.pointer)){if(this.state==="pressed"){if(Math.hypot(n-this.from.x,o-this.from.y)<Xn)return;this.begin(n,o);return}this.track(n,o)}}release(e,n,o){if(this.state==="idle"||e!==this.pointer)return;let r=this.state==="dragging";r&&this.track(n,o);let i=this.now,s=this.grab,l=this.pageEdit;if(this.end(r&&s.kind==="move"&&!!i?.target),!(!r||!i)){if(s.kind==="page"){l&&this.host.send({t:"page",edit:l});return}if(s.kind==="resize"){let a=i.size;a&&(a.c!==s.cell.c||a.r!==s.cell.r||a.w!==s.cell.w||a.h!==s.cell.h)&&this.host.send({t:"resize",piece:s.piece,c:a.c,r:a.r,w:a.w,h:a.h,...s.fine?{fine:s.fine}:{}});return}i.target&&(s.kind==="move"?this.host.send(s.el||!s.piece?{t:"dropEl",el:s.el,target:i.target}:{t:"drop",piece:s.piece,target:i.target}):this.host.send({t:"add",target:i.target}))}}cancel(){this.state!=="idle"&&this.end()}rescan(){this.state==="dragging"&&(this.scene=this.host.scene())}listen(e){e.addEventListener("pointermove",n=>this.move(n.pointerId,n.clientX,n.clientY),!0),e.addEventListener("pointerup",n=>this.release(n.pointerId,n.clientX,n.clientY),!0),e.addEventListener("pointercancel",n=>{n.pointerId===this.pointer&&this.cancel()},!0),e.addEventListener("keydown",n=>{n.key==="Escape"&&this.state!=="idle"&&(n.preventDefault(),n.stopImmediatePropagation(),this.cancel())},!0),e.addEventListener("blur",()=>this.cancel()),e.addEventListener("scroll",()=>this.rescan(),!0)}lost(e){e===this.pointer&&this.cancel()}begin(e,n){this.state="dragging";let o=this.grab;o.kind==="move"&&o.node&&this.host.follow?.(o.node,e-this.from.x,n-this.from.y),this.scene=this.host.scene(),this.track(e,n)}track(e,n){let o=this.grab;if(o.kind==="page"){let r=o.track(e,n);this.now=r.fb,this.pageEdit=r.edit}else if(o.kind==="resize"){let r=jn(Yn(o.cell,o.edge,fe(o.xs,e),fe(o.ys,n),o.xs.length,o.ys.length),o.edge,o.xs.length,o.least,o.hold);this.now={target:null,spots:[],box:me(o.xs,o.ys,r),size:r}}else{if(o.kind==="move"&&o.node){this.host.follow?.(o.node,e-this.from.x,n-this.from.y);let a=o.info.cells??o.info.self?.[0];a&&(o.info.corner={x:a.left+e-this.from.x,y:a.top+n-this.from.y})}let r=o.kind==="move"&&o.node?o.info.self?.[0]:void 0,i=r?{x:(r.left+r.right)/2+e-this.from.x,y:(r.top+r.bottom)/2+n-this.from.y}:{x:e,y:n},s=this.host.scope?.(),l=Ft(this.scene,i,o.info,s);this.now=Kn(this.scene,l?.at??null,l?.target??null,o.info,s,i)}this.host.draw(this.now)}end(e=!1){this.host.unfollow?.(e),this.state="idle",this.pointer=-1,this.grab=null,this.now=null,this.pageEdit=null,this.scene=[],this.host.draw(null)}};var Un="@keyframes mwpvhl{0%,100%{outline-color:rgba(255,46,136,.95)}50%{outline-color:rgba(255,46,136,.25)}}[data-mw-found]{outline:3px solid #ff2e88!important;outline-offset:2px!important;animation:mwpvhl .7s ease-in-out 4}";function Xt(t,e,n){let o=t.defaultView;if(!t.querySelector("style[data-mw-find]")){let a=t.createElement("style");a.setAttribute("data-mw-find",""),a.textContent=Un,t.head.appendChild(a)}for(let a of t.querySelectorAll("[data-mw-found]"))a.removeAttribute("data-mw-found");let r=parseInt(e.slice(1),16),i=`rgb(${r>>16&255}, ${r>>8&255}, ${r&255})`,s=[],l=t.body.getElementsByTagName("*");for(let a=0;a<l.length&&s.length<60;a++){let d=l[a],m=o.getComputedStyle(d);if(m.display==="none"||m.visibility==="hidden")continue;let h=d.getBoundingClientRect();if(h.width<2||h.height<2)continue;let g=!1;n==="text"?g=m.color===i&&[...d.childNodes].some(f=>f.nodeType===3&&!!f.textContent?.trim()):n==="line"?g=["Top","Right","Bottom","Left"].some(f=>parseFloat(m.getPropertyValue(`border-${f.toLowerCase()}-width`))>0&&m.getPropertyValue(`border-${f.toLowerCase()}-color`)===i):g=m.backgroundColor===i&&!s.some(f=>f.contains(d)),g&&s.push(d)}for(let a of s)a.setAttribute("data-mw-found","");return s[0]?.scrollIntoView({block:"center",behavior:"smooth"}),setTimeout(()=>s.forEach(a=>a.removeAttribute("data-mw-found")),3e3),s.length}function Kt(t,e=400){let n=t.ownerDocument,o=n.createTreeWalker(t,4),r=n.createRange(),i=0,s=0;for(let l=o.nextNode();l&&s<e;l=o.nextNode()){let a=l.textContent??"";for(let d of a.matchAll(/\\S+/g)){if(++s>e)break;r.setStart(l,d.index),r.setEnd(l,d.index+d[0].length);let m=0;for(let h of r.getClientRects())m+=h.width;i=Math.max(i,m)}}return i}function Vt(t,e,n){let o=[];for(let r of t.querySelectorAll(`[data-mw-piece^="${e}/"]`)){if(!n.includes(r.getAttribute("data-mw-kind")??""))continue;let i=r.getBoundingClientRect();if(!i.height)continue;let s=r.ownerDocument.createRange();s.selectNodeContents(r);let l=[...s.getClientRects()].reduce((h,g)=>g.height>0?Math.max(h,g.bottom):h,i.bottom),a=Math.ceil((l-i.top-mt)/W),d=/span\\s+(\\d+)/.exec(r.ownerDocument.defaultView.getComputedStyle(r).gridRowEnd),m=d?Number(d[1]):Math.round(i.height/W);a>m&&o.push({id:r.getAttribute("data-mw-piece").slice(e.length+1),h:a})}return o}function Yt(t){let e=null,n=[],o={dx:0,dy:0},r,i=a=>n.push({el:a,style:a.getAttribute("style")}),s=()=>{for(let a of n.reverse())a.style===null?a.el.removeAttribute("style"):a.el.setAttribute("style",a.style);n=[],e=null},l=()=>{e&&e.style.setProperty("translate",`${o.dx}px ${o.dy}px`,"important")};return{follow(a,d,m){if(e!==a){clearTimeout(r),s(),e=a,i(a);let h=t.defaultView;for(let f=a.parentElement;f&&f!==t.body&&f!==t.documentElement;f=f.parentElement){let y=h.getComputedStyle(f);(y.overflow!=="visible"||y.overflowX!=="visible"||y.overflowY!=="visible"||y.contain.includes("paint"))&&(i(f),f.style.setProperty("overflow","visible","important"),f.style.setProperty("contain","none","important"))}let g=a.style;h.getComputedStyle(a).position==="static"&&g.setProperty("position","relative","important"),g.setProperty("z-index","2147483000","important"),g.setProperty("pointer-events","none","important"),g.setProperty("opacity","0.88","important"),g.setProperty("box-shadow","0 12px 32px rgba(0,0,0,.35)","important"),g.setProperty("cursor","grabbing","important"),g.setProperty("transition","none","important")}o={dx:d,dy:m},l()},end(a){clearTimeout(r),e&&(a?r=setTimeout(s,1500):s())},without(a){if(!e)return a();e.style.removeProperty("translate");try{return a()}finally{l()}}}}var jt="This link works on your real board. The preview shows five sample pages: Index, Forum, Topic, Profile and Member list.";function Zn(t){let e;try{e=new URL(t,"https://board.example/")}catch{return null}if(!(e.pathname.endsWith("index.php")||e.pathname.endsWith("/")))return null;let n=e.searchParams,o=n.get("act");return n.get("showforum")?"forum":n.get("showtopic")?"topic":n.get("showuser")?"profile":o==="Members"?"members":!o||o==="idx"?"index":null}function Ut(t,e,n){t.addEventListener("click",o=>{let r=o.target?.closest?.("a[href]");if(!r)return;let i=(r.getAttribute("href")??"").trim(),s=i.toLowerCase();if(!s||s.startsWith("#")||s.startsWith("javascript:"))return;o.preventDefault();let l=Zn(i);l?e(l):n(jt,o.clientY)},!0),t.addEventListener("submit",o=>{o.preventDefault(),n(jt,o.target.getBoundingClientRect().bottom)},!0)}var Y="#c2185b",qn=`\n:host{all:initial}\n*{box-sizing:border-box}\n#tools,#fb{position:fixed;inset:0;pointer-events:none}\nbutton{all:initial;position:fixed;display:none;align-items:center;justify-content:center;pointer-events:auto;touch-action:none;\n  min-width:24px;height:24px;padding:0 6px;border-radius:6px;background:${Y};color:#fff;font:600 12px/1 system-ui,sans-serif;\n  box-shadow:0 2px 6px rgba(0,0,0,.35);cursor:grab;white-space:nowrap;user-select:none;-webkit-user-select:none}\nbutton:focus-visible{outline:2px solid #fff;outline-offset:1px}\n#sel{position:fixed;display:none;border:2px solid ${Y};border-radius:2px}\n#ghosts>div{position:fixed;border:1px dashed rgba(194,24,91,.55);border-radius:2px}\n#tb{position:fixed;display:none;gap:3px;align-items:center;pointer-events:auto;padding:2px;border-radius:8px;background:#fff;box-shadow:0 2px 8px rgba(0,0,0,.35)}\n#tb button{position:static;display:flex;min-width:28px;height:28px}\n#tb button[hidden]{display:none}\n#tb button:disabled{opacity:.45;cursor:default}\n#trash{background:#b71c1c;cursor:pointer}\n#move{cursor:grab}\n#name,#parent,#settings{cursor:pointer}\n#tbnote{display:none;padding:0 6px;color:#333;font:12px/1 system-ui,sans-serif;white-space:nowrap}\n#menu{position:fixed;display:none;flex-direction:column;gap:2px;padding:4px;border-radius:8px;background:#fff;pointer-events:auto;box-shadow:0 2px 8px rgba(0,0,0,.35)}\n#menu button{position:static;display:flex;justify-content:flex-start;height:28px;cursor:pointer}\n.h{min-width:0;width:24px;height:24px;padding:0;background:transparent;box-shadow:none;border-radius:0}\n.h::after{content:"";width:10px;height:10px;background:#fff;border:2px solid ${Y};border-radius:2px}\n@media (pointer:coarse){#tb button,#menu button{min-width:44px;height:44px}.h{width:44px;height:44px}}\n#tag{position:fixed;display:none;padding:2px 8px;border-radius:6px;background:${Y};color:#fff;font:600 12px/1.5 system-ui,sans-serif;white-space:nowrap;box-shadow:0 2px 6px rgba(0,0,0,.3)}\n#bar{position:fixed;display:none;background:${Y};border-radius:2px;box-shadow:0 0 0 1px #fff}\n#box{position:fixed;display:none;border:2px solid ${Y};background:rgba(194,24,91,.14);border-radius:4px}\n#grid>div{position:fixed;border-left:1px dashed rgba(194,24,91,.35);border-right:1px dashed rgba(194,24,91,.35);background:rgba(194,24,91,.04)}\n#grid>div.guide{border:0;background:#0a84c6;box-shadow:0 0 0 .5px #fff}\n#note{position:fixed;display:none;left:50%;transform:translateX(-50%);max-width:min(92vw,420px);padding:12px 16px;border-radius:8px;background:#1f2a2e;color:#fff;font:15px/1.45 system-ui,sans-serif;box-shadow:0 6px 24px rgba(0,0,0,.3)}\n#spots>div{position:fixed;border:2px dashed rgba(194,24,91,.7);border-radius:4px;background:rgba(194,24,91,.06)}\n#box span{position:absolute;left:0;top:-26px;padding:2px 8px;border-radius:6px;background:${Y};color:#fff;font:600 12px/1.5 system-ui,sans-serif;white-space:nowrap}\n#refused{position:fixed;display:none;border:2px solid #b71c1c;background:rgba(183,28,28,.08);border-radius:4px}\n#refused span{position:absolute;left:0;top:-26px;max-width:320px;padding:2px 8px;border-radius:6px;background:#b71c1c;color:#fff;font:600 12px/1.5 system-ui,sans-serif;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n`,Ae=["n","ne","e","se","s","sw","w","nw"];function V(t,e){t.style.display="block",t.style.left=`${e.left}px`,t.style.top=`${e.top}px`,t.style.width=`${Math.max(0,e.right-e.left)}px`,t.style.height=`${Math.max(0,e.bottom-e.top)}px`}var Ce=class{constructor(e){L(this,"host");L(this,"root");L(this,"tools");L(this,"tag");L(this,"sel");L(this,"ghosts");L(this,"tbnote");L(this,"view",null);L(this,"bar");L(this,"box");L(this,"grid");L(this,"spots");L(this,"boxWords");L(this,"refused");L(this,"refusedWords");L(this,"noteEl");L(this,"noteTimer");this.host=e.createElement("mw-overlay"),this.host.setAttribute("aria-hidden","true"),this.host.style.cssText="all:initial;position:fixed;inset:0;z-index:2147483646;pointer-events:none;display:block",this.root=this.host.attachShadow({mode:"open"});let n=e.createElement("style");n.textContent=qn;let o=(a,d,m,h="")=>{let g=e.createElement(a);return g.id=d,h&&(g.textContent=h),m.appendChild(g),g};this.root.appendChild(n);let r=o("div","fb",this.root);this.spots=o("div","spots",r),this.grid=o("div","grid",r),this.box=o("div","box",r),this.boxWords=o("span","boxwords",this.box),this.bar=o("div","bar",r),this.refused=o("div","refused",r),this.refusedWords=o("span","refusedwords",this.refused);let i=o("div","tools",this.root);this.ghosts=o("div","ghosts",i),this.sel=o("div","sel",i);let s={};for(let a of Ae){let d=o("button",`h-${a}`,i);d.className="h",d.dataset.edge=a,d.title="Drag to resize",d.style.cursor=`${a}-resize`,s[a]=d}let l=o("div","tb",i);l.setAttribute("role","toolbar"),this.tools={bar:l,move:o("button","move",l,"\\u283F"),name:o("button","name",l),parent:o("button","parent",l,"\\u2934"),settings:o("button","settings",l,"\\u2699"),forward:o("button","forward",l),backward:o("button","backward",l),copy:o("button","copy",l,"\\u29C9"),full:o("button","full",l,"\\u2194"),alStart:o("button","al-start",l,"\\u21E4"),alCenter:o("button","al-center",l,"\\u21B9"),alEnd:o("button","al-end",l,"\\u21E5"),addBox:o("button","add-box",l,"\\uFF0B\\u25A2"),trash:o("button","trash",l,"\\u{1F5D1}"),menu:o("div","menu",i),handles:s},this.tbnote=o("span","tbnote",l),this.tools.move.title="Drag to move",this.tools.name.title="The boxes around it",this.tools.parent.title="Select the box around it",this.tools.settings.title="Its settings",this.tools.trash.title="Take it out",this.tools.forward.title="Bring forward",this.tools.backward.title="Send back",this.tools.forward.append(Zt(e,"forward")),this.tools.backward.append(Zt(e,"backward")),this.tools.copy.title="Copy (Ctrl+D)",this.tools.full.title="Full width",this.tools.alStart.title="Line up on the left",this.tools.alCenter.title="Center it",this.tools.alEnd.title="Line up on the right",this.tools.addBox.title="Add a box after it",this.tag=o("div","tag",this.root),this.noteEl=o("div","note",this.root),this.noteEl.setAttribute("role","status"),e.documentElement.appendChild(this.host)}showSelection(e,n=this.view){let{bar:o,menu:r,handles:i,move:s,trash:l}=this.tools;this.view=e?n:null,this.ghosts.replaceChildren();for(let k of Object.values(i))k.style.display="none";if(!e||!n){this.sel.style.display="none",delete this.sel.dataset.ref,o.style.display="none",r.style.display="none";return}let a=this.host.ownerDocument,d=a.defaultView;this.sel.dataset.ref=n.ref,V(this.sel,{left:e.left-2,top:e.top-2,right:e.right+2,bottom:e.bottom+2});for(let k of n.others){let R=a.createElement("div");V(R,k),this.ghosts.appendChild(R)}this.tools.name.textContent=n.name,this.tools.parent.disabled=!n.chain.length,s.hidden=!n.move,l.hidden=!n.remove,this.tools.forward.hidden=this.tools.backward.hidden=!n.layers;let{forward:m,backward:h}=this.tools;m.disabled=!!n.stack&&!n.stack.up,h.disabled=!!n.stack&&!n.stack.down,m.title=m.disabled?"Bring forward: nothing it overlaps is in front of it":"Bring forward",h.title=h.disabled?"Send back: nothing it overlaps is behind it":"Send back",this.tools.copy.hidden=!n.copy;for(let k of[this.tools.full,this.tools.alStart,this.tools.alCenter,this.tools.alEnd])k.hidden=!n.sizing;this.tools.addBox.hidden=!n.addBox,this.tbnote.textContent=n.note??"",this.tbnote.style.display=n.note?"block":"none",o.style.display="flex";let g=o.offsetWidth,f=o.offsetHeight,y=e.top-f-6;if(y<2&&(y=e.top<2&&e.bottom>f+12?4:e.bottom+6),o.style.left=`${Math.max(2,Math.min(d.innerWidth-g-2,e.left))}px`,o.style.top=`${Math.max(2,Math.min(d.innerHeight-f-2,y))}px`,r.style.display!=="none"&&this.placeMenu(),!n.handles)return;let w=i.n.offsetWidth||24,v=e.right-e.left<40||e.bottom-e.top<40?w/2:0,T={w:e.left-v,c:(e.left+e.right)/2,e:e.right+v},A={n:e.top-v,c:(e.top+e.bottom)/2,s:e.bottom+v};for(let k of n.edges??Ae){let R=k.includes("w")?T.w:k.includes("e")?T.e:T.c,$=k.includes("n")?A.n:k.includes("s")?A.s:A.c,I=i[k];I.style.display="flex",I.style.left=`${R-w/2}px`,I.style.top=`${$-w/2}px`}}toggleMenu(e=this.tools.menu.style.display==="none"){let{menu:n}=this.tools;if(!e||!this.view?.chain.length){n.style.display="none";return}let o=this.host.ownerDocument;n.replaceChildren(...this.view.chain.map((r,i)=>{let s=o.createElement("button");return s.textContent=r,s.dataset.level=String(i+1),s})),n.style.display="flex",this.placeMenu()}placeMenu(){let{menu:e,name:n}=this.tools,o=this.host.ownerDocument.defaultView,r=n.getBoundingClientRect();e.style.left=`${Math.max(2,Math.min(o.innerWidth-e.offsetWidth-2,r.left))}px`;let i=r.bottom+4;e.style.top=`${i+e.offsetHeight<o.innerHeight?i:Math.max(2,r.top-e.offsetHeight-4)}px`}showTag(e,n=0,o=0){if(!e){this.tag.style.display="none";return}let r=this.host.ownerDocument.defaultView;this.tag.textContent=e,this.tag.style.display="block";let i=this.tag.offsetWidth;this.tag.style.left=`${Math.max(4,Math.min(r.innerWidth-i-4,n+14))}px`,this.tag.style.top=`${Math.max(4,o-28)}px`}note(e,n){let o=this.host.ownerDocument.defaultView;this.noteEl.textContent=e,this.noteEl.style.display="block",this.noteEl.style.top=`${Math.max(8,Math.min(o.innerHeight-130,n+18))}px`,clearTimeout(this.noteTimer),this.noteTimer=setTimeout(()=>this.noteEl.style.display="none",3500)}draw(e){if(this.bar.style.display="none",this.box.style.display="none",this.refused.style.display="none",this.spots.replaceChildren(),this.grid.replaceChildren(),!e)return;let n=this.host.ownerDocument;for(let o of e.spots){let r=n.createElement("div");r.dataset.slot=o.key,V(r,o),this.spots.appendChild(r)}for(let o of e.grid??[]){let r=n.createElement("div");V(r,o),this.grid.appendChild(r)}for(let o of e.guides??[]){let r=n.createElement("div");r.className="guide",V(r,o),this.grid.appendChild(r)}e.bar&&V(this.bar,e.bar),e.box&&V(this.box,e.box),this.boxWords.textContent=e.label??"",this.boxWords.style.display=e.label?"":"none",e.refused&&(V(this.refused,e.refused),this.refusedWords.textContent=e.refused.reason)}};function Zt(t,e){let n="http://www.w3.org/2000/svg",o=t.createElementNS(n,"svg");o.setAttribute("viewBox","0 0 22 16"),o.setAttribute("width","22"),o.setAttribute("height","16"),o.setAttribute("aria-hidden","true");let r=(s,l,a)=>{let d=t.createElementNS(n,"rect");for(let[m,h]of Object.entries({x:s,y:l,width:8,height:8,rx:1,"stroke-width":1.6,stroke:"#fff",fill:a?"#fff":Y}))d.setAttribute(m,String(h));return d},i=t.createElementNS(n,"path");i.setAttribute("d",e==="forward"?"M18 13V3M15 6l3-3 3 3":"M18 3v10M15 10l3 3 3-3");for(let[s,l]of Object.entries({fill:"none",stroke:"#fff","stroke-width":1.6,"stroke-linecap":"round","stroke-linejoin":"round"}))i.setAttribute(s,String(l));return e==="forward"?o.append(r(2,2,!1),r(6,6,!0),i):o.append(r(2,2,!0),r(6,6,!1),i),o}var Qn=\'[data-mw-hover]{outline:2px dashed #ff2e88!important;outline-offset:1px!important;cursor:pointer!important}[data-mw-piece][data-mw-kind="image"]:empty:not([role]){background:repeating-linear-gradient(135deg,rgba(255,46,136,.12) 0 8px,rgba(255,46,136,.03) 8px 16px)!important;outline:1px dashed rgba(255,46,136,.7);outline-offset:-1px;min-height:16px}[data-mw-card] [data-mw-canvas]{outline:1px dashed rgba(255,46,136,.28);outline-offset:-1px}\';function Jn(t){if(t==="transparent")return 0;let e=t.indexOf("/");return e>=0?parseFloat(t.slice(e+1)):t.startsWith("rgba(")?parseFloat(t.slice(5,-1).split(",")[3]):1}function eo(t,e){let n=[];for(;e;e=e.parentElement){let o=t.getComputedStyle(e).backgroundColor,r=Jn(o);if(r>0&&n.push(o),r>=1)return n}return n.push("rgb(255, 255, 255)"),n}var Te=t=>{let e=t;for(;e&&e.nodeType===1&&!e.hasAttribute("data-mw-el");)e=e.parentElement;return e&&e.nodeType===1?e:null};function to(t){let e=t.tagName.toLowerCase();return e==="a"?"Link":e==="img"?"Picture":/^h[1-6]$/.test(e)?"Heading":e==="button"?"Button":e==="input"||e==="select"||e==="textarea"?"Box to type in":["p","span","b","i","em","strong"].includes(e)?(t.textContent??"").trim()?"Words":"Box":e==="ul"||e==="ol"?"List":e==="li"?"List item":"Box"}function Ue(t,e){let n=t.closest("[data-mw-piece]"),o=n&&e[n.getAttribute("data-mw-kind")??""];return n===t&&o?o:to(t)+(o?` in ${o}`:"")}function qt(t,e){let n=t.document,o=[];for(let l=Te(e);l&&(o.push({a:l.getAttribute("data-mw-el"),tag:l.tagName.toLowerCase(),text:(l.textContent??"").trim().slice(0,60),fg:t.getComputedStyle(l).color,bg:eo(t,l)}),!(o.length>12));l=Te(l.parentElement));if(!o.length)return o;let r=Te(e),i=t.getComputedStyle(r),s=l=>parseFloat(l)||0;return o[0].theme=n.documentElement.getAttribute("data-theme")==="dark"?"dark":"light",o[0].now={size:s(i.fontSize),weight:s(i.fontWeight),spacing:s(i.letterSpacing),lineHeight:i.lineHeight==="normal"?1.3:s(i.lineHeight)/(s(i.fontSize)||16),padX:s(i.paddingLeft),padY:s(i.paddingTop),radius:s(i.borderTopLeftRadius),opacity:s(i.opacity),color:i.color,background:i.backgroundColor,width:Math.round(r.getBoundingClientRect().width),pic:r.tagName==="IMG"||r.querySelector("img")||i.backgroundImage.includes("url(")?1:0,words:(r.textContent??"").trim()||r.matches("input, textarea, select")||r.querySelector("input, textarea, select")?1:0,guard:r.querySelector(\'mw-mark[data-k="ad"], mw-mark[data-k="cr"]\')?1:0,framed:r.matches("[data-mw-cp], [data-mw-cp] > *")||r.hasAttribute("data-mw-piece")&&r.closest("[data-mw-canvas]")?1:0},o}function Qt(t,e,n,o){let r=t.defaultView,i=t.createElement("style");i.setAttribute("data-mw-frame",""),i.textContent=Qn,t.head.append(i);let s=null,l=(a,d,m)=>{if(a===n.host){n.showTag(null);return}let h=o()?null:Te(a);h!==s&&(s?.removeAttribute("data-mw-hover"),s=h,s?.setAttribute("data-mw-hover","")),n.showTag(h?Ue(h,e.names):null,d,m)};return t.addEventListener("mouseleave",()=>l(null,0,0)),r.addEventListener("submit",a=>{a.preventDefault(),a.stopImmediatePropagation()},!0),{hover:l}}function Jt(t,e){for(let n of["contextmenu","copy","cut","dragstart"])t.addEventListener(n,o=>o.preventDefault(),!0);t.addEventListener("keydown",n=>{let o=n.key.toLowerCase();(n.ctrlKey||n.metaKey)&&(o==="z"||o==="y")&&(n.preventDefault(),e({key:n.key,ctrl:n.ctrlKey,meta:n.metaKey,shift:n.shiftKey}))},!0)}var Ze={w:160,wMax:480},tn=40,ae=12;function qe(t,e,n){if(!t.ys||!t.ys.length)return;let o=t.ys.slice(0,t.ys.length-n),r=t.ys[0][0],i=(o[o.length-1]??t.ys[0])[1],s=e.fine?o:[];if(!e.fine){let a=Math.max(1,Math.round((i-r)/B));if(a+ae>ne)return;for(let m=0;m<a;m++)s.push([r+m*B,r+(m+1)*B]);let d=(t.cells??[]).map(({id:m,cell:h})=>{let g=o[Math.min(o.length,h.r)-1]??t.ys[0],f=o[Math.min(o.length,h.r+h.h-1)-1]??g,y=Math.max(1,Math.min(a,Math.round((g[0]-r)/B)+1)),w=Math.max(1,Math.min(ne-y+1,Math.round((f[1]-g[0])/B)));return{id:m,cell:{...h,r:y,h:w}}});t.cells=d,t.fine={rows:a,cells:d}}let l=s[s.length-1][1];for(let a=0;a<ae;a++)s.push([l+a*B,l+(a+1)*B]);t.ys=s,t.spare=ae,t.fineRows=!0,t.rect={...t.rect,bottom:Math.max(t.rect.bottom,l+ae*B)}}var X="data-mw-piece";function J(t){let e=t.getBoundingClientRect();return e.width<=0&&e.height<=0?null:{left:e.left,top:e.top,right:e.right,bottom:e.bottom}}var no=t=>t.length?t.reduce((e,n)=>({left:Math.min(e.left,n.left),top:Math.min(e.top,n.top),right:Math.max(e.right,n.right),bottom:Math.max(e.bottom,n.bottom)})):null;function _e(t){let e=0;for(let n=t.parentElement;n;n=n.parentElement)n.hasAttribute(X)&&e++;return e}function oo(t){let[e,n]=t.split("/");return{section:e,slot:n}}function nn(t,e){let n=[];for(let o of t){let r=o.getAttribute(X);if(!r||!r.startsWith(e+"/"))continue;let i=J(o);i&&n.push({id:r.slice(e.length+1),rect:i,el:o})}return n}function Le(t,e,n,o,r){return{slot:oo(t),component:e.component,rect:o,depth:r,takes:e.takes,template:e.template,...e.part?{part:e.part}:{},mode:e.mode,axis:e.axis,pieces:[],...e.sizes?{sizes:e.sizes}:{}}}function en(t,e,n,o,r){let i=t&&t!=="none"?t.split(/\\s+/).map(a=>parseFloat(a)).filter(a=>Number.isFinite(a)):[],s=i.length?i:Array.from({length:Math.max(1,r)},()=>(n-o*(r-1))/Math.max(1,r)),l=e;return s.map(a=>{let d=[l,l+a];return l+=a+o,d})}function Qe(t,e,n,o){let r=J(t);if(!r)return null;let i=t.ownerDocument.defaultView.getComputedStyle(t),s=T=>parseFloat(T)||0,l=r.left+s(i.paddingLeft)+s(i.borderLeftWidth),a=r.top+s(i.paddingTop)+s(i.borderTopWidth),d=r.right-r.left-s(i.paddingLeft)-s(i.paddingRight),m=r.bottom-r.top-s(i.paddingTop)-s(i.paddingBottom),h=s(i.columnGap),g=s(i.rowGap),f=(n.cells??[]).reduce((T,A)=>Math.max(T,A.cell.r+A.cell.h-1),1),y=en(i.gridTemplateColumns,l,d,h,n.cols??12),w=en(i.gridTemplateRows,a,m,g,f);for(let T=0;T<2;T++){let A=w[w.length-1][1];w.push([A+g,A+g+tn])}let v=Le(e,n,o,{...r,bottom:Math.max(r.bottom,w[w.length-1][1])},_e(t));return v.base=r,v.pieces=nn([...t.children],e).map(({id:T,rect:A})=>({id:T,rect:A})),v.xs=y,v.ys=w,v.cells=n.cells??[],qe(v,n,2),v}function Pe(t,e,n,o){let r=Math.max(1,(e-t-o*(n-1))/n);return Array.from({length:n},(i,s)=>[t+s*(r+o),t+s*(r+o)+r])}function ro(t,e){if(e.mode!=="flow"||e.lined||!e.cells||!e.cols)return;let n=e.cells.reduce((o,r)=>Math.max(o,r.cell.r+r.cell.h-1),1);t.xs=Pe(t.rect.left,t.rect.right,e.cols,8),t.ys=io(t,e.cells,n);for(let o=0;o<2;o++){let r=t.ys[t.ys.length-1][1];t.ys.push([r+6,r+6+tn])}t.base=t.rect,t.rect={...t.rect,bottom:Math.max(t.rect.bottom,t.ys[t.ys.length-1][1])},t.cells=e.cells,qe(t,e,2)}function io(t,e,n){let o=Array(n+2).fill(void 0),r=Array(n+2).fill(void 0);for(let l of t.pieces){let a=e.find(m=>m.id===l.id)?.cell;if(!a)continue;o[a.r]=Math.min(o[a.r]??1/0,l.rect.top);let d=a.r+a.h-1;r[d]=Math.max(r[d]??-1/0,l.rect.bottom)}let i=Pe(t.rect.top,t.rect.bottom,n,6),s=[];for(let l=1;l<=n;l++){let a=s[l-2]?.[1]??t.rect.top-6,d=Math.max(o[l]??i[l-1][0],a+1),m=r[l]??(o[l+1]!==void 0?o[l+1]-6:i[l-1][1]);m<=d&&(m=d+8),s.push([d,m])}return s}function so(t,e,n,o){let r=J(t);if(!r)return null;let i=t.hasAttribute("data-mw-canvas-pre"),s=t.ownerDocument.defaultView.getComputedStyle(t),l=T=>parseFloat(T)||0,a=r.left,d=r.right,m=r.top;if(i){a+=l(s.paddingLeft)+l(s.borderLeftWidth),d-=l(s.paddingRight)+l(s.borderRightWidth),m+=l(s.paddingTop)+l(s.borderTopWidth);let T=d-a;T>be&&(a+=(T-be)/2,d=a+be)}let h=n.cols??U,g=(n.cells??[]).reduce((T,A)=>Math.max(T,A.cell.r+A.cell.h-1),1),f=Math.max(g,Math.ceil((r.bottom-m)/W)),y=(d-a)/h,w=Le(e,n,o,{left:a,top:m,right:d,bottom:m+f*W},_e(t));w.base={...w.rect};let v=()=>[...t.matches(`[${X}^="${e}/"]`)?[t]:[],...t.querySelectorAll(`[${X}^="${e}/"]`)];if(w.pieces=v().flatMap(T=>{let A=J(T);return A?[{id:T.getAttribute(X).slice(e.length+1),rect:A}]:[]}),w.xs=Array.from({length:h},(T,A)=>[a+A*y,a+(A+1)*y]),w.ys=Array.from({length:f+ae},(T,A)=>[m+A*W,m+(A+1)*W]),w.spare=ae,w.fineRows=!0,w.cells=n.cells??[],i){let T=new Map(v().map(k=>[k.getAttribute(X).slice(e.length+1),k.getAttribute("data-mw-kind")??""])),A=w.pieces.map(({id:k,rect:R})=>{let $=xe.includes(T.get(k)??""),I=Math.max(1,Math.min(h,$?Math.ceil((R.right-R.left+ht)/y):Math.round((R.right-R.left)/y))),O=Math.max(1,Math.round((R.left-a)/y)+1),N=Math.min(O,Math.max(1,h-Math.round((R.right-R.left)/y)+1)),G=Math.max(1,Math.min(I,h-N+1)),K=Math.max(1,Math.round((R.top-m)/W)+1),ee=(R.bottom-R.top)/W;return{id:k,cell:{c:N,w:G,r:K,h:Math.max(1,$?Math.ceil(ee-.05):Math.round(ee))}}});for(let k of v()){let R=k===t?null:k.parentElement?.closest(`[${X}^="${e}/"]`),$=A.find(O=>O.id===k.getAttribute(X).slice(e.length+1)),I=R&&A.find(O=>O.id===R.getAttribute(X).slice(e.length+1));$&&I&&($.cell=ao($.cell,I.cell))}w.cells=[...A,...w.cells.filter(k=>!A.some(R=>R.id===k.id))],w.fine={rows:f,cells:A}}return w.rect={...w.rect,bottom:w.ys[w.ys.length-1][1]},w}function ao(t,e){let n=Math.min(t.w,e.w),o=Math.min(t.h,e.h);return{...t,w:n,h:o,c:Math.max(e.c,Math.min(t.c,e.c+e.w-n)),r:Math.max(e.r,Math.min(t.r,e.r+e.h-o))}}function Je(t,e){let n=[];for(let r of t.querySelectorAll("[data-mw-canvas]")){let i=r.getAttribute("data-mw-canvas"),s=e.slots[i],l=s?.canvas&&so(r,i,s,e);l&&n.push(l)}let o=t.createTreeWalker(t.body??t.documentElement,128);for(let r=o.nextNode();r;r=o.nextNode()){let i=/^mw-slot (\\w+\\/[\\w-]+)$/.exec(r.data.trim()),s=i&&e.slots[i[1]];if(!i||!s)continue;let l=i[1],a=[];for(let g=r.nextSibling;g&&!(g.nodeType===8&&g.data.trim()==="/mw-slot");g=g.nextSibling)g.nodeType===1&&a.push(g);let d=nn(a,l),m=no(d.map(g=>g.rect));if(!m)continue;let h=Le(l,s,e,m,_e(r));h.pieces=d.map(({id:g,rect:f})=>({id:g,rect:f})),ro(h,s),n.push(h)}for(let r of t.querySelectorAll("[data-mw-grid]")){let i=r.getAttribute("data-mw-grid"),s=e.slots[i],l=s&&Qe(r,i,s,e);l&&n.push(l)}for(let r of t.querySelectorAll("mw-drop[data-mw-slot]")){let i=r.getAttribute("data-mw-slot"),s=e.slots[i];if(!s)continue;let l=r.getBoundingClientRect();if(!l.left&&!l.top&&!l.width&&!l.height&&!r.offsetParent)continue;let a=r.parentElement;for(;a&&t.defaultView.getComputedStyle(a).display==="contents";)a=a.parentElement;let d=a?a.getBoundingClientRect().right-l.left:Ze.w,m=Math.max(Ze.w,Math.min(Ze.wMax,d)),h=Le(i,s,e,{left:l.left,top:l.top,right:l.left+m,bottom:l.top+Bt},_e(r));if(s.mode==="flow"&&!s.lined&&s.cols){h.xs=Pe(h.rect.left,h.rect.right,s.cols,8),h.ys=[[h.rect.top,h.rect.bottom]],h.cells=[];let g=h.rect;qe(h,s,0),h.rect=g}h.empty=!0,n.push(h)}return lo(n.filter(r=>r.empty)),n}function lo(t){let e=new Set;for(let n of t){if(e.has(n))continue;let o=t.filter(l=>Math.abs(l.rect.left-n.rect.left)<1&&Math.abs(l.rect.top-n.rect.top)<1);if(o.forEach(l=>e.add(l)),o.length<2)continue;let{left:r,right:i}=n.rect,s=(i-r-4*(o.length-1))/o.length;o.forEach((l,a)=>{l.rect={...l.rect,left:r+a*(s+4),right:r+a*(s+4)+s},l.xs&&(l.xs=Pe(l.rect.left,l.rect.right,l.xs.length,8))})}}var on=["data-mw-piece","data-mw-el"];function co(t,e){for(let n=e;n;n=n.parentElement){let o=t.getComputedStyle(n).position;if(o==="fixed"||o==="sticky")return!0}return!1}function uo(t,e,n,o){let r=0;for(let i of t.querySelectorAll(`[${e}]`)){if(i===o)return r;i.getAttribute(e)===n&&r++}return 0}function po(t){let e=t.defaultView,n=e.scrollY;for(let o of[.15,.3,.5]){let r=t.elementFromPoint(e.innerWidth/2,e.innerHeight*o);for(;r&&!on.some(l=>r.hasAttribute(l));)r=r.parentElement;if(!r||co(e,r))continue;let i=on.find(l=>r.hasAttribute(l)),s=r.getAttribute(i);return{value:`${i==="data-mw-piece"?"p":"e"}:${s}#${uo(t,i,s,r)}`,offset:r.getBoundingClientRect().top,top:n}}return{value:null,offset:0,top:n}}function fo(t,e){for(let n=e.parentElement;n&&n!==n.ownerDocument.body&&n!==n.ownerDocument.documentElement;n=n.parentElement){let o=t.getComputedStyle(n).overflowY;if((o==="auto"||o==="scroll")&&n.scrollHeight>n.clientHeight)return n}return null}function rn(t,e){if(!e)return;let n=t.defaultView,o=e.value&&/^([pe]):(.+)#(\\d+)$/.exec(e.value);if(o){let r=o[1]==="p"?"data-mw-piece":"data-mw-el",i=[...t.querySelectorAll(`[${r}]`)].filter(s=>s.getAttribute(r)===o[2])[Number(o[3])];if(i){let s=i.getBoundingClientRect().top-e.offset,l=fo(n,i);l?l.scrollTop+=s:n.scrollBy(0,s);return}}n.scrollTo(0,e.top)}function sn(t,e){let n;t.addEventListener("scroll",()=>{clearTimeout(n),n=setTimeout(()=>e(po(t)),100)},!0)}var he=t=>t?"address"in t?`a:${t.address}`:`p:${t.piece.section}/${t.piece.slot}/${t.piece.id}`:"",Oe=(t,e)=>he(t)===he(e);function an(t,e){let n=e;for(let o=0;n&&o<64;o++){if(t.exists(n)&&!t.locked(n))return n;n=t.parent(n)}return null}function ln(t,e,n){let o=t.children(e?t.parent(e):null).filter(i=>!t.locked(i));if(!o.length)return e;if(!e)return n===1?o[0]:o[o.length-1];let r=o.findIndex(i=>Oe(i,e));return r<0?o[0]:o[(r+n+o.length)%o.length]}function et(t,e,n){let o=t.selected&&n.exists(t.selected)?t.selected:null;switch(e.t){case"click":return{selected:an(n,e.target)};case"background":return{selected:null};case"escape":return{selected:o?an(n,n.parent(o)):null};case"tab":return{selected:ln(n,o,1)};case"shiftTab":return{selected:ln(n,o,-1)};case"enter":return o?{selected:n.children(o).find(i=>!n.locked(i))??o}:{selected:null};case"redraw":return{selected:o}}}var tt=-2,mo=1500,ho=4;function go(t){let e=t.__MW;if(!e)return;let n=e,o=t.document,r=c=>t.parent.postMessage({...c,gen:n.gen},"*"),i=n.mode==="edit",s=new Ce(o),l=!1,a=Yt(o),d=new Re({scene:()=>a.without(()=>Je(o,n)),follow:(c,u,p)=>a.follow(c,u,p),unfollow:c=>a.end(c),scope:()=>n.scope,send:c=>r(c),draw:c=>{s.draw(c),c?(o.documentElement.setAttribute("data-mw-dragging",""),l=!0,y&&(G(y,!1),y=null),s.showSelection(null)):(o.documentElement.removeAttribute("data-mw-dragging"),ee())}}),m=()=>d.state==="dragging";d.listen(t),Jt(o,c=>r({t:"key",...c})),Ut(o,c=>r({t:"go",page:c}),(c,u)=>s.note(c,u));let h=Qt(o,n,s,m);i&&xt(o,()=>!m(),c=>r(c));let g=null,f=null,y=null,w=yt(o,()=>f),v=c=>c?.closest("[data-mw-piece]")??null,T=c=>c.parentElement?.hasAttribute("data-mw-grid")?c.parentElement:null,A=c=>Ue(c,n.names),k=c=>n.elements?.[c.replace(/~\\d{1,2}@/,"@")],R=c=>{if(!c||c.hasAttribute("data-mw-piece"))return null;let u=c.getAttribute("data-mw-el");return u&&k(u)?.movable?u:null},$=c=>{let u=c&&!c.hasAttribute("data-mw-piece")?c.getAttribute("data-mw-el"):null;return!!u&&k(u)?.movable===!1},I=(c,u)=>{let p=k(c);return{address:c,fits:p.fits,from:p.home??u,...p.inner?{inner:p.inner}:{},...p.stay?{stay:p.stay}:{}}},O=c=>{let u=R(c);if(!u)return null;let p=F(v(c)?.getAttribute("data-mw-piece")??null),b=p?n.slots[`${p.section}/${p.slot}`]?.template??null:null,S=J(c);return{kind:"move",piece:null,el:u,node:c,info:{kind:"el",own:!0,el:I(u,b),...S?{self:[S]}:{}}}},N=(c=!1)=>{if(!g||!f){r({t:"select",ref:null,chain:[]});return}let u=qt(t,f);if(!u.length)return;let p=F(v(f)?.getAttribute("data-mw-piece")??null);r({t:"select",ref:g,chain:u,...p?{piece:p}:{},...c?{open:!0}:{}})};function G(c,u=!0){let p=c?Z(c):null,b=!Oe(p,g)||c!==f;g=p,f=c,s.toggleMenu(!1),ee(),u&&b&&N()}function K(c){let u=et({selected:g},c,w).selected;if(!u)return G(null);let p=oe(o,u),b=f?p.find(S=>S.contains(f)||f.contains(S)):void 0;G(b??ue(t,p))}function ee(){if(m())return;let c=f&&f.isConnected?D(f):null;if(!f||!c){s.showSelection(null);return}let u=Q(f);if(u){let C=i&&!!n.page;s.showSelection(c,{name:ge(u).replace(/^The /,""),chain:[],move:C,remove:C&&te(u),addBox:C,handles:C,edges:["e","w","s"],sizing:C,layers:!1,copy:!1,others:[],ref:he(g)});return}let p=v(f),b=p===f,S=b?null:R(f),x=!b&&$(f),M=oe(o,Z(f)).filter(C=>C!==f).map(D).filter(C=>!!C),E=[];for(let C=q(f);C&&E.length<12;C=q(C))!ye(C)&&D(C)&&E.push(A(C));let _=[];x?_.push("Moves with the words around it"):p&&!b&&!S&&_.push(`Moves the ${A(p)}`),M.length&&_.push(`Changes every one (${M.length+1})`),s.showSelection(c,{name:A(f),chain:E,move:i&&!x&&(S?!!O(f):!!p&&!!$e(p,c.left,c.top)),remove:i&&!x&&(!!S||!!p),handles:i&&b&&!!ot(p,"se"),layers:i&&!S&&!!p&&(!!T(p)||!!p.closest("[data-mw-canvas]")),...p&&b?{stack:cn(p)}:{},copy:i&&!S&&!!p,..._.length?{note:_.join(" \\xB7 ")}:{},others:M,ref:he(g)})}let cn=c=>{let u={up:!1,down:!1},p=c.closest("[data-mw-canvas]")??c.parentElement;if(!p)return u;let b=E=>["plate","namepanel","blocks"].includes(E.getAttribute("data-mw-kind")??""),S=E=>parseInt(t.getComputedStyle(E).zIndex,10)||0,x=c.getBoundingClientRect(),M=E=>p.hasAttribute("data-mw-canvas")?E.closest("[data-mw-canvas]")===p:E.parentElement===p;for(let E of p.querySelectorAll("[data-mw-piece]")){if(E===c||!M(E)||E.contains(c)||c.contains(E)||b(E)!==b(c))continue;let _=E.getBoundingClientRect();if(_.width<=0||_.height<=0||_.right<=x.left||_.left>=x.right||_.bottom<=x.top||_.top>=x.bottom)continue;let C=!!(c.compareDocumentPosition(E)&Node.DOCUMENT_POSITION_FOLLOWING);S(E)>S(c)||S(E)===S(c)&&C?u.up=!0:u.down=!0}return u},nt=(c,u,p)=>{let b=`${u.section}/${u.slot}`,S=T(c);return S?Qe(S,b,p,n):Je(o,n).find(x=>x.xs&&`${x.slot.section}/${x.slot.slot}`===b&&x.pieces.some(M=>M.id===u.id))??null},$e=(c,u,p)=>{let b=F(c.getAttribute("data-mw-piece")),S=b&&n.slots[`${b.section}/${b.slot}`];if(!b||!S)return null;let x=c.getAttribute("data-mw-kind")??b.id,M=J(c),E={kind:"move",piece:b,node:c,info:{piece:b,component:S.component,kind:x,own:!we.test(b.id),...S.pieceBlocks?.[b.id]?{block:S.pieceBlocks[b.id]}:{},...M?{self:[M]}:{}}};b.id.startsWith("el:")&&k(b.id.slice(3))&&(E.info.el=I(b.id.slice(3),S.template));let _=S.cells?.some(P=>P.id===b.id)?nt(c,b,S):null,C=_?.cells?.find(P=>P.id===b.id)?.cell;return C&&_?.xs&&_.ys&&(E.info.size={w:C.w,h:C.h},E.info.cells=me(_.xs,_.ys,C),E.info.grab=[Math.max(0,Math.min(C.w-1,fe(_.xs,u)-C.c)),Math.max(0,Math.min(C.h-1,fe(_.ys,p)-C.r))]),E},ot=(c,u)=>{let p=F(c.getAttribute("data-mw-piece")),b=p&&n.slots[`${p.section}/${p.slot}`],S=p&&b?.cells?.some(E=>E.id===p.id)?nt(c,p,b):null,x=S?.cells?.find(E=>E.id===p.id)?.cell;if(!S||!x||!S.xs||!S.ys)return null;let M={kind:"resize",piece:p,cell:x,edge:u,xs:S.xs,ys:S.ys,...S.fine?{fine:S.fine}:{}};return b?.canvas&&Object.assign(M,dn(c,p.id,x,S.cells??[],S.xs,!!b.canvas.panels?.includes(p.id))),M},dn=(c,u,p,b,S,x)=>{let M={},E=S.length?S[0][1]-S[0][0]:0,_=Kt(c);if(E>0&&_>0&&(M.least=Math.max(1,Math.ceil(_/E))),x){let C=b.filter(P=>P.id!==u&&P.cell.c>=p.c&&P.cell.r>=p.r&&P.cell.c+P.cell.w<=p.c+p.w&&P.cell.r+P.cell.h<=p.r+p.h).map(P=>P.cell);if(C.length){let P=Math.min(...C.map(H=>H.c)),ce=Math.min(...C.map(H=>H.r));M.hold={c:P,r:ce,w:Math.max(...C.map(H=>H.c+H.w))-P,h:Math.max(...C.map(H=>H.r+H.h))-ce}}}return M},rt=(c,u)=>{let p=Q(f);return!!p&&!!n.page&&j(u,vt(o,p,n.page,n.nav??"bar"),c)},j=(c,u,p)=>{if(!u||!d.press(c.pointerId,c.clientX,c.clientY,u))return!1;c.preventDefault(),t.focus();try{p?.setPointerCapture(c.pointerId)}catch{}return!0},it=()=>{if($(f))return;let c=Q(f);if(c){i&&te(c)&&r({t:"page",edit:{t:"removeBox",container:c}});return}let u=R(f);if(i&&u&&v(f)!==f){r({t:"hideEl",el:u}),G(null,!1);return}let p=F(v(f)?.getAttribute("data-mw-piece")??null);!i||!p||(r({t:"remove",piece:p}),G(null,!1))};if(i){let{move:c,trash:u,handles:p}=s.tools;c.addEventListener("pointerdown",x=>{let M=v(f);x.button===0&&($(f)||rt(c,x)||(f&&R(f)?j(x,O(f),c):M&&j(x,$e(M,x.clientX,x.clientY),c)))});for(let x of Ae)p[x].addEventListener("pointerdown",M=>{let E=v(f),_=Q(f);M.button===0&&_&&n.page&&(x==="e"||x==="w"||x==="s")?j(M,Rt(o,_,x,n.page),p[x]):M.button===0&&E&&E===f&&j(M,ot(E,x),p[x])});for(let x of[c,...Object.values(p)])x.addEventListener("lostpointercapture",M=>d.lost(M.pointerId));u.addEventListener("click",()=>it());let b=x=>{let M=Q(f);M&&n.page&&r({t:"page",edit:At(n.page,M,x)})};s.tools.full.addEventListener("click",()=>b("full")),s.tools.alStart.addEventListener("click",()=>b("start")),s.tools.alCenter.addEventListener("click",()=>b("center")),s.tools.alEnd.addEventListener("click",()=>b("end")),s.tools.addBox.addEventListener("click",()=>{let x=Q(f),M=n.page,E=x&&M&&Object.keys(M.regions).find(_=>M.regions[_].includes(x));E&&r({t:"page",edit:{t:"addBox",region:E,index:M.regions[E].indexOf(x)+1}})});let S=x=>{let M=F(v(f)?.getAttribute("data-mw-piece")??null);M&&r({t:"layer",piece:M,to:x})};s.tools.copy.addEventListener("click",()=>st()),s.tools.forward.addEventListener("click",()=>S("forward")),s.tools.backward.addEventListener("click",()=>S("backward")),o.addEventListener("pointerdown",x=>{if(x.button!==0||x.target===s.host||d.state!=="idle")return;let M=He(x.target);if(!M)return;let E=f&&(f===M||f.contains(M));if(E&&$(f))return;if(f===M&&rt(null,x)){y=null;return}if(E&&R(f)){y=null,j(x,O(f),null);return}let _=E?v(f):null,C=_??v(M);C&&(y=_?null:C,j(x,$e(C,x.clientX,x.clientY),null)||(y=null))},!0)}let Ie={x:0,y:0};o.addEventListener("pointerdown",c=>Ie={x:c.clientX,y:c.clientY},!0),t.addEventListener("click",c=>{if(c.target===s.host){l=!1;return}if(c.preventDefault(),c.stopImmediatePropagation(),y=null,l){l=!1;return}if(Math.hypot(c.clientX-Ie.x,c.clientY-Ie.y)>ho)return;let u=He(c.target);if(!u)return K({t:"background"});let p=et({selected:g},{t:"click",target:Z(u)},w).selected,b=u;for(;b&&p&&!Oe(Z(b),p);)b=q(b);G(p?b:null)},!0);let{name:un,parent:pn,settings:fn,menu:mn}=s.tools;un.addEventListener("click",()=>s.toggleMenu()),pn.addEventListener("click",()=>K({t:"escape"})),fn.addEventListener("click",()=>N(!0)),mn.addEventListener("click",c=>{let u=Number(c.composedPath()[0]?.dataset?.level??0),p=f;for(let b=0;p&&b<u;)p=q(p),p&&!ye(p)&&D(p)&&b++;p&&G(p)}),t.addEventListener("keydown",c=>{if(d.state!=="idle")return;let u=c.key;if(u==="Escape"&&g)K({t:"escape"});else if(u==="Tab"&&g)K({t:c.shiftKey?"shiftTab":"tab"});else if(u==="Enter"&&g)K({t:"enter"});else if((u==="Delete"||u==="Backspace")&&g&&i)it();else if(u.toLowerCase()==="d"&&(c.ctrlKey||c.metaKey)&&g&&i)st();else if(u.startsWith("Arrow")&&g&&i)hn(u,c.shiftKey);else return;c.preventDefault(),c.stopImmediatePropagation()},!0);function st(){let c=F(v(f)?.getAttribute("data-mw-piece")??null);c&&r({t:"copy",piece:c})}function hn(c,u){let p=v(f),b=F(p?.getAttribute("data-mw-piece")??null),S=b&&n.slots[`${b.section}/${b.slot}`],x=S?.cells?.find(P=>P.id===b.id)?.cell;if(!b||!S||!x||!S.cols)return;let M=c==="ArrowLeft"?-1:c==="ArrowRight"?1:0,E=c==="ArrowUp"?-1:c==="ArrowDown"?1:0;if(u){let P=x.w+M,ce=x.h+E;P>=1&&ce>=1&&x.c+P-1<=S.cols&&r({t:"resize",piece:b,c:x.c,r:x.r,w:P,h:ce});return}let _=x.c+M,C=x.r+E;_<1||C<1||_+x.w-1>S.cols||r({t:"drop",piece:b,target:{kind:"cell",slot:{section:b.section,slot:b.slot},cell:{...x,c:_,r:C}}})}let Ne=0,at=()=>{Ne||(Ne=t.requestAnimationFrame(()=>{Ne=0,d.state==="idle"&&ee()}))};t.addEventListener("scroll",at,!0),t.addEventListener("resize",at),o.addEventListener("pointermove",c=>h.hover(c.target,c.clientX,c.clientY),!0);let le=null,gn=c=>{let u=c.block?{block:c.block}:{};if(!c.piece)return{kind:"add",info:{kind:c.kind,own:c.own,...u}};let p=n.slots[`${c.piece.section}/${c.piece.slot}`],b=p?.pieceBlocks?.[c.piece.id];return p?{kind:"move",piece:c.piece,info:{piece:c.piece,component:p.component,kind:c.kind,own:c.own,...b?{block:b}:u}}:null};t.addEventListener("message",c=>{if(c.source!==t.parent)return;let u=It(c.data,n.gen);if(u){if(u.t==="select")G(u.ref?ue(t,oe(o,u.ref)):null,!!u.ref&&"piece"in u.ref);else if(u.t==="step")K({t:"escape"});else if(u.t==="find")r({t:"found",count:Xt(o,u.hex,u.kind)});else if(u.t==="armAdd")le=i?{kind:u.kind,own:u.own,...u.block?{block:u.block}:{},...u.piece?{piece:u.piece}:{}}:null;else if(u.t==="pointer")if(u.phase==="cancel")le=null,d.cancel();else if(d.state==="idle"&&le&&u.phase==="move"){let p=gn(le);p&&d.press(tt,u.x,u.y,p,!0)}else u.phase==="move"?d.move(tt,u.x,u.y):(le=null,d.release(tt,u.x,u.y))}}),sn(o,c=>r({t:"scroll",anchor:c})),new Promise(c=>o.readyState==="complete"?c():t.addEventListener("load",()=>c())).then(()=>Promise.race([o.fonts?.ready??Promise.resolve(),new Promise(c=>setTimeout(c,mo))])).then(()=>{if(rn(o,n.scroll),n.selected){let c=ue(t,oe(o,n.selected));c&&D(c)?G(c,!1):r({t:"select",ref:null,chain:[]})}if(n.landed){let c=n.landed;[...o.querySelectorAll("[data-mw-piece]")].filter(p=>p.getAttribute("data-mw-piece")===`${c.section}/${c.slot}/${c.id}`).some(p=>bo(t,p))||r({t:"lost",piece:c})}if(r({t:"ready"}),i)for(let c of o.querySelectorAll("[data-mw-canvas]:not([data-mw-canvas-pre])")){let u=c.getAttribute("data-mw-canvas"),p=Vt(c,u,xe);p.length&&r({t:"fit",section:u.split("/")[0],sizes:p})}})}function bo(t,e){let n=e.getBoundingClientRect();if(n.width<2||n.height<2)return!1;let o=t.getComputedStyle(e);if(o.visibility==="hidden"||Number(o.opacity)===0)return!1;let r=n.left+n.width/2,i=n.top+n.height/2;if(r<0||i<0||r>t.innerWidth||i>t.innerHeight)return!0;let s=t.document.elementFromPoint(r,i);return!!s&&(s===e||e.contains(s)||s.closest("mw-overlay")!==null)}go(window);})();\n'),m),Xa(),t.textContent=""}catch(o){console.error(o),qg("The preview didn't load. Please refresh the page and try again.")}Kg?.draw();for(let o of document.querySelectorAll("[data-page]"))o.setAttribute("aria-pressed",String(o.dataset.page===X.page));for(let o of document.querySelectorAll("[data-theme-pick]"))o.setAttribute("aria-pressed",String(!X.extra&&o.dataset.themePick===X.theme));for(let o of document.querySelectorAll("[data-viewer]"))o.setAttribute("aria-pressed",String(o.dataset.viewer===X.viewer));for(let o of document.querySelectorAll("[data-width]"))o.setAttribute("aria-pressed",String(o.dataset.width===X.width))}var Gg={desktop:1280,tablet:768,phone:375};function Xa(){let e=be("pv-fit"),t=be("pv-zoom"),o=e.parentElement,n=parseFloat(getComputedStyle(o).paddingLeft)+parseFloat(getComputedStyle(o).paddingRight),s=Math.max(200,o.clientWidth-n),r=X.width==="desktop"?Math.max(s,Gg.desktop):Gg[X.width],i=s<r,l=i&&!X.zoom?s/r:1,a=Math.round(innerHeight*(qa.matches?.42:.8));for(let c of hn.all())c.style.width=`${r}px`,c.style.height=`${Math.round(a/l)}px`,c.style.transform=l<1?`scale(${l})`:"";e.style.width=`${Math.min(s,r*l)}px`,e.style.height=`${a}px`,e.classList.toggle("pv-zoomed",i&&X.zoom),t.hidden=!i,t.setAttribute("aria-pressed",String(X.zoom)),t.textContent=X.zoom?"Fit to screen":"Zoom in"}var Zg,L3=()=>{clearTimeout(Zg),Zg=setTimeout(()=>{Jo()},180)};async function A3(){let[e,t,o,n]=await Promise.all([Pn("specs.json"),Pn("parts.json"),Pn("fonts.json"),Pn("library.json")]);mt=n,tr=e,hn=new Ua(be("pv-fit"),be("pv-frame"),m3,Vg);let s=be("pv-spec");for(let b of e)s.append(Object.assign(document.createElement("option"),{value:b.id,textContent:b.name}));e.length===1&&(s.hidden=!0,s.previousElementSibling?.removeAttribute("for"),Object.assign(be("pv-base"),{hidden:!1,textContent:e[0].name})),X.spec=e[0].id,e[0].spec.tokens.themes.defaultTheme==="dark"&&(X.theme="dark");let r=mg(be("pv-tune"),{parts:t,lib:mt,dispatch(b){Qo=null;let w=vo().dispatch(b);return w.ok&&w.notes.length&&Rt(w.notes.join(". ")+"."),w},fonts:o.groups,spec:Oo,theme:()=>{let b=Oo().tokens.themes;return b[X.theme]||(X.theme=b.light?"light":"dark"),X.theme},extra:()=>X.extra,viewExtra(b){X.extra=b,r.redraw(),Jo()},change(b,w){Qo=null,vo().look("panel",b),w?r.redraw():r.refresh(),L3()},fieldRoles:()=>bd,picked:()=>X.selected,splitParts:b=>f3(b).map(w=>Jt[w]),splitPiece:b=>{let w=Qg(b);if(!w)return;or();let k=vo().dispatch({t:"split",piece:w});k.ok||(Rt(k.reason),r.redraw())},selectPiece(b){hn.post({t:"select",ref:{piece:b}})},pick(b){if(!b){or(),hn.post({t:"select",ref:null}),r.redraw();return}let w=X.selected;if(w?.address===b){r.redraw();return}let k=w?w.parents.findIndex($=>$.address===b):-1;w&&k>=0?X.selected={address:b,name:w.parents[k].name,parents:w.parents.slice(k+1),now:{...w.now,padX:0,padY:0,radius:0,color:"",background:""},seen:w.parents[k].seen,phone:w.phone}:X.selected={address:b,name:t0(b),parents:[],now:{size:0,weight:0,spacing:0,lineHeight:0,padX:0,padY:0,radius:0,opacity:0,color:"",background:"",width:0},phone:X.width==="phone"},X.selectedRef={address:b},hn.post({t:"select",ref:{address:b}}),r.redraw()},showColor(b,w){Qo={hex:b,kind:w,pages:["index","topic","profile","forum","members"].filter(k=>k!==X.page)},Vg()},showPage(b){X.page!==b&&(X.page=b,X.scroll=null,Jo())},reset(){cd()}});Ja=()=>r.redraw(),Kg=new Ga(be("pv-add"),be("pv-drawer"),{spec:Oo,lib:()=>mt,page:()=>X.page,phone:()=>X.width==="phone"||qa.matches,stage:()=>hn,componentName:(b,w)=>b==="wrapper"?"Header and menu":e0[b.split(":")[1]??""]??Yc[w],arm:(b,w)=>er=b?{entry:b,...w?{block:w}:{}}:null}),cd=()=>{let b=Ie.spec??(tr.find(w=>w.id===X.spec)??tr[0]).spec;vo().load(b),Za()},be("pv-back").addEventListener("click",()=>cd()),addEventListener("keydown",b=>{b.key==="Escape"&&X.selected&&!b.target?.closest?.("input, textarea, wa-select, wa-dialog, .cp-panel")&&hn.post({t:"step",key:"Escape"})});let i=()=>r.redraw();Ie.member=await Og();let l=new URLSearchParams(location.search).get("skin"),a=Fg();if(Ie.member){await fd().catch(()=>{});let b=l??a?.savedId;if(b&&Ie.list.some(w=>w.id===b)){await Dg(b,i);let w=a&&a.savedId===b?ud(a.spec):null;a&&w&&(vo().load(w),be("pv-name").value=a.name,Rt("Your unsaved changes are back. Press Save changes to keep them."))}}let c=!Ie.id&&a&&!a.savedId&&tr.some(b=>b.id===a.base)?ud(a.spec):null;a&&c&&(X.spec=a.base,s.value=a.base,vo().load(c,!0),be("pv-name").value=a.name,Rt(Ie.member?"Your unsaved changes are back. Press Save to keep them.":"Your changes from last time are back.")),Ya(),be("pv-name").addEventListener("input",md),be("pv-save").addEventListener("click",()=>{Hg(!1)}),be("pv-save-new").addEventListener("click",()=>{Hg(!0)}),be("pv-saved").addEventListener("change",b=>{let w=b.target.value;w&&Dg(w,i)}),be("pv-delete").addEventListener("click",async()=>{let b=be("pv-name").value||"this skin";if(!(!Ie.id||!confirm(`Delete ${b}? This can't be undone.`))){try{await Ig(Ie.id),Ie.id="",Ie.spec=null,history.replaceState(null,"",location.pathname),await fd(),md(),Rt(`Deleted ${b}. What's on screen stays until you leave or press Undo all changes.`)}catch(w){Rt(w.message)}Ya()}}),be("pv-zoom").addEventListener("click",()=>{X.zoom=!X.zoom,Xa()}),new ResizeObserver(()=>Xa()).observe(be("pv-fit").parentElement);let d=()=>Xa();qa.addEventListener("change",d),d();let p="musewith-preview-a11y",u={};try{u=JSON.parse(localStorage.getItem(p)??"{}")??{}}catch{u={}}u.calm===void 0&&matchMedia("(prefers-reduced-motion: reduce)").matches&&(u.calm=!0);let h=be("pv-a11y-btn"),f=be("pv-a11y-menu");for(let b of f.querySelectorAll("input[data-a11y]")){let w=b.dataset.a11y;b.checked=!!u[w],document.body.classList.toggle(`pv-${w}`,b.checked),b.addEventListener("change",()=>{u[w]=b.checked,document.body.classList.toggle(`pv-${w}`,b.checked);try{localStorage.setItem(p,JSON.stringify(u))}catch{}})}let m=b=>{f.hidden=!b,h.setAttribute("aria-expanded",String(b))};h.addEventListener("click",()=>{m(f.hasAttribute("hidden")),f.hidden||f.querySelector("input")?.focus()}),f.addEventListener("keydown",b=>{b.key==="Escape"&&(m(!1),h.focus())}),addEventListener("pointerdown",b=>{!f.hidden&&!b.target.closest?.(".pv-a11y")&&m(!1)});let g="musewith-preview-tips";try{be("pv-tips").hidden=localStorage.getItem(g)==="seen"}catch{be("pv-tips").hidden=!1}be("pv-tips-ok").addEventListener("click",()=>{be("pv-tips").hidden=!0;try{localStorage.setItem(g,"seen")}catch{}});let v=b=>b?vo().undo():vo().redo();be("pv-undo").addEventListener("click",()=>v(!0)),be("pv-redo").addEventListener("click",()=>v(!1));let y=b=>{if(!(b.ctrlKey||b.metaKey))return!1;let w=b.key.toLowerCase();if(w==="z")v(!b.shiftKey);else if(w==="y")v(!1);else return!1;return!0};addEventListener("keydown",b=>{let w=b.target;w&&(w.closest("input, textarea, [contenteditable]")||w.tagName==="WA-INPUT")||y(b)&&b.preventDefault()}),Xg=y,wd(),Yg=()=>{if(r.redraw(),be("pv-tune").scrollTo({top:0}),document.body.classList.contains("pv-keys")){let b=document.querySelector(".tune-inspect h3");b&&(b.tabIndex=-1,b.focus())}},s.addEventListener("change",()=>{X.spec=s.value,X.scroll=null,r.redraw(),Jo()}),document.addEventListener("click",b=>{let w=b.target.closest(".pv-tools button, .pv-framebar button");if(w){if(w.dataset.page)X.page=w.dataset.page,X.scroll=null;else if(w.dataset.themePick)X.theme=w.dataset.themePick,X.extra=null;else if(w.dataset.viewer)X.viewer=w.dataset.viewer;else if(w.dataset.width)X.width=w.dataset.width,X.zoom=!1;else return;r.redraw(),Jo()}}),await Jo(),r.redraw()}A3().catch(e=>{console.error(e),qg("The builder didn't load. Please refresh the page and try again.")});})();
