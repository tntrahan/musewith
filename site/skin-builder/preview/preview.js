"use strict";(()=>{function oi(t){let e=/^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(t);if(!e)throw new Error(`Not a 6-digit hex color: ${t}`);return{r:parseInt(e[1],16),g:parseInt(e[2],16),b:parseInt(e[3],16)}}function Wo(t){let e=t/255;return e<=.04045?e/12.92:Math.pow((e+.055)/1.055,2.4)}function wr(t){let{r:e,g:o,b:n}=oi(t);return .2126*Wo(e)+.7152*Wo(o)+.0722*Wo(n)}function Rt(t,e){let o=wr(t),n=wr(e),[i,r]=o>=n?[o,n]:[n,o];return(i+.05)/(r+.05)}function qo(t){let{r:e,g:o,b:n}=oi(t),i=Wo(e),r=Wo(o),s=Wo(n),a=(i*.4124+r*.3576+s*.1805)/.95047,l=i*.2126+r*.7152+s*.0722,c=(i*.0193+r*.1192+s*.9505)/1.08883,d=g=>g>.008856?Math.cbrt(g):7.787*g+16/116,u=d(a),p=d(l),m=d(c);return{l:116*p-16,a:500*(u-p),b:200*(p-m)}}function Ns({r:t,g:e,b:o}){let n=i=>Math.round(Math.max(0,Math.min(255,i))).toString(16).padStart(2,"0");return`#${n(t)}${n(e)}${n(o)}`}function Qe(t,e,o){let n=oi(t),i=oi(e);return Ns({r:n.r+(i.r-n.r)*o,g:n.g+(i.g-n.g)*o,b:n.b+(i.b-n.b)*o})}function Go(t,e,o=4.5){let i=e.every(r=>wr(r)<.18)?"#ffffff":"#000000";for(let r=0;r<=100;r++){let s=Qe(t,i,r/100);if(e.every(a=>Rt(s,a)>=o))return s}return i}function uo(t,e,o,n=4.5){for(let i=0;i<=100;i++){let r=Qe(t,o,i/100);if(e.every(s=>Rt(r,s)>=n))return r}return null}function ni(t){let e=(t.l+16)/116,o=e+t.a/500,n=e-t.b/200,i=p=>p**3>.008856?p**3:(p-16/116)/7.787,r=i(o)*.95047,s=i(e),a=i(n)*1.08883,l=[r*3.2406+s*-1.5372+a*-.4986,r*-.9689+s*1.8758+a*.0415,r*.0557+s*-.204+a*1.057],[c,d,u]=l.map(p=>{let m=Math.max(0,Math.min(1,p));return 255*(m<=.0031308?12.92*m:1.055*m**(1/2.4)-.055)});return Ns({r:c,g:d,b:u})}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Hs=class extends Event{constructor(t){super("wa-tab-hide",{bubbles:!0,cancelable:!1,composed:!0}),this.detail=t}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Vs=class extends Event{constructor(t){super("wa-tab-show",{bubbles:!0,cancelable:!1,composed:!0}),this.detail=t}};/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var ii=globalThis,ri=ii.ShadowRoot&&(ii.ShadyCSS===void 0||ii.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,vr=Symbol(),js=new WeakMap,xn=class{constructor(e,o,n){if(this._$cssResult$=!0,n!==vr)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=o}get styleSheet(){let e=this.o,o=this.t;if(ri&&e===void 0){let n=o!==void 0&&o.length===1;n&&(e=js.get(o)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),n&&js.set(o,e))}return e}toString(){return this.cssText}},Us=t=>new xn(typeof t=="string"?t:t+"",void 0,vr),tt=(t,...e)=>{let o=t.length===1?t[0]:e.reduce((n,i,r)=>n+(s=>{if(s._$cssResult$===!0)return s.cssText;if(typeof s=="number")return s;throw Error("Value passed to 'css' function must be a 'css' function result: "+s+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+t[r+1],t[0]);return new xn(o,t,vr)},Ws=(t,e)=>{if(ri)t.adoptedStyleSheets=e.map(o=>o instanceof CSSStyleSheet?o:o.styleSheet);else for(let o of e){let n=document.createElement("style"),i=ii.litNonce;i!==void 0&&n.setAttribute("nonce",i),n.textContent=o.cssText,t.appendChild(n)}},yr=ri?t=>t:t=>t instanceof CSSStyleSheet?(e=>{let o="";for(let n of e.cssRules)o+=n.cssText;return Us(o)})(t):t;/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var{is:qp,defineProperty:Gp,getOwnPropertyDescriptor:Kp,getOwnPropertyNames:Zp,getOwnPropertySymbols:Xp,getPrototypeOf:Yp}=Object,si=globalThis,qs=si.trustedTypes,Jp=qs?qs.emptyScript:"",Qp=si.reactiveElementPolyfillSupport,kn=(t,e)=>t,Cn={toAttribute(t,e){switch(e){case Boolean:t=t?Jp:null;break;case Object:case Array:t=t==null?t:JSON.stringify(t)}return t},fromAttribute(t,e){let o=t;switch(e){case Boolean:o=t!==null;break;case Number:o=t===null?null:Number(t);break;case Object:case Array:try{o=JSON.parse(t)}catch{o=null}}return o}},ai=(t,e)=>!qp(t,e),Gs={attribute:!0,type:String,converter:Cn,reflect:!1,useDefault:!1,hasChanged:ai};Symbol.metadata??=Symbol("metadata"),si.litPropertyMetadata??=new WeakMap;var De=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,o=Gs){if(o.state&&(o.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((o=Object.create(o)).wrapped=!0),this.elementProperties.set(e,o),!o.noAccessor){let n=Symbol(),i=this.getPropertyDescriptor(e,n,o);i!==void 0&&Gp(this.prototype,e,i)}}static getPropertyDescriptor(e,o,n){let{get:i,set:r}=Kp(this.prototype,e)??{get(){return this[o]},set(s){this[o]=s}};return{get:i,set(s){let a=i?.call(this);r?.call(this,s),this.requestUpdate(e,a,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??Gs}static _$Ei(){if(this.hasOwnProperty(kn("elementProperties")))return;let e=Yp(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(kn("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(kn("properties"))){let o=this.properties,n=[...Zp(o),...Xp(o)];for(let i of n)this.createProperty(i,o[i])}let e=this[Symbol.metadata];if(e!==null){let o=litPropertyMetadata.get(e);if(o!==void 0)for(let[n,i]of o)this.elementProperties.set(n,i)}this._$Eh=new Map;for(let[o,n]of this.elementProperties){let i=this._$Eu(o,n);i!==void 0&&this._$Eh.set(i,o)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let o=[];if(Array.isArray(e)){let n=new Set(e.flat(1/0).reverse());for(let i of n)o.unshift(yr(i))}else e!==void 0&&o.push(yr(e));return o}static _$Eu(e,o){let n=o.attribute;return n===!1?void 0:typeof n=="string"?n:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,o=this.constructor.elementProperties;for(let n of o.keys())this.hasOwnProperty(n)&&(e.set(n,this[n]),delete this[n]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Ws(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,o,n){this._$AK(e,n)}_$ET(e,o){let n=this.constructor.elementProperties.get(e),i=this.constructor._$Eu(e,n);if(i!==void 0&&n.reflect===!0){let r=(n.converter?.toAttribute!==void 0?n.converter:Cn).toAttribute(o,n.type);this._$Em=e,r==null?this.removeAttribute(i):this.setAttribute(i,r),this._$Em=null}}_$AK(e,o){let n=this.constructor,i=n._$Eh.get(e);if(i!==void 0&&this._$Em!==i){let r=n.getPropertyOptions(i),s=typeof r.converter=="function"?{fromAttribute:r.converter}:r.converter?.fromAttribute!==void 0?r.converter:Cn;this._$Em=i;let a=s.fromAttribute(o,r.type);this[i]=a??this._$Ej?.get(i)??a,this._$Em=null}}requestUpdate(e,o,n,i=!1,r){if(e!==void 0){let s=this.constructor;if(i===!1&&(r=this[e]),n??=s.getPropertyOptions(e),!((n.hasChanged??ai)(r,o)||n.useDefault&&n.reflect&&r===this._$Ej?.get(e)&&!this.hasAttribute(s._$Eu(e,n))))return;this.C(e,o,n)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,o,{useDefault:n,reflect:i,wrapped:r},s){n&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,s??o??this[e]),r!==!0||s!==void 0)||(this._$AL.has(e)||(this.hasUpdated||n||(o=void 0),this._$AL.set(e,o)),i===!0&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(o){Promise.reject(o)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[i,r]of this._$Ep)this[i]=r;this._$Ep=void 0}let n=this.constructor.elementProperties;if(n.size>0)for(let[i,r]of n){let{wrapped:s}=r,a=this[i];s!==!0||this._$AL.has(i)||a===void 0||this.C(i,void 0,r,a)}}let e=!1,o=this._$AL;try{e=this.shouldUpdate(o),e?(this.willUpdate(o),this._$EO?.forEach(n=>n.hostUpdate?.()),this.update(o)):this._$EM()}catch(n){throw e=!1,this._$EM(),n}e&&this._$AE(o)}willUpdate(e){}_$AE(e){this._$EO?.forEach(o=>o.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(o=>this._$ET(o,this[o])),this._$EM()}updated(e){}firstUpdated(e){}};De.elementStyles=[],De.shadowRootOptions={mode:"open"},De[kn("elementProperties")]=new Map,De[kn("finalized")]=new Map,Qp?.({ReactiveElement:De}),(si.reactiveElementVersions??=[]).push("2.1.2");/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var kr=globalThis,Ks=t=>t,li=kr.trustedTypes,Zs=li?li.createPolicy("lit-html",{createHTML:t=>t}):void 0,Cr="$lit$",Ne=`lit$${Math.random().toFixed(9).slice(2)}$`,Sr="?"+Ne,tu=`<${Sr}>`,fo=document,Ln=()=>fo.createComment(""),En=t=>t===null||typeof t!="object"&&typeof t!="function",Lr=Array.isArray,ea=t=>Lr(t)||typeof t?.[Symbol.iterator]=="function",xr=`[ 	
\f\r]`,Sn=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Xs=/-->/g,Ys=/>/g,ho=RegExp(`>|${xr}(?:([^\\s"'>=/]+)(${xr}*=${xr}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Js=/'/g,Qs=/"/g,oa=/^(?:script|style|textarea|title)$/i,Er=t=>(e,...o)=>({_$litType$:t,strings:e,values:o}),Z=Er(1),na=Er(2),ia=Er(3),Nt=Symbol.for("lit-noChange"),vt=Symbol.for("lit-nothing"),ta=new WeakMap,mo=fo.createTreeWalker(fo,129);function ra(t,e){if(!Lr(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return Zs!==void 0?Zs.createHTML(e):e}var sa=(t,e)=>{let o=t.length-1,n=[],i,r=e===2?"<svg>":e===3?"<math>":"",s=Sn;for(let a=0;a<o;a++){let l=t[a],c,d,u=-1,p=0;for(;p<l.length&&(s.lastIndex=p,d=s.exec(l),d!==null);)p=s.lastIndex,s===Sn?d[1]==="!--"?s=Xs:d[1]!==void 0?s=Ys:d[2]!==void 0?(oa.test(d[2])&&(i=RegExp("</"+d[2],"g")),s=ho):d[3]!==void 0&&(s=ho):s===ho?d[0]===">"?(s=i??Sn,u=-1):d[1]===void 0?u=-2:(u=s.lastIndex-d[2].length,c=d[1],s=d[3]===void 0?ho:d[3]==='"'?Qs:Js):s===Qs||s===Js?s=ho:s===Xs||s===Ys?s=Sn:(s=ho,i=void 0);let m=s===ho&&t[a+1].startsWith("/>")?" ":"";r+=s===Sn?l+tu:u>=0?(n.push(c),l.slice(0,u)+Cr+l.slice(u)+Ne+m):l+Ne+(u===-2?a:m)}return[ra(t,r+(t[o]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),n]},$n=class t{constructor({strings:e,_$litType$:o},n){let i;this.parts=[];let r=0,s=0,a=e.length-1,l=this.parts,[c,d]=sa(e,o);if(this.el=t.createElement(c,n),mo.currentNode=this.el.content,o===2||o===3){let u=this.el.content.firstChild;u.replaceWith(...u.childNodes)}for(;(i=mo.nextNode())!==null&&l.length<a;){if(i.nodeType===1){if(i.hasAttributes())for(let u of i.getAttributeNames())if(u.endsWith(Cr)){let p=d[s++],m=i.getAttribute(u).split(Ne),g=/([.?@])?(.*)/.exec(p);l.push({type:1,index:r,name:g[2],strings:m,ctor:g[1]==="."?di:g[1]==="?"?pi:g[1]==="@"?ui:bo}),i.removeAttribute(u)}else u.startsWith(Ne)&&(l.push({type:6,index:r}),i.removeAttribute(u));if(oa.test(i.tagName)){let u=i.textContent.split(Ne),p=u.length-1;if(p>0){i.textContent=li?li.emptyScript:"";for(let m=0;m<p;m++)i.append(u[m],Ln()),mo.nextNode(),l.push({type:2,index:++r});i.append(u[p],Ln())}}}else if(i.nodeType===8)if(i.data===Sr)l.push({type:2,index:r});else{let u=-1;for(;(u=i.data.indexOf(Ne,u+1))!==-1;)l.push({type:7,index:r}),u+=Ne.length-1}r++}}static createElement(e,o){let n=fo.createElement("template");return n.innerHTML=e,n}};function go(t,e,o=t,n){if(e===Nt)return e;let i=n!==void 0?o._$Co?.[n]:o._$Cl,r=En(e)?void 0:e._$litDirective$;return i?.constructor!==r&&(i?._$AO?.(!1),r===void 0?i=void 0:(i=new r(t),i._$AT(t,o,n)),n!==void 0?(o._$Co??=[])[n]=i:o._$Cl=i),i!==void 0&&(e=go(t,i._$AS(t,e.values),i,n)),e}var ci=class{constructor(e,o){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=o}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:o},parts:n}=this._$AD,i=(e?.creationScope??fo).importNode(o,!0);mo.currentNode=i;let r=mo.nextNode(),s=0,a=0,l=n[0];for(;l!==void 0;){if(s===l.index){let c;l.type===2?c=new Ko(r,r.nextSibling,this,e):l.type===1?c=new l.ctor(r,l.name,l.strings,this,e):l.type===6&&(c=new hi(r,this,e)),this._$AV.push(c),l=n[++a]}s!==l?.index&&(r=mo.nextNode(),s++)}return mo.currentNode=fo,i}p(e){let o=0;for(let n of this._$AV)n!==void 0&&(n.strings!==void 0?(n._$AI(e,n,o),o+=n.strings.length-2):n._$AI(e[o])),o++}},Ko=class t{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,o,n,i){this.type=2,this._$AH=vt,this._$AN=void 0,this._$AA=e,this._$AB=o,this._$AM=n,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,o=this._$AM;return o!==void 0&&e?.nodeType===11&&(e=o.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,o=this){e=go(this,e,o),En(e)?e===vt||e==null||e===""?(this._$AH!==vt&&this._$AR(),this._$AH=vt):e!==this._$AH&&e!==Nt&&this._(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):ea(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==vt&&En(this._$AH)?this._$AA.nextSibling.data=e:this.T(fo.createTextNode(e)),this._$AH=e}$(e){let{values:o,_$litType$:n}=e,i=typeof n=="number"?this._$AC(e):(n.el===void 0&&(n.el=$n.createElement(ra(n.h,n.h[0]),this.options)),n);if(this._$AH?._$AD===i)this._$AH.p(o);else{let r=new ci(i,this),s=r.u(this.options);r.p(o),this.T(s),this._$AH=r}}_$AC(e){let o=ta.get(e.strings);return o===void 0&&ta.set(e.strings,o=new $n(e)),o}k(e){Lr(this._$AH)||(this._$AH=[],this._$AR());let o=this._$AH,n,i=0;for(let r of e)i===o.length?o.push(n=new t(this.O(Ln()),this.O(Ln()),this,this.options)):n=o[i],n._$AI(r),i++;i<o.length&&(this._$AR(n&&n._$AB.nextSibling,i),o.length=i)}_$AR(e=this._$AA.nextSibling,o){for(this._$AP?.(!1,!0,o);e!==this._$AB;){let n=Ks(e).nextSibling;Ks(e).remove(),e=n}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},bo=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,o,n,i,r){this.type=1,this._$AH=vt,this._$AN=void 0,this.element=e,this.name=o,this._$AM=i,this.options=r,n.length>2||n[0]!==""||n[1]!==""?(this._$AH=Array(n.length-1).fill(new String),this.strings=n):this._$AH=vt}_$AI(e,o=this,n,i){let r=this.strings,s=!1;if(r===void 0)e=go(this,e,o,0),s=!En(e)||e!==this._$AH&&e!==Nt,s&&(this._$AH=e);else{let a=e,l,c;for(e=r[0],l=0;l<r.length-1;l++)c=go(this,a[n+l],o,l),c===Nt&&(c=this._$AH[l]),s||=!En(c)||c!==this._$AH[l],c===vt?e=vt:e!==vt&&(e+=(c??"")+r[l+1]),this._$AH[l]=c}s&&!i&&this.j(e)}j(e){e===vt?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}},di=class extends bo{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===vt?void 0:e}},pi=class extends bo{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==vt)}},ui=class extends bo{constructor(e,o,n,i,r){super(e,o,n,i,r),this.type=5}_$AI(e,o=this){if((e=go(this,e,o,0)??vt)===Nt)return;let n=this._$AH,i=e===vt&&n!==vt||e.capture!==n.capture||e.once!==n.once||e.passive!==n.passive,r=e!==vt&&(n===vt||i);i&&this.element.removeEventListener(this.name,this,n),r&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},hi=class{constructor(e,o,n){this.element=e,this.type=6,this._$AN=void 0,this._$AM=o,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(e){go(this,e)}},aa={M:Cr,P:Ne,A:Sr,C:1,L:sa,R:ci,D:ea,V:go,I:Ko,H:bo,N:pi,U:ui,B:di,F:hi},eu=kr.litHtmlPolyfillSupport;eu?.($n,Ko),(kr.litHtmlVersions??=[]).push("3.3.3");var la=(t,e,o)=>{let n=o?.renderBefore??e,i=n._$litPart$;if(i===void 0){let r=o?.renderBefore??null;n._$litPart$=i=new Ko(e.insertBefore(Ln(),r),r,void 0,o??{})}return i._$AI(t),i};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var $r=globalThis,to=class extends De{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let o=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=la(o,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return Nt}};to._$litElement$=!0,to.finalized=!0,$r.litElementHydrateSupport?.({LitElement:to});var ou=$r.litElementPolyfillSupport;ou?.({LitElement:to});($r.litElementVersions??=[]).push("4.2.2");/**
 * @license
 * Copyright 2022 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ca=tt`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function nu(t,e){return{top:Math.round(t.getBoundingClientRect().top-e.getBoundingClientRect().top),left:Math.round(t.getBoundingClientRect().left-e.getBoundingClientRect().left)}}function wo(t,e,o="vertical",n="smooth"){let i=nu(t,e),r=i.top+e.scrollTop,s=i.left+e.scrollLeft,a=e.scrollLeft,l=e.scrollLeft+e.offsetWidth,c=e.scrollTop,d=e.scrollTop+e.offsetHeight;(o==="horizontal"||o==="both")&&(s<a?e.scrollTo({left:s,behavior:n}):s+t.clientWidth>l&&e.scrollTo({left:s-e.offsetWidth+t.clientWidth,behavior:n})),(o==="vertical"||o==="both")&&(r<c?e.scrollTo({top:r,behavior:n}):r+t.clientHeight>d&&e.scrollTo({top:r-e.offsetHeight+t.clientHeight,behavior:n}))}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function et(t,e){let o={waitUntilFirstUpdate:!1,...e};return(n,i)=>{let{update:r}=n,s=Array.isArray(t)?t:[t];n.update=function(a){s.forEach(l=>{let c=l;if(a.has(c)){let d=a.get(c),u=this[c];d!==u&&(!o.waitUntilFirstUpdate||this.hasUpdated)&&this[i](d,u)}}),r.call(this,a)}}}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var iu=Object.defineProperty,ru=Object.getOwnPropertyDescriptor,da=t=>{throw TypeError(t)},h=(t,e,o,n)=>{for(var i=n>1?void 0:n?ru(e,o):e,r=t.length-1,s;r>=0;r--)(s=t[r])&&(i=(n?s(e,o,i):s(i))||i);return n&&i&&iu(e,o,i),i},pa=(t,e,o)=>e.has(t)||da("Cannot "+o),ua=(t,e,o)=>(pa(t,e,"read from private field"),o?o.call(t):e.get(t)),ha=(t,e,o)=>e.has(t)?da("Cannot add the same private member more than once"):e instanceof WeakSet?e.add(t):e.set(t,o),ma=(t,e,o,n)=>(pa(t,e,"write to private field"),n?n.call(t,o):e.set(t,o),o);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var mt=t=>(e,o)=>{o!==void 0?o.addInitializer(()=>{customElements.define(t,e)}):customElements.define(t,e)};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var su={attribute:!0,type:String,converter:Cn,reflect:!1,hasChanged:ai},au=(t=su,e,o)=>{let{kind:n,metadata:i}=o,r=globalThis.litPropertyMetadata.get(i);if(r===void 0&&globalThis.litPropertyMetadata.set(i,r=new Map),n==="setter"&&((t=Object.create(t)).wrapped=!0),r.set(o.name,t),n==="accessor"){let{name:s}=o;return{set(a){let l=e.get.call(this);e.set.call(this,a),this.requestUpdate(s,l,t,!0,a)},init(a){return a!==void 0&&this.C(s,void 0,t,a),a}}}if(n==="setter"){let{name:s}=o;return function(a){let l=this[s];e.call(this,a),this.requestUpdate(s,l,t,!0,a)}}throw Error("Unsupported decorator location: "+n)};function x(t){return(e,o)=>typeof o=="object"?au(t,e,o):((n,i,r)=>{let s=i.hasOwnProperty(r);return i.constructor.createProperty(r,n),s?Object.getOwnPropertyDescriptor(i,r):void 0})(t,e,o)}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function $t(t){return x({...t,state:!0,attribute:!1})}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 *//**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var vo=(t,e,o)=>(o.configurable=!0,o.enumerable=!0,Reflect.decorate&&typeof e!="object"&&Object.defineProperty(t,e,o),o);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function Q(t,e){return(o,n,i)=>{let r=s=>s.renderRoot?.querySelector(t)??null;if(e){let{get:s,set:a}=typeof n=="object"?o:i??(()=>{let l=Symbol();return{get(){return this[l]},set(c){this[l]=c}}})();return vo(o,n,{get(){let l=s.call(this);return l===void 0&&(l=r(this),(l!==null||this.hasUpdated)&&a.call(this,l)),l}})}return vo(o,n,{get(){return r(this)}})}}/**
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
 *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var lu=tt`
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
`,cu=/;\s+$/;function du(t){return t.replace(/[A-Z]/g,e=>`-${e.toLowerCase()}`)}function fa(t){let{property:e,value:o,element:n}=t;if(o){let i=n.getAttribute("style")||"";i&&(i.match(cu)||(i+=";"),i+=" ");let r=`${e}: ${o}`;return i.includes(r)?void 0:`${i}${r};`}return null}var mi,yt=class extends to{constructor(){super(),ha(this,mi,!1),this.initialReflectedProperties=new Map,this.didSSR=!!this.shadowRoot,this.customStates={set:(e,o)=>{if(this.internals?.states)try{o?this.internals.states.add(e):this.internals.states.delete(e)}catch(n){if(String(n).includes("must start with '--'"))console.error("Your browser implements an outdated version of CustomStateSet. Consider using a polyfill");else throw n}},has:e=>{if(!this.internals?.states)return!1;try{return this.internals.states.has(e)}catch{return!1}}};try{this.internals=this.attachInternals()}catch{console.error("Element internals are not supported in your browser. Consider using a polyfill")}this.customStates.set("wa-defined",!0);let t=this.constructor;for(let[e,o]of t.elementProperties)o.default==="inherit"&&o.initial!==void 0&&typeof e=="string"&&this.customStates.set(`initial-${e}-${o.initial}`,!0)}static get styles(){let t=Array.isArray(this.css)?this.css:this.css?[this.css]:[];return[lu,...t]}connectedCallback(){super.connectedCallback(),this.didSSR||this.shadowRoot?.prepend(document.createComment(` Web Awesome: https://webawesome.com/docs/components/${this.localName.replace("wa-","")} `)),this.didSSR&&this.updateComplete.then(()=>{this.shadowRoot?.prepend(document.createComment(` Web Awesome: https://webawesome.com/docs/components/${this.localName.replace("wa-","")} `))})}attributeChangedCallback(t,e,o){ua(this,mi)||(this.constructor.elementProperties.forEach((n,i)=>{n.reflect&&this[i]!=null&&this.initialReflectedProperties.set(i,this[i])}),ma(this,mi,!0)),super.attributeChangedCallback(t,e,o)}willUpdate(t){super.willUpdate(t),this.initialReflectedProperties.forEach((e,o)=>{t.has(o)&&this[o]==null&&(this[o]=e)})}firstUpdated(t){super.firstUpdated(t),this.didSSR&&this.shadowRoot?.querySelectorAll("slot").forEach(e=>{e.dispatchEvent(new Event("slotchange",{bubbles:!0,composed:!1,cancelable:!1}))})}update(t){try{super.update(t)}catch(e){if(this.didSSR&&!this.hasUpdated){let o=new Event("lit-hydration-error",{bubbles:!0,composed:!0,cancelable:!1});o.error=e,this.dispatchEvent(o)}throw e}}setStyle(t,e){if(!this.style){let o=fa({property:du(t),value:e,element:this});o&&this.setAttribute("style",o);return}this.style[t]=e}setStyleProperty(t,e){if(!this.style){let o=fa({property:t,value:e,element:this});o&&this.setAttribute("style",o);return}this.style.setProperty(t,e)}relayNativeEvent(t,e){t.stopImmediatePropagation(),this.dispatchEvent(new t.constructor(t.type,{...t,...e}))}};mi=new WeakMap;h([x()],yt.prototype,"dir",2);h([x()],yt.prototype,"lang",2);h([x({type:Boolean,reflect:!0,attribute:"did-ssr"})],yt.prototype,"didSSR",2);var Ar=new Set,Zo=new Map,He,Mr="ltr",Tr="en",ga=typeof MutationObserver<"u"&&typeof document<"u"&&typeof document.documentElement<"u";if(ga){let t=new MutationObserver(ba);Mr=document.documentElement.dir||"ltr",Tr=document.documentElement.lang||navigator.language,t.observe(document.documentElement,{attributes:!0,attributeFilter:["dir","lang"]})}function An(...t){t.map(e=>{let o=e.$code.toLowerCase();Zo.has(o)?Zo.set(o,Object.assign(Object.assign({},Zo.get(o)),e)):Zo.set(o,e),He||(He=e)}),ba()}function ba(){ga&&(Mr=document.documentElement.dir||"ltr",Tr=document.documentElement.lang||navigator.language),[...Ar.keys()].map(t=>{typeof t.requestUpdate=="function"&&t.requestUpdate()})}var fi=class{constructor(e){this.host=e,this.host.addController(this)}hostConnected(){Ar.add(this.host)}hostDisconnected(){Ar.delete(this.host)}dir(){return`${this.host.dir||Mr}`.toLowerCase()}lang(){let e=`${this.host.lang||Tr}`.toLowerCase().replace(/_/g,"-");try{return new Intl.Locale(e),e}catch{return He?He.$code.toLowerCase():"en"}}getTranslationData(e){var o,n;let i;try{i=new Intl.Locale(e.replace(/_/g,"-"))}catch{return{locale:void 0,language:"",region:"",primary:void 0,secondary:void 0}}let r=i.language.toLowerCase(),s=(n=(o=i.region)===null||o===void 0?void 0:o.toLowerCase())!==null&&n!==void 0?n:"",a=Zo.get(`${r}-${s}`),l=Zo.get(r);return{locale:i,language:r,region:s,primary:a,secondary:l}}exists(e,o){var n;let{primary:i,secondary:r}=this.getTranslationData((n=o.lang)!==null&&n!==void 0?n:this.lang());return o=Object.assign({includeFallback:!1},o),!!(i&&i[e]||r&&r[e]||o.includeFallback&&He&&He[e])}term(e,...o){let{primary:n,secondary:i}=this.getTranslationData(this.lang()),r;if(n&&n[e])r=n[e];else if(i&&i[e])r=i[e];else if(He&&He[e])r=He[e];else return console.error(`No translation found for: ${String(e)}`),String(e);return typeof r=="function"?r(...o):r}date(e,o){return e=new Date(e),new Intl.DateTimeFormat(this.lang(),o).format(e)}number(e,o){return e=Number(e),isNaN(e)?"":new Intl.NumberFormat(this.lang(),o).format(e)}relativeTime(e,o,n){return new Intl.RelativeTimeFormat(this.lang(),n).format(e,o)}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var wa={$code:"en",$name:"English",$dir:"ltr",alignCenter:"Align center",alignEnd:"Align end",alignJustify:"Justify",alignment:"Alignment",alignStart:"Align start",allTagsRemoved:"All tags removed",alternativeText:"Alternative text",am:"AM",apply:"Apply",autosizeColumn:"Autosize column",blockquote:"Blockquote",bold:"Bold",bulletList:"Bulleted list",caption:"Caption",captions:"Captions",carousel:"Carousel",cell:"Cell",chooseDate:"Choose date",chooseDecade:"Choose decade",chooseMonth:"Choose month",chooseTime:"Choose time",chooseYear:"Choose year",clearEntry:"Clear entry",clearFilter:"Clear filter",clearFormatting:"Clear formatting",clearSort:"Clear sort",close:"Close",closeCalendar:"Close calendar",closeTimeInput:"Close time picker",code:"Code",codeBlock:"Code block",collapseRow:"Collapse row",colorBlue:"Blue",colorGray:"Gray",colorGreen:"Green",colorOrange:"Orange",colorPink:"Pink",colorPurple:"Purple",colorRed:"Red",colorYellow:"Yellow",column:"Column",columnMenu:"Column options",columnMovedToPosition:(t,e,o)=>`${t} moved to position ${e} of ${o}`,columns:"Columns",compactPageXOfY:(t,e)=>`${t} of ${e}`,completed:"Completed",copied:"Copied",copy:"Copy",createOption:t=>`Create "${t}"`,currentlyPlaying:"currently playing",currentValue:"Current value",date:"Date",datePickerKeyboardHelp:"Use arrow keys to change values; press Alt+Down Arrow to open the calendar.",day:"Day",dayPeriod:"AM/PM",decrement:"Decrement",deleteColumn:"Delete column",deleteRow:"Delete row",deleteTable:"Delete table",deselectAllRows:"Deselect all rows",disabled:"Disabled",dropFileHere:"Drop file here or click to browse",dropFilesHere:"Drop files here or click to browse",editEmbed:"Edit embed",editImage:"Edit image",editLink:"Edit link",embed:"Embed",embedPlaceholder:"Paste a URL or embed code",embedRemoved:"Embed removed",embedUrl:"Embed URL",empty:"Empty",endDate:"End date",enterAtLeastNumCharacters:t=>`Enter at least ${t} characters`,enterFullscreen:"Enter fullscreen",enterUpToNumCharacters:t=>`Enter up to ${t} characters`,error:"Error",exitFullscreen:"Exit fullscreen",expandRow:"Expand row",filterByColumn:t=>`Filter by ${t}`,filterFrom:"From",filterMax:"Max",filterMin:"Min",filterTo:"To",firstPage:"First page",formatMenu:"More formatting",formatting:"Formatting",goToSlide:(t,e)=>`Go to slide ${t} of ${e}`,heading:"Heading",headingLevel:t=>`Heading ${t}`,hideColumn:"Hide column",hidePassword:"Hide password",highlight:"Highlight",highlightColor:"Highlight color",horizontalRule:"Horizontal rule",hour:"Hour",image:"Image",imageRemoved:"Image removed",imageUrl:"Image URL",incompleteDate:"Enter a valid date.",increment:"Increment",indent:"Indent",inlineWithText:"In line with text",insertColumnAfter:"Insert column after",insertColumnBefore:"Insert column before",insertEmbed:"Insert embed",insertImage:"Insert image",insertLink:"Insert link",insertRowAbove:"Insert row above",insertRowBelow:"Insert row below",insertTable:"Insert table",insertTableOfSize:(t,e)=>`Insert ${t} by ${e} table`,italic:"Italic",jumpBackwardX:t=>`Jump back ${t} pages`,jumpForwardX:t=>`Jump forward ${t} pages`,keyAlt:"Alt",keyCtrl:"Ctrl",keyShift:"Shift",lastPage:"Last page",lightbox:"Lightbox",link:"Link",linkRemoved:"Link removed",linkUrl:"Link URL",lists:"Lists",loading:"Loading",locked:"Locked",mediaLoadError:"Unable to load media",mergeCells:"Merge cells",minute:"Minute",month:"Month",moreOptions:"More Options",moveColumnAfter:"Move column after",moveColumnBefore:"Move column before",moveRowDown:"Move row down",moveRowUp:"Move row up",mute:"Mute",nextDecade:"Next decade",nextMonth:"Next month",nextPage:"Next page",nextSlide:"Next slide",nextVideo:"Next Video",nextYear:"Next year",noColor:"No color",noData:"No data",noOptions:"No options",noResults:"No matching results",noSuggestions:"No suggestions",notCompleted:"Not completed",now:"Now",numCharacters:t=>t===1?"1 character":`${t} characters`,numCharactersRemaining:t=>t===1?"1 character remaining":`${t} characters remaining`,numOptionsAvailable:t=>t===0?"No options available":t===1?"1 option available":`${t} options available`,numOptionsSelected:t=>t===0?"No options selected":t===1?"1 option selected":`${t} options selected`,numRowsCopied:t=>t===1?"1 row copied":`${t} rows copied`,numRowsSelected:t=>t===1?"1 row selected":`${t} rows selected`,openInNewTab:"Open in new tab",openLink:"Open link",optionPosition:(t,e,o)=>`${t}, ${e} of ${o}`,optionsLoadError:"Options could not be loaded",orderedList:"Numbered list",outdent:"Outdent",pageXOfY:(t,e)=>`Page ${t} of ${e}`,pagination:"Pagination",paragraph:"Paragraph",pasteAsPlainText:"Paste as plain text",pause:"Pause",pauseAnimation:"Pause animation",pictureInPicture:"Picture in picture",pinLeft:"Pin left",pinRight:"Pin right",play:"Play",playAnimation:"Play animation",playbackSpeed:"Playback speed",playlist:"Playlist",pm:"PM",previousDecade:"Previous decade",previousMonth:"Previous month",previousPage:"Previous page",previousSlide:"Previous slide",previousVideo:"Previous video",previousYear:"Previous year",progress:"Progress",rangeTooLong:t=>t===1?"Select a range no longer than 1 day":`Select a range no longer than ${t} days`,rangeTooShort:t=>t===1?"Select a range at least 1 day long":`Select a range at least ${t} days long`,readonly:"Read-only",redo:"Redo",remove:"Remove",removeLink:"Remove link",resetColumns:"Reset columns",resize:"Resize",resizeColumn:"Resize column",row:"Row",rowsAndColumns:(t,e)=>`${t} rows, ${e} columns`,rowsPerPage:"Rows per page",scrollableRegion:"Scrollable region",scrollToEnd:"Scroll to end",scrollToStart:"Scroll to start",search:"Search",second:"Second",seek:"Seek",seekProgress:(t,e)=>`${t} of ${e}`,selectAColorFromTheScreen:"Select a color from the screen",selectAllRows:"Select all rows",selectCell:"Select cell",selected:"Selected",selectedDateLabel:t=>`Selected: ${t}`,selectedRangeLabel:t=>`Selected range: ${t}`,selectGroup:"Select group",selectionCleared:"Selection cleared",selectRow:"Select row",selectTable:"Select table",showingNofMRows:(t,e)=>`Showing ${t} of ${e} rows`,showingXtoYofZ:(t,e,o)=>`${t}\u2013${e} of ${o}`,showPassword:"Show password",slideNum:t=>`Slide ${t}`,sortAscending:"Sort ascending",sortColumn:"Sort column",sortDescending:"Sort descending",splitCell:"Split cell",startDate:"Start date",steps:"Steps",stepXOfY:(t,e)=>`Step ${t} of ${e}`,strikethrough:"Strikethrough",subscript:"Subscript",suggestions:"Suggestions",suggestionsAvailable:t=>t===1?"1 suggestion available":`${t} suggestions available`,suggestionsLoadError:"Suggestions could not be loaded",superscript:"Superscript",tableInserted:"Table inserted",tableOptions:"Table options",tableSize:"Table size",tagAdded:t=>`${t} added`,tagAlreadyAdded:t=>`${t} is already added`,tagInputKeyboardHelp:"Press Backspace or Delete to remove this tag.",tagRemoved:t=>`${t} removed`,textColor:"Text color",textStyle:"Text style",time:"Time",timeInputKeyboardHelp:"Use arrow keys to change values; press Alt+Down Arrow to open the time picker.",title:"Title",today:"Today",toggleColorFormat:"Toggle color format",toggleHeaderColumn:"Header column",toggleHeaderRow:"Header row",tooFewTags:t=>t===1?"Add at least 1 tag":`Add at least ${t} tags`,tooManyTags:t=>t===1?"Add no more than 1 tag":`Add no more than ${t} tags`,underline:"Underline",undo:"Undo",unmute:"Unmute",unpin:"Unpin",unpinColumn:"Unpin column",url:"URL",videoPlayer:"Video player",volume:"Volume",wrapTextEnd:"Image at end, text wraps",wrapTextStart:"Image at start, text wraps",year:"Year",zoomIn:"Zoom in",zoomOut:"Zoom out"};An(wa);var va=wa;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var _t=class extends fi{lang(){return this.host.didSSR&&!this.host.hasUpdated?this.host.lang||"en":super.lang()}};An(va);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var ae={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},eo=t=>(...e)=>({_$litDirective$:t,values:e}),Me=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,o,n){this._$Ct=e,this._$AM=o,this._$Ci=n}_$AS(e,o){return this.update(e,o)}update(e,o){return this.render(...o)}};/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var xt=eo(class extends Me{constructor(t){if(super(t),t.type!==ae.ATTRIBUTE||t.name!=="class"||t.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(t){return" "+Object.keys(t).filter(e=>t[e]).join(" ")+" "}update(t,[e]){if(this.st===void 0){this.st=new Set,t.strings!==void 0&&(this.nt=new Set(t.strings.join(" ").split(/\s/).filter(n=>n!=="")));for(let n in e)e[n]&&!this.nt?.has(n)&&this.st.add(n);return this.render(e)}let o=t.element.classList;for(let n of this.st)n in e||(o.remove(n),this.st.delete(n));for(let n in e){let i=!!e[n];i===this.st.has(n)||this.nt?.has(n)||(i?(o.add(n),this.st.add(n)):(o.remove(n),this.st.delete(n)))}return Nt}});/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Qt=class extends yt{constructor(){super(...arguments),this.tabs=[],this.focusableTabs=[],this.panels=[],this.localize=new _t(this),this.hasScrollControls=!1,this.active="",this.placement="top",this.activation="auto",this.withoutScrollControls=!1}connectedCallback(){super.connectedCallback(),!!1&&(this.resizeObserver=new ResizeObserver(()=>{this.updateScrollControls()}),this.mutationObserver=new MutationObserver(t=>{t.some(o=>!["aria-labelledby","aria-controls"].includes(o.attributeName))&&setTimeout(()=>this.setAriaLabels());let e=t.filter(o=>o.target.closest("wa-tab-group")===this);if(e.some(o=>o.attributeName==="disabled"))this.syncTabsAndPanels();else if(e.some(o=>o.attributeName==="active")){let n=e.filter(i=>i.attributeName==="active"&&i.target.tagName.toLowerCase()==="wa-tab").map(i=>i.target).find(i=>i.active);n&&n.closest("wa-tab-group")===this&&this.setActiveTab(n)}}),this.updateComplete.then(()=>{this.syncTabsAndPanels(),this.mutationObserver.observe(this,{attributes:!0,childList:!0,subtree:!0}),this.resizeObserver.observe(this.nav);let t=this.getActiveTab()??this.tabs[0];this.active&&(t=this.tabs.find(o=>o.panel===this.active)??t),t&&this.setActiveTab(t,{emitEvents:!1,scroll:!1}),new IntersectionObserver((o,n)=>{o[0].intersectionRatio>0&&(this.activeTab&&["top","bottom"].includes(this.placement)&&wo(this.activeTab,this.nav,"horizontal","auto"),n.unobserve(o[0].target))}).observe(this.tabGroup)}))}disconnectedCallback(){super.disconnectedCallback(),this.mutationObserver?.disconnect(),this.nav&&this.resizeObserver?.unobserve(this.nav)}getAllTabs(){return[...this.shadowRoot.querySelector('slot[name="nav"]').assignedElements()].filter(e=>e.tagName.toLowerCase()==="wa-tab")}getAllPanels(){return[...this.defaultSlot.assignedElements()].filter(t=>t.tagName.toLowerCase()==="wa-tab-panel")}getActiveTab(){return this.tabs.find(t=>t.active)}handleClick(t){let o=t.target.closest("wa-tab");o?.closest("wa-tab-group")===this&&o!==null&&this.setActiveTab(o,{scrollBehavior:"smooth"})}handleKeyDown(t){let o=t.target.closest("wa-tab");if(o?.closest("wa-tab-group")===this){if(["Enter"," "].includes(t.key)){o!==null&&(this.setActiveTab(o,{scrollBehavior:"smooth"}),t.preventDefault());return}if(["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Home","End"].includes(t.key)){let i=this.tabs.find(a=>a.matches(":focus")),r=this.localize.dir()==="rtl",s=null;if(i?.tagName.toLowerCase()==="wa-tab"){if(t.key==="Home")s=this.focusableTabs[0];else if(t.key==="End")s=this.focusableTabs[this.focusableTabs.length-1];else if(["top","bottom"].includes(this.placement)&&t.key===(r?"ArrowRight":"ArrowLeft")||["start","end"].includes(this.placement)&&t.key==="ArrowUp"){let a=this.tabs.findIndex(l=>l===i);s=this.findNextFocusableTab(a,"backward")}else if(["top","bottom"].includes(this.placement)&&t.key===(r?"ArrowLeft":"ArrowRight")||["start","end"].includes(this.placement)&&t.key==="ArrowDown"){let a=this.tabs.findIndex(l=>l===i);s=this.findNextFocusableTab(a,"forward")}if(!s)return;s.tabIndex=0,s.focus({preventScroll:!0}),this.activation==="auto"?this.setActiveTab(s,{scrollBehavior:"smooth"}):this.tabs.forEach(a=>{a.tabIndex=a===s?0:-1}),["top","bottom"].includes(this.placement)&&wo(s,this.nav,"horizontal"),t.preventDefault()}}}}findNextFocusableTab(t,e){let o=null,n=e==="forward"?1:-1,i=t+n;for(;t<this.tabs.length;){if(o=this.tabs[i]||null,o===null){e==="forward"?o=this.focusableTabs[0]:o=this.focusableTabs[this.focusableTabs.length-1];break}if(!o.disabled)break;i+=n}return o}handleScrollToStart(){this.nav.scroll({left:this.localize.dir()==="rtl"?this.nav.scrollLeft+this.nav.clientWidth:this.nav.scrollLeft-this.nav.clientWidth,behavior:"smooth"})}handleScrollToEnd(){this.nav.scroll({left:this.localize.dir()==="rtl"?this.nav.scrollLeft-this.nav.clientWidth:this.nav.scrollLeft+this.nav.clientWidth,behavior:"smooth"})}setActiveTab(t,e){if(e={emitEvents:!0,scrollBehavior:"auto",scroll:!0,...e},t.closest("wa-tab-group")===this&&t!==this.activeTab&&!t.disabled){let o=this.activeTab;this.active=t.panel,this.activeTab=t,this.tabs.forEach(n=>{n.active=n===this.activeTab,n.tabIndex=n===this.activeTab?0:-1}),this.panels.forEach(n=>n.active=n.name===this.activeTab?.panel),["top","bottom"].includes(this.placement)&&!e.scroll&&wo(this.activeTab,this.nav,"horizontal",e.scrollBehavior),e.emitEvents&&(o&&this.dispatchEvent(new Hs({name:o.panel})),this.dispatchEvent(new Vs({name:this.activeTab.panel})))}}setAriaLabels(){this.tabs.forEach(t=>{let e=this.panels.find(o=>o.name===t.panel);e&&(t.setAttribute("aria-controls",e.getAttribute("id")),e.setAttribute("aria-labelledby",t.getAttribute("id")))})}syncTabsAndPanels(){this.tabs=this.getAllTabs(),this.focusableTabs=this.tabs.filter(t=>!t.disabled),this.panels=this.getAllPanels(),this.setAriaLabels(),this.updateComplete.then(()=>this.updateScrollControls())}updateActiveTab(){let t=this.tabs.find(e=>e.panel===this.active);t&&this.setActiveTab(t,{scrollBehavior:"smooth"})}updateScrollControls(){this.withoutScrollControls?this.hasScrollControls=!1:this.hasScrollControls=["top","bottom"].includes(this.placement)&&this.nav.scrollWidth>this.nav.clientWidth+1}render(){let t=this.hasUpdated?this.localize.dir()==="rtl":this.dir==="rtl";return Z`
      <div
        part="base tab-group"
        class=${xt({"tab-group":!0,"tab-group-top":this.placement==="top","tab-group-bottom":this.placement==="bottom","tab-group-start":this.placement==="start","tab-group-end":this.placement==="end","tab-group-has-scroll-controls":this.hasScrollControls})}
        @click=${this.handleClick}
        @keydown=${this.handleKeyDown}
      >
        <div class="nav-container" part="nav">
          ${this.hasScrollControls?Z`
                <wa-button
                  part="scroll-button scroll-button-start"
                  exportparts="base:scroll-button__base, button:scroll-button__button"
                  class="scroll-button scroll-button-start"
                  appearance="plain"
                  @click=${this.handleScrollToStart}
                >
                  <wa-icon
                    name=${t?"chevron-right":"chevron-left"}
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

          ${this.hasScrollControls?Z`
                <wa-button
                  part="scroll-button scroll-button-end"
                  class="scroll-button scroll-button-end"
                  exportparts="base:scroll-button__base, button:scroll-button__button"
                  appearance="plain"
                  @click=${this.handleScrollToEnd}
                >
                  <wa-icon
                    name=${t?"chevron-left":"chevron-right"}
                    library="system"
                    variant="solid"
                    label=${this.localize.term("scrollToEnd")}
                  ></wa-icon>
                </wa-button>
              `:""}
        </div>

        <div part="body" class="body"><slot @slotchange=${this.syncTabsAndPanels}></slot></div>
      </div>
    `}};Qt.css=ca;h([Q(".tab-group")],Qt.prototype,"tabGroup",2);h([Q(".body slot")],Qt.prototype,"defaultSlot",2);h([Q(".nav")],Qt.prototype,"nav",2);h([$t()],Qt.prototype,"hasScrollControls",2);h([x({reflect:!0})],Qt.prototype,"active",2);h([x()],Qt.prototype,"placement",2);h([x()],Qt.prototype,"activation",2);h([x({attribute:"without-scroll-controls",type:Boolean})],Qt.prototype,"withoutScrollControls",2);h([et("active")],Qt.prototype,"updateActiveTab",1);h([et("withoutScrollControls",{waitUntilFirstUpdate:!0})],Qt.prototype,"updateScrollControls",1);Qt=h([mt("wa-tab-group")],Qt);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ya=tt`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var pu=0,oo=class extends yt{constructor(){super(...arguments),this.attrId=++pu,this.componentId=`wa-tab-panel-${this.attrId}`,this.name="",this.active=!1,this.role="tabpanel"}connectedCallback(){super.connectedCallback(),this.id=(this.id||"").length>0?this.id:this.componentId}handleActiveChange(){this.setAttribute("aria-hidden",this.active?"false":"true")}render(){return Z`
      <div
        part="base tab-panel"
        class=${xt({"tab-panel":!0,"tab-panel-active":this.active})}
      >
        <slot></slot>
      </div>
    `}};oo.css=ya;h([x({reflect:!0})],oo.prototype,"name",2);h([x({type:Boolean,reflect:!0})],oo.prototype,"active",2);h([x({reflect:!0})],oo.prototype,"role",2);h([et("active")],oo.prototype,"handleActiveChange",1);oo=h([mt("wa-tab-panel")],oo);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var xa=tt`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var uu=0,le=class extends yt{constructor(){super(...arguments),this.attrId=++uu,this.componentId=`wa-tab-${this.attrId}`,this.panel="",this.active=!1,this.disabled=!1,this.tabIndex=0,this.slot="nav",this.role="tab"}handleActiveChange(){this.setAttribute("aria-selected",this.active?"true":"false")}handleDisabledChange(){this.setAttribute("aria-disabled",this.disabled?"true":"false"),this.disabled&&!this.active?this.tabIndex=-1:this.tabIndex=0}render(){return this.id=this.id?.length>0?this.id:this.componentId,Z`
      <div
        part="base tab"
        class=${xt({tab:!0,"tab-active":this.active})}
      >
        <slot></slot>
      </div>
    `}};le.css=xa;h([Q(".tab")],le.prototype,"tab",2);h([x({reflect:!0})],le.prototype,"panel",2);h([x({type:Boolean,reflect:!0})],le.prototype,"active",2);h([x({type:Boolean,reflect:!0})],le.prototype,"disabled",2);h([x({type:Number,reflect:!0})],le.prototype,"tabIndex",2);h([x({reflect:!0})],le.prototype,"slot",2);h([x({reflect:!0})],le.prototype,"role",2);h([et("active")],le.prototype,"handleActiveChange",1);h([et("disabled")],le.prototype,"handleDisabledChange",1);le=h([mt("wa-tab")],le);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var gi=()=>({checkValidity(t){let e=t.input,o={message:"",isValid:!0,invalidKeys:[]};if(!e)return o;let n=!0;if("checkValidity"in e&&(n=e.checkValidity()),n)return o;if(o.isValid=!1,"validationMessage"in e&&(o.message=e.validationMessage),!("validity"in e))return o.invalidKeys.push("customError"),o;for(let i in e.validity){if(i==="valid")continue;let r=i;e.validity[r]&&o.invalidKeys.push(r)}return o}});/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var bi=class extends Event{constructor(){super("wa-invalid",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var hu=()=>({observedAttributes:["custom-error"],checkValidity(t){let e={message:"",isValid:!0,invalidKeys:[]};return t.customError&&(e.message=t.customError,e.isValid=!1,e.invalidKeys=["customError"]),e}}),Pt=class extends yt{constructor(){super(),this.name=null,this.disabled=!1,this.required=!1,this.assumeInteractionOn=["input"],this.validators=[],this.valueHasChanged=!1,this.hasInteracted=!1,this.customError=null,this.emittedEvents=[],this.emitInvalid=t=>{t.target===this&&(this.hasInteracted=!0,this.dispatchEvent(new bi))},this.handleInteraction=t=>{let e=this.emittedEvents;e.includes(t.type)||e.push(t.type),e.length===this.assumeInteractionOn?.length&&(this.hasInteracted=!0)},"addEventListener"in this&&this.addEventListener("invalid",this.emitInvalid)}static get validators(){return[hu()]}static get observedAttributes(){let t=new Set(super.observedAttributes||[]);for(let e of this.validators)if(e.observedAttributes)for(let o of e.observedAttributes)t.add(o);return[...t]}connectedCallback(){super.connectedCallback(),this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>{this.updateValidity()}):this.updateValidity(),this.assumeInteractionOn.forEach(t=>{this.addEventListener?.(t,this.handleInteraction)})}firstUpdated(...t){super.firstUpdated(...t),this.updateValidity()}willUpdate(t){if(!!1&&t.has("customError")&&(this.customError||(this.customError=null),this.setCustomValidity(this.customError||"")),t.has("value")||t.has("disabled")||t.has("defaultValue")){let e=this.value;this.updateFormValue(e)}t.has("disabled")&&(this.customStates.set("disabled",this.disabled),(this.hasAttribute("disabled")||!!1&&!this.matches(":disabled"))&&this.toggleAttribute("disabled",this.disabled)),super.willUpdate(t),this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>this.updateValidity()):this.updateValidity()}updateFormValue(t){if(Array.isArray(t)){if(this.name){let e=new FormData;for(let o of t)e.append(this.name,o);this.setValue(e,e)}}else this.setValue(t,t)}get labels(){return this.internals.labels}getForm(){return this.internals.form}set form(t){t?this.setAttribute("form",t):this.removeAttribute("form")}get form(){return this.internals.form}get validity(){return this.internals.validity}get willValidate(){return this.internals.willValidate}get validationMessage(){return this.internals.validationMessage}checkValidity(){return this.updateValidity(),this.internals.checkValidity()}reportValidity(){return this.updateValidity(),this.hasInteracted=!0,this.internals.reportValidity()}get validationTarget(){return this.input||void 0}setValidity(...t){let e=t[0],o=t[1],n=t[2];n||(n=this.validationTarget),this.internals.setValidity(e,o,n||void 0),this.requestUpdate("validity"),this.setCustomStates()}setCustomStates(){let t=!!this.required,e=this.internals.validity.valid,o=this.hasInteracted;this.customStates.set("required",t),this.customStates.set("optional",!t),this.customStates.set("invalid",!e),this.customStates.set("valid",e),this.customStates.set("user-invalid",!e&&o),this.customStates.set("user-valid",e&&o)}setCustomValidity(t){if(!t){this.customError=null,this.setValidity({});return}this.customError=t,this.setValidity({customError:!0},t,this.validationTarget)}formResetCallback(){this.resetValidity(),this.hasInteracted=!1,this.valueHasChanged=!1,this.emittedEvents=[],this.updateValidity()}formDisabledCallback(t){this.disabled=t,this.updateValidity()}formStateRestoreCallback(t,e){this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>{this.value=t,e==="restore"&&this.resetValidity(),this.updateValidity()}):(this.value=t,e==="restore"&&this.resetValidity(),this.updateValidity())}setValue(...t){let[e,o]=t;this.internals.setFormValue(e,o)}get allValidators(){let t=this.constructor.validators||[],e=this.validators||[];return[...t,...e]}resetValidity(){this.setCustomValidity(""),this.setValidity({})}updateValidity(){if(this.disabled||this.hasAttribute("disabled")||!this.willValidate){this.resetValidity();return}let t=this.allValidators;if(!t?.length)return;let e={customError:!!this.customError},o=this.validationTarget||this.input||void 0,n="";for(let i of t){let{isValid:r,message:s,invalidKeys:a}=i.checkValidity(this);r||(n||(n=s),a?.length>=0&&a.forEach(l=>e[l]=!0))}n||(n=this.validationMessage),this.setValidity(e,n,o)}};Pt.formAssociated=!0;h([x({reflect:!0})],Pt.prototype,"name",2);h([x({type:Boolean})],Pt.prototype,"disabled",2);h([x({state:!0,attribute:!1})],Pt.prototype,"valueHasChanged",2);h([x({state:!0,attribute:!1})],Pt.prototype,"hasInteracted",2);h([x({attribute:"custom-error",reflect:!0})],Pt.prototype,"customError",2);h([x({attribute:!1,state:!0,type:Object})],Pt.prototype,"validity",1);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ka={small:"s",medium:"m",large:"l"},Ca=new Set;function Te(t,e){e in ka&&!Ca.has(`${t}:${e}`)&&(Ca.add(`${t}:${e}`),console.warn(`[${t}] size="${e}" is deprecated. Use size="${ka[e]}" instead. The long-form value will be removed in the next major version.`))}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var no=class{constructor(t,...e){this.slotNames=[],this.handleSlotChange=o=>{let n=o.target;(this.slotNames.includes("[default]")&&!n.name||n.name&&this.slotNames.includes(n.name))&&this.host.requestUpdate()},(this.host=t).addController(this),this.slotNames=e}hasDefaultSlot(){return this.host.childNodes?[...this.host.childNodes].some(t=>{if(t.nodeType===Node.TEXT_NODE&&t.textContent.trim()!=="")return!0;if(t.nodeType===Node.ELEMENT_NODE){let e=t;if(e.tagName.toLowerCase()==="wa-visually-hidden")return!1;if(!e.hasAttribute("slot"))return!0}return!1}):!1}hasNamedSlot(t){return this.host.querySelector?.(`:scope > [slot="${t}"]`)!==null}test(t,e){return e&&this.host.didSSR&&!this.host.hasUpdated?!!this.host[e]:t==="[default]"?this.hasDefaultSlot():this.hasNamedSlot(t)}hostConnected(){let t=this.host.shadowRoot;t&&"addEventListener"in t&&t.addEventListener("slotchange",this.handleSlotChange)}hostDisconnected(){let t=this.host.shadowRoot;t&&"removeEventListener"in t&&t.removeEventListener("slotchange",this.handleSlotChange)}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Re=tt`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Sa=tt`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var wi=tt`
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
 */var Kt=t=>t??vt;/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Ea=Symbol.for(""),mu=t=>{if(t?.r===Ea)return t?._$litStatic$};var Rr=(t,...e)=>({_$litStatic$:e.reduce((o,n,i)=>o+(r=>{if(r._$litStatic$!==void 0)return r._$litStatic$;throw Error(`Value passed to 'literal' function must be a 'literal' result: ${r}. Use 'unsafeStatic' to pass non-literal values, but
            take care to ensure page security.`)})(n)+t[i+1],t[0]),r:Ea}),La=new Map,_r=t=>(e,...o)=>{let n=o.length,i,r,s=[],a=[],l,c=0,d=!1;for(;c<n;){for(l=e[c];c<n&&(r=o[c],(i=mu(r))!==void 0);)l+=i+e[++c],d=!0;c!==n&&a.push(r),s.push(l),c++}if(c===n&&s.push(e[n]),d){let u=s.join("$$lit$$");(e=La.get(u))===void 0&&(s.raw=s,La.set(u,e=s)),o=a}return t(e,...o)},vi=_r(Z),K2=_r(na),Z2=_r(ia);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var st=class extends Pt{constructor(){super(...arguments),this.assumeInteractionOn=["click"],this.hasSlotController=new no(this,"[default]","start","end"),this.localize=new _t(this),this.invalid=!1,this.isIconButton=!1,this.title="",this.variant="neutral",this.appearance="accent",this.size="m",this.withCaret=!1,this.withStart=!1,this.withEnd=!1,this.disabled=!1,this.loading=!1,this.pill=!1,this.type="button"}static get validators(){return[...super.validators,gi()]}handleSizeChange(){Te(this.localName,this.size)}constructLightDOMButton(){let t=document.createElement("button");for(let e of this.attributes)e.name!=="style"&&t.setAttribute(e.name,e.value);return t.type=this.type,t.style.position="absolute !important",t.style.width="0 !important",t.style.height="0 !important",t.style.clipPath="inset(50%) !important",t.style.overflow="hidden !important",t.style.whiteSpace="nowrap !important",this.name&&(t.name=this.name),t.value=this.value||"",t}handleClick(t){if(this.disabled||this.loading){t.preventDefault(),t.stopImmediatePropagation();return}if(this.type!=="submit"&&this.type!=="reset"||!this.getForm())return;let o=!1,n=()=>{if(o||(o=!0,window.removeEventListener("click",i),t.defaultPrevented))return;let r=this.constructLightDOMButton();this.parentElement?.append(r),r.click(),r.remove()},i=r=>{r===t&&n()};window.addEventListener("click",i),setTimeout(n)}handleInvalid(){this.dispatchEvent(new bi)}handleLabelSlotChange(){let t=this.labelSlot.assignedNodes({flatten:!0}),e=!1,o=!1,n=!1,i=!1;[...t].forEach(r=>{if(r.nodeType===Node.ELEMENT_NODE){let s=r;s.localName==="wa-icon"?(o=!0,e||(e=s.label!==void 0)):i=!0}else r.nodeType===Node.TEXT_NODE&&(r.textContent?.trim()||"").length>0&&(n=!0)}),this.isIconButton=o&&!n&&!i,this.customStates.set("icon-button",this.isIconButton),this.isIconButton&&!e&&console.warn('Icon buttons must have a label for screen readers. Add <wa-icon label="..."> to remove this warning.',this)}isButton(){return!this.href}isLink(){return!!this.href}handleDisabledChange(){this.customStates.set("disabled",this.disabled),this.updateValidity()}handleHrefChange(){this.customStates.set("link",this.isLink())}handleLoadingChange(){this.customStates.set("loading",this.loading)}setValue(...t){}click(){this.button.click()}focus(t){this.button.focus(t)}blur(){this.button.blur()}render(){let t=this.isLink(),e=t?Rr`a`:Rr`button`;return vi`
      <${e}
        part="base button"
        class=${xt({button:!0,caret:this.withCaret,disabled:this.disabled,loading:this.loading,rtl:this.localize.dir()==="rtl","has-label":this.hasSlotController.test("[default]"),"has-start":this.hasSlotController.test("start","withStart"),"has-end":this.hasSlotController.test("end","withEnd"),"is-icon-button":this.isIconButton})}
        ?disabled=${Kt(t?void 0:this.disabled)}
        type=${Kt(t?void 0:this.type)}
        title=${this.title}
        name=${Kt(t?void 0:this.name)}
        value=${Kt(t?void 0:this.value)}
        href=${Kt(t?this.href:void 0)}
        target=${Kt(t?this.target:void 0)}
        download=${Kt(t?this.download:void 0)}
        rel=${Kt(t&&this.rel?this.rel:void 0)}
        role=${Kt(t?void 0:"button")}
        aria-disabled=${Kt(t&&this.disabled?"true":void 0)}
        aria-busy=${this.loading?"true":"false"}
        tabindex=${this.disabled?"-1":"0"}
        @invalid=${this.isButton()?this.handleInvalid:null}
        @click=${this.handleClick}
      >
        <slot name="start" part="start" class="start"></slot>
        <slot part="label" class="label" @slotchange=${this.handleLabelSlotChange}></slot>
        <slot name="end" part="end" class="end"></slot>
        ${this.withCaret?vi`
                <wa-icon part="caret" class="caret" library="system" name="chevron-down" variant="solid"></wa-icon>
              `:""}
        ${this.loading?vi`<wa-spinner part="spinner"></wa-spinner>`:""}
      </${e}>
    `}};st.shadowRootOptions={...Pt.shadowRootOptions,delegatesFocus:!0};st.css=[Sa,wi,Re];h([Q(".button")],st.prototype,"button",2);h([Q("slot:not([name])")],st.prototype,"labelSlot",2);h([$t()],st.prototype,"invalid",2);h([$t()],st.prototype,"isIconButton",2);h([x()],st.prototype,"title",2);h([x({reflect:!0})],st.prototype,"variant",2);h([x({reflect:!0})],st.prototype,"appearance",2);h([x({reflect:!0})],st.prototype,"size",2);h([et("size")],st.prototype,"handleSizeChange",1);h([x({attribute:"with-caret",type:Boolean,reflect:!0})],st.prototype,"withCaret",2);h([x({attribute:"with-start",type:Boolean})],st.prototype,"withStart",2);h([x({attribute:"with-end",type:Boolean})],st.prototype,"withEnd",2);h([x({type:Boolean})],st.prototype,"disabled",2);h([x({type:Boolean,reflect:!0})],st.prototype,"loading",2);h([x({type:Boolean,reflect:!0})],st.prototype,"pill",2);h([x()],st.prototype,"type",2);h([x({reflect:!0})],st.prototype,"name",2);h([x({reflect:!0})],st.prototype,"value",2);h([x({reflect:!0})],st.prototype,"href",2);h([x()],st.prototype,"target",2);h([x()],st.prototype,"rel",2);h([x()],st.prototype,"download",2);h([x({attribute:"formaction"})],st.prototype,"formAction",2);h([x({attribute:"formenctype"})],st.prototype,"formEnctype",2);h([x({attribute:"formmethod"})],st.prototype,"formMethod",2);h([x({attribute:"formnovalidate",type:Boolean})],st.prototype,"formNoValidate",2);h([x({attribute:"formtarget"})],st.prototype,"formTarget",2);h([et("disabled",{waitUntilFirstUpdate:!0})],st.prototype,"handleDisabledChange",1);h([et("href")],st.prototype,"handleHrefChange",1);h([et("loading",{waitUntilFirstUpdate:!0})],st.prototype,"handleLoadingChange",1);st=h([mt("wa-button")],st);st.disableWarning?.("change-in-update");/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var $a=tt`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Or=class extends yt{constructor(){super(...arguments),this.localize=new _t(this)}render(){return Z`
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
    `}};Or.css=$a;Or=h([mt("wa-spinner")],Or);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Aa=class extends Event{constructor(){super("wa-error",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ma=class extends Event{constructor(){super("wa-load",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ta=tt`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var zr="",Pr="";function io(){return zr||(zr=document.querySelector("[data-fa-family]")?.getAttribute("data-fa-family")||"classic"),zr}function Mn(){return Pr||(Pr=document.querySelector("[data-fa-variant]")?.getAttribute("data-fa-variant")||"solid"),Pr}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var fu="",Ir="";function Ra(){return fu.replace(/\/$/,"")}function gu(t){Ir=t}function _a(){if(!Ir){let t=document.querySelector("[data-fa-kit-code]");t&&gu(t.getAttribute("data-fa-kit-code")||"")}return Ir}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Oa="7.3.0";function Fr(t,e,o){let n="solid";return e==="chisel"&&(n="chisel-regular"),e==="etch"&&(n="etch-solid"),e==="graphite"&&(n="graphite-thin"),e==="jelly"&&(n="jelly-regular",o==="duo-regular"&&(n="jelly-duo-regular"),o==="fill-regular"&&(n="jelly-fill-regular")),e==="jelly-duo"&&(n="jelly-duo-regular"),e==="jelly-fill"&&(n="jelly-fill-regular"),e==="notdog"&&(o==="solid"&&(n="notdog-solid"),o==="duo-solid"&&(n="notdog-duo-solid")),e==="notdog-duo"&&(n="notdog-duo-solid"),e==="slab"&&((o==="solid"||o==="regular")&&(n="slab-regular"),o==="press-regular"&&(n="slab-press-regular")),e==="slab-press"&&(n="slab-press-regular"),e==="slab-duo"&&(n="slab-duo-regular"),e==="slab-press-duo"&&(n="slab-press-duo-regular"),e==="thumbprint"&&(n="thumbprint-light"),e==="utility"&&(n="utility-semibold"),e==="utility-duo"&&(n="utility-duo-semibold"),e==="utility-fill"&&(n="utility-fill-semibold"),e==="whiteboard"&&(n="whiteboard-semibold"),e==="mosaic"&&(n="mosaic-solid"),e==="pixel"&&(n="pixel-regular"),e==="vellum"&&(n="vellum-solid"),e==="classic"&&(o==="thin"&&(n="thin"),o==="light"&&(n="light"),o==="regular"&&(n="regular"),o==="solid"&&(n="solid")),e==="duotone"&&(o==="thin"&&(n="duotone-thin"),o==="light"&&(n="duotone-light"),o==="regular"&&(n="duotone-regular"),o==="solid"&&(n="duotone")),e==="sharp"&&(o==="thin"&&(n="sharp-thin"),o==="light"&&(n="sharp-light"),o==="regular"&&(n="sharp-regular"),o==="solid"&&(n="sharp-solid")),e==="sharp-duotone"&&(o==="thin"&&(n="sharp-duotone-thin"),o==="light"&&(n="sharp-duotone-light"),o==="regular"&&(n="sharp-duotone-regular"),o==="solid"&&(n="sharp-duotone-solid")),e==="brands"&&(n="brands"),n}function bu(t,e,o){let n=Fr(t,e,o),i=Ra();if(i)return`${i}/${n}/${t}.svg`;let r=_a();return r.length>0?`https://ka-p.fontawesome.com/releases/v${Oa}/svgs/${n}/${t}.svg?token=${encodeURIComponent(r)}`:`https://ka-f.fontawesome.com/releases/v${Oa}/svgs/${n}/${t}.svg`}var wu={name:"default",resolver:(t,e,o)=>bu(t,e||io(),o||Mn()),mutator:(t,e)=>{if(t.hasAttribute("fill")||t.setAttribute("fill","currentColor"),e&&!t.hasAttribute("data-duotone-initialized")){let o=e.family||io(),{variant:n}=e;if(o==="duotone"||o==="sharp-duotone"||o==="notdog-duo"||o==="notdog"&&n==="duo-solid"||o==="jelly-duo"||o==="jelly"&&n==="duo-regular"||o==="utility-duo"||o==="slab-duo"||o==="slab-press-duo"||o==="thumbprint"){let i=[...t.querySelectorAll("path")],r=i.find(a=>!a.hasAttribute("opacity")),s=i.find(a=>a.hasAttribute("opacity"));if(!r||!s)return;if(r.setAttribute("data-duotone-primary",""),s.setAttribute("data-duotone-secondary",""),e.swapOpacity&&r&&s){let a=s.getAttribute("opacity")||"0.4";r.style.setProperty("--path-opacity",a),s.style.setProperty("--path-opacity","1")}t.setAttribute("data-duotone-initialized","")}}}},za=wu;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Pa={};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function vu(t){return`data:image/svg+xml,${encodeURIComponent(t)}`}var Tn={solid:{"align-center":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M352 64c0-17.7-14.3-32-32-32L128 32c-17.7 0-32 14.3-32 32s14.3 32 32 32l192 0c17.7 0 32-14.3 32-32zm96 128c0-17.7-14.3-32-32-32L32 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32zM0 448c0 17.7 14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 416c-17.7 0-32 14.3-32 32zM352 320c0-17.7-14.3-32-32-32l-192 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l192 0c17.7 0 32-14.3 32-32z"/></svg>',"align-justify":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M448 64c0-17.7-14.3-32-32-32L32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l384 0c17.7 0 32-14.3 32-32zm0 256c0-17.7-14.3-32-32-32L32 288c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32zM0 192c0 17.7 14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 160c-17.7 0-32 14.3-32 32zM448 448c0-17.7-14.3-32-32-32L32 416c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32z"/></svg>',"align-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M288 64c0 17.7-14.3 32-32 32L32 96C14.3 96 0 81.7 0 64S14.3 32 32 32l224 0c17.7 0 32 14.3 32 32zm0 256c0 17.7-14.3 32-32 32L32 352c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32zM0 192c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 224c-17.7 0-32-14.3-32-32zM448 448c0 17.7-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"/></svg>',"align-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M448 64c0 17.7-14.3 32-32 32L192 96c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32zm0 256c0 17.7-14.3 32-32 32l-224 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32zM0 192c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 224c-17.7 0-32-14.3-32-32zM448 448c0 17.7-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"/></svg>',"arrow-down":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M169.4 502.6c12.5 12.5 32.8 12.5 45.3 0l160-160c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L224 402.7 224 32c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 370.7-105.4-105.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l160 160z"/></svg>',"arrow-up":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M214.6 9.4c-12.5-12.5-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L160 109.3 160 480c0 17.7 14.3 32 32 32s32-14.3 32-32l0-370.7 105.4 105.4c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-160-160z"/></svg>',"arrow-up-right-from-square":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M320 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l82.7 0-201.4 201.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L448 109.3 448 192c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160c0-17.7-14.3-32-32-32L320 0zM80 96C35.8 96 0 131.8 0 176L0 432c0 44.2 35.8 80 80 80l256 0c44.2 0 80-35.8 80-80l0-80c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 80c0 8.8-7.2 16-16 16L80 448c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l80 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L80 96z"/></svg>',backward:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M236.3 107.1C247.9 96 265 92.9 279.7 99.2C294.4 105.5 304 120 304 136L304 272.3L476.3 107.2C487.9 96 505 92.9 519.7 99.2C534.4 105.5 544 120 544 136L544 504C544 520 534.4 534.5 519.7 540.8C505 547.1 487.9 544 476.3 532.9L304 367.7L304 504C304 520 294.4 534.5 279.7 540.8C265 547.1 247.9 544 236.3 532.9L44.3 348.9C36.5 341.3 32 330.9 32 320C32 309.1 36.5 298.7 44.3 291.1L236.3 107.1z"/></svg>',"backward-step":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M491 100.8C478.1 93.8 462.3 94.5 450 102.6L192 272.1L192 128C192 110.3 177.7 96 160 96C142.3 96 128 110.3 128 128L128 512C128 529.7 142.3 544 160 544C177.7 544 192 529.7 192 512L192 367.9L450 537.5C462.3 545.6 478 546.3 491 539.3C504 532.3 512 518.8 512 504.1L512 136.1C512 121.4 503.9 107.9 491 100.9z"/></svg>',bars:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2026 Fonticons, Inc. --><path d="M0 96C0 78.3 14.3 64 32 64l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 128C14.3 128 0 113.7 0 96zM0 256c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32zM448 416c0 17.7-14.3 32-32 32L32 448c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"/></svg>',"angles-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M77.3 256 214.7 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256zm192 0L406.7 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L269.3 256z"/></svg>',"angles-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M434.7 256 297.3 118.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l160 160c12.5 12.5 12.5 32.8 0 45.3l-160 160c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L434.7 256zm-192 0L105.3 118.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l160 160c12.5 12.5 12.5 32.8 0 45.3l-160 160c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L242.7 256z"/></svg>',bold:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l32 0 0 320-32 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l224 0c70.7 0 128-57.3 128-128 0-46.5-24.8-87.3-62-109.7 18.7-22.3 30-51 30-82.3 0-70.7-57.3-128-128-128L32 32zM288 160c0 35.3-28.7 64-64 64l-96 0 0-128 96 0c35.3 0 64 28.7 64 64zM128 416l0-128 128 0c35.3 0 64 28.7 64 64s-28.7 64-64 64l-128 0z"/></svg>',check:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M434.8 70.1c14.3 10.4 17.5 30.4 7.1 44.7l-256 352c-5.5 7.6-14 12.3-23.4 13.1s-18.5-2.7-25.1-9.3l-128-128c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l101.5 101.5 234-321.7c10.4-14.3 30.4-17.5 44.7-7.1z"/></svg>',"chevron-down":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M201.4 406.6c12.5 12.5 32.8 12.5 45.3 0l192-192c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L224 338.7 54.6 169.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l192 192z"/></svg>',"chevron-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M9.4 233.4c-12.5 12.5-12.5 32.8 0 45.3l192 192c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256 246.6 86.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-192 192z"/></svg>',"chevron-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M311.1 233.4c12.5 12.5 12.5 32.8 0 45.3l-192 192c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L243.2 256 73.9 86.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l192 192z"/></svg>',circle:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z"/></svg>',"closed-captioning":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M64 192C64 156.7 92.7 128 128 128L512 128C547.3 128 576 156.7 576 192L576 448C576 483.3 547.3 512 512 512L128 512C92.7 512 64 483.3 64 448L64 192zM216 272L248 272C252.4 272 256 275.6 256 280C256 293.3 266.7 304 280 304C293.3 304 304 293.3 304 280C304 249.1 278.9 224 248 224L216 224C185.1 224 160 249.1 160 280L160 360C160 390.9 185.1 416 216 416L248 416C278.9 416 304 390.9 304 360C304 346.7 293.3 336 280 336C266.7 336 256 346.7 256 360C256 364.4 252.4 368 248 368L216 368C211.6 368 208 364.4 208 360L208 280C208 275.6 211.6 272 216 272zM384 280C384 275.6 387.6 272 392 272L424 272C428.4 272 432 275.6 432 280C432 293.3 442.7 304 456 304C469.3 304 480 293.3 480 280C480 249.1 454.9 224 424 224L392 224C361.1 224 336 249.1 336 280L336 360C336 390.9 361.1 416 392 416L424 416C454.9 416 480 390.9 480 360C480 346.7 469.3 336 456 336C442.7 336 432 346.7 432 360C432 364.4 428.4 368 424 368L392 368C387.6 368 384 364.4 384 360L384 280z"/></svg>',"closed-captioning-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M39 39.1C48.4 29.7 63.6 29.7 72.9 39.1L161.8 128L512 128C547.3 128 576 156.7 576 192L576 448C576 473.5 561.1 495.4 539.6 505.8L601 567.1C610.4 576.5 610.4 591.7 601 601C591.6 610.3 576.4 610.4 567.1 601L39 73.1C29.7 63.7 29.7 48.5 39 39.1zM384 350.1L384 279.9C384 275.5 387.6 271.9 392 271.9L424 271.9C428.4 271.9 432 275.5 432 279.9C432 293.2 442.7 303.9 456 303.9C469.3 303.9 480 293.2 480 279.9C480 249 454.9 223.9 424 223.9L392 223.9C361.1 223.9 336 249 336 279.9L336 302.1L384 350.1zM445.5 411.6C465.7 403.2 480 383.2 480 359.9C480 346.6 469.3 335.9 456 335.9C442.7 335.9 432 346.6 432 359.9C432 364.3 428.4 367.9 424 367.9L401.8 367.9L445.5 411.6zM162.3 264.1C160.8 269.1 160 274.5 160 280L160 360C160 390.9 185.1 416 216 416L248 416C266.1 416 282.1 407.5 292.4 394.2L410.2 512L128 512C92.7 512 64 483.3 64 448L64 192C64 184.2 65.4 176.7 68 169.8L162.3 264.1zM256.1 357.9C256 358.6 256 359.3 256 360C256 364.4 252.4 368 248 368L216 368C211.6 368 208 364.4 208 360L208 309.8L256.1 357.9z"/></svg>',code:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M360.8 1.2c-17-4.9-34.7 5-39.6 22l-128 448c-4.9 17 5 34.7 22 39.6s34.7-5 39.6-22l128-448c4.9-17-5-34.7-22-39.6zm64.6 136.1c-12.5 12.5-12.5 32.8 0 45.3l73.4 73.4-73.4 73.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l96-96c12.5-12.5 12.5-32.8 0-45.3l-96-96c-12.5-12.5-32.8-12.5-45.3 0zm-274.7 0c-12.5-12.5-32.8-12.5-45.3 0l-96 96c-12.5 12.5-12.5 32.8 0 45.3l96 96c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256 150.6 182.6c12.5-12.5 12.5-32.8 0-45.3z"/></svg>',compress:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M160 64c0-17.7-14.3-32-32-32S96 46.3 96 64l0 64-64 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l96 0c17.7 0 32-14.3 32-32l0-96zM32 320c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0 0 64c0 17.7 14.3 32 32 32s32-14.3 32-32l0-96c0-17.7-14.3-32-32-32l-96 0zM352 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 96c0 17.7 14.3 32 32 32l96 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-64 0 0-64zM320 320c-17.7 0-32 14.3-32 32l0 96c0 17.7 14.3 32 32 32s32-14.3 32-32l0-64 64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-96 0z"/></svg>',ellipsis:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.3.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M96 320C96 289.1 121.1 264 152 264C182.9 264 208 289.1 208 320C208 350.9 182.9 376 152 376C121.1 376 96 350.9 96 320zM264 320C264 289.1 289.1 264 320 264C350.9 264 376 289.1 376 320C376 350.9 350.9 376 320 376C289.1 376 264 350.9 264 320zM488 264C518.9 264 544 289.1 544 320C544 350.9 518.9 376 488 376C457.1 376 432 350.9 432 320C432 289.1 457.1 264 488 264z"/></svg>',"ellipsis-vertical":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M320 208C289.1 208 264 182.9 264 152C264 121.1 289.1 96 320 96C350.9 96 376 121.1 376 152C376 182.9 350.9 208 320 208zM320 432C350.9 432 376 457.1 376 488C376 518.9 350.9 544 320 544C289.1 544 264 518.9 264 488C264 457.1 289.1 432 320 432zM376 320C376 350.9 350.9 376 320 376C289.1 376 264 350.9 264 320C264 289.1 289.1 264 320 264C350.9 264 376 289.1 376 320z"/></svg>',eraser:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M178.5 416l123 0 65.3-65.3-173.5-173.5-126.7 126.7 112 112zM224 480l-45.5 0c-17 0-33.3-6.7-45.3-18.7L17 345C6.1 334.1 0 319.4 0 304s6.1-30.1 17-41L263 17C273.9 6.1 288.6 0 304 0s30.1 6.1 41 17L527 199c10.9 10.9 17 25.6 17 41s-6.1 30.1-17 41l-135 135 120 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-288 0z"/></svg>',expand:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 96C110.3 96 96 110.3 96 128L96 224C96 241.7 110.3 256 128 256C145.7 256 160 241.7 160 224L160 160L224 160C241.7 160 256 145.7 256 128C256 110.3 241.7 96 224 96L128 96zM160 416C160 398.3 145.7 384 128 384C110.3 384 96 398.3 96 416L96 512C96 529.7 110.3 544 128 544L224 544C241.7 544 256 529.7 256 512C256 494.3 241.7 480 224 480L160 480L160 416zM416 96C398.3 96 384 110.3 384 128C384 145.7 398.3 160 416 160L480 160L480 224C480 241.7 494.3 256 512 256C529.7 256 544 241.7 544 224L544 128C544 110.3 529.7 96 512 96L416 96zM544 416C544 398.3 529.7 384 512 384C494.3 384 480 398.3 480 416L480 480L416 480C398.3 480 384 494.3 384 512C384 529.7 398.3 544 416 544L512 544C529.7 544 544 529.7 544 512L544 416z"/></svg>',eyedropper:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M341.6 29.2l-101.6 101.6-9.4-9.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-9.4-9.4 101.6-101.6c39-39 39-102.2 0-141.1s-102.2-39-141.1 0zM55.4 323.3c-15 15-23.4 35.4-23.4 56.6l0 42.4-26.6 39.9c-8.5 12.7-6.8 29.6 4 40.4s27.7 12.5 40.4 4l39.9-26.6 42.4 0c21.2 0 41.6-8.4 56.6-23.4l109.4-109.4-45.3-45.3-109.4 109.4c-3 3-7.1 4.7-11.3 4.7l-36.1 0 0-36.1c0-4.2 1.7-8.3 4.7-11.3l109.4-109.4-45.3-45.3-109.4 109.4z"/></svg>',"fill-drip":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M309.7 71.6l-64.4 64.4 33.4 33.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0l-33.4-33.4-96.4 96.4c-2.9 2.9-5.1 6.5-6.3 10.3l321.5 0 53.7-53.7c4.9-4.9 7.6-11.5 7.6-18.3s-2.7-13.5-7.6-18.3L346.3 71.6C341.5 66.7 334.9 64 328 64s-13.5 2.7-18.3 7.6zM58.3 232.4l96.4-96.4-49.4-49.4c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0L200 90.7 264.4 26.3C281.3 9.5 304.1 0 328 0s46.7 9.5 63.6 26.3L517.7 152.4C534.5 169.3 544 192.1 544 216s-9.5 46.7-26.3 63.6L311.6 485.7C294.7 502.5 271.9 512 248 512s-46.7-9.5-63.6-26.3L58.3 359.6C41.5 342.7 32 319.9 32 296s9.5-46.7 26.3-63.6zM512 544c-35.3 0-64-28.7-64-64 0-25.2 32.6-79.6 51.2-108.7 6-9.4 19.5-9.4 25.5 0 18.7 29.1 51.2 83.5 51.2 108.7 0 35.3-28.7 64-64 64z"/></svg>',film:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 96C0 60.7 28.7 32 64 32l320 0c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96zM48 368l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0c-8.8 0-16 7.2-16 16zm304-16c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0zM48 240l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0c-8.8 0-16 7.2-16 16zm304-16c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0zM48 112l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16L64 96c-8.8 0-16 7.2-16 16zM352 96c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0z"/></svg>',filter:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 64C19.1 64 7.4 71.8 2.4 83.8S.2 109.5 9.4 118.6L192 301.3 192 416c0 8.5 3.4 16.6 9.4 22.6l64 64c9.2 9.2 22.9 11.9 34.9 6.9S320 492.9 320 480l0-178.7 182.6-182.6c9.2-9.2 11.9-22.9 6.9-34.9S492.9 64 480 64L32 64z"/></svg>',font:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M285.1 50.7C279.9 39.3 268.5 32 256 32s-23.9 7.3-29.1 18.7L59.5 416 48 416c-17.7 0-32 14.3-32 32s14.3 32 32 32l88 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-6.1 0 22-48 208.3 0 22 48-6.1 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l88 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-11.5 0-167.4-365.3zM330.8 304L181.2 304 256 140.8 330.8 304z"/></svg>',forward:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M403.7 107.1C392.1 96 375 92.9 360.3 99.2C345.6 105.5 336 120 336 136L336 272.3L163.7 107.2C152.1 96 135 92.9 120.3 99.2C105.6 105.5 96 120 96 136L96 504C96 520 105.6 534.5 120.3 540.8C135 547.1 152.1 544 163.7 532.9L336 367.7L336 504C336 520 345.6 534.5 360.3 540.8C375 547.1 392.1 544 403.7 532.9L595.7 348.9C603.6 341.4 608 330.9 608 320C608 309.1 603.5 298.7 595.7 291.1L403.7 107.1z"/></svg>',file:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M192 64C156.7 64 128 92.7 128 128L128 512C128 547.3 156.7 576 192 576L448 576C483.3 576 512 547.3 512 512L512 234.5C512 217.5 505.3 201.2 493.3 189.2L386.7 82.7C374.7 70.7 358.5 64 341.5 64L192 64zM453.5 240L360 240C346.7 240 336 229.3 336 216L336 122.5L453.5 240z"/></svg>',"file-audio":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM389.8 307.7C380.7 301.4 368.3 303.6 362 312.7C355.7 321.8 357.9 334.2 367 340.5C390.9 357.2 406.4 384.8 406.4 416C406.4 447.2 390.8 474.9 367 491.5C357.9 497.8 355.7 510.3 362 519.3C368.3 528.3 380.8 530.6 389.8 524.3C423.9 500.5 446.4 460.8 446.4 416C446.4 371.2 424 331.5 389.8 307.7zM208 376C199.2 376 192 383.2 192 392L192 440C192 448.8 199.2 456 208 456L232 456L259.2 490C262.2 493.8 266.8 496 271.7 496L272 496C280.8 496 288 488.8 288 480L288 352C288 343.2 280.8 336 272 336L271.7 336C266.8 336 262.2 338.2 259.2 342L232 376L208 376zM336 448.2C336 458.9 346.5 466.4 354.9 459.8C367.8 449.5 376 433.7 376 416C376 398.3 367.8 382.5 354.9 372.2C346.5 365.5 336 373.1 336 383.8L336 448.3z"/></svg>',"file-code":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM282.2 359.6C290.8 349.5 289.7 334.4 279.6 325.8C269.5 317.2 254.4 318.3 245.8 328.4L197.8 384.4C190.1 393.4 190.1 406.6 197.8 415.6L245.8 471.6C254.4 481.7 269.6 482.8 279.6 474.2C289.6 465.6 290.8 450.4 282.2 440.4L247.6 400L282.2 359.6zM394.2 328.4C385.6 318.3 370.4 317.2 360.4 325.8C350.4 334.4 349.2 349.6 357.8 359.6L392.4 400L357.8 440.4C349.2 450.5 350.3 465.6 360.4 474.2C370.5 482.8 385.6 481.7 394.2 471.6L442.2 415.6C449.9 406.6 449.9 393.4 442.2 384.4L394.2 328.4z"/></svg>',"file-excel":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM292 330.7C284.6 319.7 269.7 316.7 258.7 324C247.7 331.3 244.7 346.3 252 357.3L291.2 416L252 474.7C244.6 485.7 247.6 500.6 258.7 508C269.8 515.4 284.6 512.4 292 501.3L320 459.3L348 501.3C355.4 512.3 370.3 515.3 381.3 508C392.3 500.7 395.3 485.7 388 474.7L348.8 416L388 357.3C395.4 346.3 392.4 331.4 381.3 324C370.2 316.6 355.4 319.6 348 330.7L320 372.7L292 330.7z"/></svg>',"file-image":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM256 320C256 302.3 241.7 288 224 288C206.3 288 192 302.3 192 320C192 337.7 206.3 352 224 352C241.7 352 256 337.7 256 320zM220.6 512L419.4 512C435.2 512 448 499.2 448 483.4C448 476.1 445.2 469 440.1 463.7L343.3 361.9C337.3 355.6 328.9 352 320.1 352L319.8 352C311 352 302.7 355.6 296.6 361.9L199.9 463.7C194.8 469 192 476.1 192 483.4C192 499.2 204.8 512 220.6 512z"/></svg>',"file-pdf":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 64C92.7 64 64 92.7 64 128L64 512C64 547.3 92.7 576 128 576L208 576L208 464C208 428.7 236.7 400 272 400L448 400L448 234.5C448 217.5 441.3 201.2 429.3 189.2L322.7 82.7C310.7 70.7 294.5 64 277.5 64L128 64zM389.5 240L296 240C282.7 240 272 229.3 272 216L272 122.5L389.5 240zM272 444C261 444 252 453 252 464L252 592C252 603 261 612 272 612C283 612 292 603 292 592L292 564L304 564C337.1 564 364 537.1 364 504C364 470.9 337.1 444 304 444L272 444zM304 524L292 524L292 484L304 484C315 484 324 493 324 504C324 515 315 524 304 524zM400 444C389 444 380 453 380 464L380 592C380 603 389 612 400 612L432 612C460.7 612 484 588.7 484 560L484 496C484 467.3 460.7 444 432 444L400 444zM420 572L420 484L432 484C438.6 484 444 489.4 444 496L444 560C444 566.6 438.6 572 432 572L420 572zM508 464L508 592C508 603 517 612 528 612C539 612 548 603 548 592L548 548L576 548C587 548 596 539 596 528C596 517 587 508 576 508L548 508L548 484L576 484C587 484 596 475 596 464C596 453 587 444 576 444L528 444C517 444 508 453 508 464z"/></svg>',"file-powerpoint":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM280 320C266.7 320 256 330.7 256 344L256 488C256 501.3 266.7 512 280 512C293.3 512 304 501.3 304 488L304 464L328 464C367.8 464 400 431.8 400 392C400 352.2 367.8 320 328 320L280 320zM328 416L304 416L304 368L328 368C341.3 368 352 378.7 352 392C352 405.3 341.3 416 328 416z"/></svg>',"file-video":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM208 368L208 464C208 481.7 222.3 496 240 496L336 496C353.7 496 368 481.7 368 464L368 440L403 475C406.2 478.2 410.5 480 415 480C424.4 480 432 472.4 432 463L432 368.9C432 359.5 424.4 351.9 415 351.9C410.5 351.9 406.2 353.7 403 356.9L368 391.9L368 367.9C368 350.2 353.7 335.9 336 335.9L240 335.9C222.3 335.9 208 350.2 208 367.9z"/></svg>',"file-word":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM263.4 338.8C260.5 325.9 247.7 317.7 234.8 320.6C221.9 323.5 213.7 336.3 216.6 349.2L248.6 493.2C250.9 503.7 260 511.4 270.8 512C281.6 512.6 291.4 505.9 294.8 495.6L320 419.9L345.2 495.6C348.6 505.8 358.4 512.5 369.2 512C380 511.5 389.1 503.8 391.4 493.2L423.4 349.2C426.3 336.3 418.1 323.4 405.2 320.6C392.3 317.8 379.4 325.9 376.6 338.8L363.4 398.2L342.8 336.4C339.5 326.6 330.4 320 320 320C309.6 320 300.5 326.6 297.2 336.4L276.6 398.2L263.4 338.8z"/></svg>',"file-zipper":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM192 136C192 149.3 202.7 160 216 160L264 160C277.3 160 288 149.3 288 136C288 122.7 277.3 112 264 112L216 112C202.7 112 192 122.7 192 136zM192 232C192 245.3 202.7 256 216 256L264 256C277.3 256 288 245.3 288 232C288 218.7 277.3 208 264 208L216 208C202.7 208 192 218.7 192 232zM256 304L224 304C206.3 304 192 318.3 192 336L192 384C192 410.5 213.5 432 240 432C266.5 432 288 410.5 288 384L288 336C288 318.3 273.7 304 256 304zM240 368C248.8 368 256 375.2 256 384C256 392.8 248.8 400 240 400C231.2 400 224 392.8 224 384C224 375.2 231.2 368 240 368z"/></svg>',"forward-step":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M21 36.8c12.9-7 28.7-6.3 41 1.8L320 208.1 320 64c0-17.7 14.3-32 32-32s32 14.3 32 32l0 384c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-144.1-258 169.6c-12.3 8.1-28 8.8-41 1.8S0 454.7 0 440L0 72C0 57.3 8.1 43.8 21 36.8z"/></svg>',gauge:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zm320 96c0-26.9-16.5-49.9-40-59.3L280 120c0-13.3-10.7-24-24-24s-24 10.7-24 24l0 172.7c-23.5 9.5-40 32.5-40 59.3 0 35.3 28.7 64 64 64s64-28.7 64-64zM144 176a32 32 0 1 0 0-64 32 32 0 1 0 0 64zm-16 80a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm288 32a32 32 0 1 0 0-64 32 32 0 1 0 0 64zM400 144a32 32 0 1 0 -64 0 32 32 0 1 0 64 0z"/></svg>',gear:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M259.1 73.5C262.1 58.7 275.2 48 290.4 48L350.2 48C365.4 48 378.5 58.7 381.5 73.5L396 143.5C410.1 149.5 423.3 157.2 435.3 166.3L503.1 143.8C517.5 139 533.3 145 540.9 158.2L570.8 210C578.4 223.2 575.7 239.8 564.3 249.9L511 297.3C511.9 304.7 512.3 312.3 512.3 320C512.3 327.7 511.8 335.3 511 342.7L564.4 390.2C575.8 400.3 578.4 417 570.9 430.1L541 481.9C533.4 495 517.6 501.1 503.2 496.3L435.4 473.8C423.3 482.9 410.1 490.5 396.1 496.6L381.7 566.5C378.6 581.4 365.5 592 350.4 592L290.6 592C275.4 592 262.3 581.3 259.3 566.5L244.9 496.6C230.8 490.6 217.7 482.9 205.6 473.8L137.5 496.3C123.1 501.1 107.3 495.1 99.7 481.9L69.8 430.1C62.2 416.9 64.9 400.3 76.3 390.2L129.7 342.7C128.8 335.3 128.4 327.7 128.4 320C128.4 312.3 128.9 304.7 129.7 297.3L76.3 249.8C64.9 239.7 62.3 223 69.8 209.9L99.7 158.1C107.3 144.9 123.1 138.9 137.5 143.7L205.3 166.2C217.4 157.1 230.6 149.5 244.6 143.4L259.1 73.5zM320.3 400C364.5 399.8 400.2 363.9 400 319.7C399.8 275.5 363.9 239.8 319.7 240C275.5 240.2 239.8 276.1 240 320.3C240.2 364.5 276.1 400.2 320.3 400z"/></svg>',"grip-lines":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 288c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 288zm0-128c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 160z"/></svg>',"grip-vertical":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M128 40c0-22.1-17.9-40-40-40L40 0C17.9 0 0 17.9 0 40L0 88c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48zm0 192c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48zM0 424l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40zM320 40c0-22.1-17.9-40-40-40L232 0c-22.1 0-40 17.9-40 40l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48zM192 232l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40zM320 424c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48z"/></svg>',heading:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 64C0 46.3 14.3 32 32 32l96 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-16 0 0 112 224 0 0-112-16 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l96 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-16 0 0 320 16 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-96 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l16 0 0-144-224 0 0 144 16 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-96 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l16 0 0-320-16 0C14.3 96 0 81.7 0 64z"/></svg>',highlighter:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M315 315L473.4 99.9 444.1 70.6 229 229 315 315zm-187 5l0 0 0-71.7c0-15.3 7.2-29.6 19.5-38.6L420.6 8.4C428 2.9 437 0 446.2 0 457.6 0 468.5 4.5 476.6 12.6l54.8 54.8c8.1 8.1 12.6 19 12.6 30.5 0 9.2-2.9 18.2-8.4 25.6L334.4 396.5c-9 12.3-23.4 19.5-38.6 19.5l-71.7 0-25.4 25.4c-12.5 12.5-32.8 12.5-45.3 0l-50.7-50.7c-12.5-12.5-12.5-32.8 0-45.3L128 320zM7 466.3l51.7-51.7 70.6 70.6-19.7 19.7c-4.5 4.5-10.6 7-17 7L24 512c-13.3 0-24-10.7-24-24l0-4.7c0-6.4 2.5-12.5 7-17z"/></svg>',image:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M64 32C28.7 32 0 60.7 0 96L0 416c0 35.3 28.7 64 64 64l320 0c35.3 0 64-28.7 64-64l0-320c0-35.3-28.7-64-64-64L64 32zm64 80a48 48 0 1 1 0 96 48 48 0 1 1 0-96zM272 224c8.4 0 16.1 4.4 20.5 11.5l88 144c4.5 7.4 4.7 16.7 .5 24.3S368.7 416 360 416L88 416c-8.9 0-17.2-5-21.3-12.9s-3.5-17.5 1.6-24.8l56-80c4.5-6.4 11.8-10.2 19.7-10.2s15.2 3.8 19.7 10.2l26.4 37.8 61.4-100.5c4.4-7.1 12.1-11.5 20.5-11.5z"/></svg>',indent:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 64C0 46.3 14.3 32 32 32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 96C14.3 96 0 81.7 0 64zM192 192c0-17.7 14.3-32 32-32l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32zm32 96l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zM0 448c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32zM127.8 268.6L25.8 347.9C15.3 356.1 0 348.6 0 335.3L0 176.7c0-13.3 15.3-20.8 25.8-12.6l101.9 79.3c8.2 6.4 8.2 18.9 0 25.3z"/></svg>',indeterminate:'<svg part="indeterminate-icon" class="icon" viewBox="0 0 16 16"><g stroke="none" stroke-width="1" fill="none" fill-rule="evenodd" stroke-linecap="round"><g stroke="currentColor" stroke-width="2"><g transform="translate(2.285714 6.857143)"><path d="M10.2857143,1.14285714 L1.14285714,1.14285714"/></g></g></g></svg>',italic:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 64c0-17.7 14.3-32 32-32l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-58.7 0-133.3 320 64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l58.7 0 133.3-320-64 0c-17.7 0-32-14.3-32-32z"/></svg>',link:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M419.5 96c-16.6 0-32.7 4.5-46.8 12.7-15.8-16-34.2-29.4-54.5-39.5 28.2-24 64.1-37.2 101.3-37.2 86.4 0 156.5 70 156.5 156.5 0 41.5-16.5 81.3-45.8 110.6l-71.1 71.1c-29.3 29.3-69.1 45.8-110.6 45.8-86.4 0-156.5-70-156.5-156.5 0-1.5 0-3 .1-4.5 .5-17.7 15.2-31.6 32.9-31.1s31.6 15.2 31.1 32.9c0 .9 0 1.8 0 2.6 0 51.1 41.4 92.5 92.5 92.5 24.5 0 48-9.7 65.4-27.1l71.1-71.1c17.3-17.3 27.1-40.9 27.1-65.4 0-51.1-41.4-92.5-92.5-92.5zM275.2 173.3c-1.9-.8-3.8-1.9-5.5-3.1-12.6-6.5-27-10.2-42.1-10.2-24.5 0-48 9.7-65.4 27.1L91.1 258.2c-17.3 17.3-27.1 40.9-27.1 65.4 0 51.1 41.4 92.5 92.5 92.5 16.5 0 32.6-4.4 46.7-12.6 15.8 16 34.2 29.4 54.6 39.5-28.2 23.9-64 37.2-101.3 37.2-86.4 0-156.5-70-156.5-156.5 0-41.5 16.5-81.3 45.8-110.6l71.1-71.1c29.3-29.3 69.1-45.8 110.6-45.8 86.6 0 156.5 70.6 156.5 156.9 0 1.3 0 2.6 0 3.9-.4 17.7-15.1 31.6-32.8 31.2s-31.6-15.1-31.2-32.8c0-.8 0-1.5 0-2.3 0-33.7-18-63.3-44.8-79.6z"/></svg>',"link-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-122-122c4.2-3.4 8.3-7.1 12.1-10.9l71.1-71.1c29.3-29.3 45.8-69.1 45.8-110.6 0-86.4-70-156.5-156.5-156.5-37.3 0-73.1 13.3-101.3 37.2 20.3 10.1 38.7 23.5 54.5 39.5 14.1-8.3 30.2-12.7 46.8-12.7 51.1 0 92.5 41.4 92.5 92.5 0 24.5-9.7 48-27.1 65.4l-71.1 71.1c-3.9 3.9-8.1 7.4-12.6 10.5l-47.5-47.5c16.5-.9 29.7-14.4 30.2-31.1 0-1.3 0-2.6 0-3.9 0-86.3-69.9-156.9-156.5-156.9-19.2 0-37.9 3.5-55.5 10.2L41-24.9zM225.9 160c.6 0 1.1 0 1.7 0 15.1 0 29.5 3.7 42.1 10.2 1.8 1.2 3.6 2.3 5.5 3.1 26.8 16.3 44.8 45.9 44.8 79.6 0 .4 0 .8 0 1.2L225.9 160zM346.2 416L192 261.8c1.2 84.6 69.6 152.9 154.1 154.1zM139.7 209.5l-45.3-45.3-48.6 48.6c-29.3 29.3-45.8 69.1-45.8 110.6 0 86.4 70 156.5 156.5 156.5 37.2 0 73.1-13.3 101.3-37.2-20.3-10.1-38.8-23.5-54.6-39.5-14 8.2-30.1 12.6-46.7 12.6-51.1 0-92.5-41.4-92.5-92.5 0-24.5 9.7-48 27.1-65.4l48.6-48.6z"/></svg>',"list-ol":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 72C0 58.8 10.7 48 24 48l48 0c13.3 0 24 10.7 24 24l0 104 24 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-96 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l24 0 0-80-24 0C10.7 96 0 85.3 0 72zM30.4 301.2C41.8 292.6 55.7 288 70 288l4.9 0c33.7 0 61.1 27.4 61.1 61.1 0 19.6-9.4 37.9-25.2 49.4l-24 17.5 33.2 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-90.7 0C13.1 464 0 450.9 0 434.7 0 425.3 4.5 416.5 12.1 411l70.5-51.3c3.4-2.5 5.4-6.4 5.4-10.6 0-7.2-5.9-13.1-13.1-13.1L70 336c-3.9 0-7.7 1.3-10.8 3.6L38.4 355.2c-10.6 8-25.6 5.8-33.6-4.8S-1 324.8 9.6 316.8l20.8-15.6zM224 64l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zm0 160l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zm0 160l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32z"/></svg>',"list-ul":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 144a48 48 0 1 0 0-96 48 48 0 1 0 0 96zM192 64c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L192 64zm0 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-288 0zm0 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-288 0zM48 464a48 48 0 1 0 0-96 48 48 0 1 0 0 96zM96 256a48 48 0 1 0 -96 0 48 48 0 1 0 96 0z"/></svg>',"magnifying-glass":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM208 352a144 144 0 1 0 0-288 144 144 0 1 0 0 288z"/></svg>',"magnifying-glass-minus":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2026 Fonticons, Inc. --><path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM136 184c-13.3 0-24 10.7-24 24s10.7 24 24 24l144 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-144 0z"/></svg>',"magnifying-glass-plus":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2026 Fonticons, Inc. --><path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM208 112c-13.3 0-24 10.7-24 24l0 48-48 0c-13.3 0-24 10.7-24 24s10.7 24 24 24l48 0 0 48c0 13.3 10.7 24 24 24s24-10.7 24-24l0-48 48 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-48 0 0-48c0-13.3-10.7-24-24-24z"/></svg>',minus:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M0 256c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32z"/></svg>',outdent:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M.4 64c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-384 0C14.8 96 .4 81.7 .4 64zm192 128c0-17.7 14.3-32 32-32l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32zm32 96l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zM.4 448c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-384 0c-17.7 0-32-14.3-32-32zM.7 268.6c-8.2-6.4-8.2-18.9 0-25.3l101.9-79.3c10.5-8.2 25.8-.7 25.8 12.6l0 158.6c0 13.3-15.3 20.8-25.8 12.6L.7 268.6z"/></svg>',palette:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M512 256c0 .9 0 1.8 0 2.7-.4 36.5-33.6 61.3-70.1 61.3L344 320c-26.5 0-48 21.5-48 48 0 3.4 .4 6.7 1 9.9 2.1 10.2 6.5 20 10.8 29.9 6.1 13.8 12.1 27.5 12.1 42 0 31.8-21.6 60.7-53.4 62-3.5 .1-7 .2-10.6 .2-141.4 0-256-114.6-256-256S114.6 0 256 0 512 114.6 512 256zM128 288a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm0-96a32 32 0 1 0 0-64 32 32 0 1 0 0 64zM288 96a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm96 96a32 32 0 1 0 0-64 32 32 0 1 0 0 64z"/></svg>',paragraph:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M160 0L416 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-32 0 0 416c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-416-48 0 0 416c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-160-48 0C71.6 320 0 248.4 0 160S71.6 0 160 0z"/></svg>',paste:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M64 0C28.7 0 0 28.7 0 64L0 384c0 35.3 28.7 64 64 64l112 0 0-224c0-61.9 50.1-112 112-112l64 0 0-48c0-35.3-28.7-64-64-64L64 0zM248 112l-144 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l144 0c13.3 0 24 10.7 24 24s-10.7 24-24 24zm40 48c-35.3 0-64 28.7-64 64l0 224c0 35.3 28.7 64 64 64l160 0c35.3 0 64-28.7 64-64l0-165.5c0-17-6.7-33.3-18.7-45.3l-58.5-58.5c-12-12-28.3-18.7-45.3-18.7L288 160z"/></svg>',pause:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M48 32C21.5 32 0 53.5 0 80L0 432c0 26.5 21.5 48 48 48l64 0c26.5 0 48-21.5 48-48l0-352c0-26.5-21.5-48-48-48L48 32zm224 0c-26.5 0-48 21.5-48 48l0 352c0 26.5 21.5 48 48 48l64 0c26.5 0 48-21.5 48-48l0-352c0-26.5-21.5-48-48-48l-64 0z"/></svg>',"picture-in-picture":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M448 32c35.3 0 64 28.7 64 64l0 112-64 0 0-112-384 0 0 320 144 0 0 64-144 0-6.5-.3c-30.1-3.1-54.1-27-57.1-57.1L0 416 0 96C0 62.9 25.2 35.6 57.5 32.3L64 32 448 32zm16 224c26.5 0 48 21.5 48 48l0 128c0 26.5-21.5 48-48 48l-160 0c-26.5 0-48-21.5-48-48l0-128c0-26.5 21.5-48 48-48l160 0z"/></svg>',play:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M91.2 36.9c-12.4-6.8-27.4-6.5-39.6 .7S32 57.9 32 72l0 368c0 14.1 7.5 27.2 19.6 34.4s27.2 7.5 39.6 .7l336-184c12.8-7 20.8-20.5 20.8-35.1s-8-28.1-20.8-35.1l-336-184z"/></svg>',"play-circle":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zM188.3 147.1c-7.6 4.2-12.3 12.3-12.3 20.9l0 176c0 8.7 4.7 16.7 12.3 20.9s16.8 4.1 24.3-.5l144-88c7.1-4.4 11.5-12.1 11.5-20.5s-4.4-16.1-11.5-20.5l-144-88c-7.4-4.5-16.7-4.7-24.3-.5z"/></svg>',plus:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M352 128C352 110.3 337.7 96 320 96C302.3 96 288 110.3 288 128L288 288L128 288C110.3 288 96 302.3 96 320C96 337.7 110.3 352 128 352L288 352L288 512C288 529.7 302.3 544 320 544C337.7 544 352 529.7 352 512L352 352L512 352C529.7 352 544 337.7 544 320C544 302.3 529.7 288 512 288L352 288L352 128z"/></svg>',"quote-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 216C0 149.7 53.7 96 120 96l8 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-8 0c-30.9 0-56 25.1-56 56l0 8 64 0c35.3 0 64 28.7 64 64l0 64c0 35.3-28.7 64-64 64l-64 0c-35.3 0-64-28.7-64-64L0 216zm256 0c0-66.3 53.7-120 120-120l8 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-8 0c-30.9 0-56 25.1-56 56l0 8 64 0c35.3 0 64 28.7 64 64l0 64c0 35.3-28.7 64-64 64l-64 0c-35.3 0-64-28.7-64-64l0-136z"/></svg>',"rotate-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M24 192l144 0c9.7 0 18.5-5.8 22.2-14.8s1.7-19.3-5.2-26.2l-46.7-46.7c75.3-58.6 184.3-53.3 253.5 15.9 75 75 75 196.5 0 271.5s-196.5 75-271.5 0c-10.2-10.2-19-21.3-26.4-33-9.5-14.9-29.3-19.3-44.2-9.8s-19.3 29.3-9.8 44.2C49.7 408.7 61.4 423.5 75 437 175 537 337 537 437 437S537 175 437 75C342.8-19.3 193.3-24.7 92.7 58.8L41 7C34.1 .2 23.8-1.9 14.8 1.8S0 14.3 0 24L0 168c0 13.3 10.7 24 24 24z"/></svg>',"rotate-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M488 192l-144 0c-9.7 0-18.5-5.8-22.2-14.8s-1.7-19.3 5.2-26.2l46.7-46.7c-75.3-58.6-184.3-53.3-253.5 15.9-75 75-75 196.5 0 271.5s196.5 75 271.5 0c8.2-8.2 15.5-16.9 21.9-26.1 10.1-14.5 30.1-18 44.6-7.9s18 30.1 7.9 44.6c-8.5 12.2-18.2 23.8-29.1 34.7-100 100-262.1 100-362 0S-25 175 75 75c94.3-94.3 243.7-99.6 344.3-16.2L471 7c6.9-6.9 17.2-8.9 26.2-5.2S512 14.3 512 24l0 144c0 13.3-10.7 24-24 24z"/></svg>',star:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M309.5-18.9c-4.1-8-12.4-13.1-21.4-13.1s-17.3 5.1-21.4 13.1L193.1 125.3 33.2 150.7c-8.9 1.4-16.3 7.7-19.1 16.3s-.5 18 5.8 24.4l114.4 114.5-25.2 159.9c-1.4 8.9 2.3 17.9 9.6 23.2s16.9 6.1 25 2L288.1 417.6 432.4 491c8 4.1 17.7 3.3 25-2s11-14.2 9.6-23.2L441.7 305.9 556.1 191.4c6.4-6.4 8.6-15.8 5.8-24.4s-10.1-14.9-19.1-16.3L383 125.3 309.5-18.9z"/></svg>',strikethrough:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M96 157.5C96 88.2 152.2 32 221.5 32L368 32c17.7 0 32 14.3 32 32s-14.3 32-32 32L221.5 96c-34 0-61.5 27.5-61.5 61.5 0 31 23.1 57.2 53.9 61l44.1 5.5 222 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32s14.3-32 32-32l83.1 0C103 204.6 96 181.8 96 157.5zM349.2 336l65.5 0c.9 6.1 1.4 12.2 1.4 18.5 0 69.3-56.2 125.5-125.5 125.5L144 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l146.5 0c34 0 61.5-27.5 61.5-61.5 0-6.4-1-12.7-2.8-18.5z"/></svg>',subscript:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M96 64C78.3 64 64 78.3 64 96s14.3 32 32 32l15.3 0 89.6 128-89.6 128-15.3 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l32 0c10.4 0 20.2-5.1 26.2-13.6L240 311.8 325.8 434.4c6 8.6 15.8 13.6 26.2 13.6l32 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-15.3 0-89.6-128 89.6-128 15.3 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-32 0c-10.4 0-20.2 5.1-26.2 13.6L240 200.2 154.2 77.6C148.2 69.1 138.4 64 128 64L96 64zM544 320c0-11.1-5.7-21.4-15.2-27.2s-21.2-6.4-31.1-1.4l-32 16c-15.8 7.9-22.2 27.1-14.3 42.9 5.6 11.2 16.9 17.7 28.6 17.7l0 80c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l0-128z"/></svg>',superscript:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M544 32c0-11.1-5.7-21.4-15.2-27.2s-21.2-6.4-31.1-1.4l-32 16C449.9 27.3 443.5 46.5 451.4 62.3 457 73.5 468.3 80 480 80l0 80c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l0-128zM96 64C78.3 64 64 78.3 64 96s14.3 32 32 32l15.3 0 89.6 128-89.6 128-15.3 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l32 0c10.4 0 20.2-5.1 26.2-13.6L240 311.8 325.8 434.4c6 8.6 15.8 13.6 26.2 13.6l32 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-15.3 0-89.6-128 89.6-128 15.3 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-32 0c-10.4 0-20.2 5.1-26.2 13.6L240 200.2 154.2 77.6C148.2 69.1 138.4 64 128 64L96 64z"/></svg>',table:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M384 32c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64l-320 0-6.5-.3C25.2 476.4 0 449.1 0 416L0 96C0 60.7 28.7 32 64 32l320 0zM64 320l0 96 128 0 0-96-128 0zm192 0l0 96 128 0 0-96-128 0zM64 256l128 0 0-96-128 0 0 96zm192 0l128 0 0-96-128 0 0 96z"/></svg>',"table-cells":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M384 96l0 64-64 0 0-64 64 0zm0 128l0 64-64 0 0-64 64 0zm0 128l0 64-64 0 0-64 64 0zM256 288l-64 0 0-64 64 0 0 64zm-64 64l64 0 0 64-64 0 0-64zm-64-64l-64 0 0-64 64 0 0 64zM64 352l64 0 0 64-64 0 0-64zm0-192l0-64 64 0 0 64-64 0zm128 0l0-64 64 0 0 64-64 0zM64 32C28.7 32 0 60.7 0 96L0 416c0 35.3 28.7 64 64 64l320 0c35.3 0 64-28.7 64-64l0-320c0-35.3-28.7-64-64-64L64 32z"/></svg>',"table-cells-large":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M384 96l-128 0 0 128 128 0 0-128zm64 128l0 192c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96C0 60.7 28.7 32 64 32l320 0c35.3 0 64 28.7 64 64l0 128zM64 288l0 128 128 0 0-128-128 0zm128-64l0-128-128 0 0 128 128 0zm64 64l0 128 128 0 0-128-128 0z"/></svg>',"table-columns":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 96C0 60.7 28.7 32 64 32l320 0c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96zm64 64l0 256 128 0 0-256-128 0zm320 0l-128 0 0 256 128 0 0-256z"/></svg>',"text-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9L322.7 256.9 368.2 96 471 96 465 120.2c-4.3 17.1 6.1 34.5 23.3 38.8s34.5-6.1 38.8-23.3l11-44.1C545.6 61.3 522.7 32 491.5 32l-319 0c-19.8 0-37.3 12.1-44.5 30.1l-87-87zM180.4 114.5l4.6-18.5 116.7 0-30.8 109-90.5-90.5zM241 310.8L211.3 416 160 416c-17.7 0-32 14.3-32 32s14.3 32 32 32l160 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-42.2 0 15.1-53.3-51.9-51.9z"/></svg>',thumbtack:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 32C32 14.3 46.3 0 64 0L320 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-29.5 0 10.3 134.1c37.1 21.2 65.8 56.4 78.2 99.7l3.8 13.4c2.8 9.7 .8 20-5.2 28.1S362 352 352 352L32 352c-10 0-19.5-4.7-25.5-12.7s-8-18.4-5.2-28.1L5 297.8c12.4-43.3 41-78.5 78.2-99.7L93.5 64 64 64C46.3 64 32 49.7 32 32zM160 400l64 0 0 112c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-112z"/></svg>',trash:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M136.7 5.9L128 32 32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-96 0-8.7-26.1C306.9-7.2 294.7-16 280.9-16L167.1-16c-13.8 0-26 8.8-30.4 21.9zM416 144L32 144 53.1 467.1C54.7 492.4 75.7 512 101 512L347 512c25.3 0 46.3-19.6 47.9-44.9L416 144z"/></svg>',underline:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 32C0 14.3 14.3 0 32 0L96 0c17.7 0 32 14.3 32 32S113.7 64 96 64l0 160c0 53 43 96 96 96s96-43 96-96l0-160c-17.7 0-32-14.3-32-32S270.3 0 288 0l64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l0 160c0 88.4-71.6 160-160 160S32 312.4 32 224L32 64C14.3 64 0 49.7 0 32zM0 480c0-17.7 14.3-32 32-32l320 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 512c-17.7 0-32-14.3-32-32z"/></svg>',"up-down":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M406.6 502.6l96-96c9.2-9.2 11.9-22.9 6.9-34.9S492.9 352 480 352l-64 0 0-320c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 320-64 0c-12.9 0-24.6 7.8-29.6 19.8s-2.2 25.7 6.9 34.9l96 96c12.5 12.5 32.8 12.5 45.3 0zM150.6 9.4c-12.5-12.5-32.8-12.5-45.3 0l-96 96c-9.2 9.2-11.9 22.9-6.9 34.9S19.1 160 32 160l64 0 0 320c0 17.7 14.3 32 32 32s32-14.3 32-32l0-320 64 0c12.9 0 24.6-7.8 29.6-19.8s2.2-25.7-6.9-34.9l-96-96z"/></svg>',upload:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M352 173.3L352 384C352 401.7 337.7 416 320 416C302.3 416 288 401.7 288 384L288 173.3L246.6 214.7C234.1 227.2 213.8 227.2 201.3 214.7C188.8 202.2 188.8 181.9 201.3 169.4L297.3 73.4C309.8 60.9 330.1 60.9 342.6 73.4L438.6 169.4C451.1 181.9 451.1 202.2 438.6 214.7C426.1 227.2 405.8 227.2 393.3 214.7L352 173.3zM320 464C364.2 464 400 428.2 400 384L480 384C515.3 384 544 412.7 544 448L544 480C544 515.3 515.3 544 480 544L160 544C124.7 544 96 515.3 96 480L96 448C96 412.7 124.7 384 160 384L240 384C240 428.2 275.8 464 320 464zM464 488C477.3 488 488 477.3 488 464C488 450.7 477.3 440 464 440C450.7 440 440 450.7 440 464C440 477.3 450.7 488 464 488z"/></svg>',user:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M224 248a120 120 0 1 0 0-240 120 120 0 1 0 0 240zm-29.7 56C95.8 304 16 383.8 16 482.3 16 498.7 29.3 512 45.7 512l356.6 0c16.4 0 29.7-13.3 29.7-29.7 0-98.5-79.8-178.3-178.3-178.3l-59.4 0z"/></svg>',volume:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM441.1 107c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C443.3 170.7 464 210.9 464 256s-20.7 85.3-53.2 111.8c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5c43.2-35.2 70.9-88.9 70.9-149s-27.7-113.8-70.9-149zm-60.5 74.5c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C361.1 227.6 368 241 368 256s-6.9 28.4-17.7 37.3c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5C402.1 312.9 416 286.1 416 256s-13.9-56.9-35.5-74.5z"/></svg>',"volume-low":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM380.6 181.5c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C361.1 227.6 368 241 368 256s-6.9 28.4-17.7 37.3c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5C402.1 312.9 416 286.1 416 256s-13.9-56.9-35.5-74.5z"/></svg>',"volume-xmark":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM367 175c-9.4 9.4-9.4 24.6 0 33.9l47 47-47 47c-9.4 9.4-9.4 24.6 0 33.9s24.6 9.4 33.9 0l47-47 47 47c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-47-47 47-47c9.4-9.4 9.4-24.6 0-33.9s-24.6-9.4-33.9 0l-47 47-47-47c-9.4-9.4-24.6-9.4-33.9 0z"/></svg>',xmark:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M55.1 73.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L147.2 256 9.9 393.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192.5 301.3 329.9 438.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.8 256 375.1 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192.5 210.7 55.1 73.4z"/></svg>'},regular:{calendar:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M216 64C229.3 64 240 74.7 240 88L240 128L400 128L400 88C400 74.7 410.7 64 424 64C437.3 64 448 74.7 448 88L448 128L480 128C515.3 128 544 156.7 544 192L544 480C544 515.3 515.3 544 480 544L160 544C124.7 544 96 515.3 96 480L96 192C96 156.7 124.7 128 160 128L192 128L192 88C192 74.7 202.7 64 216 64zM216 176L160 176C151.2 176 144 183.2 144 192L144 240L496 240L496 192C496 183.2 488.8 176 480 176L216 176zM144 288L144 480C144 488.8 151.2 496 160 496L480 496C488.8 496 496 488.8 496 480L496 288L144 288z"/></svg>',"circle-question":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M464 256a208 208 0 1 0 -416 0 208 208 0 1 0 416 0zM0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zm256-80c-17.7 0-32 14.3-32 32 0 13.3-10.7 24-24 24s-24-10.7-24-24c0-44.2 35.8-80 80-80s80 35.8 80 80c0 47.2-36 67.2-56 74.5l0 3.8c0 13.3-10.7 24-24 24s-24-10.7-24-24l0-8.1c0-20.5 14.8-35.2 30.1-40.2 6.4-2.1 13.2-5.5 18.2-10.3 4.3-4.2 7.7-10 7.7-19.6 0-17.7-14.3-32-32-32zM224 368a32 32 0 1 1 64 0 32 32 0 1 1 -64 0z"/></svg>',"circle-xmark":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M256 48a208 208 0 1 1 0 416 208 208 0 1 1 0-416zm0 464a256 256 0 1 0 0-512 256 256 0 1 0 0 512zM167 167c-9.4 9.4-9.4 24.6 0 33.9l55 55-55 55c-9.4 9.4-9.4 24.6 0 33.9s24.6 9.4 33.9 0l55-55 55 55c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-55-55 55-55c9.4-9.4 9.4-24.6 0-33.9s-24.6-9.4-33.9 0l-55 55-55-55c-9.4-9.4-24.6-9.4-33.9 0z"/></svg>',clock:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M528 320C528 434.9 434.9 528 320 528C205.1 528 112 434.9 112 320C112 205.1 205.1 112 320 112C434.9 112 528 205.1 528 320zM64 320C64 461.4 178.6 576 320 576C461.4 576 576 461.4 576 320C576 178.6 461.4 64 320 64C178.6 64 64 178.6 64 320zM296 184L296 320C296 328 300 335.5 306.7 340L402.7 404C413.7 411.4 428.6 408.4 436 397.3C443.4 386.2 440.4 371.4 429.3 364L344 307.2L344 184C344 170.7 333.3 160 320 160C306.7 160 296 170.7 296 184z"/></svg>',copy:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M384 336l-192 0c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l133.5 0c4.2 0 8.3 1.7 11.3 4.7l58.5 58.5c3 3 4.7 7.1 4.7 11.3L400 320c0 8.8-7.2 16-16 16zM192 384l192 0c35.3 0 64-28.7 64-64l0-197.5c0-17-6.7-33.3-18.7-45.3L370.7 18.7C358.7 6.7 342.5 0 325.5 0L192 0c-35.3 0-64 28.7-64 64l0 256c0 35.3 28.7 64 64 64zM64 128c-35.3 0-64 28.7-64 64L0 448c0 35.3 28.7 64 64 64l192 0c35.3 0 64-28.7 64-64l0-16-48 0 0 16c0 8.8-7.2 16-16 16L64 464c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l16 0 0-48-16 0z"/></svg>',eye:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M288 80C222.8 80 169.2 109.6 128.1 147.7 89.6 183.5 63 226 49.4 256 63 286 89.6 328.5 128.1 364.3 169.2 402.4 222.8 432 288 432s118.8-29.6 159.9-67.7C486.4 328.5 513 286 526.6 256 513 226 486.4 183.5 447.9 147.7 406.8 109.6 353.2 80 288 80zM95.4 112.6C142.5 68.8 207.2 32 288 32s145.5 36.8 192.6 80.6c46.8 43.5 78.1 95.4 93 131.1 3.3 7.9 3.3 16.7 0 24.6-14.9 35.7-46.2 87.7-93 131.1-47.1 43.7-111.8 80.6-192.6 80.6S142.5 443.2 95.4 399.4c-46.8-43.5-78.1-95.4-93-131.1-3.3-7.9-3.3-16.7 0-24.6 14.9-35.7 46.2-87.7 93-131.1zM288 336c44.2 0 80-35.8 80-80 0-29.6-16.1-55.5-40-69.3-1.4 59.7-49.6 107.9-109.3 109.3 13.8 23.9 39.7 40 69.3 40zm-79.6-88.4c2.5 .3 5 .4 7.6 .4 35.3 0 64-28.7 64-64 0-2.6-.2-5.1-.4-7.6-37.4 3.9-67.2 33.7-71.1 71.1zm45.6-115c10.8-3 22.2-4.5 33.9-4.5 8.8 0 17.5 .9 25.8 2.6 .3 .1 .5 .1 .8 .2 57.9 12.2 101.4 63.7 101.4 125.2 0 70.7-57.3 128-128 128-61.6 0-113-43.5-125.2-101.4-1.8-8.6-2.8-17.5-2.8-26.6 0-11 1.4-21.8 4-32 .2-.7 .3-1.3 .5-1.9 11.9-43.4 46.1-77.6 89.5-89.5z"/></svg>',"eye-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-96.4-96.4c2.7-2.4 5.4-4.8 8-7.2 46.8-43.5 78.1-95.4 93-131.1 3.3-7.9 3.3-16.7 0-24.6-14.9-35.7-46.2-87.7-93-131.1-47.1-43.7-111.8-80.6-192.6-80.6-56.8 0-105.6 18.2-146 44.2L41-24.9zM176.9 111.1c32.1-18.9 69.2-31.1 111.1-31.1 65.2 0 118.8 29.6 159.9 67.7 38.5 35.7 65.1 78.3 78.6 108.3-13.6 30-40.2 72.5-78.6 108.3-3.1 2.8-6.2 5.6-9.4 8.4L393.8 328c14-20.5 22.2-45.3 22.2-72 0-70.7-57.3-128-128-128-26.7 0-51.5 8.2-72 22.2l-39.1-39.1zm182 182l-108-108c11.1-5.8 23.7-9.1 37.1-9.1 44.2 0 80 35.8 80 80 0 13.4-3.3 26-9.1 37.1zM103.4 173.2l-34-34c-32.6 36.8-55 75.8-66.9 104.5-3.3 7.9-3.3 16.7 0 24.6 14.9 35.7 46.2 87.7 93 131.1 47.1 43.7 111.8 80.6 192.6 80.6 37.3 0 71.2-7.9 101.5-20.6L352.2 422c-20 6.4-41.4 10-64.2 10-65.2 0-118.8-29.6-159.9-67.7-38.5-35.7-65.1-78.3-78.6-108.3 10.4-23.1 28.6-53.6 54-82.8z"/></svg>',star:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M288.1-32c9 0 17.3 5.1 21.4 13.1L383 125.3 542.9 150.7c8.9 1.4 16.3 7.7 19.1 16.3s.5 18-5.8 24.4L441.7 305.9 467 465.8c1.4 8.9-2.3 17.9-9.6 23.2s-17 6.1-25 2L288.1 417.6 143.8 491c-8 4.1-17.7 3.3-25-2s-11-14.2-9.6-23.2L134.4 305.9 20 191.4c-6.4-6.4-8.6-15.8-5.8-24.4s10.1-14.9 19.1-16.3l159.9-25.4 73.6-144.2c4.1-8 12.4-13.1 21.4-13.1zm0 76.8L230.3 158c-3.5 6.8-10 11.6-17.6 12.8l-125.5 20 89.8 89.9c5.4 5.4 7.9 13.1 6.7 20.7l-19.8 125.5 113.3-57.6c6.8-3.5 14.9-3.5 21.8 0l113.3 57.6-19.8-125.5c-1.2-7.6 1.3-15.3 6.7-20.7l89.8-89.9-125.5-20c-7.6-1.2-14.1-6-17.6-12.8L288.1 44.8z"/></svg>'}},Ia=new Map,yu={name:"system",resolver:(t,e="classic",o="solid")=>{let n=a=>{let l=a?.[o]?.[t]??(Tn[o]??Tn.solid)[t]??Tn.regular[t]??Tn.regular["circle-question"];return l?vu(l):""},i=Fr(t,io(),Mn()),r=Pa[i];if(!r)return n();let s=Ia.get(i);return s||(s=r().then(a=>a.default,()=>{}),Ia.set(i,s)),s.then(n)},mutator:t=>{t.hasAttribute("fill")||t.setAttribute("fill","currentColor")}},Rn=yu;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var yi=[za,Rn],Br=new Set;function Dr(t){Br.add(t)}function Nr(t){Br.delete(t)}function _n(t){return yi.find(e=>e.name===t)}function xi(t,e){Fa(t),yi.push({name:t,resolver:e.resolver,mutator:e.mutator,spriteSheet:e.spriteSheet}),Br.forEach(o=>{o.library===t&&o.setIcon()})}function Fa(t){yi=yi.filter(e=>e.name!==t)}/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var{I:K1}=aa;var Ba=(t,e)=>e===void 0?t?._$litType$!==void 0:t?._$litType$===e;var Da=t=>t.strings===void 0;var xu={},Na=(t,e=xu)=>t._$AH=e;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var On=Symbol(),ki=Symbol(),Hr,Vr=new Map,It=class extends yt{constructor(){super(...arguments),this.svg=null,this.autoWidth=!1,this.swapOpacity=!1,this.label="",this.library="default",this.rotate=0,this.resolveIcon=async(t,e)=>{let o;if(e?.spriteSheet){this.hasUpdated||await this.updateComplete,this.svg=Z`<svg part="svg">
        <use part="use" href="${t}"></use>
      </svg>`,await this.updateComplete;let n=this.shadowRoot.querySelector("[part='svg']");return typeof e.mutator=="function"&&e.mutator(n,this),this.svg}try{if(o=await fetch(t,{mode:"cors"}),!o.ok)return o.status===410?On:ki}catch{return ki}try{let n=document.createElement("div");n.innerHTML=await o.text();let i=n.firstElementChild;if(i?.tagName?.toLowerCase()!=="svg")return On;Hr||(Hr=new DOMParser);let s=Hr.parseFromString(i.outerHTML,"text/html").body.querySelector("svg");return s?(s.part.add("svg"),document.adoptNode(s)):On}catch{return On}}}connectedCallback(){super.connectedCallback(),Dr(this)}firstUpdated(t){super.firstUpdated(t),this.hasAttribute("rotate")&&this.style.setProperty("--rotate-angle",`${this.rotate}deg`),this.setIcon()}disconnectedCallback(){super.disconnectedCallback(),Nr(this)}async getIconSource(){let t=_n(this.library),e=this.family||io();if(this.name&&t){let o=this.canvas==="auto"||this.autoWidth,n;try{n=await t.resolver(this.name,e,this.variant,o)}catch{n=void 0}return{url:n,fromLibrary:!0}}return{url:this.src,fromLibrary:!1}}handleLabelChange(){typeof this.label=="string"&&this.label.length>0?(this.setAttribute("role","img"),this.setAttribute("aria-label",this.label),this.removeAttribute("aria-hidden")):(this.removeAttribute("role"),this.removeAttribute("aria-label"),this.setAttribute("aria-hidden","true"))}async setIcon(){let{url:t,fromLibrary:e}=await this.getIconSource(),o=e?_n(this.library):void 0;if(!t){this.svg=null;return}let n=Vr.get(t);n||(n=this.resolveIcon(t,o),Vr.set(t,n));let i=await n;i===ki&&Vr.delete(t);let r=await this.getIconSource();if(t===r.url){if(Ba(i)){this.svg=i;return}switch(i){case ki:case On:this.svg=null,this.dispatchEvent(new Aa);break;default:this.svg=i.cloneNode(!0),o?.mutator?.(this.svg,this),this.dispatchEvent(new Ma)}}}willUpdate(t){return this.style||this.setStyleProperty("--rotate-angle",`${this.rotate}deg`),super.willUpdate(t)}updated(t){super.updated(t);let e=_n(this.library);this.hasAttribute("rotate")&&this.style.setProperty("--rotate-angle",`${this.rotate}deg`);let o=this.shadowRoot?.querySelector("svg");o&&e?.mutator?.(o,this)}render(){return this.hasUpdated?this.svg:Z`<svg part="svg" width="16" height="16" viewBox="0 0 16 16"></svg>`}};It.css=Ta;h([$t()],It.prototype,"svg",2);h([x({reflect:!0})],It.prototype,"name",2);h([x({reflect:!0})],It.prototype,"family",2);h([x({reflect:!0})],It.prototype,"variant",2);h([x({reflect:!0})],It.prototype,"canvas",2);h([x({attribute:"auto-width",type:Boolean,reflect:!0})],It.prototype,"autoWidth",2);h([x({attribute:"swap-opacity",type:Boolean,reflect:!0})],It.prototype,"swapOpacity",2);h([x()],It.prototype,"src",2);h([x()],It.prototype,"label",2);h([x({reflect:!0})],It.prototype,"library",2);h([x({type:Number,reflect:!0})],It.prototype,"rotate",2);h([x({type:String,reflect:!0})],It.prototype,"flip",2);h([x({type:String,reflect:!0})],It.prototype,"animation",2);h([et("label")],It.prototype,"handleLabelChange",1);h([et(["family","name","library","variant","src","autoWidth","canvas","swapOpacity"],{waitUntilFirstUpdate:!0})],It.prototype,"setIcon",1);It=h([mt("wa-icon")],It);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ha=tt`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Va=class extends Event{constructor(){super("wa-clear",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ja=(t={})=>{let{validationElement:e,validationProperty:o}=t;e||typeof document<"u"&&"createElement"in document&&(e=Object.assign(document.createElement("input"),{required:!0})),o||(o="value");let n={observedAttributes:["required"],message:e?.validationMessage,checkValidity(i){let r={message:"",isValid:!0,invalidKeys:[]};return(i.required??i.hasAttribute("required"))&&!i[o]&&(r.message=typeof n.message=="function"?n.message(i):n.message||"",r.isValid=!1,r.invalidKeys.push("valueMissing")),r}};return n};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Xo=tt`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Yo=class extends Event{constructor(){super("wa-show",{bubbles:!0,cancelable:!0,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Jo=class extends Event{constructor(t){super("wa-hide",{bubbles:!0,cancelable:!0,composed:!0}),this.detail=t}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Qo=class extends Event{constructor(){super("wa-after-hide",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var tn=class extends Event{constructor(){super("wa-after-show",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var yo=[];function Ci(t){en(t),yo.push(t)}function en(t){for(let e=yo.length-1;e>=0;e--)if(yo[e]===t){yo.splice(e,1);break}}function Si(t){return yo.length>0&&yo[yo.length-1]===t}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Ve(t,e){return new Promise(o=>{function n(i){i.target===t&&(t.removeEventListener(e,n),o())}t.addEventListener(e,n)})}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */async function jr(t,e,o){return t.animate(e,o).finished.catch(()=>{})}async function on(t,e){t.getAnimations(),t.classList.add(e),await new Promise(n=>requestAnimationFrame(()=>n()));let o=[];for(let n of t.getAnimations())n instanceof CSSAnimation&&n.effect?.getComputedTiming().endTime!==1/0&&o.push(n.finished);await Promise.allSettled(o),t.classList.remove(e)}function Ur(t){return t=t.toString().toLowerCase(),t.indexOf("ms")>-1?parseFloat(t)||0:t.indexOf("s")>-1?(parseFloat(t)||0)*1e3:parseFloat(t)||0}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var zn=class extends Me{constructor(e){if(super(e),this.it=vt,e.type!==ae.CHILD)throw Error(this.constructor.directiveName+"() can only be used in child bindings")}render(e){if(e===vt||e==null)return this._t=void 0,this.it=e;if(e===Nt)return e;if(typeof e!="string")throw Error(this.constructor.directiveName+"() called with a non-string value");if(e===this.it)return this._t;this.it=e;let o=[e];return o.raw=o,this._t={_$litType$:this.constructor.resultType,strings:o,values:[]}}};zn.directiveName="unsafeHTML",zn.resultType=1;var Ua=eo(zn);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var at=class extends Pt{constructor(){super(...arguments),this.assumeInteractionOn=["blur","input"],this.cachedOptions=null,this.hasSlotController=new no(this,"hint","label"),this.localize=new _t(this),this.selectionOrder=new Map,this.typeToSelectString="",this.slotChangePending=!1,this.displayLabel="",this.selectedOptions=[],this.name="",this._defaultValue=null,this.size="m",this.placeholder="",this.multiple=!1,this.maxOptionsVisible=3,this.disabled=!1,this.withClear=!1,this.open=!1,this.appearance="outlined",this.pill=!1,this.label="",this.placement="bottom",this.hint="",this.withLabel=!1,this.withHint=!1,this.required=!1,this.getTag=t=>Z`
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
          data-value=${t.value}
          @wa-remove=${e=>this.handleTagRemove(e,t)}
        >
          ${t.label}
        </wa-tag>
      `,this.handleDocumentFocusIn=t=>{let e=t.composedPath();this&&!e.includes(this)&&this.hide()},this.handleDocumentKeyDown=t=>{let e=t.target,o=e.closest('[part~="clear-button"]')!==null,n=e.closest("wa-button")!==null;if(!(o||n)){if(t.key==="Escape"&&this.open&&Si(this)&&(t.preventDefault(),t.stopPropagation(),this.hide(),this.displayInput.focus({preventScroll:!0})),t.key==="Enter"||t.key===" "&&this.typeToSelectString===""){if(t.preventDefault(),t.stopImmediatePropagation(),!this.open){this.show();return}this.currentOption&&!this.currentOption.disabled&&(this.valueHasChanged=!0,this.hasInteracted=!0,this.multiple?this.toggleOptionSelection(this.currentOption):this.setSelectedOptions(this.currentOption),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.multiple||(this.hide(),this.displayInput.focus({preventScroll:!0})));return}if(["ArrowUp","ArrowDown","Home","End"].includes(t.key)){let i=this.getAllOptions(),r=i.indexOf(this.currentOption),s=Math.max(0,r);if(t.preventDefault(),!this.open&&(this.show(),this.currentOption))return;t.key==="ArrowDown"?(s=r+1,s>i.length-1&&(s=0)):t.key==="ArrowUp"?(s=r-1,s<0&&(s=i.length-1)):t.key==="Home"?s=0:t.key==="End"&&(s=i.length-1),this.setCurrentOption(i[s])}if(t.key?.length===1||t.key==="Backspace"){let i=this.getAllOptions();if(t.metaKey||t.ctrlKey||t.altKey)return;if(!this.open){if(t.key==="Backspace")return;this.show()}t.stopPropagation(),t.preventDefault(),clearTimeout(this.typeToSelectTimeout),this.typeToSelectTimeout=window.setTimeout(()=>this.typeToSelectString="",1e3),t.key==="Backspace"?this.typeToSelectString=this.typeToSelectString.slice(0,-1):this.typeToSelectString+=t.key.toLowerCase();for(let r of i)if(r.label.toLowerCase().startsWith(this.typeToSelectString)){this.setCurrentOption(r);break}}}},this.handleDocumentMouseDown=t=>{let e=t.composedPath();this&&!e.includes(this)&&this.hide()}}static get validators(){let t=[ja({validationElement:Object.assign(document.createElement("select"),{required:!0})})];return[...super.validators,...t]}get validationTarget(){return this.valueInput}set defaultValue(t){this._defaultValue=this.convertDefaultValue(t)}get defaultValue(){return this.convertDefaultValue(this._defaultValue)}rawValuesEqual(t,e){return t==null&&e==null?!0:t==null||e==null||t.length!==e.length?!1:t.every((o,n)=>o===e[n])}convertDefaultValue(t){return!(this.multiple||this.hasAttribute("multiple"))&&Array.isArray(t)&&(t=t[0]),t}set value(t){let e=this.value;t instanceof FormData&&(t=t.getAll(this.name)),t!=null&&!Array.isArray(t)&&(t=[t]);let o=this._value;this._value=t??null,this.rawValuesEqual(o,this._value)||(this.valueHasChanged=!0,this.requestUpdate("value",e))}get value(){let t=this._value??this.defaultValue??null;t!=null&&(t=Array.isArray(t)?t:[t]),this.optionValues=new Set(this.getAllOptions().filter(o=>!o.disabled).map(o=>o.value));let e=t;return t!=null&&(e=t.filter(o=>this.optionValues.has(o)),e=this.multiple?e:e[0],e=e??null),e}handleSizeChange(){Te(this.localName,this.size)}connectedCallback(){super.connectedCallback(),this.processSlotChange(),this.open=!1}disconnectedCallback(){super.disconnectedCallback(),this.removeOpenListeners(),this.cachedOptions=null}updateDefaultValue(){let e=this.getAllOptions().filter(o=>o.hasAttribute("selected")||o.defaultSelected);if(e.length>0){let o=e.map(n=>n.value);this._defaultValue=this.multiple?o:o[0]}this.hasAttribute("value")&&(this._defaultValue=this.getAttribute("value")||null)}addOpenListeners(){document.addEventListener("focusin",this.handleDocumentFocusIn),document.addEventListener("keydown",this.handleDocumentKeyDown),document.addEventListener("mousedown",this.handleDocumentMouseDown),Ci(this),this.getRootNode()!==document&&this.getRootNode().addEventListener("focusin",this.handleDocumentFocusIn)}removeOpenListeners(){document.removeEventListener("focusin",this.handleDocumentFocusIn),document.removeEventListener("keydown",this.handleDocumentKeyDown),document.removeEventListener("mousedown",this.handleDocumentMouseDown),en(this),this.getRootNode()!==document&&this.getRootNode().removeEventListener("focusin",this.handleDocumentFocusIn)}handleFocus(){this.displayInput.setSelectionRange(0,0)}handleLabelClick(){this.displayInput.focus()}handleComboboxClick(t){t.preventDefault()}handleComboboxMouseDown(t){let o=t.composedPath().some(n=>n instanceof Element&&n.tagName.toLowerCase()==="wa-button");this.disabled||o||(t.preventDefault(),this.displayInput.focus({preventScroll:!0}),this.open=!this.open)}handleComboboxKeyDown(t){t.stopPropagation(),this.handleDocumentKeyDown(t)}handleClearClick(t){t.stopPropagation(),this.hasInteracted=!0,this.valueHasChanged=!0,this.value!==null&&(this.displayLabel="",this.selectionOrder.clear(),this.setSelectedOptions([]),this.displayInput.focus({preventScroll:!0}),this.updateComplete.then(()=>{this.dispatchEvent(new Va),this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}))}handleClearMouseDown(t){t.stopPropagation(),t.preventDefault()}handleOptionClick(t){let o=t.target.closest("wa-option");o&&!o.disabled&&(this.hasInteracted=!0,this.valueHasChanged=!0,this.multiple?this.toggleOptionSelection(o):this.setSelectedOptions(o),this.updateComplete.then(()=>this.displayInput.focus({preventScroll:!0})),this.requestUpdate("value"),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.multiple||(this.hide(),this.displayInput.focus({preventScroll:!0})))}handleDefaultSlotChange(){this.slotChangePending||(this.slotChangePending=!0,queueMicrotask(()=>{this.slotChangePending=!1,this.processSlotChange()}))}processSlotChange(){if(customElements.get("wa-option")||customElements.whenDefined("wa-option").then(()=>this.handleDefaultSlotChange()),this.didSSR&&!this.hasUpdated){this.updateComplete.then(()=>{this.handleDefaultSlotChange()});return}this.cachedOptions=null;let t=this.getAllOptions();this.updateDefaultValue();let e=this.value;if(e==null||!this.valueHasChanged&&!this.hasInteracted){this.selectionChanged();return}Array.isArray(e)||(e=[e]);let o=t.filter(n=>e.includes(n.value));this.setSelectedOptions(o)}handleTagRemove(t,e){if(t.stopPropagation(),this.disabled)return;this.hasInteracted=!0,this.valueHasChanged=!0;let o=e;if(!o){let n=t.target.closest("wa-tag[data-value]");if(n){let i=n.dataset.value;o=this.selectedOptions.find(r=>r.value===i)}}o&&(this.toggleOptionSelection(o,!1),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}))}getAllOptions(){return this.cachedOptions?this.cachedOptions:this?.querySelectorAll?(this.cachedOptions=[...this.querySelectorAll("wa-option")],this.cachedOptions):[]}getFirstOption(){return this.querySelector("wa-option")}setCurrentOption(t){this.getAllOptions().forEach(o=>{o.current=!1,o.tabIndex=-1}),t&&(this.currentOption=t,t.current=!0,t.tabIndex=0,t.focus({preventScroll:!0}),this.open&&!this.listbox.hidden&&wo(t,this.listbox,"vertical","auto"))}setSelectedOptions(t){let e=this.getAllOptions(),o=Array.isArray(t)?t:[t];e.forEach(n=>{o.includes(n)||(n.selected=!1)}),o.length&&o.forEach(n=>n.selected=!0),this.selectionChanged()}toggleOptionSelection(t,e){e===!0||e===!1?t.selected=e:t.selected=!t.selected,this.selectionChanged()}selectionChanged(){let e=this.getAllOptions().filter(s=>{if(!this.hasInteracted&&!this.valueHasChanged){let a=this.defaultValue,l=Array.isArray(a)?a:[a];return s.hasAttribute("selected")||s.defaultSelected||s.selected||l?.includes(s.value)}return s.selected}),o=new Set(e.map(s=>s.value));for(let s of this.selectionOrder.keys())o.has(s)||this.selectionOrder.delete(s);let i=(this.selectionOrder.size>0?Math.max(...this.selectionOrder.values()):-1)+1;for(let s of e)this.selectionOrder.has(s.value)||this.selectionOrder.set(s.value,i++);this.selectedOptions=e.sort((s,a)=>{let l=this.selectionOrder.get(s.value)??0,c=this.selectionOrder.get(a.value)??0;return l-c});let r=new Set(this.selectedOptions.map(s=>s.value));if(r.size>0||this._value){let s=this._value;if(this._value==null){let a=this.defaultValue??[];this._value=Array.isArray(a)?a:[a]}this._value=this._value?.filter(a=>!this.optionValues?.has(a))??null,this._value?.unshift(...r),this.requestUpdate("value",s)}if(this.multiple)this.placeholder&&!this.value?.length?this.displayLabel="":this.displayLabel=this.localize.term("numOptionsSelected",this.selectedOptions.length);else{let s=this.selectedOptions[0];this.displayLabel=s?.label??""}this.updateComplete.then(()=>{this.updateValidity()})}get tags(){return this.selectedOptions.map((t,e)=>{if(e<this.maxOptionsVisible||this.maxOptionsVisible<=0){let o=this.getTag(t,e);return o?typeof o=="string"?Ua(o):o:null}else if(e===this.maxOptionsVisible)return Z`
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
            >+${this.selectedOptions.length-e}</wa-tag
          >
        `;return null})}updated(t){super.updated(t),(t.has("value")||t.has("displayLabel"))&&this.customStates.set("blank",!this.value&&!this.displayLabel)}handleDisabledChange(){this.disabled&&this.open&&(this.open=!1)}handleValueChange(){let t=this.getAllOptions(),e=Array.isArray(this.value)?this.value:[this.value],o=t.filter(n=>e.includes(n.value));this.setSelectedOptions(o),this.updateValidity()}async handleOpenChange(){if(this.open&&!this.disabled){this.setCurrentOption(this.selectedOptions[0]||this.getFirstOption());let t=new Yo;if(this.dispatchEvent(t),t.defaultPrevented){this.open=!1;return}this.addOpenListeners(),this.listbox.hidden=!1,this.popup.active=!0,requestAnimationFrame(()=>{this.setCurrentOption(this.currentOption)}),await on(this.popup.popup,"show"),this.currentOption&&wo(this.currentOption,this.listbox,"vertical","auto"),this.dispatchEvent(new tn)}else{let t=new Jo;if(this.dispatchEvent(t),t.defaultPrevented){this.open=!1;return}this.removeOpenListeners(),await on(this.popup.popup,"hide"),this.listbox.hidden=!0,this.popup.active=!1,this.dispatchEvent(new Qo)}}async show(){if(this.open||this.disabled){this.open=!1;return}return this.open=!0,Ve(this,"wa-after-show")}async hide(){if(!this.open||this.disabled){this.open=!1;return}return this.open=!1,Ve(this,"wa-after-hide")}focus(t){this.displayInput.focus(t)}blur(){this.displayInput.blur()}formResetCallback(){this.selectionOrder.clear(),this.value=this.defaultValue,super.formResetCallback(),this.handleValueChange(),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))})}render(){let t=this.hasSlotController.test("label","withLabel"),e=this.hasSlotController.test("hint","withHint"),o=this.label?!0:!!t,n=this.hint?!0:!!e,i=(this.hasUpdated||!1)&&this.withClear&&!this.disabled&&(this.displayLabel||this.value&&this.value.length>0);return Z`
      <div
        part="form-control"
        class=${xt({"form-control":!0,"form-control-has-label":o})}
      >
        <label
          id="label"
          part="form-control-label label"
          class=${xt({label:!0,"has-label":o})}
          aria-hidden=${o?"false":"true"}
          @click=${this.handleLabelClick}
        >
          <slot name="label">${this.label}</slot>
        </label>

        <div part="form-control-input" class="form-control-input">
          <wa-popup
            class=${xt({select:!0,open:this.open,disabled:this.disabled,enabled:!this.disabled,multiple:this.multiple,"has-selection":this.selectedOptions.length>0})}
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
              ${this.multiple&&this.hasUpdated?Z`<div part="tags" class="tags" @wa-remove=${this.handleTagRemove}>${this.tags}</div>`:""}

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

              ${i?Z`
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
          class=${xt({"has-slotted":n})}
          aria-hidden=${n?"false":"true"}
          >${this.hint}</slot
        >
      </div>
    `}};at.css=[Ha,Xo,Re];h([Q(".select")],at.prototype,"popup",2);h([Q(".combobox")],at.prototype,"combobox",2);h([Q(".display-input")],at.prototype,"displayInput",2);h([Q(".value-input")],at.prototype,"valueInput",2);h([Q(".listbox")],at.prototype,"listbox",2);h([$t()],at.prototype,"displayLabel",2);h([$t()],at.prototype,"currentOption",2);h([$t()],at.prototype,"selectedOptions",2);h([x({reflect:!0})],at.prototype,"name",2);h([x({attribute:!1})],at.prototype,"defaultValue",1);h([x({attribute:"value",reflect:!1})],at.prototype,"value",1);h([x({reflect:!0})],at.prototype,"size",2);h([et("size")],at.prototype,"handleSizeChange",1);h([x()],at.prototype,"placeholder",2);h([x({type:Boolean,reflect:!0})],at.prototype,"multiple",2);h([x({attribute:"max-options-visible",type:Number})],at.prototype,"maxOptionsVisible",2);h([x({type:Boolean})],at.prototype,"disabled",2);h([x({attribute:"with-clear",type:Boolean})],at.prototype,"withClear",2);h([x({type:Boolean,reflect:!0})],at.prototype,"open",2);h([x({reflect:!0})],at.prototype,"appearance",2);h([x({type:Boolean,reflect:!0})],at.prototype,"pill",2);h([x()],at.prototype,"label",2);h([x({reflect:!0})],at.prototype,"placement",2);h([x({attribute:"hint"})],at.prototype,"hint",2);h([x({attribute:"with-label",type:Boolean})],at.prototype,"withLabel",2);h([x({attribute:"with-hint",type:Boolean})],at.prototype,"withHint",2);h([x({type:Boolean,reflect:!0})],at.prototype,"required",2);h([x({attribute:!1})],at.prototype,"getTag",2);h([et("disabled",{waitUntilFirstUpdate:!0})],at.prototype,"handleDisabledChange",1);h([et("value",{waitUntilFirstUpdate:!0})],at.prototype,"handleValueChange",1);h([et("open",{waitUntilFirstUpdate:!0})],at.prototype,"handleOpenChange",1);at=h([mt("wa-select")],at);at.disableWarning?.("change-in-update");/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Wa=class extends Event{constructor(){super("wa-remove",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var qa=tt`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var je=class extends yt{constructor(){super(...arguments),this.localize=new _t(this),this.variant="neutral",this.appearance="filled-outlined",this.size="m",this.pill=!1,this.withRemove=!1}handleSizeChange(){Te(this.localName,this.size)}handleRemoveClick(){this.dispatchEvent(new Wa)}render(){return Z`
      <slot part="content" class="content"></slot>

      ${this.withRemove?Z`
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
    `}};je.css=[qa,wi,Re];h([x({reflect:!0})],je.prototype,"variant",2);h([x({reflect:!0})],je.prototype,"appearance",2);h([x({reflect:!0})],je.prototype,"size",2);h([et("size")],je.prototype,"handleSizeChange",1);h([x({type:Boolean,reflect:!0})],je.prototype,"pill",2);h([x({attribute:"with-remove",type:Boolean})],je.prototype,"withRemove",2);je=h([mt("wa-tag")],je);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ga=tt`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Pn(t,e=0){if(!t||!globalThis.Node)return"";if(typeof t[Symbol.iterator]=="function")return(Array.isArray(t)?t:[...t]).map(i=>Pn(i,--e)).join("");let o=t;if(o.nodeType===Node.TEXT_NODE)return o.textContent??"";if(o.nodeType===Node.ELEMENT_NODE){let n=o;if(n.hasAttribute("slot")||n.matches("style, script"))return"";if(n instanceof HTMLSlotElement){let i=n.assignedNodes({flatten:!0});if(i.length>0)return Pn(i,--e)}return e>-1?Pn(n,--e):n.textContent??""}return o.hasChildNodes()?Pn(o.childNodes,--e):""}var xe=class extends yt{constructor(){super(...arguments),this.localize=new _t(this),this.cachedDefaultLabel="",this.isInitialized=!1,this.isDefaultLabelDirty=!0,this.current=!1,this.value="",this.disabled=!1,this.selected=!1,this.defaultSelected=!1,this._label="",this.handleHover=t=>{t.type==="mouseenter"?this.customStates.set("hover",!0):t.type==="mouseleave"&&this.customStates.set("hover",!1)}}set label(t){let e=this._label;this._label=t||"",this._label!==e&&this.requestUpdate("label",e)}get label(){return this._label?this._label:this.defaultLabel}get defaultLabel(){return(this.isDefaultLabelDirty||!this.cachedDefaultLabel)&&this.updateDefaultLabel(),this.cachedDefaultLabel}connectedCallback(){super.connectedCallback(),this.setAttribute("role","option"),this.setAttribute("aria-selected","false"),this.addEventListener("mouseenter",this.handleHover),this.addEventListener("mouseleave",this.handleHover)}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener("mouseenter",this.handleHover),this.removeEventListener("mouseleave",this.handleHover)}handleDefaultSlotChange(){if(this.isDefaultLabelDirty=!0,!this.isInitialized){this.isInitialized=!0;return}let t=this.closest("wa-select, wa-combobox");t&&customElements.whenDefined(t.localName).then(()=>t.handleDefaultSlotChange?.())}willUpdate(t){t.has("defaultSelected")&&(this.didSSR&&this.hasUpdated||!this.didSSR)&&this.syncDefaultSelected(),super.willUpdate(t)}syncDefaultSelected(){if("closest"in this&&!this.closest("wa-combobox, wa-select")?.hasInteracted&&this.defaultSelected){let t=this.selected;this.selected=this.defaultSelected,this.requestUpdate("selected",t)}}updated(t){t.has("disabled")&&(this.setAttribute("aria-disabled",this.disabled?"true":"false"),this.customStates.set("disabled",this.disabled)),t.has("selected")&&(this.setAttribute("aria-selected",this.selected?"true":"false"),this.customStates.set("selected",this.selected)),t.has("value")&&(typeof this.value!="string"&&(this.value=String(this.value)),this.handleDefaultSlotChange()),t.has("current")&&this.customStates.set("current",this.current),super.updated(t)}async firstUpdated(t){if(super.firstUpdated(t),this.didSSR&&!this.hasUpdated?(await this.updateComplete,this.syncDefaultSelected()):this.syncDefaultSelected(),this.selected&&!this.defaultSelected){let e=this.closest("wa-select, wa-combobox");e&&!e.hasInteracted&&(await customElements.whenDefined(e?.localName),await e.updateComplete,e.selectionChanged?.())}}updateDefaultLabel(){let t=this.cachedDefaultLabel;this.cachedDefaultLabel=Pn(this).trim(),this.isDefaultLabelDirty=!1;let e=this.cachedDefaultLabel!==t;return!this._label&&e&&this.requestUpdate("label",t),e}render(){let t=this.selected;return this.didSSR&&!this.hasUpdated?(this.updateComplete.then(()=>{this.requestUpdate()}),vt):Z`
      ${t?Z`<wa-icon
            part="checked-icon"
            class="check"
            name="check"
            library="system"
            variant="solid"
            aria-hidden="true"
          ></wa-icon>`:Z`<span part="checked-icon" class="check" aria-hidden="true"></span>`}
      <slot part="start" name="start" class="start"></slot>
      <slot part="label" class="label" @slotchange=${this.handleDefaultSlotChange}></slot>
      <slot part="end" name="end" class="end"></slot>
    `}};xe.css=Ga;h([Q(".label")],xe.prototype,"defaultSlot",2);h([$t()],xe.prototype,"current",2);h([x({reflect:!0})],xe.prototype,"value",2);h([x({type:Boolean})],xe.prototype,"disabled",2);h([x({type:Boolean,attribute:!1})],xe.prototype,"selected",2);h([x({type:Boolean,attribute:"selected"})],xe.prototype,"defaultSelected",2);h([x()],xe.prototype,"label",1);xe=h([mt("wa-option")],xe);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ka=class extends Event{constructor(){super("wa-reposition",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Za=tt`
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
`;var _e=Math.min,ke=Math.max,Fn=Math.round,Bn=Math.floor,Oe=t=>({x:t,y:t}),ku={left:"right",right:"left",bottom:"top",top:"bottom"};function Wr(t,e,o){return ke(t,_e(e,o))}function xo(t,e){return typeof t=="function"?t(e):t}function ro(t){return t.split("-")[0]}function ko(t){return t.split("-")[1]}function qr(t){return t==="x"?"y":"x"}function Ei(t){return t==="y"?"height":"width"}function ze(t){let e=t[0];return e==="t"||e==="b"?"y":"x"}function $i(t){return qr(ze(t))}function Ja(t,e,o){o===void 0&&(o=!1);let n=ko(t),i=$i(t),r=Ei(i),s=i==="x"?n===(o?"end":"start")?"right":"left":n==="start"?"bottom":"top";return e.reference[r]>e.floating[r]&&(s=In(s)),[s,In(s)]}function Qa(t){let e=In(t);return[Li(t),e,Li(e)]}function Li(t){return t.includes("start")?t.replace("start","end"):t.replace("end","start")}var Xa=["left","right"],Ya=["right","left"],Cu=["top","bottom"],Su=["bottom","top"];function Lu(t,e,o){switch(t){case"top":case"bottom":return o?e?Ya:Xa:e?Xa:Ya;case"left":case"right":return e?Cu:Su;default:return[]}}function tl(t,e,o,n){let i=ko(t),r=Lu(ro(t),o==="start",n);return i&&(r=r.map(s=>s+"-"+i),e&&(r=r.concat(r.map(Li)))),r}function In(t){let e=ro(t);return ku[e]+t.slice(e.length)}function Eu(t){var e,o,n,i;return{top:(e=t.top)!=null?e:0,right:(o=t.right)!=null?o:0,bottom:(n=t.bottom)!=null?n:0,left:(i=t.left)!=null?i:0}}function Gr(t){return typeof t!="number"?Eu(t):{top:t,right:t,bottom:t,left:t}}function Co(t){let{x:e,y:o,width:n,height:i}=t;return{width:n,height:i,top:o,left:e,right:e+n,bottom:o+i,x:e,y:o}}function el(t,e,o){let{reference:n,floating:i}=t,r=ze(e),s=$i(e),a=Ei(s),l=ro(e),c=r==="y",d=n.x+n.width/2-i.width/2,u=n.y+n.height/2-i.height/2,p=n[a]/2-i[a]/2,m;switch(l){case"top":m={x:d,y:n.y-i.height};break;case"bottom":m={x:d,y:n.y+n.height};break;case"right":m={x:n.x+n.width,y:u};break;case"left":m={x:n.x-i.width,y:u};break;default:m={x:n.x,y:n.y}}let g=ko(e);return g&&(m[s]+=p*(g==="end"?1:-1)*(o&&c?-1:1)),m}async function ol(t,e){var o;e===void 0&&(e={});let{x:n,y:i,platform:r,rects:s,elements:a,strategy:l}=t,{boundary:c="clippingAncestors",rootBoundary:d="viewport",elementContext:u="floating",altBoundary:p=!1,padding:m=0}=xo(e,t),g=Gr(m),O=a[p?u==="floating"?"reference":"floating":u],T=Co(await r.getClippingRect({element:(o=await(r.isElement==null?void 0:r.isElement(O)))==null||o?O:O.contextElement||await(r.getDocumentElement==null?void 0:r.getDocumentElement(a.floating)),boundary:c,rootBoundary:d,strategy:l})),N=u==="floating"?{x:n,y:i,width:s.floating.width,height:s.floating.height}:s.reference,M=await(r.getOffsetParent==null?void 0:r.getOffsetParent(a.floating)),_=await(r.isElement==null?void 0:r.isElement(M))&&await(r.getScale==null?void 0:r.getScale(M))||{x:1,y:1},ct=Co(r.convertOffsetParentRelativeRectToViewportRelativeRect?await r.convertOffsetParentRelativeRectToViewportRelativeRect({elements:a,rect:N,offsetParent:M,strategy:l}):N);return{top:(T.top-ct.top+g.top)/_.y,bottom:(ct.bottom-T.bottom+g.bottom)/_.y,left:(T.left-ct.left+g.left)/_.x,right:(ct.right-T.right+g.right)/_.x}}var $u=50,nl=async(t,e,o)=>{let{placement:n="bottom",strategy:i="absolute",middleware:r=[],platform:s}=o,a=s.detectOverflow?s:{...s,detectOverflow:ol},l=await(s.isRTL==null?void 0:s.isRTL(e)),c=await s.getElementRects({reference:t,floating:e,strategy:i}),{x:d,y:u}=el(c,n,l),p=n,m=0,g={};for(let b=0;b<r.length;b++){let O=r[b];if(!O)continue;let{name:T,fn:N}=O,{x:M,y:_,data:ct,reset:dt}=await N({x:d,y:u,initialPlacement:n,placement:p,strategy:i,middlewareData:g,rects:c,platform:a,elements:{reference:t,floating:e}});d=M??d,u=_??u,g[T]={...g[T],...ct},dt&&m<$u&&(m++,typeof dt=="object"&&(dt.placement&&(p=dt.placement),dt.rects&&(c=dt.rects===!0?await s.getElementRects({reference:t,floating:e,strategy:i}):dt.rects),{x:d,y:u}=el(c,p,l)),b=-1)}return{x:d,y:u,placement:p,strategy:i,middlewareData:g}},il=t=>({name:"arrow",options:t,async fn(e){let{x:o,y:n,placement:i,rects:r,platform:s,elements:a,middlewareData:l}=e,{element:c,padding:d=0}=xo(t,e)||{};if(c==null)return{};let u=Gr(d),p={x:o,y:n},m=$i(i),g=Ei(m),b=await s.getDimensions(c),O=m==="y",T=O?"top":"left",N=O?"bottom":"right",M=O?"clientHeight":"clientWidth",_=r.reference[g]+r.reference[m]-p[m]-r.floating[g],ct=p[m]-r.reference[m],dt=await(s.getOffsetParent==null?void 0:s.getOffsetParent(c)),kt=dt?dt[M]:0;(!kt||!await(s.isElement==null?void 0:s.isElement(dt)))&&(kt=a.floating[M]||r.floating[g]);let W=_/2-ct/2,J=kt/2-b[g]/2-1,G=_e(u[T],J),Ut=_e(u[N],J),ne=kt-b[g]-Ut,Tt=kt/2-b[g]/2+W,St=Wr(G,Tt,ne),zt=!l.arrow&&ko(i)!=null&&Tt!==St&&r.reference[g]/2-(Tt<G?G:Ut)-b[g]/2<0,Yt=zt?Tt<G?Tt-G:Tt-ne:0;return{[m]:p[m]+Yt,data:{[m]:St,centerOffset:Tt-St-Yt,...zt&&{alignmentOffset:Yt}},reset:zt}}});var rl=function(t){return t===void 0&&(t={}),{name:"flip",options:t,async fn(e){var o,n;let{placement:i,middlewareData:r,rects:s,initialPlacement:a,platform:l,elements:c}=e,{mainAxis:d=!0,crossAxis:u=!0,fallbackPlacements:p,fallbackStrategy:m="bestFit",fallbackAxisSideDirection:g="none",flipAlignment:b=!0,...O}=xo(t,e);if((o=r.arrow)!=null&&o.alignmentOffset)return{};let T=ro(i),N=ze(a),M=ro(a)===a,_=await(l.isRTL==null?void 0:l.isRTL(c.floating)),ct=p||(M||!b?[In(a)]:Qa(a)),dt=g!=="none";!p&&dt&&ct.push(...tl(a,b,g,_));let kt=[a,...ct],W=await l.detectOverflow(e,O),J=[],G=((n=r.flip)==null?void 0:n.overflows)||[];if(d&&J.push(W[T]),u){let St=Ja(i,s,_);J.push(W[St[0]],W[St[1]])}if(G=[...G,{placement:i,overflows:J}],!J.every(St=>St<=0)){var Ut,ne;let St=(((Ut=r.flip)==null?void 0:Ut.index)||0)+1,zt=kt[St];if(zt&&(!(u==="alignment"?N!==ze(zt):!1)||G.every(ie=>ze(ie.placement)===N?ie.overflows[0]>0:!0)))return{data:{index:St,overflows:G},reset:{placement:zt}};let Yt=(ne=G.filter(ve=>ve.overflows[0]<=0).sort((ve,ie)=>ve.overflows[1]-ie.overflows[1])[0])==null?void 0:ne.placement;if(!Yt)switch(m){case"bestFit":{var Tt;let ve=(Tt=G.filter(ie=>{if(dt){let Wt=ze(ie.placement);return Wt===N||Wt==="y"}return!0}).map(ie=>[ie.placement,ie.overflows.filter(Wt=>Wt>0).reduce((Wt,mr)=>Wt+mr,0)]).sort((ie,Wt)=>ie[1]-Wt[1])[0])==null?void 0:Tt[0];ve&&(Yt=ve);break}case"initialPlacement":Yt=a;break}if(i!==Yt)return{reset:{placement:Yt}}}return{}}}};var Au=new Set(["left","top"]);async function Mu(t,e){let{placement:o,platform:n,elements:i}=t,r=await(n.isRTL==null?void 0:n.isRTL(i.floating)),s=ro(o),a=ko(o),l=ze(o)==="y",c=Au.has(s)?-1:1,d=r&&l?-1:1,u=xo(e,t),{mainAxis:p,crossAxis:m,alignmentAxis:g}=typeof u=="number"?{mainAxis:u,crossAxis:0,alignmentAxis:null}:{mainAxis:u.mainAxis||0,crossAxis:u.crossAxis||0,alignmentAxis:u.alignmentAxis};return a&&typeof g=="number"&&(m=a==="end"?g*-1:g),l?{x:m*d,y:p*c}:{x:p*c,y:m*d}}var sl=function(t){return t===void 0&&(t=0),{name:"offset",options:t,async fn(e){var o,n;let{x:i,y:r,placement:s,middlewareData:a}=e,l=await Mu(e,t);return s===((o=a.offset)==null?void 0:o.placement)&&(n=a.arrow)!=null&&n.alignmentOffset?{}:{x:i+l.x,y:r+l.y,data:{...l,placement:s}}}}},al=function(t){return t===void 0&&(t={}),{name:"shift",options:t,async fn(e){let{x:o,y:n,placement:i,platform:r}=e,{mainAxis:s=!0,crossAxis:a=!1,limiter:l={fn:N=>{let{x:M,y:_}=N;return{x:M,y:_}}},...c}=xo(t,e),d={x:o,y:n},u=await r.detectOverflow(e,c),p=ze(i),m=qr(p),g=d[m],b=d[p],O=(N,M)=>Wr(M+u[N==="y"?"top":"left"],M,M-u[N==="y"?"bottom":"right"]);s&&(g=O(m,g)),a&&(b=O(p,b));let T=l.fn({...e,[m]:g,[p]:b});return{...T,data:{x:T.x-o,y:T.y-n,enabled:{[m]:s,[p]:a}}}}}};var ll=function(t){return t===void 0&&(t={}),{name:"size",options:t,async fn(e){let{placement:o,rects:n,platform:i,elements:r}=e,{apply:s=()=>{},...a}=xo(t,e),l=await i.detectOverflow(e,a),c=ro(o),d=ko(o),u=ze(o)==="y",{width:p,height:m}=n.floating,g,b;c==="top"||c==="bottom"?(g=c,b=d===(await(i.isRTL==null?void 0:i.isRTL(r.floating))?"start":"end")?"left":"right"):(b=c,g=d==="end"?"top":"bottom");let O=m-l.top-l.bottom,T=p-l.left-l.right,N=_e(m-l[g],O),M=_e(p-l[b],T),_=e.middlewareData.shift,ct=!_,dt=N,kt=M;_!=null&&_.enabled.x&&(kt=T),_!=null&&_.enabled.y&&(dt=O),ct&&!d&&(u?kt=p-2*ke(l.left,l.right):dt=m-2*ke(l.top,l.bottom)),await s({...e,availableWidth:kt,availableHeight:dt});let W=await i.getDimensions(r.floating);return p!==W.width||m!==W.height?{reset:{rects:!0}}:{}}}};function Ai(){return typeof window<"u"}function Lo(t){return dl(t)?(t.nodeName||"").toLowerCase():"#document"}function Zt(t){var e;return(t==null||(e=t.ownerDocument)==null?void 0:e.defaultView)||window}function Pe(t){var e;return(e=(dl(t)?t.ownerDocument:t.document)||window.document)==null?void 0:e.documentElement}function dl(t){return Ai()?t instanceof Node||t instanceof Zt(t).Node:!1}function Ce(t){return Ai()?t instanceof Element||t instanceof Zt(t).Element:!1}function We(t){return Ai()?t instanceof HTMLElement||t instanceof Zt(t).HTMLElement:!1}function cl(t){return!Ai()||typeof ShadowRoot>"u"?!1:t instanceof ShadowRoot||t instanceof Zt(t).ShadowRoot}function Dn(t){let{overflow:e,overflowX:o,overflowY:n,display:i}=Se(t);return/auto|scroll|overlay|hidden|clip/.test(e+n+o)&&i!=="inline"&&i!=="contents"}function pl(t){return/^(table|td|th)$/.test(Lo(t))}function Nn(t){try{if(t.matches(":popover-open"))return!0}catch{}try{return t.matches(":modal")}catch{return!1}}var Tu=/transform|translate|scale|rotate|perspective|filter/,Ru=/paint|layout|strict|content/,So=t=>!!t&&t!=="none",Kr;function nn(t){let e=Ce(t)?Se(t):t;return So(e.transform)||So(e.translate)||So(e.scale)||So(e.rotate)||So(e.perspective)||!Mi()&&(So(e.backdropFilter)||So(e.filter))||Tu.test(e.willChange||"")||Ru.test(e.contain||"")}function ul(t){let e=so(t);for(;We(e)&&!rn(e);){if(nn(e))return e;if(Nn(e))return null;e=so(e)}return null}function Mi(){return Kr==null&&(Kr=typeof CSS<"u"&&CSS.supports&&CSS.supports("-webkit-backdrop-filter","none")),Kr}function rn(t){return/^(html|body|#document)$/.test(Lo(t))}function Se(t){return Zt(t).getComputedStyle(t)}function Hn(t){return Ce(t)?{scrollLeft:t.scrollLeft,scrollTop:t.scrollTop}:{scrollLeft:t.scrollX,scrollTop:t.scrollY}}function so(t){if(Lo(t)==="html")return t;let e=t.assignedSlot||t.parentNode||cl(t)&&t.host||Pe(t);return cl(e)?e.host:e}function hl(t){let e=so(t);return rn(e)?(t.ownerDocument||t).body:We(e)&&Dn(e)?e:hl(e)}function Ue(t,e,o){var n;e===void 0&&(e=[]),o===void 0&&(o=!0);let i=hl(t),r=i===((n=t.ownerDocument)==null?void 0:n.body),s=Zt(i);if(r){let a=Ti(s);return e.concat(s,s.visualViewport||[],Dn(i)?i:[],a&&o?Ue(a):[])}else return e.concat(i,Ue(i,[],o))}function Ti(t){return t.parent&&Object.getPrototypeOf(t.parent)?t.frameElement:null}function gl(t){let e=Se(t),o=parseFloat(e.width)||0,n=parseFloat(e.height)||0,i=We(t),r=i?t.offsetWidth:o,s=i?t.offsetHeight:n,a=Fn(o)!==r||Fn(n)!==s;return a&&(o=r,n=s),{width:o,height:n,$:a}}function Xr(t){return Ce(t)?t:t.contextElement}function sn(t){let e=Xr(t);if(!We(e))return Oe(1);let o=e.getBoundingClientRect(),{width:n,height:i,$:r}=gl(e),s=(r?Fn(o.width):o.width)/n,a=(r?Fn(o.height):o.height)/i;return(!s||!Number.isFinite(s))&&(s=1),(!a||!Number.isFinite(a))&&(a=1),{x:s,y:a}}var _u=Oe(0);function bl(t){let e=Zt(t);return!Mi()||!e.visualViewport?_u:{x:e.visualViewport.offsetLeft,y:e.visualViewport.offsetTop}}function Ou(t,e,o){return e===void 0&&(e=!1),!!o&&e&&o===Zt(t)}function Eo(t,e,o,n){e===void 0&&(e=!1),o===void 0&&(o=!1);let i=t.getBoundingClientRect(),r=Xr(t),s=Oe(1);e&&(n?Ce(n)&&(s=sn(n)):s=sn(t));let a=Ou(r,o,n)?bl(r):Oe(0),l=(i.left+a.x)/s.x,c=(i.top+a.y)/s.y,d=i.width/s.x,u=i.height/s.y;if(r&&n){let p=Zt(r),m=Ce(n)?Zt(n):n,g=p,b=Ti(g);for(;b&&m!==g;){let O=sn(b),T=b.getBoundingClientRect(),N=Se(b),M=T.left+(b.clientLeft+parseFloat(N.paddingLeft))*O.x,_=T.top+(b.clientTop+parseFloat(N.paddingTop))*O.y;l*=O.x,c*=O.y,d*=O.x,u*=O.y,l+=M,c+=_,g=Zt(b),b=Ti(g)}}return Co({width:d,height:u,x:l,y:c})}function Ri(t,e){let o=Hn(t).scrollLeft;return e?e.left+o:Eo(Pe(t)).left+o}function wl(t,e){let o=t.getBoundingClientRect(),n=o.left+e.scrollLeft-Ri(t,o),i=o.top+e.scrollTop;return{x:n,y:i}}function zu(t){let{elements:e,rect:o,offsetParent:n,strategy:i}=t,r=i==="fixed",s=Pe(n),a=e?Nn(e.floating):!1;if(n===s||a&&r)return o;let l={scrollLeft:0,scrollTop:0},c=Oe(1),d=Oe(0),u=We(n);if((u||!r)&&((Lo(n)!=="body"||Dn(s))&&(l=Hn(n)),u)){let m=Eo(n);c=sn(n),d.x=m.x+n.clientLeft,d.y=m.y+n.clientTop}let p=s&&!u&&!r?wl(s,l):Oe(0);return{width:o.width*c.x,height:o.height*c.y,x:o.x*c.x-l.scrollLeft*c.x+d.x+p.x,y:o.y*c.y-l.scrollTop*c.y+d.y+p.y}}function Pu(t){return t.getClientRects?Array.from(t.getClientRects()):[]}function Iu(t){let e=Hn(t),o=t.ownerDocument.body,n=ke(t.scrollWidth,t.clientWidth,o.scrollWidth,o.clientWidth),i=ke(t.scrollHeight,t.clientHeight,o.scrollHeight,o.clientHeight),r=-e.scrollLeft+Ri(t),s=-e.scrollTop;return Se(o).direction==="rtl"&&(r+=ke(t.clientWidth,o.clientWidth)-n),{width:n,height:i,x:r,y:s}}var Fu=25;function Bu(t,e,o){o===void 0&&(o="viewport");let n=o==="layoutViewport",i=Zt(t),r=Pe(t),s=i.visualViewport,a=r.clientWidth,l=r.clientHeight,c=0,d=0;if(s){let p=!Mi()||e==="fixed";n?p||(c=-s.offsetLeft,d=-s.offsetTop):(a=s.width,l=s.height,p&&(c=s.offsetLeft,d=s.offsetTop))}if(Ri(r)<=0){let p=r.ownerDocument,m=p.body,g=getComputedStyle(m),b=p.compatMode==="CSS1Compat"&&parseFloat(g.marginLeft)+parseFloat(g.marginRight)||0,O=Math.abs(r.clientWidth-m.clientWidth-b),T=getComputedStyle(r).scrollbarGutter==="stable both-edges"?O/2:O;T<=Fu&&(a-=T)}return{width:a,height:l,x:c,y:d}}function Du(t,e){let o=Eo(t,!0,e==="fixed"),n=o.top+t.clientTop,i=o.left+t.clientLeft,r=sn(t),s=t.clientWidth*r.x,a=t.clientHeight*r.y,l=i*r.x,c=n*r.y;return{width:s,height:a,x:l,y:c}}function ml(t,e,o){let n;if(e==="viewport"||e==="layoutViewport")n=Bu(t,o,e);else if(e==="document")n=Iu(Pe(t));else if(Ce(e))n=Du(e,o);else{let i=bl(t);n={x:e.x-i.x,y:e.y-i.y,width:e.width,height:e.height}}return Co(n)}function Nu(t,e){let o=e.get(t);if(o)return o;let n=Ue(t,[],!1).filter(a=>Ce(a)&&Lo(a)!=="body"),i=null,r=Se(t).position==="fixed",s=r?so(t):t;for(;Ce(s)&&!rn(s);){let a=Se(s),l=nn(s),c=i?i.position:r?"fixed":"";!l&&(c==="fixed"||c==="absolute"&&a.position==="static")?n=n.filter(u=>u!==s):i=a,s=so(s)}return e.set(t,n),n}function Hu(t){let{element:e,boundary:o,rootBoundary:n,strategy:i}=t,s=[...o==="clippingAncestors"?Nn(e)?[]:Nu(e,this._c):[].concat(o),n],a=ml(e,s[0],i),l=a.top,c=a.right,d=a.bottom,u=a.left;for(let p=1;p<s.length;p++){let m=ml(e,s[p],i);l=ke(m.top,l),c=_e(m.right,c),d=_e(m.bottom,d),u=ke(m.left,u)}return{width:c-u,height:d-l,x:u,y:l}}function Vu(t){let{width:e,height:o}=gl(t);return{width:e,height:o}}function ju(t,e,o){let n=We(e),i=Pe(e),r=o==="fixed",s=Eo(t,!0,r,e),a={scrollLeft:0,scrollTop:0},l=Oe(0);if((n||!r)&&((Lo(e)!=="body"||Dn(i))&&(a=Hn(e)),n)){let p=Eo(e,!0,r,e);l.x=p.x+e.clientLeft,l.y=p.y+e.clientTop}!n&&i&&(l.x=Ri(i));let c=i&&!n&&!r?wl(i,a):Oe(0),d=s.left+a.scrollLeft-l.x-c.x,u=s.top+a.scrollTop-l.y-c.y;return{x:d,y:u,width:s.width,height:s.height}}function Zr(t){return Se(t).position==="static"}function fl(t,e){if(!We(t)||Se(t).position==="fixed")return null;if(e)return e(t);let o=t.offsetParent;return Pe(t)===o&&(o=o.ownerDocument.body),o}function vl(t,e){let o=Zt(t);if(Nn(t))return o;if(!We(t)){let i=so(t);for(;i&&!rn(i);){if(Ce(i)&&!Zr(i))return i;i=so(i)}return o}let n=fl(t,e);for(;n&&pl(n)&&Zr(n);)n=fl(n,e);return n&&rn(n)&&Zr(n)&&!nn(n)?o:n||ul(t)||o}var Uu=async function(t){let e=this.getOffsetParent||vl,o=this.getDimensions,n=await o(t.floating);return{reference:ju(t.reference,await e(t.floating),t.strategy),floating:{x:0,y:0,width:n.width,height:n.height}}};function Wu(t){return Se(t).direction==="rtl"}var Vn={convertOffsetParentRelativeRectToViewportRelativeRect:zu,getDocumentElement:Pe,getClippingRect:Hu,getOffsetParent:vl,getElementRects:Uu,getClientRects:Pu,getDimensions:Vu,getScale:sn,isElement:Ce,isRTL:Wu};function yl(t,e){return t.x===e.x&&t.y===e.y&&t.width===e.width&&t.height===e.height}function qu(t,e,o){let n=null,i,r=Pe(t);function s(){var d;clearTimeout(i),(d=n)==null||d.disconnect(),n=null}function a(d,u){d===void 0&&(d=!1),u===void 0&&(u=1),s();let p=t.getBoundingClientRect(),{left:m,top:g,width:b,height:O}=p;if(d||e(),!b||!O)return;let T=Bn(g),N=Bn(r.clientWidth-(m+b)),M=Bn(r.clientHeight-(g+O)),_=Bn(m),dt={rootMargin:-T+"px "+-N+"px "+-M+"px "+-_+"px",threshold:ke(0,_e(1,u))||1},kt=!0;function W(J){let G=J[0].intersectionRatio;if(!yl(p,t.getBoundingClientRect()))return a();if(G!==u){if(!kt)return a();G?a(!1,G):i=setTimeout(()=>{a(!1,1e-7)},1e3)}kt=!1}try{n=new IntersectionObserver(W,{...dt,root:r.ownerDocument})}catch{n=new IntersectionObserver(W,dt)}n.observe(t)}let l=Zt(t),c=()=>a(o);return l.addEventListener("resize",c),a(!0),()=>{l.removeEventListener("resize",c),s()}}function xl(t,e,o,n){n===void 0&&(n={});let{ancestorScroll:i=!0,ancestorResize:r=!0,elementResize:s=typeof ResizeObserver=="function",layoutShift:a=typeof IntersectionObserver=="function",animationFrame:l=!1}=n,c=Xr(t),d=i||r?[...c?Ue(c):[],...e?Ue(e):[]]:[];d.forEach(T=>{i&&T.addEventListener("scroll",o),r&&T.addEventListener("resize",o)});let u=c&&a?qu(c,o,r):null,p=-1,m=null;s&&(m=new ResizeObserver(T=>{let[N]=T;N&&N.target===c&&m&&e&&(m.unobserve(e),cancelAnimationFrame(p),p=requestAnimationFrame(()=>{var M;(M=m)==null||M.observe(e)})),o()}),c&&!l&&m.observe(c),e&&m.observe(e));let g,b=l?Eo(t):null;l&&O();function O(){let T=Eo(t);b&&!yl(b,T)&&o(),b=T,g=requestAnimationFrame(O)}return o(),()=>{var T;d.forEach(N=>{i&&N.removeEventListener("scroll",o),r&&N.removeEventListener("resize",o)}),u?.(),(T=m)==null||T.disconnect(),m=null,l&&cancelAnimationFrame(g)}}var kl=sl;var Cl=al,Sl=rl,Yr=ll;var Ll=il;var El=(t,e,o)=>{let n=new Map,i=o??{},r={...Vn,...i.platform,_c:n};return nl(t,e,{...i,platform:r})};function $l(t){return Gu(t)}function Jr(t){return t.assignedSlot?t.assignedSlot:t.parentNode instanceof ShadowRoot?t.parentNode.host:t.parentNode}function Gu(t){for(let e=t;e;e=Jr(e))if(e instanceof Element&&getComputedStyle(e).display==="none")return null;for(let e=Jr(t);e;e=Jr(e)){if(!(e instanceof Element))continue;let o=getComputedStyle(e);if(o.display!=="contents"&&(o.position!=="static"||nn(o)||e.tagName==="BODY"))return e}return null}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Al(t){return t!==null&&typeof t=="object"&&"getBoundingClientRect"in t&&("contextElement"in t?t instanceof Element:!0)}var Ku=!!globalThis?.HTMLElement?.prototype.hasOwnProperty("popover"),ft=class extends yt{constructor(){super(...arguments),this.localize=new _t(this),this.SUPPORTS_POPOVER=!1,this.active=!1,this.placement="top",this.boundary="viewport",this.distance=0,this.skidding=0,this.arrow=!1,this.arrowPlacement="anchor",this.arrowPadding=10,this.flip=!1,this.flipFallbackPlacements="",this.flipFallbackStrategy="best-fit",this.flipPadding=0,this.shift=!1,this.shiftPadding=0,this.autoSizePadding=0,this.hoverBridge=!1,this.updateHoverBridge=()=>{if(this.hoverBridge&&this.anchorEl&&this.popup){let t=this.anchorEl.getBoundingClientRect(),e=this.popup.getBoundingClientRect(),o=this.placement.includes("top")||this.placement.includes("bottom"),n=0,i=0,r=0,s=0,a=0,l=0,c=0,d=0;o?t.top<e.top?(n=t.left,i=t.bottom,r=t.right,s=t.bottom,a=e.left,l=e.top,c=e.right,d=e.top):(n=e.left,i=e.bottom,r=e.right,s=e.bottom,a=t.left,l=t.top,c=t.right,d=t.top):t.left<e.left?(n=t.right,i=t.top,r=e.left,s=e.top,a=t.right,l=t.bottom,c=e.left,d=e.bottom):(n=e.right,i=e.top,r=t.left,s=t.top,a=e.right,l=e.bottom,c=t.left,d=t.bottom),this.style.setProperty("--hover-bridge-top-left-x",`${n}px`),this.style.setProperty("--hover-bridge-top-left-y",`${i}px`),this.style.setProperty("--hover-bridge-top-right-x",`${r}px`),this.style.setProperty("--hover-bridge-top-right-y",`${s}px`),this.style.setProperty("--hover-bridge-bottom-left-x",`${a}px`),this.style.setProperty("--hover-bridge-bottom-left-y",`${l}px`),this.style.setProperty("--hover-bridge-bottom-right-x",`${c}px`),this.style.setProperty("--hover-bridge-bottom-right-y",`${d}px`)}}}async connectedCallback(){super.connectedCallback(),await this.updateComplete,this.SUPPORTS_POPOVER=Ku,this.start()}disconnectedCallback(){super.disconnectedCallback(),this.stop()}async updated(t){super.updated(t),t.has("active")&&(this.active?this.start():this.stop()),t.has("anchor")&&this.handleAnchorChange(),this.active&&(await this.updateComplete,this.reposition())}async handleAnchorChange(){if(await this.stop(),this.anchor&&typeof this.anchor=="string"){let t=this.getRootNode();this.anchorEl=t.getElementById(this.anchor)}else this.anchor instanceof Element||Al(this.anchor)?this.anchorEl=this.anchor:this.anchorEl=this.querySelector('[slot="anchor"]');this.anchorEl instanceof HTMLSlotElement&&(this.anchorEl=this.anchorEl.assignedElements({flatten:!0})[0]),this.anchorEl&&this.start()}start(){if(!this.anchorEl||!this.active||!this.isConnected)return;this.cleanup?.(),this.cleanup=void 0,this.popup?.showPopover?.();let t=xl(this.anchorEl,this.popup,()=>{this.reposition()});if(!this.active||!this.isConnected){t();return}this.cleanup=t}async stop(){return new Promise(t=>{this.popup?.hidePopover?.(),this.cleanup?(this.cleanup(),this.cleanup=void 0,this.removeAttribute("data-current-placement"),this.style.removeProperty("--auto-size-available-width"),this.style.removeProperty("--auto-size-available-height"),requestAnimationFrame(()=>t())):t()})}reposition(){if(!this.active||!this.anchorEl||!this.popup)return;let t=[kl({mainAxis:this.distance,crossAxis:this.skidding})];this.sync?t.push(Yr({apply:({rects:n})=>{let i=this.sync==="width"||this.sync==="both",r=this.sync==="height"||this.sync==="both";this.popup.style.width=i?`${n.reference.width}px`:"",this.popup.style.height=r?`${n.reference.height}px`:""}})):(this.popup.style.width="",this.popup.style.height="");let e;this.SUPPORTS_POPOVER&&!Al(this.anchor)&&this.boundary==="scroll"&&(e=Ue(this.anchorEl).filter(n=>n instanceof Element)),this.flip&&t.push(Sl({boundary:this.flipBoundary||e,fallbackPlacements:this.flipFallbackPlacements,fallbackStrategy:this.flipFallbackStrategy==="best-fit"?"bestFit":"initialPlacement",padding:this.flipPadding})),this.shift&&t.push(Cl({boundary:this.shiftBoundary||e,padding:this.shiftPadding})),this.autoSize?t.push(Yr({boundary:this.autoSizeBoundary||e,padding:this.autoSizePadding,apply:({availableWidth:n,availableHeight:i})=>{this.autoSize==="vertical"||this.autoSize==="both"?this.style.setProperty("--auto-size-available-height",`${i}px`):this.style.removeProperty("--auto-size-available-height"),this.autoSize==="horizontal"||this.autoSize==="both"?this.style.setProperty("--auto-size-available-width",`${n}px`):this.style.removeProperty("--auto-size-available-width")}})):(this.style.removeProperty("--auto-size-available-width"),this.style.removeProperty("--auto-size-available-height")),this.arrow&&t.push(Ll({element:this.arrowEl,padding:this.arrowPadding}));let o=this.SUPPORTS_POPOVER?n=>Vn.getOffsetParent(n,$l):Vn.getOffsetParent;El(this.anchorEl,this.popup,{placement:this.placement,middleware:t,strategy:this.SUPPORTS_POPOVER?"absolute":"fixed",platform:{...Vn,getOffsetParent:o}}).then(({x:n,y:i,middlewareData:r,placement:s})=>{let a=this.localize.dir()==="rtl",l={top:"bottom",right:"left",bottom:"top",left:"right"}[s.split("-")[0]];if(this.setAttribute("data-current-placement",s),Object.assign(this.popup.style,{left:`${n}px`,top:`${i}px`}),this.arrow){let c=r.arrow.x,d=r.arrow.y,u="",p="",m="",g="";if(this.arrowPlacement==="start"){let b=typeof c=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"";u=typeof d=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"",p=a?b:"",g=a?"":b}else if(this.arrowPlacement==="end"){let b=typeof c=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"";p=a?"":b,g=a?b:"",m=typeof d=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:""}else this.arrowPlacement==="center"?(g=typeof c=="number"?"calc(50% - var(--arrow-size-diagonal))":"",u=typeof d=="number"?"calc(50% - var(--arrow-size-diagonal))":""):(g=typeof c=="number"?`${c}px`:"",u=typeof d=="number"?`${d}px`:"");Object.assign(this.arrowEl.style,{top:u,right:p,bottom:m,left:g,[l]:"calc(var(--arrow-base-offset) - var(--arrow-size-diagonal))"})}}),requestAnimationFrame(()=>this.updateHoverBridge()),this.dispatchEvent(new Ka)}render(){return Z`
      <slot name="anchor" @slotchange=${this.handleAnchorChange}></slot>

      <span
        part="hover-bridge"
        class=${xt({"popup-hover-bridge":!0,"popup-hover-bridge-visible":this.hoverBridge&&this.active})}
      ></span>

      <div
        popover="manual"
        part="popup"
        class=${xt({popup:!0,"popup-active":this.active,"popup-fixed":!this.SUPPORTS_POPOVER,"popup-has-arrow":this.arrow})}
      >
        <slot></slot>
        ${this.arrow?Z`<div part="arrow" class="arrow" role="presentation"></div>`:""}
      </div>
    `}};ft.css=Za;h([Q(".popup")],ft.prototype,"popup",2);h([Q(".arrow")],ft.prototype,"arrowEl",2);h([x({attribute:!1,type:Boolean})],ft.prototype,"SUPPORTS_POPOVER",2);h([x()],ft.prototype,"anchor",2);h([x({type:Boolean,reflect:!0})],ft.prototype,"active",2);h([x({reflect:!0})],ft.prototype,"placement",2);h([x()],ft.prototype,"boundary",2);h([x({type:Number})],ft.prototype,"distance",2);h([x({type:Number})],ft.prototype,"skidding",2);h([x({type:Boolean})],ft.prototype,"arrow",2);h([x({attribute:"arrow-placement"})],ft.prototype,"arrowPlacement",2);h([x({attribute:"arrow-padding",type:Number})],ft.prototype,"arrowPadding",2);h([x({type:Boolean})],ft.prototype,"flip",2);h([x({attribute:"flip-fallback-placements",converter:{fromAttribute:t=>t.split(" ").map(e=>e.trim()).filter(e=>e!==""),toAttribute:t=>t.join(" ")}})],ft.prototype,"flipFallbackPlacements",2);h([x({attribute:"flip-fallback-strategy"})],ft.prototype,"flipFallbackStrategy",2);h([x({type:Object})],ft.prototype,"flipBoundary",2);h([x({attribute:"flip-padding",type:Number})],ft.prototype,"flipPadding",2);h([x({type:Boolean})],ft.prototype,"shift",2);h([x({type:Object})],ft.prototype,"shiftBoundary",2);h([x({attribute:"shift-padding",type:Number})],ft.prototype,"shiftPadding",2);h([x({attribute:"auto-size"})],ft.prototype,"autoSize",2);h([x()],ft.prototype,"sync",2);h([x({type:Object})],ft.prototype,"autoSizeBoundary",2);h([x({attribute:"auto-size-padding",type:Number})],ft.prototype,"autoSizePadding",2);h([x({attribute:"hover-bridge",type:Boolean})],ft.prototype,"hoverBridge",2);ft=h([mt("wa-popup")],ft);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ml=tt`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ie=class extends yt{constructor(){super(...arguments),this.disableRole=!1,this.hasOutlined=!1,this.label="",this.orientation="horizontal"}handleLabelChange(){this.internals&&(this.internals.role=this.disableRole?"presentation":"group",this.internals.ariaLabel=this.disableRole?null:this.label||null)}handleFocus(t){_i(t.target)?.classList.add("button-focus")}handleBlur(t){_i(t.target)?.classList.remove("button-focus")}handleMouseOver(t){_i(t.target)?.classList.add("button-hover")}handleMouseOut(t){_i(t.target)?.classList.remove("button-hover")}render(){return Z`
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
    `}};Ie.css=[Ml];h([Q("slot")],Ie.prototype,"defaultSlot",2);h([$t()],Ie.prototype,"disableRole",2);h([$t()],Ie.prototype,"hasOutlined",2);h([x()],Ie.prototype,"label",2);h([x({reflect:!0})],Ie.prototype,"orientation",2);h([et(["label","disableRole"])],Ie.prototype,"handleLabelChange",1);Ie=h([mt("wa-button-group")],Ie);function _i(t){let e="wa-button, wa-radio-button";return t.closest(e)??t.querySelector(e)}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Tl=tt`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var qt=class extends yt{constructor(){super(...arguments),this.localize=new _t(this),this.animationGeneration=0,this.isAnimating=!1,this.open=!1,this.disabled=!1,this.appearance="outlined",this.iconPlacement="end"}disconnectedCallback(){super.disconnectedCallback(),this.detailsObserver?.disconnect()}firstUpdated(t){super.firstUpdated(t),this.body.style.height=this.open?"auto":"0",this.open&&(this.details.open=!0),this.detailsObserver=new MutationObserver(e=>{for(let o of e)o.type==="attributes"&&o.attributeName==="open"&&(this.details.open?this.show():this.hide())}),this.detailsObserver.observe(this.details,{attributes:!0})}updated(t){t.has("isAnimating")&&this.customStates.set("animating",this.isAnimating)}handleSummaryClick(t){t.composedPath().some(n=>{if(!(n instanceof HTMLElement))return!1;let i=n.tagName?.toLowerCase();return["a","button","input","textarea","select"].includes(i)?!0:n instanceof Pt?!("disabled"in n)||!n.disabled:!1})||(t.preventDefault(),this.disabled||(this.open?this.hide():this.show(),this.header.focus()))}handleSummaryKeyDown(t){(t.key==="Enter"||t.key===" ")&&(t.preventDefault(),this.open?this.hide():this.show()),(t.key==="ArrowUp"||t.key==="ArrowLeft")&&(t.preventDefault(),this.hide()),(t.key==="ArrowDown"||t.key==="ArrowRight")&&(t.preventDefault(),this.show())}closeOthersWithSameName(){if(!this.name)return;this.getRootNode().querySelectorAll(`wa-details[name="${this.name}"]`).forEach(o=>{o!==this&&o.open&&(o.open=!1)})}async handleOpenChange(){this.animationGeneration++;let t=this.animationGeneration;if(this.open){this.details.open=!0;let e=new Yo;if(this.dispatchEvent(e),e.defaultPrevented){this.open=!1,this.details.open=!1;return}this.closeOthersWithSameName(),this.isAnimating=!0;let o=Ur(getComputedStyle(this.body).getPropertyValue("--show-duration")),n=getComputedStyle(this.body).getPropertyValue("--wa-transition-easing")||"ease";if(await jr(this.body,[{height:"0",opacity:"0"},{height:`${this.body.scrollHeight}px`,opacity:"1"}],{duration:o,easing:n}),this.animationGeneration!==t)return;this.body.style.height="auto",this.isAnimating=!1,this.dispatchEvent(new tn)}else{let e=new Jo;if(this.dispatchEvent(e),e.defaultPrevented){this.details.open=!0,this.open=!0;return}this.isAnimating=!0;let o=Ur(getComputedStyle(this.body).getPropertyValue("--hide-duration")),n=getComputedStyle(this.body).getPropertyValue("--wa-transition-easing")||"ease";if(await jr(this.body,[{height:`${this.body.scrollHeight}px`,opacity:"1"},{height:"0",opacity:"0"}],{duration:o,easing:n}),this.animationGeneration!==t)return;this.body.style.height="0",this.isAnimating=!1,this.details.open=!1,this.dispatchEvent(new Qo)}}async show(){if(!(this.open||this.disabled))return this.open=!0,Ve(this,"wa-after-show")}async hide(){if(!(!this.open||this.disabled))return this.open=!1,Ve(this,"wa-after-hide")}render(){let t=this.hasUpdated?this.localize.dir()==="rtl":this.dir==="rtl";return Z`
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
              <wa-icon library="system" variant="solid" name=${t?"chevron-left":"chevron-right"}></wa-icon>
            </slot>
            <slot name="collapse-icon">
              <wa-icon library="system" variant="solid" name=${t?"chevron-left":"chevron-right"}></wa-icon>
            </slot>
          </span>
        </summary>

        <div
          class=${xt({body:!0,animating:this.isAnimating})}
          role="region"
          aria-labelledby="header"
        >
          <slot part="content" id="content" class="content"></slot>
        </div>
      </details>
    `}};qt.css=Tl;h([Q("details")],qt.prototype,"details",2);h([Q("summary")],qt.prototype,"header",2);h([Q(".body")],qt.prototype,"body",2);h([Q(".expand-icon-slot")],qt.prototype,"expandIconSlot",2);h([$t()],qt.prototype,"isAnimating",2);h([x({type:Boolean,reflect:!0})],qt.prototype,"open",2);h([x()],qt.prototype,"summary",2);h([x({reflect:!0})],qt.prototype,"name",2);h([x({type:Boolean,reflect:!0})],qt.prototype,"disabled",2);h([x({reflect:!0})],qt.prototype,"appearance",2);h([x({attribute:"icon-placement",reflect:!0})],qt.prototype,"iconPlacement",2);h([et("open",{waitUntilFirstUpdate:!0})],qt.prototype,"handleOpenChange",1);qt=h([mt("wa-details")],qt);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Rl=tt`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function*Qr(t=document.activeElement){t!=null&&(yield t,"shadowRoot"in t&&t.shadowRoot&&t.shadowRoot.mode!=="closed"&&(yield*Qr(t.shadowRoot.activeElement)))}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function _l(t,e){let o=t.metaKey||t.ctrlKey||t.shiftKey||t.altKey;t.key==="Enter"&&!o&&setTimeout(()=>{!t.defaultPrevented&&!t.isComposing&&Ju(e)})}var Zu=new Map([["input",!0],["wa-input",!0],["wa-tag-input",!0],["wa-number-input",!0],["wa-otp-input",!0],["wa-slider",!0]]),Xu=new Map([["button",!1],["checkbox",!1],["color",!1],["date",!1],["datetime-local",!1],["email",!0],["file",!1],["hidden",!1],["image",!1],["month",!1],["number",!0],["password",!0],["radio",!1],["range",!1],["reset",!0],["search",!0],["submit",!1],["tel",!0],["text",!0],["time",!1],["url",!0],["week",!1]]),Yu=t=>{let e=t?.localName;if(!e||!!!Zu.get(e))return!1;if(e!=="input"&&e!=="wa-input")return!0;let n=t.type;return!!Xu.get(n)};function Ju(t){let e=null;if("form"in t&&(e=t.form),!e&&"getForm"in t&&(e=t.getForm()),!e)return;let o=Array.from(e.elements),n=o.find(i=>i.type==="submit");if(n){if(n.matches(":disabled"))return;["input","button"].includes(n.localName)?e.requestSubmit(n):n.click();return}o.filter(Yu).length===1&&e.requestSubmit(null)}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Qu(t,e){try{t.setPointerCapture(e.pointerId)}catch{}}var ts=typeof window<"u"&&"ontouchstart"in window,jn=class{constructor(t,e){this.isActive=!1,this.isDragging=!1,this.handleDragStart=o=>{let n="touches"in o?o.touches[0].clientX:o.clientX,i="touches"in o?o.touches[0].clientY:o.clientY;this.isDragging||!ts&&o.buttons>1||(this.isDragging=!0,o instanceof PointerEvent&&Qu(this.element,o),document.addEventListener("pointerup",this.handleDragStop),document.addEventListener("pointermove",this.handleDragMove),document.addEventListener("pointercancel",this.handleDragStop),document.addEventListener("touchend",this.handleDragStop),document.addEventListener("touchmove",this.handleDragMove),document.addEventListener("touchcancel",this.handleDragStop),this.options.start(n,i))},this.handleDragStop=o=>{let n="changedTouches"in o?o.changedTouches[0].clientX:o.clientX,i="changedTouches"in o?o.changedTouches[0].clientY:o.clientY;this.isDragging=!1,document.removeEventListener("pointerup",this.handleDragStop),document.removeEventListener("pointermove",this.handleDragMove),document.removeEventListener("pointercancel",this.handleDragStop),document.removeEventListener("touchend",this.handleDragStop),document.removeEventListener("touchmove",this.handleDragMove),document.removeEventListener("touchcancel",this.handleDragStop),this.options.stop(n,i)},this.handleDragMove=o=>{let n="touches"in o?o.touches[0].clientX:o.clientX,i="touches"in o?o.touches[0].clientY:o.clientY;window.getSelection()?.removeAllRanges(),this.options.move(n,i)},this.element=t,this.options={start:()=>{},stop:()=>{},move:()=>{},...e},this.start()}start(){this.isActive||(this.element.addEventListener("pointerdown",this.handleDragStart),ts&&this.element.addEventListener("touchstart",this.handleDragStart),this.isActive=!0)}stop(){document.removeEventListener("pointerup",this.handleDragStop),document.removeEventListener("pointermove",this.handleDragMove),document.removeEventListener("pointercancel",this.handleDragStop),document.removeEventListener("touchend",this.handleDragStop),document.removeEventListener("touchmove",this.handleDragMove),document.removeEventListener("touchcancel",this.handleDragStop),this.element.removeEventListener("pointerdown",this.handleDragStart),ts&&this.element.removeEventListener("touchstart",this.handleDragStart),this.isActive=!1,this.isDragging=!1}toggle(t){(t!==void 0?t:!this.isActive)?this.start():this.stop()}};var Ol="useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict";var zl=(t=21)=>{let e="",o=crypto.getRandomValues(new Uint8Array(t|=0));for(;t--;)e+=Ol[o[t]&63];return e};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function ce(t,e,o){let n=i=>Object.is(i,-0)?0:i;return t<e?n(e):t>o?n(o):n(t)}function Pl(t=""){return`${t}${zl()}`}/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Il="important",th=" !"+Il,$o=eo(class extends Me{constructor(t){if(super(t),t.type!==ae.ATTRIBUTE||t.name!=="style"||t.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(t){return Object.keys(t).reduce((e,o)=>{let n=t[o];return n==null?e:e+`${o=o.includes("-")?o:o.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${n};`},"")}update(t,[e]){let{style:o}=t.element;if(this.ft===void 0)return this.ft=new Set(Object.keys(e)),this.render(e);for(let n of this.ft)e[n]==null&&(this.ft.delete(n),n.includes("-")?o.removeProperty(n):o[n]=null);for(let n in e){let i=e[n];if(i!=null){this.ft.add(n);let r=typeof i=="string"&&i.endsWith(th);n.includes("-")||r?o.setProperty(n,r?i.slice(0,-11):i,r?Il:""):o[n]=i}}return Nt}});/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function es(t,e,o){let n=(t-e)/o;return Math.abs(n-Math.round(n))>1e-9}var eh=()=>({observedAttributes:["min","max","step"],checkValidity(t){let e={message:"",isValid:!0,invalidKeys:[]},o=(n,i,r,s)=>{if(typeof document>"u")return"";let a=document.createElement("input");return a.type="range",a.min=String(i),a.max=String(r),a.step=String(s),a.value=String(n),a.checkValidity(),a.validationMessage};if(t.isRange){let n=t.minValue,i=t.maxValue;if(n<t.min)return e.isValid=!1,e.invalidKeys.push("rangeUnderflow"),e.message=o(n,t.min,t.max,t.step)||`Value must be greater than or equal to ${t.min}.`,e;if(i>t.max)return e.isValid=!1,e.invalidKeys.push("rangeOverflow"),e.message=o(i,t.min,t.max,t.step)||`Value must be less than or equal to ${t.max}.`,e;if(t.step&&t.step!==1){let r=es(n,t.min,t.step),s=es(i,t.min,t.step);if(r||s){e.isValid=!1,e.invalidKeys.push("stepMismatch");let a=r?n:i;return e.message=o(a,t.min,t.max,t.step)||`Value must be a multiple of ${t.step}.`,e}}}else{let n=t.value;if(n<t.min)return e.isValid=!1,e.invalidKeys.push("rangeUnderflow"),e.message=o(n,t.min,t.max,t.step)||`Value must be greater than or equal to ${t.min}.`,e;if(n>t.max)return e.isValid=!1,e.invalidKeys.push("rangeOverflow"),e.message=o(n,t.min,t.max,t.step)||`Value must be less than or equal to ${t.max}.`,e;if(t.step&&t.step!==1&&es(n,t.min,t.step))return e.isValid=!1,e.invalidKeys.push("stepMismatch"),e.message=o(n,t.min,t.max,t.step)||`Value must be a multiple of ${t.step}.`,e}return e}}),nt=class extends Pt{constructor(){super(...arguments),this.draggableThumbMin=null,this.draggableThumbMax=null,this.hasSlotController=new no(this,"hint","label"),this.localize=new _t(this),this.activeThumb=null,this.lastTrackPosition=null,this.label="",this.hint="",this.minValue=0,this.maxValue=50,this.defaultValue=this.getAttribute("value")==null?this.minValue:Number(this.getAttribute("value")),this._value=null,this.range=!1,this.disabled=!1,this.readonly=!1,this.orientation="horizontal",this.size="m",this.min=0,this.max=100,this.step=1,this.tooltipDistance=8,this.tooltipPlacement="top",this.withMarkers=!1,this.withTooltip=!1,this.withLabel=!1,this.withHint=!1}static get validators(){return[...super.validators,eh()]}get focusableAnchor(){return this.isRange?this.thumbMin||this.slider:this.slider}get validationTarget(){return this.focusableAnchor}get value(){if(this.valueHasChanged){let e=this._value??this.minValue??0;return ce(e,this.min,this.max)}let t=this._value??this.defaultValue;return ce(t,this.min,this.max)}set value(t){t=Number(t)??this.minValue,this._value!==t&&(this.valueHasChanged=!0,this._value=t)}get isRange(){return this.range}handleSizeChange(){Te(this.localName,this.size)}firstUpdated(t){super.firstUpdated(t),this.isRange?(this.draggableThumbMin=new jn(this.thumbMin,{start:()=>{this.activeThumb="min",this.trackBoundingClientRect=this.track.getBoundingClientRect(),this.valueWhenDraggingStarted=this.minValue,this.customStates.set("dragging",!0),this.showRangeTooltips()},move:(e,o)=>{this.setThumbValueFromCoordinates(e,o,"min")},stop:()=>{this.minValue!==this.valueWhenDraggingStarted&&(this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0),this.hideRangeTooltips(),this.customStates.set("dragging",!1),this.valueWhenDraggingStarted=void 0,this.activeThumb=null}}),this.draggableThumbMax=new jn(this.thumbMax,{start:()=>{this.activeThumb="max",this.trackBoundingClientRect=this.track.getBoundingClientRect(),this.valueWhenDraggingStarted=this.maxValue,this.customStates.set("dragging",!0),this.showRangeTooltips()},move:(e,o)=>{this.setThumbValueFromCoordinates(e,o,"max")},stop:()=>{this.maxValue!==this.valueWhenDraggingStarted&&(this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0),this.hideRangeTooltips(),this.customStates.set("dragging",!1),this.valueWhenDraggingStarted=void 0,this.activeThumb=null}}),this.draggableTrack=new jn(this.track,{start:(e,o)=>{if(this.trackBoundingClientRect=this.track.getBoundingClientRect(),this.activeThumb)this.valueWhenDraggingStarted=this.activeThumb==="min"?this.minValue:this.maxValue;else{let n=this.getValueFromCoordinates(e,o),i=Math.abs(n-this.minValue),r=Math.abs(n-this.maxValue);if(i===r)if(n>this.maxValue)this.activeThumb="max";else if(n<this.minValue)this.activeThumb="min";else{let s=this.localize.dir()==="rtl",a=this.orientation==="vertical",l=a?o:e,c=this.lastTrackPosition||l;this.lastTrackPosition=l;let d=l>c!==s&&!a||l<c&&a;this.activeThumb=d?"max":"min"}else this.activeThumb=i<=r?"min":"max";this.valueWhenDraggingStarted=this.activeThumb==="min"?this.minValue:this.maxValue}this.customStates.set("dragging",!0),this.setThumbValueFromCoordinates(e,o,this.activeThumb),this.showRangeTooltips()},move:(e,o)=>{this.activeThumb&&this.setThumbValueFromCoordinates(e,o,this.activeThumb)},stop:()=>{this.activeThumb&&(this.activeThumb==="min"?this.minValue:this.maxValue)!==this.valueWhenDraggingStarted&&(this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0),this.hideRangeTooltips(),this.customStates.set("dragging",!1),this.valueWhenDraggingStarted=void 0,this.activeThumb=null}})):this.draggableTrack=new jn(this.slider,{start:(e,o)=>{this.trackBoundingClientRect=this.track.getBoundingClientRect(),this.valueWhenDraggingStarted=this.value,this.customStates.set("dragging",!0),this.setValueFromCoordinates(e,o),this.showTooltip()},move:(e,o)=>{this.setValueFromCoordinates(e,o)},stop:()=>{this.value!==this.valueWhenDraggingStarted&&(this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0),this.hideTooltip(),this.customStates.set("dragging",!1),this.valueWhenDraggingStarted=void 0}})}willUpdate(t){this.isRange&&(t.has("minValue")||t.has("maxValue")||t.has("min")||t.has("max"))&&(this.minValue=ce(this.minValue,this.min,this.maxValue),this.maxValue=ce(this.maxValue,this.minValue,this.max)),super.willUpdate(t)}updated(t){if(this.isRange&&(t.has("minValue")||t.has("maxValue"))&&this.updateFormValue(),t.has("disabled")||t.has("readonly")){let e=!(this.disabled||this.readonly);this.isRange&&(this.draggableThumbMin&&this.draggableThumbMin.toggle(e),this.draggableThumbMax&&this.draggableThumbMax.toggle(e)),this.draggableTrack&&this.draggableTrack.toggle(e)}super.updated(t)}formDisabledCallback(t){this.disabled=t}formResetCallback(){this.isRange?(this.minValue=parseFloat(this.getAttribute("min-value")??String(this.min)),this.maxValue=parseFloat(this.getAttribute("max-value")??String(this.max))):(this._value=null,this.defaultValue=this.defaultValue??parseFloat(this.getAttribute("value")??String(this.min))),this.valueHasChanged=!1,this.hasInteracted=!1,super.formResetCallback()}clampAndRoundToStep(t){let e=Number(this.step),o=Number(this.min),n=Number(this.max);t=Math.round((t-o)/e)*e+o,t=ce(t,o,n);let i=r=>(String(r).split(".")[1]||"").replace(/0+$/g,"").length;return parseFloat(t.toFixed(Math.max(i(e),i(o))))}getPercentageFromValue(t){return(t-this.min)/(this.max-this.min)*100}getValueFromCoordinates(t,e){let o=this.localize.dir()==="rtl",n=this.orientation==="vertical",{top:i,right:r,bottom:s,left:a,height:l,width:c}=this.trackBoundingClientRect,d=n?e:t,u=n?{start:i,end:s,size:l}:{start:a,end:r,size:c},m=(n||o?u.end-d:d-u.start)/u.size;return this.clampAndRoundToStep(this.min+(this.max-this.min)*m)}handleBlur(){this.isRange?requestAnimationFrame(()=>{let t=this.shadowRoot?.activeElement;t===this.thumbMin||t===this.thumbMax||this.hideRangeTooltips()}):this.hideTooltip(),this.customStates.set("focused",!1),this.dispatchEvent(new FocusEvent("blur",{bubbles:!0,composed:!0}))}handleFocus(t){let e=t.target;this.isRange?(e===this.thumbMin?this.activeThumb="min":e===this.thumbMax&&(this.activeThumb="max"),this.showRangeTooltips()):this.showTooltip(),this.customStates.set("focused",!0),this.dispatchEvent(new FocusEvent("focus",{bubbles:!0,composed:!0}))}handleKeyDown(t){let e=this.localize.dir()==="rtl",o=t.target;if(this.disabled||this.readonly||this.isRange&&(o===this.thumbMin?this.activeThumb="min":o===this.thumbMax&&(this.activeThumb="max"),!this.activeThumb))return;let n=this.isRange?this.activeThumb==="min"?this.minValue:this.maxValue:this.value,i=n;switch(t.key){case"ArrowUp":case(e?"ArrowLeft":"ArrowRight"):t.preventDefault(),i=this.clampAndRoundToStep(n+this.step);break;case"ArrowDown":case(e?"ArrowRight":"ArrowLeft"):t.preventDefault(),i=this.clampAndRoundToStep(n-this.step);break;case"Home":t.preventDefault(),i=this.isRange&&this.activeThumb==="min"?this.min:this.isRange?this.minValue:this.min;break;case"End":t.preventDefault(),i=this.isRange&&this.activeThumb==="max"?this.max:this.isRange?this.maxValue:this.max;break;case"PageUp":t.preventDefault();let r=Math.max(n+(this.max-this.min)/10,n+this.step);i=this.clampAndRoundToStep(r);break;case"PageDown":t.preventDefault();let s=Math.min(n-(this.max-this.min)/10,n-this.step);i=this.clampAndRoundToStep(s);break;case"Enter":_l(t,this);return}i!==n&&(this.isRange?(this.activeThumb==="min"?i>this.maxValue?(this.maxValue=i,this.minValue=i):this.minValue=Math.max(this.min,i):i<this.minValue?(this.minValue=i,this.maxValue=i):this.maxValue=Math.min(this.max,i),this.updateFormValue()):this.value=ce(i,this.min,this.max),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0)}handleLabelPointerDown(t){t.preventDefault(),this.disabled||(this.isRange?this.thumbMin?.focus():this.slider.focus())}setValueFromCoordinates(t,e){let o=this.value;this.value=this.getValueFromCoordinates(t,e),this.value!==o&&this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))})}setThumbValueFromCoordinates(t,e,o){let n=this.getValueFromCoordinates(t,e),i=o==="min"?this.minValue:this.maxValue;o==="min"?n>this.maxValue?(this.maxValue=n,this.minValue=n):this.minValue=Math.max(this.min,n):n<this.minValue?(this.minValue=n,this.maxValue=n):this.maxValue=Math.min(this.max,n),i!==(o==="min"?this.minValue:this.maxValue)&&(this.updateFormValue(),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))}))}showTooltip(){this.withTooltip&&this.tooltip&&(this.tooltip.open=!0)}hideTooltip(){this.withTooltip&&this.tooltip&&(this.tooltip.open=!1)}showRangeTooltips(){if(!this.withTooltip)return;let t=this.shadowRoot?.getElementById("tooltip-thumb-min"),e=this.shadowRoot?.getElementById("tooltip-thumb-max");this.activeThumb==="min"?(t&&(t.open=!0),e&&(e.open=!1)):this.activeThumb==="max"&&(e&&(e.open=!0),t&&(t.open=!1))}hideRangeTooltips(){if(!this.withTooltip)return;let t=this.shadowRoot?.getElementById("tooltip-thumb-min"),e=this.shadowRoot?.getElementById("tooltip-thumb-max");t&&(t.open=!1),e&&(e.open=!1)}updateFormValue(t){if(this.isRange){let e=new FormData;e.append(this.name||"",String(this.minValue)),e.append(this.name||"",String(this.maxValue)),this.setValue(e,e);return}super.updateFormValue(t)}focus(){this.isRange?this.thumbMin?.focus():this.slider.focus()}blur(){if(this.isRange){for(let t of Qr())if(t===this.thumbMin){this.thumbMin.blur();break}else if(t===this.thumbMax){this.thumbMax.blur();break}}else this.slider.blur()}stepDown(){if(this.isRange){let t=this.clampAndRoundToStep(this.minValue-this.step);this.minValue=ce(t,this.min,this.maxValue),this.updateFormValue()}else{let t=this.clampAndRoundToStep(this.value-this.step);this.value=t}}stepUp(){if(this.isRange){let t=this.clampAndRoundToStep(this.maxValue+this.step);this.maxValue=ce(t,this.minValue,this.max),this.updateFormValue()}else{let t=this.clampAndRoundToStep(this.value+this.step);this.value=t}}render(){let t=this.hasSlotController.test("label","withLabel"),e=this.hasSlotController.test("hint","withHint"),o=this.label?!0:!!t,n=this.hint?!0:!!e,i=this.hasSlotController.test("reference"),r=xt({xs:this.size==="xs",s:this.size==="s"||this.size==="small",m:this.size==="m"||this.size==="medium",l:this.size==="l"||this.size==="large",xl:this.size==="xl",small:this.size==="small"||this.size==="s",medium:this.size==="medium"||this.size==="m",large:this.size==="large"||this.size==="l",horizontal:this.orientation==="horizontal",vertical:this.orientation==="vertical",disabled:this.disabled}),s=[];if(this.withMarkers)for(let p=this.min;p<=this.max;p+=this.step)s.push(this.getPercentageFromValue(p));let a=Z`
      <label
        id="label"
        part="label"
        for=${this.isRange?"thumb-min":"text-box"}
        class=${xt({vh:!o,"has-label":o})}
        @pointerdown=${this.handleLabelPointerDown}
      >
        <slot name="label">${this.label}</slot>
      </label>
    `,l=Z`
      <div
        id="hint"
        part="hint"
        class=${xt({"has-slotted":n})}
      >
        <slot name="hint">${this.hint}</slot>
      </div>
    `,c=this.withMarkers?Z`
          <div id="markers" part="markers">
            ${s.map(p=>Z`<span part="marker" class="marker" style=${$o({"--position":`${p}%`})}></span>`)}
          </div>
        `:"",d=i?Z`
          <div id="references" part="references" aria-hidden="true">
            <slot name="reference"></slot>
          </div>
        `:"",u=(p,m)=>this.withTooltip?Z`
            <wa-tooltip
              id=${`tooltip${p!=="thumb"?"-"+p:""}`}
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
              for=${p}
              activation="manual"
              dir=${this.localize.dir()}
            >
              <span aria-hidden="true">
                ${typeof this.valueFormatter=="function"?this.valueFormatter(m):this.localize.number(m)}
              </span>
            </wa-tooltip>
          `:"";if(this.isRange){let p=ce(this.getPercentageFromValue(this.minValue),0,100),m=ce(this.getPercentageFromValue(this.maxValue),0,100);return Z`
        ${a}

        <div id="slider" part="slider" class=${r}>
          <div id="track" part="track">
            <div
              id="indicator"
              part="indicator"
              style=${$o({"--start":`${Math.min(p,m)}%`,"--end":`${Math.max(p,m)}%`})}
            ></div>

            ${c}

            <span
              id="thumb-min"
              part="thumb thumb-min"
              style=${$o({"--position":`${p}%`})}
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
              style=${$o({"--position":`${m}%`})}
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

        ${u("thumb-min",this.minValue)} ${u("thumb-max",this.maxValue)}
      `}else{let p=ce(this.getPercentageFromValue(this.value),0,100),m=ce(this.getPercentageFromValue(typeof this.indicatorOffset=="number"?this.indicatorOffset:this.min),0,100);return Z`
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
              style=${$o({"--start":`${m}%`,"--end":`${p}%`})}
            ></div>

            ${c}
            <span id="thumb" part="thumb" style=${$o({"--position":`${p}%`})}></span>
          </div>

          ${d} ${l}
        </div>

        ${u("thumb",this.value)}
      `}}};nt.formAssociated=!0;nt.observeSlots=!0;nt.css=[Re,Xo,Rl];h([Q("#slider")],nt.prototype,"slider",2);h([Q("#thumb")],nt.prototype,"thumb",2);h([Q("#thumb-min")],nt.prototype,"thumbMin",2);h([Q("#thumb-max")],nt.prototype,"thumbMax",2);h([Q("#track")],nt.prototype,"track",2);h([Q("#tooltip")],nt.prototype,"tooltip",2);h([x()],nt.prototype,"label",2);h([x({attribute:"hint"})],nt.prototype,"hint",2);h([x({reflect:!0})],nt.prototype,"name",2);h([x({type:Number,attribute:"min-value"})],nt.prototype,"minValue",2);h([x({type:Number,attribute:"max-value"})],nt.prototype,"maxValue",2);h([x({attribute:"value",reflect:!0,type:Number})],nt.prototype,"defaultValue",2);h([$t()],nt.prototype,"value",1);h([x({type:Boolean,reflect:!0})],nt.prototype,"range",2);h([x({type:Boolean})],nt.prototype,"disabled",2);h([x({type:Boolean,reflect:!0})],nt.prototype,"readonly",2);h([x({reflect:!0})],nt.prototype,"orientation",2);h([x({reflect:!0})],nt.prototype,"size",2);h([et("size")],nt.prototype,"handleSizeChange",1);h([x({attribute:"indicator-offset",type:Number})],nt.prototype,"indicatorOffset",2);h([x({type:Number})],nt.prototype,"min",2);h([x({type:Number})],nt.prototype,"max",2);h([x({type:Number})],nt.prototype,"step",2);h([x({type:Boolean})],nt.prototype,"autofocus",2);h([x({attribute:"tooltip-distance",type:Number})],nt.prototype,"tooltipDistance",2);h([x({attribute:"tooltip-placement",reflect:!0})],nt.prototype,"tooltipPlacement",2);h([x({attribute:"with-markers",type:Boolean})],nt.prototype,"withMarkers",2);h([x({attribute:"with-tooltip",type:Boolean})],nt.prototype,"withTooltip",2);h([x({attribute:"with-label",type:Boolean})],nt.prototype,"withLabel",2);h([x({attribute:"with-hint",type:Boolean})],nt.prototype,"withHint",2);h([x({attribute:!1})],nt.prototype,"valueFormatter",2);nt=h([mt("wa-slider")],nt);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Fl=tt`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Bl(t,e){for(;e;){if(e===t)return!0;e instanceof Element&&e.assignedSlot?e=e.assignedSlot:e.parentNode?e=e.parentNode:e instanceof ShadowRoot?e=e.host:e=null}return!1}var At=class extends yt{constructor(){super(...arguments),this.dismissedByPress=!1,this.placement="top",this.disabled=!1,this.distance=8,this.open=!1,this.skidding=0,this.showDelay=150,this.hideDelay=0,this.trigger="hover focus",this.withoutArrow=!1,this.for=null,this.anchor=null,this.eventController=new AbortController,this.handleBlur=()=>{this.dismissedByPress=!1,this.hasTrigger("focus")&&this.hide()},this.handleClick=t=>{if(this.hasTrigger("click")){this.open?this.hide():this.show();return}this.hasTrigger("manual")||t.detail===0&&this.lightDismiss()},this.handleFocus=()=>{this.dismissedByPress||this.hasTrigger("focus")&&this.show()},this.handlePointerDown=t=>{t.pointerType==="touch"||this.hasTrigger("click")||this.hasTrigger("manual")||this.lightDismiss()},this.handleDocumentKeyDown=t=>{this.hasTrigger("manual")||t.key==="Escape"&&this.open&&Si(this)&&(t.preventDefault(),t.stopPropagation(),this.hide())},this.handleDocumentClick=t=>{this.hasTrigger("manual")||this.anchor&&t.composedPath().includes(this.anchor)||this.hide()},this.handleMouseOver=()=>{this.dismissedByPress||this.hasTrigger("hover")&&(clearTimeout(this.hoverTimeout),this.hoverTimeout=window.setTimeout(()=>this.show(),this.showDelay))},this.handleMouseOut=t=>{let e=t.relatedTarget,o=!!(e&&this.anchor&&Bl(this.anchor,e)),n=!!(e&&Bl(this,e));o||n||(this.dismissedByPress=!1,this.hasTrigger("hover")&&(clearTimeout(this.hoverTimeout),this.hoverTimeout=window.setTimeout(()=>{this.hide()},this.hideDelay)))}}connectedCallback(){super.connectedCallback(),typeof document<"u"&&(this.eventController.signal.aborted&&(this.eventController=new AbortController),this.addEventListener("mouseout",this.handleMouseOut),this.dismissedByPress=!1,this.open&&(this.open=!1,this.updateComplete.then(()=>{this.disabled||(this.open=!0)})),this.id||(this.id=Pl("wa-tooltip-")),this.for&&this.anchor?(this.anchor=null,this.handleForChange()):this.for&&this.handleForChange())}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("keydown",this.handleDocumentKeyDown),document.removeEventListener("click",this.handleDocumentClick),en(this),this.eventController.abort(null),this.anchor&&this.removeFromAriaLabelledBy(this.anchor,this.id)}firstUpdated(t){this.body.hidden=!this.open,this.open&&(this.popup.active=!0,this.popup.reposition()),super.firstUpdated(t)}lightDismiss(){clearTimeout(this.hoverTimeout),this.dismissedByPress=!0,this.hide()}hasTrigger(t){return this.trigger.split(" ").includes(t)}addToAriaLabelledBy(t,e){let n=(t.getAttribute("aria-labelledby")||"").split(/\s+/).filter(Boolean);n.includes(e)||(n.push(e),t.setAttribute("aria-labelledby",n.join(" ")))}removeFromAriaLabelledBy(t,e){let i=(t.getAttribute("aria-labelledby")||"").split(/\s+/).filter(Boolean).filter(r=>r!==e);i.length>0?t.setAttribute("aria-labelledby",i.join(" ")):t.removeAttribute("aria-labelledby")}async handleOpenChange(){if(this.open){if(this.disabled){this.open=!1;return}let t=new Yo;if(this.dispatchEvent(t),t.defaultPrevented){this.open=!1;return}this.hasTrigger("manual")||(document.addEventListener("keydown",this.handleDocumentKeyDown,{signal:this.eventController.signal}),document.addEventListener("click",this.handleDocumentClick,{signal:this.eventController.signal}),Ci(this)),this.body.hidden=!1,this.popup.active=!0,await on(this.popup.popup,"show-with-scale"),this.popup.reposition(),this.dispatchEvent(new tn)}else{let t=new Jo;if(this.dispatchEvent(t),t.defaultPrevented){this.open=!0;return}document.removeEventListener("keydown",this.handleDocumentKeyDown),document.removeEventListener("click",this.handleDocumentClick),en(this),await on(this.popup.popup,"hide-with-scale"),this.popup.active=!1,this.body.hidden=!0,this.dispatchEvent(new Qo)}}handleForChange(){let t=this.getRootNode?.();if(!t)return;let e=this.for?t.getElementById?.(this.for):null,o=this.anchor;if(e===o)return;this.dismissedByPress=!1;let{signal:n}=this.eventController;e&&(this.addToAriaLabelledBy(e,this.id),e.addEventListener("blur",this.handleBlur,{capture:!0,signal:n}),e.addEventListener("focus",this.handleFocus,{capture:!0,signal:n}),e.addEventListener("click",this.handleClick,{signal:n}),e.addEventListener("pointerdown",this.handlePointerDown,{signal:n}),e.addEventListener("mouseover",this.handleMouseOver,{signal:n}),e.addEventListener("mouseout",this.handleMouseOut,{signal:n})),o&&(this.removeFromAriaLabelledBy(o,this.id),o.removeEventListener("blur",this.handleBlur,{capture:!0}),o.removeEventListener("focus",this.handleFocus,{capture:!0}),o.removeEventListener("click",this.handleClick),o.removeEventListener("pointerdown",this.handlePointerDown),o.removeEventListener("mouseover",this.handleMouseOver),o.removeEventListener("mouseout",this.handleMouseOut)),this.anchor=e}async handleOptionsChange(){this.hasUpdated&&(await this.updateComplete,this.popup.reposition())}handleDisabledChange(){this.disabled&&this.open&&this.hide()}async show(){if(!(this.open||this.disabled))return this.open=!0,Ve(this,"wa-after-show")}async hide(){if(this.open)return this.open=!1,Ve(this,"wa-after-hide")}render(){return Z`
      <wa-popup
        part="base tooltip"
        exportparts="
          popup:base__popup,
          arrow:base__arrow,
          popup:tooltip__popup,
          arrow:tooltip__arrow
        "
        class=${xt({tooltip:!0,"tooltip-open":this.open})}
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
    `}};At.css=Fl;At.dependencies={"wa-popup":ft};h([Q("slot:not([name])")],At.prototype,"defaultSlot",2);h([Q(".body")],At.prototype,"body",2);h([Q("wa-popup")],At.prototype,"popup",2);h([x()],At.prototype,"placement",2);h([x({type:Boolean,reflect:!0})],At.prototype,"disabled",2);h([x({type:Number})],At.prototype,"distance",2);h([x({type:Boolean,reflect:!0})],At.prototype,"open",2);h([x({type:Number})],At.prototype,"skidding",2);h([x({attribute:"show-delay",type:Number})],At.prototype,"showDelay",2);h([x({attribute:"hide-delay",type:Number})],At.prototype,"hideDelay",2);h([x()],At.prototype,"trigger",2);h([x({attribute:"without-arrow",type:Boolean,reflect:!0})],At.prototype,"withoutArrow",2);h([x()],At.prototype,"for",2);h([$t()],At.prototype,"anchor",2);h([et("open",{waitUntilFirstUpdate:!0})],At.prototype,"handleOpenChange",1);h([et("for")],At.prototype,"handleForChange",1);h([et(["distance","placement","skidding"])],At.prototype,"handleOptionsChange",1);h([et("disabled")],At.prototype,"handleDisabledChange",1);At=h([mt("wa-tooltip")],At);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Dl=tt`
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
 */var Nl=eo(class extends Me{constructor(t){if(super(t),t.type!==ae.PROPERTY&&t.type!==ae.ATTRIBUTE&&t.type!==ae.BOOLEAN_ATTRIBUTE)throw Error("The `live` directive is not allowed on child or event bindings");if(!Da(t))throw Error("`live` bindings can only contain a single expression")}render(t){return t}update(t,[e]){if(e===Nt||e===vt)return e;let o=t.element,n=t.name;if(t.type===ae.PROPERTY){if(e===o[n])return Nt}else if(t.type===ae.BOOLEAN_ATTRIBUTE){if(!!e===o.hasAttribute(n))return Nt}else if(t.type===ae.ATTRIBUTE&&o.getAttribute(n)===e+"")return Nt;return Na(t),e}});/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ot=class extends Pt{constructor(){super(...arguments),this.hasSlotController=new no(this,"hint"),this.localize=new _t(this),this.title="",this.name=null,this._value=this.getAttribute("value")??null,this.size="m",this.disabled=!1,this._checked=null,this.defaultChecked=this.hasAttribute("checked"),this.required=!1,this.hint="",this.withHint=!1}static get validators(){return[...super.validators,gi()]}get value(){return this._value??"on"}set value(t){this._value=t}handleSizeChange(){Te(this.localName,this.size)}get checked(){return this.valueHasChanged?!!this._checked:this._checked??this.defaultChecked}set checked(t){this._checked=!!t,this.valueHasChanged=!0}handleClick(){this.hasInteracted=!0,this.checked=!this.checked,this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))})}handleKeyDown(t){let e=this.localize.dir()==="rtl";if(t.key==="ArrowLeft"){if(t.preventDefault(),this.checked===e)return;this.checked=e,this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0})),this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))})}if(t.key==="ArrowRight"){if(t.preventDefault(),this.checked===!e)return;this.checked=!e,this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0})),this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))})}}willUpdate(t){super.willUpdate(t),(t.has("value")||t.has("checked")||t.has("defaultChecked")||t.has("disabled"))&&this.handleValueOrCheckedChange()}handleValueOrCheckedChange(){if(this.didSSR&&!this.hasUpdated){this.updateComplete.then(()=>{this.handleValueOrCheckedChange()});return}this.setValue(this.checked?this.value:null,this._value),this.updateValidity()}handleStateChange(){this.hasUpdated&&(this.input.checked=this.checked),this.customStates.set("checked",this.checked),this.updateValidity()}handleDisabledChange(){this.updateValidity()}click(){this.input.click()}focus(t){this.input.focus(t)}blur(){this.input.blur()}setValue(t,e){if(!this.checked){this.internals.setFormValue(null,null);return}this.internals.setFormValue(t??"on",e)}formResetCallback(){this._checked=null,super.formResetCallback(),this.handleValueOrCheckedChange()}render(){let t=this.hasSlotController.test("hint","withHint"),e=this.hint?!0:!!t,o=this.didSSR&&!this.hasUpdated?this.checked:this.defaultChecked,n=this.didSSR&&!this.hasUpdated?null:Nl(this.checked);return Z`
      <label
        part="base switch"
        class=${xt({checked:this.checked,disabled:this.disabled})}
      >
        <input
          class="input"
          type="checkbox"
          title=${this.title}
          name=${Kt(this.name)}
          value=${Kt(this.value)}
          .checked=${Kt(n)}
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
        class=${xt({"has-slotted":e})}
        aria-hidden=${e?"false":"true"}
        >${this.hint}</slot
      >
    `}};Ot.shadowRootOptions={...Pt.shadowRootOptions,delegatesFocus:!0};Ot.css=[Xo,Re,Dl];h([Q('input[type="checkbox"]')],Ot.prototype,"input",2);h([x()],Ot.prototype,"title",2);h([x({reflect:!0})],Ot.prototype,"name",2);h([x({reflect:!0})],Ot.prototype,"value",1);h([x({reflect:!0})],Ot.prototype,"size",2);h([et("size")],Ot.prototype,"handleSizeChange",1);h([x({type:Boolean})],Ot.prototype,"disabled",2);h([x({type:Boolean,attribute:!1})],Ot.prototype,"checked",1);h([x({type:Boolean,attribute:"checked",reflect:!0})],Ot.prototype,"defaultChecked",2);h([x({type:Boolean,reflect:!0})],Ot.prototype,"required",2);h([x({attribute:"hint"})],Ot.prototype,"hint",2);h([x({attribute:"with-hint",type:Boolean})],Ot.prototype,"withHint",2);h([et(["checked","defaultChecked"])],Ot.prototype,"handleStateChange",1);h([et("disabled",{waitUntilFirstUpdate:!0})],Ot.prototype,"handleDisabledChange",1);Ot=h([mt("wa-switch")],Ot);Ot.disableWarning?.("change-in-update");/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Hl='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M213.66,101.66l-80,80a8,8,0,0,1-11.32,0l-80-80A8,8,0,0,1,53.66,90.34L128,164.69l74.34-74.35a8,8,0,0,1,11.32,11.32Z"/></svg>';var Vl='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M213.66,165.66a8,8,0,0,1-11.32,0L128,91.31,53.66,165.66a8,8,0,0,1-11.32-11.32l80-80a8,8,0,0,1,11.32,0l80,80A8,8,0,0,1,213.66,165.66Z"/></svg>';var jl='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M165.66,202.34a8,8,0,0,1-11.32,11.32l-80-80a8,8,0,0,1,0-11.32l80-80a8,8,0,0,1,11.32,11.32L91.31,128Z"/></svg>';var Ul='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M181.66,133.66l-80,80a8,8,0,0,1-11.32-11.32L164.69,128,90.34,53.66a8,8,0,0,1,11.32-11.32l80,80A8,8,0,0,1,181.66,133.66Z"/></svg>';var Wl='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M229.66,77.66l-128,128a8,8,0,0,1-11.32,0l-56-56a8,8,0,0,1,11.32-11.32L96,188.69,218.34,66.34a8,8,0,0,1,11.32,11.32Z"/></svg>';var ql='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z"/></svg>';var Gl='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M165.66,101.66,139.31,128l26.35,26.34a8,8,0,0,1-11.32,11.32L128,139.31l-26.34,26.35a8,8,0,0,1-11.32-11.32L116.69,128,90.34,101.66a8,8,0,0,1,11.32-11.32L128,116.69l26.34-26.35a8,8,0,0,1,11.32,11.32ZM232,128A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88,88,0,1,0-88,88A88.1,88.1,0,0,0,216,128Z"/></svg>';var Kl='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M224,128a8,8,0,0,1-8,8H40a8,8,0,0,1,0-16H216A8,8,0,0,1,224,128Z"/></svg>';var Zl='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M224,128a8,8,0,0,1-8,8H136v80a8,8,0,0,1-16,0V136H40a8,8,0,0,1,0-16h80V40a8,8,0,0,1,16,0v80h80A8,8,0,0,1,224,128Z"/></svg>';var Xl='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M247.31,124.76c-.35-.79-8.82-19.58-27.65-38.41C194.57,61.26,162.88,48,128,48S61.43,61.26,36.34,86.35C17.51,105.18,9,124,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208s66.57-13.26,91.66-38.34c18.83-18.83,27.3-37.61,27.65-38.4A8,8,0,0,0,247.31,124.76ZM128,192c-30.78,0-57.67-11.19-79.93-33.25A133.47,133.47,0,0,1,25,128,133.33,133.33,0,0,1,48.07,97.25C70.33,75.19,97.22,64,128,64s57.67,11.19,79.93,33.25A133.46,133.46,0,0,1,231.05,128C223.84,141.46,192.43,192,128,192Zm0-112a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Z"/></svg>';var Yl='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M53.92,34.62A8,8,0,1,0,42.08,45.38L61.32,66.55C25,88.84,9.38,123.2,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208a127.11,127.11,0,0,0,52.07-10.83l22,24.21a8,8,0,1,0,11.84-10.76Zm47.33,75.84,41.67,45.85a32,32,0,0,1-41.67-45.85ZM128,192c-30.78,0-57.67-11.19-79.93-33.25A133.16,133.16,0,0,1,25,128c4.69-8.79,19.66-33.39,47.35-49.38l18,19.75a48,48,0,0,0,63.66,70l14.73,16.2A112,112,0,0,1,128,192Zm6-95.43a8,8,0,0,1,3-15.72,48.16,48.16,0,0,1,38.77,42.64,8,8,0,0,1-7.22,8.71,6.39,6.39,0,0,1-.75,0,8,8,0,0,1-8-7.26A32.09,32.09,0,0,0,134,96.57Zm113.28,34.69c-.42.94-10.55,23.37-33.36,43.8a8,8,0,1,1-10.67-11.92A132.77,132.77,0,0,0,231.05,128a133.15,133.15,0,0,0-23.12-30.77C185.67,75.19,158.78,64,128,64a118.37,118.37,0,0,0-19.36,1.57A8,8,0,1,1,106,49.79,134,134,0,0,1,128,48c34.88,0,66.57,13.26,91.66,38.35,18.83,18.83,27.3,37.62,27.65,38.41A8,8,0,0,1,247.31,131.26Z"/></svg>';var Jl='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M104,60A12,12,0,1,1,92,48,12,12,0,0,1,104,60Zm60,12a12,12,0,1,0-12-12A12,12,0,0,0,164,72ZM92,116a12,12,0,1,0,12,12A12,12,0,0,0,92,116Zm72,0a12,12,0,1,0,12,12A12,12,0,0,0,164,116ZM92,184a12,12,0,1,0,12,12A12,12,0,0,0,92,184Zm72,0a12,12,0,1,0,12,12A12,12,0,0,0,164,184Z"/></svg>';var Ql='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M140,128a12,12,0,1,1-12-12A12,12,0,0,1,140,128Zm56-12a12,12,0,1,0,12,12A12,12,0,0,0,196,116ZM60,116a12,12,0,1,0,12,12A12,12,0,0,0,60,116Z"/></svg>';var tc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M205.66,117.66a8,8,0,0,1-11.32,0L136,59.31V216a8,8,0,0,1-16,0V59.31L61.66,117.66a8,8,0,0,1-11.32-11.32l72-72a8,8,0,0,1,11.32,0l72,72A8,8,0,0,1,205.66,117.66Z"/></svg>';var ec='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M205.66,149.66l-72,72a8,8,0,0,1-11.32,0l-72-72a8,8,0,0,1,11.32-11.32L120,196.69V40a8,8,0,0,1,16,0V196.69l58.34-58.35a8,8,0,0,1,11.32,11.32Z"/></svg>';var oc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M224,128a8,8,0,0,1-8,8H59.31l58.35,58.34a8,8,0,0,1-11.32,11.32l-72-72a8,8,0,0,1,0-11.32l72-72a8,8,0,0,1,11.32,11.32L59.31,120H216A8,8,0,0,1,224,128Z"/></svg>';var nc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M221.66,133.66l-72,72a8,8,0,0,1-11.32-11.32L196.69,136H40a8,8,0,0,1,0-16H196.69L138.34,61.66a8,8,0,0,1,11.32-11.32l72,72A8,8,0,0,1,221.66,133.66Z"/></svg>';var ic='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M216,48H176V40a24,24,0,0,0-24-24H104A24,24,0,0,0,80,40v8H40a8,8,0,0,0,0,16h8V208a16,16,0,0,0,16,16H192a16,16,0,0,0,16-16V64h8a8,8,0,0,0,0-16ZM96,40a8,8,0,0,1,8-8h48a8,8,0,0,1,8,8v8H96Zm96,168H64V64H192ZM112,104v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Zm48,0v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Z"/></svg>';var rc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M227.31,73.37,182.63,28.68a16,16,0,0,0-22.63,0L36.69,152A15.86,15.86,0,0,0,32,163.31V208a16,16,0,0,0,16,16H92.69A15.86,15.86,0,0,0,104,219.31L227.31,96a16,16,0,0,0,0-22.63ZM92.69,208H48V163.31l88-88L180.69,120ZM192,108.68,147.31,64l24-24L216,84.68Z"/></svg>';var sc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M224,128a96,96,0,0,1-94.71,96H128A95.38,95.38,0,0,1,62.1,197.8a8,8,0,0,1,11-11.63A80,80,0,1,0,71.43,71.39a3.07,3.07,0,0,1-.26.25L44.59,96H72a8,8,0,0,1,0,16H24a8,8,0,0,1-8-8V56a8,8,0,0,1,16,0V85.8L60.25,60A96,96,0,0,1,224,128Z"/></svg>';var ac='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M178.48,115.7A44,44,0,0,0,148,40H80a8,8,0,0,0-8,8V200a8,8,0,0,0,8,8h80a48,48,0,0,0,18.48-92.3ZM88,56h60a28,28,0,0,1,0,56H88Zm72,136H88V128h72a32,32,0,0,1,0,64Z"/></svg>';var lc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M200,56a8,8,0,0,1-8,8H157.77L115.1,192H144a8,8,0,0,1,0,16H64a8,8,0,0,1,0-16H98.23L140.9,64H112a8,8,0,0,1,0-16h80A8,8,0,0,1,200,56Z"/></svg>';var cc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M200,224a8,8,0,0,1-8,8H64a8,8,0,0,1,0-16H192A8,8,0,0,1,200,224Zm-72-24a64.07,64.07,0,0,0,64-64V56a8,8,0,0,0-16,0v80a48,48,0,0,1-96,0V56a8,8,0,0,0-16,0v80A64.07,64.07,0,0,0,128,200Z"/></svg>';var dc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M87.24,52.59a8,8,0,0,0-14.48,0l-64,136a8,8,0,1,0,14.48,6.81L39.9,160h80.2l16.66,35.4a8,8,0,1,0,14.48-6.81ZM47.43,144,80,74.79,112.57,144ZM200,96c-12.76,0-22.73,3.47-29.63,10.32a8,8,0,0,0,11.26,11.36c3.8-3.77,10-5.68,18.37-5.68,13.23,0,24,9,24,20v3.22A42.76,42.76,0,0,0,200,128c-22.06,0-40,16.15-40,36s17.94,36,40,36a42.73,42.73,0,0,0,24-7.25,8,8,0,0,0,16-.75V132C240,112.15,222.06,96,200,96Zm0,88c-13.23,0-24-9-24-20s10.77-20,24-20,24,9,24,20S213.23,184,200,184Z"/></svg>';var pc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M32,64a8,8,0,0,1,8-8H216a8,8,0,0,1,0,16H40A8,8,0,0,1,32,64Zm8,48H168a8,8,0,0,0,0-16H40a8,8,0,0,0,0,16Zm176,24H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm-48,40H40a8,8,0,0,0,0,16H168a8,8,0,0,0,0-16Z"/></svg>';var uc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M32,64a8,8,0,0,1,8-8H216a8,8,0,0,1,0,16H40A8,8,0,0,1,32,64ZM64,96a8,8,0,0,0,0,16H192a8,8,0,0,0,0-16Zm152,40H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm-24,40H64a8,8,0,0,0,0,16H192a8,8,0,0,0,0-16Z"/></svg>';var hc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M32,64a8,8,0,0,1,8-8H216a8,8,0,0,1,0,16H40A8,8,0,0,1,32,64ZM216,96H88a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm0,40H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm0,40H88a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Z"/></svg>';var mc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M32,64a8,8,0,0,1,8-8H216a8,8,0,0,1,0,16H40A8,8,0,0,1,32,64ZM216,96H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm0,40H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm0,40H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Z"/></svg>';/*! Phosphor Icons, MIT License, Copyright (c) 2023 Phosphor Icons. https://phosphoricons.com */var Oi={"chevron-down":Hl,"chevron-up":Vl,"chevron-left":jl,"chevron-right":Ul,check:Wl,xmark:ql,"circle-xmark":Gl,minus:Kl,plus:Zl,eye:Xl,"eye-slash":Yl,"grip-vertical":Jl,ellipsis:Ql,"arrow-up":tc,"arrow-down":ec,"arrow-left":oc,"arrow-right":nc,trash:ic,pencil:rc,undo:sc,"text-b":ac,"text-italic":lc,"text-underline":cc,"text-aa":dc,"text-align-left":pc,"text-align-center":uc,"text-align-right":hc,"text-align-justify":mc},fc=t=>`data:image/svg+xml,${encodeURIComponent(t)}`;xi("system",{resolver:(t,e,o,n)=>Oi[t]?fc(Oi[t]):Rn.resolver(t,e,o,n),mutator:t=>t.setAttribute("fill","currentColor")});xi("default",{resolver:t=>fc(Oi[t]??Oi.ellipsis),mutator:t=>t.setAttribute("fill","currentColor")});var gc=matchMedia("(prefers-color-scheme: dark)"),bc=()=>document.documentElement.classList.toggle("wa-dark",gc.matches);bc();gc.addEventListener("change",bc);var os={home:'<path d="M219.31,108.68l-80-80a16,16,0,0,0-22.62,0l-80,80A15.87,15.87,0,0,0,32,120v96a8,8,0,0,0,8,8h64a8,8,0,0,0,8-8V160h32v56a8,8,0,0,0,8,8h64a8,8,0,0,0,8-8V120A15.87,15.87,0,0,0,219.31,108.68ZM208,208H160V152a8,8,0,0,0-8-8H104a8,8,0,0,0-8,8v56H48V120l80-80,80,80Z"/>',active:'<path d="M232.07,186.76a80,80,0,0,0-62.5-114.17A80,80,0,1,0,23.93,138.76l-7.27,24.71a16,16,0,0,0,19.87,19.87l24.71-7.27a80.39,80.39,0,0,0,25.18,7.35,80,80,0,0,0,108.34,40.65l24.71,7.27a16,16,0,0,0,19.87-19.86ZM62,159.5a8.28,8.28,0,0,0-2.26.32L32,168l8.17-27.76a8,8,0,0,0-.63-6,64,64,0,1,1,26.26,26.26A8,8,0,0,0,62,159.5Zm153.79,28.73L224,216l-27.76-8.17a8,8,0,0,0-6,.63,64.05,64.05,0,0,1-85.87-24.88A79.93,79.93,0,0,0,174.7,89.71a64,64,0,0,1,41.75,92.48A8,8,0,0,0,215.82,188.23Z"/>',newposts:'<path d="M197.58,129.06,146,110l-19-51.62a15.92,15.92,0,0,0-29.88,0L78,110l-51.62,19a15.92,15.92,0,0,0,0,29.88L78,178l19,51.62a15.92,15.92,0,0,0,29.88,0L146,178l51.62-19a15.92,15.92,0,0,0,0-29.88ZM137,164.22a8,8,0,0,0-4.74,4.74L112,223.85,91.78,169A8,8,0,0,0,87,164.22L32.15,144,87,123.78A8,8,0,0,0,91.78,119L112,64.15,132.22,119a8,8,0,0,0,4.74,4.74L191.85,144ZM144,40a8,8,0,0,1,8-8h16V16a8,8,0,0,1,16,0V32h16a8,8,0,0,1,0,16H184V64a8,8,0,0,1-16,0V48H152A8,8,0,0,1,144,40ZM248,88a8,8,0,0,1-8,8h-8v8a8,8,0,0,1-16,0V96h-8a8,8,0,0,1,0-16h8V72a8,8,0,0,1,16,0v8h8A8,8,0,0,1,248,88Z"/>',members:'<path d="M117.25,157.92a60,60,0,1,0-66.5,0A95.83,95.83,0,0,0,3.53,195.63a8,8,0,1,0,13.4,8.74,80,80,0,0,1,134.14,0,8,8,0,0,0,13.4-8.74A95.83,95.83,0,0,0,117.25,157.92ZM40,108a44,44,0,1,1,44,44A44.05,44.05,0,0,1,40,108Zm210.14,98.7a8,8,0,0,1-11.07-2.33A79.83,79.83,0,0,0,172,168a8,8,0,0,1,0-16,44,44,0,1,0-16.34-84.87,8,8,0,1,1-5.94-14.85,60,60,0,0,1,55.53,105.64,95.83,95.83,0,0,1,47.22,37.71A8,8,0,0,1,250.14,206.7Z"/>',statslink:'<path d="M224,200h-8V40a8,8,0,0,0-8-8H152a8,8,0,0,0-8,8V80H96a8,8,0,0,0-8,8v40H48a8,8,0,0,0-8,8v64H32a8,8,0,0,0,0,16H224a8,8,0,0,0,0-16ZM160,48h40V200H160ZM104,96h40V200H104ZM56,144H88v56H56Z"/>',help:'<path d="M140,180a12,12,0,1,1-12-12A12,12,0,0,1,140,180ZM128,72c-22.06,0-40,16.15-40,36v4a8,8,0,0,0,16,0v-4c0-11,10.77-20,24-20s24,9,24,20-10.77,20-24,20a8,8,0,0,0-8,8v8a8,8,0,0,0,16,0v-.72c18.24-3.35,32-17.9,32-35.28C168,88.15,150.06,72,128,72Zm104,56A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88,88,0,1,0-88,88A88.1,88.1,0,0,0,216,128Z"/>',searchlink:'<path d="M229.66,218.34l-50.07-50.06a88.11,88.11,0,1,0-11.31,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z"/>',account:'<path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24ZM74.08,197.5a64,64,0,0,1,107.84,0,87.83,87.83,0,0,1-107.84,0ZM96,120a32,32,0,1,1,32,32A32,32,0,0,1,96,120Zm97.76,66.41a79.66,79.66,0,0,0-36.06-28.75,48,48,0,1,0-59.4,0,79.66,79.66,0,0,0-36.06,28.75,88,88,0,1,1,131.52,0Z"/>',settings:'<path d="M128,80a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Zm109.94-52.79a8,8,0,0,0-3.89-5.4l-29.83-17-.12-33.62a8,8,0,0,0-2.83-6.08,111.91,111.91,0,0,0-36.72-20.67,8,8,0,0,0-6.46.59L128,41.85,97.88,25a8,8,0,0,0-6.47-.6A112.1,112.1,0,0,0,54.73,45.15a8,8,0,0,0-2.83,6.07l-.15,33.65-29.83,17a8,8,0,0,0-3.89,5.4,106.47,106.47,0,0,0,0,41.56,8,8,0,0,0,3.89,5.4l29.83,17,.12,33.62a8,8,0,0,0,2.83,6.08,111.91,111.91,0,0,0,36.72,20.67,8,8,0,0,0,6.46-.59L128,214.15,158.12,231a7.91,7.91,0,0,0,3.9,1,8.09,8.09,0,0,0,2.57-.42,112.1,112.1,0,0,0,36.68-20.73,8,8,0,0,0,2.83-6.07l.15-33.65,29.83-17a8,8,0,0,0,3.89-5.4A106.47,106.47,0,0,0,237.94,107.21Zm-15,34.91-28.57,16.25a8,8,0,0,0-3,3c-.58,1-1.19,2.06-1.81,3.06a7.94,7.94,0,0,0-1.22,4.21l-.15,32.25a95.89,95.89,0,0,1-25.37,14.3L134,199.13a8,8,0,0,0-3.91-1h-.19c-1.21,0-2.43,0-3.64,0a8.08,8.08,0,0,0-4.1,1l-28.84,16.1A96,96,0,0,1,67.88,201l-.11-32.2a8,8,0,0,0-1.22-4.22c-.62-1-1.23-2-1.8-3.06a8.09,8.09,0,0,0-3-3.06l-28.6-16.29a90.49,90.49,0,0,1,0-28.26L61.67,97.63a8,8,0,0,0,3-3c.58-1,1.19-2.06,1.81-3.06a7.94,7.94,0,0,0,1.22-4.21l.15-32.25a95.89,95.89,0,0,1,25.37-14.3L122,56.87a8,8,0,0,0,4.1,1c1.21,0,2.43,0,3.64,0a8.08,8.08,0,0,0,4.1-1l28.84-16.1A96,96,0,0,1,188.12,55l.11,32.2a8,8,0,0,0,1.22,4.22c.62,1,1.23,2,1.8,3.06a8.09,8.09,0,0,0,3,3.06l28.6,16.29A90.49,90.49,0,0,1,222.9,142.12Z"/>',messages:'<path d="M224,48H32a8,8,0,0,0-8,8V192a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A8,8,0,0,0,224,48ZM203.43,64,128,133.15,52.57,64ZM216,192H40V74.19l82.59,75.71a8,8,0,0,0,10.82,0L216,74.19V192Z"/>',admincp:'<path d="M80.57,117A8,8,0,0,1,91,112.57l29,11.61V96a8,8,0,0,1,16,0v28.18l29-11.61A8,8,0,1,1,171,127.43l-30.31,12.12L158.4,163.2a8,8,0,1,1-12.8,9.6L128,149.33,110.4,172.8a8,8,0,1,1-12.8-9.6l17.74-23.65L85,127.43A8,8,0,0,1,80.57,117ZM224,56v56c0,52.72-25.52,84.67-46.93,102.19-23.06,18.86-46,25.27-47,25.53a8,8,0,0,1-4.2,0c-1-.26-23.91-6.67-47-25.53C57.52,196.67,32,164.72,32,112V56A16,16,0,0,1,48,40H208A16,16,0,0,1,224,56Zm-16,0L48,56l0,56c0,37.3,13.82,67.51,41.07,89.81A128.25,128.25,0,0,0,128,223.62a129.3,129.3,0,0,0,39.41-22.2C194.34,179.16,208,149.07,208,112Z"/>',modcp:'<path d="M208,40H48A16,16,0,0,0,32,56v56c0,52.72,25.52,84.67,46.93,102.19,23.06,18.86,46,25.26,47,25.53a8,8,0,0,0,4.2,0c1-.27,23.91-6.67,47-25.53C198.48,196.67,224,164.72,224,112V56A16,16,0,0,0,208,40Zm0,72c0,37.07-13.66,67.16-40.6,89.42A129.3,129.3,0,0,1,128,223.62a128.25,128.25,0,0,1-38.92-21.81C61.82,179.51,48,149.3,48,112l0-56,160,0ZM82.34,141.66a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32l-56,56a8,8,0,0,1-11.32,0Z"/>',switcher:'<path d="M213.66,181.66l-32,32a8,8,0,0,1-11.32-11.32L188.69,184H48a8,8,0,0,1,0-16H188.69l-18.35-18.34a8,8,0,0,1,11.32-11.32l32,32A8,8,0,0,1,213.66,181.66Zm-139.32-64a8,8,0,0,0,11.32-11.32L67.31,88H208a8,8,0,0,0,0-16H67.31L85.66,53.66A8,8,0,0,0,74.34,42.34l-32,32a8,8,0,0,0,0,11.32Z"/>',logout:'<path d="M120,216a8,8,0,0,1-8,8H48a8,8,0,0,1-8-8V40a8,8,0,0,1,8-8h64a8,8,0,0,1,0,16H56V208h56A8,8,0,0,1,120,216Zm109.66-93.66-40-40a8,8,0,0,0-11.32,11.32L204.69,120H112a8,8,0,0,0,0,16h92.69l-26.35,26.34a8,8,0,0,0,11.32,11.32l40-40A8,8,0,0,0,229.66,122.34Z"/>',login:'<path d="M141.66,133.66l-40,40a8,8,0,0,1-11.32-11.32L116.69,136H24a8,8,0,0,1,0-16h92.69L90.34,93.66a8,8,0,0,1,11.32-11.32l40,40A8,8,0,0,1,141.66,133.66ZM200,32H136a8,8,0,0,0,0,16h56V208H136a8,8,0,0,0,0,16h64a8,8,0,0,0,8-8V40A8,8,0,0,0,200,32Z"/>',register:'<path d="M256,136a8,8,0,0,1-8,8H232v16a8,8,0,0,1-16,0V144H200a8,8,0,0,1,0-16h16V112a8,8,0,0,1,16,0v16h16A8,8,0,0,1,256,136Zm-57.87,58.85a8,8,0,0,1-12.26,10.3C165.75,181.19,138.09,168,108,168s-57.75,13.19-77.87,37.15a8,8,0,0,1-12.25-10.3c14.94-17.78,33.52-30.41,54.17-37.17a68,68,0,1,1,71.9,0C164.6,164.44,183.18,177.07,198.13,194.85ZM108,152a52,52,0,1,0-52-52A52.06,52.06,0,0,0,108,152Z"/>',link:'<path d="M165.66,90.34a8,8,0,0,1,0,11.32l-64,64a8,8,0,0,1-11.32-11.32l64-64A8,8,0,0,1,165.66,90.34ZM215.6,40.4a56,56,0,0,0-79.2,0L106.34,70.45a8,8,0,0,0,11.32,11.32l30.06-30a40,40,0,0,1,56.57,56.56l-30.07,30.06a8,8,0,0,0,11.31,11.32L215.6,119.6a56,56,0,0,0,0-79.2ZM138.34,174.22l-30.06,30.06a40,40,0,1,1-56.56-56.57l30.05-30.05a8,8,0,0,0-11.32-11.32L40.4,136.4a56,56,0,0,0,79.2,79.2l30.06-30.07a8,8,0,0,0-11.32-11.31Z"/>'};function wc(t,e){return!os[e]||!/^\s*<a[\s>]/.test(t)?t:t.replace(/<a\b/,`<a data-mw-icon="${e}"`).replace(/<span (class="[^"]*\bnm-)/g,"<span data-mw-badge $1")}function vc(t){return t.replace(/ data-mw-icon="[\w-]+"/g,"").replace(/<span data-mw-badge /g,"<span ")}var Th=t=>`url("data:image/svg+xml,${`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 256 256'>${t.replace(/"/g,"'")}</svg>`.replace(/%/g,"%25").replace(/</g,"%3C").replace(/>/g,"%3E").replace(/#/g,"%23")}")`,Rh={round:"999px",soft:"8px",square:"0"};function yc(t){if(!t)return[];let e=t.show==="icons",o=t.size?`${t.size}px`:e?"20px":"1.15em",n=[];n.push(`[data-mw-icon] {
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
  margin-inline-end: ${e?"0":"0.4em"};
  background: currentColor;
  -webkit-mask: var(--mw-ic) center / contain no-repeat;
  mask: var(--mw-ic) center / contain no-repeat;
}`);for(let[i,r]of Object.entries(os))n.push(`[data-mw-icon="${i}"] {
  --mw-ic: ${Th(r)};
}`);if(e&&n.push(`[data-mw-icon] {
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
}`),t.tile!=="none"){let i=e?"0":"0.4em 0.75em",r=e?`
  width: calc(var(--mw-ic-size) + 16px) !important;
  height: calc(var(--mw-ic-size) + 16px) !important;`:"";n.push(`[data-mw-icon] {
  display: inline-flex !important;
  align-items: center;
  justify-content: center;
  padding: ${i} !important;${r}
  background: color-mix(in srgb, var(--color-primary) 14%, transparent) !important;
  border-radius: ${Rh[t.tile]} !important;
  text-decoration: none;
  box-sizing: border-box;
}`,`[data-mw-icon]:hover,
[data-mw-icon]:focus-visible {
  background: color-mix(in srgb, var(--color-primary) 26%, transparent) !important;
}`)}return n}var Ft=["header","navigation","index","postRow","profile","topicList","memberList","boardStats"],xc={board:"Board name",nav:"Navigation",category:"Category headers",forum:"Forum titles",topic:"Topic titles",postname:"Names on posts",posttext:"Post text",profilename:"Profile names",membername:"Member list names"},kc={board:".mw-f-board, .mw-f-board a",nav:".mw-f-nav, .mw-f-nav a",category:".mw-f-category, .mw-f-category span",forum:".mw-f-forum, .mw-f-forum a",topic:".mw-f-topic, .mw-f-topic a",postname:".mw-f-postname, .mw-f-postname a",posttext:".postcolor",profilename:".mw-f-profilename",membername:".mw-f-membername, .mw-f-membername a"},Cc={header:"Header",navigation:"Navigation and sidebar",category:"Category headers",forum:"Forums",topic:"Topics in a forum",post:"Posts",miniprofile:"Mini profiles on posts",profile:"Profiles",member:"Member list entries",stats:"Board stats"},zi=["topLeft","topRight","bottomRight","bottomLeft"],Sc={topLeft:"Top left",topRight:"Top right",bottomRight:"Bottom right",bottomLeft:"Bottom left"},Lc=120,Ec={post:"Pictures on posts",profile:"Profile pictures",member:"Member list pictures",small:"Small pictures (menu, last post, topic starter)"},$c={square:"Square corners",rounded:"Rounded corners",circle:"Circle",arch:"Arch (rounded top)"},Ac={none:"No frame",thin:"Thin line",thick:"Thick line",double:"Double line",floating:"Floating line"},Mc={border:"Strong lines",accent:"Accent",link:"Links",text:"Text"},Tc={top:"Top",center:"Center",bottom:"Bottom"};var Rc={both:"Icons and words",icons:"Icons only"},_c={none:"No tile",round:"Round tile",soft:"Rounded square",square:"Square tile"},ns=[14,32];function Oc(t){return/^https:\/\/[^\s"'<>()\\]+$/.test(t)||t.length<=12&&!/[<>"'&\\`]/.test(t)}var Ao={newTopic:{label:"New Topic",macros:["A_POST"],size:"large"},reply:{label:"Add Reply",macros:["A_REPLY"],size:"large"},poll:{label:"New Poll",macros:["A_POLL"],size:"large"},closed:{label:"Closed",macros:["A_LOCKED_B","A_POLLONLY_B"],size:"large"},fastReply:{label:"Fast Reply",macros:["T_QREPLY"],size:"large"},topicOptions:{label:"Topic Options",macros:["T_OPTS"],size:"large"},addEvent:{label:"Add Event",macros:["CAL_NEWEVENT"],size:"large"},quote:{label:"Quote",macros:["P_QUOTE"],size:"small"},edit:{label:"Edit",macros:["P_EDIT"],size:"small"},delete:{label:"Delete",macros:["P_DELETE"],size:"small"},report:{label:"Report",macros:["P_REPORT"],size:"small"},pm:{label:"PM",macros:["P_MSG"],size:"small"},email:{label:"Email",macros:["P_EMAIL"],size:"small"},website:{label:"Website",macros:["P_WEBSITE"],size:"small"},card:{label:"Card",macros:["ADDRESS_CARD"],size:"small"}},Pi=Object.keys(Ao),is={words:"Words",emoji:"Emoji",both:"Emoji and words"},zc=30;function Ii(t){return t.length>=1&&t.length<=12&&!/[<>"'&\\`\s]/.test(t)}var Le={portrait:"Portrait",name:"Character name",alias:"Writer's alias",group:"Member group",fields:"Character facts",stats:"Post count",date:"Post date",links:"Links",about:"About",history:"History",writer:"The writer (OOC)",allposts:"All posts link",fact:"Your own fact",link:"Your own link",image:"Header image",boardname:"Board name",tagline:"Tagline",text:"Your own words",quicklinks:"Board links",search:"Search bar",toggle:"Light and dark switch",divider:"Ornament divider",cattitle:"Category name",staff:"Staff team",heading:"Heading",home:"Home link",active:"Active topics link",newposts:"New posts link",members:"Member list link",statslink:"Stats link",help:"Help link",searchlink:"Search page link",account:"Account menu",settings:"Settings link",messages:"Messages link",admincp:"Admin CP link",modcp:"Mod CP link",switcher:"Account switcher",logout:"Log out link",login:"Log in link",register:"Register link",forumtitle:"Forum name",forumimage:"Forum image",namepanel:"Name panel",description:"Forum description",subforums:"Subforums",forumstats:"Topic and reply counts",lastpost:"Last post",lastavatar:"Last poster's picture",lasttopic:"Last post's topic",lastby:"Last poster's name",lastdate:"Last post's date",leader:"Dotted leader line",topictitle:"Topic title",prefix:"Prefix",newmark:"New posts mark",modbox:"Moderator checkbox",pages:"Page links",topicdesc:"Topic description",starter:"Started by",topicstats:"Reply and view counts",replies:"Reply count",views:"View count",statstitle:"Stats title",activity:"Activity box",statlinks:"Stats links",totalposts:"Total posts",totaltopics:"Total topics",totalmembers:"Total members",onlinecount:"Online now count",recordonline:"Most online record",onlinelist:"Who is online",onlinetoday:"Online today",birthdays:"Birthdays",newest:"Newest member",listlinks:"Online list links",stafflink:"Staff list link",report:"Report link",delete:"Delete button",edit:"Edit button",quote:"Quote button",quoteline:"Quote under the name",status:"Online status",pm:"Message link",filetab:"File tab (group and number)",listtitle:"Forum title",activeusers:"Who is reading",sort:"Sort options",mltitle:"Directory title",mlsearch:"Search form",pagestop:"Page links (top)",pagesbottom:"Page links (bottom)",welcome:"Welcome and picture",hits:"Visit count",subtitle:"Subforums heading",entrytab:"Entry number tab",iclabel:"In character label",ooclabel:"Out of character label",accountfacts:"Played by, joined and last active",oocnotes:"Out of character notes",linked:"Linked accounts",starteravatar:"Topic starter's picture",startername:"Topic starter's name",startdate:"Date the topic started",topiccount:"Topic count",forumposts:"Post count (forum)",viewing:"Who is viewing count",playedby:"Played by",joined:"Joined date",lastactive:"Last active",myavatar:"Your picture (menu)",myname:"Welcome with your name"},Fi={lastpost:["lastavatar","lasttopic","lastby","lastdate"],starter:["starteravatar","startername","startdate"],forumstats:["topiccount","forumposts","viewing"],accountfacts:["playedby","joined","lastactive"],welcome:["myavatar","myname"],activity:["totalposts","totaltopics","totalmembers","newest"]},an=["fact","link","text"],Bi={pill:"Pill",box:"Box",line:"Plain line"},Di={pill:"Pill",button:"Button",text:"Plain text link"},_h=40,Pc=999;function Ni(t){return t.length<=300&&/^(https:\/\/|\/|index\.php|\?)/.test(t)&&!/["'<>\s\\`]/.test(t)}var Oh=400;function Hi(t){return t.trim().length>0&&t.length<=Oh&&!/[<>]/.test(t)}function qe(t){return t.trim().length>0&&t.length<=_h&&!/[<>]/.test(t)}var me=24,Ic=5;var Fc=["blur","field","image","color","gradient","group"],Bc={post:"Behind the portrait on posts",profile:"Behind the portrait on profiles",header:"Behind the header"},Dc={blur:"The portrait again, blurred",field:"A picture from each character's profile",image:"One picture for everyone",color:"A color",gradient:"A gradient",group:"The member's group color"},Nc={post:{section:"postRow",parts:["postRow.icon","postRow.side","postRow.top"]},profile:{section:"profile",parts:["profile.cover","profile.single","profile.split","profile.tabbed"]},header:{section:"header",parts:["header.arch","header.custom","header.foundation","header.hero","header.slim","header.split"]}},Hc=["image","color","gradient"];var Vi=12,Ee=24,ln=64,ji=400,cn=["start","center","end"];var Ui={text:{label:"Text",css:"var(--color-text)"},textMuted:{label:"Quiet text",css:"var(--color-text-light)"},accent:{label:"Accent",css:"var(--color-primary)"},onAccent:{label:"Text on accent",css:"var(--color-on-primary)"},link:{label:"Links",css:"var(--color-link)"},background:{label:"Page background",css:"var(--color-bg)"},surface:{label:"Panels",css:"var(--color-white)"},surfaceAlt:{label:"Boxes",css:"var(--color-accent)"},card:{label:"Cards",css:"var(--color-card-bg)"},border:{label:"Borders",css:"var(--color-border)"},borderStrong:{label:"Strong lines",css:"var(--color-border-dark)"},transparent:{label:"See-through",css:"transparent"}},Vc={none:"As written",upper:"CAPITALS",lower:"lower case",title:"Each Word Capped",small:"Small capitals"},jc={left:"Left",center:"Center",right:"Right",justify:"Both edges"},Uc={solid:"Solid",dashed:"Dashed",dotted:"Dotted",double:"Double"},Wc={none:"None",soft:"Soft",strong:"Strong",glow:"Glow",inset:"Pressed in"},qc={soft:"Soft",glow:"Glow",offset:"Offset in the accent color",lift:"Lifted"},Gc=4,Kc={wave:"Waves",scallop:"Scallops",zigzag:"Zigzag",torn:"Torn paper",steps:"Notches",drip:"Drips"},Zc={bottom:"Bottom",top:"Top",both:"Top and bottom"},rs=[4,48],Xc={dots:"Dots",lines:"Fine lines",stripes:"Wide stripes",grid:"Grid",crosshatch:"Crosshatch",grain:"Paper grain"},Yc=["all","top","right","bottom","left"],Un=[12,120],Jc={square:"Square",portrait:"Tall (3 by 4)",tall:"Taller (2 by 3)",landscape:"Wide (4 by 3)",wide:"Wider (16 by 9)",banner:"Banner (3 by 1)",circle:"Circle",free:"Its own shape"},Wn=[24,1200],Qc={top:"Top",center:"Middle",bottom:"Bottom",left:"Left",right:"Right"},ss=80,td=12,ed=200;function ao(t){return t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function as(t,e){let o=t.fields[e];return o?`<!-- |field_${o}| -->`:null}function od(t,e){let o=e.slice(4);if(!(o in t))throw new Error(`Missing renderer value {{${e}}}`);return t[o]}function nd(t,e,o){if(o.includes("|"))return o.split("|").some(n=>nd(t,e,n));if(o.startsWith("raw:"))return od(e,o).trim()!=="";if(o.startsWith("field:"))return as(t,o.slice(6))!==null;if(o==="board.tagline")return t.board.tagline.trim()!=="";if(o==="board.name")return!0;if(o.startsWith("image:")){let n=o.slice(6);if(n!=="header"&&n!=="background")throw new Error(`Unknown image {{#if ${o}}}`);return!!t.images[n]}throw new Error(`Unknown condition {{#if ${o}}}`)}function Mo(t,e,o={}){let n=/\{\{#(if|unless) ([\w:.|-]+)\}\}((?:(?!\{\{#(?:if|unless) )[\s\S])*?)\{\{\/\1\}\}/g,i=t;for(let r="";r!==i;)r=i,i=i.replace(n,(s,a,l,c)=>nd(e,o,l)!==(a==="if")?"":a==="if"&&l.split("|").every(d=>d.startsWith("field:"))?c.replace(/^(\s*<[a-zA-Z][\w-]*)(?=[\s>])(?![^>]*data-mw-empty)/,"$1 data-mw-empty-group"):c);if(i=i.replace(/\{\{([\w:.-]+)\}\}/g,(r,s)=>{if(s.startsWith("raw:"))return od(o,s);if(s==="board.name")return ao(e.board.name);if(s==="board.tagline")return ao(e.board.tagline);if(s.startsWith("field:")){let a=as(e,s.slice(6));return a?`<span class="mw-fv" data-mw-empty>${a}</span>`:""}if(s.startsWith("fieldlink:")){let a=as(e,s.slice(10));return a?`<span class="mw-link-src" data-mw-empty hidden>${a}</span>`:""}throw new Error(`Unknown placeholder {{${s}}}`)}),/\{\{[#/]?[\w:.-]/.test(i))throw new Error("Unclosed or malformed placeholder left in template");return i}function rd(t){return new Set(Object.keys(t.tokens.elements??{}))}var ls=t=>`[data-mw-el="${t}"]`;function Wi(t,e){return typeof t=="string"?Ui[t].css:t[e]}var zh={none:"none",soft:"0 2px 8px rgba(0, 0, 0, 0.12)",strong:"0 6px 18px rgba(0, 0, 0, 0.3)",glow:"0 0 12px color-mix(in srgb, var(--color-primary) 60%, transparent)",inset:"inset 0 2px 6px rgba(0, 0, 0, 0.25)"},Ph={soft:"0 1px 3px rgba(0, 0, 0, 0.35)",glow:"0 0 8px color-mix(in srgb, var(--color-primary) 70%, transparent)",offset:"2px 2px 0 var(--color-primary)",lift:"0 3px 0 rgba(0, 0, 0, 0.2), 0 6px 12px rgba(0, 0, 0, 0.2)"},Ih={soft:"drop-shadow(0 1px 2px rgba(0, 0, 0, 0.35))",glow:"drop-shadow(0 0 6px color-mix(in srgb, var(--color-primary) 70%, transparent))",offset:"drop-shadow(2px 2px 0 var(--color-primary))",lift:"drop-shadow(0 3px 0 rgba(0, 0, 0, 0.2)) drop-shadow(0 6px 8px rgba(0, 0, 0, 0.2))"},Fh={none:["text-transform","none"],upper:["text-transform","uppercase"],lower:["text-transform","lowercase"],title:["text-transform","capitalize"],small:["font-variant","small-caps"]},fe=t=>`${Math.round(t*100)/100}px`,Bh=t=>/^[\w-]+$/.test(t)?t:`'${t.replace(/'/g,"")}'`;function Dh(t){let e=[];if(t.hide&&e.push("display: none"),t.font&&e.push(`font-family: ${Bh(t.font)}, var(--font-body)`),t.size!==void 0&&e.push(`font-size: ${fe(t.size)}`),t.weight!==void 0&&e.push(`font-weight: ${t.weight}`),t.italic!==void 0&&e.push(`font-style: ${t.italic?"italic":"normal"}`),t.underline!==void 0&&e.push(`text-decoration-line: ${t.underline?"underline":"none"}`),t.case){let[o,n]=Fh[t.case];e.push(`${o}: ${n}`),t.case==="small"&&e.push("text-transform: none")}return t.spacing!==void 0&&e.push(`letter-spacing: ${fe(t.spacing)}`),t.lineHeight!==void 0&&e.push(`line-height: ${t.lineHeight}`),t.align&&e.push(`text-align: ${t.align}`),t.padX!==void 0&&e.push(`padding-left: ${fe(t.padX)}`,`padding-right: ${fe(t.padX)}`),t.padY!==void 0&&e.push(`padding-top: ${fe(t.padY)}`,`padding-bottom: ${fe(t.padY)}`),t.radius!==void 0&&e.push(`border-radius: ${fe(t.radius)}`),t.shadow&&e.push(`box-shadow: ${zh[t.shadow]}`),t.opacity!==void 0&&e.push(`opacity: ${t.opacity}`),t.textShadow&&e.push(t.textGradient?`filter: ${Ih[t.textShadow]}`:`text-shadow: ${Ph[t.textShadow]}`),t.width!==void 0&&e.push(`width: ${fe(t.width)}`,"max-width: 100%"),t.ratio&&t.ratio!=="free"&&e.push(`aspect-ratio: ${Nh[t.ratio]}`,"height: auto","overflow: hidden","object-fit: cover"),t.ratio==="free"&&e.push("aspect-ratio: auto","height: auto"),t.ratio==="circle"?e.push("border-radius: 50%"):t.ratio&&t.radius===void 0&&e.push("border-radius: 0"),t.focus&&e.push(`object-position: ${t.focus}`,`background-position: ${t.focus}`),e.push(...Uh(t)),e}var Nh={square:"1 / 1",portrait:"3 / 4",tall:"2 / 3",landscape:"4 / 3",wide:"16 / 9",banner:"3 / 1",circle:"1 / 1"};function Hh(t){let e=[];return t.ratio&&t.ratio!=="free"?e.push("width: 100%","height: 100%","max-width: none","object-fit: cover"):(t.ratio==="free"||t.width!==void 0)&&e.push("width: 100%","height: auto","max-width: none"),t.ratio&&e.push("border-radius: inherit"),t.focus&&e.push(`object-position: ${t.focus}`),e}function cs(t,e,o){let n=[];t.color&&n.push(`color: ${Wi(t.color,e)}`);let i=o??To,r=!t.gradient&&t.background?Wi(t.background,e):void 0,s=[];if(t.textGradient&&s.push({image:i(t.textGradient),size:"auto",clip:"text"}),t.texture)for(let[a,l]of Vh(t.texture,e))s.push({image:a,size:l,clip:"padding-box"});if(t.gradient&&s.push({image:i(t.gradient),size:"auto",clip:"padding-box"}),!s.length)r&&n.push(`background: ${r}`);else if(s[s.length-1].clip==="text"&&s.push({image:"linear-gradient(transparent, transparent)",size:"auto",clip:"padding-box"}),r&&n.push(`background-color: ${r}`),n.push(`background-image: ${s.map(a=>a.image).join(", ")}`),n.push(`background-size: ${s.map(a=>a.size).join(", ")}`,"background-repeat: repeat","background-position: 0 0"),t.textGradient){let a=s.map(l=>l.clip).join(", ");n.push(`-webkit-background-clip: ${a}`,`background-clip: ${a}`),n.push("-webkit-text-fill-color: transparent","color: transparent")}if(t.stroke&&n.push(`-webkit-text-stroke: ${fe(t.stroke.width*2)} ${Wi(t.stroke.color,e)}`,"paint-order: stroke fill"),t.border){let a=t.border,l=`${fe(a.width)} ${a.style} ${Wi(a.color,e)}`;n.push(a.sides==="all"?`border: ${l}`:`border-${a.sides}: ${l}`)}return n}function Vh(t,e){let o=`color-mix(in srgb, var(--color-text) ${Math.round(t.strength*100)}%, transparent)`;switch(t.kind){case"dots":return[[`radial-gradient(${o} 1px, transparent 1.6px)`,"10px 10px"]];case"lines":return[[`repeating-linear-gradient(45deg, ${o} 0 1px, transparent 1px 6px)`,"auto"]];case"stripes":return[[`repeating-linear-gradient(-45deg, ${o} 0 10px, transparent 10px 20px)`,"auto"]];case"grid":return[[`linear-gradient(${o} 1px, transparent 1px)`,"16px 16px"],[`linear-gradient(90deg, ${o} 1px, transparent 1px)`,"16px 16px"]];case"crosshatch":return[[`repeating-linear-gradient(45deg, ${o} 0 1px, transparent 1px 7px)`,"auto"],[`repeating-linear-gradient(-45deg, ${o} 0 1px, transparent 1px 7px)`,"auto"]];case"grain":{let n=e==="dark"?1:0,i=Math.round(t.strength*2*100)/100,r=`<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 ${n} 0 0 0 0 ${n} 0 0 0 0 ${n} ${i} 0 0 0 0'/></filter><rect width='100%' height='100%' filter='url(#n)'/></svg>`;return[[sd(r),"160px 160px"]]}}}var sd=t=>`url("data:image/svg+xml,${t.replace(/%/g,"%25").replace(/</g,"%3C").replace(/>/g,"%3E").replace(/#/g,"%23")}")`,jh={wave:"M0 0H40V10C35 0 25 0 20 10S5 20 0 10Z",scallop:"M0 0H40V6A10 10 0 0 1 20 6A10 10 0 0 1 0 6Z",zigzag:"M0 0H40V8L30 20L20 8L10 20L0 8Z",torn:"M0 0H40V12L37 15L33 11L29 17L25 12L21 16L17 10L13 14L9 11L5 16L0 12Z",steps:"M0 0H40V8H30V18H20V8H10V18H0Z",drip:"M0 0H40V6H35C35 6 35 17 32 17S29 6 29 6H17C17 6 17 12 15 12S13 6 13 6H0Z"};function id(t,e){let o=`<path d='${jh[t]}'/>`;return sd(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 20' preserveAspectRatio='none'>${e?`<g transform='matrix(1 0 0 -1 0 20)'>${o}</g>`:o}</svg>`)}function Uh(t){let e=t.edge;if(!e)return[];let o=e.size,n=`${o*2}px ${o}px`,i=`${id(e.shape,!0)} top center / ${n} repeat-x`,r=`${id(e.shape,!1)} bottom center / ${n} repeat-x`,s=(d,u)=>`linear-gradient(#000 0 0) ${d} / 100% calc(100% - ${u}px) no-repeat`,a=e.side==="bottom"?[r,s("top",o-1)]:e.side==="top"?[i,s("bottom",o-1)]:[i,r,s("center",2*o-2)],l=[`-webkit-mask: ${a.join(", ")}`,`mask: ${a.join(", ")}`],c=(t.padY??6)+o;return e.side!=="top"&&l.push(`padding-bottom: ${fe(c)}`),e.side!=="bottom"&&l.push(`padding-top: ${fe(c)}`),l}var ds=(t,e)=>e.length?`${t} {
${e.map(o=>`  ${o} !important;`).join(`
`)}
}`:"";function ad(t){let e=[],o=t.tokens.themes,n=o.defaultTheme,i=n==="light"?"dark":"light";for(let[r,s]of Object.entries(t.tokens.elements??{}))if(e.push(ds(ls(r),[...Dh(s),...cs(s,n)])),e.push(ds(`${ls(r)} img`,Hh(s))),o[i]){let a=cs(s,n).join(),l=cs(s,i);l.join()!==a&&e.push(ds(`:root[data-theme="${i}"] ${ls(r)}`,l))}return e.filter(Boolean)}function qi(t){return/^[\w-]+$/.test(t)?t:`'${t.replace(/'/g,"")}'`}function Gi(t){return`${Math.round(t*1e3)/10}%`}function qn(t){let e=t.tokens.backdrop?.kind;return e==="gradient"&&t.tokens.backdrop?.gradient?"gradient":e==="plain"?"plain":t.images.background?"photo":"plain"}function ge(t){return(t.stops?.length?[...t.stops]:[{color:t.from,at:0},{color:t.to,at:100}]).sort((o,n)=>o.at-n.at)}function To(t,e=1){let o=r=>e>=1?r:`color-mix(in srgb, ${r} ${Gi(e)}, transparent)`,n=ge(t).map(r=>`${o(r.color)} ${Math.round(r.at*10)/10}%`).join(", "),i=`at ${t.x??50}% ${t.y??50}%`;return t.shape==="radial"?`radial-gradient(circle ${i}, ${n})`:t.shape==="conic"?`conic-gradient(from ${t.angle}deg ${i}, ${n})`:`linear-gradient(${t.angle}deg, ${n})`}function Wh(t){let e=[];for(let[o,n]of Object.entries(t)){let i=n.blur??(n.fill==="blur"||n.fill==="field"?24:0),r=i?`blur(${te(i)}) saturate(1.1) var(--bg-filter)`:"none",s=n.fill==="image"&&n.image?`background: url("${n.image}") center / cover no-repeat;`:n.fill==="color"&&n.color?`background: ${n.color};`:n.fill==="gradient"&&n.gradient?`background: ${To(n.gradient)};`:n.fill==="group"?"background: currentColor;":"";if(o==="header"){s&&e.push(`#logo .mw-box-header {
  ${s.replace(";"," !important;")}
}`);continue}let a=`.mw-cover-${o}`;if(n.fill==="blur"){n.blur!==void 0&&e.push(`${a} .mw-cover-back img {
  filter: ${r} !important;
}`);continue}if(n.fill==="field"){e.push(`${a}.mw-cover-has .mw-cover-back img {
  display: none !important;
}`),e.push(`${a}.mw-cover-has .mw-cover-back {
  background: var(--mw-cover-img) center / cover no-repeat;
  filter: ${r};
}`),n.blur!==void 0&&e.push(`${a}:not(.mw-cover-has) .mw-cover-back img {
  filter: ${r} !important;
}`);continue}s&&(e.push(`${a} .mw-cover-back img {
  display: none !important;
}`),e.push(`${a} .mw-cover-back {
  ${s}
  filter: ${n.fill==="image"?r:"none"};
}`))}return e}function qh(t){if(t.gradient)return To(t.gradient,t.strength);let e=`color-mix(in srgb, ${t.color} ${Gi(t.strength)}, transparent)`;return`linear-gradient(${e}, ${e})`}function ps(t,e,o,n,i){return[...n?[`--bg-image: ${To(n)};`,"--bg-filter: none;"]:[`--bg-filter: brightness(${e.brightness}) saturate(${e.saturation});`],...i&&!n?[`--bg-image: ${qh(i.layer)}, url("${i.photo}");`]:[],`--color-bg: ${t.background};`,`--color-white: ${t.surface};`,`--color-accent: ${t.surfaceAlt};`,`--color-primary: ${t.accent};`,`--color-on-primary: ${t.onAccent};`,`--color-secondary: ${t.link};`,`--color-text: ${t.text};`,`--color-text-light: ${t.textMuted};`,`--color-link: ${t.link};`,`--color-link-hover: ${t.accent};`,`--color-border: ${t.border};`,`--color-border-dark: ${t.borderStrong??`color-mix(in srgb, ${t.border} 70%, ${t.text})`};`,`--color-card-bg: color-mix(in srgb, ${t.card??t.surfaceAlt} ${Gi(o.card)}, transparent);`,`--color-card-bg-alt: color-mix(in srgb, ${t.panel??t.surface} ${Gi(o.panel)}, transparent);`]}var Gh={compact:.75,cozy:1,spacious:1.3},Kh={none:0,soft:.08,strong:.25};function te(t){return`${Math.round(t*100)/100}px`}function ld(t){let e=t.tokens,o=e.typography,n=Gh[e.shape.density],i=Kh[e.shape.shadow],r=[`--font-decorative: ${qi(o.headingFont)}, serif;`,`--font-display: ${qi(o.labelFont??o.bodyFont)}, sans-serif;`,`--font-body: ${qi(o.bodyFont)}, sans-serif;`,`--font-size-base: ${te(o.baseSizePx)};`,`--font-size-small: ${te(o.baseSizePx/o.scaleRatio)};`,`--font-size-medium: ${te(o.baseSizePx)};`,`--font-size-large: ${te(o.baseSizePx*o.scaleRatio)};`,"--font-shadow-small: none;",`--spacing-xs: ${te(4*n)};`,`--spacing-sm: ${te(8*n)};`,`--spacing-md: ${te(16*n)};`,`--spacing-lg: ${te(24*n)};`,`--spacing-xl: ${te(36*n)};`,"--avatar-userbar: 75px;","--avatar-miniprofile: 200px;","--avatar-topic: 36px;","--width-wrapper: 1200px;","--width-inner: 1100px;",`--radius-sm: ${te(e.shape.radiusPx)};`,`--radius-md: ${te(e.shape.radiusPx*1.25)};`,"--radius-lg: 999px;",`--border-width: ${te(e.shape.borderWidthPx)};`,"--transition-speed: 0.2s;",`--color-shadow: rgba(0, 0, 0, ${i});`,`--shadow-small: 0 2px 8px rgba(0, 0, 0, ${i});`,`--shadow-medium: -1px 3px 8px rgba(0, 0, 0, ${i*2});`,`--shadow-large: 5px 6px 8px rgba(0, 0, 0, ${i*2});`,`--bg-image: ${t.images.background&&qn(t)==="photo"?`url("${t.images.background}")`:"none"};`,`--header-image: ${t.images.header?`url("${t.images.header}")`:"none"};`],s=e.themes,a=s[s.defaultTheme],l=[],c=[],d=e.backgroundDim,u=b=>qn(t)==="gradient"?e.backdrop.gradient[b]:void 0,p=b=>{let O=e.backdrop?.overlay?.[b];return O&&t.images.background&&qn(t)==="photo"&&O.strength>0?{photo:t.images.background,layer:O}:void 0};l.push(`:root {
  ${[...r,...ps(a,d[s.defaultTheme],e.panelOpacity[s.defaultTheme],u(s.defaultTheme),p(s.defaultTheme))].join(`
  `)}
}`);for(let b of["light","dark"]){let O=s[b];O&&l.push(`:root[data-theme="${b}"] {
  ${ps(O,d[b],e.panelOpacity[b],u(b),p(b)).join(`
  `)}
}`)}if(s.light&&s.dark)for(let b of["light","dark"]){let O=s[b];l.push(`@media (prefers-color-scheme: ${b}) {
  :root:has(#redirect-screen) {
    ${ps(O,d[b],e.panelOpacity[b],u(b),p(b)).join(`
    `)}
  }
}`)}let m=b=>Object.entries(e.groupColors).map(([O,T])=>`--group-${O}: ${typeof T=="string"?T:T[b]};`);if(Object.keys(e.groupColors).length){l.push(`:root {
  ${m(s.defaultTheme).join(`
  `)}
}`);for(let b of["light","dark"])s[b]&&l.push(`:root[data-theme="${b}"] {
  ${m(b).join(`
  `)}
}`)}for(let b of Object.keys(e.groupColors)){let O=`.group-${b}`;l.push(`${O},
${O} a:link,
${O} a:visited,
${O} a:hover,
${O} a:focus,
${O} a:active {
  color: var(--group-${b});
}`)}l.push(...Wh(e.covers??{})),l.push(...yc(e.menuIcons)),c.push(...ad(t));let g={topLeft:"top-left",topRight:"top-right",bottomRight:"bottom-right",bottomLeft:"bottom-left"};for(let[b,O]of Object.entries(e.shape.corners??{})){let T=zi.filter(_=>O[_]!==void 0);if(!T.length)continue;let N=T.map(_=>`  border-${g[_]}-radius: ${te(O[_])} !important;`).join(`
`),M=b==="header"||b==="navigation"?"":`
  overflow: clip;`;l.push(`.mw-box-${b} {
${N}${M}
}`)}for(let[b,O]of Object.entries(e.avatars??{})){let T=Xh(O);T.length&&l.push(`.mw-av-${b} img:not([aria-hidden="true"] img) {
${T.map(N=>`  ${N} !important;`).join(`
`)}
}`)}for(let[b,O]of Object.entries(e.typography.spotFonts??{})){let T=kc[b];T&&l.push(`${T} {
  font-family: ${qi(O)}, var(--font-body) !important;
}`)}return l.push(...c),l.join(`

`)+`
`}function cd(t){let e=t.tokens.typography;return`https://fonts.googleapis.com/css2?${[...new Set([e.headingFont,e.bodyFont,e.labelFont,...Object.values(e.spotFonts??{}),...Object.values(t.tokens.elements??{}).map(i=>i.font)].filter(i=>!!i))].map(i=>`family=${encodeURIComponent(i).replace(/%20/g,"+")}`).join("&")}&display=swap`}var Zh={border:"--color-border-dark",accent:"--color-accent",link:"--color-link",text:"--color-text"};function Xh(t){let e=[],o=`var(${Zh[t.frameColor??"border"]})`;return t.shape==="square"&&e.push("border-radius: 0"),t.shape==="rounded"&&e.push("border-radius: 14px"),t.shape==="arch"&&e.push("border-radius: 999px 999px 0 0"),t.shape==="circle"&&e.push("border-radius: 50%","aspect-ratio: 1 / 1","height: auto","object-fit: cover"),(t.shape==="arch"||t.focus)&&e.push("object-fit: cover"),t.focus&&e.push(`object-position: center ${t.focus}`),t.frame==="none"&&e.push("border: 0","outline: 0"),t.frame==="thin"&&e.push(`border: 2px solid ${o}`,"outline: 0"),t.frame==="thick"&&e.push(`border: 5px solid ${o}`,"outline: 0"),t.frame==="double"&&e.push(`border: 6px double ${o}`,"outline: 0"),t.frame==="floating"&&e.push("border: 0",`outline: 2px solid ${o}`,"outline-offset: 4px"),t.frameColor&&!t.frame&&e.push(`border-color: ${o}`,`outline-color: ${o}`),t.frame&&t.frame!=="none"&&e.push("box-sizing: border-box"),[...new Set(e)]}var hs=["none","botanical","celestial","deco","minimal"];function Yh(t){let e=t+1831565813>>>0;return()=>{e=e+1831565813>>>0;let o=e;return o=Math.imul(o^o>>>15,o|1),o^=o+Math.imul(o^o>>>7,o|61),((o^o>>>14)>>>0)/4294967296}}var ht=t=>Number(t.toFixed(2));function be(t,e,o){return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${t} ${e}" fill="none" stroke="#000" stroke-linecap="round" stroke-linejoin="round">${o}</svg>`}function jt(t,e,o,n,i){let r=o*Math.PI/180,s=t+Math.cos(r)*n,a=e+Math.sin(r)*n,l=n*.38,c=-Math.sin(r)*l,d=Math.cos(r)*l,u=(t+s)/2,p=(e+a)/2;if(!i)return`<path fill="#000" stroke="none" d="M${ht(t)} ${ht(e)} Q${ht(u+c)} ${ht(p+d)} ${ht(s)} ${ht(a)} Q${ht(u-c)} ${ht(p-d)} ${ht(t)} ${ht(e)}Z"/>`;let m=-Math.sin(r)*.45,g=Math.cos(r)*.45,b=(O,T,N)=>`M${ht(t+O)} ${ht(e+T)} Q${ht(u+c*N+O)} ${ht(p+d*N+T)} ${ht(s)} ${ht(a)} L${ht(t+O)} ${ht(e+T)}Z`;return`<path fill="#000" stroke="none" d="${b(m,g,1)} ${b(-m,-g,-1)}"/>`}function us(t,e,o){return`M${ht(t-o)} ${ht(e)} a${o} ${o} 0 1 0 ${ht(o*2)} 0 a${o} ${o} 0 1 0 ${ht(-o*2)} 0Z`}function dn(t,e,o,n,i,r=0,s=-90){let a=[];for(let c=0;c<o*2;c++){let d=c%2===0?n:i,u=(s+c*180/o)*Math.PI/180;a.push(`${ht(t+Math.cos(u)*d)} ${ht(e+Math.sin(u)*d)}`)}let l=`M${a.join(" L")}Z`;return r>0?`<path fill="#000" fill-rule="evenodd" stroke="none" d="${l} ${us(t,e,r)}"/>`:`<path fill="#000" stroke="none" d="${l}"/>`}function Jh(t,e){let o=e>.6,n=1+Math.round(e*3),i=t()<.5,r=t()<.5?1:3,s='<path stroke-width="1.4" d="M12 22 Q12 14 12 4"/>';r===1?s+=jt(12,16,-60,9,o)+jt(12,12,-120,9,o):s+=jt(12,18,-35,8,o)+jt(12,14,-145,8,o)+jt(12,10,-90,7,o),i&&e>.3&&(s+='<circle fill="#000" stroke="none" cx="17" cy="6" r="1.6"/>');let a='<path stroke-width="1.2" d="M8 12 Q50 6 100 12 T192 12"/>';for(let d=1;d<=n;d++){let u=d*(70/(n+1));a+=jt(100-u-10,10,-150-t()*20,8,o),a+=jt(100+u+10,10,-30+t()*20,8,o)}let l=Math.floor(t()*3);if(l===0)a+=jt(100,12,-90,10,o)+jt(100,12,-45,9,o)+jt(100,12,-135,9,o),i&&(a+='<circle fill="#000" stroke="none" cx="100" cy="17" r="2"/>');else if(l===1)a+=jt(100,16,-60,12,o)+jt(100,16,-120,12,o),a+='<circle fill="#000" stroke="none" cx="100" cy="16" r="2.2"/>';else{for(let d=0;d<5;d++)a+=jt(100,12,-90+d*72,8,!1);a+=`<path fill="#000" fill-rule="evenodd" stroke="none" d="${us(100,12,3)} ${us(100,12,1.4)}"/>`}let c='<path stroke-width="1.4" d="M4 44 Q4 4 44 4"/>';return c+=jt(6,30,-20,9,o)+jt(18,8,70,9,o),e>.4&&(c+=jt(9,18,-45,8,o)+jt(30,6,30,8,o)),{divider:be(200,24,a),mark:be(24,24,s),corner:be(48,48,c)}}function Qh(t,e){let o=[4,5,6,8][Math.floor(t()*4)],n=t()<.4,i=n?'<path fill="#000" stroke="none" d="M15 3 A9 9 0 1 0 21 17 A7 7 0 1 1 15 3Z"/>'+dn(19,6,4,2.6,.9):dn(12,12,o,10,o>5?4.5:4,e>.6?1.6:0),r=2+Math.round(e*4),s='<path stroke-width="0.9" d="M6 12 H82 M118 12 H194"/>';for(let c=0;c<r;c++){let d=14+c*(62/r);s+=dn(d,12+(t()-.5)*6,4,1.8+t()*1.4,.7),s+=dn(200-d,12+(t()-.5)*6,4,1.8+t()*1.4,.7)}s+=n?'<path fill="#000" stroke="none" d="M103 3 A9 9 0 1 0 109 17 A7 7 0 1 1 103 3Z"/>':dn(100,12,o,10,o>5?4.5:4);let a='<path stroke-width="0.9" d="M4 40 Q6 6 40 4"/>',l=2+Math.round(e*3);for(let c=0;c<=l;c++){let d=c/l,u=(1-d)*(1-d)*4+2*(1-d)*d*6+d*d*40,p=(1-d)*(1-d)*40+2*(1-d)*d*6+d*d*4;a+=dn(u,p,4,c%2?2:3.2,.9)}return{divider:be(200,24,s),mark:be(24,24,i),corner:be(48,48,a)}}function tm(t,e){let o=3+Math.round(e*4),n=t()<.6,i=(d,u,p)=>{let g="";for(let b=0;b<o;b++){let O=Math.PI-b*Math.PI/o-(b===0?0:.035),T=Math.PI-(b+1)*Math.PI/o+(b===o-1?0:.07/2);g+=`M${ht(d)} ${ht(u)} L${ht(d+Math.cos(O)*p)} ${ht(u-Math.sin(O)*p)} A${p} ${p} 0 0 1 ${ht(d+Math.cos(T)*p)} ${ht(u-Math.sin(T)*p)}Z `}return`<path fill="#000" stroke="none" d="${g.trim()}"/>`},r=(d,u,p)=>`<path fill="#000" fill-rule="evenodd" stroke="none" d="M${d} ${u-p} L${d+p} ${u} L${d} ${u+p} L${d-p} ${u}Z M${d} ${u-p/2} L${d+p/2} ${u} L${d} ${u+p/2} L${d-p/2} ${u}Z M${d} ${u-p/5} L${d+p/5} ${u} L${d} ${u+p/5} L${d-p/5} ${u}Z"/>`,s=n?i(12,20,10):r(12,12,10),a='<path stroke-width="1" d="M6 10 H74 L80 7 H88 M6 14 H74 L80 17 H88 M194 10 H126 L120 7 H112 M194 14 H126 L120 17 H112"/>';a+=n?i(100,18,10):r(100,12,10),e>.5&&(a+='<polygon fill="#000" stroke="none" points="40,12 43,9 46,12 43,15"/><polygon fill="#000" stroke="none" points="154,12 157,9 160,12 157,15"/>');let l=2+Math.round(e*2),c="";for(let d=0;d<l;d++){let u=4+d*6;c+=`<path stroke-width="1.2" d="M${u} 44 V${u} H44"/>`}return e>.5&&(c+=`<polygon fill="#000" stroke="none" points="${4+l*6},${4+l*6} ${7+l*6},${1+l*6} ${10+l*6},${4+l*6} ${7+l*6},${7+l*6}"/>`),{divider:be(200,24,a),mark:be(24,24,s),corner:be(48,48,c)}}function em(t,e){let o=["dot","diamond","bracket"][Math.floor(t()*3)],n=(a,l,c)=>o==="dot"?`<circle fill="#000" stroke="none" cx="${a}" cy="${l}" r="${c}"/>`:o==="diamond"?`<polygon fill="#000" stroke="none" points="${a},${l-c*1.4} ${a+c*1.4},${l} ${a},${l+c*1.4} ${a-c*1.4},${l}"/>`:`<path stroke-width="1.5" d="M${a-c} ${l-c*2} H${a-c*2} V${l+c*2} H${a-c} M${a+c} ${l-c*2} H${a+c*2} V${l+c*2} H${a+c}"/>`,i=n(12,12,4),r='<path stroke-width="1" d="M8 12 H88 M112 12 H192"/>'+n(100,12,4);e>.4&&(r+=n(8,12,1.6)+n(192,12,1.6)),e>.7&&(r+=n(94,12,1)+n(106,12,1));let s='<path stroke-width="1.2" d="M4 30 V4 H30"/>';return e>.5&&(s+='<path stroke-width="1" d="M10 22 V10 H22"/>'),{divider:be(200,24,r),mark:be(24,24,i),corner:be(48,48,s)}}function dd(t){let e=t.family;if(!hs.includes(e))throw new Error(`Unknown ornament family "${t.family}"`);if(e==="none"||t.amount<=0&&!t.places)return null;let o=Yh(t.seed),n=Math.min(1,Math.max(0,t.ornate??.5)),i=e==="botanical"?Jh(o,n):e==="celestial"?Qh(o,n):e==="deco"?tm(o,n):em(o,n);return{...i,corner:om(i.corner)}}function om(t){return t.replace(/stroke-width="([\d.]+)"/g,(e,o)=>`stroke-width="${ht(Number(o)*1.9)}"`)}var nm=["forums","posts","profile","topics","members","stats"];function Gn(t){let e={header:!1,headings:!1,posts:!1,marks:!1,corners:[]};if(t.family==="none")return e;if(t.places)return t.places;if(t.amount<=0)return e;let o=im(t.amount);return{header:!0,headings:!0,posts:!0,marks:o!=="light",corners:o==="heavy"?[...nm]:[]}}function pd(t){let e=[];for(let o of["header","headings","posts","marks"])t[o]&&e.push(`mw-orn-${o}`);return t.corners.length&&e.push("mw-orn-corners",...t.corners.map(o=>`mw-orn-corners-${o}`)),e}function im(t){return t<=0?"none":t<.4?"light":t<.75?"medium":"heavy"}var rm=/^<svg xmlns="http:\/\/www\.w3\.org\/2000\/svg"[^>]*>(?:<(?:path|circle|polygon|line|rect)\b[^<>]*\/>)*<\/svg>$/;function ud(t,e){return rm.test(e)?e.length>6e3?`${t} ornament is too large`:null:`${t} ornament uses elements outside the shape grammar`}function Ki(t){return`url("data:image/svg+xml,${encodeURIComponent(t).replace(/'/g,"%27").replace(/"/g,"%22")}")`}function sm(t,e,o){let n=e.modifiers??{};for(let r of Object.keys(o))if(!(r in n))throw new Error(`${e.id} has no option "${r}"`);let i=e.bodyClass?[e.bodyClass]:[];for(let[r,s]of Object.entries(n)){let a=o[r]??s.default;if(!s.values.includes(a))throw new Error(`${e.id} option "${r}" must be one of ${s.values.join(", ")}, not ${String(a)}`);i.push(`mw-${t.toLowerCase()}-${r}-${String(a)}`)}return i}function hd(t,e,o){return(t.parts.navigation.modifiers.place??e.modifiers?.place?.default??"above")==="below"?{navigation:"","navigation-below":o}:{navigation:o,"navigation-below":""}}var am=["above","under","left","right","footer"];function md(t){let e=Object.fromEntries(am.map(n=>[`zone-${n}`,""]));return{header:t.replace(/<!--mw-zone:(above|under|left|right|footer)-->([\s\S]*?)<!--\/mw-zone-->/g,(n,i,r)=>(/^\s*<(\w+)[^>]*>\s*<\/\1>\s*$/.test(r)||(e[`zone-${i}`]+=r),"")),...e}}function lm(t){let e=t.tokens.toggle??{spot:"corner",look:"icon"},o=JSON.stringify({spot:e.spot,look:e.look,light:e.custom?.light??"",dark:e.custom?.dark??""});return JSON.stringify(o).slice(1,-1).replace(/</g,"\\u003c")}function fd(t,e,o){let n=[],i=Ft.flatMap(T=>sm(T,e[T].manifest,t.parts[T].modifiers));for(let T of Ft)i.push(`mw-part-${T}-${t.parts[T].part.split(".").pop()}`);let r=t.tokens.forumImages,s=r.style==="auto"?e.index.manifest.forumImageDefault??"banner":r.style,a={none:"wide",thumbnail:"square",banner:"wide",tile:"landscape"},l=r.place==="auto"||!r.place?e.index.manifest.forumImagePlace??"auto":r.place,c=l==="left"||l==="right"||l==="alternate",d=r.shape==="auto"?c&&s!=="thumbnail"?"landscape":a[s]:r.shape;i.push(`mw-forumimg-${s}`,`mw-forumimg-shape-${d}`,`mw-forumimg-focus-${r.focus}`,`mw-forumimg-place-${l}`);let u=t.tokens.ornament,p=dd(u);p&&i.push(`mw-ornament-${u.family}`,...pd(Gn(u)));for(let[T,N]of Object.entries(p??{})){let M=ud(T,N);M&&n.push({check:"ornament",message:M})}let m=p?`:root {
  --orn-divider: ${Ki(p.divider)};
  --orn-mark: ${Ki(p.mark)};
  --orn-corner: ${Ki(p.corner)};
}
`:`:root {
  --orn-divider: none;
  --orn-mark: none;
  --orn-corner: none;
}
`,g=t.tokens.themes,b={"theme-init":o.themeInit.trim(),"fonts-href":cd(t),"body-class":i.join(" "),"theme-toggle":g.light&&g.dark?"yes":"",phonebar:(t.parts.navigation.modifiers.phonebar??e.navigation.manifest.modifiers?.phonebar?.default)===!0?"yes":"","base-script":Mo(o.baseJs,t,{"default-theme":g.defaultTheme,"toggle-config":lm(t)}).trim(),"native-script":o.nativeJs.trim()};return{css:[ld(t),o.css.base,o.css.extra,o.css.native,o.css.frames,o.css.subforums,o.css.stock,m+o.css.ornament,...Ft.map(T=>e[T].css)].join(`
`),bodyClasses:i,raw:b,issues:n}}var Ro={cols:12,gapX:8,gapY:6,place:{}},Zi=(t,e,o,n)=>{let i=Math.round(Number(t));return Number.isFinite(i)?Math.max(e,Math.min(o,i)):n},gd=t=>cn.includes(t)?t:void 0;function Xi(t,e){if(!t)return null;let o=Zi(t.c,1,e,0);if(!o)return null;let n={c:o,w:Zi(t.w,1,e-o+1,1),r:Zi(t.r,1,Ee,1),h:Zi(t.h,1,Ee,1)},i=gd(t.x),r=gd(t.y);return i&&(n.x=i),r&&(n.y=r),n}var pn=(t,e)=>t.c<e.c+e.w&&e.c<t.c+t.w&&t.r<e.r+e.h&&e.r<t.r+t.h,ms=t=>t.reduce((e,o)=>Math.max(e,o.r+o.h-1),0);function bd(t,e,o=!1){let n=`--mw-cols:${t.cols};--mw-rows:${t.rows};--mw-gx:${t.gapX}px;--mw-gy:${t.gapY}px;--mw-rmin:${t.rowMin}px${dm(t)}`;return`<div class="mw-grid${t.fill?" mw-grid-fill":""}${o?" mw-grid-plain":""}"${e?` data-mw-grid="${e}"`:""} style="${n}">`}var cm=40;function dm(t){if(t.fill)return"";let e=ms(t.cells),o=new Set;for(let r of t.cells)for(let s=r.r;s<r.r+r.h;s++)o.add(s);let n=[],i=!1;for(let r=1;r<=e;r++)o.has(r)?n.push("minmax(var(--mw-rmin, 0px), auto)"):(n.push(`${Math.max(cm,t.rowMin)}px`),i=!0);return i?`;--mw-trows:${n.join(" ")}`:""}function wd(t){return{attrs:`data-mw-cell${t.x?` data-mw-x="${t.x}"`:""}${t.y?` data-mw-y="${t.y}"`:""}`,style:`--mw-c:${t.c};--mw-w:${t.w};--mw-r:${t.r};--mw-h:${t.h}`}}var pm=/^[a-z][a-z0-9-]{0,31}$/,um=/^c\d+$/,lo=t=>typeof t=="string"?t:t.kind,Ht=t=>typeof t=="string",hm=t=>an.includes(t);function fs(t,e){return e==="wrapper"&&(t==="header"||t==="navigation")?"wrapper":`${t}:${e}`}var Yi=(t,e)=>t.r-e.r||t.c-e.c,mm=t=>t.reduce((e,o)=>Math.max(e,o.r+o.h-1),0);function _o(t){let e={cols:t.cols,gapX:t.gapX??12,gapY:t.gapY??8,rowMin:t.rowMin??0};return t.rows&&(e.rows=t.rows),e}function un(t,e,o,n=i=>i.cell){let i=[],r=[];t.forEach((s,a)=>{let l=n(s,a),c=Xi(l!==void 0?l:o[lo(s.entry)],e);c&&!i.some(d=>pn(d.cell,c))?i.push({...s,cell:c}):r.push(s)});for(let s of r){let a=mm(i.map(l=>l.cell))+1;a>Ee||i.push({...s,cell:{c:1,w:e,r:a,h:1}})}return i.sort((s,a)=>Yi(s.cell,a.cell))}function Ge(t){let e=t.default.map(o=>({id:o,entry:o}));return t.grid?{pieces:un(e,t.grid.cols,t.grid.place,()=>{}),grid:_o(t.grid)}:{pieces:e}}function Oo(t,e,o){return t.slots?.[o]??Ge(e)}function Ke(t,e){let o=new Map;for(let n of Ft){let i=t[n],r=i&&e.parts[i.part];if(!(!i||!r))for(let[s,a]of Object.entries(r.slots)){let l=fs(n,a.template),c=o.get(l)??[];c.push({section:n,slot:s,def:a,arrangement:Oo(i,a,s)}),o.set(l,c)}}return o}function fm(t){let e=new Map;for(let o of t)for(let n of o.def.default)e.set(n,(e.get(n)??0)+1);return e}function vd(t){let e=0;for(let o of t){let n=/^c(\d+)$/.exec(o.id);n&&(e=Math.max(e,Number(n[1])))}return`c${e+1}`}var hn=t=>t.flatMap(e=>[...e.arrangement.pieces,...e.arrangement.held??[]]);function Ji(t,e,o){let n=[];for(let i of Ft){let r=t[i];if(!r)continue;let s=e.parts[r.part];if(!s){n.push(`${i}: unknown part ${r.part}`);continue}s.section!==i&&n.push(`${i}: ${r.part} is a ${s.section} part`);for(let a of Object.keys(r.slots??{}))s.slots[a]||n.push(`${r.part} has no slot "${a}"`)}for(let[i,r]of Ke(t,e))o&&!o.has(i)||n.push(...gm(i,r));return n}function gm(t,e){let o=[],n=fm(e),i=new Map,r=new Set;for(let{section:s,slot:a,def:l,arrangement:c}of e){let d=`${s}/${a}`,u=c.held??[],p=[...c.pieces,...u];p.length>me&&o.push(`${d}: more than ${me} pieces`);let m=new Set;for(let g of p){let b=lo(g.entry);l.kinds.includes(b)||o.push(`${d}: does not take "${b}"`),Ht(g.entry)?(hm(b)&&o.push(`${d}: "${b}" needs its settings`),(g.id!==b||!pm.test(g.id))&&o.push(`${d}: piece "${b}" has id "${g.id}"`),i.set(b,(i.get(b)??0)+1)):(um.test(g.id)||o.push(`${d}: buyer-made piece has id "${g.id}"`),r.has(g.id)&&o.push(`${t}: id "${g.id}" is used twice`),r.add(g.id),g.settings&&o.push(`${d}: "${g.id}" takes no settings`)),m.has(g.id)&&o.push(`${d}: id "${g.id}" is used twice`),m.add(g.id)}if(c.grid){let g=c.grid;g.cols>=1&&g.cols<=Vi||o.push(`${d}: ${g.cols} columns`),g.rows!==void 0&&!(g.rows>=1&&g.rows<=Ee)&&o.push(`${d}: ${g.rows} rows`),g.gapX>=0&&g.gapX<=ln&&g.gapY>=0&&g.gapY<=ln||o.push(`${d}: gaps out of range`),g.rowMin>=0&&g.rowMin<=ji||o.push(`${d}: row height out of range`),c.pieces.forEach((b,O)=>{let T=b.cell;if(!T)return o.push(`${d}: "${b.id}" has no cell`);(T.c<1||T.w<1||T.c+T.w-1>g.cols||T.r<1||T.h<1||T.r+T.h-1>Ee)&&o.push(`${d}: "${b.id}" sits outside the grid`),c.pieces.slice(0,O).forEach(M=>{M.cell&&pn(M.cell,T)&&o.push(`${d}: "${M.id}" and "${b.id}" overlap`)});let N=c.pieces[O-1]?.cell;N&&Yi(N,T)>0&&o.push(`${d}: pieces are not in reading order`)});for(let b of u)b.cell&&o.push(`${d}: waiting piece "${b.id}" has a cell`)}else{for(let g of c.pieces)g.cell&&o.push(`${d}: "${g.id}" has a cell in a flow spot`);c.held&&o.push(`${d}: a flow spot has waiting pieces`)}}for(let[s,a]of i)a>Math.max(1,n.get(s)??0)&&o.push(`${t}: "${s}" shows ${a} times`);return o}function yd(t){let e=Object.fromEntries(Object.entries(t.blocks).filter(o=>typeof o[1]=="string"));return{label:t.label,template:t.template,kinds:Object.keys(e),blocks:e,default:[...t.default],axis:t.axis??"column",...t.grid?{grid:t.grid}:{}}}var xd=(t,e)=>e.length&&t.wrap?`${t.wrap[0]}${e.join(`
`)}${t.wrap[1]}`:e.join(`
`),kd=t=>typeof t=="string"?t:t.kind;function bm(t,e){return t.replace(/<([a-zA-Z][\w-]*)/,o=>`${o} ${e}`)}function Cd(t,e,o,n){let i=(s,a)=>{let l=o(s);return t.template==="wrapper"&&(l=wc(l,kd(s.entry))),a&&(l=a(l)),n&&(l=bm(l,`data-mw-piece="${n}/${s.id}" data-mw-kind="${kd(s.entry)}"`)),l};if(e.grid){if(!e.pieces.length&&!n)return"";let s=e.grid,a=t.grid??Ro,l=e.pieces.map(u=>u.cell),c={cols:s.cols,rows:Math.max(s.rows??1,ms(l)),fill:!!a.fill&&!!t.grid,gapX:s.gapX,gapY:s.gapY,rowMin:s.rowMin,cells:l},d=e.pieces.map(u=>i(u,p=>{let{attrs:m,style:g}=wd(u.cell);return wm(p,m,g)}));return xd(t,[`${bd(c,n,!t.grid)}
${d.join(`
`)}
</div>`])}if(n&&!e.pieces.length)return`<mw-drop data-mw-slot="${n}"></mw-drop>`;let r=e.pieces.map(s=>i(s));return xd(t,n&&r.length?[`<!--mw-slot ${n}-->`,...r,"<!--/mw-slot-->"]:r)}function wm(t,e,o){let n=/<([a-zA-Z][\w-]*)((?:\s+[^>]*?)?)(\/?)>/.exec(t);if(!n)return t;let i=/\sstyle="([^"]*)"/.exec(n[2]),r=i?n[2].replace(i[0],""):n[2],s=i?`${o};${i[1]}`:o;return t.slice(0,n.index)+`<${n[1]} ${e} style="${s}"${r}${n[3]}>`+t.slice(n.index+n[0].length)}var Sd=/\{\{label:(\w+)\|([^}]*)\}\}/g,vm=/\{\{#if field:(\w+)\}\}((?:(?!\{\{#if|\{\{\/if\}\})[\s\S])*?)\{\{\/if\}\}/g;function ym(t){return[...t.matchAll(Sd)].map(e=>({role:e[1],label:e[2]}))}function Ld(t,e,o){let n=new Set(e.map(i=>i.role));for(let i of[...o.hide??[],...Object.keys(o.labels??{})])if(!n.has(i))throw new Error(`${t} has no fact "${i}"`);for(let i of Object.values(o.labels??{}))if(!qe(i))throw new Error(`${t}: bad words for a fact`);if(e.length&&e.every(i=>o.hide?.includes(i.role)))throw new Error(`${t} hides every fact. Take the piece out instead.`)}function xm(t,e){let o=new Set(e?.hide??[]);return t.replace(vm,(n,i)=>o.has(i)&&n.includes(`{{label:${i}|`)?"":n).replace(Sd,(n,i,r)=>e?.labels?.[i]!==void 0?ao(e.labels[i]):r)}function km(t,e){let o=new Set(e?.hide??[]);return t.replace(/<mw-f k="(\w+)">([\s\S]*?)<\/mw-f>/g,(n,i,r)=>o.has(i)?"":r).replace(/<mw-l k="(\w+)">([\s\S]*?)<\/mw-l>/g,(n,i,r)=>e?.labels?.[i]!==void 0?ao(e.labels[i]):r)}var Qi=t=>typeof t=="string"?t:t.kind,Cm=t=>an.includes(t),Sm={fact:"fact",link:"link"},Ed=t=>typeof t=="string"||t.kind==="text"?void 0:t.style;function gs(t,e){let o=Qi(e);return Ed(e)?Sm[o]:t.blocks[o]}var Lm=t=>Ed(t)?`${Qi(t)}-styled`:Qi(t);function Em(t){if(typeof t=="string")throw new Error(`"${t}" needs its settings`);if(t.kind==="text"){if(!Hi(t.text))throw new Error("Bad words for a text piece");return}if(!qe(t.label))throw new Error(`Bad label for a ${t.kind}`);if(t.kind==="fact"&&!(Number.isInteger(t.field)&&t.field>=1&&t.field<=Pc))throw new Error(`Bad field number ${String(t.field)}`);if(t.kind==="link"&&!Ni(t.href))throw new Error("Bad link address");let e=t.kind==="fact"?Bi:Di;if(t.style!==void 0&&!Object.hasOwn(e,t.style))throw new Error(`Bad style for a ${t.kind}`)}function $d(t,e,o){return typeof e=="string"?t:t.replace(/\{\{custom:(\w+)\}\}|<mw-cv k="(\w+)"><\/mw-cv>/g,(n,i,r)=>{let s=i??r;if(e.kind==="text"){if(s==="text")return ao(e.text).replace(/\r?\n/g,"<br>");throw new Error(`{{custom:${s}}} does not fit a text piece`)}if(s==="label")return ao(e.label);if(s==="style")return e.style?` mwb-s-${e.style}`:"";if(s==="href"&&e.kind==="link")return ao(e.href);if(s==="value"&&e.kind==="fact")return`<span class="mw-fv" data-mw-empty>${o(e.field)}</span>`;throw new Error(`{{custom:${s}}} does not fit a ${e.kind}`)})}var $m=/\{\{slot:([\w-]+)\}\}/g;function tr(t,e){let o=t.slots??{};for(let i of Object.keys(e.slots??{}))if(!(i in o))throw new Error(`${t.id} has no slot "${i}"`);let n={};for(let[i,r]of Object.entries(o)){let s=e.slots?.[i]??Ge(yd(r));if(s.pieces.length+(s.held?.length??0)>me)throw new Error(`${t.id} slot "${i}" holds more than ${me} pieces`);let a=new Set;for(let l of[...s.pieces,...s.held??[]]){let c=Qi(l.entry);if(!(c in Le))throw new Error(`Unknown piece "${c}"`);if(!r.blocks[c])throw new Error(`${t.id} slot "${i}" cannot hold "${c}"`);if(Cm(c)){Em(l.entry);continue}if(typeof l.entry!="string")throw new Error(`"${c}" takes no settings`);if(a.has(c))throw new Error(`${t.id} slot "${i}" holds "${c}" twice`);a.add(c)}if(s.grid){for(let l of s.pieces)if(!l.cell)throw new Error(`${t.id} slot "${i}": "${l.id}" has no cell`)}n[i]=s}return n}function Am(t,e,o){let n=t.slots?.[e];if(!n)throw new Error(`${t.id} uses {{slot:${e}}} but part.json has no such slot`);if(n.template!==o)throw new Error(`${t.id} slot "${e}" sits in ${o}, not ${n.template}`);return n}function Ad(t,e,o,n,i,r=!1){let s=tr(o,n),a=t,l=new Set;for(;/\{\{slot:/.test(a);)if(a=a.replace($m,(d,u)=>{if(l.has(u)&&e!=="wrapper")throw new Error(`${o.id} slot "${u}" shows twice`);return l.add(u),c(u)}),l.size>Object.keys(o.slots??{}).length+1)throw new Error(`${o.id}: slots inside slots go too deep`);return a;function c(d){let u=Am(o,d,e);return Cd(u,s[d],p=>{let m=i(gs(u,p.entry));return typeof p.entry!="string"?$d(m,p.entry,g=>`<!-- |field_${g}| -->`):(p.settings&&Ld(`${o.id} slot "${d}" ${p.entry}`,ym(m),p.settings),xm(m,p.settings))},r?`${o.section}/${d}`:void 0)}}function Md(t,e,o,n=!1){if(!t.includes("<mw-slotset"))return t;let i=tr(e,o);return t.replace(/<mw-slotset n="([\w-]+)">([\s\S]*?)<\/mw-slotset>/g,(r,s,a)=>{let l=new Map;for(let m of a.matchAll(/<mw-b k="([\w-]+)">([\s\S]*?)<\/mw-b>/g))l.set(m[1],m[2]);let c=/<mw-fieldvals>([\s\S]*?)<\/mw-fieldvals>/.exec(a)?.[1],d=c?JSON.parse(c):{},u=i[s];if(!u)throw new Error(`${e.id} has no slot "${s}"`);let p=e.slots[s];return Cd(p,u,m=>{let g=l.get(Lm(m.entry))??"";return typeof m.entry!="string"?$d(g,m.entry,b=>d[b]??""):(m.settings&&Ld(`${e.id} slot "${s}" ${m.entry}`,[...g.matchAll(/<mw-f k="(\w+)">/g)].map(b=>({role:b[1],label:""})),m.settings),km(g,m.settings))},n?`${e.section}/${s}`:void 0)})}function Td(t,e,o,n){if(!t.slots)return e;let i=tr(t,o),r=new Set;for(let[a,l]of Object.entries(i))for(let c of l.pieces)r.add(gs(t.slots[a],c.entry));let s=[...r].sort().map(n).filter(a=>a.trim());return s.length?[e,...s].join(`
`):e}function Rd(t,e,o){let n={...t.fields};if(!t.slots)return n;let i=tr(t,e);for(let[r,s]of Object.entries(i))for(let a of s.pieces){let l=a.entry,c=typeof l=="string"?a.settings:void 0;for(let[d,u]of Object.entries(o(gs(t.slots[r],l))??{}))c?.hide?.includes(d)||(n[d]=c?.labels?.[d]?{...u,label:c.labels[d]}:u);typeof l!="string"&&l.kind==="fact"&&(n[`field_${l.field}`]={label:`${l.label} (field ${l.field})`,kind:"text"})}return n}function _d(t){return Object.values(t.covers??{}).some(e=>e?.fill==="field")}var Od=t=>t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;");function zd(t){let e=Ao[t];return e.size==="large"?`<div class='button-large${t==="closed"?" closed":""}'>${e.label}</div>`:`<span class='button-small'>${e.label}</span>`}function Mm(t,e){let o=Ao[t],n=Od(e?.words?.trim()||o.label),i=e?.emoji?.trim(),r=e&&i&&Ii(i)?e.show:"words";if(r==="words"&&n===o.label)return zd(t);let s=o.size==="large"?"div":"span",a=[o.size==="large"?"button-large":"button-small",t==="closed"?"closed":"","mw-btn",r==="emoji"?"mw-btn-emoji":""].filter(Boolean).join(" "),l=r==="words"?"":`<span class='mw-btn-icon' aria-hidden='true'>${Od(i)}</span>`,c=r==="emoji"?`<span class='mw-btn-sr'>${n}</span>`:r==="both"?` <span class='mw-btn-words'>${n}</span>`:n;return`<${s} class='${a}' data-mw-btn='${t}'>${l}${c}</${s}>`}function Pd(t,e){if(!e)return t;for(let o of Pi){let n=Mm(o,e[o]),i=zd(o);n!==i&&(t=Tm(t,i,n))}return t}function Tm(t,e,o){return t.split(e).join(o).split(e.replace(/'/g,'"')).join(o)}var Rm=/ ?data-mw-el="([^"]*)"(?=\s*\/?>)/g;function Id(t,e){return e==="all"?t:t.replace(Rm,(o,n)=>e.has(n)?o:"")}function Fd(t,e,o,n={}){let i={};for(let m of Ft){let g=t.parts[m].part,b=e.parts[g];if(!b)throw new Error(`Preview data for ${g} is not loaded`);if(b.manifest.section!==m)throw new Error(`${g} is a ${b.manifest.section} part, not ${m}`);i[m]=b}let r=Object.fromEntries(Ft.map(m=>{let g=i[m];return[m,{manifest:g.manifest,css:Td(g.manifest,g.css,t.parts[m],b=>g.blocks[b]?.css??"")}]})),s=fd(t,r,{...e.base,wrapper:""}),a=m=>i[m].pages[o],l={...e.page.cores,"core-CSS":`<style>
${s.css}
</style>`},c=m=>{let g=Ft.find(N=>i[N].manifest.slot===m),b=g?a(g):void 0,O=b?.wrapper;if(!g||!O)return"";let T=i[g];return Mo(Ad(O,"wrapper",T.manifest,t.parts[g],N=>b.blocks?.[N]??T.blocks[N]?.html??"",n.markPieces),t,l)},d=Ft.map(m=>{let g=a(m)?.crumbs;return g?Mo(g,t,l):""}).join(""),u=e.page.board.replace(/<mw-region s="(\w+)" i="(\d+)"><\/mw-region>/g,(m,g,b)=>{let O=a(g),T=O?.regions[Number(b)];if(T===void 0)throw new Error(`${i[g].manifest.id} has no region ${b} on the ${o} page`);let N=g;return Mo(Md(T,i[N].manifest,t.parts[N],n.markPieces),t,O.values)}),p=Mo(e.page.shell,t,{...s.raw,...l,"core-BOARD":u,...md(c("header")),...hd(t,i.navigation.manifest,c("navigation")),crumbs:d,"license-comment":""});return p=Id(p,n.inspect?"all":rd(t)),t.tokens.menuIcons||(p=vc(p)),p=Pd(p,t.tokens.buttons),n.theme&&(p=p.replace("<html",`<html data-theme="${n.theme}"`)),{html:p,issues:s.issues}}var Bd="A-Za-z0-9_-",bs=/(\sclass\s*=\s*)(["'])([^"']*)\2/gi,er=/(<style\b[^>]*>)([\s\S]*?)(<\/style>)/gi;function Dd(t,e){return t.replace(/\/\*[\s\S]*?\*\/|url\([^)]*\)|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\.(-?[A-Za-z_][A-Za-z0-9_-]*)/g,(o,n)=>n?`.${e(n)}`:o)}function Nd(t,e=Math.random){let o=new Set;for(let p of t.matchAll(bs))for(let m of p[3].split(/\s+/))m&&o.add(m);let n=new Set,i=[];for(let p of t.matchAll(er)){Dd(p[2],m=>(n.add(m),m));for(let m of p[2].matchAll(/\[class\s*[*^$|~]?=\s*["']?([^"'\]]+)["']?\s*\]/g))i.push(m[1])}let r=t.replace(er,"").replace(bs," "),s=p=>new RegExp(`(^|[^${Bd}])${p.replace(/[-]/g,"\\-")}($|[^${Bd}])`).test(r),a={},l=new Map,c=new Set([...o,...n]);for(let p of o){if(!n.has(p)||/^\d/.test(p)||i.some(g=>p.includes(g))||s(p))continue;let m;do m="x"+Math.floor(e()*36**5).toString(36).padStart(5,"0");while(c.has(m));c.add(m),l.set(p,m),a[m]=p}let d=p=>l.get(p)??p;return{html:t.replace(bs,(p,m,g,b)=>`${m}${g}${b.split(/(\s+)/).map(d).join("")}${g}`).replace(er,(p,m,g,b)=>m+Dd(g,d)+b),map:a}}function Hd(t){return t.replace(er,(e,o,n,i)=>{let r=n.replace(/\/\*[\s\S]*?\*\/|url\([^)]*\)|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'/g,s=>s.startsWith("/*")?"":s);return o+r.replace(/\n\s*\n+/g,`
`).trim()+i})}function or(t){return t.split(/[:(]/)[0].trim()}var ws=t=>t.toLowerCase().replace(/[’']s\b/g,"").split(/[^a-z0-9]+/).filter(e=>e&&!["the","a","an","of","link","full","web","address","text","long"].includes(e));function _m(t,e,o){let n=ws(o);if(!n.length)return 0;let i=[ws(or(e)),ws(t.replace(/([a-z])([A-Z])/g,"$1 $2"))],r=0;for(let s of i){if(!s.length)continue;if(s.join(" ")===n.join(" "))return 1;let a=s.filter(l=>n.includes(l)).length;r=Math.max(r,a/Math.max(s.length,n.length))}return r}function Vd(t,e,o={}){let n={},i=new Set;for(let[s,a]of Object.entries(o))s in t&&(n[s]=a,i.add(a));let r=[];for(let[s,a]of Object.entries(t))if(!(s in n||s.startsWith("field_")))for(let l of e){let c=_m(s,a.label,l.name);c>=.5&&r.push({role:s,id:l.id,s:c})}r.sort((s,a)=>a.s-s.s);for(let s of r)s.role in n||i.has(s.id)||(n[s.role]=s.id,i.add(s.id));return n}function jd(){try{return(JSON.parse(localStorage.getItem("musewith-brief")??"{}").board?.fields??[]).flatMap(e=>Number.isInteger(e.id)&&e.id>0&&e.id<1e3?[{id:e.id,name:typeof e.name=="string"?e.name.slice(0,60):""}]:[])}catch{return[]}}var Om={text:"A short answer, one line",long:"Long text, several paragraphs",url:"A full web address, starting with https://"};function Ud(t,e){return Object.entries(t).map(([o,n])=>{let i=o.match(/^field_(\d+)$/),r=i?n.label.replace(/\s*\(field \d+\)$/,""):n.label.split(/[:(]/)[0].trim(),s=n.label.indexOf(":"),a=i||s<0?"":n.label.slice(s+1).trim();return{role:o,name:r,about:a?a.charAt(0).toUpperCase()+a.slice(1):"",answer:Om[n.kind],field:i?Number(i[1]):e[o]??null}})}var Kn=t=>t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");function Wd(t,e){let o=e.filter(r=>r.field!==null),n=e.filter(r=>r.field===null),i=r=>`<li><h3>${Kn(r.name)}${r.field!==null?` <span class="num">field ${r.field}</span>`:""}</h3>${r.about?`<p>${Kn(r.about)}</p>`:""}<p class="kind">${Kn(r.answer)}</p></li>`;return`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${Kn(t)}: field sheet</title>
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
<h1>${Kn(t)}: field sheet</h1>
<p class="lead">The custom profile fields this skin uses. Every field is optional: a field a member leaves blank hides on the board. Set up fields in your Admin CP, under Custom Profile Fields.</p>
${n.length?`<h2>Fields to make</h2>
<p>Your board has no field for these yet. Make each one, then put its number into the skin builder.</p>
<ul>
${n.map(i).join(`
`)}
</ul>`:""}
${o.length?`<h2>Fields already on your board</h2>
<p>The skin reads these field numbers.</p>
<ul>
${o.map(i).join(`
`)}
</ul>`:""}
${e.length?"":"<p>This skin uses no custom profile fields.</p>"}
</body>
</html>
`}var we=4.5,qd=12,vs=[["text","background"],["text","surface"],["text","card"],["textMuted","background"],["textMuted","surface"],["link","background"],["link","surface"],["onAccent","accent"],["text","panel"]];function Xn(t,e){let o=t.tokens.themes[e];if(!o)return null;let n=t.tokens.panelOpacity[e];return{...o,panel:Qe(o.background,o.panel??o.surface,n.panel),card:Qe(o.background,o.card??o.surfaceAlt,n.card)}}function Gd(t){let e=[];for(let o of["light","dark"]){let n=Xn(t,o);if(!n)continue;for(let[r,s]of vs){let a=Rt(n[r],n[s]);a<we&&e.push({check:"contrast",severity:"advice",message:`${o} theme: ${r} on ${s} is ${a.toFixed(2)}:1, needs ${we}:1`})}let i=t.tokens.backdrop?.kind==="gradient"?t.tokens.backdrop.gradient?.[o]:void 0;if(i){let r=ge(i);r.forEach((s,a)=>{let l=a===0?"start":a===r.length-1?"end":`color ${a+1}`,c=Rt(n.text,s.color);c<we&&e.push({check:"contrast",severity:"advice",message:`${o} theme: text on the gradient's ${l} ${l.startsWith("color")?"":"color "}is ${c.toFixed(2)}:1, needs ${we}:1`.replace("  "," ")})})}for(let[r,s]of Object.entries(t.tokens.groupColors)){let a=typeof s=="string"?s:s[o];for(let l of["background","surface"]){let c=Rt(a,n[l]);c<we&&e.push({check:"contrast",severity:"advice",message:`${o} theme: group ${r} color on ${l} is ${c.toFixed(2)}:1, needs ${we}:1`})}}for(let r of t.tokens.prefixes){let s=Rt(r.color,n.surface);s<we&&e.push({check:"contrast",severity:"advice",message:`${o} theme: prefix "${r.label}" on surface is ${s.toFixed(2)}:1, needs ${we}:1`})}}return e.push(...zm(t)),e}function Zn(t,e,o){if(!e)return null;if(typeof e!="string")return e[o];let n=Xn(t,o);return!n||e==="transparent"?null:e==="borderStrong"?n.borderStrong??Qe(n.border,n.text,.5):n[e]??null}function ys(t,e,o,n){let i=t.tokens.elements?.[e];if(!i||i.hide||!t.tokens.themes[o]||!i.color&&!i.background&&!i.gradient&&!i.textGradient)return null;let r=i.gradient?ge(i.gradient).map(l=>l.color):i.background?[Zn(t,i.background,o)]:[],s=r.length&&r.every(Boolean)?r:n?.behind?[n.behind]:[];if(!s.length)return null;if(i.textGradient){let l=ge(i.textGradient).map(c=>({fg:c.color,ratio:Math.min(...s.map(d=>Rt(c.color,d)))})).sort((c,d)=>c.ratio-d.ratio)[0];return{ratio:l.ratio,fg:l.fg,bgs:s,letters:!0}}let a=i.color?Zn(t,i.color,o):n?.color||Xn(t,o).text;return a?{ratio:Math.min(...s.map(l=>Rt(a,l))),fg:a,bgs:s}:null}function zm(t){let e=[];for(let o of["light","dark"])for(let n of Object.keys(t.tokens.elements??{})){let i=ys(t,n,o);i&&i.ratio<we&&e.push({check:"contrast",severity:"advice",message:`${o} theme: element ${n} text on its fill is ${i.ratio.toFixed(2)}:1, needs ${we}:1`})}return e}function Pm(t){let e=t.tokens.typography;return e.baseSizePx/e.scaleRatio}function Kd(t){let e=Pm(t);return e+1e-9<qd?[{check:"font-floor",message:`Smallest text is ${e.toFixed(2)}px, the floor is ${qd}px`}]:[]}var Xd=/^#[0-9a-f]{6}$/,Im=t=>Xd.test(t);function nr(t){let e=t.trim().toLowerCase();return e.startsWith("#")||(e=`#${e}`),/^#[0-9a-f]{3}$/.test(e)&&(e=`#${e[1]}${e[1]}${e[2]}${e[2]}${e[3]}${e[3]}`),Xd.test(e)?e:null}function Zd(t){let e=parseInt(t.slice(1),16),o=(e>>16&255)/255,n=(e>>8&255)/255,i=(e&255)/255,r=Math.max(o,n,i),s=r-Math.min(o,n,i),a=0;return s&&(r===o?a=(n-i)/s%6:r===n?a=(i-o)/s+2:a=(o-n)/s+4,a*=60,a<0&&(a+=360)),{h:a,s:r?s/r:0,v:r}}function ir(t,e,o){let n=i=>{let r=(i+t/60)%6;return Math.round((o-o*e*Math.max(0,Math.min(r,4-r,1)))*255)};return`#${[n(5),n(3),n(1)].map(i=>i.toString(16).padStart(2,"0")).join("")}`}function Fm(t,e=7){let o=qo(t);return Array.from({length:e},(n,i)=>ni({...o,l:92-77*i/(e-1)}))}function Bm(){try{let t=localStorage.getItem("musewith-brief"),e=t?JSON.parse(t).palette:[];return Array.isArray(e)?e.filter(o=>typeof o=="string"&&Im(o)).slice(0,12):[]}catch{return[]}}var Bt=(t,e={},o)=>{let n=document.createElement(t);for(let[i,r]of Object.entries(e))n.setAttribute(i,r);return o!==void 0&&(n.textContent=o),n},rr=null;function zo(t){let e=nr(t.value)??"#000000",o=Zd(e),n=Bt("div",{class:"cp"}),i=Bt("button",{type:"button",class:"cp-button","aria-expanded":"false","aria-label":`${t.label}: ${e}. Change color`}),r=Bt("span",{class:"cp-chip","aria-hidden":"true"}),s=Bt("span",{class:"cp-code"});i.append(r,s);let a=Bt("div",{class:"cp-panel",role:"group","aria-label":`${t.label} color`});a.hidden=!0,n.append(i,a);let l=Bt("div",{class:"cp-square",role:"slider",tabindex:"0","aria-label":"Shade: left to right is color strength, top to bottom is brightness"}),c=Bt("span",{class:"cp-dot","aria-hidden":"true"});l.append(c);let d=Bt("input",{type:"range",min:"0",max:"359",step:"1",class:"cp-hue","aria-label":"Hue"}),u=Bt("input",{type:"text",class:"cp-hex",maxlength:"7",spellcheck:"false",autocomplete:"off","aria-label":"Hex code"}),p=Bt("div",{class:"cp-tools"});p.append(u);let m=window.EyeDropper;if(m){let W=Bt("button",{type:"button",class:"cp-small"},"Pick from screen");W.addEventListener("click",()=>{new m().open().then(J=>{let G=nr(J.sRGBHex);G&&_(G)}).catch(()=>{})}),p.append(W)}let g=Bt("div",{class:"cp-swatches",role:"list","aria-label":"Lighter and darker"}),b=Bt("div",{class:"cp-reuse"}),O=Bt("p",{class:"cp-contrast","aria-live":"polite"}),T=Bt("button",{type:"button",class:"cp-small cp-done"},"Done");a.append(l,d,p,Bt("p",{class:"cp-head"},"Lighter and darker"),g,b,O,T);let N=(W,J)=>{let G=Bt("button",{type:"button",class:"cp-swatch",role:"listitem",title:`${J} ${W}`,"aria-label":`${J} ${W}`});return G.style.background=W,W===e&&G.setAttribute("aria-current","true"),G.addEventListener("click",()=>_(W)),G};function M(W=!1){r.style.background=e,s.textContent=e,i.setAttribute("aria-label",`${t.label}: ${e}. Change color`),l.style.background=`linear-gradient(to top, #000, transparent), linear-gradient(to right, #fff, ${ir(o.h,1,1)})`,c.style.left=`${o.s*100}%`,c.style.top=`${(1-o.v)*100}%`,c.style.background=e,l.setAttribute("aria-valuetext",`${Math.round(o.s*100)}% strength, ${Math.round(o.v*100)}% brightness`),W||(d.value=String(Math.round(o.h))),document.activeElement!==u&&(u.value=e),g.replaceChildren(...Fm(e).map((G,Ut)=>N(G,Ut<3?"Lighter":Ut>3?"Darker":"Middle")));let J=t.against?.();if(J){let G=Rt(e,J.hex);O.textContent=`Against ${J.label}: ${G.toFixed(1)} to 1. ${G>=4.5?"Easy to read.":G>=3?"Fine for big text only.":"Hard to read."}`,O.className=`cp-contrast ${G>=4.5?"cp-ok":"cp-low"}`}else O.textContent=""}function _(W,J){e=W,o=J??Zd(W),M(!!J),t.onInput(e)}function ct(){b.replaceChildren();let W=[["Your skin's colors",t.palette?.()??[]],["Your mood colors",Bm().map(J=>({label:"Mood color",hex:J}))]];for(let[J,G]of W){let Ut=new Set,ne=G.flatMap(St=>{let zt=nr(St.hex);return!zt||Ut.has(zt)?[]:(Ut.add(zt),[{label:St.label,hex:zt}])});if(!ne.length)continue;let Tt=Bt("div",{class:"cp-swatches",role:"list","aria-label":J});Tt.append(...ne.map(St=>N(St.hex,St.label))),b.append(Bt("p",{class:"cp-head"},J),Tt)}}let dt=W=>{let J=l.getBoundingClientRect(),G=Math.min(1,Math.max(0,(W.clientX-J.left)/J.width)),Ut=1-Math.min(1,Math.max(0,(W.clientY-J.top)/J.height)),ne={h:o.h,s:G,v:Ut};_(ir(ne.h,G,Ut),ne)};l.addEventListener("pointerdown",W=>{l.setPointerCapture(W.pointerId),dt(W)}),l.addEventListener("pointermove",W=>{l.hasPointerCapture(W.pointerId)&&dt(W)}),l.addEventListener("keydown",W=>{let J=W.shiftKey?.1:.02,G={...o};if(W.key==="ArrowLeft")G.s=Math.max(0,G.s-J);else if(W.key==="ArrowRight")G.s=Math.min(1,G.s+J);else if(W.key==="ArrowUp")G.v=Math.min(1,G.v+J);else if(W.key==="ArrowDown")G.v=Math.max(0,G.v-J);else return;W.preventDefault(),_(ir(G.h,G.s,G.v),G)}),d.addEventListener("input",()=>{let W={...o,h:Number(d.value)};_(ir(W.h,W.s,W.v),W)}),u.addEventListener("input",()=>{let W=nr(u.value);u.setAttribute("aria-invalid",W?"false":"true"),W&&W!==e&&_(W)}),u.addEventListener("blur",()=>{u.value=e,u.setAttribute("aria-invalid","false")});let kt=()=>{a.hidden=!0,i.setAttribute("aria-expanded","false"),rr===kt&&(rr=null)};return i.addEventListener("click",()=>{if(!a.hidden)return kt();rr?.(),rr=kt,ct(),M(),a.hidden=!1,i.setAttribute("aria-expanded","true"),t.onOpen?.()}),T.addEventListener("click",()=>{kt(),i.focus()}),a.addEventListener("keydown",W=>{W.key==="Escape"&&(kt(),i.focus())}),M(),n}var Po=(t,e,o)=>Math.max(e,Math.min(o,t));function Io(t,e,o){let n=qo(t);return ni({l:e(n.l),a:n.a*o,b:n.b*o})}function Yd(t,e){let o=e==="dark",n=o?.8:.6,i=qo(t.background).l,r=o?Po(100-i,6,16):Po(100-i,92,97),s=d=>Math.abs(qo(d).l-i),a={...t};a.background=Io(t.background,()=>r,n);for(let d of["surface","panel"]){let u=t[d];u&&(a[d]=Io(u,()=>o?Po(r+s(u)*1.2,r,26):Po(r+s(u)*1.2,r,100),n))}for(let d of["surfaceAlt","card"]){let u=t[d];u&&(a[d]=Io(u,()=>o?Po(r+s(u)*1.2,r+3,30):Po(r-s(u)*.4,82,r-3),n))}let l=(d,u)=>p=>Po(100-p,d,u);a.border=Io(t.border,o?l(22,40):l(72,88),n),t.borderStrong&&(a.borderStrong=Io(t.borderStrong,o?l(32,58):l(55,78),n)),a.text=Io(t.text,o?l(82,94):l(8,22),n),a.textMuted=Io(t.textMuted,o?l(62,76):l(34,48),n);let c=[a.background,a.surface,a.surfaceAlt,a.panel,a.card].filter(d=>!!d);return a.text=Go(a.text,c,7),a.textMuted=Go(a.textMuted,c,4.5),a.link=Go(t.link,c,4.5),a.accent=Go(t.accent,[a.background,a.surface],3),a.onAccent=Go(t.onAccent,[a.accent],4.5),a}var Dm={300:"Light",400:"Regular",500:"Medium",600:"Semibold",700:"Bold",800:"Extra bold",900:"Black"},Nm={header:"Header",navigation:"Navigation",index:"Forum index",postRow:"Posts",profile:"Profile",topicList:"Topic list",memberList:"Member list",boardStats:"Board stats"},Fo={skin:"Whole skin",header:"Wrapper: header and menu",index:"Forum rows and stats",topics:"Topic rows",posts:"Post rows and mini profiles",profile:"Profile",members:"Member list rows"},Hm={index:"index",topics:"forum",posts:"topic",profile:"profile",members:"members"},Jd={header:"header",navigation:"header",index:"index",boardStats:"index",topicList:"topics",postRow:"posts",profile:"profile",memberList:"members"},$e={background:"Page background",surface:"Panels",surfaceAlt:"Boxes",text:"Text",textMuted:"Quiet text",accent:"Accent",onAccent:"Text on accent",link:"Links",border:"Borders",panel:"Large panel tint",card:"Card tint",borderStrong:"Strong lines"},Qd=["background","surface","surfaceAlt","text","textMuted","accent","onAccent","link","border"],tp=["panel","card","borderStrong"],Vm={background:"text",surface:"text",surfaceAlt:"text",panel:"text",card:"text",text:"surface",textMuted:"surface",link:"surface",accent:"onAccent",onAccent:"accent"},jm={text:"text",textMuted:"text",link:"text",onAccent:"text",border:"line",borderStrong:"line"},Um={forums:"Forums",posts:"Posts",profile:"Profile",topics:"Topics",members:"Members",stats:"Stats"},Wm={above:"Above the header",below:"Under the header",tworows:"Two rows"},Yn=t=>t===!0?"On":t===!1?"Off":String(t).replace(/[-_]/g," ").replace(/^./,e=>e.toUpperCase());function E(t,e={},o){let n=document.createElement(t);for(let[i,r]of Object.entries(e))n.setAttribute(i,r);return o!==void 0&&(n.textContent=o),n}function Ct(t,e={},o){let n=document.createElement(t);for(let[i,r]of Object.entries(e))n.setAttribute(i,r);return o!==void 0&&(n.textContent=o),n}var qm=0;function D(t,e,o){let n=E("div",{class:"tune-row"});n.dataset.find=e;let i=o.matches("wa-select, wa-slider, wa-switch")?o:o.querySelector(":scope > wa-select, :scope > wa-slider, :scope > wa-switch");if(i?.tagName==="WA-SWITCH")i.textContent=e;else if(i)i.setAttribute("label",e);else{let r=`tune-${++qm}`;(o.matches("input, select")?o:o.querySelector("input, select")??o).id=r,n.append(E("label",{for:r},e))}return n.append(o),t.append(n),n}var xs="(max-width: 699px)",Xt="__none";function it(t,e,o){let n=t[0]?.value===""&&t[0].label.endsWith("\u2026")?t[0].label:"",i=Ct("wa-select",{size:"small"});n&&i.setAttribute("placeholder",n);for(let s of n?t.slice(1):t)i.append(Ct("wa-option",{value:s.value||Xt},s.label));return(s=>{let a=s||(n?"":Xt);i.setAttribute("value",a),i.value=a})(e),i.addEventListener("change",()=>o(i.value===Xt?"":i.value)),i}function Lt(t,e,o,n,i,r){let s=E("span",{class:"tune-slider"}),a=Ct("wa-slider",{min:String(t),max:String(e),step:String(o),value:String(n),size:"small"}),l=E("input",{type:"number",min:String(t),max:String(e),step:String(o),class:"tune-num","aria-label":"Type a number"}),c=E("output",{}),d=(String(o).split(".")[1]??"").length,u=p=>{let m=i(p),g=m.match(/^-?[\d.]+\s*([a-z%°]*)$/i);c.textContent=g?g[1]:m};return l.value=String(n),u(n),a.addEventListener("input",()=>{let p=Number(a.value);l.value=String(p),u(p),r(p)}),l.addEventListener("change",()=>{let p=Number(l.value);if(!Number.isFinite(p)||l.value.trim()===""){l.value=String(a.value);return}let m=Number((Math.round((Math.min(e,Math.max(t,p))-t)/o)*o+t).toFixed(d));l.value=String(m),a.value=m,u(m),r(m)}),s.append(a,l,c),s}function mn(t,e){let o=Ct("wa-switch",{size:"small"});return t&&o.setAttribute("checked",""),o.checked=t,o.addEventListener("change",()=>e(o.checked)),o}function Jn(t,e,o,n){let i=Ct("wa-button",{size:"small",appearance:"outlined",class:"tune-icon-btn",title:e});return i.append(Ct("wa-icon",{name:t,label:e})),i.disabled=o,i.addEventListener("click",n),i}function fn(t,e,o,n){let i=Ct("wa-details",{class:t,summary:e,appearance:"plain"});return o&&i.setAttribute("open",""),n&&(i.addEventListener("wa-show",r=>r.target===i&&n(!0)),i.addEventListener("wa-hide",r=>r.target===i&&n(!1))),i}function Qn(t,e,o,n){let i=E("div",{class:"tune-grad"}),r=E("div",{class:"tune-grad-strip",role:"img","aria-label":"How the gradient looks"});r.style.background=To({...e,shape:"linear",angle:90}),i.append(r);let s=(l,c)=>{l.stops=c.map(u=>({color:u.color,at:Math.round(u.at)}));let d=ge(l);l.from=d[0].color,l.to=d[d.length-1].color},a=ge(e);if(a.forEach((l,c)=>{let d=E("div",{class:"tune-grad-stop"}),u=`Color ${c+1}`;d.append(E("span",{class:"tune-grad-name"},u),zo({label:u,value:l.color,palette:n,onInput:m=>o(g=>{let b=ge(g);b[c].color=m,s(g,b)})}));let p=Lt(0,100,1,l.at,m=>`${Math.round(m)}%`,m=>o(g=>{let b=ge(g);b[c].at=m,s(g,b)}));if(p.classList.add("tune-grad-at"),d.append(p),a.length>2){let m=E("button",{type:"button",class:"pv-btn tune-small"},"Remove");m.setAttribute("aria-label",`Remove ${u.toLowerCase()}`),m.addEventListener("click",()=>o(g=>{let b=ge(g);b.splice(c,1),s(g,b)},!0)),d.append(m)}i.append(d)}),a.length<Ic){let l=E("button",{type:"button",class:"pv-btn tune-small"},"Add a color");l.addEventListener("click",()=>o(c=>{let d=ge(c),u=0;for(let b=1;b<d.length;b++)d[b].at-d[b-1].at>d[u+1].at-d[u].at&&(u=b-1);let p=d[u],m=d[u+1],g=[1,3,5].map(b=>Math.round((parseInt(p.color.slice(b,b+2),16)+parseInt(m.color.slice(b,b+2),16))/2).toString(16).padStart(2,"0"));d.splice(u+1,0,{color:`#${g.join("")}`,at:(p.at+m.at)/2}),s(c,d)},!0)),i.append(l)}D(i,"Shape",it([{value:"linear",label:"In a line"},{value:"radial",label:"In circles from a point"},{value:"conic",label:"Sweeping around a point"}],e.shape,l=>o(c=>c.shape=l,!0))),e.shape!=="radial"&&D(i,e.shape==="conic"?"Starting angle":"Direction",Lt(0,360,1,e.angle,l=>`${Math.round(l)}\xB0`,l=>o(c=>c.angle=Math.round(l)))),e.shape!=="linear"&&(D(i,"Center, left to right",Lt(0,100,1,e.x??50,l=>`${Math.round(l)}%`,l=>o(c=>c.x=Math.round(l)))),D(i,"Center, top to bottom",Lt(0,100,1,e.y??50,l=>`${Math.round(l)}%`,l=>o(c=>c.y=Math.round(l))))),t.append(i)}function ep(t,e){let o={},n=new Set,i="skin",r="",s=new Set,a=new Set,l=matchMedia("(min-width: 1100px)");l.addEventListener("change",()=>jo());let c=matchMedia(xs);c.addEventListener("change",()=>jo());let d=null,u=null,p=null,m=null;function g(y,w,A,C){let S=`${i}:${w}`,$=n.has(S)||!a.has(i)&&!y.querySelector("wa-details.tune-group");$&&n.add(S);let I=fn("tune-group",w,$,R=>R?n.add(S):n.delete(S));return C&&I.append(E("p",{class:"tune-also"},`Also changes: ${C}.`)),A&&I.append(E("p",{class:"tune-note"},A)),y.append(I),I}function b(y,w,A){let C=Ct("wa-select",{size:"small",value:y||Xt});w&&C.append(Ct("wa-option",{value:Xt},typeof w=="string"?w:"Same as body text"));let S=e.fonts.some($=>$.fonts.includes(y??""));y&&!S&&C.append(Ct("wa-option",{value:y},y));for(let $ of e.fonts){C.append(E("small",{},$.label));for(let I of $.fonts)C.append(Ct("wa-option",{value:I},I))}return C.value=y||Xt,C.addEventListener("change",()=>A(C.value===Xt?"":C.value)),C}let O=!1;function T(){if(O)return;O=!0;let y=e.fonts.flatMap(C=>C.fonts),w=[...new Set(y.join(""))].join(""),A=document.createElement("link");A.rel="stylesheet",A.href=`https://fonts.googleapis.com/css2?${y.map(C=>`family=${encodeURIComponent(C).replace(/%20/g,"+")}`).join("&")}&text=${encodeURIComponent(w)}&display=swap`,document.head.append(A)}function N(y,w,A){let C=E("div",{class:"tune-words",role:"toolbar","aria-label":"Words"}),S=Ct("wa-select",{size:"small",value:y.font||Xt,class:"tune-words-font","aria-label":"Font"});S.append(Ct("wa-option",{value:Xt},"The layout's font"));for(let V of e.fonts){S.append(E("small",{},V.label));for(let q of V.fonts){let wt=Ct("wa-option",{value:q},q);wt.style.fontFamily=`"${q}", system-ui, sans-serif`,S.append(wt)}}y.font&&!e.fonts.some(V=>V.fonts.includes(y.font))&&S.append(Ct("wa-option",{value:y.font},y.font)),S.value=y.font||Xt,y.font&&(S.style.fontFamily=`"${y.font}", system-ui, sans-serif`),S.addEventListener("wa-show",T),S.addEventListener("pointerenter",T,{once:!0}),S.addEventListener("focusin",T,{once:!0}),S.addEventListener("change",()=>A(V=>V.font=S.value===Xt?void 0:S.value,!0)),C.append(S);let $=E("div",{class:"tune-words-strip"}),I=(V,q,wt,Dt)=>{let rt=Ct("wa-button",{size:"small",appearance:wt?"accent":"outlined",variant:wt?"brand":"neutral",class:"tune-icon-btn",title:q});return rt.setAttribute("aria-pressed",String(wt)),rt.append(Ct("wa-icon",{name:V,label:q})),rt.addEventListener("click",Dt),rt},R=Ct("wa-button-group",{label:"Bold, italic, underline"}),L=(y.weight??w.weight)>=600;R.append(I("text-b","Bold",L,()=>A(V=>V.weight=L?400:700,!0)),I("text-italic","Italic",y.italic===!0,()=>A(V=>V.italic=y.italic?void 0:!0,!0)),I("text-underline","Underline",y.underline===!0,()=>A(V=>V.underline=y.underline?void 0:!0,!0))),$.append(R);let k=Ct("wa-select",{size:"small",value:y.case??Xt,class:"tune-words-case","aria-label":"Letters",title:"Letters"});k.append(Ct("wa-option",{value:Xt},"Aa"));for(let[V,q]of Object.entries(Vc))k.append(Ct("wa-option",{value:V},q));k.value=y.case??Xt,k.addEventListener("change",()=>A(V=>V.case=k.value===Xt?void 0:k.value,!0)),$.append(k);let z=Ct("wa-button-group",{label:"Line up"});for(let[V,q]of[["left","text-align-left"],["center","text-align-center"],["right","text-align-right"],["justify","text-align-justify"]]){let wt=y.align===V;z.append(I(q,`Line up: ${jc[V]}`,wt,()=>A(Dt=>Dt.align=wt?void 0:V,!0)))}$.append(z);let P=y.size??(Math.round(w.size)||16),H=E("span",{class:"tune-words-size",role:"group","aria-label":"Text size"}),F=E("output",{"aria-live":"polite"},`${P} px`);y.size===void 0&&F.classList.add("tune-unset-out");let K=V=>A(q=>q.size=Math.min(Un[1],Math.max(Un[0],P+V)),!0);if(H.append(Jn("minus","Smaller text",P<=Un[0],()=>K(-1)),F,Jn("plus","Bigger text",P>=Un[1],()=>K(1))),$.append(H),C.append($),y.size!==void 0||y.font||y.weight!==void 0||y.italic!==void 0||y.underline!==void 0||y.case||y.align){let V=E("button",{type:"button",class:"tune-link"},"Words back to the layout's own");V.addEventListener("click",()=>A(q=>{for(let wt of["size","font","weight","italic","underline","case","align"])delete q[wt]},!0)),C.append(V)}return C}function M(y,w){let A=E("section",{class:"tune-inspect","aria-label":"The element you picked"}),C=A,S={layout:E("div",{class:"tune-inspect-pane",role:"tabpanel",id:"tune-pane-layout"}),style:E("div",{class:"tune-inspect-pane",role:"tabpanel",id:"tune-pane-style"})},$=n.has("insp-tab:style")||w.phone&&!n.has("insp-tab:layout")?"style":"layout",I=(f,v,B=S.style)=>{let j=`insp:${f}`,Y=fn("tune-inspect-group",f,n.has(j)||v&&!n.has(`!${j}`),ot=>{n.delete(ot?`!${j}`:j),n.add(ot?j:`!${j}`)});B.append(Y),C=Y},R=E("div",{class:"tune-inspect-head"}),L=w.name.indexOf(": "),k=E("div");k.append(E("h3",{},L>0?w.name.slice(0,L):w.name)),L>0&&k.append(E("p",{class:"tune-note tune-inspect-what"},w.name.slice(L+2))),R.append(k);let z=E("button",{type:"button",class:"pv-btn"},"Done");z.addEventListener("click",()=>e.pick?.(null)),R.append(z),C.append(R);let P=E("div",{class:"tune-inspect-tabs",role:"tablist","aria-label":"Settings for it"});for(let[f,v]of[["layout","Layout"],["style","Style"]]){let B=E("button",{type:"button",role:"tab",id:`tune-tab-${f}`,"aria-controls":`tune-pane-${f}`,"aria-selected":String(f===$)},v);B.tabIndex=f===$?0:-1,B.addEventListener("click",()=>{n.delete("insp-tab:layout"),n.delete("insp-tab:style"),n.add(`insp-tab:${f}`);for(let[j,Y]of Object.entries(S))Y.hidden=j!==f;for(let j of P.querySelectorAll("[role=tab]")){let Y=j===B;j.setAttribute("aria-selected",String(Y)),j.tabIndex=Y?0:-1}}),B.addEventListener("keydown",j=>{if(j.key!=="ArrowLeft"&&j.key!=="ArrowRight")return;let Y=P.querySelector(`[role=tab]:not(#${B.id})`);Y.click(),Y.focus()}),P.append(B)}A.append(P);for(let[f,v]of Object.entries(S))v.setAttribute("aria-labelledby",`tune-tab-${f}`),v.hidden=f!==$,A.append(v);if(C=S.layout,!w.phone&&w.piece){let[f,v,B]=w.piece.split("/"),Y=e.parts.find(ot=>ot.id===e.spec().parts[f]?.part)?.slots?.[v];if(Y){let ot=E("div",{class:"tune-inspect-place"});ot.append(E("p",{class:"tune-inspect-sub"},`Where it sits in ${Y.label.replace(/^The /,"the ")}`)),J(ot,f,v,Y,B);let lt=E("button",{type:"button",class:"tune-link"},`Every piece in ${Y.label.replace(/^The /,"the ")}`);lt.addEventListener("click",()=>{let Et=Jd[f];Et&&(i=Et),n.add(`${i}:Layout`),jo(),t.querySelector(".tune-area")?.scrollIntoView({block:"start"})}),ot.append(lt);let pt=e.splitParts?.(w.piece)??[];if(pt.length){let Et=w.piece,gt=E("button",{type:"button",class:"pv-btn"},"Split into pieces");gt.addEventListener("click",()=>e.splitPiece?.(Et)),ot.append(E("p",{class:"tune-note"},`Split it into ${pt.join(", ")}, so each moves on its own.`),gt)}S.layout.append(ot)}}let H=w.address,F=e.spec().tokens.elements?.[H]??{},K=e.theme(),V=e.spec().tokens.themes[K],q=(f,v=!1)=>e.change(B=>{let j=B.tokens.elements??={},Y=j[H]??={};f(Y);for(let ot of Object.keys(Y))Y[ot]===void 0&&delete Y[ot];Object.keys(Y).length||delete j[H],Object.keys(j).length||delete B.tokens.elements},v),wt=f=>f===""?void 0:f;D(S.layout,"Hide it",mn(!!F.hide,f=>q(v=>v.hide=f||void 0))),w.phone&&S.layout.append(E("p",{class:"tune-note"},"Moving things needs a tablet or computer."));let Dt=(f,v,B,j)=>{let Y=v===void 0?"":typeof v=="string"?v:"own";D(C,f,it([{value:"",label:"The layout's own"},...Object.entries(Ui).map(([ot,lt])=>({value:ot,label:lt.label})),{value:"own",label:"A color of my own"}],Y,ot=>q(lt=>{if(ot==="own"){let pt=/^#[0-9a-f]{6}$/i.test(B)?B.toLowerCase():V.accent;j(lt,{light:pt,dark:pt})}else j(lt,wt(ot))},!0))),v&&typeof v!="string"&&D(C,`${f}, ${K} theme`,zo({label:f,value:v[K],palette:G,onInput:ot=>q(lt=>j(lt,{...v,[K]:ot}))}))};I("Colors",!1),Dt("Text color",F.color,w.now.color,(f,v)=>f.color=v),Dt("Fill",F.gradient?void 0:F.background,w.now.background,(f,v)=>{f.background=v,delete f.gradient}),D(C,"Gradient fill",mn(!!F.gradient,f=>q(v=>{f?v.gradient={from:V.accent,to:V.surface,angle:135,shape:"linear",stops:[{color:V.accent,at:0},{color:V.surface,at:100}]}:delete v.gradient},!0))),F.gradient&&Qn(C,F.gradient,(f,v)=>q(B=>f(B.gradient),v),G);let rt=E("div",{class:"tune-warnings","aria-live":"polite"});C.append(rt),u=()=>{rt.textContent="";let f=e.spec(),v=e.theme(),B=ys(f,H,v,w.seen?.theme===v?w.seen:void 0);if(!B)return;let j=B.ratio.toFixed(2);if(B.ratio>=we){rt.append(E("p",{class:"tune-ok"},`Easy to read: ${j} to 1.`));return}rt.append(E("p",{class:"tune-warn-head"},`This text may be hard to read: ${j} to 1. Easy reading starts at 4.5 to 1. A fix is recommended, not required.`));let Y=f.tokens.elements?.[H]??{},ot=v==="light"?"dark":"light",lt=(Vt,Gt)=>{let Ae=f.tokens.themes[ot]?Zn(f,Vt,ot):null;return v==="light"?{light:Gt,dark:Ae??Gt}:{light:Ae??Gt,dark:Gt}},pt=E("div",{class:"tune-choices",role:"group","aria-label":"Ways to make it easier to read"}),Et=new Set,gt=(Vt,Gt,Ae,vn)=>{if(!Gt||Et.has(Vt+Gt+Ae))return;Et.add(Vt+Gt+Ae);let yn=E("button",{type:"button",class:"tune-choice"}),br=E("span",{class:"tune-sample","aria-hidden":"true"},"Aa");br.style.color=Gt,br.style.background=Ae,yn.append(br,E("span",{},Vt)),yn.addEventListener("click",()=>q(vn,!0)),pt.append(yn)},Mt=B.bgs[0],he=B.bgs.every(Vt=>Rt(Vt,"#000000")<Rt(Vt,"#ffffff"));if(B.letters){rt.append(E("p",{class:"tune-note"},"The hardest part is the gradient color "+B.fg+". Move that color in Text effects, or keep it as it is."));return}for(let[Vt,Gt,Ae]of[["Darker text","#000000",4.5],["Lighter text","#ffffff",4.5],["Extra clear text",he?"#ffffff":"#000000",7]]){let vn=uo(B.fg,B.bgs,Gt,Ae);vn&&gt(Vt,vn,Mt,yn=>yn.color=lt(Y.color,vn))}let ye=!Y.gradient&&Y.background?Zn(f,Y.background,v):null;if(ye){let Vt=Rt(B.fg,"#000000")<Rt(B.fg,"#ffffff"),Gt=uo(ye,[B.fg],Vt?"#ffffff":"#000000");Gt&&gt(Vt?"Lighter fill":"Darker fill",B.fg,Gt,Ae=>Ae.background=lt(Y.background,Gt))}pt.childElementCount&&(rt.append(E("p",{class:"tune-note"},"Pick one, or keep your colors as they are.")),rt.append(pt))},u(),I("Words",!w.now.pic),S.style.prepend(C),C.append(N(F,w.now,q));let re=(f,v,B,j,Y,ot,lt)=>{let pt=F[v]??Math.min(j,Math.max(B,Math.round(ot/Y)*Y)),Et=D(C,f,Lt(B,j,Y,pt,lt,gt=>{Et.classList.remove("tune-unset"),q(Mt=>Mt[v]=gt)}));if(F[v]===void 0)Et.classList.add("tune-unset");else{let gt=E("button",{type:"button",class:"tune-link"},"Use the layout's own");gt.addEventListener("click",()=>q(Mt=>delete Mt[v],!0)),Et.append(gt)}},wn=fn("tune-inspect-group tune-more","More word settings",n.has("insp:more"),f=>f?n.add("insp:more"):n.delete("insp:more"));C.append(wn);let Je=C;C=wn,D(C,"Weight",it([{value:"",label:"The layout's own"},...[300,400,500,600,700,800,900].map(f=>({value:String(f),label:Dm[f]??String(f)}))],F.weight?String(F.weight):"",f=>q(v=>v.weight=f?Number(f):void 0))),re("Letter spacing","spacing",-2,20,.5,w.now.spacing,f=>`${f} px`),re("Line height","lineHeight",.8,3,.05,w.now.lineHeight||1.4,f=>`${f}\xD7`),C=Je;let Be=fn("tune-inspect-group tune-more","Text effects",n.has("insp:fx")||!!(F.textGradient||F.stroke||F.textShadow),f=>f?n.add("insp:fx"):n.delete("insp:fx"));C.append(Be),C=Be,D(C,"Gradient letters",mn(!!F.textGradient,f=>q(v=>{f?v.textGradient={from:V.accent,to:V.text,angle:90,shape:"linear",stops:[{color:V.accent,at:0},{color:V.text,at:100}]}:delete v.textGradient},!0))),F.textGradient&&(C.append(E("p",{class:"tune-note"},"Check it in both themes. Every color of the gradient has to read well on what sits behind it.")),Qn(C,F.textGradient,(f,v)=>q(B=>f(B.textGradient),v),G));let co=F.stroke?.width??0;if(D(C,"Outline",Lt(0,Gc,.5,co,f=>f?`${f} px`:"None",f=>q(v=>{f?v.stroke={width:f,color:v.stroke?.color??"text"}:delete v.stroke},!!f!=!!co))),F.stroke&&Dt("Outline color",F.stroke.color,V.text,(f,v)=>f.stroke={width:f.stroke?.width??1,color:v??"text"}),D(C,"Text shadow",it([{value:"",label:"None"},...Object.entries(qc).map(([f,v])=>({value:f,label:v}))],F.textShadow??"",f=>q(v=>v.textShadow=wt(f)))),C=Je,w.now.pic){I("Picture",!0),D(C,"Shape",it([{value:"",label:"The layout's own"},...Object.entries(Jc).map(([f,v])=>({value:f,label:v}))],F.ratio??"",f=>q(v=>v.ratio=wt(f),!0)));{let f=Math.round(Math.min(Wn[1],Math.max(Wn[0],w.now.width||200))),v=D(C,"Width",Lt(Wn[0],Wn[1],1,F.width??f,B=>`${B} px`,B=>{v.classList.remove("tune-unset"),q(j=>j.width=B)}));if(F.width===void 0)v.classList.add("tune-unset");else{let B=E("button",{type:"button",class:"tune-link"},"Use the layout's own");B.addEventListener("click",()=>q(j=>delete j.width,!0)),v.append(B)}}D(C,"What stays in view",it([{value:"",label:"The layout's own"},...Object.entries(Qc).map(([f,v])=>({value:f,label:v}))],F.focus??"",f=>q(v=>v.focus=wt(f),!0))),C.append(E("p",{class:"tune-note"},"On phones a picture never runs wider than the screen. Images of any size are trimmed to fit the shape.")),S.style.prepend(C)}I("Shape and box",!1),re("Room at the sides","padX",0,ss,1,w.now.padX,f=>`${f} px`),re("Room above and below","padY",0,ss,1,w.now.padY,f=>`${f} px`);let se=F.border;if(D(C,"Border",it([{value:"",label:"The layout's own"},...Object.entries(Uc).map(([f,v])=>({value:f,label:v})),{value:"none",label:"No border"}],se?se.width===0?"none":se.style:"",f=>q(v=>{f?f==="none"?v.border={width:0,style:"solid",color:"border",sides:"all"}:v.border={width:v.border?.width||2,style:f,color:v.border?.color??"border",sides:v.border?.sides??"all"}:delete v.border},!0))),se&&se.width>0&&(D(C,"Border width",Lt(1,td,1,se.width,f=>`${f} px`,f=>q(v=>v.border.width=f))),D(C,"Border on",it(Yc.map(f=>({value:f,label:f==="all"?"Every side":`The ${f} only`})),se.sides,f=>q(v=>v.border.sides=f))),Dt("Border color",se.color,V.border,(f,v)=>f.border.color=v??"border")),re("Corners","radius",0,ed,1,w.now.radius,f=>`${f} px`),D(C,"Edge shape",it([{value:"",label:"Straight (the layout's own)"},...Object.entries(Kc).map(([f,v])=>({value:f,label:v}))],F.edge?.shape??"",f=>q(v=>{f?v.edge={shape:f,side:v.edge?.side??"bottom",size:v.edge?.size??12}:delete v.edge},!0))),F.edge){let f=F.edge;D(C,"Shaped side",it(Object.entries(Zc).map(([v,B])=>({value:v,label:B})),f.side,v=>q(B=>B.edge={...f,side:v}))),D(C,"Edge size",Lt(rs[0],rs[1],1,f.size,v=>`${v} px`,v=>q(B=>B.edge={...B.edge,size:v}))),C.append(E("p",{class:"tune-note"},"The shape trims the box's own edge, its shadow included. Room for it is added inside, so the words stay clear."))}D(C,"Texture",it([{value:"",label:"None"},...Object.entries(Xc).map(([f,v])=>({value:f,label:v}))],F.texture?.kind??"",f=>q(v=>{f?v.texture={kind:f,strength:v.texture?.strength??.12}:delete v.texture},!0))),F.texture&&D(C,"Texture strength",Lt(3,50,1,Math.round(F.texture.strength*100),f=>`${f} %`,f=>q(v=>v.texture={...v.texture,strength:f/100}))),D(C,"Shadow",it([{value:"",label:"The layout's own"},...Object.entries(Wc).map(([f,v])=>({value:f,label:v}))],F.shadow??"",f=>q(v=>v.shadow=wt(f))));{let f=D(C,"How solid",Lt(10,100,5,Math.round((F.opacity??(w.now.opacity||1))*100),v=>`${v} %`,v=>{f.classList.remove("tune-unset"),q(B=>B.opacity=v/100)}));F.opacity===void 0&&f.classList.add("tune-unset")}let Uo=E("div",{class:"tune-inspect-foot"});w.parents.length&&D(Uo,"Pick the box around it",it([{value:"",label:"Choose a bigger box\u2026"},...w.parents.map(f=>({value:f.address,label:f.name}))],"",f=>f&&e.pick?.(f))),S.layout.append(Uo),A.append(E("p",{class:"tune-note"},"Settings here apply everywhere this shows, like every post's date."));let po=E("button",{type:"button",class:"pv-btn tune-fix"},"Use the layout's own look for this element");po.disabled=!e.spec().tokens.elements?.[H],po.addEventListener("click",()=>e.change(f=>{delete f.tokens.elements?.[H],f.tokens.elements&&!Object.keys(f.tokens.elements).length&&delete f.tokens.elements},!0)),A.append(po),y.append(A)}function _(y,w,A,C){let S=[],$=vs.filter(([K])=>K===y).map(([,K])=>K),I=$.map(K=>w[K]),R=w[C[0]??$[0]],L=(K,V,q,wt,Dt)=>{!q||S.some(rt=>rt.role===V&&rt.color===q)||S.push({label:K,role:V,color:q,fg:wt,bg:Dt})},k=$e[y].toLowerCase(),z=uo(w[y],I,"#000000"),P=uo(w[y],I,"#ffffff");L(`Darker ${k}`,y,z,z??"",R),L(`Lighter ${k}`,y,P,P??"",R);let H=I.every(K=>Rt(K,"#000000")<Rt(K,"#ffffff")),F=uo(w[y],I,H?"#ffffff":"#000000",7);L(`Extra clear ${k}`,y,F,F??"",R);for(let K of C){if(K==="panel"||K==="card"||!A[K])continue;let V=Rt(w[y],"#000000")<Rt(w[y],"#ffffff"),q=uo(A[K],[w[y]],V?"#ffffff":"#000000");L(`${V?"Lighter":"Darker"} ${$e[K].toLowerCase()}`,K,q,w[y],q??"")}return S}function ct(){let y=e.spec(),w=e.theme();if(u?.(),d){d.textContent="";let A=Gd(y).filter(C=>C.message.startsWith(`${w} theme`));if(!A.length)m=null,d.append(E("p",{class:"tune-ok"},"All text is easy to read on its background."));else{d.append(E("p",{class:"tune-warn-head"},"Some text may be hard to read. A fix is recommended, not required. You confirm your choice once at checkout."));let C=E("ul",{class:"tune-warn"}),S=Xn(y,w),$=y.tokens.themes[w],I=new Map;for(let R of A){let L=R.message.match(/: (\w+) on (\w+) is ([\d.]+):1/);if(L&&L[1]in $e){let k=L[1];I.set(k,[...I.get(k)??[],L[2]]),C.append(E("li",{},`${$e[k]} on ${$e[L[2]].toLowerCase()}: ${L[3]} to 1. Easy reading starts at 4.5 to 1.`))}else if(L=R.message.match(/element (\S+) text on its fill is ([\d.]+):1/)){let k=L[1],z=E("li",{},`Text you styled yourself, on its fill: ${L[2]} to 1. `);if(e.pick){let P=E("button",{type:"button",class:"tune-link"},"Show it");P.addEventListener("click",()=>e.pick?.(k)),z.append(P)}C.append(z)}else C.append(E("li",{},R.message.replace(/^\w+ theme: /,"")))}d.append(C),m&&!I.has(m)&&(m=null);for(let[R,L]of I){let k=E("button",{type:"button",class:"pv-btn tune-fix","aria-expanded":String(m===R)},`Fix ${$e[R].toLowerCase()}`);k.addEventListener("click",()=>{m=m===R?null:R,ct()}),d.append(k)}if(m){let R=m,L=E("div",{class:"tune-choices",role:"group","aria-label":`Ways to fix ${$e[R].toLowerCase()}`});L.append(E("p",{class:"tune-note"},"Pick one, or keep your colors as they are."));for(let z of _(R,S,$,I.get(R))){let P=E("button",{type:"button",class:"tune-choice"}),H=E("span",{class:"tune-sample","aria-hidden":"true"},"Aa");H.style.color=z.fg,H.style.background=z.bg,P.append(H,E("span",{},z.label)),P.addEventListener("click",()=>{m=null,e.change(F=>{F.tokens.themes[w][z.role]=z.color},!0)}),L.append(P)}let k=E("button",{type:"button",class:"pv-btn"},"Keep my colors");k.addEventListener("click",()=>{m=null,ct()}),L.append(k),d.append(L)}}}if(p){let A=Kd(y);p.textContent=A.length?"The smallest text would fall under 12px. Raise the text size or lower the step between sizes.":"",p.hidden=!A.length}}let dt;function kt(y,w){let C=e.spec().parts[w],S="navigation.none",$=E("div",{class:"tune-part"});if(w==="navigation"&&e.parts.some(L=>L.id===S)){let L=C.part===S,k=E("label",{class:"tune-check"});k.append(mn(L,z=>e.change(P=>{if(z){dt=P.parts.navigation;let H=P.parts.navigation.modifiers.phonebar;P.parts.navigation={part:S,modifiers:H===void 0?{}:{phonebar:H}}}else P.parts.navigation=dt??{part:"navigation.foundation",modifiers:{}}},!0)),document.createTextNode("No navigation bar (keeps a small line of account links)")),$.append(k)}let I=e.parts.filter(L=>L.section===w&&L.id!==S);C.part!==S&&D($,Nm[w],it(I.map(L=>({value:L.id,label:L.name})),C.part,L=>e.change(k=>{let z=e.parts.find(F=>F.id===L)?.modifiers??{},P=Object.fromEntries(Object.entries(k.parts[w].modifiers).filter(([F,K])=>z[F]?.values.includes(K))),H=k.parts[w].slots;if(k.parts[w]={part:L,modifiers:P},H){let F=e.lib.parts[L]?.slots??{},K=Object.fromEntries(Object.entries(H).filter(([V])=>V in F));Object.keys(K).length&&(k.parts[w].slots=K,Ji(k.parts,e.lib).length&&delete k.parts[w].slots)}},!0)));let R=e.parts.find(L=>L.id===C.part);for(let[L,k]of Object.entries(R?.modifiers??{})){let z=C.modifiers[L]??k.default;D($,k.label,it(k.values.map(P=>({value:String(P),label:Wm[String(P)]??Yn(P)})),String(z),P=>e.change(H=>{let F=k.values.find(K=>String(K)===P);H.parts[w].modifiers[L]=F}))).classList.add("tune-sub")}for(let[L,k]of Object.entries(R?.slots??{}))J($,w,L,k);y.append($)}let W=y=>typeof y=="string"?Le[y]??Yn(y):y.kind==="text"?`Your words: ${y.text.length>28?y.text.slice(0,28).trimEnd()+"\u2026":y.text}`:(y.kind==="fact"?`Fact: ${y.label} (field ${y.field})`:`Link: ${y.label}`)+(y.style?`, ${(y.kind==="fact"?Bi:Di)[y.style]}`:"");function J(y,w,A,C,S){let $=e.spec().parts[w],I=e.lib.parts[$.part]?.slots[A];if(!I)return;let R=Oo($,I,A),L={section:w,slot:A},k=E("div",{class:R.grid?"tune-slot tune-grid":"tune-slot"}),z=E("p",{class:"tune-note tune-slot-error",role:"alert"}),P=V=>{let q=e.dispatch(V);q.ok||(z.textContent=q.reason)},H=S!==void 0;H||k.append(E("p",{class:"tune-slot-title"},`${C.label}: ${R.grid?"pieces placed freely":"pieces in order"}`));let F=R.pieces,K=E("ol",{class:"tune-slot-list"});if(F.forEach((V,q)=>{if(H&&V.id!==S)return;let wt=E("li");wt.append(E("span",{class:"tune-slot-name"},W(V.entry)));let Dt=E("div",{class:"tune-piece-tools"}),rt={...L,id:V.id};R.grid||(Dt.append(Jn("arrow-up",`Move ${W(V.entry)} up`,q===0,()=>P({t:"drop",piece:rt,target:{kind:"insert",slot:L,index:q-1}}))),Dt.append(Jn("arrow-down",`Move ${W(V.entry)} down`,q===F.length-1,()=>P({t:"drop",piece:rt,target:{kind:"insert",slot:L,index:q+1}})))),Dt.append(Jn("trash",`Remove ${W(V.entry)}`,!1,()=>P({t:"remove",piece:rt}))),wt.append(Dt);let re=typeof V.entry=="string"?C.facts?.[V.entry]:void 0;re&&wt.append(Ut(rt,V.settings??{},re,P)),K.append(wt)}),k.append(K),!H&&(F.length||k.append(E("p",{class:"tune-note"},"This spot is empty.")),R.held?.length&&k.append(E("p",{class:"tune-note"},`Waiting to be placed: ${R.held.map(V=>W(V.entry)).join(", ")}.`)),$.slots?.[A])){let V=E("button",{type:"button",class:"tune-slot-reset"},"Back to the layout's own pieces");V.addEventListener("click",()=>P({t:"reset",slot:L})),k.append(V)}k.append(z),y.append(k)}function G(){let y=e.spec().tokens.themes[e.theme()];return y?[...Qd,...tp].flatMap(w=>y[w]?[{label:$e[w],hex:y[w]}]:[]):[]}function Ut(y,w,A,C){let S=fn("tune-slot-piece","Which facts show, and their words",!1),$=E("p",{class:"tune-note tune-slot-error",role:"alert"}),I=R=>{let L=structuredClone(w);R(L),L.hide&&!L.hide.length&&delete L.hide,L.labels&&!Object.keys(L.labels).length&&delete L.labels,C({t:"settings",piece:y,settings:L.hide||L.labels?L:null})};for(let R of A){let L=E("div",{class:"tune-slot-fact"}),k=mn(!w.hide?.includes(R.role),()=>{});k.setAttribute("aria-label",`Show ${R.label}`),k.addEventListener("change",()=>{let P=new Set(w.hide??[]);if(k.checked?P.delete(R.role):P.add(R.role),A.every(H=>P.has(H.role)))return k.checked=!0,void($.textContent="Keep at least one fact. To show none, remove the piece.");$.textContent="",I(H=>H.hide=A.map(F=>F.role).filter(F=>P.has(F)))});let z=E("input",{type:"text",maxlength:"40",placeholder:R.label,"aria-label":`Words for ${R.label}`});z.value=w.labels?.[R.role]??"",z.addEventListener("change",()=>{let P=z.value.trim();if(P&&!qe(P))return void($.textContent="Type 1 to 40 characters, with no < or >.");$.textContent="",I(H=>{let F={...H.labels??{}};P&&P!==R.label?F[R.role]=P:delete F[R.role],H.labels=F})}),L.append(k,z),S.append(L)}return S.append($,E("p",{class:"tune-note"},"Leave the words blank to keep the layout's own.")),S}function ne(y){let w=e.spec().tokens.toggle??{spot:"corner",look:"icon"},A=(C,S=!1)=>e.change($=>C($.tokens.toggle??={spot:"corner",look:"icon"}),S);if(D(y,"Toggle sits",it([{value:"corner",label:"Floating in the corner"},{value:"nav",label:"In the navigation"},{value:"header",label:"In the header"},{value:"footer",label:"At the bottom of the page"}],w.spot,C=>A(S=>S.spot=C))).classList.add("tune-sub"),D(y,"Toggle shows",it([{value:"icon",label:"Moon and sun"},{value:"words",label:"Words (Dark, Light)"},{value:"both",label:"Moon and sun with words"},{value:"custom",label:"My own emoji, word or image"}],w.look,C=>A(S=>S.look=C,!0))).classList.add("tune-sub"),w.look==="custom"){let C="An emoji, a word up to 12 letters, or an image address that starts with https://",S=E("p",{class:"tune-note"},C);for(let[$,I]of[["light","Shown in light theme"],["dark","Shown in dark theme"]]){let R=E("input",{type:"text",maxlength:"300",spellcheck:"false",placeholder:$==="light"?"\u{1F319}":"\u2600\uFE0F"});R.value=w.custom?.[$]??"",R.addEventListener("change",()=>{let L=R.value.trim();if(L&&!Oc(L)){S.textContent="That won't work. Use an emoji, a short word with no quotes or brackets, or an https:// image address.";return}S.textContent=C,A(k=>{k.custom??={},L?k.custom[$]=L:delete k.custom[$]})}),D(y,I,R).classList.add("tune-sub")}y.append(S)}y.append(E("p",{class:"tune-note"},"When the spot you pick isn't on screen (some headers hide on phones), the toggle floats in the corner instead."))}function Tt(y,w){if(c.matches)return;let A=g(y,"Layout","A layout change after purchase carries a small fee. Everything else here is free to change.");for(let C of w)kt(A,C)}function St(y,w,A){let C=e.spec().tokens.typography,S=g(y,"Fonts","Give these spots a font of their own. The skin's main fonts are under Whole skin.",A);for(let $ of w)D(S,xc[$],b(C.spotFonts?.[$],"Keep the skin's font",I=>e.change(R=>{let L=R.tokens.typography,k={...L.spotFonts??{}};I?k[$]=I:delete k[$],Object.keys(k).length?L.spotFonts=k:delete L.spotFonts})))}function zt(y,w){let A=e.spec().tokens.shape,C=g(y,"Corners","Each corner starts at the skin's roundness (Whole skin, Shape). A corner shows only where the box has a background or border.");for(let S of w){C.append(E("p",{class:"tune-sub-head"},Cc[S]));let $=A.corners?.[S]??{},I=E("button",{type:"button",class:"pv-btn tune-fix"},"Use the skin's corners");for(let R of zi){let L=D(C,Sc[R],Lt(0,Lc,1,$[R]??A.radiusPx,k=>`${k}px`,k=>e.change(z=>{let P=z.tokens.shape.corners??={};(P[S]??={})[R]=k})));L.classList.add("tune-corner"),$[R]===void 0&&L.classList.add("tune-unset"),L.querySelector(".tune-slider").addEventListener("input",()=>{L.classList.remove("tune-unset"),I.disabled=!1})}I.disabled=!A.corners?.[S],I.addEventListener("click",()=>e.change(R=>{let L=R.tokens.shape.corners;L&&(delete L[S],Object.keys(L).length||delete R.tokens.shape.corners)},!0)),C.append(I)}}function Yt(y,w,A){let C=e.spec(),S=g(y,w==="small"?"Small pictures":Ec[w],`Anything left on "The layout's own" keeps the layout's look. Size stays with the layout.`,A),$=C.tokens.avatars?.[w]??{},I=(k,z)=>e.change(P=>{let H=P.tokens.avatars??={},F=H[w]??={};z?F[k]=z:delete F[k],Object.keys(F).length||delete H[w],Object.keys(H).length||delete P.tokens.avatars},!0),R=k=>[{value:"",label:"The layout's own"},...Object.entries(k).map(([z,P])=>({value:z,label:P}))];D(S,"Shape",it(R($c),$.shape??"",k=>I("shape",k))),D(S,"Frame",it(R(Ac),$.frame??"",k=>I("frame",k))),D(S,"Frame color",it(R(Mc),$.frameColor??"",k=>I("frameColor",k))),D(S,"Keep in view",it(R(Tc),$.focus??"",k=>I("focus",k)));let L=E("button",{type:"button",class:"pv-btn tune-fix"},"Use the layout's own look here");L.disabled=!C.tokens.avatars?.[w],L.addEventListener("click",()=>e.change(k=>{k.tokens.avatars&&(delete k.tokens.avatars[w],Object.keys(k.tokens.avatars).length||delete k.tokens.avatars)},!0)),S.append(L)}function ve(y,w){let A=e.spec(),C=Nc[w];if(!C.parts.includes(A.parts[C.section].part))return;let S=g(y,Bc[w],w==="header"?"What fills the header's box. A header photo still sits on top.":"The big picture behind the framed portrait. The framed portrait stays as it is."),$=A.tokens.covers?.[w],I=A.tokens.themes[A.tokens.themes.light?"light":"dark"],R=w==="header"?Hc:[...Fc],L=(k,z=!1)=>e.change(P=>k(P.tokens.covers[w]),z);if(D(S,"Fill",it([{value:"",label:"The layout's own"},...R.map(k=>({value:k,label:Dc[k]}))],$?.fill??"",k=>e.change(z=>{let P=z.tokens.covers??={};if(!k)delete P[w];else{let H=P[w]??{fill:k};H.fill=k,k==="color"&&(H.color??=I.accent),k==="gradient"&&(H.gradient??={from:I.accent,to:I.background,angle:180,shape:"linear",stops:[{color:I.accent,at:0},{color:I.background,at:100}]}),P[w]=H}Object.keys(P).length||delete z.tokens.covers},!0))),!!$){if($.fill==="image"){let k=E("input",{type:"text",inputmode:"url",placeholder:"https://",spellcheck:"false"});k.value=$.image??"";let z="Upload it to your board's File Manager, then paste its address.",P=E("p",{class:"tune-note"},z);k.addEventListener("change",()=>{let H=k.value.trim();if(H&&!/^https:\/\/[^\s"'<>()]+$/.test(H))return void(P.textContent="That address won't work. It must start with https:// and have no spaces, quotes or brackets.");P.textContent=z,L(F=>{H?F.image=H:delete F.image},!0)}),D(S,"Picture address",k),S.append(P)}if($.fill==="field"&&S.append(E("p",{class:"tune-note"},"Each character pastes a picture address into a profile field. Pick that field under Whole skin, Custom profile fields. A blank field shows the blurred portrait.")),$.fill==="group"&&S.append(E("p",{class:"tune-note"},"Uses the colors under Whole skin, Member group colors. A group with no color there uses the text color.")),$.fill==="color"&&D(S,"Color",zo({label:"Cover color",value:$.color??I.accent,palette:G,onInput:k=>L(z=>z.color=k)})),$.fill==="gradient"&&$.gradient&&Qn(S,$.gradient,(k,z)=>L(P=>k(P.gradient),z),G),$.fill==="blur"||$.fill==="field"||$.fill==="image"){let k=$.blur??($.fill==="image"?0:24);D(S,"Blur",Lt(0,40,1,k,z=>z?`${z}px`:"Sharp",z=>L(P=>P.blur=z)))}}}let ie={header:"Under the header",headings:"Under headings",posts:"Between posts",marks:"Marks before headings"};function Wt(y,w,A,C="Ornaments"){let S=e.spec().tokens.ornament,$=g(y,C,"");if(S.family==="none"){$.append(E("p",{class:"tune-note"},"Pick an ornament style under Whole skin first."));return}let I=S.places??Gn(S),R=k=>e.change(z=>{let P=structuredClone(z.tokens.ornament.places??Gn(z.tokens.ornament));k(P),z.tokens.ornament.places=P}),L=(k,z,P)=>{let H=E("label",{class:"tune-check"});H.append(mn(z,P),document.createTextNode(k)),$.append(H)};for(let k of w)L(ie[k],I[k],z=>R(P=>P[k]=z));for(let k of A)L(`Corners on ${Um[k].toLowerCase()}`,I.corners.includes(k),z=>R(P=>{P.corners=z?[...new Set([...P.corners,k])]:P.corners.filter(H=>H!==k)}))}function mr(y){let w=e.spec(),A=e.theme(),C=g(y,"Board name","Your own words."),S=E("input",{type:"text",maxlength:"80"});S.value=w.board.name,S.addEventListener("input",()=>e.change(f=>f.board.name=S.value.trim()||"Your Board")),D(C,"Name",S);let $=E("input",{type:"text",maxlength:"160"});$.value=w.board.tagline,$.addEventListener("input",()=>e.change(f=>f.board.tagline=$.value.trim())),D(C,"Tagline",$);let I=g(y,"Themes","Both gives visitors a light and dark toggle. A visitor's own pick wins over the first theme."),R=w.tokens.themes,L=R.light&&R.dark?"both":R.light?"light":"dark";D(I,"This skin has",it([{value:"both",label:"Light and dark, with a toggle"},{value:"light",label:"Light only"},{value:"dark",label:"Dark only"}],L,f=>e.change(v=>{let B=v.tokens.themes;for(let j of["light","dark"]){let Y=j==="light"?"dark":"light",ot=f==="both"||f===j;ot&&!B[j]&&(B[j]=o[j]??Yd(B[Y],j)),!ot&&B[j]&&(o[j]=B[j],delete B[j])}B[B.defaultTheme]||(B.defaultTheme=B.light?"light":"dark")},!0))),L==="both"&&(D(I,"First theme",it([{value:"light",label:"Light"},{value:"dark",label:"Dark"}],R.defaultTheme,f=>e.change(v=>v.tokens.themes.defaultTheme=f))),ne(I)),I.append(E("p",{class:"tune-note"},"A new theme starts from your other theme's colors, flipped. Tune it under Colors."));let k=g(y,`Colors (${A} theme)`,"Switch the view to Light or Dark to edit that theme."),z=w.tokens.themes[A],P=E("div",{class:"tune-colors"});for(let f of[...Qd,...tp.filter(v=>z[v])]){let v=Vm[f],B=zo({label:$e[f],value:z[f],onInput:j=>e.change(Y=>Y.tokens.themes[A][f]=j),onOpen:()=>e.showColor?.(e.spec().tokens.themes[A][f],jm[f]??"fill"),palette:G,against:()=>{let j=v&&e.spec().tokens.themes[A]?.[v];return j?{label:$e[v].toLowerCase(),hex:j}:void 0}});D(P,$e[f],B)}k.append(P),d=E("div",{class:"tune-warnings","aria-live":"polite"}),k.append(d);let H={1:"Validating",2:"Guests",3:"Members",4:"Admin",5:"Banned"},F={};try{let f=JSON.parse(localStorage.getItem("musewith-brief")??"{}");for(let v of f.board?.groups??[])Number.isInteger(v.id)&&v.id>0&&v.id<1e3&&(F[String(v.id)]=typeof v.name=="string"?v.name.slice(0,40):"")}catch{}let K=g(y,`Member group colors (${A} theme)`,"Names of members in a group show in its color. Use the group numbers from your Admin CP.");for(let[f,v]of Object.entries(w.tokens.groupColors).sort((B,j)=>Number(B[0])-Number(j[0]))){let B=zo({label:`Group ${f}`,value:typeof v=="string"?v:v[A],onInput:lt=>e.change(pt=>{let Et=pt.tokens.groupColors[f],gt=typeof Et=="string"?{light:Et,dark:Et}:{...Et};gt[A]=lt,pt.tokens.groupColors[f]=gt}),onOpen:()=>{let lt=e.spec().tokens.groupColors[f];lt&&e.showColor?.(typeof lt=="string"?lt:lt[A],"text")},palette:G,against:()=>({label:"panels",hex:e.spec().tokens.themes[A].surface})}),j=F[f]||H[f],Y=D(K,j?`Group ${f} (${j})`:`Group ${f}`,B),ot=E("button",{type:"button",class:"pv-btn tune-small","aria-label":`Remove group ${f}`},"Remove");ot.addEventListener("click",()=>e.change(lt=>delete lt.tokens.groupColors[f],!0)),Y.classList.add("tune-gc"),Y.append(ot)}let V=E("div",{class:"tune-row tune-add"}),q=E("input",{type:"number",min:"1",max:"999",step:"1",placeholder:"Group number","aria-label":"Group number"}),wt=E("button",{type:"button",class:"pv-btn"},"Add a group");wt.addEventListener("click",()=>{let f=String(Math.trunc(Number(q.value)));if(!/^[1-9]\d{0,2}$/.test(f)||f in w.tokens.groupColors)return;let v=w.tokens.themes[A].link;e.change(B=>B.tokens.groupColors[f]=v,!0)}),V.append(q,wt),K.append(V);let Dt=Object.keys(F).filter(f=>!(f in w.tokens.groupColors));if(Dt.length){let f=E("div",{class:"tune-row tune-add"});f.append(E("span",{class:"tune-note"},"From your brief:"));for(let v of Dt){let B=E("button",{type:"button",class:"pv-btn"},F[v]?`Add ${F[v]} (${v})`:`Add group ${v}`);B.addEventListener("click",()=>e.change(j=>j.tokens.groupColors[v]=w.tokens.themes[A].link,!0)),f.append(B)}K.append(f)}let rt=g(y,"Background and panels",`What sits behind the page. The photo is shared by both themes. Gradients and panels are set for the ${A} theme.`),re=qn(w);if(D(rt,"Behind the page",it([{value:"photo",label:"A photo"},{value:"gradient",label:"A gradient"},{value:"plain",label:"Plain color"}],re,f=>e.change(v=>{let B=v.tokens.backdrop??={kind:"plain"};if(B.kind=f,f==="gradient"&&!B.gradient){let j=Y=>{let ot=v.tokens.themes[Y]??v.tokens.themes[Y==="light"?"dark":"light"];return{from:ot.background,to:ot.surfaceAlt,angle:180,shape:"linear"}};B.gradient={light:j("light"),dark:j("dark")}}},!0))),re==="photo"||re==="plain"&&w.tokens.backdrop?.kind!=="plain"){let f=E("input",{type:"text",inputmode:"url",placeholder:"https://",spellcheck:"false"});f.value=w.images.background?.startsWith("blob:")?"":w.images.background??"";let v="Upload it to your board's File Manager, then paste its address.",B=E("p",{class:"tune-note"},v);f.addEventListener("change",()=>{let lt=f.value.trim();if(lt&&!/^https:\/\/[^\s"'<>()]+$/.test(lt)){B.textContent="That address won't work. It must start with https:// and have no spaces, quotes or brackets.";return}B.textContent=v,e.change(pt=>{lt?pt.images.background=lt:delete pt.images.background,pt.tokens.backdrop&&(pt.tokens.backdrop.kind="photo")},!0)}),D(rt,"Background photo",f),rt.append(B);let j=E("input",{type:"file",accept:"image/png, image/jpeg, image/webp, image/gif",class:"tune-file"});j.addEventListener("change",()=>{let lt=j.files?.[0];lt&&e.change(pt=>{pt.images.background?.startsWith("blob:")&&URL.revokeObjectURL(pt.images.background),pt.images.background=URL.createObjectURL(lt),pt.tokens.backdrop&&(pt.tokens.backdrop.kind="photo")},!0)});let Y=E("label",{class:"pv-btn tune-file-btn"},"Try a picture from this device");Y.append(j);let ot=E("div",{class:"tune-row"});if(ot.append(Y),rt.append(ot),w.images.background?.startsWith("blob:")&&rt.append(E("p",{class:"tune-note"},"Showing a picture from this device, in this preview only. For your skin, upload it to your board's File Manager and paste its address above.")),w.images.background){let lt=w.tokens.backgroundDim[A];D(rt,"Photo brightness",Lt(.1,1.5,.05,lt.brightness,gt=>`${Math.round(gt*100)}%`,gt=>e.change(Mt=>Mt.tokens.backgroundDim[A].brightness=gt))),D(rt,"Photo color",Lt(0,2,.05,lt.saturation,gt=>gt===0?"Gray":`${Math.round(gt*100)}%`,gt=>e.change(Mt=>Mt.tokens.backgroundDim[A].saturation=gt)));let pt=w.tokens.backdrop?.overlay?.[A],Et=w.tokens.themes[A];if(D(rt,`Over the photo (${A} theme)`,it([{value:"none",label:"Nothing"},{value:"color",label:"A color"},{value:"gradient",label:"A gradient"}],pt?pt.gradient?"gradient":"color":"none",gt=>e.change(Mt=>{let he=Mt.tokens.backdrop??={kind:"photo"},ye=he.overlay??={};if(gt==="none")delete ye[A];else{let Vt=ye[A]??{color:Et.background,strength:.4};gt==="gradient"?Vt.gradient??={from:Et.background,to:Et.text,angle:180,shape:"linear",stops:[{color:Et.background,at:0},{color:Et.text,at:100}]}:delete Vt.gradient,ye[A]=Vt}Object.keys(ye).length||delete he.overlay},!0))),pt){let gt=(Mt,he=!1)=>e.change(ye=>Mt(ye.tokens.backdrop.overlay[A]),he);pt.gradient?Qn(rt,pt.gradient,(Mt,he)=>gt(ye=>Mt(ye.gradient),he),G):D(rt,"Overlay color",zo({label:"Overlay color",value:pt.color,palette:G,onInput:Mt=>gt(he=>he.color=Mt)})),D(rt,"How strongly it covers the photo",Lt(0,1,.05,pt.strength,Mt=>`${Math.round(Mt*100)}%`,Mt=>gt(he=>he.strength=Mt)))}}}re==="gradient"&&Qn(rt,w.tokens.backdrop.gradient[A],(f,v)=>e.change(B=>f(B.tokens.backdrop.gradient[A]),v),G);let wn=w.tokens.panelOpacity[A];D(rt,"Cards",Lt(0,1,.05,wn.card,f=>`${Math.round(f*100)}% solid`,f=>e.change(v=>v.tokens.panelOpacity[A].card=f))),D(rt,"Large panels",Lt(0,1,.05,wn.panel,f=>`${Math.round(f*100)}% solid`,f=>e.change(v=>v.tokens.panelOpacity[A].panel=f))),rt.append(E("p",{class:"tune-note"},"Below 100% the background shows through. Readability tips under Colors update as you go."));let Je=w.tokens.typography,Be=g(y,"Fonts and sizes","Each area can also give single spots a font of their own.");D(Be,"Headings",b(Je.headingFont,!1,f=>e.change(v=>v.tokens.typography.headingFont=f))),D(Be,"Body text",b(Je.bodyFont,!1,f=>e.change(v=>v.tokens.typography.bodyFont=f))),D(Be,"Labels and buttons",b(Je.labelFont,!0,f=>e.change(v=>{f?v.tokens.typography.labelFont=f:delete v.tokens.typography.labelFont}))),D(Be,"Text size",Lt(13,20,.5,Je.baseSizePx,f=>`${f}px`,f=>e.change(v=>v.tokens.typography.baseSizePx=f))),D(Be,"Step between sizes",Lt(1.1,1.4,.01,Je.scaleRatio,f=>f.toFixed(2),f=>e.change(v=>v.tokens.typography.scaleRatio=f))),p=E("p",{class:"tune-warn-head",role:"status"}),Be.append(p);let co=w.tokens.shape,se=g(y,"Shape and spacing","Each area can also shape the corners of its own boxes.");D(se,"Corner roundness",Lt(0,32,1,co.radiusPx,f=>`${f}px`,f=>e.change(v=>v.tokens.shape.radiusPx=f))),D(se,"Border width",Lt(0,4,.5,co.borderWidthPx,f=>`${f}px`,f=>e.change(v=>v.tokens.shape.borderWidthPx=f))),D(se,"Shadows",it(["none","soft","strong"].map(f=>({value:f,label:Yn(f)})),co.shadow,f=>e.change(v=>v.tokens.shape.shadow=f))),D(se,"Spacing",it([{value:"compact",label:"Compact"},{value:"cozy",label:"Cozy"},{value:"spacious",label:"Spacious"}],co.density,f=>e.change(v=>v.tokens.shape.density=f)));let Uo=w.tokens.ornament,po=g(y,"Ornaments","Each design is drawn from our own shape rules, never by AI. Each area picks where its ornaments show.");if(D(po,"Style",it(hs.map(f=>({value:f,label:f==="deco"?"Art Deco":Yn(f)})),Uo.family,f=>e.change(v=>{v.tokens.ornament.family=f,f!=="none"&&v.tokens.ornament.amount<=0&&!v.tokens.ornament.places&&(v.tokens.ornament.amount=.3)},!0))),Uo.family!=="none"){D(po,"Detail",Lt(0,1,.05,Uo.ornate??.5,B=>B<.34?"Plain":B<.67?"Medium":"Ornate",B=>e.change(j=>j.tokens.ornament.ornate=B)));let f=E("button",{type:"button",class:"pv-btn"},"Try another design");f.addEventListener("click",()=>e.change(B=>B.tokens.ornament.seed=(B.tokens.ornament.seed+1+Math.floor(Math.random()*997))%1e5));let v=E("div",{class:"tune-row"});v.append(f),po.append(v)}Wt(y,["headings","marks"],[],"Ornaments on every heading"),Pp(y),Ip(y)}function Pp(y){let w=Object.entries(e.fieldRoles?.()??{}).filter(([L])=>!L.startsWith("field_"));if(!w.length)return;let A=e.spec(),C=jd(),S=g(y,"Custom profile fields","Pick the field from your board that fills each spot. A spot set to Not on my board stays out of the skin. The preview shows sample answers, so it looks the same whatever number you pick."),$=(L,k)=>e.change(z=>{k?z.fields[L]=k:delete z.fields[L]},!0);if(C.length){let L=E("button",{type:"button",class:"pv-btn"},"Match my fields by name"),k=E("p",{class:"tune-note",role:"status"});L.addEventListener("click",()=>{let P=Vd(Object.fromEntries(w),C);e.change(H=>{for(let[F]of w)delete H.fields[F];Object.assign(H.fields,P)},!0),k.textContent=`Matched ${Object.keys(P).length} of ${w.length} spots. Check each one below.`});let z=E("div",{class:"tune-row"});z.append(L),S.append(z,k)}else{let L=E("p",{class:"tune-note"}),k=E("a",{href:"/skin-builder/brief/"},"your brief");L.append("List your board's fields in ",k," to pick them by name. Or type each field's number from your Admin CP."),S.append(L)}for(let[L,k]of w){let z=A.fields[L],P;if(C.length){let F=[{value:"",label:"Not on my board"},...C.map(K=>({value:String(K.id),label:K.name?`Field ${K.id}: ${K.name}`:`Field ${K.id}`}))];z&&!C.some(K=>K.id===z)&&F.push({value:String(z),label:`Field ${z}`}),P=it(F,z?String(z):"",K=>$(L,K?Number(K):null))}else{let F=E("input",{type:"number",min:"1",max:"999",step:"1",inputmode:"numeric",placeholder:"Not on my board"});F.value=z?String(z):"",F.addEventListener("change",()=>{let K=Math.trunc(Number(F.value));$(L,F.value.trim()&&K>=1&&K<=999?K:null)}),P=F}let H=D(S,or(k.label),P);k.label!==or(k.label)&&(H.title=k.label)}let I=E("button",{type:"button",class:"pv-btn"},"Download field sheet");I.addEventListener("click",()=>{let L=e.spec(),k=Wd(L.skinName,Ud(e.fieldRoles?.()??{},L.fields)),z=E("a",{href:URL.createObjectURL(new Blob([k],{type:"text/html"})),download:`${L.skinName.replace(/[^\w -]+/g,"").trim()||"skin"} field sheet.html`});document.body.append(z),z.click(),z.remove(),setTimeout(()=>URL.revokeObjectURL(z.href),1e3)});let R=E("div",{class:"tune-row"});R.append(I),S.append(R)}function Ip(y){let w=e.spec().tokens.buttons??{},A=g(y,"Buttons","Each button can show its words, an emoji, or both. Paste or type any emoji. Emoji-only buttons keep their words for screen readers."),C=(S,$,I=!1)=>e.change(R=>{let L=R.tokens.buttons??={},k=L[S]??{show:"words"};$(k),k.show==="words"&&!k.words&&!k.emoji?delete L[S]:L[S]=k,Object.keys(L).length||delete R.tokens.buttons},I);for(let[S,$]of[["large","Topic and forum buttons"],["small","Post buttons"]]){A.append(E("p",{class:"tune-subhead"},$));for(let I of Pi.filter(R=>Ao[R].size===S)){let R=w[I],L=Ao[I].label;D(A,L,it(Object.keys(is).map(z=>({value:z,label:is[z]})),R?.show??"words",z=>C(I,P=>P.show=z,!0)));let k=R?.show??"words";if(k!=="emoji"){let z=E("input",{type:"text",maxlength:String(zc),placeholder:L});z.value=R?.words??"",z.addEventListener("change",()=>{let P=z.value.trim().replace(/[<>]/g,"");z.value=P,C(I,H=>{P&&P!==L?H.words=P:delete H.words})}),D(A,"Words",z).classList.add("tune-sub")}if(k!=="words"){let z=E("p",{class:"tune-note"}),P=E("input",{type:"text",maxlength:"12",spellcheck:"false"});P.value=R?.emoji??"",P.addEventListener("change",()=>{let F=P.value.trim();if(F&&!Ii(F)){z.textContent="That won't work. Use one emoji or a few characters, with no spaces, quotes or brackets.";return}z.textContent=F?"":"Add an emoji. Until then the button shows its words.",C(I,K=>{F?K.emoji=F:delete K.emoji})}),R?.emoji||(z.textContent="Add an emoji. Until then the button shows its words.");let H=D(A,"Emoji",P);H.classList.add("tune-sub"),z.id=`${P.id}-note`,P.setAttribute("aria-describedby",z.id),H.after(z)}}}}function Fp(y){let w=e.spec().tokens.menuIcons,A=g(y,"Menu icons","Icons for every menu and header link. Icons only keeps the words for screen readers, and the new messages count sits on the envelope.");if(D(A,"Menu links show",it([{value:"",label:"Words only (the layout's own)"},...Object.entries(Rc).map(([S,$])=>({value:S,label:$}))],w?.show??"",S=>e.change($=>{S?$.tokens.menuIcons={...$.tokens.menuIcons??{tile:"none"},show:S}:delete $.tokens.menuIcons},!0))),!w)return;D(A,"Tile",it(Object.entries(_c).map(([S,$])=>({value:S,label:$})),w.tile,S=>e.change($=>$.tokens.menuIcons.tile=S)));let C=w.size??(w.show==="icons"?20:16);D(A,"Icon size",Lt(ns[0],ns[1],1,C,S=>`${S} px`,S=>e.change($=>$.tokens.menuIcons.size=S)))}function Bp(y){Tt(y,["header","navigation"]),St(y,["board","nav"]),Fp(y),zt(y,["header","navigation"]),ve(y,"header"),Wt(y,["header"],[])}function Dp(y){let w=e.spec().tokens.forumImages;Tt(y,["index","boardStats"]),St(y,["category","forum"],"forum titles on the Topic list too");let A=g(y,"Forum images","Admins paste an image into each forum's description.");D(A,"Style",it([{value:"auto",label:"The layout's own style"},{value:"none",label:"None"},{value:"thumbnail",label:"Thumbnail"},{value:"banner",label:"Banner"},{value:"tile",label:"Tile"}],w.style,S=>e.change($=>$.tokens.forumImages.style=S))),D(A,"Shape",it([{value:"auto",label:"Fit the style"},{value:"wide",label:"Wide"},{value:"landscape",label:"Landscape"},{value:"square",label:"Square"}],w.shape,S=>e.change($=>$.tokens.forumImages.shape=S))),!!e.parts.find(S=>S.id===e.spec().parts.index.part)?.slots?.row?.grid?A.append(E("p",{class:"tune-note"},"This forum layout places its image as a piece: drag the Forum image piece in the preview, or set its cells under Index.")):D(A,"Where it sits",it([{value:"auto",label:"The layout's own spot"},{value:"top",label:"Top"},{value:"left",label:"Left"},{value:"right",label:"Right"},{value:"alternate",label:"Left and right, taking turns"},{value:"center",label:"Center, under the description"},{value:"bottom",label:"Bottom"},{value:"behind",label:"Behind the words"}],w.place??"auto",S=>e.change($=>$.tokens.forumImages.place=S))),D(A,"Keep in view",it(["top","center","bottom"].map(S=>({value:S,label:Yn(S)})),w.focus,S=>e.change($=>$.tokens.forumImages.focus=S))),zt(y,["category","forum","stats"]),Yt(y,"small","Header and menu, Topic list, Posts"),Wt(y,[],["forums","stats"])}function Np(y){Tt(y,["topicList"]),St(y,["topic"]),zt(y,["topic"]),Wt(y,[],["topics"])}function Hp(y){Tt(y,["postRow"]),St(y,["postname","posttext"]),zt(y,["post","miniprofile"]),Yt(y,"post"),ve(y,"post"),Wt(y,["posts"],["posts"])}function Vp(y){Tt(y,["profile"]),St(y,["profilename"]),zt(y,["profile"]),Yt(y,"profile"),ve(y,"profile"),Wt(y,[],["profile"])}function jp(y){Tt(y,["memberList"]),St(y,["membername"]),zt(y,["member"]),Yt(y,"member"),Wt(y,[],["members"])}let fr={skin:mr,header:Bp,index:Dp,topics:Np,posts:Hp,profile:Vp,members:jp};function jo(){let y=t.scrollTop,w=window.scrollY;t.style.minHeight=`${t.offsetHeight}px`;let A=()=>{t.scrollTop=y,Math.abs(window.scrollY-w)>1&&window.scrollTo(window.scrollX,w)};requestAnimationFrame(()=>{A(),requestAnimationFrame(()=>{A(),t.style.minHeight=""})}),t.textContent="",d=null,p=null,u=null;let C=E("div",{class:"tune-head"});C.append(E("h2",{},"Fine-tune")),t.append(C),t.append(Wp());let S=e.picked?.();if(S&&S.address!==r){r=S.address;let $=(S.piece??S.address).split(/[.@/]/)[0],I=Jd[$];I&&I!==i&&(i=I,s.add(I))}if(S||(r=""),S&&M(t,S),c.matches&&t.append(E("p",{class:"tune-note tune-phone"},"On a phone you can change colors, fonts, sizes, pictures, words and other looks. Layouts, pieces and moving things need a tablet or computer. Your layout stays as it is.")),l.matches){let $=Ct("wa-tab-group",{class:"tune-tabs",active:i,"aria-label":"Areas of the skin"}),I=E("div");for(let[R,L]of Object.entries(Fo)){$.append(Ct("wa-tab",{slot:"nav",panel:R},L));let k=Ct("wa-tab-panel",{name:R});R===i&&(I=E("div",{class:"tune-area",id:"tune-area","data-area":R}),k.append(I)),$.append(k)}$.addEventListener("wa-tab-show",R=>{let L=R.detail?.name;!L||L===i||!(L in Fo)||(i=L,gr(L),setTimeout(()=>{jo(),t.querySelector(`wa-tab[panel="${L}"]`)?.focus()}))}),t.append($),fr[i](I),a.add(i)}else for(let[$,I]of Object.entries(Fo)){let R=fn("tune-area-fold",I,s.has($),z=>{z?(s.add($),gr($)):s.delete($)});R.setAttribute("appearance","outlined");let L=E("div",{class:"tune-area","data-area":$});R.append(L),t.append(R);let k=i;i=$,fr[$](L),a.add($),i=k}ct()}let bn=[],Ye="",Up={colour:"color",radius:"corner",rounded:"corner",round:"corner",typeface:"font",bold:"weight",padding:"room",margin:"room",avatar:"picture",portrait:"picture",photo:"picture",nav:"menu",navigation:"menu",divider:"ornament",toggle:"switch"};function Is(y){for(let w=y.previousElementSibling;w;w=w.previousElementSibling)if(w.classList.contains("tune-sub-head"))return`${w.textContent}: ${y.dataset.find}`.trim();return(y.dataset.find??"").trim()}function Fs(){let y={open:new Set(n),area:i,warnBox:d,floorBox:p},w=[];for(let A of Object.keys(Fo)){let C=E("div");i=A;try{fr[A](C)}catch{continue}for(let S of C.querySelectorAll("wa-details.tune-group")){let $=S.getAttribute("summary")??"";w.push({area:A,group:$,label:""});for(let I of S.querySelectorAll(".tune-row[data-find]")){let R=Is(I);R&&!w.some(L=>L.area===A&&L.group===$&&L.label===R)&&w.push({area:A,group:$,label:R})}}}n.clear();for(let A of y.open)n.add(A);i=y.area,d=y.warnBox,p=y.floorBox,bn=w}function Bs(y){let w=y.toLowerCase().split(/\s+/).filter(Boolean).map(C=>Up[C]??C);if(!w.length)return[];let A=bn.map(C=>{let S=`${C.label} ${C.group} ${Fo[C.area]}`.toLowerCase();if(!w.every(I=>S.includes(I)))return null;let $=(C.label||C.group).toLowerCase();return{f:C,score:w.every(I=>$.includes(I))?C.label?1:0:2}}).filter(C=>!!C);return A.sort((C,S)=>C.score-S.score),A.slice(0,12).map(C=>C.f)}function Ds(y){i=y.area,s.add(y.area),n.add(`${y.area}:${y.group}`),Ye="",gr(y.area),jo(),setTimeout(()=>{let w=[...t.querySelectorAll(`.tune-area[data-area="${y.area}"] wa-details.tune-group`)].find(C=>C.getAttribute("summary")===y.group);if(!w)return;w.open=!0;let A=y.label&&[...w.querySelectorAll(".tune-row[data-find]")].find(C=>Is(C)===y.label)||w;A.scrollIntoView({block:"center",behavior:document.body.classList.contains("pv-calm")?"auto":"smooth"}),A.classList.add("tune-found"),setTimeout(()=>A.classList.remove("tune-found"),2400),A.querySelector("input, select, wa-select, wa-slider, wa-switch, button")?.focus({preventScroll:!0})},80)}function Wp(){let y=E("div",{class:"tune-search",role:"search"}),w=E("input",{type:"search",placeholder:"Find a setting: font, corners, buttons\u2026","aria-label":"Find a setting",autocomplete:"off","aria-controls":"tune-search-results"});w.value=Ye;let A=E("div",{class:"tune-search-results",id:"tune-search-results",role:"group","aria-label":"Settings found"}),C=()=>{if(A.textContent="",!Ye.trim())return;let S=Bs(Ye);if(!S.length){A.append(E("p",{class:"tune-note"},"No setting by that name. Try another word, like color, font or corners."));return}for(let $ of S){let I=E("button",{type:"button",class:"tune-search-hit"});I.append(E("span",{class:"tune-search-name"},$.label||$.group),E("span",{class:"tune-search-where"},$.label?`${Fo[$.area]} \u203A ${$.group}`:Fo[$.area])),I.addEventListener("click",()=>Ds($)),I.addEventListener("keydown",R=>{let L=[...A.querySelectorAll(".tune-search-hit")],k=L.indexOf(I);if(R.key==="ArrowDown")(L[k+1]??L[0])?.focus();else if(R.key==="ArrowUp")(k===0?w:L[k-1])?.focus();else if(R.key==="Escape")w.focus();else return;R.preventDefault()}),A.append(I)}};return w.addEventListener("focus",()=>{bn=[],setTimeout(()=>{bn.length||Fs(),C()})}),w.addEventListener("input",()=>{Ye=w.value,bn.length||Fs(),C()}),w.addEventListener("keydown",S=>{if(S.key==="Enter"){let $=Bs(Ye)[0];$&&Ds($),S.preventDefault()}else S.key==="ArrowDown"?(A.querySelector(".tune-search-hit")?.focus(),S.preventDefault()):S.key==="Escape"&&Ye&&(Ye="",w.value="",C(),S.preventDefault())}),y.append(w,A),y}function gr(y){let w=Hm[y];w&&e.showPage?.(w)}return{refresh:ct,redraw:jo}}var Gm="<svg xmlns='http://www.w3.org/2000/svg' width='260' height='160'><text x='10' y='90' transform='rotate(-24 130 80)' font-family='sans-serif' font-size='18' fill='rgba(128,128,128,0.16)'>MuseWith preview</text></svg>",Km=`<style>
html::after{content:"";position:fixed;inset:0;z-index:2147483647;pointer-events:none;background-image:url("data:image/svg+xml,${encodeURIComponent(Gm)}");}
body{-webkit-user-select:none;user-select:none;}
</style>`,op=t=>'<script>(function(){["contextmenu","copy","cut","dragstart"].forEach(function(t){document.addEventListener(t,function(e){e.preventDefault()},true)});document.addEventListener("keydown",function(e){var k=e.key.toLowerCase();if((e.ctrlKey||e.metaKey)&&(k==="z"||k==="y")){e.preventDefault();parent.postMessage({mwKey:{key:e.key,ctrlKey:e.ctrlKey,metaKey:e.metaKey,shiftKey:e.shiftKey}},"*")}},true);'+Jm+Xm+`var m=${JSON.stringify(t)};if(m)addEventListener("load",function(){var e=document.documentElement;for(var i=0;i<m.path.length&&e;i++)e=e.children[m.path[i]];if(!e)return;if(e===document.documentElement)scrollTo(0,m.top);else e.scrollTop=m.top;});var t;document.addEventListener("scroll",function(ev){var el=ev.target===document?document.documentElement:ev.target;clearTimeout(t);t=setTimeout(function(){var p=[],e=el;while(e&&e!==document.documentElement){p.unshift([].indexOf.call(e.parentElement.children,e));e=e.parentElement;}parent.postMessage({mwScroll:{path:p,top:el===document.documentElement?scrollY:el.scrollTop}},"*")},100)},true);})();<\/script>`,Zm="@keyframes mwpvhl{0%,100%{outline-color:rgba(255,46,136,.95)}50%{outline-color:rgba(255,46,136,.25)}}.mw-pv-hl{outline:3px solid #ff2e88!important;outline-offset:2px!important;animation:mwpvhl .7s ease-in-out 4}",Xm=`addEventListener("message",function(e){var f=e.data&&e.data.mwFind;if(e.source!==parent||!f||typeof f.hex!=="string")return;var n=parseInt(f.hex.slice(1),16),want="rgb("+(n>>16&255)+", "+(n>>8&255)+", "+(n&255)+")",hits=[];document.querySelectorAll(".mw-pv-hl").forEach(function(x){x.classList.remove("mw-pv-hl")});var all=document.body.getElementsByTagName("*");for(var i=0;i<all.length&&hits.length<60;i++){var el=all[i],cs=getComputedStyle(el);if(cs.display==="none"||cs.visibility==="hidden")continue;var r=el.getBoundingClientRect();if(r.width<2||r.height<2)continue;var ok=false;if(f.kind==="text"){if(cs.color===want){for(var c=el.firstChild;c;c=c.nextSibling)if(c.nodeType===3&&c.textContent.trim()){ok=true;break}}}else if(f.kind==="line"){ok=["Top","Right","Bottom","Left"].some(function(s){return parseFloat(cs["border"+s+"Width"])>0&&cs["border"+s+"Color"]===want})}else ok=cs.backgroundColor===want&&!hits.some(function(h){return h.contains(el)});if(ok)hits.push(el);}if(!document.getElementById("mw-pv-hlcss")){var st=document.createElement("style");st.id="mw-pv-hlcss";st.textContent=${JSON.stringify(Zm)};document.head.appendChild(st);}hits.forEach(function(h){h.classList.add("mw-pv-hl")});if(hits[0])hits[0].scrollIntoView({block:"center",behavior:"smooth"});setTimeout(function(){hits.forEach(function(h){h.classList.remove("mw-pv-hl")})},3000);parent.postMessage({mwFound:hits.length},"*");});`,Ym="This link works on your real board. The preview shows five sample pages: Index, Forum, Topic, Profile and Member list.",Jm=`function note(y){var n=document.getElementById("mw-pv-note");if(!n){n=document.createElement("div");n.id="mw-pv-note";n.setAttribute("role","status");n.style.cssText="position:fixed;left:50%;transform:translateX(-50%);z-index:2147483647;max-width:min(92vw,420px);padding:12px 16px;border-radius:8px;background:#1f2a2e;color:#fff;font:15px/1.45 system-ui,sans-serif;box-shadow:0 6px 24px rgba(0,0,0,.3);pointer-events:none;transition:opacity .3s";document.body.appendChild(n);}n.style.top=Math.max(8,Math.min(innerHeight-130,(y||0)+18))+"px";n.textContent=${JSON.stringify(Ym)};n.style.opacity="1";clearTimeout(n.t);n.t=setTimeout(function(){n.style.opacity="0"},3500);}function page(h){var u;try{u=new URL(h,"https://board.example/")}catch(x){return null}var path=u.pathname;if(!(path.slice(-9)==="index.php"||path.slice(-1)==="/"))return null;var q=u.searchParams,act=q.get("act");if(q.get("showforum"))return"forum";if(q.get("showtopic"))return"topic";if(q.get("showuser"))return"profile";if(act==="Members")return"members";if(!act||act==="idx")return"index";return null;}document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("a[href]");if(!a)return;var h=(a.getAttribute("href")||"").trim(),t=h.toLowerCase();if(!t||t.charAt(0)==="#"||t.indexOf("javascript:")===0)return;e.preventDefault();var p=page(h);if(p)parent.postMessage({mwGo:p},"*");else note(e.clientY);},true);document.addEventListener("submit",function(e){e.preventDefault();var r=e.target.getBoundingClientRect();note(r.bottom);},true);`,Qm=".mw-pv-pick{outline:2px dashed #ff2e88!important;outline-offset:1px!important;cursor:pointer!important}.mw-pv-picked{outline:3px solid #ff2e88!important;outline-offset:2px!important}",tf=t=>`var cur=null;function alpha(c){if(c==="transparent")return 0;var i=c.indexOf("/");if(i>=0)return parseFloat(c.slice(i+1));if(c.indexOf("rgba(")===0)return parseFloat(c.slice(5,-1).split(",")[3]);return 1}function behind(x){var l=[];for(;x&&x.nodeType===1;x=x.parentElement){var c=getComputedStyle(x).backgroundColor,a=alpha(c);if(a>0)l.push(c);if(a>=1)return l}l.push("rgb(255, 255, 255)");return l}function at(t){while(t&&t.nodeType===1&&!t.hasAttribute("data-mw-el"))t=t.parentElement;return t&&t.nodeType===1?t:null}function show(a){document.querySelectorAll(".mw-pv-picked").forEach(function(x){x.classList.remove("mw-pv-picked")});if(a)document.querySelectorAll("[data-mw-el]").forEach(function(x){if(x.getAttribute("data-mw-el")===a)x.classList.add("mw-pv-picked")})}addEventListener("load",function(){show(${JSON.stringify(t)})});var tag=document.createElement("div");tag.id="mw-pv-tag";tag.setAttribute("aria-hidden","true");tag.style.cssText="position:fixed;z-index:2147483646;display:none;pointer-events:none;padding:2px 8px;border-radius:6px;background:#c2185b;color:#fff;font:600 12px/1.5 system-ui,sans-serif;white-space:nowrap;box-shadow:0 2px 6px rgba(0,0,0,.3)";addEventListener("load",function(){document.body.appendChild(tag)});var KN=${JSON.stringify(Le).replace(/</g,"\\u003c")};function what(el){var t=el.tagName.toLowerCase();return t==="a"?"Link":t==="img"?"Picture":/^h[1-6]$/.test(t)?"Heading":t==="button"?"Button":t==="input"||t==="select"||t==="textarea"?"Box to type in":t==="p"||t==="span"||t==="b"||t==="i"||t==="em"||t==="strong"?"Words":t==="ul"||t==="ol"?"List":t==="li"?"List item":"Box"}function nameIt(el){var p=el.closest("[data-mw-piece]"),k=p&&KN[p.getAttribute("data-mw-kind")];if(p===el&&k)return k;return what(el)+(k?" in "+k:"")}function tagAt(el,x,y){if(!el){tag.style.display="none";return}tag.textContent=nameIt(el);tag.style.display="block";var w=tag.offsetWidth;tag.style.left=Math.max(4,Math.min(innerWidth-w-4,x+14))+"px";tag.style.top=Math.max(4,y-28)+"px"}document.addEventListener("mousemove",function(e){if(document.documentElement.style.cursor==="copy"){tagAt(null);return}tagAt(at(e.target),e.clientX,e.clientY)},true);document.addEventListener("mouseover",function(e){var el=at(e.target);if(cur)cur.classList.remove("mw-pv-pick");cur=el;if(el)el.classList.add("mw-pv-pick")},true);document.addEventListener("mouseleave",function(){if(cur)cur.classList.remove("mw-pv-pick");cur=null;tagAt(null)});document.addEventListener("keydown",function(e){if(e.key==="Escape"&&document.querySelector(".mw-pv-picked")){show(null);parent.postMessage({mwUnpick:true},"*")}});addEventListener("click",function(e){var el=at(e.target);if(!el)return;e.preventDefault();e.stopImmediatePropagation();var chain=[];for(var x=el;x;x=at(x.parentElement)){var w=(x.textContent||"").trim().slice(0,60);chain.push({a:x.getAttribute("data-mw-el"),tag:x.tagName.toLowerCase(),text:w,fg:getComputedStyle(x).color,bg:behind(x)});if(chain.length>12)break}var cs=getComputedStyle(el),n=function(v){return parseFloat(v)||0};chain[0].theme=document.documentElement.getAttribute("data-theme");chain[0].now={size:n(cs.fontSize),weight:n(cs.fontWeight),spacing:n(cs.letterSpacing),lineHeight:cs.lineHeight==="normal"?1.3:n(cs.lineHeight)/(n(cs.fontSize)||16),padX:n(cs.paddingLeft),padY:n(cs.paddingTop),radius:n(cs.borderTopLeftRadius),opacity:n(cs.opacity),color:cs.color,background:cs.backgroundColor,width:Math.round(el.getBoundingClientRect().width),pic:el.tagName==="IMG"||el.querySelector("img")||cs.backgroundImage.indexOf("url(")>=0?1:0};var up=at(el.parentElement);if(up){var pa=up.getAttribute("data-mw-el");var kids=[];for(var c=up.firstElementChild;c;c=c.nextElementSibling){var ca=c.getAttribute("data-mw-el");if(ca&&ca.indexOf(pa+".")===0&&ca.slice(pa.length+1).indexOf(".")<0)kids.push(Number(ca.slice(pa.length+1)))}var me=chain[0].a.indexOf(pa+".")===0?Number(chain[0].a.slice(pa.length+1)):NaN;if(me===me){chain[0].kids=kids;chain[0].me=me}}var pc=el.closest("[data-mw-piece]");show(chain[0].a);parent.postMessage({mwPick:{chain:chain,piece:pc?pc.getAttribute("data-mw-piece"):null}},"*")},true);addEventListener("submit",function(e){e.preventDefault();e.stopImmediatePropagation()},true);addEventListener("message",function(e){if(e.source===parent&&e.data&&"mwSelect" in e.data)show(e.data.mwSelect)});`;function np(t,e,o="",n=null){let i=Km+(o==="pick"?`<style>${Qm}</style>`:""),r=o==="pick"?op(e).replace("<\/script>",`${tf(n)}<\/script>`):op(e);return t.replace("</head>",`${i}</head>`).replace(/<\/body>(?![\s\S]*<\/body>)/,`${r}</body>`)}var sr=2,de={nudges:"Small nudges on pieces were removed. Pieces now line up on a grid instead.",order:"Element order inside pieces was reset. Move whole pieces instead.",elementNudges:"Small nudges on elements were removed.",positions:"Moved boxes went back to their layout's own place.",dropped:"Some pieces no longer fit their spot and were taken out.",retired:"A retired option was turned into its piece."},Bo=class extends Error{},ee=t=>!!t&&typeof t=="object"&&!Array.isArray(t),ef=(t,e)=>JSON.stringify(t)===JSON.stringify(e),ip=t=>an.includes(t),sp=t=>cn.includes(t)?t:void 0;function ap(t,e){if(!ee(t))throw new Bo("This is not a saved skin.");let o=t.specVersion??1;if(o!==1&&o!==2)throw typeof o=="number"&&o>sr?new Bo(`This skin was saved by a newer MuseWith (version ${o}). Reload the page and try again.`):new Bo(`Unknown skin version: ${String(o)}`);let n=structuredClone(t),i=new Set;if(o===2)return lf(n,e,i),{spec:n,notes:[...i]};let r=ee(n.parts)?n.parts:{},s={},a=e.migrations.filter(d=>d.version<=sr);for(let d of Ft){let u=r[d];if(!ee(u))continue;let p=e.parts[u.part];for(let m of a)nf(u,m.slotRenames[u.part]??{},m.oldDefaults[u.part]??{},p,i);s[d]=rf(u,p,i)}for(let d of Ke(s,e).values()){let u=0;for(let p of d){let m=s[p.section]?.slots?.[p.slot];if(m)for(let g of[...m.pieces,...m.held??[]])Ht(g.entry)||(g.id=`c${++u}`)}}for(let d of a){for(let u of Ft){let p=s[u];if(p){for(let[m,g]of Object.entries(d.retired[p.part]??{}))if(m in p.modifiers){if(p.modifiers[m]===!1){let b=e.parts[p.part];for(let[O,T]of Object.entries(b?.slots??{})){let N=p.slots?.[O]??Ge(T);if(!N.pieces.some(_=>_.id===g)&&!N.held?.some(_=>_.id===g))continue;let M={...N,pieces:N.pieces.filter(_=>_.id!==g)};N.held&&(M.held=N.held.filter(_=>_.id!==g)),ks(p,O,T,M)}i.add(de.retired)}delete p.modifiers[m]}}}lp(n,d.addressRenames)}for(let d of Ke(s,e).values()){let u=new Map;for(let m of d)for(let g of m.def.default)u.set(g,(u.get(g)??0)+1);let p=new Map;for(let m of d){let g=s[m.section],b=M=>{if(!Ht(M.entry))return!0;let _=(p.get(M.id)??0)+1;return p.set(M.id,_),_<=Math.max(1,u.get(M.id)??0)?!0:(i.add(de.dropped),!1)},O=m.arrangement,T=O.pieces.filter(b),N=O.held?.filter(b);(T.length!==O.pieces.length||N?.length!==O.held?.length)&&ks(g,m.slot,m.def,{...O,pieces:T,...N?{held:N}:{}})}}for(let d of Ft)s[d]&&(r[d]=s[d]);let l=n.moves;if(ee(l))for(let d of Object.values(l))ee(d)&&Array.isArray(d.order)&&i.add(de.order),ee(d)&&Array.isArray(d.nudge)&&(d.nudge[0]||d.nudge[1])&&i.add(de.elementNudges);delete n.moves;let c=n.tokens;if(ee(c)&&"positions"in c){let d=c.positions;ee(d)&&Object.keys(d).length&&i.add(de.positions),delete c.positions}return n.specVersion=sr,n.libraryVersion=e.version,{spec:of(n),notes:[...i]}}function of(t){let{specVersion:e,libraryVersion:o,...n}=t;return{specVersion:e,libraryVersion:o,...n}}function nf(t,e,o,n,i){let r=new Map;for(let[s,a]of Object.entries(e))r.set(a,[...r.get(a)??[],s]);for(let[s,a]of r)if(a.filter(c=>t.slots?.[c]||t.layout?.[c]||t.grid?.[c]||t.pieces?.[c]).length){if(a.some(c=>t.slots?.[c])){let c=[...t.slots?.[s]??[]],d=u=>{if(Ht(u)&&c.includes(u))return i.add(de.dropped);c.push(u)};for(let u of a)for(let p of t.slots?.[u]??o[u]??[])d(p);if(!t.slots?.[s]){let u=new Set(a.flatMap(p=>o[p]??[]));(n?.slots[s]?.default??[]).forEach((p,m)=>{!u.has(p)&&!c.includes(p)&&c.splice(Math.min(m,c.length),0,p)})}(t.slots??={})[s]=c.slice(0,me)}for(let c of a)t.pieces?.[c]&&(t.pieces[s]={...t.pieces[c],...t.pieces[s]??{}}),t.layout?.[c]?.nudge&&Object.keys(t.layout[c].nudge).length&&i.add(de.nudges),delete t.slots?.[c],delete t.layout?.[c],delete t.grid?.[c],delete t.pieces?.[c]}}function rf(t,e,o){let n={part:t.part,modifiers:{...ee(t.modifiers)?t.modifiers:{}}},i=new Set([...Object.keys(t.slots??{}),...Object.keys(t.layout??{}),...Object.keys(t.grid??{}),...Object.keys(t.pieces??{})]);for(let r of i){let s=e?.slots[r];if(!s){(t.slots?.[r]?.length||t.grid?.[r]?.held?.length)&&o.add(de.dropped);continue}ks(n,r,s,sf(s,t.slots?.[r],t.layout?.[r],t.grid?.[r],t.pieces?.[r],o))}return n}function ks(t,e,o,n){if(ef(n,Ge(o))){delete t.slots?.[e],t.slots&&!Object.keys(t.slots).length&&delete t.slots;return}(t.slots??={})[e]=n}function sf(t,e,o,n,i,r){let s=[],a=new Set;(e??t.default).forEach((b,O)=>{let T=lo(b);if(!(t.kinds.includes(T)&&(Ht(b)?!ip(T)&&!a.has(T):ip(T))))return r.add(de.dropped);Ht(b)&&a.add(T),s.push({piece:rp({id:Ht(b)?T:"c0",entry:structuredClone(b)},i),index:O})}),o?.nudge&&Object.values(o.nudge).some(b=>Array.isArray(b)&&(b[0]||b[1]))&&r.add(de.nudges);let c=s.slice(0,me),d=(n?.held??[]).map(b=>b.entry).filter(b=>{let O=b!==void 0&&t.kinds.includes(lo(b))&&(!Ht(b)||!a.has(b));return O?Ht(b)&&a.add(b):r.add(de.dropped),O}).map(b=>rp({id:Ht(b)?b:"c0",entry:structuredClone(b)},i)).slice(0,Math.max(0,me-c.length)),u=t.grid??(n?Ro:void 0);if(u){let b={..._o(u)};return n&&(n.cols&&(b.cols=n.cols),n.rows&&(b.rows=n.rows),n.gapX!==void 0&&(b.gapX=n.gapX),n.gapY!==void 0&&(b.gapY=n.gapY),n.rowMin!==void 0&&(b.rowMin=n.rowMin)),{pieces:un(c.map(T=>T.piece),b.cols,u.place,(T,N)=>n?.cells?.[c[N].index]),grid:b,...d.length?{held:d}:{}}}d.length&&r.add(de.dropped);let p=af(c,o);if(p.every(b=>b.items.length===1&&!b.align))return{pieces:c.map(b=>b.piece)};let m=[],g=0;for(let b of p)for(let O=0;O<b.items.length;O+=12){let T=b.items.slice(O,O+12);g+=1;let N=T.length,M=Math.floor(12/N),_=1;T.forEach((ct,dt)=>{let kt=dt===N-1?13-_:M,W={c:_,w:kt,r:g,h:1},J=b.align==="between"?dt===0?"start":dt===N-1?"end":"center":sp(b.align);J&&(W.x=J),m.push({...ct,cell:W}),_+=kt})}return{pieces:m,grid:_o(Ro)}}function rp(t,e){let o=Ht(t.entry)?e?.[t.entry]:void 0;return o&&(o.hide?.length||o.labels&&Object.keys(o.labels).length)&&(t.settings=structuredClone(o)),t}function af(t,e){let o=[],n=0;return t.forEach(({piece:i,index:r},s)=>{let a=e?.row?.[r];for(s>0&&(a===void 0||a>n)&&(n+=1);o.length<=n;)o.push({items:[]});o[n].items.push(i)}),o.forEach((i,r)=>{let s=e?.align?.[String(r)];(s==="between"||sp(s))&&(i.align=s)}),o.filter(i=>i.items.length)}function lp(t,e){let o=t.tokens;if(!ee(o)||!ee(o.elements)||!Object.keys(e).length)return;let n=o.elements;o.elements=Object.fromEntries(Object.entries(n).map(([i,r])=>[e[i]??i,r]))}function lf(t,e,o){let n=typeof t.libraryVersion=="number"?t.libraryVersion:sr,i=e.migrations.filter(s=>s.version>n);if(!i.length)return;let r=ee(t.parts)?t.parts:{};for(let s of i){for(let a of Object.values(r))if(ee(a)){for(let[l,c]of Object.entries(s.slotRenames[a.part]??{})){let d=a.slots?.[l];if(d)if(delete a.slots[l],a.slots[c]){let u=a.slots[c],p=new Set(hn([{arrangement:u}]).map(g=>g.id)),m=[...d.pieces,...d.held??[]].filter(g=>!p.has(g.id)).map(({cell:g,...b})=>b);m.length<d.pieces.length+(d.held?.length??0)&&o.add(de.dropped),u.grid?u.held=[...u.held??[],...m].slice(0,me):u.pieces=[...u.pieces,...m].slice(0,me)}else a.slots[c]=d}for(let[l,c]of Object.entries(s.retired[a.part]??{}))if(!(!ee(a.modifiers)||!(l in a.modifiers))){if(a.modifiers[l]===!1)for(let d of Object.values(a.slots??{}))d.pieces=d.pieces.filter(u=>u.id!==c),d.held&&(d.held=d.held.filter(u=>u.id!==c));delete a.modifiers[l]}}lp(t,s.addressRenames)}t.libraryVersion=e.version}var ar=class extends Error{},bt=t=>{throw new ar(t)};function No(t){let e=t.entry;return typeof e=="string"?Le[e]??e:e.kind==="link"?`Link "${e.label}"`:e.kind==="fact"?`Fact "${e.label}"`:"Your words"}function pp(t,e,o){let n=structuredClone(t),i=[],r=new Set;try{df(n,e,o,i,r)}catch(a){if(a instanceof ar)return{ok:!1,reason:a.message};throw a}let s=Ji(n.parts,o,r);return s.length?{ok:!1,reason:s[0]}:{ok:!0,spec:n,notes:i}}function pe(t,e,o,n){let i=t.parts[e.section],r=i&&o.parts[i.part]?.slots[e.slot];if(!i||!r)return bt(`There is no spot "${e.slot}" here`);let s=fs(e.section,r.template);return n.add(s),{ref:e,pick:i,def:r,a:structuredClone(Oo(i,r,e.slot)),component:s}}function ue(t){let e=t.a;e.held&&!e.held.length&&delete e.held,e.grid&&e.pieces.sort((o,n)=>Yi(o.cell,n.cell)),JSON.stringify(e)===JSON.stringify(Ge(t.def))?(delete t.pick.slots?.[t.ref.slot],t.pick.slots&&!Object.keys(t.pick.slots).length&&delete t.pick.slots):(t.pick.slots??={})[t.ref.slot]=e}var cp=(t,e)=>t.section===e.section&&t.slot===e.slot;function Do(t,e){let o=t.a.pieces.findIndex(n=>n.id===e);return o>=0?{list:"pieces",i:o,piece:t.a.pieces[o]}:(o=t.a.held?.findIndex(n=>n.id===e)??-1,o>=0?{list:"held",i:o,piece:t.a.held[o]}:bt("That piece is not in this spot"))}function Cs(t,e){let o=Do(t,e);(o.list==="pieces"?t.a.pieces:t.a.held).splice(o.i,1);let{cell:n,...i}=o.piece;return i}function Ss(t,e,o,n){if((t.a.pieces.some(s=>s.id===e.id)||t.a.held?.some(s=>s.id===e.id))&&bt(`${No(e)} is already in this spot`),t.def.kinds.includes(lo(e.entry))||bt(`This spot does not take ${No(e)}`),o.kind==="insert"){t.a.grid&&bt("This spot places pieces freely. Drop it on the cells.");let s=Math.max(0,Math.min(t.a.pieces.length,Math.round(o.index)));t.a.pieces.splice(s,0,e);return}t.a.grid||bt("This spot keeps its pieces in order. Turn on Place freely first.");let i=Xi(o.cell,t.a.grid.cols),r=o.cell;if(!i||i.c!==r.c||i.w!==r.w||i.r!==r.r||i.h!==r.h||i.r+i.h-1>Ee)return bt("That place is outside the grid");cf(t,i,n),t.a.pieces.push({...e,cell:i})}function cf(t,e,o){let n=t.a.pieces.filter(i=>i.cell&&pn(i.cell,e));if(n.length){t.a.pieces=t.a.pieces.filter(i=>!n.includes(i)),t.a.held=[...t.a.held??[],...n.map(({cell:i,...r})=>r)];for(let i of n)o.push(`${No(i)} went to Waiting`)}}function dp(t,e,o,n,i){let r=Math.floor(e/t),s=1;return Array.from({length:t},(a,l)=>{let c=l===t-1?e-s+1:r,d={c:s,w:c,r:o,h:1};return n&&(d.x=n),i&&(d.y=i),s+=c,d})}function df(t,e,o,n,i){switch(e.t){case"drop":{let r=pe(t,e.piece,o,i),s=cp(e.piece,e.target.slot),a=s?r:pe(t,e.target.slot,o,i);a.component!==r.component&&bt("Pieces stay in their own part of the skin");let l=Cs(r,e.piece.id);Ss(a,l,e.target,n),ue(r),s||ue(a);return}case"add":{let r=pe(t,e.target.slot,o,i),s=structuredClone(e.entry);Ht(s)||(s.kind==="link"?qe(s.label)&&Ni(s.href):s.kind==="fact"?qe(s.label)&&Number.isInteger(s.field)&&s.field>0:Hi(s.text))||bt("That piece needs its words checked");let a=Ke(t.parts,o).get(r.component)??[],l=Ht(s)?s:vd(hn(a));Ss(r,{id:l,entry:s},e.target,n),ue(r);return}case"resize":{let r=pe(t,e.piece,o,i);if(!r.a.grid)return bt("Only pieces placed freely change size");let s=Do(r,e.piece.id);s.list!=="pieces"&&bt("Place it first");let a=s.piece.cell,l={c:a.c,r:a.r,w:Math.round(e.w),h:Math.round(e.h)};(l.w<1||l.h<1||l.c+l.w-1>r.a.grid.cols||l.r+l.h-1>Ee)&&bt("It does not fit there"),r.a.pieces.some(c=>c.id!==s.piece.id&&pn(c.cell,l))&&bt("Not enough free room"),s.piece.cell=l,ue(r);return}case"align":{let r=pe(t,e.piece,o,i);if(!r.a.grid)return bt("Only pieces placed freely line up in their cells");let s=Do(r,e.piece.id);s.list!=="pieces"&&bt("Place it first");let a={...s.piece.cell};for(let l of["x","y"]){if(!(l in e))continue;let c=e[l];c===void 0?delete a[l]:cn.includes(c)?a[l]=c:bt("Unknown line-up")}s.piece.cell=a,ue(r);return}case"remove":{let r=pe(t,e.piece,o,i),s=Do(r,e.piece.id),a=Cs(r,e.piece.id);r.a.grid&&s.list==="pieces"&&(r.a.held=[...r.a.held??[],a],n.push(`${No(a)} went to Waiting`)),ue(r);return}case"unhold":{let r=pe(t,e.piece,o,i);Do(r,e.piece.id).list!=="held"&&bt("That piece is not waiting");let s=Cs(r,e.piece.id);Ss(r,s,{kind:"cell",slot:e.piece,cell:e.cell},n),ue(r);return}case"freeOn":{let r=pe(t,e.slot,o,i);if(r.a.grid)return bt("This spot already places pieces freely");let s=r.a.pieces;if(r.def.grid)r.a={pieces:un(s,r.def.grid.cols,r.def.grid.place,()=>{}),grid:_o(r.def.grid)};else{let a=_o(Ro),l=[];if(r.def.axis==="column")s.forEach((c,d)=>l.push({...c,cell:{c:1,w:a.cols,r:d+1,h:1}}));else for(let c=0,d=1;c<s.length;c+=a.cols,d++){let u=s.slice(c,c+a.cols);dp(u.length,a.cols,d,"start","center").forEach((p,m)=>l.push({...u[m],cell:p}))}r.a={pieces:l,grid:a}}ue(r);return}case"freeOff":{let r=pe(t,e.slot,o,i);if(!r.a.grid)return bt("This spot already keeps its pieces in order");let s=r.a.pieces.map(({cell:a,...l})=>l);for(let a of r.a.held??[])Ht(a.entry)?n.push(`${No(a)} went back to Add pieces`):s.push(a);r.a={pieces:s},ue(r);return}case"split":{let r=pe(t,e.piece,o,i),s=Do(r,e.piece.id);s.list!=="pieces"&&bt("Place it first");let a=lo(s.piece.entry),l=Fi[a];if(!l)return bt(`${No(s.piece)} does not split`);let c=Ke(t.parts,o).get(r.component)??[],d=new Set(hn(c).map(p=>p.id)),u=l.filter(p=>r.def.kinds.includes(p)&&!d.has(p));if(u.length||bt("Nothing to split into here"),r.a.grid){let p=s.piece.cell;p.w<u.length&&bt(`Make it at least ${u.length} columns wide first`);let m=dp(u.length,p.w,p.r,"start").map(g=>({...g,c:g.c+p.c-1,h:p.h}));r.a.pieces.splice(s.i,1,...u.map((g,b)=>({id:g,entry:g,cell:m[b]})))}else r.a.pieces.splice(s.i,1,...u.map(p=>({id:p,entry:p})));ue(r);return}case"settings":{let r=pe(t,e.piece,o,i),s=Do(r,e.piece.id);Ht(s.piece.entry)||bt("Edit this piece's words instead");let a=e.settings;if(!a||!a.hide?.length&&!(a.labels&&Object.keys(a.labels).length))delete s.piece.settings;else{a.hide&&!a.hide.every(c=>/^\w+$/.test(c))&&bt("Unknown fact"),a.labels&&!Object.entries(a.labels).every(([c,d])=>/^\w+$/.test(c)&&qe(d))&&bt("A label needs 1 to 40 characters, with no < or >");let l={};a.hide?.length&&(l.hide=[...a.hide]),a.labels&&Object.keys(a.labels).length&&(l.labels={...a.labels}),s.piece.settings=l}ue(r);return}case"box":{let r=pe(t,e.slot,o,i);if(!r.a.grid)return bt("Turn on Place freely first");let s={...r.a.grid},a=e.box,l=(c,d,u)=>c===void 0||Number.isInteger(c)&&c>=d&&c<=u;if((!l(a.cols,1,Vi)||!l(a.rows,1,Ee)||!l(a.gapX,0,ln)||!l(a.gapY,0,ln)||!l(a.rowMin,0,ji))&&bt("That setting is out of range"),a.rows!==void 0&&(s.rows=a.rows),"rows"in a&&a.rows===void 0&&delete s.rows,a.gapX!==void 0&&(s.gapX=a.gapX),a.gapY!==void 0&&(s.gapY=a.gapY),a.rowMin!==void 0&&(s.rowMin=a.rowMin),a.cols!==void 0&&a.cols!==s.cols){let c=s.cols,d=a.cols,u=p=>{let m=Math.min(d,Math.floor((p.c-1)*d/c)+1),g=Math.max(1,Math.min(d-m+1,Math.round(p.w*d/c)));return{...p,c:m,w:g}};s.cols=d,r.a.pieces=un(r.a.pieces,d,{},p=>u(p.cell))}r.a.grid=s,ue(r);return}case"reset":{let r=pe(t,e.slot,o,i),s=(Ke(t.parts,o).get(r.component)??[]).filter(p=>!cp(p,e.slot)),a=new Map;for(let p of Ke(t.parts,o).get(r.component)??[])for(let m of p.def.default)a.set(m,(a.get(m)??0)+1);let l=new Map;for(let p of hn(s))Ht(p.entry)&&l.set(p.id,(l.get(p.id)??0)+1);let c=Ge(r.def),d=p=>(l.get(p.id)??0)<Math.max(1,a.get(p.id)??0),u=c.pieces.filter(p=>!d(p));for(let p of u)n.push(`${No(p)} stays where you put it`);r.a={...c,pieces:c.pieces.filter(d)},ue(r);return}}}var lr=class{past=[];future=[];lastKey=null;lastAt=0;record(e,o,n=Date.now()){o!==void 0&&o===this.lastKey&&n-this.lastAt<700&&this.past.length>0||(this.past.push(JSON.stringify(e)),this.past.length>60&&this.past.shift()),this.future=[],this.lastKey=o??null,this.lastAt=n}undo(e){let o=this.past.pop();return o===void 0?null:(this.future.push(JSON.stringify(e)),this.lastKey=null,JSON.parse(o))}redo(e){let o=this.future.pop();return o===void 0?null:(this.past.push(JSON.stringify(e)),this.lastKey=null,JSON.parse(o))}canUndo(){return this.past.length>0}canRedo(){return this.future.length>0}clear(){this.past=[],this.future=[],this.lastKey=null}};var cr=class{constructor(e,o,n=()=>{}){this.lib=e;this.onChange=n;this.current=structuredClone(o)}lib;onChange;current;history=new lr;spec(){return this.current}dispatch(e){let o=pp(this.current,e,this.lib);return o.ok&&(this.history.record(this.current),this.current=o.spec,this.onChange(this.current,"edit")),o}look(e,o){let n=JSON.stringify(this.current);o(this.current),JSON.stringify(this.current)!==n&&(this.history.record(JSON.parse(n),e),this.onChange(this.current,"look"))}load(e,o=!1){o?this.history.clear():this.history.record(this.current),this.current=structuredClone(e),this.onChange(this.current,"load")}undo(){let e=this.history.undo(this.current);e&&(this.current=e,this.onChange(this.current,"undo"))}redo(){let e=this.history.redo(this.current);e&&(this.current=e,this.onChange(this.current,"redo"))}canUndo(){return this.history.canUndo()}canRedo(){return this.history.canRedo()}};async function ti(t,e={}){let o=await fetch(t,{credentials:"same-origin",...e,headers:{"content-type":"application/json",...e.headers??{}}}),n=await o.json().catch(()=>({}));if(!o.ok)throw new Error(n.error||"Something went wrong. Please try again.");return n}async function up(){try{return!!(await ti("/api/me")).user}catch{return!1}}var hp=()=>ti("/api/skins"),mp=t=>ti(`/api/skins/${encodeURIComponent(t)}`),fp=(t,e,o)=>ti("/api/skins",{method:"POST",body:JSON.stringify({...o?{id:o}:{},name:t,spec:bp(e)})}),gp=t=>ti(`/api/skins/${encodeURIComponent(t)}`,{method:"DELETE"});function Ls(t){return!!t.images.background?.startsWith("blob:")}function bp(t){if(!Ls(t))return t;let e=structuredClone(t);return delete e.images.background,e}var Es="musewith-preview-draft";function wp(){try{let t=JSON.parse(localStorage.getItem(Es)??"null");return t&&typeof t.base=="string"&&t.spec&&typeof t.spec=="object"?t:null}catch{return null}}function vp(t){try{localStorage.setItem(Es,JSON.stringify({...t,spec:bp(t.spec)}))}catch{}}function dr(){try{localStorage.removeItem(Es)}catch{}}var Mp=matchMedia(xs),pf="/skin-builder/preview/pack/",$s=new Map;function Ho(t){return $s.has(t)||$s.set(t,fetch(pf+t).then(e=>{if(!e.ok)throw new Error(`Could not load ${t}`);return e.json()})),$s.get(t)}var U={spec:"",page:"index",theme:"light",viewer:"member",width:matchMedia("(max-width: 699px)").matches?"phone":"desktop",zoom:!1,scroll:null,picked:null},Ms=new Map,ei,gn=[];function uf(t){let e={"m-2":"m-4","g-2":"g-4","acp-0":"acp-1","mcp-0":"mcp-1","group-2":"group-4"};return t=t.replace(/(<span\b[^>]*\bclass="[\w-]*username\b[^"]*"[^>]*>)\s*(<\/span>)/g,"$1Member Name$2"),t.replace(/\bclass=(["'])([^"']*)\1/g,(o,n,i)=>`class=${n}${i.split(/(\s+)/).map(r=>e[r]??r).join("")}${n}`)}var X=t=>document.getElementById(t);function Fe(){let t=Ms.get(U.spec);if(!t){let e=(gn.find(o=>o.id===U.spec)??gn[0]).spec;Ms.set(U.spec,t=new cr(ei,e,hf))}return t}var Vo=()=>Fe().spec();function hf(t,e){e!=="load"&&Rs(),Ps(),e!=="look"&&(e!=="edit"&&(U.picked=null),hr?.(),Ze())}function Ts(t,e=[]){try{let o=ap(t,ei),n=[...new Set([...e,...o.notes])];return n.length&&oe(n.join(" ")),o.spec}catch(o){return oe(o instanceof Bo?o.message:"This skin couldn't be opened."),null}}addEventListener("message",t=>{let e=X("pv-frame");if(t.source!==e.contentWindow)return;typeof t.data?.mwScroll?.top=="number"&&(U.scroll=t.data.mwScroll),t.data?.mwUnpick&&U.picked&&(U.picked=null,hr?.());let o=t.data?.mwPick;if(Array.isArray(o?.chain)&&o.chain.length&&typeof o.chain[0].a=="string"&&(U.picked=yf(o.chain,typeof o.piece=="string"&&/^\w+\/[\w-]+\/[\w-]+$/.test(o.piece)?o.piece:void 0),Tp?.()),typeof t.data?.mwFound=="number"&&Xe){let i=t.data.mwFound===0?Xe.pages.shift():void 0;i?(U.page=i,U.scroll=null,Ze()):Xe=null}let n=t.data?.mwGo;(n==="index"||n==="forum"||n==="topic"||n==="profile"||n==="members")&&(U.page=n,U.scroll=null,Ze())});var ut={id:"",spec:null,list:[],max:25,member:!1},oe=t=>X("pv-save-status").textContent=t;function Ps(){let t=Ms.get(U.spec);X("pv-undo").disabled=!t?.canUndo(),X("pv-redo").disabled=!t?.canRedo()}var yp;function Rs(){clearTimeout(yp),yp=setTimeout(()=>vp({base:U.spec,...ut.id?{savedId:ut.id}:{},name:X("pv-name").value,spec:Vo()}),400)}var As=()=>{};function ur(){if(X("pv-back").textContent=ut.id?"Back to saved":"Start over",X("pv-login").hidden=ut.member,X("pv-save-tools").hidden=!ut.member,!ut.member)return;X("pv-save").textContent=ut.id?"Save changes":"Save",X("pv-save-new").hidden=!ut.id,X("pv-delete").hidden=!ut.id;let t=X("pv-saved");t.replaceChildren(Object.assign(document.createElement("option"),{value:"",textContent:ut.list.length?`Your saved skins (${ut.list.length} of ${ut.max})`:"No saved skins yet"}),...ut.list.map(e=>Object.assign(document.createElement("option"),{value:e.id,textContent:e.name}))),t.value=ut.id,t.disabled=!ut.list.length}async function _s(){let t=await hp();ut.list=t.skins,ut.max=t.max}async function xp(t,e){oe("Opening\u2026");try{let o=await mp(t);oe(`Opened ${o.name}.`);let n=Ts(o.spec,o.notes);if(!n)return;ut.id=o.id,ut.spec=structuredClone(n),X("pv-name").value=o.name,history.replaceState(null,"",`?skin=${encodeURIComponent(o.id)}`),dr(),Fe().load(n,!0)}catch(o){oe(o.message)}ur(),e(),Ze()}async function kp(t){let e=X("pv-name"),o=e.value.trim()||Vo().board.name;e.value=o;let n=Vo();oe("Saving\u2026");try{let i=await fp(o,n,t?void 0:ut.id||void 0);ut.id=i.id,ut.spec=structuredClone(n),history.replaceState(null,"",`?skin=${encodeURIComponent(i.id)}`),await _s(),dr(),oe(`Saved ${i.name}.${Ls(n)?" The picture from this device stays here only. Paste its address from your board's File Manager to keep it.":""}`)}catch(i){oe(i.message)}ur()}var Xe=null;function Cp(){Xe&&X("pv-frame").contentWindow?.postMessage({mwFind:{hex:Xe.hex,kind:Xe.kind}},"*")}var Tp,Rp=new Map,mf=()=>X("pv-frame").contentWindow;function _p(t){let[e,o,n]=t.split("/");return!e||!o||!n||!Ft.includes(e)?null:{section:e,slot:o,id:n}}function ff(t){let e=_p(t);if(!e)return[];let o=Vo().parts[e.section],n=ei.parts[o.part]?.slots[e.slot];if(!n)return[];let i=Oo(o,n,e.slot).pieces.find(r=>r.id===e.id);return!i||typeof i.entry!="string"?[]:(Fi[i.entry]??[]).filter(r=>n.kinds.includes(r))}var gf={mini_profile:"Mini profile",post_row:"Post",profile:"Profile",forum_row:"Forum row",cat_head:"Category",topic_row:"Topic row",topic_list_head:"Topic list",board_stats:"Board stats",memberlist_row:"Member list entry",memberlist_head:"Member list",subf_head:"Subforums",redirect_row:"Link forum",crumbs:"Breadcrumb"},bf={a:"link",img:"picture",p:"words",ul:"list",ol:"list",li:"line in a list",button:"button",input:"box to type in",form:"form",nav:"menu",span:"words",strong:"bold words",b:"bold words",em:"words",i:"words",time:"date",table:"table",tr:"table row",td:"table cell",th:"table cell",label:"label",svg:"drawing",details:"drop-down",summary:"drop-down title",select:"menu",h1:"heading",h2:"heading",h3:"heading",h4:"heading",h5:"heading",h6:"heading"};function Op(t){let e=t.split("@")[0];if(e==="zones/wrapper")return"Page zone";if(e.includes("/")){let[n,i]=e.split("/");return i==="wrapper"?wf[n.split(".")[0]]??"Page":gf[i]??"Page"}let o=Rp.get(e);return o?Le[o]??"Piece":"Piece"}var wf={header:"Header",navigation:"Menu"};function Sp(t){let e=(t.text??"").replace(/\s+/g," ").trim(),o=e.length>28?`${e.slice(0,26)}\u2026`:e;return`${Op(t.a)}: ${bf[t.tag]??"box"}${o?` "${o}"`:""}`}function zp(t){let e=i=>"#"+i.map(r=>Math.max(0,Math.min(255,Math.round(r))).toString(16).padStart(2,"0")).join(""),o=/^color\(srgb ([\d.e-]+) ([\d.e-]+) ([\d.e-]+)(?: \/ ([\d.]+))?\)/.exec(t??"");if(o)return{hex:e([o[1],o[2],o[3]].map(i=>Number(i)*255)),alpha:o[4]===void 0?1:Number(o[4])};let n=/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?/.exec(t??"");return n?{hex:e([n[1],n[2],n[3]].map(Number)),alpha:n[4]===void 0?1:Number(n[4])}:null}var Os=t=>{let e=zp(t);return e&&e.alpha>0?e.hex:""};function vf(t){if(!Array.isArray(t))return"";let e=t.map(n=>zp(String(n))).filter(n=>!!n&&n.alpha>0);if(!e.length)return"";let o=e[e.length-1].hex;for(let n=e.length-2;n>=0;n--)o=Qe(o,e[n].hex,Math.min(1,e[n].alpha));return o}function Lp(t,e){let o=Os(String(t.fg??"")),n=vf(t.bg);return o&&n&&(e==="light"||e==="dark")?{theme:e,color:o,behind:n}:void 0}function yf(t,e){let o=t[0],n=o.now??{},i=r=>typeof n[r]=="number"&&Number.isFinite(n[r])?n[r]:0;return{address:o.a,name:Sp(o),parents:t.slice(1).map(r=>({address:r.a,name:Sp(r),seen:Lp(r,o.theme)})),seen:Lp(o,o.theme),now:{size:i("size"),weight:i("weight"),spacing:i("spacing"),lineHeight:Math.round(i("lineHeight")*20)/20,padX:i("padX"),padY:i("padY"),radius:i("radius"),opacity:i("opacity"),color:Os(String(n.color??"")),background:Os(String(n.background??"")),width:i("width"),pic:n.pic===1},...Array.isArray(o.kids)&&typeof o.me=="number"?{kids:o.kids.filter(r=>Number.isInteger(r)),me:o.me}:{},phone:U.width==="phone",...e?{piece:e}:{}}}var Ep=0,zs={},hr=null;async function Ze(){let t=++Ep,e=X("pv-status");e.textContent="Loading\u2026";try{let o=Vo();Ps();let[n,i]=await Promise.all([Ho("base.json"),Ho(`pages/${U.page}.json`)]),r=Object.values(o.parts).map(m=>m.part),s={};await Promise.all(r.map(async m=>s[m]=await Ho(`parts/${m}.json`)));for(let m of Object.values(s))for(let g of Object.values(m.manifest.slots??{}))for(let[b,O]of Object.entries(g.blocks))O&&Rp.set(O,b);if(t!==Ep)return;let a={};for(let m of Ft){let g=s[o.parts[m].part];Object.assign(a,Rd(g.manifest,o.parts[m],b=>g.blocks[b]?.fields))}_d(o.tokens)||delete a.cover,JSON.stringify(a)!==JSON.stringify(zs)&&(zs=a,hr?.());let l=o.tokens.themes,c=!!l.light,d=!!l.dark;U.theme==="dark"&&!d&&(U.theme="light"),U.theme==="light"&&!c&&(U.theme="dark");for(let m of document.querySelectorAll("[data-theme-pick]")){let g=m.dataset.themePick;m.hidden=g==="dark"?!d:!c}let u=Fd(o,{base:n,page:i,parts:s},U.page,{theme:U.theme,markPieces:!0,inspect:!0}).html,p=U.viewer==="member"?uf(u):u;X("pv-frame").srcdoc=np(Hd(Nd(p).html),U.scroll,"pick",U.picked?.address??null),pr(),e.textContent=""}catch(o){console.error(o),e.textContent="The preview didn't load. Please refresh the page and try again."}for(let o of document.querySelectorAll("[data-page]"))o.setAttribute("aria-pressed",String(o.dataset.page===U.page));for(let o of document.querySelectorAll("[data-theme-pick]"))o.setAttribute("aria-pressed",String(o.dataset.themePick===U.theme));for(let o of document.querySelectorAll("[data-viewer]"))o.setAttribute("aria-pressed",String(o.dataset.viewer===U.viewer));for(let o of document.querySelectorAll("[data-width]"))o.setAttribute("aria-pressed",String(o.dataset.width===U.width))}var $p={desktop:1280,tablet:768,phone:375};function pr(){let t=X("pv-fit"),e=X("pv-frame"),o=X("pv-zoom"),n=t.parentElement,i=parseFloat(getComputedStyle(n).paddingLeft)+parseFloat(getComputedStyle(n).paddingRight),r=Math.max(200,n.clientWidth-i),s=U.width==="desktop"?Math.max(r,$p.desktop):$p[U.width],a=r<s,l=a&&!U.zoom?r/s:1,c=Math.round(innerHeight*(Mp.matches?.42:.8));e.style.width=`${s}px`,e.style.height=`${Math.round(c/l)}px`,e.style.transform=l<1?`scale(${l})`:"",t.style.width=`${Math.min(r,s*l)}px`,t.style.height=`${c}px`,t.classList.toggle("pv-zoomed",a&&U.zoom),o.hidden=!a,o.setAttribute("aria-pressed",String(U.zoom)),o.textContent=U.zoom?"Fit to screen":"Zoom in"}var Ap,xf=()=>{clearTimeout(Ap),Ap=setTimeout(()=>{Ze()},180)};async function kf(){let[t,e,o,n]=await Promise.all([Ho("specs.json"),Ho("parts.json"),Ho("fonts.json"),Ho("library.json")]);ei=n,gn=t,X("pv-frame").addEventListener("load",Cp);let i=X("pv-spec");for(let M of t)i.append(Object.assign(document.createElement("option"),{value:M.id,textContent:M.name}));t.length===1&&(i.hidden=!0,i.previousElementSibling?.removeAttribute("for"),Object.assign(X("pv-base"),{hidden:!1,textContent:t[0].name})),U.spec=t[0].id,t[0].spec.tokens.themes.defaultTheme==="dark"&&(U.theme="dark");let r=ep(X("pv-tune"),{parts:e,lib:ei,dispatch(M){Xe=null;let _=Fe().dispatch(M);return _.ok&&_.notes.length&&oe(_.notes.join(". ")+"."),_},fonts:o.groups,spec:Vo,theme:()=>{let M=Vo().tokens.themes;return M[U.theme]||(U.theme=M.light?"light":"dark"),U.theme},change(M,_){Xe=null,Fe().look("panel",M),_?r.redraw():r.refresh(),xf()},fieldRoles:()=>zs,picked:()=>U.picked,splitParts:M=>ff(M).map(_=>Le[_]),splitPiece:M=>{let _=_p(M);if(!_)return;U.picked=null;let ct=Fe().dispatch({t:"split",piece:_});ct.ok||(oe(ct.reason),r.redraw())},pick(M){if(!M){U.picked=null,X("pv-frame").contentWindow?.postMessage({mwSelect:null},"*"),r.redraw();return}let _=U.picked;if(_?.address===M){r.redraw();return}let ct=_?_.parents.findIndex(dt=>dt.address===M):-1;_&&ct>=0?U.picked={address:M,name:_.parents[ct].name,parents:_.parents.slice(ct+1),now:{..._.now,padX:0,padY:0,radius:0,color:"",background:""},seen:_.parents[ct].seen,phone:_.phone}:U.picked={address:M,name:Op(M),parents:[],now:{size:0,weight:0,spacing:0,lineHeight:0,padX:0,padY:0,radius:0,opacity:0,color:"",background:"",width:0},phone:U.width==="phone"},X("pv-frame").contentWindow?.postMessage({mwSelect:M},"*"),r.redraw()},showColor(M,_){Xe={hex:M,kind:_,pages:["index","topic","profile","forum","members"].filter(ct=>ct!==U.page)},Cp()},showPage(M){U.page!==M&&(U.page=M,U.scroll=null,Ze())},reset(){As()}});hr=()=>r.redraw(),As=()=>{let M=ut.spec??(gn.find(_=>_.id===U.spec)??gn[0]).spec;Fe().load(M),dr()},X("pv-back").addEventListener("click",()=>As()),addEventListener("keydown",M=>{M.key==="Escape"&&U.picked&&!M.target?.closest?.("input, textarea, wa-select, wa-dialog, .cp-panel")&&(U.picked=null,mf()?.postMessage({mwSelect:null},"*"),r.redraw())});let s=()=>r.redraw();ut.member=await up();let a=new URLSearchParams(location.search).get("skin"),l=wp();if(ut.member){await _s().catch(()=>{});let M=a??l?.savedId;if(M&&ut.list.some(_=>_.id===M)){await xp(M,s);let _=l&&l.savedId===M?Ts(l.spec):null;l&&_&&(Fe().load(_),X("pv-name").value=l.name,oe("Your unsaved changes are back. Press Save changes to keep them."))}}let c=!ut.id&&l&&!l.savedId&&gn.some(M=>M.id===l.base)?Ts(l.spec):null;l&&c&&(U.spec=l.base,i.value=l.base,Fe().load(c,!0),X("pv-name").value=l.name,oe(ut.member?"Your unsaved changes are back. Press Save to keep them.":"Your changes from last time are back.")),ur(),X("pv-name").addEventListener("input",Rs),X("pv-save").addEventListener("click",()=>{kp(!1)}),X("pv-save-new").addEventListener("click",()=>{kp(!0)}),X("pv-saved").addEventListener("change",M=>{let _=M.target.value;_&&xp(_,s)}),X("pv-delete").addEventListener("click",async()=>{let M=X("pv-name").value||"this skin";if(!(!ut.id||!confirm(`Delete ${M}? This can't be undone.`))){try{await gp(ut.id),ut.id="",ut.spec=null,history.replaceState(null,"",location.pathname),await _s(),Rs(),oe(`Deleted ${M}. What's on screen stays until you leave or press Undo all changes.`)}catch(_){oe(_.message)}ur()}}),X("pv-zoom").addEventListener("click",()=>{U.zoom=!U.zoom,pr()}),new ResizeObserver(()=>pr()).observe(X("pv-fit").parentElement);let d=()=>pr();Mp.addEventListener("change",d),d();let u="musewith-preview-a11y",p={};try{p=JSON.parse(localStorage.getItem(u)??"{}")??{}}catch{p={}}p.calm===void 0&&matchMedia("(prefers-reduced-motion: reduce)").matches&&(p.calm=!0);let m=X("pv-a11y-btn"),g=X("pv-a11y-menu");for(let M of g.querySelectorAll("input[data-a11y]")){let _=M.dataset.a11y;M.checked=!!p[_],document.body.classList.toggle(`pv-${_}`,M.checked),M.addEventListener("change",()=>{p[_]=M.checked,document.body.classList.toggle(`pv-${_}`,M.checked);try{localStorage.setItem(u,JSON.stringify(p))}catch{}})}let b=M=>{g.hidden=!M,m.setAttribute("aria-expanded",String(M))};m.addEventListener("click",()=>{b(g.hasAttribute("hidden")),g.hidden||g.querySelector("input")?.focus()}),g.addEventListener("keydown",M=>{M.key==="Escape"&&(b(!1),m.focus())}),addEventListener("pointerdown",M=>{!g.hidden&&!M.target.closest?.(".pv-a11y")&&b(!1)});let O="musewith-preview-tips";try{X("pv-tips").hidden=localStorage.getItem(O)==="seen"}catch{X("pv-tips").hidden=!1}X("pv-tips-ok").addEventListener("click",()=>{X("pv-tips").hidden=!0;try{localStorage.setItem(O,"seen")}catch{}});let T=M=>M?Fe().undo():Fe().redo();X("pv-undo").addEventListener("click",()=>T(!0)),X("pv-redo").addEventListener("click",()=>T(!1));let N=M=>{if(!(M.ctrlKey||M.metaKey))return!1;let _=M.key.toLowerCase();if(_==="z")T(!M.shiftKey);else if(_==="y")T(!1);else return!1;return!0};addEventListener("keydown",M=>{let _=M.target;_&&(_.closest("input, textarea, [contenteditable]")||_.tagName==="WA-INPUT")||N(M)&&M.preventDefault()}),addEventListener("message",M=>{M.source===X("pv-frame").contentWindow&&M.data?.mwKey&&N(M.data.mwKey)}),Ps(),Tp=()=>{if(r.redraw(),X("pv-tune").scrollTo({top:0}),document.body.classList.contains("pv-keys")){let M=document.querySelector(".tune-inspect h3");M&&(M.tabIndex=-1,M.focus())}},i.addEventListener("change",()=>{U.spec=i.value,U.scroll=null,r.redraw(),Ze()}),document.addEventListener("click",M=>{let _=M.target.closest(".pv-tools button, .pv-framebar button");if(_){if(_.dataset.page)U.page=_.dataset.page,U.scroll=null;else if(_.dataset.themePick)U.theme=_.dataset.themePick;else if(_.dataset.viewer)U.viewer=_.dataset.viewer;else if(_.dataset.width)U.width=_.dataset.width,U.zoom=!1;else return;r.redraw(),Ze()}}),await Ze(),r.redraw()}kf();})();
