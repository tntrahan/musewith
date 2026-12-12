"use strict";(()=>{var hn=["top","under","left","right","bottom"],Er=["header","navigation","crumbs"],Ml=/^box:c([1-9]\d?)$/;var $r=e=>Ml.test(e),Tl=e=>Er.includes(e)||$r(e),yo=e=>`box-${e.slice(4)}`,Ll=e=>`mw-c-${e.replace(":","-")}`;var ep=e=>e&&"side"in e?"side":"bar",Ms={top:"the top",under:"under the ad",left:"the left side",right:"the right side",bottom:"the bottom"},Al={header:"The header",navigation:"The menu",crumbs:"The breadcrumb"},Cr=e=>$r(e)?"Your box":Al[e],Uo=e=>e?hn.flatMap(t=>e.regions[t].filter($r)):[];function tp(e){let t=new Set(Uo(e));if(t.size>=8)return null;for(let n=1;;n++)if(!t.has(`box:c${n}`))return`box:c${n}`}function Ol(e,t){return $r(e)?[...hn]:e==="header"?["top","under","left","right"]:e==="crumbs"?["top","under"]:t==="side"?["left","right"]:["top","under","bottom"]}function Ai(e,t){let n={top:[],under:["crumbs"],left:[],right:[],bottom:[]};return e==="side"?(n.top=["header"],n[t.side==="right"?"right":"left"]=["navigation"]):n.top=t.place==="below"?["header","navigation"]:["navigation","header"],{regions:n}}function Lr(e,t){let n=[];for(let r of Er){let i=hn.filter(l=>e.regions[l].includes(r));i.length!==1?n.push(`${Al[r]} must sit in exactly one region`):Ol(r,t).includes(i[0])||n.push(`${Al[r]} can't go in ${Ms[i[0]]}`)}let o=hn.flatMap(r=>e.regions[r]);for(let r of o)Tl(r)||n.push(`There is no container "${r}"`);let s=o.filter($r);new Set(s).size!==s.length&&n.push("A box shows twice"),s.length>8&&n.push("At most 8 boxes");for(let r of hn)new Set(e.regions[r]).size!==e.regions[r].length&&n.push(`A container shows twice in ${Ms[r]}`);for(let[r,i]of Object.entries(e.sizes??{}))o.includes(r)||n.push(`Sizes for "${r}", which is not on the page`),typeof i?.width=="object"&&(i.width.px<200||i.width.px>2e3)&&n.push(`${Cr(r)}: width runs 200 to 2000 px`),i?.minHeight!==void 0&&(i.minHeight<0||i.minHeight>800)&&n.push(`${Cr(r)}: height runs 0 to 800 px`);for(let r of["left","right"]){let i=e.sideWidth?.[r];i!==void 0&&(i<140||i>480)&&n.push(`The ${r} side runs 140 to 480 px wide`)}return n}function np(e){let t=[];(e.regions.left.length||e.regions.right.length)&&t.push('.mwz-side > [class*="mw-c-"] { max-width: 100%; min-width: 0; }'),Uo(e).length&&t.push(".mw-ubox { display: flex; flex-wrap: wrap; width: 100%; align-items: center; gap: var(--spacing-sm, 8px); padding: var(--spacing-sm, 8px); box-sizing: border-box; }");for(let[n,o]of Object.entries(e.sizes??{})){let s=[];o.width==="full"?s.push("width: 100%","max-width: none"):o.width&&s.push("width: 100%",`max-width: min(100%, ${o.width.px}px)`,"box-sizing: border-box"),o.align&&s.push(`margin-left: ${o.align==="start"?"0":"auto"}`,`margin-right: ${o.align==="end"?"0":"auto"}`),o.minHeight&&s.push(`min-height: ${o.minHeight}px`),s.length&&t.push(`.${Ll(n)} { ${s.map(r=>`${r} !important`).join("; ")}; }`)}for(let n of["left","right"]){let o=e.sideWidth?.[n];o&&t.push(`@media (min-width: 601px) { .mwz-${n} { width: ${o}px; } .mw-navigation-side-${n} { --sidebar-width: ${o}px; --rail-width: ${o}px; } }`)}return t.join(`
`)}function Ar(e,t){return e.replace(/<([a-zA-Z][\w-]*)(\s[^>]*)?>/,(n,o,s="")=>/\sclass=(["'])/.test(s)?`<${o}${s.replace(/\sclass=(["'])/,(r,i)=>` class=${i}${Ll(t)} `)}>`:`<${o} class="${Ll(t)}"${s}>`)}function op(e){return Uo(e).map(t=>`
<!--mw-box:${t}--><div class="mw-ubox">{{slot:${yo(t)}}}</div><!--/mw-box-->`).join("")}var sp=/<!--mw-box:(box:c\d+)-->([\s\S]*?)<!--\/mw-box-->/g,Mi={label:"Your box",template:"wrapper",blocks:{},default:[],axis:"row"};var tt=["header","navigation","index","postRow","profile","topicList","memberList","boardStats"],rp={board:"Board name",nav:"Navigation",category:"Category headers",forum:"Forum titles",topic:"Topic titles",postname:"Names on posts",posttext:"Post text",profilename:"Profile names",membername:"Member list names"},ip={board:".mw-f-board, .mw-f-board a",nav:".mw-f-nav, .mw-f-nav a",category:".mw-f-category, .mw-f-category span",forum:".mw-f-forum, .mw-f-forum a",topic:".mw-f-topic, .mw-f-topic a",postname:".mw-f-postname, .mw-f-postname a",posttext:".postcolor",profilename:".mw-f-profilename",membername:".mw-f-membername, .mw-f-membername a"},ap={header:"Header",navigation:"Navigation and sidebar",category:"Category headers",forum:"Forums",topic:"Topics in a forum",post:"Posts",miniprofile:"Mini profiles on posts",profile:"Profiles",member:"Member list entries",stats:"Board stats"},Ti=["topLeft","topRight","bottomRight","bottomLeft"],lp={topLeft:"Top left",topRight:"Top right",bottomRight:"Bottom right",bottomLeft:"Bottom left"},cp=120,dp=["boxed","wide","full"],pp={boxed:"Boxed",wide:"Wide",full:"Full screen"},Rl={boxed:["1200px","1100px"],wide:["1600px","1500px"],full:["100%","none"]},up=["jcink","larger","largest"],hp={jcink:"Jcink's size",larger:"Larger",largest:"Largest"},mp={larger:12,largest:14},fp={post:"Pictures on posts",profile:"Profile pictures",member:"Member list pictures",small:"Small pictures (menu, last post, topic starter)"},gp={square:"Square corners",rounded:"Rounded corners",circle:"Circle",arch:"Arch (rounded top)"},bp={none:"No frame",thin:"Thin line",thick:"Thick line",double:"Double line",floating:"Floating line"},wp={border:"Strong lines",accent:"Accent",link:"Links",text:"Text"},vp={top:"Top",center:"Center",bottom:"Bottom"};var yp={both:"Icons and words",icons:"Icons only"},xp={none:"No tile",round:"Round tile",soft:"Rounded square",square:"Square tile"},_l=[14,32];var Pl=3,kp=24;function Sp(e){return/^https:\/\/[^\s"'<>()\\]+$/.test(e)||e.length<=12&&!/[<>"'&\\`]/.test(e)}var Go={newTopic:{label:"New Topic",macros:["A_POST"],size:"large"},reply:{label:"Add Reply",macros:["A_REPLY"],size:"large"},poll:{label:"New Poll",macros:["A_POLL"],size:"large"},closed:{label:"Closed",macros:["A_LOCKED_B","A_POLLONLY_B"],size:"large"},fastReply:{label:"Fast Reply",macros:["T_QREPLY"],size:"large"},topicOptions:{label:"Topic Options",macros:["T_OPTS"],size:"large"},addEvent:{label:"Add Event",macros:["CAL_NEWEVENT"],size:"large"},quote:{label:"Quote",macros:["P_QUOTE"],size:"small"},edit:{label:"Edit",macros:["P_EDIT"],size:"small"},delete:{label:"Delete",macros:["P_DELETE"],size:"small"},report:{label:"Report",macros:["P_REPORT"],size:"small"},pm:{label:"PM",macros:["P_MSG"],size:"small"},email:{label:"Email",macros:["P_EMAIL"],size:"small"},website:{label:"Website",macros:["P_WEBSITE"],size:"small"},card:{label:"Card",macros:["ADDRESS_CARD"],size:"small"}},Oi=Object.keys(Go),Il={words:"Words",emoji:"Emoji",both:"Emoji and words"},Cp=30;function Ri(e){return e.length>=1&&e.length<=12&&!/[<>"'&\\`\s]/.test(e)}var en={portrait:"Portrait",name:"Character name",alias:"Writer's alias",group:"Member group",fields:"Character facts",stats:"Post count",date:"Post date",links:"Links",about:"About",history:"History",writer:"The writer (OOC)",allposts:"All posts link",fact:"Your own fact",link:"Your own link",image:"Header image",boardname:"Board name",tagline:"Tagline",text:"Your own words",quicklinks:"Board links",search:"Search bar",toggle:"Light and dark switch",divider:"Ornament divider",shaperect:"Box shape",shapecircle:"Circle shape",shapeline:"Line",shapecustom:"Your own shape",ornline:"Ornament line",orncenter:"Ornament centerpiece",ornmark:"Ornament mark",orncorner:"Ornament corner",cattitle:"Category name",staff:"Staff team",heading:"Heading",home:"Home link",active:"Active topics link",newposts:"New posts link",members:"Member list link",statslink:"Stats link",help:"Help link",searchlink:"Search page link",account:"Account menu",settings:"Settings link",messages:"Messages link",admincp:"Admin CP link",modcp:"Mod CP link",switcher:"Account switcher",logout:"Log out link",login:"Log in link",register:"Register link",forumtitle:"Forum name",forumimage:"Forum image",namepanel:"Name panel",description:"Forum description",subforums:"Subforums",forumstats:"Topic and reply counts",lastpost:"Last post",lastavatar:"Last poster's picture",lasttopic:"Last post's topic",lastby:"Last poster's name",lastdate:"Last post's date",leader:"Dotted leader line",topictitle:"Topic title",prefix:"Prefix",newmark:"New posts mark",modbox:"Moderator checkbox",pages:"Page links",topicdesc:"Topic description",starter:"Started by",topicstats:"Reply and view counts",replies:"Reply count",views:"View count",statstitle:"Stats title",activity:"Activity box",statlinks:"Stats links",totalposts:"Total posts",totaltopics:"Total topics",totalmembers:"Total members",onlinecount:"Online now count",recordonline:"Most online record",onlinelist:"Who is online",onlinetoday:"Online today",birthdays:"Birthdays",newest:"Newest member",listlinks:"Online list links",stafflink:"Staff list link",report:"Report link",delete:"Delete button",edit:"Edit button",quote:"Quote button",quoteline:"Quote under the name",status:"Online status",pm:"Message link",filetab:"File tab (group and number)",listtitle:"Forum title",activeusers:"Who is reading",sort:"Sort options",mltitle:"Directory title",mlsearch:"Search form",pagestop:"Page links (top)",pagesbottom:"Page links (bottom)",welcome:"Welcome and picture",hits:"Visit count",subtitle:"Subforums heading",entrytab:"Entry number tab",iclabel:"In character label",ooclabel:"Out of character label",accountfacts:"Played by, joined and last active",oocnotes:"Out of character notes",linked:"Linked accounts",starteravatar:"Topic starter's picture",startername:"Topic starter's name",startdate:"Date the topic started",topiccount:"Topic count",forumposts:"Post count (forum)",viewing:"Who is viewing count",playedby:"Played by",joined:"Joined date",lastactive:"Last active",myavatar:"Your picture (menu)",myname:"Welcome with your name"},Zo={lastpost:["lastavatar","lasttopic","lastby","lastdate"],starter:["starteravatar","startername","startdate"],forumstats:["topiccount","forumposts","viewing"],accountfacts:["playedby","joined","lastactive"],welcome:["myavatar","myname"],activity:["totalposts","totaltopics","totalmembers","newest"]},Mr={shaperect:"sh-rect",shapecircle:"sh-circle",shapeline:"sh-line",shapecustom:"sh-custom"},Xo={ornline:"orn-line",orncenter:"orn-center",ornmark:"orn-mark",orncorner:"orn-corner"},xo=["botanical","celestial","deco","minimal"],_i={botanical:"Botanical",celestial:"Celestial",deco:"Art Deco",minimal:"Minimal line"},Pi=999999,Ep={divider:"hd-divider"},xn=["fact","link","text"],$p={pill:"Pill",box:"Box",line:"Plain line"},Lp={pill:"Pill",button:"Button",text:"Plain text link"},Y0=40,Ap=999;function Ts(e){return e.length<=300&&/^(https:\/\/|\/|index\.php|\?)/.test(e)&&!/["'<>\s\\`]/.test(e)}var Ii=400;function Os(e){return e.trim().length>0&&e.length<=Ii&&!/[<>]/.test(e)}function kn(e){return e.trim().length>0&&e.length<=Y0&&!/[<>]/.test(e)}var Bt=24,Mp=5;var Tp=["blur","field","image","color","gradient","group"],Op={post:"Behind the portrait on posts",profile:"Behind the portrait on profiles",header:"Behind the header"},Rp={blur:"The portrait again, blurred",field:"A picture from each character's profile",image:"One picture for everyone",color:"A color",gradient:"A gradient",group:"The member's group color"},_p={post:{section:"postRow",parts:["postRow.icon","postRow.jcink","postRow.side","postRow.top"]},profile:{section:"profile",parts:["profile.application","profile.cover","profile.jcink","profile.single","profile.split","profile.tabbed"]},header:{section:"header",parts:["header.arch","header.custom","header.foundation","header.jcink","header.hero","header.overlay","header.slim","header.split","header.tiny","header.words"]}},Pp=["image","color","gradient"],oo=24,mn=10,Ip=99,Xe=400,zl=8,Rs=64,J0=["navigation.foundation","navigation.jcink","navigation.none","navigation.centered","navigation.tworows","navigation.ribbons","navigation.dropdown","navigation.tabbed","navigation.sidebar","navigation.rail"],zi=(e,t)=>e==="header"||e==="navigation"&&J0.includes(t),Ni={post:"Post text and signature",miniprofile:"Mini profile",boardmenu:"Board menu",moremenu:"More menu",tabs:"Tabs",closebutton:"Close button",guestbuttons:"Guest buttons",switchspot:"Account switcher",statsspot:"Stats"},Dt=48,ko=zl,Tr=Xe,_s=60,Or=1280;var Q0=280,zp=e=>e===Dt?Or:Q0,Np=-1,Fp=6,Fi=400,Sn=["start","center","end"];var Nl=/^[\w.-]+(~\d{1,2})?(\/[\w-]+)?@\d+(\.\d+)*$/;var fn={text:{label:"Text",css:"var(--color-text)"},textMuted:{label:"Quiet text",css:"var(--color-text-light)"},accent:{label:"Accent",css:"var(--color-primary)"},onAccent:{label:"Text on accent",css:"var(--color-on-primary)"},link:{label:"Links",css:"var(--color-link)"},background:{label:"Page background",css:"var(--color-bg)"},surface:{label:"Panels",css:"var(--color-white)"},surfaceAlt:{label:"Boxes",css:"var(--color-accent)"},card:{label:"Cards",css:"var(--color-card-bg)"},border:{label:"Borders",css:"var(--color-border)"},borderStrong:{label:"Strong lines",css:"var(--color-border-dark)"},transparent:{label:"See-through",css:"transparent"}},Bp={none:"As written",upper:"CAPITALS",lower:"lower case",title:"Each Word Capped",small:"Small capitals"},Dp={left:"Left",center:"Center",right:"Right",justify:"Both edges"},Fl={solid:"Solid",dashed:"Dashed",dotted:"Dotted",double:"Double",groove:"Grooved",ridge:"Ridged",inset:"Pressed in",outset:"Raised",none:"No border"},Hp={soft:"Soft",glow:"Glow",offset:"Offset in the accent color",lift:"Lifted"},jp=4,Vp={wave:"Waves",scallop:"Scallops",zigzag:"Zigzag",torn:"Torn paper",steps:"Notches",drip:"Drips"},Wp={bottom:"Bottom",top:"Top",both:"Top and bottom"},Bl=[4,48],Up={dots:"Dots",lines:"Fine lines",stripes:"Wide stripes",grid:"Grid",crosshatch:"Crosshatch",grain:"Paper grain"};var Rr=[12,120],Gp={square:"Square",portrait:"Tall (3 by 4)",tall:"Taller (2 by 3)",landscape:"Wide (4 by 3)",wide:"Wider (16 by 9)",banner:"Banner (3 by 1)",circle:"Circle",free:"Its own shape"},so=[24,1200],Zp={top:"Top",center:"Middle",bottom:"Bottom",left:"Left",right:"Right"},Dl=80,Xp=20,Kp=4,qp=3,Yp=80,_r=2e3,Jp={cover:"Fill the box",contain:"Show it whole",auto:"Its own size"},Qp={none:"Once",both:"Tiled",x:"Across",y:"Down"},eu={blur:{label:"Blur",min:0,max:20,unit:"px"},backdropBlur:{label:"Blur behind it",min:0,max:30,unit:"px"},rotate:{label:"Tilt",min:-180,max:180,unit:"\xB0"},brightness:{label:"Brightness",min:50,max:150,unit:"%"},contrast:{label:"Contrast",min:50,max:150,unit:"%"},saturate:{label:"Color strength",min:0,max:200,unit:"%"},grayscale:{label:"Gray",min:0,max:100,unit:"%"},sepia:{label:"Sepia",min:0,max:100,unit:"%"}},Hl=15;function jl(e){return e.length<=500&&/^https:\/\/[^\s]+$/.test(e)&&!/["'<>\\`()]/.test(e)}var Vl=200;var Ko={cols:12,gapX:8,gapY:6,place:{}};function Di(e){return e.fine?{gapY:0,rowMin:zl,fine:!0}:{gapY:e.gapY,rowMin:e.rowMin}}var Bi=(e,t,n,o)=>{let s=Math.round(Number(e));return Number.isFinite(s)?Math.max(t,Math.min(n,s)):o},tu=e=>Sn.includes(e)?e:void 0;function Hi(e,t){if(!e)return null;let n=Bi(e.c,1,t,0);if(!n)return null;let o={c:n,w:Bi(e.w,1,t-n+1,1),r:Bi(e.r,1,Xe,1),h:Bi(e.h,1,Xe,1)},s=tu(e.x),r=tu(e.y);return s&&(o.x=s),r&&(o.y=r),o}var qo=(e,t)=>e.c<t.c+t.w&&t.c<e.c+e.w&&e.r<t.r+t.h&&t.r<e.r+e.h,Pr=e=>e.reduce((t,n)=>Math.max(t,n.r+n.h-1),0);function Yo(e){if(!e)return{attrs:"",style:""};let t=e.order!==void 0&&Number.isInteger(e.order)?Math.max(0,Math.min(99,e.order)):void 0;return{attrs:`${e.hide?'data-mw-phone="hide"':""}${t!==void 0?`${e.hide?" ":""}data-mw-po`:""}`,style:t!==void 0?`--mw-po:${t}`:""}}var ou=`/* Phone rules: pieces hidden on phones, and the phone order. */
@media (max-width: 600px), (max-device-width: 600px) {
  [data-mw-phone~="hide"] {
    display: none !important;
  }

  [data-mw-po] {
    order: var(--mw-po);
  }
}
`;function su(e){return Object.values(e.layout?.boxes??{}).some(t=>t.pieces.some(n=>n.phone&&!n.hidden))}var nu=(e,t,n)=>e&&t?`${e}${n}${t}`:e||t;function ji(e){let t=Yo(e.phone);if(!e.cell)return t;let n=n1(e.cell,e.layer);return{attrs:nu(n.attrs,t.attrs," "),style:nu(n.style,t.style,";")}}function Vi(e,t,n=!1){let o=`--mw-cols:${e.cols};--mw-rows:${e.rows};--mw-gx:${e.gapX}px;--mw-gy:${e.gapY}px;--mw-rmin:${e.rowMin}px${t1(e)}`;return`<div class="mw-grid${e.fill?" mw-grid-fill":""}${n?" mw-grid-plain":""}"${t?` data-mw-grid="${t}"`:""} style="${o}">`}var e1=40;function t1(e){if(e.fill||e.fine)return"";let t=Pr(e.cells),n=new Set;for(let r of e.cells)for(let i=r.r;i<r.r+r.h;i++)n.add(i);let o=[],s=!1;for(let r=1;r<=t;r++)n.has(r)?o.push("minmax(var(--mw-rmin, 0px), auto)"):(o.push(`${Math.max(e1,e.rowMin)}px`),s=!0);return s?`;--mw-trows:${o.join(" ")}`:""}function n1(e,t=0){return{attrs:`data-mw-cell${e.x?` data-mw-x="${e.x}"`:""}${e.y?` data-mw-y="${e.y}"`:""}`,style:`--mw-c:${e.c};--mw-w:${e.w};--mw-r:${e.r};--mw-h:${e.h}${t?`;z-index:${Math.round(t)}`:""}`}}function Wl(e,t,n=12){let o={};if(t==="column")e.forEach((r,i)=>o[r]={c:1,w:n,r:i+1,h:1});else for(let r=0,i=1;r<e.length;r+=n,i++){let l=e.slice(r,r+n),a=Math.floor(n/l.length),c=1;l.forEach((p,d)=>{let u=d===l.length-1?n-c+1:a;o[p]={c,w:u,r:i,h:1},c+=u})}let s=Object.values(o).reduce((r,i)=>Math.max(r,i.r+i.h-1),1);return{cols:n,rows:s,cells:o}}function Wi(e,t,n,o=[]){let s=e[t];return s?s.fits.includes(n):o.includes(n)}var ht="main",ru=e=>`${e}/${ht}`;var Ps=e=>!!e&&/^(?:main|top|c[123]|bottom|mini)$/.test(e);var Ul=(e,t)=>!t||!e.who||e.who===t,ro=(e,t)=>!e.who||!t.who||e.who===t.who,st=e=>e.cols??Dt,Jo={myavatar:{w:2,ratio:1}},Gl=["plate","namepanel","blocks","head","foot","id"],o1=e=>typeof e.entry=="string"?e.entry:e.entry.kind,ke=e=>Gl.includes(o1(e));var iu=["boardname","tagline","text","link","fact","quicklinks","staff","myname"],jt=e=>e.layer??(ke(e)?Np:0);function Et(e,t=Dt){let n=Math.max(1,Math.min(t,Math.round(e.w))),o=Math.max(1,Math.min(Tr,Math.round(e.h))),s=Math.max(0,Math.min(t-n,Math.round(e.x))),r=Math.max(0,Math.min(Tr-o,Math.round(e.y)));return{x:s,y:r,w:n,h:o}}var au=(e,t)=>e.x<t.x+t.w&&t.x<e.x+e.w,Zl=(e,t)=>e.x>=t.x&&e.y>=t.y&&e.x+e.w<=t.x+t.w&&e.y+e.h<=t.y+t.h,Ht=e=>e.y+e.h;function So(e,t){let n=e.pieces.find(o=>o.id===t);return!n||!ke(n)?[]:e.pieces.filter(o=>o.id!==t&&!o.hidden&&Zl(o.frame,n.frame)).map(o=>o.id)}function Xl(e,t,n){let o=e.find(p=>p.id===t);if(!o)return e;let s=Ht(o.frame)-Ht(n);if(s<=0)return e;let r=e.map(p=>({...p,frame:{...p.frame}})),i=new Map(e.map(p=>[p.id,p.frame])),l=new Set([t]),a=[{...n,x:o.frame.x,w:o.frame.w}],c=p=>{l.add(p.id),a.push(i.get(p.id)),p.frame.y+=s};for(;a.length;){let p=a.shift();for(let d of r){if(l.has(d.id)||d.hidden||!ro(d,o))continue;let u=i.get(d.id);if(!(u.y<Ht(p)||!au(u,p))&&(c(d),ke(d)))for(let h of So({pieces:e},d.id)){let f=r.find(m=>m.id===h);l.has(h)||c(f)}}}return r}function lu(e,t){let n=e.map(i=>({...i,frame:{...i.frame}})),o=new Set(n.filter(ke).flatMap(i=>[i.id,...So({pieces:n},i.id)])),s=(i,l)=>n.some(a=>a!==l&&!a.hidden&&ro(a,l)&&a.frame.x<i.x+i.w&&i.x<a.frame.x+a.frame.w&&a.frame.y<i.y+i.h&&i.y<a.frame.y+a.frame.h),r=n.filter(i=>!i.hidden&&!o.has(i.id)&&ro(i,t)&&i.frame.y>=Ht(t.frame)&&au(i.frame,t.frame)).sort((i,l)=>i.frame.y-l.frame.y||i.frame.x-l.frame.x);for(let i of r){let l=0;for(let a=1;a<=t.frame.h&&i.frame.y-a>=0&&!s({...i.frame,y:i.frame.y-a},i);a++)l=a;i.frame.y-=l}return n}function cu(e){return e.map((t,n)=>({p:t,i:n})).sort((t,n)=>jt(t.p)-jt(n.p)||Number(ke(n.p))-Number(ke(t.p))||t.i-n.i).map(t=>t.p)}function In(e){let t=e.pieces.filter(a=>!a.hidden),n=(a,c)=>a.frame.y-c.frame.y||a.frame.x-c.frame.x,o=new Map,s=t.filter(ke).sort((a,c)=>c.frame.w*c.frame.h-a.frame.w*a.frame.h);for(let a of s)for(let c of So(e,a.id))o.set(c,a.id);let r=[],i=a=>{r.push(a.id);for(let c of t.filter(p=>o.get(p.id)===a.id).sort(n))i(c)};for(let a of t.filter(c=>!o.has(c.id)).sort(n))i(a);let l=new Map(t.map(a=>[a.id,a.phone?.order]));return[...l.values()].some(a=>a!==void 0)?r.map((a,c)=>({id:a,k:l.get(a)??c,i:c})).sort((a,c)=>a.k-c.k||a.i-c.i).map(a=>a.id):r}function Ir(e,t){let n=Math.max(0,...e.pieces.filter(o=>!o.hidden&&Ul(o,t)).map(o=>Ht(o.frame)));return Math.max(n,e.height??0)}function zr(e,t){return ke(e)?Math.max(-mn,Math.min(-1,t)):Math.max(0,Math.min(mn,t))}var Is=Dt;var rn=["c1","c2","c3"],Vt=["top","c1","c2","c3","bottom","mini"],Nn={top:"Top bar",c1:"First column",c2:"Second column",c3:"Third column",bottom:"Bottom bar",mini:"Mini profile"},du=12,Fn=(e,t)=>t==="mini"?"mini_profile":e,Co=(e,t)=>e==="mini"==(t==="mini"),zn=8,Kl={postRow:"post_row",profile:"profile",index:"forum_row",topicList:"topic_row",memberList:"memberlist_row",boardStats:"board_stats"},s1=["postRow.foundation","postRow.side","postRow.top","postRow.editorial","postRow.dossier","postRow.icon","profile.single","profile.split","profile.cover","profile.dossier","profile.foundation","profile.tabbed","profile.application","index.foundation","index.cards","index.contents","index.feature","index.grid","index.rows","topicList.cards","topicList.compact","topicList.foundation","topicList.timeline","memberList.foundation","memberList.playbill","memberList.portraits","boardStats.gazette","boardStats.medallions","boardStats.strip","boardStats.widget","boardStats.foundation"],zs=e=>s1.includes(e),pu=e=>Vt.includes(e),uu=(e,t)=>`${e}/${t}`,r1=["post","miniprofile","fields","about","history","writer","oocnotes","accountfacts","description","subforums","onlinelist","onlinetoday","birthdays"],i1=e=>typeof e.entry=="string"?e.entry:e.entry.kind,Bn=e=>r1.includes(i1(e));function Dn(e,t){return Vt.filter(n=>!!e?.[uu(t,n)])}function Ui(e,t){return rn.flatMap(n=>{let o=e?.[uu(t,n)];return o?[st(o)]:[]})}function ql(e,t,n){if(t<0||t>=e.length-1)return e;let o=e[t],s=e[t+1],r=Math.max(zn-o,Math.min(s-zn,Math.round(n))),i=[...e];return i[t]=o+r,i[t+1]=s-r,i}function hu(e,t){return{...e,cols:t,pieces:e.pieces.map(n=>({...n,frame:Et(n.frame,t)}))}}var a1=e=>[e.y,Ht(e)-1];function Yl(e,t,n,o=!1){let s={...n},r=!1,i=e.pieces.find(l=>l.id===t);for(let l=0;l<20;l++){let a=e.pieces.find(c=>{if(c.id===t||c.hidden||!Bn(c)||i&&!ro(i,c))return!1;let p=s.x<c.frame.x+c.frame.w&&c.frame.x<s.x+s.w,[d,u]=a1(c.frame);return s.y<=u&&d<Ht(s)&&(p||o)});if(!a)break;s={...s,y:Ht(a.frame)},r=!0}return{frame:s,moved:r}}function mu(e,t,n){let o=new Set(e.pieces.filter(l=>!l.hidden&&Bn(l)).map(l=>Ht(l.frame)));if(!o.size)return;let s=[],r=0,i=()=>{r&&s.push(r===1?`${n}px`:`repeat(${r}, ${n}px)`),r=0};for(let l=1;l<=t;l++)o.has(l)?(i(),s.push(`minmax(${n}px, auto)`)):r++;return i(),s.join(" ")}var Gi=/^[a-z][a-z0-9-]{0,31}$/,Fs=/^c\d+$/,l1=19,Cn=/^([a-z][a-z0-9-]{0,31})~([2-9]|1[0-9])$/,c1=e=>Cn.exec(e)?.[1]??e,Zi=/^[\w.-]+(?:\/[\w-]+)?(?:~\d{1,2})?@\d{1,3}(?:\.\d{1,3}){0,15}$/,$e=e=>e.startsWith("el:")&&Zi.test(e.slice(3)),Qo="el",Wt=(e,t)=>`slot:${e}/${t}`;var Hn=e=>e.pieces.filter(t=>!t.hidden),En=e=>e.pieces.filter(t=>t.hidden),d1=e=>e.pieces.some(t=>t.hidden)?{...e,pieces:Hn(e)}:e,dt=e=>typeof e=="string"?e:e.kind,Ge=e=>typeof e=="string",p1=e=>xn.includes(e),gn=(e,t)=>t.block??e.blocks[dt(t.entry)];function Fr(e,t,n){let o=dt(n.entry),s=gn(t,n);if(!s)return`does not take "${o}"`;if(!e.scope)return t.kinds.includes(o)&&!n.block?null:`does not take "${o}"`;let r=e.scope[s];return r?r.kind!==o?`block "${s}" is not a ${o}`:Wi(e.scope,s,t.template)?null:`"${o}" cannot go in ${t.template}`:`has no block "${s}"`}function jn(e,t){return t==="wrapper"&&(e==="header"||e==="navigation")?"wrapper":`${e}:${t}`}var Eo=(e,t)=>e.r-t.r||e.c-t.c,u1=e=>e.reduce((t,n)=>Math.max(t,n.r+n.h-1),0);function Ns(e){let t={cols:e.cols,gapX:e.gapX??12,gapY:e.gapY??8,rowMin:e.rowMin??0};return e.rows&&(t.rows=e.rows),t}function Xi(e,t,n,o=s=>s.cell){let s=[],r=[];e.forEach((i,l)=>{let a=o(i,l),c=Hi(a!==void 0?a:n[dt(i.entry)],t);c&&!s.some(p=>qo(p.cell,c))?s.push({...i,cell:c}):r.push(i)});for(let i of r){let l=u1(s.map(a=>a.cell))+1;l>Xe||s.push({...i,cell:{c:1,w:t,r:l,h:1}})}return s.sort((i,l)=>Eo(i.cell,l.cell))}function Br(e,t){let n=Hn(e).map(({cell:d,layer:u,...h})=>h),o=En(e).map(({cell:d,layer:u,...h})=>h);if(t.grid)return{pieces:[...Xi(n,t.grid.cols,t.grid.place,()=>{}),...o],grid:Ns(t.grid)};let s=t.layout??Wl(t.default,t.axis),r=n.filter(d=>Ge(d.entry)).map(d=>d.id),i=t.default.filter(d=>r.includes(d)),a=r.every((d,u)=>d===i[u]&&s.cells[d])?s:Wl(n.map(d=>d.id),t.axis,s.cols),c=n.reduce((d,u)=>a.cells[u.id]?Math.max(d,a.cells[u.id].r+a.cells[u.id].h-1):d,0),p=n.map(d=>({...d,cell:{...a.cells[d.id]??{c:1,w:s.cols,r:++c,h:1}}}));return p.sort((d,u)=>Eo(d.cell,u.cell)),{pieces:[...p,...o],grid:{...Ns(Ko),cols:s.cols}}}function Vn(e){let t=e.default.map(n=>({id:n,entry:n}));return e.grid?{pieces:Xi(t,e.grid.cols,e.grid.place,()=>{}),grid:Ns(e.grid)}:{pieces:t}}function an(e,t,n,o){let s=e.parts[t];return(s&&e.layout?.boxes[Wt(s.part,o)])??Vn(n)}function h1(e,t){let n=e.parts[t],o={};if(!n)return o;let s=`slot:${n.part}/`;for(let[r,i]of Object.entries(e.layout?.boxes??{}))r.startsWith(s)&&(o[r.slice(s.length)]=i);return o}function Bs(e,t){let n=e.parts[t],o=Object.fromEntries(Object.entries(h1(e,t)).map(([a,c])=>[a,d1(c)])),s=e.layout?.canvases?.[`${n.part}/main`],r=Object.keys(o).length?{...n,slots:o}:n,i=Object.fromEntries(Vt.flatMap(a=>{let c=e.layout?.canvases?.[`${n.part}/${a}`];return c?[[a,c]]:[]})),l=Object.keys(i).length?{...r,zones:i}:r;return s?{...l,canvas:s}:l}function Nr(e,t,n){if(n){e.layout??={boxes:{}},e.layout.boxes[t]=n;return}e.layout&&(delete e.layout.boxes[t],Ki(e.layout)&&delete e.layout)}var Ki=e=>!Object.keys(e.boxes).length&&!e.page&&!Object.keys(e.canvases??{}).length;function qi(e){let t=new Set(Object.values(e.parts).map(s=>s?.part)),n=s=>{let r=/^([\w-]+\.[\w-]+)\//.exec(s)?.[1];return!!r&&!t.has(r)};for(let s of Object.keys(e.layout?.boxes??{})){let r=/^slot:([^/]+)\//.exec(s);if(r&&!t.has(r[1])||s.startsWith("el:")&&n(s.slice(3))){Nr(e,s,null);continue}let i=e.layout.boxes[s];i.pieces.some(l=>$e(l.id)&&n(l.id.slice(3)))&&Nr(e,s,{...i,pieces:i.pieces.filter(l=>!($e(l.id)&&n(l.id.slice(3))))})}let o=e.layout?.canvases;if(o){for(let s of Object.keys(o))t.has(s.slice(0,s.lastIndexOf("/")))||delete o[s];Object.keys(o).length||delete e.layout.canvases,Ki(e.layout)&&delete e.layout}}function bn(e,t){let n=Uo(e.layout?.page),o=e.parts.header?.part,s=o?t.parts[o]:void 0;if(!n.length||!o||!s||n.every(i=>s.slots[yo(i)]))return t;let r={...s.slots};for(let i of n)r[yo(i)]={...Mi,kinds:[],blocks:{},default:[]};return{...t,parts:{...t.parts,[o]:{...s,slots:r}}}}function Ut(e,t){let n=bn(e,t),o=new Map;for(let s of tt){let r=e.parts[s],i=r&&n.parts[r.part];if(!(!r||!i))for(let[l,a]of Object.entries(i.slots)){let c=jn(s,a.template),p=o.get(c)??[];p.push({section:s,slot:l,def:a,arrangement:an(e,s,a,l)}),o.set(c,p)}}return o}function m1(e){let t=new Map;for(let n of e)for(let o of n.def.default)t.set(o,(t.get(o)??0)+1);return t}function Yi(e){let t=0;for(let n of e){let o=/^c(\d+)$/.exec(n.id);o&&(t=Math.max(t,Number(o[1])))}return`c${t+1}`}function Ji(e,t){let n=new Set(e.map(o=>o.id));if(!n.has(t))return t;for(let o=2;o<=l1;o++)if(!n.has(`${t}~${o}`))return`${t}~${o}`;return null}var Ds=e=>e.flatMap(t=>t.arrangement.pieces),f1=e=>e==="post_row"||e==="mini_profile"?["post_row","mini_profile"]:[e],Qi=(e,t)=>e.elements?.[t.replace(/~\d{1,2}@/,"@")];function g1(e,t,n){let o=n.split("@")[0],s=o.replace(/~\d{1,2}$/,""),r=/~(\d{1,2})$/.exec(o)?.[1];for(let[,i]of Ut(e,t))for(let{def:l,arrangement:a}of i)for(let c of a.pieces)if(gn(l,c)===s&&(r?c.id.endsWith(`~${r}`):!Cn.test(c.id)))return l.template;return null}function Dr(e,t,n,o,s,r){let i=Qi(t,n);if(!i)return`has no element ${n}`;if(!i.movable)return"stays where it is";if(!i.fits.includes(r.template))return`cannot go in ${r.template}`;let l=i.home??g1(e,t,n);return l&&!f1(l).includes(r.template)?`stays in ${l}`:i.inner?.includes(`${o}/${s}`)||i.home===null&&i.inner?.includes(s)?"cannot move inside itself":i.stay&&!i.stay.includes(`${o}/${s}`)?"is read by a script where it is":null}function Hr(e,t){for(let[n,o]of Object.entries(e.layout?.boxes??{})){let s=o.pieces.find(r=>r.id===`el:${t}`);if(s)return{key:n,piece:s}}return null}function ea(e,t,n){let o=bn(e,t),s=[],r=new Map;for(let a of tt){let c=e.parts[a];if(!c)continue;let p=o.parts[c.part];if(!p){s.push(`${a}: unknown part ${c.part}`);continue}p.section!==a&&s.push(`${a}: ${c.part} is a ${p.section} part`),r.set(c.part,a)}for(let a of Object.keys(e.layout?.boxes??{})){if(a.startsWith("el:")){$e(a)||s.push(`unknown box "${a}"`);continue}let c=/^slot:([^/]+)\/([\w-]+)$/.exec(a);c?r.has(c[1])?o.parts[c[1]]?.slots[c[2]]||s.push(`${c[1]} has no slot "${c[2]}"`):s.push(`box "${a}": ${c[1]} is not picked`):s.push(`unknown box "${a}"`)}for(let[a,c]of Ut(e,o)){if(n&&!n.has(a))continue;let{kept:p}=Jl(e,c);s.push(...b1(a,p,o,c))}let i=new Set;for(let[a,c]of Object.entries(e.layout?.boxes??{})){let p=/^slot:([^/]+)\/([\w-]+)$/.exec(a);for(let d of c.pieces){if(!$e(d.id))continue;i.has(d.id)&&s.push(`"${d.id}" sits in two boxes`),i.add(d.id);let u=p?o.parts[p[1]]?.slots[p[2]]:void 0;if(p&&u&&o.elements){let h=Dr(e,o,d.id.slice(3),p[1],p[2],u);h&&s.push(`${a}: ${d.id} ${h}`)}!p&&!d.hidden&&s.push(`${a}: elements only rest hidden here`)}}for(let[a,c]of Object.entries(e.layout?.canvases??{}))for(let p of c.pieces)$e(p.id)&&(i.has(p.id)&&s.push(`"${p.id}" sits in two boxes`),i.add(p.id),o.elements&&!o.elements[p.id.slice(3).replace(/~\d{1,2}@/,"@")]&&s.push(`canvas ${a}: ${p.id} is no element`));let l=e.layout?.page;return l&&s.push(...Lr(l,es(e,o))),s}function es(e,t){let n=e.parts.navigation;return n&&t.parts[n.part]?.options?.includes("side")?"side":"bar"}function fu(e,t){let n=e.layout?.page;if(!n||!Lr(n,es(e,t)).length)return;let o=e.parts.navigation?.modifiers??{};n.regions=Ai(es(e,t),{place:o.place,side:o.side}).regions}function Jl(e,t){let n=l=>e.layout?.canvases?.[`${e.parts[l]?.part}/main`],o=l=>Vt.flatMap(a=>e.layout?.canvases?.[`${e.parts[l]?.part}/${a}`]??[]),s=l=>!!Kl[l.section]&&Vt.some(a=>!!e.layout?.canvases?.[`${e.parts[l.section]?.part}/${a}`]&&Fn(Kl[l.section],a)===l.def.template),r=l=>s(l)||!!n(l.section)&&l.def.template==="wrapper"&&!/^box-/.test(l.slot)&&!l.def.page&&!l.def.list,i=[...new Set(t.filter(r).map(l=>l.section))];return{kept:t.filter(l=>!r(l)),drawn:i.flatMap(l=>[...n(l)?.pieces??[],...o(l).flatMap(a=>a.pieces)].map(a=>a.id))}}function b1(e,t,n,o=t){let s=[],r=m1(o),i=new Map,l=new Set;for(let{section:a,slot:c,def:p,arrangement:d}of t){let u=`${a}/${c}`,h=d.pieces;h.length>Bt&&s.push(`${u}: more than ${Bt} pieces`);let f=new Set;for(let m of h){let g=dt(m.entry);if($e(m.id)||g===Qo){(!$e(m.id)||g!==Qo)&&s.push(`${u}: element piece "${m.id}" is malformed`),f.has(m.id)&&s.push(`${u}: id "${m.id}" is used twice`),f.add(m.id);continue}let w=Fr(n,p,m);w&&s.push(`${u}: ${w}`),m.block&&m.block===p.blocks[g]&&s.push(`${u}: "${m.id}" names the block it has anyway`),Ge(m.entry)?(p1(g)&&s.push(`${u}: "${g}" needs its settings`),(c1(m.id)!==g||!(Gi.test(m.id)||Cn.test(m.id)))&&s.push(`${u}: piece "${g}" has id "${m.id}"`),m.id!==g&&n.scope?.[gn(p,m)??""]?.copyable===!1&&s.push(`${u}: "${g}" cannot be copied`),i.set(m.id,(i.get(m.id)??0)+1)):(Fs.test(m.id)||s.push(`${u}: buyer-made piece has id "${m.id}"`),l.has(m.id)&&s.push(`${e}: id "${m.id}" is used twice`),l.add(m.id),m.settings&&s.push(`${u}: "${m.id}" takes no settings`)),f.has(m.id)&&s.push(`${u}: id "${m.id}" is used twice`),f.add(m.id)}for(let m of d.pieces){let g=m.phone;g&&(!g.hide&&g.order===void 0&&s.push(`${u}: "${m.id}" has an empty phone rule`),g.order!==void 0&&!(Number.isInteger(g.order)&&g.order>=0&&g.order<=Ip)&&s.push(`${u}: "${m.id}" has phone order ${g.order}`))}if(d.grid){let m=d.grid;m.cols>=1&&m.cols<=oo||s.push(`${u}: ${m.cols} columns`),m.rows!==void 0&&!(m.rows>=1&&m.rows<=Xe)&&s.push(`${u}: ${m.rows} rows`),m.gapX>=0&&m.gapX<=Rs&&m.gapY>=0&&m.gapY<=Rs||s.push(`${u}: gaps out of range`),m.rowMin>=0&&m.rowMin<=Fi||s.push(`${u}: row height out of range`),d.lined&&s.push(`${u}: a grid cannot be lined up`);let g=Hn(d);g.forEach((y,b)=>{let v=y.cell;if(!v)return s.push(`${u}: "${y.id}" has no cell`);(v.c<1||v.w<1||v.c+v.w-1>m.cols||v.r<1||v.h<1||v.r+v.h-1>Xe)&&s.push(`${u}: "${y.id}" sits outside the grid`);let x=g[b-1]?.cell;x&&Eo(x,v)>0&&s.push(`${u}: pieces are not in reading order`)});for(let y of En(d)){let b=y.cell;b&&(b.c<1||b.w<1||b.c+b.w-1>m.cols||b.r<1||b.h<1||b.r+b.h-1>Xe)&&s.push(`${u}: "${y.id}" sits outside the grid`)}for(let y of d.pieces)y.layer!==void 0&&!(Number.isInteger(y.layer)&&Math.abs(y.layer)<=mn)&&s.push(`${u}: "${y.id}" has layer ${y.layer}`);let w=d.pieces.findIndex(y=>y.hidden);w>=0&&d.pieces.slice(w).some(y=>!y.hidden)&&s.push(`${u}: hidden pieces come last`)}else{for(let m of d.pieces)m.cell&&s.push(`${u}: "${m.id}" has a cell in a flow spot`);for(let m of d.pieces)m.layer!==void 0&&s.push(`${u}: "${m.id}" has a layer in a flow spot`)}}for(let[a,c]of i)c>Math.max(1,r.get(a)??0)&&s.push(`${e}: "${a}" shows ${c} times`);return s}var $o=class extends Error{},gu=(e,t)=>es(e,t);function ta(e,t){if(e.layout?.page)return e.layout.page;let n=e.parts.navigation?.modifiers??{};return Ai(gu(e,t),{place:n.place,side:n.side})}var w1=(e,t)=>JSON.stringify(e)===JSON.stringify(t);function v1(e,t,n){n.sizes&&!Object.keys(n.sizes).length&&delete n.sizes,n.sideWidth&&!Object.keys(n.sideWidth).length&&delete n.sideWidth;let{page:o,...s}=e.layout??{boxes:{}},r={...e,layout:s};if(!n.sizes&&!n.sideWidth&&w1(n.regions,ta(r,t).regions)){e.layout&&(delete e.layout.page,Object.keys(e.layout.boxes).length||delete e.layout);return}e.layout??={boxes:{}},e.layout.page=n}function bu(e,t,n,o){let s=gu(e,n),r=structuredClone(ta(e,n));switch(t.t){case"region":{if(!Ol(t.container,s).includes(t.region))throw new $o(`${Cr(t.container)} can't go in ${Ms[t.region]}`);for(let a of hn)r.regions[a]=r.regions[a].filter(c=>c!==t.container);let l=r.regions[t.region];if(l.splice(Math.max(0,Math.min(t.index,l.length)),0,t.container),t.container==="navigation"&&s==="side"){let a=e.parts.navigation;a.modifiers={...a.modifiers,side:t.region}}o.push(`${Cr(t.container)} moved to ${Ms[t.region]}`);break}case"size":{let l={...r.sizes??{}};t.size&&Object.keys(t.size).length?l[t.container]=t.size:delete l[t.container],r.sizes=l;break}case"addBox":{let l=tp(r);if(!l)throw new $o("A page holds 8 boxes at most");let a=r.regions[t.region];a.splice(Math.max(0,Math.min(t.index,a.length)),0,l),o.push(`A new box in ${Ms[t.region]}`);break}case"removeBox":{if(!hn.some(p=>r.regions[p].includes(t.container)))throw new $o("That box is not on the page");let l=e.parts.header?.part,a=l?Wt(l,yo(t.container)):"",c=e.layout?.boxes[a];if(c&&Hn(c).length)throw new $o("Move its pieces out first");for(let p of hn)r.regions[p]=r.regions[p].filter(d=>d!==t.container);r.sizes&&delete r.sizes[t.container],c&&delete e.layout.boxes[a];break}case"sideWidth":{let l={...r.sideWidth??{}};t.px===null?delete l[t.side]:l[t.side]=Math.round(t.px),r.sideWidth=l;break}}let i=Lr(r,s);if(i.length)throw new $o(i[0]);v1(e,n,r)}var wu=e=>e instanceof $o;function na(e){let t=/^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(e);if(!t)throw new Error(`Not a 6-digit hex color: ${e}`);return{r:parseInt(t[1],16),g:parseInt(t[2],16),b:parseInt(t[3],16)}}function Hs(e){let t=e/255;return t<=.04045?t/12.92:Math.pow((t+.055)/1.055,2.4)}function Ql(e){let{r:t,g:n,b:o}=na(e);return .2126*Hs(t)+.7152*Hs(n)+.0722*Hs(o)}function it(e,t){let n=Ql(e),o=Ql(t),[s,r]=n>=o?[n,o]:[o,n];return(s+.05)/(r+.05)}function js(e){let{r:t,g:n,b:o}=na(e),s=Hs(t),r=Hs(n),i=Hs(o),l=(s*.4124+r*.3576+i*.1805)/.95047,a=s*.2126+r*.7152+i*.0722,c=(s*.0193+r*.1192+i*.9505)/1.08883,p=f=>f>.008856?Math.cbrt(f):7.787*f+16/116,d=p(l),u=p(a),h=p(c);return{l:116*u-16,a:500*(d-u),b:200*(u-h)}}function vu({r:e,g:t,b:n}){let o=s=>Math.round(Math.max(0,Math.min(255,s))).toString(16).padStart(2,"0");return`#${o(e)}${o(t)}${o(n)}`}function Wn(e,t,n){let o=na(e),s=na(t);return vu({r:o.r+(s.r-o.r)*n,g:o.g+(s.g-o.g)*n,b:o.b+(s.b-o.b)*n})}function Vs(e,t,n=4.5){let s=t.every(r=>Ql(r)<.18)?"#ffffff":"#000000";for(let r=0;r<=100;r++){let i=Wn(e,s,r/100);if(t.every(l=>it(i,l)>=n))return i}return s}function ts(e,t,n,o=4.5){for(let s=0;s<=100;s++){let r=Wn(e,n,s/100);if(t.every(i=>it(r,i)>=o))return r}return null}function oa(e){let t=(e.l+16)/116,n=t+e.a/500,o=t-e.b/200,s=u=>u**3>.008856?u**3:(u-16/116)/7.787,r=s(n)*.95047,i=s(t),l=s(o)*1.08883,a=[r*3.2406+i*-1.5372+l*-.4986,r*-.9689+i*1.8758+l*.0415,r*.0557+i*-.204+l*1.057],[c,p,d]=a.map(u=>{let h=Math.max(0,Math.min(1,u));return 255*(h<=.0031308?12.92*h:1.055*h**(1/2.4)-.055)});return vu({r:c,g:p,b:d})}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var yu=class extends Event{constructor(e){super("wa-tab-hide",{bubbles:!0,cancelable:!1,composed:!0}),this.detail=e}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var xu=class extends Event{constructor(e){super("wa-tab-show",{bubbles:!0,cancelable:!1,composed:!0}),this.detail=e}};/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var sa=globalThis,ra=sa.ShadowRoot&&(sa.ShadyCSS===void 0||sa.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,ec=Symbol(),ku=new WeakMap,jr=class{constructor(t,n,o){if(this._$cssResult$=!0,o!==ec)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=n}get styleSheet(){let t=this.o,n=this.t;if(ra&&t===void 0){let o=n!==void 0&&n.length===1;o&&(t=ku.get(n)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),o&&ku.set(n,t))}return t}toString(){return this.cssText}},Su=e=>new jr(typeof e=="string"?e:e+"",void 0,ec),Le=(e,...t)=>{let n=e.length===1?e[0]:t.reduce((o,s,r)=>o+(i=>{if(i._$cssResult$===!0)return i.cssText;if(typeof i=="number")return i;throw Error("Value passed to 'css' function must be a 'css' function result: "+i+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(s)+e[r+1],e[0]);return new jr(n,e,ec)},Cu=(e,t)=>{if(ra)e.adoptedStyleSheets=t.map(n=>n instanceof CSSStyleSheet?n:n.styleSheet);else for(let n of t){let o=document.createElement("style"),s=sa.litNonce;s!==void 0&&o.setAttribute("nonce",s),o.textContent=n.cssText,e.appendChild(o)}},tc=ra?e=>e:e=>e instanceof CSSStyleSheet?(t=>{let n="";for(let o of t.cssRules)n+=o.cssText;return Su(n)})(e):e;/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var{is:y1,defineProperty:x1,getOwnPropertyDescriptor:k1,getOwnPropertyNames:S1,getOwnPropertySymbols:C1,getPrototypeOf:E1}=Object,ia=globalThis,Eu=ia.trustedTypes,$1=Eu?Eu.emptyScript:"",L1=ia.reactiveElementPolyfillSupport,Vr=(e,t)=>e,Wr={toAttribute(e,t){switch(t){case Boolean:e=e?$1:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,t){let n=e;switch(t){case Boolean:n=e!==null;break;case Number:n=e===null?null:Number(e);break;case Object:case Array:try{n=JSON.parse(e)}catch{n=null}}return n}},aa=(e,t)=>!y1(e,t),$u={attribute:!0,type:String,converter:Wr,reflect:!1,useDefault:!1,hasChanged:aa};Symbol.metadata??=Symbol("metadata"),ia.litPropertyMetadata??=new WeakMap;var io=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,n=$u){if(n.state&&(n.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((n=Object.create(n)).wrapped=!0),this.elementProperties.set(t,n),!n.noAccessor){let o=Symbol(),s=this.getPropertyDescriptor(t,o,n);s!==void 0&&x1(this.prototype,t,s)}}static getPropertyDescriptor(t,n,o){let{get:s,set:r}=k1(this.prototype,t)??{get(){return this[n]},set(i){this[n]=i}};return{get:s,set(i){let l=s?.call(this);r?.call(this,i),this.requestUpdate(t,l,o)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??$u}static _$Ei(){if(this.hasOwnProperty(Vr("elementProperties")))return;let t=E1(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(Vr("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(Vr("properties"))){let n=this.properties,o=[...S1(n),...C1(n)];for(let s of o)this.createProperty(s,n[s])}let t=this[Symbol.metadata];if(t!==null){let n=litPropertyMetadata.get(t);if(n!==void 0)for(let[o,s]of n)this.elementProperties.set(o,s)}this._$Eh=new Map;for(let[n,o]of this.elementProperties){let s=this._$Eu(n,o);s!==void 0&&this._$Eh.set(s,n)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){let n=[];if(Array.isArray(t)){let o=new Set(t.flat(1/0).reverse());for(let s of o)n.unshift(tc(s))}else t!==void 0&&n.push(tc(t));return n}static _$Eu(t,n){let o=n.attribute;return o===!1?void 0:typeof o=="string"?o:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),this.renderRoot!==void 0&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){let t=new Map,n=this.constructor.elementProperties;for(let o of n.keys())this.hasOwnProperty(o)&&(t.set(o,this[o]),delete this[o]);t.size>0&&(this._$Ep=t)}createRenderRoot(){let t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Cu(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,n,o){this._$AK(t,o)}_$ET(t,n){let o=this.constructor.elementProperties.get(t),s=this.constructor._$Eu(t,o);if(s!==void 0&&o.reflect===!0){let r=(o.converter?.toAttribute!==void 0?o.converter:Wr).toAttribute(n,o.type);this._$Em=t,r==null?this.removeAttribute(s):this.setAttribute(s,r),this._$Em=null}}_$AK(t,n){let o=this.constructor,s=o._$Eh.get(t);if(s!==void 0&&this._$Em!==s){let r=o.getPropertyOptions(s),i=typeof r.converter=="function"?{fromAttribute:r.converter}:r.converter?.fromAttribute!==void 0?r.converter:Wr;this._$Em=s;let l=i.fromAttribute(n,r.type);this[s]=l??this._$Ej?.get(s)??l,this._$Em=null}}requestUpdate(t,n,o,s=!1,r){if(t!==void 0){let i=this.constructor;if(s===!1&&(r=this[t]),o??=i.getPropertyOptions(t),!((o.hasChanged??aa)(r,n)||o.useDefault&&o.reflect&&r===this._$Ej?.get(t)&&!this.hasAttribute(i._$Eu(t,o))))return;this.C(t,n,o)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(t,n,{useDefault:o,reflect:s,wrapped:r},i){o&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,i??n??this[t]),r!==!0||i!==void 0)||(this._$AL.has(t)||(this.hasUpdated||o||(n=void 0),this._$AL.set(t,n)),s===!0&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(n){Promise.reject(n)}let t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[s,r]of this._$Ep)this[s]=r;this._$Ep=void 0}let o=this.constructor.elementProperties;if(o.size>0)for(let[s,r]of o){let{wrapped:i}=r,l=this[s];i!==!0||this._$AL.has(s)||l===void 0||this.C(s,void 0,r,l)}}let t=!1,n=this._$AL;try{t=this.shouldUpdate(n),t?(this.willUpdate(n),this._$EO?.forEach(o=>o.hostUpdate?.()),this.update(n)):this._$EM()}catch(o){throw t=!1,this._$EM(),o}t&&this._$AE(n)}willUpdate(t){}_$AE(t){this._$EO?.forEach(n=>n.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(n=>this._$ET(n,this[n])),this._$EM()}updated(t){}firstUpdated(t){}};io.elementStyles=[],io.shadowRootOptions={mode:"open"},io[Vr("elementProperties")]=new Map,io[Vr("finalized")]=new Map,L1?.({ReactiveElement:io}),(ia.reactiveElementVersions??=[]).push("2.1.2");/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var oc=globalThis,Lu=e=>e,la=oc.trustedTypes,Au=la?la.createPolicy("lit-html",{createHTML:e=>e}):void 0,sc="$lit$",ao=`lit$${Math.random().toFixed(9).slice(2)}$`,rc="?"+ao,A1=`<${rc}>`,ss=document,Gr=()=>ss.createComment(""),Zr=e=>e===null||typeof e!="object"&&typeof e!="function",ic=Array.isArray,Pu=e=>ic(e)||typeof e?.[Symbol.iterator]=="function",nc=`[ 	
\f\r]`,Ur=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Mu=/-->/g,Tu=/>/g,ns=RegExp(`>|${nc}(?:([^\\s"'>=/]+)(${nc}*=${nc}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Ou=/'/g,Ru=/"/g,Iu=/^(?:script|style|textarea|title)$/i,ac=e=>(t,...n)=>({_$litType$:e,strings:t,values:n}),fe=ac(1),zu=ac(2),Nu=ac(3),$t=Symbol.for("lit-noChange"),Ke=Symbol.for("lit-nothing"),_u=new WeakMap,os=ss.createTreeWalker(ss,129);function Fu(e,t){if(!ic(e)||!e.hasOwnProperty("raw"))throw Error("invalid template strings array");return Au!==void 0?Au.createHTML(t):t}var Bu=(e,t)=>{let n=e.length-1,o=[],s,r=t===2?"<svg>":t===3?"<math>":"",i=Ur;for(let l=0;l<n;l++){let a=e[l],c,p,d=-1,u=0;for(;u<a.length&&(i.lastIndex=u,p=i.exec(a),p!==null);)u=i.lastIndex,i===Ur?p[1]==="!--"?i=Mu:p[1]!==void 0?i=Tu:p[2]!==void 0?(Iu.test(p[2])&&(s=RegExp("</"+p[2],"g")),i=ns):p[3]!==void 0&&(i=ns):i===ns?p[0]===">"?(i=s??Ur,d=-1):p[1]===void 0?d=-2:(d=i.lastIndex-p[2].length,c=p[1],i=p[3]===void 0?ns:p[3]==='"'?Ru:Ou):i===Ru||i===Ou?i=ns:i===Mu||i===Tu?i=Ur:(i=ns,s=void 0);let h=i===ns&&e[l+1].startsWith("/>")?" ":"";r+=i===Ur?a+A1:d>=0?(o.push(c),a.slice(0,d)+sc+a.slice(d)+ao+h):a+ao+(d===-2?l:h)}return[Fu(e,r+(e[n]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),o]},Xr=class e{constructor({strings:t,_$litType$:n},o){let s;this.parts=[];let r=0,i=0,l=t.length-1,a=this.parts,[c,p]=Bu(t,n);if(this.el=e.createElement(c,o),os.currentNode=this.el.content,n===2||n===3){let d=this.el.content.firstChild;d.replaceWith(...d.childNodes)}for(;(s=os.nextNode())!==null&&a.length<l;){if(s.nodeType===1){if(s.hasAttributes())for(let d of s.getAttributeNames())if(d.endsWith(sc)){let u=p[i++],h=s.getAttribute(d).split(ao),f=/([.?@])?(.*)/.exec(u);a.push({type:1,index:r,name:f[2],strings:h,ctor:f[1]==="."?da:f[1]==="?"?pa:f[1]==="@"?ua:is}),s.removeAttribute(d)}else d.startsWith(ao)&&(a.push({type:6,index:r}),s.removeAttribute(d));if(Iu.test(s.tagName)){let d=s.textContent.split(ao),u=d.length-1;if(u>0){s.textContent=la?la.emptyScript:"";for(let h=0;h<u;h++)s.append(d[h],Gr()),os.nextNode(),a.push({type:2,index:++r});s.append(d[u],Gr())}}}else if(s.nodeType===8)if(s.data===rc)a.push({type:2,index:r});else{let d=-1;for(;(d=s.data.indexOf(ao,d+1))!==-1;)a.push({type:7,index:r}),d+=ao.length-1}r++}}static createElement(t,n){let o=ss.createElement("template");return o.innerHTML=t,o}};function rs(e,t,n=e,o){if(t===$t)return t;let s=o!==void 0?n._$Co?.[o]:n._$Cl,r=Zr(t)?void 0:t._$litDirective$;return s?.constructor!==r&&(s?._$AO?.(!1),r===void 0?s=void 0:(s=new r(e),s._$AT(e,n,o)),o!==void 0?(n._$Co??=[])[o]=s:n._$Cl=s),s!==void 0&&(t=rs(e,s._$AS(e,t.values),s,o)),t}var ca=class{constructor(t,n){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=n}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){let{el:{content:n},parts:o}=this._$AD,s=(t?.creationScope??ss).importNode(n,!0);os.currentNode=s;let r=os.nextNode(),i=0,l=0,a=o[0];for(;a!==void 0;){if(i===a.index){let c;a.type===2?c=new Ws(r,r.nextSibling,this,t):a.type===1?c=new a.ctor(r,a.name,a.strings,this,t):a.type===6&&(c=new ha(r,this,t)),this._$AV.push(c),a=o[++l]}i!==a?.index&&(r=os.nextNode(),i++)}return os.currentNode=ss,s}p(t){let n=0;for(let o of this._$AV)o!==void 0&&(o.strings!==void 0?(o._$AI(t,o,n),n+=o.strings.length-2):o._$AI(t[n])),n++}},Ws=class e{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,n,o,s){this.type=2,this._$AH=Ke,this._$AN=void 0,this._$AA=t,this._$AB=n,this._$AM=o,this.options=s,this._$Cv=s?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode,n=this._$AM;return n!==void 0&&t?.nodeType===11&&(t=n.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,n=this){t=rs(this,t,n),Zr(t)?t===Ke||t==null||t===""?(this._$AH!==Ke&&this._$AR(),this._$AH=Ke):t!==this._$AH&&t!==$t&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):Pu(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==Ke&&Zr(this._$AH)?this._$AA.nextSibling.data=t:this.T(ss.createTextNode(t)),this._$AH=t}$(t){let{values:n,_$litType$:o}=t,s=typeof o=="number"?this._$AC(t):(o.el===void 0&&(o.el=Xr.createElement(Fu(o.h,o.h[0]),this.options)),o);if(this._$AH?._$AD===s)this._$AH.p(n);else{let r=new ca(s,this),i=r.u(this.options);r.p(n),this.T(i),this._$AH=r}}_$AC(t){let n=_u.get(t.strings);return n===void 0&&_u.set(t.strings,n=new Xr(t)),n}k(t){ic(this._$AH)||(this._$AH=[],this._$AR());let n=this._$AH,o,s=0;for(let r of t)s===n.length?n.push(o=new e(this.O(Gr()),this.O(Gr()),this,this.options)):o=n[s],o._$AI(r),s++;s<n.length&&(this._$AR(o&&o._$AB.nextSibling,s),n.length=s)}_$AR(t=this._$AA.nextSibling,n){for(this._$AP?.(!1,!0,n);t!==this._$AB;){let o=Lu(t).nextSibling;Lu(t).remove(),t=o}}setConnected(t){this._$AM===void 0&&(this._$Cv=t,this._$AP?.(t))}},is=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,n,o,s,r){this.type=1,this._$AH=Ke,this._$AN=void 0,this.element=t,this.name=n,this._$AM=s,this.options=r,o.length>2||o[0]!==""||o[1]!==""?(this._$AH=Array(o.length-1).fill(new String),this.strings=o):this._$AH=Ke}_$AI(t,n=this,o,s){let r=this.strings,i=!1;if(r===void 0)t=rs(this,t,n,0),i=!Zr(t)||t!==this._$AH&&t!==$t,i&&(this._$AH=t);else{let l=t,a,c;for(t=r[0],a=0;a<r.length-1;a++)c=rs(this,l[o+a],n,a),c===$t&&(c=this._$AH[a]),i||=!Zr(c)||c!==this._$AH[a],c===Ke?t=Ke:t!==Ke&&(t+=(c??"")+r[a+1]),this._$AH[a]=c}i&&!s&&this.j(t)}j(t){t===Ke?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}},da=class extends is{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===Ke?void 0:t}},pa=class extends is{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==Ke)}},ua=class extends is{constructor(t,n,o,s,r){super(t,n,o,s,r),this.type=5}_$AI(t,n=this){if((t=rs(this,t,n,0)??Ke)===$t)return;let o=this._$AH,s=t===Ke&&o!==Ke||t.capture!==o.capture||t.once!==o.once||t.passive!==o.passive,r=t!==Ke&&(o===Ke||s);s&&this.element.removeEventListener(this.name,this,o),r&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}},ha=class{constructor(t,n,o){this.element=t,this.type=6,this._$AN=void 0,this._$AM=n,this.options=o}get _$AU(){return this._$AM._$AU}_$AI(t){rs(this,t)}},Du={M:sc,P:ao,A:rc,C:1,L:Bu,R:ca,D:Pu,V:rs,I:Ws,H:is,N:pa,U:ua,B:da,F:ha},M1=oc.litHtmlPolyfillSupport;M1?.(Xr,Ws),(oc.litHtmlVersions??=[]).push("3.3.3");var Hu=(e,t,n)=>{let o=n?.renderBefore??t,s=o._$litPart$;if(s===void 0){let r=n?.renderBefore??null;o._$litPart$=s=new Ws(t.insertBefore(Gr(),r),r,void 0,n??{})}return s._$AI(e),s};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var lc=globalThis,Lo=class extends io{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){let n=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=Hu(n,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return $t}};Lo._$litElement$=!0,Lo.finalized=!0,lc.litElementHydrateSupport?.({LitElement:Lo});var T1=lc.litElementPolyfillSupport;T1?.({LitElement:Lo});(lc.litElementVersions??=[]).push("4.2.2");/**
 * @license
 * Copyright 2022 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ju=Le`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function O1(e,t){return{top:Math.round(e.getBoundingClientRect().top-t.getBoundingClientRect().top),left:Math.round(e.getBoundingClientRect().left-t.getBoundingClientRect().left)}}function as(e,t,n="vertical",o="smooth"){let s=O1(e,t),r=s.top+t.scrollTop,i=s.left+t.scrollLeft,l=t.scrollLeft,a=t.scrollLeft+t.offsetWidth,c=t.scrollTop,p=t.scrollTop+t.offsetHeight;(n==="horizontal"||n==="both")&&(i<l?t.scrollTo({left:i,behavior:o}):i+e.clientWidth>a&&t.scrollTo({left:i-t.offsetWidth+e.clientWidth,behavior:o})),(n==="vertical"||n==="both")&&(r<c?t.scrollTo({top:r,behavior:o}):r+e.clientHeight>p&&t.scrollTo({top:r-t.offsetHeight+e.clientHeight,behavior:o}))}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Ae(e,t){let n={waitUntilFirstUpdate:!1,...t};return(o,s)=>{let{update:r}=o,i=Array.isArray(e)?e:[e];o.update=function(l){i.forEach(a=>{let c=a;if(l.has(c)){let p=l.get(c),d=this[c];p!==d&&(!n.waitUntilFirstUpdate||this.hasUpdated)&&this[s](p,d)}}),r.call(this,l)}}}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var R1=Object.defineProperty,_1=Object.getOwnPropertyDescriptor,Vu=e=>{throw TypeError(e)},k=(e,t,n,o)=>{for(var s=o>1?void 0:o?_1(t,n):t,r=e.length-1,i;r>=0;r--)(i=e[r])&&(s=(o?i(t,n,s):i(s))||s);return o&&s&&R1(t,n,s),s},Wu=(e,t,n)=>t.has(e)||Vu("Cannot "+n),Uu=(e,t,n)=>(Wu(e,t,"read from private field"),n?n.call(e):t.get(e)),Gu=(e,t,n)=>t.has(e)?Vu("Cannot add the same private member more than once"):t instanceof WeakSet?t.add(e):t.set(e,n),Zu=(e,t,n,o)=>(Wu(e,t,"write to private field"),o?o.call(e,n):t.set(e,n),n);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var We=e=>(t,n)=>{n!==void 0?n.addInitializer(()=>{customElements.define(e,t)}):customElements.define(e,t)};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var P1={attribute:!0,type:String,converter:Wr,reflect:!1,hasChanged:aa},I1=(e=P1,t,n)=>{let{kind:o,metadata:s}=n,r=globalThis.litPropertyMetadata.get(s);if(r===void 0&&globalThis.litPropertyMetadata.set(s,r=new Map),o==="setter"&&((e=Object.create(e)).wrapped=!0),r.set(n.name,e),o==="accessor"){let{name:i}=n;return{set(l){let a=t.get.call(this);t.set.call(this,l),this.requestUpdate(i,a,e,!0,l)},init(l){return l!==void 0&&this.C(i,void 0,e,l),l}}}if(o==="setter"){let{name:i}=n;return function(l){let a=this[i];t.call(this,l),this.requestUpdate(i,a,e,!0,l)}}throw Error("Unsupported decorator location: "+o)};function E(e){return(t,n)=>typeof n=="object"?I1(e,t,n):((o,s,r)=>{let i=s.hasOwnProperty(r);return s.constructor.createProperty(r,o),i?Object.getOwnPropertyDescriptor(s,r):void 0})(e,t,n)}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function at(e){return E({...e,state:!0,attribute:!1})}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 *//**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var ls=(e,t,n)=>(n.configurable=!0,n.enumerable=!0,Reflect.decorate&&typeof t!="object"&&Object.defineProperty(e,t,n),n);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function Ee(e,t){return(n,o,s)=>{let r=i=>i.renderRoot?.querySelector(e)??null;if(t){let{get:i,set:l}=typeof o=="object"?n:s??(()=>{let a=Symbol();return{get(){return this[a]},set(c){this[a]=c}}})();return ls(n,o,{get(){let a=i.call(this);return a===void 0&&(a=r(this),(a!==null||this.hasUpdated)&&l.call(this,a)),a}})}return ls(n,o,{get(){return r(this)}})}}/**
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
 *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var z1=Le`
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
`,N1=/;\s+$/;function F1(e){return e.replace(/[A-Z]/g,t=>`-${t.toLowerCase()}`)}function Xu(e){let{property:t,value:n,element:o}=e;if(n){let s=o.getAttribute("style")||"";s&&(s.match(N1)||(s+=";"),s+=" ");let r=`${t}: ${n}`;return s.includes(r)?void 0:`${s}${r};`}return null}var ma,qe=class extends Lo{constructor(){super(),Gu(this,ma,!1),this.initialReflectedProperties=new Map,this.didSSR=!!this.shadowRoot,this.customStates={set:(t,n)=>{if(this.internals?.states)try{n?this.internals.states.add(t):this.internals.states.delete(t)}catch(o){if(String(o).includes("must start with '--'"))console.error("Your browser implements an outdated version of CustomStateSet. Consider using a polyfill");else throw o}},has:t=>{if(!this.internals?.states)return!1;try{return this.internals.states.has(t)}catch{return!1}}};try{this.internals=this.attachInternals()}catch{console.error("Element internals are not supported in your browser. Consider using a polyfill")}this.customStates.set("wa-defined",!0);let e=this.constructor;for(let[t,n]of e.elementProperties)n.default==="inherit"&&n.initial!==void 0&&typeof t=="string"&&this.customStates.set(`initial-${t}-${n.initial}`,!0)}static get styles(){let e=Array.isArray(this.css)?this.css:this.css?[this.css]:[];return[z1,...e]}connectedCallback(){super.connectedCallback(),this.didSSR||this.shadowRoot?.prepend(document.createComment(` Web Awesome: https://webawesome.com/docs/components/${this.localName.replace("wa-","")} `)),this.didSSR&&this.updateComplete.then(()=>{this.shadowRoot?.prepend(document.createComment(` Web Awesome: https://webawesome.com/docs/components/${this.localName.replace("wa-","")} `))})}attributeChangedCallback(e,t,n){Uu(this,ma)||(this.constructor.elementProperties.forEach((o,s)=>{o.reflect&&this[s]!=null&&this.initialReflectedProperties.set(s,this[s])}),Zu(this,ma,!0)),super.attributeChangedCallback(e,t,n)}willUpdate(e){super.willUpdate(e),this.initialReflectedProperties.forEach((t,n)=>{e.has(n)&&this[n]==null&&(this[n]=t)})}firstUpdated(e){super.firstUpdated(e),this.didSSR&&this.shadowRoot?.querySelectorAll("slot").forEach(t=>{t.dispatchEvent(new Event("slotchange",{bubbles:!0,composed:!1,cancelable:!1}))})}update(e){try{super.update(e)}catch(t){if(this.didSSR&&!this.hasUpdated){let n=new Event("lit-hydration-error",{bubbles:!0,composed:!0,cancelable:!1});n.error=t,this.dispatchEvent(n)}throw t}}setStyle(e,t){if(!this.style){let n=Xu({property:F1(e),value:t,element:this});n&&this.setAttribute("style",n);return}this.style[e]=t}setStyleProperty(e,t){if(!this.style){let n=Xu({property:e,value:t,element:this});n&&this.setAttribute("style",n);return}this.style.setProperty(e,t)}relayNativeEvent(e,t){e.stopImmediatePropagation(),this.dispatchEvent(new e.constructor(e.type,{...e,...t}))}};ma=new WeakMap;k([E()],qe.prototype,"dir",2);k([E()],qe.prototype,"lang",2);k([E({type:Boolean,reflect:!0,attribute:"did-ssr"})],qe.prototype,"didSSR",2);var cc=new Set,Us=new Map,lo,dc="ltr",pc="en",Ku=typeof MutationObserver<"u"&&typeof document<"u"&&typeof document.documentElement<"u";if(Ku){let e=new MutationObserver(qu);dc=document.documentElement.dir||"ltr",pc=document.documentElement.lang||navigator.language,e.observe(document.documentElement,{attributes:!0,attributeFilter:["dir","lang"]})}function Kr(...e){e.map(t=>{let n=t.$code.toLowerCase();Us.has(n)?Us.set(n,Object.assign(Object.assign({},Us.get(n)),t)):Us.set(n,t),lo||(lo=t)}),qu()}function qu(){Ku&&(dc=document.documentElement.dir||"ltr",pc=document.documentElement.lang||navigator.language),[...cc.keys()].map(e=>{typeof e.requestUpdate=="function"&&e.requestUpdate()})}var fa=class{constructor(t){this.host=t,this.host.addController(this)}hostConnected(){cc.add(this.host)}hostDisconnected(){cc.delete(this.host)}dir(){return`${this.host.dir||dc}`.toLowerCase()}lang(){let t=`${this.host.lang||pc}`.toLowerCase().replace(/_/g,"-");try{return new Intl.Locale(t),t}catch{return lo?lo.$code.toLowerCase():"en"}}getTranslationData(t){var n,o;let s;try{s=new Intl.Locale(t.replace(/_/g,"-"))}catch{return{locale:void 0,language:"",region:"",primary:void 0,secondary:void 0}}let r=s.language.toLowerCase(),i=(o=(n=s.region)===null||n===void 0?void 0:n.toLowerCase())!==null&&o!==void 0?o:"",l=Us.get(`${r}-${i}`),a=Us.get(r);return{locale:s,language:r,region:i,primary:l,secondary:a}}exists(t,n){var o;let{primary:s,secondary:r}=this.getTranslationData((o=n.lang)!==null&&o!==void 0?o:this.lang());return n=Object.assign({includeFallback:!1},n),!!(s&&s[t]||r&&r[t]||n.includeFallback&&lo&&lo[t])}term(t,...n){let{primary:o,secondary:s}=this.getTranslationData(this.lang()),r;if(o&&o[t])r=o[t];else if(s&&s[t])r=s[t];else if(lo&&lo[t])r=lo[t];else return console.error(`No translation found for: ${String(t)}`),String(t);return typeof r=="function"?r(...n):r}date(t,n){return t=new Date(t),new Intl.DateTimeFormat(this.lang(),n).format(t)}number(t,n){return t=Number(t),isNaN(t)?"":new Intl.NumberFormat(this.lang(),n).format(t)}relativeTime(t,n,o){return new Intl.RelativeTimeFormat(this.lang(),o).format(t,n)}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Yu={$code:"en",$name:"English",$dir:"ltr",alignCenter:"Align center",alignEnd:"Align end",alignJustify:"Justify",alignment:"Alignment",alignStart:"Align start",allTagsRemoved:"All tags removed",alternativeText:"Alternative text",am:"AM",apply:"Apply",autosizeColumn:"Autosize column",blockquote:"Blockquote",bold:"Bold",bulletList:"Bulleted list",caption:"Caption",captions:"Captions",carousel:"Carousel",cell:"Cell",chooseDate:"Choose date",chooseDecade:"Choose decade",chooseMonth:"Choose month",chooseTime:"Choose time",chooseYear:"Choose year",clearEntry:"Clear entry",clearFilter:"Clear filter",clearFormatting:"Clear formatting",clearSort:"Clear sort",close:"Close",closeCalendar:"Close calendar",closeTimeInput:"Close time picker",code:"Code",codeBlock:"Code block",collapseRow:"Collapse row",colorBlue:"Blue",colorGray:"Gray",colorGreen:"Green",colorOrange:"Orange",colorPink:"Pink",colorPurple:"Purple",colorRed:"Red",colorYellow:"Yellow",column:"Column",columnMenu:"Column options",columnMovedToPosition:(e,t,n)=>`${e} moved to position ${t} of ${n}`,columns:"Columns",compactPageXOfY:(e,t)=>`${e} of ${t}`,completed:"Completed",copied:"Copied",copy:"Copy",createOption:e=>`Create "${e}"`,currentlyPlaying:"currently playing",currentValue:"Current value",date:"Date",datePickerKeyboardHelp:"Use arrow keys to change values; press Alt+Down Arrow to open the calendar.",day:"Day",dayPeriod:"AM/PM",decrement:"Decrement",deleteColumn:"Delete column",deleteRow:"Delete row",deleteTable:"Delete table",deselectAllRows:"Deselect all rows",disabled:"Disabled",dropFileHere:"Drop file here or click to browse",dropFilesHere:"Drop files here or click to browse",editEmbed:"Edit embed",editImage:"Edit image",editLink:"Edit link",embed:"Embed",embedPlaceholder:"Paste a URL or embed code",embedRemoved:"Embed removed",embedUrl:"Embed URL",empty:"Empty",endDate:"End date",enterAtLeastNumCharacters:e=>`Enter at least ${e} characters`,enterFullscreen:"Enter fullscreen",enterUpToNumCharacters:e=>`Enter up to ${e} characters`,error:"Error",exitFullscreen:"Exit fullscreen",expandRow:"Expand row",filterByColumn:e=>`Filter by ${e}`,filterFrom:"From",filterMax:"Max",filterMin:"Min",filterTo:"To",firstPage:"First page",formatMenu:"More formatting",formatting:"Formatting",goToSlide:(e,t)=>`Go to slide ${e} of ${t}`,heading:"Heading",headingLevel:e=>`Heading ${e}`,hideColumn:"Hide column",hidePassword:"Hide password",highlight:"Highlight",highlightColor:"Highlight color",horizontalRule:"Horizontal rule",hour:"Hour",image:"Image",imageRemoved:"Image removed",imageUrl:"Image URL",incompleteDate:"Enter a valid date.",increment:"Increment",indent:"Indent",inlineWithText:"In line with text",insertColumnAfter:"Insert column after",insertColumnBefore:"Insert column before",insertEmbed:"Insert embed",insertImage:"Insert image",insertLink:"Insert link",insertRowAbove:"Insert row above",insertRowBelow:"Insert row below",insertTable:"Insert table",insertTableOfSize:(e,t)=>`Insert ${e} by ${t} table`,italic:"Italic",jumpBackwardX:e=>`Jump back ${e} pages`,jumpForwardX:e=>`Jump forward ${e} pages`,keyAlt:"Alt",keyCtrl:"Ctrl",keyShift:"Shift",lastPage:"Last page",lightbox:"Lightbox",link:"Link",linkRemoved:"Link removed",linkUrl:"Link URL",lists:"Lists",loading:"Loading",locked:"Locked",mediaLoadError:"Unable to load media",mergeCells:"Merge cells",minute:"Minute",month:"Month",moreOptions:"More Options",moveColumnAfter:"Move column after",moveColumnBefore:"Move column before",moveRowDown:"Move row down",moveRowUp:"Move row up",mute:"Mute",nextDecade:"Next decade",nextMonth:"Next month",nextPage:"Next page",nextSlide:"Next slide",nextVideo:"Next Video",nextYear:"Next year",noColor:"No color",noData:"No data",noOptions:"No options",noResults:"No matching results",noSuggestions:"No suggestions",notCompleted:"Not completed",now:"Now",numCharacters:e=>e===1?"1 character":`${e} characters`,numCharactersRemaining:e=>e===1?"1 character remaining":`${e} characters remaining`,numOptionsAvailable:e=>e===0?"No options available":e===1?"1 option available":`${e} options available`,numOptionsSelected:e=>e===0?"No options selected":e===1?"1 option selected":`${e} options selected`,numRowsCopied:e=>e===1?"1 row copied":`${e} rows copied`,numRowsSelected:e=>e===1?"1 row selected":`${e} rows selected`,openInNewTab:"Open in new tab",openLink:"Open link",optionPosition:(e,t,n)=>`${e}, ${t} of ${n}`,optionsLoadError:"Options could not be loaded",orderedList:"Numbered list",outdent:"Outdent",pageXOfY:(e,t)=>`Page ${e} of ${t}`,pagination:"Pagination",paragraph:"Paragraph",pasteAsPlainText:"Paste as plain text",pause:"Pause",pauseAnimation:"Pause animation",pictureInPicture:"Picture in picture",pinLeft:"Pin left",pinRight:"Pin right",play:"Play",playAnimation:"Play animation",playbackSpeed:"Playback speed",playlist:"Playlist",pm:"PM",previousDecade:"Previous decade",previousMonth:"Previous month",previousPage:"Previous page",previousSlide:"Previous slide",previousVideo:"Previous video",previousYear:"Previous year",progress:"Progress",rangeTooLong:e=>e===1?"Select a range no longer than 1 day":`Select a range no longer than ${e} days`,rangeTooShort:e=>e===1?"Select a range at least 1 day long":`Select a range at least ${e} days long`,readonly:"Read-only",redo:"Redo",remove:"Remove",removeLink:"Remove link",resetColumns:"Reset columns",resize:"Resize",resizeColumn:"Resize column",row:"Row",rowsAndColumns:(e,t)=>`${e} rows, ${t} columns`,rowsPerPage:"Rows per page",scrollableRegion:"Scrollable region",scrollToEnd:"Scroll to end",scrollToStart:"Scroll to start",search:"Search",second:"Second",seek:"Seek",seekProgress:(e,t)=>`${e} of ${t}`,selectAColorFromTheScreen:"Select a color from the screen",selectAllRows:"Select all rows",selectCell:"Select cell",selected:"Selected",selectedDateLabel:e=>`Selected: ${e}`,selectedRangeLabel:e=>`Selected range: ${e}`,selectGroup:"Select group",selectionCleared:"Selection cleared",selectRow:"Select row",selectTable:"Select table",showingNofMRows:(e,t)=>`Showing ${e} of ${t} rows`,showingXtoYofZ:(e,t,n)=>`${e}\u2013${t} of ${n}`,showPassword:"Show password",slideNum:e=>`Slide ${e}`,sortAscending:"Sort ascending",sortColumn:"Sort column",sortDescending:"Sort descending",splitCell:"Split cell",startDate:"Start date",steps:"Steps",stepXOfY:(e,t)=>`Step ${e} of ${t}`,strikethrough:"Strikethrough",subscript:"Subscript",suggestions:"Suggestions",suggestionsAvailable:e=>e===1?"1 suggestion available":`${e} suggestions available`,suggestionsLoadError:"Suggestions could not be loaded",superscript:"Superscript",tableInserted:"Table inserted",tableOptions:"Table options",tableSize:"Table size",tagAdded:e=>`${e} added`,tagAlreadyAdded:e=>`${e} is already added`,tagInputKeyboardHelp:"Press Backspace or Delete to remove this tag.",tagRemoved:e=>`${e} removed`,textColor:"Text color",textStyle:"Text style",time:"Time",timeInputKeyboardHelp:"Use arrow keys to change values; press Alt+Down Arrow to open the time picker.",title:"Title",today:"Today",toggleColorFormat:"Toggle color format",toggleHeaderColumn:"Header column",toggleHeaderRow:"Header row",tooFewTags:e=>e===1?"Add at least 1 tag":`Add at least ${e} tags`,tooManyTags:e=>e===1?"Add no more than 1 tag":`Add no more than ${e} tags`,underline:"Underline",undo:"Undo",unmute:"Unmute",unpin:"Unpin",unpinColumn:"Unpin column",url:"URL",videoPlayer:"Video player",volume:"Volume",wrapTextEnd:"Image at end, text wraps",wrapTextStart:"Image at start, text wraps",year:"Year",zoomIn:"Zoom in",zoomOut:"Zoom out"};Kr(Yu);var Ju=Yu;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var mt=class extends fa{lang(){return this.host.didSSR&&!this.host.hasUpdated?this.host.lang||"en":super.lang()}};Kr(Ju);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var ln={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},Ao=e=>(...t)=>({_$litDirective$:e,values:t}),Un=class{constructor(t){}get _$AU(){return this._$AM._$AU}_$AT(t,n,o){this._$Ct=t,this._$AM=n,this._$Ci=o}_$AS(t,n){return this.update(t,n)}update(t,n){return this.render(...n)}};/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Ye=Ao(class extends Un{constructor(e){if(super(e),e.type!==ln.ATTRIBUTE||e.name!=="class"||e.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(e){return" "+Object.keys(e).filter(t=>e[t]).join(" ")+" "}update(e,[t]){if(this.st===void 0){this.st=new Set,e.strings!==void 0&&(this.nt=new Set(e.strings.join(" ").split(/\s/).filter(o=>o!=="")));for(let o in t)t[o]&&!this.nt?.has(o)&&this.st.add(o);return this.render(t)}let n=e.element.classList;for(let o of this.st)o in t||(n.remove(o),this.st.delete(o));for(let o in t){let s=!!t[o];s===this.st.has(o)||this.nt?.has(o)||(s?(n.add(o),this.st.add(o)):(n.remove(o),this.st.delete(o)))}return $t}});/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var nn=class extends qe{constructor(){super(...arguments),this.tabs=[],this.focusableTabs=[],this.panels=[],this.localize=new mt(this),this.hasScrollControls=!1,this.active="",this.placement="top",this.activation="auto",this.withoutScrollControls=!1}connectedCallback(){super.connectedCallback(),!!1&&(this.resizeObserver=new ResizeObserver(()=>{this.updateScrollControls()}),this.mutationObserver=new MutationObserver(e=>{e.some(n=>!["aria-labelledby","aria-controls"].includes(n.attributeName))&&setTimeout(()=>this.setAriaLabels());let t=e.filter(n=>n.target.closest("wa-tab-group")===this);if(t.some(n=>n.attributeName==="disabled"))this.syncTabsAndPanels();else if(t.some(n=>n.attributeName==="active")){let o=t.filter(s=>s.attributeName==="active"&&s.target.tagName.toLowerCase()==="wa-tab").map(s=>s.target).find(s=>s.active);o&&o.closest("wa-tab-group")===this&&this.setActiveTab(o)}}),this.updateComplete.then(()=>{this.syncTabsAndPanels(),this.mutationObserver.observe(this,{attributes:!0,childList:!0,subtree:!0}),this.resizeObserver.observe(this.nav);let e=this.getActiveTab()??this.tabs[0];this.active&&(e=this.tabs.find(n=>n.panel===this.active)??e),e&&this.setActiveTab(e,{emitEvents:!1,scroll:!1}),new IntersectionObserver((n,o)=>{n[0].intersectionRatio>0&&(this.activeTab&&["top","bottom"].includes(this.placement)&&as(this.activeTab,this.nav,"horizontal","auto"),o.unobserve(n[0].target))}).observe(this.tabGroup)}))}disconnectedCallback(){super.disconnectedCallback(),this.mutationObserver?.disconnect(),this.nav&&this.resizeObserver?.unobserve(this.nav)}getAllTabs(){return[...this.shadowRoot.querySelector('slot[name="nav"]').assignedElements()].filter(t=>t.tagName.toLowerCase()==="wa-tab")}getAllPanels(){return[...this.defaultSlot.assignedElements()].filter(e=>e.tagName.toLowerCase()==="wa-tab-panel")}getActiveTab(){return this.tabs.find(e=>e.active)}handleClick(e){let n=e.target.closest("wa-tab");n?.closest("wa-tab-group")===this&&n!==null&&this.setActiveTab(n,{scrollBehavior:"smooth"})}handleKeyDown(e){let n=e.target.closest("wa-tab");if(n?.closest("wa-tab-group")===this){if(["Enter"," "].includes(e.key)){n!==null&&(this.setActiveTab(n,{scrollBehavior:"smooth"}),e.preventDefault());return}if(["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Home","End"].includes(e.key)){let s=this.tabs.find(l=>l.matches(":focus")),r=this.localize.dir()==="rtl",i=null;if(s?.tagName.toLowerCase()==="wa-tab"){if(e.key==="Home")i=this.focusableTabs[0];else if(e.key==="End")i=this.focusableTabs[this.focusableTabs.length-1];else if(["top","bottom"].includes(this.placement)&&e.key===(r?"ArrowRight":"ArrowLeft")||["start","end"].includes(this.placement)&&e.key==="ArrowUp"){let l=this.tabs.findIndex(a=>a===s);i=this.findNextFocusableTab(l,"backward")}else if(["top","bottom"].includes(this.placement)&&e.key===(r?"ArrowLeft":"ArrowRight")||["start","end"].includes(this.placement)&&e.key==="ArrowDown"){let l=this.tabs.findIndex(a=>a===s);i=this.findNextFocusableTab(l,"forward")}if(!i)return;i.tabIndex=0,i.focus({preventScroll:!0}),this.activation==="auto"?this.setActiveTab(i,{scrollBehavior:"smooth"}):this.tabs.forEach(l=>{l.tabIndex=l===i?0:-1}),["top","bottom"].includes(this.placement)&&as(i,this.nav,"horizontal"),e.preventDefault()}}}}findNextFocusableTab(e,t){let n=null,o=t==="forward"?1:-1,s=e+o;for(;e<this.tabs.length;){if(n=this.tabs[s]||null,n===null){t==="forward"?n=this.focusableTabs[0]:n=this.focusableTabs[this.focusableTabs.length-1];break}if(!n.disabled)break;s+=o}return n}handleScrollToStart(){this.nav.scroll({left:this.localize.dir()==="rtl"?this.nav.scrollLeft+this.nav.clientWidth:this.nav.scrollLeft-this.nav.clientWidth,behavior:"smooth"})}handleScrollToEnd(){this.nav.scroll({left:this.localize.dir()==="rtl"?this.nav.scrollLeft-this.nav.clientWidth:this.nav.scrollLeft+this.nav.clientWidth,behavior:"smooth"})}setActiveTab(e,t){if(t={emitEvents:!0,scrollBehavior:"auto",scroll:!0,...t},e.closest("wa-tab-group")===this&&e!==this.activeTab&&!e.disabled){let n=this.activeTab;this.active=e.panel,this.activeTab=e,this.tabs.forEach(o=>{o.active=o===this.activeTab,o.tabIndex=o===this.activeTab?0:-1}),this.panels.forEach(o=>o.active=o.name===this.activeTab?.panel),["top","bottom"].includes(this.placement)&&!t.scroll&&as(this.activeTab,this.nav,"horizontal",t.scrollBehavior),t.emitEvents&&(n&&this.dispatchEvent(new yu({name:n.panel})),this.dispatchEvent(new xu({name:this.activeTab.panel})))}}setAriaLabels(){this.tabs.forEach(e=>{let t=this.panels.find(n=>n.name===e.panel);t&&(e.setAttribute("aria-controls",t.getAttribute("id")),t.setAttribute("aria-labelledby",e.getAttribute("id")))})}syncTabsAndPanels(){this.tabs=this.getAllTabs(),this.focusableTabs=this.tabs.filter(e=>!e.disabled),this.panels=this.getAllPanels(),this.setAriaLabels(),this.updateComplete.then(()=>this.updateScrollControls())}updateActiveTab(){let e=this.tabs.find(t=>t.panel===this.active);e&&this.setActiveTab(e,{scrollBehavior:"smooth"})}updateScrollControls(){this.withoutScrollControls?this.hasScrollControls=!1:this.hasScrollControls=["top","bottom"].includes(this.placement)&&this.nav.scrollWidth>this.nav.clientWidth+1}render(){let e=this.hasUpdated?this.localize.dir()==="rtl":this.dir==="rtl";return fe`
      <div
        part="base tab-group"
        class=${Ye({"tab-group":!0,"tab-group-top":this.placement==="top","tab-group-bottom":this.placement==="bottom","tab-group-start":this.placement==="start","tab-group-end":this.placement==="end","tab-group-has-scroll-controls":this.hasScrollControls})}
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
    `}};nn.css=ju;k([Ee(".tab-group")],nn.prototype,"tabGroup",2);k([Ee(".body slot")],nn.prototype,"defaultSlot",2);k([Ee(".nav")],nn.prototype,"nav",2);k([at()],nn.prototype,"hasScrollControls",2);k([E({reflect:!0})],nn.prototype,"active",2);k([E()],nn.prototype,"placement",2);k([E()],nn.prototype,"activation",2);k([E({attribute:"without-scroll-controls",type:Boolean})],nn.prototype,"withoutScrollControls",2);k([Ae("active")],nn.prototype,"updateActiveTab",1);k([Ae("withoutScrollControls",{waitUntilFirstUpdate:!0})],nn.prototype,"updateScrollControls",1);nn=k([We("wa-tab-group")],nn);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Qu=Le`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var B1=0,Mo=class extends qe{constructor(){super(...arguments),this.attrId=++B1,this.componentId=`wa-tab-panel-${this.attrId}`,this.name="",this.active=!1,this.role="tabpanel"}connectedCallback(){super.connectedCallback(),this.id=(this.id||"").length>0?this.id:this.componentId}handleActiveChange(){this.setAttribute("aria-hidden",this.active?"false":"true")}render(){return fe`
      <div
        part="base tab-panel"
        class=${Ye({"tab-panel":!0,"tab-panel-active":this.active})}
      >
        <slot></slot>
      </div>
    `}};Mo.css=Qu;k([E({reflect:!0})],Mo.prototype,"name",2);k([E({type:Boolean,reflect:!0})],Mo.prototype,"active",2);k([E({reflect:!0})],Mo.prototype,"role",2);k([Ae("active")],Mo.prototype,"handleActiveChange",1);Mo=k([We("wa-tab-panel")],Mo);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var eh=Le`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var D1=0,cn=class extends qe{constructor(){super(...arguments),this.attrId=++D1,this.componentId=`wa-tab-${this.attrId}`,this.panel="",this.active=!1,this.disabled=!1,this.tabIndex=0,this.slot="nav",this.role="tab"}handleActiveChange(){this.setAttribute("aria-selected",this.active?"true":"false")}handleDisabledChange(){this.setAttribute("aria-disabled",this.disabled?"true":"false"),this.disabled&&!this.active?this.tabIndex=-1:this.tabIndex=0}render(){return this.id=this.id?.length>0?this.id:this.componentId,fe`
      <div
        part="base tab"
        class=${Ye({tab:!0,"tab-active":this.active})}
      >
        <slot></slot>
      </div>
    `}};cn.css=eh;k([Ee(".tab")],cn.prototype,"tab",2);k([E({reflect:!0})],cn.prototype,"panel",2);k([E({type:Boolean,reflect:!0})],cn.prototype,"active",2);k([E({type:Boolean,reflect:!0})],cn.prototype,"disabled",2);k([E({type:Number,reflect:!0})],cn.prototype,"tabIndex",2);k([E({reflect:!0})],cn.prototype,"slot",2);k([E({reflect:!0})],cn.prototype,"role",2);k([Ae("active")],cn.prototype,"handleActiveChange",1);k([Ae("disabled")],cn.prototype,"handleDisabledChange",1);cn=k([We("wa-tab")],cn);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ga=()=>({checkValidity(e){let t=e.input,n={message:"",isValid:!0,invalidKeys:[]};if(!t)return n;let o=!0;if("checkValidity"in t&&(o=t.checkValidity()),o)return n;if(n.isValid=!1,"validationMessage"in t&&(n.message=t.validationMessage),!("validity"in t))return n.invalidKeys.push("customError"),n;for(let s in t.validity){if(s==="valid")continue;let r=s;t.validity[r]&&n.invalidKeys.push(r)}return n}});/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ba=class extends Event{constructor(){super("wa-invalid",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var H1=()=>({observedAttributes:["custom-error"],checkValidity(e){let t={message:"",isValid:!0,invalidKeys:[]};return e.customError&&(t.message=e.customError,t.isValid=!1,t.invalidKeys=["customError"]),t}}),wt=class extends qe{constructor(){super(),this.name=null,this.disabled=!1,this.required=!1,this.assumeInteractionOn=["input"],this.validators=[],this.valueHasChanged=!1,this.hasInteracted=!1,this.customError=null,this.emittedEvents=[],this.emitInvalid=e=>{e.target===this&&(this.hasInteracted=!0,this.dispatchEvent(new ba))},this.handleInteraction=e=>{let t=this.emittedEvents;t.includes(e.type)||t.push(e.type),t.length===this.assumeInteractionOn?.length&&(this.hasInteracted=!0)},"addEventListener"in this&&this.addEventListener("invalid",this.emitInvalid)}static get validators(){return[H1()]}static get observedAttributes(){let e=new Set(super.observedAttributes||[]);for(let t of this.validators)if(t.observedAttributes)for(let n of t.observedAttributes)e.add(n);return[...e]}connectedCallback(){super.connectedCallback(),this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>{this.updateValidity()}):this.updateValidity(),this.assumeInteractionOn.forEach(e=>{this.addEventListener?.(e,this.handleInteraction)})}firstUpdated(...e){super.firstUpdated(...e),this.updateValidity()}willUpdate(e){if(!!1&&e.has("customError")&&(this.customError||(this.customError=null),this.setCustomValidity(this.customError||"")),e.has("value")||e.has("disabled")||e.has("defaultValue")){let t=this.value;this.updateFormValue(t)}e.has("disabled")&&(this.customStates.set("disabled",this.disabled),(this.hasAttribute("disabled")||!!1&&!this.matches(":disabled"))&&this.toggleAttribute("disabled",this.disabled)),super.willUpdate(e),this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>this.updateValidity()):this.updateValidity()}updateFormValue(e){if(Array.isArray(e)){if(this.name){let t=new FormData;for(let n of e)t.append(this.name,n);this.setValue(t,t)}}else this.setValue(e,e)}get labels(){return this.internals.labels}getForm(){return this.internals.form}set form(e){e?this.setAttribute("form",e):this.removeAttribute("form")}get form(){return this.internals.form}get validity(){return this.internals.validity}get willValidate(){return this.internals.willValidate}get validationMessage(){return this.internals.validationMessage}checkValidity(){return this.updateValidity(),this.internals.checkValidity()}reportValidity(){return this.updateValidity(),this.hasInteracted=!0,this.internals.reportValidity()}get validationTarget(){return this.input||void 0}setValidity(...e){let t=e[0],n=e[1],o=e[2];o||(o=this.validationTarget),this.internals.setValidity(t,n,o||void 0),this.requestUpdate("validity"),this.setCustomStates()}setCustomStates(){let e=!!this.required,t=this.internals.validity.valid,n=this.hasInteracted;this.customStates.set("required",e),this.customStates.set("optional",!e),this.customStates.set("invalid",!t),this.customStates.set("valid",t),this.customStates.set("user-invalid",!t&&n),this.customStates.set("user-valid",t&&n)}setCustomValidity(e){if(!e){this.customError=null,this.setValidity({});return}this.customError=e,this.setValidity({customError:!0},e,this.validationTarget)}formResetCallback(){this.resetValidity(),this.hasInteracted=!1,this.valueHasChanged=!1,this.emittedEvents=[],this.updateValidity()}formDisabledCallback(e){this.disabled=e,this.updateValidity()}formStateRestoreCallback(e,t){this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>{this.value=e,t==="restore"&&this.resetValidity(),this.updateValidity()}):(this.value=e,t==="restore"&&this.resetValidity(),this.updateValidity())}setValue(...e){let[t,n]=e;this.internals.setFormValue(t,n)}get allValidators(){let e=this.constructor.validators||[],t=this.validators||[];return[...e,...t]}resetValidity(){this.setCustomValidity(""),this.setValidity({})}updateValidity(){if(this.disabled||this.hasAttribute("disabled")||!this.willValidate){this.resetValidity();return}let e=this.allValidators;if(!e?.length)return;let t={customError:!!this.customError},n=this.validationTarget||this.input||void 0,o="";for(let s of e){let{isValid:r,message:i,invalidKeys:l}=s.checkValidity(this);r||(o||(o=i),l?.length>=0&&l.forEach(a=>t[a]=!0))}o||(o=this.validationMessage),this.setValidity(t,o,n)}};wt.formAssociated=!0;k([E({reflect:!0})],wt.prototype,"name",2);k([E({type:Boolean})],wt.prototype,"disabled",2);k([E({state:!0,attribute:!1})],wt.prototype,"valueHasChanged",2);k([E({state:!0,attribute:!1})],wt.prototype,"hasInteracted",2);k([E({attribute:"custom-error",reflect:!0})],wt.prototype,"customError",2);k([E({attribute:!1,state:!0,type:Object})],wt.prototype,"validity",1);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var th={small:"s",medium:"m",large:"l"},nh=new Set;function Gn(e,t){t in th&&!nh.has(`${e}:${t}`)&&(nh.add(`${e}:${t}`),console.warn(`[${e}] size="${t}" is deprecated. Use size="${th[t]}" instead. The long-form value will be removed in the next major version.`))}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var To=class{constructor(e,...t){this.slotNames=[],this.handleSlotChange=n=>{let o=n.target;(this.slotNames.includes("[default]")&&!o.name||o.name&&this.slotNames.includes(o.name))&&this.host.requestUpdate()},(this.host=e).addController(this),this.slotNames=t}hasDefaultSlot(){return this.host.childNodes?[...this.host.childNodes].some(e=>{if(e.nodeType===Node.TEXT_NODE&&e.textContent.trim()!=="")return!0;if(e.nodeType===Node.ELEMENT_NODE){let t=e;if(t.tagName.toLowerCase()==="wa-visually-hidden")return!1;if(!t.hasAttribute("slot"))return!0}return!1}):!1}hasNamedSlot(e){return this.host.querySelector?.(`:scope > [slot="${e}"]`)!==null}test(e,t){return t&&this.host.didSSR&&!this.host.hasUpdated?!!this.host[t]:e==="[default]"?this.hasDefaultSlot():this.hasNamedSlot(e)}hostConnected(){let e=this.host.shadowRoot;e&&"addEventListener"in e&&e.addEventListener("slotchange",this.handleSlotChange)}hostDisconnected(){let e=this.host.shadowRoot;e&&"removeEventListener"in e&&e.removeEventListener("slotchange",this.handleSlotChange)}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Zn=Le`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var oh=Le`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var wa=Le`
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
 */var Gt=e=>e??Ke;/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var rh=Symbol.for(""),j1=e=>{if(e?.r===rh)return e?._$litStatic$};var uc=(e,...t)=>({_$litStatic$:t.reduce((n,o,s)=>n+(r=>{if(r._$litStatic$!==void 0)return r._$litStatic$;throw Error(`Value passed to 'literal' function must be a 'literal' result: ${r}. Use 'unsafeStatic' to pass non-literal values, but
            take care to ensure page security.`)})(o)+e[s+1],e[0]),r:rh}),sh=new Map,hc=e=>(t,...n)=>{let o=n.length,s,r,i=[],l=[],a,c=0,p=!1;for(;c<o;){for(a=t[c];c<o&&(r=n[c],(s=j1(r))!==void 0);)a+=s+t[++c],p=!0;c!==o&&l.push(r),i.push(a),c++}if(c===o&&i.push(t[o]),p){let d=i.join("$$lit$$");(t=sh.get(d))===void 0&&(i.raw=i,sh.set(d,t=i)),n=l}return e(t,...n)},va=hc(fe),x6=hc(zu),k6=hc(Nu);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var _e=class extends wt{constructor(){super(...arguments),this.assumeInteractionOn=["click"],this.hasSlotController=new To(this,"[default]","start","end"),this.localize=new mt(this),this.invalid=!1,this.isIconButton=!1,this.title="",this.variant="neutral",this.appearance="accent",this.size="m",this.withCaret=!1,this.withStart=!1,this.withEnd=!1,this.disabled=!1,this.loading=!1,this.pill=!1,this.type="button"}static get validators(){return[...super.validators,ga()]}handleSizeChange(){Gn(this.localName,this.size)}constructLightDOMButton(){let e=document.createElement("button");for(let t of this.attributes)t.name!=="style"&&e.setAttribute(t.name,t.value);return e.type=this.type,e.style.position="absolute !important",e.style.width="0 !important",e.style.height="0 !important",e.style.clipPath="inset(50%) !important",e.style.overflow="hidden !important",e.style.whiteSpace="nowrap !important",this.name&&(e.name=this.name),e.value=this.value||"",e}handleClick(e){if(this.disabled||this.loading){e.preventDefault(),e.stopImmediatePropagation();return}if(this.type!=="submit"&&this.type!=="reset"||!this.getForm())return;let n=!1,o=()=>{if(n||(n=!0,window.removeEventListener("click",s),e.defaultPrevented))return;let r=this.constructLightDOMButton();this.parentElement?.append(r),r.click(),r.remove()},s=r=>{r===e&&o()};window.addEventListener("click",s),setTimeout(o)}handleInvalid(){this.dispatchEvent(new ba)}handleLabelSlotChange(){let e=this.labelSlot.assignedNodes({flatten:!0}),t=!1,n=!1,o=!1,s=!1;[...e].forEach(r=>{if(r.nodeType===Node.ELEMENT_NODE){let i=r;i.localName==="wa-icon"?(n=!0,t||(t=i.label!==void 0)):s=!0}else r.nodeType===Node.TEXT_NODE&&(r.textContent?.trim()||"").length>0&&(o=!0)}),this.isIconButton=n&&!o&&!s,this.customStates.set("icon-button",this.isIconButton),this.isIconButton&&!t&&console.warn('Icon buttons must have a label for screen readers. Add <wa-icon label="..."> to remove this warning.',this)}isButton(){return!this.href}isLink(){return!!this.href}handleDisabledChange(){this.customStates.set("disabled",this.disabled),this.updateValidity()}handleHrefChange(){this.customStates.set("link",this.isLink())}handleLoadingChange(){this.customStates.set("loading",this.loading)}setValue(...e){}click(){this.button.click()}focus(e){this.button.focus(e)}blur(){this.button.blur()}render(){let e=this.isLink(),t=e?uc`a`:uc`button`;return va`
      <${t}
        part="base button"
        class=${Ye({button:!0,caret:this.withCaret,disabled:this.disabled,loading:this.loading,rtl:this.localize.dir()==="rtl","has-label":this.hasSlotController.test("[default]"),"has-start":this.hasSlotController.test("start","withStart"),"has-end":this.hasSlotController.test("end","withEnd"),"is-icon-button":this.isIconButton})}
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
        ${this.withCaret?va`
                <wa-icon part="caret" class="caret" library="system" name="chevron-down" variant="solid"></wa-icon>
              `:""}
        ${this.loading?va`<wa-spinner part="spinner"></wa-spinner>`:""}
      </${t}>
    `}};_e.shadowRootOptions={...wt.shadowRootOptions,delegatesFocus:!0};_e.css=[oh,wa,Zn];k([Ee(".button")],_e.prototype,"button",2);k([Ee("slot:not([name])")],_e.prototype,"labelSlot",2);k([at()],_e.prototype,"invalid",2);k([at()],_e.prototype,"isIconButton",2);k([E()],_e.prototype,"title",2);k([E({reflect:!0})],_e.prototype,"variant",2);k([E({reflect:!0})],_e.prototype,"appearance",2);k([E({reflect:!0})],_e.prototype,"size",2);k([Ae("size")],_e.prototype,"handleSizeChange",1);k([E({attribute:"with-caret",type:Boolean,reflect:!0})],_e.prototype,"withCaret",2);k([E({attribute:"with-start",type:Boolean})],_e.prototype,"withStart",2);k([E({attribute:"with-end",type:Boolean})],_e.prototype,"withEnd",2);k([E({type:Boolean})],_e.prototype,"disabled",2);k([E({type:Boolean,reflect:!0})],_e.prototype,"loading",2);k([E({type:Boolean,reflect:!0})],_e.prototype,"pill",2);k([E()],_e.prototype,"type",2);k([E({reflect:!0})],_e.prototype,"name",2);k([E({reflect:!0})],_e.prototype,"value",2);k([E({reflect:!0})],_e.prototype,"href",2);k([E()],_e.prototype,"target",2);k([E()],_e.prototype,"rel",2);k([E()],_e.prototype,"download",2);k([E({attribute:"formaction"})],_e.prototype,"formAction",2);k([E({attribute:"formenctype"})],_e.prototype,"formEnctype",2);k([E({attribute:"formmethod"})],_e.prototype,"formMethod",2);k([E({attribute:"formnovalidate",type:Boolean})],_e.prototype,"formNoValidate",2);k([E({attribute:"formtarget"})],_e.prototype,"formTarget",2);k([Ae("disabled",{waitUntilFirstUpdate:!0})],_e.prototype,"handleDisabledChange",1);k([Ae("href")],_e.prototype,"handleHrefChange",1);k([Ae("loading",{waitUntilFirstUpdate:!0})],_e.prototype,"handleLoadingChange",1);_e=k([We("wa-button")],_e);_e.disableWarning?.("change-in-update");/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ih=Le`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var mc=class extends qe{constructor(){super(...arguments),this.localize=new mt(this)}render(){return fe`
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
    `}};mc.css=ih;mc=k([We("wa-spinner")],mc);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ah=class extends Event{constructor(){super("wa-error",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var lh=class extends Event{constructor(){super("wa-load",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ch=Le`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var fc="",gc="";function Oo(){return fc||(fc=document.querySelector("[data-fa-family]")?.getAttribute("data-fa-family")||"classic"),fc}function qr(){return gc||(gc=document.querySelector("[data-fa-variant]")?.getAttribute("data-fa-variant")||"solid"),gc}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var V1="",bc="";function dh(){return V1.replace(/\/$/,"")}function W1(e){bc=e}function ph(){if(!bc){let e=document.querySelector("[data-fa-kit-code]");e&&W1(e.getAttribute("data-fa-kit-code")||"")}return bc}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var uh="7.3.0";function wc(e,t,n){let o="solid";return t==="chisel"&&(o="chisel-regular"),t==="etch"&&(o="etch-solid"),t==="graphite"&&(o="graphite-thin"),t==="jelly"&&(o="jelly-regular",n==="duo-regular"&&(o="jelly-duo-regular"),n==="fill-regular"&&(o="jelly-fill-regular")),t==="jelly-duo"&&(o="jelly-duo-regular"),t==="jelly-fill"&&(o="jelly-fill-regular"),t==="notdog"&&(n==="solid"&&(o="notdog-solid"),n==="duo-solid"&&(o="notdog-duo-solid")),t==="notdog-duo"&&(o="notdog-duo-solid"),t==="slab"&&((n==="solid"||n==="regular")&&(o="slab-regular"),n==="press-regular"&&(o="slab-press-regular")),t==="slab-press"&&(o="slab-press-regular"),t==="slab-duo"&&(o="slab-duo-regular"),t==="slab-press-duo"&&(o="slab-press-duo-regular"),t==="thumbprint"&&(o="thumbprint-light"),t==="utility"&&(o="utility-semibold"),t==="utility-duo"&&(o="utility-duo-semibold"),t==="utility-fill"&&(o="utility-fill-semibold"),t==="whiteboard"&&(o="whiteboard-semibold"),t==="mosaic"&&(o="mosaic-solid"),t==="pixel"&&(o="pixel-regular"),t==="vellum"&&(o="vellum-solid"),t==="classic"&&(n==="thin"&&(o="thin"),n==="light"&&(o="light"),n==="regular"&&(o="regular"),n==="solid"&&(o="solid")),t==="duotone"&&(n==="thin"&&(o="duotone-thin"),n==="light"&&(o="duotone-light"),n==="regular"&&(o="duotone-regular"),n==="solid"&&(o="duotone")),t==="sharp"&&(n==="thin"&&(o="sharp-thin"),n==="light"&&(o="sharp-light"),n==="regular"&&(o="sharp-regular"),n==="solid"&&(o="sharp-solid")),t==="sharp-duotone"&&(n==="thin"&&(o="sharp-duotone-thin"),n==="light"&&(o="sharp-duotone-light"),n==="regular"&&(o="sharp-duotone-regular"),n==="solid"&&(o="sharp-duotone-solid")),t==="brands"&&(o="brands"),o}function U1(e,t,n){let o=wc(e,t,n),s=dh();if(s)return`${s}/${o}/${e}.svg`;let r=ph();return r.length>0?`https://ka-p.fontawesome.com/releases/v${uh}/svgs/${o}/${e}.svg?token=${encodeURIComponent(r)}`:`https://ka-f.fontawesome.com/releases/v${uh}/svgs/${o}/${e}.svg`}var G1={name:"default",resolver:(e,t,n)=>U1(e,t||Oo(),n||qr()),mutator:(e,t)=>{if(e.hasAttribute("fill")||e.setAttribute("fill","currentColor"),t&&!e.hasAttribute("data-duotone-initialized")){let n=t.family||Oo(),{variant:o}=t;if(n==="duotone"||n==="sharp-duotone"||n==="notdog-duo"||n==="notdog"&&o==="duo-solid"||n==="jelly-duo"||n==="jelly"&&o==="duo-regular"||n==="utility-duo"||n==="slab-duo"||n==="slab-press-duo"||n==="thumbprint"){let s=[...e.querySelectorAll("path")],r=s.find(l=>!l.hasAttribute("opacity")),i=s.find(l=>l.hasAttribute("opacity"));if(!r||!i)return;if(r.setAttribute("data-duotone-primary",""),i.setAttribute("data-duotone-secondary",""),t.swapOpacity&&r&&i){let l=i.getAttribute("opacity")||"0.4";r.style.setProperty("--path-opacity",l),i.style.setProperty("--path-opacity","1")}e.setAttribute("data-duotone-initialized","")}}}},hh=G1;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var mh={};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Z1(e){return`data:image/svg+xml,${encodeURIComponent(e)}`}var Yr={solid:{"align-center":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M352 64c0-17.7-14.3-32-32-32L128 32c-17.7 0-32 14.3-32 32s14.3 32 32 32l192 0c17.7 0 32-14.3 32-32zm96 128c0-17.7-14.3-32-32-32L32 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32zM0 448c0 17.7 14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 416c-17.7 0-32 14.3-32 32zM352 320c0-17.7-14.3-32-32-32l-192 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l192 0c17.7 0 32-14.3 32-32z"/></svg>',"align-justify":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M448 64c0-17.7-14.3-32-32-32L32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l384 0c17.7 0 32-14.3 32-32zm0 256c0-17.7-14.3-32-32-32L32 288c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32zM0 192c0 17.7 14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 160c-17.7 0-32 14.3-32 32zM448 448c0-17.7-14.3-32-32-32L32 416c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32z"/></svg>',"align-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M288 64c0 17.7-14.3 32-32 32L32 96C14.3 96 0 81.7 0 64S14.3 32 32 32l224 0c17.7 0 32 14.3 32 32zm0 256c0 17.7-14.3 32-32 32L32 352c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32zM0 192c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 224c-17.7 0-32-14.3-32-32zM448 448c0 17.7-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"/></svg>',"align-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M448 64c0 17.7-14.3 32-32 32L192 96c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32zm0 256c0 17.7-14.3 32-32 32l-224 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32zM0 192c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 224c-17.7 0-32-14.3-32-32zM448 448c0 17.7-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"/></svg>',"arrow-down":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M169.4 502.6c12.5 12.5 32.8 12.5 45.3 0l160-160c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L224 402.7 224 32c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 370.7-105.4-105.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l160 160z"/></svg>',"arrow-up":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M214.6 9.4c-12.5-12.5-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L160 109.3 160 480c0 17.7 14.3 32 32 32s32-14.3 32-32l0-370.7 105.4 105.4c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-160-160z"/></svg>',"arrow-up-right-from-square":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M320 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l82.7 0-201.4 201.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L448 109.3 448 192c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160c0-17.7-14.3-32-32-32L320 0zM80 96C35.8 96 0 131.8 0 176L0 432c0 44.2 35.8 80 80 80l256 0c44.2 0 80-35.8 80-80l0-80c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 80c0 8.8-7.2 16-16 16L80 448c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l80 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L80 96z"/></svg>',backward:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M236.3 107.1C247.9 96 265 92.9 279.7 99.2C294.4 105.5 304 120 304 136L304 272.3L476.3 107.2C487.9 96 505 92.9 519.7 99.2C534.4 105.5 544 120 544 136L544 504C544 520 534.4 534.5 519.7 540.8C505 547.1 487.9 544 476.3 532.9L304 367.7L304 504C304 520 294.4 534.5 279.7 540.8C265 547.1 247.9 544 236.3 532.9L44.3 348.9C36.5 341.3 32 330.9 32 320C32 309.1 36.5 298.7 44.3 291.1L236.3 107.1z"/></svg>',"backward-step":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M491 100.8C478.1 93.8 462.3 94.5 450 102.6L192 272.1L192 128C192 110.3 177.7 96 160 96C142.3 96 128 110.3 128 128L128 512C128 529.7 142.3 544 160 544C177.7 544 192 529.7 192 512L192 367.9L450 537.5C462.3 545.6 478 546.3 491 539.3C504 532.3 512 518.8 512 504.1L512 136.1C512 121.4 503.9 107.9 491 100.9z"/></svg>',bars:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2026 Fonticons, Inc. --><path d="M0 96C0 78.3 14.3 64 32 64l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 128C14.3 128 0 113.7 0 96zM0 256c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32zM448 416c0 17.7-14.3 32-32 32L32 448c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"/></svg>',"angles-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M77.3 256 214.7 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256zm192 0L406.7 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L269.3 256z"/></svg>',"angles-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M434.7 256 297.3 118.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l160 160c12.5 12.5 12.5 32.8 0 45.3l-160 160c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L434.7 256zm-192 0L105.3 118.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l160 160c12.5 12.5 12.5 32.8 0 45.3l-160 160c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L242.7 256z"/></svg>',bold:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l32 0 0 320-32 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l224 0c70.7 0 128-57.3 128-128 0-46.5-24.8-87.3-62-109.7 18.7-22.3 30-51 30-82.3 0-70.7-57.3-128-128-128L32 32zM288 160c0 35.3-28.7 64-64 64l-96 0 0-128 96 0c35.3 0 64 28.7 64 64zM128 416l0-128 128 0c35.3 0 64 28.7 64 64s-28.7 64-64 64l-128 0z"/></svg>',check:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M434.8 70.1c14.3 10.4 17.5 30.4 7.1 44.7l-256 352c-5.5 7.6-14 12.3-23.4 13.1s-18.5-2.7-25.1-9.3l-128-128c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l101.5 101.5 234-321.7c10.4-14.3 30.4-17.5 44.7-7.1z"/></svg>',"chevron-down":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M201.4 406.6c12.5 12.5 32.8 12.5 45.3 0l192-192c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L224 338.7 54.6 169.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l192 192z"/></svg>',"chevron-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M9.4 233.4c-12.5 12.5-12.5 32.8 0 45.3l192 192c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256 246.6 86.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-192 192z"/></svg>',"chevron-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M311.1 233.4c12.5 12.5 12.5 32.8 0 45.3l-192 192c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L243.2 256 73.9 86.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l192 192z"/></svg>',circle:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z"/></svg>',"closed-captioning":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M64 192C64 156.7 92.7 128 128 128L512 128C547.3 128 576 156.7 576 192L576 448C576 483.3 547.3 512 512 512L128 512C92.7 512 64 483.3 64 448L64 192zM216 272L248 272C252.4 272 256 275.6 256 280C256 293.3 266.7 304 280 304C293.3 304 304 293.3 304 280C304 249.1 278.9 224 248 224L216 224C185.1 224 160 249.1 160 280L160 360C160 390.9 185.1 416 216 416L248 416C278.9 416 304 390.9 304 360C304 346.7 293.3 336 280 336C266.7 336 256 346.7 256 360C256 364.4 252.4 368 248 368L216 368C211.6 368 208 364.4 208 360L208 280C208 275.6 211.6 272 216 272zM384 280C384 275.6 387.6 272 392 272L424 272C428.4 272 432 275.6 432 280C432 293.3 442.7 304 456 304C469.3 304 480 293.3 480 280C480 249.1 454.9 224 424 224L392 224C361.1 224 336 249.1 336 280L336 360C336 390.9 361.1 416 392 416L424 416C454.9 416 480 390.9 480 360C480 346.7 469.3 336 456 336C442.7 336 432 346.7 432 360C432 364.4 428.4 368 424 368L392 368C387.6 368 384 364.4 384 360L384 280z"/></svg>',"closed-captioning-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M39 39.1C48.4 29.7 63.6 29.7 72.9 39.1L161.8 128L512 128C547.3 128 576 156.7 576 192L576 448C576 473.5 561.1 495.4 539.6 505.8L601 567.1C610.4 576.5 610.4 591.7 601 601C591.6 610.3 576.4 610.4 567.1 601L39 73.1C29.7 63.7 29.7 48.5 39 39.1zM384 350.1L384 279.9C384 275.5 387.6 271.9 392 271.9L424 271.9C428.4 271.9 432 275.5 432 279.9C432 293.2 442.7 303.9 456 303.9C469.3 303.9 480 293.2 480 279.9C480 249 454.9 223.9 424 223.9L392 223.9C361.1 223.9 336 249 336 279.9L336 302.1L384 350.1zM445.5 411.6C465.7 403.2 480 383.2 480 359.9C480 346.6 469.3 335.9 456 335.9C442.7 335.9 432 346.6 432 359.9C432 364.3 428.4 367.9 424 367.9L401.8 367.9L445.5 411.6zM162.3 264.1C160.8 269.1 160 274.5 160 280L160 360C160 390.9 185.1 416 216 416L248 416C266.1 416 282.1 407.5 292.4 394.2L410.2 512L128 512C92.7 512 64 483.3 64 448L64 192C64 184.2 65.4 176.7 68 169.8L162.3 264.1zM256.1 357.9C256 358.6 256 359.3 256 360C256 364.4 252.4 368 248 368L216 368C211.6 368 208 364.4 208 360L208 309.8L256.1 357.9z"/></svg>',code:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M360.8 1.2c-17-4.9-34.7 5-39.6 22l-128 448c-4.9 17 5 34.7 22 39.6s34.7-5 39.6-22l128-448c4.9-17-5-34.7-22-39.6zm64.6 136.1c-12.5 12.5-12.5 32.8 0 45.3l73.4 73.4-73.4 73.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l96-96c12.5-12.5 12.5-32.8 0-45.3l-96-96c-12.5-12.5-32.8-12.5-45.3 0zm-274.7 0c-12.5-12.5-32.8-12.5-45.3 0l-96 96c-12.5 12.5-12.5 32.8 0 45.3l96 96c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256 150.6 182.6c12.5-12.5 12.5-32.8 0-45.3z"/></svg>',compress:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M160 64c0-17.7-14.3-32-32-32S96 46.3 96 64l0 64-64 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l96 0c17.7 0 32-14.3 32-32l0-96zM32 320c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0 0 64c0 17.7 14.3 32 32 32s32-14.3 32-32l0-96c0-17.7-14.3-32-32-32l-96 0zM352 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 96c0 17.7 14.3 32 32 32l96 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-64 0 0-64zM320 320c-17.7 0-32 14.3-32 32l0 96c0 17.7 14.3 32 32 32s32-14.3 32-32l0-64 64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-96 0z"/></svg>',ellipsis:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.3.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M96 320C96 289.1 121.1 264 152 264C182.9 264 208 289.1 208 320C208 350.9 182.9 376 152 376C121.1 376 96 350.9 96 320zM264 320C264 289.1 289.1 264 320 264C350.9 264 376 289.1 376 320C376 350.9 350.9 376 320 376C289.1 376 264 350.9 264 320zM488 264C518.9 264 544 289.1 544 320C544 350.9 518.9 376 488 376C457.1 376 432 350.9 432 320C432 289.1 457.1 264 488 264z"/></svg>',"ellipsis-vertical":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M320 208C289.1 208 264 182.9 264 152C264 121.1 289.1 96 320 96C350.9 96 376 121.1 376 152C376 182.9 350.9 208 320 208zM320 432C350.9 432 376 457.1 376 488C376 518.9 350.9 544 320 544C289.1 544 264 518.9 264 488C264 457.1 289.1 432 320 432zM376 320C376 350.9 350.9 376 320 376C289.1 376 264 350.9 264 320C264 289.1 289.1 264 320 264C350.9 264 376 289.1 376 320z"/></svg>',eraser:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M178.5 416l123 0 65.3-65.3-173.5-173.5-126.7 126.7 112 112zM224 480l-45.5 0c-17 0-33.3-6.7-45.3-18.7L17 345C6.1 334.1 0 319.4 0 304s6.1-30.1 17-41L263 17C273.9 6.1 288.6 0 304 0s30.1 6.1 41 17L527 199c10.9 10.9 17 25.6 17 41s-6.1 30.1-17 41l-135 135 120 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-288 0z"/></svg>',expand:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 96C110.3 96 96 110.3 96 128L96 224C96 241.7 110.3 256 128 256C145.7 256 160 241.7 160 224L160 160L224 160C241.7 160 256 145.7 256 128C256 110.3 241.7 96 224 96L128 96zM160 416C160 398.3 145.7 384 128 384C110.3 384 96 398.3 96 416L96 512C96 529.7 110.3 544 128 544L224 544C241.7 544 256 529.7 256 512C256 494.3 241.7 480 224 480L160 480L160 416zM416 96C398.3 96 384 110.3 384 128C384 145.7 398.3 160 416 160L480 160L480 224C480 241.7 494.3 256 512 256C529.7 256 544 241.7 544 224L544 128C544 110.3 529.7 96 512 96L416 96zM544 416C544 398.3 529.7 384 512 384C494.3 384 480 398.3 480 416L480 480L416 480C398.3 480 384 494.3 384 512C384 529.7 398.3 544 416 544L512 544C529.7 544 544 529.7 544 512L544 416z"/></svg>',eyedropper:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M341.6 29.2l-101.6 101.6-9.4-9.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-9.4-9.4 101.6-101.6c39-39 39-102.2 0-141.1s-102.2-39-141.1 0zM55.4 323.3c-15 15-23.4 35.4-23.4 56.6l0 42.4-26.6 39.9c-8.5 12.7-6.8 29.6 4 40.4s27.7 12.5 40.4 4l39.9-26.6 42.4 0c21.2 0 41.6-8.4 56.6-23.4l109.4-109.4-45.3-45.3-109.4 109.4c-3 3-7.1 4.7-11.3 4.7l-36.1 0 0-36.1c0-4.2 1.7-8.3 4.7-11.3l109.4-109.4-45.3-45.3-109.4 109.4z"/></svg>',"fill-drip":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M309.7 71.6l-64.4 64.4 33.4 33.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0l-33.4-33.4-96.4 96.4c-2.9 2.9-5.1 6.5-6.3 10.3l321.5 0 53.7-53.7c4.9-4.9 7.6-11.5 7.6-18.3s-2.7-13.5-7.6-18.3L346.3 71.6C341.5 66.7 334.9 64 328 64s-13.5 2.7-18.3 7.6zM58.3 232.4l96.4-96.4-49.4-49.4c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0L200 90.7 264.4 26.3C281.3 9.5 304.1 0 328 0s46.7 9.5 63.6 26.3L517.7 152.4C534.5 169.3 544 192.1 544 216s-9.5 46.7-26.3 63.6L311.6 485.7C294.7 502.5 271.9 512 248 512s-46.7-9.5-63.6-26.3L58.3 359.6C41.5 342.7 32 319.9 32 296s9.5-46.7 26.3-63.6zM512 544c-35.3 0-64-28.7-64-64 0-25.2 32.6-79.6 51.2-108.7 6-9.4 19.5-9.4 25.5 0 18.7 29.1 51.2 83.5 51.2 108.7 0 35.3-28.7 64-64 64z"/></svg>',film:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 96C0 60.7 28.7 32 64 32l320 0c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96zM48 368l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0c-8.8 0-16 7.2-16 16zm304-16c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0zM48 240l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0c-8.8 0-16 7.2-16 16zm304-16c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0zM48 112l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16L64 96c-8.8 0-16 7.2-16 16zM352 96c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0z"/></svg>',filter:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 64C19.1 64 7.4 71.8 2.4 83.8S.2 109.5 9.4 118.6L192 301.3 192 416c0 8.5 3.4 16.6 9.4 22.6l64 64c9.2 9.2 22.9 11.9 34.9 6.9S320 492.9 320 480l0-178.7 182.6-182.6c9.2-9.2 11.9-22.9 6.9-34.9S492.9 64 480 64L32 64z"/></svg>',font:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M285.1 50.7C279.9 39.3 268.5 32 256 32s-23.9 7.3-29.1 18.7L59.5 416 48 416c-17.7 0-32 14.3-32 32s14.3 32 32 32l88 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-6.1 0 22-48 208.3 0 22 48-6.1 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l88 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-11.5 0-167.4-365.3zM330.8 304L181.2 304 256 140.8 330.8 304z"/></svg>',forward:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M403.7 107.1C392.1 96 375 92.9 360.3 99.2C345.6 105.5 336 120 336 136L336 272.3L163.7 107.2C152.1 96 135 92.9 120.3 99.2C105.6 105.5 96 120 96 136L96 504C96 520 105.6 534.5 120.3 540.8C135 547.1 152.1 544 163.7 532.9L336 367.7L336 504C336 520 345.6 534.5 360.3 540.8C375 547.1 392.1 544 403.7 532.9L595.7 348.9C603.6 341.4 608 330.9 608 320C608 309.1 603.5 298.7 595.7 291.1L403.7 107.1z"/></svg>',file:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M192 64C156.7 64 128 92.7 128 128L128 512C128 547.3 156.7 576 192 576L448 576C483.3 576 512 547.3 512 512L512 234.5C512 217.5 505.3 201.2 493.3 189.2L386.7 82.7C374.7 70.7 358.5 64 341.5 64L192 64zM453.5 240L360 240C346.7 240 336 229.3 336 216L336 122.5L453.5 240z"/></svg>',"file-audio":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM389.8 307.7C380.7 301.4 368.3 303.6 362 312.7C355.7 321.8 357.9 334.2 367 340.5C390.9 357.2 406.4 384.8 406.4 416C406.4 447.2 390.8 474.9 367 491.5C357.9 497.8 355.7 510.3 362 519.3C368.3 528.3 380.8 530.6 389.8 524.3C423.9 500.5 446.4 460.8 446.4 416C446.4 371.2 424 331.5 389.8 307.7zM208 376C199.2 376 192 383.2 192 392L192 440C192 448.8 199.2 456 208 456L232 456L259.2 490C262.2 493.8 266.8 496 271.7 496L272 496C280.8 496 288 488.8 288 480L288 352C288 343.2 280.8 336 272 336L271.7 336C266.8 336 262.2 338.2 259.2 342L232 376L208 376zM336 448.2C336 458.9 346.5 466.4 354.9 459.8C367.8 449.5 376 433.7 376 416C376 398.3 367.8 382.5 354.9 372.2C346.5 365.5 336 373.1 336 383.8L336 448.3z"/></svg>',"file-code":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM282.2 359.6C290.8 349.5 289.7 334.4 279.6 325.8C269.5 317.2 254.4 318.3 245.8 328.4L197.8 384.4C190.1 393.4 190.1 406.6 197.8 415.6L245.8 471.6C254.4 481.7 269.6 482.8 279.6 474.2C289.6 465.6 290.8 450.4 282.2 440.4L247.6 400L282.2 359.6zM394.2 328.4C385.6 318.3 370.4 317.2 360.4 325.8C350.4 334.4 349.2 349.6 357.8 359.6L392.4 400L357.8 440.4C349.2 450.5 350.3 465.6 360.4 474.2C370.5 482.8 385.6 481.7 394.2 471.6L442.2 415.6C449.9 406.6 449.9 393.4 442.2 384.4L394.2 328.4z"/></svg>',"file-excel":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM292 330.7C284.6 319.7 269.7 316.7 258.7 324C247.7 331.3 244.7 346.3 252 357.3L291.2 416L252 474.7C244.6 485.7 247.6 500.6 258.7 508C269.8 515.4 284.6 512.4 292 501.3L320 459.3L348 501.3C355.4 512.3 370.3 515.3 381.3 508C392.3 500.7 395.3 485.7 388 474.7L348.8 416L388 357.3C395.4 346.3 392.4 331.4 381.3 324C370.2 316.6 355.4 319.6 348 330.7L320 372.7L292 330.7z"/></svg>',"file-image":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM256 320C256 302.3 241.7 288 224 288C206.3 288 192 302.3 192 320C192 337.7 206.3 352 224 352C241.7 352 256 337.7 256 320zM220.6 512L419.4 512C435.2 512 448 499.2 448 483.4C448 476.1 445.2 469 440.1 463.7L343.3 361.9C337.3 355.6 328.9 352 320.1 352L319.8 352C311 352 302.7 355.6 296.6 361.9L199.9 463.7C194.8 469 192 476.1 192 483.4C192 499.2 204.8 512 220.6 512z"/></svg>',"file-pdf":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 64C92.7 64 64 92.7 64 128L64 512C64 547.3 92.7 576 128 576L208 576L208 464C208 428.7 236.7 400 272 400L448 400L448 234.5C448 217.5 441.3 201.2 429.3 189.2L322.7 82.7C310.7 70.7 294.5 64 277.5 64L128 64zM389.5 240L296 240C282.7 240 272 229.3 272 216L272 122.5L389.5 240zM272 444C261 444 252 453 252 464L252 592C252 603 261 612 272 612C283 612 292 603 292 592L292 564L304 564C337.1 564 364 537.1 364 504C364 470.9 337.1 444 304 444L272 444zM304 524L292 524L292 484L304 484C315 484 324 493 324 504C324 515 315 524 304 524zM400 444C389 444 380 453 380 464L380 592C380 603 389 612 400 612L432 612C460.7 612 484 588.7 484 560L484 496C484 467.3 460.7 444 432 444L400 444zM420 572L420 484L432 484C438.6 484 444 489.4 444 496L444 560C444 566.6 438.6 572 432 572L420 572zM508 464L508 592C508 603 517 612 528 612C539 612 548 603 548 592L548 548L576 548C587 548 596 539 596 528C596 517 587 508 576 508L548 508L548 484L576 484C587 484 596 475 596 464C596 453 587 444 576 444L528 444C517 444 508 453 508 464z"/></svg>',"file-powerpoint":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM280 320C266.7 320 256 330.7 256 344L256 488C256 501.3 266.7 512 280 512C293.3 512 304 501.3 304 488L304 464L328 464C367.8 464 400 431.8 400 392C400 352.2 367.8 320 328 320L280 320zM328 416L304 416L304 368L328 368C341.3 368 352 378.7 352 392C352 405.3 341.3 416 328 416z"/></svg>',"file-video":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM208 368L208 464C208 481.7 222.3 496 240 496L336 496C353.7 496 368 481.7 368 464L368 440L403 475C406.2 478.2 410.5 480 415 480C424.4 480 432 472.4 432 463L432 368.9C432 359.5 424.4 351.9 415 351.9C410.5 351.9 406.2 353.7 403 356.9L368 391.9L368 367.9C368 350.2 353.7 335.9 336 335.9L240 335.9C222.3 335.9 208 350.2 208 367.9z"/></svg>',"file-word":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM263.4 338.8C260.5 325.9 247.7 317.7 234.8 320.6C221.9 323.5 213.7 336.3 216.6 349.2L248.6 493.2C250.9 503.7 260 511.4 270.8 512C281.6 512.6 291.4 505.9 294.8 495.6L320 419.9L345.2 495.6C348.6 505.8 358.4 512.5 369.2 512C380 511.5 389.1 503.8 391.4 493.2L423.4 349.2C426.3 336.3 418.1 323.4 405.2 320.6C392.3 317.8 379.4 325.9 376.6 338.8L363.4 398.2L342.8 336.4C339.5 326.6 330.4 320 320 320C309.6 320 300.5 326.6 297.2 336.4L276.6 398.2L263.4 338.8z"/></svg>',"file-zipper":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM192 136C192 149.3 202.7 160 216 160L264 160C277.3 160 288 149.3 288 136C288 122.7 277.3 112 264 112L216 112C202.7 112 192 122.7 192 136zM192 232C192 245.3 202.7 256 216 256L264 256C277.3 256 288 245.3 288 232C288 218.7 277.3 208 264 208L216 208C202.7 208 192 218.7 192 232zM256 304L224 304C206.3 304 192 318.3 192 336L192 384C192 410.5 213.5 432 240 432C266.5 432 288 410.5 288 384L288 336C288 318.3 273.7 304 256 304zM240 368C248.8 368 256 375.2 256 384C256 392.8 248.8 400 240 400C231.2 400 224 392.8 224 384C224 375.2 231.2 368 240 368z"/></svg>',"forward-step":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M21 36.8c12.9-7 28.7-6.3 41 1.8L320 208.1 320 64c0-17.7 14.3-32 32-32s32 14.3 32 32l0 384c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-144.1-258 169.6c-12.3 8.1-28 8.8-41 1.8S0 454.7 0 440L0 72C0 57.3 8.1 43.8 21 36.8z"/></svg>',gauge:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zm320 96c0-26.9-16.5-49.9-40-59.3L280 120c0-13.3-10.7-24-24-24s-24 10.7-24 24l0 172.7c-23.5 9.5-40 32.5-40 59.3 0 35.3 28.7 64 64 64s64-28.7 64-64zM144 176a32 32 0 1 0 0-64 32 32 0 1 0 0 64zm-16 80a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm288 32a32 32 0 1 0 0-64 32 32 0 1 0 0 64zM400 144a32 32 0 1 0 -64 0 32 32 0 1 0 64 0z"/></svg>',gear:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M259.1 73.5C262.1 58.7 275.2 48 290.4 48L350.2 48C365.4 48 378.5 58.7 381.5 73.5L396 143.5C410.1 149.5 423.3 157.2 435.3 166.3L503.1 143.8C517.5 139 533.3 145 540.9 158.2L570.8 210C578.4 223.2 575.7 239.8 564.3 249.9L511 297.3C511.9 304.7 512.3 312.3 512.3 320C512.3 327.7 511.8 335.3 511 342.7L564.4 390.2C575.8 400.3 578.4 417 570.9 430.1L541 481.9C533.4 495 517.6 501.1 503.2 496.3L435.4 473.8C423.3 482.9 410.1 490.5 396.1 496.6L381.7 566.5C378.6 581.4 365.5 592 350.4 592L290.6 592C275.4 592 262.3 581.3 259.3 566.5L244.9 496.6C230.8 490.6 217.7 482.9 205.6 473.8L137.5 496.3C123.1 501.1 107.3 495.1 99.7 481.9L69.8 430.1C62.2 416.9 64.9 400.3 76.3 390.2L129.7 342.7C128.8 335.3 128.4 327.7 128.4 320C128.4 312.3 128.9 304.7 129.7 297.3L76.3 249.8C64.9 239.7 62.3 223 69.8 209.9L99.7 158.1C107.3 144.9 123.1 138.9 137.5 143.7L205.3 166.2C217.4 157.1 230.6 149.5 244.6 143.4L259.1 73.5zM320.3 400C364.5 399.8 400.2 363.9 400 319.7C399.8 275.5 363.9 239.8 319.7 240C275.5 240.2 239.8 276.1 240 320.3C240.2 364.5 276.1 400.2 320.3 400z"/></svg>',"grip-lines":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 288c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 288zm0-128c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 160z"/></svg>',"grip-vertical":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M128 40c0-22.1-17.9-40-40-40L40 0C17.9 0 0 17.9 0 40L0 88c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48zm0 192c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48zM0 424l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40zM320 40c0-22.1-17.9-40-40-40L232 0c-22.1 0-40 17.9-40 40l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48zM192 232l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40zM320 424c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48z"/></svg>',heading:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 64C0 46.3 14.3 32 32 32l96 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-16 0 0 112 224 0 0-112-16 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l96 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-16 0 0 320 16 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-96 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l16 0 0-144-224 0 0 144 16 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-96 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l16 0 0-320-16 0C14.3 96 0 81.7 0 64z"/></svg>',highlighter:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M315 315L473.4 99.9 444.1 70.6 229 229 315 315zm-187 5l0 0 0-71.7c0-15.3 7.2-29.6 19.5-38.6L420.6 8.4C428 2.9 437 0 446.2 0 457.6 0 468.5 4.5 476.6 12.6l54.8 54.8c8.1 8.1 12.6 19 12.6 30.5 0 9.2-2.9 18.2-8.4 25.6L334.4 396.5c-9 12.3-23.4 19.5-38.6 19.5l-71.7 0-25.4 25.4c-12.5 12.5-32.8 12.5-45.3 0l-50.7-50.7c-12.5-12.5-12.5-32.8 0-45.3L128 320zM7 466.3l51.7-51.7 70.6 70.6-19.7 19.7c-4.5 4.5-10.6 7-17 7L24 512c-13.3 0-24-10.7-24-24l0-4.7c0-6.4 2.5-12.5 7-17z"/></svg>',image:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M64 32C28.7 32 0 60.7 0 96L0 416c0 35.3 28.7 64 64 64l320 0c35.3 0 64-28.7 64-64l0-320c0-35.3-28.7-64-64-64L64 32zm64 80a48 48 0 1 1 0 96 48 48 0 1 1 0-96zM272 224c8.4 0 16.1 4.4 20.5 11.5l88 144c4.5 7.4 4.7 16.7 .5 24.3S368.7 416 360 416L88 416c-8.9 0-17.2-5-21.3-12.9s-3.5-17.5 1.6-24.8l56-80c4.5-6.4 11.8-10.2 19.7-10.2s15.2 3.8 19.7 10.2l26.4 37.8 61.4-100.5c4.4-7.1 12.1-11.5 20.5-11.5z"/></svg>',indent:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 64C0 46.3 14.3 32 32 32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 96C14.3 96 0 81.7 0 64zM192 192c0-17.7 14.3-32 32-32l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32zm32 96l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zM0 448c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32zM127.8 268.6L25.8 347.9C15.3 356.1 0 348.6 0 335.3L0 176.7c0-13.3 15.3-20.8 25.8-12.6l101.9 79.3c8.2 6.4 8.2 18.9 0 25.3z"/></svg>',indeterminate:'<svg part="indeterminate-icon" class="icon" viewBox="0 0 16 16"><g stroke="none" stroke-width="1" fill="none" fill-rule="evenodd" stroke-linecap="round"><g stroke="currentColor" stroke-width="2"><g transform="translate(2.285714 6.857143)"><path d="M10.2857143,1.14285714 L1.14285714,1.14285714"/></g></g></g></svg>',italic:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 64c0-17.7 14.3-32 32-32l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-58.7 0-133.3 320 64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l58.7 0 133.3-320-64 0c-17.7 0-32-14.3-32-32z"/></svg>',link:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M419.5 96c-16.6 0-32.7 4.5-46.8 12.7-15.8-16-34.2-29.4-54.5-39.5 28.2-24 64.1-37.2 101.3-37.2 86.4 0 156.5 70 156.5 156.5 0 41.5-16.5 81.3-45.8 110.6l-71.1 71.1c-29.3 29.3-69.1 45.8-110.6 45.8-86.4 0-156.5-70-156.5-156.5 0-1.5 0-3 .1-4.5 .5-17.7 15.2-31.6 32.9-31.1s31.6 15.2 31.1 32.9c0 .9 0 1.8 0 2.6 0 51.1 41.4 92.5 92.5 92.5 24.5 0 48-9.7 65.4-27.1l71.1-71.1c17.3-17.3 27.1-40.9 27.1-65.4 0-51.1-41.4-92.5-92.5-92.5zM275.2 173.3c-1.9-.8-3.8-1.9-5.5-3.1-12.6-6.5-27-10.2-42.1-10.2-24.5 0-48 9.7-65.4 27.1L91.1 258.2c-17.3 17.3-27.1 40.9-27.1 65.4 0 51.1 41.4 92.5 92.5 92.5 16.5 0 32.6-4.4 46.7-12.6 15.8 16 34.2 29.4 54.6 39.5-28.2 23.9-64 37.2-101.3 37.2-86.4 0-156.5-70-156.5-156.5 0-41.5 16.5-81.3 45.8-110.6l71.1-71.1c29.3-29.3 69.1-45.8 110.6-45.8 86.6 0 156.5 70.6 156.5 156.9 0 1.3 0 2.6 0 3.9-.4 17.7-15.1 31.6-32.8 31.2s-31.6-15.1-31.2-32.8c0-.8 0-1.5 0-2.3 0-33.7-18-63.3-44.8-79.6z"/></svg>',"link-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-122-122c4.2-3.4 8.3-7.1 12.1-10.9l71.1-71.1c29.3-29.3 45.8-69.1 45.8-110.6 0-86.4-70-156.5-156.5-156.5-37.3 0-73.1 13.3-101.3 37.2 20.3 10.1 38.7 23.5 54.5 39.5 14.1-8.3 30.2-12.7 46.8-12.7 51.1 0 92.5 41.4 92.5 92.5 0 24.5-9.7 48-27.1 65.4l-71.1 71.1c-3.9 3.9-8.1 7.4-12.6 10.5l-47.5-47.5c16.5-.9 29.7-14.4 30.2-31.1 0-1.3 0-2.6 0-3.9 0-86.3-69.9-156.9-156.5-156.9-19.2 0-37.9 3.5-55.5 10.2L41-24.9zM225.9 160c.6 0 1.1 0 1.7 0 15.1 0 29.5 3.7 42.1 10.2 1.8 1.2 3.6 2.3 5.5 3.1 26.8 16.3 44.8 45.9 44.8 79.6 0 .4 0 .8 0 1.2L225.9 160zM346.2 416L192 261.8c1.2 84.6 69.6 152.9 154.1 154.1zM139.7 209.5l-45.3-45.3-48.6 48.6c-29.3 29.3-45.8 69.1-45.8 110.6 0 86.4 70 156.5 156.5 156.5 37.2 0 73.1-13.3 101.3-37.2-20.3-10.1-38.8-23.5-54.6-39.5-14 8.2-30.1 12.6-46.7 12.6-51.1 0-92.5-41.4-92.5-92.5 0-24.5 9.7-48 27.1-65.4l48.6-48.6z"/></svg>',"list-ol":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 72C0 58.8 10.7 48 24 48l48 0c13.3 0 24 10.7 24 24l0 104 24 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-96 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l24 0 0-80-24 0C10.7 96 0 85.3 0 72zM30.4 301.2C41.8 292.6 55.7 288 70 288l4.9 0c33.7 0 61.1 27.4 61.1 61.1 0 19.6-9.4 37.9-25.2 49.4l-24 17.5 33.2 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-90.7 0C13.1 464 0 450.9 0 434.7 0 425.3 4.5 416.5 12.1 411l70.5-51.3c3.4-2.5 5.4-6.4 5.4-10.6 0-7.2-5.9-13.1-13.1-13.1L70 336c-3.9 0-7.7 1.3-10.8 3.6L38.4 355.2c-10.6 8-25.6 5.8-33.6-4.8S-1 324.8 9.6 316.8l20.8-15.6zM224 64l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zm0 160l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zm0 160l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32z"/></svg>',"list-ul":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 144a48 48 0 1 0 0-96 48 48 0 1 0 0 96zM192 64c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L192 64zm0 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-288 0zm0 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-288 0zM48 464a48 48 0 1 0 0-96 48 48 0 1 0 0 96zM96 256a48 48 0 1 0 -96 0 48 48 0 1 0 96 0z"/></svg>',"magnifying-glass":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM208 352a144 144 0 1 0 0-288 144 144 0 1 0 0 288z"/></svg>',"magnifying-glass-minus":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2026 Fonticons, Inc. --><path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM136 184c-13.3 0-24 10.7-24 24s10.7 24 24 24l144 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-144 0z"/></svg>',"magnifying-glass-plus":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2026 Fonticons, Inc. --><path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM208 112c-13.3 0-24 10.7-24 24l0 48-48 0c-13.3 0-24 10.7-24 24s10.7 24 24 24l48 0 0 48c0 13.3 10.7 24 24 24s24-10.7 24-24l0-48 48 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-48 0 0-48c0-13.3-10.7-24-24-24z"/></svg>',minus:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M0 256c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32z"/></svg>',outdent:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M.4 64c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-384 0C14.8 96 .4 81.7 .4 64zm192 128c0-17.7 14.3-32 32-32l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32zm32 96l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zM.4 448c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-384 0c-17.7 0-32-14.3-32-32zM.7 268.6c-8.2-6.4-8.2-18.9 0-25.3l101.9-79.3c10.5-8.2 25.8-.7 25.8 12.6l0 158.6c0 13.3-15.3 20.8-25.8 12.6L.7 268.6z"/></svg>',palette:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M512 256c0 .9 0 1.8 0 2.7-.4 36.5-33.6 61.3-70.1 61.3L344 320c-26.5 0-48 21.5-48 48 0 3.4 .4 6.7 1 9.9 2.1 10.2 6.5 20 10.8 29.9 6.1 13.8 12.1 27.5 12.1 42 0 31.8-21.6 60.7-53.4 62-3.5 .1-7 .2-10.6 .2-141.4 0-256-114.6-256-256S114.6 0 256 0 512 114.6 512 256zM128 288a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm0-96a32 32 0 1 0 0-64 32 32 0 1 0 0 64zM288 96a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm96 96a32 32 0 1 0 0-64 32 32 0 1 0 0 64z"/></svg>',paragraph:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M160 0L416 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-32 0 0 416c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-416-48 0 0 416c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-160-48 0C71.6 320 0 248.4 0 160S71.6 0 160 0z"/></svg>',paste:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M64 0C28.7 0 0 28.7 0 64L0 384c0 35.3 28.7 64 64 64l112 0 0-224c0-61.9 50.1-112 112-112l64 0 0-48c0-35.3-28.7-64-64-64L64 0zM248 112l-144 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l144 0c13.3 0 24 10.7 24 24s-10.7 24-24 24zm40 48c-35.3 0-64 28.7-64 64l0 224c0 35.3 28.7 64 64 64l160 0c35.3 0 64-28.7 64-64l0-165.5c0-17-6.7-33.3-18.7-45.3l-58.5-58.5c-12-12-28.3-18.7-45.3-18.7L288 160z"/></svg>',pause:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M48 32C21.5 32 0 53.5 0 80L0 432c0 26.5 21.5 48 48 48l64 0c26.5 0 48-21.5 48-48l0-352c0-26.5-21.5-48-48-48L48 32zm224 0c-26.5 0-48 21.5-48 48l0 352c0 26.5 21.5 48 48 48l64 0c26.5 0 48-21.5 48-48l0-352c0-26.5-21.5-48-48-48l-64 0z"/></svg>',"picture-in-picture":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M448 32c35.3 0 64 28.7 64 64l0 112-64 0 0-112-384 0 0 320 144 0 0 64-144 0-6.5-.3c-30.1-3.1-54.1-27-57.1-57.1L0 416 0 96C0 62.9 25.2 35.6 57.5 32.3L64 32 448 32zm16 224c26.5 0 48 21.5 48 48l0 128c0 26.5-21.5 48-48 48l-160 0c-26.5 0-48-21.5-48-48l0-128c0-26.5 21.5-48 48-48l160 0z"/></svg>',play:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M91.2 36.9c-12.4-6.8-27.4-6.5-39.6 .7S32 57.9 32 72l0 368c0 14.1 7.5 27.2 19.6 34.4s27.2 7.5 39.6 .7l336-184c12.8-7 20.8-20.5 20.8-35.1s-8-28.1-20.8-35.1l-336-184z"/></svg>',"play-circle":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zM188.3 147.1c-7.6 4.2-12.3 12.3-12.3 20.9l0 176c0 8.7 4.7 16.7 12.3 20.9s16.8 4.1 24.3-.5l144-88c7.1-4.4 11.5-12.1 11.5-20.5s-4.4-16.1-11.5-20.5l-144-88c-7.4-4.5-16.7-4.7-24.3-.5z"/></svg>',plus:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M352 128C352 110.3 337.7 96 320 96C302.3 96 288 110.3 288 128L288 288L128 288C110.3 288 96 302.3 96 320C96 337.7 110.3 352 128 352L288 352L288 512C288 529.7 302.3 544 320 544C337.7 544 352 529.7 352 512L352 352L512 352C529.7 352 544 337.7 544 320C544 302.3 529.7 288 512 288L352 288L352 128z"/></svg>',"quote-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 216C0 149.7 53.7 96 120 96l8 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-8 0c-30.9 0-56 25.1-56 56l0 8 64 0c35.3 0 64 28.7 64 64l0 64c0 35.3-28.7 64-64 64l-64 0c-35.3 0-64-28.7-64-64L0 216zm256 0c0-66.3 53.7-120 120-120l8 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-8 0c-30.9 0-56 25.1-56 56l0 8 64 0c35.3 0 64 28.7 64 64l0 64c0 35.3-28.7 64-64 64l-64 0c-35.3 0-64-28.7-64-64l0-136z"/></svg>',"rotate-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M24 192l144 0c9.7 0 18.5-5.8 22.2-14.8s1.7-19.3-5.2-26.2l-46.7-46.7c75.3-58.6 184.3-53.3 253.5 15.9 75 75 75 196.5 0 271.5s-196.5 75-271.5 0c-10.2-10.2-19-21.3-26.4-33-9.5-14.9-29.3-19.3-44.2-9.8s-19.3 29.3-9.8 44.2C49.7 408.7 61.4 423.5 75 437 175 537 337 537 437 437S537 175 437 75C342.8-19.3 193.3-24.7 92.7 58.8L41 7C34.1 .2 23.8-1.9 14.8 1.8S0 14.3 0 24L0 168c0 13.3 10.7 24 24 24z"/></svg>',"rotate-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M488 192l-144 0c-9.7 0-18.5-5.8-22.2-14.8s-1.7-19.3 5.2-26.2l46.7-46.7c-75.3-58.6-184.3-53.3-253.5 15.9-75 75-75 196.5 0 271.5s196.5 75 271.5 0c8.2-8.2 15.5-16.9 21.9-26.1 10.1-14.5 30.1-18 44.6-7.9s18 30.1 7.9 44.6c-8.5 12.2-18.2 23.8-29.1 34.7-100 100-262.1 100-362 0S-25 175 75 75c94.3-94.3 243.7-99.6 344.3-16.2L471 7c6.9-6.9 17.2-8.9 26.2-5.2S512 14.3 512 24l0 144c0 13.3-10.7 24-24 24z"/></svg>',star:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M309.5-18.9c-4.1-8-12.4-13.1-21.4-13.1s-17.3 5.1-21.4 13.1L193.1 125.3 33.2 150.7c-8.9 1.4-16.3 7.7-19.1 16.3s-.5 18 5.8 24.4l114.4 114.5-25.2 159.9c-1.4 8.9 2.3 17.9 9.6 23.2s16.9 6.1 25 2L288.1 417.6 432.4 491c8 4.1 17.7 3.3 25-2s11-14.2 9.6-23.2L441.7 305.9 556.1 191.4c6.4-6.4 8.6-15.8 5.8-24.4s-10.1-14.9-19.1-16.3L383 125.3 309.5-18.9z"/></svg>',strikethrough:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M96 157.5C96 88.2 152.2 32 221.5 32L368 32c17.7 0 32 14.3 32 32s-14.3 32-32 32L221.5 96c-34 0-61.5 27.5-61.5 61.5 0 31 23.1 57.2 53.9 61l44.1 5.5 222 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32s14.3-32 32-32l83.1 0C103 204.6 96 181.8 96 157.5zM349.2 336l65.5 0c.9 6.1 1.4 12.2 1.4 18.5 0 69.3-56.2 125.5-125.5 125.5L144 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l146.5 0c34 0 61.5-27.5 61.5-61.5 0-6.4-1-12.7-2.8-18.5z"/></svg>',subscript:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M96 64C78.3 64 64 78.3 64 96s14.3 32 32 32l15.3 0 89.6 128-89.6 128-15.3 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l32 0c10.4 0 20.2-5.1 26.2-13.6L240 311.8 325.8 434.4c6 8.6 15.8 13.6 26.2 13.6l32 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-15.3 0-89.6-128 89.6-128 15.3 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-32 0c-10.4 0-20.2 5.1-26.2 13.6L240 200.2 154.2 77.6C148.2 69.1 138.4 64 128 64L96 64zM544 320c0-11.1-5.7-21.4-15.2-27.2s-21.2-6.4-31.1-1.4l-32 16c-15.8 7.9-22.2 27.1-14.3 42.9 5.6 11.2 16.9 17.7 28.6 17.7l0 80c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l0-128z"/></svg>',superscript:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M544 32c0-11.1-5.7-21.4-15.2-27.2s-21.2-6.4-31.1-1.4l-32 16C449.9 27.3 443.5 46.5 451.4 62.3 457 73.5 468.3 80 480 80l0 80c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l0-128zM96 64C78.3 64 64 78.3 64 96s14.3 32 32 32l15.3 0 89.6 128-89.6 128-15.3 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l32 0c10.4 0 20.2-5.1 26.2-13.6L240 311.8 325.8 434.4c6 8.6 15.8 13.6 26.2 13.6l32 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-15.3 0-89.6-128 89.6-128 15.3 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-32 0c-10.4 0-20.2 5.1-26.2 13.6L240 200.2 154.2 77.6C148.2 69.1 138.4 64 128 64L96 64z"/></svg>',table:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M384 32c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64l-320 0-6.5-.3C25.2 476.4 0 449.1 0 416L0 96C0 60.7 28.7 32 64 32l320 0zM64 320l0 96 128 0 0-96-128 0zm192 0l0 96 128 0 0-96-128 0zM64 256l128 0 0-96-128 0 0 96zm192 0l128 0 0-96-128 0 0 96z"/></svg>',"table-cells":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M384 96l0 64-64 0 0-64 64 0zm0 128l0 64-64 0 0-64 64 0zm0 128l0 64-64 0 0-64 64 0zM256 288l-64 0 0-64 64 0 0 64zm-64 64l64 0 0 64-64 0 0-64zm-64-64l-64 0 0-64 64 0 0 64zM64 352l64 0 0 64-64 0 0-64zm0-192l0-64 64 0 0 64-64 0zm128 0l0-64 64 0 0 64-64 0zM64 32C28.7 32 0 60.7 0 96L0 416c0 35.3 28.7 64 64 64l320 0c35.3 0 64-28.7 64-64l0-320c0-35.3-28.7-64-64-64L64 32z"/></svg>',"table-cells-large":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M384 96l-128 0 0 128 128 0 0-128zm64 128l0 192c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96C0 60.7 28.7 32 64 32l320 0c35.3 0 64 28.7 64 64l0 128zM64 288l0 128 128 0 0-128-128 0zm128-64l0-128-128 0 0 128 128 0zm64 64l0 128 128 0 0-128-128 0z"/></svg>',"table-columns":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 96C0 60.7 28.7 32 64 32l320 0c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96zm64 64l0 256 128 0 0-256-128 0zm320 0l-128 0 0 256 128 0 0-256z"/></svg>',"text-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9L322.7 256.9 368.2 96 471 96 465 120.2c-4.3 17.1 6.1 34.5 23.3 38.8s34.5-6.1 38.8-23.3l11-44.1C545.6 61.3 522.7 32 491.5 32l-319 0c-19.8 0-37.3 12.1-44.5 30.1l-87-87zM180.4 114.5l4.6-18.5 116.7 0-30.8 109-90.5-90.5zM241 310.8L211.3 416 160 416c-17.7 0-32 14.3-32 32s14.3 32 32 32l160 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-42.2 0 15.1-53.3-51.9-51.9z"/></svg>',thumbtack:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 32C32 14.3 46.3 0 64 0L320 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-29.5 0 10.3 134.1c37.1 21.2 65.8 56.4 78.2 99.7l3.8 13.4c2.8 9.7 .8 20-5.2 28.1S362 352 352 352L32 352c-10 0-19.5-4.7-25.5-12.7s-8-18.4-5.2-28.1L5 297.8c12.4-43.3 41-78.5 78.2-99.7L93.5 64 64 64C46.3 64 32 49.7 32 32zM160 400l64 0 0 112c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-112z"/></svg>',trash:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M136.7 5.9L128 32 32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-96 0-8.7-26.1C306.9-7.2 294.7-16 280.9-16L167.1-16c-13.8 0-26 8.8-30.4 21.9zM416 144L32 144 53.1 467.1C54.7 492.4 75.7 512 101 512L347 512c25.3 0 46.3-19.6 47.9-44.9L416 144z"/></svg>',underline:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 32C0 14.3 14.3 0 32 0L96 0c17.7 0 32 14.3 32 32S113.7 64 96 64l0 160c0 53 43 96 96 96s96-43 96-96l0-160c-17.7 0-32-14.3-32-32S270.3 0 288 0l64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l0 160c0 88.4-71.6 160-160 160S32 312.4 32 224L32 64C14.3 64 0 49.7 0 32zM0 480c0-17.7 14.3-32 32-32l320 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 512c-17.7 0-32-14.3-32-32z"/></svg>',"up-down":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M406.6 502.6l96-96c9.2-9.2 11.9-22.9 6.9-34.9S492.9 352 480 352l-64 0 0-320c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 320-64 0c-12.9 0-24.6 7.8-29.6 19.8s-2.2 25.7 6.9 34.9l96 96c12.5 12.5 32.8 12.5 45.3 0zM150.6 9.4c-12.5-12.5-32.8-12.5-45.3 0l-96 96c-9.2 9.2-11.9 22.9-6.9 34.9S19.1 160 32 160l64 0 0 320c0 17.7 14.3 32 32 32s32-14.3 32-32l0-320 64 0c12.9 0 24.6-7.8 29.6-19.8s2.2-25.7-6.9-34.9l-96-96z"/></svg>',upload:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M352 173.3L352 384C352 401.7 337.7 416 320 416C302.3 416 288 401.7 288 384L288 173.3L246.6 214.7C234.1 227.2 213.8 227.2 201.3 214.7C188.8 202.2 188.8 181.9 201.3 169.4L297.3 73.4C309.8 60.9 330.1 60.9 342.6 73.4L438.6 169.4C451.1 181.9 451.1 202.2 438.6 214.7C426.1 227.2 405.8 227.2 393.3 214.7L352 173.3zM320 464C364.2 464 400 428.2 400 384L480 384C515.3 384 544 412.7 544 448L544 480C544 515.3 515.3 544 480 544L160 544C124.7 544 96 515.3 96 480L96 448C96 412.7 124.7 384 160 384L240 384C240 428.2 275.8 464 320 464zM464 488C477.3 488 488 477.3 488 464C488 450.7 477.3 440 464 440C450.7 440 440 450.7 440 464C440 477.3 450.7 488 464 488z"/></svg>',user:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M224 248a120 120 0 1 0 0-240 120 120 0 1 0 0 240zm-29.7 56C95.8 304 16 383.8 16 482.3 16 498.7 29.3 512 45.7 512l356.6 0c16.4 0 29.7-13.3 29.7-29.7 0-98.5-79.8-178.3-178.3-178.3l-59.4 0z"/></svg>',volume:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM441.1 107c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C443.3 170.7 464 210.9 464 256s-20.7 85.3-53.2 111.8c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5c43.2-35.2 70.9-88.9 70.9-149s-27.7-113.8-70.9-149zm-60.5 74.5c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C361.1 227.6 368 241 368 256s-6.9 28.4-17.7 37.3c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5C402.1 312.9 416 286.1 416 256s-13.9-56.9-35.5-74.5z"/></svg>',"volume-low":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM380.6 181.5c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C361.1 227.6 368 241 368 256s-6.9 28.4-17.7 37.3c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5C402.1 312.9 416 286.1 416 256s-13.9-56.9-35.5-74.5z"/></svg>',"volume-xmark":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM367 175c-9.4 9.4-9.4 24.6 0 33.9l47 47-47 47c-9.4 9.4-9.4 24.6 0 33.9s24.6 9.4 33.9 0l47-47 47 47c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-47-47 47-47c9.4-9.4 9.4-24.6 0-33.9s-24.6-9.4-33.9 0l-47 47-47-47c-9.4-9.4-24.6-9.4-33.9 0z"/></svg>',xmark:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M55.1 73.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L147.2 256 9.9 393.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192.5 301.3 329.9 438.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.8 256 375.1 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192.5 210.7 55.1 73.4z"/></svg>'},regular:{calendar:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M216 64C229.3 64 240 74.7 240 88L240 128L400 128L400 88C400 74.7 410.7 64 424 64C437.3 64 448 74.7 448 88L448 128L480 128C515.3 128 544 156.7 544 192L544 480C544 515.3 515.3 544 480 544L160 544C124.7 544 96 515.3 96 480L96 192C96 156.7 124.7 128 160 128L192 128L192 88C192 74.7 202.7 64 216 64zM216 176L160 176C151.2 176 144 183.2 144 192L144 240L496 240L496 192C496 183.2 488.8 176 480 176L216 176zM144 288L144 480C144 488.8 151.2 496 160 496L480 496C488.8 496 496 488.8 496 480L496 288L144 288z"/></svg>',"circle-question":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M464 256a208 208 0 1 0 -416 0 208 208 0 1 0 416 0zM0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zm256-80c-17.7 0-32 14.3-32 32 0 13.3-10.7 24-24 24s-24-10.7-24-24c0-44.2 35.8-80 80-80s80 35.8 80 80c0 47.2-36 67.2-56 74.5l0 3.8c0 13.3-10.7 24-24 24s-24-10.7-24-24l0-8.1c0-20.5 14.8-35.2 30.1-40.2 6.4-2.1 13.2-5.5 18.2-10.3 4.3-4.2 7.7-10 7.7-19.6 0-17.7-14.3-32-32-32zM224 368a32 32 0 1 1 64 0 32 32 0 1 1 -64 0z"/></svg>',"circle-xmark":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M256 48a208 208 0 1 1 0 416 208 208 0 1 1 0-416zm0 464a256 256 0 1 0 0-512 256 256 0 1 0 0 512zM167 167c-9.4 9.4-9.4 24.6 0 33.9l55 55-55 55c-9.4 9.4-9.4 24.6 0 33.9s24.6 9.4 33.9 0l55-55 55 55c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-55-55 55-55c9.4-9.4 9.4-24.6 0-33.9s-24.6-9.4-33.9 0l-55 55-55-55c-9.4-9.4-24.6-9.4-33.9 0z"/></svg>',clock:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M528 320C528 434.9 434.9 528 320 528C205.1 528 112 434.9 112 320C112 205.1 205.1 112 320 112C434.9 112 528 205.1 528 320zM64 320C64 461.4 178.6 576 320 576C461.4 576 576 461.4 576 320C576 178.6 461.4 64 320 64C178.6 64 64 178.6 64 320zM296 184L296 320C296 328 300 335.5 306.7 340L402.7 404C413.7 411.4 428.6 408.4 436 397.3C443.4 386.2 440.4 371.4 429.3 364L344 307.2L344 184C344 170.7 333.3 160 320 160C306.7 160 296 170.7 296 184z"/></svg>',copy:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M384 336l-192 0c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l133.5 0c4.2 0 8.3 1.7 11.3 4.7l58.5 58.5c3 3 4.7 7.1 4.7 11.3L400 320c0 8.8-7.2 16-16 16zM192 384l192 0c35.3 0 64-28.7 64-64l0-197.5c0-17-6.7-33.3-18.7-45.3L370.7 18.7C358.7 6.7 342.5 0 325.5 0L192 0c-35.3 0-64 28.7-64 64l0 256c0 35.3 28.7 64 64 64zM64 128c-35.3 0-64 28.7-64 64L0 448c0 35.3 28.7 64 64 64l192 0c35.3 0 64-28.7 64-64l0-16-48 0 0 16c0 8.8-7.2 16-16 16L64 464c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l16 0 0-48-16 0z"/></svg>',eye:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M288 80C222.8 80 169.2 109.6 128.1 147.7 89.6 183.5 63 226 49.4 256 63 286 89.6 328.5 128.1 364.3 169.2 402.4 222.8 432 288 432s118.8-29.6 159.9-67.7C486.4 328.5 513 286 526.6 256 513 226 486.4 183.5 447.9 147.7 406.8 109.6 353.2 80 288 80zM95.4 112.6C142.5 68.8 207.2 32 288 32s145.5 36.8 192.6 80.6c46.8 43.5 78.1 95.4 93 131.1 3.3 7.9 3.3 16.7 0 24.6-14.9 35.7-46.2 87.7-93 131.1-47.1 43.7-111.8 80.6-192.6 80.6S142.5 443.2 95.4 399.4c-46.8-43.5-78.1-95.4-93-131.1-3.3-7.9-3.3-16.7 0-24.6 14.9-35.7 46.2-87.7 93-131.1zM288 336c44.2 0 80-35.8 80-80 0-29.6-16.1-55.5-40-69.3-1.4 59.7-49.6 107.9-109.3 109.3 13.8 23.9 39.7 40 69.3 40zm-79.6-88.4c2.5 .3 5 .4 7.6 .4 35.3 0 64-28.7 64-64 0-2.6-.2-5.1-.4-7.6-37.4 3.9-67.2 33.7-71.1 71.1zm45.6-115c10.8-3 22.2-4.5 33.9-4.5 8.8 0 17.5 .9 25.8 2.6 .3 .1 .5 .1 .8 .2 57.9 12.2 101.4 63.7 101.4 125.2 0 70.7-57.3 128-128 128-61.6 0-113-43.5-125.2-101.4-1.8-8.6-2.8-17.5-2.8-26.6 0-11 1.4-21.8 4-32 .2-.7 .3-1.3 .5-1.9 11.9-43.4 46.1-77.6 89.5-89.5z"/></svg>',"eye-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-96.4-96.4c2.7-2.4 5.4-4.8 8-7.2 46.8-43.5 78.1-95.4 93-131.1 3.3-7.9 3.3-16.7 0-24.6-14.9-35.7-46.2-87.7-93-131.1-47.1-43.7-111.8-80.6-192.6-80.6-56.8 0-105.6 18.2-146 44.2L41-24.9zM176.9 111.1c32.1-18.9 69.2-31.1 111.1-31.1 65.2 0 118.8 29.6 159.9 67.7 38.5 35.7 65.1 78.3 78.6 108.3-13.6 30-40.2 72.5-78.6 108.3-3.1 2.8-6.2 5.6-9.4 8.4L393.8 328c14-20.5 22.2-45.3 22.2-72 0-70.7-57.3-128-128-128-26.7 0-51.5 8.2-72 22.2l-39.1-39.1zm182 182l-108-108c11.1-5.8 23.7-9.1 37.1-9.1 44.2 0 80 35.8 80 80 0 13.4-3.3 26-9.1 37.1zM103.4 173.2l-34-34c-32.6 36.8-55 75.8-66.9 104.5-3.3 7.9-3.3 16.7 0 24.6 14.9 35.7 46.2 87.7 93 131.1 47.1 43.7 111.8 80.6 192.6 80.6 37.3 0 71.2-7.9 101.5-20.6L352.2 422c-20 6.4-41.4 10-64.2 10-65.2 0-118.8-29.6-159.9-67.7-38.5-35.7-65.1-78.3-78.6-108.3 10.4-23.1 28.6-53.6 54-82.8z"/></svg>',star:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M288.1-32c9 0 17.3 5.1 21.4 13.1L383 125.3 542.9 150.7c8.9 1.4 16.3 7.7 19.1 16.3s.5 18-5.8 24.4L441.7 305.9 467 465.8c1.4 8.9-2.3 17.9-9.6 23.2s-17 6.1-25 2L288.1 417.6 143.8 491c-8 4.1-17.7 3.3-25-2s-11-14.2-9.6-23.2L134.4 305.9 20 191.4c-6.4-6.4-8.6-15.8-5.8-24.4s10.1-14.9 19.1-16.3l159.9-25.4 73.6-144.2c4.1-8 12.4-13.1 21.4-13.1zm0 76.8L230.3 158c-3.5 6.8-10 11.6-17.6 12.8l-125.5 20 89.8 89.9c5.4 5.4 7.9 13.1 6.7 20.7l-19.8 125.5 113.3-57.6c6.8-3.5 14.9-3.5 21.8 0l113.3 57.6-19.8-125.5c-1.2-7.6 1.3-15.3 6.7-20.7l89.8-89.9-125.5-20c-7.6-1.2-14.1-6-17.6-12.8L288.1 44.8z"/></svg>'}},fh=new Map,X1={name:"system",resolver:(e,t="classic",n="solid")=>{let o=l=>{let a=l?.[n]?.[e]??(Yr[n]??Yr.solid)[e]??Yr.regular[e]??Yr.regular["circle-question"];return a?Z1(a):""},s=wc(e,Oo(),qr()),r=mh[s];if(!r)return o();let i=fh.get(s);return i||(i=r().then(l=>l.default,()=>{}),fh.set(s,i)),i.then(o)},mutator:e=>{e.hasAttribute("fill")||e.setAttribute("fill","currentColor")}},Jr=X1;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ya=[hh,Jr],vc=new Set;function yc(e){vc.add(e)}function xc(e){vc.delete(e)}function Qr(e){return ya.find(t=>t.name===e)}function xa(e,t){gh(e),ya.push({name:e,resolver:t.resolver,mutator:t.mutator,spriteSheet:t.spriteSheet}),vc.forEach(n=>{n.library===e&&n.setIcon()})}function gh(e){ya=ya.filter(t=>t.name!==e)}/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var{I:xx}=Du;var bh=(e,t)=>t===void 0?e?._$litType$!==void 0:e?._$litType$===t;var wh=e=>e.strings===void 0;var K1={},vh=(e,t=K1)=>e._$AH=t;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ei=Symbol(),ka=Symbol(),kc,Sc=new Map,vt=class extends qe{constructor(){super(...arguments),this.svg=null,this.autoWidth=!1,this.swapOpacity=!1,this.label="",this.library="default",this.rotate=0,this.resolveIcon=async(e,t)=>{let n;if(t?.spriteSheet){this.hasUpdated||await this.updateComplete,this.svg=fe`<svg part="svg">
        <use part="use" href="${e}"></use>
      </svg>`,await this.updateComplete;let o=this.shadowRoot.querySelector("[part='svg']");return typeof t.mutator=="function"&&t.mutator(o,this),this.svg}try{if(n=await fetch(e,{mode:"cors"}),!n.ok)return n.status===410?ei:ka}catch{return ka}try{let o=document.createElement("div");o.innerHTML=await n.text();let s=o.firstElementChild;if(s?.tagName?.toLowerCase()!=="svg")return ei;kc||(kc=new DOMParser);let i=kc.parseFromString(s.outerHTML,"text/html").body.querySelector("svg");return i?(i.part.add("svg"),document.adoptNode(i)):ei}catch{return ei}}}connectedCallback(){super.connectedCallback(),yc(this)}firstUpdated(e){super.firstUpdated(e),this.hasAttribute("rotate")&&this.style.setProperty("--rotate-angle",`${this.rotate}deg`),this.setIcon()}disconnectedCallback(){super.disconnectedCallback(),xc(this)}async getIconSource(){let e=Qr(this.library),t=this.family||Oo();if(this.name&&e){let n=this.canvas==="auto"||this.autoWidth,o;try{o=await e.resolver(this.name,t,this.variant,n)}catch{o=void 0}return{url:o,fromLibrary:!0}}return{url:this.src,fromLibrary:!1}}handleLabelChange(){typeof this.label=="string"&&this.label.length>0?(this.setAttribute("role","img"),this.setAttribute("aria-label",this.label),this.removeAttribute("aria-hidden")):(this.removeAttribute("role"),this.removeAttribute("aria-label"),this.setAttribute("aria-hidden","true"))}async setIcon(){let{url:e,fromLibrary:t}=await this.getIconSource(),n=t?Qr(this.library):void 0;if(!e){this.svg=null;return}let o=Sc.get(e);o||(o=this.resolveIcon(e,n),Sc.set(e,o));let s=await o;s===ka&&Sc.delete(e);let r=await this.getIconSource();if(e===r.url){if(bh(s)){this.svg=s;return}switch(s){case ka:case ei:this.svg=null,this.dispatchEvent(new ah);break;default:this.svg=s.cloneNode(!0),n?.mutator?.(this.svg,this),this.dispatchEvent(new lh)}}}willUpdate(e){return this.style||this.setStyleProperty("--rotate-angle",`${this.rotate}deg`),super.willUpdate(e)}updated(e){super.updated(e);let t=Qr(this.library);this.hasAttribute("rotate")&&this.style.setProperty("--rotate-angle",`${this.rotate}deg`);let n=this.shadowRoot?.querySelector("svg");n&&t?.mutator?.(n,this)}render(){return this.hasUpdated?this.svg:fe`<svg part="svg" width="16" height="16" viewBox="0 0 16 16"></svg>`}};vt.css=ch;k([at()],vt.prototype,"svg",2);k([E({reflect:!0})],vt.prototype,"name",2);k([E({reflect:!0})],vt.prototype,"family",2);k([E({reflect:!0})],vt.prototype,"variant",2);k([E({reflect:!0})],vt.prototype,"canvas",2);k([E({attribute:"auto-width",type:Boolean,reflect:!0})],vt.prototype,"autoWidth",2);k([E({attribute:"swap-opacity",type:Boolean,reflect:!0})],vt.prototype,"swapOpacity",2);k([E()],vt.prototype,"src",2);k([E()],vt.prototype,"label",2);k([E({reflect:!0})],vt.prototype,"library",2);k([E({type:Number,reflect:!0})],vt.prototype,"rotate",2);k([E({type:String,reflect:!0})],vt.prototype,"flip",2);k([E({type:String,reflect:!0})],vt.prototype,"animation",2);k([Ae("label")],vt.prototype,"handleLabelChange",1);k([Ae(["family","name","library","variant","src","autoWidth","canvas","swapOpacity"],{waitUntilFirstUpdate:!0})],vt.prototype,"setIcon",1);vt=k([We("wa-icon")],vt);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var yh=Le`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var xh=class extends Event{constructor(){super("wa-clear",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var kh=(e={})=>{let{validationElement:t,validationProperty:n}=e;t||typeof document<"u"&&"createElement"in document&&(t=Object.assign(document.createElement("input"),{required:!0})),n||(n="value");let o={observedAttributes:["required"],message:t?.validationMessage,checkValidity(s){let r={message:"",isValid:!0,invalidKeys:[]};return(s.required??s.hasAttribute("required"))&&!s[n]&&(r.message=typeof o.message=="function"?o.message(s):o.message||"",r.isValid=!1,r.invalidKeys.push("valueMissing")),r}};return o};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Gs=Le`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Zs=class extends Event{constructor(){super("wa-show",{bubbles:!0,cancelable:!0,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Xs=class extends Event{constructor(e){super("wa-hide",{bubbles:!0,cancelable:!0,composed:!0}),this.detail=e}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ks=class extends Event{constructor(){super("wa-after-hide",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var qs=class extends Event{constructor(){super("wa-after-show",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var cs=[];function Sa(e){Ys(e),cs.push(e)}function Ys(e){for(let t=cs.length-1;t>=0;t--)if(cs[t]===e){cs.splice(t,1);break}}function Ca(e){return cs.length>0&&cs[cs.length-1]===e}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function co(e,t){return new Promise(n=>{function o(s){s.target===e&&(e.removeEventListener(t,o),n())}e.addEventListener(t,o)})}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */async function Cc(e,t,n){return e.animate(t,n).finished.catch(()=>{})}async function Js(e,t){e.getAnimations(),e.classList.add(t),await new Promise(o=>requestAnimationFrame(()=>o()));let n=[];for(let o of e.getAnimations())o instanceof CSSAnimation&&o.effect?.getComputedTiming().endTime!==1/0&&n.push(o.finished);await Promise.allSettled(n),e.classList.remove(t)}function Ec(e){return e=e.toString().toLowerCase(),e.indexOf("ms")>-1?parseFloat(e)||0:e.indexOf("s")>-1?(parseFloat(e)||0)*1e3:parseFloat(e)||0}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var ti=class extends Un{constructor(t){if(super(t),this.it=Ke,t.type!==ln.CHILD)throw Error(this.constructor.directiveName+"() can only be used in child bindings")}render(t){if(t===Ke||t==null)return this._t=void 0,this.it=t;if(t===$t)return t;if(typeof t!="string")throw Error(this.constructor.directiveName+"() called with a non-string value");if(t===this.it)return this._t;this.it=t;let n=[t];return n.raw=n,this._t={_$litType$:this.constructor.resultType,strings:n,values:[]}}};ti.directiveName="unsafeHTML",ti.resultType=1;var Sh=Ao(ti);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Pe=class extends wt{constructor(){super(...arguments),this.assumeInteractionOn=["blur","input"],this.cachedOptions=null,this.hasSlotController=new To(this,"hint","label"),this.localize=new mt(this),this.selectionOrder=new Map,this.typeToSelectString="",this.slotChangePending=!1,this.displayLabel="",this.selectedOptions=[],this.name="",this._defaultValue=null,this.size="m",this.placeholder="",this.multiple=!1,this.maxOptionsVisible=3,this.disabled=!1,this.withClear=!1,this.open=!1,this.appearance="outlined",this.pill=!1,this.label="",this.placement="bottom",this.hint="",this.withLabel=!1,this.withHint=!1,this.required=!1,this.getTag=e=>fe`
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
      `,this.handleDocumentFocusIn=e=>{let t=e.composedPath();this&&!t.includes(this)&&this.hide()},this.handleDocumentKeyDown=e=>{let t=e.target,n=t.closest('[part~="clear-button"]')!==null,o=t.closest("wa-button")!==null;if(!(n||o)){if(e.key==="Escape"&&this.open&&Ca(this)&&(e.preventDefault(),e.stopPropagation(),this.hide(),this.displayInput.focus({preventScroll:!0})),e.key==="Enter"||e.key===" "&&this.typeToSelectString===""){if(e.preventDefault(),e.stopImmediatePropagation(),!this.open){this.show();return}this.currentOption&&!this.currentOption.disabled&&(this.valueHasChanged=!0,this.hasInteracted=!0,this.multiple?this.toggleOptionSelection(this.currentOption):this.setSelectedOptions(this.currentOption),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.multiple||(this.hide(),this.displayInput.focus({preventScroll:!0})));return}if(["ArrowUp","ArrowDown","Home","End"].includes(e.key)){let s=this.getAllOptions(),r=s.indexOf(this.currentOption),i=Math.max(0,r);if(e.preventDefault(),!this.open&&(this.show(),this.currentOption))return;e.key==="ArrowDown"?(i=r+1,i>s.length-1&&(i=0)):e.key==="ArrowUp"?(i=r-1,i<0&&(i=s.length-1)):e.key==="Home"?i=0:e.key==="End"&&(i=s.length-1),this.setCurrentOption(s[i])}if(e.key?.length===1||e.key==="Backspace"){let s=this.getAllOptions();if(e.metaKey||e.ctrlKey||e.altKey)return;if(!this.open){if(e.key==="Backspace")return;this.show()}e.stopPropagation(),e.preventDefault(),clearTimeout(this.typeToSelectTimeout),this.typeToSelectTimeout=window.setTimeout(()=>this.typeToSelectString="",1e3),e.key==="Backspace"?this.typeToSelectString=this.typeToSelectString.slice(0,-1):this.typeToSelectString+=e.key.toLowerCase();for(let r of s)if(r.label.toLowerCase().startsWith(this.typeToSelectString)){this.setCurrentOption(r);break}}}},this.handleDocumentMouseDown=e=>{let t=e.composedPath();this&&!t.includes(this)&&this.hide()}}static get validators(){let e=[kh({validationElement:Object.assign(document.createElement("select"),{required:!0})})];return[...super.validators,...e]}get validationTarget(){return this.valueInput}set defaultValue(e){this._defaultValue=this.convertDefaultValue(e)}get defaultValue(){return this.convertDefaultValue(this._defaultValue)}rawValuesEqual(e,t){return e==null&&t==null?!0:e==null||t==null||e.length!==t.length?!1:e.every((n,o)=>n===t[o])}convertDefaultValue(e){return!(this.multiple||this.hasAttribute("multiple"))&&Array.isArray(e)&&(e=e[0]),e}set value(e){let t=this.value;e instanceof FormData&&(e=e.getAll(this.name)),e!=null&&!Array.isArray(e)&&(e=[e]);let n=this._value;this._value=e??null,this.rawValuesEqual(n,this._value)||(this.valueHasChanged=!0,this.requestUpdate("value",t))}get value(){let e=this._value??this.defaultValue??null;e!=null&&(e=Array.isArray(e)?e:[e]),this.optionValues=new Set(this.getAllOptions().filter(n=>!n.disabled).map(n=>n.value));let t=e;return e!=null&&(t=e.filter(n=>this.optionValues.has(n)),t=this.multiple?t:t[0],t=t??null),t}handleSizeChange(){Gn(this.localName,this.size)}connectedCallback(){super.connectedCallback(),this.processSlotChange(),this.open=!1}disconnectedCallback(){super.disconnectedCallback(),this.removeOpenListeners(),this.cachedOptions=null}updateDefaultValue(){let t=this.getAllOptions().filter(n=>n.hasAttribute("selected")||n.defaultSelected);if(t.length>0){let n=t.map(o=>o.value);this._defaultValue=this.multiple?n:n[0]}this.hasAttribute("value")&&(this._defaultValue=this.getAttribute("value")||null)}addOpenListeners(){document.addEventListener("focusin",this.handleDocumentFocusIn),document.addEventListener("keydown",this.handleDocumentKeyDown),document.addEventListener("mousedown",this.handleDocumentMouseDown),Sa(this),this.getRootNode()!==document&&this.getRootNode().addEventListener("focusin",this.handleDocumentFocusIn)}removeOpenListeners(){document.removeEventListener("focusin",this.handleDocumentFocusIn),document.removeEventListener("keydown",this.handleDocumentKeyDown),document.removeEventListener("mousedown",this.handleDocumentMouseDown),Ys(this),this.getRootNode()!==document&&this.getRootNode().removeEventListener("focusin",this.handleDocumentFocusIn)}handleFocus(){this.displayInput.setSelectionRange(0,0)}handleLabelClick(){this.displayInput.focus()}handleComboboxClick(e){e.preventDefault()}handleComboboxMouseDown(e){let n=e.composedPath().some(o=>o instanceof Element&&o.tagName.toLowerCase()==="wa-button");this.disabled||n||(e.preventDefault(),this.displayInput.focus({preventScroll:!0}),this.open=!this.open)}handleComboboxKeyDown(e){e.stopPropagation(),this.handleDocumentKeyDown(e)}handleClearClick(e){e.stopPropagation(),this.hasInteracted=!0,this.valueHasChanged=!0,this.value!==null&&(this.displayLabel="",this.selectionOrder.clear(),this.setSelectedOptions([]),this.displayInput.focus({preventScroll:!0}),this.updateComplete.then(()=>{this.dispatchEvent(new xh),this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}))}handleClearMouseDown(e){e.stopPropagation(),e.preventDefault()}handleOptionClick(e){let n=e.target.closest("wa-option");n&&!n.disabled&&(this.hasInteracted=!0,this.valueHasChanged=!0,this.multiple?this.toggleOptionSelection(n):this.setSelectedOptions(n),this.updateComplete.then(()=>this.displayInput.focus({preventScroll:!0})),this.requestUpdate("value"),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.multiple||(this.hide(),this.displayInput.focus({preventScroll:!0})))}handleDefaultSlotChange(){this.slotChangePending||(this.slotChangePending=!0,queueMicrotask(()=>{this.slotChangePending=!1,this.processSlotChange()}))}processSlotChange(){if(customElements.get("wa-option")||customElements.whenDefined("wa-option").then(()=>this.handleDefaultSlotChange()),this.didSSR&&!this.hasUpdated){this.updateComplete.then(()=>{this.handleDefaultSlotChange()});return}this.cachedOptions=null;let e=this.getAllOptions();this.updateDefaultValue();let t=this.value;if(t==null||!this.valueHasChanged&&!this.hasInteracted){this.selectionChanged();return}Array.isArray(t)||(t=[t]);let n=e.filter(o=>t.includes(o.value));this.setSelectedOptions(n)}handleTagRemove(e,t){if(e.stopPropagation(),this.disabled)return;this.hasInteracted=!0,this.valueHasChanged=!0;let n=t;if(!n){let o=e.target.closest("wa-tag[data-value]");if(o){let s=o.dataset.value;n=this.selectedOptions.find(r=>r.value===s)}}n&&(this.toggleOptionSelection(n,!1),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}))}getAllOptions(){return this.cachedOptions?this.cachedOptions:this?.querySelectorAll?(this.cachedOptions=[...this.querySelectorAll("wa-option")],this.cachedOptions):[]}getFirstOption(){return this.querySelector("wa-option")}setCurrentOption(e){this.getAllOptions().forEach(n=>{n.current=!1,n.tabIndex=-1}),e&&(this.currentOption=e,e.current=!0,e.tabIndex=0,e.focus({preventScroll:!0}),this.open&&!this.listbox.hidden&&as(e,this.listbox,"vertical","auto"))}setSelectedOptions(e){let t=this.getAllOptions(),n=Array.isArray(e)?e:[e];t.forEach(o=>{n.includes(o)||(o.selected=!1)}),n.length&&n.forEach(o=>o.selected=!0),this.selectionChanged()}toggleOptionSelection(e,t){t===!0||t===!1?e.selected=t:e.selected=!e.selected,this.selectionChanged()}selectionChanged(){let t=this.getAllOptions().filter(i=>{if(!this.hasInteracted&&!this.valueHasChanged){let l=this.defaultValue,a=Array.isArray(l)?l:[l];return i.hasAttribute("selected")||i.defaultSelected||i.selected||a?.includes(i.value)}return i.selected}),n=new Set(t.map(i=>i.value));for(let i of this.selectionOrder.keys())n.has(i)||this.selectionOrder.delete(i);let s=(this.selectionOrder.size>0?Math.max(...this.selectionOrder.values()):-1)+1;for(let i of t)this.selectionOrder.has(i.value)||this.selectionOrder.set(i.value,s++);this.selectedOptions=t.sort((i,l)=>{let a=this.selectionOrder.get(i.value)??0,c=this.selectionOrder.get(l.value)??0;return a-c});let r=new Set(this.selectedOptions.map(i=>i.value));if(r.size>0||this._value){let i=this._value;if(this._value==null){let l=this.defaultValue??[];this._value=Array.isArray(l)?l:[l]}this._value=this._value?.filter(l=>!this.optionValues?.has(l))??null,this._value?.unshift(...r),this.requestUpdate("value",i)}if(this.multiple)this.placeholder&&!this.value?.length?this.displayLabel="":this.displayLabel=this.localize.term("numOptionsSelected",this.selectedOptions.length);else{let i=this.selectedOptions[0];this.displayLabel=i?.label??""}this.updateComplete.then(()=>{this.updateValidity()})}get tags(){return this.selectedOptions.map((e,t)=>{if(t<this.maxOptionsVisible||this.maxOptionsVisible<=0){let n=this.getTag(e,t);return n?typeof n=="string"?Sh(n):n:null}else if(t===this.maxOptionsVisible)return fe`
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
        `;return null})}updated(e){super.updated(e),(e.has("value")||e.has("displayLabel"))&&this.customStates.set("blank",!this.value&&!this.displayLabel)}handleDisabledChange(){this.disabled&&this.open&&(this.open=!1)}handleValueChange(){let e=this.getAllOptions(),t=Array.isArray(this.value)?this.value:[this.value],n=e.filter(o=>t.includes(o.value));this.setSelectedOptions(n),this.updateValidity()}async handleOpenChange(){if(this.open&&!this.disabled){this.setCurrentOption(this.selectedOptions[0]||this.getFirstOption());let e=new Zs;if(this.dispatchEvent(e),e.defaultPrevented){this.open=!1;return}this.addOpenListeners(),this.listbox.hidden=!1,this.popup.active=!0,requestAnimationFrame(()=>{this.setCurrentOption(this.currentOption)}),await Js(this.popup.popup,"show"),this.currentOption&&as(this.currentOption,this.listbox,"vertical","auto"),this.dispatchEvent(new qs)}else{let e=new Xs;if(this.dispatchEvent(e),e.defaultPrevented){this.open=!1;return}this.removeOpenListeners(),await Js(this.popup.popup,"hide"),this.listbox.hidden=!0,this.popup.active=!1,this.dispatchEvent(new Ks)}}async show(){if(this.open||this.disabled){this.open=!1;return}return this.open=!0,co(this,"wa-after-show")}async hide(){if(!this.open||this.disabled){this.open=!1;return}return this.open=!1,co(this,"wa-after-hide")}focus(e){this.displayInput.focus(e)}blur(){this.displayInput.blur()}formResetCallback(){this.selectionOrder.clear(),this.value=this.defaultValue,super.formResetCallback(),this.handleValueChange(),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))})}render(){let e=this.hasSlotController.test("label","withLabel"),t=this.hasSlotController.test("hint","withHint"),n=this.label?!0:!!e,o=this.hint?!0:!!t,s=(this.hasUpdated||!1)&&this.withClear&&!this.disabled&&(this.displayLabel||this.value&&this.value.length>0);return fe`
      <div
        part="form-control"
        class=${Ye({"form-control":!0,"form-control-has-label":n})}
      >
        <label
          id="label"
          part="form-control-label label"
          class=${Ye({label:!0,"has-label":n})}
          aria-hidden=${n?"false":"true"}
          @click=${this.handleLabelClick}
        >
          <slot name="label">${this.label}</slot>
        </label>

        <div part="form-control-input" class="form-control-input">
          <wa-popup
            class=${Ye({select:!0,open:this.open,disabled:this.disabled,enabled:!this.disabled,multiple:this.multiple,"has-selection":this.selectedOptions.length>0})}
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
          class=${Ye({"has-slotted":o})}
          aria-hidden=${o?"false":"true"}
          >${this.hint}</slot
        >
      </div>
    `}};Pe.css=[yh,Gs,Zn];k([Ee(".select")],Pe.prototype,"popup",2);k([Ee(".combobox")],Pe.prototype,"combobox",2);k([Ee(".display-input")],Pe.prototype,"displayInput",2);k([Ee(".value-input")],Pe.prototype,"valueInput",2);k([Ee(".listbox")],Pe.prototype,"listbox",2);k([at()],Pe.prototype,"displayLabel",2);k([at()],Pe.prototype,"currentOption",2);k([at()],Pe.prototype,"selectedOptions",2);k([E({reflect:!0})],Pe.prototype,"name",2);k([E({attribute:!1})],Pe.prototype,"defaultValue",1);k([E({attribute:"value",reflect:!1})],Pe.prototype,"value",1);k([E({reflect:!0})],Pe.prototype,"size",2);k([Ae("size")],Pe.prototype,"handleSizeChange",1);k([E()],Pe.prototype,"placeholder",2);k([E({type:Boolean,reflect:!0})],Pe.prototype,"multiple",2);k([E({attribute:"max-options-visible",type:Number})],Pe.prototype,"maxOptionsVisible",2);k([E({type:Boolean})],Pe.prototype,"disabled",2);k([E({attribute:"with-clear",type:Boolean})],Pe.prototype,"withClear",2);k([E({type:Boolean,reflect:!0})],Pe.prototype,"open",2);k([E({reflect:!0})],Pe.prototype,"appearance",2);k([E({type:Boolean,reflect:!0})],Pe.prototype,"pill",2);k([E()],Pe.prototype,"label",2);k([E({reflect:!0})],Pe.prototype,"placement",2);k([E({attribute:"hint"})],Pe.prototype,"hint",2);k([E({attribute:"with-label",type:Boolean})],Pe.prototype,"withLabel",2);k([E({attribute:"with-hint",type:Boolean})],Pe.prototype,"withHint",2);k([E({type:Boolean,reflect:!0})],Pe.prototype,"required",2);k([E({attribute:!1})],Pe.prototype,"getTag",2);k([Ae("disabled",{waitUntilFirstUpdate:!0})],Pe.prototype,"handleDisabledChange",1);k([Ae("value",{waitUntilFirstUpdate:!0})],Pe.prototype,"handleValueChange",1);k([Ae("open",{waitUntilFirstUpdate:!0})],Pe.prototype,"handleOpenChange",1);Pe=k([We("wa-select")],Pe);Pe.disableWarning?.("change-in-update");/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ch=class extends Event{constructor(){super("wa-remove",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Eh=Le`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var po=class extends qe{constructor(){super(...arguments),this.localize=new mt(this),this.variant="neutral",this.appearance="filled-outlined",this.size="m",this.pill=!1,this.withRemove=!1}handleSizeChange(){Gn(this.localName,this.size)}handleRemoveClick(){this.dispatchEvent(new Ch)}render(){return fe`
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
    `}};po.css=[Eh,wa,Zn];k([E({reflect:!0})],po.prototype,"variant",2);k([E({reflect:!0})],po.prototype,"appearance",2);k([E({reflect:!0})],po.prototype,"size",2);k([Ae("size")],po.prototype,"handleSizeChange",1);k([E({type:Boolean,reflect:!0})],po.prototype,"pill",2);k([E({attribute:"with-remove",type:Boolean})],po.prototype,"withRemove",2);po=k([We("wa-tag")],po);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var $h=Le`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function ni(e,t=0){if(!e||!globalThis.Node)return"";if(typeof e[Symbol.iterator]=="function")return(Array.isArray(e)?e:[...e]).map(s=>ni(s,--t)).join("");let n=e;if(n.nodeType===Node.TEXT_NODE)return n.textContent??"";if(n.nodeType===Node.ELEMENT_NODE){let o=n;if(o.hasAttribute("slot")||o.matches("style, script"))return"";if(o instanceof HTMLSlotElement){let s=o.assignedNodes({flatten:!0});if(s.length>0)return ni(s,--t)}return t>-1?ni(o,--t):o.textContent??""}return n.hasChildNodes()?ni(n.childNodes,--t):""}var $n=class extends qe{constructor(){super(...arguments),this.localize=new mt(this),this.cachedDefaultLabel="",this.isInitialized=!1,this.isDefaultLabelDirty=!0,this.current=!1,this.value="",this.disabled=!1,this.selected=!1,this.defaultSelected=!1,this._label="",this.handleHover=e=>{e.type==="mouseenter"?this.customStates.set("hover",!0):e.type==="mouseleave"&&this.customStates.set("hover",!1)}}set label(e){let t=this._label;this._label=e||"",this._label!==t&&this.requestUpdate("label",t)}get label(){return this._label?this._label:this.defaultLabel}get defaultLabel(){return(this.isDefaultLabelDirty||!this.cachedDefaultLabel)&&this.updateDefaultLabel(),this.cachedDefaultLabel}connectedCallback(){super.connectedCallback(),this.setAttribute("role","option"),this.setAttribute("aria-selected","false"),this.addEventListener("mouseenter",this.handleHover),this.addEventListener("mouseleave",this.handleHover)}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener("mouseenter",this.handleHover),this.removeEventListener("mouseleave",this.handleHover)}handleDefaultSlotChange(){if(this.isDefaultLabelDirty=!0,!this.isInitialized){this.isInitialized=!0;return}let e=this.closest("wa-select, wa-combobox");e&&customElements.whenDefined(e.localName).then(()=>e.handleDefaultSlotChange?.())}willUpdate(e){e.has("defaultSelected")&&(this.didSSR&&this.hasUpdated||!this.didSSR)&&this.syncDefaultSelected(),super.willUpdate(e)}syncDefaultSelected(){if("closest"in this&&!this.closest("wa-combobox, wa-select")?.hasInteracted&&this.defaultSelected){let e=this.selected;this.selected=this.defaultSelected,this.requestUpdate("selected",e)}}updated(e){e.has("disabled")&&(this.setAttribute("aria-disabled",this.disabled?"true":"false"),this.customStates.set("disabled",this.disabled)),e.has("selected")&&(this.setAttribute("aria-selected",this.selected?"true":"false"),this.customStates.set("selected",this.selected)),e.has("value")&&(typeof this.value!="string"&&(this.value=String(this.value)),this.handleDefaultSlotChange()),e.has("current")&&this.customStates.set("current",this.current),super.updated(e)}async firstUpdated(e){if(super.firstUpdated(e),this.didSSR&&!this.hasUpdated?(await this.updateComplete,this.syncDefaultSelected()):this.syncDefaultSelected(),this.selected&&!this.defaultSelected){let t=this.closest("wa-select, wa-combobox");t&&!t.hasInteracted&&(await customElements.whenDefined(t?.localName),await t.updateComplete,t.selectionChanged?.())}}updateDefaultLabel(){let e=this.cachedDefaultLabel;this.cachedDefaultLabel=ni(this).trim(),this.isDefaultLabelDirty=!1;let t=this.cachedDefaultLabel!==e;return!this._label&&t&&this.requestUpdate("label",e),t}render(){let e=this.selected;return this.didSSR&&!this.hasUpdated?(this.updateComplete.then(()=>{this.requestUpdate()}),Ke):fe`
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
    `}};$n.css=$h;k([Ee(".label")],$n.prototype,"defaultSlot",2);k([at()],$n.prototype,"current",2);k([E({reflect:!0})],$n.prototype,"value",2);k([E({type:Boolean})],$n.prototype,"disabled",2);k([E({type:Boolean,attribute:!1})],$n.prototype,"selected",2);k([E({type:Boolean,attribute:"selected"})],$n.prototype,"defaultSelected",2);k([E()],$n.prototype,"label",1);$n=k([We("wa-option")],$n);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Lh=class extends Event{constructor(){super("wa-reposition",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ah=Le`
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
`;var Xn=Math.min,Ln=Math.max,si=Math.round,ri=Math.floor,Kn=e=>({x:e,y:e}),q1={left:"right",right:"left",bottom:"top",top:"bottom"};function $c(e,t,n){return Ln(e,Xn(t,n))}function ds(e,t){return typeof e=="function"?e(t):e}function Ro(e){return e.split("-")[0]}function ps(e){return e.split("-")[1]}function Lc(e){return e==="x"?"y":"x"}function $a(e){return e==="y"?"height":"width"}function qn(e){let t=e[0];return t==="t"||t==="b"?"y":"x"}function La(e){return Lc(qn(e))}function Oh(e,t,n){n===void 0&&(n=!1);let o=ps(e),s=La(e),r=$a(s),i=s==="x"?o===(n?"end":"start")?"right":"left":o==="start"?"bottom":"top";return t.reference[r]>t.floating[r]&&(i=oi(i)),[i,oi(i)]}function Rh(e){let t=oi(e);return[Ea(e),t,Ea(t)]}function Ea(e){return e.includes("start")?e.replace("start","end"):e.replace("end","start")}var Mh=["left","right"],Th=["right","left"],Y1=["top","bottom"],J1=["bottom","top"];function Q1(e,t,n){switch(e){case"top":case"bottom":return n?t?Th:Mh:t?Mh:Th;case"left":case"right":return t?Y1:J1;default:return[]}}function _h(e,t,n,o){let s=ps(e),r=Q1(Ro(e),n==="start",o);return s&&(r=r.map(i=>i+"-"+s),t&&(r=r.concat(r.map(Ea)))),r}function oi(e){let t=Ro(e);return q1[t]+e.slice(t.length)}function e2(e){var t,n,o,s;return{top:(t=e.top)!=null?t:0,right:(n=e.right)!=null?n:0,bottom:(o=e.bottom)!=null?o:0,left:(s=e.left)!=null?s:0}}function Ac(e){return typeof e!="number"?e2(e):{top:e,right:e,bottom:e,left:e}}function us(e){let{x:t,y:n,width:o,height:s}=e;return{width:o,height:s,top:n,left:t,right:t+o,bottom:n+s,x:t,y:n}}function Ph(e,t,n){let{reference:o,floating:s}=e,r=qn(t),i=La(t),l=$a(i),a=Ro(t),c=r==="y",p=o.x+o.width/2-s.width/2,d=o.y+o.height/2-s.height/2,u=o[l]/2-s[l]/2,h;switch(a){case"top":h={x:p,y:o.y-s.height};break;case"bottom":h={x:p,y:o.y+o.height};break;case"right":h={x:o.x+o.width,y:d};break;case"left":h={x:o.x-s.width,y:d};break;default:h={x:o.x,y:o.y}}let f=ps(t);return f&&(h[i]+=u*(f==="end"?1:-1)*(n&&c?-1:1)),h}async function Ih(e,t){var n;t===void 0&&(t={});let{x:o,y:s,platform:r,rects:i,elements:l,strategy:a}=e,{boundary:c="clippingAncestors",rootBoundary:p="viewport",elementContext:d="floating",altBoundary:u=!1,padding:h=0}=ds(t,e),f=Ac(h),g=l[u?d==="floating"?"reference":"floating":d],w=us(await r.getClippingRect({element:(n=await(r.isElement==null?void 0:r.isElement(g)))==null||n?g:g.contextElement||await(r.getDocumentElement==null?void 0:r.getDocumentElement(l.floating)),boundary:c,rootBoundary:p,strategy:a})),y=d==="floating"?{x:o,y:s,width:i.floating.width,height:i.floating.height}:i.reference,b=await(r.getOffsetParent==null?void 0:r.getOffsetParent(l.floating)),v=await(r.isElement==null?void 0:r.isElement(b))&&await(r.getScale==null?void 0:r.getScale(b))||{x:1,y:1},x=us(r.convertOffsetParentRelativeRectToViewportRelativeRect?await r.convertOffsetParentRelativeRectToViewportRelativeRect({elements:l,rect:y,offsetParent:b,strategy:a}):y);return{top:(w.top-x.top+f.top)/v.y,bottom:(x.bottom-w.bottom+f.bottom)/v.y,left:(w.left-x.left+f.left)/v.x,right:(x.right-w.right+f.right)/v.x}}var t2=50,zh=async(e,t,n)=>{let{placement:o="bottom",strategy:s="absolute",middleware:r=[],platform:i}=n,l=i.detectOverflow?i:{...i,detectOverflow:Ih},a=await(i.isRTL==null?void 0:i.isRTL(t)),c=await i.getElementRects({reference:e,floating:t,strategy:s}),{x:p,y:d}=Ph(c,o,a),u=o,h=0,f={};for(let m=0;m<r.length;m++){let g=r[m];if(!g)continue;let{name:w,fn:y}=g,{x:b,y:v,data:x,reset:S}=await y({x:p,y:d,initialPlacement:o,placement:u,strategy:s,middlewareData:f,rects:c,platform:l,elements:{reference:e,floating:t}});p=b??p,d=v??d,f[w]={...f[w],...x},S&&h<t2&&(h++,typeof S=="object"&&(S.placement&&(u=S.placement),S.rects&&(c=S.rects===!0?await i.getElementRects({reference:e,floating:t,strategy:s}):S.rects),{x:p,y:d}=Ph(c,u,a)),m=-1)}return{x:p,y:d,placement:u,strategy:s,middlewareData:f}},Nh=e=>({name:"arrow",options:e,async fn(t){let{x:n,y:o,placement:s,rects:r,platform:i,elements:l,middlewareData:a}=t,{element:c,padding:p=0}=ds(e,t)||{};if(c==null)return{};let d=Ac(p),u={x:n,y:o},h=La(s),f=$a(h),m=await i.getDimensions(c),g=h==="y",w=g?"top":"left",y=g?"bottom":"right",b=g?"clientHeight":"clientWidth",v=r.reference[f]+r.reference[h]-u[h]-r.floating[f],x=u[h]-r.reference[h],S=await(i.getOffsetParent==null?void 0:i.getOffsetParent(c)),A=S?S[b]:0;(!A||!await(i.isElement==null?void 0:i.isElement(S)))&&(A=l.floating[b]||r.floating[f]);let L=v/2-x/2,U=A/2-m[f]/2-1,X=Xn(d[w],U),ce=Xn(d[y],U),Ce=A-m[f]-ce,be=A/2-m[f]/2+L,M=$c(X,be,Ce),B=!a.arrow&&ps(s)!=null&&be!==M&&r.reference[f]/2-(be<X?X:ce)-m[f]/2<0,Y=B?be<X?be-X:be-Ce:0;return{[h]:u[h]+Y,data:{[h]:M,centerOffset:be-M-Y,...B&&{alignmentOffset:Y}},reset:B}}});var Fh=function(e){return e===void 0&&(e={}),{name:"flip",options:e,async fn(t){var n,o;let{placement:s,middlewareData:r,rects:i,initialPlacement:l,platform:a,elements:c}=t,{mainAxis:p=!0,crossAxis:d=!0,fallbackPlacements:u,fallbackStrategy:h="bestFit",fallbackAxisSideDirection:f="none",flipAlignment:m=!0,...g}=ds(e,t);if((n=r.arrow)!=null&&n.alignmentOffset)return{};let w=Ro(s),y=qn(l),b=Ro(l)===l,v=await(a.isRTL==null?void 0:a.isRTL(c.floating)),x=u||(b||!m?[oi(l)]:Rh(l)),S=f!=="none";!u&&S&&x.push(..._h(l,m,f,v));let A=[l,...x],L=await a.detectOverflow(t,g),U=[],X=((o=r.flip)==null?void 0:o.overflows)||[];if(p&&U.push(L[w]),d){let M=Oh(s,i,v);U.push(L[M[0]],L[M[1]])}if(X=[...X,{placement:s,overflows:U}],!U.every(M=>M<=0)){var ce,Ce;let M=(((ce=r.flip)==null?void 0:ce.index)||0)+1,B=A[M];if(B&&(!(d==="alignment"?y!==qn(B):!1)||X.every(V=>qn(V.placement)===y?V.overflows[0]>0:!0)))return{data:{index:M,overflows:X},reset:{placement:B}};let Y=(Ce=X.filter(G=>G.overflows[0]<=0).sort((G,V)=>G.overflows[1]-V.overflows[1])[0])==null?void 0:Ce.placement;if(!Y)switch(h){case"bestFit":{var be;let G=(be=X.filter(V=>{if(S){let W=qn(V.placement);return W===y||W==="y"}return!0}).map(V=>[V.placement,V.overflows.filter(W=>W>0).reduce((W,ye)=>W+ye,0)]).sort((V,W)=>V[1]-W[1])[0])==null?void 0:be[0];G&&(Y=G);break}case"initialPlacement":Y=l;break}if(s!==Y)return{reset:{placement:Y}}}return{}}}};var n2=new Set(["left","top"]);async function o2(e,t){let{placement:n,platform:o,elements:s}=e,r=await(o.isRTL==null?void 0:o.isRTL(s.floating)),i=Ro(n),l=ps(n),a=qn(n)==="y",c=n2.has(i)?-1:1,p=r&&a?-1:1,d=ds(t,e),{mainAxis:u,crossAxis:h,alignmentAxis:f}=typeof d=="number"?{mainAxis:d,crossAxis:0,alignmentAxis:null}:{mainAxis:d.mainAxis||0,crossAxis:d.crossAxis||0,alignmentAxis:d.alignmentAxis};return l&&typeof f=="number"&&(h=l==="end"?f*-1:f),a?{x:h*p,y:u*c}:{x:u*c,y:h*p}}var Bh=function(e){return e===void 0&&(e=0),{name:"offset",options:e,async fn(t){var n,o;let{x:s,y:r,placement:i,middlewareData:l}=t,a=await o2(t,e);return i===((n=l.offset)==null?void 0:n.placement)&&(o=l.arrow)!=null&&o.alignmentOffset?{}:{x:s+a.x,y:r+a.y,data:{...a,placement:i}}}}},Dh=function(e){return e===void 0&&(e={}),{name:"shift",options:e,async fn(t){let{x:n,y:o,placement:s,platform:r}=t,{mainAxis:i=!0,crossAxis:l=!1,limiter:a={fn:y=>{let{x:b,y:v}=y;return{x:b,y:v}}},...c}=ds(e,t),p={x:n,y:o},d=await r.detectOverflow(t,c),u=qn(s),h=Lc(u),f=p[h],m=p[u],g=(y,b)=>$c(b+d[y==="y"?"top":"left"],b,b-d[y==="y"?"bottom":"right"]);i&&(f=g(h,f)),l&&(m=g(u,m));let w=a.fn({...t,[h]:f,[u]:m});return{...w,data:{x:w.x-n,y:w.y-o,enabled:{[h]:i,[u]:l}}}}}};var Hh=function(e){return e===void 0&&(e={}),{name:"size",options:e,async fn(t){let{placement:n,rects:o,platform:s,elements:r}=t,{apply:i=()=>{},...l}=ds(e,t),a=await s.detectOverflow(t,l),c=Ro(n),p=ps(n),d=qn(n)==="y",{width:u,height:h}=o.floating,f,m;c==="top"||c==="bottom"?(f=c,m=p===(await(s.isRTL==null?void 0:s.isRTL(r.floating))?"start":"end")?"left":"right"):(m=c,f=p==="end"?"top":"bottom");let g=h-a.top-a.bottom,w=u-a.left-a.right,y=Xn(h-a[f],g),b=Xn(u-a[m],w),v=t.middlewareData.shift,x=!v,S=y,A=b;v!=null&&v.enabled.x&&(A=w),v!=null&&v.enabled.y&&(S=g),x&&!p&&(d?A=u-2*Ln(a.left,a.right):S=h-2*Ln(a.top,a.bottom)),await i({...t,availableWidth:A,availableHeight:S});let L=await s.getDimensions(r.floating);return u!==L.width||h!==L.height?{reset:{rects:!0}}:{}}}};function Aa(){return typeof window<"u"}function ms(e){return Vh(e)?(e.nodeName||"").toLowerCase():"#document"}function Zt(e){var t;return(e==null||(t=e.ownerDocument)==null?void 0:t.defaultView)||window}function Yn(e){var t;return(t=(Vh(e)?e.ownerDocument:e.document)||window.document)==null?void 0:t.documentElement}function Vh(e){return Aa()?e instanceof Node||e instanceof Zt(e).Node:!1}function An(e){return Aa()?e instanceof Element||e instanceof Zt(e).Element:!1}function ho(e){return Aa()?e instanceof HTMLElement||e instanceof Zt(e).HTMLElement:!1}function jh(e){return!Aa()||typeof ShadowRoot>"u"?!1:e instanceof ShadowRoot||e instanceof Zt(e).ShadowRoot}function ii(e){let{overflow:t,overflowX:n,overflowY:o,display:s}=Mn(e);return/auto|scroll|overlay|hidden|clip/.test(t+o+n)&&s!=="inline"&&s!=="contents"}function Wh(e){return/^(table|td|th)$/.test(ms(e))}function ai(e){try{if(e.matches(":popover-open"))return!0}catch{}try{return e.matches(":modal")}catch{return!1}}var s2=/transform|translate|scale|rotate|perspective|filter/,r2=/paint|layout|strict|content/,hs=e=>!!e&&e!=="none",Mc;function Qs(e){let t=An(e)?Mn(e):e;return hs(t.transform)||hs(t.translate)||hs(t.scale)||hs(t.rotate)||hs(t.perspective)||!Ma()&&(hs(t.backdropFilter)||hs(t.filter))||s2.test(t.willChange||"")||r2.test(t.contain||"")}function Uh(e){let t=_o(e);for(;ho(t)&&!er(t);){if(Qs(t))return t;if(ai(t))return null;t=_o(t)}return null}function Ma(){return Mc==null&&(Mc=typeof CSS<"u"&&CSS.supports&&CSS.supports("-webkit-backdrop-filter","none")),Mc}function er(e){return/^(html|body|#document)$/.test(ms(e))}function Mn(e){return Zt(e).getComputedStyle(e)}function li(e){return An(e)?{scrollLeft:e.scrollLeft,scrollTop:e.scrollTop}:{scrollLeft:e.scrollX,scrollTop:e.scrollY}}function _o(e){if(ms(e)==="html")return e;let t=e.assignedSlot||e.parentNode||jh(e)&&e.host||Yn(e);return jh(t)?t.host:t}function Gh(e){let t=_o(e);return er(t)?(e.ownerDocument||e).body:ho(t)&&ii(t)?t:Gh(t)}function uo(e,t,n){var o;t===void 0&&(t=[]),n===void 0&&(n=!0);let s=Gh(e),r=s===((o=e.ownerDocument)==null?void 0:o.body),i=Zt(s);if(r){let l=Ta(i);return t.concat(i,i.visualViewport||[],ii(s)?s:[],l&&n?uo(l):[])}else return t.concat(s,uo(s,[],n))}function Ta(e){return e.parent&&Object.getPrototypeOf(e.parent)?e.frameElement:null}function Kh(e){let t=Mn(e),n=parseFloat(t.width)||0,o=parseFloat(t.height)||0,s=ho(e),r=s?e.offsetWidth:n,i=s?e.offsetHeight:o,l=si(n)!==r||si(o)!==i;return l&&(n=r,o=i),{width:n,height:o,$:l}}function Oc(e){return An(e)?e:e.contextElement}function tr(e){let t=Oc(e);if(!ho(t))return Kn(1);let n=t.getBoundingClientRect(),{width:o,height:s,$:r}=Kh(t),i=(r?si(n.width):n.width)/o,l=(r?si(n.height):n.height)/s;return(!i||!Number.isFinite(i))&&(i=1),(!l||!Number.isFinite(l))&&(l=1),{x:i,y:l}}var i2=Kn(0);function qh(e){let t=Zt(e);return!Ma()||!t.visualViewport?i2:{x:t.visualViewport.offsetLeft,y:t.visualViewport.offsetTop}}function a2(e,t,n){return t===void 0&&(t=!1),!!n&&t&&n===Zt(e)}function fs(e,t,n,o){t===void 0&&(t=!1),n===void 0&&(n=!1);let s=e.getBoundingClientRect(),r=Oc(e),i=Kn(1);t&&(o?An(o)&&(i=tr(o)):i=tr(e));let l=a2(r,n,o)?qh(r):Kn(0),a=(s.left+l.x)/i.x,c=(s.top+l.y)/i.y,p=s.width/i.x,d=s.height/i.y;if(r&&o){let u=Zt(r),h=An(o)?Zt(o):o,f=u,m=Ta(f);for(;m&&h!==f;){let g=tr(m),w=m.getBoundingClientRect(),y=Mn(m),b=w.left+(m.clientLeft+parseFloat(y.paddingLeft))*g.x,v=w.top+(m.clientTop+parseFloat(y.paddingTop))*g.y;a*=g.x,c*=g.y,p*=g.x,d*=g.y,a+=b,c+=v,f=Zt(m),m=Ta(f)}}return us({width:p,height:d,x:a,y:c})}function Oa(e,t){let n=li(e).scrollLeft;return t?t.left+n:fs(Yn(e)).left+n}function Yh(e,t){let n=e.getBoundingClientRect(),o=n.left+t.scrollLeft-Oa(e,n),s=n.top+t.scrollTop;return{x:o,y:s}}function l2(e){let{elements:t,rect:n,offsetParent:o,strategy:s}=e,r=s==="fixed",i=Yn(o),l=t?ai(t.floating):!1;if(o===i||l&&r)return n;let a={scrollLeft:0,scrollTop:0},c=Kn(1),p=Kn(0),d=ho(o);if((d||!r)&&((ms(o)!=="body"||ii(i))&&(a=li(o)),d)){let h=fs(o);c=tr(o),p.x=h.x+o.clientLeft,p.y=h.y+o.clientTop}let u=i&&!d&&!r?Yh(i,a):Kn(0);return{width:n.width*c.x,height:n.height*c.y,x:n.x*c.x-a.scrollLeft*c.x+p.x+u.x,y:n.y*c.y-a.scrollTop*c.y+p.y+u.y}}function c2(e){return e.getClientRects?Array.from(e.getClientRects()):[]}function d2(e){let t=li(e),n=e.ownerDocument.body,o=Ln(e.scrollWidth,e.clientWidth,n.scrollWidth,n.clientWidth),s=Ln(e.scrollHeight,e.clientHeight,n.scrollHeight,n.clientHeight),r=-t.scrollLeft+Oa(e),i=-t.scrollTop;return Mn(n).direction==="rtl"&&(r+=Ln(e.clientWidth,n.clientWidth)-o),{width:o,height:s,x:r,y:i}}var p2=25;function u2(e,t,n){n===void 0&&(n="viewport");let o=n==="layoutViewport",s=Zt(e),r=Yn(e),i=s.visualViewport,l=r.clientWidth,a=r.clientHeight,c=0,p=0;if(i){let u=!Ma()||t==="fixed";o?u||(c=-i.offsetLeft,p=-i.offsetTop):(l=i.width,a=i.height,u&&(c=i.offsetLeft,p=i.offsetTop))}if(Oa(r)<=0){let u=r.ownerDocument,h=u.body,f=getComputedStyle(h),m=u.compatMode==="CSS1Compat"&&parseFloat(f.marginLeft)+parseFloat(f.marginRight)||0,g=Math.abs(r.clientWidth-h.clientWidth-m),w=getComputedStyle(r).scrollbarGutter==="stable both-edges"?g/2:g;w<=p2&&(l-=w)}return{width:l,height:a,x:c,y:p}}function h2(e,t){let n=fs(e,!0,t==="fixed"),o=n.top+e.clientTop,s=n.left+e.clientLeft,r=tr(e),i=e.clientWidth*r.x,l=e.clientHeight*r.y,a=s*r.x,c=o*r.y;return{width:i,height:l,x:a,y:c}}function Zh(e,t,n){let o;if(t==="viewport"||t==="layoutViewport")o=u2(e,n,t);else if(t==="document")o=d2(Yn(e));else if(An(t))o=h2(t,n);else{let s=qh(e);o={x:t.x-s.x,y:t.y-s.y,width:t.width,height:t.height}}return us(o)}function m2(e,t){let n=t.get(e);if(n)return n;let o=uo(e,[],!1).filter(l=>An(l)&&ms(l)!=="body"),s=null,r=Mn(e).position==="fixed",i=r?_o(e):e;for(;An(i)&&!er(i);){let l=Mn(i),a=Qs(i),c=s?s.position:r?"fixed":"";!a&&(c==="fixed"||c==="absolute"&&l.position==="static")?o=o.filter(d=>d!==i):s=l,i=_o(i)}return t.set(e,o),o}function f2(e){let{element:t,boundary:n,rootBoundary:o,strategy:s}=e,i=[...n==="clippingAncestors"?ai(t)?[]:m2(t,this._c):[].concat(n),o],l=Zh(t,i[0],s),a=l.top,c=l.right,p=l.bottom,d=l.left;for(let u=1;u<i.length;u++){let h=Zh(t,i[u],s);a=Ln(h.top,a),c=Xn(h.right,c),p=Xn(h.bottom,p),d=Ln(h.left,d)}return{width:c-d,height:p-a,x:d,y:a}}function g2(e){let{width:t,height:n}=Kh(e);return{width:t,height:n}}function b2(e,t,n){let o=ho(t),s=Yn(t),r=n==="fixed",i=fs(e,!0,r,t),l={scrollLeft:0,scrollTop:0},a=Kn(0);if((o||!r)&&((ms(t)!=="body"||ii(s))&&(l=li(t)),o)){let u=fs(t,!0,r,t);a.x=u.x+t.clientLeft,a.y=u.y+t.clientTop}!o&&s&&(a.x=Oa(s));let c=s&&!o&&!r?Yh(s,l):Kn(0),p=i.left+l.scrollLeft-a.x-c.x,d=i.top+l.scrollTop-a.y-c.y;return{x:p,y:d,width:i.width,height:i.height}}function Tc(e){return Mn(e).position==="static"}function Xh(e,t){if(!ho(e)||Mn(e).position==="fixed")return null;if(t)return t(e);let n=e.offsetParent;return Yn(e)===n&&(n=n.ownerDocument.body),n}function Jh(e,t){let n=Zt(e);if(ai(e))return n;if(!ho(e)){let s=_o(e);for(;s&&!er(s);){if(An(s)&&!Tc(s))return s;s=_o(s)}return n}let o=Xh(e,t);for(;o&&Wh(o)&&Tc(o);)o=Xh(o,t);return o&&er(o)&&Tc(o)&&!Qs(o)?n:o||Uh(e)||n}var w2=async function(e){let t=this.getOffsetParent||Jh,n=this.getDimensions,o=await n(e.floating);return{reference:b2(e.reference,await t(e.floating),e.strategy),floating:{x:0,y:0,width:o.width,height:o.height}}};function v2(e){return Mn(e).direction==="rtl"}var ci={convertOffsetParentRelativeRectToViewportRelativeRect:l2,getDocumentElement:Yn,getClippingRect:f2,getOffsetParent:Jh,getElementRects:w2,getClientRects:c2,getDimensions:g2,getScale:tr,isElement:An,isRTL:v2};function Qh(e,t){return e.x===t.x&&e.y===t.y&&e.width===t.width&&e.height===t.height}function y2(e,t,n){let o=null,s,r=Yn(e);function i(){var p;clearTimeout(s),(p=o)==null||p.disconnect(),o=null}function l(p,d){p===void 0&&(p=!1),d===void 0&&(d=1),i();let u=e.getBoundingClientRect(),{left:h,top:f,width:m,height:g}=u;if(p||t(),!m||!g)return;let w=ri(f),y=ri(r.clientWidth-(h+m)),b=ri(r.clientHeight-(f+g)),v=ri(h),S={rootMargin:-w+"px "+-y+"px "+-b+"px "+-v+"px",threshold:Ln(0,Xn(1,d))||1},A=!0;function L(U){let X=U[0].intersectionRatio;if(!Qh(u,e.getBoundingClientRect()))return l();if(X!==d){if(!A)return l();X?l(!1,X):s=setTimeout(()=>{l(!1,1e-7)},1e3)}A=!1}try{o=new IntersectionObserver(L,{...S,root:r.ownerDocument})}catch{o=new IntersectionObserver(L,S)}o.observe(e)}let a=Zt(e),c=()=>l(n);return a.addEventListener("resize",c),l(!0),()=>{a.removeEventListener("resize",c),i()}}function em(e,t,n,o){o===void 0&&(o={});let{ancestorScroll:s=!0,ancestorResize:r=!0,elementResize:i=typeof ResizeObserver=="function",layoutShift:l=typeof IntersectionObserver=="function",animationFrame:a=!1}=o,c=Oc(e),p=s||r?[...c?uo(c):[],...t?uo(t):[]]:[];p.forEach(w=>{s&&w.addEventListener("scroll",n),r&&w.addEventListener("resize",n)});let d=c&&l?y2(c,n,r):null,u=-1,h=null;i&&(h=new ResizeObserver(w=>{let[y]=w;y&&y.target===c&&h&&t&&(h.unobserve(t),cancelAnimationFrame(u),u=requestAnimationFrame(()=>{var b;(b=h)==null||b.observe(t)})),n()}),c&&!a&&h.observe(c),t&&h.observe(t));let f,m=a?fs(e):null;a&&g();function g(){let w=fs(e);m&&!Qh(m,w)&&n(),m=w,f=requestAnimationFrame(g)}return n(),()=>{var w;p.forEach(y=>{s&&y.removeEventListener("scroll",n),r&&y.removeEventListener("resize",n)}),d?.(),(w=h)==null||w.disconnect(),h=null,a&&cancelAnimationFrame(f)}}var tm=Bh;var nm=Dh,om=Fh,Rc=Hh;var sm=Nh;var rm=(e,t,n)=>{let o=new Map,s=n??{},r={...ci,...s.platform,_c:o};return zh(e,t,{...s,platform:r})};function im(e){return x2(e)}function _c(e){return e.assignedSlot?e.assignedSlot:e.parentNode instanceof ShadowRoot?e.parentNode.host:e.parentNode}function x2(e){for(let t=e;t;t=_c(t))if(t instanceof Element&&getComputedStyle(t).display==="none")return null;for(let t=_c(e);t;t=_c(t)){if(!(t instanceof Element))continue;let n=getComputedStyle(t);if(n.display!=="contents"&&(n.position!=="static"||Qs(n)||t.tagName==="BODY"))return t}return null}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function am(e){return e!==null&&typeof e=="object"&&"getBoundingClientRect"in e&&("contextElement"in e?e instanceof Element:!0)}var k2=!!globalThis?.HTMLElement?.prototype.hasOwnProperty("popover"),Ue=class extends qe{constructor(){super(...arguments),this.localize=new mt(this),this.SUPPORTS_POPOVER=!1,this.active=!1,this.placement="top",this.boundary="viewport",this.distance=0,this.skidding=0,this.arrow=!1,this.arrowPlacement="anchor",this.arrowPadding=10,this.flip=!1,this.flipFallbackPlacements="",this.flipFallbackStrategy="best-fit",this.flipPadding=0,this.shift=!1,this.shiftPadding=0,this.autoSizePadding=0,this.hoverBridge=!1,this.updateHoverBridge=()=>{if(this.hoverBridge&&this.anchorEl&&this.popup){let e=this.anchorEl.getBoundingClientRect(),t=this.popup.getBoundingClientRect(),n=this.placement.includes("top")||this.placement.includes("bottom"),o=0,s=0,r=0,i=0,l=0,a=0,c=0,p=0;n?e.top<t.top?(o=e.left,s=e.bottom,r=e.right,i=e.bottom,l=t.left,a=t.top,c=t.right,p=t.top):(o=t.left,s=t.bottom,r=t.right,i=t.bottom,l=e.left,a=e.top,c=e.right,p=e.top):e.left<t.left?(o=e.right,s=e.top,r=t.left,i=t.top,l=e.right,a=e.bottom,c=t.left,p=t.bottom):(o=t.right,s=t.top,r=e.left,i=e.top,l=t.right,a=t.bottom,c=e.left,p=e.bottom),this.style.setProperty("--hover-bridge-top-left-x",`${o}px`),this.style.setProperty("--hover-bridge-top-left-y",`${s}px`),this.style.setProperty("--hover-bridge-top-right-x",`${r}px`),this.style.setProperty("--hover-bridge-top-right-y",`${i}px`),this.style.setProperty("--hover-bridge-bottom-left-x",`${l}px`),this.style.setProperty("--hover-bridge-bottom-left-y",`${a}px`),this.style.setProperty("--hover-bridge-bottom-right-x",`${c}px`),this.style.setProperty("--hover-bridge-bottom-right-y",`${p}px`)}}}async connectedCallback(){super.connectedCallback(),await this.updateComplete,this.SUPPORTS_POPOVER=k2,this.start()}disconnectedCallback(){super.disconnectedCallback(),this.stop()}async updated(e){super.updated(e),e.has("active")&&(this.active?this.start():this.stop()),e.has("anchor")&&this.handleAnchorChange(),this.active&&(await this.updateComplete,this.reposition())}async handleAnchorChange(){if(await this.stop(),this.anchor&&typeof this.anchor=="string"){let e=this.getRootNode();this.anchorEl=e.getElementById(this.anchor)}else this.anchor instanceof Element||am(this.anchor)?this.anchorEl=this.anchor:this.anchorEl=this.querySelector('[slot="anchor"]');this.anchorEl instanceof HTMLSlotElement&&(this.anchorEl=this.anchorEl.assignedElements({flatten:!0})[0]),this.anchorEl&&this.start()}start(){if(!this.anchorEl||!this.active||!this.isConnected)return;this.cleanup?.(),this.cleanup=void 0,this.popup?.showPopover?.();let e=em(this.anchorEl,this.popup,()=>{this.reposition()});if(!this.active||!this.isConnected){e();return}this.cleanup=e}async stop(){return new Promise(e=>{this.popup?.hidePopover?.(),this.cleanup?(this.cleanup(),this.cleanup=void 0,this.removeAttribute("data-current-placement"),this.style.removeProperty("--auto-size-available-width"),this.style.removeProperty("--auto-size-available-height"),requestAnimationFrame(()=>e())):e()})}reposition(){if(!this.active||!this.anchorEl||!this.popup)return;let e=[tm({mainAxis:this.distance,crossAxis:this.skidding})];this.sync?e.push(Rc({apply:({rects:o})=>{let s=this.sync==="width"||this.sync==="both",r=this.sync==="height"||this.sync==="both";this.popup.style.width=s?`${o.reference.width}px`:"",this.popup.style.height=r?`${o.reference.height}px`:""}})):(this.popup.style.width="",this.popup.style.height="");let t;this.SUPPORTS_POPOVER&&!am(this.anchor)&&this.boundary==="scroll"&&(t=uo(this.anchorEl).filter(o=>o instanceof Element)),this.flip&&e.push(om({boundary:this.flipBoundary||t,fallbackPlacements:this.flipFallbackPlacements,fallbackStrategy:this.flipFallbackStrategy==="best-fit"?"bestFit":"initialPlacement",padding:this.flipPadding})),this.shift&&e.push(nm({boundary:this.shiftBoundary||t,padding:this.shiftPadding})),this.autoSize?e.push(Rc({boundary:this.autoSizeBoundary||t,padding:this.autoSizePadding,apply:({availableWidth:o,availableHeight:s})=>{this.autoSize==="vertical"||this.autoSize==="both"?this.style.setProperty("--auto-size-available-height",`${s}px`):this.style.removeProperty("--auto-size-available-height"),this.autoSize==="horizontal"||this.autoSize==="both"?this.style.setProperty("--auto-size-available-width",`${o}px`):this.style.removeProperty("--auto-size-available-width")}})):(this.style.removeProperty("--auto-size-available-width"),this.style.removeProperty("--auto-size-available-height")),this.arrow&&e.push(sm({element:this.arrowEl,padding:this.arrowPadding}));let n=this.SUPPORTS_POPOVER?o=>ci.getOffsetParent(o,im):ci.getOffsetParent;rm(this.anchorEl,this.popup,{placement:this.placement,middleware:e,strategy:this.SUPPORTS_POPOVER?"absolute":"fixed",platform:{...ci,getOffsetParent:n}}).then(({x:o,y:s,middlewareData:r,placement:i})=>{let l=this.localize.dir()==="rtl",a={top:"bottom",right:"left",bottom:"top",left:"right"}[i.split("-")[0]];if(this.setAttribute("data-current-placement",i),Object.assign(this.popup.style,{left:`${o}px`,top:`${s}px`}),this.arrow){let c=r.arrow.x,p=r.arrow.y,d="",u="",h="",f="";if(this.arrowPlacement==="start"){let m=typeof c=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"";d=typeof p=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"",u=l?m:"",f=l?"":m}else if(this.arrowPlacement==="end"){let m=typeof c=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"";u=l?"":m,f=l?m:"",h=typeof p=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:""}else this.arrowPlacement==="center"?(f=typeof c=="number"?"calc(50% - var(--arrow-size-diagonal))":"",d=typeof p=="number"?"calc(50% - var(--arrow-size-diagonal))":""):(f=typeof c=="number"?`${c}px`:"",d=typeof p=="number"?`${p}px`:"");Object.assign(this.arrowEl.style,{top:d,right:u,bottom:h,left:f,[a]:"calc(var(--arrow-base-offset) - var(--arrow-size-diagonal))"})}}),requestAnimationFrame(()=>this.updateHoverBridge()),this.dispatchEvent(new Lh)}render(){return fe`
      <slot name="anchor" @slotchange=${this.handleAnchorChange}></slot>

      <span
        part="hover-bridge"
        class=${Ye({"popup-hover-bridge":!0,"popup-hover-bridge-visible":this.hoverBridge&&this.active})}
      ></span>

      <div
        popover="manual"
        part="popup"
        class=${Ye({popup:!0,"popup-active":this.active,"popup-fixed":!this.SUPPORTS_POPOVER,"popup-has-arrow":this.arrow})}
      >
        <slot></slot>
        ${this.arrow?fe`<div part="arrow" class="arrow" role="presentation"></div>`:""}
      </div>
    `}};Ue.css=Ah;k([Ee(".popup")],Ue.prototype,"popup",2);k([Ee(".arrow")],Ue.prototype,"arrowEl",2);k([E({attribute:!1,type:Boolean})],Ue.prototype,"SUPPORTS_POPOVER",2);k([E()],Ue.prototype,"anchor",2);k([E({type:Boolean,reflect:!0})],Ue.prototype,"active",2);k([E({reflect:!0})],Ue.prototype,"placement",2);k([E()],Ue.prototype,"boundary",2);k([E({type:Number})],Ue.prototype,"distance",2);k([E({type:Number})],Ue.prototype,"skidding",2);k([E({type:Boolean})],Ue.prototype,"arrow",2);k([E({attribute:"arrow-placement"})],Ue.prototype,"arrowPlacement",2);k([E({attribute:"arrow-padding",type:Number})],Ue.prototype,"arrowPadding",2);k([E({type:Boolean})],Ue.prototype,"flip",2);k([E({attribute:"flip-fallback-placements",converter:{fromAttribute:e=>e.split(" ").map(t=>t.trim()).filter(t=>t!==""),toAttribute:e=>e.join(" ")}})],Ue.prototype,"flipFallbackPlacements",2);k([E({attribute:"flip-fallback-strategy"})],Ue.prototype,"flipFallbackStrategy",2);k([E({type:Object})],Ue.prototype,"flipBoundary",2);k([E({attribute:"flip-padding",type:Number})],Ue.prototype,"flipPadding",2);k([E({type:Boolean})],Ue.prototype,"shift",2);k([E({type:Object})],Ue.prototype,"shiftBoundary",2);k([E({attribute:"shift-padding",type:Number})],Ue.prototype,"shiftPadding",2);k([E({attribute:"auto-size"})],Ue.prototype,"autoSize",2);k([E()],Ue.prototype,"sync",2);k([E({type:Object})],Ue.prototype,"autoSizeBoundary",2);k([E({attribute:"auto-size-padding",type:Number})],Ue.prototype,"autoSizePadding",2);k([E({attribute:"hover-bridge",type:Boolean})],Ue.prototype,"hoverBridge",2);Ue=k([We("wa-popup")],Ue);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var lm=Le`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Jn=class extends qe{constructor(){super(...arguments),this.disableRole=!1,this.hasOutlined=!1,this.label="",this.orientation="horizontal"}handleLabelChange(){this.internals&&(this.internals.role=this.disableRole?"presentation":"group",this.internals.ariaLabel=this.disableRole?null:this.label||null)}handleFocus(e){Ra(e.target)?.classList.add("button-focus")}handleBlur(e){Ra(e.target)?.classList.remove("button-focus")}handleMouseOver(e){Ra(e.target)?.classList.add("button-hover")}handleMouseOut(e){Ra(e.target)?.classList.remove("button-hover")}render(){return fe`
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
    `}};Jn.css=[lm];k([Ee("slot")],Jn.prototype,"defaultSlot",2);k([at()],Jn.prototype,"disableRole",2);k([at()],Jn.prototype,"hasOutlined",2);k([E()],Jn.prototype,"label",2);k([E({reflect:!0})],Jn.prototype,"orientation",2);k([Ae(["label","disableRole"])],Jn.prototype,"handleLabelChange",1);Jn=k([We("wa-button-group")],Jn);function Ra(e){let t="wa-button, wa-radio-button";return e.closest(t)??e.querySelector(t)}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var cm=Le`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var zt=class extends qe{constructor(){super(...arguments),this.localize=new mt(this),this.animationGeneration=0,this.isAnimating=!1,this.open=!1,this.disabled=!1,this.appearance="outlined",this.iconPlacement="end"}disconnectedCallback(){super.disconnectedCallback(),this.detailsObserver?.disconnect()}firstUpdated(e){super.firstUpdated(e),this.body.style.height=this.open?"auto":"0",this.open&&(this.details.open=!0),this.detailsObserver=new MutationObserver(t=>{for(let n of t)n.type==="attributes"&&n.attributeName==="open"&&(this.details.open?this.show():this.hide())}),this.detailsObserver.observe(this.details,{attributes:!0})}updated(e){e.has("isAnimating")&&this.customStates.set("animating",this.isAnimating)}handleSummaryClick(e){e.composedPath().some(o=>{if(!(o instanceof HTMLElement))return!1;let s=o.tagName?.toLowerCase();return["a","button","input","textarea","select"].includes(s)?!0:o instanceof wt?!("disabled"in o)||!o.disabled:!1})||(e.preventDefault(),this.disabled||(this.open?this.hide():this.show(),this.header.focus()))}handleSummaryKeyDown(e){(e.key==="Enter"||e.key===" ")&&(e.preventDefault(),this.open?this.hide():this.show()),(e.key==="ArrowUp"||e.key==="ArrowLeft")&&(e.preventDefault(),this.hide()),(e.key==="ArrowDown"||e.key==="ArrowRight")&&(e.preventDefault(),this.show())}closeOthersWithSameName(){if(!this.name)return;this.getRootNode().querySelectorAll(`wa-details[name="${this.name}"]`).forEach(n=>{n!==this&&n.open&&(n.open=!1)})}async handleOpenChange(){this.animationGeneration++;let e=this.animationGeneration;if(this.open){this.details.open=!0;let t=new Zs;if(this.dispatchEvent(t),t.defaultPrevented){this.open=!1,this.details.open=!1;return}this.closeOthersWithSameName(),this.isAnimating=!0;let n=Ec(getComputedStyle(this.body).getPropertyValue("--show-duration")),o=getComputedStyle(this.body).getPropertyValue("--wa-transition-easing")||"ease";if(await Cc(this.body,[{height:"0",opacity:"0"},{height:`${this.body.scrollHeight}px`,opacity:"1"}],{duration:n,easing:o}),this.animationGeneration!==e)return;this.body.style.height="auto",this.isAnimating=!1,this.dispatchEvent(new qs)}else{let t=new Xs;if(this.dispatchEvent(t),t.defaultPrevented){this.details.open=!0,this.open=!0;return}this.isAnimating=!0;let n=Ec(getComputedStyle(this.body).getPropertyValue("--hide-duration")),o=getComputedStyle(this.body).getPropertyValue("--wa-transition-easing")||"ease";if(await Cc(this.body,[{height:`${this.body.scrollHeight}px`,opacity:"1"},{height:"0",opacity:"0"}],{duration:n,easing:o}),this.animationGeneration!==e)return;this.body.style.height="0",this.isAnimating=!1,this.details.open=!1,this.dispatchEvent(new Ks)}}async show(){if(!(this.open||this.disabled))return this.open=!0,co(this,"wa-after-show")}async hide(){if(!(!this.open||this.disabled))return this.open=!1,co(this,"wa-after-hide")}render(){let e=this.hasUpdated?this.localize.dir()==="rtl":this.dir==="rtl";return fe`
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
          class=${Ye({body:!0,animating:this.isAnimating})}
          role="region"
          aria-labelledby="header"
        >
          <slot part="content" id="content" class="content"></slot>
        </div>
      </details>
    `}};zt.css=cm;k([Ee("details")],zt.prototype,"details",2);k([Ee("summary")],zt.prototype,"header",2);k([Ee(".body")],zt.prototype,"body",2);k([Ee(".expand-icon-slot")],zt.prototype,"expandIconSlot",2);k([at()],zt.prototype,"isAnimating",2);k([E({type:Boolean,reflect:!0})],zt.prototype,"open",2);k([E()],zt.prototype,"summary",2);k([E({reflect:!0})],zt.prototype,"name",2);k([E({type:Boolean,reflect:!0})],zt.prototype,"disabled",2);k([E({reflect:!0})],zt.prototype,"appearance",2);k([E({attribute:"icon-placement",reflect:!0})],zt.prototype,"iconPlacement",2);k([Ae("open",{waitUntilFirstUpdate:!0})],zt.prototype,"handleOpenChange",1);zt=k([We("wa-details")],zt);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var dm=Le`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function*Pc(e=document.activeElement){e!=null&&(yield e,"shadowRoot"in e&&e.shadowRoot&&e.shadowRoot.mode!=="closed"&&(yield*Pc(e.shadowRoot.activeElement)))}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function pm(e,t){let n=e.metaKey||e.ctrlKey||e.shiftKey||e.altKey;e.key==="Enter"&&!n&&setTimeout(()=>{!e.defaultPrevented&&!e.isComposing&&$2(t)})}var S2=new Map([["input",!0],["wa-input",!0],["wa-tag-input",!0],["wa-number-input",!0],["wa-otp-input",!0],["wa-slider",!0]]),C2=new Map([["button",!1],["checkbox",!1],["color",!1],["date",!1],["datetime-local",!1],["email",!0],["file",!1],["hidden",!1],["image",!1],["month",!1],["number",!0],["password",!0],["radio",!1],["range",!1],["reset",!0],["search",!0],["submit",!1],["tel",!0],["text",!0],["time",!1],["url",!0],["week",!1]]),E2=e=>{let t=e?.localName;if(!t||!!!S2.get(t))return!1;if(t!=="input"&&t!=="wa-input")return!0;let o=e.type;return!!C2.get(o)};function $2(e){let t=null;if("form"in e&&(t=e.form),!t&&"getForm"in e&&(t=e.getForm()),!t)return;let n=Array.from(t.elements),o=n.find(s=>s.type==="submit");if(o){if(o.matches(":disabled"))return;["input","button"].includes(o.localName)?t.requestSubmit(o):o.click();return}n.filter(E2).length===1&&t.requestSubmit(null)}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function L2(e,t){try{e.setPointerCapture(t.pointerId)}catch{}}var Ic=typeof window<"u"&&"ontouchstart"in window,di=class{constructor(e,t){this.isActive=!1,this.isDragging=!1,this.handleDragStart=n=>{let o="touches"in n?n.touches[0].clientX:n.clientX,s="touches"in n?n.touches[0].clientY:n.clientY;this.isDragging||!Ic&&n.buttons>1||(this.isDragging=!0,n instanceof PointerEvent&&L2(this.element,n),document.addEventListener("pointerup",this.handleDragStop),document.addEventListener("pointermove",this.handleDragMove),document.addEventListener("pointercancel",this.handleDragStop),document.addEventListener("touchend",this.handleDragStop),document.addEventListener("touchmove",this.handleDragMove),document.addEventListener("touchcancel",this.handleDragStop),this.options.start(o,s))},this.handleDragStop=n=>{let o="changedTouches"in n?n.changedTouches[0].clientX:n.clientX,s="changedTouches"in n?n.changedTouches[0].clientY:n.clientY;this.isDragging=!1,document.removeEventListener("pointerup",this.handleDragStop),document.removeEventListener("pointermove",this.handleDragMove),document.removeEventListener("pointercancel",this.handleDragStop),document.removeEventListener("touchend",this.handleDragStop),document.removeEventListener("touchmove",this.handleDragMove),document.removeEventListener("touchcancel",this.handleDragStop),this.options.stop(o,s)},this.handleDragMove=n=>{let o="touches"in n?n.touches[0].clientX:n.clientX,s="touches"in n?n.touches[0].clientY:n.clientY;window.getSelection()?.removeAllRanges(),this.options.move(o,s)},this.element=e,this.options={start:()=>{},stop:()=>{},move:()=>{},...t},this.start()}start(){this.isActive||(this.element.addEventListener("pointerdown",this.handleDragStart),Ic&&this.element.addEventListener("touchstart",this.handleDragStart),this.isActive=!0)}stop(){document.removeEventListener("pointerup",this.handleDragStop),document.removeEventListener("pointermove",this.handleDragMove),document.removeEventListener("pointercancel",this.handleDragStop),document.removeEventListener("touchend",this.handleDragStop),document.removeEventListener("touchmove",this.handleDragMove),document.removeEventListener("touchcancel",this.handleDragStop),this.element.removeEventListener("pointerdown",this.handleDragStart),Ic&&this.element.removeEventListener("touchstart",this.handleDragStart),this.isActive=!1,this.isDragging=!1}toggle(e){(e!==void 0?e:!this.isActive)?this.start():this.stop()}};var um="useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict";var hm=(e=21)=>{let t="",n=crypto.getRandomValues(new Uint8Array(e|=0));for(;e--;)t+=um[n[e]&63];return t};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function dn(e,t,n){let o=s=>Object.is(s,-0)?0:s;return e<t?o(t):e>n?o(n):o(e)}function mm(e=""){return`${e}${hm()}`}/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var fm="important",A2=" !"+fm,gs=Ao(class extends Un{constructor(e){if(super(e),e.type!==ln.ATTRIBUTE||e.name!=="style"||e.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(e){return Object.keys(e).reduce((t,n)=>{let o=e[n];return o==null?t:t+`${n=n.includes("-")?n:n.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${o};`},"")}update(e,[t]){let{style:n}=e.element;if(this.ft===void 0)return this.ft=new Set(Object.keys(t)),this.render(t);for(let o of this.ft)t[o]==null&&(this.ft.delete(o),o.includes("-")?n.removeProperty(o):n[o]=null);for(let o in t){let s=t[o];if(s!=null){this.ft.add(o);let r=typeof s=="string"&&s.endsWith(A2);o.includes("-")||r?n.setProperty(o,r?s.slice(0,-11):s,r?fm:""):n[o]=s}}return $t}});/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function zc(e,t,n){let o=(e-t)/n;return Math.abs(o-Math.round(o))>1e-9}var M2=()=>({observedAttributes:["min","max","step"],checkValidity(e){let t={message:"",isValid:!0,invalidKeys:[]},n=(o,s,r,i)=>{if(typeof document>"u")return"";let l=document.createElement("input");return l.type="range",l.min=String(s),l.max=String(r),l.step=String(i),l.value=String(o),l.checkValidity(),l.validationMessage};if(e.isRange){let o=e.minValue,s=e.maxValue;if(o<e.min)return t.isValid=!1,t.invalidKeys.push("rangeUnderflow"),t.message=n(o,e.min,e.max,e.step)||`Value must be greater than or equal to ${e.min}.`,t;if(s>e.max)return t.isValid=!1,t.invalidKeys.push("rangeOverflow"),t.message=n(s,e.min,e.max,e.step)||`Value must be less than or equal to ${e.max}.`,t;if(e.step&&e.step!==1){let r=zc(o,e.min,e.step),i=zc(s,e.min,e.step);if(r||i){t.isValid=!1,t.invalidKeys.push("stepMismatch");let l=r?o:s;return t.message=n(l,e.min,e.max,e.step)||`Value must be a multiple of ${e.step}.`,t}}}else{let o=e.value;if(o<e.min)return t.isValid=!1,t.invalidKeys.push("rangeUnderflow"),t.message=n(o,e.min,e.max,e.step)||`Value must be greater than or equal to ${e.min}.`,t;if(o>e.max)return t.isValid=!1,t.invalidKeys.push("rangeOverflow"),t.message=n(o,e.min,e.max,e.step)||`Value must be less than or equal to ${e.max}.`,t;if(e.step&&e.step!==1&&zc(o,e.min,e.step))return t.isValid=!1,t.invalidKeys.push("stepMismatch"),t.message=n(o,e.min,e.max,e.step)||`Value must be a multiple of ${e.step}.`,t}return t}}),Re=class extends wt{constructor(){super(...arguments),this.draggableThumbMin=null,this.draggableThumbMax=null,this.hasSlotController=new To(this,"hint","label"),this.localize=new mt(this),this.activeThumb=null,this.lastTrackPosition=null,this.label="",this.hint="",this.minValue=0,this.maxValue=50,this.defaultValue=this.getAttribute("value")==null?this.minValue:Number(this.getAttribute("value")),this._value=null,this.range=!1,this.disabled=!1,this.readonly=!1,this.orientation="horizontal",this.size="m",this.min=0,this.max=100,this.step=1,this.tooltipDistance=8,this.tooltipPlacement="top",this.withMarkers=!1,this.withTooltip=!1,this.withLabel=!1,this.withHint=!1}static get validators(){return[...super.validators,M2()]}get focusableAnchor(){return this.isRange?this.thumbMin||this.slider:this.slider}get validationTarget(){return this.focusableAnchor}get value(){if(this.valueHasChanged){let t=this._value??this.minValue??0;return dn(t,this.min,this.max)}let e=this._value??this.defaultValue;return dn(e,this.min,this.max)}set value(e){e=Number(e)??this.minValue,this._value!==e&&(this.valueHasChanged=!0,this._value=e)}get isRange(){return this.range}handleSizeChange(){Gn(this.localName,this.size)}firstUpdated(e){super.firstUpdated(e),this.isRange?(this.draggableThumbMin=new di(this.thumbMin,{start:()=>{this.activeThumb="min",this.trackBoundingClientRect=this.track.getBoundingClientRect(),this.valueWhenDraggingStarted=this.minValue,this.customStates.set("dragging",!0),this.showRangeTooltips()},move:(t,n)=>{this.setThumbValueFromCoordinates(t,n,"min")},stop:()=>{this.minValue!==this.valueWhenDraggingStarted&&(this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0),this.hideRangeTooltips(),this.customStates.set("dragging",!1),this.valueWhenDraggingStarted=void 0,this.activeThumb=null}}),this.draggableThumbMax=new di(this.thumbMax,{start:()=>{this.activeThumb="max",this.trackBoundingClientRect=this.track.getBoundingClientRect(),this.valueWhenDraggingStarted=this.maxValue,this.customStates.set("dragging",!0),this.showRangeTooltips()},move:(t,n)=>{this.setThumbValueFromCoordinates(t,n,"max")},stop:()=>{this.maxValue!==this.valueWhenDraggingStarted&&(this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0),this.hideRangeTooltips(),this.customStates.set("dragging",!1),this.valueWhenDraggingStarted=void 0,this.activeThumb=null}}),this.draggableTrack=new di(this.track,{start:(t,n)=>{if(this.trackBoundingClientRect=this.track.getBoundingClientRect(),this.activeThumb)this.valueWhenDraggingStarted=this.activeThumb==="min"?this.minValue:this.maxValue;else{let o=this.getValueFromCoordinates(t,n),s=Math.abs(o-this.minValue),r=Math.abs(o-this.maxValue);if(s===r)if(o>this.maxValue)this.activeThumb="max";else if(o<this.minValue)this.activeThumb="min";else{let i=this.localize.dir()==="rtl",l=this.orientation==="vertical",a=l?n:t,c=this.lastTrackPosition||a;this.lastTrackPosition=a;let p=a>c!==i&&!l||a<c&&l;this.activeThumb=p?"max":"min"}else this.activeThumb=s<=r?"min":"max";this.valueWhenDraggingStarted=this.activeThumb==="min"?this.minValue:this.maxValue}this.customStates.set("dragging",!0),this.setThumbValueFromCoordinates(t,n,this.activeThumb),this.showRangeTooltips()},move:(t,n)=>{this.activeThumb&&this.setThumbValueFromCoordinates(t,n,this.activeThumb)},stop:()=>{this.activeThumb&&(this.activeThumb==="min"?this.minValue:this.maxValue)!==this.valueWhenDraggingStarted&&(this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0),this.hideRangeTooltips(),this.customStates.set("dragging",!1),this.valueWhenDraggingStarted=void 0,this.activeThumb=null}})):this.draggableTrack=new di(this.slider,{start:(t,n)=>{this.trackBoundingClientRect=this.track.getBoundingClientRect(),this.valueWhenDraggingStarted=this.value,this.customStates.set("dragging",!0),this.setValueFromCoordinates(t,n),this.showTooltip()},move:(t,n)=>{this.setValueFromCoordinates(t,n)},stop:()=>{this.value!==this.valueWhenDraggingStarted&&(this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0),this.hideTooltip(),this.customStates.set("dragging",!1),this.valueWhenDraggingStarted=void 0}})}willUpdate(e){this.isRange&&(e.has("minValue")||e.has("maxValue")||e.has("min")||e.has("max"))&&(this.minValue=dn(this.minValue,this.min,this.maxValue),this.maxValue=dn(this.maxValue,this.minValue,this.max)),super.willUpdate(e)}updated(e){if(this.isRange&&(e.has("minValue")||e.has("maxValue"))&&this.updateFormValue(),e.has("disabled")||e.has("readonly")){let t=!(this.disabled||this.readonly);this.isRange&&(this.draggableThumbMin&&this.draggableThumbMin.toggle(t),this.draggableThumbMax&&this.draggableThumbMax.toggle(t)),this.draggableTrack&&this.draggableTrack.toggle(t)}super.updated(e)}formDisabledCallback(e){this.disabled=e}formResetCallback(){this.isRange?(this.minValue=parseFloat(this.getAttribute("min-value")??String(this.min)),this.maxValue=parseFloat(this.getAttribute("max-value")??String(this.max))):(this._value=null,this.defaultValue=this.defaultValue??parseFloat(this.getAttribute("value")??String(this.min))),this.valueHasChanged=!1,this.hasInteracted=!1,super.formResetCallback()}clampAndRoundToStep(e){let t=Number(this.step),n=Number(this.min),o=Number(this.max);e=Math.round((e-n)/t)*t+n,e=dn(e,n,o);let s=r=>(String(r).split(".")[1]||"").replace(/0+$/g,"").length;return parseFloat(e.toFixed(Math.max(s(t),s(n))))}getPercentageFromValue(e){return(e-this.min)/(this.max-this.min)*100}getValueFromCoordinates(e,t){let n=this.localize.dir()==="rtl",o=this.orientation==="vertical",{top:s,right:r,bottom:i,left:l,height:a,width:c}=this.trackBoundingClientRect,p=o?t:e,d=o?{start:s,end:i,size:a}:{start:l,end:r,size:c},h=(o||n?d.end-p:p-d.start)/d.size;return this.clampAndRoundToStep(this.min+(this.max-this.min)*h)}handleBlur(){this.isRange?requestAnimationFrame(()=>{let e=this.shadowRoot?.activeElement;e===this.thumbMin||e===this.thumbMax||this.hideRangeTooltips()}):this.hideTooltip(),this.customStates.set("focused",!1),this.dispatchEvent(new FocusEvent("blur",{bubbles:!0,composed:!0}))}handleFocus(e){let t=e.target;this.isRange?(t===this.thumbMin?this.activeThumb="min":t===this.thumbMax&&(this.activeThumb="max"),this.showRangeTooltips()):this.showTooltip(),this.customStates.set("focused",!0),this.dispatchEvent(new FocusEvent("focus",{bubbles:!0,composed:!0}))}handleKeyDown(e){let t=this.localize.dir()==="rtl",n=e.target;if(this.disabled||this.readonly||this.isRange&&(n===this.thumbMin?this.activeThumb="min":n===this.thumbMax&&(this.activeThumb="max"),!this.activeThumb))return;let o=this.isRange?this.activeThumb==="min"?this.minValue:this.maxValue:this.value,s=o;switch(e.key){case"ArrowUp":case(t?"ArrowLeft":"ArrowRight"):e.preventDefault(),s=this.clampAndRoundToStep(o+this.step);break;case"ArrowDown":case(t?"ArrowRight":"ArrowLeft"):e.preventDefault(),s=this.clampAndRoundToStep(o-this.step);break;case"Home":e.preventDefault(),s=this.isRange&&this.activeThumb==="min"?this.min:this.isRange?this.minValue:this.min;break;case"End":e.preventDefault(),s=this.isRange&&this.activeThumb==="max"?this.max:this.isRange?this.maxValue:this.max;break;case"PageUp":e.preventDefault();let r=Math.max(o+(this.max-this.min)/10,o+this.step);s=this.clampAndRoundToStep(r);break;case"PageDown":e.preventDefault();let i=Math.min(o-(this.max-this.min)/10,o-this.step);s=this.clampAndRoundToStep(i);break;case"Enter":pm(e,this);return}s!==o&&(this.isRange?(this.activeThumb==="min"?s>this.maxValue?(this.maxValue=s,this.minValue=s):this.minValue=Math.max(this.min,s):s<this.minValue?(this.minValue=s,this.maxValue=s):this.maxValue=Math.min(this.max,s),this.updateFormValue()):this.value=dn(s,this.min,this.max),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0)}handleLabelPointerDown(e){e.preventDefault(),this.disabled||(this.isRange?this.thumbMin?.focus():this.slider.focus())}setValueFromCoordinates(e,t){let n=this.value;this.value=this.getValueFromCoordinates(e,t),this.value!==n&&this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))})}setThumbValueFromCoordinates(e,t,n){let o=this.getValueFromCoordinates(e,t),s=n==="min"?this.minValue:this.maxValue;n==="min"?o>this.maxValue?(this.maxValue=o,this.minValue=o):this.minValue=Math.max(this.min,o):o<this.minValue?(this.minValue=o,this.maxValue=o):this.maxValue=Math.min(this.max,o),s!==(n==="min"?this.minValue:this.maxValue)&&(this.updateFormValue(),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))}))}showTooltip(){this.withTooltip&&this.tooltip&&(this.tooltip.open=!0)}hideTooltip(){this.withTooltip&&this.tooltip&&(this.tooltip.open=!1)}showRangeTooltips(){if(!this.withTooltip)return;let e=this.shadowRoot?.getElementById("tooltip-thumb-min"),t=this.shadowRoot?.getElementById("tooltip-thumb-max");this.activeThumb==="min"?(e&&(e.open=!0),t&&(t.open=!1)):this.activeThumb==="max"&&(t&&(t.open=!0),e&&(e.open=!1))}hideRangeTooltips(){if(!this.withTooltip)return;let e=this.shadowRoot?.getElementById("tooltip-thumb-min"),t=this.shadowRoot?.getElementById("tooltip-thumb-max");e&&(e.open=!1),t&&(t.open=!1)}updateFormValue(e){if(this.isRange){let t=new FormData;t.append(this.name||"",String(this.minValue)),t.append(this.name||"",String(this.maxValue)),this.setValue(t,t);return}super.updateFormValue(e)}focus(){this.isRange?this.thumbMin?.focus():this.slider.focus()}blur(){if(this.isRange){for(let e of Pc())if(e===this.thumbMin){this.thumbMin.blur();break}else if(e===this.thumbMax){this.thumbMax.blur();break}}else this.slider.blur()}stepDown(){if(this.isRange){let e=this.clampAndRoundToStep(this.minValue-this.step);this.minValue=dn(e,this.min,this.maxValue),this.updateFormValue()}else{let e=this.clampAndRoundToStep(this.value-this.step);this.value=e}}stepUp(){if(this.isRange){let e=this.clampAndRoundToStep(this.maxValue+this.step);this.maxValue=dn(e,this.minValue,this.max),this.updateFormValue()}else{let e=this.clampAndRoundToStep(this.value+this.step);this.value=e}}render(){let e=this.hasSlotController.test("label","withLabel"),t=this.hasSlotController.test("hint","withHint"),n=this.label?!0:!!e,o=this.hint?!0:!!t,s=this.hasSlotController.test("reference"),r=Ye({xs:this.size==="xs",s:this.size==="s"||this.size==="small",m:this.size==="m"||this.size==="medium",l:this.size==="l"||this.size==="large",xl:this.size==="xl",small:this.size==="small"||this.size==="s",medium:this.size==="medium"||this.size==="m",large:this.size==="large"||this.size==="l",horizontal:this.orientation==="horizontal",vertical:this.orientation==="vertical",disabled:this.disabled}),i=[];if(this.withMarkers)for(let u=this.min;u<=this.max;u+=this.step)i.push(this.getPercentageFromValue(u));let l=fe`
      <label
        id="label"
        part="label"
        for=${this.isRange?"thumb-min":"text-box"}
        class=${Ye({vh:!n,"has-label":n})}
        @pointerdown=${this.handleLabelPointerDown}
      >
        <slot name="label">${this.label}</slot>
      </label>
    `,a=fe`
      <div
        id="hint"
        part="hint"
        class=${Ye({"has-slotted":o})}
      >
        <slot name="hint">${this.hint}</slot>
      </div>
    `,c=this.withMarkers?fe`
          <div id="markers" part="markers">
            ${i.map(u=>fe`<span part="marker" class="marker" style=${gs({"--position":`${u}%`})}></span>`)}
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
        ${l}

        <div id="slider" part="slider" class=${r}>
          <div id="track" part="track">
            <div
              id="indicator"
              part="indicator"
              style=${gs({"--start":`${Math.min(u,h)}%`,"--end":`${Math.max(u,h)}%`})}
            ></div>

            ${c}

            <span
              id="thumb-min"
              part="thumb thumb-min"
              style=${gs({"--position":`${u}%`})}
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
              style=${gs({"--position":`${h}%`})}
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
      `}else{let u=dn(this.getPercentageFromValue(this.value),0,100),h=dn(this.getPercentageFromValue(typeof this.indicatorOffset=="number"?this.indicatorOffset:this.min),0,100);return fe`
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
              style=${gs({"--start":`${h}%`,"--end":`${u}%`})}
            ></div>

            ${c}
            <span id="thumb" part="thumb" style=${gs({"--position":`${u}%`})}></span>
          </div>

          ${p} ${a}
        </div>

        ${d("thumb",this.value)}
      `}}};Re.formAssociated=!0;Re.observeSlots=!0;Re.css=[Zn,Gs,dm];k([Ee("#slider")],Re.prototype,"slider",2);k([Ee("#thumb")],Re.prototype,"thumb",2);k([Ee("#thumb-min")],Re.prototype,"thumbMin",2);k([Ee("#thumb-max")],Re.prototype,"thumbMax",2);k([Ee("#track")],Re.prototype,"track",2);k([Ee("#tooltip")],Re.prototype,"tooltip",2);k([E()],Re.prototype,"label",2);k([E({attribute:"hint"})],Re.prototype,"hint",2);k([E({reflect:!0})],Re.prototype,"name",2);k([E({type:Number,attribute:"min-value"})],Re.prototype,"minValue",2);k([E({type:Number,attribute:"max-value"})],Re.prototype,"maxValue",2);k([E({attribute:"value",reflect:!0,type:Number})],Re.prototype,"defaultValue",2);k([at()],Re.prototype,"value",1);k([E({type:Boolean,reflect:!0})],Re.prototype,"range",2);k([E({type:Boolean})],Re.prototype,"disabled",2);k([E({type:Boolean,reflect:!0})],Re.prototype,"readonly",2);k([E({reflect:!0})],Re.prototype,"orientation",2);k([E({reflect:!0})],Re.prototype,"size",2);k([Ae("size")],Re.prototype,"handleSizeChange",1);k([E({attribute:"indicator-offset",type:Number})],Re.prototype,"indicatorOffset",2);k([E({type:Number})],Re.prototype,"min",2);k([E({type:Number})],Re.prototype,"max",2);k([E({type:Number})],Re.prototype,"step",2);k([E({type:Boolean})],Re.prototype,"autofocus",2);k([E({attribute:"tooltip-distance",type:Number})],Re.prototype,"tooltipDistance",2);k([E({attribute:"tooltip-placement",reflect:!0})],Re.prototype,"tooltipPlacement",2);k([E({attribute:"with-markers",type:Boolean})],Re.prototype,"withMarkers",2);k([E({attribute:"with-tooltip",type:Boolean})],Re.prototype,"withTooltip",2);k([E({attribute:"with-label",type:Boolean})],Re.prototype,"withLabel",2);k([E({attribute:"with-hint",type:Boolean})],Re.prototype,"withHint",2);k([E({attribute:!1})],Re.prototype,"valueFormatter",2);Re=k([We("wa-slider")],Re);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var gm=Le`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function bm(e,t){for(;t;){if(t===e)return!0;t instanceof Element&&t.assignedSlot?t=t.assignedSlot:t.parentNode?t=t.parentNode:t instanceof ShadowRoot?t=t.host:t=null}return!1}var lt=class extends qe{constructor(){super(...arguments),this.dismissedByPress=!1,this.placement="top",this.disabled=!1,this.distance=8,this.open=!1,this.skidding=0,this.showDelay=150,this.hideDelay=0,this.trigger="hover focus",this.withoutArrow=!1,this.for=null,this.anchor=null,this.eventController=new AbortController,this.handleBlur=()=>{this.dismissedByPress=!1,this.hasTrigger("focus")&&this.hide()},this.handleClick=e=>{if(this.hasTrigger("click")){this.open?this.hide():this.show();return}this.hasTrigger("manual")||e.detail===0&&this.lightDismiss()},this.handleFocus=()=>{this.dismissedByPress||this.hasTrigger("focus")&&this.show()},this.handlePointerDown=e=>{e.pointerType==="touch"||this.hasTrigger("click")||this.hasTrigger("manual")||this.lightDismiss()},this.handleDocumentKeyDown=e=>{this.hasTrigger("manual")||e.key==="Escape"&&this.open&&Ca(this)&&(e.preventDefault(),e.stopPropagation(),this.hide())},this.handleDocumentClick=e=>{this.hasTrigger("manual")||this.anchor&&e.composedPath().includes(this.anchor)||this.hide()},this.handleMouseOver=()=>{this.dismissedByPress||this.hasTrigger("hover")&&(clearTimeout(this.hoverTimeout),this.hoverTimeout=window.setTimeout(()=>this.show(),this.showDelay))},this.handleMouseOut=e=>{let t=e.relatedTarget,n=!!(t&&this.anchor&&bm(this.anchor,t)),o=!!(t&&bm(this,t));n||o||(this.dismissedByPress=!1,this.hasTrigger("hover")&&(clearTimeout(this.hoverTimeout),this.hoverTimeout=window.setTimeout(()=>{this.hide()},this.hideDelay)))}}connectedCallback(){super.connectedCallback(),typeof document<"u"&&(this.eventController.signal.aborted&&(this.eventController=new AbortController),this.addEventListener("mouseout",this.handleMouseOut),this.dismissedByPress=!1,this.open&&(this.open=!1,this.updateComplete.then(()=>{this.disabled||(this.open=!0)})),this.id||(this.id=mm("wa-tooltip-")),this.for&&this.anchor?(this.anchor=null,this.handleForChange()):this.for&&this.handleForChange())}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("keydown",this.handleDocumentKeyDown),document.removeEventListener("click",this.handleDocumentClick),Ys(this),this.eventController.abort(null),this.anchor&&this.removeFromAriaLabelledBy(this.anchor,this.id)}firstUpdated(e){this.body.hidden=!this.open,this.open&&(this.popup.active=!0,this.popup.reposition()),super.firstUpdated(e)}lightDismiss(){clearTimeout(this.hoverTimeout),this.dismissedByPress=!0,this.hide()}hasTrigger(e){return this.trigger.split(" ").includes(e)}addToAriaLabelledBy(e,t){let o=(e.getAttribute("aria-labelledby")||"").split(/\s+/).filter(Boolean);o.includes(t)||(o.push(t),e.setAttribute("aria-labelledby",o.join(" ")))}removeFromAriaLabelledBy(e,t){let s=(e.getAttribute("aria-labelledby")||"").split(/\s+/).filter(Boolean).filter(r=>r!==t);s.length>0?e.setAttribute("aria-labelledby",s.join(" ")):e.removeAttribute("aria-labelledby")}async handleOpenChange(){if(this.open){if(this.disabled){this.open=!1;return}let e=new Zs;if(this.dispatchEvent(e),e.defaultPrevented){this.open=!1;return}this.hasTrigger("manual")||(document.addEventListener("keydown",this.handleDocumentKeyDown,{signal:this.eventController.signal}),document.addEventListener("click",this.handleDocumentClick,{signal:this.eventController.signal}),Sa(this)),this.body.hidden=!1,this.popup.active=!0,await Js(this.popup.popup,"show-with-scale"),this.popup.reposition(),this.dispatchEvent(new qs)}else{let e=new Xs;if(this.dispatchEvent(e),e.defaultPrevented){this.open=!0;return}document.removeEventListener("keydown",this.handleDocumentKeyDown),document.removeEventListener("click",this.handleDocumentClick),Ys(this),await Js(this.popup.popup,"hide-with-scale"),this.popup.active=!1,this.body.hidden=!0,this.dispatchEvent(new Ks)}}handleForChange(){let e=this.getRootNode?.();if(!e)return;let t=this.for?e.getElementById?.(this.for):null,n=this.anchor;if(t===n)return;this.dismissedByPress=!1;let{signal:o}=this.eventController;t&&(this.addToAriaLabelledBy(t,this.id),t.addEventListener("blur",this.handleBlur,{capture:!0,signal:o}),t.addEventListener("focus",this.handleFocus,{capture:!0,signal:o}),t.addEventListener("click",this.handleClick,{signal:o}),t.addEventListener("pointerdown",this.handlePointerDown,{signal:o}),t.addEventListener("mouseover",this.handleMouseOver,{signal:o}),t.addEventListener("mouseout",this.handleMouseOut,{signal:o})),n&&(this.removeFromAriaLabelledBy(n,this.id),n.removeEventListener("blur",this.handleBlur,{capture:!0}),n.removeEventListener("focus",this.handleFocus,{capture:!0}),n.removeEventListener("click",this.handleClick),n.removeEventListener("pointerdown",this.handlePointerDown),n.removeEventListener("mouseover",this.handleMouseOver),n.removeEventListener("mouseout",this.handleMouseOut)),this.anchor=t}async handleOptionsChange(){this.hasUpdated&&(await this.updateComplete,this.popup.reposition())}handleDisabledChange(){this.disabled&&this.open&&this.hide()}async show(){if(!(this.open||this.disabled))return this.open=!0,co(this,"wa-after-show")}async hide(){if(this.open)return this.open=!1,co(this,"wa-after-hide")}render(){return fe`
      <wa-popup
        part="base tooltip"
        exportparts="
          popup:base__popup,
          arrow:base__arrow,
          popup:tooltip__popup,
          arrow:tooltip__arrow
        "
        class=${Ye({tooltip:!0,"tooltip-open":this.open})}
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
    `}};lt.css=gm;lt.dependencies={"wa-popup":Ue};k([Ee("slot:not([name])")],lt.prototype,"defaultSlot",2);k([Ee(".body")],lt.prototype,"body",2);k([Ee("wa-popup")],lt.prototype,"popup",2);k([E()],lt.prototype,"placement",2);k([E({type:Boolean,reflect:!0})],lt.prototype,"disabled",2);k([E({type:Number})],lt.prototype,"distance",2);k([E({type:Boolean,reflect:!0})],lt.prototype,"open",2);k([E({type:Number})],lt.prototype,"skidding",2);k([E({attribute:"show-delay",type:Number})],lt.prototype,"showDelay",2);k([E({attribute:"hide-delay",type:Number})],lt.prototype,"hideDelay",2);k([E()],lt.prototype,"trigger",2);k([E({attribute:"without-arrow",type:Boolean,reflect:!0})],lt.prototype,"withoutArrow",2);k([E()],lt.prototype,"for",2);k([at()],lt.prototype,"anchor",2);k([Ae("open",{waitUntilFirstUpdate:!0})],lt.prototype,"handleOpenChange",1);k([Ae("for")],lt.prototype,"handleForChange",1);k([Ae(["distance","placement","skidding"])],lt.prototype,"handleOptionsChange",1);k([Ae("disabled")],lt.prototype,"handleDisabledChange",1);lt=k([We("wa-tooltip")],lt);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var wm=Le`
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
 */var vm=Ao(class extends Un{constructor(e){if(super(e),e.type!==ln.PROPERTY&&e.type!==ln.ATTRIBUTE&&e.type!==ln.BOOLEAN_ATTRIBUTE)throw Error("The `live` directive is not allowed on child or event bindings");if(!wh(e))throw Error("`live` bindings can only contain a single expression")}render(e){return e}update(e,[t]){if(t===$t||t===Ke)return t;let n=e.element,o=e.name;if(e.type===ln.PROPERTY){if(t===n[o])return $t}else if(e.type===ln.BOOLEAN_ATTRIBUTE){if(!!t===n.hasAttribute(o))return $t}else if(e.type===ln.ATTRIBUTE&&n.getAttribute(o)===t+"")return $t;return vh(e),t}});/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ft=class extends wt{constructor(){super(...arguments),this.hasSlotController=new To(this,"hint"),this.localize=new mt(this),this.title="",this.name=null,this._value=this.getAttribute("value")??null,this.size="m",this.disabled=!1,this._checked=null,this.defaultChecked=this.hasAttribute("checked"),this.required=!1,this.hint="",this.withHint=!1}static get validators(){return[...super.validators,ga()]}get value(){return this._value??"on"}set value(e){this._value=e}handleSizeChange(){Gn(this.localName,this.size)}get checked(){return this.valueHasChanged?!!this._checked:this._checked??this.defaultChecked}set checked(e){this._checked=!!e,this.valueHasChanged=!0}handleClick(){this.hasInteracted=!0,this.checked=!this.checked,this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))})}handleKeyDown(e){let t=this.localize.dir()==="rtl";if(e.key==="ArrowLeft"){if(e.preventDefault(),this.checked===t)return;this.checked=t,this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0})),this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))})}if(e.key==="ArrowRight"){if(e.preventDefault(),this.checked===!t)return;this.checked=!t,this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0})),this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))})}}willUpdate(e){super.willUpdate(e),(e.has("value")||e.has("checked")||e.has("defaultChecked")||e.has("disabled"))&&this.handleValueOrCheckedChange()}handleValueOrCheckedChange(){if(this.didSSR&&!this.hasUpdated){this.updateComplete.then(()=>{this.handleValueOrCheckedChange()});return}this.setValue(this.checked?this.value:null,this._value),this.updateValidity()}handleStateChange(){this.hasUpdated&&(this.input.checked=this.checked),this.customStates.set("checked",this.checked),this.updateValidity()}handleDisabledChange(){this.updateValidity()}click(){this.input.click()}focus(e){this.input.focus(e)}blur(){this.input.blur()}setValue(e,t){if(!this.checked){this.internals.setFormValue(null,null);return}this.internals.setFormValue(e??"on",t)}formResetCallback(){this._checked=null,super.formResetCallback(),this.handleValueOrCheckedChange()}render(){let e=this.hasSlotController.test("hint","withHint"),t=this.hint?!0:!!e,n=this.didSSR&&!this.hasUpdated?this.checked:this.defaultChecked,o=this.didSSR&&!this.hasUpdated?null:vm(this.checked);return fe`
      <label
        part="base switch"
        class=${Ye({checked:this.checked,disabled:this.disabled})}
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
        class=${Ye({"has-slotted":t})}
        aria-hidden=${t?"false":"true"}
        >${this.hint}</slot
      >
    `}};ft.shadowRootOptions={...wt.shadowRootOptions,delegatesFocus:!0};ft.css=[Gs,Zn,wm];k([Ee('input[type="checkbox"]')],ft.prototype,"input",2);k([E()],ft.prototype,"title",2);k([E({reflect:!0})],ft.prototype,"name",2);k([E({reflect:!0})],ft.prototype,"value",1);k([E({reflect:!0})],ft.prototype,"size",2);k([Ae("size")],ft.prototype,"handleSizeChange",1);k([E({type:Boolean})],ft.prototype,"disabled",2);k([E({type:Boolean,attribute:!1})],ft.prototype,"checked",1);k([E({type:Boolean,attribute:"checked",reflect:!0})],ft.prototype,"defaultChecked",2);k([E({type:Boolean,reflect:!0})],ft.prototype,"required",2);k([E({attribute:"hint"})],ft.prototype,"hint",2);k([E({attribute:"with-hint",type:Boolean})],ft.prototype,"withHint",2);k([Ae(["checked","defaultChecked"])],ft.prototype,"handleStateChange",1);k([Ae("disabled",{waitUntilFirstUpdate:!0})],ft.prototype,"handleDisabledChange",1);ft=k([We("wa-switch")],ft);ft.disableWarning?.("change-in-update");/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ym='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M213.66,101.66l-80,80a8,8,0,0,1-11.32,0l-80-80A8,8,0,0,1,53.66,90.34L128,164.69l74.34-74.35a8,8,0,0,1,11.32,11.32Z"/></svg>';var xm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M213.66,165.66a8,8,0,0,1-11.32,0L128,91.31,53.66,165.66a8,8,0,0,1-11.32-11.32l80-80a8,8,0,0,1,11.32,0l80,80A8,8,0,0,1,213.66,165.66Z"/></svg>';var km='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M165.66,202.34a8,8,0,0,1-11.32,11.32l-80-80a8,8,0,0,1,0-11.32l80-80a8,8,0,0,1,11.32,11.32L91.31,128Z"/></svg>';var Sm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M181.66,133.66l-80,80a8,8,0,0,1-11.32-11.32L164.69,128,90.34,53.66a8,8,0,0,1,11.32-11.32l80,80A8,8,0,0,1,181.66,133.66Z"/></svg>';var Cm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M229.66,77.66l-128,128a8,8,0,0,1-11.32,0l-56-56a8,8,0,0,1,11.32-11.32L96,188.69,218.34,66.34a8,8,0,0,1,11.32,11.32Z"/></svg>';var Em='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z"/></svg>';var $m='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M165.66,101.66,139.31,128l26.35,26.34a8,8,0,0,1-11.32,11.32L128,139.31l-26.34,26.35a8,8,0,0,1-11.32-11.32L116.69,128,90.34,101.66a8,8,0,0,1,11.32-11.32L128,116.69l26.34-26.35a8,8,0,0,1,11.32,11.32ZM232,128A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88,88,0,1,0-88,88A88.1,88.1,0,0,0,216,128Z"/></svg>';var Lm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M224,128a8,8,0,0,1-8,8H40a8,8,0,0,1,0-16H216A8,8,0,0,1,224,128Z"/></svg>';var Am='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M224,128a8,8,0,0,1-8,8H136v80a8,8,0,0,1-16,0V136H40a8,8,0,0,1,0-16h80V40a8,8,0,0,1,16,0v80h80A8,8,0,0,1,224,128Z"/></svg>';var Mm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M247.31,124.76c-.35-.79-8.82-19.58-27.65-38.41C194.57,61.26,162.88,48,128,48S61.43,61.26,36.34,86.35C17.51,105.18,9,124,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208s66.57-13.26,91.66-38.34c18.83-18.83,27.3-37.61,27.65-38.4A8,8,0,0,0,247.31,124.76ZM128,192c-30.78,0-57.67-11.19-79.93-33.25A133.47,133.47,0,0,1,25,128,133.33,133.33,0,0,1,48.07,97.25C70.33,75.19,97.22,64,128,64s57.67,11.19,79.93,33.25A133.46,133.46,0,0,1,231.05,128C223.84,141.46,192.43,192,128,192Zm0-112a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Z"/></svg>';var Tm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M53.92,34.62A8,8,0,1,0,42.08,45.38L61.32,66.55C25,88.84,9.38,123.2,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208a127.11,127.11,0,0,0,52.07-10.83l22,24.21a8,8,0,1,0,11.84-10.76Zm47.33,75.84,41.67,45.85a32,32,0,0,1-41.67-45.85ZM128,192c-30.78,0-57.67-11.19-79.93-33.25A133.16,133.16,0,0,1,25,128c4.69-8.79,19.66-33.39,47.35-49.38l18,19.75a48,48,0,0,0,63.66,70l14.73,16.2A112,112,0,0,1,128,192Zm6-95.43a8,8,0,0,1,3-15.72,48.16,48.16,0,0,1,38.77,42.64,8,8,0,0,1-7.22,8.71,6.39,6.39,0,0,1-.75,0,8,8,0,0,1-8-7.26A32.09,32.09,0,0,0,134,96.57Zm113.28,34.69c-.42.94-10.55,23.37-33.36,43.8a8,8,0,1,1-10.67-11.92A132.77,132.77,0,0,0,231.05,128a133.15,133.15,0,0,0-23.12-30.77C185.67,75.19,158.78,64,128,64a118.37,118.37,0,0,0-19.36,1.57A8,8,0,1,1,106,49.79,134,134,0,0,1,128,48c34.88,0,66.57,13.26,91.66,38.35,18.83,18.83,27.3,37.62,27.65,38.41A8,8,0,0,1,247.31,131.26Z"/></svg>';var Om='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M104,60A12,12,0,1,1,92,48,12,12,0,0,1,104,60Zm60,12a12,12,0,1,0-12-12A12,12,0,0,0,164,72ZM92,116a12,12,0,1,0,12,12A12,12,0,0,0,92,116Zm72,0a12,12,0,1,0,12,12A12,12,0,0,0,164,116ZM92,184a12,12,0,1,0,12,12A12,12,0,0,0,92,184Zm72,0a12,12,0,1,0,12,12A12,12,0,0,0,164,184Z"/></svg>';var Rm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M140,128a12,12,0,1,1-12-12A12,12,0,0,1,140,128Zm56-12a12,12,0,1,0,12,12A12,12,0,0,0,196,116ZM60,116a12,12,0,1,0,12,12A12,12,0,0,0,60,116Z"/></svg>';var _m='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M205.66,117.66a8,8,0,0,1-11.32,0L136,59.31V216a8,8,0,0,1-16,0V59.31L61.66,117.66a8,8,0,0,1-11.32-11.32l72-72a8,8,0,0,1,11.32,0l72,72A8,8,0,0,1,205.66,117.66Z"/></svg>';var Pm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M205.66,149.66l-72,72a8,8,0,0,1-11.32,0l-72-72a8,8,0,0,1,11.32-11.32L120,196.69V40a8,8,0,0,1,16,0V196.69l58.34-58.35a8,8,0,0,1,11.32,11.32Z"/></svg>';var Im='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M224,128a8,8,0,0,1-8,8H59.31l58.35,58.34a8,8,0,0,1-11.32,11.32l-72-72a8,8,0,0,1,0-11.32l72-72a8,8,0,0,1,11.32,11.32L59.31,120H216A8,8,0,0,1,224,128Z"/></svg>';var zm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M221.66,133.66l-72,72a8,8,0,0,1-11.32-11.32L196.69,136H40a8,8,0,0,1,0-16H196.69L138.34,61.66a8,8,0,0,1,11.32-11.32l72,72A8,8,0,0,1,221.66,133.66Z"/></svg>';var Nm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M216,48H176V40a24,24,0,0,0-24-24H104A24,24,0,0,0,80,40v8H40a8,8,0,0,0,0,16h8V208a16,16,0,0,0,16,16H192a16,16,0,0,0,16-16V64h8a8,8,0,0,0,0-16ZM96,40a8,8,0,0,1,8-8h48a8,8,0,0,1,8,8v8H96Zm96,168H64V64H192ZM112,104v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Zm48,0v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Z"/></svg>';var Fm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M227.31,73.37,182.63,28.68a16,16,0,0,0-22.63,0L36.69,152A15.86,15.86,0,0,0,32,163.31V208a16,16,0,0,0,16,16H92.69A15.86,15.86,0,0,0,104,219.31L227.31,96a16,16,0,0,0,0-22.63ZM92.69,208H48V163.31l88-88L180.69,120ZM192,108.68,147.31,64l24-24L216,84.68Z"/></svg>';var Bm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M224,128a96,96,0,0,1-94.71,96H128A95.38,95.38,0,0,1,62.1,197.8a8,8,0,0,1,11-11.63A80,80,0,1,0,71.43,71.39a3.07,3.07,0,0,1-.26.25L44.59,96H72a8,8,0,0,1,0,16H24a8,8,0,0,1-8-8V56a8,8,0,0,1,16,0V85.8L60.25,60A96,96,0,0,1,224,128Z"/></svg>';var Dm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M178.48,115.7A44,44,0,0,0,148,40H80a8,8,0,0,0-8,8V200a8,8,0,0,0,8,8h80a48,48,0,0,0,18.48-92.3ZM88,56h60a28,28,0,0,1,0,56H88Zm72,136H88V128h72a32,32,0,0,1,0,64Z"/></svg>';var Hm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M200,56a8,8,0,0,1-8,8H157.77L115.1,192H144a8,8,0,0,1,0,16H64a8,8,0,0,1,0-16H98.23L140.9,64H112a8,8,0,0,1,0-16h80A8,8,0,0,1,200,56Z"/></svg>';var jm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M200,224a8,8,0,0,1-8,8H64a8,8,0,0,1,0-16H192A8,8,0,0,1,200,224Zm-72-24a64.07,64.07,0,0,0,64-64V56a8,8,0,0,0-16,0v80a48,48,0,0,1-96,0V56a8,8,0,0,0-16,0v80A64.07,64.07,0,0,0,128,200Z"/></svg>';var Vm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M87.24,52.59a8,8,0,0,0-14.48,0l-64,136a8,8,0,1,0,14.48,6.81L39.9,160h80.2l16.66,35.4a8,8,0,1,0,14.48-6.81ZM47.43,144,80,74.79,112.57,144ZM200,96c-12.76,0-22.73,3.47-29.63,10.32a8,8,0,0,0,11.26,11.36c3.8-3.77,10-5.68,18.37-5.68,13.23,0,24,9,24,20v3.22A42.76,42.76,0,0,0,200,128c-22.06,0-40,16.15-40,36s17.94,36,40,36a42.73,42.73,0,0,0,24-7.25,8,8,0,0,0,16-.75V132C240,112.15,222.06,96,200,96Zm0,88c-13.23,0-24-9-24-20s10.77-20,24-20,24,9,24,20S213.23,184,200,184Z"/></svg>';var Wm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M32,64a8,8,0,0,1,8-8H216a8,8,0,0,1,0,16H40A8,8,0,0,1,32,64Zm8,48H168a8,8,0,0,0,0-16H40a8,8,0,0,0,0,16Zm176,24H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm-48,40H40a8,8,0,0,0,0,16H168a8,8,0,0,0,0-16Z"/></svg>';var Um='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M32,64a8,8,0,0,1,8-8H216a8,8,0,0,1,0,16H40A8,8,0,0,1,32,64ZM64,96a8,8,0,0,0,0,16H192a8,8,0,0,0,0-16Zm152,40H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm-24,40H64a8,8,0,0,0,0,16H192a8,8,0,0,0,0-16Z"/></svg>';var Gm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M32,64a8,8,0,0,1,8-8H216a8,8,0,0,1,0,16H40A8,8,0,0,1,32,64ZM216,96H88a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm0,40H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm0,40H88a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Z"/></svg>';var Zm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M32,64a8,8,0,0,1,8-8H216a8,8,0,0,1,0,16H40A8,8,0,0,1,32,64ZM216,96H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm0,40H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm0,40H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Z"/></svg>';/*! Phosphor Icons, MIT License, Copyright (c) 2023 Phosphor Icons. https://phosphoricons.com */var _a={"chevron-down":ym,"chevron-up":xm,"chevron-left":km,"chevron-right":Sm,check:Cm,xmark:Em,"circle-xmark":$m,minus:Lm,plus:Am,eye:Mm,"eye-slash":Tm,"grip-vertical":Om,ellipsis:Rm,"arrow-up":_m,"arrow-down":Pm,"arrow-left":Im,"arrow-right":zm,trash:Nm,pencil:Fm,undo:Bm,"text-b":Dm,"text-italic":Hm,"text-underline":jm,"text-aa":Vm,"text-align-left":Wm,"text-align-center":Um,"text-align-right":Gm,"text-align-justify":Zm},Xm=e=>`data:image/svg+xml,${encodeURIComponent(e)}`;xa("system",{resolver:(e,t,n,o)=>_a[e]?Xm(_a[e]):Jr.resolver(e,t,n,o),mutator:e=>e.setAttribute("fill","currentColor")});xa("default",{resolver:e=>Xm(_a[e]??_a.ellipsis),mutator:e=>e.setAttribute("fill","currentColor")});var Km=matchMedia("(prefers-color-scheme: dark)"),qm=()=>document.documentElement.classList.toggle("wa-dark",Km.matches);qm();Km.addEventListener("change",qm);var Nc={home:'<path d="M219.31,108.68l-80-80a16,16,0,0,0-22.62,0l-80,80A15.87,15.87,0,0,0,32,120v96a8,8,0,0,0,8,8h64a8,8,0,0,0,8-8V160h32v56a8,8,0,0,0,8,8h64a8,8,0,0,0,8-8V120A15.87,15.87,0,0,0,219.31,108.68ZM208,208H160V152a8,8,0,0,0-8-8H104a8,8,0,0,0-8,8v56H48V120l80-80,80,80Z"/>',active:'<path d="M232.07,186.76a80,80,0,0,0-62.5-114.17A80,80,0,1,0,23.93,138.76l-7.27,24.71a16,16,0,0,0,19.87,19.87l24.71-7.27a80.39,80.39,0,0,0,25.18,7.35,80,80,0,0,0,108.34,40.65l24.71,7.27a16,16,0,0,0,19.87-19.86ZM62,159.5a8.28,8.28,0,0,0-2.26.32L32,168l8.17-27.76a8,8,0,0,0-.63-6,64,64,0,1,1,26.26,26.26A8,8,0,0,0,62,159.5Zm153.79,28.73L224,216l-27.76-8.17a8,8,0,0,0-6,.63,64.05,64.05,0,0,1-85.87-24.88A79.93,79.93,0,0,0,174.7,89.71a64,64,0,0,1,41.75,92.48A8,8,0,0,0,215.82,188.23Z"/>',newposts:'<path d="M197.58,129.06,146,110l-19-51.62a15.92,15.92,0,0,0-29.88,0L78,110l-51.62,19a15.92,15.92,0,0,0,0,29.88L78,178l19,51.62a15.92,15.92,0,0,0,29.88,0L146,178l51.62-19a15.92,15.92,0,0,0,0-29.88ZM137,164.22a8,8,0,0,0-4.74,4.74L112,223.85,91.78,169A8,8,0,0,0,87,164.22L32.15,144,87,123.78A8,8,0,0,0,91.78,119L112,64.15,132.22,119a8,8,0,0,0,4.74,4.74L191.85,144ZM144,40a8,8,0,0,1,8-8h16V16a8,8,0,0,1,16,0V32h16a8,8,0,0,1,0,16H184V64a8,8,0,0,1-16,0V48H152A8,8,0,0,1,144,40ZM248,88a8,8,0,0,1-8,8h-8v8a8,8,0,0,1-16,0V96h-8a8,8,0,0,1,0-16h8V72a8,8,0,0,1,16,0v8h8A8,8,0,0,1,248,88Z"/>',members:'<path d="M117.25,157.92a60,60,0,1,0-66.5,0A95.83,95.83,0,0,0,3.53,195.63a8,8,0,1,0,13.4,8.74,80,80,0,0,1,134.14,0,8,8,0,0,0,13.4-8.74A95.83,95.83,0,0,0,117.25,157.92ZM40,108a44,44,0,1,1,44,44A44.05,44.05,0,0,1,40,108Zm210.14,98.7a8,8,0,0,1-11.07-2.33A79.83,79.83,0,0,0,172,168a8,8,0,0,1,0-16,44,44,0,1,0-16.34-84.87,8,8,0,1,1-5.94-14.85,60,60,0,0,1,55.53,105.64,95.83,95.83,0,0,1,47.22,37.71A8,8,0,0,1,250.14,206.7Z"/>',statslink:'<path d="M224,200h-8V40a8,8,0,0,0-8-8H152a8,8,0,0,0-8,8V80H96a8,8,0,0,0-8,8v40H48a8,8,0,0,0-8,8v64H32a8,8,0,0,0,0,16H224a8,8,0,0,0,0-16ZM160,48h40V200H160ZM104,96h40V200H104ZM56,144H88v56H56Z"/>',help:'<path d="M140,180a12,12,0,1,1-12-12A12,12,0,0,1,140,180ZM128,72c-22.06,0-40,16.15-40,36v4a8,8,0,0,0,16,0v-4c0-11,10.77-20,24-20s24,9,24,20-10.77,20-24,20a8,8,0,0,0-8,8v8a8,8,0,0,0,16,0v-.72c18.24-3.35,32-17.9,32-35.28C168,88.15,150.06,72,128,72Zm104,56A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88,88,0,1,0-88,88A88.1,88.1,0,0,0,216,128Z"/>',searchlink:'<path d="M229.66,218.34l-50.07-50.06a88.11,88.11,0,1,0-11.31,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z"/>',account:'<path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24ZM74.08,197.5a64,64,0,0,1,107.84,0,87.83,87.83,0,0,1-107.84,0ZM96,120a32,32,0,1,1,32,32A32,32,0,0,1,96,120Zm97.76,66.41a79.66,79.66,0,0,0-36.06-28.75,48,48,0,1,0-59.4,0,79.66,79.66,0,0,0-36.06,28.75,88,88,0,1,1,131.52,0Z"/>',settings:'<path d="M128,80a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Zm109.94-52.79a8,8,0,0,0-3.89-5.4l-29.83-17-.12-33.62a8,8,0,0,0-2.83-6.08,111.91,111.91,0,0,0-36.72-20.67,8,8,0,0,0-6.46.59L128,41.85,97.88,25a8,8,0,0,0-6.47-.6A112.1,112.1,0,0,0,54.73,45.15a8,8,0,0,0-2.83,6.07l-.15,33.65-29.83,17a8,8,0,0,0-3.89,5.4,106.47,106.47,0,0,0,0,41.56,8,8,0,0,0,3.89,5.4l29.83,17,.12,33.62a8,8,0,0,0,2.83,6.08,111.91,111.91,0,0,0,36.72,20.67,8,8,0,0,0,6.46-.59L128,214.15,158.12,231a7.91,7.91,0,0,0,3.9,1,8.09,8.09,0,0,0,2.57-.42,112.1,112.1,0,0,0,36.68-20.73,8,8,0,0,0,2.83-6.07l.15-33.65,29.83-17a8,8,0,0,0,3.89-5.4A106.47,106.47,0,0,0,237.94,107.21Zm-15,34.91-28.57,16.25a8,8,0,0,0-3,3c-.58,1-1.19,2.06-1.81,3.06a7.94,7.94,0,0,0-1.22,4.21l-.15,32.25a95.89,95.89,0,0,1-25.37,14.3L134,199.13a8,8,0,0,0-3.91-1h-.19c-1.21,0-2.43,0-3.64,0a8.08,8.08,0,0,0-4.1,1l-28.84,16.1A96,96,0,0,1,67.88,201l-.11-32.2a8,8,0,0,0-1.22-4.22c-.62-1-1.23-2-1.8-3.06a8.09,8.09,0,0,0-3-3.06l-28.6-16.29a90.49,90.49,0,0,1,0-28.26L61.67,97.63a8,8,0,0,0,3-3c.58-1,1.19-2.06,1.81-3.06a7.94,7.94,0,0,0,1.22-4.21l.15-32.25a95.89,95.89,0,0,1,25.37-14.3L122,56.87a8,8,0,0,0,4.1,1c1.21,0,2.43,0,3.64,0a8.08,8.08,0,0,0,4.1-1l28.84-16.1A96,96,0,0,1,188.12,55l.11,32.2a8,8,0,0,0,1.22,4.22c.62,1,1.23,2,1.8,3.06a8.09,8.09,0,0,0,3,3.06l28.6,16.29A90.49,90.49,0,0,1,222.9,142.12Z"/>',messages:'<path d="M224,48H32a8,8,0,0,0-8,8V192a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A8,8,0,0,0,224,48ZM203.43,64,128,133.15,52.57,64ZM216,192H40V74.19l82.59,75.71a8,8,0,0,0,10.82,0L216,74.19V192Z"/>',admincp:'<path d="M80.57,117A8,8,0,0,1,91,112.57l29,11.61V96a8,8,0,0,1,16,0v28.18l29-11.61A8,8,0,1,1,171,127.43l-30.31,12.12L158.4,163.2a8,8,0,1,1-12.8,9.6L128,149.33,110.4,172.8a8,8,0,1,1-12.8-9.6l17.74-23.65L85,127.43A8,8,0,0,1,80.57,117ZM224,56v56c0,52.72-25.52,84.67-46.93,102.19-23.06,18.86-46,25.27-47,25.53a8,8,0,0,1-4.2,0c-1-.26-23.91-6.67-47-25.53C57.52,196.67,32,164.72,32,112V56A16,16,0,0,1,48,40H208A16,16,0,0,1,224,56Zm-16,0L48,56l0,56c0,37.3,13.82,67.51,41.07,89.81A128.25,128.25,0,0,0,128,223.62a129.3,129.3,0,0,0,39.41-22.2C194.34,179.16,208,149.07,208,112Z"/>',modcp:'<path d="M208,40H48A16,16,0,0,0,32,56v56c0,52.72,25.52,84.67,46.93,102.19,23.06,18.86,46,25.26,47,25.53a8,8,0,0,0,4.2,0c1-.27,23.91-6.67,47-25.53C198.48,196.67,224,164.72,224,112V56A16,16,0,0,0,208,40Zm0,72c0,37.07-13.66,67.16-40.6,89.42A129.3,129.3,0,0,1,128,223.62a128.25,128.25,0,0,1-38.92-21.81C61.82,179.51,48,149.3,48,112l0-56,160,0ZM82.34,141.66a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32l-56,56a8,8,0,0,1-11.32,0Z"/>',switcher:'<path d="M213.66,181.66l-32,32a8,8,0,0,1-11.32-11.32L188.69,184H48a8,8,0,0,1,0-16H188.69l-18.35-18.34a8,8,0,0,1,11.32-11.32l32,32A8,8,0,0,1,213.66,181.66Zm-139.32-64a8,8,0,0,0,11.32-11.32L67.31,88H208a8,8,0,0,0,0-16H67.31L85.66,53.66A8,8,0,0,0,74.34,42.34l-32,32a8,8,0,0,0,0,11.32Z"/>',logout:'<path d="M120,216a8,8,0,0,1-8,8H48a8,8,0,0,1-8-8V40a8,8,0,0,1,8-8h64a8,8,0,0,1,0,16H56V208h56A8,8,0,0,1,120,216Zm109.66-93.66-40-40a8,8,0,0,0-11.32,11.32L204.69,120H112a8,8,0,0,0,0,16h92.69l-26.35,26.34a8,8,0,0,0,11.32,11.32l40-40A8,8,0,0,0,229.66,122.34Z"/>',login:'<path d="M141.66,133.66l-40,40a8,8,0,0,1-11.32-11.32L116.69,136H24a8,8,0,0,1,0-16h92.69L90.34,93.66a8,8,0,0,1,11.32-11.32l40,40A8,8,0,0,1,141.66,133.66ZM200,32H136a8,8,0,0,0,0,16h56V208H136a8,8,0,0,0,0,16h64a8,8,0,0,0,8-8V40A8,8,0,0,0,200,32Z"/>',register:'<path d="M256,136a8,8,0,0,1-8,8H232v16a8,8,0,0,1-16,0V144H200a8,8,0,0,1,0-16h16V112a8,8,0,0,1,16,0v16h16A8,8,0,0,1,256,136Zm-57.87,58.85a8,8,0,0,1-12.26,10.3C165.75,181.19,138.09,168,108,168s-57.75,13.19-77.87,37.15a8,8,0,0,1-12.25-10.3c14.94-17.78,33.52-30.41,54.17-37.17a68,68,0,1,1,71.9,0C164.6,164.44,183.18,177.07,198.13,194.85ZM108,152a52,52,0,1,0-52-52A52.06,52.06,0,0,0,108,152Z"/>',link:'<path d="M165.66,90.34a8,8,0,0,1,0,11.32l-64,64a8,8,0,0,1-11.32-11.32l64-64A8,8,0,0,1,165.66,90.34ZM215.6,40.4a56,56,0,0,0-79.2,0L106.34,70.45a8,8,0,0,0,11.32,11.32l30.06-30a40,40,0,0,1,56.57,56.56l-30.07,30.06a8,8,0,0,0,11.31,11.32L215.6,119.6a56,56,0,0,0,0-79.2ZM138.34,174.22l-30.06,30.06a40,40,0,1,1-56.56-56.57l30.05-30.05a8,8,0,0,0-11.32-11.32L40.4,136.4a56,56,0,0,0,79.2,79.2l30.06-30.07a8,8,0,0,0-11.32-11.31Z"/>'};function Fc(e,t){return!Nc[t]||!/^\s*<a[\s>]/.test(e)?e:e.replace(/<a\b/,`<a data-mw-icon="${t}"`).replace(/<span (class="[^"]*\bnm-)/g,"<span data-mw-badge $1")}function Ym(e){return e.replace(/ data-mw-icon="[\w-]+"/g,"").replace(/<span data-mw-badge /g,"<span ")}var sb=e=>`url("data:image/svg+xml,${`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 256 256'>${e.replace(/"/g,"'")}</svg>`.replace(/%/g,"%25").replace(/</g,"%3C").replace(/>/g,"%3E").replace(/#/g,"%23")}")`,rb={round:"999px",soft:"8px",square:"0"};function Jm(e){if(!e)return[];let t=e.show==="icons",n=e.size?`${e.size}px`:t?"20px":"1.15em",o=[];o.push(`[data-mw-icon] {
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
}`);for(let[s,r]of Object.entries(Nc))o.push(`[data-mw-icon="${s}"] {
  --mw-ic: ${sb(r)};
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
  border-radius: ${rb[e.tile]} !important;
  text-decoration: none;
  box-sizing: border-box;
}`,`[data-mw-icon]:hover,
[data-mw-icon]:focus-visible {
  background: color-mix(in srgb, var(--color-primary) 26%, transparent) !important;
}`)}return o}function Po(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Bc(e,t){let n=e.fields[t];return n?`<!-- |field_${n}| -->`:null}function Qm(e,t){let n=t.slice(4);if(!(n in e))throw new Error(`Missing renderer value {{${t}}}`);return e[n]}function ef(e,t,n){if(n.includes("|"))return n.split("|").some(o=>ef(e,t,o));if(n.startsWith("raw:"))return Qm(t,n).trim()!=="";if(n.startsWith("field:"))return Bc(e,n.slice(6))!==null;if(n==="board.tagline")return e.board.tagline.trim()!=="";if(n==="board.name")return!0;if(n.startsWith("image:")){let o=n.slice(6);if(o!=="header"&&o!=="background")throw new Error(`Unknown image {{#if ${n}}}`);return!!e.images[o]}throw new Error(`Unknown condition {{#if ${n}}}`)}function Io(e,t,n={}){let o=/\{\{#(if|unless) ([\w:.|-]+)\}\}((?:(?!\{\{#(?:if|unless) )[\s\S])*?)\{\{\/\1\}\}/g,s=e;for(let r="";r!==s;)r=s,s=s.replace(o,(i,l,a,c)=>ef(t,n,a)!==(l==="if")?"":l==="if"&&a.split("|").every(p=>p.startsWith("field:"))?c.replace(/^(\s*<[a-zA-Z][\w-]*)(?=[\s>])(?![^>]*data-mw-empty)/,"$1 data-mw-empty-group"):c);if(s=s.replace(/\{\{([\w:.-]+)\}\}/g,(r,i)=>{if(i.startsWith("raw:"))return Qm(n,i);if(i==="board.name")return Po(t.board.name);if(i==="board.tagline")return Po(t.board.tagline);if(i.startsWith("field:")){let l=Bc(t,i.slice(6));return l?`<span class="mw-fv" data-mw-empty>${l}</span>`:""}if(i.startsWith("fieldlink:")){let l=Bc(t,i.slice(10));return l?`<span class="mw-link-src" data-mw-empty hidden>${l}</span>`:""}throw new Error(`Unknown placeholder {{${i}}}`)}),/\{\{[#/]?[\w:.-]/.test(s))throw new Error("Unclosed or malformed placeholder left in template");return s}var Qe=1e3,pi=3,za=64,Na=500,Fa=12,Hc={solid:"Solid",dashed:"Dashed",dotted:"Dotted",double:"Double"},mo=[2,60],bs=[10,100],ui=359,Pa=e=>typeof e=="number"&&Number.isInteger(e)&&e>=0&&e<=Qe,Ia=(e,t,n)=>typeof e=="number"&&Number.isInteger(e)&&e>=t&&e<=n;function nr(e,t=Object.keys(fn)){if(!e||typeof e!="object"||Array.isArray(e))return"A shape must be an object";let n=Object.keys(e);if(!n.includes("points")||n.some(i=>i!=="points"&&i!=="line"&&i!=="rot"))return"A shape holds only its points, outline and turn";let o=e.rot;if(o!==void 0&&!Ia(o,0,ui))return`A shape turns 0 to ${ui} degrees`;let s=e.line;if(s!==void 0){let i=s;if(!i||typeof i!="object"||Array.isArray(i)||Object.keys(i).some(l=>!["w","color","style","dash","opacity"].includes(l)))return"An outline holds only its width, color, style, dash and strength";if(!Ia(i.w,1,Fa))return`An outline is 1 to ${Fa} px wide`;if(typeof i.color!="string"||!t.includes(i.color))return"An outline takes one of the listed colors";if(i.style!==void 0&&!(typeof i.style=="string"&&Object.hasOwn(Hc,i.style)))return"An outline is solid, dashed, dotted or double";if(i.style==="double"&&i.w<3)return"A double outline needs 3 px or more";if(i.dash!==void 0&&(i.style!=="dashed"||!Ia(i.dash,mo[0],mo[1])))return`A dash is ${mo[0]} to ${mo[1]} px, on a dashed outline only`;if(i.opacity!==void 0&&!Ia(i.opacity,bs[0],bs[1]))return`An outline's strength is ${bs[0]} to ${bs[1]}%`}let r=e.points;if(!Array.isArray(r))return"A shape's points must be a list";if(r.length<pi)return`A shape needs at least ${pi} points`;if(r.length>za)return`A shape has at most ${za} points`;for(let[i,l]of r.entries()){if(!l||typeof l!="object"||Array.isArray(l))return`Point ${i+1} must be an object`;for(let c of Object.keys(l))if(!["x","y","r","c"].includes(c))return`Point ${i+1} has an unknown setting "${c}"`;let a=l;if(!Pa(a.x)||!Pa(a.y))return`Point ${i+1} must sit inside the box, in whole numbers 0 to ${Qe}`;if(a.r!==void 0&&!(typeof a.r=="number"&&Number.isInteger(a.r)&&a.r>=0&&a.r<=Na))return`Point ${i+1}'s roundness must be 0 to ${Na}`;if(a.c!==void 0){let c=a.c;if(!c||typeof c!="object"||Array.isArray(c)||Object.keys(c).some(p=>p!=="x"&&p!=="y")||!Pa(c.x)||!Pa(c.y))return`Point ${i+1}'s curve handle must sit inside the box`}}return null}var Dc=(e,t)=>Math.hypot(t.x-e.x,t.y-e.y),tf=(e,t,n)=>{let o=Dc(e,t);return o===0?{...e}:{x:e.x+(t.x-e.x)/o*n,y:e.y+(t.y-e.y)/o*n}};function or(e,t=Qe,n=Qe,o=2){let s=ib(e),r=s.length,i=t/Qe,l=n/Qe,a=h=>String(Number(h.toFixed(o))),c=h=>`${a(h.x*i)} ${a(h.y*l)}`,p=[],d=[];for(let h=0;h<r;h++){let f=s[h],m=s[(h-1+r)%r],g=s[(h+1)%r],w=f.r??0;if(w>0&&!m.c&&!f.c){let y=Math.min(w,Dc(f,m)/2,Dc(f,g)/2);p.push(tf(f,m,y)),d.push(tf(f,g,y))}else p.push({x:f.x,y:f.y}),d.push({x:f.x,y:f.y})}let u=[`M${c(d[0])}`];for(let h=1;h<=r;h++){let f=h%r,m=s[h-1];u.push(m.c?`Q${c(m.c)} ${c(p[f])}`:`L${c(p[f])}`);let g=s[f];(p[f].x!==d[f].x||p[f].y!==d[f].y)&&u.push(`Q${c(g)} ${c(d[f])}`)}return u.push("Z"),u.join("")}function ib(e){let t=e.rot??0;if(!t)return e.points;let n=t*Math.PI/180,o=Math.cos(n),s=Math.sin(n),r=Qe/2,i=d=>({x:(d.x-r)*o-(d.y-r)*s,y:(d.x-r)*s+(d.y-r)*o}),l=e.points.map(d=>({...d,...i(d),...d.c?{c:i(d.c)}:{}})),a=0;for(let d of l)for(let u of d.c?[d,d.c]:[d])a=Math.max(a,Math.abs(u.x),Math.abs(u.y));let c=a>r?r/a:1,p=d=>({x:r+d.x*c,y:r+d.y*c});return l.map(d=>{let u={...d,...p(d)};return d.c&&(u.c=p(d.c)),d.r&&(u.r=Math.round(d.r*c)),u})}function jc(e,t){let n=l=>t==="x"?{x:Qe-l.x,y:l.y}:{x:l.x,y:Qe-l.y},o=e.points,s=o.length,r=[];for(let l=0;l<s;l++){let a=o[s-1-l],c=o[(s-2-l+s)%s],p={...n(a)};a.r&&(p.r=a.r),c.c&&(p.c=n(c.c)),r.push(p)}let i={points:r};return e.line&&(i.line=e.line),e.rot&&(i.rot=(360-e.rot)%360),i}var ab=()=>Array.from({length:10},(e,t)=>{let n=-Math.PI/2+t*Math.PI/5,o=t%2?200:500;return{x:Math.round(500+o*Math.cos(n)),y:Math.round(500+o*Math.sin(n))}}),sr={square:{label:"Square",shape:{points:[{x:0,y:0},{x:1e3,y:0},{x:1e3,y:1e3},{x:0,y:1e3}]}},ticket:{label:"Ticket",shape:{points:[{x:0,y:0},{x:1e3,y:0},{x:1e3,y:400},{x:920,y:500,r:60},{x:1e3,y:600},{x:1e3,y:1e3},{x:0,y:1e3},{x:0,y:600},{x:80,y:500,r:60},{x:0,y:400}]}},arch:{label:"Arch",shape:{points:[{x:0,y:1e3},{x:0,y:500,c:{x:0,y:0}},{x:500,y:0,c:{x:1e3,y:0}},{x:1e3,y:500},{x:1e3,y:1e3}]}},banner:{label:"Banner",shape:{points:[{x:0,y:0},{x:1e3,y:0},{x:880,y:500},{x:1e3,y:1e3},{x:0,y:1e3}]}},tab:{label:"Folder tab",shape:{points:[{x:0,y:1e3},{x:0,y:150},{x:60,y:0,r:30},{x:400,y:0,r:30},{x:460,y:150},{x:1e3,y:150},{x:1e3,y:1e3}]}},hexagon:{label:"Hexagon",shape:{points:[{x:250,y:0},{x:750,y:0},{x:1e3,y:500},{x:750,y:1e3},{x:250,y:1e3},{x:0,y:500}]}},star:{label:"Star",shape:{points:ab()}},bubble:{label:"Speech bubble",shape:{points:[{x:0,y:0,r:60},{x:1e3,y:0,r:60},{x:1e3,y:750,r:60},{x:380,y:750},{x:200,y:1e3},{x:220,y:750},{x:0,y:750,r:60}]}},wave:{label:"Wavy bottom",shape:{points:[{x:0,y:0},{x:1e3,y:0},{x:1e3,y:850,c:{x:875,y:1e3}},{x:750,y:850,c:{x:625,y:700}},{x:500,y:850,c:{x:375,y:1e3}},{x:250,y:850,c:{x:125,y:700}},{x:0,y:850}]}}};function Vc(e){let t=2166136261;for(let n of JSON.stringify(e))t=Math.imul(t^n.charCodeAt(0),16777619)>>>0;return t.toString(36)}var Wc=e=>`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${Qe} ${Qe}" preserveAspectRatio="none">${e}</svg>`).replace(/'/g,"%27")}")`,nf=e=>`-webkit-mask: ${e} center / 100% 100% no-repeat;
  mask: ${e} center / 100% 100% no-repeat;`;function lb(e){let t=e.line;if(!t)return[];let n=or(e),o=t.w*2,s=(l,a,c="")=>`<path d="${n}" fill="none" stroke="${a}" stroke-width="${Number(l.toFixed(2))}" vector-effect="non-scaling-stroke"${c}/>`,r,i=t.style??"solid";if(i==="dashed"){let l=t.dash??Math.max(mo[0],t.w*3);r=s(o,"#000",` stroke-dasharray="${l} ${l}"`)}else i==="dotted"?r=s(o,"#000",` stroke-linecap="round" stroke-dasharray="0 ${t.w*3}"`):i==="double"?r=`<mask id="g"><rect x="-10" y="-10" width="${Qe+20}" height="${Qe+20}" fill="#fff"/>${s(o*2/3,"#000")}</mask><g mask="url(#g)">${s(o,"#fff")}</g>${s(o/3,"#fff")}`:r=s(o,"#000");return[nf(Wc(r))]}function cb(e,t){let n=e.line;if(!n)return"";let o=n.opacity!==void 0&&n.opacity<100?`
  opacity: ${n.opacity/100};`:"";return`content: "";
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: ${t};${o}
  ${lb(e)[0]}`}function of(e){let t=new Set,n="";for(let o of e){let s=Vc(o);if(t.has(s))continue;t.add(s);let r=`.mwb-shape-custom[data-mw-shape="${s}"]`,i=or(o);n+=`${r} {
  ${nf(Wc(`<path d="${i}"/>`))}
}
`,o.line&&(n+=`${r}::after {
  ${cb(o,fn[o.line.color].css)}
}
`)}return n}function sf(e){let t=Wc(`<path d="${or(e)}"/>`);return[`-webkit-mask: ${t} center / 100% 100% no-repeat`,`mask: ${t} center / 100% 100% no-repeat`]}function cf(e){return new Set(Object.keys(e.tokens.elements??{}))}var Uc=e=>`[data-mw-el="${e}"]`;function hi(e,t){return typeof e=="string"?fn[e].css:e[t]}var db={soft:"0 1px 3px rgba(0, 0, 0, 0.35)",glow:"0 0 8px color-mix(in srgb, var(--color-primary) 70%, transparent)",offset:"2px 2px 0 var(--color-primary)",lift:"0 3px 0 rgba(0, 0, 0, 0.2), 0 6px 12px rgba(0, 0, 0, 0.2)"},pb={soft:"drop-shadow(0 1px 2px rgba(0, 0, 0, 0.35))",glow:"drop-shadow(0 0 6px color-mix(in srgb, var(--color-primary) 70%, transparent))",offset:"drop-shadow(2px 2px 0 var(--color-primary))",lift:"drop-shadow(0 3px 0 rgba(0, 0, 0, 0.2)) drop-shadow(0 6px 8px rgba(0, 0, 0, 0.2))"},ub={none:["text-transform","none"],upper:["text-transform","uppercase"],lower:["text-transform","lowercase"],title:["text-transform","capitalize"],small:["font-variant","small-caps"]},Lt=e=>`${Math.round(e*100)/100}px`,hb=e=>/^[\w-]+$/.test(e)?e:`'${e.replace(/'/g,"")}'`;function mb(e){let t=[];if(e.hide&&t.push("display: none"),e.font&&t.push(`font-family: ${hb(e.font)}, var(--font-body)`),e.size!==void 0&&t.push(`font-size: ${Lt(e.size)}`),e.weight!==void 0&&t.push(`font-weight: ${e.weight}`),e.italic!==void 0&&t.push(`font-style: ${e.italic?"italic":"normal"}`),e.underline!==void 0&&t.push(`text-decoration-line: ${e.underline?"underline":"none"}`),e.case){let[o,s]=ub[e.case];t.push(`${o}: ${s}`),e.case==="small"&&t.push("text-transform: none")}e.spacing!==void 0&&t.push(`letter-spacing: ${Lt(e.spacing)}`),e.lineHeight!==void 0&&t.push(`line-height: ${e.lineHeight}`),e.align&&t.push(`text-align: ${e.align}`),t.push(...af("padding",e.padding,rf)),t.push(...af("margin",e.margin,rf)),t.push(...gb(e.corners)),e.shadows&&!df(e.shadows)&&t.push(`box-shadow: ${pf(e.shadows,"light")}`),e.opacity!==void 0&&t.push(`opacity: ${e.opacity}`);let n=vb(e.effects);return e.textShadow&&e.textGradient?n.unshift(pb[e.textShadow]):e.textShadow&&t.push(`text-shadow: ${db[e.textShadow]}`),n.length&&t.push(`filter: ${n.join(" ")}`),e.effects?.backdropBlur&&t.push(`backdrop-filter: blur(${Lt(e.effects.backdropBlur)})`,`-webkit-backdrop-filter: blur(${Lt(e.effects.backdropBlur)})`),e.effects?.rotate&&t.push(`rotate: ${e.effects.rotate}deg`),t.push(...wb(e.box)),e.ratio&&e.ratio!=="free"&&t.push(`aspect-ratio: ${Sb[e.ratio]}`,"height: auto","overflow: hidden","object-fit: cover"),e.ratio==="free"&&t.push("aspect-ratio: auto","height: auto"),e.ratio==="circle"?t.push("border-radius: 50%"):e.ratio&&!e.corners&&t.push("border-radius: 0"),e.focus&&t.push(`object-position: ${e.focus}`,`background-position: ${e.focus}`),t.push(...e.shape?sf(e.shape):Lb(e)),t}var rf=[["all",""],["l","-left"],["r","-right"],["t","-top"],["b","-bottom"]];function af(e,t,n){return t?n.flatMap(([o,s])=>t[o]!==void 0?[`${e}${s}: ${Lt(t[o])}`]:[]):[]}var fb=[["all","border-radius"],["tl","border-top-left-radius"],["tr","border-top-right-radius"],["br","border-bottom-right-radius"],["bl","border-bottom-left-radius"]];function gb(e){return e?fb.flatMap(([t,n])=>e[t]!==void 0?[`${n}: ${Lt(e[t])}`]:[]):[]}var bb=["all","top","right","bottom","left"];function wb(e){if(!e)return[];let t=[];return e.w==="auto"?t.push("width: auto"):e.w&&"px"in e.w?t.push(`width: ${Lt(e.w.px)}`,e.maxW===void 0?"max-width: 100%":`max-width: min(${Lt(e.maxW)}, 100%)`):e.w&&t.push(`width: ${e.w.pct}%`),e.maxW!==void 0&&!(e.w&&e.w!=="auto"&&"px"in e.w)&&t.push(`max-width: min(${Lt(e.maxW)}, 100%)`),e.h==="auto"?t.push("height: auto"):e.h&&t.push(`height: ${Lt(e.h.px)}`),e.minH!==void 0&&t.push(`min-height: ${Lt(e.minH)}`),t}function vb(e){if(!e)return[];let t=[];e.blur&&t.push(`blur(${Lt(e.blur)})`);for(let n of["brightness","contrast","saturate","grayscale","sepia"])e[n]!==void 0&&t.push(`${n}(${e[n]}%)`);return t}var Ba=e=>{let t=Math.round(e*100)/100;return t===0?"0":`${t}px`},df=e=>e.some(t=>typeof t.color!="string"&&t.color.light.toLowerCase()!==t.color.dark.toLowerCase());function yb(e,t,n){let o=Math.round(t*100);if(typeof e=="string")return e==="transparent"?"transparent":`color-mix(in srgb, ${fn[e].css} ${o}%, transparent)`;let s=e[n].replace("#",""),r=s.length===3?[...s].map(c=>c+c).join(""):s.slice(0,6),[i,l,a]=[0,2,4].map(c=>parseInt(r.slice(c,c+2),16));return`rgba(${i}, ${l}, ${a}, ${Math.round(t*100)/100})`}function pf(e,t){return e.length?e.map(n=>{let o=n.angle*Math.PI/180,s=[Ba(Math.cos(o)*n.distance),Ba(Math.sin(o)*n.distance),Ba(n.blur)];return n.spread&&s.push(Ba(n.spread)),`${n.inset?"inset ":""}${s.join(" ")} ${yb(n.color,n.strength,t)}`}).join(", "):"none"}var xb={none:"no-repeat",both:"repeat",x:"repeat-x",y:"repeat-y"},kb=e=>`url("${e.replace(/[\\"]/g,t=>`\\${t}`).replace(/[\n\r]/g,"")}")`,Sb={square:"1 / 1",portrait:"3 / 4",tall:"2 / 3",landscape:"4 / 3",wide:"16 / 9",banner:"3 / 1",circle:"1 / 1"};function Cb(e){let t=[];return e.ratio&&e.ratio!=="free"?t.push("width: 100%","height: 100%","max-width: none","object-fit: cover"):(e.ratio==="free"||e.box?.w!==void 0&&e.box.w!=="auto")&&t.push("width: 100%","height: auto","max-width: none"),e.ratio&&t.push("border-radius: inherit"),e.focus&&t.push(`object-position: ${e.focus}`),t}function Gc(e,t,n){let o=[];e.color&&o.push(`color: ${hi(e.color,t)}`);let s=n??ws,r=e.fill?.color?hi(e.fill.color,t):void 0,i=[];if(e.textGradient&&i.push({image:s(e.textGradient),size:"auto",clip:"text"}),e.texture)for(let[l,a]of Eb(e.texture,t))i.push({image:l,size:a,clip:"padding-box"});for(let l of e.fill?.layers??[]){if(l.kind==="gradient"){i.push({image:s(l.gradient),size:"auto",clip:"padding-box"});continue}if(l.strength!==void 0&&l.strength<1){let c=`color-mix(in srgb, ${r??fn.surface.css} ${Math.round((1-l.strength)*100)}%, transparent)`;i.push({image:`linear-gradient(${c}, ${c})`,size:"auto",clip:"padding-box"})}let a=typeof l.size=="string"?l.size:`${l.size.pct}%`;i.push({image:kb(l.url),size:a,clip:"padding-box",position:`${l.x}% ${l.y}%`,repeat:xb[l.repeat],attach:l.fixed?"fixed":"scroll"})}if(!i.length)r&&o.push(`background: ${r}`);else if(i[i.length-1].clip==="text"&&i.push({image:"linear-gradient(transparent, transparent)",size:"auto",clip:"padding-box"}),r&&o.push(`background-color: ${r}`),o.push(`background-image: ${i.map(l=>l.image).join(", ")}`),o.push(`background-size: ${i.map(l=>l.size).join(", ")}`),i.some(l=>l.position)?(o.push(`background-repeat: ${i.map(l=>l.repeat??"repeat").join(", ")}`,`background-position: ${i.map(l=>l.position??"0 0").join(", ")}`),i.some(l=>l.attach==="fixed")&&o.push(`background-attachment: ${i.map(l=>l.attach??"scroll").join(", ")}`)):o.push("background-repeat: repeat","background-position: 0 0"),e.textGradient){let l=i.map(a=>a.clip).join(", ");o.push(`-webkit-background-clip: ${l}`,`background-clip: ${l}`),o.push("-webkit-text-fill-color: transparent","color: transparent")}e.stroke&&o.push(`-webkit-text-stroke: ${Lt(e.stroke.width*2)} ${hi(e.stroke.color,t)}`,"paint-order: stroke fill");for(let l of bb){let a=e.borders?.[l];a&&o.push(`${l==="all"?"border":`border-${l}`}: ${Lt(a.width)} ${a.style} ${hi(a.color,t)}`)}return e.outline&&o.push(`outline: ${Lt(e.outline.width)} ${e.outline.style} ${hi(e.outline.color,t)}`,`outline-offset: ${Lt(e.outline.offset)}`),e.shadows&&df(e.shadows)&&o.push(`box-shadow: ${pf(e.shadows,t)}`),o}function Eb(e,t){let n=`color-mix(in srgb, var(--color-text) ${Math.round(e.strength*100)}%, transparent)`;switch(e.kind){case"dots":return[[`radial-gradient(${n} 1px, transparent 1.6px)`,"10px 10px"]];case"lines":return[[`repeating-linear-gradient(45deg, ${n} 0 1px, transparent 1px 6px)`,"auto"]];case"stripes":return[[`repeating-linear-gradient(-45deg, ${n} 0 10px, transparent 10px 20px)`,"auto"]];case"grid":return[[`linear-gradient(${n} 1px, transparent 1px)`,"16px 16px"],[`linear-gradient(90deg, ${n} 1px, transparent 1px)`,"16px 16px"]];case"crosshatch":return[[`repeating-linear-gradient(45deg, ${n} 0 1px, transparent 1px 7px)`,"auto"],[`repeating-linear-gradient(-45deg, ${n} 0 1px, transparent 1px 7px)`,"auto"]];case"grain":{let o=t==="dark"?1:0,s=Math.round(e.strength*2*100)/100,r=`<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 ${o} 0 0 0 0 ${o} 0 0 0 0 ${o} ${s} 0 0 0 0'/></filter><rect width='100%' height='100%' filter='url(#n)'/></svg>`;return[[uf(r),"160px 160px"]]}}}var uf=e=>`url("data:image/svg+xml,${e.replace(/%/g,"%25").replace(/</g,"%3C").replace(/>/g,"%3E").replace(/#/g,"%23")}")`,$b={wave:"M0 0H40V10C35 0 25 0 20 10S5 20 0 10Z",scallop:"M0 0H40V6A10 10 0 0 1 20 6A10 10 0 0 1 0 6Z",zigzag:"M0 0H40V8L30 20L20 8L10 20L0 8Z",torn:"M0 0H40V12L37 15L33 11L29 17L25 12L21 16L17 10L13 14L9 11L5 16L0 12Z",steps:"M0 0H40V8H30V18H20V8H10V18H0Z",drip:"M0 0H40V6H35C35 6 35 17 32 17S29 6 29 6H17C17 6 17 12 15 12S13 6 13 6H0Z"};function lf(e,t){let n=`<path d='${$b[e]}'/>`;return uf(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 20' preserveAspectRatio='none'>${t?`<g transform='matrix(1 0 0 -1 0 20)'>${n}</g>`:n}</svg>`)}function Lb(e){let t=e.edge;if(!t)return[];let n=t.size,o=`${n*2}px ${n}px`,s=`${lf(t.shape,!0)} top center / ${o} repeat-x`,r=`${lf(t.shape,!1)} bottom center / ${o} repeat-x`,i=(p,d)=>`linear-gradient(#000 0 0) ${p} / 100% calc(100% - ${d}px) no-repeat`,l=t.side==="bottom"?[r,i("top",n-1)]:t.side==="top"?[s,i("bottom",n-1)]:[s,r,i("center",2*n-2)],a=[`-webkit-mask: ${l.join(", ")}`,`mask: ${l.join(", ")}`],c=p=>(e.padding?.[p]??e.padding?.all??6)+n;return t.side!=="top"&&a.push(`padding-bottom: ${Lt(c("b"))}`),t.side!=="bottom"&&a.push(`padding-top: ${Lt(c("t"))}`),a}var Zc=(e,t)=>t.length?`${e} {
${t.map(n=>`  ${n} !important;`).join(`
`)}
}`:"";function hf(e){let t=[],n=e.tokens.themes,o=n.defaultTheme,s=o==="light"?"dark":"light";for(let[r,i]of Object.entries(e.tokens.elements??{}))if(t.push(Zc(Uc(r),[...mb(i),...Gc(i,o)])),t.push(Zc(`${Uc(r)} img`,Cb(i))),n[s]){let l=Gc(i,o).join(),a=Gc(i,s);a.join()!==l&&t.push(Zc(`:root[data-theme="${s}"] ${Uc(r)}`,a))}return t.filter(Boolean)}function Da(e){return/^[\w-]+$/.test(e)?e:`'${e.replace(/'/g,"")}'`}function ja(e){return`${Math.round(e*1e3)/10}%`}function vs(e){let t=e.tokens.backdrop?.kind;return t==="gradient"&&e.tokens.backdrop?.gradient?"gradient":t==="plain"?"plain":e.images.background?"photo":"plain"}function on(e){return(e.stops?.length?[...e.stops]:[{color:e.from,at:0},{color:e.to,at:100}]).sort((n,o)=>n.at-o.at)}function ws(e,t=1){let n=r=>t>=1?r:`color-mix(in srgb, ${r} ${ja(t)}, transparent)`,o=on(e).map(r=>`${n(r.color)} ${Math.round(r.at*10)/10}%`).join(", "),s=`at ${e.x??50}% ${e.y??50}%`;return e.shape==="radial"?`radial-gradient(circle ${s}, ${o})`:e.shape==="conic"?`conic-gradient(from ${e.angle}deg ${s}, ${o})`:`linear-gradient(${e.angle}deg, ${o})`}function Ab(e){let t=[];for(let[n,o]of Object.entries(e)){let s=o.blur??(o.fill==="blur"||o.fill==="field"?24:0),r=s?`blur(${yt(s)}) saturate(1.1) var(--bg-filter)`:"none",i=o.fill==="image"&&o.image?`background: url("${o.image}") center / cover no-repeat;`:o.fill==="color"&&o.color?`background: ${o.color};`:o.fill==="gradient"&&o.gradient?`background: ${ws(o.gradient)};`:o.fill==="group"?"background: currentColor;":"";if(n==="header"){i&&t.push(`#logo .mw-box-header {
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
}`))}return t}function Mb(e){if(e.gradient)return ws(e.gradient,e.strength);let t=`color-mix(in srgb, ${e.color} ${ja(e.strength)}, transparent)`;return`linear-gradient(${t}, ${t})`}function Ha(e,t,n,o,s){return[...o?[`--bg-image: ${ws(o)};`,"--bg-filter: none;"]:[`--bg-filter: brightness(${t.brightness}) saturate(${t.saturation});`],...s&&!o?[`--bg-image: ${Mb(s.layer)}, url("${s.photo}");`]:[],`--color-bg: ${e.background};`,`--color-white: ${e.surface};`,`--color-accent: ${e.surfaceAlt};`,`--color-primary: ${e.accent};`,`--color-on-primary: ${e.onAccent};`,`--color-secondary: ${e.link};`,`--color-text: ${e.text};`,`--color-text-light: ${e.textMuted};`,`--color-link: ${e.link};`,`--color-link-hover: ${e.accent};`,`--color-border: ${e.border};`,`--color-border-dark: ${e.borderStrong??`color-mix(in srgb, ${e.border} 70%, ${e.text})`};`,`--color-card-bg: color-mix(in srgb, ${e.card??e.surfaceAlt} ${ja(n.card)}, transparent);`,`--color-card-bg-alt: color-mix(in srgb, ${e.panel??e.surface} ${ja(n.panel)}, transparent);`]}var Tb={compact:.75,cozy:1,spacious:1.3},Ob={none:0,soft:.08,strong:.25};function yt(e){return`${Math.round(e*100)/100}px`}function ff(e){let t=e.tokens,n=t.typography,o=Tb[t.shape.density],s=Ob[t.shape.shadow],r=[`--font-decorative: ${Da(n.headingFont)}, serif;`,`--font-display: ${Da(n.labelFont??n.bodyFont)}, sans-serif;`,`--font-body: ${Da(n.bodyFont)}, sans-serif;`,`--font-size-base: ${yt(n.baseSizePx)};`,`--font-size-small: ${yt(n.baseSizePx/n.scaleRatio)};`,`--font-size-medium: ${yt(n.baseSizePx)};`,`--font-size-large: ${yt(n.baseSizePx*n.scaleRatio)};`,"--font-shadow-small: none;",`--spacing-xs: ${yt(4*o)};`,`--spacing-sm: ${yt(8*o)};`,`--spacing-md: ${yt(16*o)};`,`--spacing-lg: ${yt(24*o)};`,`--spacing-xl: ${yt(36*o)};`,"--avatar-userbar: 75px;","--avatar-miniprofile: 200px;","--avatar-topic: 36px;",`--width-wrapper: ${Rl[t.shape.pageWidth??"boxed"][0]};`,`--width-inner: ${Rl[t.shape.pageWidth??"boxed"][1]};`,`--radius-sm: ${yt(t.shape.radiusPx)};`,`--radius-md: ${yt(t.shape.radiusPx*1.25)};`,"--radius-lg: 999px;",`--border-width: ${yt(t.shape.borderWidthPx)};`,"--transition-speed: 0.2s;",`--color-shadow: rgba(0, 0, 0, ${s});`,`--shadow-small: 0 2px 8px rgba(0, 0, 0, ${s});`,`--shadow-medium: -1px 3px 8px rgba(0, 0, 0, ${s*2});`,`--shadow-large: 5px 6px 8px rgba(0, 0, 0, ${s*2});`,`--bg-image: ${e.images.background&&vs(e)==="photo"?`url("${e.images.background}")`:"none"};`,`--header-image: ${e.images.header?`url("${e.images.header}")`:"none"};`],i=t.themes,l=i[i.defaultTheme],a=[],c=[],p=t.backgroundDim,d=g=>vs(e)==="gradient"?t.backdrop.gradient[g]:void 0,u=g=>{let w=t.backdrop?.overlay?.[g];return w&&e.images.background&&vs(e)==="photo"&&w.strength>0?{photo:e.images.background,layer:w}:void 0};a.push(`:root {
  ${[...r,...Ha(l,p[i.defaultTheme],t.panelOpacity[i.defaultTheme],d(i.defaultTheme),u(i.defaultTheme))].join(`
  `)}
}`);for(let g of["light","dark"]){let w=i[g];w&&a.push(`:root[data-theme="${g}"] {
  ${Ha(w,p[g],t.panelOpacity[g],d(g),u(g)).join(`
  `)}
}`)}if((i.extra??[]).forEach((g,w)=>{a.push(`:root[data-mw-theme="x${w+1}"] {
  ${Ha(g.colors,p[g.base],t.panelOpacity[g.base],d(g.base),u(g.base)).join(`
  `)}
}`)}),i.light&&i.dark)for(let g of["light","dark"]){let w=i[g];a.push(`@media (prefers-color-scheme: ${g}) {
  :root:has(#redirect-screen) {
    ${Ha(w,p[g],t.panelOpacity[g],d(g),u(g)).join(`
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
}`)}a.push(...Ab(t.covers??{})),a.push(...Jm(t.menuIcons)),c.push(...hf(e));let f={topLeft:"top-left",topRight:"top-right",bottomRight:"bottom-right",bottomLeft:"bottom-left"};for(let[g,w]of Object.entries(t.shape.corners??{})){let y=Ti.filter(x=>w[x]!==void 0);if(!y.length)continue;let b=y.map(x=>`  border-${f[x]}-radius: ${yt(w[x])} !important;`).join(`
`),v=g==="header"||g==="navigation"?"":`
  overflow: clip;`;a.push(`.mw-box-${g} {
${b}${v}
}`)}for(let[g,w]of Object.entries(t.avatars??{})){let y=_b(w);y.length&&a.push(`.mw-av-${g} img:not([aria-hidden="true"] img) {
${y.map(b=>`  ${b} !important;`).join(`
`)}
}`)}for(let[g,w]of Object.entries(t.typography.spotFonts??{})){let y=ip[g];y&&a.push(`${y} {
  font-family: ${Da(w)}, var(--font-body) !important;
}`)}a.push(...c);let m=t.typography.copyrightSize;return m&&m!=="jcink"&&a.push(`.copyright {
  font-size: ${mp[m]}px;
  line-height: 1.4;
}`),t.extras.fontSizeToggle&&(mf.forEach((g,w)=>{a.push(`:root[data-mw-size="${w+1}"] {
  font-size: ${g*100}%;
  --font-size-base: ${yt(n.baseSizePx*g)};
  --font-size-small: ${yt(n.baseSizePx/n.scaleRatio*g)};
  --font-size-medium: ${yt(n.baseSizePx*g)};
  --font-size-large: ${yt(n.baseSizePx*n.scaleRatio*g)};
}`)}),a.push(`@media (max-width: 768px), (max-device-width: 768px) {
  :root[data-mw-size] {
    font-size: 100%;
  }
${mf.map((g,w)=>`  :root[data-mw-size="${w+1}"] body {
    font-size: ${yt(14*g)};
  }`).join(`
`)}
}`),a.push(`.mw-size-btn:not(:last-child) {
  margin-inline-end: 6px;
}`)),a.join(`

`)+`
`}var mf=[1.125,1.25];function gf(e){let t=e.tokens.typography;return`https://fonts.googleapis.com/css2?${[...new Set([t.headingFont,t.bodyFont,t.labelFont,...Object.values(t.spotFonts??{}),...Object.values(e.tokens.elements??{}).map(s=>s.font)].filter(s=>!!s))].map(s=>`family=${encodeURIComponent(s).replace(/%20/g,"+")}`).join("&")}&display=swap`}var Rb={border:"--color-border-dark",accent:"--color-accent",link:"--color-link",text:"--color-text"};function _b(e){let t=[],n=`var(${Rb[e.frameColor??"border"]})`;return e.shape==="square"&&t.push("border-radius: 0"),e.shape==="rounded"&&t.push("border-radius: 14px"),e.shape==="arch"&&t.push("border-radius: 999px 999px 0 0"),e.shape==="circle"&&t.push("border-radius: 50%","aspect-ratio: 1 / 1","height: auto","object-fit: cover"),(e.shape==="arch"||e.focus)&&t.push("object-fit: cover"),e.focus&&t.push(`object-position: center ${e.focus}`),e.frame==="none"&&t.push("border: 0","outline: 0"),e.frame==="thin"&&t.push(`border: 2px solid ${n}`,"outline: 0"),e.frame==="thick"&&t.push(`border: 5px solid ${n}`,"outline: 0"),e.frame==="double"&&t.push(`border: 6px double ${n}`,"outline: 0"),e.frame==="floating"&&t.push("border: 0",`outline: 2px solid ${n}`,"outline-offset: 4px"),e.frameColor&&!e.frame&&t.push(`border-color: ${n}`,`outline-color: ${n}`),e.frame&&e.frame!=="none"&&t.push("box-sizing: border-box"),[...new Set(t)]}var Pb=new Set(["area","base","br","col","embed","hr","img","input","link","meta","param","source","track","wbr"]),Xc=new Set(["script","style","textarea","title"]),Ib=new Set(["script","style","textarea","title","br","wbr","html","head","body","meta","link","base","template","noscript","option","source","track","param"]),zb=e=>/\bid=["']pid_/.test(e)||/^<a\s+name=['"]entry/.test(e);function ys(e,t,n){let o=e.indexOf(n,t);return o<0?e.length:o+n.length}function Nb(e,t){let n=t+1;for(;n<e.length;){let o=e[n];if(e.startsWith("<!--",n))n=ys(e,n+4,"-->");else if(e.startsWith("{{",n))n=ys(e,n+2,"}}");else if(o==='"'||o==="'"){let s=n+1;for(;s<e.length&&e[s]!==o;)s=e.startsWith("<!--",s)?ys(e,s+4,"-->"):s+1;n=s+1}else{if(o===">")return n;n++}}return e.length-1}function Fb(e,t){let n=[],o=new Map,s=[],r=[0],i=[],l="",a=p=>{l&&(n.push({k:"text",s:l}),s.push(i.map(d=>d.tok)),l=""),s.push(i.map(d=>d.tok)),n.push(p)},c=0;for(;c<e.length;){if(e.startsWith("<!--",c)){let S=ys(e,c+4,"-->");l+=e.slice(c,S),c=S;continue}if(e.startsWith("<%",c)){let S=ys(e,c+2,"%>");a({k:"raw",s:e.slice(c,S)}),c=S;continue}if(e.startsWith("{{",c)){let S=ys(e,c+2,"}}"),A=e.slice(c,S),L=/^\{\{slot:([\w-]+)\}\}$/.exec(A),U=/^\{\{#(if|unless) /.exec(A),X=/^\{\{\/(if|unless)\}\}$/.exec(A);L?a({k:"slot",name:L[1]}):U?a({k:"ifo",s:A,kind:U[1]}):X?a({k:"ifc",s:A,kind:X[1]}):l+=A,c=S;continue}if(e[c]!=="<"){l+=e[c],c++;continue}let p=/^<\/([a-zA-Z][\w:-]*)\s*>/.exec(e.slice(c,c+80));if(p){let S=p[1].toLowerCase(),A=i.map(L=>L.tag).lastIndexOf(S);A>=0?(a({k:"close",s:p[0],tag:S}),o.set(i[A].tok,n.length-1),i.length=A,r.length=A+1):l+=p[0],c+=p[0].length;continue}let d=/^<([a-zA-Z][\w:-]*)/.exec(e.slice(c,c+80));if(!d){l+=e[c],c++;continue}let u=d[1].toLowerCase(),h=Nb(e,c),f=e.slice(c,h+1),m=Pb.has(u)||/\/\s*>$/.test(f),g=i[i.length-1],w=i.length,y=r[w];r[w]=y+1;let b=g?`${g.path}.${y}`:String(y),v=(g?.locked??!1)||zb(f),x=!v&&!Ib.has(u)&&!u.startsWith("mw-")&&!(g&&g.tag==="svg")?`${t}@${b}`:null;if(c=h+1,Xc.has(u)||u==="svg"){let S=u==="svg"?"</svg>":`</${u}`,A=e.indexOf(S,c),L=A<0?e.length:A,U=A<0?e.length:u==="svg"?A+6:ys(e,A,">");a({k:"open",s:f,tag:u,self:!1,inner:e.slice(c,L),close:e.slice(L,U),addr:x,jcink:v}),Xc.has(u)&&(r.length=w+1),c=U;continue}a({k:"open",s:f,tag:u,self:m,addr:x,jcink:v}),m||(i.push({tag:u,path:b,locked:v,tok:n.length-1}),r.length=w+2,r[w+1]=0)}return a({k:"text",s:""}),{toks:n,closes:o,elStack:s}}var Bb=(e,t)=>e.length===t.length&&e.every((n,o)=>n===t[o]);function Db(e){return e.replace(/<!--(?!\s*\|)[\s\S]*?-->/g,"").trim()!==""}function bf(e){return e.some(t=>t.t==="text"&&Db(t.raw)||t.t==="if"&&bf(t.kids))}function fo(e,t){let{toks:n,closes:o,elStack:s}=Fb(e,t),r=new Set,i=new Set,l=[];n.forEach((h,f)=>{if(h.k==="ifo")l.push({tok:f,kind:h.kind});else if(h.k==="ifc"){let m=l.map(b=>b.kind).lastIndexOf(h.kind);if(m<0)return;let g=l[m].tok;l.length=m;let w=s[g],y=s[f];if(Bb(w,y))r.add(g),r.add(f);else for(let b of[...w.filter(v=>!y.includes(v)),...y.filter(v=>!w.includes(v))])i.add(b)}});let a=[],c=[],p=()=>c.length?c[c.length-1].node.kids:a,d=h=>{if(!h)return;let f=p(),m=f[f.length-1];m?.t==="text"?m.raw+=h:f.push({t:"text",raw:h})},u=[];n.forEach((h,f)=>{switch(h.k){case"text":d(h.s);break;case"raw":p().push({t:"raw",raw:h.s});break;case"slot":p().push({t:"slot",name:h.name});break;case"ifo":if(!r.has(f))d(h.s);else{let m={t:"if",open:h.s,close:"",kids:[]};p().push(m),c.push({node:m,tok:f})}break;case"ifc":if(!r.has(f))d(h.s);else{for(;c.length&&c[c.length-1].node.t!=="if";)c.pop();let m=c.pop();m.node.close=h.s}break;case"open":{let m={t:"el",tag:h.tag,open:h.s,close:"",kids:[],addr:h.addr,locked:h.jcink?"jcink":null};p().push(m),u.push({node:m,tok:f}),h.inner!==void 0?(h.inner&&m.kids.push({t:"raw",raw:h.inner}),m.close=h.close??"",Xc.has(h.tag)&&!m.locked&&(m.locked="script")):h.self||c.push({node:m,tok:f});break}case"close":{let m=c.pop();for(;m&&!(m.node.t==="el"&&o.get(m.tok)===f);)m=c.pop();m&&(m.node.close=h.s);break}}});for(let{node:h,tok:f}of u)h.locked||(i.has(f)?h.locked="if-span":bf(h.kids)&&(h.locked="text-box"));return a}function Nt(e){let t="";for(let n of e)n.t==="text"||n.t==="raw"?t+=n.raw:n.t==="slot"?t+=`{{slot:${n.name}}}`:t+=n.open+Nt(n.kids)+n.close;return t}function mi(e,t,n,o={},s){let r=fo(e,t),i=r.findIndex(h=>h.t==="el"&&(!s||(fi(h.open)??"").split(/\s+/).includes(s)));if(i<0)throw new Error(`${t}: the wrapper has no outer element`);let l=r[i],a=new Map,c=[],p=[];for(let[h,f]of Object.entries(o)){if(f.tail){let m=Va(l.kids,f.class,[]);if(!m)throw new Error(`${t}: no element of class ${f.class} for "${h}"`);p.push(Nt([m.el]));continue}for(;;){let m=Va(l.kids,f.class,[]);if(!m||(f.after?c.push(Nt([m.el])):a.set(h,{html:Nt([m.el]),open:m.el.open,chain:m.chain}),!f.after))break}if(!f.after&&!a.has(h))throw new Error(`${t}: no element of class ${f.class} for "${h}"`)}let d=new Map;Wa(l.kids,[],d);let u=[];xf(l.kids,u),u.push(...c);for(let h=0;h<4;h++)for(let f of n){let m=d.get(f.slot);if(!m||d.has(f.holds))continue;let g=new Map;Wa(fo(f.html,`${t} block`),[],g);let w=g.get(f.holds);w&&d.set(f.holds,[...m,...w])}return{open:l.open,close:l.close,before:Nt(r.slice(0,i)),after:Nt(r.slice(i+1)),chains:d,kept:u,tail:p,openers:a,kids:l.kids}}function rr(e,t){for(let n of e)if(n.t==="el"){if((fi(n.open)??"").split(/\s+/).includes(t))return n;let o=rr(n.kids,t);if(o)return o}else if(n.t==="if"){let o=rr(n.kids,t);if(o)return o}return null}function Va(e,t,n){for(let o=0;o<e.length;o++){let s=e[o];if(s.t==="el"){if((fi(s.open)??"").split(/\s+/).includes(t))return e.splice(o,1),{el:s,chain:n};let r=Va(s.kids,t,[...n,s]);if(r)return r}else if(s.t==="if"){let r=Va(s.kids,t,n);if(r)return r}}return null}var yf=e=>e.some(t=>t.t==="slot"||(t.t==="el"||t.t==="if")&&yf(t.kids));function xf(e,t){for(let n of e)n.t==="el"&&(yf(n.kids)?xf(n.kids,t):/<%\s*[A-Z]|\{\{raw:core-/.test(Nt(n.kids))?t.push(Nt([n])):/\sname=(["'])entry/.test(n.open)&&t.push(Nt([n])))}function Wa(e,t,n){for(let o of e)o.t==="slot"?n.set(o.name,t):o.t==="el"?Wa(o.kids,[...t,o],n):o.t==="if"&&Wa(o.kids,t,n)}var fi=e=>/\sclass=(["'])([\s\S]*?)\1/.exec(e)?.[2]?.trim()||void 0,Hb=new Set(["a","span","strong","em","b","i","small","label"]),jb=/(?:^|\s)(?:m|g|acp|mcp)-(?:<!-- \|\w+\| -->|\d+)(?=\s|$)/g,Vb=e=>e?.replace(jb," ").replace(/\s+/g," ").trim()||void 0;function wf(e,t){let n=t;for(let o=e.length-1;o>=0;o--){let s=Vb(fi(e[o].open));if(!s)continue;let r=Hb.has(e[o].tag)?"span":"div";n=`<${r} class="${s}" style="display:contents">${n}</${r}>`}return n}function vf(e,t,n){let o=/<([a-zA-Z][\w-]*)((?:\s+[^>]*?)?)(\/?)>/.exec(e);if(!o)return e;let s=/\sstyle="([^"]*)"/.exec(o[2]),r=s?o[2].replace(s[0],""):o[2],i=s?`${n};${s[1]}`:n;return e.slice(0,o.index)+`<${o[1]} ${t} style="${i}"${r}${o[3]}>`+e.slice(o.index+o[0].length)}var Wb=["welcome"],Ub=24,Gb=e=>Math.max(1,Math.min(Fp,Math.floor(e*ko/Ub)));function Zb(e){let t=In(e),n=new Map,o=new Map;for(let r of e.pieces)ke(r)&&!r.hidden&&o.set(r.id,So(e,r.id));let s=1;for(let r of t){if(n.has(r))continue;let i=o.get(r)?.filter(l=>t.includes(l))??[];if(i.length){n.set(r,{row:s,span:i.length});continue}n.set(r,{row:s,span:1}),s++}return n}function kf(e,t,n,o){let s=e.open.replace(/^<([a-zA-Z][\w-]*)/,i=>`${i} data-mw-canvas-root`),r=e.kept.length?`
${e.kept.join(`
`)}`:"";return`${e.before}${s}
${Sf(t,n,o)}${r}
${e.close}${e.after}`}function Sf(e,t,n,o={}){let s=e.pieces.filter(h=>!h.hidden),r=Zb(e),i=cu(s).map(h=>{let{html:f,chain:m}=t(h),g=h.frame,w=[`grid-area: ${g.y+1} / ${g.x+1} / span ${g.h} / span ${g.w}`,`z-index: ${jt(h)}`];h.ratio&&w.push(`aspect-ratio: ${h.ratio}`);let y=r.get(h.id);y&&w.push(`--mw-pr: ${y.row}`,`--mw-ps: ${y.span}`);let b=Yo(h.phone?{hide:h.phone.hide}:void 0),v=typeof h.entry=="string"?h.entry:h.entry.kind,x=Wb.includes(v)?Gb(g.h):0,S=x?["display: -webkit-box","-webkit-box-orient: vertical",`-webkit-line-clamp: ${x}`,"overflow: hidden","overflow-wrap: anywhere"]:[];h.who||w.push(...S);let A=["data-mw-cp",ke(h)?"data-mw-panel":"",iu.includes(v)?"data-mw-words":"",Bn(h)?"data-mw-live":"",x?`data-mw-room="${x}"`:"",b.attrs,n?`data-mw-piece="${n}/${h.id}" data-mw-kind="${v}"`:""].filter(Boolean).join(" ");if(h.who){let L=h.who==="member"?"m-<!-- |g_id| -->":"g-<!-- |g_id| -->",U=h.who==="guest"?"display: none; ":"",X=S.length?vf(f,"",S.join("; ")):f;return wf(m,`<div class="mw-cv-who ${L}" ${A} style="${U}${w.join("; ")}">${X}</div>`)}return wf(m,vf(f,A,w.join("; ")))}),l=e.pieces.some(h=>h.who&&!h.hidden),a=l?`--mw-rows: ${Ir(e,"member")}; --mw-rows-g: ${Ir(e,"guest")}`:`--mw-rows: ${Ir(e)}`,c=e.cols?`; --mw-cols: ${e.cols}`:"",p=o.rows?`; grid-template-rows: ${o.rows}`:"",d=o.extra?`; ${o.extra}`:"";return`${`<div class="mw-canvas${o.cls?` ${o.cls}`:""}"${l?' data-mw-g="<!-- |g_id| -->"':""}${n?` data-mw-canvas="${n}"`:""} style="${a}${c}${p}${d}">`}
${i.join(`
`)}
</div>`}function Xb(e,t,n,o,s=!1){return Sf(e,n,o?`${o}/${t}`:void 0,{rows:mu(e,Ir(e),ko),cls:`mw-zone mw-zone-${t}`,...s?{extra:`--mw-share: ${st(e)}`}:{}})}function Cf(e,t,n,o,s={}){let r=u=>{let h=t[u],f=rn.includes(u),m=Xb(h,u,n,o,f&&!s[u]),g=s[u];if(!g)return m;let w=g.open.replace(/^<([a-zA-Z][\w-]*)/,b=>`${b} data-mw-zone-box${f?` style="--mw-share: ${st(h)}"`:""}`),y=g.kids.filter(b=>b.t==="el"&&/(^|\s)mw-orn(\s|$)/.test(fi(b.open)??""));return`${w}
${m}
${y.length?`${Nt(y)}
`:""}${g.close||`</${g.tag}>`}`},i=u=>!!t[u],l=[],a=e.kids.filter(u=>u.t==="el"&&/\sdata-mw-frame(\s|>|=)/.test(u.open));a.length&&l.push(Nt(a)),e.kept.length&&l.push(e.kept.join(`
`)),i("top")&&l.push(r("top"));let c=rn.filter(i),p=/\sdata-mw-frame-scope(\s|>|=)/.test(e.open)?" mw-frame-body":"";c.length&&l.push(`<div class="mw-card-body${p}">
${c.map(r).join(`
`)}
</div>`),i("bottom")&&l.push(r("bottom")),i("mini")&&l.push(r("mini")),e.tail.length&&l.push(e.tail.join(`
`));let d=e.open.replace(/^<([a-zA-Z][\w-]*)/,u=>`${u} data-mw-card`);return`${e.before}${d}
${l.join(`
`)}
${e.close}${e.after}`}var Ef=`/* Canvases: every piece at its own place and size (docs/editor-plan-canvas.md). */
[data-mw-canvas-root] {
  display: block !important;
}

.mw-canvas {
  display: grid;
  grid-template-columns: repeat(var(--mw-cols, ${Dt}), minmax(0, 1fr));
  grid-auto-rows: ${ko}px;
  min-height: calc(var(--mw-rows) * ${ko}px);
  max-width: ${Or}px;
  margin-inline: auto;
  position: relative;
  isolation: isolate;
}

.mw-canvas[data-mw-g='2'] {
  min-height: calc(var(--mw-rows-g) * ${ko}px);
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
`;function $f(e){return!!e.layout?.canvases&&Object.keys(e.layout.canvases).length>0}var Lf=`/* Mini profile on a toggle: the button and the closed state. */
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
`,Af=e=>e.includes("mw-postrow-miniprofile-collapsible")||e.includes("mw-postrow-miniprofile-toggle");var Mf=e=>e.tokens.toggle?.look==="switch",Tf=`/* The plain switch look: a track with a knob that slides right while the dark theme is on. */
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
`;var Kb=`/* Tabbed categories: one category at a time, picked from a row of tabs. */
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
`,qb=`/* Folding categories: a button beside each category title opens and shuts its forums. */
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
`,Of=e=>[...e.includes("mw-index-categories-tabs")?[Kb]:[],...e.includes("mw-index-categories-fold")?[qb]:[]];var Ga=["none","botanical","celestial","deco","minimal"];function Yb(e){let t=e+1831565813>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}var Be=e=>Number(e.toFixed(2));function sn(e,t,n){return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${e} ${t}" fill="none" stroke="#000" stroke-linecap="round" stroke-linejoin="round">${n}</svg>`}function Ot(e,t,n,o,s){let r=n*Math.PI/180,i=e+Math.cos(r)*o,l=t+Math.sin(r)*o,a=o*.38,c=-Math.sin(r)*a,p=Math.cos(r)*a,d=(e+i)/2,u=(t+l)/2;if(!s)return`<path fill="#000" stroke="none" d="M${Be(e)} ${Be(t)} Q${Be(d+c)} ${Be(u+p)} ${Be(i)} ${Be(l)} Q${Be(d-c)} ${Be(u-p)} ${Be(e)} ${Be(t)}Z"/>`;let h=-Math.sin(r)*.45,f=Math.cos(r)*.45,m=(g,w,y)=>`M${Be(e+g)} ${Be(t+w)} Q${Be(d+c*y+g)} ${Be(u+p*y+w)} ${Be(i)} ${Be(l)} L${Be(e+g)} ${Be(t+w)}Z`;return`<path fill="#000" stroke="none" d="${m(h,f,1)} ${m(-h,-f,-1)}"/>`}function Kc(e,t,n){return`M${Be(e-n)} ${Be(t)} a${n} ${n} 0 1 0 ${Be(n*2)} 0 a${n} ${n} 0 1 0 ${Be(-n*2)} 0Z`}function ir(e,t,n,o,s,r=0,i=-90){let l=[];for(let c=0;c<n*2;c++){let p=c%2===0?o:s,d=(i+c*180/n)*Math.PI/180;l.push(`${Be(e+Math.cos(d)*p)} ${Be(t+Math.sin(d)*p)}`)}let a=`M${l.join(" L")}Z`;return r>0?`<path fill="#000" fill-rule="evenodd" stroke="none" d="${a} ${Kc(e,t,r)}"/>`:`<path fill="#000" stroke="none" d="${a}"/>`}function Jb(e,t){let n=t>.6,o=1+Math.round(t*3),s=e()<.5,r=e()<.5?1:3,i='<path stroke-width="1.4" d="M12 22 Q12 14 12 4"/>';r===1?i+=Ot(12,16,-60,9,n)+Ot(12,12,-120,9,n):i+=Ot(12,18,-35,8,n)+Ot(12,14,-145,8,n)+Ot(12,10,-90,7,n),s&&t>.3&&(i+='<circle fill="#000" stroke="none" cx="17" cy="6" r="1.6"/>');let l='<path stroke-width="1.2" d="M8 12 Q50 6 100 12 T192 12"/>';for(let p=1;p<=o;p++){let d=p*(70/(o+1));l+=Ot(100-d-10,10,-150-e()*20,8,n),l+=Ot(100+d+10,10,-30+e()*20,8,n)}let a=Math.floor(e()*3);if(a===0)l+=Ot(100,12,-90,10,n)+Ot(100,12,-45,9,n)+Ot(100,12,-135,9,n),s&&(l+='<circle fill="#000" stroke="none" cx="100" cy="17" r="2"/>');else if(a===1)l+=Ot(100,16,-60,12,n)+Ot(100,16,-120,12,n),l+='<circle fill="#000" stroke="none" cx="100" cy="16" r="2.2"/>';else{for(let p=0;p<5;p++)l+=Ot(100,12,-90+p*72,8,!1);l+=`<path fill="#000" fill-rule="evenodd" stroke="none" d="${Kc(100,12,3)} ${Kc(100,12,1.4)}"/>`}let c='<path stroke-width="1.4" d="M4 44 Q4 4 44 4"/>';return c+=Ot(6,30,-20,9,n)+Ot(18,8,70,9,n),t>.4&&(c+=Ot(9,18,-45,8,n)+Ot(30,6,30,8,n)),{divider:sn(200,24,l),mark:sn(24,24,i),corner:sn(48,48,c)}}function Qb(e,t){let n=[4,5,6,8][Math.floor(e()*4)],o=e()<.4,s=o?'<path fill="#000" stroke="none" d="M15 3 A9 9 0 1 0 21 17 A7 7 0 1 1 15 3Z"/>'+ir(19,6,4,2.6,.9):ir(12,12,n,10,n>5?4.5:4,t>.6?1.6:0),r=2+Math.round(t*4),i='<path stroke-width="0.9" d="M6 12 H82 M118 12 H194"/>';for(let c=0;c<r;c++){let p=14+c*(62/r);i+=ir(p,12+(e()-.5)*6,4,1.8+e()*1.4,.7),i+=ir(200-p,12+(e()-.5)*6,4,1.8+e()*1.4,.7)}i+=o?'<path fill="#000" stroke="none" d="M103 3 A9 9 0 1 0 109 17 A7 7 0 1 1 103 3Z"/>':ir(100,12,n,10,n>5?4.5:4);let l='<path stroke-width="0.9" d="M4 40 Q6 6 40 4"/>',a=2+Math.round(t*3);for(let c=0;c<=a;c++){let p=c/a,d=(1-p)*(1-p)*4+2*(1-p)*p*6+p*p*40,u=(1-p)*(1-p)*40+2*(1-p)*p*6+p*p*4;l+=ir(d,u,4,c%2?2:3.2,.9)}return{divider:sn(200,24,i),mark:sn(24,24,s),corner:sn(48,48,l)}}function ew(e,t){let n=3+Math.round(t*4),o=e()<.6,s=(p,d,u)=>{let f="";for(let m=0;m<n;m++){let g=Math.PI-m*Math.PI/n-(m===0?0:.035),w=Math.PI-(m+1)*Math.PI/n+(m===n-1?0:.07/2);f+=`M${Be(p)} ${Be(d)} L${Be(p+Math.cos(g)*u)} ${Be(d-Math.sin(g)*u)} A${u} ${u} 0 0 1 ${Be(p+Math.cos(w)*u)} ${Be(d-Math.sin(w)*u)}Z `}return`<path fill="#000" stroke="none" d="${f.trim()}"/>`},r=(p,d,u)=>`<path fill="#000" fill-rule="evenodd" stroke="none" d="M${p} ${d-u} L${p+u} ${d} L${p} ${d+u} L${p-u} ${d}Z M${p} ${d-u/2} L${p+u/2} ${d} L${p} ${d+u/2} L${p-u/2} ${d}Z M${p} ${d-u/5} L${p+u/5} ${d} L${p} ${d+u/5} L${p-u/5} ${d}Z"/>`,i=o?s(12,20,10):r(12,12,10),l='<path stroke-width="1" d="M6 10 H74 L80 7 H88 M6 14 H74 L80 17 H88 M194 10 H126 L120 7 H112 M194 14 H126 L120 17 H112"/>';l+=o?s(100,18,10):r(100,12,10),t>.5&&(l+='<polygon fill="#000" stroke="none" points="40,12 43,9 46,12 43,15"/><polygon fill="#000" stroke="none" points="154,12 157,9 160,12 157,15"/>');let a=2+Math.round(t*2),c="";for(let p=0;p<a;p++){let d=4+p*6;c+=`<path stroke-width="1.2" d="M${d} 44 V${d} H44"/>`}return t>.5&&(c+=`<polygon fill="#000" stroke="none" points="${4+a*6},${4+a*6} ${7+a*6},${1+a*6} ${10+a*6},${4+a*6} ${7+a*6},${7+a*6}"/>`),{divider:sn(200,24,l),mark:sn(24,24,i),corner:sn(48,48,c)}}function tw(e,t){let n=["dot","diamond","bracket"][Math.floor(e()*3)],o=(l,a,c)=>n==="dot"?`<circle fill="#000" stroke="none" cx="${l}" cy="${a}" r="${c}"/>`:n==="diamond"?`<polygon fill="#000" stroke="none" points="${l},${a-c*1.4} ${l+c*1.4},${a} ${l},${a+c*1.4} ${l-c*1.4},${a}"/>`:`<path stroke-width="1.5" d="M${l-c} ${a-c*2} H${l-c*2} V${a+c*2} H${l-c} M${l+c} ${a-c*2} H${l+c*2} V${a+c*2} H${l+c}"/>`,s=o(12,12,4),r='<path stroke-width="1" d="M8 12 H88 M112 12 H192"/>'+o(100,12,4);t>.4&&(r+=o(8,12,1.6)+o(192,12,1.6)),t>.7&&(r+=o(94,12,1)+o(106,12,1));let i='<path stroke-width="1.2" d="M4 30 V4 H30"/>';return t>.5&&(i+='<path stroke-width="1" d="M10 22 V10 H22"/>'),{divider:sn(200,24,r),mark:sn(24,24,s),corner:sn(48,48,i)}}function qc(e){let t=e.family;if(!Ga.includes(t))throw new Error(`Unknown ornament family "${e.family}"`);if(t==="none"||e.amount<=0&&!e.places)return null;let n=Yb(e.seed),o=Math.min(1,Math.max(0,e.ornate??.5)),s=t==="botanical"?Jb(n,o):t==="celestial"?Qb(n,o):t==="deco"?ew(n,o):tw(n,o);return{...s,corner:nw(s.corner)}}function nw(e){return e.replace(/stroke-width="([\d.]+)"/g,(t,n)=>`stroke-width="${Be(Number(n)*1.9)}"`)}var ow=["forums","posts","profile","topics","members","stats"];function ar(e){let t={header:!1,headings:!1,posts:!1,marks:!1,corners:[]};if(e.family==="none")return t;if(e.places)return e.places;if(e.amount<=0)return t;let n=sw(e.amount);return{header:!0,headings:!0,posts:!0,marks:n!=="light",corners:n==="heavy"?[...ow]:[]}}function _f(e){let t=[];for(let n of["header","headings","posts","marks"])e[n]&&t.push(`mw-orn-${n}`);return e.corners.length&&t.push("mw-orn-corners",...e.corners.map(n=>`mw-orn-corners-${n}`)),t}function sw(e){return e<=0?"none":e<.4?"light":e<.75?"medium":"heavy"}var rw=/^<svg xmlns="http:\/\/www\.w3\.org\/2000\/svg"[^>]*>(?:<(?:path|circle|polygon|line|rect)\b[^<>]*\/>)*<\/svg>$/;function bi(e,t){return rw.test(t)?t.length>6e3?`${e} ornament is too large`:null:`${e} ornament uses elements outside the shape grammar`}function zo(e){return`url("data:image/svg+xml,${encodeURIComponent(e).replace(/'/g,"%27").replace(/"/g,"%22")}")`}var iw={botanical:{from:8,line:'<path stroke-width="1.2" d="M0 12 H4"/>'},celestial:{from:6,line:'<path stroke-width="0.9" d="M0 12 H4"/>'},deco:{from:6,line:'<path stroke-width="1" d="M0 10 H4 M0 14 H4"/>'},minimal:{from:8,line:'<path stroke-width="1" d="M0 12 H4"/>'}},Ua=89,gi={from:89,to:111},Rf=(e,t,n)=>e.replace('viewBox="0 0 200 24"',`viewBox="${t} 0 ${n} 24"`);function Pf(e,t,n=.5){if(!Ga.includes(e))throw new Error(`Unknown ornament family "${e}"`);if(e==="none")return null;let o=qc({family:e,amount:1,seed:t,ornate:n}),s={...iw[e]};return e==="minimal"&&n>.4&&(s.from=3),{arm:Rf(o.divider,s.from,Ua-s.from),armLine:sn(4,24,s.line).replace('viewBox="0 0 4 24"','viewBox="0 0 4 24" preserveAspectRatio="none"'),armRatio:Be((Ua-s.from)/24),armBox:sn(Ua-s.from,24,`<rect fill="#000" stroke="none" width="${Ua-s.from}" height="24"/>`),center:Rf(o.divider,gi.from,gi.to-gi.from),centerRatio:Be((gi.to-gi.from)/24),mark:o.mark,corner:o.corner}}var Yc='data-mw-stamp=""';function Jc(e){let t=e?.family&&xo.includes(e.family)?e.family:"x",n=Number.isInteger(e?.seed)&&e.seed>=0?String(e.seed):"x",o=typeof e?.ornate=="number"&&e.ornate>=0&&e.ornate<=1?String(Math.round(e.ornate*100)):"x";return`${t}-${n}-${o}`}var If={ornline:["arm"],orncenter:["center"],ornmark:["mark"],orncorner:["corner"]},aw=e=>e in If;function zf(e){let t=[];for(let n of[e?.canvases,e?.boxes])for(let o of Object.values(n??{}))for(let s of o.pieces)!s.hidden&&s.settings?.shape&&t.push(s.settings.shape);return t}function Nf(e){let t=[];for(let n of[e?.canvases,e?.boxes])for(let o of Object.values(n??{}))for(let s of o.pieces){let r=typeof s.entry=="string"?s.entry.replace(/~\d+$/,""):"";!s.hidden&&aw(r)&&t.push({key:Jc(s.settings?.stamp),kind:r})}return t}function Ff(e,t,n=[]){let o=new Map;for(let r of e)o.has(r.key)||o.set(r.key,new Set),o.get(r.key).add(r.kind);let s=[];for(let r of[...o.keys()].sort()){let i=/^(x|[a-z]+)-(x|\d+)-(x|\d+)$/.exec(r);if(!i)throw new Error(`Bad stamp key "${r}"`);let l=i[1]!=="x"?i[1]:t.family==="none"?"minimal":t.family,a=i[2]!=="x"?Number(i[2]):t.seed,c=i[3]!=="x"?Number(i[3])/100:t.ornate??.5,p=Pf(l,a,c),d=[...o.get(r)].sort().flatMap(h=>If[h]),u=[];for(let h of d){if(h==="arm")for(let m of["armBox","armLine"]){let g=bi(`stamp ${m}`,p[m]);g&&n.push({check:"ornament",message:g})}let f=bi(`stamp ${h}`,p[h]);f&&n.push({check:"ornament",message:f}),u.push(`  --st-${h}: ${zo(p[h])};`),h==="arm"&&u.push(`  --st-arm-box: ${zo(p.armBox)};`,`  --st-line: ${zo(p.armLine)};`)}s.push(`[data-mw-stamp="${r}"] {
${u.join(`
`)}
}
`)}return s.join("")}var Bf="/* mw:card-zones */",Df="/* mw:card-zones end */";function lw(e,t){let n=e.indexOf(`
${Bf}
`),o=e.indexOf(`${Df}
`,n);if(n<0||o<0)return e;let s=e.slice(n+Bf.length+2,o);return e.slice(0,n)+(t?`
${s}`:"")+e.slice(o+Df.length+1)}function cw(e,t,n){let o=t.modifiers??{};for(let r of Object.keys(n))if(!(r in o))throw new Error(`${t.id} has no option "${r}"`);let s=t.bodyClass?[t.bodyClass]:[];for(let[r,i]of Object.entries(o)){let l=n[r]??i.default;if(!i.values.includes(l))throw new Error(`${t.id} option "${r}" must be one of ${i.values.join(", ")}, not ${String(l)}`);s.push(`mw-${e.toLowerCase()}-${r}-${String(l)}`)}return s}function dw(e,t,n){return(e.parts.navigation.modifiers.place??t.modifiers?.place?.default??"above")==="below"?{navigation:"","navigation-below":n}:{navigation:n,"navigation-below":""}}var pw=["above","under","left","right","footer"];function uw(e){let t=Object.fromEntries(pw.map(o=>[`zone-${o}`,""]));return{header:e.replace(/<!--mw-zone:(above|under|left|right|footer)-->([\s\S]*?)<!--\/mw-zone-->/g,(o,s,r)=>(/^\s*<(\w+)[^>]*>\s*<\/\1>\s*$/.test(r)||(t[`zone-${s}`]+=r),"")),...t}}function Hf(e,t,n,o=!1){let s=(w,y)=>o?w.replace(/<([a-zA-Z][\w-]*)([^>]*)>/,(b,v,x)=>`<${v} data-mw-container="${y}"${/\sdata-mw-el=/.test(x)?"":` data-mw-el="page.${y.replace(":","-")}@0"`}${x}>`):w,r={},i=w=>o&&!w.includes("data-mw-piece")?w.replace(/^(\s*<div\b)/,'$1 style="min-height:40px"'):w,l=n.header.replace(sp,(w,y,b)=>(r[y]=Ar(s(i(b),y),y),"")),a={...n,header:l,navigation:s(n.navigation,"navigation"),crumbs:s(n.crumbs,"crumbs")},c=uw(a.header),p=w=>`      <div id="logo"${o?' data-mw-container="header" data-mw-el="page.header@0"':""}>
${w}
      </div>`,d=e.layout?.page;if(!d)return{...c,...dw(e,t,a.navigation),logo:p(c.header),crumbs:a.crumbs};let u=ep(t.modifiers),h={...r,header:Ar(p(c.header),"header"),navigation:Ar(a.navigation,"navigation"),crumbs:Ar(a.crumbs,"crumbs")},f=w=>w.map(y=>h[y]??"").join(`
`),m={...c,navigation:"","navigation-below":"",logo:"",crumbs:""},g=[...d.regions.top];u==="side"?m.navigation=h.navigation:g[0]==="navigation"&&(m.navigation=h[g.shift()]),m.logo=f(g),m.crumbs=f(d.regions.under);for(let w of["left","right"]){let y=d.regions[w].filter(S=>!(S==="navigation"&&u==="side"));if(!y.length)continue;let b=`zone-${w}`,v=`<aside class="mwz mwz-side mwz-${w}" aria-label="${w==="left"?"Left":"Right"} side">`,x=m[b]&&/<aside\b[^>]*>/.exec(m[b]);m[b]=x?m[b].replace(x[0],`${x[0]}${f(y)}`):`${v}${f(y)}</aside>`}return d.regions.bottom.length&&(m["zone-footer"]=`${f(d.regions.bottom)}${m["zone-footer"]}`),m}function hw(e){let t=e.tokens.toggle??{spot:"corner",look:"icon"},n=(e.tokens.themes.extra??[]).map((s,r)=>({id:`x${r+1}`,name:s.name,base:s.base})),o=JSON.stringify({spot:t.spot,look:t.look,light:t.custom?.light??"",dark:t.custom?.dark??"",...n.length?{extras:n,hasLight:!!e.tokens.themes.light,hasDark:!!e.tokens.themes.dark}:{}});return JSON.stringify(o).slice(1,-1).replace(/</g,"\\u003c")}function mw(e){let t=e.tokens.themes.extra??[];return t.length?`
(function () {
  try {
    var bases = ${JSON.stringify(Object.fromEntries(t.map((o,s)=>[`x${s+1}`,o.base])))};
    var x = localStorage.getItem("mw-theme-x");
    if (x && bases[x]) {
      document.documentElement.setAttribute("data-theme", bases[x]);
      document.documentElement.setAttribute("data-mw-theme", x);
    }
  } catch (e) {}
})();`:""}function fw(e){return e.tokens.extras.fontSizeToggle?`
(function () {
  try {
    var z = localStorage.getItem("mw-size");
    if (z === "1" || z === "2") document.documentElement.setAttribute("data-mw-size", z);
  } catch (e) {}
})();`:""}function gw(e,t){if(!e.tokens.extras.fontSizeToggle)return"";let n=e.tokens.themes,s=n.light&&n.dark||n.extra?.length?e.tokens.toggle?.spot??"corner":"footer";return`
`+Io(t.textSizeJs,e,{"size-spot":s}).trim()}function jf(e,t,n){let o=[],s=tt.flatMap(b=>cw(b,t[b].manifest,e.parts[b].modifiers));for(let b of tt)s.push(`mw-part-${b}-${e.parts[b].part.split(".").pop()}`);let r=e.tokens.forumImages,i=r.style==="auto"?t.index.manifest.forumImageDefault??"banner":r.style,l={none:"wide",thumbnail:"square",banner:"wide",tile:"landscape"},a=r.place==="auto"||!r.place?t.index.manifest.forumImagePlace??"auto":r.place,c=a==="left"||a==="right"||a==="alternate",p=r.shape==="auto"?c&&i!=="thumbnail"?"landscape":l[i]:r.shape;s.push(`mw-forumimg-${i}`,`mw-forumimg-shape-${p}`,`mw-forumimg-focus-${r.focus}`,`mw-forumimg-place-${a}`);let d=e.tokens.ornament,u=Object.values(e.layout?.canvases??{}).some(b=>b.pieces.some(v=>!v.hidden&&(typeof v.entry=="string"?v.entry:v.id)==="divider")),h=qc(u&&d.amount<=0&&!d.places?{...d,places:ar(d)}:d);h&&s.push(`mw-ornament-${d.family}`,..._f(ar(d)));for(let[b,v]of Object.entries(h??{})){let x=bi(b,v);x&&o.push({check:"ornament",message:x})}let f=Ff(Nf(e.layout),d,o)+of(zf(e.layout)),m=(h?`:root {
  --orn-divider: ${zo(h.divider)};
  --orn-mark: ${zo(h.mark)};
  --orn-corner: ${zo(h.corner)};
}
`:`:root {
  --orn-divider: none;
  --orn-mark: none;
  --orn-corner: none;
}
`)+f,g=e.tokens.themes,w={"theme-init":n.themeInit.trim()+mw(e)+fw(e),"fonts-href":gf(e),"body-class":s.join(" "),"theme-toggle":g.light&&g.dark||g.extra?.length?"yes":"",phonebar:(e.parts.navigation.modifiers.phonebar??t.navigation.manifest.modifiers?.phonebar?.default)===!0?"yes":"","base-script":Io(n.baseJs,e,{"default-theme":g.defaultTheme,"toggle-config":hw(e)}).trim()+gw(e,n),"native-script":n.nativeJs.trim()};return{css:[ff(e),n.css.base,n.css.extra,n.css.native,n.css.frames,n.css.subforums,n.css.stock,m+n.css.ornament,...tt.map(b=>lw(t[b].css,Dn(e.layout?.canvases,e.parts[b].part).length>0)),...e.layout?.page?[np(e.layout.page)]:[],...su(e)?[ou]:[],...$f(e)?[Ef]:[],...Af(s)?[Lf]:[],...Mf(e)?[Tf]:[],...Of(s)].join(`
`),bodyClasses:s,raw:w,issues:o}}function Za(e,t){let n=e.section==="header"?Uo(t):[];if(!n.length)return e;let o=Object.fromEntries(n.map(s=>[yo(s),{...Mi,blocks:{},default:[]}]));return{...e,slots:{...e.slots??{},...o}}}var wi=e=>`<mw-elp a="${e}"></mw-elp>`,bw=new Set(["a","abbr","b","bdi","bdo","cite","code","em","i","img","kbd","label","mark","q","s","small","span","strong","sub","sup","time","u","var","svg","button","input","select"]),ww=new Set(["area","base","br","col","embed","hr","img","input","link","meta","param","source","track","wbr"]),vw=new Set(["a","button","label","select","table","thead","tbody","tr","ul","ol","p","h1","h2","h3","h4","h5","h6","svg"]);function Wf(e){let t=e?.boxes??{},n=Object.entries(e?.canvases??{}).map(([o,s])=>[`canvas:${o}`,{pieces:s.pieces.filter(r=>$e(r.id)).map(r=>({id:r.id,entry:"el",...r.hidden?{hidden:!0}:{}}))}]).filter(([,o])=>o.pieces.length);return n.length?{...t,...Object.fromEntries(n)}:t}function yw(e){let t=new Set;for(let n of Object.values(e))for(let o of n.pieces)$e(o.id)&&t.add(o.id.slice(3));return t}var xw=(e,t)=>e&&e.split("@")[0].includes("/")?e.split("@")[0]:t,Qc=(e,t)=>new RegExp(`\\s${t}="([^"]*)"`).exec(e)?.[1];function ed(e,t,n,o,s,r,i){let l=a=>{let c=o.length;for(;c>0&&o[c-1]===a;)c--;return c};for(let a of t)if(a.t==="el"){if(a.tag==="mw-elp"){let d=Qc(a.open,"a");d&&i.set(d,{tree:e,node:a,chain:n,siblings:t,tpl:s,tplStart:l(s)});continue}let c=Qc(a.open,"data-mw-el"),p=xw(c,s);c&&!r.has(c)&&r.set(c,{tree:e,node:a,chain:n,siblings:t,tpl:p,tplStart:l(p)}),ed(e,a.kids,[...n,a],[...o,p],p,r,i)}else a.t==="if"&&ed(e,a.kids,[...n,a],[...o,s],s,r,i)}function kw(e,t,n){if(!t&&!n)return e;let o=/^<([a-zA-Z][\w:-]*)/.exec(e),s=e.slice(o[0].length);if(n){let r=/\sstyle="([^"]*)"/.exec(s);r?s=s.replace(r[0],` style="${n};${r[1]}"`):t=`${t} style="${n}"`.trim()}return`<${o[1]}${t?` ${t}`:""}${s}`}function Sw(e){let t=e.replace(/^<mw-elp/,"").replace(/\/?>$/,""),n=/\sstyle="([^"]*)"/.exec(t)?.[1]??"";return{attrs:t.replace(/\sa="[^"]*"/,"").replace(/\sstyle="[^"]*"/,"").trim(),style:n}}function Vf(e,t,n,o){let s=e.tplStart;if(e.tree===t.tree&&e.tpl===t.tpl)for(s=0;s<e.chain.length&&s<t.chain.length&&e.chain[s]===t.chain[s];)s++;let r={...e.node,open:kw(e.node.open,n,o)},i=bw.has(e.node.tag)?"span":"div";for(let l=e.chain.length-1;l>=s;l--){let a=e.chain[l];if(a.t==="if")r={t:"if",open:a.open,close:a.close,kids:[r]};else{let c=/\sclass=(["'])([\s\S]*?)\1/.exec(a.open)?.[2]?.trim();c&&(r={t:"el",tag:i,open:`<${i} class="${c}" style="display:contents">`,close:`</${i}>`,kids:[r],addr:null,locked:null})}}return r}function Uf(e,t){for(let n=e.length-1;n>=0;n--){let o=e[n];o.t!=="el"&&o.t!=="if"||(Uf(o.kids,t),o.t==="if"&&t.has(o)&&o.kids.every(s=>s.t==="text"&&!s.raw.trim())&&e.splice(n,1))}}var Cw=e=>{let t=e.siblings.indexOf(e.node);t>=0&&e.siblings.splice(t,1)};function td(e,t){let n=yw(t),o=Object.entries(t).filter(([p])=>p.startsWith("el:"));if(!n.size&&!o.length)return e;let s={},r=new Map,i=new Map;for(let[p,d]of Object.entries(e))!d.includes("data-mw-el=")&&!d.includes("<mw-elp")||(s[p]=fo(d,p),ed(p,s[p],[],[],"",r,i));if(!Object.keys(s).length)return e;for(let p of n){let d=r.get(p);if(!d)continue;let u=[i.get(p),...o.filter(([,h])=>h.pieces.some(f=>f.id===`el:${p}`)).map(([h])=>r.get(h.slice(3)))];for(let h of u)if(h&&(h.node===d.node||h.chain.includes(d.node)))throw new Error(`${p} cannot move inside itself`)}let l=[];for(let[p,d]of o){let u=r.get(p.slice(3));if(!u)continue;let h=d.pieces.filter(w=>!w.hidden&&$e(w.id)&&r.has(w.id.slice(3)));if(h.length&&(u.node.locked||ww.has(u.node.tag)||vw.has(u.node.tag)))throw new Error(`${p} cannot hold other elements`);let f={t:"raw",raw:""},m=u.node.kids.findIndex(w=>w.t==="el"&&d.pieces.some(y=>y.id===`el:${Qc(w.open,"data-mw-el")}`));u.node.kids.splice(m>=0?m:u.node.kids.length,0,f);let g={tree:u.tree,tpl:u.tpl,chain:[...u.chain,u.node]};l.push({into:u.node.kids,at:f,node:()=>Ew(d,h,(w,y,b)=>Vf(r.get(w.id.slice(3)),g,y,b))})}for(let[p,d]of i){let u=r.get(p),{attrs:h,style:f}=Sw(d.node.open);l.push({into:d.siblings,at:d.node,node:()=>u?Vf(u,d,h,f):{t:"text",raw:""}})}let a=new Set;for(let p of n){let d=r.get(p);if(d){Cw(d);for(let u of d.chain)u.t==="if"&&a.add(u)}}for(let p of Object.values(s))Uf(p,a);for(let p of l){let d=p.into.indexOf(p.at);d>=0&&p.into.splice(d,1,p.node())}let c={...e};for(let[p,d]of Object.entries(s))c[p]=Nt(d);return c}function Ew(e,t,n){let o=()=>({t:"text",raw:`
`}),s=a=>a.flatMap((c,p)=>p?[o(),c]:[c]);if(!e.grid)return{t:"if",open:"",close:"",kids:s(t.map(a=>{let{attrs:c,style:p}=Yo(a.phone);return n(a,c,p)}))};let r=t.map(a=>a.cell).filter(Boolean),i={cols:e.grid.cols,rows:Math.max(e.grid.rows??1,Pr(r)),fill:!1,gapX:e.grid.gapX,...Di(e.grid),cells:r},l=t.map(a=>{let{attrs:c,style:p}=ji(a);return n(a,c,p)});return{t:"el",tag:"div",open:Vi(i,void 0,!0),close:"</div>",kids:[o(),...s(l),o()],addr:null,locked:null}}function Gf(e,t){let n=Object.fromEntries(Object.entries(e.blocks).filter(o=>typeof o[1]=="string"));return{label:e.label,template:e.template,kinds:Object.keys(n),blocks:n,default:[...e.default],axis:e.axis??"column",...e.grid?{grid:e.grid}:{},...t?{layout:t}:{},...e.who?{who:e.who}:{},...e.list?{list:!0}:{},...e.page?{page:!0}:{}}}var Zf=(e,t)=>t.length&&e.wrap?`${e.wrap[0]}${t.join(`
`)}${e.wrap[1]}`:t.join(`
`),Xf=e=>typeof e=="string"?e:e.kind;function $w(e,t){return e.replace(/<([a-zA-Z][\w-]*)/,n=>`${n} ${t}`)}function Yf(e,t,n,o,s){let r=(l,a)=>{let c=n(l);e.template==="wrapper"&&(c=Fc(c,Xf(l.entry))),a&&(c=a(c));let p=s??o;return p&&(c=$w(c,`data-mw-piece="${p}/${l.id}" data-mw-kind="${Xf(l.entry)}"`)),c};if(t.grid){if(!t.pieces.length&&!o)return"";let l=t.grid,a=e.grid??Ko,c=t.pieces.map(u=>u.cell),p={cols:l.cols,rows:Math.max(l.rows??1,Pr(c)),fill:!!a.fill&&!!e.grid,gapX:l.gapX,...Di(l),cells:c},d=t.pieces.map(u=>r(u,h=>{let{attrs:f,style:m}=ji(u);return Kf(h,f,m)}));return Zf(e,[`${Vi(p,o,!e.grid)}
${d.join(`
`)}
</div>`])}if(o&&!t.pieces.length)return`<mw-drop data-mw-slot="${o}"></mw-drop>`;let i=t.pieces.map(l=>r(l,a=>{let{attrs:c,style:p}=Yo(l.phone);return c?Kf(a,c,p):a}));return Zf(e,o&&i.length?[`<!--mw-slot ${o}-->`,...i,"<!--/mw-slot-->"]:i)}function Kf(e,t,n){let o=/<([a-zA-Z][\w-]*)((?:\s+[^>]*?)?)(\/?)>/.exec(e);if(!o)return e;let s=/\sstyle="([^"]*)"/.exec(o[2]),r=s?o[2].replace(s[0],""):o[2],i=s?n?`${n};${s[1]}`:s[1]:n;return e.slice(0,o.index)+`<${o[1]} ${t}${i?` style="${i}"`:""}${r}${o[3]}>`+e.slice(o.index+o[0].length)}var Jf=/\{\{label:(\w+)\|([^}]*)\}\}/g,Lw=/\{\{#if field:(\w+)\}\}((?:(?!\{\{#if|\{\{\/if\}\})[\s\S])*?)\{\{\/if\}\}/g;function nd(e){return[...e.matchAll(Jf)].map(t=>({role:t[1],label:t[2]}))}function vi(e,t,n){let o=new Set(t.map(s=>s.role));for(let s of[...n.hide??[],...Object.keys(n.labels??{})])if(!o.has(s))throw new Error(`${e} has no fact "${s}"`);for(let s of Object.values(n.labels??{}))if(!kn(s))throw new Error(`${e}: bad words for a fact`);if(t.length&&t.every(s=>n.hide?.includes(s.role)))throw new Error(`${e} hides every fact. Take the piece out instead.`)}function Qf(e,t){if(!e.includes(Yc)){if(t?.stamp)throw new Error("Only an ornament stamp takes stamp settings");return e}let n=t?.stamp?.turn;return e.replace(Yc,`data-mw-stamp="${Jc(t?.stamp)}"${n?` data-mw-turn="${n}"`:""}`)}var qf='data-mw-shape=""';function eg(e,t){if(!t?.shape)return e;if(!e.includes(qf))throw new Error("Only a drawn shape takes shape settings");let n=nr(t.shape);if(n)throw new Error(`Bad shape: ${n}`);return e.replace(qf,`data-mw-shape="${Vc(t.shape)}"`)}function od(e,t){let n=new Set(t?.hide??[]);return eg(Qf(e,t),t).replace(Lw,(o,s)=>n.has(s)&&o.includes(`{{label:${s}|`)?"":o).replace(Jf,(o,s,r)=>t?.labels?.[s]!==void 0?Po(t.labels[s]):r)}function sd(e,t){let n=new Set(t?.hide??[]);return eg(Qf(e,t),t).replace(/<mw-f k="(\w+)">([\s\S]*?)<\/mw-f>/g,(o,s,r)=>n.has(s)?"":r).replace(/<mw-l k="(\w+)">([\s\S]*?)<\/mw-l>/g,(o,s,r)=>t?.labels?.[s]!==void 0?Po(t.labels[s]):r)}var lr=e=>typeof e=="string"?e:e.kind,id=e=>xn.includes(e),Aw={fact:"fact",link:"link"},tg=e=>typeof e=="string"||e.kind==="text"?void 0:e.style;function Mw(e,t){let n=lr(t);return tg(t)?Aw[n]:e.blocks[n]}var No=(e,t)=>t.block??Mw(e,t.entry),rd=e=>e.block?`b:${e.block}`:tg(e.entry)?`${lr(e.entry)}-styled`:lr(e.entry);function cr(e,t,n){let o=Cn.exec(n)?.[2];return o?e.replaceAll(`data-mw-el="${t}@`,`data-mw-el="${t}~${o}@`).replace(/(\s(?:id|for))="([^"]+)"/g,(s,r,i)=>`${r}="${i}-${o}"`).replace(/(\saria-(?:labelledby|describedby|controls|owns))="([^"]+)"/g,(s,r,i)=>`${r}="${i.split(/\s+/).map(l=>`${l}-${o}`).join(" ")}"`).replace(/(\shref)="#([^"]+)"/g,(s,r,i)=>`${r}="#${i}-${o}"`):e}function ad(e){if(typeof e=="string")throw new Error(`"${e}" needs its settings`);if(e.kind==="text"){if(!Os(e.text))throw new Error("Bad words for a text piece");return}if(!kn(e.label))throw new Error(`Bad label for a ${e.kind}`);if(e.kind==="fact"&&!(Number.isInteger(e.field)&&e.field>=1&&e.field<=Ap))throw new Error(`Bad field number ${String(e.field)}`);if(e.kind==="link"&&!Ts(e.href))throw new Error("Bad link address");let t=e.kind==="fact"?$p:Lp;if(e.style!==void 0&&!Object.hasOwn(t,e.style))throw new Error(`Bad style for a ${e.kind}`)}function dr(e,t,n){return typeof t=="string"?e:e.replace(/\{\{custom:(\w+)\}\}|<mw-cv k="(\w+)"><\/mw-cv>/g,(o,s,r)=>{let i=s??r;if(t.kind==="text"){if(i==="text")return Po(t.text).replace(/\r?\n/g,"<br>");throw new Error(`{{custom:${i}}} does not fit a text piece`)}if(i==="label")return Po(t.label);if(i==="style")return t.style?` mwb-s-${t.style}`:"";if(i==="href"&&t.kind==="link")return Po(t.href);if(i==="value"&&t.kind==="fact")return`<span class="mw-fv" data-mw-empty>${n(t.field)}</span>`;throw new Error(`{{custom:${i}}} does not fit a ${t.kind}`)})}var Tw=/\{\{slot:([\w-]+)\}\}/g;function Ka(e,t){let n=e.slots??{};for(let s of Object.keys(t.slots??{}))if(!(s in n))throw new Error(`${e.id} has no slot "${s}"`);let o={};for(let[s,r]of Object.entries(n)){let i=t.slots?.[s]??Vn(Gf(r));if(i.pieces.length>Bt)throw new Error(`${e.id} slot "${s}" holds more than ${Bt} pieces`);let l=new Set;for(let a of i.pieces){let c=lr(a.entry);if($e(a.id)){if(l.has(a.id))throw new Error(`${e.id} slot "${s}" holds "${a.id}" twice`);l.add(a.id);continue}if(!(c in en))throw new Error(`Unknown piece "${c}"`);if(!a.block&&!r.blocks[c])throw new Error(`${e.id} slot "${s}" cannot hold "${c}"`);if(a.block&&!/^[\w-]+$/.test(a.block))throw new Error(`Bad block id ${a.block}`);if(id(c)){ad(a.entry);continue}if(typeof a.entry!="string")throw new Error(`"${c}" takes no settings`);if(l.has(a.id))throw new Error(`${e.id} slot "${s}" holds "${a.id}" twice`);l.add(a.id)}if(i.grid){for(let a of i.pieces)if(!a.cell)throw new Error(`${e.id} slot "${s}": "${a.id}" has no cell`)}o[s]=i}return o}function Ow(e,t,n){let o=e.slots?.[t];if(!o)throw new Error(`${e.id} uses {{slot:${t}}} but part.json has no such slot`);if(o.template!==n)throw new Error(`${e.id} slot "${t}" sits in ${n}, not ${o.template}`);return o}function ld(e,t){let n=e.card;if(!n)return;let o=Object.fromEntries(Object.entries(n.zones).filter(([s])=>Fn(n.template,s)===t));if(Object.keys(o).length)return{template:t,openers:t===n.template?n.openers:{},zones:o,...t===n.template&&n.keep?{keep:n.keep}:{},...t===n.template&&n.rest?{rest:n.rest}:{},...t===n.template&&n.panels?{panels:n.panels}:{}}}function ng(e,t){let n=Object.keys(e.zones)[0],o=Object.fromEntries(Object.entries(t??{}).filter(([s])=>Co(s,n)));return Object.keys(o).length?o:void 0}function og(e,t,n,o,s,r=!1){let i=ld(n,t),l=i&&ng(i,o.zones);if(i&&l){let y=cd(e,{...n,card:i},l,r,(b,v)=>{let x=No(v,b),S=cr(s(x),x,b.id);return typeof b.entry!="string"?dr(S,b.entry,A=>`<!-- |field_${A}| -->`):(b.settings&&vi(`${n.id} card ${b.entry}`,nd(S),b.settings),od(S,b.settings))});if(!i.rest?.length)return y;e=y}let a=t==="wrapper"&&!!o.canvas;a&&(e=Rw(e,n,o.canvas,s,r));let c=Ka(n,o),p=r&&!a&&t==="wrapper"&&zi(n.section,n.id)&&Object.keys(n.slots??{}).length>0,d=y=>p&&!/^box-/.test(y)&&!n.slots?.[y]?.page&&!n.slots?.[y]?.list,u=`${n.section}/main`,h="";if(p){let{chains:y,openers:b,open:v}=mi(e,n.id,[],n.openers,n.canvasRoot);h=v;for(let[x,S]of b)e.includes(S.open)&&(e=e.replace(S.open,S.open.replace(/^<[a-zA-Z][\w-]*/,A=>`${A} data-mw-piece="${u}/${x}" data-mw-kind="${x}"`)));for(let x of Object.keys(n.slots??{})){let S=Gl.includes(x)?y.get(x)?.at(-1):void 0;S&&e.includes(S.open)&&(e=e.replace(S.open,S.open.replace(/^<[a-zA-Z][\w-]*/,A=>`${A} data-mw-piece="${u}/${x}" data-mw-kind="${x}"`)))}}let f=e,m=new Set;for(;/\{\{slot:/.test(f);)if(f=f.replace(Tw,(y,b)=>{if(m.has(b)&&t!=="wrapper")throw new Error(`${n.id} slot "${b}" shows twice`);return m.add(b),w(b)}),m.size>Object.keys(n.slots??{}).length+1)throw new Error(`${n.id}: slots inside slots go too deep`);if(!p)return f;let g=y=>y.replace(/^<([a-zA-Z][\w-]*)/,b=>`${b} data-mw-canvas="${u}" data-mw-canvas-pre`);return h&&f.includes(h)?f.replace(h,g(h)):f.replace(/<([a-zA-Z][\w-]*)/,y=>g(y));function w(y){let b=Ow(n,y,t);return Yf(b,c[y],v=>{if($e(v.id))return wi(v.id.slice(3));let x=No(b,v),S=cr(s(x),x,v.id);return typeof v.entry!="string"?dr(S,v.entry,A=>`<!-- |field_${A}| -->`):(v.settings&&vi(`${n.id} slot "${y}" ${v.entry}`,nd(S),v.settings),od(S,v.settings))},r&&!d(y)?`${n.section}/${y}`:void 0,d(y)?u:void 0)}}function Rw(e,t,n,o,s){let r=t.slots??{},i=[];for(let[u,h]of Object.entries(r))for(let f of Object.values(h.blocks)){let m=o(f),g=/\{\{slot:([\w-]+)\}\}/.exec(m);g&&i.push({slot:u,holds:g[1],html:m})}let l=mi(e,t.id,i,t.openers,t.canvasRoot),a=u=>Object.keys(r).find(h=>r[h].default.includes(u))??Object.keys(r).find(h=>!!r[h].blocks[u]),c=new Set,p=u=>{if(c.has(u.id))throw new Error(`${t.id} canvas holds "${u.id}" twice`);return c.add(u.id),d(u)},d=u=>{let h=lr(u.entry),f=l.openers.get(u.id);if(f&&h===u.id)return{html:f.html,chain:f.chain};if(h===u.id&&r[u.id]&&l.chains.get(u.id)?.length){let v=l.chains.get(u.id),x=v[v.length-1];return{html:`${x.open}${x.close||`</${x.tag}>`}`,chain:v.slice(0,-1)}}if($e(u.id))return{html:wi(u.id.slice(3)),chain:[]};if(!(h in en))throw new Error(`Unknown piece "${h}"`);let m=u.block?Object.keys(r)[0]:a(h),g=m?r[m]:void 0;if(!m||!g||!u.block&&!g.blocks[h])throw new Error(`${t.id} has no place for "${h}"`);if(u.block&&!/^[\w-]+$/.test(u.block))throw new Error(`Bad block id ${u.block}`);let y=No(g,u),b=cr(o(y),y,u.id).replace(/\s*\{\{slot:([\w-]+)\}\}\s*/g,(v,x)=>r[x]?.list?v:"");if(id(h))ad(u.entry),b=dr(b,u.entry,v=>`<!-- |field_${v}| -->`);else{if(typeof u.entry!="string")throw new Error(`"${h}" takes no settings`);u.settings&&vi(`${t.id} canvas ${u.entry}`,nd(b),u.settings),b=od(b,u.settings)}return{html:Fc(b,h),chain:l.chains.get(m)??[]}};return t.phoneMenu&&(l.after=_w(l.after,t,n,u=>d(u).html)),kf(l,n,p,s?`${t.section}/main`:void 0)}function cd(e,t,n,o,s){let r=t.card,i=Object.fromEntries(Object.entries(t.slots??{}).filter(([,f])=>f.template===r.template)),l=Object.fromEntries((r.keep??[]).map(f=>[`keep:${f}`,{class:f,after:!0}])),a=Object.fromEntries((r.rest??[]).map(f=>[`rest:${f}`,{class:f,tail:!0}])),c=mi(e,t.id,[],{...r.openers,...l,...a}),p=f=>Object.keys(i).find(m=>i[m].default.includes(f))??Object.keys(i).find(m=>!!i[m].blocks[f]),d=new Set,u=f=>{if(d.has(f.id))throw new Error(`${t.id} card holds "${f.id}" twice`);d.add(f.id);let m=lr(f.entry),g=c.openers.get(f.id);if(g&&m===f.id)return{html:g.html,chain:g.chain};if(ke(f)&&m===f.id&&i[f.id]&&c.chains.get(f.id)?.length){let b=c.chains.get(f.id),v=b[b.length-1];return{html:`${v.open}${v.close||`</${v.tag}>`}`,chain:b.slice(0,-1)}}if($e(f.id))return{html:wi(f.id.slice(3)),chain:[]};if(!(m in en))throw new Error(`Unknown piece "${m}"`);let w=f.block?Object.keys(i)[0]:p(m),y=w?i[w]:void 0;if(!w||!y||!f.block&&!y.blocks[m])throw new Error(`${t.id} has no place for "${m}"`);if(f.block&&!/^[\w-]+$/.test(f.block))throw new Error(`Bad block id ${f.block}`);if(id(m))ad(f.entry);else if(typeof f.entry!="string")throw new Error(`"${m}" takes no settings`);return{html:s(f,y,w),chain:c.chains.get(w)??[]}};for(let[f]of Object.entries(r.openers))if(f==="post"&&!Object.values(n).some(m=>m?.pieces.some(g=>g.id==="post"&&!g.hidden)))throw new Error(`${t.id}: the post text must stay on the card`);let h=Object.fromEntries(Object.entries(r.zones).flatMap(([f,m])=>{let g=rr(c.kids,m);return g?[[f,g]]:[]}));return Cf(c,n,u,o?t.section:void 0,h)}function _w(e,t,n,o){let s=t.phoneMenu,r=fo(e,`${t.id} phone menu`),i=u=>{for(let h of u){if(h.t!=="el")continue;if((/\sclass=(["'])([\s\S]*?)\1/.exec(h.open)?.[2]??"").split(/\s+/).includes(s.list))return h;let f=i(h.kids);if(f)return f}return null},l=i(r);if(!l)throw new Error(`${t.id}: no phone menu .${s.list}`);let a=new Map(n.pieces.map(u=>[u.id,u])),c=[];for(let u of In(n)){let h=a.get(u);if(h.phone?.hide||ke(h)||$e(h.id))continue;let f=o(h).trim();!/^<a\b/.test(f)&&!/data-mw-switcher/.test(f)||c.push(h.who==="member"?`<div class="m-<!-- |g_id| -->">${f}</div>`:h.who==="guest"?`<div class="g-<!-- |g_id| -->" style="display: none;">${f}</div>`:f)}let p=0,d=[];for(let u of l.kids)u.t==="el"&&p>=s.keep||(u.t==="el"&&p++,d.push(u));return d.push({t:"raw",raw:`<div class="${s.section}">
${c.join(`
`)}
</div>
`}),l.kids=d,l.open=l.open.replace(/^<([a-zA-Z][\w-]*)/,u=>`${u} data-mw-phonemenu`),Nt(r)}function Xa(e,t,n,o=!1,s=()=>{},r=!1){if(!e.includes("<mw-slotset"))return e;!r&&t.card?.root&&(e=Iw(e,t,d=>Xa(d,t,n,o,s,!0)));let i=Ka(t,n),l=t.card,a=l&&ld(t,l.template),c=a&&ng(a,n.zones);if(a&&c){let d=Object.entries(t.slots??{}).filter(([,u])=>u.template===a.template).map(([u])=>u);if(d.some(u=>e.includes(`<mw-slotset n="${u}">`))){let u=new Map,h=[],f=e.replace(/<mw-slotset n="([\w-]+)">([\s\S]*?)<\/mw-slotset>/g,(y,b,v)=>d.includes(b)?(u.set(b,v),`{{slot:${b}}}`):(h.push(y),`<mw-hold i="${h.length-1}"></mw-hold>`)),m=cd(f,{...t,card:a},c,o,(y,b,v)=>{let x=u.get(v)??"",S=new Map;for(let Ce of x.matchAll(/<mw-b k="([\w:-]+)">([\s\S]*?)<\/mw-b>/g))S.set(Ce[1],Ce[2]);let A=/<mw-fieldvals>([\s\S]*?)<\/mw-fieldvals>/.exec(x)?.[1],L=A?JSON.parse(A):{},U=y,X=No(b,U),ce=cr(S.get(rd(U))??(y.block?s(y.block):void 0)??"",X,y.id);return typeof y.entry!="string"?dr(ce,y.entry,Ce=>L[Ce]??""):(y.settings&&vi(`${t.id} card ${y.entry}`,[...ce.matchAll(/<mw-f k="(\w+)">/g)].map(Ce=>({role:Ce[1],label:""})),y.settings),sd(ce,y.settings))}),g=l&&{...l,zones:Object.fromEntries(Object.entries(l.zones).filter(([y])=>!(y in a.zones)))},w=m.replace(/\{\{slot:([\w-]+)\}\}/g,(y,b)=>u.has(b)?`<mw-slotset n="${b}">${u.get(b)}</mw-slotset>`:y);return Xa(w.replace(/<mw-hold i="(\d+)"><\/mw-hold>/g,(y,b)=>h[Number(b)]),{...t,card:g&&Object.keys(g.zones).length?g:void 0},n,o,s)}}let p=new Map;return l&&(e=Pw(e,t,n,o,s,p)),o&&a&&!c&&zs(t.id)&&(e=zw(e,{...t,card:a},p)),e.replace(/<mw-slotset n="([\w-]+)">([\s\S]*?)<\/mw-slotset>/g,(d,u,h)=>{let f=new Map;for(let b of h.matchAll(/<mw-b k="([\w:-]+)">([\s\S]*?)<\/mw-b>/g))f.set(b[1],b[2]);let m=/<mw-fieldvals>([\s\S]*?)<\/mw-fieldvals>/.exec(h)?.[1],g=m?JSON.parse(m):{},w=i[u];if(!w)throw new Error(`${t.id} has no slot "${u}"`);let y=t.slots[u];return Yf(y,w,b=>{if($e(b.id))return wi(b.id.slice(3));let v=No(y,b),x=cr(f.get(rd(b))??(b.block?s(b.block):void 0)??"",v,b.id);return typeof b.entry!="string"?dr(x,b.entry,S=>g[S]??""):(b.settings&&vi(`${t.id} slot "${u}" ${b.entry}`,[...x.matchAll(/<mw-f k="(\w+)">/g)].map(S=>({role:S[1],label:""})),b.settings),sd(x,b.settings))},o&&!p.has(u)?`${t.section}/${u}`:void 0,p.has(u)?`${t.section}/${p.get(u)}`:void 0)})}function Pw(e,t,n,o,s,r){let i=t.card;for(let[l,a]of Object.entries(i.zones)){let c=Fn(i.template,l);if(c===i.template)continue;let p=Object.entries(t.slots??{}).filter(([,g])=>g.template===c).map(([g])=>g),d=Math.min(...p.map(g=>e.indexOf(`<mw-slotset n="${g}">`)).filter(g=>g>=0));if(!Number.isFinite(d))continue;let u=[...e.slice(0,d).matchAll(/<([a-zA-Z][\w-]*)\b[^>]*\sclass=(["'])([^"']*)\2[^>]*>/g)].filter(g=>g[3].split(/\s+/).includes(a)),h=u[u.length-1];if(!h||h[0].includes("data-mw-canvas")||h[0].includes("data-mw-card"))continue;let f=n.zones?.[l],m=ld(t,c);if(f&&m){let g=new Map,w=[],y=e.replace(/<mw-slotset n="([\w-]+)">([\s\S]*?)<\/mw-slotset>/g,(S,A,L)=>p.includes(A)&&!g.has(A)?(g.set(A,L),`{{slot:${A}}}`):(w.push(S),`<mw-hold i="${w.length-1}"></mw-hold>`)),b=y.indexOf(h[0]),v=sg(y,b,h[1]),x=cd(y.slice(b,v),{...t,card:m},{[l]:f},o,(S,A,L)=>{let U=g.get(L)??"",X=new Map;for(let Y of U.matchAll(/<mw-b k="([\w:-]+)">([\s\S]*?)<\/mw-b>/g))X.set(Y[1],Y[2]);let ce=/<mw-fieldvals>([\s\S]*?)<\/mw-fieldvals>/.exec(U)?.[1],Ce=ce?JSON.parse(ce):{},be=S,M=No(A,be),B=cr(X.get(rd(be))??(S.block?s(S.block):void 0)??"",M,S.id);return typeof S.entry!="string"?dr(B,S.entry,Y=>Ce[Y]??""):sd(B,S.settings)});e=(y.slice(0,b)+x+y.slice(v)).replace(/<mw-hold i="(\d+)"><\/mw-hold>/g,(S,A)=>w[Number(A)])}else if(o&&zs(t.id)){for(let w of p)r.set(w,l);let g=h.index;e=e.slice(0,g)+h[0].replace(/^<[a-zA-Z][\w-]*/,w=>`${w} data-mw-canvas="${t.section}/${l}" data-mw-canvas-pre`)+e.slice(g+h[0].length)}}return e}function Iw(e,t,n){let o=t.card,s=Object.entries(t.slots??{}).filter(([,p])=>p.template===o.template).map(([p])=>p),r=[],i=e.replace(/<mw-slotset n="([\w-]+)">[\s\S]*?<\/mw-slotset>/g,(p,d)=>(r.push(p),`<mw-hold i="${r.length-1}"${s.includes(d)?" mine":""}></mw-hold>`)),l=p=>p.replace(/<mw-hold i="(\d+)"( mine)?><\/mw-hold>/g,(d,u)=>r[Number(u)]),a="",c=i;for(;;){let p=c.search(/<mw-hold i="\d+" mine>/);if(p<0)break;let d=[...c.slice(0,p).matchAll(/<([a-zA-Z][\w-]*)\b[^>]*\sclass=(["'])([^"']*)\2[^>]*>/g)].filter(m=>m[3].split(/\s+/).includes(o.root)),u=d[d.length-1];if(!u)break;let h=u.index,f=sg(c,h,u[1]);if(f<=p)break;a+=l(c.slice(0,h))+n(l(c.slice(h,f))),c=c.slice(f)}return a+l(c)}function sg(e,t,n){let o=new RegExp(`<(/?)${n}\\b[^>]*>`,"gi");o.lastIndex=t;let s=0;for(let r=o.exec(e);r;r=o.exec(e))if(s+=r[1]?-1:1,s===0)return r.index+r[0].length;throw new Error(`no close for <${n}>`)}function zw(e,t,n){let o=t.card,s=Object.entries(t.slots??{}).filter(([,m])=>m.template===o.template).map(([m])=>m);if(!s.some(m=>e.includes(`<mw-slotset n="${m}">`)))return e;let r=[],i=e.replace(/<mw-slotset n="([\w-]+)">[\s\S]*?<\/mw-slotset>/g,(m,g)=>(r.push(m),s.includes(g)?`{{slot:${g}}}<mw-hold i="${r.length-1}"></mw-hold>`:`<mw-hold i="${r.length-1}"></mw-hold>`)),l=mi(i,t.id,[],o.openers),a=new Map(Object.entries(o.zones).map(([m,g])=>[g,m])),c=m=>{for(let g=m.length-1;g>=0;g--)for(let w of(/\sclass=(["'])([\s\S]*?)\1/.exec(m[g].open)?.[2]??"").split(/\s+/))if(a.has(w))return a.get(w)},p=new Map,d=(m,g)=>p.set(m,[...p.get(m)??[],g]),u={t:"el",open:l.open};for(let m of s){let g=c([u,...l.chains.get(m)??[]]);g&&n.set(m,g)}for(let[m,g]of l.openers){let w=fo(g.html,t.id)[0],y=c([u,...g.chain,...w&&w.t==="el"?[w]:[]])??o.openers[m]?.zone;y&&d(g.open,`data-mw-piece="${t.section}/${y}/${m}" data-mw-kind="${m}"`)}let h=fo(i,t.id);for(let[m,g]of Object.entries(o.zones)){let w=rr(h,g);if(w){d(w.open,`data-mw-canvas="${t.section}/${m}" data-mw-canvas-pre`);for(let[y,b]of Object.entries(o.panels??{})){let v=rr(w.kids,b);v&&d(v.open,`data-mw-piece="${t.section}/${m}/${y}" data-mw-kind="${y}"`)}}}let f=i;for(let[m,g]of p)f=f.replace(m,m.replace(/^<[a-zA-Z][\w-]*/,w=>`${w} ${g.join(" ")}`));return f.replace(/\{\{slot:[\w-]+\}\}/g,"").replace(/<mw-hold i="(\d+)"><\/mw-hold>/g,(m,g)=>r[Number(g)])}function rg(e,t,n,o){if(!e.slots)return t;let s=Ka(e,n),r=new Set;for(let[l,a]of Object.entries(s))for(let c of a.pieces)$e(c.id)||r.add(No(e.slots[l],c));for(let l of[n.canvas,...Object.values(n.zones??{})])for(let a of l?.pieces??[])a.block&&!a.hidden&&/^[\w-]+$/.test(a.block)&&r.add(a.block);let i=[...r].sort().map(o).filter(l=>l.trim());return i.length?[t,...i].join(`
`):t}function ig(e,t,n){let o={...e.fields};if(!e.slots)return o;let s=Ka(e,t);for(let[r,i]of Object.entries(s))for(let l of i.pieces){if($e(l.id))continue;let a=l.entry,c=typeof a=="string"?l.settings:void 0;for(let[p,d]of Object.entries(n(No(e.slots[r],l))??{}))c?.hide?.includes(p)||(o[p]=c?.labels?.[p]?{...d,label:c.labels[p]}:d);typeof a!="string"&&a.kind==="fact"&&(o[`field_${a.field}`]={label:`${a.label} (field ${a.field})`,kind:"text"})}return o}function ag(e){return Object.values(e.covers??{}).some(t=>t?.fill==="field")}var lg=e=>e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;");function cg(e){let t=Go[e];return t.size==="large"?`<div class='button-large${e==="closed"?" closed":""}'>${t.label}</div>`:`<span class='button-small'>${t.label}</span>`}function Nw(e,t){let n=Go[e],o=lg(t?.words?.trim()||n.label),s=t?.emoji?.trim(),r=t&&s&&Ri(s)?t.show:"words";if(r==="words"&&o===n.label)return cg(e);let i=n.size==="large"?"div":"span",l=[n.size==="large"?"button-large":"button-small",e==="closed"?"closed":"","mw-btn",r==="emoji"?"mw-btn-emoji":""].filter(Boolean).join(" "),a=r==="words"?"":`<span class='mw-btn-icon' aria-hidden='true'>${lg(s)}</span>`,c=r==="emoji"?`<span class='mw-btn-sr'>${o}</span>`:r==="both"?` <span class='mw-btn-words'>${o}</span>`:o;return`<${i} class='${l}' data-mw-btn='${e}'>${a}${c}</${i}>`}function dg(e,t){if(!t)return e;for(let n of Oi){let o=Nw(n,t[n]),s=cg(n);o!==s&&(e=Fw(e,s,o))}return e}function Fw(e,t,n){return e.split(t).join(n).split(t.replace(/'/g,'"')).join(n)}var Bw=/ ?data-mw-el="([^"]*)"(?=\s*\/?>)/g;function pg(e,t){return t==="all"?e:e.replace(Bw,(n,o)=>t.has(o)?n:"")}function ug(e,t,n,o={}){let s={};for(let y of tt){let b=e.parts[y].part,v=t.parts[b];if(!v)throw new Error(`Preview data for ${b} is not loaded`);if(v.manifest.section!==y)throw new Error(`${b} is a ${v.manifest.section} part, not ${y}`);s[y]=v}let r=e.layout?.page,i=op(r);i&&(s.header={...s.header,manifest:Za(s.header.manifest,r)});let l=Object.fromEntries(tt.map(y=>{let b=s[y];return[y,{manifest:b.manifest,css:rg(b.manifest,b.css,Bs(e,y),v=>b.blocks[v]?.css??t.blocks?.[v]?.css??"")}]})),a=jf(e,l,{...t.base,wrapper:""}),c=y=>s[y].pages[n],p={...t.page.cores,"core-CSS":`<style>
${a.css}
</style>`};if(o.markPieces){let y=b=>`<mw-mark data-k="${b}" style="display:block;height:0;margin:0"></mw-mark>`;p["core-BOARD_HEADER"]=`${y("ad")}${p["core-BOARD_HEADER"]??""}${y("adend")}`,p["core-COPYRIGHT"]!==void 0&&(p["core-COPYRIGHT"]=`${y("cr")}${p["core-COPYRIGHT"]}${y("crend")}`)}let d=Wf(e.layout),u={};for(let y of["header","navigation"]){let b=tt.find(A=>s[A].manifest.slot===y),v=b?c(b)?.wrapper:void 0,x=v!==void 0&&b==="header"?v+i:v;if(!b||!x)continue;let S=s[b];u[y]=og(x,"wrapper",S.manifest,Bs(e,b),A=>t.page.blocks?.[A]??S.blocks[A]?.html??t.blocks?.[A]?.html??"",o.markPieces).replaceAll("<!-- |g_id| -->","2")}let h=td(u,d),f=y=>h[y]!==void 0?Io(h[y],e,p):"",m=tt.map(y=>{let b=c(y)?.crumbs;return b?Io(b,e,p):""}).join(""),g=t.page.board.replace(/<mw-region s="(\w+)" i="(\d+)"><\/mw-region>/g,(y,b,v)=>{let x=c(b),S=x?.regions[Number(v)];if(S===void 0)throw new Error(`${s[b].manifest.id} has no region ${v} on the ${n} page`);let A=b,L=Xa(S,s[A].manifest,Bs(e,A),o.markPieces,U=>t.blocks?.[U]?.html);return Io(td({r:L},d).r,e,x.values)}),w=Io(t.page.shell,e,{...a.raw,...p,"core-BOARD":g,...Hf(e,s.navigation.manifest,{header:f("header"),navigation:f("navigation"),crumbs:m},o.markPieces),"license-comment":""});return w=pg(w,o.inspect?"all":cf(e)),e.tokens.menuIcons||(w=Ym(w)),w=dg(w,e.tokens.buttons),o.theme&&(w=w.replace("<html",`<html data-theme="${o.theme}"${o.extra?` data-mw-theme="x${o.extra}"`:""}`)),{html:w,issues:a.issues}}var hg="A-Za-z0-9_-",dd=/(\sclass\s*=\s*)(["'])([^"']*)\2/gi,qa=/(<style\b[^>]*>)([\s\S]*?)(<\/style>)/gi;function mg(e,t){return e.replace(/\/\*[\s\S]*?\*\/|url\([^)]*\)|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\.(-?[A-Za-z_][A-Za-z0-9_-]*)/g,(n,o)=>o?`.${t(o)}`:n)}function fg(e,t=Math.random){let n=new Set;for(let u of e.matchAll(dd))for(let h of u[3].split(/\s+/))h&&n.add(h);let o=new Set,s=[];for(let u of e.matchAll(qa)){mg(u[2],h=>(o.add(h),h));for(let h of u[2].matchAll(/\[class\s*[*^$|~]?=\s*["']?([^"'\]]+)["']?\s*\]/g))s.push(h[1])}let r=e.replace(qa,"").replace(dd," "),i=u=>new RegExp(`(^|[^${hg}])${u.replace(/[-]/g,"\\-")}($|[^${hg}])`).test(r),l={},a=new Map,c=new Set([...n,...o]);for(let u of n){if(!o.has(u)||/^\d/.test(u)||s.some(f=>u.includes(f))||i(u))continue;let h;do h="x"+Math.floor(t()*36**5).toString(36).padStart(5,"0");while(c.has(h));c.add(h),a.set(u,h),l[h]=u}let p=u=>a.get(u)??u;return{html:e.replace(dd,(u,h,f,m)=>`${h}${f}${m.split(/(\s+)/).map(p).join("")}${f}`).replace(qa,(u,h,f,m)=>h+mg(f,p)+m),map:l}}function gg(e){return e.replace(qa,(t,n,o,s)=>{let r=o.replace(/\/\*[\s\S]*?\*\/|url\([^)]*\)|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'/g,i=>i.startsWith("/*")?"":i);return n+r.replace(/\n\s*\n+/g,`
`).trim()+s})}var Dw={wrapper:"details for the whole page",cat_head:"category details",subf_head:"subforum details",forum_row:"forum details",redirect_row:"redirect forum details",topic_list_head:"topic list details",topic_row:"topic details",post_row:"post details",mini_profile:"the poster's details",profile:"profile details",memberlist_head:"member list details",memberlist_row:"member details",board_stats:"board stats"},Hw=["wrapper","profile","memberlist_row","mini_profile","post_row"],wn="Can't go here.";function Ya(e){return{fits:[...e.fits],...e.fields.length?{fields:!0}:{},...e.macros.some(t=>t.startsWith("<%"))?{frame:!0}:{}}}function pd(e,t){if(e.fields&&!Hw.includes(t))return`${wn} Profile fields only show in posts, profiles, the member list and the page frame.`;if(e.frame)return`${wn} This piece only works in the page frame.`;let n=e.fits.find(s=>s!==t)??e.fits[0],o=n?Dw[n]:void 0;return o?`${wn} This piece shows ${o}.`:`${wn} This spot does not take this piece.`}function pr(e,t,n){if(!e)return;e.hide&&!e.hide.every(s=>/^\w+$/.test(s))&&n("Unknown fact"),e.labels&&!Object.entries(e.labels).every(([s,r])=>/^\w+$/.test(s)&&kn(r))&&n("A label needs 1 to 40 characters, with no < or >");let o={};if(e.hide?.length&&(o.hide=[...e.hide]),e.labels&&Object.keys(e.labels).length&&(o.labels={...e.labels}),e.stamp){t in Xo||n("Only an ornament stamp takes these settings");let s=e.stamp,r={};s.family!==void 0&&(xo.includes(s.family)?r.family=s.family:n("Unknown ornament style")),s.seed!==void 0&&(Number.isInteger(s.seed)&&s.seed>=0&&s.seed<=Pi?r.seed=s.seed:n("Unknown design")),s.ornate!==void 0&&(typeof s.ornate=="number"&&s.ornate>=0&&s.ornate<=1?r.ornate=Math.round(s.ornate*100)/100:n("Detail runs from 0 to 1")),s.turn!==void 0&&(Number.isInteger(s.turn)&&s.turn>=1&&s.turn<=3?r.turn=s.turn:n("Unknown turn")),t!=="orncorner"&&(r.turn??0)>1&&n("Only a corner turns to every corner"),(t==="orncenter"||t==="ornmark")&&delete r.turn,Object.keys(r).length&&(o.stamp=r)}if(e.shape){t.replace(/~\d+$/,"")!=="shapecustom"&&n("Only a drawn shape takes a shape");let s=nr(e.shape);s&&n(s),o.shape=structuredClone(e.shape)}return Object.keys(o).length?o:void 0}var yi=class extends Error{},de=e=>{throw new yi(e)},jw=(e,t)=>n=>{if(!n||!Ps(n.slot))return!1;let o=e.parts[n.section]?.part;return!!o&&(!!e.layout?.canvases?.[`${o}/${n.slot}`]||!!t.canvases?.[`${o}/${n.slot}`])},nt=e=>e==="navigation"?"menu bar":e==="header"?"header":e==="postRow"?"post":e==="index"?"forum row":e==="profile"?"profile":e==="topicList"?"topic row":e==="memberList"?"member row":e==="boardStats"?"board stats":"card",Vw=19,Ww=.25,Uw=4,Gw=e=>zp(st(e))/st(e);function pn(e,t,n=ht){let o=e.parts[t]?.card,s=n===ht?"wrapper":o?Fn(o,n):void 0,r=n===ht?[]:e.parts[t]?.restSlots??[];return Object.entries(e.parts[t]?.slots??{}).filter(([i,l])=>l.template===s&&!/^box-/.test(i)&&!l.page&&!l.list&&!r.includes(i))}function Qn(e,t,n){return ke(n)&&e.parts[t]?.slots[n.id]?"panel":e.parts[t]?.openers?.includes(n.id)&&(typeof n.entry=="string"?n.entry:n.entry.kind)===n.id?"menu":null}var Zw=(e,t,n=ht)=>n===ht?Object.entries(e.parts[t]?.slots??{}).filter(([o,s])=>s.template==="wrapper"&&!/^box-/.test(o)&&!s.page):pn(e,t,n);function fd(e,t,n,o,s=ht){let r=e.parts[t]?.part;if(!r)return de("There is no part here");let i=`${r}/${s}`,l=e.layout?.canvases?.[i];!l&&s!==ht&&Dn(e.layout?.canvases,r).some(c=>Co(c,s))&&de(`The ${nt(t)} has no ${Nn[s]?.toLowerCase()??"such zone"}`);let a=l??(s===ht?Kw(e,t,r,i,n,o):Xw(e,t,r,s,n,o));return{key:i,part:r,section:t,zone:s,canvas:structuredClone(a)}}var At=(e,t,n,o)=>fd(e,t.section,n,o,t.slot);function Xw(e,t,n,o,s,r){let i=Vt.filter(d=>s.canvases?.[`${n}/${d}`]&&Co(d,o));if(!i.length||!s.parts[n]?.card)return de(`This ${nt(t)} can't be placed freely yet`);if(!i.includes(o))return de(`The ${nt(t)} has no such zone`);let l=Object.fromEntries(i.map(d=>[d,structuredClone(s.canvases[`${n}/${d}`])])),a=l[o]?.pieces.some(ke);for(let d of a?[]:r?.cells??[]){let u=l[o],h=u.pieces.find(m=>m.id===d.id),f=Et({x:d.cell.c-1,y:d.cell.r-1,w:d.cell.w,h:d.cell.h},st(u));h&&(h.frame={...f,...Bn(h)?{h:h.frame.h}:{}})}let c=d=>i.find(u=>l[u].pieces.some(h=>h.id===d)),p=Object.fromEntries(i.map(d=>[d,[]]));for(let[d,u]of pn(s,n,o)){let h=an(e,t,u,d).pieces,f=h.map(m=>c(m.id)).find(Boolean)??u.default.map(c).find(Boolean)??i[0];for(let m of h){if($e(m.id)||i.some(b=>p[b].some(v=>v.id===m.id)))continue;let g=c(m.id)??f,w=l[g].pieces.find(b=>b.id===m.id),y=Math.max(0,...l[g].pieces.map(b=>Ht(b.frame)),...p[g].map(b=>Ht(b.frame)));p[g].push({id:m.id,entry:structuredClone(m.entry),frame:w?{...w.frame}:Et({x:0,y,w:12,h:4},st(l[g])),...w?.ratio?{ratio:w.ratio}:{},...m.block?{block:m.block}:{},...m.settings?{settings:structuredClone(m.settings)}:{},...m.hidden?{hidden:!0}:{},...m.phone?{phone:{...m.phone}}:{},...m.layer?{layer:m.layer}:{}})}}for(let d of i)for(let u of l[d].pieces)Qn(s,n,u)&&!p[d].some(h=>h.id===u.id)&&p[d].push(structuredClone(u));for(let d of i)for(let u of l[d].pieces)u.id.includes("~")&&!i.some(h=>p[h].some(f=>f.id===u.id))&&p[d].push(structuredClone(u));for(let[d]of pn(s,n,o))delete e.layout?.boxes[Wt(n,d)];e.layout??={boxes:{}},e.layout.canvases??={};for(let d of i)d!==o&&(e.layout.canvases[`${n}/${d}`]={pieces:p[d],...l[d].cols?{cols:l[d].cols}:{}});return{pieces:p[o],...l[o].cols?{cols:l[o].cols}:{}}}function Kw(e,t,n,o,s,r){let i=s.canvases?.[o];if(!i)return de(`This ${nt(t)} can't be placed freely yet`);let l=structuredClone(i);for(let d of r?.cells??[]){let u=l.pieces.find(f=>f.id===d.id),h=Et({x:d.cell.c-1,y:d.cell.r-1,w:d.cell.w,h:d.cell.h},st(l));u?u.frame=h:l.pieces.push({id:d.id,entry:d.id,frame:h})}let a=new Map(l.pieces.map(d=>[d.id,d])),c=[],p=Math.max(0,...l.pieces.map(d=>Ht(d.frame)));for(let[d,u]of pn(s,n))for(let h of an(e,t,u,d).pieces){if($e(h.id)||c.some(g=>g.id===h.id))continue;let f=a.get(h.id),m=f?{...f.frame}:{x:0,y:p,w:12,h:4};f||(p+=4),c.push({id:h.id,entry:structuredClone(h.entry),frame:m,...f?.ratio?{ratio:f.ratio}:{},...h.block?{block:h.block}:{},...h.settings?{settings:structuredClone(h.settings)}:{},...h.hidden?{hidden:!0}:{},...h.phone?{phone:{...h.phone}}:{},...h.layer?{layer:h.layer}:{},...u.who?{who:u.who}:f?.who?{who:f.who}:{}})}for(let d of l.pieces)Qn(s,n,d)&&!c.some(u=>u.id===d.id)&&c.push(structuredClone(d));for(let[d]of pn(s,n))delete e.layout?.boxes[Wt(n,d)];return{pieces:c,...l.cols?{cols:l.cols}:{}}}function bg(e,t,n){let o=e.layout?.canvases?.[t];o&&(o.pieces=o.pieces.filter(s=>s.id!==n))}function ct(e,t){e.layout??={boxes:{}},e.layout.canvases??={},e.layout.canvases[t.key]=t.canvas}function Ft(e,t){return e.canvas.pieces.find(n=>n.id===t)??de("That piece is gone")}function qw(e,t,n,o=ht){if(Qn(e,t,n))return null;let s=Zw(e,t,o).map(([,r])=>Fr(e,r,n));return s.includes(null)?null:s[0]??"does not take it"}var hd=(e,t,n)=>e.ratio?Math.max(1,Math.round(t*Gw(n)/e.ratio/ko)):void 0;function wg(e,t,n,o){let s=Ft(e,t),r=ke(s)?So(e.canvas,t):[],i=s.frame;s.frame=Et({...i,x:n,y:o},st(e.canvas)),r.length||(s.frame=Yl(e.canvas,s.id,s.frame,Bn(s)).frame);let l=s.frame.x-i.x,a=s.frame.y-i.y;for(let p of r){let d=Ft(e,p);d.frame=Et({...d.frame,x:d.frame.x+l,y:d.frame.y+a},st(e.canvas))}let c=e.canvas.pieces.filter(p=>p!==s&&!p.hidden&&!r.includes(p.id)&&ke(p)===ke(s)&&ro(p,s)&&Qa(p.frame,s.frame)).map(jt);c.length&&Math.max(...c)>=jt(s)&&(s.layer=zr(s,Math.max(...c)+1),(s.layer===0||ke(s)&&s.layer===-1)&&delete s.layer)}var md=e=>new Set(e.canvas.pieces.map(t=>t.id));function Ja(e,t){let n=md(e);if(Ge(t)){if(!n.has(t))return t;for(let o=2;o<=Vw;o++)if(!n.has(`${t}~${o}`))return`${t}~${o}`;return de(`The ${nt(e.section)} has this piece as many times as it can`)}for(let o=1;o<=_s;o++)if(!n.has(`c${o}`))return`c${o}`;return de(`The ${nt(e.section)} holds as many pieces as it can`)}function ud(e,t,n,o){o.kind!=="cell"&&de(`Drop it on the ${nt(e.section)} where it shows`);let s=qw(t,e.part,n,e.zone);s&&de(`The ${nt(e.section)} ${s}`),e.canvas.pieces.length>=_s&&de(`The ${nt(e.section)} holds as many pieces as it can`),Bn(n)&&(e.zone==="top"||e.zone==="bottom")&&!t.parts[e.part]?.growBars?.includes(e.zone)&&de(`The ${Nn[e.zone].toLowerCase()} is for short pieces. Put this in a column.`);let r=o.cell;n.frame=Et({x:r.c-1,y:r.r-1,w:r.w,h:hd(n,r.w,e.canvas)??r.h},st(e.canvas)),n.frame=Yl(e.canvas,n.id,n.frame,Bn(n)).frame,n.layer=zr(n,Math.max(-1,...e.canvas.pieces.filter(i=>!i.hidden&&!ke(i)&&ro(i,n)&&Qa(i.frame,n.frame)).map(jt))+1),(n.layer===0||ke(n)&&n.layer===-1)&&delete n.layer,e.canvas.pieces.push(n)}var Qa=(e,t)=>e.x<t.x+t.w&&t.x<e.x+e.w&&e.y<t.y+t.h&&t.y<e.y+e.h;function Yw(e,t){for(let[n,o]of Object.entries(e.parts))if(o)for(let s of[ht,...Vt]){let r=`${o.part}/${s}`,i=e.layout?.canvases?.[r]?.pieces.find(l=>l.id===`el:${t}`);if(i)return{section:n,key:r,piece:i}}return null}function Jw(e,t,n,o,s=ht){let r=pn(t,o,s),i=t.elements?.[n.replace(/~\d{1,2}@/,"@")];if(r.some(([c])=>i?.inner?.includes(`${o}/${c}`)))return"That spot is inside it";let l=r.map(([c,p])=>Dr(e,t,n,o,c,p));if(l.includes(null))return null;let a=l[0]??"";return a.startsWith("stays in")?"It stays with the rest of its template":a.startsWith("is read by a script")?"The skin's script looks for it where it is":"This part stays where it is"}function Qw(e,t){let n=Hr(e,t);if(!n||!e.layout)return;let o=e.layout.boxes[n.key];o.pieces=o.pieces.filter(s=>s.id!==`el:${t}`),n.key.startsWith("el:")&&!o.pieces.length&&delete e.layout.boxes[n.key]}function yg(e,t,n,o,s){let r=jw(e,n),i="piece"in t?t.piece:void 0,l="target"in t?t.target:void 0;if(t.t==="dropEl"||t.t==="hideEl"||t.t==="showEl"){let a=Yw(e,t.el);if(t.t==="dropEl"&&r(t.target.slot)){t.target.kind!=="cell"&&de(`Drop it on the ${nt(t.target.slot.section)} where it shows`);let c=t.target,p=At(e,c.slot,n,c.fine);if(a&&a.key===p.key)return wg(p,`el:${t.el}`,c.cell.c-1,c.cell.r-1),ct(e,p),!0;n.elements||de("This library cannot move elements");let d=Jw(e,n,t.el,p.part,p.zone);d&&de(d),p.canvas.pieces.length>=_s&&de(`The ${nt(p.section)} holds as many pieces as it can`),a&&bg(e,a.key,`el:${t.el}`),Qw(e,t.el);let u={id:`el:${t.el}`,entry:Qo,frame:Et({x:c.cell.c-1,y:c.cell.r-1,w:c.cell.w,h:c.cell.h},st(p.canvas))};return u.layer=zr(u,Math.max(-1,...p.canvas.pieces.filter(h=>!h.hidden&&!ke(h)&&Qa(h.frame,u.frame)).map(jt))+1),u.layer===0&&delete u.layer,p.canvas.pieces.push(u),ct(e,p),!0}return a?t.t==="dropEl"?(bg(e,a.key,`el:${t.el}`),!1):((t.t==="hideEl"?a.piece.hidden:!a.piece.hidden)&&de(t.t==="hideEl"?"It is hidden already":"It shows already"),t.t==="hideEl"?a.piece.hidden=!0:delete a.piece.hidden,!0):!1}if(!r(i)&&!r(l?.slot)&&!(t.t==="reset"&&r(t.slot))&&t.t!=="fit"&&t.t!=="zone")return!1;switch(t.t){case"drop":{if(r(i)&&r(l.slot)){l.kind!=="cell"&&de(`Drop it on the ${nt(l.slot.section)} where it shows`);let p=l;if(i.section!==l.slot.section||i.slot!==l.slot.slot){let u=At(e,i,n),h=Ft(u,i.id),f=i.section===l.slot.section&&Co(i.slot,l.slot.slot);Qn(n,u.part,h)&&!f&&de(`This ${Qn(n,u.part,h)} belongs to the ${nt(u.section)}`);let m=At(e,l.slot,n,p.fine),g=md(m).has(h.id)?Ja(m,h.entry):h.id,w=typeof h.entry=="string"?h.entry:h.entry.kind,y=pn(n,m.part,m.zone).some(([,L])=>L.blocks[w]),b=pn(n,u.part,u.zone).find(([,L])=>L.blocks[w])?.[1],v=h.block??(y?void 0:b?.blocks[w]),x=pn(n,m.part,m.zone)[0]?.[1].template,S=b?.template;v&&x&&S&&x!==S&&!$e(h.id)&&!Wi(n.scope??{},v,x,[S])&&de(wn);let A={...structuredClone(h),id:g,...v?{block:v}:{}};return delete A.layer,delete A.phone,u.canvas.pieces=u.canvas.pieces.filter(L=>L!==h),ud(m,n,A,l),ct(e,u),ct(e,m),!0}let d=At(e,i,n,p.fine);return wg(d,i.id,p.cell.c-1,p.cell.r-1),ct(e,d),!0}if(r(l.slot)){let p=s(t.piece);p||de("That piece is gone");let d=At(e,l.slot,n,l.kind==="cell"?l.fine:void 0),u=typeof p.entry=="string"?p.entry:p.entry.kind,h=n.parts[e.parts[t.piece.section]?.part??""]?.slots[t.piece.slot],f=pn(n,d.part,d.zone).some(([,w])=>w.blocks[u]),m=p.block??(f?void 0:h?.blocks[u]),g={id:Ja(d,p.entry),entry:structuredClone(p.entry),frame:{x:0,y:0,w:1,h:1},...m?{block:m}:{},...p.settings?{settings:structuredClone(p.settings)}:{},...h?.who?{who:h.who}:{}};return ud(d,n,g,l),ct(e,d),o({t:"remove",piece:t.piece}),!0}let a=At(e,i,n),c=Ft(a,i.id);return $e(c.id)?(a.canvas.pieces=a.canvas.pieces.filter(p=>p!==c),ct(e,a),o({t:"dropEl",el:c.id.slice(3),target:l}),!0):(Qn(n,a.part,c)&&de(`This ${Qn(n,a.part,c)} belongs to the ${nt(a.section)}`),a.canvas.pieces=a.canvas.pieces.filter(p=>p!==c),ct(e,a),o({t:"add",entry:c.entry,...c.block?{block:c.block}:{},target:l}),!0)}case"add":{let a=At(e,t.target.slot,n,t.target.kind==="cell"?t.target.fine:void 0),c=structuredClone(t.entry),p=typeof c=="string"?c:c.kind,d=Jo[p],u=n.scope?.[t.block??""]?.who,h=t.settings?pr(t.settings,p,de):void 0;return ud(a,n,{id:Ja(a,c),entry:c,frame:{x:0,y:0,w:1,h:1},...t.block?{block:t.block}:{},...h?{settings:h}:{},...d?{ratio:d.ratio}:{},...u?{who:u}:{}},t.target),ct(e,a),!0}case"resize":{let a=At(e,t.piece,n,t.fine),c=Ft(a,t.piece.id),p=t.c??c.frame.x+1,d=t.r??c.frame.y+1,u=Et({x:p-1,y:d-1,w:t.w,h:t.h},st(a.canvas)),h=hd(c,u.w,a.canvas);if(h&&(u=Et({...u,h},st(a.canvas))),ke(c)){let f=So(a.canvas,c.id).map(m=>Ft(a,m).frame);if(f.length&&!f.every(m=>Zl(m,u))){let m=Math.min(u.x,...f.map(b=>b.x)),g=Math.min(u.y,...f.map(b=>b.y)),w=Math.max(u.x+u.w,...f.map(b=>b.x+b.w)),y=Math.max(u.y+u.h,...f.map(b=>b.y+b.h));u=Et({x:m,y:g,w:w-m,h:y-g},st(a.canvas))}}return c.frame=u,ct(e,a),!0}case"fit":{let a=e.parts[t.section]?.part;if(!a)return!0;for(let c of[ht,...Vt]){if(!e.layout?.canvases?.[`${a}/${c}`])continue;let p=fd(e,t.section,n,void 0,c),d=p.canvas.pieces;for(let{id:u,h}of t.sizes){let f=d.find(g=>g.id===u);if(!f||Bn(f)||!Number.isInteger(h)||h<=f.frame.h)continue;let m=f.frame;d=d.map(g=>g===f?{...g,frame:Et({...m,h},st(p.canvas))}:g),d=Xl(d,u,m)}p.canvas.pieces=d.map(u=>({...u,frame:Et(u.frame,st(p.canvas))})),ct(e,p)}return!0}case"who":{let a=At(e,t.piece,n),c=Ft(a,t.piece.id);return ke(c)&&de("A panel shows to everyone"),(c.who??null)===t.who&&de("It shows to them already"),t.who?c.who=t.who:delete c.who,ct(e,a),!0}case"ratio":{let a=At(e,t.piece,n),c=Ft(a,t.piece.id);ke(c)&&de("A panel takes its shape from its frame");let p=c.frame;t.ratio===null?delete c.ratio:t.ratio>=Ww&&t.ratio<=Uw?c.ratio=t.ratio:de("That shape is too narrow or too wide");let d=hd(c,p.w,a.canvas);return d&&(c.frame=Et({...p,h:d},st(a.canvas)),a.canvas.pieces=Xl(a.canvas.pieces,c.id,p).map(u=>({...u,frame:Et(u.frame,st(a.canvas))}))),ct(e,a),!0}case"remove":{let a=At(e,t.piece,n),c=Ft(a,t.piece.id);return c.id==="post"&&a.zone!==ht&&de("Jcink needs the post text on every post, so it stays"),$e(c.id)||Qn(n,a.part,c)==="menu"?c.hidden=!0:a.canvas.pieces=a.canvas.pieces.filter(p=>p!==c),ke(c)||(a.canvas.pieces=lu(a.canvas.pieces,c)),ct(e,a),!0}case"hide":case"show":{let a=At(e,t.piece,n),c=Ft(a,t.piece.id);return t.t==="hide"?c.hidden=!0:delete c.hidden,ct(e,a),!0}case"layer":{let a=At(e,t.piece,n),c=Ft(a,t.piece.id),p=a.canvas.pieces.filter(g=>g!==c&&!g.hidden&&ke(g)===ke(c)).map(jt),d=jt(c),u=a.canvas.pieces.filter(g=>g!==c&&!g.hidden&&ke(g)===ke(c)&&ro(g,c)&&Qa(g.frame,c.frame)).map(jt),h=u.filter(g=>g>=d),f=u.filter(g=>g<=d);t.to==="forward"&&!h.length&&de("Nothing it overlaps is in front of it"),t.to==="backward"&&!f.length&&de("Nothing it overlaps is behind it");let m=t.to==="front"?Math.max(d,...p)+1:t.to==="back"?Math.min(d,...p)-1:t.to==="forward"?Math.min(...h)+1:Math.max(...f)-1;return c.layer=zr(c,Math.max(-mn,Math.min(mn,m))),ct(e,a),!0}case"copy":{let a=At(e,t.piece,n),c=Ft(a,t.piece.id);Qn(n,a.part,c)&&de(`This ${Qn(n,a.part,c)} belongs to the ${nt(a.section)}, so it can't be copied`);let p=Ja(a,c.entry);return a.canvas.pieces.push({...structuredClone(c),id:p,frame:Et({...c.frame,x:c.frame.x+2,y:c.frame.y+2},st(a.canvas))}),ct(e,a),!0}case"settings":{let a=At(e,t.piece,n),c=Ft(a,t.piece.id);Ge(c.entry)||de("Edit this piece's words instead");let p=pr(t.settings,typeof c.entry=="string"?c.entry:c.entry.kind,de);return p?c.settings=p:delete c.settings,ct(e,a),!0}case"phoneHide":{let a=At(e,t.piece,n),c=Ft(a,t.piece.id);return t.hide?c.phone={...c.phone,hide:!0}:c.phone&&(delete c.phone.hide,Object.keys(c.phone).length||delete c.phone),ct(e,a),!0}case"phoneOrder":{let a=At(e,t.piece,n),c=Ft(a,t.piece.id);c.phone?.hide&&de("It does not show on phones");let p=new Map(a.canvas.pieces.map(w=>[w.id,w])),d=In(a.canvas).filter(w=>!p.get(w).phone?.hide),u=d.indexOf(c.id),h=t.dir==="up"?u-1:u+1;(h<0||h>=d.length)&&de(t.dir==="up"?"It is first on phones already":"It is last on phones already"),[d[u],d[h]]=[d[h],d[u]];let f={...a.canvas,pieces:a.canvas.pieces.map(w=>({...w,...w.phone?{phone:{...w.phone.hide?{hide:!0}:{}}}:{}}))},g=In(f).filter(w=>!p.get(w).phone?.hide).every((w,y)=>d[y]===w);for(let w of a.canvas.pieces){let y=d.indexOf(w.id),b={...w.phone?.hide?{hide:!0}:{},...!g&&y>=0?{order:y}:{}};b.hide||b.order!==void 0?w.phone=b:delete w.phone}return ct(e,a),!0}case"split":{let a=At(e,t.piece,n),c=Ft(a,t.piece.id),p=typeof c.entry=="string"?Zo[c.entry]:void 0;p||de("This piece does not split");let d=new Set(pn(n,a.part,a.zone).flatMap(([,g])=>g.kinds)),u=md(a),h=p.filter(g=>d.has(g)&&!u.has(g));h.length||de("Nothing to split into here"),c.frame.w<h.length&&de(`Make it at least ${h.length} columns wide first`);let f=Math.floor(c.frame.w/h.length),m=h.map((g,w)=>({id:g,entry:g,frame:{...c.frame,x:c.frame.x+w*f,w:w===h.length-1?c.frame.w-w*f:f},...c.layer?{layer:c.layer}:{},...c.phone?.hide?{phone:{hide:!0}}:{}}));return a.canvas.pieces.splice(a.canvas.pieces.indexOf(c),1,...m),ct(e,a),!0}case"zone":return ev(e,t.section,t.op,n),!0;case"reset":{let a=e.parts[t.slot.section]?.part;if(a)for(let c of[ht,...Vt])delete e.layout?.canvases?.[`${a}/${c}`];return e.layout?.canvases&&!Object.keys(e.layout.canvases).length&&delete e.layout.canvases,!0}default:return de("It places its pieces freely already")}}var vg=5;function ev(e,t,n,o){let s=e.parts[t]?.part;if(!s||!o.parts[s]?.card)return de(`This ${nt(t)} has no zones`);if(!Dn(e.layout?.canvases,s).some(p=>p!=="mini")){let p=Vt.find(d=>d!=="mini"&&o.canvases?.[`${s}/${d}`]);if(!p)return de(`This ${nt(t)} can't be placed freely yet`);ct(e,fd(e,t,o,void 0,p))}let r=e.layout.canvases,i=p=>`${s}/${p}`,l=rn.filter(p=>r[i(p)]),a=Ui(r,s),c=(p,d)=>p.forEach((u,h)=>r[i(u)]=hu(r[i(u)],d[h]));switch(n.op){case"addColumn":{if(l.length>=rn.length)return de(`A ${nt(t)} has at most ${rn.length} columns`);let p=a.indexOf(Math.max(...a)),d=Math.floor(a[p]/2);if(d<zn)return de("No column is wide enough to share");let u=rn.filter(w=>!r[i(w)]),h=l[l.length-1],f=u.find(w=>!h||w>h)??u[0];r[i(f)]={pieces:[],height:vg};let m=rn.filter(w=>r[i(w)]),g=m.map(w=>w===f?d:w===l[p]?a[p]-d:a[l.indexOf(w)]);c(m,g);return}case"removeColumn":{let p=l.indexOf(n.zone);if(p<0)return de("That column is gone");if(l.length===1)return de(`A ${nt(t)} needs at least one column`);let d=l[p>0?p-1:1],u=r[i(l[p])],h=r[i(d)];if(u.pieces.some(w=>h.pieces.some(y=>y.id===w.id)))return de("The column beside it holds the same piece");let f=Math.max(0,...h.pieces.map(w=>Ht(w.frame))),m=Math.min(...u.pieces.map(w=>w.frame.y),1/0);h.pieces=[...h.pieces,...u.pieces.map(w=>({...w,frame:{...w.frame,y:w.frame.y-(Number.isFinite(m)?m:0)+f}}))],delete r[i(l[p])];let g=l.filter((w,y)=>y!==p);c(g,g.map(w=>a[l.indexOf(w)]+(w===d?a[p]:0)));return}case"width":{let p=l.indexOf(n.zone);if(p<0)return de("That column is gone");if(l.length===1)return de(`One column fills the ${nt(t)}`);let d=Math.round(n.cols)-a[p],u=p<l.length-1?ql(a,p,d):ql(a,p-1,-d);if(u.every((h,f)=>h===a[f]))return de(`Each column is at least ${zn} of ${Is} wide`);c(l,u);return}case"bar":{let p=i(n.bar);if(n.show){if(r[p])return de("It shows already");r[p]={pieces:[],height:vg};return}let d=r[p];if(!d)return de("It is hidden already");if(d.pieces.some(u=>!u.hidden))return de(`Move its pieces out first: only an empty ${Nn[n.bar].toLowerCase()} can be hidden`);delete r[p];return}}}var tl=class extends Error{},ge=e=>{throw new tl(e)};function pt(e){let t=e.entry;return typeof t=="string"?en[t]??Ni[t]??t:t.kind==="link"?`Link "${t.label}"`:t.kind==="fact"?`Fact "${t.label}"`:"Your words"}function yd(e,t,n){let o=structuredClone(e),s=[],r=new Set;try{el(o,t,bn(o,n),s,r)}catch(l){if(l instanceof tl||l instanceof yi||wu(l))return{ok:!1,reason:l.message};throw l}let i=ea(o,n,r);return i.length?{ok:!1,reason:i[0]}:{ok:!0,spec:o,notes:s}}function xg(e,t,n){let o=/^slot:([^/]+)\/([\w-]+)$/.exec(n);if(!o)return null;let s=t.parts[o[1]]?.section;return s&&e.parts[s]?.part===o[1]?{section:s,slot:o[2]}:null}function gd(e,t,n){let o=n(e.layout?.boxes[t]?.pieces??[]);Nr(e,t,o.length?{pieces:o}:null)}function xt(e,t,n,o){let s=e.parts[t.section],r=s&&n.parts[s.part]?.slots[t.slot];if(!s||!r)return ge(`There is no spot "${t.slot}" here`);let i=jn(t.section,r.template);return o.add(i),{spec:e,ref:t,pick:s,def:r,a:structuredClone(an(e,t.section,r,t.slot)),component:i,lib:n}}function kt(e){let t=e.a;if(t.grid){let n=t.pieces.filter(o=>!o.hidden).sort((o,s)=>Eo(o.cell,s.cell));t.pieces=[...n,...t.pieces.filter(o=>o.hidden)]}for(let n of t.pieces)n.layer===0&&delete n.layer;Nr(e.spec,Wt(e.pick.part,e.ref.slot),JSON.stringify(t)===JSON.stringify(Vn(e.def))?null:t)}function wd(e){e.a.grid||(e.a.lined&&ge("This spot keeps its pieces in a line. Turn on Place freely first."),e.a=Br(e.a,e.def))}function Eg(e,t){let n=e.a.grid;if(!(!t||!n||n.fine)){Number.isInteger(t.rows)&&t.rows>=1&&t.rows<=Xe||ge("That place is outside the grid");for(let o of e.a.pieces){let s=t.cells.find(l=>l.id===o.id)?.cell;if(!o.cell||!s)continue;let r=Math.round(s.r),i=Math.round(s.h);r>=1&&i>=1&&r+i-1<=Xe||ge("That place is outside the grid"),o.cell={...o.cell,r,h:i}}e.a.grid={...n,rows:t.rows,fine:!0}}}var $g=e=>e.reduce((t,n)=>n.cell&&!n.hidden?Math.max(t,n.cell.r+n.cell.h-1):t,0),vd=(e,t)=>e.section===t.section&&e.slot===t.slot;function Tn(e,t){let n=e.a.pieces.findIndex(s=>s.id===t);if(n<0)return ge("That piece is not in this spot");let o=e.a.pieces[n];return{list:o.hidden?"held":"pieces",i:n,piece:o}}function kg(e){return e.filter(n=>!n.hidden&&!n.phone?.hide).map((n,o)=>({p:n,k:n.phone?.order??o,i:o})).sort((n,o)=>n.k-o.k||n.i-o.i).map(n=>n.p)}function Sg(e,t){let n=t.every((o,s)=>o===e.filter(r=>!r.hidden&&!r.phone?.hide)[s]);for(let o=0;o<e.length;o++){let s=e[o],r=t.indexOf(s),i={...s.phone?.hide?{hide:!0}:{},...!n&&r>=0?{order:r}:{}},l={...s};i.hide||i.order!==void 0?l.phone=i:delete l.phone,e[o]=l;let a=t.indexOf(s);a>=0&&(t[a]=l)}}function Cg(e,t){let n=Tn(e,t);e.a.pieces.splice(n.i,1);let{cell:o,hidden:s,layer:r,phone:i,...l}=n.piece;return i?.hide?{...l,phone:{hide:!0}}:l}function bd(e,t,n){e.a.pieces.some(l=>l.id===t.id)&&ge(`${pt(t)} is already in this spot`);let o=$e(t.id)?tv(e,t.id.slice(3)):nv(e.lib,e.def,t);if(o&&ge(o),n.kind==="insert"){e.a.grid&&ge("This spot places pieces freely. Drop it on the cells.");let l=e.a.pieces.filter(p=>!p.hidden),a=Math.max(0,Math.min(l.length,Math.round(n.index))),c=a<l.length?e.a.pieces.indexOf(l[a]):e.a.pieces.length;e.a.pieces.splice(c,0,t);return}wd(e),Eg(e,n.fine);let s=Hi(n.cell,e.a.grid.cols),r=n.cell;if(!s||s.c!==r.c||s.w!==r.w||s.r!==r.r||s.h!==r.h||s.r+s.h-1>Xe)return ge("That place is outside the grid");let i=Ag(e.a.pieces,s);e.a.pieces.push({...t,cell:s,...i?{layer:i}:{}})}function tv(e,t){let n=Dr(e.spec,e.lib,t,e.pick.part,e.ref.slot,e.def);return n?n.startsWith("cannot go in")?pd({fits:e.lib.elements?.[t.replace(/~\d{1,2}@/,"@")]?.fits??[]},e.def.template):n.startsWith("stays in")?`${wn} It stays with the rest of its template.`:n==="cannot move inside itself"?`${wn} That spot is inside it.`:n.startsWith("is read by a script")?`${wn} The skin's script looks for it where it is.`:`${wn} This part stays where it is.`:null}function nv(e,t,n){if(!Fr(e,t,n))return null;let o=gn(t,n),s=o?e.scope?.[o]:void 0;return s?pd(Ya(s),t.template):`${wn} This spot does not take ${pt(n)}.`}function Lg(e,t){return(Ut(e.spec,e.lib).get(e.component)??[]).flatMap(o=>o.arrangement.pieces.filter(s=>!(t&&vd(o,t.slot)&&s.id===t.id)))}function ov(e,t,n,o,s){let r=dt(e.entry),i=gn(t.def,e),{block:l,...a}=e,c=n.def.blocks[r]?a:{...a,...i?{block:i}:{}};gn(n.def,c)!==i&&c.settings&&(delete c.settings,s.push(`${pt(c)} takes this spot's look, so its settings start fresh`));let p=Lg(n,{slot:o,id:o.id});if(p.some(d=>d.id===c.id)){let d=Ge(c.entry)?Ji(p,r):Yi(p);if(!d)return ge(`This part of the skin has ${pt(c)} as many times as it can`);c.id=d}return c}function sv(e,t){let n=e.grid.cols,o=e.pieces.filter(r=>!r.hidden&&r.cell).map(r=>r.cell),s={...t,c:t.c+t.w};return s.c+s.w-1<=n&&!o.some(r=>qo(r,s))?s:{...t,r:Math.min(Xe-t.h+1,$g(e.pieces)+1)}}function Ag(e,t){let n=e.filter(o=>!o.hidden&&o.cell&&qo(o.cell,t));return n.length?Math.min(mn,Math.max(...n.map(o=>o.layer??0))+1):0}function rv(e,t,n,o,s){let r=Math.floor(t/e),i=1;return Array.from({length:e},(l,a)=>{let c=a===e-1?t-i+1:r,p={c:i,w:c,r:n,h:1};return o&&(p.x=o),s&&(p.y=s),i+=c,p})}function el(e,t,n,o,s){if(!yg(e,t,n,i=>el(e,i,n,o,s),i=>{let l=e.parts[i.section],a=l&&n.parts[l.part]?.slots[i.slot];return a?an(e,i.section,a,i.slot).pieces.find(c=>c.id===i.id)??null:null}))switch(t.t){case"ratio":return ge("Pick its shape in Style. Only pieces on a canvas keep a shape of their own");case"who":return ge("Only pieces on a canvas pick who sees them");case"region":case"size":case"sideWidth":case"addBox":case"removeBox":return bu(e,t,n,o);case"drop":{let i=xt(e,t.piece,n,s),l=vd(t.piece,t.target.slot),a=l?i:xt(e,t.target.slot,n,s),c=Cg(i,t.piece.id),p=l||$e(c.id)?c:ov(c,i,a,t.piece,o);bd(a,p,t.target),kt(i),l||kt(a);return}case"add":{let i=xt(e,t.target.slot,n,s),l=structuredClone(t.entry);Ge(l)||(l.kind==="link"?kn(l.label)&&Ts(l.href):l.kind==="fact"?kn(l.label)&&Number.isInteger(l.field)&&l.field>0:Os(l.text))||ge("That piece needs its words checked");let a=Ut(e,n).get(i.component)??[],c=dt(l),{kept:p,drawn:d}=Jl(e,a),u=[...Ds(p),...d.map(w=>({id:w,entry:w}))],h=Ge(l)?Ji(u,c):Yi(u);if(!h)return ge(`This part of the skin has ${pt({entry:l})} as many times as it can`);let f=i.def.blocks[c]?void 0:t.block??a.map(w=>w.def.blocks[c]).find(w=>w),m=f?{block:f}:{},g=t.settings?pr(t.settings,c,ge):void 0;bd(i,{id:h,entry:l,...m,...g?{settings:g}:{}},t.target),kt(i);return}case"copy":{let i=xt(e,t.piece,n,s),l=Tn(i,t.piece.id);l.list!=="pieces"&&ge("Show it first");let a=gn(i.def,l.piece);a&&n.scope?.[a]?.copyable===!1&&ge(`${pt(l.piece)} holds a spot of its own, so it can't be copied`);let c=Lg(i),p=Ge(l.piece.entry)?Ji(c,dt(l.piece.entry)):Yi(c);if(!p)return ge(`This part of the skin has ${pt(l.piece)} as many times as it can`);let{cell:d,layer:u,hidden:h,...f}=structuredClone(l.piece),m={...f,id:p};if(i.a.grid&&d){let g=sv(i.a,d),w=Ag(i.a.pieces,g);i.a.pieces.push({...m,cell:g,...w?{layer:w}:{}})}else i.a.pieces.splice(l.i+1,0,m);o.push(`${pt(m)} copied`),kt(i);return}case"resize":{let i=xt(e,t.piece,n,s);wd(i),Eg(i,t.fine);let l=Tn(i,t.piece.id);l.list!=="pieces"&&ge("Show it first");let a=l.piece.cell,c={...a,c:Math.round(t.c??a.c),r:Math.round(t.r??a.r),w:Math.round(t.w),h:Math.round(t.h)};(c.c<1||c.r<1)&&ge("It does not fit there"),(c.w<1||c.h<1||c.c+c.w-1>i.a.grid.cols||c.r+c.h-1>Xe)&&ge("It does not fit there"),l.piece.cell=c,kt(i);return}case"align":{let i=xt(e,t.piece,n,s);wd(i);let l=Tn(i,t.piece.id);l.list!=="pieces"&&ge("Show it first");let a={...l.piece.cell};for(let c of["x","y"]){if(!(c in t))continue;let p=t[c];p===void 0?delete a[c]:Sn.includes(p)?a[c]=p:ge("Unknown line-up")}l.piece.cell=a,kt(i);return}case"remove":{let i=xt(e,t.piece,n,s);if($e(t.piece.id)){let l=Tn(i,t.piece.id);i.a.pieces[l.i]={...l.piece,hidden:!0}}else Cg(i,t.piece.id);kt(i);return}case"dropEl":{if(!n.elements)return ge("This library cannot move elements");let i=Hr(e,t.el),l=i&&xg(e,n,i.key);if(l)return el(e,{t:"drop",piece:{...l,id:`el:${t.el}`},target:t.target},n,o,s);i&&gd(e,i.key,c=>c.filter(p=>p.id!==`el:${t.el}`));let a=xt(e,t.target.slot,n,s);bd(a,{id:`el:${t.el}`,entry:Qo},t.target),kt(a);return}case"hideEl":case"showEl":{let i=Hr(e,t.el),l=i&&xg(e,n,i.key);if(l)return el(e,{t:t.t==="hideEl"?"hide":"show",piece:{...l,id:`el:${t.el}`}},n,o,s);let a=`el:${t.el}`;if(t.t==="showEl"){if(!i)return ge("It shows already");gd(e,i.key,p=>p.filter(d=>d.id!==a));return}if(i)return ge("It is hidden already");if(!n.elements?.[t.el.replace(/~\d{1,2}@/,"@")]?.movable)return ge("This part stays where it is");let c=t.el.replace(/\.\d+$/,"");if(c===t.el)return ge("Hide the whole piece instead");gd(e,`el:${c}`,p=>[...p,{id:a,entry:Qo,hidden:!0}]);return}case"hide":case"show":{let i=xt(e,t.piece,n,s),l=Tn(i,t.piece.id);if(l.list==="held"==(t.t==="hide"))return ge(t.t==="hide"?"It is hidden already":"It shows already");let a={...l.piece};t.t==="hide"?a.hidden=!0:(delete a.hidden,i.a.grid&&(!a.cell||a.cell.c+a.cell.w-1>i.a.grid.cols)&&(a.cell={c:1,w:i.a.grid.cols,r:Math.min(Xe,$g(i.a.pieces)+1),h:1})),i.a.pieces[l.i]=a,kt(i);return}case"layer":{let i=xt(e,t.piece,n,s);if(!i.a.grid)return ge("Only pieces placed freely stack");let l=Tn(i,t.piece.id);l.list!=="pieces"&&ge("Show it first");let a=l.piece.layer??0,c=i.a.pieces.filter(u=>u!==l.piece&&!u.hidden).map(u=>u.layer??0),p={front:Math.max(a,...c.map(u=>u+1)),back:Math.min(a,...c.map(u=>u-1)),forward:a+1,backward:a-1}[t.to],d=Math.max(-mn,Math.min(mn,p));if(d===a)return ge(t.to==="front"||t.to==="forward"?"It is on top already":"It is at the back already");l.piece.layer=d,kt(i);return}case"phoneHide":{let i=xt(e,t.piece,n,s),l=Tn(i,t.piece.id);if(l.list==="held")return ge("It is hidden everywhere already");if(!!l.piece.phone?.hide===t.hide)return ge(t.hide?"It is hidden on phones already":"It shows on phones already");let a={...l.piece};t.hide?a.phone={hide:!0}:delete a.phone,i.a.pieces[l.i]=a,Sg(i.a.pieces,kg(i.a.pieces)),kt(i);return}case"phoneOrder":{let i=xt(e,t.piece,n,s),l=Tn(i,t.piece.id);if(l.list==="held"||l.piece.phone?.hide)return ge("It does not show on phones");let a=kg(i.a.pieces),c=a.indexOf(l.piece),p=t.dir==="up"?c-1:c+1;if(p<0||p>=a.length)return ge(t.dir==="up"?"It is first on phones already":"It is last on phones already");[a[c],a[p]]=[a[p],a[c]],Sg(i.a.pieces,a),kt(i);return}case"freeUp":{let i=xt(e,t.slot,n,s);if(i.a.grid)return ge("This spot already places pieces freely");let{lined:l,...a}=i.a;i.a=Br(a,i.def),kt(i);return}case"lineUp":{let i=xt(e,t.slot,n,s);if(!i.a.grid&&i.a.lined)return ge("This spot already keeps its pieces in a line");let l=({cell:c,layer:p,...d})=>d,a=i.a.pieces.filter(c=>!c.hidden);i.a.grid&&a.sort((c,p)=>Eo(c.cell,p.cell)),i.a={pieces:[...a.map(l),...i.a.pieces.filter(c=>c.hidden).map(l)],lined:!0},kt(i);return}case"finer":{let i=xt(e,t.slot,n,s);if(!i.a.grid)return ge("Turn on Place freely first");if(i.a.grid.cols*2>oo)return ge("The grid is as fine as it goes");i.a.grid={...i.a.grid,cols:i.a.grid.cols*2};for(let l of i.a.pieces)l.cell&&(l.cell={...l.cell,c:l.cell.c*2-1,w:l.cell.w*2});kt(i);return}case"split":{let i=xt(e,t.piece,n,s),l=Tn(i,t.piece.id);l.list!=="pieces"&&ge("Show it first");let a=dt(l.piece.entry),c=Zo[a];if(!c)return ge(`${pt(l.piece)} does not split`);let p=Ut(e,n).get(i.component)??[],d=new Set(Ds(p).map(h=>h.id)),u=c.filter(h=>i.def.kinds.includes(h)&&!d.has(h));if(u.length||ge("Nothing to split into here"),i.a.grid){let h=l.piece.cell;h.w<u.length&&ge(`Make it at least ${u.length} columns wide first`);let f=rv(u.length,h.w,h.r,"start").map(m=>({...m,c:m.c+h.c-1,h:h.h}));i.a.pieces.splice(l.i,1,...u.map((m,g)=>({id:m,entry:m,cell:f[g]})))}else i.a.pieces.splice(l.i,1,...u.map(h=>({id:h,entry:h})));kt(i);return}case"settings":{let i=xt(e,t.piece,n,s),l=Tn(i,t.piece.id);Ge(l.piece.entry)||ge("Edit this piece's words instead");let a=pr(t.settings,dt(l.piece.entry),ge);a?l.piece.settings=a:delete l.piece.settings,kt(i);return}case"box":{let i=xt(e,t.slot,n,s);if(!i.a.grid)return ge("Turn on Place freely first");let l={...i.a.grid},a=t.box,c=(p,d,u)=>p===void 0||Number.isInteger(p)&&p>=d&&p<=u;if((!c(a.cols,1,oo)||!c(a.rows,1,Xe)||!c(a.gapX,0,Rs)||!c(a.gapY,0,Rs)||!c(a.rowMin,0,Fi))&&ge("That setting is out of range"),a.rows!==void 0&&(l.rows=a.rows),"rows"in a&&a.rows===void 0&&delete l.rows,a.gapX!==void 0&&(l.gapX=a.gapX),a.gapY!==void 0&&(l.gapY=a.gapY),a.rowMin!==void 0&&(l.rowMin=a.rowMin),a.cols!==void 0&&a.cols!==l.cols){let p=l.cols,d=a.cols,u=h=>{let f=Math.min(d,Math.floor((h.c-1)*d/p)+1),m=Math.max(1,Math.min(d-f+1,Math.round(h.w*d/p)));return{...h,c:f,w:m}};l.cols=d;for(let h of i.a.pieces)h.cell&&(h.cell=u(h.cell))}i.a.grid=l,kt(i);return}case"reset":{let i=xt(e,t.slot,n,s),l=(Ut(e,n).get(i.component)??[]).filter(h=>!vd(h,t.slot)),a=new Map;for(let h of Ut(e,n).get(i.component)??[])for(let f of h.def.default)a.set(f,(a.get(f)??0)+1);let c=new Map;for(let h of Ds(l))Ge(h.entry)&&c.set(h.id,(c.get(h.id)??0)+1);let p=Vn(i.def),d=h=>(c.get(h.id)??0)<Math.max(1,a.get(h.id)??0),u=p.pieces.filter(h=>!d(h));for(let h of u)o.push(`${pt(h)} stays where you put it`);i.a={...p,pieces:p.pieces.filter(d)},kt(i);return}}}var Ie=(e,t={},...n)=>{let o=document.createElement(e);for(let[s,r]of Object.entries(t))o.setAttribute(s,r);return o.append(...n),o},iv=e=>e.replace(/^mwb?-/,"").replace(/[-_]+/g," ").replace(/^./,t=>t.toUpperCase());function xi(e,t){let n=Qi(e,t);return n?.cls?iv(n.cls.split(/\s+/)[0]):n?.tag?`${n.tag} element`:"Element"}var go=(e,t)=>$e(t.id)?xi(e,t.id.slice(3)):pt(t);function xd(e,t,n,o){let s=Ie("div",{class:"tune-layers",role:"tree","aria-label":"Layers"});e.append(s);let r=()=>{s.replaceChildren();let i=Ut(n.spec(),o).get(t)??[],l=n.selected(),a=(d,u)=>{let h=n.dispatch(d);if(!h.ok){u.append(Ie("p",{class:"tune-note tune-slot-error",role:"alert"},h.reason));return}r()},c=new Set;for(let{section:d,slot:u,def:h,arrangement:f}of i){c.add(h.template);let m=Ie("li",{role:"treeitem","aria-expanded":"true",class:"tune-layers-box"},Ie("span",{class:"tune-layers-label"},h.label)),g=Ie("ul",{role:"group"});if(m.append(g),n.phone){let y=h.kinds.filter(b=>!xn.includes(b));if(y.length){let b=Ie("select",{class:"tune-layers-add","aria-label":`Add a piece to ${h.label}`},Ie("option",{value:""},"Add a piece\u2026"),...y.map(v=>Ie("option",{value:v},pt({entry:v}))));b.addEventListener("change",()=>{let v=b.value;if(!v)return;let x=Hn(f),S=f.grid?{kind:"cell",slot:{section:d,slot:u},cell:{c:1,w:f.grid.cols,r:Math.min(Xe,x.reduce((A,L)=>Math.max(A,L.cell?L.cell.r+L.cell.h-1:0),0)+1),h:1}}:{kind:"insert",slot:{section:d,slot:u},index:x.length};a({t:"add",entry:v,target:S},m)}),m.insertBefore(b,g)}}let w=Hn(f);f.grid&&w.sort((y,b)=>Eo(y.cell,b.cell));for(let y of w){let b={section:d,slot:u,id:y.id},v=`${d}/${u}/${y.id}`,x=Ie("li",{role:"treeitem",class:"tune-layers-row","data-piece":v});l===v&&x.setAttribute("aria-selected","true");let S=Ie("button",{type:"button",class:"tune-link"},go(o,y));S.addEventListener("click",()=>n.select(b));let A=Ie("button",{type:"button",class:"pv-btn tune-small","aria-label":`Hide ${go(o,y)}`},"Hide");if(A.addEventListener("click",()=>a($e(y.id)?{t:"hideEl",el:y.id.slice(3)}:{t:"hide",piece:b},x)),x.append(S,A),!$e(y.id)){let L=go(o,y),U=!!y.phone?.hide,X=Ie("button",{type:"button",class:"pv-btn tune-small","aria-pressed":String(U),"aria-label":`${U?"Show":"Hide"} ${L} on phones`},U?"Show on phones":"Hide on phones");if(X.addEventListener("click",()=>a({t:"phoneHide",piece:b,hide:!U},x)),x.append(X),!U){let ce=Ie("button",{type:"button",class:"pv-btn tune-small","aria-label":`Move ${L} up on phones`},"Phone \u2191");ce.addEventListener("click",()=>a({t:"phoneOrder",piece:b,dir:"up"},x));let Ce=Ie("button",{type:"button",class:"pv-btn tune-small","aria-label":`Move ${L} down on phones`},"Phone \u2193");Ce.addEventListener("click",()=>a({t:"phoneOrder",piece:b,dir:"down"},x)),x.append(ce,Ce)}if(n.phone&&(Ge(y.entry)||Cn.test(y.id))){let ce=Ie("button",{type:"button",class:"pv-btn tune-small","aria-label":`Copy ${L}`},"Copy");ce.addEventListener("click",()=>a({t:"copy",piece:b},x)),x.append(ce)}}if(f.grid&&!n.phone){let L=Ie("button",{type:"button",class:"pv-btn tune-small","aria-label":`Bring ${go(o,y)} forward`},"\u2191");L.addEventListener("click",()=>a({t:"layer",piece:b,to:"forward"},x));let U=Ie("button",{type:"button",class:"pv-btn tune-small","aria-label":`Send ${go(o,y)} back`},"\u2193");U.addEventListener("click",()=>a({t:"layer",piece:b,to:"backward"},x)),x.append(L,U)}if(Fs.test(y.id)||Cn.test(y.id)){let L=Ie("button",{type:"button",class:"pv-btn tune-small","aria-label":`Delete ${go(o,y)}`},"Delete");L.addEventListener("click",()=>a({t:"remove",piece:b},x)),x.append(L)}g.append(x)}for(let y of En(f)){let b={section:d,slot:u,id:y.id},v=Ie("li",{role:"treeitem",class:"tune-layers-row tune-layers-hidden","data-piece":`${d}/${u}/${y.id}`}),x=Ie("button",{type:"button",class:"pv-btn tune-small","aria-label":`Show ${go(o,y)}`},"Show");x.addEventListener("click",()=>a($e(y.id)?{t:"showEl",el:y.id.slice(3)}:{t:"show",piece:b},v)),v.append(Ie("span",{},`${go(o,y)} (hidden)`),x),g.append(v)}s.append(m)}let p=[];for(let[d,u]of Object.entries(n.spec().layout?.boxes??{}))if(d.startsWith("el:"))for(let h of En(u)){let f=Qi(o,h.id.slice(3));f&&f.fits.some(m=>c.has(m))&&p.push(h.id.slice(3))}if(p.length){let d=Ie("li",{role:"treeitem","aria-expanded":"true",class:"tune-layers-box"},Ie("span",{class:"tune-layers-label"},"Hidden parts")),u=Ie("ul",{role:"group"});for(let h of p){let f=Ie("li",{role:"treeitem",class:"tune-layers-row tune-layers-hidden","data-el":h}),m=Ie("button",{type:"button",class:"pv-btn tune-small","aria-label":`Show ${xi(o,h)}`},"Show");m.addEventListener("click",()=>a({t:"showEl",el:h},f)),f.append(Ie("span",{},`${xi(o,h)} (hidden)`),m),u.append(f)}d.append(u),s.append(d)}};return r(),e.append(Ie("p",{class:"tune-note"},"Phone \u2191 and Phone \u2193 change what phones show first. Screen readers keep the order the page has on a computer.")),{draw:r}}function Mg(e,t,n,o){let s=Ie("div",{class:"tune-layers",role:"tree","aria-label":"Layers"});e.append(s);let r=()=>{s.replaceChildren();let i=`${t.part}/${t.slot}`,l=n.spec().layout?.canvases?.[i]??o.canvases?.[i];if(!l)return;let a=Ie("ul",{role:"group"});s.append(a);let c=new Map(l.pieces.map(u=>[u.id,u])),p=[...In(l),...l.pieces.filter(u=>!u.hidden&&!In(l).includes(u.id)).map(u=>u.id)],d=n.selected();for(let u of p){let h=c.get(u);if($e(h.id))continue;let f={section:t.section,slot:t.slot,id:u},m=`${t.section}/${t.slot}/${u}`,g=go(o,h),w=Ie("li",{role:"treeitem",class:"tune-layers-row","data-piece":m});d===m&&w.setAttribute("aria-selected","true");let y=S=>{let A=n.dispatch(S);A.ok?r():w.append(Ie("p",{class:"tune-note tune-slot-error",role:"alert"},A.reason))},b=Ie("button",{type:"button",class:"tune-link"},g);b.addEventListener("click",()=>n.select(f));let v=!!h.phone?.hide,x=Ie("button",{type:"button",class:"pv-btn tune-small","aria-pressed":String(v),"aria-label":`${v?"Show":"Hide"} ${g} on phones`},v?"Show on phones":"Hide on phones");if(x.addEventListener("click",()=>y({t:"phoneHide",piece:f,hide:!v})),w.append(b,x),!v){let S=Ie("button",{type:"button",class:"pv-btn tune-small","aria-label":`Move ${g} up on phones`},"Phone \u2191");S.addEventListener("click",()=>y({t:"phoneOrder",piece:f,dir:"up"}));let A=Ie("button",{type:"button",class:"pv-btn tune-small","aria-label":`Move ${g} down on phones`},"Phone \u2193");A.addEventListener("click",()=>y({t:"phoneOrder",piece:f,dir:"down"})),w.append(S,A)}a.append(w)}};r()}var av="http://www.w3.org/2000/svg",kd=50,ze=(e,t={},...n)=>{let o=document.createElement(e);for(let[s,r]of Object.entries(t))o.setAttribute(s,r);return o.append(...n),o},ur=(e,t)=>{let n=document.createElementNS(av,e);for(let[o,s]of Object.entries(t))n.setAttribute(o,s);return n},bo=e=>Math.max(0,Math.min(Qe,Math.round(e))),nl=(e,t)=>bo(t?Math.round(e/kd)*kd:e),Tg=new Map;function lv(e,t){let n=e.points;if(n.length>=za)return{shape:e,index:-1};let o=0,s=1/0;for(let i=0;i<n.length;i++){let l=n[i],a=n[(i+1)%n.length],c=a.x-l.x,p=a.y-l.y,d=c||p?Math.max(0,Math.min(1,((t.x-l.x)*c+(t.y-l.y)*p)/(c*c+p*p))):0,u=Math.hypot(l.x+d*c-t.x,l.y+d*p-t.y);u<s&&([o,s]=[i,u])}let r=n.map(i=>({...i}));return delete r[o].c,r.splice(o+1,0,{x:bo(t.x),y:bo(t.y)}),{shape:{...e,points:r},index:o+1}}function Og(e,t){return e.points.length<=pi?e:{...e,points:e.points.filter((n,o)=>o!==t)}}function cv(e,t){let n=e.points[t];return n.x===Qe/2?-1:e.points.findIndex((o,s)=>s!==t&&Math.abs(o.x-(Qe-n.x))<=1&&Math.abs(o.y-n.y)<=1)}function Rg(e,t,n,o){let s=o?cv(e,t):-1,r=e.points.map(i=>({...i}));return r[t]={...r[t],x:bo(n.x),y:bo(n.y)},s>=0&&(r[s]={...r[s],x:bo(Qe-n.x),y:bo(n.y)}),{...e,points:r}}function dv(e,t){let n=e.points.map(s=>({...s})),o=n[t];if(o.c)delete o.c;else{let s=n[(t+1)%n.length],r=(o.x+s.x)/2,i=(o.y+s.y)/2,l=r-Qe/2,a=i-Qe/2,c=Math.hypot(l,a)||1;o.c={x:bo(r+l/c*150),y:bo(i+a/c*150)},delete o.r}return{...e,points:n}}function ol(e,t,n,o=!0,s=!0){let r=o===!0?Object.fromEntries(Object.entries(fn).filter(([x])=>x!=="transparent").map(([x,S])=>[x,S.label])):o||{},i=Object.keys(o===!0?fn:r),l=o===!0?"border":Object.keys(r).includes("line")?"line":Object.keys(r)[0]??"",a=Tg.get(e)??{picked:0,snap:!0,mirror:!1};Tg.set(e,a);let c=t??sr.square.shape;a.picked>=c.points.length&&(a.picked=0);let p=ze("div",{class:"tune-shape",role:"group","aria-label":"Shape"}),d=x=>{nr(x,i)||n(x,p)},u=ze("label",{class:"tune-row tune-shape-start"},ze("span",{class:"tune-slot-name"},"Start from")),h=ze("select",{});h.append(ze("option",{value:""},"Pick a starting shape"));for(let[x,S]of Object.entries(sr))h.append(ze("option",{value:x},S.label));h.addEventListener("change",()=>{let x=sr[h.value];if(x){a.picked=0;let S={...x.shape};c.line&&(S.line=c.line),c.rot&&(S.rot=c.rot),d(S)}}),u.append(h);let f=ur("svg",{class:"tune-shape-board",viewBox:`-40 -40 ${Qe+80} ${Qe+80}`,tabindex:"0",role:"application","aria-label":"Shape points. Arrow keys move the picked point, Delete removes it."}),m=x=>{let S=f.getBoundingClientRect();if(!S.width||!S.height)return{x:0,y:0};let A=Qe+80;return{x:(x.clientX-S.left)/S.width*A-40,y:(x.clientY-S.top)/S.height*A-40}},g=()=>{f.replaceChildren(ur("rect",{x:"0",y:"0",width:String(Qe),height:String(Qe),class:"tune-shape-frame"}),ur("path",{d:or({points:c.points}),class:"tune-shape-fill"})),c.rot&&f.append(ur("path",{d:or({points:c.points,rot:c.rot}),class:"tune-shape-turned"})),c.points.forEach((S,A)=>{let L=ur("circle",{cx:String(S.x),cy:String(S.y),r:A===a.picked?"34":"26",class:`tune-shape-point${A===a.picked?" is-picked":""}`,"data-i":String(A)});f.append(L)});let x=c.points[a.picked]?.c;x&&f.append(ur("rect",{x:String(x.x-24),y:String(x.y-24),width:"48",height:"48",class:"tune-shape-handle","data-handle":"1"}))},w=null;f.addEventListener("pointerdown",x=>{let S=x.target;if(S.getAttribute("data-handle"))w={i:a.picked,handle:!0};else if(S.hasAttribute("data-i"))a.picked=Number(S.getAttribute("data-i")),w={i:a.picked,handle:!1};else if(S.classList.contains("tune-shape-fill")||S.classList.contains("tune-shape-frame")){let A=m(x),L=lv(c,{x:nl(A.x,a.snap&&!x.altKey),y:nl(A.y,a.snap&&!x.altKey)});L.index>=0&&(a.picked=L.index,d(L.shape));return}w&&f.setPointerCapture?.(x.pointerId),g(),v()}),f.addEventListener("pointermove",x=>{if(!w)return;let S=m(x),A=a.snap&&!x.altKey,L={x:nl(S.x,A),y:nl(S.y,A)};if(w.handle){let U=c.points.map(X=>({...X}));U[w.i]={...U[w.i],c:L},c={...c,points:U}}else c=Rg(c,w.i,L,a.mirror);w.moved=!0,g()});let y=()=>{if(!w)return;let x=w.moved;w=null,x&&d(c)};f.addEventListener("pointerup",y),f.addEventListener("pointercancel",y),f.addEventListener("keydown",x=>{let S=c.points[a.picked];if(!S)return;let A=a.snap&&!x.altKey?kd:10,L={ArrowLeft:[-A,0],ArrowRight:[A,0],ArrowUp:[0,-A],ArrowDown:[0,A]};if(L[x.key]){x.preventDefault();let[U,X]=L[x.key];d(Rg(c,a.picked,{x:S.x+U,y:S.y+X},a.mirror))}else x.key==="Delete"||x.key==="Backspace"?(x.preventDefault(),d(Og(c,a.picked))):x.key==="Tab"&&!x.shiftKey&&a.picked<c.points.length-1?(x.preventDefault(),a.picked++,g(),v()):x.key==="Tab"&&x.shiftKey&&a.picked>0&&(x.preventDefault(),a.picked--,g(),v())});let b=ze("div",{class:"tune-shape-tools"}),v=()=>{b.replaceChildren();let x=c.points[a.picked],S=(G,V,W,ye=!1,ie)=>{let Te=ze("button",{type:"button",class:`pv-btn tune-small ${V}`},G);return ye&&(Te.disabled=!0),ie!==void 0&&Te.setAttribute("aria-pressed",String(ie)),Te.addEventListener("click",W),Te};if(b.append(ze("p",{class:"tune-note"},`Point ${a.picked+1} of ${c.points.length}. Drag points to move them. Click the outline to add one.`),ze("div",{class:"tune-row"},S("Remove point","tune-shape-remove",()=>d(Og(c,a.picked)),c.points.length<=pi),S(x?.c?"Straight line":"Curve the line after it","tune-shape-curve",()=>d(dv(c,a.picked))),S("Flip left to right","tune-shape-flip",()=>d(jc(c,"x"))),S("Flip top to bottom","tune-shape-flipy",()=>d(jc(c,"y"))))),x&&!x.c){let G=ze("label",{class:"tune-row tune-shape-round"},ze("span",{class:"tune-slot-name"},"Roundness")),V=ze("input",{type:"range",min:"0",max:String(Na),step:"10",value:String(x.r??0)});V.addEventListener("change",()=>{let W=c.points.map(ie=>({...ie})),ye=Number(V.value);ye?W[a.picked].r=ye:delete W[a.picked].r,d({...c,points:W})}),G.append(V),b.append(G)}let A=(G,V,W)=>{let ye=ze("label",{class:`tune-row ${V}`}),ie=ze("input",{type:"checkbox"});return ie.checked=a[W],ie.addEventListener("change",()=>a[W]=ie.checked),ye.append(ie,` ${G}`),ye};b.append(A("Snap to a 5% grid (hold Alt to place freely)","tune-shape-snap","snap"),A("Mirror: move the matching point on the other side too","tune-shape-mirror","mirror"));let L=ze("label",{class:"tune-row tune-shape-turn"},ze("span",{class:"tune-slot-name"},"Turn")),U=ze("input",{type:"range",min:"0",max:String(ui),step:"5",value:String(c.rot??0),"aria-label":"Turn in degrees"}),X=ze("input",{type:"number",min:"0",max:String(ui),step:"1",value:String(c.rot??0),class:"tune-num","aria-label":"Turn in degrees"}),ce=G=>{let V=(Math.round(G)%360+360)%360,W={...c};V?W.rot=V:delete W.rot,d(W)};U.addEventListener("change",()=>ce(Number(U.value))),X.addEventListener("change",()=>ce(Number(X.value)||0)),L.append(U,X," \xB0"),s&&b.append(L);let Ce=ze("div",{class:"tune-row tune-shape-line"},ze("span",{class:"tune-slot-name"},"Outline")),be=ze("select",{"aria-label":"Outline width"});for(let G of[0,1,2,3,4,6,8,10,Fa]){let V=ze("option",{value:String(G)},G?`${G} px`:"None");(c.line?.w??0)===G&&(V.selected=!0),be.append(V)}let M=ze("select",{"aria-label":"Outline color"});for(let[G,V]of Object.entries(r)){let W=ze("option",{value:G},V);(c.line?.color??l)===G&&(W.selected=!0),M.append(W)}let B=ze("select",{"aria-label":"Outline style"});for(let[G,V]of Object.entries(Hc)){let W=ze("option",{value:G},V);(c.line?.style??"solid")===G&&(W.selected=!0),B.append(W)}let Y=(G={})=>{let V=Number(be.value),W={...c};if(delete W.line,V){let ye=B.value,ie={w:ye==="double"?Math.max(3,V):V,color:M.value};ye!=="solid"&&(ie.style=ye);let Te=G.dash??c.line?.dash;ye==="dashed"&&Te&&(ie.dash=Te);let se=G.opacity??c.line?.opacity;se!==void 0&&se<100&&(ie.opacity=se),W.line=ie}d(W)};for(let G of[be,M,B])G.addEventListener("change",()=>Y());if(Ce.append(be,M,B),o){b.append(Ce);let G=c.line;if(G?.style==="dashed"){let V=ze("label",{class:"tune-row tune-shape-dash"},ze("span",{class:"tune-slot-name"},"Dash length")),W=ze("input",{type:"range",min:String(mo[0]),max:String(mo[1]),step:"1",value:String(G.dash??Math.max(mo[0],G.w*3))});W.addEventListener("change",()=>Y({dash:Number(W.value)})),V.append(W),b.append(V)}if(G){let V=ze("label",{class:"tune-row tune-shape-strength"},ze("span",{class:"tune-slot-name"},"Outline strength")),W=ze("input",{type:"range",min:String(bs[0]),max:String(bs[1]),step:"5",value:String(G.opacity??100)});W.addEventListener("change",()=>Y({opacity:Number(W.value)})),V.append(W),b.append(V)}G?.style==="double"&&b.append(ze("p",{class:"tune-note"},"A double outline needs 3 px or more."))}t&&b.append(ze("div",{class:"tune-row"},S("Back to a plain box","tune-shape-reset",()=>n(null,p))))};return g(),v(),p.append(u,f,b),p}var Sd=/image|portrait|avatar|picture|photo/,pv=[{ratio:null,label:"Its own shape"},{ratio:1,label:"Square"},{ratio:3/4,label:"Tall (3 by 4)"},{ratio:2/3,label:"Taller (2 by 3)"},{ratio:4/3,label:"Wide (4 by 3)"},{ratio:16/9,label:"Wider (16 by 9)"},{ratio:3,label:"Banner (3 by 1)"}],ue=(e,t={},...n)=>{let o=document.createElement(e);for(let[s,r]of Object.entries(t))o.setAttribute(s,r);return o.append(...n),o};function Pg(e,t,n,o,s="main"){let r=e.parts[n]?.part;if(!r)return null;let i=`${r}/${s}`;return(e.layout?.canvases?.[i]??t.canvases?.[i])?.pieces.find(a=>a.id===o)??null}var Cd=e=>typeof e.entry=="string"?e.entry:e.entry.kind,uv=(e,t)=>e.x<t.x+t.w&&t.x<e.x+e.w&&e.y<t.y+t.h&&t.y<e.y+e.h;function hv(e,t,n){if(n.block)return n.block;for(let o of Object.values(e.parts[t]?.slots??{}))if(o.blocks[Cd(n)])return o.blocks[Cd(n)];return null}function Ig(e,t,n,o,s={}){let r=ue("div",{class:"tune-slot tune-canvas-card"});e.append(r);let i=()=>{r.replaceChildren();let l=Pg(n.spec(),o,t.section,t.id,t.slot),a=l?typeof l.entry=="string"?l.entry:l.entry.kind:t.id,c=nt(t.section);r.append(ue("p",{class:"tune-note"},`Drag it anywhere in the ${c}. Drag a handle to resize it.`));let p=(b,v)=>{let x=n.dispatch(b);if(!x.ok){let S=v.querySelector(":scope > .tune-slot-error");S||v.append(S=ue("p",{class:"tune-note tune-slot-error",role:"alert"})),S.textContent=x.reason;return}r.isConnected&&i()};if(Sd.test(a)&&!(l&&ke(l))){let b=ue("div",{class:"tune-row tune-canvas-shape",role:"group","aria-label":"Shape"});b.append(ue("span",{class:"tune-slot-name"},"Shape"));for(let v of pv){let x=v.ratio===null?!l?.ratio:!!l?.ratio&&Math.abs(l.ratio-v.ratio)<.001,S=ue("button",{type:"button",class:"pv-btn tune-small","data-ratio":v.ratio===null?"own":String(+v.ratio.toFixed(4)),"aria-pressed":String(x)},v.label);S.addEventListener("click",()=>p({t:"ratio",piece:t,ratio:v.ratio},b)),b.append(S)}r.append(b)}if(l&&a in Xo&&r.append(Ng(l,a,t,p)),l&&a.replace(/~\d+$/,"")==="shapecustom"&&r.append(gv(l,t,p)),a==="image"&&t.section==="header"&&s.headerImage){let b=s.headerImage,v="Upload it to your board's File Manager, then paste its address.",x=ue("input",{type:"text",inputmode:"url",placeholder:"https://",spellcheck:"false","aria-label":"Header image address",class:"tune-canvas-pic"});x.value=b.get();let S=ue("p",{class:"tune-note"},b.get()?v:`No picture yet. ${v}`);x.addEventListener("change",()=>{let L=b.set(x.value.trim());S.textContent=L??v});let A=ue("div",{class:"tune-row"},ue("span",{class:"tune-slot-name"},"Picture"),x);r.append(A,S)}let d=n.spec().parts[t.section]?.part,u=d?`${d}/${t.slot}`:"",h=d?(n.spec().layout?.canvases?.[u]??o.canvases?.[u])?.pieces??[]:[];if(l&&d&&!Sd.test(a)&&!ke(l)&&h.some(b=>b!==l&&!b.hidden&&Sd.test(Cd(b))&&!ke(b)&&uv(b.frame,l.frame))){let b=ue("div",{class:"tune-slot-advice",role:"note"},ue("p",{class:"tune-note"},"Words over a picture can be hard to read. Check them in light and dark.")),v=hv(o,d,l);if(v&&s.shade){let x=`${v}@0`,S=s.shaded?.(x)??!1,A=ue("button",{type:"button",class:"pv-btn tune-small","aria-label":"Add a shade behind the words"},S?"Shade added":"Add a shade behind the words");A.disabled=S,A.addEventListener("click",()=>{s.shade(x),r.isConnected&&i()}),b.append(A)}r.append(b)}if(l&&!ke(l)){let b=ue("div",{class:"tune-row tune-canvas-who",role:"group","aria-label":"Shows to"});b.append(ue("span",{class:"tune-slot-name"},"Shows to"));for(let[v,x]of[[null,"Everyone"],["member","Members"],["guest","Guests"]]){let S=ue("button",{type:"button",class:"pv-btn tune-small","data-who":v??"all","aria-pressed":String((l.who??null)===v)},x);S.addEventListener("click",()=>p({t:"who",piece:t,who:v},b)),b.append(S)}r.append(b)}d&&pu(t.slot)&&o.parts[d]?.card&&mv(r,n,o,t.section,d,t.slot,p);let f=ue("div",{class:"tune-row tune-canvas-layer"}),m=ue("button",{type:"button",class:"pv-btn tune-small"},"Bring forward"),g=ue("button",{type:"button",class:"pv-btn tune-small"},"Send back");m.addEventListener("click",()=>p({t:"layer",piece:t,to:"forward"},f)),g.addEventListener("click",()=>p({t:"layer",piece:t,to:"backward"},f)),f.append(m,g),r.append(f);let y=!!(d&&n.spec().layout?.canvases?.[u])||!d?h.filter(b=>b.hidden):pn(o,d,t.slot).flatMap(([b,v])=>En(an(n.spec(),t.section,v,b)));if(y.length){let b=ue("ul",{class:"tune-slot-held"});for(let v of y){let x=v.id.startsWith("el:")?xi(o,v.id.slice(3)):pt({entry:v.entry}),S=ue("li",{"data-piece":v.id},ue("span",{class:"tune-slot-name"},x)),A=ue("button",{type:"button",class:"pv-btn tune-small","aria-label":`Show ${x}`},"Show");A.addEventListener("click",()=>p({t:"show",piece:{section:t.section,slot:t.slot,id:v.id}},S)),S.append(A),b.append(S)}r.append(ue("p",{class:"tune-slot-title"},`Taken off the ${c}`),b)}};i()}function mv(e,t,n,o,s,r,i){let l=t.spec().layout?.canvases,a=Dn(l,s).length?l:n.canvases,c=Dn(a,s),p=rn.filter(g=>c.includes(g)),d=Ui(a,s),u=g=>({t:"zone",section:o,op:g}),h=ue("div",{class:"tune-canvas-zones",role:"group","aria-label":"Columns and bars"});h.append(ue("p",{class:"tune-slot-title"},"Columns and bars"));let f=p.indexOf(r);if(f>=0&&p.length>1){let g=ue("div",{class:"tune-row tune-zone-width"}),w=`Width of the ${Nn[r].toLowerCase()}`,y=Is-zn*(p.length-1),b=ue("input",{type:"range",min:String(zn),max:String(y),step:"1","aria-label":w}),v=ue("input",{type:"number",min:String(zn),max:String(y),step:"1","aria-label":`${w}, of ${Is}`,class:"tune-num"});b.value=v.value=String(d[f]);let x=S=>i(u({op:"width",zone:r,cols:Math.max(zn,Math.min(y,Math.round(S)))}),g);b.addEventListener("input",()=>v.value=b.value),b.addEventListener("change",()=>x(Number(b.value))),v.addEventListener("change",()=>x(Number(v.value))),g.append(ue("span",{class:"tune-slot-name"},"Width"),b,v,ue("span",{class:"tune-note"},`of ${Is}`)),h.append(g)}let m=ue("div",{class:"tune-row"});if(p.length<rn.length){let g=ue("button",{type:"button",class:"pv-btn tune-small","data-zone-op":"add"},"Add a column");g.addEventListener("click",()=>i(u({op:"addColumn"}),h)),m.append(g)}if(p.length>1)for(let g of p){let w=ue("button",{type:"button",class:"pv-btn tune-small","data-zone-op":`remove-${g}`},`Remove the ${Nn[g].toLowerCase()}`);w.addEventListener("click",()=>i(u({op:"removeColumn",zone:g}),h)),m.append(w)}for(let g of["top","bottom"]){let w=c.includes(g),y=Nn[g].toLowerCase(),b=ue("button",{type:"button",class:"pv-btn tune-small","data-zone-op":`${g}-${w?"hide":"show"}`},w?`Hide the ${y}`:`Show the ${y}`);b.addEventListener("click",()=>i(u({op:"bar",bar:g,show:!w}),h)),m.append(b)}h.append(m),c.some(g=>g==="top"||g==="bottom")&&h.append(ue("p",{class:"tune-note"},"Only an empty bar can be hidden.")),e.append(h)}function zg(e,t,n,o){let s=ue("div",{class:"tune-slot tune-stamp-card"}),r=()=>{s.replaceChildren();let i=Pg(n.spec(),o,t.section,t.id,t.slot),l=i?typeof i.entry=="string"?i.entry:i.entry.kind:"";!i||!(l in Xo)||s.append(Ng(i,l,t,(a,c)=>{let p=n.dispatch(a);p.ok?s.isConnected&&r():c.append(ue("p",{class:"tune-note tune-slot-error",role:"alert"},p.reason))}))};r(),s.childElementCount&&e.prepend(s)}var _g=[{v:null,label:"The skin's own"},{v:0,label:"Plain"},{v:.35,label:"Light"},{v:.7,label:"Rich"},{v:1,label:"Full"}],fv={ornline:[{v:void 0,label:"Points right"},{v:1,label:"Points left"}],orncorner:[{v:void 0,label:"Top left"},{v:1,label:"Top right"},{v:2,label:"Bottom right"},{v:3,label:"Bottom left"}]};function gv(e,t,n){return ol(`${t.section}/${t.slot??""}/${e.id}`,e.settings?.shape,(o,s)=>{let r={...e.settings??{}};delete r.shape;let i=o?{...r,shape:o}:r;n({t:"settings",piece:t,settings:Object.keys(i).length?i:null},s)})}function Ng(e,t,n,o){let s=ue("div",{class:"tune-stamp",role:"group","aria-label":"Ornament"}),r={...e.settings?.stamp??{}},i=(d,u)=>{let h=Object.fromEntries(Object.entries(d).filter(([,g])=>g!==void 0)),f={...e.settings??{}};delete f.stamp;let m=Object.keys(h).length?{...f,stamp:h}:f;o({t:"settings",piece:n,settings:Object.keys(m).length?m:null},u)},l=(d,u,h,f,m)=>{let g=ue("label",{class:`tune-row ${u}`},ue("span",{class:"tune-slot-name"},d)),w=ue("select",{});for(let[y,b]of h){let v=ue("option",{value:y},b);y===f&&(v.selected=!0),w.append(v)}return w.addEventListener("change",()=>m(w.value,g)),g.append(w),g};s.append(l("Style","tune-stamp-family",[["","The skin's own"],...xo.map(d=>[d,_i[d]])],r.family??"",(d,u)=>i({...r,family:d||void 0},u)),l("Detail","tune-stamp-detail",_g.map(d=>[d.v===null?"":String(d.v),d.label]),r.ornate===void 0?"":String(_g.find(d=>d.v===r.ornate)?.v??""),(d,u)=>i({...r,ornate:d===""?void 0:Number(d)},u)));let a=ue("div",{class:"tune-row tune-stamp-design"},ue("span",{class:"tune-slot-name"},"Design")),c=ue("button",{type:"button",class:"pv-btn tune-small"},"Another design");if(c.addEventListener("click",()=>i({...r,seed:Math.floor(Math.random()*Pi)},a)),a.append(c),r.seed!==void 0){let d=ue("button",{type:"button",class:"pv-btn tune-small"},"The skin's own");d.addEventListener("click",()=>i({...r,seed:void 0},a)),a.append(d)}s.append(a);let p=fv[t];if(p){let d=ue("div",{class:"tune-row tune-stamp-turn",role:"group","aria-label":t==="ornline"?"Which way it points":"Which corner"});d.append(ue("span",{class:"tune-slot-name"},t==="ornline"?"Points":"Corner"));for(let u of p){let h=ue("button",{type:"button",class:"pv-btn tune-small","data-turn":String(u.v??0),"aria-pressed":String(r.turn===u.v)},u.label);h.addEventListener("click",()=>i({...r,turn:u.v},d)),d.append(h)}s.append(d)}return s.append(ue("p",{class:"tune-note"},"Its color is the Fill color in Style.")),s}var Fg=/image|portrait|avatar|picture|photo/,bv={start:"Start",center:"Middle",end:"End"},hr=null,Se=(e,t={},...n)=>{let o=document.createElement(e);for(let[s,r]of Object.entries(t))o.setAttribute(s,r);return o.append(...n),o};function On(e,t,n=!1){let o=Se("button",{type:"button",class:"pv-btn tune-small","aria-label":t},e);return o.disabled=n,o}function Bg(e,t,n,o,s={}){let r=Se("div",{class:"tune-slot"});e.append(r);let i="id"in t?t.id:null,l=()=>{r.replaceChildren();let a=n.spec().parts[t.section],c=a&&o.parts[a.part]?.slots[t.slot];if(!a||!c)return;let p={section:t.section,slot:t.slot},d=an(n.spec(),t.section,c,t.slot),u=`${p.section}/${p.slot}`,h=s.label??c.label;r.classList.toggle("tune-grid",!!d.grid);let f=(v,x,S)=>{let A=n.dispatch(v);if(!A.ok){let L=x.querySelector(":scope > .tune-slot-error");L||x.append(L=Se("p",{class:"tune-note tune-slot-error",role:"alert"})),L.textContent=A.reason;return}S&&(hr=`${u}/${S}`),r.isConnected&&l()};r.append(Se("p",{class:"tune-slot-title"},`${h}: ${d.grid?"pieces placed freely":"pieces in order"}`));let m=Se("div",{class:"tune-row tune-slot-free"}),g=Se("input",{type:"checkbox",id:`free-${u.replace("/","-")}`});if(g.checked=!!d.grid,g.addEventListener("change",()=>f(g.checked?{t:"freeUp",slot:p}:{t:"lineUp",slot:p},m)),m.append(g,Se("label",{for:g.id},"Place freely")),d.grid&&d.grid.cols*2<=oo){let v=On("Finer grid",`Finer grid: ${d.grid.cols*2} columns`);v.addEventListener("click",()=>f({t:"finer",slot:p},m)),m.append(v)}r.append(m),!d.grid&&!d.lined&&r.append(Se("p",{class:"tune-note"},"Drop a piece anywhere in this spot to place it freely."));let w=Se("ol",{class:"tune-slot-list"}),y=Hn(d),b=En(d);if((!i||!y.some(v=>v.id===i))&&(i=y[0]?.id??null),y.forEach((v,x)=>{let S={...p,id:v.id},A=pt(v),L=Se("li",{tabindex:"0","data-piece":v.id,"aria-label":A});"id"in t&&v.id===t.id&&L.classList.add("tune-slot-focus"),L.append(Se("span",{class:"tune-slot-name"},A));let U=Se("div",{class:"tune-piece-tools"});if(d.grid){if(v.id!==i){let be=On("Place",`Place ${A}`);be.addEventListener("click",()=>{i=v.id,hr=`${u}/${v.id}`,l()}),U.append(be)}}else{let be=On("\u2191",`Move ${A} up`,x===0),M=On("\u2193",`Move ${A} down`,x===y.length-1);be.addEventListener("click",()=>f({t:"drop",piece:S,target:{kind:"insert",slot:p,index:x-1}},L)),M.addEventListener("click",()=>f({t:"drop",piece:S,target:{kind:"insert",slot:p,index:x+1}},L)),U.append(be,M)}let X=On("Hide",`Hide ${A}`);X.addEventListener("click",()=>f({t:"hide",piece:S},L));let ce=On("Take out",`Take out ${A}`);if(ce.addEventListener("click",()=>f({t:"remove",piece:S},L)),U.append(X,ce),L.append(U),L.addEventListener("keydown",be=>{if(be.target!==L)return;let M=v.cell,B=null;if(!d.grid)be.key==="ArrowUp"&&x>0&&(B={t:"drop",piece:S,target:{kind:"insert",slot:p,index:x-1}}),be.key==="ArrowDown"&&x<y.length-1&&(B={t:"drop",piece:S,target:{kind:"insert",slot:p,index:x+1}});else if(M){let G={ArrowLeft:{c:M.c-1},ArrowRight:{c:M.c+1},ArrowUp:{r:M.r-1},ArrowDown:{r:M.r+1}}[be.key];G&&(B={t:"drop",piece:S,target:{kind:"cell",slot:p,cell:{...M,...G}}})}B&&(be.preventDefault(),f(B,L,v.id))}),d.grid&&v.cell&&v.id===i){L.append(wv(S,v.cell,d.grid.cols,f));let be=Se("div",{class:"tune-row tune-slot-layer"},Se("span",{},`Layer ${v.layer??0}`));for(let[G,V]of[["forward","Bring forward"],["backward","Send back"]]){let W=On(V,`${V}: ${A}`);W.addEventListener("click",()=>f({t:"layer",piece:S,to:G},be,S.id)),be.append(W)}L.append(be);let M=dt(v.entry),B=y.filter(G=>G!==v&&G.cell&&qo(G.cell,v.cell)).map(G=>dt(G.entry));if(Fg.test(M)?null:B.some(G=>Fg.test(G))?v:null){let G=Se("div",{class:"tune-slot-advice",role:"note"},Se("p",{class:"tune-note"},"Words over a picture can be hard to read. Check them in light and dark.")),V=c.blocks[M]?`${c.blocks[M]}@0`:null;if(V&&s.shade){let W=s.shaded?.(V)??!1,ye=On(W?"Shade added":"Add a shade behind the words","Add a shade behind the words",W);ye.addEventListener("click",()=>{s.shade(V),hr=`${u}/${v.id}`,l()}),G.append(ye)}L.append(G)}}let Ce=typeof v.entry=="string"?s.facts?.[dt(v.entry)]:void 0;Ce&&L.append(vv(S,v.settings??{},Ce,f)),w.append(L)}),r.append(w),y.length||r.append(Se("p",{class:"tune-note"},"This spot is empty. Drag a piece here from Add pieces.")),b.length){let v=Se("div",{class:"tune-slot-held"},Se("p",{class:"tune-slot-title"},"Hidden")),x=Se("ul",{class:"tune-slot-list"});for(let S of b){let A={...p,id:S.id},L=pt(S),U=Se("li",{tabindex:"0","data-piece":S.id,"aria-label":`${L}, hidden. Press Enter to show it.`}),X=()=>f({t:"show",piece:A},U,S.id),ce=On("Show",`Show ${L}`);ce.addEventListener("click",X),U.addEventListener("keydown",Ce=>{Ce.key==="Enter"&&Ce.target===U&&(Ce.preventDefault(),X())}),U.append(Se("span",{class:"tune-slot-name"},L),Se("div",{class:"tune-piece-tools"},ce)),x.append(U)}v.append(x),r.append(v)}if(n.spec().layout?.boxes[Wt(a.part,t.slot)]){let v=Se("button",{type:"button",class:"tune-slot-reset"},"Back to the layout's own pieces"),x=Se("div",{},v);v.addEventListener("click",()=>f({t:"reset",slot:p},x)),r.append(x)}if(hr?.startsWith(`${u}/`)){let v=hr.slice(u.length+1);hr=null,[...r.querySelectorAll("li[data-piece]")].find(x=>x.dataset.piece===v)?.focus()}};l()}function wv(e,t,n,o){let s=Se("div",{class:"tune-cell"}),r={section:e.section,slot:e.slot},i=a=>({t:"drop",piece:e,target:{kind:"cell",slot:r,cell:{...t,...a}}}),l=[["Column",t.c,1,n-t.w+1,a=>i({c:a})],["Width",t.w,1,n-t.c+1,a=>({t:"resize",piece:e,w:a,h:t.h})],["Row",t.r,1,1/0,a=>i({r:a})],["Height",t.h,1,1/0,a=>({t:"resize",piece:e,w:t.w,h:a})]];for(let[a,c,p,d,u]of l){let h=Se("div",{class:"tune-row tune-stepper"},Se("span",{},a)),f=On("\u2212",`${a} down`,c<=p),m=On("+",`${a} up`,c>=d);f.addEventListener("click",()=>o(u(c-1),h,e.id)),m.addEventListener("click",()=>o(u(c+1),h,e.id)),h.append(f,Se("output",{"aria-label":a},String(c)),m),s.append(h)}for(let[a,c]of[["x","Line up across"],["y","Line up top to bottom"]]){let p=Se("div",{class:"tune-row"}),d=Se("select",{"aria-label":c});d.append(Se("option",{value:""},"Fill its cells"),...Sn.map(u=>Se("option",{value:u},bv[u]))),d.value=t[a]??"",d.addEventListener("change",()=>o({t:"align",piece:e,[a]:d.value||void 0},p,e.id)),p.append(Se("label",{},c),d),s.append(p)}return s}function vv(e,t,n,o){let s=Se("details",{class:"tune-slot-piece"},Se("summary",{},"Which facts show, and their words")),r=i=>{let l=structuredClone(t);i(l),l.hide&&!l.hide.length&&delete l.hide,l.labels&&!Object.keys(l.labels).length&&delete l.labels,o({t:"settings",piece:e,settings:l.hide||l.labels?l:null},s)};for(let i of n){let l=Se("div",{class:"tune-slot-fact"}),a=Se("input",{type:"checkbox","aria-label":`Show ${i.label}`});a.checked=!t.hide?.includes(i.role),a.addEventListener("change",()=>{let p=new Set(t.hide??[]);if(a.checked?p.delete(i.role):p.add(i.role),n.every(d=>p.has(d.role))){a.checked=!0;let d=s.querySelector(":scope > .tune-slot-error");d||s.append(d=Se("p",{class:"tune-note tune-slot-error",role:"alert"})),d.textContent="Keep at least one fact. To show none, take the piece out.";return}r(d=>d.hide=n.map(u=>u.role).filter(u=>p.has(u)))});let c=Se("input",{type:"text",maxlength:"40",placeholder:i.label,"aria-label":`Words for ${i.label}`});c.value=t.labels?.[i.role]??"",c.addEventListener("change",()=>{let p=c.value.trim();r(d=>{let u={...d.labels??{}};p&&p!==i.label?u[i.role]=p:delete u[i.role],d.labels=u})}),l.append(a,c),s.append(l)}return s.append(Se("p",{class:"tune-note"},"Leave the words blank to keep the layout's own.")),s}var sl="The layout's own",Xt=e=>`${e} px`,Fo=e=>e&&Object.values(e).some(t=>t!==void 0)?e:void 0,rl=[["top","Top"],["right","Right"],["bottom","Bottom"],["left","Left"]],il=[["tl","Top left"],["tr","Top right"],["br","Bottom right"],["bl","Bottom left"]],Ed=[["t","Top"],["r","Right"],["b","Bottom"],["l","Left"]];function Hg(e,t){kv();let{el:n,row:o}=e,{now:s,set:r}=t,i=(M,B,Y,G,V,W,ye,ie,Te,se=!1)=>{let we=Math.min(W,Math.max(V,Math.round(G/ye)*ye)),ut=o(M,B,e.slider(V,W,ye,Y??we,ie,Jt=>{ut.classList.remove("tune-unset"),r(br=>Te(br,Jt))}));if(se&&ut.querySelectorAll("wa-slider, input").forEach(Jt=>Jt.disabled=!0),Y===void 0)ut.classList.add("tune-unset");else if(!se){let Jt=n("button",{type:"button",class:"tune-link"},"Use the layout's own");Jt.addEventListener("click",()=>r(br=>Te(br,void 0),!0)),ut.append(Jt)}return ut},l=(M,B,Y,G)=>o(M,B,e.checkbox(Y,G)),a=e.group("Fill",!1);e.color("Fill color",s.fill?.color,"",(M,B)=>M.fill=Fo({...M.fill,color:B}));let c=s.fill?.layers??[],p=(M,B)=>M.fill=Fo({...M.fill,layers:B.length?B:void 0});if(c.forEach((M,B)=>{let Y=n("div",{class:"tune-layer-head"});Y.append(n("strong",{},`Layer ${B+1}: ${M.kind==="gradient"?"gradient":"picture"}`));let G=se=>()=>r(we=>{let ut=[...we.fill?.layers??[]],[Jt]=ut.splice(B,1);ut.splice(se,0,Jt),p(we,ut)},!0);for(let[se,we,ut]of[["Up",B-1,B===0],["Down",B+1,B===c.length-1]]){let Jt=n("button",{type:"button",class:"tune-link"},se);Jt.disabled=ut,Jt.addEventListener("click",G(we)),Y.append(Jt)}let V=n("button",{type:"button",class:"tune-link"},"Remove");V.addEventListener("click",()=>r(se=>p(se,(se.fill?.layers??[]).filter((we,ut)=>ut!==B)),!0)),Y.append(V),a.append(Y);let W=(se,we=!1)=>r(ut=>se(ut.fill.layers[B]),we);if(M.kind==="gradient"){e.gradient(a,M.gradient,(se,we)=>W(ut=>ut.kind==="gradient"&&se(ut.gradient),we));return}let ye=n("input",{type:"url",class:"tune-text",placeholder:"https://",value:M.url,"aria-label":"Picture address"}),ie=n("p",{class:"tune-note"});ye.addEventListener("change",()=>{let se=ye.value.trim();ie.textContent=jl(se)?"":"Use an address that starts with https:// and has no spaces, quotes or brackets.",jl(se)&&W(we=>we.kind==="image"&&(we.url=se))}),o(a,"Picture address",ye).append(ie);let Te=typeof M.size=="string"?M.size:"pct";o(a,"Picture size",e.select([...Object.entries(Jp).map(([se,we])=>({value:se,label:we})),{value:"pct",label:"A size I pick"}],Te,se=>W(we=>we.kind==="image"&&(we.size=se==="pct"?{pct:100}:se),!0))),typeof M.size!="string"&&o(a,"Size",e.slider(10,400,5,M.size.pct,se=>`${se} %`,se=>W(we=>we.kind==="image"&&(we.size={pct:se})))),o(a,"Across",e.slider(0,100,1,M.x,se=>`${se} %`,se=>W(we=>we.kind==="image"&&(we.x=se)))),o(a,"Down",e.slider(0,100,1,M.y,se=>`${se} %`,se=>W(we=>we.kind==="image"&&(we.y=se)))),o(a,"Repeat",e.select(Object.entries(Qp).map(([se,we])=>({value:se,label:we})),M.repeat,se=>W(we=>we.kind==="image"&&(we.repeat=se)))),o(a,"Stays put while scrolling",e.checkbox(!!M.fixed,se=>W(we=>we.kind==="image"&&(se?we.fixed=!0:delete we.fixed)))),o(a,"Picture strength",e.slider(0,100,5,Math.round((M.strength??1)*100),se=>`${se} %`,se=>W(we=>we.kind==="image"&&(se>=100?delete we.strength:we.strength=se/100))))}),c.length<qp){let M=n("div",{class:"tune-actions"}),B=(G,V)=>{let W=n("button",{type:"button",class:"pv-btn"},G);W.addEventListener("click",()=>r(ye=>p(ye,[...ye.fill?.layers??[],V()]),!0)),M.append(W)},Y=t.roles;B("Add a gradient",()=>({kind:"gradient",gradient:{from:Y.accent,to:Y.surface,angle:135,shape:"linear",stops:[{color:Y.accent,at:0},{color:Y.surface,at:100}]}})),B("Add a picture",()=>({kind:"image",url:"https://",size:"cover",x:50,y:50,repeat:"none"})),a.append(M),a.append(n("p",{class:"tune-note"},"Layers sit top first. A picture needs its own https address. Pictures from Jcink's File Manager work."))}let d=e.group("Border",!1),u=s.borders,h=!rl.some(([M])=>u?.[M])&&!t.memo.has(`split:border:${t.id}`),f=(M,B)=>{let Y=u?.[M];o(d,B,e.select([{value:"",label:sl},...Object.entries(Fl).map(([G,V])=>({value:G,label:V}))],Y?Y.width===0?"none":Y.style:"",G=>r(V=>{let W={...V.borders};G?W[M]=G==="none"?{width:0,style:"none",color:"border"}:{width:W[M]?.width||2,style:G,color:W[M]?.color??"border"}:delete W[M],V.borders=Fo(W)},!0))),Y&&Y.width>0&&(o(d,`${B} width`,e.slider(1,Xp,1,Y.width,Xt,G=>r(V=>V.borders[M].width=G))),e.color(`${B} color`,Y.color,t.roles.border,(G,V)=>G.borders[M].color=V??"border"))};if(l(d,"Same on every side",h,M=>r(B=>{M?t.memo.delete(`split:border:${t.id}`):t.memo.add(`split:border:${t.id}`);let Y=B.borders;if(Y)if(M){let G=Y.all??rl.map(([V])=>Y[V]).find(Boolean);B.borders=G?{all:G}:void 0}else Y.all&&(B.borders=Object.fromEntries(rl.map(([G])=>[G,{...Y.all}])))},!0)),h)f("all","Border");else for(let[M,B]of rl)f(M,`${B} border`);let m=s.outline;o(d,"Outline",e.select([{value:"",label:"None"},...Object.entries(Fl).filter(([M])=>M!=="none").map(([M,B])=>({value:M,label:B}))],m?.style??"",M=>r(B=>B.outline=M?{width:B.outline?.width??2,style:M,color:B.outline?.color??"accent",offset:B.outline?.offset??2}:void 0,!0))),m&&(o(d,"Outline width",e.slider(0,10,1,m.width,Xt,M=>r(B=>B.outline.width=M))),o(d,"Outline gap",e.slider(-10,20,1,m.offset,Xt,M=>r(B=>B.outline.offset=M))),e.color("Outline color",m.color,t.roles.accent,(M,B)=>M.outline.color=B??"accent"));let g=e.group("Corners",!1),w=s.corners,y=!il.some(([M])=>w?.[M]!==void 0)&&!t.memo.has(`split:corner:${t.id}`);l(g,"Same on every corner",y,M=>r(B=>{if(M?t.memo.delete(`split:corner:${t.id}`):t.memo.add(`split:corner:${t.id}`),!B.corners)return;let Y=B.corners??{},G=Y.all??il.map(([V])=>Y[V]).find(V=>V!==void 0)??t.seen.radius;B.corners=M?{all:G}:Object.fromEntries(il.map(([V])=>[V,Y[V]??G]))},!0));let b=M=>(B,Y)=>B.corners=Fo({...B.corners,[M]:Y});if(y)i(g,"Corners",w?.all,t.seen.radius,0,Vl,1,Xt,b("all"));else for(let[M,B]of il)i(g,B,w?.[M],w?.all??t.seen.radius,0,Vl,1,Xt,b(M));let v=e.group("Shadow",!1),x=s.shadows;if(o(v,"Shadow",e.select([{value:"",label:sl},{value:"none",label:"No shadow"},{value:"own",label:"My own shadows"}],x===void 0?"":x.length?"own":"none",M=>r(B=>B.shadows=M===""?void 0:M==="none"?[]:B.shadows?.length?B.shadows:[Dg()],!0))),(x??[]).forEach((M,B)=>{let Y=(ie,Te=!1)=>r(se=>ie(se.shadows[B]),Te),G=n("div",{class:"tune-layer-head"});G.append(n("strong",{},`Shadow ${B+1}`));let V=n("button",{type:"button",class:"tune-link"},"Remove");V.addEventListener("click",()=>r(ie=>ie.shadows=ie.shadows.filter((Te,se)=>se!==B),!0)),G.append(V),v.append(G);let W=o(v,"Where it falls",e.slider(0,359,1,M.angle,ie=>`${ie}\xB0`,ie=>{ye.set(ie),Y(Te=>Te.angle=ie)})),ye=yv(n,M.angle,ie=>{let Te=W.querySelector("input.tune-num");Te&&(Te.value=String(ie));let se=W.querySelector("wa-slider");se&&(se.value=ie),Y(we=>we.angle=ie)});W.prepend(ye.node),o(v,"Distance",e.slider(0,60,1,M.distance,Xt,ie=>Y(Te=>Te.distance=ie))),o(v,"Softness",e.slider(0,80,1,M.blur,Xt,ie=>Y(Te=>Te.blur=ie))),o(v,"Spread",e.slider(-20,40,1,M.spread,Xt,ie=>Y(Te=>Te.spread=ie))),o(v,"Strength",e.slider(0,100,1,Math.round(M.strength*100),ie=>`${ie} %`,ie=>Y(Te=>Te.strength=ie/100))),e.color("Shadow color",M.color,"#000000",(ie,Te)=>ie.shadows[B].color=Te??{light:"#000000",dark:"#000000"}),o(v,"Inside the box",e.checkbox(!!M.inset,ie=>Y(Te=>ie?Te.inset=!0:delete Te.inset)))}),x?.length&&x.length<Kp){let M=n("button",{type:"button",class:"pv-btn"},"Add another shadow");M.addEventListener("click",()=>r(B=>B.shadows=[...B.shadows??[],Dg()],!0)),v.append(M)}let S=e.group("Spacing",!1),A=s.padding,L=!Ed.some(([M])=>A?.[M]!==void 0)&&!t.memo.has(`split:pad:${t.id}`);l(S,"Same room on every side",L,M=>r(B=>{if(M?t.memo.delete(`split:pad:${t.id}`):t.memo.add(`split:pad:${t.id}`),!B.padding)return;let Y=B.padding??{};B.padding=M?{all:Y.t??Y.l??Y.all??t.seen.padY}:{t:Y.all??t.seen.padY,r:Y.all??t.seen.padX,b:Y.all??t.seen.padY,l:Y.all??t.seen.padX}},!0));let U=M=>(B,Y)=>B.padding=Fo({...B.padding,[M]:Y});if(L)i(S,"Room inside",A?.all,t.seen.padY,0,Dl,1,Xt,U("all"));else for(let[M,B]of Ed)i(S,`Room inside, ${B.toLowerCase()}`,A?.[M],M==="l"||M==="r"?t.seen.padX:t.seen.padY,0,Dl,1,Xt,U(M));for(let[M,B]of Ed)i(S,`Room outside, ${B.toLowerCase()}`,s.margin?.[M],0,0,Yp,1,Xt,(Y,G)=>Y.margin=Fo({...Y.margin,[M]:G}));let X=e.group("Size",!1),ce=s.box;if(t.framed){if(X.append(n("p",{class:"tune-note"},"Its frame on the page sets its size. Drag a handle to resize it, and the pieces under it move down to make room.")),ce){let M=n("button",{type:"button",class:"tune-link"},"Clear the old size settings");M.addEventListener("click",()=>r(B=>delete B.box,!0)),X.append(M)}}else{let M=V=>W=>{let ye={...W.box};V(ye),W.box=Fo(ye)},B=ce?.w;o(X,"Width",e.select([{value:"",label:sl},{value:"auto",label:"As wide as its words"},{value:"px",label:"Pixels"},{value:"pct",label:"A share of the space"}],B===void 0?"":B==="auto"?"auto":"px"in B?"px":"pct",V=>r(M(W=>W.w=V===""?void 0:V==="auto"?"auto":V==="px"?{px:Math.max(so[0],Math.round(t.seen.width??200))}:{pct:100}),!0))),B&&B!=="auto"&&"px"in B&&o(X,"Width in pixels",e.slider(so[0],_r,1,B.px,Xt,V=>r(M(W=>W.w={px:V})))),B&&B!=="auto"&&"pct"in B&&o(X,"Share",e.slider(1,100,1,B.pct,V=>`${V} %`,V=>r(M(W=>W.w={pct:V}))));let Y=ce?.h,G=e.select([{value:"",label:sl},{value:"auto",label:"As tall as what it holds"},{value:"px",label:"Pixels"}],Y===void 0?"":Y==="auto"?"auto":"px",V=>r(M(W=>W.h=V===""?void 0:V==="auto"?"auto":{px:120}),!0));G.disabled=t.guarded,o(X,"Height",G),Y&&Y!=="auto"&&!t.guarded&&o(X,"Height in pixels",e.slider(1,_r,1,Y.px,Xt,V=>r(M(W=>W.h={px:V})))),i(X,"Least height",ce?.minH,0,0,_r,1,Xt,(V,W)=>M(ye=>ye.minH=W)(V)),i(X,"Most width",ce?.maxW,t.seen.width??600,so[0],_r,1,Xt,(V,W)=>M(ye=>ye.maxW=W)(V)),X.append(n("p",{class:"tune-note"},"On phones nothing runs wider than the screen."))}let Ce=e.group("Effects",!1),be=["blur","rotate"];for(let[M,B]of Object.entries(eu)){let Y=t.guarded&&be.includes(M),G=M==="brightness"||M==="contrast"||M==="saturate"?100:0,V=M==="rotate"&&t.shape,W=M==="rotate"&&!V?-Hl:B.min,ye=M==="rotate"&&!V?Hl:B.max;i(Ce,V?"Turn":B.label,s.effects?.[M],G,W,ye,1,ie=>`${ie} ${B.unit}`,(ie,Te)=>ie.effects=Fo({...ie.effects,[M]:Te}),Y)}return t.guarded&&Ce.append(n("p",{class:"tune-note"},"This holds Jcink's ad or copyright notice, so it can't be hidden, faded, blurred, tilted or cut.")),Ce}var Dg=()=>({angle:90,distance:4,blur:12,spread:0,color:{light:"#000000",dark:"#000000"},strength:.2});function yv(e,t,n){let o=e("div",{class:"tune-dial",role:"slider",tabindex:"0","aria-label":"Where the shadow falls","aria-valuemin":"0","aria-valuemax":"359"}),s=e("span",{class:"tune-dial-dot","aria-hidden":"true"});o.append(s);let r=t,i=a=>{r=(Math.round(a)%360+360)%360,o.setAttribute("aria-valuenow",String(r)),o.setAttribute("aria-valuetext",`${r} degrees`),s.style.transform=`rotate(${r}deg) translateX(14px)`};i(t);let l=a=>{let c=o.getBoundingClientRect();i(Math.atan2(a.clientY-(c.top+c.height/2),a.clientX-(c.left+c.width/2))*180/Math.PI),n(r)};return o.addEventListener("pointerdown",a=>{o.setPointerCapture(a.pointerId),l(a);let c=p=>l(p);o.addEventListener("pointermove",c),o.addEventListener("pointerup",()=>o.removeEventListener("pointermove",c),{once:!0})}),o.addEventListener("keydown",a=>{let c=a.shiftKey?15:5;if(a.key==="ArrowRight"||a.key==="ArrowUp")i(r+c);else if(a.key==="ArrowLeft"||a.key==="ArrowDown")i(r-c);else return;a.preventDefault(),n(r)}),{node:o,set:i}}var xv=[".tune-layer-head { display: flex; align-items: center; gap: 8px; margin: 10px 0 4px; }",".tune-layer-head strong { flex: 1; font-size: 13px; }",".tune-text { width: 100%; box-sizing: border-box; font: inherit; padding: 4px 6px; border: 1px solid currentColor; border-radius: 4px; }",".tune-dial { position: relative; width: 36px; height: 36px; flex: none; border-radius: 50%; border: 2px solid currentColor; cursor: grab; touch-action: none; margin-right: 8px; }",".tune-dial:focus-visible { outline: 2px solid currentColor; outline-offset: 2px; }",".tune-dial-dot { position: absolute; left: 50%; top: 50%; width: 8px; height: 8px; margin: -4px 0 0 -4px; border-radius: 50%; background: currentColor; }"].join(`
`);function kv(){if(document.getElementById("mw-style-box-css"))return;let e=document.createElement("style");e.id="mw-style-box-css",e.textContent=xv,document.head.append(e)}function al(e){return e.split(/[:(]/)[0].trim()}var $d=e=>e.toLowerCase().replace(/[’']s\b/g,"").split(/[^a-z0-9]+/).filter(t=>t&&!["the","a","an","of","link","full","web","address","text","long"].includes(t));function Sv(e,t,n){let o=$d(n);if(!o.length)return 0;let s=[$d(al(t)),$d(e.replace(/([a-z])([A-Z])/g,"$1 $2"))],r=0;for(let i of s){if(!i.length)continue;if(i.join(" ")===o.join(" "))return 1;let l=i.filter(a=>o.includes(a)).length;r=Math.max(r,l/Math.max(i.length,o.length))}return r}function jg(e,t,n={}){let o={},s=new Set;for(let[i,l]of Object.entries(n))i in e&&(o[i]=l,s.add(l));let r=[];for(let[i,l]of Object.entries(e))if(!(i in o||i.startsWith("field_")))for(let a of t){let c=Sv(i,l.label,a.name);c>=.5&&r.push({role:i,id:a.id,s:c})}r.sort((i,l)=>l.s-i.s);for(let i of r)i.role in o||s.has(i.id)||(o[i.role]=i.id,s.add(i.id));return o}function Vg(){try{return(JSON.parse(localStorage.getItem("musewith-brief")??"{}").board?.fields??[]).flatMap(t=>Number.isInteger(t.id)&&t.id>0&&t.id<1e3?[{id:t.id,name:typeof t.name=="string"?t.name.slice(0,60):""}]:[])}catch{return[]}}var Cv={text:"A short answer, one line",long:"Long text, several paragraphs",url:"A full web address, starting with https://"};function Wg(e,t){return Object.entries(e).map(([n,o])=>{let s=n.match(/^field_(\d+)$/),r=s?o.label.replace(/\s*\(field \d+\)$/,""):o.label.split(/[:(]/)[0].trim(),i=o.label.indexOf(":"),l=s||i<0?"":o.label.slice(i+1).trim();return{role:n,name:r,about:l?l.charAt(0).toUpperCase()+l.slice(1):"",answer:Cv[o.kind],field:s?Number(s[1]):t[n]??null}})}var ki=e=>e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");function Ug(e,t){let n=t.filter(r=>r.field!==null),o=t.filter(r=>r.field===null),s=r=>`<li><h3>${ki(r.name)}${r.field!==null?` <span class="num">field ${r.field}</span>`:""}</h3>${r.about?`<p>${ki(r.about)}</p>`:""}<p class="kind">${ki(r.answer)}</p></li>`;return`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${ki(e)}: field sheet</title>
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
<h1>${ki(e)}: field sheet</h1>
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
`}var Kt=4.5,Gg=12,Ld=[["text","background"],["text","surface"],["text","card"],["textMuted","background"],["textMuted","surface"],["link","background"],["link","surface"],["onAccent","accent"],["text","panel"]];function Bo(e,t,n){let o=n??e.tokens.themes[t];if(!o)return null;let s=e.tokens.panelOpacity[t];return{...o,panel:Wn(o.background,o.panel??o.surface,s.panel),card:Wn(o.background,o.card??o.surfaceAlt,s.card)}}function Zg(e){let t=[],n=[...["light","dark"].map(o=>({label:o,name:o,roles:Bo(e,o)})),...(e.tokens.themes.extra??[]).map(o=>({label:o.name,name:o.base,roles:Bo(e,o.base,o.colors)}))];for(let{label:o,name:s,roles:r}of n){if(!r)continue;for(let[l,a]of Ld){let c=it(r[l],r[a]);c<Kt&&t.push({check:"contrast",severity:"advice",message:`${o} theme: ${l} on ${a} is ${c.toFixed(2)}:1, needs ${Kt}:1`})}let i=e.tokens.backdrop?.kind==="gradient"?e.tokens.backdrop.gradient?.[s]:void 0;if(i){let l=on(i);l.forEach((a,c)=>{let p=c===0?"start":c===l.length-1?"end":`color ${c+1}`,d=it(r.text,a.color);d<Kt&&t.push({check:"contrast",severity:"advice",message:`${o} theme: text on the gradient's ${p} ${p.startsWith("color")?"":"color "}is ${d.toFixed(2)}:1, needs ${Kt}:1`.replace("  "," ")})})}for(let[l,a]of Object.entries(e.tokens.groupColors)){let c=typeof a=="string"?a:a[s];for(let p of["background","surface"]){let d=it(c,r[p]);d<Kt&&t.push({check:"contrast",severity:"advice",message:`${o} theme: group ${l} color on ${p} is ${d.toFixed(2)}:1, needs ${Kt}:1`})}}for(let l of e.tokens.prefixes){let a=it(l.color,r.surface);a<Kt&&t.push({check:"contrast",severity:"advice",message:`${o} theme: prefix "${l.label}" on surface is ${a.toFixed(2)}:1, needs ${Kt}:1`})}}return t.push(...Ev(e)),t}function Si(e,t,n){if(!t)return null;if(typeof t!="string")return t[n];let o=Bo(e,n);return!o||t==="transparent"?null:t==="borderStrong"?o.borderStrong??Wn(o.border,o.text,.5):o[t]??null}function ll(e,t,n,o){let s=e.tokens.elements?.[t];if(!s||s.hide||!e.tokens.themes[n])return null;let r=s.fill?.layers??[],i=r.flatMap(d=>d.kind==="gradient"?[d.gradient]:[]),l=r.some(d=>d.kind==="image");if(!s.color&&!s.fill?.color&&!i.length&&!s.textGradient)return null;let a=l?[]:i.length?i.flatMap(d=>on(d).map(u=>u.color)):s.fill?.color?[Si(e,s.fill.color,n)]:[],c=a.length&&a.every(Boolean)?a:o?.behind?[o.behind]:[];if(!c.length)return null;if(s.textGradient){let d=on(s.textGradient).map(u=>({fg:u.color,ratio:Math.min(...c.map(h=>it(u.color,h)))})).sort((u,h)=>u.ratio-h.ratio)[0];return{ratio:d.ratio,fg:d.fg,bgs:c,letters:!0}}let p=s.color?Si(e,s.color,n):o?.color||Bo(e,n).text;return p?{ratio:Math.min(...c.map(d=>it(p,d))),fg:p,bgs:c}:null}function Ev(e){let t=[];for(let n of["light","dark"])for(let o of Object.keys(e.tokens.elements??{})){let s=ll(e,o,n);s&&s.ratio<Kt&&t.push({check:"contrast",severity:"advice",message:`${n} theme: element ${o} text on its fill is ${s.ratio.toFixed(2)}:1, needs ${Kt}:1`})}return t}function $v(e){let t=e.tokens.typography;return t.baseSizePx/t.scaleRatio}function Xg(e){let t=$v(e);return t+1e-9<Gg?[{check:"font-floor",message:`Smallest text is ${t.toFixed(2)}px, the floor is ${Gg}px`}]:[]}var Lv=e=>({check:"copyright",severity:"hard",message:e});function Av(e,t,n){let o=vs(e);if(o==="gradient"){let s=e.tokens.backdrop?.gradient?.[t];if(s)return on(s).map((r,i,l)=>({what:i===0?"the gradient's start":i===l.length-1?"the gradient's end":`the gradient's color ${i+1}`,color:r.color}))}if(o==="photo"){let r=`#${Math.round(255*Math.min(1,e.tokens.backgroundDim[t].brightness)).toString(16).padStart(2,"0").repeat(3)}`.toUpperCase();return[{what:"a dark photo",color:"#000000",photo:!0},{what:"a light photo",color:r,photo:!0}]}return[{what:"the page background",color:n}]}function Kg(e){let t=[],n=[...["light","dark"].map(o=>({label:o,base:o,own:void 0})),...(e.tokens.themes.extra??[]).map(o=>({label:o.name,base:o.base,own:o.colors}))];for(let{label:o,base:s,own:r}of n){let i=Bo(e,s,r);if(!i)continue;let l=r??e.tokens.themes[s],a=e.tokens.panelOpacity[s].panel;for(let c of Av(e,s,l.background)){let p=Wn(c.color,l.panel??l.surface,a);for(let[d,u]of[["words",i.text],["links",i.link]]){let h=it(u,p);if(h<Kt){let f=c.what==="the page background"?"the page panel":`the page panel over ${c.what}`,m=`${o} theme: Jcink's copyright ${d} on ${f} are ${h.toFixed(2)}:1, need ${Kt}:1`;t.push(c.photo?{check:"copyright",severity:"soft",message:`${m}. Check it over the real photo`}:Lv(m))}}}}return t}var Yg=/^#[0-9a-f]{6}$/,Mv=e=>Yg.test(e);function cl(e){let t=e.trim().toLowerCase();return t.startsWith("#")||(t=`#${t}`),/^#[0-9a-f]{3}$/.test(t)&&(t=`#${t[1]}${t[1]}${t[2]}${t[2]}${t[3]}${t[3]}`),Yg.test(t)?t:null}function qg(e){let t=parseInt(e.slice(1),16),n=(t>>16&255)/255,o=(t>>8&255)/255,s=(t&255)/255,r=Math.max(n,o,s),i=r-Math.min(n,o,s),l=0;return i&&(r===n?l=(o-s)/i%6:r===o?l=(s-n)/i+2:l=(n-o)/i+4,l*=60,l<0&&(l+=360)),{h:l,s:r?i/r:0,v:r}}function dl(e,t,n){let o=s=>{let r=(s+e/60)%6;return Math.round((n-n*t*Math.max(0,Math.min(r,4-r,1)))*255)};return`#${[o(5),o(3),o(1)].map(s=>s.toString(16).padStart(2,"0")).join("")}`}function Tv(e,t=7){let n=js(e);return Array.from({length:t},(o,s)=>oa({...n,l:92-77*s/(t-1)}))}function Ov(){try{let e=localStorage.getItem("musewith-brief"),t=e?JSON.parse(e).palette:[];return Array.isArray(t)?t.filter(n=>typeof n=="string"&&Mv(n)).slice(0,12):[]}catch{return[]}}var St=(e,t={},n)=>{let o=document.createElement(e);for(let[s,r]of Object.entries(t))o.setAttribute(s,r);return n!==void 0&&(o.textContent=n),o},pl=null;function xs(e){let t=cl(e.value)??"#000000",n=qg(t),o=St("div",{class:"cp"}),s=St("button",{type:"button",class:"cp-button","aria-expanded":"false","aria-label":`${e.label}: ${t}. Change color`}),r=St("span",{class:"cp-chip","aria-hidden":"true"}),i=St("span",{class:"cp-code"});s.append(r,i);let l=St("div",{class:"cp-panel",role:"group","aria-label":`${e.label} color`});l.hidden=!0,o.append(s,l);let a=St("div",{class:"cp-square",role:"slider",tabindex:"0","aria-label":"Shade: left to right is color strength, top to bottom is brightness"}),c=St("span",{class:"cp-dot","aria-hidden":"true"});a.append(c);let p=St("input",{type:"range",min:"0",max:"359",step:"1",class:"cp-hue","aria-label":"Hue"}),d=St("input",{type:"text",class:"cp-hex",maxlength:"7",spellcheck:"false",autocomplete:"off","aria-label":"Hex code"}),u=St("div",{class:"cp-tools"});u.append(d);let h=window.EyeDropper;if(h){let L=St("button",{type:"button",class:"cp-small"},"Pick from screen");L.addEventListener("click",()=>{new h().open().then(U=>{let X=cl(U.sRGBHex);X&&v(X)}).catch(()=>{})}),u.append(L)}let f=St("div",{class:"cp-swatches",role:"list","aria-label":"Lighter and darker"}),m=St("div",{class:"cp-reuse"}),g=St("p",{class:"cp-contrast","aria-live":"polite"}),w=St("button",{type:"button",class:"cp-small cp-done"},"Done");l.append(a,p,u,St("p",{class:"cp-head"},"Lighter and darker"),f,m,g,w);let y=(L,U)=>{let X=St("button",{type:"button",class:"cp-swatch",role:"listitem",title:`${U} ${L}`,"aria-label":`${U} ${L}`});return X.style.background=L,L===t&&X.setAttribute("aria-current","true"),X.addEventListener("click",()=>v(L)),X};function b(L=!1){r.style.background=t,i.textContent=t,s.setAttribute("aria-label",`${e.label}: ${t}. Change color`),a.style.background=`linear-gradient(to top, #000, transparent), linear-gradient(to right, #fff, ${dl(n.h,1,1)})`,c.style.left=`${n.s*100}%`,c.style.top=`${(1-n.v)*100}%`,c.style.background=t,a.setAttribute("aria-valuetext",`${Math.round(n.s*100)}% strength, ${Math.round(n.v*100)}% brightness`),L||(p.value=String(Math.round(n.h))),document.activeElement!==d&&(d.value=t),f.replaceChildren(...Tv(t).map((X,ce)=>y(X,ce<3?"Lighter":ce>3?"Darker":"Middle")));let U=e.against?.();if(U){let X=it(t,U.hex);g.textContent=`Against ${U.label}: ${X.toFixed(1)} to 1. ${X>=4.5?"Easy to read.":X>=3?"Fine for big text only.":"Hard to read."}`,g.className=`cp-contrast ${X>=4.5?"cp-ok":"cp-low"}`}else g.textContent=""}function v(L,U){t=L,n=U??qg(L),b(!!U),e.onInput(t)}function x(){m.replaceChildren();let L=[["Your skin's colors",e.palette?.()??[]],["Your mood colors",Ov().map(U=>({label:"Mood color",hex:U}))]];for(let[U,X]of L){let ce=new Set,Ce=X.flatMap(M=>{let B=cl(M.hex);return!B||ce.has(B)?[]:(ce.add(B),[{label:M.label,hex:B}])});if(!Ce.length)continue;let be=St("div",{class:"cp-swatches",role:"list","aria-label":U});be.append(...Ce.map(M=>y(M.hex,M.label))),m.append(St("p",{class:"cp-head"},U),be)}}let S=L=>{let U=a.getBoundingClientRect(),X=Math.min(1,Math.max(0,(L.clientX-U.left)/U.width)),ce=1-Math.min(1,Math.max(0,(L.clientY-U.top)/U.height)),Ce={h:n.h,s:X,v:ce};v(dl(Ce.h,X,ce),Ce)};a.addEventListener("pointerdown",L=>{a.setPointerCapture(L.pointerId),S(L)}),a.addEventListener("pointermove",L=>{a.hasPointerCapture(L.pointerId)&&S(L)}),a.addEventListener("keydown",L=>{let U=L.shiftKey?.1:.02,X={...n};if(L.key==="ArrowLeft")X.s=Math.max(0,X.s-U);else if(L.key==="ArrowRight")X.s=Math.min(1,X.s+U);else if(L.key==="ArrowUp")X.v=Math.min(1,X.v+U);else if(L.key==="ArrowDown")X.v=Math.max(0,X.v-U);else return;L.preventDefault(),v(dl(X.h,X.s,X.v),X)}),p.addEventListener("input",()=>{let L={...n,h:Number(p.value)};v(dl(L.h,L.s,L.v),L)}),d.addEventListener("input",()=>{let L=cl(d.value);d.setAttribute("aria-invalid",L?"false":"true"),L&&L!==t&&v(L)}),d.addEventListener("blur",()=>{d.value=t,d.setAttribute("aria-invalid","false")});let A=()=>{l.hidden=!0,s.setAttribute("aria-expanded","false"),pl===A&&(pl=null)};return s.addEventListener("click",()=>{if(!l.hidden)return A();pl?.(),pl=A,x(),b(),l.hidden=!1,s.setAttribute("aria-expanded","true"),e.onOpen?.()}),w.addEventListener("click",()=>{A(),s.focus()}),l.addEventListener("keydown",L=>{L.key==="Escape"&&(A(),s.focus())}),b(),o}var ks=(e,t,n)=>Math.max(t,Math.min(n,e));function Ss(e,t,n){let o=js(e);return oa({l:t(o.l),a:o.a*n,b:o.b*n})}function Jg(e,t){let n=t==="dark",o=n?.8:.6,s=js(e.background).l,r=n?ks(100-s,6,16):ks(100-s,92,97),i=p=>Math.abs(js(p).l-s),l={...e};l.background=Ss(e.background,()=>r,o);for(let p of["surface","panel"]){let d=e[p];d&&(l[p]=Ss(d,()=>n?ks(r+i(d)*1.2,r,26):ks(r+i(d)*1.2,r,100),o))}for(let p of["surfaceAlt","card"]){let d=e[p];d&&(l[p]=Ss(d,()=>n?ks(r+i(d)*1.2,r+3,30):ks(r-i(d)*.4,82,r-3),o))}let a=(p,d)=>u=>ks(100-u,p,d);l.border=Ss(e.border,n?a(22,40):a(72,88),o),e.borderStrong&&(l.borderStrong=Ss(e.borderStrong,n?a(32,58):a(55,78),o)),l.text=Ss(e.text,n?a(82,94):a(8,22),o),l.textMuted=Ss(e.textMuted,n?a(62,76):a(34,48),o);let c=[l.background,l.surface,l.surfaceAlt,l.panel,l.card].filter(p=>!!p);return l.text=Vs(l.text,c,7),l.textMuted=Vs(l.textMuted,c,4.5),l.link=Vs(e.link,c,4.5),l.accent=Vs(e.accent,[l.background,l.surface],3),l.onAccent=Vs(e.onAccent,[l.accent],4.5),l}var Rv={300:"Light",400:"Regular",500:"Medium",600:"Semibold",700:"Bold",800:"Extra bold",900:"Black"},Ad={header:"Header",navigation:"Navigation",index:"Forum index",postRow:"Posts",profile:"Profile",topicList:"Topic list",memberList:"Member list",boardStats:"Board stats"},Cs={skin:"Whole skin",header:"Wrapper: header and menu",index:"Forum rows and stats",topics:"Topic rows",posts:"Post rows and mini profiles",profile:"Profile",members:"Member list rows"},_v={index:"index",topics:"forum",posts:"topic",profile:"profile",members:"members"},Qg={header:"header",navigation:"header",index:"index",boardStats:"index",topicList:"topics",postRow:"posts",profile:"profile",memberList:"members"},Rn={background:"Page background",surface:"Panels",surfaceAlt:"Boxes",text:"Text",textMuted:"Quiet text",accent:"Accent",onAccent:"Text on accent",link:"Links",border:"Borders",panel:"Large panel tint",card:"Card tint",borderStrong:"Strong lines"},e0=["background","surface","surfaceAlt","text","textMuted","accent","onAccent","link","border"],t0=["panel","card","borderStrong"],Pv={background:"text",surface:"text",surfaceAlt:"text",panel:"text",card:"text",text:"surface",textMuted:"surface",link:"surface",accent:"onAccent",onAccent:"accent"},Iv={text:"text",textMuted:"text",link:"text",onAccent:"text",border:"line",borderStrong:"line"},zv={forums:"Forums",posts:"Posts",profile:"Profile",topics:"Topics",members:"Members",stats:"Stats"},Nv={above:"Above the header",below:"Under the header",tworows:"Two rows",collapsible:"Open, can close",toggle:"Closed, opens on tap",all:"All shown, one after another",tabs:"Tabs, one at a time",fold:"Each folds open and shut",click:"On a tap or click",hover:"Under the pointer",board:"Board panel open",shut:"Shut until tapped"},ul=e=>e===!0?"On":e===!1?"Off":String(e).replace(/[-_]/g," ").replace(/^./,t=>t.toUpperCase());function R(e,t={},n){let o=document.createElement(e);for(let[s,r]of Object.entries(t))o.setAttribute(s,r);return n!==void 0&&(o.textContent=n),o}function et(e,t={},n){let o=document.createElement(e);for(let[s,r]of Object.entries(t))o.setAttribute(s,r);return n!==void 0&&(o.textContent=n),o}var Fv=0;function Q(e,t,n){let o=R("div",{class:"tune-row"});o.dataset.find=t;let s=n.matches("wa-select, wa-slider, wa-switch")?n:n.querySelector(":scope > wa-select, :scope > wa-slider, :scope > wa-switch");if(s?.tagName==="WA-SWITCH")s.textContent=t;else if(s)s.setAttribute("label",t);else{let r=`tune-${++Fv}`;(n.matches("input, select")?n:n.querySelector("input, select")??n).id=r,o.append(R("label",{for:r},t))}return o.append(n),e.append(o),o}var Md="(max-width: 699px)",qt="__none";function Me(e,t,n){let o=e[0]?.value===""&&e[0].label.endsWith("\u2026")?e[0].label:"",s=et("wa-select",{size:"small"});o&&s.setAttribute("placeholder",o);for(let i of o?e.slice(1):e)s.append(et("wa-option",{value:i.value||qt},i.label));return(i=>{let l=i||(o?"":qt);s.setAttribute("value",l),s.value=l})(t),s.addEventListener("change",()=>n(s.value===qt?"":s.value)),s}function ot(e,t,n,o,s,r){let i=R("span",{class:"tune-slider"}),l=et("wa-slider",{min:String(e),max:String(t),step:String(n),value:String(o),size:"small"}),a=R("input",{type:"number",min:String(e),max:String(t),step:String(n),class:"tune-num","aria-label":"Type a number"}),c=R("output",{}),p=(String(n).split(".")[1]??"").length,d=u=>{let h=s(u),f=h.match(/^-?[\d.]+\s*([a-z%°]*)$/i);c.textContent=f?f[1]:h};return a.value=String(o),d(o),l.addEventListener("input",()=>{let u=Number(l.value);a.value=String(u),d(u),r(u)}),a.addEventListener("change",()=>{let u=Number(a.value);if(!Number.isFinite(u)||a.value.trim()===""){a.value=String(l.value);return}let h=Number((Math.round((Math.min(t,Math.max(e,u))-e)/n)*n+e).toFixed(p));a.value=String(h),l.value=h,d(h),r(h)}),i.append(l,a,c),i}function Es(e,t){let n=et("wa-switch",{size:"small"});return e&&n.setAttribute("checked",""),n.checked=e,n.addEventListener("change",()=>t(n.checked)),n}function n0(e,t,n,o){let s=et("wa-button",{size:"small",appearance:"outlined",class:"tune-icon-btn",title:t});return s.append(et("wa-icon",{name:e,label:t})),s.disabled=n,s.addEventListener("click",o),s}function Ci(e,t,n,o){let s=et("wa-details",{class:e,summary:t,appearance:"plain"});return n&&s.setAttribute("open",""),o&&(s.addEventListener("wa-show",r=>r.target===s&&o(!0)),s.addEventListener("wa-hide",r=>r.target===s&&o(!1))),s}function Ei(e,t,n,o){let s=R("div",{class:"tune-grad"}),r=R("div",{class:"tune-grad-strip",role:"img","aria-label":"How the gradient looks"});r.style.background=ws({...t,shape:"linear",angle:90}),s.append(r);let i=(a,c)=>{a.stops=c.map(d=>({color:d.color,at:Math.round(d.at)}));let p=on(a);a.from=p[0].color,a.to=p[p.length-1].color},l=on(t);if(l.forEach((a,c)=>{let p=R("div",{class:"tune-grad-stop"}),d=`Color ${c+1}`;p.append(R("span",{class:"tune-grad-name"},d),xs({label:d,value:a.color,palette:o,onInput:h=>n(f=>{let m=on(f);m[c].color=h,i(f,m)})}));let u=ot(0,100,1,a.at,h=>`${Math.round(h)}%`,h=>n(f=>{let m=on(f);m[c].at=h,i(f,m)}));if(u.classList.add("tune-grad-at"),p.append(u),l.length>2){let h=R("button",{type:"button",class:"pv-btn tune-small"},"Remove");h.setAttribute("aria-label",`Remove ${d.toLowerCase()}`),h.addEventListener("click",()=>n(f=>{let m=on(f);m.splice(c,1),i(f,m)},!0)),p.append(h)}s.append(p)}),l.length<Mp){let a=R("button",{type:"button",class:"pv-btn tune-small"},"Add a color");a.addEventListener("click",()=>n(c=>{let p=on(c),d=0;for(let m=1;m<p.length;m++)p[m].at-p[m-1].at>p[d+1].at-p[d].at&&(d=m-1);let u=p[d],h=p[d+1],f=[1,3,5].map(m=>Math.round((parseInt(u.color.slice(m,m+2),16)+parseInt(h.color.slice(m,m+2),16))/2).toString(16).padStart(2,"0"));p.splice(d+1,0,{color:`#${f.join("")}`,at:(u.at+h.at)/2}),i(c,p)},!0)),s.append(a)}Q(s,"Shape",Me([{value:"linear",label:"In a line"},{value:"radial",label:"In circles from a point"},{value:"conic",label:"Sweeping around a point"}],t.shape,a=>n(c=>c.shape=a,!0))),t.shape!=="radial"&&Q(s,t.shape==="conic"?"Starting angle":"Direction",ot(0,360,1,t.angle,a=>`${Math.round(a)}\xB0`,a=>n(c=>c.angle=Math.round(a)))),t.shape!=="linear"&&(Q(s,"Center, left to right",ot(0,100,1,t.x??50,a=>`${Math.round(a)}%`,a=>n(c=>c.x=Math.round(a)))),Q(s,"Center, top to bottom",ot(0,100,1,t.y??50,a=>`${Math.round(a)}%`,a=>n(c=>c.y=Math.round(a))))),e.append(s)}function o0(e,t){let n={},o=new Set,s="skin",r="",i=new Set,l=new Set,a=matchMedia("(min-width: 1100px)");a.addEventListener("change",()=>As());let c=matchMedia(Md);c.addEventListener("change",()=>As());let p=null,d=null,u=null,h=null;function f($,C,N,O){let T=`${s}:${C}`,z=o.has(T)||!l.has(s)&&!$.querySelector("wa-details.tune-group");z&&o.add(T);let Z=Ci("tune-group",C,z,K=>K?o.add(T):o.delete(T));return O&&Z.append(R("p",{class:"tune-also"},`Also changes: ${O}.`)),N&&Z.append(R("p",{class:"tune-note"},N)),$.append(Z),Z}function m($,C,N){let O=et("wa-select",{size:"small",value:$||qt});C&&O.append(et("wa-option",{value:qt},typeof C=="string"?C:"Same as body text"));let T=t.fonts.some(z=>z.fonts.includes($??""));$&&!T&&O.append(et("wa-option",{value:$},$));for(let z of t.fonts){O.append(R("small",{},z.label));for(let Z of z.fonts)O.append(et("wa-option",{value:Z},Z))}return O.value=$||qt,O.addEventListener("change",()=>N(O.value===qt?"":O.value)),O}let g=!1;function w(){if(g)return;g=!0;let $=t.fonts.flatMap(O=>O.fonts),C=[...new Set($.join(""))].join(""),N=document.createElement("link");N.rel="stylesheet",N.href=`https://fonts.googleapis.com/css2?${$.map(O=>`family=${encodeURIComponent(O).replace(/%20/g,"+")}`).join("&")}&text=${encodeURIComponent(C)}&display=swap`,document.head.append(N)}function y($,C,N){let O=R("div",{class:"tune-words",role:"toolbar","aria-label":"Words"}),T=et("wa-select",{size:"small",value:$.font||qt,class:"tune-words-font","aria-label":"Font"});T.append(et("wa-option",{value:qt},"The layout's font"));for(let he of t.fonts){T.append(R("small",{},he.label));for(let ae of he.fonts){let Ve=et("wa-option",{value:ae},ae);Ve.style.fontFamily=`"${ae}", system-ui, sans-serif`,T.append(Ve)}}$.font&&!t.fonts.some(he=>he.fonts.includes($.font))&&T.append(et("wa-option",{value:$.font},$.font)),T.value=$.font||qt,$.font&&(T.style.fontFamily=`"${$.font}", system-ui, sans-serif`),T.addEventListener("wa-show",w),T.addEventListener("pointerenter",w,{once:!0}),T.addEventListener("focusin",w,{once:!0}),T.addEventListener("change",()=>N(he=>he.font=T.value===qt?void 0:T.value,!0)),O.append(T);let z=R("div",{class:"tune-words-strip"}),Z=(he,ae,Ve,rt)=>{let bt=et("wa-button",{size:"small",appearance:Ve?"accent":"outlined",variant:Ve?"brand":"neutral",class:"tune-icon-btn",title:ae});return bt.setAttribute("aria-pressed",String(Ve)),bt.append(et("wa-icon",{name:he,label:ae})),bt.addEventListener("click",rt),bt},K=et("wa-button-group",{label:"Bold, italic, underline"}),F=($.weight??C.weight)>=600;K.append(Z("text-b","Bold",F,()=>N(he=>he.weight=F?400:700,!0)),Z("text-italic","Italic",$.italic===!0,()=>N(he=>he.italic=$.italic?void 0:!0,!0)),Z("text-underline","Underline",$.underline===!0,()=>N(he=>he.underline=$.underline?void 0:!0,!0))),z.append(K);let _=et("wa-select",{size:"small",value:$.case??qt,class:"tune-words-case","aria-label":"Letters",title:"Letters"});_.append(et("wa-option",{value:qt},"Aa"));for(let[he,ae]of Object.entries(Bp))_.append(et("wa-option",{value:he},ae));_.value=$.case??qt,_.addEventListener("change",()=>N(he=>he.case=_.value===qt?void 0:_.value,!0)),z.append(_);let j=et("wa-button-group",{label:"Line up"});for(let[he,ae]of[["left","text-align-left"],["center","text-align-center"],["right","text-align-right"],["justify","text-align-justify"]]){let Ve=$.align===he;j.append(Z(ae,`Line up: ${Dp[he]}`,Ve,()=>N(rt=>rt.align=Ve?void 0:he,!0)))}z.append(j);let q=$.size??(Math.round(C.size)||16),oe=R("span",{class:"tune-words-size",role:"group","aria-label":"Text size"}),ee=R("output",{"aria-live":"polite"},`${q} px`);$.size===void 0&&ee.classList.add("tune-unset-out");let pe=he=>N(ae=>ae.size=Math.min(Rr[1],Math.max(Rr[0],q+he)),!0);if(oe.append(n0("minus","Smaller text",q<=Rr[0],()=>pe(-1)),ee,n0("plus","Bigger text",q>=Rr[1],()=>pe(1))),z.append(oe),O.append(z),$.size!==void 0||$.font||$.weight!==void 0||$.italic!==void 0||$.underline!==void 0||$.case||$.align){let he=R("button",{type:"button",class:"tune-link"},"Words back to the layout's own");he.addEventListener("click",()=>N(ae=>{for(let Ve of["size","font","weight","italic","underline","case","align"])delete ae[Ve]},!0)),O.append(he)}return O}function b($,C){let N=R("section",{class:"tune-inspect","aria-label":"The element you picked"}),O=N,T={layout:R("div",{class:"tune-inspect-pane",role:"tabpanel",id:"tune-pane-layout"}),style:R("div",{class:"tune-inspect-pane",role:"tabpanel",id:"tune-pane-style"})},z=o.has("insp-tab:style")||C.phone&&!o.has("insp-tab:layout")?"style":"layout",Z=(I,D,ne=T.style)=>{let re=`insp:${I}`,le=Ci("tune-inspect-group",I,o.has(re)||D&&!o.has(`!${re}`),P=>{o.delete(P?`!${re}`:re),o.add(P?re:`!${re}`)});return ne.append(le),O=le,le},K=R("div",{class:"tune-inspect-head"}),F=C.name.indexOf(": "),_=R("div");_.append(R("h3",{},F>0?C.name.slice(0,F):C.name)),F>0&&_.append(R("p",{class:"tune-note tune-inspect-what"},C.name.slice(F+2))),K.append(_);let j=R("button",{type:"button",class:"pv-btn"},"Done");j.addEventListener("click",()=>t.pick?.(null)),K.append(j),O.append(K);let q=R("div",{class:"tune-inspect-tabs",role:"tablist","aria-label":"Settings for it"});for(let[I,D]of[["layout","Layout"],["style","Style"]]){let ne=R("button",{type:"button",role:"tab",id:`tune-tab-${I}`,"aria-controls":`tune-pane-${I}`,"aria-selected":String(I===z)},D);ne.tabIndex=I===z?0:-1,ne.addEventListener("click",()=>{o.delete("insp-tab:layout"),o.delete("insp-tab:style"),o.add(`insp-tab:${I}`);for(let[re,le]of Object.entries(T))le.hidden=re!==I;for(let re of q.querySelectorAll("[role=tab]")){let le=re===ne;re.setAttribute("aria-selected",String(le)),re.tabIndex=le?0:-1}}),ne.addEventListener("keydown",re=>{if(re.key!=="ArrowLeft"&&re.key!=="ArrowRight")return;let le=q.querySelector(`[role=tab]:not(#${ne.id})`);le.click(),le.focus()}),q.append(ne)}N.append(q);for(let[I,D]of Object.entries(T))D.setAttribute("aria-labelledby",`tune-tab-${I}`),D.hidden=I!==z,N.append(D);if(O=T.layout,!C.phone&&C.piece){let[I,D,...ne]=C.piece.split("/"),re=ne.join("/"),le=t.parts.find(te=>te.id===t.spec().parts[I]?.part),P=le?.slots?.[D],H=le?`${le.id}/${D}`:"";if(le&&Ps(D)&&(!P||t.spec().layout?.canvases?.[H]||t.lib.canvases?.[H])){let te=R("div",{class:"tune-inspect-place"});te.append(R("p",{class:"tune-inspect-sub"},D===ht?"Where it sits in the header":`Where it sits in the ${nt(I)}: ${Nn[D].toLowerCase()}`)),Ig(te,{section:I,slot:D,id:re},{spec:t.spec,dispatch:xe=>t.dispatch(xe)},t.lib,{shade:U,shaded:X,headerImage:{get:()=>t.spec().images.header??"",set:xe=>xe&&!/^https:\/\/[^\s"'<>()]+$/.test(xe)?"That address won't work. It must start with https:// and have no spaces, quotes or brackets.":(t.change(je=>{xe?je.images.header=xe:delete je.images.header},!0),null)}});let me=D===ht?[]:t.splitParts?.(C.piece)??[];if(me.length){let xe=C.piece,je=R("button",{type:"button",class:"pv-btn"},"Split into pieces");je.addEventListener("click",()=>t.splitPiece?.(xe)),te.append(R("p",{class:"tune-note"},`Split it into ${me.join(", ")}, so each moves on its own.`),je)}T.layout.append(te)}if(P){let te=R("div",{class:"tune-inspect-place"});te.append(R("p",{class:"tune-inspect-sub"},`Where it sits in ${P.label.replace(/^The /,"the ")}`)),L(te,I,D,P,re);let me=R("button",{type:"button",class:"tune-link"},`Every piece in ${P.label.replace(/^The /,"the ")}`);me.addEventListener("click",()=>{let Ne=Qg[I];Ne&&(s=Ne),o.add(`${s}:Layout`),As(),e.querySelector(".tune-area")?.scrollIntoView({block:"start"})}),te.append(me);let xe=t.splitParts?.(C.piece)??[];if(xe.length){let Ne=C.piece,Oe=R("button",{type:"button",class:"pv-btn"},"Split into pieces");Oe.addEventListener("click",()=>t.splitPiece?.(Ne)),te.append(R("p",{class:"tune-note"},`Split it into ${xe.join(", ")}, so each moves on its own.`),Oe)}T.layout.append(te);let je=bn(t.spec(),t.lib).parts[t.spec().parts[I].part]?.slots[D]?.template,Fe=jn(I,je??""),De=R("details",{class:"tune-inspect-layers",open:""});De.append(R("summary",{},"Layers")),xd(De,Fe,{spec:t.spec,dispatch:Ne=>t.dispatch(Ne),select:Ne=>Ne&&t.selectPiece?.(Ne),selected:()=>C.piece??null},bn(t.spec(),t.lib)),T.layout.append(De)}}let oe=C.address,ee=t.spec().tokens.elements?.[oe]??{},pe=t.theme(),he=t.spec().tokens.themes[pe],ae=(I,D=!1)=>t.change(ne=>{let re=ne.tokens.elements??={},le=re[oe]??={};I(le);for(let P of Object.keys(le))le[P]===void 0&&delete le[P];Object.keys(le).length||delete re[oe],Object.keys(re).length||delete ne.tokens.elements},D),Ve=I=>I===""?void 0:I;if(Q(T.layout,"Hide it",Es(!!ee.hide,I=>ae(D=>D.hide=I||void 0))),C.phone&&C.piece){let[I,D,...ne]=C.piece.split("/");Ps(D)&&zg(T.style,{section:I,slot:D,id:ne.join("/")},{spec:t.spec,dispatch:re=>t.dispatch(re)},t.lib)}if(C.phone&&(T.layout.append(R("p",{class:"tune-note"},"Dragging and resizing need a tablet or computer. Here you can hide pieces, hide them on phones, change their phone order, copy and delete.")),C.piece)){let[I,D]=C.piece.split("/"),ne=bn(t.spec(),t.lib).parts[t.spec().parts[I]?.part??""]?.slots[D]?.template;if(ne){let re=R("details",{class:"tune-inspect-layers",open:""});re.append(R("summary",{},"Layers")),xd(re,jn(I,ne),{spec:t.spec,dispatch:le=>t.dispatch(le),select:le=>le&&t.selectPiece?.(le),selected:()=>C.piece??null,phone:!0},bn(t.spec(),t.lib)),T.layout.append(re)}else if(Ps(D)&&D!==ht&&t.spec().parts[I]){let re=R("details",{class:"tune-inspect-layers",open:""});re.append(R("summary",{},"Layers")),Mg(re,{section:I,slot:D,part:t.spec().parts[I].part},{spec:t.spec,dispatch:le=>t.dispatch(le),select:le=>le&&t.selectPiece?.(le),selected:()=>C.piece??null,phone:!0},t.lib),T.layout.append(re)}}let rt=(I,D,ne,re)=>{let le=D===void 0?"":typeof D=="string"?D:"own";Q(O,I,Me([{value:"",label:"The layout's own"},...Object.entries(fn).map(([P,H])=>({value:P,label:H.label})),{value:"own",label:"A color of my own"}],le,P=>ae(H=>{if(P==="own"){let te=/^#[0-9a-f]{6}$/i.test(ne)?ne.toLowerCase():he.accent;re(H,{light:te,dark:te})}else re(H,Ve(P))},!0))),D&&typeof D!="string"&&Q(O,`${I}, ${pe} theme`,xs({label:I,value:D[pe],palette:ce,onInput:P=>ae(H=>re(H,{...D,[pe]:P}))}))};Z("Colors",!1),C.now.words!==!1&&rt("Text color",ee.color,C.now.color,(I,D)=>I.color=D),O.append(R("p",{class:"tune-note"},/ornament/i.test(C.name)?t.spec().tokens.ornament.family==="none"&&!/^Ornament (line|centerpiece|mark|corner)/.test(C.name)?"Pick an ornament style in Whole skin, Ornaments, and the motif shows here. It shows in its Fill color.":"The ornament shows in its Fill color. Pick it under Fill.":"The fill, its gradients and pictures are under Fill."));let bt=R("div",{class:"tune-warnings","aria-live":"polite"});O.append(bt),d=()=>{if(bt.textContent="",C.now.words===!1)return;let I=t.spec(),D=t.theme(),ne=ll(I,oe,D,C.seen?.theme===D?C.seen:void 0);if(!ne)return;let re=ne.ratio.toFixed(2);if(ne.ratio>=Kt){bt.append(R("p",{class:"tune-ok"},`Easy to read: ${re} to 1.`));return}bt.append(R("p",{class:"tune-warn-head"},`This text may be hard to read: ${re} to 1. Easy reading starts at 4.5 to 1. A fix is recommended, not required.`));let le=I.tokens.elements?.[oe]??{},P=D==="light"?"dark":"light",H=(Ne,Oe)=>{let Ze=I.tokens.themes[P]?Si(I,Ne,P):null;return D==="light"?{light:Oe,dark:Ze??Oe}:{light:Ze??Oe,dark:Oe}},te=R("div",{class:"tune-choices",role:"group","aria-label":"Ways to make it easier to read"}),me=new Set,xe=(Ne,Oe,Ze,It)=>{if(!Oe||me.has(Ne+Oe+Ze))return;me.add(Ne+Oe+Ze);let Qt=R("button",{type:"button",class:"tune-choice"}),Wo=R("span",{class:"tune-sample","aria-hidden":"true"},"Aa");Wo.style.color=Oe,Wo.style.background=Ze,Qt.append(Wo,R("span",{},Ne)),Qt.addEventListener("click",()=>ae(It,!0)),te.append(Qt)},je=ne.bgs[0],Fe=ne.bgs.every(Ne=>it(Ne,"#000000")<it(Ne,"#ffffff"));if(ne.letters){bt.append(R("p",{class:"tune-note"},"The hardest part is the gradient color "+ne.fg+". Move that color in Text effects, or keep it as it is."));return}for(let[Ne,Oe,Ze]of[["Darker text","#000000",4.5],["Lighter text","#ffffff",4.5],["Extra clear text",Fe?"#ffffff":"#000000",7]]){let It=ts(ne.fg,ne.bgs,Oe,Ze);It&&xe(Ne,It,je,Qt=>Qt.color=H(le.color,It))}let De=!le.fill?.layers?.length&&le.fill?.color?Si(I,le.fill.color,D):null;if(De){let Ne=it(ne.fg,"#000000")<it(ne.fg,"#ffffff"),Oe=ts(De,[ne.fg],Ne?"#ffffff":"#000000");Oe&&xe(Ne?"Lighter fill":"Darker fill",ne.fg,Oe,Ze=>Ze.fill={...Ze.fill,color:H(le.fill?.color,Oe)})}te.childElementCount&&(bt.append(R("p",{class:"tune-note"},"Pick one, or keep your colors as they are.")),bt.append(te))},d(),Z("Words",!C.now.pic).hidden=C.now.words===!1,T.style.prepend(O),O.append(y(ee,C.now,ae));let vr=(I,D,ne,re,le,P,H)=>{let te=ee[D]??Math.min(re,Math.max(ne,Math.round(P/le)*le)),me=Q(O,I,ot(ne,re,le,te,H,xe=>{me.classList.remove("tune-unset"),ae(je=>je[D]=xe)}));if(ee[D]===void 0)me.classList.add("tune-unset");else{let xe=R("button",{type:"button",class:"tune-link"},"Use the layout's own");xe.addEventListener("click",()=>ae(je=>delete je[D],!0)),me.append(xe)}},yr=Ci("tune-inspect-group tune-more","More word settings",o.has("insp:more"),I=>I?o.add("insp:more"):o.delete("insp:more"));O.append(yr);let xr=O;O=yr,Q(O,"Weight",Me([{value:"",label:"The layout's own"},...[300,400,500,600,700,800,900].map(I=>({value:String(I),label:Rv[I]??String(I)}))],ee.weight?String(ee.weight):"",I=>ae(D=>D.weight=I?Number(I):void 0))),vr("Letter spacing","spacing",-2,20,.5,C.now.spacing,I=>`${I} px`),vr("Line height","lineHeight",.8,3,.05,C.now.lineHeight||1.4,I=>`${I}\xD7`),O=xr;let kr=Ci("tune-inspect-group tune-more","Text effects",o.has("insp:fx")||!!(ee.textGradient||ee.stroke||ee.textShadow),I=>I?o.add("insp:fx"):o.delete("insp:fx"));O.append(kr),O=kr,Q(O,"Gradient letters",Es(!!ee.textGradient,I=>ae(D=>{I?D.textGradient={from:he.accent,to:he.text,angle:90,shape:"linear",stops:[{color:he.accent,at:0},{color:he.text,at:100}]}:delete D.textGradient},!0))),ee.textGradient&&(O.append(R("p",{class:"tune-note"},"Check it in both themes. Every color of the gradient has to read well on what sits behind it.")),Ei(O,ee.textGradient,(I,D)=>ae(ne=>I(ne.textGradient),D),ce));let Ct=ee.stroke?.width??0;if(Q(O,"Outline",ot(0,jp,.5,Ct,I=>I?`${I} px`:"None",I=>ae(D=>{I?D.stroke={width:I,color:D.stroke?.color??"text"}:delete D.stroke},!!I!=!!Ct))),ee.stroke&&rt("Outline color",ee.stroke.color,he.text,(I,D)=>I.stroke={width:I.stroke?.width??1,color:D??"text"}),Q(O,"Text shadow",Me([{value:"",label:"None"},...Object.entries(Hp).map(([I,D])=>({value:I,label:D}))],ee.textShadow??"",I=>ae(D=>D.textShadow=Ve(I)))),O=xr,C.now.pic){if(Z("Picture",!0),Q(O,"Shape",Me([{value:"",label:"The layout's own"},...Object.entries(Gp).map(([I,D])=>({value:I,label:D}))],ee.ratio??"",I=>ae(D=>D.ratio=Ve(I),!0))),!C.now.framed){let I=Math.round(Math.min(so[1],Math.max(so[0],C.now.width||200))),D=ee.box?.w&&ee.box.w!=="auto"&&"px"in ee.box.w?ee.box.w.px:void 0,ne=Q(O,"Width",ot(so[0],so[1],1,D??I,re=>`${re} px`,re=>{ne.classList.remove("tune-unset"),ae(le=>le.box={...le.box,w:{px:re}})}));if(D===void 0)ne.classList.add("tune-unset");else{let re=R("button",{type:"button",class:"tune-link"},"Use the layout's own");re.addEventListener("click",()=>ae(le=>{let{w:P,...H}=le.box??{};le.box=Object.keys(H).length?H:void 0},!0)),ne.append(re)}}Q(O,"What stays in view",Me([{value:"",label:"The layout's own"},...Object.entries(Zp).map(([I,D])=>({value:I,label:D}))],ee.focus??"",I=>ae(D=>D.focus=Ve(I),!0))),O.append(R("p",{class:"tune-note"},"On phones a picture never runs wider than the screen. Images of any size are trimmed to fit the shape.")),T.style.prepend(O)}if(O=Hg({el:R,row:Q,select:Me,slider:ot,checkbox:Es,group:(I,D)=>Z(I,D),color:(I,D,ne,re)=>rt(I,D,ne,re),gradient:(I,D,ne)=>Ei(I,D,ne,ce)},{now:ee,seen:{padX:C.now.padX,padY:C.now.padY,radius:C.now.radius,width:C.now.width},roles:{accent:he.accent,surface:he.surface,text:he.text,border:he.border},set:ae,guarded:!!C.now.guard,framed:!!C.now.framed,shape:/^sh-/.test(oe),memo:o,id:oe}),Q(O,"Edge shape",Me([{value:"",label:"Straight (the layout's own)"},...Object.entries(Vp).map(([I,D])=>({value:I,label:D}))],ee.edge?.shape??"",I=>ae(D=>{I?D.edge={shape:I,side:D.edge?.side??"bottom",size:D.edge?.size??12}:delete D.edge},!0))),ee.edge){let I=ee.edge;Q(O,"Shaped side",Me(Object.entries(Wp).map(([D,ne])=>({value:D,label:ne})),I.side,D=>ae(ne=>ne.edge={...I,side:D}))),Q(O,"Edge size",ot(Bl[0],Bl[1],1,I.size,D=>`${D} px`,D=>ae(ne=>ne.edge={...ne.edge,size:D}))),O.append(R("p",{class:"tune-note"},"The shape trims the box's own edge, its shadow included. Room for it is added inside, so the words stay clear."))}let Vo=Es(!!ee.shape,I=>ae(D=>{I?D.shape=structuredClone(sr.square.shape):delete D.shape},!0));Vo.classList.add("tune-box-shape"),Q(O,"Draw my own shape",Vo),ee.shape&&O.append(ol(`el:${oe}`,ee.shape,I=>ae(D=>{I?D.shape={points:I.points}:delete D.shape},!0),!1),R("p",{class:"tune-note"},"The shape trims the box, its border and shadow included. Add spacing inside so the words stay clear. An outline needs a drawn shape piece.")),Q(O,"Texture",Me([{value:"",label:"None"},...Object.entries(Up).map(([I,D])=>({value:I,label:D}))],ee.texture?.kind??"",I=>ae(D=>{I?D.texture={kind:I,strength:D.texture?.strength??.12}:delete D.texture},!0))),ee.texture&&Q(O,"Texture strength",ot(3,50,1,Math.round(ee.texture.strength*100),I=>`${I} %`,I=>ae(D=>D.texture={...D.texture,strength:I/100})));{let I=Q(O,"How solid",ot(10,100,5,Math.round((ee.opacity??(C.now.opacity||1))*100),D=>`${D} %`,D=>{I.classList.remove("tune-unset"),ae(ne=>ne.opacity=D/100)}));ee.opacity===void 0&&I.classList.add("tune-unset")}let Sr=R("div",{class:"tune-inspect-foot"});C.parents.length&&Q(Sr,"Pick the box around it",Me([{value:"",label:"Choose a bigger box\u2026"},...C.parents.map(I=>({value:I.address,label:I.name}))],"",I=>I&&t.pick?.(I))),T.layout.append(Sr),N.append(R("p",{class:"tune-note"},"Settings here apply everywhere this shows, like every post's date."));let Pn=R("button",{type:"button",class:"pv-btn tune-fix"},"Use the layout's own look for this element");Pn.disabled=!t.spec().tokens.elements?.[oe],Pn.addEventListener("click",()=>t.change(I=>{delete I.tokens.elements?.[oe],I.tokens.elements&&!Object.keys(I.tokens.elements).length&&delete I.tokens.elements},!0)),N.append(Pn),$.append(N)}function v($,C,N,O){let T=[],z=Ld.filter(([pe])=>pe===$).map(([,pe])=>pe),Z=z.map(pe=>C[pe]),K=C[O[0]??z[0]],F=(pe,he,ae,Ve,rt)=>{!ae||T.some(bt=>bt.role===he&&bt.color===ae)||T.push({label:pe,role:he,color:ae,fg:Ve,bg:rt})},_=Rn[$].toLowerCase(),j=ts(C[$],Z,"#000000"),q=ts(C[$],Z,"#ffffff");F(`Darker ${_}`,$,j,j??"",K),F(`Lighter ${_}`,$,q,q??"",K);let oe=Z.every(pe=>it(pe,"#000000")<it(pe,"#ffffff")),ee=ts(C[$],Z,oe?"#ffffff":"#000000",7);F(`Extra clear ${_}`,$,ee,ee??"",K);for(let pe of O){if(pe==="panel"||pe==="card"||!N[pe])continue;let he=it(C[$],"#000000")<it(C[$],"#ffffff"),ae=ts(N[pe],[C[$]],he?"#ffffff":"#000000");F(`${he?"Lighter":"Darker"} ${Rn[pe].toLowerCase()}`,pe,ae,C[$],ae??"")}return T}function x(){let $=t.spec(),C=t.theme();if(d?.(),p){p.textContent="";let N=Zg($).filter(O=>O.message.startsWith(`${C} theme`));if(!N.length)h=null,p.append(R("p",{class:"tune-ok"},"All text is easy to read on its background."));else{p.append(R("p",{class:"tune-warn-head"},"Some text may be hard to read. A fix is recommended, not required. You confirm your choice once at checkout."));let O=R("ul",{class:"tune-warn"}),T=Bo($,C),z=$.tokens.themes[C],Z=new Map;for(let K of N){let F=K.message.match(/: (\w+) on (\w+) is ([\d.]+):1/);if(F&&F[1]in Rn){let _=F[1];Z.set(_,[...Z.get(_)??[],F[2]]),O.append(R("li",{},`${Rn[_]} on ${Rn[F[2]].toLowerCase()}: ${F[3]} to 1. Easy reading starts at 4.5 to 1.`))}else if(F=K.message.match(/element (\S+) text on its fill is ([\d.]+):1/)){let _=F[1],j=R("li",{},`Text you styled yourself, on its fill: ${F[2]} to 1. `);if(t.pick){let q=R("button",{type:"button",class:"tune-link"},"Show it");q.addEventListener("click",()=>t.pick?.(_)),j.append(q)}O.append(j)}else O.append(R("li",{},K.message.replace(/^\w+ theme: /,"")))}p.append(O),h&&!Z.has(h)&&(h=null);for(let[K,F]of Z){let _=R("button",{type:"button",class:"pv-btn tune-fix","aria-expanded":String(h===K)},`Fix ${Rn[K].toLowerCase()}`);_.addEventListener("click",()=>{h=h===K?null:K,x()}),p.append(_)}if(h){let K=h,F=R("div",{class:"tune-choices",role:"group","aria-label":`Ways to fix ${Rn[K].toLowerCase()}`});F.append(R("p",{class:"tune-note"},"Pick one, or keep your colors as they are."));for(let j of v(K,T,z,Z.get(K))){let q=R("button",{type:"button",class:"tune-choice"}),oe=R("span",{class:"tune-sample","aria-hidden":"true"},"Aa");oe.style.color=j.fg,oe.style.background=j.bg,q.append(oe,R("span",{},j.label)),q.addEventListener("click",()=>{h=null,t.change(ee=>{ee.tokens.themes[C][j.role]=j.color},!0)}),F.append(q)}let _=R("button",{type:"button",class:"pv-btn"},"Keep my colors");_.addEventListener("click",()=>{h=null,x()}),F.append(_),p.append(F)}}}if(p){let N=Kg($).filter(O=>O.severity==="hard");if(N.length){let O=R("div",{class:"tune-copyright",role:"status"});O.append(R("p",{class:"tune-warn-head"},"Jcink's copyright notice at the bottom of the page must stay readable. Jcink's terms require it, so this one must be fixed before checkout. Change the text, link or Large panels color."));let T=R("ul");for(let z of N)T.append(R("li",{},z.message.replace("Jcink's copyright ","")));O.append(T),p.prepend(O)}}if(u){let N=Xg($);u.textContent=N.length?"The smallest text would fall under 12px. Raise the text size or lower the step between sizes.":"",u.hidden=!N.length}}let S;function A($,C){let O=t.spec().parts[C],T="navigation.none",z=R("div",{class:"tune-part"});if(C==="navigation"&&t.parts.some(F=>F.id===T)){let F=O.part===T,_=R("label",{class:"tune-check"});_.append(Es(F,j=>t.change(q=>{if(j){S=q.parts.navigation;let oe=q.parts.navigation.modifiers.phonebar;q.parts.navigation={part:T,modifiers:oe===void 0?{}:{phonebar:oe}}}else q.parts.navigation=S??{part:"navigation.foundation",modifiers:{}}},!0)),document.createTextNode("No navigation bar (keeps a small line of account links)")),z.append(_)}let Z=t.parts.filter(F=>F.section===C&&F.id!==T);O.part!==T&&Q(z,Ad[C],Me(Z.map(F=>({value:F.id,label:F.name})),O.part,F=>t.change(_=>{let j=t.parts.find(Ve=>Ve.id===F)?.modifiers??{},q=Object.fromEntries(Object.entries(_.parts[C].modifiers).filter(([Ve,rt])=>j[Ve]?.values.includes(rt))),oe=_.parts[C].part;_.parts[C]={part:F,modifiers:q};let ee=_.layout?.boxes??{},pe=`slot:${oe}/`,he=t.lib.parts[F]?.slots??{},ae=[];for(let Ve of Object.keys(ee)){let rt=Ve.startsWith(pe)?Ve.slice(pe.length):null;rt===null||!(rt in he)||(ee[Wt(F,rt)]=ee[Ve],ae.push(Wt(F,rt)))}if(qi(_),fu(_,t.lib),ae.length&&ea(_,t.lib).length)for(let Ve of ae)delete _.layout?.boxes[Ve];_.layout&&Ki(_.layout)&&delete _.layout},!0)));let K=t.parts.find(F=>F.id===O.part);for(let[F,_]of Object.entries(K?.modifiers??{})){let j=O.modifiers[F]??_.default;Q(z,_.label,Me(_.values.map(q=>({value:String(q),label:Nv[String(q)]??ul(q)})),String(j),q=>t.change(oe=>{let ee=_.values.find(pe=>String(pe)===q);oe.parts[C].modifiers[F]=ee}))).classList.add("tune-sub")}for(let[F,_]of Object.entries(K?.slots??{}))L(z,C,F,_);$.append(z)}function L($,C,N,O,T){Bg($,T!==void 0?{section:C,slot:N,id:T}:{section:C,slot:N},{spec:t.spec,dispatch:Z=>t.dispatch(Z)},bn(t.spec(),t.lib),{label:O.label,...O.facts?{facts:O.facts}:{},shade:U,shaded:X})}function U($){t.change(C=>{let N=C.tokens.elements??={};N[$]={...N[$],fill:{color:"surface"},padding:{l:8,r:8,t:4,b:4},corners:{all:4}}})}function X($){return!!t.spec().tokens.elements?.[$]?.fill?.color}function ce(){let $=t.spec().tokens.themes[t.theme()];return $?[...e0,...t0].flatMap(C=>$[C]?[{label:Rn[C],hex:$[C]}]:[]):[]}function Ce($){let C=t.spec().tokens.toggle??{spot:"corner",look:"icon"},N=(O,T=!1)=>t.change(z=>O(z.tokens.toggle??={spot:"corner",look:"icon"}),T);if(Q($,"Toggle sits",Me([{value:"corner",label:"Floating in the corner"},{value:"nav",label:"In the navigation"},{value:"header",label:"In the header"},{value:"footer",label:"At the bottom of the page"}],C.spot,O=>N(T=>T.spot=O))).classList.add("tune-sub"),Q($,"Toggle shows",Me([{value:"icon",label:"Moon and sun"},{value:"words",label:"Words (Dark, Light)"},{value:"both",label:"Moon and sun with words"},{value:"switch",label:"A simple switch"},{value:"custom",label:"My own emoji, word or image"}],C.look,O=>N(T=>T.look=O,!0))).classList.add("tune-sub"),C.look==="custom"){let O="An emoji, a word up to 12 letters, or an image address that starts with https://",T=R("p",{class:"tune-note"},O);for(let[z,Z]of[["light","Shown in light theme"],["dark","Shown in dark theme"]]){let K=R("input",{type:"text",maxlength:"300",spellcheck:"false",placeholder:z==="light"?"\u{1F319}":"\u2600\uFE0F"});K.value=C.custom?.[z]??"",K.addEventListener("change",()=>{let F=K.value.trim();if(F&&!Sp(F)){T.textContent="That won't work. Use an emoji, a short word with no quotes or brackets, or an https:// image address.";return}T.textContent=O,N(_=>{_.custom??={},F?_.custom[z]=F:delete _.custom[z]})}),Q($,Z,K).classList.add("tune-sub")}$.append(T)}$.append(R("p",{class:"tune-note"},"When the spot you pick isn't on screen (some headers hide on phones), the toggle floats in the corner instead."))}function be($,C){if(c.matches)return;let N=f($,"Layout","A layout change after purchase carries a small fee. Everything else here is free to change.");for(let O of C)A(N,O)}function M($,C,N){let O=t.spec().tokens.typography,T=f($,"Fonts","Give these spots a font of their own. The skin's main fonts are under Whole skin.",N);for(let z of C)Q(T,rp[z],m(O.spotFonts?.[z],"Keep the skin's font",Z=>t.change(K=>{let F=K.tokens.typography,_={...F.spotFonts??{}};Z?_[z]=Z:delete _[z],Object.keys(_).length?F.spotFonts=_:delete F.spotFonts})))}function B($,C){let N=t.spec().tokens.shape,O=f($,"Corners","Each corner starts at the skin's roundness (Whole skin, Shape). A corner shows only where the box has a background or border.");for(let T of C){O.append(R("p",{class:"tune-sub-head"},ap[T]));let z=N.corners?.[T]??{},Z=R("button",{type:"button",class:"pv-btn tune-fix"},"Use the skin's corners");for(let K of Ti){let F=Q(O,lp[K],ot(0,cp,1,z[K]??N.radiusPx,_=>`${_}px`,_=>t.change(j=>{let q=j.tokens.shape.corners??={};(q[T]??={})[K]=_})));F.classList.add("tune-corner"),z[K]===void 0&&F.classList.add("tune-unset"),F.querySelector(".tune-slider").addEventListener("input",()=>{F.classList.remove("tune-unset"),Z.disabled=!1})}Z.disabled=!N.corners?.[T],Z.addEventListener("click",()=>t.change(K=>{let F=K.tokens.shape.corners;F&&(delete F[T],Object.keys(F).length||delete K.tokens.shape.corners)},!0)),O.append(Z)}}function Y($,C,N){let O=t.spec(),T=f($,C==="small"?"Small pictures":fp[C],`Anything left on "The layout's own" keeps the layout's look. Size stays with the layout.`,N),z=O.tokens.avatars?.[C]??{},Z=(_,j)=>t.change(q=>{let oe=q.tokens.avatars??={},ee=oe[C]??={};j?ee[_]=j:delete ee[_],Object.keys(ee).length||delete oe[C],Object.keys(oe).length||delete q.tokens.avatars},!0),K=_=>[{value:"",label:"The layout's own"},...Object.entries(_).map(([j,q])=>({value:j,label:q}))];Q(T,"Shape",Me(K(gp),z.shape??"",_=>Z("shape",_))),Q(T,"Frame",Me(K(bp),z.frame??"",_=>Z("frame",_))),Q(T,"Frame color",Me(K(wp),z.frameColor??"",_=>Z("frameColor",_))),Q(T,"Keep in view",Me(K(vp),z.focus??"",_=>Z("focus",_)));let F=R("button",{type:"button",class:"pv-btn tune-fix"},"Use the layout's own look here");F.disabled=!O.tokens.avatars?.[C],F.addEventListener("click",()=>t.change(_=>{_.tokens.avatars&&(delete _.tokens.avatars[C],Object.keys(_.tokens.avatars).length||delete _.tokens.avatars)},!0)),T.append(F)}function G($,C){let N=t.spec(),O=_p[C];if(!O.parts.includes(N.parts[O.section].part))return;let T=f($,Op[C],C==="header"?"What fills the header's box. A header photo still sits on top.":"The big picture behind the framed portrait. The framed portrait stays as it is."),z=N.tokens.covers?.[C],Z=N.tokens.themes[N.tokens.themes.light?"light":"dark"],K=C==="header"?Pp:[...Tp],F=(_,j=!1)=>t.change(q=>_(q.tokens.covers[C]),j);if(Q(T,"Fill",Me([{value:"",label:"The layout's own"},...K.map(_=>({value:_,label:Rp[_]}))],z?.fill??"",_=>t.change(j=>{let q=j.tokens.covers??={};if(!_)delete q[C];else{let oe=q[C]??{fill:_};oe.fill=_,_==="color"&&(oe.color??=Z.accent),_==="gradient"&&(oe.gradient??={from:Z.accent,to:Z.background,angle:180,shape:"linear",stops:[{color:Z.accent,at:0},{color:Z.background,at:100}]}),q[C]=oe}Object.keys(q).length||delete j.tokens.covers},!0))),!!z){if(z.fill==="image"){let _=R("input",{type:"text",inputmode:"url",placeholder:"https://",spellcheck:"false"});_.value=z.image??"";let j="Upload it to your board's File Manager, then paste its address.",q=R("p",{class:"tune-note"},j);_.addEventListener("change",()=>{let oe=_.value.trim();if(oe&&!/^https:\/\/[^\s"'<>()]+$/.test(oe))return void(q.textContent="That address won't work. It must start with https:// and have no spaces, quotes or brackets.");q.textContent=j,F(ee=>{oe?ee.image=oe:delete ee.image},!0)}),Q(T,"Picture address",_),T.append(q)}if(z.fill==="field"&&T.append(R("p",{class:"tune-note"},"Each character pastes a picture address into a profile field. Pick that field under Whole skin, Custom profile fields. A blank field shows the blurred portrait.")),z.fill==="group"&&T.append(R("p",{class:"tune-note"},"Uses the colors under Whole skin, Member group colors. A group with no color there uses the text color.")),z.fill==="color"&&Q(T,"Color",xs({label:"Cover color",value:z.color??Z.accent,palette:ce,onInput:_=>F(j=>j.color=_)})),z.fill==="gradient"&&z.gradient&&Ei(T,z.gradient,(_,j)=>F(q=>_(q.gradient),j),ce),z.fill==="blur"||z.fill==="field"||z.fill==="image"){let _=z.blur??(z.fill==="image"?0:24);Q(T,"Blur",ot(0,40,1,_,j=>j?`${j}px`:"Sharp",j=>F(q=>q.blur=j)))}}}let V={header:"Under the header",headings:"Under headings",posts:"Between posts",marks:"Marks before headings"};function W($,C,N,O="Ornaments"){let T=t.spec().tokens.ornament,z=f($,O,"");if(T.family==="none"){z.append(R("p",{class:"tune-note"},"Pick an ornament style under Whole skin first."));return}let Z=T.places??ar(T),K=_=>t.change(j=>{let q=structuredClone(j.tokens.ornament.places??ar(j.tokens.ornament));_(q),j.tokens.ornament.places=q}),F=(_,j,q)=>{let oe=R("label",{class:"tune-check"});oe.append(Es(j,q),document.createTextNode(_)),z.append(oe)};for(let _ of C)F(V[_],Z[_],j=>K(q=>q[_]=j));for(let _ of N)F(`Corners on ${zv[_].toLowerCase()}`,Z.corners.includes(_),j=>K(q=>{q.corners=j?[...new Set([...q.corners,_])]:q.corners.filter(oe=>oe!==_)}))}function ye($){let C=t.spec(),N=t.theme(),O=f($,"Board name","Your own words."),T=R("input",{type:"text",maxlength:"80"});T.value=C.board.name,T.addEventListener("input",()=>t.change(P=>P.board.name=T.value.trim()||"Your Board")),Q(O,"Name",T);let z=R("input",{type:"text",maxlength:"160"});z.value=C.board.tagline,z.addEventListener("input",()=>t.change(P=>P.board.tagline=z.value.trim())),Q(O,"Tagline",z);let Z=f($,"Themes","Both gives visitors a light and dark toggle. A visitor's own pick wins over the first theme."),K=C.tokens.themes,F=K.light&&K.dark?"both":K.light?"light":"dark";Q(Z,"This skin has",Me([{value:"both",label:"Light and dark, with a toggle"},{value:"light",label:"Light only"},{value:"dark",label:"Dark only"}],F,P=>t.change(H=>{let te=H.tokens.themes;for(let me of["light","dark"]){let xe=me==="light"?"dark":"light",je=P==="both"||P===me;je&&!te[me]&&(te[me]=n[me]??Jg(te[xe],me)),!je&&te[me]&&(n[me]=te[me],delete te[me])}te[te.defaultTheme]||(te.defaultTheme=te.light?"light":"dark")},!0))),F==="both"&&(Q(Z,"First theme",Me([{value:"light",label:"Light"},{value:"dark",label:"Dark"}],K.defaultTheme,P=>t.change(H=>H.tokens.themes.defaultTheme=P))),Ce(Z)),Z.append(R("p",{class:"tune-note"},"A new theme starts from your other theme's colors, flipped. Tune it under Colors."));let _=C.tokens.themes.extra??[],j=t.extra?.()??null,q=f($,"Extra themes",`Up to ${Pl} more themes, each with a name you pick. An extra theme keeps the background and group colors of the theme it is built on. Only its colors are its own. The switch steps through every theme.`);if(_.forEach((P,H)=>{let te=R("input",{type:"text",maxlength:String(kp),"aria-label":`Name of extra theme ${H+1}`});te.value=P.name,te.addEventListener("change",()=>{let Fe=te.value.replace(/[<>]/g,"").trim();Fe&&Fe!==P.name&&t.change(De=>De.tokens.themes.extra[H].name=Fe,!0)}),Q(q,`Theme ${H+1} name`,te),Q(q,"Built on",Me([{value:"light",label:"Light"},{value:"dark",label:"Dark"}],P.base,Fe=>t.change(De=>De.tokens.themes.extra[H].base=Fe,!0)));let me=R("div",{class:"tune-row tune-add"}),xe=R("button",{type:"button",class:"pv-btn"},j===H+1?"On screen":"View this theme");xe.setAttribute("aria-pressed",String(j===H+1)),xe.addEventListener("click",()=>t.viewExtra?.(j===H+1?null:H+1));let je=R("button",{type:"button",class:"pv-btn"},"Remove");je.addEventListener("click",()=>{j&&t.viewExtra?.(null),t.change(Fe=>{Fe.tokens.themes.extra.splice(H,1),Fe.tokens.themes.extra.length||delete Fe.tokens.themes.extra},!0)}),me.append(xe,je),q.append(me)}),_.length<Pl){let P=R("button",{type:"button",class:"pv-btn"},"Add a theme");P.addEventListener("click",()=>{let te=_.length+1;t.change(me=>{let xe=me.tokens.themes,je=xe[N]?N:xe.defaultTheme;(xe.extra??=[]).push({name:`Theme ${te+2}`,base:je,colors:JSON.parse(JSON.stringify(xe[je]))})},!0),t.viewExtra?.(te)});let H=R("div",{class:"tune-row tune-add"});H.append(P),q.append(H)}F!=="both"&&_.length&&Ce(q);let oe=j?_[j-1]:void 0,ee=P=>oe?P.tokens.themes.extra[j-1].colors:P.tokens.themes[N],pe=f($,`Colors (${oe?oe.name:N} theme)`,"Switch the view to Light or Dark to edit that theme. View this theme, under Extra themes, edits an extra theme."),he=ee(C),ae=R("div",{class:"tune-colors"});for(let P of[...e0,...t0.filter(H=>he[H])]){let H=Pv[P],te=xs({label:Rn[P],value:he[P],onInput:me=>t.change(xe=>ee(xe)[P]=me),onOpen:()=>t.showColor?.(ee(t.spec())[P],Iv[P]??"fill"),palette:ce,against:()=>{let me=H&&ee(t.spec())[H];return me?{label:Rn[H].toLowerCase(),hex:me}:void 0}});Q(ae,Rn[P],te)}pe.append(ae),p=R("div",{class:"tune-warnings","aria-live":"polite"}),pe.append(p);let Ve={1:"Validating",2:"Guests",3:"Members",4:"Admin",5:"Banned"},rt={};try{let P=JSON.parse(localStorage.getItem("musewith-brief")??"{}");for(let H of P.board?.groups??[])Number.isInteger(H.id)&&H.id>0&&H.id<1e3&&(rt[String(H.id)]=typeof H.name=="string"?H.name.slice(0,40):"")}catch{}let bt=f($,`Member group colors (${N} theme)`,"Names of members in a group show in its color. Use the group numbers from your Admin CP.");for(let[P,H]of Object.entries(C.tokens.groupColors).sort((te,me)=>Number(te[0])-Number(me[0]))){let te=xs({label:`Group ${P}`,value:typeof H=="string"?H:H[N],onInput:Fe=>t.change(De=>{let Ne=De.tokens.groupColors[P],Oe=typeof Ne=="string"?{light:Ne,dark:Ne}:{...Ne};Oe[N]=Fe,De.tokens.groupColors[P]=Oe}),onOpen:()=>{let Fe=t.spec().tokens.groupColors[P];Fe&&t.showColor?.(typeof Fe=="string"?Fe:Fe[N],"text")},palette:ce,against:()=>({label:"panels",hex:t.spec().tokens.themes[N].surface})}),me=rt[P]||Ve[P],xe=Q(bt,me?`Group ${P} (${me})`:`Group ${P}`,te),je=R("button",{type:"button",class:"pv-btn tune-small","aria-label":`Remove group ${P}`},"Remove");je.addEventListener("click",()=>t.change(Fe=>delete Fe.tokens.groupColors[P],!0)),xe.classList.add("tune-gc"),xe.append(je)}let vr=R("div",{class:"tune-row tune-add"}),yr=R("input",{type:"number",min:"1",max:"999",step:"1",placeholder:"Group number","aria-label":"Group number"}),xr=R("button",{type:"button",class:"pv-btn"},"Add a group");xr.addEventListener("click",()=>{let P=String(Math.trunc(Number(yr.value)));if(!/^[1-9]\d{0,2}$/.test(P)||P in C.tokens.groupColors)return;let H=C.tokens.themes[N].link;t.change(te=>te.tokens.groupColors[P]=H,!0)}),vr.append(yr,xr),bt.append(vr);let kr=Object.keys(rt).filter(P=>!(P in C.tokens.groupColors));if(kr.length){let P=R("div",{class:"tune-row tune-add"});P.append(R("span",{class:"tune-note"},"From your brief:"));for(let H of kr){let te=R("button",{type:"button",class:"pv-btn"},rt[H]?`Add ${rt[H]} (${H})`:`Add group ${H}`);te.addEventListener("click",()=>t.change(me=>me.tokens.groupColors[H]=C.tokens.themes[N].link,!0)),P.append(te)}bt.append(P)}let Ct=f($,"Background and panels",`What sits behind the page. The photo is shared by both themes. Gradients and panels are set for the ${N} theme.`),Vo=vs(C);if(Q(Ct,"Behind the page",Me([{value:"photo",label:"A photo"},{value:"gradient",label:"A gradient"},{value:"plain",label:"Plain color"}],Vo,P=>t.change(H=>{let te=H.tokens.backdrop??={kind:"plain"};if(te.kind=P,P==="gradient"&&!te.gradient){let me=xe=>{let je=H.tokens.themes[xe]??H.tokens.themes[xe==="light"?"dark":"light"];return{from:je.background,to:je.surfaceAlt,angle:180,shape:"linear"}};te.gradient={light:me("light"),dark:me("dark")}}},!0))),Vo==="photo"||Vo==="plain"&&C.tokens.backdrop?.kind!=="plain"){let P=R("input",{type:"text",inputmode:"url",placeholder:"https://",spellcheck:"false"});P.value=C.images.background?.startsWith("blob:")?"":C.images.background??"";let H="Upload it to your board's File Manager, then paste its address.",te=R("p",{class:"tune-note"},H);P.addEventListener("change",()=>{let Fe=P.value.trim();if(Fe&&!/^https:\/\/[^\s"'<>()]+$/.test(Fe)){te.textContent="That address won't work. It must start with https:// and have no spaces, quotes or brackets.";return}te.textContent=H,t.change(De=>{Fe?De.images.background=Fe:delete De.images.background,De.tokens.backdrop&&(De.tokens.backdrop.kind="photo")},!0)}),Q(Ct,"Background photo",P),Ct.append(te);let me=R("input",{type:"file",accept:"image/png, image/jpeg, image/webp, image/gif",class:"tune-file"});me.addEventListener("change",()=>{let Fe=me.files?.[0];Fe&&t.change(De=>{De.images.background?.startsWith("blob:")&&URL.revokeObjectURL(De.images.background),De.images.background=URL.createObjectURL(Fe),De.tokens.backdrop&&(De.tokens.backdrop.kind="photo")},!0)});let xe=R("label",{class:"pv-btn tune-file-btn"},"Try a picture from this device");xe.append(me);let je=R("div",{class:"tune-row"});if(je.append(xe),Ct.append(je),C.images.background?.startsWith("blob:")&&Ct.append(R("p",{class:"tune-note"},"Showing a picture from this device, in this preview only. For your skin, upload it to your board's File Manager and paste its address above.")),C.images.background){let Fe=C.tokens.backgroundDim[N];Q(Ct,"Photo brightness",ot(.1,1.5,.05,Fe.brightness,Oe=>`${Math.round(Oe*100)}%`,Oe=>t.change(Ze=>Ze.tokens.backgroundDim[N].brightness=Oe))),Q(Ct,"Photo color",ot(0,2,.05,Fe.saturation,Oe=>Oe===0?"Gray":`${Math.round(Oe*100)}%`,Oe=>t.change(Ze=>Ze.tokens.backgroundDim[N].saturation=Oe)));let De=C.tokens.backdrop?.overlay?.[N],Ne=C.tokens.themes[N];if(Q(Ct,`Over the photo (${N} theme)`,Me([{value:"none",label:"Nothing"},{value:"color",label:"A color"},{value:"gradient",label:"A gradient"}],De?De.gradient?"gradient":"color":"none",Oe=>t.change(Ze=>{let It=Ze.tokens.backdrop??={kind:"photo"},Qt=It.overlay??={};if(Oe==="none")delete Qt[N];else{let Wo=Qt[N]??{color:Ne.background,strength:.4};Oe==="gradient"?Wo.gradient??={from:Ne.background,to:Ne.text,angle:180,shape:"linear",stops:[{color:Ne.background,at:0},{color:Ne.text,at:100}]}:delete Wo.gradient,Qt[N]=Wo}Object.keys(Qt).length||delete It.overlay},!0))),De){let Oe=(Ze,It=!1)=>t.change(Qt=>Ze(Qt.tokens.backdrop.overlay[N]),It);De.gradient?Ei(Ct,De.gradient,(Ze,It)=>Oe(Qt=>Ze(Qt.gradient),It),ce):Q(Ct,"Overlay color",xs({label:"Overlay color",value:De.color,palette:ce,onInput:Ze=>Oe(It=>It.color=Ze)})),Q(Ct,"How strongly it covers the photo",ot(0,1,.05,De.strength,Ze=>`${Math.round(Ze*100)}%`,Ze=>Oe(It=>It.strength=Ze)))}}}Vo==="gradient"&&Ei(Ct,C.tokens.backdrop.gradient[N],(P,H)=>t.change(te=>P(te.tokens.backdrop.gradient[N]),H),ce);let Sr=C.tokens.panelOpacity[N];Q(Ct,"Cards",ot(0,1,.05,Sr.card,P=>`${Math.round(P*100)}% solid`,P=>t.change(H=>H.tokens.panelOpacity[N].card=P))),Q(Ct,"Large panels",ot(0,1,.05,Sr.panel,P=>`${Math.round(P*100)}% solid`,P=>t.change(H=>H.tokens.panelOpacity[N].panel=P))),Ct.append(R("p",{class:"tune-note"},"Below 100% the background shows through. Readability tips under Colors update as you go."));let Pn=C.tokens.typography,I=f($,"Fonts and sizes","Each area can also give single spots a font of their own.");Q(I,"Headings",m(Pn.headingFont,!1,P=>t.change(H=>H.tokens.typography.headingFont=P))),Q(I,"Body text",m(Pn.bodyFont,!1,P=>t.change(H=>H.tokens.typography.bodyFont=P))),Q(I,"Labels and buttons",m(Pn.labelFont,!0,P=>t.change(H=>{P?H.tokens.typography.labelFont=P:delete H.tokens.typography.labelFont}))),Q(I,"Text size",ot(13,20,.5,Pn.baseSizePx,P=>`${P}px`,P=>t.change(H=>H.tokens.typography.baseSizePx=P))),Q(I,"Step between sizes",ot(1.1,1.4,.01,Pn.scaleRatio,P=>P.toFixed(2),P=>t.change(H=>H.tokens.typography.scaleRatio=P))),Q(I,"Text size button",Es(C.tokens.extras.fontSizeToggle,P=>t.change(H=>H.tokens.extras.fontSizeToggle=P))),I.append(R("p",{class:"tune-note"},"Readers can make the text larger with an Aa button above the footer, and beside the light and dark switch in the menu or header. Their pick stays in their browser.")),Q(I,"Jcink copyright notice",Me(up.map(P=>({value:P,label:hp[P]})),Pn.copyrightSize??"jcink",P=>t.change(H=>{P==="jcink"?delete H.tokens.typography.copyrightSize:H.tokens.typography.copyrightSize=P}))),u=R("p",{class:"tune-warn-head",role:"status"}),I.append(u);let D=C.tokens.shape,ne=f($,"Shape and spacing","Each area can also shape the corners of its own boxes.");Q(ne,"Corner roundness",ot(0,32,1,D.radiusPx,P=>`${P}px`,P=>t.change(H=>H.tokens.shape.radiusPx=P))),Q(ne,"Border width",ot(0,4,.5,D.borderWidthPx,P=>`${P}px`,P=>t.change(H=>H.tokens.shape.borderWidthPx=P))),Q(ne,"Shadows",Me(["none","soft","strong"].map(P=>({value:P,label:ul(P)})),D.shadow,P=>t.change(H=>H.tokens.shape.shadow=P))),Q(ne,"Spacing",Me([{value:"compact",label:"Compact"},{value:"cozy",label:"Cozy"},{value:"spacious",label:"Spacious"}],D.density,P=>t.change(H=>H.tokens.shape.density=P))),Q(ne,"Page width",Me(dp.map(P=>({value:P,label:pp[P]})),D.pageWidth??"boxed",P=>t.change(H=>{P==="boxed"?delete H.tokens.shape.pageWidth:H.tokens.shape.pageWidth=P})));let re=C.tokens.ornament,le=f($,"Ornaments","Each design is drawn from our own shape rules, never by AI. Each area picks where its ornaments show.");if(Q(le,"Style",Me(Ga.map(P=>({value:P,label:P==="deco"?"Art Deco":ul(P)})),re.family,P=>t.change(H=>{H.tokens.ornament.family=P,P!=="none"&&H.tokens.ornament.amount<=0&&!H.tokens.ornament.places&&(H.tokens.ornament.amount=.3)},!0))),re.family!=="none"){Q(le,"Detail",ot(0,1,.05,re.ornate??.5,te=>te<.34?"Plain":te<.67?"Medium":"Ornate",te=>t.change(me=>me.tokens.ornament.ornate=te)));let P=R("button",{type:"button",class:"pv-btn"},"Try another design");P.addEventListener("click",()=>t.change(te=>te.tokens.ornament.seed=(te.tokens.ornament.seed+1+Math.floor(Math.random()*997))%1e5));let H=R("div",{class:"tune-row"});H.append(P),le.append(H)}W($,["headings","marks"],[],"Ornaments on every heading"),ie($),Te($)}function ie($){let C=Object.entries(t.fieldRoles?.()??{}).filter(([F])=>!F.startsWith("field_"));if(!C.length)return;let N=t.spec(),O=Vg(),T=f($,"Custom profile fields","Pick the field from your board that fills each spot. A spot set to Not on my board stays out of the skin. The preview shows sample answers, so it looks the same whatever number you pick."),z=(F,_)=>t.change(j=>{_?j.fields[F]=_:delete j.fields[F]},!0);if(O.length){let F=R("button",{type:"button",class:"pv-btn"},"Match my fields by name"),_=R("p",{class:"tune-note",role:"status"});F.addEventListener("click",()=>{let q=jg(Object.fromEntries(C),O);t.change(oe=>{for(let[ee]of C)delete oe.fields[ee];Object.assign(oe.fields,q)},!0),_.textContent=`Matched ${Object.keys(q).length} of ${C.length} spots. Check each one below.`});let j=R("div",{class:"tune-row"});j.append(F),T.append(j,_)}else{let F=R("p",{class:"tune-note"}),_=R("a",{href:"/skin-builder/brief/"},"your brief");F.append("List your board's fields in ",_," to pick them by name. Or type each field's number from your Admin CP."),T.append(F)}for(let[F,_]of C){let j=N.fields[F],q;if(O.length){let ee=[{value:"",label:"Not on my board"},...O.map(pe=>({value:String(pe.id),label:pe.name?`Field ${pe.id}: ${pe.name}`:`Field ${pe.id}`}))];j&&!O.some(pe=>pe.id===j)&&ee.push({value:String(j),label:`Field ${j}`}),q=Me(ee,j?String(j):"",pe=>z(F,pe?Number(pe):null))}else{let ee=R("input",{type:"number",min:"1",max:"999",step:"1",inputmode:"numeric",placeholder:"Not on my board"});ee.value=j?String(j):"",ee.addEventListener("change",()=>{let pe=Math.trunc(Number(ee.value));z(F,ee.value.trim()&&pe>=1&&pe<=999?pe:null)}),q=ee}let oe=Q(T,al(_.label),q);_.label!==al(_.label)&&(oe.title=_.label)}let Z=R("button",{type:"button",class:"pv-btn"},"Download field sheet");Z.addEventListener("click",()=>{let F=t.spec(),_=Ug(F.skinName,Wg(t.fieldRoles?.()??{},F.fields)),j=R("a",{href:URL.createObjectURL(new Blob([_],{type:"text/html"})),download:`${F.skinName.replace(/[^\w -]+/g,"").trim()||"skin"} field sheet.html`});document.body.append(j),j.click(),j.remove(),setTimeout(()=>URL.revokeObjectURL(j.href),1e3)});let K=R("div",{class:"tune-row"});K.append(Z),T.append(K)}function Te($){let C=t.spec().tokens.buttons??{},N=f($,"Buttons","Each button can show its words, an emoji, or both. Paste or type any emoji. Emoji-only buttons keep their words for screen readers."),O=(T,z,Z=!1)=>t.change(K=>{let F=K.tokens.buttons??={},_=F[T]??{show:"words"};z(_),_.show==="words"&&!_.words&&!_.emoji?delete F[T]:F[T]=_,Object.keys(F).length||delete K.tokens.buttons},Z);for(let[T,z]of[["large","Topic and forum buttons"],["small","Post buttons"]]){N.append(R("p",{class:"tune-subhead"},z));for(let Z of Oi.filter(K=>Go[K].size===T)){let K=C[Z],F=Go[Z].label;Q(N,F,Me(Object.keys(Il).map(j=>({value:j,label:Il[j]})),K?.show??"words",j=>O(Z,q=>q.show=j,!0)));let _=K?.show??"words";if(_!=="emoji"){let j=R("input",{type:"text",maxlength:String(Cp),placeholder:F});j.value=K?.words??"",j.addEventListener("change",()=>{let q=j.value.trim().replace(/[<>]/g,"");j.value=q,O(Z,oe=>{q&&q!==F?oe.words=q:delete oe.words})}),Q(N,"Words",j).classList.add("tune-sub")}if(_!=="words"){let j=R("p",{class:"tune-note"}),q=R("input",{type:"text",maxlength:"12",spellcheck:"false"});q.value=K?.emoji??"",q.addEventListener("change",()=>{let ee=q.value.trim();if(ee&&!Ri(ee)){j.textContent="That won't work. Use one emoji or a few characters, with no spaces, quotes or brackets.";return}j.textContent=ee?"":"Add an emoji. Until then the button shows its words.",O(Z,pe=>{ee?pe.emoji=ee:delete pe.emoji})}),K?.emoji||(j.textContent="Add an emoji. Until then the button shows its words.");let oe=Q(N,"Emoji",q);oe.classList.add("tune-sub"),j.id=`${q.id}-note`,q.setAttribute("aria-describedby",j.id),oe.after(j)}}}}function se($){let C=t.spec().tokens.menuIcons,N=f($,"Menu icons","Icons for every menu and header link. Icons only keeps the words for screen readers, and the new messages count sits on the envelope.");if(Q(N,"Menu links show",Me([{value:"",label:"Words only (the layout's own)"},...Object.entries(yp).map(([T,z])=>({value:T,label:z}))],C?.show??"",T=>t.change(z=>{T?z.tokens.menuIcons={...z.tokens.menuIcons??{tile:"none"},show:T}:delete z.tokens.menuIcons},!0))),!C)return;Q(N,"Tile",Me(Object.entries(xp).map(([T,z])=>({value:T,label:z})),C.tile,T=>t.change(z=>z.tokens.menuIcons.tile=T)));let O=C.size??(C.show==="icons"?20:16);Q(N,"Icon size",ot(_l[0],_l[1],1,O,T=>`${T} px`,T=>t.change(z=>z.tokens.menuIcons.size=T)))}function we($){be($,["header","navigation"]),M($,["board","nav"]),se($),B($,["header","navigation"]),G($,"header"),W($,["header"],[])}function ut($){let C=t.spec().tokens.forumImages;be($,["index","boardStats"]),M($,["category","forum"],"forum titles on the Topic list too");let N=f($,"Forum images","Admins paste an image into each forum's description.");Q(N,"Style",Me([{value:"auto",label:"The layout's own style"},{value:"none",label:"None"},{value:"thumbnail",label:"Thumbnail"},{value:"banner",label:"Banner"},{value:"tile",label:"Tile"}],C.style,T=>t.change(z=>z.tokens.forumImages.style=T))),Q(N,"Shape",Me([{value:"auto",label:"Fit the style"},{value:"wide",label:"Wide"},{value:"landscape",label:"Landscape"},{value:"square",label:"Square"}],C.shape,T=>t.change(z=>z.tokens.forumImages.shape=T))),!!t.parts.find(T=>T.id===t.spec().parts.index.part)?.slots?.row?.grid?N.append(R("p",{class:"tune-note"},"This forum layout places its image as a piece: drag the Forum image piece in the preview, or set its cells under Index.")):Q(N,"Where it sits",Me([{value:"auto",label:"The layout's own spot"},{value:"top",label:"Top"},{value:"left",label:"Left"},{value:"right",label:"Right"},{value:"alternate",label:"Left and right, taking turns"},{value:"center",label:"Center, under the description"},{value:"bottom",label:"Bottom"},{value:"behind",label:"Behind the words"}],C.place??"auto",T=>t.change(z=>z.tokens.forumImages.place=T))),Q(N,"Keep in view",Me(["top","center","bottom"].map(T=>({value:T,label:ul(T)})),C.focus,T=>t.change(z=>z.tokens.forumImages.focus=T))),B($,["category","forum","stats"]),Y($,"small","Header and menu, Topic list, Posts"),W($,[],["forums","stats"])}function Jt($){be($,["topicList"]),M($,["topic"]),B($,["topic"]),W($,[],["topics"])}function br($){be($,["postRow"]),M($,["postname","posttext"]),B($,["post","miniprofile"]),Y($,"post"),G($,"post"),W($,["posts"],["posts"])}function Z0($){be($,["profile"]),M($,["profilename"]),B($,["profile"]),Y($,"profile"),G($,"profile"),W($,[],["profile"])}function X0($){be($,["memberList"]),M($,["membername"]),B($,["member"]),Y($,"member"),W($,[],["members"])}let El={skin:ye,header:we,index:ut,topics:Jt,posts:br,profile:Z0,members:X0};function As(){let $=e.scrollTop,C=window.scrollY;e.style.minHeight=`${e.offsetHeight}px`;let N=()=>{e.scrollTop=$,Math.abs(window.scrollY-C)>1&&window.scrollTo(window.scrollX,C)};requestAnimationFrame(()=>{N(),requestAnimationFrame(()=>{N(),e.style.minHeight=""})}),e.textContent="",p=null,u=null,d=null;let O=R("div",{class:"tune-head"});O.append(R("h2",{},"Fine-tune")),e.append(O),e.append(q0());let T=t.picked?.();if(T&&T.address!==r){r=T.address;let z=(T.piece??T.address).split(/[.@/]/)[0],Z=Qg[z];Z&&Z!==s&&(s=Z,i.add(Z))}if(T||(r=""),T&&b(e,T),c.matches&&e.append(R("p",{class:"tune-note tune-phone"},"On a phone you can change colors, fonts, sizes, pictures, words and other looks. Tap a piece to hide it, hide it on phones only or change its phone order. Layouts, dragging and resizing need a tablet or computer.")),a.matches){let z=et("wa-tab-group",{class:"tune-tabs",active:s,"aria-label":"Areas of the skin"}),Z=R("div");for(let[K,F]of Object.entries(Cs)){z.append(et("wa-tab",{slot:"nav",panel:K},F));let _=et("wa-tab-panel",{name:K});K===s&&(Z=R("div",{class:"tune-area",id:"tune-area","data-area":K}),_.append(Z)),z.append(_)}z.addEventListener("wa-tab-show",K=>{let F=K.detail?.name;!F||F===s||!(F in Cs)||(s=F,$l(F),setTimeout(()=>{As(),e.querySelector(`wa-tab[panel="${F}"]`)?.focus()}))}),e.append(z),El[s](Z),l.add(s)}else for(let[z,Z]of Object.entries(Cs)){let K=Ci("tune-area-fold",Z,i.has(z),j=>{j?(i.add(z),$l(z)):i.delete(z)});K.setAttribute("appearance","outlined");let F=R("div",{class:"tune-area","data-area":z});K.append(F),e.append(K);let _=s;s=z,El[z](F),l.add(z),s=_}x()}let wr=[],vo="",K0={colour:"color",radius:"corner",rounded:"corner",round:"corner",typeface:"font",bold:"weight",padding:"room",margin:"room",avatar:"picture",portrait:"picture",photo:"picture",nav:"menu",navigation:"menu",divider:"ornament",toggle:"switch"};function qd($){for(let C=$.previousElementSibling;C;C=C.previousElementSibling)if(C.classList.contains("tune-sub-head"))return`${C.textContent}: ${$.dataset.find}`.trim();return($.dataset.find??"").trim()}function Yd(){let $={open:new Set(o),area:s,warnBox:p,floorBox:u},C=[];for(let N of Object.keys(Cs)){let O=R("div");s=N;try{El[N](O)}catch{continue}for(let T of O.querySelectorAll("wa-details.tune-group")){let z=T.getAttribute("summary")??"";C.push({area:N,group:z,label:""});for(let Z of T.querySelectorAll(".tune-row[data-find]")){let K=qd(Z);K&&!C.some(F=>F.area===N&&F.group===z&&F.label===K)&&C.push({area:N,group:z,label:K})}}}o.clear();for(let N of $.open)o.add(N);s=$.area,p=$.warnBox,u=$.floorBox,wr=C}function Jd($){let C=$.toLowerCase().split(/\s+/).filter(Boolean).map(O=>K0[O]??O);if(!C.length)return[];let N=wr.map(O=>{let T=`${O.label} ${O.group} ${Cs[O.area]}`.toLowerCase();if(!C.every(Z=>T.includes(Z)))return null;let z=(O.label||O.group).toLowerCase();return{f:O,score:C.every(Z=>z.includes(Z))?O.label?1:0:2}}).filter(O=>!!O);return N.sort((O,T)=>O.score-T.score),N.slice(0,12).map(O=>O.f)}function Qd($){s=$.area,i.add($.area),o.add(`${$.area}:${$.group}`),vo="",$l($.area),As(),setTimeout(()=>{let C=[...e.querySelectorAll(`.tune-area[data-area="${$.area}"] wa-details.tune-group`)].find(O=>O.getAttribute("summary")===$.group);if(!C)return;C.open=!0;let N=$.label&&[...C.querySelectorAll(".tune-row[data-find]")].find(O=>qd(O)===$.label)||C;N.scrollIntoView({block:"center",behavior:document.body.classList.contains("pv-calm")?"auto":"smooth"}),N.classList.add("tune-found"),setTimeout(()=>N.classList.remove("tune-found"),2400),N.querySelector("input, select, wa-select, wa-slider, wa-switch, button")?.focus({preventScroll:!0})},80)}function q0(){let $=R("div",{class:"tune-search",role:"search"}),C=R("input",{type:"search",placeholder:"Find a setting: font, corners, buttons\u2026","aria-label":"Find a setting",autocomplete:"off","aria-controls":"tune-search-results"});C.value=vo;let N=R("div",{class:"tune-search-results",id:"tune-search-results",role:"group","aria-label":"Settings found"}),O=()=>{if(N.textContent="",!vo.trim())return;let T=Jd(vo);if(!T.length){N.append(R("p",{class:"tune-note"},"No setting by that name. Try another word, like color, font or corners."));return}for(let z of T){let Z=R("button",{type:"button",class:"tune-search-hit"});Z.append(R("span",{class:"tune-search-name"},z.label||z.group),R("span",{class:"tune-search-where"},z.label?`${Cs[z.area]} \u203A ${z.group}`:Cs[z.area])),Z.addEventListener("click",()=>Qd(z)),Z.addEventListener("keydown",K=>{let F=[...N.querySelectorAll(".tune-search-hit")],_=F.indexOf(Z);if(K.key==="ArrowDown")(F[_+1]??F[0])?.focus();else if(K.key==="ArrowUp")(_===0?C:F[_-1])?.focus();else if(K.key==="Escape")C.focus();else return;K.preventDefault()}),N.append(Z)}};return C.addEventListener("focus",()=>{wr=[],setTimeout(()=>{wr.length||Yd(),O()})}),C.addEventListener("input",()=>{vo=C.value,wr.length||Yd(),O()}),C.addEventListener("keydown",T=>{if(T.key==="Enter"){let z=Jd(vo)[0];z&&Qd(z),T.preventDefault()}else T.key==="ArrowDown"?(N.querySelector(".tune-search-hit")?.focus(),T.preventDefault()):T.key==="Escape"&&vo&&(vo="",C.value="",O(),T.preventDefault())}),$.append(C,N),$}function $l($){let C=_v[$];C&&t.showPage?.(C)}return{refresh:x,redraw:As}}var Bv="<svg xmlns='http://www.w3.org/2000/svg' width='260' height='160'><text x='10' y='90' transform='rotate(-24 130 80)' font-family='sans-serif' font-size='18' fill='rgba(128,128,128,0.16)'>MuseWith preview</text></svg>",Dv=`<style>
html::after{content:"";position:fixed;inset:0;z-index:2147483647;pointer-events:none;background-image:url("data:image/svg+xml,${encodeURIComponent(Bv)}");}
body{-webkit-user-select:none;user-select:none;}
html[data-mw-dragging],html[data-mw-dragging] *{cursor:grabbing!important;}
</style>`,Hv=e=>e.replace(/<\/(script)/gi,"<\\/$1").replace(/<!--/g,"<\\!--");function s0(e,t,n){let o=`<script>window.__MW=${JSON.stringify(t).replace(/</g,"\\u003c")}<\/script><script>${Hv(n)}<\/script>`;return e.replace("</head>",()=>`${Dv}</head>`).replace(/<\/body>(?![\s\S]*<\/body>)/,()=>`${o}</body>`)}var $s=e=>!!e&&typeof e=="object"&&!Array.isArray(e),Td={light:"#000000",dark:"#000000"},jv={none:[],soft:[{angle:90,distance:2,blur:8,spread:0,color:Td,strength:.12}],strong:[{angle:90,distance:6,blur:18,spread:0,color:Td,strength:.3}],glow:[{angle:0,distance:0,blur:12,spread:0,color:"accent",strength:.6}],inset:[{angle:90,distance:2,blur:6,spread:0,color:Td,strength:.25,inset:!0}]},Vv={all:"all",top:"top",right:"right",bottom:"bottom",left:"left"};function Wv(e){let t={};for(let[n,o]of Object.entries(e))switch(n){case"background":e.gradient||(t.fill?t.fill.color=o:t.fill={color:o});break;case"gradient":t.fill={...$s(t.fill)?t.fill:{},layers:[{kind:"gradient",gradient:o}]};break;case"padX":t.padding={...$s(t.padding)?t.padding:{},l:o,r:o};break;case"padY":t.padding={...$s(t.padding)?t.padding:{},t:o,b:o};break;case"border":{if(!$s(o))break;let{sides:s,...r}=o;t.borders={[Vv[String(s)]??"all"]:r};break}case"radius":t.corners={all:o};break;case"width":t.box={w:{px:o}};break;case"shadow":t.shadows=structuredClone(jv[String(o)]??[]);break;default:t[n]=o}return t}function r0(e){let t=$s(e.tokens)?e.tokens:void 0;!t||!$s(t.elements)||(t.elements=Object.fromEntries(Object.entries(t.elements).map(([n,o])=>[n,$s(o)?Wv(o):o])))}var $i=2,Uv=3;var i0=5,un={nudges:"Small nudges on pieces were removed. Pieces now line up on a grid instead.",order:"Element order inside pieces was reset. Move whole pieces instead.",elementNudges:"Small nudges on elements were removed.",positions:"Moved boxes went back to their layout's own place.",dropped:"Some pieces no longer fit their spot and were taken out.",retired:"A retired option was turned into its piece."},Ls=class extends Error{},Je=e=>!!e&&typeof e=="object"&&!Array.isArray(e),Gv=(e,t)=>JSON.stringify(e)===JSON.stringify(t),a0=e=>xn.includes(e),u0=e=>Sn.includes(e)?e:void 0;function h0(e,t){if(!Je(e))throw new Ls("This is not a saved skin.");let n=e.specVersion??1;if(n!==1&&n!==2&&n!==3&&n!==4&&n!==5)throw typeof n=="number"&&n>i0?new Ls(`This skin was saved by a newer MuseWith (version ${n}). Reload the page and try again.`):new Ls(`Unknown skin version: ${String(n)}`);let o=structuredClone(e),s=new Set,r=d=>(n!==4&&n!==5&&r0(d),d.specVersion=i0,{spec:d,notes:[...s]});if(n===3||n===4||n===5){if(Xv(o,t)){let d=Je(o.layout)?o.layout:null,u=d?.canvases;d&&delete d.canvases,Zv(o),p0(o,t,s),Od(o),u!==void 0&&Je(o.layout)&&(o.layout.canvases=u)}return qi(o),r(o)}if(n===2)return p0(o,t,s),Od(o),r(c0(o));let i=Je(o.parts)?o.parts:{},l={},a=t.migrations.filter(d=>d.version<=$i);for(let d of tt){let u=i[d];if(!Je(u))continue;let h=t.parts[u.part];for(let f of a)Kv(u,f.slotRenames[u.part]??{},f.oldDefaults[u.part]??{},h,s);l[d]=qv(u,h,s)}for(let d of l0(l,t).values()){let u=0;for(let h of d){let f=l[h.section]?.slots?.[h.slot];if(f)for(let m of[...f.pieces,...f.held??[]])Ge(m.entry)||(m.id=`c${++u}`)}}for(let d of a){for(let u of tt){let h=l[u];if(h){for(let[f,m]of Object.entries(d.retired[h.part]??{}))if(f in h.modifiers){if(h.modifiers[f]===!1){let g=t.parts[h.part];for(let[w,y]of Object.entries(g?.slots??{})){let b=h.slots?.[w]??Vn(y);if(!b.pieces.some(x=>x.id===m)&&!b.held?.some(x=>x.id===m))continue;let v={...b,pieces:b.pieces.filter(x=>x.id!==m)};b.held&&(v.held=b.held.filter(x=>x.id!==m)),Rd(h,w,y,v)}s.add(un.retired)}delete h.modifiers[f]}}}m0(o,d.addressRenames)}for(let d of l0(l,t).values()){let u=new Map;for(let f of d)for(let m of f.def.default)u.set(m,(u.get(m)??0)+1);let h=new Map;for(let f of d){let m=l[f.section],g=v=>{if(!Ge(v.entry))return!0;let x=(h.get(v.id)??0)+1;return h.set(v.id,x),x<=Math.max(1,u.get(v.id)??0)?!0:(s.add(un.dropped),!1)},w=f.arrangement,y=w.pieces.filter(g),b=w.held?.filter(g);(y.length!==w.pieces.length||b?.length!==w.held?.length)&&Rd(m,f.slot,f.def,{...w,pieces:y,...b?{held:b}:{}})}}for(let d of tt)l[d]&&(i[d]=l[d]);let c=o.moves;if(Je(c))for(let d of Object.values(c))Je(d)&&Array.isArray(d.order)&&s.add(un.order),Je(d)&&Array.isArray(d.nudge)&&(d.nudge[0]||d.nudge[1])&&s.add(un.elementNudges);delete o.moves;let p=o.tokens;if(Je(p)&&"positions"in p){let d=p.positions;Je(d)&&Object.keys(d).length&&s.add(un.positions),delete p.positions}return o.specVersion=$i,o.libraryVersion=t.version,Od(o),r(c0(o))}function l0(e,t){let n=new Map;for(let o of tt){let s=e[o],r=s&&t.parts[s.part];if(!(!s||!r))for(let[i,l]of Object.entries(r.slots)){let a=l.template==="wrapper"&&(o==="header"||o==="navigation")?"wrapper":`${o}:${l.template}`,c=n.get(a)??[];c.push({section:o,slot:i,def:l,arrangement:s.slots?.[i]??Vn(l)}),n.set(a,c)}}return n}function Od(e){let t=Je(e.parts)?e.parts:{},n=Je(e.layout)&&Je(e.layout.boxes)?e.layout.boxes:{};for(let s of Object.values(t))if(Je(s)){for(let[r,i]of Object.entries(s.slots??{})){let l=i.held??[],a=i.grid?i.pieces.reduce((u,h)=>Math.max(u,h.cell?h.cell.r+h.cell.h-1:0),0):0,c=l.map(({cell:u,...h})=>{let f={...h,hidden:!0};return i.grid&&a<Xe&&(f.cell={c:1,w:i.grid.cols,r:++a,h:1}),f}),{held:p,...d}=i;n[Wt(s.part,r)]={...d,pieces:[...i.pieces,...c]}}delete s.slots}let o=Je(e.layout)?e.layout.page:void 0;Object.keys(n).length||o?e.layout={boxes:n,...o?{page:o}:{}}:delete e.layout,e.specVersion=Uv}function Zv(e){let t=Je(e.parts)?e.parts:{},n=Je(e.layout)&&Je(e.layout.boxes)?e.layout.boxes:{};for(let s of Object.values(t)){if(!Je(s))continue;let r=`slot:${s.part}/`;for(let[i,l]of Object.entries(n)){if(!i.startsWith(r))continue;let a=l.pieces.filter(c=>c.hidden).map(({cell:c,hidden:p,...d})=>d);(s.slots??={})[i.slice(r.length)]={...l,pieces:l.pieces.filter(c=>!c.hidden),...a.length?{held:a}:{}}}}let o=Je(e.layout)?e.layout.page:void 0;o?e.layout={boxes:{},page:o}:delete e.layout,e.specVersion=$i}function Xv(e,t){let n=typeof e.libraryVersion=="number"?e.libraryVersion:$i;return t.migrations.some(o=>o.version>n)}function c0(e){let{specVersion:t,libraryVersion:n,...o}=e;return{specVersion:t,libraryVersion:n,...o}}function Kv(e,t,n,o,s){let r=new Map;for(let[i,l]of Object.entries(t))r.set(l,[...r.get(l)??[],i]);for(let[i,l]of r)if(l.filter(c=>e.slots?.[c]||e.layout?.[c]||e.grid?.[c]||e.pieces?.[c]).length){if(l.some(c=>e.slots?.[c])){let c=[...e.slots?.[i]??[]],p=d=>{if(Ge(d)&&c.includes(d))return s.add(un.dropped);c.push(d)};for(let d of l)for(let u of e.slots?.[d]??n[d]??[])p(u);if(!e.slots?.[i]){let d=new Set(l.flatMap(u=>n[u]??[]));(o?.slots[i]?.default??[]).forEach((u,h)=>{!d.has(u)&&!c.includes(u)&&c.splice(Math.min(h,c.length),0,u)})}(e.slots??={})[i]=c.slice(0,Bt)}for(let c of l)e.pieces?.[c]&&(e.pieces[i]={...e.pieces[c],...e.pieces[i]??{}}),e.layout?.[c]?.nudge&&Object.keys(e.layout[c].nudge).length&&s.add(un.nudges),delete e.slots?.[c],delete e.layout?.[c],delete e.grid?.[c],delete e.pieces?.[c]}}function qv(e,t,n){let o={part:e.part,modifiers:{...Je(e.modifiers)?e.modifiers:{}}},s=new Set([...Object.keys(e.slots??{}),...Object.keys(e.layout??{}),...Object.keys(e.grid??{}),...Object.keys(e.pieces??{})]);for(let r of s){let i=t?.slots[r];if(!i){(e.slots?.[r]?.length||e.grid?.[r]?.held?.length)&&n.add(un.dropped);continue}Rd(o,r,i,Yv(i,e.slots?.[r],e.layout?.[r],e.grid?.[r],e.pieces?.[r],n))}return o}function Rd(e,t,n,o){if(Gv(o,Vn(n))){delete e.slots?.[t],e.slots&&!Object.keys(e.slots).length&&delete e.slots;return}(e.slots??={})[t]=o}function Yv(e,t,n,o,s,r){let i=[],l=new Set;(t??e.default).forEach((m,g)=>{let w=dt(m);if(!(e.kinds.includes(w)&&(Ge(m)?!a0(w)&&!l.has(w):a0(w))))return r.add(un.dropped);Ge(m)&&l.add(w),i.push({piece:d0({id:Ge(m)?w:"c0",entry:structuredClone(m)},s),index:g})}),n?.nudge&&Object.values(n.nudge).some(m=>Array.isArray(m)&&(m[0]||m[1]))&&r.add(un.nudges);let c=i.slice(0,Bt),p=(o?.held??[]).map(m=>m.entry).filter(m=>{let g=m!==void 0&&e.kinds.includes(dt(m))&&(!Ge(m)||!l.has(m));return g?Ge(m)&&l.add(m):r.add(un.dropped),g}).map(m=>d0({id:Ge(m)?m:"c0",entry:structuredClone(m)},s)).slice(0,Math.max(0,Bt-c.length)),d=e.grid??(o?Ko:void 0);if(d){let m={...Ns(d)};return o&&(o.cols&&(m.cols=o.cols),o.rows&&(m.rows=o.rows),o.gapX!==void 0&&(m.gapX=o.gapX),o.gapY!==void 0&&(m.gapY=o.gapY),o.rowMin!==void 0&&(m.rowMin=o.rowMin)),{pieces:Xi(c.map(w=>w.piece),m.cols,d.place,(w,y)=>o?.cells?.[c[y].index]),grid:m,...p.length?{held:p}:{}}}p.length&&r.add(un.dropped);let u=Jv(c,n);if(u.every(m=>m.items.length===1&&!m.align))return{pieces:c.map(m=>m.piece)};let h=[],f=0;for(let m of u)for(let g=0;g<m.items.length;g+=12){let w=m.items.slice(g,g+12);f+=1;let y=w.length,b=Math.floor(12/y),v=1;w.forEach((x,S)=>{let A=S===y-1?13-v:b,L={c:v,w:A,r:f,h:1},U=m.align==="between"?S===0?"start":S===y-1?"end":"center":u0(m.align);U&&(L.x=U),h.push({...x,cell:L}),v+=A})}return{pieces:h,grid:Ns(Ko)}}function d0(e,t){let n=Ge(e.entry)?t?.[e.entry]:void 0;return n&&(n.hide?.length||n.labels&&Object.keys(n.labels).length)&&(e.settings=structuredClone(n)),e}function Jv(e,t){let n=[],o=0;return e.forEach(({piece:s,index:r},i)=>{let l=t?.row?.[r];for(i>0&&(l===void 0||l>o)&&(o+=1);n.length<=o;)n.push({items:[]});n[o].items.push(s)}),n.forEach((s,r)=>{let i=t?.align?.[String(r)];(i==="between"||u0(i))&&(s.align=i)}),n.filter(s=>s.items.length)}function m0(e,t){let n=e.tokens;if(!Je(n)||!Je(n.elements)||!Object.keys(t).length)return;let o=n.elements;n.elements=Object.fromEntries(Object.entries(o).map(([s,r])=>[t[s]??s,r]))}function p0(e,t,n){let o=typeof e.libraryVersion=="number"?e.libraryVersion:$i,s=t.migrations.filter(i=>i.version>o);if(!s.length)return;let r=Je(e.parts)?e.parts:{};for(let i of s){for(let l of Object.values(r))if(Je(l)){for(let[a,c]of Object.entries(i.slotRenames[l.part]??{})){let p=l.slots?.[a];if(p)if(delete l.slots[a],l.slots[c]){let d=l.slots[c],u=new Set([...d.pieces,...d.held??[]].map(f=>f.id)),h=[...p.pieces,...p.held??[]].filter(f=>!u.has(f.id)).map(({cell:f,...m})=>m);h.length<p.pieces.length+(p.held?.length??0)&&n.add(un.dropped),d.grid?d.held=[...d.held??[],...h].slice(0,Bt):d.pieces=[...d.pieces,...h].slice(0,Bt)}else l.slots[c]=p}for(let[a,c]of Object.entries(i.retired[l.part]??{}))if(!(!Je(l.modifiers)||!(a in l.modifiers))){if(l.modifiers[a]===!1)for(let p of Object.values(l.slots??{}))p.pieces=p.pieces.filter(d=>d.id!==c),p.held&&(p.held=p.held.filter(d=>d.id!==c));delete l.modifiers[a]}}m0(e,i.addressRenames)}e.libraryVersion=t.version}var hl=class{past=[];future=[];lastKey=null;lastAt=0;record(t,n,o=Date.now()){n!==void 0&&n===this.lastKey&&o-this.lastAt<700&&this.past.length>0||(this.past.push(JSON.stringify(t)),this.past.length>60&&this.past.shift()),this.future=[],this.lastKey=n??null,this.lastAt=o}undo(t){let n=this.past.pop();return n===void 0?null:(this.future.push(JSON.stringify(t)),this.lastKey=null,JSON.parse(n))}redo(t){let n=this.future.pop();return n===void 0?null:(this.past.push(JSON.stringify(t)),this.lastKey=null,JSON.parse(n))}canUndo(){return this.past.length>0}canRedo(){return this.future.length>0}clear(){this.past=[],this.future=[],this.lastKey=null}};var ml=class{constructor(t,n,o=()=>{}){this.lib=t;this.onChange=o;this.current=structuredClone(n)}lib;onChange;current;history=new hl;spec(){return this.current}dispatch(t){let n=yd(this.current,t,this.lib);return n.ok&&(this.history.record(this.current),this.current=n.spec,this.onChange(this.current,"edit")),n}amend(t){let n=yd(this.current,t,this.lib);!n.ok||JSON.stringify(n.spec)===JSON.stringify(this.current)||(this.current=n.spec,this.onChange(this.current,"edit"))}look(t,n){let o=JSON.stringify(this.current);n(this.current),JSON.stringify(this.current)!==o&&(this.history.record(JSON.parse(o),t),this.onChange(this.current,"look"))}load(t,n=!1){n?this.history.clear():this.history.record(this.current),this.current=structuredClone(t),this.onChange(this.current,"load")}undo(){let t=this.history.undo(this.current);t&&(this.current=t,this.onChange(this.current,"undo"))}redo(){let t=this.history.redo(this.current);t&&(this.current=t,this.onChange(this.current,"redo"))}canUndo(){return this.history.canUndo()}canRedo(){return this.history.canRedo()}};var n3=["index","forum","topic","profile","members"],fl=class extends Error{},_t=()=>{throw new fl},Rt=e=>e&&typeof e=="object"&&!Array.isArray(e)?e:_t(),Mt=(e,t,n)=>typeof e=="number"&&Number.isInteger(e)&&e>=t&&e<=n?e:_t(),Id=e=>typeof e=="number"&&Number.isFinite(e)?e:_t(),_d=e=>typeof e=="boolean"?e:_t(),Yt=(e,t,n)=>typeof e=="string"&&e.length<=t&&(!n||n.test(e))?e:_t(),vn=(e,t)=>t.includes(e)?e:_t();function zd(e){let t=Rt(e);return{section:vn(t.section,tt),slot:Yt(t.slot,40,/^[\w-]+$/)}}function Do(e){let t=Rt(e),n=Yt(t.id,200);return!Gi.test(n)&&!Fs.test(n)&&!Cn.test(n)&&!$e(n)&&_t(),{...zd(t),id:n}}function o3(e){let t=Rt(e);return t.piece!==void 0?{piece:Do(t.piece)}:{address:Yt(t.address,200,Nl)}}var gl=Math.max(oo,Dt);function g0(e){let t=Rt(e),n={c:Mt(t.c,1,gl),w:Mt(t.w,1,gl),r:Mt(t.r,1,Xe),h:Mt(t.h,1,Xe)};return t.x!==void 0&&(n.x=vn(t.x,Sn)),t.y!==void 0&&(n.y=vn(t.y,Sn)),n}function b0(e){let t=Yt(e,200);return!Gi.test(t)&&!Fs.test(t)&&!Cn.test(t)&&!$e(t)&&_t(),t}function w0(e){let t=Rt(e);return(!Array.isArray(t.cells)||t.cells.length>Bt)&&_t(),{rows:Mt(t.rows,1,Xe),cells:t.cells.map(n=>({id:b0(Rt(n).id),cell:g0(Rt(n).cell)}))}}function Pd(e){let t=Rt(e);return t.kind==="insert"?{kind:"insert",slot:zd(t.slot),index:Mt(t.index,0,Bt)}:t.kind==="cell"?{kind:"cell",slot:zd(t.slot),cell:g0(t.cell),...t.fine!==void 0?{fine:w0(t.fine)}:{}}:_t()}function s3(e){let t=Rt(e);if(t.t==="addBox")return{t:"addBox",region:vn(t.region,hn),index:Mt(t.index,0,Er.length+8)};let n=typeof t.container=="string"&&Tl(t.container)?t.container:_t();switch(t.t){case"removeBox":return Ml.test(n)?{t:"removeBox",container:n}:_t();case"region":return{t:"region",container:n,region:vn(t.region,hn),index:Mt(t.index,0,Er.length+8)};case"size":{if(t.size===null)return{t:"size",container:n,size:null};let o=Rt(t.size),s={};return o.width!==void 0&&(s.width=o.width==="full"?"full":{px:Mt(Rt(o.width).px,200,2e3)}),o.align!==void 0&&(s.align=vn(o.align,["start","center","end"])),o.minHeight!==void 0&&(s.minHeight=Mt(o.minHeight,0,800)),{t:"size",container:n,size:s}}}return _t()}function r3(e){let t=Rt(e),n={a:Yt(t.a,200,Nl),tag:Yt(t.tag,20,/^[a-z][a-z0-9-]*$/)};if(t.text!==void 0&&(n.text=Yt(t.text,200)),t.fg!==void 0&&(n.fg=Yt(t.fg,80)),t.bg!==void 0&&((!Array.isArray(t.bg)||t.bg.length>40)&&_t(),n.bg=t.bg.map(o=>Yt(o,200))),t.theme!==void 0&&(n.theme=vn(t.theme,["light","dark"])),t.now!==void 0){let o=Rt(t.now);Object.keys(o).length>30&&_t(),n.now=Object.fromEntries(Object.entries(o).map(([s,r])=>[Yt(s,30,/^\w+$/),typeof r=="number"?Id(r):Yt(r,80)]))}return n}function v0(e){try{let t=Rt(e),n=Mt(t.gen,0,Number.MAX_SAFE_INTEGER);switch(t.t){case"ready":return{t:"ready",gen:n};case"drop":return{t:"drop",gen:n,piece:Do(t.piece),target:Pd(t.target)};case"add":return{t:"add",gen:n,target:t.target===null?null:Pd(t.target)};case"dropEl":return{t:"dropEl",gen:n,el:Yt(t.el,200,Zi),target:Pd(t.target)};case"hideEl":return{t:"hideEl",gen:n,el:Yt(t.el,200,Zi)};case"page":return{t:"page",gen:n,edit:s3(t.edit)};case"resize":return{t:"resize",gen:n,piece:Do(t.piece),c:Mt(t.c,1,gl),r:Mt(t.r,1,Xe),w:Mt(t.w,1,gl),h:Mt(t.h,1,Xe),...t.fine!==void 0?{fine:w0(t.fine)}:{}};case"remove":return{t:"remove",gen:n,piece:Do(t.piece)};case"copy":return{t:"copy",gen:n,piece:Do(t.piece)};case"layer":return{t:"layer",gen:n,piece:Do(t.piece),to:vn(t.to,["front","back","forward","backward"])};case"select":{let o=t.ref===null?null:o3(t.ref);if(!Array.isArray(t.chain)||t.chain.length>13||o&&!t.chain.length||!o&&t.chain.length)return _t();let s={t:"select",gen:n,ref:o,chain:t.chain.map(r3)};return t.piece!==void 0&&t.piece!==null&&(s.piece=Do(t.piece)),t.open===!0&&(s.open=!0),s}case"scroll":{let o=Rt(t.anchor);return{t:"scroll",gen:n,anchor:{value:o.value===null?null:Yt(o.value,200),offset:Id(o.offset),top:Id(o.top)}}}case"key":return{t:"key",gen:n,key:Yt(t.key,20),ctrl:_d(t.ctrl),meta:_d(t.meta),shift:_d(t.shift)};case"found":return{t:"found",gen:n,count:Mt(t.count,0,1e6)};case"lost":return{t:"lost",gen:n,piece:Do(t.piece)};case"go":return{t:"go",gen:n,page:vn(t.page,n3)};case"colWidth":return{t:"colWidth",gen:n,section:vn(t.section,tt),zone:vn(t.zone,["c1","c2","c3"]),cols:Mt(t.cols,1,48)};case"fit":{let o=Array.isArray(t.sizes)&&t.sizes.length<=_s?t.sizes:_t();return{t:"fit",gen:n,section:vn(t.section,tt),sizes:o.map(s=>({id:b0(Rt(s).id),h:Mt(Rt(s).h,1,Tr)}))}}default:return null}}catch(t){if(t instanceof fl)return null;throw t}}var i3=4e3,bl=class{constructor(t,n,o,s=()=>{}){this.onMessage=o;this.onShow=s;let r=n.cloneNode(!1);r.id=`${n.id}-b`,n.after(r),this.frames=[n,r],t.style.position="relative";for(let i of this.frames)Object.assign(i.style,{position:"absolute",top:"0",left:"0"});this.hide(r),addEventListener("message",i=>this.receive(i))}onMessage;onShow;frames;front=0;shown=-1;pending=-1;timer;all(){return[...this.frames]}shownFrame(){return this.frames[this.front]}get gen(){return this.shown}show(t,n){this.pending=n;let o=this.frames[1-this.front];o.srcdoc=t,clearTimeout(this.timer),this.timer=setTimeout(()=>this.swap(n),i3)}toFrame(t,n){let o=this.shownFrame(),s=o.getBoundingClientRect(),r=o.offsetWidth?s.width/o.offsetWidth:1;return{x:(t-s.left)/r,y:(n-s.top)/r}}post(t){this.shown<0||this.shownFrame().contentWindow?.postMessage({...t,gen:this.shown},"*")}hide(t){t.style.visibility="hidden",t.style.pointerEvents="none",t.setAttribute("aria-hidden","true"),t.tabIndex=-1}swap(t){if(t!==this.pending)return;clearTimeout(this.timer);let n=this.frames[this.front];this.front=1-this.front;let o=this.frames[this.front];this.shown=t,this.pending=-1,o.style.visibility="",o.style.pointerEvents="",o.removeAttribute("aria-hidden"),o.removeAttribute("tabindex"),this.hide(n),this.onShow()}receive(t){let n=this.frames.findIndex(s=>s.contentWindow===t.source);if(n<0)return;let o=v0(t.data);if(o){if(o.t==="ready"){n!==this.front&&o.gen===this.pending&&this.swap(o.gen);return}n===this.front&&o.gen===this.shown&&this.onMessage(o)}}};var a3={index:["header","navigation","index","boardStats"],forum:["header","navigation","topicList"],topic:["header","navigation","postRow"],profile:["header","navigation","profile"],members:["header","navigation","memberList"]},l3={link:"Your own link",fact:"Your own fact",text:"Your own words"},Tt=(e,t={},...n)=>{let o=document.createElement(e);for(let[s,r]of Object.entries(t))o.setAttribute(s,r);return o.append(...n),o},wl=class{constructor(t,n,o){this.button=t;this.box=n;this.host=o;t.addEventListener("click",()=>this.toggle(!this.open))}button;box;host;note=null;noteTimer;open=!1;form=null;made=new Map;stampFamily="";toggle(t){this.open=t,this.draw()}draw(){let{button:t,box:n}=this;if(n.hidden=!this.open,t.setAttribute("aria-pressed",String(this.open)),t.textContent=this.open?"Close pieces":"Add pieces",!this.open)return;n.replaceChildren();let o=Tt("button",{type:"button",class:"pv-btn tune-small pv-drawer-close","aria-label":"Close the pieces drawer"},"Close");if(o.addEventListener("click",()=>{this.toggle(!1),t.focus()}),n.append(o),this.host.phone()){n.append(Tt("p",{class:"small pv-drawer-note"},"Switch to Desktop or Tablet to add pieces. Phones get the look settings."));return}this.note=Tt("p",{class:"small pv-drawer-note",role:"status"},"Drag a piece onto the page. A pink bar or box shows where it lands. Let go anywhere else to stop."),n.append(this.note);let s=this.host.spec(),r=this.host.lib(),i=new Set(a3[this.host.page()]),l=[];for(let[a,c]of Ut(s,r)){let p=c.filter(x=>i.has(x.section));if(!p.length)continue;let d=p[0].section,u=Tt("div",{class:"pv-drawer-group"},Tt("h3",{},this.host.componentName(a,d)));for(let x of p)for(let S of En(x.arrangement)){let A=this.chip(`\u21A9 ${pt(S)}`,"pv-chip pv-chip-back"),L={section:x.section,slot:x.slot,id:S.id};this.drag(A,()=>({entry:null,kind:dt(S.entry),own:Ge(S.entry),piece:L})),u.append(A)}let h=new Set(Ds(c).filter(x=>Ge(x.entry)).map(x=>dt(x.entry))),f=[...new Set(p.flatMap(x=>x.def.kinds))],m=x=>en[x]??x,g=x=>p.some(S=>r.scope?.[S.def.blocks[x]??""]?.copyable!==!1),w=f.filter(x=>!xn.includes(x));for(let x of[...w.filter(S=>!h.has(S)),...w.filter(S=>h.has(S)&&g(S))]){let S=this.chip(h.has(x)?`${m(x)} (another)`:m(x),"pv-chip");S.dataset.kind=x;let A=p.map(L=>L.def.blocks[x]).find(L=>L);this.drag(S,()=>({entry:x,kind:x,own:!0,...A?{block:A}:{}})),u.append(S)}let y=p[0].def.template,b=new Map;for(let[,x]of Ut(s,r))for(let S of x)for(let A of S.arrangement.pieces){let L=dt(A.entry),U=Ep[L]??gn(S.def,A),X=U?r.scope?.[U]:void 0;!U||!X||!Ge(A.entry)||f.includes(L)||b.has(L)||!X.copyable||!X.fits.includes(y)||b.set(L,U)}for(let[x,S]of b){let A=this.chip(m(x),"pv-chip");A.dataset.kind=x,A.dataset.block=S,this.drag(A,()=>({entry:x,kind:x,own:!0,block:S})),u.append(A)}for(let[x,S]of Object.entries(Mr)){let A=r.scope?.[S];if(!A||f.includes(x)||!A.fits.includes(y))continue;let L=this.chip(m(x),"pv-chip pv-chip-shape");L.dataset.kind=x,L.dataset.block=S,this.drag(L,()=>({entry:x,kind:x,own:!0,block:S})),u.append(L)}let v=Object.entries(Xo).filter(([x,S])=>!f.includes(x)&&r.scope?.[S]?.fits?.includes(y));if(v.length){let x=Tt("select",{class:"pv-stamp-family","aria-label":"Ornament style for new stamps"});for(let[S,A]of[["","Ornaments: the skin's own"],...xo.map(L=>[L,`Ornaments: ${_i[L]}`])]){let L=Tt("option",{value:S},A);S===this.stampFamily&&(L.selected=!0),x.append(L)}x.addEventListener("change",()=>this.stampFamily=x.value),u.append(x);for(let[S,A]of v){let L=this.chip(m(S),"pv-chip pv-chip-shape pv-chip-stamp");L.dataset.kind=S,L.dataset.block=A,this.drag(L,()=>({entry:S,kind:S,own:!0,block:A,...this.stampFamily?{settings:{stamp:{family:this.stampFamily}}}:{}})),u.append(L)}}for(let x of xn){if(!f.includes(x))continue;let S=this.made.get(`${a}:${x}`);if(S){let L=this.chip(`${pt({entry:S})}`,"pv-chip pv-chip-own");this.drag(L,()=>({entry:S,kind:x,own:!1})),u.append(L)}let A=Tt("button",{type:"button",class:"pv-chip pv-chip-own","aria-expanded":String(this.form?.key===a&&this.form.kind===x)},`${l3[x]}\u2026`);A.addEventListener("click",()=>{this.form=this.form?.key===a&&this.form.kind===x?null:{key:a,kind:x},this.draw()}),u.append(A),this.form?.key===a&&this.form.kind===x&&u.append(this.ownForm(a,x))}u.children.length>1&&l.push(u)}l.length||n.append(Tt("p",{class:"small"},"Every piece on this page is in place.")),n.append(...l)}tapped(t){let n=this.note;n&&(n.textContent=`To add "${t.textContent??""}", hold it and drag it onto the page. A pink bar or box shows where it lands.`,n.classList.add("pv-drawer-held"),n.scrollIntoView({block:"nearest"}),clearTimeout(this.noteTimer),this.noteTimer=setTimeout(()=>n.classList.remove("pv-drawer-held"),2500))}chip(t,n){return Tt("button",{type:"button",class:n},t)}ownForm(t,n){let o=Tt("form",{class:"pv-drawer-form"}),s=Tt("p",{class:"tune-note tune-slot-error",role:"alert"}),r=(l,a)=>{let c=Tt("input",a);return o.append(Tt("label",{class:"tune-row"},l,c)),c},i;if(n==="link"){let l=r("Words",{type:"text",maxlength:"40",name:"label",required:""}),a=r("Address",{type:"text",name:"href",placeholder:"https://\u2026 or index.php?\u2026",required:""});i=()=>kn(l.value.trim())?Ts(a.value.trim())?{kind:"link",label:l.value.trim(),href:a.value.trim()}:"Start the address with https://, /, index.php or ?, with no spaces or quotes.":"Type 1 to 40 characters, with no < or >."}else if(n==="fact"){let l=r("Words beside it",{type:"text",maxlength:"40",name:"label",required:""}),a=r("Custom field number",{type:"number",min:"1",step:"1",name:"field",required:""});i=()=>kn(l.value.trim())?Number.isInteger(Number(a.value))&&Number(a.value)>0?{kind:"fact",label:l.value.trim(),field:Number(a.value)}:"Type the field's number from your Admin CP.":"Type 1 to 40 characters, with no < or >."}else{let l=Tt("textarea",{name:"text",maxlength:String(Ii),rows:"3",required:""});o.append(Tt("label",{class:"tune-row"},"Your words",l)),i=()=>Os(l.value.trim())?{kind:"text",text:l.value.trim()}:`Type up to ${Ii} characters, with no < or >.`}return o.append(Tt("button",{type:"submit",class:"pv-btn"},"Make the piece"),s),o.addEventListener("submit",l=>{l.preventDefault();let a=i();if(typeof a=="string")return void(s.textContent=a);this.made.set(`${t}:${n}`,a),this.form=null,this.draw()}),o}drag(t,n){t.style.touchAction="none",t.addEventListener("pointerdown",o=>{if(o.button!==0)return;let s=o.pointerId,r=o.clientX,i=o.clientY,l=null;try{t.setPointerCapture(s)}catch{}let a=this.host.stage(),c=a.shownFrame().parentElement,p=(w,y)=>{let b=c.getBoundingClientRect();return w<b.left||w>b.right||y<b.top||y>b.bottom?{x:-1e5,y:-1e5}:a.toFrame(w,y)},d=w=>{if(w.pointerId===s){if(!l){if(Math.hypot(w.clientX-r,w.clientY-i)<4)return;let y=n();this.host.arm(y.entry,y.block,y.settings),a.post({t:"armAdd",kind:y.kind,own:y.own,...y.block?{block:y.block}:{},...y.piece?{piece:y.piece}:{}}),l=Tt("div",{class:"pv-ghost"},t.textContent??""),document.body.append(l),this.box.classList.add("pv-drawer-away")}l.style.left=`${w.clientX}px`,l.style.top=`${w.clientY}px`,a.post({t:"pointer",phase:"move",...p(w.clientX,w.clientY)})}},u=w=>{if(t.removeEventListener("pointermove",d),t.removeEventListener("pointerup",h),t.removeEventListener("pointercancel",f),removeEventListener("keydown",m,!0),removeEventListener("blur",g),!l){w&&this.tapped(t);return}l.remove(),w?(a.post({t:"pointer",phase:"up",...p(w.clientX,w.clientY)}),this.box.classList.remove("pv-drawer-away"),this.toggle(!1)):(this.host.arm(null),a.post({t:"pointer",phase:"cancel",x:0,y:0}),this.box.classList.remove("pv-drawer-away"))},h=w=>w.pointerId===s&&u(w),f=w=>w.pointerId===s&&u(null),m=w=>{w.key==="Escape"&&l&&(w.preventDefault(),w.stopImmediatePropagation(),u(null))},g=()=>u(null);t.addEventListener("pointermove",d),t.addEventListener("pointerup",h),t.addEventListener("pointercancel",f),addEventListener("keydown",m,!0),addEventListener("blur",g)})}};async function Li(e,t={}){let n=await fetch(e,{credentials:"same-origin",...t,headers:{"content-type":"application/json",...t.headers??{}}}),o=await n.json().catch(()=>({}));if(!n.ok)throw new Error(o.error||"Something went wrong. Please try again.");return o}async function y0(){try{return!!(await Li("/api/me")).user}catch{return!1}}var x0=()=>Li("/api/skins"),k0=e=>Li(`/api/skins/${encodeURIComponent(e)}`),S0=(e,t,n)=>Li("/api/skins",{method:"POST",body:JSON.stringify({...n?{id:n}:{},name:e,spec:E0(t)})}),C0=e=>Li(`/api/skins/${encodeURIComponent(e)}`,{method:"DELETE"});function Nd(e){return!!e.images.background?.startsWith("blob:")}function E0(e){if(!Nd(e))return e;let t=structuredClone(e);return delete t.images.background,t}var Fd="musewith-preview-draft";function $0(){try{let e=JSON.parse(localStorage.getItem(Fd)??"null");return e&&typeof e.base=="string"&&e.spec&&typeof e.spec=="object"?e:null}catch{return null}}function L0(e){try{localStorage.setItem(Fd,JSON.stringify({...e,spec:E0(e.spec)}))}catch{}}function vl(){try{localStorage.removeItem(Fd)}catch{}}var kl=matchMedia(Md),c3="/skin-builder/preview/pack/",Bd=new Map;function jo(e){return Bd.has(e)||Bd.set(e,fetch(`${c3}${e}?v=9db897691eb2`).then(t=>{if(!t.ok)throw new Error(`Could not load ${e}`);return t.json()})),Bd.get(e)}var J={spec:"",page:"index",theme:"light",extra:null,viewer:"member",width:matchMedia("(max-width: 699px)").matches?"phone":"desktop",zoom:!1,scroll:null,selected:null,selectedRef:null},Hd=new Map,gt,fr=[],d3=`data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><rect width="80" height="80" fill="#8a9bb0"/><circle cx="40" cy="31" r="15" fill="#dfe5ec"/><path d="M12 80c3-18 15-27 28-27s25 9 28 27z" fill="#dfe5ec"/></svg>')}`;function p3(e){let t={"m-2":"m-4","g-2":"g-4","acp-0":"acp-1","mcp-0":"mcp-1","group-2":"group-4"};return e=e.replace(/(<span\b[^>]*\bclass="[\w-]*username\b[^"]*"[^>]*>)\s*(<\/span>)/g,"$1Member Name$2"),e=e.replace(/(\bWelcome(?: back)?,?\s*<span\b[^>]*>)\s*(<\/span>)/g,"$1Member Name$2"),e=e.replaceAll("<!--mw:me-->",`<img src="${d3}" alt="">`),e=e.replace(/\bdata-mw-g="2"/g,'data-mw-g="4"'),e.replace(/\bclass=(["'])([^"']*)\1/g,(n,o,s)=>`class=${o}${s.split(/(\s+)/).map(r=>t[r]??r).join("")}${o}`)}var ve=e=>document.getElementById(e);function yn(){let e=Hd.get(J.spec);if(!e){let t=(fr.find(n=>n.id===J.spec)??fr[0]).spec;Hd.set(J.spec,e=new ml(gt,t,u3))}return e}var _n=()=>yn().spec(),jd="load";function u3(e,t){jd=t,t!=="load"&&Ud(),Kd(),t!=="look"&&(t!=="edit"&&gr(),Cl?.(),to())}function Vd(e,t=[]){try{let n=h0(e,gt),o=[...new Set([...t,...n.notes])];return o.length&&Pt(o.join(" ")),n.spec}catch(n){return Pt(n instanceof Ls?n.message:"This skin couldn't be opened."),null}}var wo,N0={ornline:{w:12,h:3},orncenter:{w:3,h:4},ornmark:{w:2,h:3},orncorner:{w:4,h:6}},Ho=null,F0=null,B0=()=>!1,yl=e=>`${e.section}/${e.slot}/${e.id}`;function h3(e){switch(e.t){case"scroll":J.scroll=e.anchor;return;case"select":if(!e.ref){if(!J.selected)return;gr(),Cl?.();return}J.selected=v3(e.chain,e.piece?yl(e.piece):void 0),J.selectedRef=e.ref,H0?.();return;case"drop":{let t=J.selectedRef;t&&"piece"in t&&yl(t.piece)===yl(e.piece)&&(J.selectedRef={piece:{...e.target.slot,id:e.piece.id}}),eo({t:"drop",piece:e.piece,target:e.target})&&(Wd={...e.target.slot,id:e.piece.id});return}case"add":Ho&&e.target&&eo({t:"add",entry:Ho.entry,...Ho.block?{block:Ho.block}:{},...Ho.settings?{settings:Ho.settings}:{},target:e.target}),Ho=null;return;case"resize":eo({t:"resize",piece:e.piece,c:e.c,r:e.r,w:e.w,h:e.h,...e.fine?{fine:e.fine}:{}});return;case"remove":J.selected?.piece?.startsWith(yl(e.piece))&&gr(),eo({t:"remove",piece:e.piece});return;case"dropEl":eo({t:"dropEl",el:e.el,target:e.target});return;case"page":eo(e.edit);return;case"hideEl":gr(),eo({t:"hideEl",el:e.el});return;case"layer":eo({t:"layer",piece:e.piece,to:e.to});return;case"copy":eo({t:"copy",piece:e.piece});return;case"key":B0({key:e.key,ctrlKey:e.ctrl,metaKey:e.meta,shiftKey:e.shift});return;case"lost":Pt("That piece landed where it can't be seen. Press Undo to bring it back.");return;case"found":{if(!no)return;let t=e.count===0?no.pages.shift():void 0;t?(J.page=t,J.scroll=null,to()):no=null;return}case"colWidth":eo({t:"zone",section:e.section,op:{op:"width",zone:e.zone,cols:e.cols}});return;case"fit":(jd==="edit"||jd==="look")&&yn().amend({t:"fit",section:e.section,sizes:e.sizes});return;case"go":J.page=e.page,J.scroll=null,to();return}}function eo(e){no=null;let t=yn().dispatch(e);return t.ok?t.notes.length&&Pt(t.notes.join(". ")+"."):Pt(t.reason),t.ok}var Wd=null,He={id:"",spec:null,list:[],max:25,member:!1},Pt=e=>ve("pv-save-status").textContent=e;function D0(e){let t=ve("pv-status"),n=document.createElement("button");n.type="button",n.textContent="Refresh page",n.addEventListener("click",()=>location.reload()),t.replaceChildren(e+" ",n),t.classList.add("pv-problem")}function Kd(){let e=Hd.get(J.spec);ve("pv-undo").disabled=!e?.canUndo(),ve("pv-redo").disabled=!e?.canRedo()}var A0;function Ud(){clearTimeout(A0),A0=setTimeout(()=>L0({base:J.spec,...He.id?{savedId:He.id}:{},name:ve("pv-name").value,spec:_n()}),400)}var Dd=()=>{};function Sl(){if(ve("pv-back").textContent=He.id?"Back to saved":"Start over",ve("pv-login").hidden=He.member,ve("pv-save-tools").hidden=!He.member,!He.member)return;ve("pv-save").textContent=He.id?"Save changes":"Save",ve("pv-save-new").hidden=!He.id,ve("pv-delete").hidden=!He.id;let e=ve("pv-saved");e.replaceChildren(Object.assign(document.createElement("option"),{value:"",textContent:He.list.length?`Your saved skins (${He.list.length} of ${He.max})`:"No saved skins yet"}),...He.list.map(t=>Object.assign(document.createElement("option"),{value:t.id,textContent:t.name}))),e.value=He.id,e.disabled=!He.list.length}async function Gd(){let e=await x0();He.list=e.skins,He.max=e.max}async function M0(e,t){Pt("Opening\u2026");try{let n=await k0(e);Pt(`Opened ${n.name}.`);let o=Vd(n.spec,n.notes);if(!o)return;He.id=n.id,He.spec=structuredClone(o),ve("pv-name").value=n.name,history.replaceState(null,"",`?skin=${encodeURIComponent(n.id)}`),vl(),yn().load(o,!0)}catch(n){Pt(n.message)}Sl(),t(),to()}async function T0(e){let t=ve("pv-name"),n=t.value.trim()||_n().board.name;t.value=n;let o=_n();Pt("Saving\u2026");try{let s=await S0(n,o,e?void 0:He.id||void 0);He.id=s.id,He.spec=structuredClone(o),history.replaceState(null,"",`?skin=${encodeURIComponent(s.id)}`),await Gd(),vl(),Pt(`Saved ${s.name}.${Nd(o)?" The picture from this device stays here only. Paste its address from your board's File Manager to keep it.":""}`)}catch(s){Pt(s.message)}Sl()}var no=null;function O0(){no&&wo.post({t:"find",hex:no.hex,kind:no.kind})}var H0;function gr(){J.selected=null,J.selectedRef=null}var j0=new Map;function V0(e){let[t,n,...o]=e.split("/"),s=o.join("/");return!t||!n||!s||!tt.includes(t)?null:{section:t,slot:n,id:s}}function m3(e){let t=V0(e);if(!t)return[];let n=_n().parts[t.section],o=gt.parts[n.part]?.card;if(o&&zs(n.part)&&Vt.includes(t.slot)){let i=`${n.part}/${t.slot}`,l=_n().layout?.canvases?.[i]??gt.canvases?.[i],a=l?.pieces.find(u=>u.id===t.id);if(!l||!a||typeof a.entry!="string")return[];let c=Fn(o,t.slot),p=new Set(Object.values(gt.parts[n.part].slots).filter(u=>u.template===c).flatMap(u=>u.kinds)),d=new Set(l.pieces.map(u=>u.id));return(Zo[a.entry]??[]).filter(u=>p.has(u)&&!d.has(u))}let s=bn(_n(),gt).parts[n.part]?.slots[t.slot];if(!s)return[];let r=an(_n(),t.section,s,t.slot).pieces.find(i=>i.id===t.id);return!r||typeof r.entry!="string"?[]:(Zo[r.entry]??[]).filter(i=>s.kinds.includes(i))}var W0={mini_profile:"Mini profile",post_row:"Post",profile:"Profile",forum_row:"Forum row",cat_head:"Category",topic_row:"Topic row",topic_list_head:"Topic list",board_stats:"Board stats",memberlist_row:"Member list entry",memberlist_head:"Member list",subf_head:"Subforums",redirect_row:"Link forum",crumbs:"Breadcrumb"},f3={a:"link",img:"picture",p:"words",ul:"list",ol:"list",li:"line in a list",button:"button",input:"box to type in",form:"form",nav:"menu",span:"words",strong:"bold words",b:"bold words",em:"words",i:"words",time:"date",table:"table",tr:"table row",td:"table cell",th:"table cell",label:"label",svg:"drawing",details:"drop-down",summary:"drop-down title",select:"menu",h1:"heading",h2:"heading",h3:"heading",h4:"heading",h5:"heading",h6:"heading"},g3=new Set(["span","p","em","i"]);function U0(e){let t=e.split("@")[0];if(t==="zones/wrapper")return"Page zone";if(t.includes("/")){let[s,r]=t.split("/");return r==="wrapper"?b3[s.split(".")[0]]??"Page":W0[r]??"Page"}let n=t.replace(/~\d+$/,""),o=j0.get(n)??gt.scope?.[n]?.kind;return o?en[o]??"Piece":"Piece"}var b3={header:"Header",navigation:"Menu"};function R0(e){let t=(e.text??"").replace(/\s+/g," ").trim(),n=t.length>28?`${t.slice(0,26)}\u2026`:t,o=!n&&g3.has(e.tag)?"shape":f3[e.tag]??"box";return`${U0(e.a)}: ${o}${n?` "${n}"`:""}`}function G0(e){let t=s=>"#"+s.map(r=>Math.max(0,Math.min(255,Math.round(r))).toString(16).padStart(2,"0")).join(""),n=/^color\(srgb ([\d.e-]+) ([\d.e-]+) ([\d.e-]+)(?: \/ ([\d.]+))?\)/.exec(e??"");if(n)return{hex:t([n[1],n[2],n[3]].map(s=>Number(s)*255)),alpha:n[4]===void 0?1:Number(n[4])};let o=/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?/.exec(e??"");return o?{hex:t([o[1],o[2],o[3]].map(Number)),alpha:o[4]===void 0?1:Number(o[4])}:null}var Zd=e=>{let t=G0(e);return t&&t.alpha>0?t.hex:""};function w3(e){if(!Array.isArray(e))return"";let t=e.map(o=>G0(String(o))).filter(o=>!!o&&o.alpha>0);if(!t.length)return"";let n=t[t.length-1].hex;for(let o=t.length-2;o>=0;o--)n=Wn(n,t[o].hex,Math.min(1,t[o].alpha));return n}function _0(e,t){let n=Zd(String(e.fg??"")),o=w3(e.bg);return n&&o&&(t==="light"||t==="dark")?{theme:t,color:n,behind:o}:void 0}function v3(e,t){let n=e[0],o=n.now??{},s=r=>typeof o[r]=="number"&&Number.isFinite(o[r])?o[r]:0;return{address:n.a,name:R0(n),parents:e.slice(1).map(r=>({address:r.a,name:R0(r),seen:_0(r,n.theme)})),seen:_0(n,n.theme),now:{size:s("size"),weight:s("weight"),spacing:s("spacing"),lineHeight:Math.round(s("lineHeight")*20)/20,padX:s("padX"),padY:s("padY"),radius:s("radius"),opacity:s("opacity"),color:Zd(String(o.color??"")),background:Zd(String(o.background??"")),width:s("width"),pic:o.pic===1,words:o.words!==0,guard:o.guard===1,framed:o.framed===1},phone:J.width==="phone",...t?{piece:t}:{}}}var P0=0,y3=0;function x3(e,t){for(let n of["header","navigation"])k3(e,t,n);mr(e,t,"postRow"),mr(e,t,"profile"),mr(e,t,"index"),mr(e,t,"topicList"),mr(e,t,"memberList"),mr(e,t,"boardStats")}function mr(e,t,n){let o=e.parts[n]?.part,s=o?gt.parts[o]:void 0;if(!o||!s?.card||!zs(o))return;let r=Dn(e.layout?.canvases,o);for(let i of Vt){let l=`${o}/${i}`,a=r.some(m=>Co(m,i)),c=a?e.layout?.canvases?.[l]:gt.canvases?.[l];if(!c)continue;let p=Fn(s.card,i),d=Object.entries(s.slots).filter(([,m])=>m.template===p);for(let[m]of d)delete t[`${n}/${m}`];let u=c.pieces.filter(m=>!m.hidden),h=Object.fromEntries(u.map(m=>[m.id,jt(m)]).filter(([,m])=>m!==0)),f=c.cols??(i==="mini"?du:Dt);t[`${n}/${i}`]={component:jn(n,p),takes:[...new Set(d.flatMap(([,m])=>m.kinds).concat(p===s.card?s.openers??[]:[],u.filter(ke).map(m=>m.id)))],template:p,mode:"grid",axis:"row",part:o,cols:f,fine:!0,cells:u.map(m=>({id:m.id,cell:{c:m.frame.x+1,r:m.frame.y+1,w:m.frame.w,h:m.frame.h}})),sizes:Object.fromEntries(Object.keys(en).map(m=>[m,{w:Math.max(1,Math.min(f,N0[m]?.w??(m in Mr?6:12))),h:3}])),...Object.keys(h).length?{layers:h}:{},pieceBlocks:Object.fromEntries(u.flatMap(m=>{let g=typeof m.entry=="string"?m.entry:m.entry.kind,w=m.block??d.map(([,y])=>y.blocks[g]).find(Boolean);return w?[[m.id,w]]:[]})),canvas:{...a?{}:{pre:!0},panels:u.filter(ke).map(m=>m.id)}}}}function k3(e,t,n){let o=e.parts[n]?.part;if(!o||!zi(n,o))return;let s=ru(o),r=e.layout?.canvases?.[s]??gt.canvases?.[s],i=gt.parts[o];if(!r||!i)return;let l=Object.entries(i.slots).filter(([d,u])=>u.template==="wrapper"&&!/^box-/.test(d)&&!u.page&&!u.list);for(let[d]of l)delete t[`${n}/${d}`];let a=Object.entries(i.slots).filter(([,d])=>d.template==="wrapper"&&d.list),c=r.pieces.filter(d=>!d.hidden&&Ul(d,J.viewer)),p=Object.fromEntries(c.map(d=>[d.id,jt(d)]).filter(([,d])=>d!==0));t[`${n}/main`]={component:jn(n,"wrapper"),takes:[...new Set([...l,...a].flatMap(([,d])=>d.kinds).concat(i.openers??[]))],template:"wrapper",mode:"grid",axis:"row",part:o,cols:r.cols??Dt,fine:!0,cells:c.map(d=>({id:d.id,cell:{c:d.frame.x+1,r:d.frame.y+1,w:d.frame.w,h:d.frame.h}})),sizes:Object.fromEntries(Object.keys(en).map(d=>[d,Jo[d]?{w:Jo[d].w,h:Math.max(1,Math.round(Jo[d].w*Or/Dt/Jo[d].ratio/8))}:N0[d]??{w:d in Mr?6:12,h:1}]).map(([d,u])=>[d,r.cols?{w:Math.max(1,Math.round(u.w*r.cols/Dt)),h:u.h}:u])),...Object.keys(p).length?{layers:p}:{},pieceBlocks:Object.fromEntries(c.flatMap(d=>{let u=typeof d.entry=="string"?d.entry:d.entry.kind,h=d.block??[...l,...a].map(([,f])=>f.blocks[u]).find(Boolean);return h?[[d.id,h]]:[]})),canvas:{...e.layout?.canvases?.[s]?{}:{pre:!0},panels:c.filter(ke).map(d=>d.id)}}}function S3(e,t,n=""){let o=Wd;Wd=null;let s={};for(let[,r]of Ut(e,gt))for(let{section:i,slot:l,def:a,arrangement:c}of r){let p={component:jn(i,a.template),takes:a.kinds,template:a.template,mode:c.grid?"grid":"flow",axis:a.axis,part:e.parts[i]?.part},d=Object.fromEntries(c.pieces.flatMap(h=>{let f=gn(a,h);return f?[[h.id,f]]:[]}));Object.keys(d).length&&(p.pieceBlocks=d),c.lined&&(p.lined=!0),c.grid?.fine&&(p.fine=!0);let u=c.grid||c.lined?c:Br(c,a);if(u.grid){p.cols=u.grid.cols;let h=u.pieces.filter(g=>!g.hidden);p.cells=h.map(g=>({id:g.id,cell:g.cell}));let f=Object.fromEntries(h.filter(g=>g.layer).map(g=>[g.id,g.layer]));Object.keys(f).length&&(p.layers=f);let m=a.grid?.place??a.layout?.cells??{};p.sizes=Object.fromEntries(Object.entries(m).map(([g,w])=>[g,{w:w.w,h:w.h}]))}s[`${i}/${l}`]=p}return x3(e,s),{gen:t,mode:J.width==="phone"||kl.matches?"pick":"edit",slots:s,scope:$3(),...gt.elements?{elements:C3(n)}:{},page:ta(e,gt),nav:es(e,gt),names:{...Ni,...en},selected:J.selectedRef??(J.selected?{address:J.selected.address}:null),scroll:J.scroll,...o?{landed:o}:{}}}function C3(e){let t={};for(let n of e.matchAll(/data-mw-el="([^"]+)"/g)){let o=n[1].replace(/~\d{1,2}@/,"@"),s=gt.elements?.[o];s&&(t[o]=s)}return t}var E3=null;function $3(){return E3??=Object.fromEntries(Object.entries(gt.scope??{}).map(([e,t])=>[e,Ya(t)]))}var Xd={},Cl=null;async function to(){let e=++P0,t=ve("pv-status");t.textContent="Loading\u2026",t.classList.remove("pv-problem");try{let n=_n();Kd();let[o,s,r]=await Promise.all([jo("base.json"),jo(`pages/${J.page}.json`),jo("blocks.json")]),i=Object.values(n.parts).map(g=>g.part),l={};await Promise.all(i.map(async g=>l[g]=await jo(`parts/${g}.json`)));for(let g of Object.values(l))for(let w of Object.values(g.manifest.slots??{}))for(let[y,b]of Object.entries(w.blocks))b&&j0.set(b,y);if(e!==P0)return;let a={};for(let g of tt){let w=l[n.parts[g].part];Object.assign(a,ig(Za(w.manifest,n.layout?.page),Bs(n,g),y=>w.blocks[y]?.fields??r[y]?.fields))}ag(n.tokens)||delete a.cover,JSON.stringify(a)!==JSON.stringify(Xd)&&(Xd=a,Cl?.());let c=n.tokens.themes,p=!!c.light,d=!!c.dark;J.theme==="dark"&&!d&&(J.theme="light"),J.theme==="light"&&!p&&(J.theme="dark");for(let g of document.querySelectorAll("[data-theme-pick]")){let w=g.dataset.themePick;g.hidden=w==="dark"?!d:!p}let u=J.extra?n.tokens.themes.extra?.[J.extra-1]:void 0;J.extra&&!u&&(J.extra=null);let h=ug(n,{base:o,page:s,parts:l,blocks:r},J.page,{theme:u?u.base:J.theme,extra:u?J.extra:void 0,markPieces:!0,inspect:!0}).html,f=J.viewer==="member"?p3(h):h.replaceAll("<!--mw:me-->",""),m=++y3;wo.show(s0(gg(fg(f).html),S3(n,m,f),'"use strict";(()=>{var xn=Object.defineProperty;var yn=(t,e,n)=>e in t?xn(t,e,{enumerable:!0,configurable:!0,writable:!0,value:n}):t[e]=n;var L=(t,e,n)=>yn(t,typeof e!="symbol"?e+"":e,n);var lt=["top","under","left","right","bottom"],ct=["header","navigation","crumbs"],dt=/^box:c([1-9]\\d?)$/;var te=t=>dt.test(t),De=t=>ct.includes(t)||te(t);var ut={top:"the top",under:"under the ad",left:"the left side",right:"the right side",bottom:"the bottom"},wn={header:"The header",navigation:"The menu",crumbs:"The breadcrumb"},ge=t=>te(t)?"Your box":wn[t];function pt(t,e){return te(t)?[...lt]:t==="header"?["top","under","left","right"]:t==="crumbs"?["top","under"]:e==="side"?["left","right"]:["top","under","bottom"]}var Be=["header","navigation","index","postRow","profile","topicList","memberList","boardStats"];var Sn={newTopic:{label:"New Topic",macros:["A_POST"],size:"large"},reply:{label:"Add Reply",macros:["A_REPLY"],size:"large"},poll:{label:"New Poll",macros:["A_POLL"],size:"large"},closed:{label:"Closed",macros:["A_LOCKED_B","A_POLLONLY_B"],size:"large"},fastReply:{label:"Fast Reply",macros:["T_QREPLY"],size:"large"},topicOptions:{label:"Topic Options",macros:["T_OPTS"],size:"large"},addEvent:{label:"Add Event",macros:["CAL_NEWEVENT"],size:"large"},quote:{label:"Quote",macros:["P_QUOTE"],size:"small"},edit:{label:"Edit",macros:["P_EDIT"],size:"small"},delete:{label:"Delete",macros:["P_DELETE"],size:"small"},report:{label:"Report",macros:["P_REPORT"],size:"small"},pm:{label:"PM",macros:["P_MSG"],size:"small"},email:{label:"Email",macros:["P_EMAIL"],size:"small"},website:{label:"Website",macros:["P_WEBSITE"],size:"small"},card:{label:"Card",macros:["ADDRESS_CARD"],size:"small"}},Eo=Object.keys(Sn);var Ge=24;var ne=400,B=8;var U=48,z=B;var be=1280;var ft=/^[\\w.-]+(~\\d{1,2})?(\\/[\\w-]+)?@\\d+(\\.\\d+)*$/;var mt=["plate","namepanel","blocks","head","foot","id"];var ht=4,gt=6,xe=["boardname","tagline","text","link","fact","quicklinks","staff","myname"];var de=U;var bt=["top","c1","c2","c3","bottom","mini"];var We=8;var ze=t=>bt.includes(t);var kn=5,vn="html[data-mw-edge],html[data-mw-edge] *{cursor:col-resize!important}";function An(t){let e=[];for(let n of t.querySelectorAll("[data-mw-canvas]")){let o=/^(\\w+)\\/(c[123])$/.exec(n.getAttribute("data-mw-canvas")??"");if(!o)continue;let r=n.closest("[data-mw-zone-box]")??n;e.push({box:r,zone:o[2],section:o[1],r:r.getBoundingClientRect()})}e.sort((n,o)=>n.r.left-o.r.left);for(let n=1;n<e.length;n++)if(e[n].r.left<e[n-1].r.right-2)return[];return e}function xt(t,e,n){for(let o of t.querySelectorAll("[data-mw-card], [data-mw-canvas-pre][data-mw-canvas$=\'/c1\']")){let r=o.hasAttribute("data-mw-card")?o:o.parentElement;if(!r)continue;let i=An(r);if(i.length<2)continue;let s=i[0].r.left,l=i[i.length-1].r.right-s;for(let a=0;a<i.length-1;a++){let d=i[a],h=i[a+1],m=(d.r.right+h.r.left)/2,g=Math.max(d.r.top,h.r.top),f=Math.max(d.r.bottom,h.r.bottom);if(Math.abs(e-m)<=kn&&n>=g&&n<=f&&l>0)return{left:d,right:h,first:d.r.left,total:l,cols:Math.round((d.r.right-s)/l*de)-Math.round((d.r.left-s)/l*de)}}}return null}function yt(t,e,n){let o=t.defaultView,r=t.createElement("style");r.textContent=vn,t.head.append(r);let i=null,s=!1;o.addEventListener("pointermove",a=>{if(i){let h=i.total/de,m=Math.round((a.clientX-i.left.r.left)/h);i.now=Math.max(We,Math.min(i.span-We,m)),i.line.style.left=`${i.left.r.left+i.now*h-1}px`,a.preventDefault();return}(e()&&a.buttons===0?xt(t,a.clientX,a.clientY):null)?t.documentElement.setAttribute("data-mw-edge",""):t.documentElement.removeAttribute("data-mw-edge")},!0),o.addEventListener("pointerdown",a=>{if(a.button!==0||!e())return;let d=xt(t,a.clientX,a.clientY);if(!d)return;a.preventDefault(),a.stopImmediatePropagation();let h=d.total/de,m=Math.round((d.right.r.right-d.left.r.left)/h),g=t.createElement("mw-edge"),f=Math.min(d.left.r.top,d.right.r.top),y=Math.max(d.left.r.bottom,d.right.r.bottom);g.setAttribute("style",`position:fixed;z-index:2147483646;width:2px;background:#ff2e88;pointer-events:none;top:${f}px;height:${y-f}px;left:${d.left.r.right-1}px`),t.body.append(g),i={...d,span:m,line:g,now:d.cols},a.target?.setPointerCapture?.(a.pointerId)},!0);let l=(a,d)=>{if(!i)return;let h=i;i=null,h.line.remove(),t.documentElement.removeAttribute("data-mw-edge"),a.preventDefault(),a.stopImmediatePropagation(),s=!0,setTimeout(()=>s=!1,0),d&&h.now!==h.cols&&n({t:"colWidth",section:h.left.section,zone:h.left.zone,cols:h.now})};o.addEventListener("pointerup",a=>l(a,!0),!0),o.addEventListener("pointercancel",a=>l(a,!1),!0),o.addEventListener("click",a=>{s&&(s=!1,a.preventDefault(),a.stopImmediatePropagation())},!0)}var Fe="[data-mw-el],[data-mw-piece]";function F(t){let e=t&&/^(\\w+)\\/([\\w-]+)\\/(el:[\\w.\\/~@-]+|[\\w-]+(?:~\\d{1,2})?)$/.exec(t);return e?{section:e[1],slot:e[2],id:e[3]}:null}var Rn=t=>`${t.section}/${t.slot}/${t.id}`;function He(t){return(t&&t.nodeType===1?t:t?.parentElement??null)?.closest?.(Fe)??null}function Z(t){let e=F(t.getAttribute("data-mw-piece"));return e?{piece:e}:{address:t.getAttribute("data-mw-el")}}function oe(t,e){let[n,o]="piece"in e?["data-mw-piece",Rn(e.piece)]:["data-mw-el",e.address];return[...t.querySelectorAll(`[${n}]`)].filter(r=>r.getAttribute(n)===o&&!("address"in e&&r.hasAttribute("data-mw-piece")))}function D(t){let e=t.getBoundingClientRect();if(e.width>0||e.height>0)return{left:e.left,top:e.top,right:e.right,bottom:e.bottom};let n=null;for(let o of t.children){let r=D(o);r&&(n=n?{left:Math.min(n.left,r.left),top:Math.min(n.top,r.top),right:Math.max(n.right,r.right),bottom:Math.max(n.bottom,r.bottom)}:r)}return n}function ue(t,e){return e.find(n=>{let o=D(n);return o&&o.bottom>0&&o.top<t.innerHeight})??e[0]??null}function q(t){return t.parentElement?.closest(Fe)??null}var ye=t=>t.hasAttribute("data-mw-lock");function wt(t,e){let n=t.defaultView,o=i=>{let s=oe(t,i),l=e();if(l){let a=s.find(d=>d===l||d.contains(l)||l.contains(d));if(a)return a}return ue(n,s)},r=i=>{let s=i??t.body;return s?[...s.querySelectorAll(Fe)].filter(l=>q(l)===i&&D(l)).map(Z):[]};return{parent:i=>{let s=o(i),l=s&&q(s);return l?Z(l):null},children:i=>r(i?o(i):null),exists:i=>{let s=o(i);return!!s&&!!D(s)},locked:i=>{let s=o(i);return!s||ye(s)}}}var St=10;function Q(t){let e=t?.getAttribute("data-mw-container");return e&&De(e)?e:null}function Et(t){let e=t.getElementById("innerwrapper"),n=e&&D(e);if(!n)return null;let o=l=>t.querySelector(`mw-mark[data-k="${l}"]`)?.getBoundingClientRect().top,r=o("ad")??n.top,i=o("adend")??r,s=t.defaultView;return{board:n,ad:r,adEnd:i,view:{w:s.innerWidth,h:s.innerHeight}}}function Cn(t,e,n){let o=t.board;return e<o.left?"left":e>o.right?"right":n>o.bottom?"bottom":n<t.ad?"top":n<o.top?"under":null}function Tn(t,e){let n=t.board;switch(e){case"top":return{left:n.left,right:n.right,top:Math.max(0,t.ad-40),bottom:t.ad};case"under":return{left:n.left,right:n.right,top:t.adEnd,bottom:Math.max(t.adEnd+4,n.top)};case"bottom":return{left:n.left,right:n.right,top:n.bottom,bottom:n.bottom+40};case"left":return{left:Math.max(0,n.left-160),right:n.left,top:n.top,bottom:n.bottom};case"right":return{left:n.right,right:Math.min(t.view.w,n.right+160),top:n.top,bottom:n.bottom}}}var Xe=(t,e)=>t.querySelector(`[data-mw-container="${e}"]`);function At(t,e,n,o){if(!Et(t))return null;let r=Object.keys(n.regions).find(i=>n.regions[i].includes(e));return{kind:"page",track:(i,s)=>{let l=Et(t),a=l&&Cn(l,i,s);if(!l||!a)return{fb:{target:null,spots:[]},edit:null};let d=Tn(l,a);if(!pt(e,o).includes(a))return{fb:{target:null,spots:[],refused:{...d,reason:`${ge(e)} can\'t go in ${ut[a]}`}},edit:null};let h=n.regions[a].filter(k=>k!==e).map(k=>({o:k,b:Xe(t,k)&&D(Xe(t,k))})),m=h.filter(k=>!!k.b),g=m.filter(k=>(k.b.top+k.b.bottom)/2<s).length,f=m[g]?.b,y=m[m.length-1]?.b,w=f?f.top:y?y.bottom:(d.top+d.bottom)/2,v=f??y??d,T={left:v.left,right:v.right,top:w-2,bottom:w+2},R=r===a&&m.length===h.length&&g===n.regions[a].indexOf(e);return{fb:{target:null,spots:[],bar:T},edit:R?null:{t:"region",container:e,region:a,index:g}}}}}function _n(t,e,n,o,r){let i=a=>Math.round(a/St)*St,s={...r??{}};if(t==="s")return s.minHeight=Math.max(0,Math.min(800,i(o-e.top))),s.minHeight||delete s.minHeight,s;let l=t==="e"?n-e.left:e.right-n;return s.width={px:Math.max(200,Math.min(2e3,i(l)))},s}function Rt(t,e,n,o){let r=Xe(t,e),i=r&&D(r);if(!i)return null;let s=o.sizes?.[e];return{kind:"page",track:(l,a)=>{let d=_n(n,i,l,a,s),h=n==="s"?{...i,bottom:i.top+Math.max(d.minHeight??0,4)}:n==="e"?{...i,right:i.left+d.width.px}:{...i,left:i.right-d.width.px},m=n==="s"?`${d.minHeight??0} px tall`:`${d.width.px} px wide`;return{fb:{target:null,spots:[],box:h,label:m},edit:{t:"size",container:e,size:d}}}}}function Ct(t,e,n){let o={...t.sizes?.[e]??{}};return n==="full"?o.width==="full"?delete o.width:o.width="full":o.align===n?delete o.align:o.align=n,{t:"size",container:e,size:Object.keys(o).length?o:null}}var Tt=/^[a-z][a-z0-9-]{0,31}$/,we=/^c\\d+$/;var _t=/^([a-z][a-z0-9-]{0,31})~([2-9]|1[0-9])$/;var Lt=/^[\\w.-]+(?:\\/[\\w-]+)?(?:~\\d{1,2})?@\\d{1,3}(?:\\.\\d{1,3}){0,15}$/,Pt=t=>t.startsWith("el:")&&Lt.test(t.slice(3));var Ot=t=>t==="post_row"||t==="mini_profile"?["post_row","mini_profile"]:[t];var Ee=class extends Error{},ie=()=>{throw new Ee},Me=t=>t&&typeof t=="object"&&!Array.isArray(t)?t:ie();var It=t=>typeof t=="number"&&Number.isFinite(t)?t:ie(),On=t=>typeof t=="boolean"?t:ie(),re=(t,e,n)=>typeof t=="string"&&t.length<=e&&(!n||n.test(t))?t:ie(),Se=(t,e)=>e.includes(t)?t:ie();function In(t){let e=Me(t);return{section:Se(e.section,Be),slot:re(e.slot,40,/^[\\w-]+$/)}}function $t(t){let e=Me(t),n=re(e.id,200);return!Tt.test(n)&&!we.test(n)&&!_t.test(n)&&!Pt(n)&&ie(),{...In(e),id:n}}function $n(t){let e=Me(t);return e.piece!==void 0?{piece:$t(e.piece)}:{address:re(e.address,200,ft)}}var xr=Math.max(Ge,U);function Nt(t,e){try{let n=Me(t);if(n.gen!==e)return null;switch(n.t){case"armAdd":{let o={t:"armAdd",gen:e,kind:re(n.kind,40,/^[\\w-]+$/),own:On(n.own)};return n.piece!==void 0&&(o.piece=$t(n.piece)),n.block!==void 0&&(o.block=re(n.block,64,/^[\\w-]+$/)),o}case"pointer":return{t:"pointer",gen:e,phase:Se(n.phase,["move","up","cancel"]),x:It(n.x),y:It(n.y)};case"find":return{t:"find",gen:e,hex:re(n.hex,7,/^#[0-9a-fA-F]{6}$/),kind:Se(n.kind,["text","fill","line"])};case"select":return{t:"select",gen:e,ref:n.ref===null?null:$n(n.ref)};case"step":return{t:"step",gen:e,key:Se(n.key,["Escape"])};default:return null}}catch(n){if(n instanceof Ee)return null;throw n}}var Nn={wrapper:"details for the whole page",cat_head:"category details",subf_head:"subforum details",forum_row:"forum details",redirect_row:"redirect forum details",topic_list_head:"topic list details",topic_row:"topic details",post_row:"post details",mini_profile:"the poster\'s details",profile:"profile details",memberlist_head:"member list details",memberlist_row:"member details",board_stats:"board stats"},Dn=["wrapper","profile","memberlist_row","mini_profile","post_row"],W="Can\'t go here.";function Ke(t,e){if(t.fields&&!Dn.includes(e))return`${W} Profile fields only show in posts, profiles, the member list and the page frame.`;if(t.frame)return`${W} This piece only works in the page frame.`;let n=t.fits.find(r=>r!==e)??t.fits[0],o=n?Nn[n]:void 0;return o?`${W} This piece shows ${o}.`:`${W} This spot does not take this piece.`}var ke=12,se=24,Gt=48,Bn={w:4,h:1},Ye=(t,e)=>t.section===e.section&&t.slot===e.slot,ve=t=>(t.right-t.left)*(t.bottom-t.top),Wt=(t,e)=>t.left>=e.left-1&&t.right<=e.right+1&&t.top>=e.top-1&&t.bottom<=e.bottom+1;function Gn(t){let e={left:t.left-ke,top:t.top-ke,right:t.right+ke,bottom:t.bottom+ke};if(e.bottom-e.top<se){let n=(e.top+e.bottom)/2;e.top=n-se/2,e.bottom=n+se/2}if(e.right-e.left<se){let n=(e.left+e.right)/2;e.left=n-se/2,e.right=n+se/2}return e}var zt=(t,e,n)=>{let o=!!n?.piece&&Ye(n.piece,t.slot),r=Gn(o||!t.base?t.rect:t.base);return e.x>=r.left&&e.x<=r.right&&e.y>=r.top&&e.y<=r.bottom};function pe(t,e,n){let o=e.el;if(o){if(!t.template)return`${W} This spot does not take this piece.`;if(!o.fits.includes(t.template))return Ke({fits:o.fits},t.template);if(o.from&&!Ot(o.from).includes(t.template))return`${W} It stays with the rest of its template.`;let i=`${t.part}/${t.slot.slot}`;return o.inner?.includes(i)?`${W} That spot is inside it.`:o.stay&&!o.stay.includes(i)?`${W} The skin\'s script looks for it where it is.`:null}if(t.takes.includes(e.kind))return null;if(!e.block)return`${W} This spot does not take this piece.`;let r=n?.[e.block];return!r||!t.template?`${W} This spot does not take this piece.`:r.fits.includes(t.template)?null:Ke(r,t.template)}function Wn(t,e,n,o){return!(!zt(t,e,n)||pe(t,n,o)||n.self?.some(r=>Wt(t.rect,r)))}function Ft(t,e,n,o){let r=t.filter(i=>zt(i,e,n)&&!n.self?.some(s=>Wt(i.rect,s))).map(i=>({at:i,reason:pe(i,n,o)})).filter(i=>!!i.reason);return r.sort((i,s)=>s.at.depth-i.at.depth||ve(i.at.rect)-ve(s.at.rect)),r[0]??null}function Ht(t,e,n,o){let r=t.filter(a=>Wn(a,e,n,o));if(!r.length)return null;r.sort((a,d)=>d.depth-a.depth||ve(a.rect)-ve(d.rect));let i=a=>e.x>=a.left&&e.x<=a.right&&e.y>=a.top&&e.y<=a.bottom,s=r[0];if(s.empty){let a=s,d=m=>m.left>a.rect.left+2&&m.top<=a.rect.top+2&&m.bottom>a.rect.top,h=r.find(m=>!m.empty&&m.depth>=a.depth&&i(m.base??m.rect)&&d(m.base??m.rect));h&&(s=h)}if(!s.empty&&!i(s.base??s.rect)&&t.some(a=>a!==s&&a.depth>=s.depth&&i(a.rect)&&pe(a,n,o)))return null;let l=s.mode==="grid"||s.xs?Xn(s,e,n):Fn(s,e,n);return l.kind==="cell"&&s.fine&&(l.fine=s.fine),{target:l,at:s}}function zn(t,e,n){return n==="column"?(t.top+t.bottom)/2<e.y:e.y>t.bottom?!0:e.y<t.top?!1:(t.left+t.right)/2<e.x}function Fn(t,e,n){let o=n.piece&&Ye(n.piece,t.slot)?n.piece.id:void 0,r=t.pieces.filter(i=>i.id!==o&&zn(i.rect,e,t.axis)).length;return{kind:"insert",slot:t.slot,index:r}}function Dt(t,e){let n=0,o=1/0;return t.forEach(([r,i],s)=>{let l=e<r?r-e:e>i?e-i:0;l<o&&(o=l,n=s)}),n+1}function Bt(t,e){let n=0;return t.forEach(([o],r)=>{Math.abs(o-e)<Math.abs(t[n][0]-e)&&(n=r)}),n+1}var Hn=(t,e)=>t.c<e.c+e.w&&e.c<t.c+t.w&&t.r<e.r+e.h&&e.r<t.r+t.h;function Ve(t,e,n){return(t.cells??[]).filter(o=>o.id!==n&&Hn(o.cell,e)).map(o=>o.id)}function Xn(t,e,n){let o=t.xs??[[t.rect.left,t.rect.right]],r=t.ys??[[t.rect.top,t.rect.bottom]],i=o.length,s=r.length,l=!!n.piece&&Ye(n.piece,t.slot),a=l?n.piece.id:void 0,d=n.self?.[0]?n.self[0].bottom-n.self[0].top:40,h=!l&&!!n.piece&&!!n.self?.[0]&&n.piece.section===t.slot.section&&ze(n.piece.slot)&&ze(t.slot.slot),m=o[0]?o[0][1]-o[0][0]:0,g=h&&m>0?{w:Math.max(1,Math.ceil((n.self[0].right-n.self[0].left-1)/m)),h:1}:null,f=l&&n.size?n.size:g??t.sizes?.[n.kind]??Bn,y=t.fineRows&&!l?{w:f.w,h:Math.max(1,Math.round(d/B))}:f,w=Math.max(1,Math.min(i,y.w)),v=Math.max(1,Math.min(s,y.h));t.empty&&!l&&n.self?.[0]&&m>0&&(w=Math.min(i,Math.max(w,Math.ceil((n.self[0].right-n.self[0].left-1)/m))));let T=(O,N)=>l&&n.grab?n.grab:[Math.floor((O-1)/2),Math.floor((N-1)/2)],R=Dt(o,e.x),k=Dt(r,e.y),A=l?n.corner:void 0,I=(O,N)=>A?{c:Math.max(1,Math.min(i-O+1,Bt(o,A.x))),w:O,r:Math.max(1,Math.min(s-N+1,Bt(r,A.y))),h:N}:{c:Math.max(1,Math.min(i-O+1,R-Math.min(T(O,N)[0],O-1))),w:O,r:Math.max(1,Math.min(s-N+1,k-Math.min(T(O,N)[1],N-1))),h:N},$=I(w,v);if(!l&&!Ve(t,{c:R,w:1,r:k,h:1}).length){for(;w>1&&Ve(t,$=I(w,v)).length;)w--;for(;!t.fineRows&&v>1&&Ve(t,$=I(w,v)).length;)v--;$=I(w,v)}return{kind:"cell",slot:t.slot,cell:$}}var Kn=4;function fe(t,e){let n=0,o=1/0;return t.forEach(([r,i],s)=>{let l=e<r?r-e:e>i?e-i:0;l<o&&(o=l,n=s)}),n+1}function me(t,e,n){let o=t[Math.min(t.length,n.c)-1],r=t[Math.min(t.length,n.c+n.w-1)-1],i=e[Math.min(e.length,n.r)-1],s=e[Math.min(e.length,n.r+n.h-1)-1];return{left:o[0],top:i[0],right:r[1],bottom:s[1]}}var Xt=(t,e)=>t.section===e.section&&t.slot===e.slot;function Vn(t,e,n,o,r,i){let s=t.filter(y=>y.empty&&!pe(y,o,r)).map(y=>({...y.rect,key:`${y.slot.section}/${y.slot.slot}`}));if(!n||!e){let y=i?Ft(t,i,o,r):null;return{target:null,spots:s,...y?{refused:{...y.at.rect,reason:y.reason}}:{}}}if(n.kind==="cell"){let y=e.xs??[[e.rect.left,e.rect.right]],w=e.ys??[[e.rect.top,e.rect.bottom]],v={target:n,spots:s,box:me(y,w,n.cell)},T=o.piece&&Xt(o.piece,e.slot)?o.piece.id:void 0,R=e.cells?.length?e.cells.filter(A=>A.id!==T).map(A=>me(y,w,A.cell)):e.pieces.filter(A=>A.id!==T).map(A=>A.rect),k=Yn(v.box,e.rect,R);k.length&&(v.guides=k);{let A=w[0][0],I=w[Math.max(0,w.length-1-(e.spare??2))][1];v.grid=y.map(([$,O])=>({left:$,right:O,top:A,bottom:Math.max(I,A+24)}))}return v}let l=o.piece&&Xt(o.piece,e.slot)?o.piece.id:void 0,a=e.pieces.filter(y=>y.id!==l);if(!a.length)return{target:n,spots:s,box:e.rect};let d=3,h=a[n.index],m=a[n.index-1];if(e.axis==="column"){let y=h?h.rect.top-d:m.rect.bottom+d,w=(h??m).rect;return{target:n,spots:s,bar:{left:w.left,right:w.right,top:y-2,bottom:y+2}}}let g=(h??m).rect,f=h?g.left-d:g.right+d;return{target:n,spots:s,bar:{left:f-2,right:f+2,top:g.top,bottom:g.bottom}}}var je=2;function Yn(t,e,n){let o=[],r=d=>[d.left,(d.left+d.right)/2,d.right],i=d=>[d.top,(d.top+d.bottom)/2,d.bottom],s=new Set,l=d=>{let h=`${Math.round(d.left)},${Math.round(d.top)},${Math.round(d.right)},${Math.round(d.bottom)}`;s.has(h)||(s.add(h),o.push(d))};for(let d of n){for(let h of r(t))for(let m of r(d))Math.abs(h-m)<=je&&l({left:m-.5,right:m+.5,top:Math.min(t.top,d.top),bottom:Math.max(t.bottom,d.bottom)});for(let h of i(t))for(let m of i(d))Math.abs(h-m)<=je&&l({top:m-.5,bottom:m+.5,left:Math.min(t.left,d.left),right:Math.max(t.right,d.right)})}let a=(e.left+e.right)/2;return Math.abs((t.left+t.right)/2-a)<=je&&l({left:a-.5,right:a+.5,top:e.top,bottom:e.bottom}),o}function jn(t,e,n,o,r,i){let{c:s,r:l}=t,a=t.c+t.w-1,d=t.r+t.h-1;return e.includes("e")&&(a=Math.max(s,Math.min(r,n))),e.includes("w")&&(s=Math.min(a,Math.max(1,n))),e.includes("s")&&(d=Math.max(l,Math.min(i,o))),e.includes("n")&&(l=Math.min(d,Math.max(1,o))),{...t,c:s,r:l,w:a-s+1,h:d-l+1}}function Un(t,e,n,o,r){let i=t.c,s=t.c+t.w-1,l=t.r,a=t.r+t.h-1;return o&&s-i+1<o&&(e.includes("w")?i=Math.max(1,s-o+1):s=Math.min(n,i+o-1)),r&&(i=Math.min(i,r.c),l=Math.min(l,r.r),s=Math.max(s,r.c+r.w-1),a=Math.max(a,r.r+r.h-1)),{...t,c:i,r:l,w:s-i+1,h:a-l+1}}var Ae=class{constructor(e){L(this,"host",e);L(this,"state","idle");L(this,"pointer",-1);L(this,"from",{x:0,y:0});L(this,"grab",null);L(this,"scene",[]);L(this,"now",null);L(this,"pageEdit",null)}press(e,n,o,r,i=!1){return this.state!=="idle"?!1:(this.pointer=e,this.from={x:n,y:o},this.grab=r,this.state="pressed",i&&this.begin(n,o),!0)}move(e,n,o){if(!(this.state==="idle"||e!==this.pointer)){if(this.state==="pressed"){if(Math.hypot(n-this.from.x,o-this.from.y)<Kn)return;this.begin(n,o);return}this.track(n,o)}}release(e,n,o){if(this.state==="idle"||e!==this.pointer)return;let r=this.state==="dragging";r&&this.track(n,o);let i=this.now,s=this.grab,l=this.pageEdit;if(this.end(r&&s.kind==="move"&&!!i?.target),!(!r||!i)){if(s.kind==="page"){l&&this.host.send({t:"page",edit:l});return}if(s.kind==="resize"){let a=i.size;a&&(a.c!==s.cell.c||a.r!==s.cell.r||a.w!==s.cell.w||a.h!==s.cell.h)&&this.host.send({t:"resize",piece:s.piece,c:a.c,r:a.r,w:a.w,h:a.h,...s.fine?{fine:s.fine}:{}});return}i.target&&(s.kind==="move"?this.host.send(s.el||!s.piece?{t:"dropEl",el:s.el,target:i.target}:{t:"drop",piece:s.piece,target:i.target}):this.host.send({t:"add",target:i.target}))}}cancel(){this.state!=="idle"&&this.end()}rescan(){this.state==="dragging"&&(this.scene=this.host.scene())}listen(e){e.addEventListener("pointermove",n=>this.move(n.pointerId,n.clientX,n.clientY),!0),e.addEventListener("pointerup",n=>this.release(n.pointerId,n.clientX,n.clientY),!0),e.addEventListener("pointercancel",n=>{n.pointerId===this.pointer&&this.cancel()},!0),e.addEventListener("keydown",n=>{n.key==="Escape"&&this.state!=="idle"&&(n.preventDefault(),n.stopImmediatePropagation(),this.cancel())},!0),e.addEventListener("blur",()=>this.cancel()),e.addEventListener("scroll",()=>this.rescan(),!0)}lost(e){e===this.pointer&&this.cancel()}begin(e,n){this.state="dragging";let o=this.grab;o.kind==="move"&&o.node&&this.host.follow?.(o.node,e-this.from.x,n-this.from.y),this.scene=this.host.scene(),this.track(e,n)}track(e,n){let o=this.grab;if(o.kind==="page"){let r=o.track(e,n);this.now=r.fb,this.pageEdit=r.edit}else if(o.kind==="resize"){let r=Un(jn(o.cell,o.edge,fe(o.xs,e),fe(o.ys,n),o.xs.length,o.ys.length),o.edge,o.xs.length,o.least,o.hold);this.now={target:null,spots:[],box:me(o.xs,o.ys,r),size:r}}else{if(o.kind==="move"&&o.node){this.host.follow?.(o.node,e-this.from.x,n-this.from.y);let a=o.info.cells??o.info.self?.[0];a&&(o.info.corner={x:a.left+e-this.from.x,y:a.top+n-this.from.y})}let r=o.kind==="move"&&o.node?o.info.self?.[0]:void 0,i=r?{x:(r.left+r.right)/2+e-this.from.x,y:(r.top+r.bottom)/2+n-this.from.y}:{x:e,y:n},s=this.host.scope?.(),l=Ht(this.scene,i,o.info,s);this.now=Vn(this.scene,l?.at??null,l?.target??null,o.info,s,i)}this.host.draw(this.now)}end(e=!1){this.host.unfollow?.(e),this.state="idle",this.pointer=-1,this.grab=null,this.now=null,this.pageEdit=null,this.scene=[],this.host.draw(null)}};var Zn="@keyframes mwpvhl{0%,100%{outline-color:rgba(255,46,136,.95)}50%{outline-color:rgba(255,46,136,.25)}}[data-mw-found]{outline:3px solid #ff2e88!important;outline-offset:2px!important;animation:mwpvhl .7s ease-in-out 4}";function Kt(t,e,n){let o=t.defaultView;if(!t.querySelector("style[data-mw-find]")){let a=t.createElement("style");a.setAttribute("data-mw-find",""),a.textContent=Zn,t.head.appendChild(a)}for(let a of t.querySelectorAll("[data-mw-found]"))a.removeAttribute("data-mw-found");let r=parseInt(e.slice(1),16),i=`rgb(${r>>16&255}, ${r>>8&255}, ${r&255})`,s=[],l=t.body.getElementsByTagName("*");for(let a=0;a<l.length&&s.length<60;a++){let d=l[a],h=o.getComputedStyle(d);if(h.display==="none"||h.visibility==="hidden")continue;let m=d.getBoundingClientRect();if(m.width<2||m.height<2)continue;let g=!1;n==="text"?g=h.color===i&&[...d.childNodes].some(f=>f.nodeType===3&&!!f.textContent?.trim()):n==="line"?g=["Top","Right","Bottom","Left"].some(f=>parseFloat(h.getPropertyValue(`border-${f.toLowerCase()}-width`))>0&&h.getPropertyValue(`border-${f.toLowerCase()}-color`)===i):g=h.backgroundColor===i&&!s.some(f=>f.contains(d)),g&&s.push(d)}for(let a of s)a.setAttribute("data-mw-found","");return s[0]?.scrollIntoView({block:"center",behavior:"smooth"}),setTimeout(()=>s.forEach(a=>a.removeAttribute("data-mw-found")),3e3),s.length}function Vt(t,e=400){let n=t.ownerDocument,o=n.createTreeWalker(t,4),r=n.createRange(),i=0,s=0;for(let l=o.nextNode();l&&s<e;l=o.nextNode()){let a=l.textContent??"";for(let d of a.matchAll(/\\S+/g)){if(++s>e)break;r.setStart(l,d.index),r.setEnd(l,d.index+d[0].length);let h=0;for(let m of r.getClientRects())h+=m.width;i=Math.max(i,h)}}return i}function Yt(t,e,n){let o=[];for(let r of t.querySelectorAll(`[data-mw-piece^="${e}/"]`)){if(!n.includes(r.getAttribute("data-mw-kind")??""))continue;let i=r.getBoundingClientRect();if(!i.height)continue;let s=r.ownerDocument.createRange();s.selectNodeContents(r);let l=[...s.getClientRects()].reduce((m,g)=>g.height>0?Math.max(m,g.bottom):m,i.bottom),a=Math.ceil((l-i.top-ht)/z),d=/span\\s+(\\d+)/.exec(r.ownerDocument.defaultView.getComputedStyle(r).gridRowEnd),h=d?Number(d[1]):Math.round(i.height/z);a>h&&o.push({id:r.getAttribute("data-mw-piece").slice(e.length+1),h:a})}return o}function jt(t){let e=null,n=[],o={dx:0,dy:0},r,i=a=>n.push({el:a,style:a.getAttribute("style")}),s=()=>{for(let a of n.reverse())a.style===null?a.el.removeAttribute("style"):a.el.setAttribute("style",a.style);n=[],e=null},l=()=>{e&&e.style.setProperty("translate",`${o.dx}px ${o.dy}px`,"important")};return{follow(a,d,h){if(e!==a){clearTimeout(r),s(),e=a,i(a);let m=t.defaultView;for(let f=a.parentElement;f&&f!==t.body&&f!==t.documentElement;f=f.parentElement){let y=m.getComputedStyle(f);(y.overflow!=="visible"||y.overflowX!=="visible"||y.overflowY!=="visible"||y.contain.includes("paint"))&&(i(f),f.style.setProperty("overflow","visible","important"),f.style.setProperty("contain","none","important"))}let g=a.style;m.getComputedStyle(a).position==="static"&&g.setProperty("position","relative","important"),g.setProperty("z-index","2147483000","important"),g.setProperty("pointer-events","none","important"),g.setProperty("opacity","0.88","important"),g.setProperty("box-shadow","0 12px 32px rgba(0,0,0,.35)","important"),g.setProperty("cursor","grabbing","important"),g.setProperty("transition","none","important")}o={dx:d,dy:h},l()},end(a){clearTimeout(r),e&&(a?r=setTimeout(s,1500):s())},without(a){if(!e)return a();e.style.removeProperty("translate");try{return a()}finally{l()}}}}var Ut="This link works on your real board. The preview shows five sample pages: Index, Forum, Topic, Profile and Member list.";function qn(t){let e;try{e=new URL(t,"https://board.example/")}catch{return null}if(!(e.pathname.endsWith("index.php")||e.pathname.endsWith("/")))return null;let n=e.searchParams,o=n.get("act");return n.get("showforum")?"forum":n.get("showtopic")?"topic":n.get("showuser")?"profile":o==="Members"?"members":!o||o==="idx"?"index":null}function Zt(t,e,n){t.addEventListener("click",o=>{let r=o.target?.closest?.("a[href]");if(!r)return;let i=(r.getAttribute("href")??"").trim(),s=i.toLowerCase();if(!s||s.startsWith("#")||s.startsWith("javascript:"))return;o.preventDefault();let l=qn(i);l?e(l):n(Ut,o.clientY)},!0),t.addEventListener("submit",o=>{o.preventDefault(),n(Ut,o.target.getBoundingClientRect().bottom)},!0)}var Y="#c2185b",Qn=`\n:host{all:initial}\n*{box-sizing:border-box}\n#tools,#fb{position:fixed;inset:0;pointer-events:none}\nbutton{all:initial;position:fixed;display:none;align-items:center;justify-content:center;pointer-events:auto;touch-action:none;\n  min-width:24px;height:24px;padding:0 6px;border-radius:6px;background:${Y};color:#fff;font:600 12px/1 system-ui,sans-serif;\n  box-shadow:0 2px 6px rgba(0,0,0,.35);cursor:grab;white-space:nowrap;user-select:none;-webkit-user-select:none}\nbutton:focus-visible{outline:2px solid #fff;outline-offset:1px}\n#sel{position:fixed;display:none;border:2px solid ${Y};border-radius:2px}\n#ghosts>div{position:fixed;border:1px dashed rgba(194,24,91,.55);border-radius:2px}\n#tb{position:fixed;display:none;gap:3px;align-items:center;pointer-events:auto;padding:2px;border-radius:8px;background:#fff;box-shadow:0 2px 8px rgba(0,0,0,.35)}\n#tb button{position:static;display:flex;min-width:28px;height:28px}\n#tb button[hidden]{display:none}\n#tb button:disabled{opacity:.45;cursor:default}\n#trash{background:#b71c1c;cursor:pointer}\n#move{cursor:grab}\n#name,#parent,#settings{cursor:pointer}\n#tbnote{display:none;padding:0 6px;color:#333;font:12px/1 system-ui,sans-serif;white-space:nowrap}\n#menu{position:fixed;display:none;flex-direction:column;gap:2px;padding:4px;border-radius:8px;background:#fff;pointer-events:auto;box-shadow:0 2px 8px rgba(0,0,0,.35)}\n#menu button{position:static;display:flex;justify-content:flex-start;height:28px;cursor:pointer}\n.h{min-width:0;width:24px;height:24px;padding:0;background:transparent;box-shadow:none;border-radius:0}\n.h::after{content:"";width:10px;height:10px;background:#fff;border:2px solid ${Y};border-radius:2px}\n@media (pointer:coarse){#tb button,#menu button{min-width:44px;height:44px}.h{width:44px;height:44px}}\n#tag{position:fixed;display:none;padding:2px 8px;border-radius:6px;background:${Y};color:#fff;font:600 12px/1.5 system-ui,sans-serif;white-space:nowrap;box-shadow:0 2px 6px rgba(0,0,0,.3)}\n#bar{position:fixed;display:none;background:${Y};border-radius:2px;box-shadow:0 0 0 1px #fff}\n#box{position:fixed;display:none;border:2px solid ${Y};background:rgba(194,24,91,.14);border-radius:4px}\n#grid>div{position:fixed;border-left:1px dashed rgba(194,24,91,.35);border-right:1px dashed rgba(194,24,91,.35);background:rgba(194,24,91,.04)}\n#grid>div.guide{border:0;background:#0a84c6;box-shadow:0 0 0 .5px #fff}\n#note{position:fixed;display:none;left:50%;transform:translateX(-50%);max-width:min(92vw,420px);padding:12px 16px;border-radius:8px;background:#1f2a2e;color:#fff;font:15px/1.45 system-ui,sans-serif;box-shadow:0 6px 24px rgba(0,0,0,.3)}\n#spots>div{position:fixed;border:2px dashed rgba(194,24,91,.7);border-radius:4px;background:rgba(194,24,91,.06)}\n#box span{position:absolute;left:0;top:-26px;padding:2px 8px;border-radius:6px;background:${Y};color:#fff;font:600 12px/1.5 system-ui,sans-serif;white-space:nowrap}\n#refused{position:fixed;display:none;border:2px solid #b71c1c;background:rgba(183,28,28,.08);border-radius:4px}\n#refused span{position:absolute;left:0;top:-26px;max-width:320px;padding:2px 8px;border-radius:6px;background:#b71c1c;color:#fff;font:600 12px/1.5 system-ui,sans-serif;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n`,Re=["n","ne","e","se","s","sw","w","nw"];function V(t,e){t.style.display="block",t.style.left=`${e.left}px`,t.style.top=`${e.top}px`,t.style.width=`${Math.max(0,e.right-e.left)}px`,t.style.height=`${Math.max(0,e.bottom-e.top)}px`}var Ce=class{constructor(e){L(this,"host");L(this,"root");L(this,"tools");L(this,"tag");L(this,"sel");L(this,"ghosts");L(this,"tbnote");L(this,"view",null);L(this,"bar");L(this,"box");L(this,"grid");L(this,"spots");L(this,"boxWords");L(this,"refused");L(this,"refusedWords");L(this,"noteEl");L(this,"noteTimer");this.host=e.createElement("mw-overlay"),this.host.setAttribute("aria-hidden","true"),this.host.style.cssText="all:initial;position:fixed;inset:0;z-index:2147483646;pointer-events:none;display:block",this.root=this.host.attachShadow({mode:"open"});let n=e.createElement("style");n.textContent=Qn;let o=(a,d,h,m="")=>{let g=e.createElement(a);return g.id=d,m&&(g.textContent=m),h.appendChild(g),g};this.root.appendChild(n);let r=o("div","fb",this.root);this.spots=o("div","spots",r),this.grid=o("div","grid",r),this.box=o("div","box",r),this.boxWords=o("span","boxwords",this.box),this.bar=o("div","bar",r),this.refused=o("div","refused",r),this.refusedWords=o("span","refusedwords",this.refused);let i=o("div","tools",this.root);this.ghosts=o("div","ghosts",i),this.sel=o("div","sel",i);let s={};for(let a of Re){let d=o("button",`h-${a}`,i);d.className="h",d.dataset.edge=a,d.title="Drag to resize",d.style.cursor=`${a}-resize`,s[a]=d}let l=o("div","tb",i);l.setAttribute("role","toolbar"),this.tools={bar:l,move:o("button","move",l,"\\u283F"),name:o("button","name",l),parent:o("button","parent",l,"\\u2934"),settings:o("button","settings",l,"\\u2699"),forward:o("button","forward",l),backward:o("button","backward",l),copy:o("button","copy",l,"\\u29C9"),full:o("button","full",l,"\\u2194"),alStart:o("button","al-start",l,"\\u21E4"),alCenter:o("button","al-center",l,"\\u21B9"),alEnd:o("button","al-end",l,"\\u21E5"),addBox:o("button","add-box",l,"\\uFF0B\\u25A2"),trash:o("button","trash",l,"\\u{1F5D1}"),menu:o("div","menu",i),handles:s},this.tbnote=o("span","tbnote",l),this.tools.move.title="Drag to move",this.tools.name.title="The boxes around it",this.tools.parent.title="Select the box around it",this.tools.settings.title="Its settings",this.tools.trash.title="Take it out",this.tools.forward.title="Bring forward",this.tools.backward.title="Send back",this.tools.forward.append(qt(e,"forward")),this.tools.backward.append(qt(e,"backward")),this.tools.copy.title="Copy (Ctrl+D)",this.tools.full.title="Full width",this.tools.alStart.title="Line up on the left",this.tools.alCenter.title="Center it",this.tools.alEnd.title="Line up on the right",this.tools.addBox.title="Add a box after it",this.tag=o("div","tag",this.root),this.noteEl=o("div","note",this.root),this.noteEl.setAttribute("role","status"),e.documentElement.appendChild(this.host)}showSelection(e,n=this.view){let{bar:o,menu:r,handles:i,move:s,trash:l}=this.tools;this.view=e?n:null,this.ghosts.replaceChildren();for(let k of Object.values(i))k.style.display="none";if(!e||!n){this.sel.style.display="none",delete this.sel.dataset.ref,o.style.display="none",r.style.display="none";return}let a=this.host.ownerDocument,d=a.defaultView;this.sel.dataset.ref=n.ref,V(this.sel,{left:e.left-2,top:e.top-2,right:e.right+2,bottom:e.bottom+2});for(let k of n.others){let A=a.createElement("div");V(A,k),this.ghosts.appendChild(A)}this.tools.name.textContent=n.name,this.tools.parent.disabled=!n.chain.length,s.hidden=!n.move,l.hidden=!n.remove,this.tools.forward.hidden=this.tools.backward.hidden=!n.layers;let{forward:h,backward:m}=this.tools;h.disabled=!!n.stack&&!n.stack.up,m.disabled=!!n.stack&&!n.stack.down,h.title=h.disabled?"Bring forward: nothing it overlaps is in front of it":"Bring forward",m.title=m.disabled?"Send back: nothing it overlaps is behind it":"Send back",this.tools.copy.hidden=!n.copy;for(let k of[this.tools.full,this.tools.alStart,this.tools.alCenter,this.tools.alEnd])k.hidden=!n.sizing;this.tools.addBox.hidden=!n.addBox,this.tbnote.textContent=n.note??"",this.tbnote.style.display=n.note?"block":"none",o.style.display="flex";let g=o.offsetWidth,f=o.offsetHeight,y=e.top-f-6;if(y<2&&(y=e.top<2&&e.bottom>f+12?4:e.bottom+6),o.style.left=`${Math.max(2,Math.min(d.innerWidth-g-2,e.left))}px`,o.style.top=`${Math.max(2,Math.min(d.innerHeight-f-2,y))}px`,r.style.display!=="none"&&this.placeMenu(),!n.handles)return;let w=i.n.offsetWidth||24,v=e.right-e.left<40||e.bottom-e.top<40?w/2:0,T={w:e.left-v,c:(e.left+e.right)/2,e:e.right+v},R={n:e.top-v,c:(e.top+e.bottom)/2,s:e.bottom+v};for(let k of n.edges??Re){let A=k.includes("w")?T.w:k.includes("e")?T.e:T.c,I=k.includes("n")?R.n:k.includes("s")?R.s:R.c,$=i[k];$.style.display="flex",$.style.left=`${A-w/2}px`,$.style.top=`${I-w/2}px`}}toggleMenu(e=this.tools.menu.style.display==="none"){let{menu:n}=this.tools;if(!e||!this.view?.chain.length){n.style.display="none";return}let o=this.host.ownerDocument;n.replaceChildren(...this.view.chain.map((r,i)=>{let s=o.createElement("button");return s.textContent=r,s.dataset.level=String(i+1),s})),n.style.display="flex",this.placeMenu()}placeMenu(){let{menu:e,name:n}=this.tools,o=this.host.ownerDocument.defaultView,r=n.getBoundingClientRect();e.style.left=`${Math.max(2,Math.min(o.innerWidth-e.offsetWidth-2,r.left))}px`;let i=r.bottom+4;e.style.top=`${i+e.offsetHeight<o.innerHeight?i:Math.max(2,r.top-e.offsetHeight-4)}px`}showTag(e,n=0,o=0){if(!e){this.tag.style.display="none";return}let r=this.host.ownerDocument.defaultView;this.tag.textContent=e,this.tag.style.display="block";let i=this.tag.offsetWidth;this.tag.style.left=`${Math.max(4,Math.min(r.innerWidth-i-4,n+14))}px`,this.tag.style.top=`${Math.max(4,o-28)}px`}note(e,n){let o=this.host.ownerDocument.defaultView;this.noteEl.textContent=e,this.noteEl.style.display="block",this.noteEl.style.top=`${Math.max(8,Math.min(o.innerHeight-130,n+18))}px`,clearTimeout(this.noteTimer),this.noteTimer=setTimeout(()=>this.noteEl.style.display="none",3500)}draw(e){if(this.bar.style.display="none",this.box.style.display="none",this.refused.style.display="none",this.spots.replaceChildren(),this.grid.replaceChildren(),!e)return;let n=this.host.ownerDocument;for(let o of e.spots){let r=n.createElement("div");r.dataset.slot=o.key,V(r,o),this.spots.appendChild(r)}for(let o of e.grid??[]){let r=n.createElement("div");V(r,o),this.grid.appendChild(r)}for(let o of e.guides??[]){let r=n.createElement("div");r.className="guide",V(r,o),this.grid.appendChild(r)}e.bar&&V(this.bar,e.bar),e.box&&V(this.box,e.box),this.boxWords.textContent=e.label??"",this.boxWords.style.display=e.label?"":"none",e.refused&&(V(this.refused,e.refused),this.refusedWords.textContent=e.refused.reason)}};function qt(t,e){let n="http://www.w3.org/2000/svg",o=t.createElementNS(n,"svg");o.setAttribute("viewBox","0 0 22 16"),o.setAttribute("width","22"),o.setAttribute("height","16"),o.setAttribute("aria-hidden","true");let r=(s,l,a)=>{let d=t.createElementNS(n,"rect");for(let[h,m]of Object.entries({x:s,y:l,width:8,height:8,rx:1,"stroke-width":1.6,stroke:"#fff",fill:a?"#fff":Y}))d.setAttribute(h,String(m));return d},i=t.createElementNS(n,"path");i.setAttribute("d",e==="forward"?"M18 13V3M15 6l3-3 3 3":"M18 3v10M15 10l3 3 3-3");for(let[s,l]of Object.entries({fill:"none",stroke:"#fff","stroke-width":1.6,"stroke-linecap":"round","stroke-linejoin":"round"}))i.setAttribute(s,String(l));return e==="forward"?o.append(r(2,2,!1),r(6,6,!0),i):o.append(r(2,2,!0),r(6,6,!1),i),o}var Jn=\'[data-mw-hover]{outline:2px dashed #ff2e88!important;outline-offset:1px!important;cursor:pointer!important}[data-mw-piece][data-mw-kind="image"]:empty:not([role]):not([data-mw-pic]){background:repeating-linear-gradient(135deg,rgba(255,46,136,.12) 0 8px,rgba(255,46,136,.03) 8px 16px)!important;outline:1px dashed rgba(255,46,136,.7);outline-offset:-1px;min-height:16px}[data-mw-card] [data-mw-canvas]{outline:1px dashed rgba(255,46,136,.28);outline-offset:-1px}\';function eo(t){if(t==="transparent")return 0;let e=t.indexOf("/");return e>=0?parseFloat(t.slice(e+1)):t.startsWith("rgba(")?parseFloat(t.slice(5,-1).split(",")[3]):1}function to(t,e){let n=[];for(;e;e=e.parentElement){let o=t.getComputedStyle(e).backgroundColor,r=eo(o);if(r>0&&n.push(o),r>=1)return n}return n.push("rgb(255, 255, 255)"),n}var Te=t=>{let e=t;for(;e&&e.nodeType===1&&!e.hasAttribute("data-mw-el");)e=e.parentElement;return e&&e.nodeType===1?e:null};function no(t){let e=t.tagName.toLowerCase();return e==="a"?"Link":e==="img"?"Picture":/^h[1-6]$/.test(e)?"Heading":e==="button"?"Button":e==="input"||e==="select"||e==="textarea"?"Box to type in":["p","span","b","i","em","strong"].includes(e)?(t.textContent??"").trim()?"Words":"Box":e==="ul"||e==="ol"?"List":e==="li"?"List item":"Box"}function Ue(t,e){let n=t.closest("[data-mw-piece]"),o=n&&e[n.getAttribute("data-mw-kind")??""];return n===t&&o?o:no(t)+(o?` in ${o}`:"")}function Qt(t,e){let n=t.document,o=[];for(let l=Te(e);l&&(o.push({a:l.getAttribute("data-mw-el"),tag:l.tagName.toLowerCase(),text:(l.textContent??"").trim().slice(0,60),fg:t.getComputedStyle(l).color,bg:to(t,l)}),!(o.length>12));l=Te(l.parentElement));if(!o.length)return o;let r=Te(e),i=t.getComputedStyle(r),s=l=>parseFloat(l)||0;return o[0].theme=n.documentElement.getAttribute("data-theme")==="dark"?"dark":"light",o[0].now={size:s(i.fontSize),weight:s(i.fontWeight),spacing:s(i.letterSpacing),lineHeight:i.lineHeight==="normal"?1.3:s(i.lineHeight)/(s(i.fontSize)||16),padX:s(i.paddingLeft),padY:s(i.paddingTop),radius:s(i.borderTopLeftRadius),opacity:s(i.opacity),color:i.color,background:i.backgroundColor,width:Math.round(r.getBoundingClientRect().width),pic:r.tagName==="IMG"||r.querySelector("img")||i.backgroundImage.includes("url(")?1:0,words:(r.textContent??"").trim()||r.matches("input, textarea, select")||r.querySelector("input, textarea, select")?1:0,guard:r.querySelector(\'mw-mark[data-k="ad"], mw-mark[data-k="cr"]\')?1:0,framed:r.matches("[data-mw-cp], [data-mw-cp] > *")||r.hasAttribute("data-mw-piece")&&r.closest("[data-mw-canvas]")?1:0},o}function Jt(t,e,n,o){let r=t.defaultView,i=t.createElement("style");i.setAttribute("data-mw-frame",""),i.textContent=Jn;for(let a of t.querySelectorAll(\'[data-mw-piece][data-mw-kind="image"]:empty\'))r.getComputedStyle(a).backgroundImage.includes("url(")&&a.setAttribute("data-mw-pic","");t.head.append(i);let s=null,l=(a,d,h)=>{if(a===n.host){n.showTag(null);return}let m=o()?null:Te(a);m!==s&&(s?.removeAttribute("data-mw-hover"),s=m,s?.setAttribute("data-mw-hover","")),n.showTag(m?Ue(m,e.names):null,d,h)};return t.addEventListener("mouseleave",()=>l(null,0,0)),r.addEventListener("submit",a=>{a.preventDefault(),a.stopImmediatePropagation()},!0),{hover:l}}function en(t,e){for(let n of["contextmenu","copy","cut","dragstart"])t.addEventListener(n,o=>o.preventDefault(),!0);t.addEventListener("keydown",n=>{let o=n.key.toLowerCase();(n.ctrlKey||n.metaKey)&&(o==="z"||o==="y")&&(n.preventDefault(),e({key:n.key,ctrl:n.ctrlKey,meta:n.metaKey,shift:n.shiftKey}))},!0)}var Ze={w:160,wMax:480},nn=40,ae=12;function qe(t,e,n){if(!t.ys||!t.ys.length)return;let o=t.ys.slice(0,t.ys.length-n),r=t.ys[0][0],i=(o[o.length-1]??t.ys[0])[1],s=e.fine?o:[];if(!e.fine){let a=Math.max(1,Math.round((i-r)/B));if(a+ae>ne)return;for(let h=0;h<a;h++)s.push([r+h*B,r+(h+1)*B]);let d=(t.cells??[]).map(({id:h,cell:m})=>{let g=o[Math.min(o.length,m.r)-1]??t.ys[0],f=o[Math.min(o.length,m.r+m.h-1)-1]??g,y=Math.max(1,Math.min(a,Math.round((g[0]-r)/B)+1)),w=Math.max(1,Math.min(ne-y+1,Math.round((f[1]-g[0])/B)));return{id:h,cell:{...m,r:y,h:w}}});t.cells=d,t.fine={rows:a,cells:d}}let l=s[s.length-1][1];for(let a=0;a<ae;a++)s.push([l+a*B,l+(a+1)*B]);t.ys=s,t.spare=ae,t.fineRows=!0,t.rect={...t.rect,bottom:Math.max(t.rect.bottom,l+ae*B)}}var X="data-mw-piece";function J(t){let e=t.getBoundingClientRect();return e.width<=0&&e.height<=0?null:{left:e.left,top:e.top,right:e.right,bottom:e.bottom}}var oo=t=>t.length?t.reduce((e,n)=>({left:Math.min(e.left,n.left),top:Math.min(e.top,n.top),right:Math.max(e.right,n.right),bottom:Math.max(e.bottom,n.bottom)})):null;function _e(t){let e=0;for(let n=t.parentElement;n;n=n.parentElement)n.hasAttribute(X)&&e++;return e}function ro(t){let[e,n]=t.split("/");return{section:e,slot:n}}function on(t,e){let n=[];for(let o of t){let r=o.getAttribute(X);if(!r||!r.startsWith(e+"/"))continue;let i=J(o);i&&n.push({id:r.slice(e.length+1),rect:i,el:o})}return n}function Le(t,e,n,o,r){return{slot:ro(t),component:e.component,rect:o,depth:r,takes:e.takes,template:e.template,...e.part?{part:e.part}:{},mode:e.mode,axis:e.axis,pieces:[],...e.sizes?{sizes:e.sizes}:{}}}function tn(t,e,n,o,r){let i=t&&t!=="none"?t.split(/\\s+/).map(a=>parseFloat(a)).filter(a=>Number.isFinite(a)):[],s=i.length?i:Array.from({length:Math.max(1,r)},()=>(n-o*(r-1))/Math.max(1,r)),l=e;return s.map(a=>{let d=[l,l+a];return l+=a+o,d})}function Qe(t,e,n,o){let r=J(t);if(!r)return null;let i=t.ownerDocument.defaultView.getComputedStyle(t),s=T=>parseFloat(T)||0,l=r.left+s(i.paddingLeft)+s(i.borderLeftWidth),a=r.top+s(i.paddingTop)+s(i.borderTopWidth),d=r.right-r.left-s(i.paddingLeft)-s(i.paddingRight),h=r.bottom-r.top-s(i.paddingTop)-s(i.paddingBottom),m=s(i.columnGap),g=s(i.rowGap),f=(n.cells??[]).reduce((T,R)=>Math.max(T,R.cell.r+R.cell.h-1),1),y=tn(i.gridTemplateColumns,l,d,m,n.cols??12),w=tn(i.gridTemplateRows,a,h,g,f);for(let T=0;T<2;T++){let R=w[w.length-1][1];w.push([R+g,R+g+nn])}let v=Le(e,n,o,{...r,bottom:Math.max(r.bottom,w[w.length-1][1])},_e(t));return v.base=r,v.pieces=on([...t.children],e).map(({id:T,rect:R})=>({id:T,rect:R})),v.xs=y,v.ys=w,v.cells=n.cells??[],qe(v,n,2),v}function Pe(t,e,n,o){let r=Math.max(1,(e-t-o*(n-1))/n);return Array.from({length:n},(i,s)=>[t+s*(r+o),t+s*(r+o)+r])}function io(t,e){if(e.mode!=="flow"||e.lined||!e.cells||!e.cols)return;let n=e.cells.reduce((o,r)=>Math.max(o,r.cell.r+r.cell.h-1),1);t.xs=Pe(t.rect.left,t.rect.right,e.cols,8),t.ys=so(t,e.cells,n);for(let o=0;o<2;o++){let r=t.ys[t.ys.length-1][1];t.ys.push([r+6,r+6+nn])}t.base=t.rect,t.rect={...t.rect,bottom:Math.max(t.rect.bottom,t.ys[t.ys.length-1][1])},t.cells=e.cells,qe(t,e,2)}function so(t,e,n){let o=Array(n+2).fill(void 0),r=Array(n+2).fill(void 0);for(let l of t.pieces){let a=e.find(h=>h.id===l.id)?.cell;if(!a)continue;o[a.r]=Math.min(o[a.r]??1/0,l.rect.top);let d=a.r+a.h-1;r[d]=Math.max(r[d]??-1/0,l.rect.bottom)}let i=Pe(t.rect.top,t.rect.bottom,n,6),s=[];for(let l=1;l<=n;l++){let a=s[l-2]?.[1]??t.rect.top-6,d=Math.max(o[l]??i[l-1][0],a+1),h=r[l]??(o[l+1]!==void 0?o[l+1]-6:i[l-1][1]);h<=d&&(h=d+8),s.push([d,h])}return s}function ao(t,e,n,o){let r=J(t);if(!r)return null;let i=t.hasAttribute("data-mw-canvas-pre"),s=t.ownerDocument.defaultView.getComputedStyle(t),l=T=>parseFloat(T)||0,a=r.left,d=r.right,h=r.top;if(i){a+=l(s.paddingLeft)+l(s.borderLeftWidth),d-=l(s.paddingRight)+l(s.borderRightWidth),h+=l(s.paddingTop)+l(s.borderTopWidth);let T=d-a;T>be&&(a+=(T-be)/2,d=a+be)}let m=n.cols??U,g=(n.cells??[]).reduce((T,R)=>Math.max(T,R.cell.r+R.cell.h-1),1),f=Math.max(g,Math.ceil((r.bottom-h)/z)),y=(d-a)/m,w=Le(e,n,o,{left:a,top:h,right:d,bottom:h+f*z},_e(t));w.base={...w.rect};let v=()=>[...t.matches(`[${X}^="${e}/"]`)?[t]:[],...t.querySelectorAll(`[${X}^="${e}/"]`)];if(w.pieces=v().flatMap(T=>{let R=J(T);return R?[{id:T.getAttribute(X).slice(e.length+1),rect:R}]:[]}),w.xs=Array.from({length:m},(T,R)=>[a+R*y,a+(R+1)*y]),w.ys=Array.from({length:f+ae},(T,R)=>[h+R*z,h+(R+1)*z]),w.spare=ae,w.fineRows=!0,w.cells=n.cells??[],i){let T=new Map(v().map(k=>[k.getAttribute(X).slice(e.length+1),k.getAttribute("data-mw-kind")??""])),R=w.pieces.map(({id:k,rect:A})=>{let I=xe.includes(T.get(k)??""),$=Math.max(1,Math.min(m,I?Math.ceil((A.right-A.left+gt)/y):Math.round((A.right-A.left)/y))),O=Math.max(1,Math.round((A.left-a)/y)+1),N=Math.min(O,Math.max(1,m-Math.round((A.right-A.left)/y)+1)),G=Math.max(1,Math.min($,m-N+1)),K=Math.max(1,Math.round((A.top-h)/z)+1),ee=(A.bottom-A.top)/z;return{id:k,cell:{c:N,w:G,r:K,h:Math.max(1,I?Math.ceil(ee-.05):Math.round(ee))}}});for(let k of v()){let A=k===t?null:k.parentElement?.closest(`[${X}^="${e}/"]`),I=R.find(O=>O.id===k.getAttribute(X).slice(e.length+1)),$=A&&R.find(O=>O.id===A.getAttribute(X).slice(e.length+1));I&&$&&(I.cell=lo(I.cell,$.cell))}w.cells=[...R,...w.cells.filter(k=>!R.some(A=>A.id===k.id))],w.fine={rows:f,cells:R}}return w.rect={...w.rect,bottom:w.ys[w.ys.length-1][1]},w}function lo(t,e){let n=Math.min(t.w,e.w),o=Math.min(t.h,e.h);return{...t,w:n,h:o,c:Math.max(e.c,Math.min(t.c,e.c+e.w-n)),r:Math.max(e.r,Math.min(t.r,e.r+e.h-o))}}function Je(t,e){let n=[];for(let r of t.querySelectorAll("[data-mw-canvas]")){let i=r.getAttribute("data-mw-canvas"),s=e.slots[i],l=s?.canvas&&ao(r,i,s,e);l&&n.push(l)}let o=t.createTreeWalker(t.body??t.documentElement,128);for(let r=o.nextNode();r;r=o.nextNode()){let i=/^mw-slot (\\w+\\/[\\w-]+)$/.exec(r.data.trim()),s=i&&e.slots[i[1]];if(!i||!s)continue;let l=i[1],a=[];for(let g=r.nextSibling;g&&!(g.nodeType===8&&g.data.trim()==="/mw-slot");g=g.nextSibling)g.nodeType===1&&a.push(g);let d=on(a,l),h=oo(d.map(g=>g.rect));if(!h)continue;let m=Le(l,s,e,h,_e(r));m.pieces=d.map(({id:g,rect:f})=>({id:g,rect:f})),io(m,s),n.push(m)}for(let r of t.querySelectorAll("[data-mw-grid]")){let i=r.getAttribute("data-mw-grid"),s=e.slots[i],l=s&&Qe(r,i,s,e);l&&n.push(l)}for(let r of t.querySelectorAll("mw-drop[data-mw-slot]")){let i=r.getAttribute("data-mw-slot"),s=e.slots[i];if(!s)continue;let l=r.getBoundingClientRect();if(!l.left&&!l.top&&!l.width&&!l.height&&!r.offsetParent)continue;let a=r.parentElement;for(;a&&t.defaultView.getComputedStyle(a).display==="contents";)a=a.parentElement;let d=a?a.getBoundingClientRect().right-l.left:Ze.w,h=Math.max(Ze.w,Math.min(Ze.wMax,d)),m=Le(i,s,e,{left:l.left,top:l.top,right:l.left+h,bottom:l.top+Gt},_e(r));if(s.mode==="flow"&&!s.lined&&s.cols){m.xs=Pe(m.rect.left,m.rect.right,s.cols,8),m.ys=[[m.rect.top,m.rect.bottom]],m.cells=[];let g=m.rect;qe(m,s,0),m.rect=g}m.empty=!0,n.push(m)}return co(n.filter(r=>r.empty)),n}function co(t){let e=new Set;for(let n of t){if(e.has(n))continue;let o=t.filter(l=>Math.abs(l.rect.left-n.rect.left)<1&&Math.abs(l.rect.top-n.rect.top)<1);if(o.forEach(l=>e.add(l)),o.length<2)continue;let{left:r,right:i}=n.rect,s=(i-r-4*(o.length-1))/o.length;o.forEach((l,a)=>{l.rect={...l.rect,left:r+a*(s+4),right:r+a*(s+4)+s},l.xs&&(l.xs=Pe(l.rect.left,l.rect.right,l.xs.length,8))})}}var rn=["data-mw-piece","data-mw-el"];function uo(t,e){for(let n=e;n;n=n.parentElement){let o=t.getComputedStyle(n).position;if(o==="fixed"||o==="sticky")return!0}return!1}function po(t,e,n,o){let r=0;for(let i of t.querySelectorAll(`[${e}]`)){if(i===o)return r;i.getAttribute(e)===n&&r++}return 0}function fo(t){let e=t.defaultView,n=e.scrollY;for(let o of[.15,.3,.5]){let r=t.elementFromPoint(e.innerWidth/2,e.innerHeight*o);for(;r&&!rn.some(l=>r.hasAttribute(l));)r=r.parentElement;if(!r||uo(e,r))continue;let i=rn.find(l=>r.hasAttribute(l)),s=r.getAttribute(i);return{value:`${i==="data-mw-piece"?"p":"e"}:${s}#${po(t,i,s,r)}`,offset:r.getBoundingClientRect().top,top:n}}return{value:null,offset:0,top:n}}function mo(t,e){for(let n=e.parentElement;n&&n!==n.ownerDocument.body&&n!==n.ownerDocument.documentElement;n=n.parentElement){let o=t.getComputedStyle(n).overflowY;if((o==="auto"||o==="scroll")&&n.scrollHeight>n.clientHeight)return n}return null}function sn(t,e){if(!e)return;let n=t.defaultView,o=e.value&&/^([pe]):(.+)#(\\d+)$/.exec(e.value);if(o){let r=o[1]==="p"?"data-mw-piece":"data-mw-el",i=[...t.querySelectorAll(`[${r}]`)].filter(s=>s.getAttribute(r)===o[2])[Number(o[3])];if(i){let s=i.getBoundingClientRect().top-e.offset,l=mo(n,i);l?l.scrollTop+=s:n.scrollBy(0,s);return}}n.scrollTo(0,e.top)}function an(t,e){let n;t.addEventListener("scroll",()=>{clearTimeout(n),n=setTimeout(()=>e(fo(t)),100)},!0)}var he=t=>t?"address"in t?`a:${t.address}`:`p:${t.piece.section}/${t.piece.slot}/${t.piece.id}`:"",Oe=(t,e)=>he(t)===he(e);function ln(t,e){let n=e;for(let o=0;n&&o<64;o++){if(t.exists(n)&&!t.locked(n))return n;n=t.parent(n)}return null}function cn(t,e,n){let o=t.children(e?t.parent(e):null).filter(i=>!t.locked(i));if(!o.length)return e;if(!e)return n===1?o[0]:o[o.length-1];let r=o.findIndex(i=>Oe(i,e));return r<0?o[0]:o[(r+n+o.length)%o.length]}function et(t,e,n){let o=t.selected&&n.exists(t.selected)?t.selected:null;switch(e.t){case"click":return{selected:ln(n,e.target)};case"background":return{selected:null};case"escape":return{selected:o?ln(n,n.parent(o)):null};case"tab":return{selected:cn(n,o,1)};case"shiftTab":return{selected:cn(n,o,-1)};case"enter":return o?{selected:n.children(o).find(i=>!n.locked(i))??o}:{selected:null};case"redraw":return{selected:o}}}var tt=-2,ho=1500,go=4;function bo(t){let e=t.__MW;if(!e)return;let n=e,o=t.document,r=c=>t.parent.postMessage({...c,gen:n.gen},"*"),i=n.mode==="edit",s=new Ce(o),l=!1,a=jt(o),d=new Ae({scene:()=>a.without(()=>Je(o,n)),follow:(c,u,p)=>a.follow(c,u,p),unfollow:c=>a.end(c),scope:()=>n.scope,send:c=>r(c),draw:c=>{s.draw(c),c?(o.documentElement.setAttribute("data-mw-dragging",""),l=!0,y&&(G(y,!1),y=null),s.showSelection(null)):(o.documentElement.removeAttribute("data-mw-dragging"),ee())}}),h=()=>d.state==="dragging";d.listen(t),en(o,c=>r({t:"key",...c})),Zt(o,c=>r({t:"go",page:c}),(c,u)=>s.note(c,u));let m=Jt(o,n,s,h);i&&yt(o,()=>!h(),c=>r(c));let g=null,f=null,y=null,w=wt(o,()=>f),v=c=>c?.closest("[data-mw-piece]")??null,T=c=>c.parentElement?.hasAttribute("data-mw-grid")?c.parentElement:null,R=c=>Ue(c,n.names),k=c=>n.elements?.[c.replace(/~\\d{1,2}@/,"@")],A=c=>{if(!c||c.hasAttribute("data-mw-piece"))return null;let u=c.getAttribute("data-mw-el");return u&&k(u)?.movable?u:null},I=c=>{let u=c&&!c.hasAttribute("data-mw-piece")?c.getAttribute("data-mw-el"):null;return!!u&&k(u)?.movable===!1},$=(c,u)=>{let p=k(c);return{address:c,fits:p.fits,from:p.home??u,...p.inner?{inner:p.inner}:{},...p.stay?{stay:p.stay}:{}}},O=c=>{let u=A(c);if(!u)return null;let p=F(v(c)?.getAttribute("data-mw-piece")??null),b=p?n.slots[`${p.section}/${p.slot}`]?.template??null:null,S=J(c);return{kind:"move",piece:null,el:u,node:c,info:{kind:"el",own:!0,el:$(u,b),...S?{self:[S]}:{}}}},N=(c=!1)=>{if(!g||!f){r({t:"select",ref:null,chain:[]});return}let u=Qt(t,f);if(!u.length)return;let p=F(v(f)?.getAttribute("data-mw-piece")??null);r({t:"select",ref:g,chain:u,...p?{piece:p}:{},...c?{open:!0}:{}})};function G(c,u=!0){let p=c?Z(c):null,b=!Oe(p,g)||c!==f;g=p,f=c,s.toggleMenu(!1),ee(),u&&b&&N()}function K(c){let u=et({selected:g},c,w).selected;if(!u)return G(null);let p=oe(o,u),b=f?p.find(S=>S.contains(f)||f.contains(S)):void 0;G(b??ue(t,p))}function ee(){if(h())return;let c=f&&f.isConnected?D(f):null;if(!f||!c){s.showSelection(null);return}let u=Q(f);if(u){let C=i&&!!n.page;s.showSelection(c,{name:ge(u).replace(/^The /,""),chain:[],move:C,remove:C&&te(u),addBox:C,handles:C,edges:["e","w","s"],sizing:C,layers:!1,copy:!1,others:[],ref:he(g)});return}let p=v(f),b=p===f,S=b?null:A(f),x=!b&&I(f),M=oe(o,Z(f)).filter(C=>C!==f).map(D).filter(C=>!!C),E=[];for(let C=q(f);C&&E.length<12;C=q(C))!ye(C)&&D(C)&&E.push(R(C));let _=[];x?_.push("Moves with the words around it"):p&&!b&&!S&&_.push(`Moves the ${R(p)}`),M.length&&_.push(`Changes every one (${M.length+1})`),s.showSelection(c,{name:R(f),chain:E,move:i&&!x&&(S?!!O(f):!!p&&!!Ie(p,c.left,c.top)),remove:i&&!x&&(!!S||!!p),handles:i&&b&&!!ot(p,"se"),layers:i&&!S&&!!p&&(!!T(p)||!!p.closest("[data-mw-canvas]")),...p&&b?{stack:dn(p)}:{},copy:i&&!S&&!!p,..._.length?{note:_.join(" \\xB7 ")}:{},others:M,ref:he(g)})}let dn=c=>{let u={up:!1,down:!1},p=c.closest("[data-mw-canvas]")??c.parentElement;if(!p)return u;let b=E=>mt.includes(E.getAttribute("data-mw-kind")??""),S=E=>parseInt(t.getComputedStyle(E).zIndex,10)||0,x=c.getBoundingClientRect(),M=E=>p.hasAttribute("data-mw-canvas")?E.closest("[data-mw-canvas]")===p:E.parentElement===p;for(let E of p.querySelectorAll("[data-mw-piece]")){if(E===c||!M(E)||E.contains(c)||c.contains(E)||b(E)!==b(c))continue;let _=E.getBoundingClientRect();if(_.width<=0||_.height<=0||_.right<=x.left||_.left>=x.right||_.bottom<=x.top||_.top>=x.bottom)continue;let C=!!(c.compareDocumentPosition(E)&Node.DOCUMENT_POSITION_FOLLOWING);S(E)>S(c)||S(E)===S(c)&&C?u.up=!0:u.down=!0}return u},nt=(c,u,p)=>{let b=`${u.section}/${u.slot}`,S=T(c);return S?Qe(S,b,p,n):Je(o,n).find(x=>x.xs&&`${x.slot.section}/${x.slot.slot}`===b&&x.pieces.some(M=>M.id===u.id))??null},Ie=(c,u,p)=>{let b=F(c.getAttribute("data-mw-piece")),S=b&&n.slots[`${b.section}/${b.slot}`];if(!b||!S)return null;let x=c.getAttribute("data-mw-kind")??b.id,M=J(c),E={kind:"move",piece:b,node:c,info:{piece:b,component:S.component,kind:x,own:!we.test(b.id),...S.pieceBlocks?.[b.id]?{block:S.pieceBlocks[b.id]}:{},...M?{self:[M]}:{}}};b.id.startsWith("el:")&&k(b.id.slice(3))&&(E.info.el=$(b.id.slice(3),S.template));let _=S.cells?.some(P=>P.id===b.id)?nt(c,b,S):null,C=_?.cells?.find(P=>P.id===b.id)?.cell;return C&&_?.xs&&_.ys&&(E.info.size={w:C.w,h:C.h},E.info.cells=me(_.xs,_.ys,C),E.info.grab=[Math.max(0,Math.min(C.w-1,fe(_.xs,u)-C.c)),Math.max(0,Math.min(C.h-1,fe(_.ys,p)-C.r))]),E},ot=(c,u)=>{let p=F(c.getAttribute("data-mw-piece")),b=p&&n.slots[`${p.section}/${p.slot}`],S=p&&b?.cells?.some(E=>E.id===p.id)?nt(c,p,b):null,x=S?.cells?.find(E=>E.id===p.id)?.cell;if(!S||!x||!S.xs||!S.ys)return null;let M={kind:"resize",piece:p,cell:x,edge:u,xs:S.xs,ys:S.ys,...S.fine?{fine:S.fine}:{}};return b?.canvas&&Object.assign(M,un(c,p.id,x,S.cells??[],S.xs,!!b.canvas.panels?.includes(p.id))),M},un=(c,u,p,b,S,x)=>{let M={},E=S.length?S[0][1]-S[0][0]:0,_=Vt(c);if(E>0&&_>0&&(M.least=Math.max(1,Math.ceil(_/E))),x){let C=b.filter(P=>P.id!==u&&P.cell.c>=p.c&&P.cell.r>=p.r&&P.cell.c+P.cell.w<=p.c+p.w&&P.cell.r+P.cell.h<=p.r+p.h).map(P=>P.cell);if(C.length){let P=Math.min(...C.map(H=>H.c)),ce=Math.min(...C.map(H=>H.r));M.hold={c:P,r:ce,w:Math.max(...C.map(H=>H.c+H.w))-P,h:Math.max(...C.map(H=>H.r+H.h))-ce}}}return M},rt=(c,u)=>{let p=Q(f);return!!p&&!!n.page&&j(u,At(o,p,n.page,n.nav??"bar"),c)},j=(c,u,p)=>{if(!u||!d.press(c.pointerId,c.clientX,c.clientY,u))return!1;c.preventDefault(),t.focus();try{p?.setPointerCapture(c.pointerId)}catch{}return!0},it=()=>{if(I(f))return;let c=Q(f);if(c){i&&te(c)&&r({t:"page",edit:{t:"removeBox",container:c}});return}let u=A(f);if(i&&u&&v(f)!==f){r({t:"hideEl",el:u}),G(null,!1);return}let p=F(v(f)?.getAttribute("data-mw-piece")??null);!i||!p||(r({t:"remove",piece:p}),G(null,!1))};if(i){let{move:c,trash:u,handles:p}=s.tools;c.addEventListener("pointerdown",x=>{let M=v(f);x.button===0&&(I(f)||rt(c,x)||(f&&A(f)?j(x,O(f),c):M&&j(x,Ie(M,x.clientX,x.clientY),c)))});for(let x of Re)p[x].addEventListener("pointerdown",M=>{let E=v(f),_=Q(f);M.button===0&&_&&n.page&&(x==="e"||x==="w"||x==="s")?j(M,Rt(o,_,x,n.page),p[x]):M.button===0&&E&&E===f&&j(M,ot(E,x),p[x])});for(let x of[c,...Object.values(p)])x.addEventListener("lostpointercapture",M=>d.lost(M.pointerId));u.addEventListener("click",()=>it());let b=x=>{let M=Q(f);M&&n.page&&r({t:"page",edit:Ct(n.page,M,x)})};s.tools.full.addEventListener("click",()=>b("full")),s.tools.alStart.addEventListener("click",()=>b("start")),s.tools.alCenter.addEventListener("click",()=>b("center")),s.tools.alEnd.addEventListener("click",()=>b("end")),s.tools.addBox.addEventListener("click",()=>{let x=Q(f),M=n.page,E=x&&M&&Object.keys(M.regions).find(_=>M.regions[_].includes(x));E&&r({t:"page",edit:{t:"addBox",region:E,index:M.regions[E].indexOf(x)+1}})});let S=x=>{let M=F(v(f)?.getAttribute("data-mw-piece")??null);M&&r({t:"layer",piece:M,to:x})};s.tools.copy.addEventListener("click",()=>st()),s.tools.forward.addEventListener("click",()=>S("forward")),s.tools.backward.addEventListener("click",()=>S("backward")),o.addEventListener("pointerdown",x=>{if(x.button!==0||x.target===s.host||d.state!=="idle")return;let M=He(x.target);if(!M)return;let E=f&&(f===M||f.contains(M));if(E&&I(f))return;if(f===M&&rt(null,x)){y=null;return}if(E&&A(f)){y=null,j(x,O(f),null);return}let _=E?v(f):null,C=_??v(M);C&&(y=_?null:C,j(x,Ie(C,x.clientX,x.clientY),null)||(y=null))},!0)}let $e={x:0,y:0};o.addEventListener("pointerdown",c=>$e={x:c.clientX,y:c.clientY},!0),t.addEventListener("click",c=>{if(c.target===s.host){l=!1;return}if(c.preventDefault(),c.stopImmediatePropagation(),y=null,l){l=!1;return}if(Math.hypot(c.clientX-$e.x,c.clientY-$e.y)>go)return;let u=He(c.target);if(!u)return K({t:"background"});let p=et({selected:g},{t:"click",target:Z(u)},w).selected,b=u;for(;b&&p&&!Oe(Z(b),p);)b=q(b);G(p?b:null)},!0);let{name:pn,parent:fn,settings:mn,menu:hn}=s.tools;pn.addEventListener("click",()=>s.toggleMenu()),fn.addEventListener("click",()=>K({t:"escape"})),mn.addEventListener("click",()=>N(!0)),hn.addEventListener("click",c=>{let u=Number(c.composedPath()[0]?.dataset?.level??0),p=f;for(let b=0;p&&b<u;)p=q(p),p&&!ye(p)&&D(p)&&b++;p&&G(p)}),t.addEventListener("keydown",c=>{if(d.state!=="idle")return;let u=c.key;if(u==="Escape"&&g)K({t:"escape"});else if(u==="Tab"&&g)K({t:c.shiftKey?"shiftTab":"tab"});else if(u==="Enter"&&g)K({t:"enter"});else if((u==="Delete"||u==="Backspace")&&g&&i)it();else if(u.toLowerCase()==="d"&&(c.ctrlKey||c.metaKey)&&g&&i)st();else if(u.startsWith("Arrow")&&g&&i)gn(u,c.shiftKey);else return;c.preventDefault(),c.stopImmediatePropagation()},!0);function st(){let c=F(v(f)?.getAttribute("data-mw-piece")??null);c&&r({t:"copy",piece:c})}function gn(c,u){let p=v(f),b=F(p?.getAttribute("data-mw-piece")??null),S=b&&n.slots[`${b.section}/${b.slot}`],x=S?.cells?.find(P=>P.id===b.id)?.cell;if(!b||!S||!x||!S.cols)return;let M=c==="ArrowLeft"?-1:c==="ArrowRight"?1:0,E=c==="ArrowUp"?-1:c==="ArrowDown"?1:0;if(u){let P=x.w+M,ce=x.h+E;P>=1&&ce>=1&&x.c+P-1<=S.cols&&r({t:"resize",piece:b,c:x.c,r:x.r,w:P,h:ce});return}let _=x.c+M,C=x.r+E;_<1||C<1||_+x.w-1>S.cols||r({t:"drop",piece:b,target:{kind:"cell",slot:{section:b.section,slot:b.slot},cell:{...x,c:_,r:C}}})}let Ne=0,at=()=>{Ne||(Ne=t.requestAnimationFrame(()=>{Ne=0,d.state==="idle"&&ee()}))};t.addEventListener("scroll",at,!0),t.addEventListener("resize",at),o.addEventListener("pointermove",c=>m.hover(c.target,c.clientX,c.clientY),!0);let le=null,bn=c=>{let u=c.block?{block:c.block}:{};if(!c.piece)return{kind:"add",info:{kind:c.kind,own:c.own,...u}};let p=n.slots[`${c.piece.section}/${c.piece.slot}`],b=p?.pieceBlocks?.[c.piece.id];return p?{kind:"move",piece:c.piece,info:{piece:c.piece,component:p.component,kind:c.kind,own:c.own,...b?{block:b}:u}}:null};t.addEventListener("message",c=>{if(c.source!==t.parent)return;let u=Nt(c.data,n.gen);if(u){if(u.t==="select")G(u.ref?ue(t,oe(o,u.ref)):null,!!u.ref&&"piece"in u.ref);else if(u.t==="step")K({t:"escape"});else if(u.t==="find")r({t:"found",count:Kt(o,u.hex,u.kind)});else if(u.t==="armAdd")le=i?{kind:u.kind,own:u.own,...u.block?{block:u.block}:{},...u.piece?{piece:u.piece}:{}}:null;else if(u.t==="pointer")if(u.phase==="cancel")le=null,d.cancel();else if(d.state==="idle"&&le&&u.phase==="move"){let p=bn(le);p&&d.press(tt,u.x,u.y,p,!0)}else u.phase==="move"?d.move(tt,u.x,u.y):(le=null,d.release(tt,u.x,u.y))}}),an(o,c=>r({t:"scroll",anchor:c})),new Promise(c=>o.readyState==="complete"?c():t.addEventListener("load",()=>c())).then(()=>Promise.race([o.fonts?.ready??Promise.resolve(),new Promise(c=>setTimeout(c,ho))])).then(()=>{if(sn(o,n.scroll),n.selected){let c=ue(t,oe(o,n.selected));c&&D(c)?G(c,!1):r({t:"select",ref:null,chain:[]})}if(n.landed){let c=n.landed;[...o.querySelectorAll("[data-mw-piece]")].filter(p=>p.getAttribute("data-mw-piece")===`${c.section}/${c.slot}/${c.id}`).some(p=>xo(t,p))||r({t:"lost",piece:c})}if(r({t:"ready"}),i)for(let c of o.querySelectorAll("[data-mw-canvas]:not([data-mw-canvas-pre])")){let u=c.getAttribute("data-mw-canvas"),p=Yt(c,u,xe);p.length&&r({t:"fit",section:u.split("/")[0],sizes:p})}})}function xo(t,e){let n=e.getBoundingClientRect();if(n.width<2||n.height<2)return!1;let o=t.getComputedStyle(e);if(o.visibility==="hidden"||Number(o.opacity)===0)return!1;let r=n.left+n.width/2,i=n.top+n.height/2;if(r<0||i<0||r>t.innerWidth||i>t.innerHeight)return!0;let s=t.document.elementFromPoint(r,i);return!!s&&(s===e||e.contains(s)||s.closest("mw-overlay")!==null)}bo(window);})();\n'),m),xl(),t.textContent=""}catch(n){console.error(n),D0("The preview didn't load. Please refresh the page and try again.")}F0?.draw();for(let n of document.querySelectorAll("[data-page]"))n.setAttribute("aria-pressed",String(n.dataset.page===J.page));for(let n of document.querySelectorAll("[data-theme-pick]"))n.setAttribute("aria-pressed",String(!J.extra&&n.dataset.themePick===J.theme));for(let n of document.querySelectorAll("[data-viewer]"))n.setAttribute("aria-pressed",String(n.dataset.viewer===J.viewer));for(let n of document.querySelectorAll("[data-width]"))n.setAttribute("aria-pressed",String(n.dataset.width===J.width))}var I0={desktop:1280,tablet:768,phone:375};function xl(){let e=ve("pv-fit"),t=ve("pv-zoom"),n=e.parentElement,o=parseFloat(getComputedStyle(n).paddingLeft)+parseFloat(getComputedStyle(n).paddingRight),s=Math.max(200,n.clientWidth-o),r=J.width==="desktop"?Math.max(s,I0.desktop):I0[J.width],i=s<r,l=i&&!J.zoom?s/r:1,a=Math.round(innerHeight*(kl.matches?.42:.8));for(let c of wo.all())c.style.width=`${r}px`,c.style.height=`${Math.round(a/l)}px`,c.style.transform=l<1?`scale(${l})`:"";e.style.width=`${Math.min(s,r*l)}px`,e.style.height=`${a}px`,e.classList.toggle("pv-zoomed",i&&J.zoom),t.hidden=!i,t.setAttribute("aria-pressed",String(J.zoom)),t.textContent=J.zoom?"Fit to screen":"Zoom in"}var z0,L3=()=>{clearTimeout(z0),z0=setTimeout(()=>{to()},180)};async function A3(){let[e,t,n,o]=await Promise.all([jo("specs.json"),jo("parts.json"),jo("fonts.json"),jo("library.json")]);gt=o,fr=e,wo=new bl(ve("pv-fit"),ve("pv-frame"),h3,O0);let s=ve("pv-spec");for(let b of e)s.append(Object.assign(document.createElement("option"),{value:b.id,textContent:b.name}));e.length===1&&(s.hidden=!0,s.previousElementSibling?.removeAttribute("for"),Object.assign(ve("pv-base"),{hidden:!1,textContent:e[0].name})),J.spec=e[0].id,e[0].spec.tokens.themes.defaultTheme==="dark"&&(J.theme="dark");let r=o0(ve("pv-tune"),{parts:t,lib:gt,dispatch(b){no=null;let v=yn().dispatch(b);return v.ok&&v.notes.length&&Pt(v.notes.join(". ")+"."),v},fonts:n.groups,spec:_n,theme:()=>{let b=_n().tokens.themes;return b[J.theme]||(J.theme=b.light?"light":"dark"),J.theme},extra:()=>J.extra,viewExtra(b){J.extra=b,r.redraw(),to()},change(b,v){no=null,yn().look("panel",b),v?r.redraw():r.refresh(),L3()},fieldRoles:()=>Xd,picked:()=>J.selected,splitParts:b=>m3(b).map(v=>en[v]),splitPiece:b=>{let v=V0(b);if(!v)return;gr();let x=yn().dispatch({t:"split",piece:v});x.ok||(Pt(x.reason),r.redraw())},selectPiece(b){wo.post({t:"select",ref:{piece:b}})},pick(b){if(!b){gr(),wo.post({t:"select",ref:null}),r.redraw();return}let v=J.selected;if(v?.address===b){r.redraw();return}let x=v?v.parents.findIndex(S=>S.address===b):-1;v&&x>=0?J.selected={address:b,name:v.parents[x].name,parents:v.parents.slice(x+1),now:{...v.now,padX:0,padY:0,radius:0,color:"",background:""},seen:v.parents[x].seen,phone:v.phone}:J.selected={address:b,name:U0(b),parents:[],now:{size:0,weight:0,spacing:0,lineHeight:0,padX:0,padY:0,radius:0,opacity:0,color:"",background:"",width:0},phone:J.width==="phone"},J.selectedRef={address:b},wo.post({t:"select",ref:{address:b}}),r.redraw()},showColor(b,v){no={hex:b,kind:v,pages:["index","topic","profile","forum","members"].filter(x=>x!==J.page)},O0()},showPage(b){J.page!==b&&(J.page=b,J.scroll=null,to())},reset(){Dd()}});Cl=()=>r.redraw(),F0=new wl(ve("pv-add"),ve("pv-drawer"),{spec:_n,lib:()=>gt,page:()=>J.page,phone:()=>J.width==="phone"||kl.matches,stage:()=>wo,componentName:(b,v)=>b==="wrapper"?"Header and menu":W0[b.split(":")[1]??""]??Ad[v],arm:(b,v,x)=>Ho=b?{entry:b,...v?{block:v}:{},...x?{settings:x}:{}}:null}),Dd=()=>{let b=He.spec??(fr.find(v=>v.id===J.spec)??fr[0]).spec;yn().load(b),vl()},ve("pv-back").addEventListener("click",()=>Dd()),addEventListener("keydown",b=>{b.key==="Escape"&&J.selected&&!b.target?.closest?.("input, textarea, wa-select, wa-dialog, .cp-panel")&&wo.post({t:"step",key:"Escape"})});let i=()=>r.redraw();He.member=await y0();let l=new URLSearchParams(location.search).get("skin"),a=$0();if(He.member){await Gd().catch(()=>{});let b=l??a?.savedId;if(b&&He.list.some(v=>v.id===b)){await M0(b,i);let v=a&&a.savedId===b?Vd(a.spec):null;a&&v&&(yn().load(v),ve("pv-name").value=a.name,Pt("Your unsaved changes are back. Press Save changes to keep them."))}}let c=!He.id&&a&&!a.savedId&&fr.some(b=>b.id===a.base)?Vd(a.spec):null;a&&c&&(J.spec=a.base,s.value=a.base,yn().load(c,!0),ve("pv-name").value=a.name,Pt(He.member?"Your unsaved changes are back. Press Save to keep them.":"Your changes from last time are back.")),Sl(),ve("pv-name").addEventListener("input",Ud),ve("pv-save").addEventListener("click",()=>{T0(!1)}),ve("pv-save-new").addEventListener("click",()=>{T0(!0)}),ve("pv-saved").addEventListener("change",b=>{let v=b.target.value;v&&M0(v,i)}),ve("pv-delete").addEventListener("click",async()=>{let b=ve("pv-name").value||"this skin";if(!(!He.id||!confirm(`Delete ${b}? This can't be undone.`))){try{await C0(He.id),He.id="",He.spec=null,history.replaceState(null,"",location.pathname),await Gd(),Ud(),Pt(`Deleted ${b}. What's on screen stays until you leave or press Undo all changes.`)}catch(v){Pt(v.message)}Sl()}}),ve("pv-zoom").addEventListener("click",()=>{J.zoom=!J.zoom,xl()}),new ResizeObserver(()=>xl()).observe(ve("pv-fit").parentElement);let p=()=>xl();kl.addEventListener("change",p),p();let d="musewith-preview-a11y",u={};try{u=JSON.parse(localStorage.getItem(d)??"{}")??{}}catch{u={}}u.calm===void 0&&matchMedia("(prefers-reduced-motion: reduce)").matches&&(u.calm=!0);let h=ve("pv-a11y-btn"),f=ve("pv-a11y-menu");for(let b of f.querySelectorAll("input[data-a11y]")){let v=b.dataset.a11y;b.checked=!!u[v],document.body.classList.toggle(`pv-${v}`,b.checked),b.addEventListener("change",()=>{u[v]=b.checked,document.body.classList.toggle(`pv-${v}`,b.checked);try{localStorage.setItem(d,JSON.stringify(u))}catch{}})}let m=b=>{f.hidden=!b,h.setAttribute("aria-expanded",String(b))};h.addEventListener("click",()=>{m(f.hasAttribute("hidden")),f.hidden||f.querySelector("input")?.focus()}),f.addEventListener("keydown",b=>{b.key==="Escape"&&(m(!1),h.focus())}),addEventListener("pointerdown",b=>{!f.hidden&&!b.target.closest?.(".pv-a11y")&&m(!1)});let g="musewith-preview-tips";try{ve("pv-tips").hidden=localStorage.getItem(g)==="seen"}catch{ve("pv-tips").hidden=!1}ve("pv-tips-ok").addEventListener("click",()=>{ve("pv-tips").hidden=!0;try{localStorage.setItem(g,"seen")}catch{}});let w=b=>b?yn().undo():yn().redo();ve("pv-undo").addEventListener("click",()=>w(!0)),ve("pv-redo").addEventListener("click",()=>w(!1));let y=b=>{if(!(b.ctrlKey||b.metaKey))return!1;let v=b.key.toLowerCase();if(v==="z")w(!b.shiftKey);else if(v==="y")w(!1);else return!1;return!0};addEventListener("keydown",b=>{let v=b.target;v&&(v.closest("input, textarea, [contenteditable]")||v.tagName==="WA-INPUT")||y(b)&&b.preventDefault()}),B0=y,Kd(),H0=()=>{if(r.redraw(),ve("pv-tune").scrollTo({top:0}),document.body.classList.contains("pv-keys")){let b=document.querySelector(".tune-inspect h3");b&&(b.tabIndex=-1,b.focus())}},s.addEventListener("change",()=>{J.spec=s.value,J.scroll=null,r.redraw(),to()}),document.addEventListener("click",b=>{let v=b.target.closest(".pv-tools button, .pv-framebar button");if(v){if(v.dataset.page)J.page=v.dataset.page,J.scroll=null;else if(v.dataset.themePick)J.theme=v.dataset.themePick,J.extra=null;else if(v.dataset.viewer)J.viewer=v.dataset.viewer;else if(v.dataset.width)J.width=v.dataset.width,J.zoom=!1;else return;r.redraw(),to()}}),await to(),r.redraw()}A3().catch(e=>{console.error(e),D0("The builder didn't load. Please refresh the page and try again.")});})();
