"use strict";(()=>{function Cr(t){let e=/^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(t);if(!e)throw new Error(`Not a 6-digit hex color: ${t}`);return{r:parseInt(e[1],16),g:parseInt(e[2],16),b:parseInt(e[3],16)}}function Qo(t){let e=t/255;return e<=.04045?e/12.92:Math.pow((e+.055)/1.055,2.4)}function Fi(t){let{r:e,g:o,b:n}=Cr(t);return .2126*Qo(e)+.7152*Qo(o)+.0722*Qo(n)}function Ut(t,e){let o=Fi(t),n=Fi(e),[r,i]=o>=n?[o,n]:[n,o];return(r+.05)/(i+.05)}function tn(t){let{r:e,g:o,b:n}=Cr(t),r=Qo(e),i=Qo(o),s=Qo(n),a=(r*.4124+i*.3576+s*.1805)/.95047,l=r*.2126+i*.7152+s*.0722,c=(r*.0193+i*.1192+s*.9505)/1.08883,d=f=>f>.008856?Math.cbrt(f):7.787*f+16/116,p=d(a),u=d(l),h=d(c);return{l:116*u-16,a:500*(p-u),b:200*(u-h)}}function ca({r:t,g:e,b:o}){let n=r=>Math.round(Math.max(0,Math.min(255,r))).toString(16).padStart(2,"0");return`#${n(t)}${n(e)}${n(o)}`}function ao(t,e,o){let n=Cr(t),r=Cr(e);return ca({r:n.r+(r.r-n.r)*o,g:n.g+(r.g-n.g)*o,b:n.b+(r.b-n.b)*o})}function en(t,e,o=4.5){let r=e.every(i=>Fi(i)<.18)?"#ffffff":"#000000";for(let i=0;i<=100;i++){let s=ao(t,r,i/100);if(e.every(a=>Ut(s,a)>=o))return s}return r}function Co(t,e,o,n=4.5){for(let r=0;r<=100;r++){let i=ao(t,o,r/100);if(e.every(s=>Ut(i,s)>=n))return i}return null}function Sr(t){let e=(t.l+16)/116,o=e+t.a/500,n=e-t.b/200,r=u=>u**3>.008856?u**3:(u-16/116)/7.787,i=r(o)*.95047,s=r(e),a=r(n)*1.08883,l=[i*3.2406+s*-1.5372+a*-.4986,i*-.9689+s*1.8758+a*.0415,i*.0557+s*-.204+a*1.057],[c,d,p]=l.map(u=>{let h=Math.max(0,Math.min(1,u));return 255*(h<=.0031308?12.92*h:1.055*h**(1/2.4)-.055)});return ca({r:c,g:d,b:p})}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var da=class extends Event{constructor(t){super("wa-tab-hide",{bubbles:!0,cancelable:!1,composed:!0}),this.detail=t}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ua=class extends Event{constructor(t){super("wa-tab-show",{bubbles:!0,cancelable:!1,composed:!0}),this.detail=t}};/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Lr=globalThis,Er=Lr.ShadowRoot&&(Lr.ShadyCSS===void 0||Lr.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Ii=Symbol(),pa=new WeakMap,Mn=class{constructor(e,o,n){if(this._$cssResult$=!0,n!==Ii)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=o}get styleSheet(){let e=this.o,o=this.t;if(Er&&e===void 0){let n=o!==void 0&&o.length===1;n&&(e=pa.get(o)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),n&&pa.set(o,e))}return e}toString(){return this.cssText}},ha=t=>new Mn(typeof t=="string"?t:t+"",void 0,Ii),dt=(t,...e)=>{let o=t.length===1?t[0]:e.reduce((n,r,i)=>n+(s=>{if(s._$cssResult$===!0)return s.cssText;if(typeof s=="number")return s;throw Error("Value passed to 'css' function must be a 'css' function result: "+s+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(r)+t[i+1],t[0]);return new Mn(o,t,Ii)},ma=(t,e)=>{if(Er)t.adoptedStyleSheets=e.map(o=>o instanceof CSSStyleSheet?o:o.styleSheet);else for(let o of e){let n=document.createElement("style"),r=Lr.litNonce;r!==void 0&&n.setAttribute("nonce",r),n.textContent=o.cssText,t.appendChild(n)}},Bi=Er?t=>t:t=>t instanceof CSSStyleSheet?(e=>{let o="";for(let n of e.cssRules)o+=n.cssText;return ha(o)})(t):t;/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var{is:up,defineProperty:pp,getOwnPropertyDescriptor:hp,getOwnPropertyNames:mp,getOwnPropertySymbols:fp,getPrototypeOf:gp}=Object,$r=globalThis,fa=$r.trustedTypes,bp=fa?fa.emptyScript:"",wp=$r.reactiveElementPolyfillSupport,Tn=(t,e)=>t,Rn={toAttribute(t,e){switch(e){case Boolean:t=t?bp:null;break;case Object:case Array:t=t==null?t:JSON.stringify(t)}return t},fromAttribute(t,e){let o=t;switch(e){case Boolean:o=t!==null;break;case Number:o=t===null?null:Number(t);break;case Object:case Array:try{o=JSON.parse(t)}catch{o=null}}return o}},Ar=(t,e)=>!up(t,e),ga={attribute:!0,type:String,converter:Rn,reflect:!1,useDefault:!1,hasChanged:Ar};Symbol.metadata??=Symbol("metadata"),$r.litPropertyMetadata??=new WeakMap;var Ue=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,o=ga){if(o.state&&(o.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((o=Object.create(o)).wrapped=!0),this.elementProperties.set(e,o),!o.noAccessor){let n=Symbol(),r=this.getPropertyDescriptor(e,n,o);r!==void 0&&pp(this.prototype,e,r)}}static getPropertyDescriptor(e,o,n){let{get:r,set:i}=hp(this.prototype,e)??{get(){return this[o]},set(s){this[o]=s}};return{get:r,set(s){let a=r?.call(this);i?.call(this,s),this.requestUpdate(e,a,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??ga}static _$Ei(){if(this.hasOwnProperty(Tn("elementProperties")))return;let e=gp(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(Tn("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(Tn("properties"))){let o=this.properties,n=[...mp(o),...fp(o)];for(let r of n)this.createProperty(r,o[r])}let e=this[Symbol.metadata];if(e!==null){let o=litPropertyMetadata.get(e);if(o!==void 0)for(let[n,r]of o)this.elementProperties.set(n,r)}this._$Eh=new Map;for(let[o,n]of this.elementProperties){let r=this._$Eu(o,n);r!==void 0&&this._$Eh.set(r,o)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let o=[];if(Array.isArray(e)){let n=new Set(e.flat(1/0).reverse());for(let r of n)o.unshift(Bi(r))}else e!==void 0&&o.push(Bi(e));return o}static _$Eu(e,o){let n=o.attribute;return n===!1?void 0:typeof n=="string"?n:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,o=this.constructor.elementProperties;for(let n of o.keys())this.hasOwnProperty(n)&&(e.set(n,this[n]),delete this[n]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return ma(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,o,n){this._$AK(e,n)}_$ET(e,o){let n=this.constructor.elementProperties.get(e),r=this.constructor._$Eu(e,n);if(r!==void 0&&n.reflect===!0){let i=(n.converter?.toAttribute!==void 0?n.converter:Rn).toAttribute(o,n.type);this._$Em=e,i==null?this.removeAttribute(r):this.setAttribute(r,i),this._$Em=null}}_$AK(e,o){let n=this.constructor,r=n._$Eh.get(e);if(r!==void 0&&this._$Em!==r){let i=n.getPropertyOptions(r),s=typeof i.converter=="function"?{fromAttribute:i.converter}:i.converter?.fromAttribute!==void 0?i.converter:Rn;this._$Em=r;let a=s.fromAttribute(o,i.type);this[r]=a??this._$Ej?.get(r)??a,this._$Em=null}}requestUpdate(e,o,n,r=!1,i){if(e!==void 0){let s=this.constructor;if(r===!1&&(i=this[e]),n??=s.getPropertyOptions(e),!((n.hasChanged??Ar)(i,o)||n.useDefault&&n.reflect&&i===this._$Ej?.get(e)&&!this.hasAttribute(s._$Eu(e,n))))return;this.C(e,o,n)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,o,{useDefault:n,reflect:r,wrapped:i},s){n&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,s??o??this[e]),i!==!0||s!==void 0)||(this._$AL.has(e)||(this.hasUpdated||n||(o=void 0),this._$AL.set(e,o)),r===!0&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(o){Promise.reject(o)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[r,i]of this._$Ep)this[r]=i;this._$Ep=void 0}let n=this.constructor.elementProperties;if(n.size>0)for(let[r,i]of n){let{wrapped:s}=i,a=this[r];s!==!0||this._$AL.has(r)||a===void 0||this.C(r,void 0,i,a)}}let e=!1,o=this._$AL;try{e=this.shouldUpdate(o),e?(this.willUpdate(o),this._$EO?.forEach(n=>n.hostUpdate?.()),this.update(o)):this._$EM()}catch(n){throw e=!1,this._$EM(),n}e&&this._$AE(o)}willUpdate(e){}_$AE(e){this._$EO?.forEach(o=>o.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(o=>this._$ET(o,this[o])),this._$EM()}updated(e){}firstUpdated(e){}};Ue.elementStyles=[],Ue.shadowRootOptions={mode:"open"},Ue[Tn("elementProperties")]=new Map,Ue[Tn("finalized")]=new Map,wp?.({ReactiveElement:Ue}),($r.reactiveElementVersions??=[]).push("2.1.2");/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Di=globalThis,ba=t=>t,Mr=Di.trustedTypes,wa=Mr?Mr.createPolicy("lit-html",{createHTML:t=>t}):void 0,Hi="$lit$",Ge=`lit$${Math.random().toFixed(9).slice(2)}$`,Vi="?"+Ge,vp=`<${Vi}>`,Eo=document,_n=()=>Eo.createComment(""),zn=t=>t===null||typeof t!="object"&&typeof t!="function",ji=Array.isArray,Sa=t=>ji(t)||typeof t?.[Symbol.iterator]=="function",Ni=`[ 	
\f\r]`,On=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,va=/-->/g,ya=/>/g,So=RegExp(`>|${Ni}(?:([^\\s"'>=/]+)(${Ni}*=${Ni}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),xa=/'/g,ka=/"/g,La=/^(?:script|style|textarea|title)$/i,Wi=t=>(e,...o)=>({_$litType$:t,strings:e,values:o}),nt=Wi(1),Ea=Wi(2),$a=Wi(3),Jt=Symbol.for("lit-noChange"),Rt=Symbol.for("lit-nothing"),Ca=new WeakMap,Lo=Eo.createTreeWalker(Eo,129);function Aa(t,e){if(!ji(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return wa!==void 0?wa.createHTML(e):e}var Ma=(t,e)=>{let o=t.length-1,n=[],r,i=e===2?"<svg>":e===3?"<math>":"",s=On;for(let a=0;a<o;a++){let l=t[a],c,d,p=-1,u=0;for(;u<l.length&&(s.lastIndex=u,d=s.exec(l),d!==null);)u=s.lastIndex,s===On?d[1]==="!--"?s=va:d[1]!==void 0?s=ya:d[2]!==void 0?(La.test(d[2])&&(r=RegExp("</"+d[2],"g")),s=So):d[3]!==void 0&&(s=So):s===So?d[0]===">"?(s=r??On,p=-1):d[1]===void 0?p=-2:(p=s.lastIndex-d[2].length,c=d[1],s=d[3]===void 0?So:d[3]==='"'?ka:xa):s===ka||s===xa?s=So:s===va||s===ya?s=On:(s=So,r=void 0);let h=s===So&&t[a+1].startsWith("/>")?" ":"";i+=s===On?l+vp:p>=0?(n.push(c),l.slice(0,p)+Hi+l.slice(p)+Ge+h):l+Ge+(p===-2?a:h)}return[Aa(t,i+(t[o]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),n]},Pn=class t{constructor({strings:e,_$litType$:o},n){let r;this.parts=[];let i=0,s=0,a=e.length-1,l=this.parts,[c,d]=Ma(e,o);if(this.el=t.createElement(c,n),Lo.currentNode=this.el.content,o===2||o===3){let p=this.el.content.firstChild;p.replaceWith(...p.childNodes)}for(;(r=Lo.nextNode())!==null&&l.length<a;){if(r.nodeType===1){if(r.hasAttributes())for(let p of r.getAttributeNames())if(p.endsWith(Hi)){let u=d[s++],h=r.getAttribute(p).split(Ge),f=/([.?@])?(.*)/.exec(u);l.push({type:1,index:i,name:f[2],strings:h,ctor:f[1]==="."?Rr:f[1]==="?"?Or:f[1]==="@"?_r:Ao}),r.removeAttribute(p)}else p.startsWith(Ge)&&(l.push({type:6,index:i}),r.removeAttribute(p));if(La.test(r.tagName)){let p=r.textContent.split(Ge),u=p.length-1;if(u>0){r.textContent=Mr?Mr.emptyScript:"";for(let h=0;h<u;h++)r.append(p[h],_n()),Lo.nextNode(),l.push({type:2,index:++i});r.append(p[u],_n())}}}else if(r.nodeType===8)if(r.data===Vi)l.push({type:2,index:i});else{let p=-1;for(;(p=r.data.indexOf(Ge,p+1))!==-1;)l.push({type:7,index:i}),p+=Ge.length-1}i++}}static createElement(e,o){let n=Eo.createElement("template");return n.innerHTML=e,n}};function $o(t,e,o=t,n){if(e===Jt)return e;let r=n!==void 0?o._$Co?.[n]:o._$Cl,i=zn(e)?void 0:e._$litDirective$;return r?.constructor!==i&&(r?._$AO?.(!1),i===void 0?r=void 0:(r=new i(t),r._$AT(t,o,n)),n!==void 0?(o._$Co??=[])[n]=r:o._$Cl=r),r!==void 0&&(e=$o(t,r._$AS(t,e.values),r,n)),e}var Tr=class{constructor(e,o){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=o}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:o},parts:n}=this._$AD,r=(e?.creationScope??Eo).importNode(o,!0);Lo.currentNode=r;let i=Lo.nextNode(),s=0,a=0,l=n[0];for(;l!==void 0;){if(s===l.index){let c;l.type===2?c=new on(i,i.nextSibling,this,e):l.type===1?c=new l.ctor(i,l.name,l.strings,this,e):l.type===6&&(c=new zr(i,this,e)),this._$AV.push(c),l=n[++a]}s!==l?.index&&(i=Lo.nextNode(),s++)}return Lo.currentNode=Eo,r}p(e){let o=0;for(let n of this._$AV)n!==void 0&&(n.strings!==void 0?(n._$AI(e,n,o),o+=n.strings.length-2):n._$AI(e[o])),o++}},on=class t{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,o,n,r){this.type=2,this._$AH=Rt,this._$AN=void 0,this._$AA=e,this._$AB=o,this._$AM=n,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,o=this._$AM;return o!==void 0&&e?.nodeType===11&&(e=o.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,o=this){e=$o(this,e,o),zn(e)?e===Rt||e==null||e===""?(this._$AH!==Rt&&this._$AR(),this._$AH=Rt):e!==this._$AH&&e!==Jt&&this._(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):Sa(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==Rt&&zn(this._$AH)?this._$AA.nextSibling.data=e:this.T(Eo.createTextNode(e)),this._$AH=e}$(e){let{values:o,_$litType$:n}=e,r=typeof n=="number"?this._$AC(e):(n.el===void 0&&(n.el=Pn.createElement(Aa(n.h,n.h[0]),this.options)),n);if(this._$AH?._$AD===r)this._$AH.p(o);else{let i=new Tr(r,this),s=i.u(this.options);i.p(o),this.T(s),this._$AH=i}}_$AC(e){let o=Ca.get(e.strings);return o===void 0&&Ca.set(e.strings,o=new Pn(e)),o}k(e){ji(this._$AH)||(this._$AH=[],this._$AR());let o=this._$AH,n,r=0;for(let i of e)r===o.length?o.push(n=new t(this.O(_n()),this.O(_n()),this,this.options)):n=o[r],n._$AI(i),r++;r<o.length&&(this._$AR(n&&n._$AB.nextSibling,r),o.length=r)}_$AR(e=this._$AA.nextSibling,o){for(this._$AP?.(!1,!0,o);e!==this._$AB;){let n=ba(e).nextSibling;ba(e).remove(),e=n}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},Ao=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,o,n,r,i){this.type=1,this._$AH=Rt,this._$AN=void 0,this.element=e,this.name=o,this._$AM=r,this.options=i,n.length>2||n[0]!==""||n[1]!==""?(this._$AH=Array(n.length-1).fill(new String),this.strings=n):this._$AH=Rt}_$AI(e,o=this,n,r){let i=this.strings,s=!1;if(i===void 0)e=$o(this,e,o,0),s=!zn(e)||e!==this._$AH&&e!==Jt,s&&(this._$AH=e);else{let a=e,l,c;for(e=i[0],l=0;l<i.length-1;l++)c=$o(this,a[n+l],o,l),c===Jt&&(c=this._$AH[l]),s||=!zn(c)||c!==this._$AH[l],c===Rt?e=Rt:e!==Rt&&(e+=(c??"")+i[l+1]),this._$AH[l]=c}s&&!r&&this.j(e)}j(e){e===Rt?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}},Rr=class extends Ao{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===Rt?void 0:e}},Or=class extends Ao{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==Rt)}},_r=class extends Ao{constructor(e,o,n,r,i){super(e,o,n,r,i),this.type=5}_$AI(e,o=this){if((e=$o(this,e,o,0)??Rt)===Jt)return;let n=this._$AH,r=e===Rt&&n!==Rt||e.capture!==n.capture||e.once!==n.once||e.passive!==n.passive,i=e!==Rt&&(n===Rt||r);r&&this.element.removeEventListener(this.name,this,n),i&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},zr=class{constructor(e,o,n){this.element=e,this.type=6,this._$AN=void 0,this._$AM=o,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(e){$o(this,e)}},Ta={M:Hi,P:Ge,A:Vi,C:1,L:Ma,R:Tr,D:Sa,V:$o,I:on,H:Ao,N:Or,U:_r,B:Rr,F:zr},yp=Di.litHtmlPolyfillSupport;yp?.(Pn,on),(Di.litHtmlVersions??=[]).push("3.3.3");var Ra=(t,e,o)=>{let n=o?.renderBefore??e,r=n._$litPart$;if(r===void 0){let i=o?.renderBefore??null;n._$litPart$=r=new on(e.insertBefore(_n(),i),i,void 0,o??{})}return r._$AI(t),r};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var qi=globalThis,lo=class extends Ue{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let o=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=Ra(o,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return Jt}};lo._$litElement$=!0,lo.finalized=!0,qi.litElementHydrateSupport?.({LitElement:lo});var xp=qi.litElementPolyfillSupport;xp?.({LitElement:lo});(qi.litElementVersions??=[]).push("4.2.2");/**
 * @license
 * Copyright 2022 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Oa=dt`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function kp(t,e){return{top:Math.round(t.getBoundingClientRect().top-e.getBoundingClientRect().top),left:Math.round(t.getBoundingClientRect().left-e.getBoundingClientRect().left)}}function Mo(t,e,o="vertical",n="smooth"){let r=kp(t,e),i=r.top+e.scrollTop,s=r.left+e.scrollLeft,a=e.scrollLeft,l=e.scrollLeft+e.offsetWidth,c=e.scrollTop,d=e.scrollTop+e.offsetHeight;(o==="horizontal"||o==="both")&&(s<a?e.scrollTo({left:s,behavior:n}):s+t.clientWidth>l&&e.scrollTo({left:s-e.offsetWidth+t.clientWidth,behavior:n})),(o==="vertical"||o==="both")&&(i<c?e.scrollTo({top:i,behavior:n}):i+t.clientHeight>d&&e.scrollTo({top:i-e.offsetHeight+t.clientHeight,behavior:n}))}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function pt(t,e){let o={waitUntilFirstUpdate:!1,...e};return(n,r)=>{let{update:i}=n,s=Array.isArray(t)?t:[t];n.update=function(a){s.forEach(l=>{let c=l;if(a.has(c)){let d=a.get(c),p=this[c];d!==p&&(!o.waitUntilFirstUpdate||this.hasUpdated)&&this[r](d,p)}}),i.call(this,a)}}}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Cp=Object.defineProperty,Sp=Object.getOwnPropertyDescriptor,_a=t=>{throw TypeError(t)},m=(t,e,o,n)=>{for(var r=n>1?void 0:n?Sp(e,o):e,i=t.length-1,s;i>=0;i--)(s=t[i])&&(r=(n?s(e,o,r):s(r))||r);return n&&r&&Cp(e,o,r),r},za=(t,e,o)=>e.has(t)||_a("Cannot "+o),Pa=(t,e,o)=>(za(t,e,"read from private field"),o?o.call(t):e.get(t)),Fa=(t,e,o)=>e.has(t)?_a("Cannot add the same private member more than once"):e instanceof WeakSet?e.add(t):e.set(t,o),Ia=(t,e,o,n)=>(za(t,e,"write to private field"),n?n.call(t,o):e.set(t,o),o);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var At=t=>(e,o)=>{o!==void 0?o.addInitializer(()=>{customElements.define(t,e)}):customElements.define(t,e)};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Lp={attribute:!0,type:String,converter:Rn,reflect:!1,hasChanged:Ar},Ep=(t=Lp,e,o)=>{let{kind:n,metadata:r}=o,i=globalThis.litPropertyMetadata.get(r);if(i===void 0&&globalThis.litPropertyMetadata.set(r,i=new Map),n==="setter"&&((t=Object.create(t)).wrapped=!0),i.set(o.name,t),n==="accessor"){let{name:s}=o;return{set(a){let l=e.get.call(this);e.set.call(this,a),this.requestUpdate(s,l,t,!0,a)},init(a){return a!==void 0&&this.C(s,void 0,t,a),a}}}if(n==="setter"){let{name:s}=o;return function(a){let l=this[s];e.call(this,a),this.requestUpdate(s,l,t,!0,a)}}throw Error("Unsupported decorator location: "+n)};function S(t){return(e,o)=>typeof o=="object"?Ep(t,e,o):((n,r,i)=>{let s=r.hasOwnProperty(i);return r.constructor.createProperty(i,n),s?Object.getOwnPropertyDescriptor(r,i):void 0})(t,e,o)}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function Nt(t){return S({...t,state:!0,attribute:!1})}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 *//**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var To=(t,e,o)=>(o.configurable=!0,o.enumerable=!0,Reflect.decorate&&typeof e!="object"&&Object.defineProperty(t,e,o),o);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function ct(t,e){return(o,n,r)=>{let i=s=>s.renderRoot?.querySelector(t)??null;if(e){let{get:s,set:a}=typeof n=="object"?o:r??(()=>{let l=Symbol();return{get(){return this[l]},set(c){this[l]=c}}})();return To(o,n,{get(){let l=s.call(this);return l===void 0&&(l=i(this),(l!==null||this.hasUpdated)&&a.call(this,l)),l}})}return To(o,n,{get(){return i(this)}})}}/**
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
 *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var $p=dt`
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
`,Ap=/;\s+$/;function Mp(t){return t.replace(/[A-Z]/g,e=>`-${e.toLowerCase()}`)}function Ba(t){let{property:e,value:o,element:n}=t;if(o){let r=n.getAttribute("style")||"";r&&(r.match(Ap)||(r+=";"),r+=" ");let i=`${e}: ${o}`;return r.includes(i)?void 0:`${r}${i};`}return null}var Pr,Ot=class extends lo{constructor(){super(),Fa(this,Pr,!1),this.initialReflectedProperties=new Map,this.didSSR=!!this.shadowRoot,this.customStates={set:(e,o)=>{if(this.internals?.states)try{o?this.internals.states.add(e):this.internals.states.delete(e)}catch(n){if(String(n).includes("must start with '--'"))console.error("Your browser implements an outdated version of CustomStateSet. Consider using a polyfill");else throw n}},has:e=>{if(!this.internals?.states)return!1;try{return this.internals.states.has(e)}catch{return!1}}};try{this.internals=this.attachInternals()}catch{console.error("Element internals are not supported in your browser. Consider using a polyfill")}this.customStates.set("wa-defined",!0);let t=this.constructor;for(let[e,o]of t.elementProperties)o.default==="inherit"&&o.initial!==void 0&&typeof e=="string"&&this.customStates.set(`initial-${e}-${o.initial}`,!0)}static get styles(){let t=Array.isArray(this.css)?this.css:this.css?[this.css]:[];return[$p,...t]}connectedCallback(){super.connectedCallback(),this.didSSR||this.shadowRoot?.prepend(document.createComment(` Web Awesome: https://webawesome.com/docs/components/${this.localName.replace("wa-","")} `)),this.didSSR&&this.updateComplete.then(()=>{this.shadowRoot?.prepend(document.createComment(` Web Awesome: https://webawesome.com/docs/components/${this.localName.replace("wa-","")} `))})}attributeChangedCallback(t,e,o){Pa(this,Pr)||(this.constructor.elementProperties.forEach((n,r)=>{n.reflect&&this[r]!=null&&this.initialReflectedProperties.set(r,this[r])}),Ia(this,Pr,!0)),super.attributeChangedCallback(t,e,o)}willUpdate(t){super.willUpdate(t),this.initialReflectedProperties.forEach((e,o)=>{t.has(o)&&this[o]==null&&(this[o]=e)})}firstUpdated(t){super.firstUpdated(t),this.didSSR&&this.shadowRoot?.querySelectorAll("slot").forEach(e=>{e.dispatchEvent(new Event("slotchange",{bubbles:!0,composed:!1,cancelable:!1}))})}update(t){try{super.update(t)}catch(e){if(this.didSSR&&!this.hasUpdated){let o=new Event("lit-hydration-error",{bubbles:!0,composed:!0,cancelable:!1});o.error=e,this.dispatchEvent(o)}throw e}}setStyle(t,e){if(!this.style){let o=Ba({property:Mp(t),value:e,element:this});o&&this.setAttribute("style",o);return}this.style[t]=e}setStyleProperty(t,e){if(!this.style){let o=Ba({property:t,value:e,element:this});o&&this.setAttribute("style",o);return}this.style.setProperty(t,e)}relayNativeEvent(t,e){t.stopImmediatePropagation(),this.dispatchEvent(new t.constructor(t.type,{...t,...e}))}};Pr=new WeakMap;m([S()],Ot.prototype,"dir",2);m([S()],Ot.prototype,"lang",2);m([S({type:Boolean,reflect:!0,attribute:"did-ssr"})],Ot.prototype,"didSSR",2);var Ui=new Set,nn=new Map,Ye,Gi="ltr",Yi="en",Na=typeof MutationObserver<"u"&&typeof document<"u"&&typeof document.documentElement<"u";if(Na){let t=new MutationObserver(Da);Gi=document.documentElement.dir||"ltr",Yi=document.documentElement.lang||navigator.language,t.observe(document.documentElement,{attributes:!0,attributeFilter:["dir","lang"]})}function Fn(...t){t.map(e=>{let o=e.$code.toLowerCase();nn.has(o)?nn.set(o,Object.assign(Object.assign({},nn.get(o)),e)):nn.set(o,e),Ye||(Ye=e)}),Da()}function Da(){Na&&(Gi=document.documentElement.dir||"ltr",Yi=document.documentElement.lang||navigator.language),[...Ui.keys()].map(t=>{typeof t.requestUpdate=="function"&&t.requestUpdate()})}var Fr=class{constructor(e){this.host=e,this.host.addController(this)}hostConnected(){Ui.add(this.host)}hostDisconnected(){Ui.delete(this.host)}dir(){return`${this.host.dir||Gi}`.toLowerCase()}lang(){let e=`${this.host.lang||Yi}`.toLowerCase().replace(/_/g,"-");try{return new Intl.Locale(e),e}catch{return Ye?Ye.$code.toLowerCase():"en"}}getTranslationData(e){var o,n;let r;try{r=new Intl.Locale(e.replace(/_/g,"-"))}catch{return{locale:void 0,language:"",region:"",primary:void 0,secondary:void 0}}let i=r.language.toLowerCase(),s=(n=(o=r.region)===null||o===void 0?void 0:o.toLowerCase())!==null&&n!==void 0?n:"",a=nn.get(`${i}-${s}`),l=nn.get(i);return{locale:r,language:i,region:s,primary:a,secondary:l}}exists(e,o){var n;let{primary:r,secondary:i}=this.getTranslationData((n=o.lang)!==null&&n!==void 0?n:this.lang());return o=Object.assign({includeFallback:!1},o),!!(r&&r[e]||i&&i[e]||o.includeFallback&&Ye&&Ye[e])}term(e,...o){let{primary:n,secondary:r}=this.getTranslationData(this.lang()),i;if(n&&n[e])i=n[e];else if(r&&r[e])i=r[e];else if(Ye&&Ye[e])i=Ye[e];else return console.error(`No translation found for: ${String(e)}`),String(e);return typeof i=="function"?i(...o):i}date(e,o){return e=new Date(e),new Intl.DateTimeFormat(this.lang(),o).format(e)}number(e,o){return e=Number(e),isNaN(e)?"":new Intl.NumberFormat(this.lang(),o).format(e)}relativeTime(e,o,n){return new Intl.RelativeTimeFormat(this.lang(),n).format(e,o)}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ha={$code:"en",$name:"English",$dir:"ltr",alignCenter:"Align center",alignEnd:"Align end",alignJustify:"Justify",alignment:"Alignment",alignStart:"Align start",allTagsRemoved:"All tags removed",alternativeText:"Alternative text",am:"AM",apply:"Apply",autosizeColumn:"Autosize column",blockquote:"Blockquote",bold:"Bold",bulletList:"Bulleted list",caption:"Caption",captions:"Captions",carousel:"Carousel",cell:"Cell",chooseDate:"Choose date",chooseDecade:"Choose decade",chooseMonth:"Choose month",chooseTime:"Choose time",chooseYear:"Choose year",clearEntry:"Clear entry",clearFilter:"Clear filter",clearFormatting:"Clear formatting",clearSort:"Clear sort",close:"Close",closeCalendar:"Close calendar",closeTimeInput:"Close time picker",code:"Code",codeBlock:"Code block",collapseRow:"Collapse row",colorBlue:"Blue",colorGray:"Gray",colorGreen:"Green",colorOrange:"Orange",colorPink:"Pink",colorPurple:"Purple",colorRed:"Red",colorYellow:"Yellow",column:"Column",columnMenu:"Column options",columnMovedToPosition:(t,e,o)=>`${t} moved to position ${e} of ${o}`,columns:"Columns",compactPageXOfY:(t,e)=>`${t} of ${e}`,completed:"Completed",copied:"Copied",copy:"Copy",createOption:t=>`Create "${t}"`,currentlyPlaying:"currently playing",currentValue:"Current value",date:"Date",datePickerKeyboardHelp:"Use arrow keys to change values; press Alt+Down Arrow to open the calendar.",day:"Day",dayPeriod:"AM/PM",decrement:"Decrement",deleteColumn:"Delete column",deleteRow:"Delete row",deleteTable:"Delete table",deselectAllRows:"Deselect all rows",disabled:"Disabled",dropFileHere:"Drop file here or click to browse",dropFilesHere:"Drop files here or click to browse",editEmbed:"Edit embed",editImage:"Edit image",editLink:"Edit link",embed:"Embed",embedPlaceholder:"Paste a URL or embed code",embedRemoved:"Embed removed",embedUrl:"Embed URL",empty:"Empty",endDate:"End date",enterAtLeastNumCharacters:t=>`Enter at least ${t} characters`,enterFullscreen:"Enter fullscreen",enterUpToNumCharacters:t=>`Enter up to ${t} characters`,error:"Error",exitFullscreen:"Exit fullscreen",expandRow:"Expand row",filterByColumn:t=>`Filter by ${t}`,filterFrom:"From",filterMax:"Max",filterMin:"Min",filterTo:"To",firstPage:"First page",formatMenu:"More formatting",formatting:"Formatting",goToSlide:(t,e)=>`Go to slide ${t} of ${e}`,heading:"Heading",headingLevel:t=>`Heading ${t}`,hideColumn:"Hide column",hidePassword:"Hide password",highlight:"Highlight",highlightColor:"Highlight color",horizontalRule:"Horizontal rule",hour:"Hour",image:"Image",imageRemoved:"Image removed",imageUrl:"Image URL",incompleteDate:"Enter a valid date.",increment:"Increment",indent:"Indent",inlineWithText:"In line with text",insertColumnAfter:"Insert column after",insertColumnBefore:"Insert column before",insertEmbed:"Insert embed",insertImage:"Insert image",insertLink:"Insert link",insertRowAbove:"Insert row above",insertRowBelow:"Insert row below",insertTable:"Insert table",insertTableOfSize:(t,e)=>`Insert ${t} by ${e} table`,italic:"Italic",jumpBackwardX:t=>`Jump back ${t} pages`,jumpForwardX:t=>`Jump forward ${t} pages`,keyAlt:"Alt",keyCtrl:"Ctrl",keyShift:"Shift",lastPage:"Last page",lightbox:"Lightbox",link:"Link",linkRemoved:"Link removed",linkUrl:"Link URL",lists:"Lists",loading:"Loading",locked:"Locked",mediaLoadError:"Unable to load media",mergeCells:"Merge cells",minute:"Minute",month:"Month",moreOptions:"More Options",moveColumnAfter:"Move column after",moveColumnBefore:"Move column before",moveRowDown:"Move row down",moveRowUp:"Move row up",mute:"Mute",nextDecade:"Next decade",nextMonth:"Next month",nextPage:"Next page",nextSlide:"Next slide",nextVideo:"Next Video",nextYear:"Next year",noColor:"No color",noData:"No data",noOptions:"No options",noResults:"No matching results",noSuggestions:"No suggestions",notCompleted:"Not completed",now:"Now",numCharacters:t=>t===1?"1 character":`${t} characters`,numCharactersRemaining:t=>t===1?"1 character remaining":`${t} characters remaining`,numOptionsAvailable:t=>t===0?"No options available":t===1?"1 option available":`${t} options available`,numOptionsSelected:t=>t===0?"No options selected":t===1?"1 option selected":`${t} options selected`,numRowsCopied:t=>t===1?"1 row copied":`${t} rows copied`,numRowsSelected:t=>t===1?"1 row selected":`${t} rows selected`,openInNewTab:"Open in new tab",openLink:"Open link",optionPosition:(t,e,o)=>`${t}, ${e} of ${o}`,optionsLoadError:"Options could not be loaded",orderedList:"Numbered list",outdent:"Outdent",pageXOfY:(t,e)=>`Page ${t} of ${e}`,pagination:"Pagination",paragraph:"Paragraph",pasteAsPlainText:"Paste as plain text",pause:"Pause",pauseAnimation:"Pause animation",pictureInPicture:"Picture in picture",pinLeft:"Pin left",pinRight:"Pin right",play:"Play",playAnimation:"Play animation",playbackSpeed:"Playback speed",playlist:"Playlist",pm:"PM",previousDecade:"Previous decade",previousMonth:"Previous month",previousPage:"Previous page",previousSlide:"Previous slide",previousVideo:"Previous video",previousYear:"Previous year",progress:"Progress",rangeTooLong:t=>t===1?"Select a range no longer than 1 day":`Select a range no longer than ${t} days`,rangeTooShort:t=>t===1?"Select a range at least 1 day long":`Select a range at least ${t} days long`,readonly:"Read-only",redo:"Redo",remove:"Remove",removeLink:"Remove link",resetColumns:"Reset columns",resize:"Resize",resizeColumn:"Resize column",row:"Row",rowsAndColumns:(t,e)=>`${t} rows, ${e} columns`,rowsPerPage:"Rows per page",scrollableRegion:"Scrollable region",scrollToEnd:"Scroll to end",scrollToStart:"Scroll to start",search:"Search",second:"Second",seek:"Seek",seekProgress:(t,e)=>`${t} of ${e}`,selectAColorFromTheScreen:"Select a color from the screen",selectAllRows:"Select all rows",selectCell:"Select cell",selected:"Selected",selectedDateLabel:t=>`Selected: ${t}`,selectedRangeLabel:t=>`Selected range: ${t}`,selectGroup:"Select group",selectionCleared:"Selection cleared",selectRow:"Select row",selectTable:"Select table",showingNofMRows:(t,e)=>`Showing ${t} of ${e} rows`,showingXtoYofZ:(t,e,o)=>`${t}\u2013${e} of ${o}`,showPassword:"Show password",slideNum:t=>`Slide ${t}`,sortAscending:"Sort ascending",sortColumn:"Sort column",sortDescending:"Sort descending",splitCell:"Split cell",startDate:"Start date",steps:"Steps",stepXOfY:(t,e)=>`Step ${t} of ${e}`,strikethrough:"Strikethrough",subscript:"Subscript",suggestions:"Suggestions",suggestionsAvailable:t=>t===1?"1 suggestion available":`${t} suggestions available`,suggestionsLoadError:"Suggestions could not be loaded",superscript:"Superscript",tableInserted:"Table inserted",tableOptions:"Table options",tableSize:"Table size",tagAdded:t=>`${t} added`,tagAlreadyAdded:t=>`${t} is already added`,tagInputKeyboardHelp:"Press Backspace or Delete to remove this tag.",tagRemoved:t=>`${t} removed`,textColor:"Text color",textStyle:"Text style",time:"Time",timeInputKeyboardHelp:"Use arrow keys to change values; press Alt+Down Arrow to open the time picker.",title:"Title",today:"Today",toggleColorFormat:"Toggle color format",toggleHeaderColumn:"Header column",toggleHeaderRow:"Header row",tooFewTags:t=>t===1?"Add at least 1 tag":`Add at least ${t} tags`,tooManyTags:t=>t===1?"Add no more than 1 tag":`Add no more than ${t} tags`,underline:"Underline",undo:"Undo",unmute:"Unmute",unpin:"Unpin",unpinColumn:"Unpin column",url:"URL",videoPlayer:"Video player",volume:"Volume",wrapTextEnd:"Image at end, text wraps",wrapTextStart:"Image at start, text wraps",year:"Year",zoomIn:"Zoom in",zoomOut:"Zoom out"};Fn(Ha);var Va=Ha;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Wt=class extends Fr{lang(){return this.host.didSSR&&!this.host.hasUpdated?this.host.lang||"en":super.lang()}};Fn(Va);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var fe={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},co=t=>(...e)=>({_$litDirective$:t,values:e}),Oe=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,o,n){this._$Ct=e,this._$AM=o,this._$Ci=n}_$AS(e,o){return this.update(e,o)}update(e,o){return this.render(...o)}};/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var _t=co(class extends Oe{constructor(t){if(super(t),t.type!==fe.ATTRIBUTE||t.name!=="class"||t.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(t){return" "+Object.keys(t).filter(e=>t[e]).join(" ")+" "}update(t,[e]){if(this.st===void 0){this.st=new Set,t.strings!==void 0&&(this.nt=new Set(t.strings.join(" ").split(/\s/).filter(n=>n!=="")));for(let n in e)e[n]&&!this.nt?.has(n)&&this.st.add(n);return this.render(e)}let o=t.element.classList;for(let n of this.st)n in e||(o.remove(n),this.st.delete(n));for(let n in e){let r=!!e[n];r===this.st.has(n)||this.nt?.has(n)||(r?(o.add(n),this.st.add(n)):(o.remove(n),this.st.delete(n)))}return Jt}});/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ue=class extends Ot{constructor(){super(...arguments),this.tabs=[],this.focusableTabs=[],this.panels=[],this.localize=new Wt(this),this.hasScrollControls=!1,this.active="",this.placement="top",this.activation="auto",this.withoutScrollControls=!1}connectedCallback(){super.connectedCallback(),!!1&&(this.resizeObserver=new ResizeObserver(()=>{this.updateScrollControls()}),this.mutationObserver=new MutationObserver(t=>{t.some(o=>!["aria-labelledby","aria-controls"].includes(o.attributeName))&&setTimeout(()=>this.setAriaLabels());let e=t.filter(o=>o.target.closest("wa-tab-group")===this);if(e.some(o=>o.attributeName==="disabled"))this.syncTabsAndPanels();else if(e.some(o=>o.attributeName==="active")){let n=e.filter(r=>r.attributeName==="active"&&r.target.tagName.toLowerCase()==="wa-tab").map(r=>r.target).find(r=>r.active);n&&n.closest("wa-tab-group")===this&&this.setActiveTab(n)}}),this.updateComplete.then(()=>{this.syncTabsAndPanels(),this.mutationObserver.observe(this,{attributes:!0,childList:!0,subtree:!0}),this.resizeObserver.observe(this.nav);let t=this.getActiveTab()??this.tabs[0];this.active&&(t=this.tabs.find(o=>o.panel===this.active)??t),t&&this.setActiveTab(t,{emitEvents:!1,scroll:!1}),new IntersectionObserver((o,n)=>{o[0].intersectionRatio>0&&(this.activeTab&&["top","bottom"].includes(this.placement)&&Mo(this.activeTab,this.nav,"horizontal","auto"),n.unobserve(o[0].target))}).observe(this.tabGroup)}))}disconnectedCallback(){super.disconnectedCallback(),this.mutationObserver?.disconnect(),this.nav&&this.resizeObserver?.unobserve(this.nav)}getAllTabs(){return[...this.shadowRoot.querySelector('slot[name="nav"]').assignedElements()].filter(e=>e.tagName.toLowerCase()==="wa-tab")}getAllPanels(){return[...this.defaultSlot.assignedElements()].filter(t=>t.tagName.toLowerCase()==="wa-tab-panel")}getActiveTab(){return this.tabs.find(t=>t.active)}handleClick(t){let o=t.target.closest("wa-tab");o?.closest("wa-tab-group")===this&&o!==null&&this.setActiveTab(o,{scrollBehavior:"smooth"})}handleKeyDown(t){let o=t.target.closest("wa-tab");if(o?.closest("wa-tab-group")===this){if(["Enter"," "].includes(t.key)){o!==null&&(this.setActiveTab(o,{scrollBehavior:"smooth"}),t.preventDefault());return}if(["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Home","End"].includes(t.key)){let r=this.tabs.find(a=>a.matches(":focus")),i=this.localize.dir()==="rtl",s=null;if(r?.tagName.toLowerCase()==="wa-tab"){if(t.key==="Home")s=this.focusableTabs[0];else if(t.key==="End")s=this.focusableTabs[this.focusableTabs.length-1];else if(["top","bottom"].includes(this.placement)&&t.key===(i?"ArrowRight":"ArrowLeft")||["start","end"].includes(this.placement)&&t.key==="ArrowUp"){let a=this.tabs.findIndex(l=>l===r);s=this.findNextFocusableTab(a,"backward")}else if(["top","bottom"].includes(this.placement)&&t.key===(i?"ArrowLeft":"ArrowRight")||["start","end"].includes(this.placement)&&t.key==="ArrowDown"){let a=this.tabs.findIndex(l=>l===r);s=this.findNextFocusableTab(a,"forward")}if(!s)return;s.tabIndex=0,s.focus({preventScroll:!0}),this.activation==="auto"?this.setActiveTab(s,{scrollBehavior:"smooth"}):this.tabs.forEach(a=>{a.tabIndex=a===s?0:-1}),["top","bottom"].includes(this.placement)&&Mo(s,this.nav,"horizontal"),t.preventDefault()}}}}findNextFocusableTab(t,e){let o=null,n=e==="forward"?1:-1,r=t+n;for(;t<this.tabs.length;){if(o=this.tabs[r]||null,o===null){e==="forward"?o=this.focusableTabs[0]:o=this.focusableTabs[this.focusableTabs.length-1];break}if(!o.disabled)break;r+=n}return o}handleScrollToStart(){this.nav.scroll({left:this.localize.dir()==="rtl"?this.nav.scrollLeft+this.nav.clientWidth:this.nav.scrollLeft-this.nav.clientWidth,behavior:"smooth"})}handleScrollToEnd(){this.nav.scroll({left:this.localize.dir()==="rtl"?this.nav.scrollLeft-this.nav.clientWidth:this.nav.scrollLeft+this.nav.clientWidth,behavior:"smooth"})}setActiveTab(t,e){if(e={emitEvents:!0,scrollBehavior:"auto",scroll:!0,...e},t.closest("wa-tab-group")===this&&t!==this.activeTab&&!t.disabled){let o=this.activeTab;this.active=t.panel,this.activeTab=t,this.tabs.forEach(n=>{n.active=n===this.activeTab,n.tabIndex=n===this.activeTab?0:-1}),this.panels.forEach(n=>n.active=n.name===this.activeTab?.panel),["top","bottom"].includes(this.placement)&&!e.scroll&&Mo(this.activeTab,this.nav,"horizontal",e.scrollBehavior),e.emitEvents&&(o&&this.dispatchEvent(new da({name:o.panel})),this.dispatchEvent(new ua({name:this.activeTab.panel})))}}setAriaLabels(){this.tabs.forEach(t=>{let e=this.panels.find(o=>o.name===t.panel);e&&(t.setAttribute("aria-controls",e.getAttribute("id")),e.setAttribute("aria-labelledby",t.getAttribute("id")))})}syncTabsAndPanels(){this.tabs=this.getAllTabs(),this.focusableTabs=this.tabs.filter(t=>!t.disabled),this.panels=this.getAllPanels(),this.setAriaLabels(),this.updateComplete.then(()=>this.updateScrollControls())}updateActiveTab(){let t=this.tabs.find(e=>e.panel===this.active);t&&this.setActiveTab(t,{scrollBehavior:"smooth"})}updateScrollControls(){this.withoutScrollControls?this.hasScrollControls=!1:this.hasScrollControls=["top","bottom"].includes(this.placement)&&this.nav.scrollWidth>this.nav.clientWidth+1}render(){let t=this.hasUpdated?this.localize.dir()==="rtl":this.dir==="rtl";return nt`
      <div
        part="base tab-group"
        class=${_t({"tab-group":!0,"tab-group-top":this.placement==="top","tab-group-bottom":this.placement==="bottom","tab-group-start":this.placement==="start","tab-group-end":this.placement==="end","tab-group-has-scroll-controls":this.hasScrollControls})}
        @click=${this.handleClick}
        @keydown=${this.handleKeyDown}
      >
        <div class="nav-container" part="nav">
          ${this.hasScrollControls?nt`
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

          ${this.hasScrollControls?nt`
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
    `}};ue.css=Oa;m([ct(".tab-group")],ue.prototype,"tabGroup",2);m([ct(".body slot")],ue.prototype,"defaultSlot",2);m([ct(".nav")],ue.prototype,"nav",2);m([Nt()],ue.prototype,"hasScrollControls",2);m([S({reflect:!0})],ue.prototype,"active",2);m([S()],ue.prototype,"placement",2);m([S()],ue.prototype,"activation",2);m([S({attribute:"without-scroll-controls",type:Boolean})],ue.prototype,"withoutScrollControls",2);m([pt("active")],ue.prototype,"updateActiveTab",1);m([pt("withoutScrollControls",{waitUntilFirstUpdate:!0})],ue.prototype,"updateScrollControls",1);ue=m([At("wa-tab-group")],ue);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ja=dt`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Tp=0,uo=class extends Ot{constructor(){super(...arguments),this.attrId=++Tp,this.componentId=`wa-tab-panel-${this.attrId}`,this.name="",this.active=!1,this.role="tabpanel"}connectedCallback(){super.connectedCallback(),this.id=(this.id||"").length>0?this.id:this.componentId}handleActiveChange(){this.setAttribute("aria-hidden",this.active?"false":"true")}render(){return nt`
      <div
        part="base tab-panel"
        class=${_t({"tab-panel":!0,"tab-panel-active":this.active})}
      >
        <slot></slot>
      </div>
    `}};uo.css=ja;m([S({reflect:!0})],uo.prototype,"name",2);m([S({type:Boolean,reflect:!0})],uo.prototype,"active",2);m([S({reflect:!0})],uo.prototype,"role",2);m([pt("active")],uo.prototype,"handleActiveChange",1);uo=m([At("wa-tab-panel")],uo);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Wa=dt`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Rp=0,ge=class extends Ot{constructor(){super(...arguments),this.attrId=++Rp,this.componentId=`wa-tab-${this.attrId}`,this.panel="",this.active=!1,this.disabled=!1,this.tabIndex=0,this.slot="nav",this.role="tab"}handleActiveChange(){this.setAttribute("aria-selected",this.active?"true":"false")}handleDisabledChange(){this.setAttribute("aria-disabled",this.disabled?"true":"false"),this.disabled&&!this.active?this.tabIndex=-1:this.tabIndex=0}render(){return this.id=this.id?.length>0?this.id:this.componentId,nt`
      <div
        part="base tab"
        class=${_t({tab:!0,"tab-active":this.active})}
      >
        <slot></slot>
      </div>
    `}};ge.css=Wa;m([ct(".tab")],ge.prototype,"tab",2);m([S({reflect:!0})],ge.prototype,"panel",2);m([S({type:Boolean,reflect:!0})],ge.prototype,"active",2);m([S({type:Boolean,reflect:!0})],ge.prototype,"disabled",2);m([S({type:Number,reflect:!0})],ge.prototype,"tabIndex",2);m([S({reflect:!0})],ge.prototype,"slot",2);m([S({reflect:!0})],ge.prototype,"role",2);m([pt("active")],ge.prototype,"handleActiveChange",1);m([pt("disabled")],ge.prototype,"handleDisabledChange",1);ge=m([At("wa-tab")],ge);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ir=()=>({checkValidity(t){let e=t.input,o={message:"",isValid:!0,invalidKeys:[]};if(!e)return o;let n=!0;if("checkValidity"in e&&(n=e.checkValidity()),n)return o;if(o.isValid=!1,"validationMessage"in e&&(o.message=e.validationMessage),!("validity"in e))return o.invalidKeys.push("customError"),o;for(let r in e.validity){if(r==="valid")continue;let i=r;e.validity[i]&&o.invalidKeys.push(i)}return o}});/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Br=class extends Event{constructor(){super("wa-invalid",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Op=()=>({observedAttributes:["custom-error"],checkValidity(t){let e={message:"",isValid:!0,invalidKeys:[]};return t.customError&&(e.message=t.customError,e.isValid=!1,e.invalidKeys=["customError"]),e}}),Gt=class extends Ot{constructor(){super(),this.name=null,this.disabled=!1,this.required=!1,this.assumeInteractionOn=["input"],this.validators=[],this.valueHasChanged=!1,this.hasInteracted=!1,this.customError=null,this.emittedEvents=[],this.emitInvalid=t=>{t.target===this&&(this.hasInteracted=!0,this.dispatchEvent(new Br))},this.handleInteraction=t=>{let e=this.emittedEvents;e.includes(t.type)||e.push(t.type),e.length===this.assumeInteractionOn?.length&&(this.hasInteracted=!0)},"addEventListener"in this&&this.addEventListener("invalid",this.emitInvalid)}static get validators(){return[Op()]}static get observedAttributes(){let t=new Set(super.observedAttributes||[]);for(let e of this.validators)if(e.observedAttributes)for(let o of e.observedAttributes)t.add(o);return[...t]}connectedCallback(){super.connectedCallback(),this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>{this.updateValidity()}):this.updateValidity(),this.assumeInteractionOn.forEach(t=>{this.addEventListener?.(t,this.handleInteraction)})}firstUpdated(...t){super.firstUpdated(...t),this.updateValidity()}willUpdate(t){if(!!1&&t.has("customError")&&(this.customError||(this.customError=null),this.setCustomValidity(this.customError||"")),t.has("value")||t.has("disabled")||t.has("defaultValue")){let e=this.value;this.updateFormValue(e)}t.has("disabled")&&(this.customStates.set("disabled",this.disabled),(this.hasAttribute("disabled")||!!1&&!this.matches(":disabled"))&&this.toggleAttribute("disabled",this.disabled)),super.willUpdate(t),this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>this.updateValidity()):this.updateValidity()}updateFormValue(t){if(Array.isArray(t)){if(this.name){let e=new FormData;for(let o of t)e.append(this.name,o);this.setValue(e,e)}}else this.setValue(t,t)}get labels(){return this.internals.labels}getForm(){return this.internals.form}set form(t){t?this.setAttribute("form",t):this.removeAttribute("form")}get form(){return this.internals.form}get validity(){return this.internals.validity}get willValidate(){return this.internals.willValidate}get validationMessage(){return this.internals.validationMessage}checkValidity(){return this.updateValidity(),this.internals.checkValidity()}reportValidity(){return this.updateValidity(),this.hasInteracted=!0,this.internals.reportValidity()}get validationTarget(){return this.input||void 0}setValidity(...t){let e=t[0],o=t[1],n=t[2];n||(n=this.validationTarget),this.internals.setValidity(e,o,n||void 0),this.requestUpdate("validity"),this.setCustomStates()}setCustomStates(){let t=!!this.required,e=this.internals.validity.valid,o=this.hasInteracted;this.customStates.set("required",t),this.customStates.set("optional",!t),this.customStates.set("invalid",!e),this.customStates.set("valid",e),this.customStates.set("user-invalid",!e&&o),this.customStates.set("user-valid",e&&o)}setCustomValidity(t){if(!t){this.customError=null,this.setValidity({});return}this.customError=t,this.setValidity({customError:!0},t,this.validationTarget)}formResetCallback(){this.resetValidity(),this.hasInteracted=!1,this.valueHasChanged=!1,this.emittedEvents=[],this.updateValidity()}formDisabledCallback(t){this.disabled=t,this.updateValidity()}formStateRestoreCallback(t,e){this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>{this.value=t,e==="restore"&&this.resetValidity(),this.updateValidity()}):(this.value=t,e==="restore"&&this.resetValidity(),this.updateValidity())}setValue(...t){let[e,o]=t;this.internals.setFormValue(e,o)}get allValidators(){let t=this.constructor.validators||[],e=this.validators||[];return[...t,...e]}resetValidity(){this.setCustomValidity(""),this.setValidity({})}updateValidity(){if(this.disabled||this.hasAttribute("disabled")||!this.willValidate){this.resetValidity();return}let t=this.allValidators;if(!t?.length)return;let e={customError:!!this.customError},o=this.validationTarget||this.input||void 0,n="";for(let r of t){let{isValid:i,message:s,invalidKeys:a}=r.checkValidity(this);i||(n||(n=s),a?.length>=0&&a.forEach(l=>e[l]=!0))}n||(n=this.validationMessage),this.setValidity(e,n,o)}};Gt.formAssociated=!0;m([S({reflect:!0})],Gt.prototype,"name",2);m([S({type:Boolean})],Gt.prototype,"disabled",2);m([S({state:!0,attribute:!1})],Gt.prototype,"valueHasChanged",2);m([S({state:!0,attribute:!1})],Gt.prototype,"hasInteracted",2);m([S({attribute:"custom-error",reflect:!0})],Gt.prototype,"customError",2);m([S({attribute:!1,state:!0,type:Object})],Gt.prototype,"validity",1);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var qa={small:"s",medium:"m",large:"l"},Ua=new Set;function _e(t,e){e in qa&&!Ua.has(`${t}:${e}`)&&(Ua.add(`${t}:${e}`),console.warn(`[${t}] size="${e}" is deprecated. Use size="${qa[e]}" instead. The long-form value will be removed in the next major version.`))}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var po=class{constructor(t,...e){this.slotNames=[],this.handleSlotChange=o=>{let n=o.target;(this.slotNames.includes("[default]")&&!n.name||n.name&&this.slotNames.includes(n.name))&&this.host.requestUpdate()},(this.host=t).addController(this),this.slotNames=e}hasDefaultSlot(){return this.host.childNodes?[...this.host.childNodes].some(t=>{if(t.nodeType===Node.TEXT_NODE&&t.textContent.trim()!=="")return!0;if(t.nodeType===Node.ELEMENT_NODE){let e=t;if(e.tagName.toLowerCase()==="wa-visually-hidden")return!1;if(!e.hasAttribute("slot"))return!0}return!1}):!1}hasNamedSlot(t){return this.host.querySelector?.(`:scope > [slot="${t}"]`)!==null}test(t,e){return e&&this.host.didSSR&&!this.host.hasUpdated?!!this.host[e]:t==="[default]"?this.hasDefaultSlot():this.hasNamedSlot(t)}hostConnected(){let t=this.host.shadowRoot;t&&"addEventListener"in t&&t.addEventListener("slotchange",this.handleSlotChange)}hostDisconnected(){let t=this.host.shadowRoot;t&&"removeEventListener"in t&&t.removeEventListener("slotchange",this.handleSlotChange)}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ze=dt`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ga=dt`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Nr=dt`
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
 */var ae=t=>t??Rt;/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Xa=Symbol.for(""),_p=t=>{if(t?.r===Xa)return t?._$litStatic$};var Xi=(t,...e)=>({_$litStatic$:e.reduce((o,n,r)=>o+(i=>{if(i._$litStatic$!==void 0)return i._$litStatic$;throw Error(`Value passed to 'literal' function must be a 'literal' result: ${i}. Use 'unsafeStatic' to pass non-literal values, but
            take care to ensure page security.`)})(n)+t[r+1],t[0]),r:Xa}),Ya=new Map,Ki=t=>(e,...o)=>{let n=o.length,r,i,s=[],a=[],l,c=0,d=!1;for(;c<n;){for(l=e[c];c<n&&(i=o[c],(r=_p(i))!==void 0);)l+=r+e[++c],d=!0;c!==n&&a.push(i),s.push(l),c++}if(c===n&&s.push(e[n]),d){let p=s.join("$$lit$$");(e=Ya.get(p))===void 0&&(s.raw=s,Ya.set(p,e=s)),o=a}return t(e,...o)},Dr=Ki(nt),J0=Ki(Ea),Q0=Ki($a);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var yt=class extends Gt{constructor(){super(...arguments),this.assumeInteractionOn=["click"],this.hasSlotController=new po(this,"[default]","start","end"),this.localize=new Wt(this),this.invalid=!1,this.isIconButton=!1,this.title="",this.variant="neutral",this.appearance="accent",this.size="m",this.withCaret=!1,this.withStart=!1,this.withEnd=!1,this.disabled=!1,this.loading=!1,this.pill=!1,this.type="button"}static get validators(){return[...super.validators,Ir()]}handleSizeChange(){_e(this.localName,this.size)}constructLightDOMButton(){let t=document.createElement("button");for(let e of this.attributes)e.name!=="style"&&t.setAttribute(e.name,e.value);return t.type=this.type,t.style.position="absolute !important",t.style.width="0 !important",t.style.height="0 !important",t.style.clipPath="inset(50%) !important",t.style.overflow="hidden !important",t.style.whiteSpace="nowrap !important",this.name&&(t.name=this.name),t.value=this.value||"",t}handleClick(t){if(this.disabled||this.loading){t.preventDefault(),t.stopImmediatePropagation();return}if(this.type!=="submit"&&this.type!=="reset"||!this.getForm())return;let o=!1,n=()=>{if(o||(o=!0,window.removeEventListener("click",r),t.defaultPrevented))return;let i=this.constructLightDOMButton();this.parentElement?.append(i),i.click(),i.remove()},r=i=>{i===t&&n()};window.addEventListener("click",r),setTimeout(n)}handleInvalid(){this.dispatchEvent(new Br)}handleLabelSlotChange(){let t=this.labelSlot.assignedNodes({flatten:!0}),e=!1,o=!1,n=!1,r=!1;[...t].forEach(i=>{if(i.nodeType===Node.ELEMENT_NODE){let s=i;s.localName==="wa-icon"?(o=!0,e||(e=s.label!==void 0)):r=!0}else i.nodeType===Node.TEXT_NODE&&(i.textContent?.trim()||"").length>0&&(n=!0)}),this.isIconButton=o&&!n&&!r,this.customStates.set("icon-button",this.isIconButton),this.isIconButton&&!e&&console.warn('Icon buttons must have a label for screen readers. Add <wa-icon label="..."> to remove this warning.',this)}isButton(){return!this.href}isLink(){return!!this.href}handleDisabledChange(){this.customStates.set("disabled",this.disabled),this.updateValidity()}handleHrefChange(){this.customStates.set("link",this.isLink())}handleLoadingChange(){this.customStates.set("loading",this.loading)}setValue(...t){}click(){this.button.click()}focus(t){this.button.focus(t)}blur(){this.button.blur()}render(){let t=this.isLink(),e=t?Xi`a`:Xi`button`;return Dr`
      <${e}
        part="base button"
        class=${_t({button:!0,caret:this.withCaret,disabled:this.disabled,loading:this.loading,rtl:this.localize.dir()==="rtl","has-label":this.hasSlotController.test("[default]"),"has-start":this.hasSlotController.test("start","withStart"),"has-end":this.hasSlotController.test("end","withEnd"),"is-icon-button":this.isIconButton})}
        ?disabled=${ae(t?void 0:this.disabled)}
        type=${ae(t?void 0:this.type)}
        title=${this.title}
        name=${ae(t?void 0:this.name)}
        value=${ae(t?void 0:this.value)}
        href=${ae(t?this.href:void 0)}
        target=${ae(t?this.target:void 0)}
        download=${ae(t?this.download:void 0)}
        rel=${ae(t&&this.rel?this.rel:void 0)}
        role=${ae(t?void 0:"button")}
        aria-disabled=${ae(t&&this.disabled?"true":void 0)}
        aria-busy=${this.loading?"true":"false"}
        tabindex=${this.disabled?"-1":"0"}
        @invalid=${this.isButton()?this.handleInvalid:null}
        @click=${this.handleClick}
      >
        <slot name="start" part="start" class="start"></slot>
        <slot part="label" class="label" @slotchange=${this.handleLabelSlotChange}></slot>
        <slot name="end" part="end" class="end"></slot>
        ${this.withCaret?Dr`
                <wa-icon part="caret" class="caret" library="system" name="chevron-down" variant="solid"></wa-icon>
              `:""}
        ${this.loading?Dr`<wa-spinner part="spinner"></wa-spinner>`:""}
      </${e}>
    `}};yt.shadowRootOptions={...Gt.shadowRootOptions,delegatesFocus:!0};yt.css=[Ga,Nr,ze];m([ct(".button")],yt.prototype,"button",2);m([ct("slot:not([name])")],yt.prototype,"labelSlot",2);m([Nt()],yt.prototype,"invalid",2);m([Nt()],yt.prototype,"isIconButton",2);m([S()],yt.prototype,"title",2);m([S({reflect:!0})],yt.prototype,"variant",2);m([S({reflect:!0})],yt.prototype,"appearance",2);m([S({reflect:!0})],yt.prototype,"size",2);m([pt("size")],yt.prototype,"handleSizeChange",1);m([S({attribute:"with-caret",type:Boolean,reflect:!0})],yt.prototype,"withCaret",2);m([S({attribute:"with-start",type:Boolean})],yt.prototype,"withStart",2);m([S({attribute:"with-end",type:Boolean})],yt.prototype,"withEnd",2);m([S({type:Boolean})],yt.prototype,"disabled",2);m([S({type:Boolean,reflect:!0})],yt.prototype,"loading",2);m([S({type:Boolean,reflect:!0})],yt.prototype,"pill",2);m([S()],yt.prototype,"type",2);m([S({reflect:!0})],yt.prototype,"name",2);m([S({reflect:!0})],yt.prototype,"value",2);m([S({reflect:!0})],yt.prototype,"href",2);m([S()],yt.prototype,"target",2);m([S()],yt.prototype,"rel",2);m([S()],yt.prototype,"download",2);m([S({attribute:"formaction"})],yt.prototype,"formAction",2);m([S({attribute:"formenctype"})],yt.prototype,"formEnctype",2);m([S({attribute:"formmethod"})],yt.prototype,"formMethod",2);m([S({attribute:"formnovalidate",type:Boolean})],yt.prototype,"formNoValidate",2);m([S({attribute:"formtarget"})],yt.prototype,"formTarget",2);m([pt("disabled",{waitUntilFirstUpdate:!0})],yt.prototype,"handleDisabledChange",1);m([pt("href")],yt.prototype,"handleHrefChange",1);m([pt("loading",{waitUntilFirstUpdate:!0})],yt.prototype,"handleLoadingChange",1);yt=m([At("wa-button")],yt);yt.disableWarning?.("change-in-update");/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ka=dt`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Zi=class extends Ot{constructor(){super(...arguments),this.localize=new Wt(this)}render(){return nt`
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
    `}};Zi.css=Ka;Zi=m([At("wa-spinner")],Zi);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Za=class extends Event{constructor(){super("wa-error",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ja=class extends Event{constructor(){super("wa-load",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Qa=dt`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ji="",Qi="";function ho(){return Ji||(Ji=document.querySelector("[data-fa-family]")?.getAttribute("data-fa-family")||"classic"),Ji}function In(){return Qi||(Qi=document.querySelector("[data-fa-variant]")?.getAttribute("data-fa-variant")||"solid"),Qi}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var zp="",ts="";function tl(){return zp.replace(/\/$/,"")}function Pp(t){ts=t}function el(){if(!ts){let t=document.querySelector("[data-fa-kit-code]");t&&Pp(t.getAttribute("data-fa-kit-code")||"")}return ts}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ol="7.3.0";function es(t,e,o){let n="solid";return e==="chisel"&&(n="chisel-regular"),e==="etch"&&(n="etch-solid"),e==="graphite"&&(n="graphite-thin"),e==="jelly"&&(n="jelly-regular",o==="duo-regular"&&(n="jelly-duo-regular"),o==="fill-regular"&&(n="jelly-fill-regular")),e==="jelly-duo"&&(n="jelly-duo-regular"),e==="jelly-fill"&&(n="jelly-fill-regular"),e==="notdog"&&(o==="solid"&&(n="notdog-solid"),o==="duo-solid"&&(n="notdog-duo-solid")),e==="notdog-duo"&&(n="notdog-duo-solid"),e==="slab"&&((o==="solid"||o==="regular")&&(n="slab-regular"),o==="press-regular"&&(n="slab-press-regular")),e==="slab-press"&&(n="slab-press-regular"),e==="slab-duo"&&(n="slab-duo-regular"),e==="slab-press-duo"&&(n="slab-press-duo-regular"),e==="thumbprint"&&(n="thumbprint-light"),e==="utility"&&(n="utility-semibold"),e==="utility-duo"&&(n="utility-duo-semibold"),e==="utility-fill"&&(n="utility-fill-semibold"),e==="whiteboard"&&(n="whiteboard-semibold"),e==="mosaic"&&(n="mosaic-solid"),e==="pixel"&&(n="pixel-regular"),e==="vellum"&&(n="vellum-solid"),e==="classic"&&(o==="thin"&&(n="thin"),o==="light"&&(n="light"),o==="regular"&&(n="regular"),o==="solid"&&(n="solid")),e==="duotone"&&(o==="thin"&&(n="duotone-thin"),o==="light"&&(n="duotone-light"),o==="regular"&&(n="duotone-regular"),o==="solid"&&(n="duotone")),e==="sharp"&&(o==="thin"&&(n="sharp-thin"),o==="light"&&(n="sharp-light"),o==="regular"&&(n="sharp-regular"),o==="solid"&&(n="sharp-solid")),e==="sharp-duotone"&&(o==="thin"&&(n="sharp-duotone-thin"),o==="light"&&(n="sharp-duotone-light"),o==="regular"&&(n="sharp-duotone-regular"),o==="solid"&&(n="sharp-duotone-solid")),e==="brands"&&(n="brands"),n}function Fp(t,e,o){let n=es(t,e,o),r=tl();if(r)return`${r}/${n}/${t}.svg`;let i=el();return i.length>0?`https://ka-p.fontawesome.com/releases/v${ol}/svgs/${n}/${t}.svg?token=${encodeURIComponent(i)}`:`https://ka-f.fontawesome.com/releases/v${ol}/svgs/${n}/${t}.svg`}var Ip={name:"default",resolver:(t,e,o)=>Fp(t,e||ho(),o||In()),mutator:(t,e)=>{if(t.hasAttribute("fill")||t.setAttribute("fill","currentColor"),e&&!t.hasAttribute("data-duotone-initialized")){let o=e.family||ho(),{variant:n}=e;if(o==="duotone"||o==="sharp-duotone"||o==="notdog-duo"||o==="notdog"&&n==="duo-solid"||o==="jelly-duo"||o==="jelly"&&n==="duo-regular"||o==="utility-duo"||o==="slab-duo"||o==="slab-press-duo"||o==="thumbprint"){let r=[...t.querySelectorAll("path")],i=r.find(a=>!a.hasAttribute("opacity")),s=r.find(a=>a.hasAttribute("opacity"));if(!i||!s)return;if(i.setAttribute("data-duotone-primary",""),s.setAttribute("data-duotone-secondary",""),e.swapOpacity&&i&&s){let a=s.getAttribute("opacity")||"0.4";i.style.setProperty("--path-opacity",a),s.style.setProperty("--path-opacity","1")}t.setAttribute("data-duotone-initialized","")}}}},nl=Ip;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var rl={};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Bp(t){return`data:image/svg+xml,${encodeURIComponent(t)}`}var Bn={solid:{"align-center":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M352 64c0-17.7-14.3-32-32-32L128 32c-17.7 0-32 14.3-32 32s14.3 32 32 32l192 0c17.7 0 32-14.3 32-32zm96 128c0-17.7-14.3-32-32-32L32 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32zM0 448c0 17.7 14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 416c-17.7 0-32 14.3-32 32zM352 320c0-17.7-14.3-32-32-32l-192 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l192 0c17.7 0 32-14.3 32-32z"/></svg>',"align-justify":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M448 64c0-17.7-14.3-32-32-32L32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l384 0c17.7 0 32-14.3 32-32zm0 256c0-17.7-14.3-32-32-32L32 288c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32zM0 192c0 17.7 14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 160c-17.7 0-32 14.3-32 32zM448 448c0-17.7-14.3-32-32-32L32 416c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32z"/></svg>',"align-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M288 64c0 17.7-14.3 32-32 32L32 96C14.3 96 0 81.7 0 64S14.3 32 32 32l224 0c17.7 0 32 14.3 32 32zm0 256c0 17.7-14.3 32-32 32L32 352c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32zM0 192c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 224c-17.7 0-32-14.3-32-32zM448 448c0 17.7-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"/></svg>',"align-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M448 64c0 17.7-14.3 32-32 32L192 96c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32zm0 256c0 17.7-14.3 32-32 32l-224 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32zM0 192c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 224c-17.7 0-32-14.3-32-32zM448 448c0 17.7-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"/></svg>',"arrow-down":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M169.4 502.6c12.5 12.5 32.8 12.5 45.3 0l160-160c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L224 402.7 224 32c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 370.7-105.4-105.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l160 160z"/></svg>',"arrow-up":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M214.6 9.4c-12.5-12.5-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L160 109.3 160 480c0 17.7 14.3 32 32 32s32-14.3 32-32l0-370.7 105.4 105.4c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-160-160z"/></svg>',"arrow-up-right-from-square":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M320 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l82.7 0-201.4 201.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L448 109.3 448 192c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160c0-17.7-14.3-32-32-32L320 0zM80 96C35.8 96 0 131.8 0 176L0 432c0 44.2 35.8 80 80 80l256 0c44.2 0 80-35.8 80-80l0-80c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 80c0 8.8-7.2 16-16 16L80 448c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l80 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L80 96z"/></svg>',backward:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M236.3 107.1C247.9 96 265 92.9 279.7 99.2C294.4 105.5 304 120 304 136L304 272.3L476.3 107.2C487.9 96 505 92.9 519.7 99.2C534.4 105.5 544 120 544 136L544 504C544 520 534.4 534.5 519.7 540.8C505 547.1 487.9 544 476.3 532.9L304 367.7L304 504C304 520 294.4 534.5 279.7 540.8C265 547.1 247.9 544 236.3 532.9L44.3 348.9C36.5 341.3 32 330.9 32 320C32 309.1 36.5 298.7 44.3 291.1L236.3 107.1z"/></svg>',"backward-step":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M491 100.8C478.1 93.8 462.3 94.5 450 102.6L192 272.1L192 128C192 110.3 177.7 96 160 96C142.3 96 128 110.3 128 128L128 512C128 529.7 142.3 544 160 544C177.7 544 192 529.7 192 512L192 367.9L450 537.5C462.3 545.6 478 546.3 491 539.3C504 532.3 512 518.8 512 504.1L512 136.1C512 121.4 503.9 107.9 491 100.9z"/></svg>',bars:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2026 Fonticons, Inc. --><path d="M0 96C0 78.3 14.3 64 32 64l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 128C14.3 128 0 113.7 0 96zM0 256c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32zM448 416c0 17.7-14.3 32-32 32L32 448c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"/></svg>',"angles-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M77.3 256 214.7 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256zm192 0L406.7 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L269.3 256z"/></svg>',"angles-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M434.7 256 297.3 118.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l160 160c12.5 12.5 12.5 32.8 0 45.3l-160 160c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L434.7 256zm-192 0L105.3 118.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l160 160c12.5 12.5 12.5 32.8 0 45.3l-160 160c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L242.7 256z"/></svg>',bold:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l32 0 0 320-32 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l224 0c70.7 0 128-57.3 128-128 0-46.5-24.8-87.3-62-109.7 18.7-22.3 30-51 30-82.3 0-70.7-57.3-128-128-128L32 32zM288 160c0 35.3-28.7 64-64 64l-96 0 0-128 96 0c35.3 0 64 28.7 64 64zM128 416l0-128 128 0c35.3 0 64 28.7 64 64s-28.7 64-64 64l-128 0z"/></svg>',check:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M434.8 70.1c14.3 10.4 17.5 30.4 7.1 44.7l-256 352c-5.5 7.6-14 12.3-23.4 13.1s-18.5-2.7-25.1-9.3l-128-128c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l101.5 101.5 234-321.7c10.4-14.3 30.4-17.5 44.7-7.1z"/></svg>',"chevron-down":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M201.4 406.6c12.5 12.5 32.8 12.5 45.3 0l192-192c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L224 338.7 54.6 169.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l192 192z"/></svg>',"chevron-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M9.4 233.4c-12.5 12.5-12.5 32.8 0 45.3l192 192c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256 246.6 86.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-192 192z"/></svg>',"chevron-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M311.1 233.4c12.5 12.5 12.5 32.8 0 45.3l-192 192c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L243.2 256 73.9 86.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l192 192z"/></svg>',circle:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z"/></svg>',"closed-captioning":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M64 192C64 156.7 92.7 128 128 128L512 128C547.3 128 576 156.7 576 192L576 448C576 483.3 547.3 512 512 512L128 512C92.7 512 64 483.3 64 448L64 192zM216 272L248 272C252.4 272 256 275.6 256 280C256 293.3 266.7 304 280 304C293.3 304 304 293.3 304 280C304 249.1 278.9 224 248 224L216 224C185.1 224 160 249.1 160 280L160 360C160 390.9 185.1 416 216 416L248 416C278.9 416 304 390.9 304 360C304 346.7 293.3 336 280 336C266.7 336 256 346.7 256 360C256 364.4 252.4 368 248 368L216 368C211.6 368 208 364.4 208 360L208 280C208 275.6 211.6 272 216 272zM384 280C384 275.6 387.6 272 392 272L424 272C428.4 272 432 275.6 432 280C432 293.3 442.7 304 456 304C469.3 304 480 293.3 480 280C480 249.1 454.9 224 424 224L392 224C361.1 224 336 249.1 336 280L336 360C336 390.9 361.1 416 392 416L424 416C454.9 416 480 390.9 480 360C480 346.7 469.3 336 456 336C442.7 336 432 346.7 432 360C432 364.4 428.4 368 424 368L392 368C387.6 368 384 364.4 384 360L384 280z"/></svg>',"closed-captioning-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M39 39.1C48.4 29.7 63.6 29.7 72.9 39.1L161.8 128L512 128C547.3 128 576 156.7 576 192L576 448C576 473.5 561.1 495.4 539.6 505.8L601 567.1C610.4 576.5 610.4 591.7 601 601C591.6 610.3 576.4 610.4 567.1 601L39 73.1C29.7 63.7 29.7 48.5 39 39.1zM384 350.1L384 279.9C384 275.5 387.6 271.9 392 271.9L424 271.9C428.4 271.9 432 275.5 432 279.9C432 293.2 442.7 303.9 456 303.9C469.3 303.9 480 293.2 480 279.9C480 249 454.9 223.9 424 223.9L392 223.9C361.1 223.9 336 249 336 279.9L336 302.1L384 350.1zM445.5 411.6C465.7 403.2 480 383.2 480 359.9C480 346.6 469.3 335.9 456 335.9C442.7 335.9 432 346.6 432 359.9C432 364.3 428.4 367.9 424 367.9L401.8 367.9L445.5 411.6zM162.3 264.1C160.8 269.1 160 274.5 160 280L160 360C160 390.9 185.1 416 216 416L248 416C266.1 416 282.1 407.5 292.4 394.2L410.2 512L128 512C92.7 512 64 483.3 64 448L64 192C64 184.2 65.4 176.7 68 169.8L162.3 264.1zM256.1 357.9C256 358.6 256 359.3 256 360C256 364.4 252.4 368 248 368L216 368C211.6 368 208 364.4 208 360L208 309.8L256.1 357.9z"/></svg>',code:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M360.8 1.2c-17-4.9-34.7 5-39.6 22l-128 448c-4.9 17 5 34.7 22 39.6s34.7-5 39.6-22l128-448c4.9-17-5-34.7-22-39.6zm64.6 136.1c-12.5 12.5-12.5 32.8 0 45.3l73.4 73.4-73.4 73.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l96-96c12.5-12.5 12.5-32.8 0-45.3l-96-96c-12.5-12.5-32.8-12.5-45.3 0zm-274.7 0c-12.5-12.5-32.8-12.5-45.3 0l-96 96c-12.5 12.5-12.5 32.8 0 45.3l96 96c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256 150.6 182.6c12.5-12.5 12.5-32.8 0-45.3z"/></svg>',compress:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M160 64c0-17.7-14.3-32-32-32S96 46.3 96 64l0 64-64 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l96 0c17.7 0 32-14.3 32-32l0-96zM32 320c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0 0 64c0 17.7 14.3 32 32 32s32-14.3 32-32l0-96c0-17.7-14.3-32-32-32l-96 0zM352 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 96c0 17.7 14.3 32 32 32l96 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-64 0 0-64zM320 320c-17.7 0-32 14.3-32 32l0 96c0 17.7 14.3 32 32 32s32-14.3 32-32l0-64 64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-96 0z"/></svg>',ellipsis:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.3.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M96 320C96 289.1 121.1 264 152 264C182.9 264 208 289.1 208 320C208 350.9 182.9 376 152 376C121.1 376 96 350.9 96 320zM264 320C264 289.1 289.1 264 320 264C350.9 264 376 289.1 376 320C376 350.9 350.9 376 320 376C289.1 376 264 350.9 264 320zM488 264C518.9 264 544 289.1 544 320C544 350.9 518.9 376 488 376C457.1 376 432 350.9 432 320C432 289.1 457.1 264 488 264z"/></svg>',"ellipsis-vertical":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M320 208C289.1 208 264 182.9 264 152C264 121.1 289.1 96 320 96C350.9 96 376 121.1 376 152C376 182.9 350.9 208 320 208zM320 432C350.9 432 376 457.1 376 488C376 518.9 350.9 544 320 544C289.1 544 264 518.9 264 488C264 457.1 289.1 432 320 432zM376 320C376 350.9 350.9 376 320 376C289.1 376 264 350.9 264 320C264 289.1 289.1 264 320 264C350.9 264 376 289.1 376 320z"/></svg>',eraser:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M178.5 416l123 0 65.3-65.3-173.5-173.5-126.7 126.7 112 112zM224 480l-45.5 0c-17 0-33.3-6.7-45.3-18.7L17 345C6.1 334.1 0 319.4 0 304s6.1-30.1 17-41L263 17C273.9 6.1 288.6 0 304 0s30.1 6.1 41 17L527 199c10.9 10.9 17 25.6 17 41s-6.1 30.1-17 41l-135 135 120 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-288 0z"/></svg>',expand:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 96C110.3 96 96 110.3 96 128L96 224C96 241.7 110.3 256 128 256C145.7 256 160 241.7 160 224L160 160L224 160C241.7 160 256 145.7 256 128C256 110.3 241.7 96 224 96L128 96zM160 416C160 398.3 145.7 384 128 384C110.3 384 96 398.3 96 416L96 512C96 529.7 110.3 544 128 544L224 544C241.7 544 256 529.7 256 512C256 494.3 241.7 480 224 480L160 480L160 416zM416 96C398.3 96 384 110.3 384 128C384 145.7 398.3 160 416 160L480 160L480 224C480 241.7 494.3 256 512 256C529.7 256 544 241.7 544 224L544 128C544 110.3 529.7 96 512 96L416 96zM544 416C544 398.3 529.7 384 512 384C494.3 384 480 398.3 480 416L480 480L416 480C398.3 480 384 494.3 384 512C384 529.7 398.3 544 416 544L512 544C529.7 544 544 529.7 544 512L544 416z"/></svg>',eyedropper:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M341.6 29.2l-101.6 101.6-9.4-9.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-9.4-9.4 101.6-101.6c39-39 39-102.2 0-141.1s-102.2-39-141.1 0zM55.4 323.3c-15 15-23.4 35.4-23.4 56.6l0 42.4-26.6 39.9c-8.5 12.7-6.8 29.6 4 40.4s27.7 12.5 40.4 4l39.9-26.6 42.4 0c21.2 0 41.6-8.4 56.6-23.4l109.4-109.4-45.3-45.3-109.4 109.4c-3 3-7.1 4.7-11.3 4.7l-36.1 0 0-36.1c0-4.2 1.7-8.3 4.7-11.3l109.4-109.4-45.3-45.3-109.4 109.4z"/></svg>',"fill-drip":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M309.7 71.6l-64.4 64.4 33.4 33.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0l-33.4-33.4-96.4 96.4c-2.9 2.9-5.1 6.5-6.3 10.3l321.5 0 53.7-53.7c4.9-4.9 7.6-11.5 7.6-18.3s-2.7-13.5-7.6-18.3L346.3 71.6C341.5 66.7 334.9 64 328 64s-13.5 2.7-18.3 7.6zM58.3 232.4l96.4-96.4-49.4-49.4c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0L200 90.7 264.4 26.3C281.3 9.5 304.1 0 328 0s46.7 9.5 63.6 26.3L517.7 152.4C534.5 169.3 544 192.1 544 216s-9.5 46.7-26.3 63.6L311.6 485.7C294.7 502.5 271.9 512 248 512s-46.7-9.5-63.6-26.3L58.3 359.6C41.5 342.7 32 319.9 32 296s9.5-46.7 26.3-63.6zM512 544c-35.3 0-64-28.7-64-64 0-25.2 32.6-79.6 51.2-108.7 6-9.4 19.5-9.4 25.5 0 18.7 29.1 51.2 83.5 51.2 108.7 0 35.3-28.7 64-64 64z"/></svg>',film:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 96C0 60.7 28.7 32 64 32l320 0c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96zM48 368l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0c-8.8 0-16 7.2-16 16zm304-16c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0zM48 240l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0c-8.8 0-16 7.2-16 16zm304-16c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0zM48 112l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16L64 96c-8.8 0-16 7.2-16 16zM352 96c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0z"/></svg>',filter:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 64C19.1 64 7.4 71.8 2.4 83.8S.2 109.5 9.4 118.6L192 301.3 192 416c0 8.5 3.4 16.6 9.4 22.6l64 64c9.2 9.2 22.9 11.9 34.9 6.9S320 492.9 320 480l0-178.7 182.6-182.6c9.2-9.2 11.9-22.9 6.9-34.9S492.9 64 480 64L32 64z"/></svg>',font:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M285.1 50.7C279.9 39.3 268.5 32 256 32s-23.9 7.3-29.1 18.7L59.5 416 48 416c-17.7 0-32 14.3-32 32s14.3 32 32 32l88 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-6.1 0 22-48 208.3 0 22 48-6.1 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l88 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-11.5 0-167.4-365.3zM330.8 304L181.2 304 256 140.8 330.8 304z"/></svg>',forward:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M403.7 107.1C392.1 96 375 92.9 360.3 99.2C345.6 105.5 336 120 336 136L336 272.3L163.7 107.2C152.1 96 135 92.9 120.3 99.2C105.6 105.5 96 120 96 136L96 504C96 520 105.6 534.5 120.3 540.8C135 547.1 152.1 544 163.7 532.9L336 367.7L336 504C336 520 345.6 534.5 360.3 540.8C375 547.1 392.1 544 403.7 532.9L595.7 348.9C603.6 341.4 608 330.9 608 320C608 309.1 603.5 298.7 595.7 291.1L403.7 107.1z"/></svg>',file:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M192 64C156.7 64 128 92.7 128 128L128 512C128 547.3 156.7 576 192 576L448 576C483.3 576 512 547.3 512 512L512 234.5C512 217.5 505.3 201.2 493.3 189.2L386.7 82.7C374.7 70.7 358.5 64 341.5 64L192 64zM453.5 240L360 240C346.7 240 336 229.3 336 216L336 122.5L453.5 240z"/></svg>',"file-audio":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM389.8 307.7C380.7 301.4 368.3 303.6 362 312.7C355.7 321.8 357.9 334.2 367 340.5C390.9 357.2 406.4 384.8 406.4 416C406.4 447.2 390.8 474.9 367 491.5C357.9 497.8 355.7 510.3 362 519.3C368.3 528.3 380.8 530.6 389.8 524.3C423.9 500.5 446.4 460.8 446.4 416C446.4 371.2 424 331.5 389.8 307.7zM208 376C199.2 376 192 383.2 192 392L192 440C192 448.8 199.2 456 208 456L232 456L259.2 490C262.2 493.8 266.8 496 271.7 496L272 496C280.8 496 288 488.8 288 480L288 352C288 343.2 280.8 336 272 336L271.7 336C266.8 336 262.2 338.2 259.2 342L232 376L208 376zM336 448.2C336 458.9 346.5 466.4 354.9 459.8C367.8 449.5 376 433.7 376 416C376 398.3 367.8 382.5 354.9 372.2C346.5 365.5 336 373.1 336 383.8L336 448.3z"/></svg>',"file-code":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM282.2 359.6C290.8 349.5 289.7 334.4 279.6 325.8C269.5 317.2 254.4 318.3 245.8 328.4L197.8 384.4C190.1 393.4 190.1 406.6 197.8 415.6L245.8 471.6C254.4 481.7 269.6 482.8 279.6 474.2C289.6 465.6 290.8 450.4 282.2 440.4L247.6 400L282.2 359.6zM394.2 328.4C385.6 318.3 370.4 317.2 360.4 325.8C350.4 334.4 349.2 349.6 357.8 359.6L392.4 400L357.8 440.4C349.2 450.5 350.3 465.6 360.4 474.2C370.5 482.8 385.6 481.7 394.2 471.6L442.2 415.6C449.9 406.6 449.9 393.4 442.2 384.4L394.2 328.4z"/></svg>',"file-excel":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM292 330.7C284.6 319.7 269.7 316.7 258.7 324C247.7 331.3 244.7 346.3 252 357.3L291.2 416L252 474.7C244.6 485.7 247.6 500.6 258.7 508C269.8 515.4 284.6 512.4 292 501.3L320 459.3L348 501.3C355.4 512.3 370.3 515.3 381.3 508C392.3 500.7 395.3 485.7 388 474.7L348.8 416L388 357.3C395.4 346.3 392.4 331.4 381.3 324C370.2 316.6 355.4 319.6 348 330.7L320 372.7L292 330.7z"/></svg>',"file-image":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM256 320C256 302.3 241.7 288 224 288C206.3 288 192 302.3 192 320C192 337.7 206.3 352 224 352C241.7 352 256 337.7 256 320zM220.6 512L419.4 512C435.2 512 448 499.2 448 483.4C448 476.1 445.2 469 440.1 463.7L343.3 361.9C337.3 355.6 328.9 352 320.1 352L319.8 352C311 352 302.7 355.6 296.6 361.9L199.9 463.7C194.8 469 192 476.1 192 483.4C192 499.2 204.8 512 220.6 512z"/></svg>',"file-pdf":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 64C92.7 64 64 92.7 64 128L64 512C64 547.3 92.7 576 128 576L208 576L208 464C208 428.7 236.7 400 272 400L448 400L448 234.5C448 217.5 441.3 201.2 429.3 189.2L322.7 82.7C310.7 70.7 294.5 64 277.5 64L128 64zM389.5 240L296 240C282.7 240 272 229.3 272 216L272 122.5L389.5 240zM272 444C261 444 252 453 252 464L252 592C252 603 261 612 272 612C283 612 292 603 292 592L292 564L304 564C337.1 564 364 537.1 364 504C364 470.9 337.1 444 304 444L272 444zM304 524L292 524L292 484L304 484C315 484 324 493 324 504C324 515 315 524 304 524zM400 444C389 444 380 453 380 464L380 592C380 603 389 612 400 612L432 612C460.7 612 484 588.7 484 560L484 496C484 467.3 460.7 444 432 444L400 444zM420 572L420 484L432 484C438.6 484 444 489.4 444 496L444 560C444 566.6 438.6 572 432 572L420 572zM508 464L508 592C508 603 517 612 528 612C539 612 548 603 548 592L548 548L576 548C587 548 596 539 596 528C596 517 587 508 576 508L548 508L548 484L576 484C587 484 596 475 596 464C596 453 587 444 576 444L528 444C517 444 508 453 508 464z"/></svg>',"file-powerpoint":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM280 320C266.7 320 256 330.7 256 344L256 488C256 501.3 266.7 512 280 512C293.3 512 304 501.3 304 488L304 464L328 464C367.8 464 400 431.8 400 392C400 352.2 367.8 320 328 320L280 320zM328 416L304 416L304 368L328 368C341.3 368 352 378.7 352 392C352 405.3 341.3 416 328 416z"/></svg>',"file-video":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM208 368L208 464C208 481.7 222.3 496 240 496L336 496C353.7 496 368 481.7 368 464L368 440L403 475C406.2 478.2 410.5 480 415 480C424.4 480 432 472.4 432 463L432 368.9C432 359.5 424.4 351.9 415 351.9C410.5 351.9 406.2 353.7 403 356.9L368 391.9L368 367.9C368 350.2 353.7 335.9 336 335.9L240 335.9C222.3 335.9 208 350.2 208 367.9z"/></svg>',"file-word":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM263.4 338.8C260.5 325.9 247.7 317.7 234.8 320.6C221.9 323.5 213.7 336.3 216.6 349.2L248.6 493.2C250.9 503.7 260 511.4 270.8 512C281.6 512.6 291.4 505.9 294.8 495.6L320 419.9L345.2 495.6C348.6 505.8 358.4 512.5 369.2 512C380 511.5 389.1 503.8 391.4 493.2L423.4 349.2C426.3 336.3 418.1 323.4 405.2 320.6C392.3 317.8 379.4 325.9 376.6 338.8L363.4 398.2L342.8 336.4C339.5 326.6 330.4 320 320 320C309.6 320 300.5 326.6 297.2 336.4L276.6 398.2L263.4 338.8z"/></svg>',"file-zipper":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM192 136C192 149.3 202.7 160 216 160L264 160C277.3 160 288 149.3 288 136C288 122.7 277.3 112 264 112L216 112C202.7 112 192 122.7 192 136zM192 232C192 245.3 202.7 256 216 256L264 256C277.3 256 288 245.3 288 232C288 218.7 277.3 208 264 208L216 208C202.7 208 192 218.7 192 232zM256 304L224 304C206.3 304 192 318.3 192 336L192 384C192 410.5 213.5 432 240 432C266.5 432 288 410.5 288 384L288 336C288 318.3 273.7 304 256 304zM240 368C248.8 368 256 375.2 256 384C256 392.8 248.8 400 240 400C231.2 400 224 392.8 224 384C224 375.2 231.2 368 240 368z"/></svg>',"forward-step":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M21 36.8c12.9-7 28.7-6.3 41 1.8L320 208.1 320 64c0-17.7 14.3-32 32-32s32 14.3 32 32l0 384c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-144.1-258 169.6c-12.3 8.1-28 8.8-41 1.8S0 454.7 0 440L0 72C0 57.3 8.1 43.8 21 36.8z"/></svg>',gauge:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zm320 96c0-26.9-16.5-49.9-40-59.3L280 120c0-13.3-10.7-24-24-24s-24 10.7-24 24l0 172.7c-23.5 9.5-40 32.5-40 59.3 0 35.3 28.7 64 64 64s64-28.7 64-64zM144 176a32 32 0 1 0 0-64 32 32 0 1 0 0 64zm-16 80a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm288 32a32 32 0 1 0 0-64 32 32 0 1 0 0 64zM400 144a32 32 0 1 0 -64 0 32 32 0 1 0 64 0z"/></svg>',gear:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M259.1 73.5C262.1 58.7 275.2 48 290.4 48L350.2 48C365.4 48 378.5 58.7 381.5 73.5L396 143.5C410.1 149.5 423.3 157.2 435.3 166.3L503.1 143.8C517.5 139 533.3 145 540.9 158.2L570.8 210C578.4 223.2 575.7 239.8 564.3 249.9L511 297.3C511.9 304.7 512.3 312.3 512.3 320C512.3 327.7 511.8 335.3 511 342.7L564.4 390.2C575.8 400.3 578.4 417 570.9 430.1L541 481.9C533.4 495 517.6 501.1 503.2 496.3L435.4 473.8C423.3 482.9 410.1 490.5 396.1 496.6L381.7 566.5C378.6 581.4 365.5 592 350.4 592L290.6 592C275.4 592 262.3 581.3 259.3 566.5L244.9 496.6C230.8 490.6 217.7 482.9 205.6 473.8L137.5 496.3C123.1 501.1 107.3 495.1 99.7 481.9L69.8 430.1C62.2 416.9 64.9 400.3 76.3 390.2L129.7 342.7C128.8 335.3 128.4 327.7 128.4 320C128.4 312.3 128.9 304.7 129.7 297.3L76.3 249.8C64.9 239.7 62.3 223 69.8 209.9L99.7 158.1C107.3 144.9 123.1 138.9 137.5 143.7L205.3 166.2C217.4 157.1 230.6 149.5 244.6 143.4L259.1 73.5zM320.3 400C364.5 399.8 400.2 363.9 400 319.7C399.8 275.5 363.9 239.8 319.7 240C275.5 240.2 239.8 276.1 240 320.3C240.2 364.5 276.1 400.2 320.3 400z"/></svg>',"grip-lines":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 288c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 288zm0-128c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 160z"/></svg>',"grip-vertical":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M128 40c0-22.1-17.9-40-40-40L40 0C17.9 0 0 17.9 0 40L0 88c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48zm0 192c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48zM0 424l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40zM320 40c0-22.1-17.9-40-40-40L232 0c-22.1 0-40 17.9-40 40l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48zM192 232l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40zM320 424c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48z"/></svg>',heading:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 64C0 46.3 14.3 32 32 32l96 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-16 0 0 112 224 0 0-112-16 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l96 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-16 0 0 320 16 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-96 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l16 0 0-144-224 0 0 144 16 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-96 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l16 0 0-320-16 0C14.3 96 0 81.7 0 64z"/></svg>',highlighter:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M315 315L473.4 99.9 444.1 70.6 229 229 315 315zm-187 5l0 0 0-71.7c0-15.3 7.2-29.6 19.5-38.6L420.6 8.4C428 2.9 437 0 446.2 0 457.6 0 468.5 4.5 476.6 12.6l54.8 54.8c8.1 8.1 12.6 19 12.6 30.5 0 9.2-2.9 18.2-8.4 25.6L334.4 396.5c-9 12.3-23.4 19.5-38.6 19.5l-71.7 0-25.4 25.4c-12.5 12.5-32.8 12.5-45.3 0l-50.7-50.7c-12.5-12.5-12.5-32.8 0-45.3L128 320zM7 466.3l51.7-51.7 70.6 70.6-19.7 19.7c-4.5 4.5-10.6 7-17 7L24 512c-13.3 0-24-10.7-24-24l0-4.7c0-6.4 2.5-12.5 7-17z"/></svg>',image:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M64 32C28.7 32 0 60.7 0 96L0 416c0 35.3 28.7 64 64 64l320 0c35.3 0 64-28.7 64-64l0-320c0-35.3-28.7-64-64-64L64 32zm64 80a48 48 0 1 1 0 96 48 48 0 1 1 0-96zM272 224c8.4 0 16.1 4.4 20.5 11.5l88 144c4.5 7.4 4.7 16.7 .5 24.3S368.7 416 360 416L88 416c-8.9 0-17.2-5-21.3-12.9s-3.5-17.5 1.6-24.8l56-80c4.5-6.4 11.8-10.2 19.7-10.2s15.2 3.8 19.7 10.2l26.4 37.8 61.4-100.5c4.4-7.1 12.1-11.5 20.5-11.5z"/></svg>',indent:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 64C0 46.3 14.3 32 32 32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 96C14.3 96 0 81.7 0 64zM192 192c0-17.7 14.3-32 32-32l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32zm32 96l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zM0 448c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32zM127.8 268.6L25.8 347.9C15.3 356.1 0 348.6 0 335.3L0 176.7c0-13.3 15.3-20.8 25.8-12.6l101.9 79.3c8.2 6.4 8.2 18.9 0 25.3z"/></svg>',indeterminate:'<svg part="indeterminate-icon" class="icon" viewBox="0 0 16 16"><g stroke="none" stroke-width="1" fill="none" fill-rule="evenodd" stroke-linecap="round"><g stroke="currentColor" stroke-width="2"><g transform="translate(2.285714 6.857143)"><path d="M10.2857143,1.14285714 L1.14285714,1.14285714"/></g></g></g></svg>',italic:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 64c0-17.7 14.3-32 32-32l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-58.7 0-133.3 320 64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l58.7 0 133.3-320-64 0c-17.7 0-32-14.3-32-32z"/></svg>',link:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M419.5 96c-16.6 0-32.7 4.5-46.8 12.7-15.8-16-34.2-29.4-54.5-39.5 28.2-24 64.1-37.2 101.3-37.2 86.4 0 156.5 70 156.5 156.5 0 41.5-16.5 81.3-45.8 110.6l-71.1 71.1c-29.3 29.3-69.1 45.8-110.6 45.8-86.4 0-156.5-70-156.5-156.5 0-1.5 0-3 .1-4.5 .5-17.7 15.2-31.6 32.9-31.1s31.6 15.2 31.1 32.9c0 .9 0 1.8 0 2.6 0 51.1 41.4 92.5 92.5 92.5 24.5 0 48-9.7 65.4-27.1l71.1-71.1c17.3-17.3 27.1-40.9 27.1-65.4 0-51.1-41.4-92.5-92.5-92.5zM275.2 173.3c-1.9-.8-3.8-1.9-5.5-3.1-12.6-6.5-27-10.2-42.1-10.2-24.5 0-48 9.7-65.4 27.1L91.1 258.2c-17.3 17.3-27.1 40.9-27.1 65.4 0 51.1 41.4 92.5 92.5 92.5 16.5 0 32.6-4.4 46.7-12.6 15.8 16 34.2 29.4 54.6 39.5-28.2 23.9-64 37.2-101.3 37.2-86.4 0-156.5-70-156.5-156.5 0-41.5 16.5-81.3 45.8-110.6l71.1-71.1c29.3-29.3 69.1-45.8 110.6-45.8 86.6 0 156.5 70.6 156.5 156.9 0 1.3 0 2.6 0 3.9-.4 17.7-15.1 31.6-32.8 31.2s-31.6-15.1-31.2-32.8c0-.8 0-1.5 0-2.3 0-33.7-18-63.3-44.8-79.6z"/></svg>',"link-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-122-122c4.2-3.4 8.3-7.1 12.1-10.9l71.1-71.1c29.3-29.3 45.8-69.1 45.8-110.6 0-86.4-70-156.5-156.5-156.5-37.3 0-73.1 13.3-101.3 37.2 20.3 10.1 38.7 23.5 54.5 39.5 14.1-8.3 30.2-12.7 46.8-12.7 51.1 0 92.5 41.4 92.5 92.5 0 24.5-9.7 48-27.1 65.4l-71.1 71.1c-3.9 3.9-8.1 7.4-12.6 10.5l-47.5-47.5c16.5-.9 29.7-14.4 30.2-31.1 0-1.3 0-2.6 0-3.9 0-86.3-69.9-156.9-156.5-156.9-19.2 0-37.9 3.5-55.5 10.2L41-24.9zM225.9 160c.6 0 1.1 0 1.7 0 15.1 0 29.5 3.7 42.1 10.2 1.8 1.2 3.6 2.3 5.5 3.1 26.8 16.3 44.8 45.9 44.8 79.6 0 .4 0 .8 0 1.2L225.9 160zM346.2 416L192 261.8c1.2 84.6 69.6 152.9 154.1 154.1zM139.7 209.5l-45.3-45.3-48.6 48.6c-29.3 29.3-45.8 69.1-45.8 110.6 0 86.4 70 156.5 156.5 156.5 37.2 0 73.1-13.3 101.3-37.2-20.3-10.1-38.8-23.5-54.6-39.5-14 8.2-30.1 12.6-46.7 12.6-51.1 0-92.5-41.4-92.5-92.5 0-24.5 9.7-48 27.1-65.4l48.6-48.6z"/></svg>',"list-ol":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 72C0 58.8 10.7 48 24 48l48 0c13.3 0 24 10.7 24 24l0 104 24 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-96 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l24 0 0-80-24 0C10.7 96 0 85.3 0 72zM30.4 301.2C41.8 292.6 55.7 288 70 288l4.9 0c33.7 0 61.1 27.4 61.1 61.1 0 19.6-9.4 37.9-25.2 49.4l-24 17.5 33.2 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-90.7 0C13.1 464 0 450.9 0 434.7 0 425.3 4.5 416.5 12.1 411l70.5-51.3c3.4-2.5 5.4-6.4 5.4-10.6 0-7.2-5.9-13.1-13.1-13.1L70 336c-3.9 0-7.7 1.3-10.8 3.6L38.4 355.2c-10.6 8-25.6 5.8-33.6-4.8S-1 324.8 9.6 316.8l20.8-15.6zM224 64l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zm0 160l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zm0 160l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32z"/></svg>',"list-ul":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 144a48 48 0 1 0 0-96 48 48 0 1 0 0 96zM192 64c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L192 64zm0 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-288 0zm0 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-288 0zM48 464a48 48 0 1 0 0-96 48 48 0 1 0 0 96zM96 256a48 48 0 1 0 -96 0 48 48 0 1 0 96 0z"/></svg>',"magnifying-glass":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM208 352a144 144 0 1 0 0-288 144 144 0 1 0 0 288z"/></svg>',"magnifying-glass-minus":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2026 Fonticons, Inc. --><path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM136 184c-13.3 0-24 10.7-24 24s10.7 24 24 24l144 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-144 0z"/></svg>',"magnifying-glass-plus":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2026 Fonticons, Inc. --><path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM208 112c-13.3 0-24 10.7-24 24l0 48-48 0c-13.3 0-24 10.7-24 24s10.7 24 24 24l48 0 0 48c0 13.3 10.7 24 24 24s24-10.7 24-24l0-48 48 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-48 0 0-48c0-13.3-10.7-24-24-24z"/></svg>',minus:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M0 256c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32z"/></svg>',outdent:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M.4 64c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-384 0C14.8 96 .4 81.7 .4 64zm192 128c0-17.7 14.3-32 32-32l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32zm32 96l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zM.4 448c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-384 0c-17.7 0-32-14.3-32-32zM.7 268.6c-8.2-6.4-8.2-18.9 0-25.3l101.9-79.3c10.5-8.2 25.8-.7 25.8 12.6l0 158.6c0 13.3-15.3 20.8-25.8 12.6L.7 268.6z"/></svg>',palette:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M512 256c0 .9 0 1.8 0 2.7-.4 36.5-33.6 61.3-70.1 61.3L344 320c-26.5 0-48 21.5-48 48 0 3.4 .4 6.7 1 9.9 2.1 10.2 6.5 20 10.8 29.9 6.1 13.8 12.1 27.5 12.1 42 0 31.8-21.6 60.7-53.4 62-3.5 .1-7 .2-10.6 .2-141.4 0-256-114.6-256-256S114.6 0 256 0 512 114.6 512 256zM128 288a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm0-96a32 32 0 1 0 0-64 32 32 0 1 0 0 64zM288 96a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm96 96a32 32 0 1 0 0-64 32 32 0 1 0 0 64z"/></svg>',paragraph:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M160 0L416 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-32 0 0 416c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-416-48 0 0 416c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-160-48 0C71.6 320 0 248.4 0 160S71.6 0 160 0z"/></svg>',paste:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M64 0C28.7 0 0 28.7 0 64L0 384c0 35.3 28.7 64 64 64l112 0 0-224c0-61.9 50.1-112 112-112l64 0 0-48c0-35.3-28.7-64-64-64L64 0zM248 112l-144 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l144 0c13.3 0 24 10.7 24 24s-10.7 24-24 24zm40 48c-35.3 0-64 28.7-64 64l0 224c0 35.3 28.7 64 64 64l160 0c35.3 0 64-28.7 64-64l0-165.5c0-17-6.7-33.3-18.7-45.3l-58.5-58.5c-12-12-28.3-18.7-45.3-18.7L288 160z"/></svg>',pause:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M48 32C21.5 32 0 53.5 0 80L0 432c0 26.5 21.5 48 48 48l64 0c26.5 0 48-21.5 48-48l0-352c0-26.5-21.5-48-48-48L48 32zm224 0c-26.5 0-48 21.5-48 48l0 352c0 26.5 21.5 48 48 48l64 0c26.5 0 48-21.5 48-48l0-352c0-26.5-21.5-48-48-48l-64 0z"/></svg>',"picture-in-picture":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M448 32c35.3 0 64 28.7 64 64l0 112-64 0 0-112-384 0 0 320 144 0 0 64-144 0-6.5-.3c-30.1-3.1-54.1-27-57.1-57.1L0 416 0 96C0 62.9 25.2 35.6 57.5 32.3L64 32 448 32zm16 224c26.5 0 48 21.5 48 48l0 128c0 26.5-21.5 48-48 48l-160 0c-26.5 0-48-21.5-48-48l0-128c0-26.5 21.5-48 48-48l160 0z"/></svg>',play:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M91.2 36.9c-12.4-6.8-27.4-6.5-39.6 .7S32 57.9 32 72l0 368c0 14.1 7.5 27.2 19.6 34.4s27.2 7.5 39.6 .7l336-184c12.8-7 20.8-20.5 20.8-35.1s-8-28.1-20.8-35.1l-336-184z"/></svg>',"play-circle":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zM188.3 147.1c-7.6 4.2-12.3 12.3-12.3 20.9l0 176c0 8.7 4.7 16.7 12.3 20.9s16.8 4.1 24.3-.5l144-88c7.1-4.4 11.5-12.1 11.5-20.5s-4.4-16.1-11.5-20.5l-144-88c-7.4-4.5-16.7-4.7-24.3-.5z"/></svg>',plus:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M352 128C352 110.3 337.7 96 320 96C302.3 96 288 110.3 288 128L288 288L128 288C110.3 288 96 302.3 96 320C96 337.7 110.3 352 128 352L288 352L288 512C288 529.7 302.3 544 320 544C337.7 544 352 529.7 352 512L352 352L512 352C529.7 352 544 337.7 544 320C544 302.3 529.7 288 512 288L352 288L352 128z"/></svg>',"quote-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 216C0 149.7 53.7 96 120 96l8 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-8 0c-30.9 0-56 25.1-56 56l0 8 64 0c35.3 0 64 28.7 64 64l0 64c0 35.3-28.7 64-64 64l-64 0c-35.3 0-64-28.7-64-64L0 216zm256 0c0-66.3 53.7-120 120-120l8 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-8 0c-30.9 0-56 25.1-56 56l0 8 64 0c35.3 0 64 28.7 64 64l0 64c0 35.3-28.7 64-64 64l-64 0c-35.3 0-64-28.7-64-64l0-136z"/></svg>',"rotate-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M24 192l144 0c9.7 0 18.5-5.8 22.2-14.8s1.7-19.3-5.2-26.2l-46.7-46.7c75.3-58.6 184.3-53.3 253.5 15.9 75 75 75 196.5 0 271.5s-196.5 75-271.5 0c-10.2-10.2-19-21.3-26.4-33-9.5-14.9-29.3-19.3-44.2-9.8s-19.3 29.3-9.8 44.2C49.7 408.7 61.4 423.5 75 437 175 537 337 537 437 437S537 175 437 75C342.8-19.3 193.3-24.7 92.7 58.8L41 7C34.1 .2 23.8-1.9 14.8 1.8S0 14.3 0 24L0 168c0 13.3 10.7 24 24 24z"/></svg>',"rotate-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M488 192l-144 0c-9.7 0-18.5-5.8-22.2-14.8s-1.7-19.3 5.2-26.2l46.7-46.7c-75.3-58.6-184.3-53.3-253.5 15.9-75 75-75 196.5 0 271.5s196.5 75 271.5 0c8.2-8.2 15.5-16.9 21.9-26.1 10.1-14.5 30.1-18 44.6-7.9s18 30.1 7.9 44.6c-8.5 12.2-18.2 23.8-29.1 34.7-100 100-262.1 100-362 0S-25 175 75 75c94.3-94.3 243.7-99.6 344.3-16.2L471 7c6.9-6.9 17.2-8.9 26.2-5.2S512 14.3 512 24l0 144c0 13.3-10.7 24-24 24z"/></svg>',star:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M309.5-18.9c-4.1-8-12.4-13.1-21.4-13.1s-17.3 5.1-21.4 13.1L193.1 125.3 33.2 150.7c-8.9 1.4-16.3 7.7-19.1 16.3s-.5 18 5.8 24.4l114.4 114.5-25.2 159.9c-1.4 8.9 2.3 17.9 9.6 23.2s16.9 6.1 25 2L288.1 417.6 432.4 491c8 4.1 17.7 3.3 25-2s11-14.2 9.6-23.2L441.7 305.9 556.1 191.4c6.4-6.4 8.6-15.8 5.8-24.4s-10.1-14.9-19.1-16.3L383 125.3 309.5-18.9z"/></svg>',strikethrough:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M96 157.5C96 88.2 152.2 32 221.5 32L368 32c17.7 0 32 14.3 32 32s-14.3 32-32 32L221.5 96c-34 0-61.5 27.5-61.5 61.5 0 31 23.1 57.2 53.9 61l44.1 5.5 222 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32s14.3-32 32-32l83.1 0C103 204.6 96 181.8 96 157.5zM349.2 336l65.5 0c.9 6.1 1.4 12.2 1.4 18.5 0 69.3-56.2 125.5-125.5 125.5L144 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l146.5 0c34 0 61.5-27.5 61.5-61.5 0-6.4-1-12.7-2.8-18.5z"/></svg>',subscript:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M96 64C78.3 64 64 78.3 64 96s14.3 32 32 32l15.3 0 89.6 128-89.6 128-15.3 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l32 0c10.4 0 20.2-5.1 26.2-13.6L240 311.8 325.8 434.4c6 8.6 15.8 13.6 26.2 13.6l32 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-15.3 0-89.6-128 89.6-128 15.3 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-32 0c-10.4 0-20.2 5.1-26.2 13.6L240 200.2 154.2 77.6C148.2 69.1 138.4 64 128 64L96 64zM544 320c0-11.1-5.7-21.4-15.2-27.2s-21.2-6.4-31.1-1.4l-32 16c-15.8 7.9-22.2 27.1-14.3 42.9 5.6 11.2 16.9 17.7 28.6 17.7l0 80c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l0-128z"/></svg>',superscript:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M544 32c0-11.1-5.7-21.4-15.2-27.2s-21.2-6.4-31.1-1.4l-32 16C449.9 27.3 443.5 46.5 451.4 62.3 457 73.5 468.3 80 480 80l0 80c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l0-128zM96 64C78.3 64 64 78.3 64 96s14.3 32 32 32l15.3 0 89.6 128-89.6 128-15.3 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l32 0c10.4 0 20.2-5.1 26.2-13.6L240 311.8 325.8 434.4c6 8.6 15.8 13.6 26.2 13.6l32 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-15.3 0-89.6-128 89.6-128 15.3 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-32 0c-10.4 0-20.2 5.1-26.2 13.6L240 200.2 154.2 77.6C148.2 69.1 138.4 64 128 64L96 64z"/></svg>',table:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M384 32c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64l-320 0-6.5-.3C25.2 476.4 0 449.1 0 416L0 96C0 60.7 28.7 32 64 32l320 0zM64 320l0 96 128 0 0-96-128 0zm192 0l0 96 128 0 0-96-128 0zM64 256l128 0 0-96-128 0 0 96zm192 0l128 0 0-96-128 0 0 96z"/></svg>',"table-cells":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M384 96l0 64-64 0 0-64 64 0zm0 128l0 64-64 0 0-64 64 0zm0 128l0 64-64 0 0-64 64 0zM256 288l-64 0 0-64 64 0 0 64zm-64 64l64 0 0 64-64 0 0-64zm-64-64l-64 0 0-64 64 0 0 64zM64 352l64 0 0 64-64 0 0-64zm0-192l0-64 64 0 0 64-64 0zm128 0l0-64 64 0 0 64-64 0zM64 32C28.7 32 0 60.7 0 96L0 416c0 35.3 28.7 64 64 64l320 0c35.3 0 64-28.7 64-64l0-320c0-35.3-28.7-64-64-64L64 32z"/></svg>',"table-cells-large":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M384 96l-128 0 0 128 128 0 0-128zm64 128l0 192c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96C0 60.7 28.7 32 64 32l320 0c35.3 0 64 28.7 64 64l0 128zM64 288l0 128 128 0 0-128-128 0zm128-64l0-128-128 0 0 128 128 0zm64 64l0 128 128 0 0-128-128 0z"/></svg>',"table-columns":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 96C0 60.7 28.7 32 64 32l320 0c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96zm64 64l0 256 128 0 0-256-128 0zm320 0l-128 0 0 256 128 0 0-256z"/></svg>',"text-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9L322.7 256.9 368.2 96 471 96 465 120.2c-4.3 17.1 6.1 34.5 23.3 38.8s34.5-6.1 38.8-23.3l11-44.1C545.6 61.3 522.7 32 491.5 32l-319 0c-19.8 0-37.3 12.1-44.5 30.1l-87-87zM180.4 114.5l4.6-18.5 116.7 0-30.8 109-90.5-90.5zM241 310.8L211.3 416 160 416c-17.7 0-32 14.3-32 32s14.3 32 32 32l160 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-42.2 0 15.1-53.3-51.9-51.9z"/></svg>',thumbtack:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 32C32 14.3 46.3 0 64 0L320 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-29.5 0 10.3 134.1c37.1 21.2 65.8 56.4 78.2 99.7l3.8 13.4c2.8 9.7 .8 20-5.2 28.1S362 352 352 352L32 352c-10 0-19.5-4.7-25.5-12.7s-8-18.4-5.2-28.1L5 297.8c12.4-43.3 41-78.5 78.2-99.7L93.5 64 64 64C46.3 64 32 49.7 32 32zM160 400l64 0 0 112c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-112z"/></svg>',trash:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M136.7 5.9L128 32 32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-96 0-8.7-26.1C306.9-7.2 294.7-16 280.9-16L167.1-16c-13.8 0-26 8.8-30.4 21.9zM416 144L32 144 53.1 467.1C54.7 492.4 75.7 512 101 512L347 512c25.3 0 46.3-19.6 47.9-44.9L416 144z"/></svg>',underline:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 32C0 14.3 14.3 0 32 0L96 0c17.7 0 32 14.3 32 32S113.7 64 96 64l0 160c0 53 43 96 96 96s96-43 96-96l0-160c-17.7 0-32-14.3-32-32S270.3 0 288 0l64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l0 160c0 88.4-71.6 160-160 160S32 312.4 32 224L32 64C14.3 64 0 49.7 0 32zM0 480c0-17.7 14.3-32 32-32l320 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 512c-17.7 0-32-14.3-32-32z"/></svg>',"up-down":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M406.6 502.6l96-96c9.2-9.2 11.9-22.9 6.9-34.9S492.9 352 480 352l-64 0 0-320c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 320-64 0c-12.9 0-24.6 7.8-29.6 19.8s-2.2 25.7 6.9 34.9l96 96c12.5 12.5 32.8 12.5 45.3 0zM150.6 9.4c-12.5-12.5-32.8-12.5-45.3 0l-96 96c-9.2 9.2-11.9 22.9-6.9 34.9S19.1 160 32 160l64 0 0 320c0 17.7 14.3 32 32 32s32-14.3 32-32l0-320 64 0c12.9 0 24.6-7.8 29.6-19.8s2.2-25.7-6.9-34.9l-96-96z"/></svg>',upload:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M352 173.3L352 384C352 401.7 337.7 416 320 416C302.3 416 288 401.7 288 384L288 173.3L246.6 214.7C234.1 227.2 213.8 227.2 201.3 214.7C188.8 202.2 188.8 181.9 201.3 169.4L297.3 73.4C309.8 60.9 330.1 60.9 342.6 73.4L438.6 169.4C451.1 181.9 451.1 202.2 438.6 214.7C426.1 227.2 405.8 227.2 393.3 214.7L352 173.3zM320 464C364.2 464 400 428.2 400 384L480 384C515.3 384 544 412.7 544 448L544 480C544 515.3 515.3 544 480 544L160 544C124.7 544 96 515.3 96 480L96 448C96 412.7 124.7 384 160 384L240 384C240 428.2 275.8 464 320 464zM464 488C477.3 488 488 477.3 488 464C488 450.7 477.3 440 464 440C450.7 440 440 450.7 440 464C440 477.3 450.7 488 464 488z"/></svg>',user:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M224 248a120 120 0 1 0 0-240 120 120 0 1 0 0 240zm-29.7 56C95.8 304 16 383.8 16 482.3 16 498.7 29.3 512 45.7 512l356.6 0c16.4 0 29.7-13.3 29.7-29.7 0-98.5-79.8-178.3-178.3-178.3l-59.4 0z"/></svg>',volume:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM441.1 107c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C443.3 170.7 464 210.9 464 256s-20.7 85.3-53.2 111.8c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5c43.2-35.2 70.9-88.9 70.9-149s-27.7-113.8-70.9-149zm-60.5 74.5c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C361.1 227.6 368 241 368 256s-6.9 28.4-17.7 37.3c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5C402.1 312.9 416 286.1 416 256s-13.9-56.9-35.5-74.5z"/></svg>',"volume-low":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM380.6 181.5c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C361.1 227.6 368 241 368 256s-6.9 28.4-17.7 37.3c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5C402.1 312.9 416 286.1 416 256s-13.9-56.9-35.5-74.5z"/></svg>',"volume-xmark":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM367 175c-9.4 9.4-9.4 24.6 0 33.9l47 47-47 47c-9.4 9.4-9.4 24.6 0 33.9s24.6 9.4 33.9 0l47-47 47 47c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-47-47 47-47c9.4-9.4 9.4-24.6 0-33.9s-24.6-9.4-33.9 0l-47 47-47-47c-9.4-9.4-24.6-9.4-33.9 0z"/></svg>',xmark:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M55.1 73.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L147.2 256 9.9 393.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192.5 301.3 329.9 438.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.8 256 375.1 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192.5 210.7 55.1 73.4z"/></svg>'},regular:{calendar:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M216 64C229.3 64 240 74.7 240 88L240 128L400 128L400 88C400 74.7 410.7 64 424 64C437.3 64 448 74.7 448 88L448 128L480 128C515.3 128 544 156.7 544 192L544 480C544 515.3 515.3 544 480 544L160 544C124.7 544 96 515.3 96 480L96 192C96 156.7 124.7 128 160 128L192 128L192 88C192 74.7 202.7 64 216 64zM216 176L160 176C151.2 176 144 183.2 144 192L144 240L496 240L496 192C496 183.2 488.8 176 480 176L216 176zM144 288L144 480C144 488.8 151.2 496 160 496L480 496C488.8 496 496 488.8 496 480L496 288L144 288z"/></svg>',"circle-question":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M464 256a208 208 0 1 0 -416 0 208 208 0 1 0 416 0zM0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zm256-80c-17.7 0-32 14.3-32 32 0 13.3-10.7 24-24 24s-24-10.7-24-24c0-44.2 35.8-80 80-80s80 35.8 80 80c0 47.2-36 67.2-56 74.5l0 3.8c0 13.3-10.7 24-24 24s-24-10.7-24-24l0-8.1c0-20.5 14.8-35.2 30.1-40.2 6.4-2.1 13.2-5.5 18.2-10.3 4.3-4.2 7.7-10 7.7-19.6 0-17.7-14.3-32-32-32zM224 368a32 32 0 1 1 64 0 32 32 0 1 1 -64 0z"/></svg>',"circle-xmark":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M256 48a208 208 0 1 1 0 416 208 208 0 1 1 0-416zm0 464a256 256 0 1 0 0-512 256 256 0 1 0 0 512zM167 167c-9.4 9.4-9.4 24.6 0 33.9l55 55-55 55c-9.4 9.4-9.4 24.6 0 33.9s24.6 9.4 33.9 0l55-55 55 55c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-55-55 55-55c9.4-9.4 9.4-24.6 0-33.9s-24.6-9.4-33.9 0l-55 55-55-55c-9.4-9.4-24.6-9.4-33.9 0z"/></svg>',clock:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M528 320C528 434.9 434.9 528 320 528C205.1 528 112 434.9 112 320C112 205.1 205.1 112 320 112C434.9 112 528 205.1 528 320zM64 320C64 461.4 178.6 576 320 576C461.4 576 576 461.4 576 320C576 178.6 461.4 64 320 64C178.6 64 64 178.6 64 320zM296 184L296 320C296 328 300 335.5 306.7 340L402.7 404C413.7 411.4 428.6 408.4 436 397.3C443.4 386.2 440.4 371.4 429.3 364L344 307.2L344 184C344 170.7 333.3 160 320 160C306.7 160 296 170.7 296 184z"/></svg>',copy:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M384 336l-192 0c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l133.5 0c4.2 0 8.3 1.7 11.3 4.7l58.5 58.5c3 3 4.7 7.1 4.7 11.3L400 320c0 8.8-7.2 16-16 16zM192 384l192 0c35.3 0 64-28.7 64-64l0-197.5c0-17-6.7-33.3-18.7-45.3L370.7 18.7C358.7 6.7 342.5 0 325.5 0L192 0c-35.3 0-64 28.7-64 64l0 256c0 35.3 28.7 64 64 64zM64 128c-35.3 0-64 28.7-64 64L0 448c0 35.3 28.7 64 64 64l192 0c35.3 0 64-28.7 64-64l0-16-48 0 0 16c0 8.8-7.2 16-16 16L64 464c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l16 0 0-48-16 0z"/></svg>',eye:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M288 80C222.8 80 169.2 109.6 128.1 147.7 89.6 183.5 63 226 49.4 256 63 286 89.6 328.5 128.1 364.3 169.2 402.4 222.8 432 288 432s118.8-29.6 159.9-67.7C486.4 328.5 513 286 526.6 256 513 226 486.4 183.5 447.9 147.7 406.8 109.6 353.2 80 288 80zM95.4 112.6C142.5 68.8 207.2 32 288 32s145.5 36.8 192.6 80.6c46.8 43.5 78.1 95.4 93 131.1 3.3 7.9 3.3 16.7 0 24.6-14.9 35.7-46.2 87.7-93 131.1-47.1 43.7-111.8 80.6-192.6 80.6S142.5 443.2 95.4 399.4c-46.8-43.5-78.1-95.4-93-131.1-3.3-7.9-3.3-16.7 0-24.6 14.9-35.7 46.2-87.7 93-131.1zM288 336c44.2 0 80-35.8 80-80 0-29.6-16.1-55.5-40-69.3-1.4 59.7-49.6 107.9-109.3 109.3 13.8 23.9 39.7 40 69.3 40zm-79.6-88.4c2.5 .3 5 .4 7.6 .4 35.3 0 64-28.7 64-64 0-2.6-.2-5.1-.4-7.6-37.4 3.9-67.2 33.7-71.1 71.1zm45.6-115c10.8-3 22.2-4.5 33.9-4.5 8.8 0 17.5 .9 25.8 2.6 .3 .1 .5 .1 .8 .2 57.9 12.2 101.4 63.7 101.4 125.2 0 70.7-57.3 128-128 128-61.6 0-113-43.5-125.2-101.4-1.8-8.6-2.8-17.5-2.8-26.6 0-11 1.4-21.8 4-32 .2-.7 .3-1.3 .5-1.9 11.9-43.4 46.1-77.6 89.5-89.5z"/></svg>',"eye-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-96.4-96.4c2.7-2.4 5.4-4.8 8-7.2 46.8-43.5 78.1-95.4 93-131.1 3.3-7.9 3.3-16.7 0-24.6-14.9-35.7-46.2-87.7-93-131.1-47.1-43.7-111.8-80.6-192.6-80.6-56.8 0-105.6 18.2-146 44.2L41-24.9zM176.9 111.1c32.1-18.9 69.2-31.1 111.1-31.1 65.2 0 118.8 29.6 159.9 67.7 38.5 35.7 65.1 78.3 78.6 108.3-13.6 30-40.2 72.5-78.6 108.3-3.1 2.8-6.2 5.6-9.4 8.4L393.8 328c14-20.5 22.2-45.3 22.2-72 0-70.7-57.3-128-128-128-26.7 0-51.5 8.2-72 22.2l-39.1-39.1zm182 182l-108-108c11.1-5.8 23.7-9.1 37.1-9.1 44.2 0 80 35.8 80 80 0 13.4-3.3 26-9.1 37.1zM103.4 173.2l-34-34c-32.6 36.8-55 75.8-66.9 104.5-3.3 7.9-3.3 16.7 0 24.6 14.9 35.7 46.2 87.7 93 131.1 47.1 43.7 111.8 80.6 192.6 80.6 37.3 0 71.2-7.9 101.5-20.6L352.2 422c-20 6.4-41.4 10-64.2 10-65.2 0-118.8-29.6-159.9-67.7-38.5-35.7-65.1-78.3-78.6-108.3 10.4-23.1 28.6-53.6 54-82.8z"/></svg>',star:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M288.1-32c9 0 17.3 5.1 21.4 13.1L383 125.3 542.9 150.7c8.9 1.4 16.3 7.7 19.1 16.3s.5 18-5.8 24.4L441.7 305.9 467 465.8c1.4 8.9-2.3 17.9-9.6 23.2s-17 6.1-25 2L288.1 417.6 143.8 491c-8 4.1-17.7 3.3-25-2s-11-14.2-9.6-23.2L134.4 305.9 20 191.4c-6.4-6.4-8.6-15.8-5.8-24.4s10.1-14.9 19.1-16.3l159.9-25.4 73.6-144.2c4.1-8 12.4-13.1 21.4-13.1zm0 76.8L230.3 158c-3.5 6.8-10 11.6-17.6 12.8l-125.5 20 89.8 89.9c5.4 5.4 7.9 13.1 6.7 20.7l-19.8 125.5 113.3-57.6c6.8-3.5 14.9-3.5 21.8 0l113.3 57.6-19.8-125.5c-1.2-7.6 1.3-15.3 6.7-20.7l89.8-89.9-125.5-20c-7.6-1.2-14.1-6-17.6-12.8L288.1 44.8z"/></svg>'}},il=new Map,Np={name:"system",resolver:(t,e="classic",o="solid")=>{let n=a=>{let l=a?.[o]?.[t]??(Bn[o]??Bn.solid)[t]??Bn.regular[t]??Bn.regular["circle-question"];return l?Bp(l):""},r=es(t,ho(),In()),i=rl[r];if(!i)return n();let s=il.get(r);return s||(s=i().then(a=>a.default,()=>{}),il.set(r,s)),s.then(n)},mutator:t=>{t.hasAttribute("fill")||t.setAttribute("fill","currentColor")}},Nn=Np;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Hr=[nl,Nn],os=new Set;function ns(t){os.add(t)}function rs(t){os.delete(t)}function Dn(t){return Hr.find(e=>e.name===t)}function Vr(t,e){sl(t),Hr.push({name:t,resolver:e.resolver,mutator:e.mutator,spriteSheet:e.spriteSheet}),os.forEach(o=>{o.library===t&&o.setIcon()})}function sl(t){Hr=Hr.filter(e=>e.name!==t)}/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var{I:J2}=Ta;var al=(t,e)=>e===void 0?t?._$litType$!==void 0:t?._$litType$===e;var ll=t=>t.strings===void 0;var Dp={},cl=(t,e=Dp)=>t._$AH=e;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Hn=Symbol(),jr=Symbol(),is,ss=new Map,Yt=class extends Ot{constructor(){super(...arguments),this.svg=null,this.autoWidth=!1,this.swapOpacity=!1,this.label="",this.library="default",this.rotate=0,this.resolveIcon=async(t,e)=>{let o;if(e?.spriteSheet){this.hasUpdated||await this.updateComplete,this.svg=nt`<svg part="svg">
        <use part="use" href="${t}"></use>
      </svg>`,await this.updateComplete;let n=this.shadowRoot.querySelector("[part='svg']");return typeof e.mutator=="function"&&e.mutator(n,this),this.svg}try{if(o=await fetch(t,{mode:"cors"}),!o.ok)return o.status===410?Hn:jr}catch{return jr}try{let n=document.createElement("div");n.innerHTML=await o.text();let r=n.firstElementChild;if(r?.tagName?.toLowerCase()!=="svg")return Hn;is||(is=new DOMParser);let s=is.parseFromString(r.outerHTML,"text/html").body.querySelector("svg");return s?(s.part.add("svg"),document.adoptNode(s)):Hn}catch{return Hn}}}connectedCallback(){super.connectedCallback(),ns(this)}firstUpdated(t){super.firstUpdated(t),this.hasAttribute("rotate")&&this.style.setProperty("--rotate-angle",`${this.rotate}deg`),this.setIcon()}disconnectedCallback(){super.disconnectedCallback(),rs(this)}async getIconSource(){let t=Dn(this.library),e=this.family||ho();if(this.name&&t){let o=this.canvas==="auto"||this.autoWidth,n;try{n=await t.resolver(this.name,e,this.variant,o)}catch{n=void 0}return{url:n,fromLibrary:!0}}return{url:this.src,fromLibrary:!1}}handleLabelChange(){typeof this.label=="string"&&this.label.length>0?(this.setAttribute("role","img"),this.setAttribute("aria-label",this.label),this.removeAttribute("aria-hidden")):(this.removeAttribute("role"),this.removeAttribute("aria-label"),this.setAttribute("aria-hidden","true"))}async setIcon(){let{url:t,fromLibrary:e}=await this.getIconSource(),o=e?Dn(this.library):void 0;if(!t){this.svg=null;return}let n=ss.get(t);n||(n=this.resolveIcon(t,o),ss.set(t,n));let r=await n;r===jr&&ss.delete(t);let i=await this.getIconSource();if(t===i.url){if(al(r)){this.svg=r;return}switch(r){case jr:case Hn:this.svg=null,this.dispatchEvent(new Za);break;default:this.svg=r.cloneNode(!0),o?.mutator?.(this.svg,this),this.dispatchEvent(new Ja)}}}willUpdate(t){return this.style||this.setStyleProperty("--rotate-angle",`${this.rotate}deg`),super.willUpdate(t)}updated(t){super.updated(t);let e=Dn(this.library);this.hasAttribute("rotate")&&this.style.setProperty("--rotate-angle",`${this.rotate}deg`);let o=this.shadowRoot?.querySelector("svg");o&&e?.mutator?.(o,this)}render(){return this.hasUpdated?this.svg:nt`<svg part="svg" width="16" height="16" viewBox="0 0 16 16"></svg>`}};Yt.css=Qa;m([Nt()],Yt.prototype,"svg",2);m([S({reflect:!0})],Yt.prototype,"name",2);m([S({reflect:!0})],Yt.prototype,"family",2);m([S({reflect:!0})],Yt.prototype,"variant",2);m([S({reflect:!0})],Yt.prototype,"canvas",2);m([S({attribute:"auto-width",type:Boolean,reflect:!0})],Yt.prototype,"autoWidth",2);m([S({attribute:"swap-opacity",type:Boolean,reflect:!0})],Yt.prototype,"swapOpacity",2);m([S()],Yt.prototype,"src",2);m([S()],Yt.prototype,"label",2);m([S({reflect:!0})],Yt.prototype,"library",2);m([S({type:Number,reflect:!0})],Yt.prototype,"rotate",2);m([S({type:String,reflect:!0})],Yt.prototype,"flip",2);m([S({type:String,reflect:!0})],Yt.prototype,"animation",2);m([pt("label")],Yt.prototype,"handleLabelChange",1);m([pt(["family","name","library","variant","src","autoWidth","canvas","swapOpacity"],{waitUntilFirstUpdate:!0})],Yt.prototype,"setIcon",1);Yt=m([At("wa-icon")],Yt);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var dl=dt`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ul=class extends Event{constructor(){super("wa-clear",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var pl=(t={})=>{let{validationElement:e,validationProperty:o}=t;e||typeof document<"u"&&"createElement"in document&&(e=Object.assign(document.createElement("input"),{required:!0})),o||(o="value");let n={observedAttributes:["required"],message:e?.validationMessage,checkValidity(r){let i={message:"",isValid:!0,invalidKeys:[]};return(r.required??r.hasAttribute("required"))&&!r[o]&&(i.message=typeof n.message=="function"?n.message(r):n.message||"",i.isValid=!1,i.invalidKeys.push("valueMissing")),i}};return n};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var rn=dt`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var sn=class extends Event{constructor(){super("wa-show",{bubbles:!0,cancelable:!0,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var an=class extends Event{constructor(t){super("wa-hide",{bubbles:!0,cancelable:!0,composed:!0}),this.detail=t}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ln=class extends Event{constructor(){super("wa-after-hide",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var cn=class extends Event{constructor(){super("wa-after-show",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ro=[];function Wr(t){dn(t),Ro.push(t)}function dn(t){for(let e=Ro.length-1;e>=0;e--)if(Ro[e]===t){Ro.splice(e,1);break}}function qr(t){return Ro.length>0&&Ro[Ro.length-1]===t}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Xe(t,e){return new Promise(o=>{function n(r){r.target===t&&(t.removeEventListener(e,n),o())}t.addEventListener(e,n)})}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */async function as(t,e,o){return t.animate(e,o).finished.catch(()=>{})}async function un(t,e){t.getAnimations(),t.classList.add(e),await new Promise(n=>requestAnimationFrame(()=>n()));let o=[];for(let n of t.getAnimations())n instanceof CSSAnimation&&n.effect?.getComputedTiming().endTime!==1/0&&o.push(n.finished);await Promise.allSettled(o),t.classList.remove(e)}function ls(t){return t=t.toString().toLowerCase(),t.indexOf("ms")>-1?parseFloat(t)||0:t.indexOf("s")>-1?(parseFloat(t)||0)*1e3:parseFloat(t)||0}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Vn=class extends Oe{constructor(e){if(super(e),this.it=Rt,e.type!==fe.CHILD)throw Error(this.constructor.directiveName+"() can only be used in child bindings")}render(e){if(e===Rt||e==null)return this._t=void 0,this.it=e;if(e===Jt)return e;if(typeof e!="string")throw Error(this.constructor.directiveName+"() called with a non-string value");if(e===this.it)return this._t;this.it=e;let o=[e];return o.raw=o,this._t={_$litType$:this.constructor.resultType,strings:o,values:[]}}};Vn.directiveName="unsafeHTML",Vn.resultType=1;var hl=co(Vn);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var xt=class extends Gt{constructor(){super(...arguments),this.assumeInteractionOn=["blur","input"],this.cachedOptions=null,this.hasSlotController=new po(this,"hint","label"),this.localize=new Wt(this),this.selectionOrder=new Map,this.typeToSelectString="",this.slotChangePending=!1,this.displayLabel="",this.selectedOptions=[],this.name="",this._defaultValue=null,this.size="m",this.placeholder="",this.multiple=!1,this.maxOptionsVisible=3,this.disabled=!1,this.withClear=!1,this.open=!1,this.appearance="outlined",this.pill=!1,this.label="",this.placement="bottom",this.hint="",this.withLabel=!1,this.withHint=!1,this.required=!1,this.getTag=t=>nt`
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
      `,this.handleDocumentFocusIn=t=>{let e=t.composedPath();this&&!e.includes(this)&&this.hide()},this.handleDocumentKeyDown=t=>{let e=t.target,o=e.closest('[part~="clear-button"]')!==null,n=e.closest("wa-button")!==null;if(!(o||n)){if(t.key==="Escape"&&this.open&&qr(this)&&(t.preventDefault(),t.stopPropagation(),this.hide(),this.displayInput.focus({preventScroll:!0})),t.key==="Enter"||t.key===" "&&this.typeToSelectString===""){if(t.preventDefault(),t.stopImmediatePropagation(),!this.open){this.show();return}this.currentOption&&!this.currentOption.disabled&&(this.valueHasChanged=!0,this.hasInteracted=!0,this.multiple?this.toggleOptionSelection(this.currentOption):this.setSelectedOptions(this.currentOption),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.multiple||(this.hide(),this.displayInput.focus({preventScroll:!0})));return}if(["ArrowUp","ArrowDown","Home","End"].includes(t.key)){let r=this.getAllOptions(),i=r.indexOf(this.currentOption),s=Math.max(0,i);if(t.preventDefault(),!this.open&&(this.show(),this.currentOption))return;t.key==="ArrowDown"?(s=i+1,s>r.length-1&&(s=0)):t.key==="ArrowUp"?(s=i-1,s<0&&(s=r.length-1)):t.key==="Home"?s=0:t.key==="End"&&(s=r.length-1),this.setCurrentOption(r[s])}if(t.key?.length===1||t.key==="Backspace"){let r=this.getAllOptions();if(t.metaKey||t.ctrlKey||t.altKey)return;if(!this.open){if(t.key==="Backspace")return;this.show()}t.stopPropagation(),t.preventDefault(),clearTimeout(this.typeToSelectTimeout),this.typeToSelectTimeout=window.setTimeout(()=>this.typeToSelectString="",1e3),t.key==="Backspace"?this.typeToSelectString=this.typeToSelectString.slice(0,-1):this.typeToSelectString+=t.key.toLowerCase();for(let i of r)if(i.label.toLowerCase().startsWith(this.typeToSelectString)){this.setCurrentOption(i);break}}}},this.handleDocumentMouseDown=t=>{let e=t.composedPath();this&&!e.includes(this)&&this.hide()}}static get validators(){let t=[pl({validationElement:Object.assign(document.createElement("select"),{required:!0})})];return[...super.validators,...t]}get validationTarget(){return this.valueInput}set defaultValue(t){this._defaultValue=this.convertDefaultValue(t)}get defaultValue(){return this.convertDefaultValue(this._defaultValue)}rawValuesEqual(t,e){return t==null&&e==null?!0:t==null||e==null||t.length!==e.length?!1:t.every((o,n)=>o===e[n])}convertDefaultValue(t){return!(this.multiple||this.hasAttribute("multiple"))&&Array.isArray(t)&&(t=t[0]),t}set value(t){let e=this.value;t instanceof FormData&&(t=t.getAll(this.name)),t!=null&&!Array.isArray(t)&&(t=[t]);let o=this._value;this._value=t??null,this.rawValuesEqual(o,this._value)||(this.valueHasChanged=!0,this.requestUpdate("value",e))}get value(){let t=this._value??this.defaultValue??null;t!=null&&(t=Array.isArray(t)?t:[t]),this.optionValues=new Set(this.getAllOptions().filter(o=>!o.disabled).map(o=>o.value));let e=t;return t!=null&&(e=t.filter(o=>this.optionValues.has(o)),e=this.multiple?e:e[0],e=e??null),e}handleSizeChange(){_e(this.localName,this.size)}connectedCallback(){super.connectedCallback(),this.processSlotChange(),this.open=!1}disconnectedCallback(){super.disconnectedCallback(),this.removeOpenListeners(),this.cachedOptions=null}updateDefaultValue(){let e=this.getAllOptions().filter(o=>o.hasAttribute("selected")||o.defaultSelected);if(e.length>0){let o=e.map(n=>n.value);this._defaultValue=this.multiple?o:o[0]}this.hasAttribute("value")&&(this._defaultValue=this.getAttribute("value")||null)}addOpenListeners(){document.addEventListener("focusin",this.handleDocumentFocusIn),document.addEventListener("keydown",this.handleDocumentKeyDown),document.addEventListener("mousedown",this.handleDocumentMouseDown),Wr(this),this.getRootNode()!==document&&this.getRootNode().addEventListener("focusin",this.handleDocumentFocusIn)}removeOpenListeners(){document.removeEventListener("focusin",this.handleDocumentFocusIn),document.removeEventListener("keydown",this.handleDocumentKeyDown),document.removeEventListener("mousedown",this.handleDocumentMouseDown),dn(this),this.getRootNode()!==document&&this.getRootNode().removeEventListener("focusin",this.handleDocumentFocusIn)}handleFocus(){this.displayInput.setSelectionRange(0,0)}handleLabelClick(){this.displayInput.focus()}handleComboboxClick(t){t.preventDefault()}handleComboboxMouseDown(t){let o=t.composedPath().some(n=>n instanceof Element&&n.tagName.toLowerCase()==="wa-button");this.disabled||o||(t.preventDefault(),this.displayInput.focus({preventScroll:!0}),this.open=!this.open)}handleComboboxKeyDown(t){t.stopPropagation(),this.handleDocumentKeyDown(t)}handleClearClick(t){t.stopPropagation(),this.hasInteracted=!0,this.valueHasChanged=!0,this.value!==null&&(this.displayLabel="",this.selectionOrder.clear(),this.setSelectedOptions([]),this.displayInput.focus({preventScroll:!0}),this.updateComplete.then(()=>{this.dispatchEvent(new ul),this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}))}handleClearMouseDown(t){t.stopPropagation(),t.preventDefault()}handleOptionClick(t){let o=t.target.closest("wa-option");o&&!o.disabled&&(this.hasInteracted=!0,this.valueHasChanged=!0,this.multiple?this.toggleOptionSelection(o):this.setSelectedOptions(o),this.updateComplete.then(()=>this.displayInput.focus({preventScroll:!0})),this.requestUpdate("value"),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.multiple||(this.hide(),this.displayInput.focus({preventScroll:!0})))}handleDefaultSlotChange(){this.slotChangePending||(this.slotChangePending=!0,queueMicrotask(()=>{this.slotChangePending=!1,this.processSlotChange()}))}processSlotChange(){if(customElements.get("wa-option")||customElements.whenDefined("wa-option").then(()=>this.handleDefaultSlotChange()),this.didSSR&&!this.hasUpdated){this.updateComplete.then(()=>{this.handleDefaultSlotChange()});return}this.cachedOptions=null;let t=this.getAllOptions();this.updateDefaultValue();let e=this.value;if(e==null||!this.valueHasChanged&&!this.hasInteracted){this.selectionChanged();return}Array.isArray(e)||(e=[e]);let o=t.filter(n=>e.includes(n.value));this.setSelectedOptions(o)}handleTagRemove(t,e){if(t.stopPropagation(),this.disabled)return;this.hasInteracted=!0,this.valueHasChanged=!0;let o=e;if(!o){let n=t.target.closest("wa-tag[data-value]");if(n){let r=n.dataset.value;o=this.selectedOptions.find(i=>i.value===r)}}o&&(this.toggleOptionSelection(o,!1),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}))}getAllOptions(){return this.cachedOptions?this.cachedOptions:this?.querySelectorAll?(this.cachedOptions=[...this.querySelectorAll("wa-option")],this.cachedOptions):[]}getFirstOption(){return this.querySelector("wa-option")}setCurrentOption(t){this.getAllOptions().forEach(o=>{o.current=!1,o.tabIndex=-1}),t&&(this.currentOption=t,t.current=!0,t.tabIndex=0,t.focus({preventScroll:!0}),this.open&&!this.listbox.hidden&&Mo(t,this.listbox,"vertical","auto"))}setSelectedOptions(t){let e=this.getAllOptions(),o=Array.isArray(t)?t:[t];e.forEach(n=>{o.includes(n)||(n.selected=!1)}),o.length&&o.forEach(n=>n.selected=!0),this.selectionChanged()}toggleOptionSelection(t,e){e===!0||e===!1?t.selected=e:t.selected=!t.selected,this.selectionChanged()}selectionChanged(){let e=this.getAllOptions().filter(s=>{if(!this.hasInteracted&&!this.valueHasChanged){let a=this.defaultValue,l=Array.isArray(a)?a:[a];return s.hasAttribute("selected")||s.defaultSelected||s.selected||l?.includes(s.value)}return s.selected}),o=new Set(e.map(s=>s.value));for(let s of this.selectionOrder.keys())o.has(s)||this.selectionOrder.delete(s);let r=(this.selectionOrder.size>0?Math.max(...this.selectionOrder.values()):-1)+1;for(let s of e)this.selectionOrder.has(s.value)||this.selectionOrder.set(s.value,r++);this.selectedOptions=e.sort((s,a)=>{let l=this.selectionOrder.get(s.value)??0,c=this.selectionOrder.get(a.value)??0;return l-c});let i=new Set(this.selectedOptions.map(s=>s.value));if(i.size>0||this._value){let s=this._value;if(this._value==null){let a=this.defaultValue??[];this._value=Array.isArray(a)?a:[a]}this._value=this._value?.filter(a=>!this.optionValues?.has(a))??null,this._value?.unshift(...i),this.requestUpdate("value",s)}if(this.multiple)this.placeholder&&!this.value?.length?this.displayLabel="":this.displayLabel=this.localize.term("numOptionsSelected",this.selectedOptions.length);else{let s=this.selectedOptions[0];this.displayLabel=s?.label??""}this.updateComplete.then(()=>{this.updateValidity()})}get tags(){return this.selectedOptions.map((t,e)=>{if(e<this.maxOptionsVisible||this.maxOptionsVisible<=0){let o=this.getTag(t,e);return o?typeof o=="string"?hl(o):o:null}else if(e===this.maxOptionsVisible)return nt`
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
        `;return null})}updated(t){super.updated(t),(t.has("value")||t.has("displayLabel"))&&this.customStates.set("blank",!this.value&&!this.displayLabel)}handleDisabledChange(){this.disabled&&this.open&&(this.open=!1)}handleValueChange(){let t=this.getAllOptions(),e=Array.isArray(this.value)?this.value:[this.value],o=t.filter(n=>e.includes(n.value));this.setSelectedOptions(o),this.updateValidity()}async handleOpenChange(){if(this.open&&!this.disabled){this.setCurrentOption(this.selectedOptions[0]||this.getFirstOption());let t=new sn;if(this.dispatchEvent(t),t.defaultPrevented){this.open=!1;return}this.addOpenListeners(),this.listbox.hidden=!1,this.popup.active=!0,requestAnimationFrame(()=>{this.setCurrentOption(this.currentOption)}),await un(this.popup.popup,"show"),this.currentOption&&Mo(this.currentOption,this.listbox,"vertical","auto"),this.dispatchEvent(new cn)}else{let t=new an;if(this.dispatchEvent(t),t.defaultPrevented){this.open=!1;return}this.removeOpenListeners(),await un(this.popup.popup,"hide"),this.listbox.hidden=!0,this.popup.active=!1,this.dispatchEvent(new ln)}}async show(){if(this.open||this.disabled){this.open=!1;return}return this.open=!0,Xe(this,"wa-after-show")}async hide(){if(!this.open||this.disabled){this.open=!1;return}return this.open=!1,Xe(this,"wa-after-hide")}focus(t){this.displayInput.focus(t)}blur(){this.displayInput.blur()}formResetCallback(){this.selectionOrder.clear(),this.value=this.defaultValue,super.formResetCallback(),this.handleValueChange(),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))})}render(){let t=this.hasSlotController.test("label","withLabel"),e=this.hasSlotController.test("hint","withHint"),o=this.label?!0:!!t,n=this.hint?!0:!!e,r=(this.hasUpdated||!1)&&this.withClear&&!this.disabled&&(this.displayLabel||this.value&&this.value.length>0);return nt`
      <div
        part="form-control"
        class=${_t({"form-control":!0,"form-control-has-label":o})}
      >
        <label
          id="label"
          part="form-control-label label"
          class=${_t({label:!0,"has-label":o})}
          aria-hidden=${o?"false":"true"}
          @click=${this.handleLabelClick}
        >
          <slot name="label">${this.label}</slot>
        </label>

        <div part="form-control-input" class="form-control-input">
          <wa-popup
            class=${_t({select:!0,open:this.open,disabled:this.disabled,enabled:!this.disabled,multiple:this.multiple,"has-selection":this.selectedOptions.length>0})}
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
              ${this.multiple&&this.hasUpdated?nt`<div part="tags" class="tags" @wa-remove=${this.handleTagRemove}>${this.tags}</div>`:""}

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

              ${r?nt`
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
          class=${_t({"has-slotted":n})}
          aria-hidden=${n?"false":"true"}
          >${this.hint}</slot
        >
      </div>
    `}};xt.css=[dl,rn,ze];m([ct(".select")],xt.prototype,"popup",2);m([ct(".combobox")],xt.prototype,"combobox",2);m([ct(".display-input")],xt.prototype,"displayInput",2);m([ct(".value-input")],xt.prototype,"valueInput",2);m([ct(".listbox")],xt.prototype,"listbox",2);m([Nt()],xt.prototype,"displayLabel",2);m([Nt()],xt.prototype,"currentOption",2);m([Nt()],xt.prototype,"selectedOptions",2);m([S({reflect:!0})],xt.prototype,"name",2);m([S({attribute:!1})],xt.prototype,"defaultValue",1);m([S({attribute:"value",reflect:!1})],xt.prototype,"value",1);m([S({reflect:!0})],xt.prototype,"size",2);m([pt("size")],xt.prototype,"handleSizeChange",1);m([S()],xt.prototype,"placeholder",2);m([S({type:Boolean,reflect:!0})],xt.prototype,"multiple",2);m([S({attribute:"max-options-visible",type:Number})],xt.prototype,"maxOptionsVisible",2);m([S({type:Boolean})],xt.prototype,"disabled",2);m([S({attribute:"with-clear",type:Boolean})],xt.prototype,"withClear",2);m([S({type:Boolean,reflect:!0})],xt.prototype,"open",2);m([S({reflect:!0})],xt.prototype,"appearance",2);m([S({type:Boolean,reflect:!0})],xt.prototype,"pill",2);m([S()],xt.prototype,"label",2);m([S({reflect:!0})],xt.prototype,"placement",2);m([S({attribute:"hint"})],xt.prototype,"hint",2);m([S({attribute:"with-label",type:Boolean})],xt.prototype,"withLabel",2);m([S({attribute:"with-hint",type:Boolean})],xt.prototype,"withHint",2);m([S({type:Boolean,reflect:!0})],xt.prototype,"required",2);m([S({attribute:!1})],xt.prototype,"getTag",2);m([pt("disabled",{waitUntilFirstUpdate:!0})],xt.prototype,"handleDisabledChange",1);m([pt("value",{waitUntilFirstUpdate:!0})],xt.prototype,"handleValueChange",1);m([pt("open",{waitUntilFirstUpdate:!0})],xt.prototype,"handleOpenChange",1);xt=m([At("wa-select")],xt);xt.disableWarning?.("change-in-update");/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ml=class extends Event{constructor(){super("wa-remove",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var fl=dt`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ke=class extends Ot{constructor(){super(...arguments),this.localize=new Wt(this),this.variant="neutral",this.appearance="filled-outlined",this.size="m",this.pill=!1,this.withRemove=!1}handleSizeChange(){_e(this.localName,this.size)}handleRemoveClick(){this.dispatchEvent(new ml)}render(){return nt`
      <slot part="content" class="content"></slot>

      ${this.withRemove?nt`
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
    `}};Ke.css=[fl,Nr,ze];m([S({reflect:!0})],Ke.prototype,"variant",2);m([S({reflect:!0})],Ke.prototype,"appearance",2);m([S({reflect:!0})],Ke.prototype,"size",2);m([pt("size")],Ke.prototype,"handleSizeChange",1);m([S({type:Boolean,reflect:!0})],Ke.prototype,"pill",2);m([S({attribute:"with-remove",type:Boolean})],Ke.prototype,"withRemove",2);Ke=m([At("wa-tag")],Ke);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var gl=dt`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function jn(t,e=0){if(!t||!globalThis.Node)return"";if(typeof t[Symbol.iterator]=="function")return(Array.isArray(t)?t:[...t]).map(r=>jn(r,--e)).join("");let o=t;if(o.nodeType===Node.TEXT_NODE)return o.textContent??"";if(o.nodeType===Node.ELEMENT_NODE){let n=o;if(n.hasAttribute("slot")||n.matches("style, script"))return"";if(n instanceof HTMLSlotElement){let r=n.assignedNodes({flatten:!0});if(r.length>0)return jn(r,--e)}return e>-1?jn(n,--e):n.textContent??""}return o.hasChildNodes()?jn(o.childNodes,--e):""}var ke=class extends Ot{constructor(){super(...arguments),this.localize=new Wt(this),this.cachedDefaultLabel="",this.isInitialized=!1,this.isDefaultLabelDirty=!0,this.current=!1,this.value="",this.disabled=!1,this.selected=!1,this.defaultSelected=!1,this._label="",this.handleHover=t=>{t.type==="mouseenter"?this.customStates.set("hover",!0):t.type==="mouseleave"&&this.customStates.set("hover",!1)}}set label(t){let e=this._label;this._label=t||"",this._label!==e&&this.requestUpdate("label",e)}get label(){return this._label?this._label:this.defaultLabel}get defaultLabel(){return(this.isDefaultLabelDirty||!this.cachedDefaultLabel)&&this.updateDefaultLabel(),this.cachedDefaultLabel}connectedCallback(){super.connectedCallback(),this.setAttribute("role","option"),this.setAttribute("aria-selected","false"),this.addEventListener("mouseenter",this.handleHover),this.addEventListener("mouseleave",this.handleHover)}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener("mouseenter",this.handleHover),this.removeEventListener("mouseleave",this.handleHover)}handleDefaultSlotChange(){if(this.isDefaultLabelDirty=!0,!this.isInitialized){this.isInitialized=!0;return}let t=this.closest("wa-select, wa-combobox");t&&customElements.whenDefined(t.localName).then(()=>t.handleDefaultSlotChange?.())}willUpdate(t){t.has("defaultSelected")&&(this.didSSR&&this.hasUpdated||!this.didSSR)&&this.syncDefaultSelected(),super.willUpdate(t)}syncDefaultSelected(){if("closest"in this&&!this.closest("wa-combobox, wa-select")?.hasInteracted&&this.defaultSelected){let t=this.selected;this.selected=this.defaultSelected,this.requestUpdate("selected",t)}}updated(t){t.has("disabled")&&(this.setAttribute("aria-disabled",this.disabled?"true":"false"),this.customStates.set("disabled",this.disabled)),t.has("selected")&&(this.setAttribute("aria-selected",this.selected?"true":"false"),this.customStates.set("selected",this.selected)),t.has("value")&&(typeof this.value!="string"&&(this.value=String(this.value)),this.handleDefaultSlotChange()),t.has("current")&&this.customStates.set("current",this.current),super.updated(t)}async firstUpdated(t){if(super.firstUpdated(t),this.didSSR&&!this.hasUpdated?(await this.updateComplete,this.syncDefaultSelected()):this.syncDefaultSelected(),this.selected&&!this.defaultSelected){let e=this.closest("wa-select, wa-combobox");e&&!e.hasInteracted&&(await customElements.whenDefined(e?.localName),await e.updateComplete,e.selectionChanged?.())}}updateDefaultLabel(){let t=this.cachedDefaultLabel;this.cachedDefaultLabel=jn(this).trim(),this.isDefaultLabelDirty=!1;let e=this.cachedDefaultLabel!==t;return!this._label&&e&&this.requestUpdate("label",t),e}render(){let t=this.selected;return this.didSSR&&!this.hasUpdated?(this.updateComplete.then(()=>{this.requestUpdate()}),Rt):nt`
      ${t?nt`<wa-icon
            part="checked-icon"
            class="check"
            name="check"
            library="system"
            variant="solid"
            aria-hidden="true"
          ></wa-icon>`:nt`<span part="checked-icon" class="check" aria-hidden="true"></span>`}
      <slot part="start" name="start" class="start"></slot>
      <slot part="label" class="label" @slotchange=${this.handleDefaultSlotChange}></slot>
      <slot part="end" name="end" class="end"></slot>
    `}};ke.css=gl;m([ct(".label")],ke.prototype,"defaultSlot",2);m([Nt()],ke.prototype,"current",2);m([S({reflect:!0})],ke.prototype,"value",2);m([S({type:Boolean})],ke.prototype,"disabled",2);m([S({type:Boolean,attribute:!1})],ke.prototype,"selected",2);m([S({type:Boolean,attribute:"selected"})],ke.prototype,"defaultSelected",2);m([S()],ke.prototype,"label",1);ke=m([At("wa-option")],ke);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var bl=class extends Event{constructor(){super("wa-reposition",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var wl=dt`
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
`;var Pe=Math.min,Ce=Math.max,qn=Math.round,Un=Math.floor,Fe=t=>({x:t,y:t}),Hp={left:"right",right:"left",bottom:"top",top:"bottom"};function cs(t,e,o){return Ce(t,Pe(e,o))}function Oo(t,e){return typeof t=="function"?t(e):t}function mo(t){return t.split("-")[0]}function _o(t){return t.split("-")[1]}function ds(t){return t==="x"?"y":"x"}function Gr(t){return t==="y"?"height":"width"}function Ie(t){let e=t[0];return e==="t"||e==="b"?"y":"x"}function Yr(t){return ds(Ie(t))}function xl(t,e,o){o===void 0&&(o=!1);let n=_o(t),r=Yr(t),i=Gr(r),s=r==="x"?n===(o?"end":"start")?"right":"left":n==="start"?"bottom":"top";return e.reference[i]>e.floating[i]&&(s=Wn(s)),[s,Wn(s)]}function kl(t){let e=Wn(t);return[Ur(t),e,Ur(e)]}function Ur(t){return t.includes("start")?t.replace("start","end"):t.replace("end","start")}var vl=["left","right"],yl=["right","left"],Vp=["top","bottom"],jp=["bottom","top"];function Wp(t,e,o){switch(t){case"top":case"bottom":return o?e?yl:vl:e?vl:yl;case"left":case"right":return e?Vp:jp;default:return[]}}function Cl(t,e,o,n){let r=_o(t),i=Wp(mo(t),o==="start",n);return r&&(i=i.map(s=>s+"-"+r),e&&(i=i.concat(i.map(Ur)))),i}function Wn(t){let e=mo(t);return Hp[e]+t.slice(e.length)}function qp(t){var e,o,n,r;return{top:(e=t.top)!=null?e:0,right:(o=t.right)!=null?o:0,bottom:(n=t.bottom)!=null?n:0,left:(r=t.left)!=null?r:0}}function us(t){return typeof t!="number"?qp(t):{top:t,right:t,bottom:t,left:t}}function zo(t){let{x:e,y:o,width:n,height:r}=t;return{width:n,height:r,top:o,left:e,right:e+n,bottom:o+r,x:e,y:o}}function Sl(t,e,o){let{reference:n,floating:r}=t,i=Ie(e),s=Yr(e),a=Gr(s),l=mo(e),c=i==="y",d=n.x+n.width/2-r.width/2,p=n.y+n.height/2-r.height/2,u=n[a]/2-r[a]/2,h;switch(l){case"top":h={x:d,y:n.y-r.height};break;case"bottom":h={x:d,y:n.y+n.height};break;case"right":h={x:n.x+n.width,y:p};break;case"left":h={x:n.x-r.width,y:p};break;default:h={x:n.x,y:n.y}}let f=_o(e);return f&&(h[s]+=u*(f==="end"?1:-1)*(o&&c?-1:1)),h}async function Ll(t,e){var o;e===void 0&&(e={});let{x:n,y:r,platform:i,rects:s,elements:a,strategy:l}=t,{boundary:c="clippingAncestors",rootBoundary:d="viewport",elementContext:p="floating",altBoundary:u=!1,padding:h=0}=Oo(e,t),f=us(h),w=a[u?p==="floating"?"reference":"floating":p],k=zo(await i.getClippingRect({element:(o=await(i.isElement==null?void 0:i.isElement(w)))==null||o?w:w.contextElement||await(i.getDocumentElement==null?void 0:i.getDocumentElement(a.floating)),boundary:c,rootBoundary:d,strategy:l})),I=p==="floating"?{x:n,y:r,width:s.floating.width,height:s.floating.height}:s.reference,X=await(i.getOffsetParent==null?void 0:i.getOffsetParent(a.floating)),G=await(i.isElement==null?void 0:i.isElement(X))&&await(i.getScale==null?void 0:i.getScale(X))||{x:1,y:1},et=zo(i.convertOffsetParentRelativeRectToViewportRelativeRect?await i.convertOffsetParentRelativeRectToViewportRelativeRect({elements:a,rect:I,offsetParent:X,strategy:l}):I);return{top:(k.top-et.top+f.top)/G.y,bottom:(et.bottom-k.bottom+f.bottom)/G.y,left:(k.left-et.left+f.left)/G.x,right:(et.right-k.right+f.right)/G.x}}var Up=50,El=async(t,e,o)=>{let{placement:n="bottom",strategy:r="absolute",middleware:i=[],platform:s}=o,a=s.detectOverflow?s:{...s,detectOverflow:Ll},l=await(s.isRTL==null?void 0:s.isRTL(e)),c=await s.getElementRects({reference:t,floating:e,strategy:r}),{x:d,y:p}=Sl(c,n,l),u=n,h=0,f={};for(let $=0;$<i.length;$++){let w=i[$];if(!w)continue;let{name:k,fn:I}=w,{x:X,y:G,data:et,reset:mt}=await I({x:d,y:p,initialPlacement:n,placement:u,strategy:r,middlewareData:f,rects:c,platform:a,elements:{reference:t,floating:e}});d=X??d,p=G??p,f[k]={...f[k],...et},mt&&h<Up&&(h++,typeof mt=="object"&&(mt.placement&&(u=mt.placement),mt.rects&&(c=mt.rects===!0?await s.getElementRects({reference:t,floating:e,strategy:r}):mt.rects),{x:d,y:p}=Sl(c,u,l)),$=-1)}return{x:d,y:p,placement:u,strategy:r,middlewareData:f}},$l=t=>({name:"arrow",options:t,async fn(e){let{x:o,y:n,placement:r,rects:i,platform:s,elements:a,middlewareData:l}=e,{element:c,padding:d=0}=Oo(t,e)||{};if(c==null)return{};let p=us(d),u={x:o,y:n},h=Yr(r),f=Gr(h),$=await s.getDimensions(c),w=h==="y",k=w?"top":"left",I=w?"bottom":"right",X=w?"clientHeight":"clientWidth",G=i.reference[f]+i.reference[h]-u[h]-i.floating[f],et=u[h]-i.reference[h],mt=await(s.getOffsetParent==null?void 0:s.getOffsetParent(c)),Lt=mt?mt[X]:0;(!Lt||!await(s.isElement==null?void 0:s.isElement(mt)))&&(Lt=a.floating[X]||i.floating[f]);let K=G/2-et/2,at=Lt/2-$[f]/2-1,Q=Pe(p[k],at),ne=Pe(p[I],at),Ht=Lt-$[f]-ne,ie=Lt/2-$[f]/2+K,jt=cs(Q,ie,Ht),Kt=!l.arrow&&_o(r)!=null&&ie!==jt&&i.reference[f]/2-(ie<Q?Q:ne)-$[f]/2<0,xe=Kt?ie<Q?ie-Q:ie-Ht:0;return{[h]:u[h]+xe,data:{[h]:jt,centerOffset:ie-jt-xe,...Kt&&{alignmentOffset:xe}},reset:Kt}}});var Al=function(t){return t===void 0&&(t={}),{name:"flip",options:t,async fn(e){var o,n;let{placement:r,middlewareData:i,rects:s,initialPlacement:a,platform:l,elements:c}=e,{mainAxis:d=!0,crossAxis:p=!0,fallbackPlacements:u,fallbackStrategy:h="bestFit",fallbackAxisSideDirection:f="none",flipAlignment:$=!0,...w}=Oo(t,e);if((o=i.arrow)!=null&&o.alignmentOffset)return{};let k=mo(r),I=Ie(a),X=mo(a)===a,G=await(l.isRTL==null?void 0:l.isRTL(c.floating)),et=u||(X||!$?[Wn(a)]:kl(a)),mt=f!=="none";!u&&mt&&et.push(...Cl(a,$,f,G));let Lt=[a,...et],K=await l.detectOverflow(e,w),at=[],Q=((n=i.flip)==null?void 0:n.overflows)||[];if(d&&at.push(K[k]),p){let jt=xl(r,s,G);at.push(K[jt[0]],K[jt[1]])}if(Q=[...Q,{placement:r,overflows:at}],!at.every(jt=>jt<=0)){var ne,Ht;let jt=(((ne=i.flip)==null?void 0:ne.index)||0)+1,Kt=Lt[jt];if(Kt&&(!(p==="alignment"?I!==Ie(Kt):!1)||Q.every(Zt=>Ie(Zt.placement)===I?Zt.overflows[0]>0:!0)))return{data:{index:jt,overflows:Q},reset:{placement:Kt}};let xe=(Ht=Q.filter(qe=>qe.overflows[0]<=0).sort((qe,Zt)=>qe.overflows[1]-Zt.overflows[1])[0])==null?void 0:Ht.placement;if(!xe)switch(h){case"bestFit":{var ie;let qe=(ie=Q.filter(Zt=>{if(mt){let se=Ie(Zt.placement);return se===I||se==="y"}return!0}).map(Zt=>[Zt.placement,Zt.overflows.filter(se=>se>0).reduce((se,io)=>se+io,0)]).sort((Zt,se)=>Zt[1]-se[1])[0])==null?void 0:ie[0];qe&&(xe=qe);break}case"initialPlacement":xe=a;break}if(r!==xe)return{reset:{placement:xe}}}return{}}}};var Gp=new Set(["left","top"]);async function Yp(t,e){let{placement:o,platform:n,elements:r}=t,i=await(n.isRTL==null?void 0:n.isRTL(r.floating)),s=mo(o),a=_o(o),l=Ie(o)==="y",c=Gp.has(s)?-1:1,d=i&&l?-1:1,p=Oo(e,t),{mainAxis:u,crossAxis:h,alignmentAxis:f}=typeof p=="number"?{mainAxis:p,crossAxis:0,alignmentAxis:null}:{mainAxis:p.mainAxis||0,crossAxis:p.crossAxis||0,alignmentAxis:p.alignmentAxis};return a&&typeof f=="number"&&(h=a==="end"?f*-1:f),l?{x:h*d,y:u*c}:{x:u*c,y:h*d}}var Ml=function(t){return t===void 0&&(t=0),{name:"offset",options:t,async fn(e){var o,n;let{x:r,y:i,placement:s,middlewareData:a}=e,l=await Yp(e,t);return s===((o=a.offset)==null?void 0:o.placement)&&(n=a.arrow)!=null&&n.alignmentOffset?{}:{x:r+l.x,y:i+l.y,data:{...l,placement:s}}}}},Tl=function(t){return t===void 0&&(t={}),{name:"shift",options:t,async fn(e){let{x:o,y:n,placement:r,platform:i}=e,{mainAxis:s=!0,crossAxis:a=!1,limiter:l={fn:I=>{let{x:X,y:G}=I;return{x:X,y:G}}},...c}=Oo(t,e),d={x:o,y:n},p=await i.detectOverflow(e,c),u=Ie(r),h=ds(u),f=d[h],$=d[u],w=(I,X)=>cs(X+p[I==="y"?"top":"left"],X,X-p[I==="y"?"bottom":"right"]);s&&(f=w(h,f)),a&&($=w(u,$));let k=l.fn({...e,[h]:f,[u]:$});return{...k,data:{x:k.x-o,y:k.y-n,enabled:{[h]:s,[u]:a}}}}}};var Rl=function(t){return t===void 0&&(t={}),{name:"size",options:t,async fn(e){let{placement:o,rects:n,platform:r,elements:i}=e,{apply:s=()=>{},...a}=Oo(t,e),l=await r.detectOverflow(e,a),c=mo(o),d=_o(o),p=Ie(o)==="y",{width:u,height:h}=n.floating,f,$;c==="top"||c==="bottom"?(f=c,$=d===(await(r.isRTL==null?void 0:r.isRTL(i.floating))?"start":"end")?"left":"right"):($=c,f=d==="end"?"top":"bottom");let w=h-l.top-l.bottom,k=u-l.left-l.right,I=Pe(h-l[f],w),X=Pe(u-l[$],k),G=e.middlewareData.shift,et=!G,mt=I,Lt=X;G!=null&&G.enabled.x&&(Lt=k),G!=null&&G.enabled.y&&(mt=w),et&&!d&&(p?Lt=u-2*Ce(l.left,l.right):mt=h-2*Ce(l.top,l.bottom)),await s({...e,availableWidth:Lt,availableHeight:mt});let K=await r.getDimensions(i.floating);return u!==K.width||h!==K.height?{reset:{rects:!0}}:{}}}};function Xr(){return typeof window<"u"}function Fo(t){return _l(t)?(t.nodeName||"").toLowerCase():"#document"}function le(t){var e;return(t==null||(e=t.ownerDocument)==null?void 0:e.defaultView)||window}function Be(t){var e;return(e=(_l(t)?t.ownerDocument:t.document)||window.document)==null?void 0:e.documentElement}function _l(t){return Xr()?t instanceof Node||t instanceof le(t).Node:!1}function Se(t){return Xr()?t instanceof Element||t instanceof le(t).Element:!1}function Je(t){return Xr()?t instanceof HTMLElement||t instanceof le(t).HTMLElement:!1}function Ol(t){return!Xr()||typeof ShadowRoot>"u"?!1:t instanceof ShadowRoot||t instanceof le(t).ShadowRoot}function Gn(t){let{overflow:e,overflowX:o,overflowY:n,display:r}=Le(t);return/auto|scroll|overlay|hidden|clip/.test(e+n+o)&&r!=="inline"&&r!=="contents"}function zl(t){return/^(table|td|th)$/.test(Fo(t))}function Yn(t){try{if(t.matches(":popover-open"))return!0}catch{}try{return t.matches(":modal")}catch{return!1}}var Xp=/transform|translate|scale|rotate|perspective|filter/,Kp=/paint|layout|strict|content/,Po=t=>!!t&&t!=="none",ps;function pn(t){let e=Se(t)?Le(t):t;return Po(e.transform)||Po(e.translate)||Po(e.scale)||Po(e.rotate)||Po(e.perspective)||!Kr()&&(Po(e.backdropFilter)||Po(e.filter))||Xp.test(e.willChange||"")||Kp.test(e.contain||"")}function Pl(t){let e=fo(t);for(;Je(e)&&!hn(e);){if(pn(e))return e;if(Yn(e))return null;e=fo(e)}return null}function Kr(){return ps==null&&(ps=typeof CSS<"u"&&CSS.supports&&CSS.supports("-webkit-backdrop-filter","none")),ps}function hn(t){return/^(html|body|#document)$/.test(Fo(t))}function Le(t){return le(t).getComputedStyle(t)}function Xn(t){return Se(t)?{scrollLeft:t.scrollLeft,scrollTop:t.scrollTop}:{scrollLeft:t.scrollX,scrollTop:t.scrollY}}function fo(t){if(Fo(t)==="html")return t;let e=t.assignedSlot||t.parentNode||Ol(t)&&t.host||Be(t);return Ol(e)?e.host:e}function Fl(t){let e=fo(t);return hn(e)?(t.ownerDocument||t).body:Je(e)&&Gn(e)?e:Fl(e)}function Ze(t,e,o){var n;e===void 0&&(e=[]),o===void 0&&(o=!0);let r=Fl(t),i=r===((n=t.ownerDocument)==null?void 0:n.body),s=le(r);if(i){let a=Zr(s);return e.concat(s,s.visualViewport||[],Gn(r)?r:[],a&&o?Ze(a):[])}else return e.concat(r,Ze(r,[],o))}function Zr(t){return t.parent&&Object.getPrototypeOf(t.parent)?t.frameElement:null}function Nl(t){let e=Le(t),o=parseFloat(e.width)||0,n=parseFloat(e.height)||0,r=Je(t),i=r?t.offsetWidth:o,s=r?t.offsetHeight:n,a=qn(o)!==i||qn(n)!==s;return a&&(o=i,n=s),{width:o,height:n,$:a}}function ms(t){return Se(t)?t:t.contextElement}function mn(t){let e=ms(t);if(!Je(e))return Fe(1);let o=e.getBoundingClientRect(),{width:n,height:r,$:i}=Nl(e),s=(i?qn(o.width):o.width)/n,a=(i?qn(o.height):o.height)/r;return(!s||!Number.isFinite(s))&&(s=1),(!a||!Number.isFinite(a))&&(a=1),{x:s,y:a}}var Zp=Fe(0);function Dl(t){let e=le(t);return!Kr()||!e.visualViewport?Zp:{x:e.visualViewport.offsetLeft,y:e.visualViewport.offsetTop}}function Jp(t,e,o){return e===void 0&&(e=!1),!!o&&e&&o===le(t)}function Io(t,e,o,n){e===void 0&&(e=!1),o===void 0&&(o=!1);let r=t.getBoundingClientRect(),i=ms(t),s=Fe(1);e&&(n?Se(n)&&(s=mn(n)):s=mn(t));let a=Jp(i,o,n)?Dl(i):Fe(0),l=(r.left+a.x)/s.x,c=(r.top+a.y)/s.y,d=r.width/s.x,p=r.height/s.y;if(i&&n){let u=le(i),h=Se(n)?le(n):n,f=u,$=Zr(f);for(;$&&h!==f;){let w=mn($),k=$.getBoundingClientRect(),I=Le($),X=k.left+($.clientLeft+parseFloat(I.paddingLeft))*w.x,G=k.top+($.clientTop+parseFloat(I.paddingTop))*w.y;l*=w.x,c*=w.y,d*=w.x,p*=w.y,l+=X,c+=G,f=le($),$=Zr(f)}}return zo({width:d,height:p,x:l,y:c})}function Jr(t,e){let o=Xn(t).scrollLeft;return e?e.left+o:Io(Be(t)).left+o}function Hl(t,e){let o=t.getBoundingClientRect(),n=o.left+e.scrollLeft-Jr(t,o),r=o.top+e.scrollTop;return{x:n,y:r}}function Qp(t){let{elements:e,rect:o,offsetParent:n,strategy:r}=t,i=r==="fixed",s=Be(n),a=e?Yn(e.floating):!1;if(n===s||a&&i)return o;let l={scrollLeft:0,scrollTop:0},c=Fe(1),d=Fe(0),p=Je(n);if((p||!i)&&((Fo(n)!=="body"||Gn(s))&&(l=Xn(n)),p)){let h=Io(n);c=mn(n),d.x=h.x+n.clientLeft,d.y=h.y+n.clientTop}let u=s&&!p&&!i?Hl(s,l):Fe(0);return{width:o.width*c.x,height:o.height*c.y,x:o.x*c.x-l.scrollLeft*c.x+d.x+u.x,y:o.y*c.y-l.scrollTop*c.y+d.y+u.y}}function th(t){return t.getClientRects?Array.from(t.getClientRects()):[]}function eh(t){let e=Xn(t),o=t.ownerDocument.body,n=Ce(t.scrollWidth,t.clientWidth,o.scrollWidth,o.clientWidth),r=Ce(t.scrollHeight,t.clientHeight,o.scrollHeight,o.clientHeight),i=-e.scrollLeft+Jr(t),s=-e.scrollTop;return Le(o).direction==="rtl"&&(i+=Ce(t.clientWidth,o.clientWidth)-n),{width:n,height:r,x:i,y:s}}var oh=25;function nh(t,e,o){o===void 0&&(o="viewport");let n=o==="layoutViewport",r=le(t),i=Be(t),s=r.visualViewport,a=i.clientWidth,l=i.clientHeight,c=0,d=0;if(s){let u=!Kr()||e==="fixed";n?u||(c=-s.offsetLeft,d=-s.offsetTop):(a=s.width,l=s.height,u&&(c=s.offsetLeft,d=s.offsetTop))}if(Jr(i)<=0){let u=i.ownerDocument,h=u.body,f=getComputedStyle(h),$=u.compatMode==="CSS1Compat"&&parseFloat(f.marginLeft)+parseFloat(f.marginRight)||0,w=Math.abs(i.clientWidth-h.clientWidth-$),k=getComputedStyle(i).scrollbarGutter==="stable both-edges"?w/2:w;k<=oh&&(a-=k)}return{width:a,height:l,x:c,y:d}}function rh(t,e){let o=Io(t,!0,e==="fixed"),n=o.top+t.clientTop,r=o.left+t.clientLeft,i=mn(t),s=t.clientWidth*i.x,a=t.clientHeight*i.y,l=r*i.x,c=n*i.y;return{width:s,height:a,x:l,y:c}}function Il(t,e,o){let n;if(e==="viewport"||e==="layoutViewport")n=nh(t,o,e);else if(e==="document")n=eh(Be(t));else if(Se(e))n=rh(e,o);else{let r=Dl(t);n={x:e.x-r.x,y:e.y-r.y,width:e.width,height:e.height}}return zo(n)}function ih(t,e){let o=e.get(t);if(o)return o;let n=Ze(t,[],!1).filter(a=>Se(a)&&Fo(a)!=="body"),r=null,i=Le(t).position==="fixed",s=i?fo(t):t;for(;Se(s)&&!hn(s);){let a=Le(s),l=pn(s),c=r?r.position:i?"fixed":"";!l&&(c==="fixed"||c==="absolute"&&a.position==="static")?n=n.filter(p=>p!==s):r=a,s=fo(s)}return e.set(t,n),n}function sh(t){let{element:e,boundary:o,rootBoundary:n,strategy:r}=t,s=[...o==="clippingAncestors"?Yn(e)?[]:ih(e,this._c):[].concat(o),n],a=Il(e,s[0],r),l=a.top,c=a.right,d=a.bottom,p=a.left;for(let u=1;u<s.length;u++){let h=Il(e,s[u],r);l=Ce(h.top,l),c=Pe(h.right,c),d=Pe(h.bottom,d),p=Ce(h.left,p)}return{width:c-p,height:d-l,x:p,y:l}}function ah(t){let{width:e,height:o}=Nl(t);return{width:e,height:o}}function lh(t,e,o){let n=Je(e),r=Be(e),i=o==="fixed",s=Io(t,!0,i,e),a={scrollLeft:0,scrollTop:0},l=Fe(0);if((n||!i)&&((Fo(e)!=="body"||Gn(r))&&(a=Xn(e)),n)){let u=Io(e,!0,i,e);l.x=u.x+e.clientLeft,l.y=u.y+e.clientTop}!n&&r&&(l.x=Jr(r));let c=r&&!n&&!i?Hl(r,a):Fe(0),d=s.left+a.scrollLeft-l.x-c.x,p=s.top+a.scrollTop-l.y-c.y;return{x:d,y:p,width:s.width,height:s.height}}function hs(t){return Le(t).position==="static"}function Bl(t,e){if(!Je(t)||Le(t).position==="fixed")return null;if(e)return e(t);let o=t.offsetParent;return Be(t)===o&&(o=o.ownerDocument.body),o}function Vl(t,e){let o=le(t);if(Yn(t))return o;if(!Je(t)){let r=fo(t);for(;r&&!hn(r);){if(Se(r)&&!hs(r))return r;r=fo(r)}return o}let n=Bl(t,e);for(;n&&zl(n)&&hs(n);)n=Bl(n,e);return n&&hn(n)&&hs(n)&&!pn(n)?o:n||Pl(t)||o}var ch=async function(t){let e=this.getOffsetParent||Vl,o=this.getDimensions,n=await o(t.floating);return{reference:lh(t.reference,await e(t.floating),t.strategy),floating:{x:0,y:0,width:n.width,height:n.height}}};function dh(t){return Le(t).direction==="rtl"}var Kn={convertOffsetParentRelativeRectToViewportRelativeRect:Qp,getDocumentElement:Be,getClippingRect:sh,getOffsetParent:Vl,getElementRects:ch,getClientRects:th,getDimensions:ah,getScale:mn,isElement:Se,isRTL:dh};function jl(t,e){return t.x===e.x&&t.y===e.y&&t.width===e.width&&t.height===e.height}function uh(t,e,o){let n=null,r,i=Be(t);function s(){var d;clearTimeout(r),(d=n)==null||d.disconnect(),n=null}function a(d,p){d===void 0&&(d=!1),p===void 0&&(p=1),s();let u=t.getBoundingClientRect(),{left:h,top:f,width:$,height:w}=u;if(d||e(),!$||!w)return;let k=Un(f),I=Un(i.clientWidth-(h+$)),X=Un(i.clientHeight-(f+w)),G=Un(h),mt={rootMargin:-k+"px "+-I+"px "+-X+"px "+-G+"px",threshold:Ce(0,Pe(1,p))||1},Lt=!0;function K(at){let Q=at[0].intersectionRatio;if(!jl(u,t.getBoundingClientRect()))return a();if(Q!==p){if(!Lt)return a();Q?a(!1,Q):r=setTimeout(()=>{a(!1,1e-7)},1e3)}Lt=!1}try{n=new IntersectionObserver(K,{...mt,root:i.ownerDocument})}catch{n=new IntersectionObserver(K,mt)}n.observe(t)}let l=le(t),c=()=>a(o);return l.addEventListener("resize",c),a(!0),()=>{l.removeEventListener("resize",c),s()}}function Wl(t,e,o,n){n===void 0&&(n={});let{ancestorScroll:r=!0,ancestorResize:i=!0,elementResize:s=typeof ResizeObserver=="function",layoutShift:a=typeof IntersectionObserver=="function",animationFrame:l=!1}=n,c=ms(t),d=r||i?[...c?Ze(c):[],...e?Ze(e):[]]:[];d.forEach(k=>{r&&k.addEventListener("scroll",o),i&&k.addEventListener("resize",o)});let p=c&&a?uh(c,o,i):null,u=-1,h=null;s&&(h=new ResizeObserver(k=>{let[I]=k;I&&I.target===c&&h&&e&&(h.unobserve(e),cancelAnimationFrame(u),u=requestAnimationFrame(()=>{var X;(X=h)==null||X.observe(e)})),o()}),c&&!l&&h.observe(c),e&&h.observe(e));let f,$=l?Io(t):null;l&&w();function w(){let k=Io(t);$&&!jl($,k)&&o(),$=k,f=requestAnimationFrame(w)}return o(),()=>{var k;d.forEach(I=>{r&&I.removeEventListener("scroll",o),i&&I.removeEventListener("resize",o)}),p?.(),(k=h)==null||k.disconnect(),h=null,l&&cancelAnimationFrame(f)}}var ql=Ml;var Ul=Tl,Gl=Al,fs=Rl;var Yl=$l;var Xl=(t,e,o)=>{let n=new Map,r=o??{},i={...Kn,...r.platform,_c:n};return El(t,e,{...r,platform:i})};function Kl(t){return ph(t)}function gs(t){return t.assignedSlot?t.assignedSlot:t.parentNode instanceof ShadowRoot?t.parentNode.host:t.parentNode}function ph(t){for(let e=t;e;e=gs(e))if(e instanceof Element&&getComputedStyle(e).display==="none")return null;for(let e=gs(t);e;e=gs(e)){if(!(e instanceof Element))continue;let o=getComputedStyle(e);if(o.display!=="contents"&&(o.position!=="static"||pn(o)||e.tagName==="BODY"))return e}return null}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Zl(t){return t!==null&&typeof t=="object"&&"getBoundingClientRect"in t&&("contextElement"in t?t instanceof Element:!0)}var hh=!!globalThis?.HTMLElement?.prototype.hasOwnProperty("popover"),Mt=class extends Ot{constructor(){super(...arguments),this.localize=new Wt(this),this.SUPPORTS_POPOVER=!1,this.active=!1,this.placement="top",this.boundary="viewport",this.distance=0,this.skidding=0,this.arrow=!1,this.arrowPlacement="anchor",this.arrowPadding=10,this.flip=!1,this.flipFallbackPlacements="",this.flipFallbackStrategy="best-fit",this.flipPadding=0,this.shift=!1,this.shiftPadding=0,this.autoSizePadding=0,this.hoverBridge=!1,this.updateHoverBridge=()=>{if(this.hoverBridge&&this.anchorEl&&this.popup){let t=this.anchorEl.getBoundingClientRect(),e=this.popup.getBoundingClientRect(),o=this.placement.includes("top")||this.placement.includes("bottom"),n=0,r=0,i=0,s=0,a=0,l=0,c=0,d=0;o?t.top<e.top?(n=t.left,r=t.bottom,i=t.right,s=t.bottom,a=e.left,l=e.top,c=e.right,d=e.top):(n=e.left,r=e.bottom,i=e.right,s=e.bottom,a=t.left,l=t.top,c=t.right,d=t.top):t.left<e.left?(n=t.right,r=t.top,i=e.left,s=e.top,a=t.right,l=t.bottom,c=e.left,d=e.bottom):(n=e.right,r=e.top,i=t.left,s=t.top,a=e.right,l=e.bottom,c=t.left,d=t.bottom),this.style.setProperty("--hover-bridge-top-left-x",`${n}px`),this.style.setProperty("--hover-bridge-top-left-y",`${r}px`),this.style.setProperty("--hover-bridge-top-right-x",`${i}px`),this.style.setProperty("--hover-bridge-top-right-y",`${s}px`),this.style.setProperty("--hover-bridge-bottom-left-x",`${a}px`),this.style.setProperty("--hover-bridge-bottom-left-y",`${l}px`),this.style.setProperty("--hover-bridge-bottom-right-x",`${c}px`),this.style.setProperty("--hover-bridge-bottom-right-y",`${d}px`)}}}async connectedCallback(){super.connectedCallback(),await this.updateComplete,this.SUPPORTS_POPOVER=hh,this.start()}disconnectedCallback(){super.disconnectedCallback(),this.stop()}async updated(t){super.updated(t),t.has("active")&&(this.active?this.start():this.stop()),t.has("anchor")&&this.handleAnchorChange(),this.active&&(await this.updateComplete,this.reposition())}async handleAnchorChange(){if(await this.stop(),this.anchor&&typeof this.anchor=="string"){let t=this.getRootNode();this.anchorEl=t.getElementById(this.anchor)}else this.anchor instanceof Element||Zl(this.anchor)?this.anchorEl=this.anchor:this.anchorEl=this.querySelector('[slot="anchor"]');this.anchorEl instanceof HTMLSlotElement&&(this.anchorEl=this.anchorEl.assignedElements({flatten:!0})[0]),this.anchorEl&&this.start()}start(){if(!this.anchorEl||!this.active||!this.isConnected)return;this.cleanup?.(),this.cleanup=void 0,this.popup?.showPopover?.();let t=Wl(this.anchorEl,this.popup,()=>{this.reposition()});if(!this.active||!this.isConnected){t();return}this.cleanup=t}async stop(){return new Promise(t=>{this.popup?.hidePopover?.(),this.cleanup?(this.cleanup(),this.cleanup=void 0,this.removeAttribute("data-current-placement"),this.style.removeProperty("--auto-size-available-width"),this.style.removeProperty("--auto-size-available-height"),requestAnimationFrame(()=>t())):t()})}reposition(){if(!this.active||!this.anchorEl||!this.popup)return;let t=[ql({mainAxis:this.distance,crossAxis:this.skidding})];this.sync?t.push(fs({apply:({rects:n})=>{let r=this.sync==="width"||this.sync==="both",i=this.sync==="height"||this.sync==="both";this.popup.style.width=r?`${n.reference.width}px`:"",this.popup.style.height=i?`${n.reference.height}px`:""}})):(this.popup.style.width="",this.popup.style.height="");let e;this.SUPPORTS_POPOVER&&!Zl(this.anchor)&&this.boundary==="scroll"&&(e=Ze(this.anchorEl).filter(n=>n instanceof Element)),this.flip&&t.push(Gl({boundary:this.flipBoundary||e,fallbackPlacements:this.flipFallbackPlacements,fallbackStrategy:this.flipFallbackStrategy==="best-fit"?"bestFit":"initialPlacement",padding:this.flipPadding})),this.shift&&t.push(Ul({boundary:this.shiftBoundary||e,padding:this.shiftPadding})),this.autoSize?t.push(fs({boundary:this.autoSizeBoundary||e,padding:this.autoSizePadding,apply:({availableWidth:n,availableHeight:r})=>{this.autoSize==="vertical"||this.autoSize==="both"?this.style.setProperty("--auto-size-available-height",`${r}px`):this.style.removeProperty("--auto-size-available-height"),this.autoSize==="horizontal"||this.autoSize==="both"?this.style.setProperty("--auto-size-available-width",`${n}px`):this.style.removeProperty("--auto-size-available-width")}})):(this.style.removeProperty("--auto-size-available-width"),this.style.removeProperty("--auto-size-available-height")),this.arrow&&t.push(Yl({element:this.arrowEl,padding:this.arrowPadding}));let o=this.SUPPORTS_POPOVER?n=>Kn.getOffsetParent(n,Kl):Kn.getOffsetParent;Xl(this.anchorEl,this.popup,{placement:this.placement,middleware:t,strategy:this.SUPPORTS_POPOVER?"absolute":"fixed",platform:{...Kn,getOffsetParent:o}}).then(({x:n,y:r,middlewareData:i,placement:s})=>{let a=this.localize.dir()==="rtl",l={top:"bottom",right:"left",bottom:"top",left:"right"}[s.split("-")[0]];if(this.setAttribute("data-current-placement",s),Object.assign(this.popup.style,{left:`${n}px`,top:`${r}px`}),this.arrow){let c=i.arrow.x,d=i.arrow.y,p="",u="",h="",f="";if(this.arrowPlacement==="start"){let $=typeof c=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"";p=typeof d=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"",u=a?$:"",f=a?"":$}else if(this.arrowPlacement==="end"){let $=typeof c=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"";u=a?"":$,f=a?$:"",h=typeof d=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:""}else this.arrowPlacement==="center"?(f=typeof c=="number"?"calc(50% - var(--arrow-size-diagonal))":"",p=typeof d=="number"?"calc(50% - var(--arrow-size-diagonal))":""):(f=typeof c=="number"?`${c}px`:"",p=typeof d=="number"?`${d}px`:"");Object.assign(this.arrowEl.style,{top:p,right:u,bottom:h,left:f,[l]:"calc(var(--arrow-base-offset) - var(--arrow-size-diagonal))"})}}),requestAnimationFrame(()=>this.updateHoverBridge()),this.dispatchEvent(new bl)}render(){return nt`
      <slot name="anchor" @slotchange=${this.handleAnchorChange}></slot>

      <span
        part="hover-bridge"
        class=${_t({"popup-hover-bridge":!0,"popup-hover-bridge-visible":this.hoverBridge&&this.active})}
      ></span>

      <div
        popover="manual"
        part="popup"
        class=${_t({popup:!0,"popup-active":this.active,"popup-fixed":!this.SUPPORTS_POPOVER,"popup-has-arrow":this.arrow})}
      >
        <slot></slot>
        ${this.arrow?nt`<div part="arrow" class="arrow" role="presentation"></div>`:""}
      </div>
    `}};Mt.css=wl;m([ct(".popup")],Mt.prototype,"popup",2);m([ct(".arrow")],Mt.prototype,"arrowEl",2);m([S({attribute:!1,type:Boolean})],Mt.prototype,"SUPPORTS_POPOVER",2);m([S()],Mt.prototype,"anchor",2);m([S({type:Boolean,reflect:!0})],Mt.prototype,"active",2);m([S({reflect:!0})],Mt.prototype,"placement",2);m([S()],Mt.prototype,"boundary",2);m([S({type:Number})],Mt.prototype,"distance",2);m([S({type:Number})],Mt.prototype,"skidding",2);m([S({type:Boolean})],Mt.prototype,"arrow",2);m([S({attribute:"arrow-placement"})],Mt.prototype,"arrowPlacement",2);m([S({attribute:"arrow-padding",type:Number})],Mt.prototype,"arrowPadding",2);m([S({type:Boolean})],Mt.prototype,"flip",2);m([S({attribute:"flip-fallback-placements",converter:{fromAttribute:t=>t.split(" ").map(e=>e.trim()).filter(e=>e!==""),toAttribute:t=>t.join(" ")}})],Mt.prototype,"flipFallbackPlacements",2);m([S({attribute:"flip-fallback-strategy"})],Mt.prototype,"flipFallbackStrategy",2);m([S({type:Object})],Mt.prototype,"flipBoundary",2);m([S({attribute:"flip-padding",type:Number})],Mt.prototype,"flipPadding",2);m([S({type:Boolean})],Mt.prototype,"shift",2);m([S({type:Object})],Mt.prototype,"shiftBoundary",2);m([S({attribute:"shift-padding",type:Number})],Mt.prototype,"shiftPadding",2);m([S({attribute:"auto-size"})],Mt.prototype,"autoSize",2);m([S()],Mt.prototype,"sync",2);m([S({type:Object})],Mt.prototype,"autoSizeBoundary",2);m([S({attribute:"auto-size-padding",type:Number})],Mt.prototype,"autoSizePadding",2);m([S({attribute:"hover-bridge",type:Boolean})],Mt.prototype,"hoverBridge",2);Mt=m([At("wa-popup")],Mt);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Jl=dt`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ne=class extends Ot{constructor(){super(...arguments),this.disableRole=!1,this.hasOutlined=!1,this.label="",this.orientation="horizontal"}handleLabelChange(){this.internals&&(this.internals.role=this.disableRole?"presentation":"group",this.internals.ariaLabel=this.disableRole?null:this.label||null)}handleFocus(t){Qr(t.target)?.classList.add("button-focus")}handleBlur(t){Qr(t.target)?.classList.remove("button-focus")}handleMouseOver(t){Qr(t.target)?.classList.add("button-hover")}handleMouseOut(t){Qr(t.target)?.classList.remove("button-hover")}render(){return nt`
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
    `}};Ne.css=[Jl];m([ct("slot")],Ne.prototype,"defaultSlot",2);m([Nt()],Ne.prototype,"disableRole",2);m([Nt()],Ne.prototype,"hasOutlined",2);m([S()],Ne.prototype,"label",2);m([S({reflect:!0})],Ne.prototype,"orientation",2);m([pt(["label","disableRole"])],Ne.prototype,"handleLabelChange",1);Ne=m([At("wa-button-group")],Ne);function Qr(t){let e="wa-button, wa-radio-button";return t.closest(e)??t.querySelector(e)}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ql=dt`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var re=class extends Ot{constructor(){super(...arguments),this.localize=new Wt(this),this.animationGeneration=0,this.isAnimating=!1,this.open=!1,this.disabled=!1,this.appearance="outlined",this.iconPlacement="end"}disconnectedCallback(){super.disconnectedCallback(),this.detailsObserver?.disconnect()}firstUpdated(t){super.firstUpdated(t),this.body.style.height=this.open?"auto":"0",this.open&&(this.details.open=!0),this.detailsObserver=new MutationObserver(e=>{for(let o of e)o.type==="attributes"&&o.attributeName==="open"&&(this.details.open?this.show():this.hide())}),this.detailsObserver.observe(this.details,{attributes:!0})}updated(t){t.has("isAnimating")&&this.customStates.set("animating",this.isAnimating)}handleSummaryClick(t){t.composedPath().some(n=>{if(!(n instanceof HTMLElement))return!1;let r=n.tagName?.toLowerCase();return["a","button","input","textarea","select"].includes(r)?!0:n instanceof Gt?!("disabled"in n)||!n.disabled:!1})||(t.preventDefault(),this.disabled||(this.open?this.hide():this.show(),this.header.focus()))}handleSummaryKeyDown(t){(t.key==="Enter"||t.key===" ")&&(t.preventDefault(),this.open?this.hide():this.show()),(t.key==="ArrowUp"||t.key==="ArrowLeft")&&(t.preventDefault(),this.hide()),(t.key==="ArrowDown"||t.key==="ArrowRight")&&(t.preventDefault(),this.show())}closeOthersWithSameName(){if(!this.name)return;this.getRootNode().querySelectorAll(`wa-details[name="${this.name}"]`).forEach(o=>{o!==this&&o.open&&(o.open=!1)})}async handleOpenChange(){this.animationGeneration++;let t=this.animationGeneration;if(this.open){this.details.open=!0;let e=new sn;if(this.dispatchEvent(e),e.defaultPrevented){this.open=!1,this.details.open=!1;return}this.closeOthersWithSameName(),this.isAnimating=!0;let o=ls(getComputedStyle(this.body).getPropertyValue("--show-duration")),n=getComputedStyle(this.body).getPropertyValue("--wa-transition-easing")||"ease";if(await as(this.body,[{height:"0",opacity:"0"},{height:`${this.body.scrollHeight}px`,opacity:"1"}],{duration:o,easing:n}),this.animationGeneration!==t)return;this.body.style.height="auto",this.isAnimating=!1,this.dispatchEvent(new cn)}else{let e=new an;if(this.dispatchEvent(e),e.defaultPrevented){this.details.open=!0,this.open=!0;return}this.isAnimating=!0;let o=ls(getComputedStyle(this.body).getPropertyValue("--hide-duration")),n=getComputedStyle(this.body).getPropertyValue("--wa-transition-easing")||"ease";if(await as(this.body,[{height:`${this.body.scrollHeight}px`,opacity:"1"},{height:"0",opacity:"0"}],{duration:o,easing:n}),this.animationGeneration!==t)return;this.body.style.height="0",this.isAnimating=!1,this.details.open=!1,this.dispatchEvent(new ln)}}async show(){if(!(this.open||this.disabled))return this.open=!0,Xe(this,"wa-after-show")}async hide(){if(!(!this.open||this.disabled))return this.open=!1,Xe(this,"wa-after-hide")}render(){let t=this.hasUpdated?this.localize.dir()==="rtl":this.dir==="rtl";return nt`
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
          class=${_t({body:!0,animating:this.isAnimating})}
          role="region"
          aria-labelledby="header"
        >
          <slot part="content" id="content" class="content"></slot>
        </div>
      </details>
    `}};re.css=Ql;m([ct("details")],re.prototype,"details",2);m([ct("summary")],re.prototype,"header",2);m([ct(".body")],re.prototype,"body",2);m([ct(".expand-icon-slot")],re.prototype,"expandIconSlot",2);m([Nt()],re.prototype,"isAnimating",2);m([S({type:Boolean,reflect:!0})],re.prototype,"open",2);m([S()],re.prototype,"summary",2);m([S({reflect:!0})],re.prototype,"name",2);m([S({type:Boolean,reflect:!0})],re.prototype,"disabled",2);m([S({reflect:!0})],re.prototype,"appearance",2);m([S({attribute:"icon-placement",reflect:!0})],re.prototype,"iconPlacement",2);m([pt("open",{waitUntilFirstUpdate:!0})],re.prototype,"handleOpenChange",1);re=m([At("wa-details")],re);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var tc=dt`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function*bs(t=document.activeElement){t!=null&&(yield t,"shadowRoot"in t&&t.shadowRoot&&t.shadowRoot.mode!=="closed"&&(yield*bs(t.shadowRoot.activeElement)))}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function ec(t,e){let o=t.metaKey||t.ctrlKey||t.shiftKey||t.altKey;t.key==="Enter"&&!o&&setTimeout(()=>{!t.defaultPrevented&&!t.isComposing&&bh(e)})}var mh=new Map([["input",!0],["wa-input",!0],["wa-tag-input",!0],["wa-number-input",!0],["wa-otp-input",!0],["wa-slider",!0]]),fh=new Map([["button",!1],["checkbox",!1],["color",!1],["date",!1],["datetime-local",!1],["email",!0],["file",!1],["hidden",!1],["image",!1],["month",!1],["number",!0],["password",!0],["radio",!1],["range",!1],["reset",!0],["search",!0],["submit",!1],["tel",!0],["text",!0],["time",!1],["url",!0],["week",!1]]),gh=t=>{let e=t?.localName;if(!e||!!!mh.get(e))return!1;if(e!=="input"&&e!=="wa-input")return!0;let n=t.type;return!!fh.get(n)};function bh(t){let e=null;if("form"in t&&(e=t.form),!e&&"getForm"in t&&(e=t.getForm()),!e)return;let o=Array.from(e.elements),n=o.find(r=>r.type==="submit");if(n){if(n.matches(":disabled"))return;["input","button"].includes(n.localName)?e.requestSubmit(n):n.click();return}o.filter(gh).length===1&&e.requestSubmit(null)}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function wh(t,e){try{t.setPointerCapture(e.pointerId)}catch{}}var ws=typeof window<"u"&&"ontouchstart"in window,Zn=class{constructor(t,e){this.isActive=!1,this.isDragging=!1,this.handleDragStart=o=>{let n="touches"in o?o.touches[0].clientX:o.clientX,r="touches"in o?o.touches[0].clientY:o.clientY;this.isDragging||!ws&&o.buttons>1||(this.isDragging=!0,o instanceof PointerEvent&&wh(this.element,o),document.addEventListener("pointerup",this.handleDragStop),document.addEventListener("pointermove",this.handleDragMove),document.addEventListener("pointercancel",this.handleDragStop),document.addEventListener("touchend",this.handleDragStop),document.addEventListener("touchmove",this.handleDragMove),document.addEventListener("touchcancel",this.handleDragStop),this.options.start(n,r))},this.handleDragStop=o=>{let n="changedTouches"in o?o.changedTouches[0].clientX:o.clientX,r="changedTouches"in o?o.changedTouches[0].clientY:o.clientY;this.isDragging=!1,document.removeEventListener("pointerup",this.handleDragStop),document.removeEventListener("pointermove",this.handleDragMove),document.removeEventListener("pointercancel",this.handleDragStop),document.removeEventListener("touchend",this.handleDragStop),document.removeEventListener("touchmove",this.handleDragMove),document.removeEventListener("touchcancel",this.handleDragStop),this.options.stop(n,r)},this.handleDragMove=o=>{let n="touches"in o?o.touches[0].clientX:o.clientX,r="touches"in o?o.touches[0].clientY:o.clientY;window.getSelection()?.removeAllRanges(),this.options.move(n,r)},this.element=t,this.options={start:()=>{},stop:()=>{},move:()=>{},...e},this.start()}start(){this.isActive||(this.element.addEventListener("pointerdown",this.handleDragStart),ws&&this.element.addEventListener("touchstart",this.handleDragStart),this.isActive=!0)}stop(){document.removeEventListener("pointerup",this.handleDragStop),document.removeEventListener("pointermove",this.handleDragMove),document.removeEventListener("pointercancel",this.handleDragStop),document.removeEventListener("touchend",this.handleDragStop),document.removeEventListener("touchmove",this.handleDragMove),document.removeEventListener("touchcancel",this.handleDragStop),this.element.removeEventListener("pointerdown",this.handleDragStart),ws&&this.element.removeEventListener("touchstart",this.handleDragStart),this.isActive=!1,this.isDragging=!1}toggle(t){(t!==void 0?t:!this.isActive)?this.start():this.stop()}};var oc="useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict";var nc=(t=21)=>{let e="",o=crypto.getRandomValues(new Uint8Array(t|=0));for(;t--;)e+=oc[o[t]&63];return e};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function be(t,e,o){let n=r=>Object.is(r,-0)?0:r;return t<e?n(e):t>o?n(o):n(t)}function rc(t=""){return`${t}${nc()}`}/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var ic="important",vh=" !"+ic,Bo=co(class extends Oe{constructor(t){if(super(t),t.type!==fe.ATTRIBUTE||t.name!=="style"||t.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(t){return Object.keys(t).reduce((e,o)=>{let n=t[o];return n==null?e:e+`${o=o.includes("-")?o:o.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${n};`},"")}update(t,[e]){let{style:o}=t.element;if(this.ft===void 0)return this.ft=new Set(Object.keys(e)),this.render(e);for(let n of this.ft)e[n]==null&&(this.ft.delete(n),n.includes("-")?o.removeProperty(n):o[n]=null);for(let n in e){let r=e[n];if(r!=null){this.ft.add(n);let i=typeof r=="string"&&r.endsWith(vh);n.includes("-")||i?o.setProperty(n,i?r.slice(0,-11):r,i?ic:""):o[n]=r}}return Jt}});/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function vs(t,e,o){let n=(t-e)/o;return Math.abs(n-Math.round(n))>1e-9}var yh=()=>({observedAttributes:["min","max","step"],checkValidity(t){let e={message:"",isValid:!0,invalidKeys:[]},o=(n,r,i,s)=>{if(typeof document>"u")return"";let a=document.createElement("input");return a.type="range",a.min=String(r),a.max=String(i),a.step=String(s),a.value=String(n),a.checkValidity(),a.validationMessage};if(t.isRange){let n=t.minValue,r=t.maxValue;if(n<t.min)return e.isValid=!1,e.invalidKeys.push("rangeUnderflow"),e.message=o(n,t.min,t.max,t.step)||`Value must be greater than or equal to ${t.min}.`,e;if(r>t.max)return e.isValid=!1,e.invalidKeys.push("rangeOverflow"),e.message=o(r,t.min,t.max,t.step)||`Value must be less than or equal to ${t.max}.`,e;if(t.step&&t.step!==1){let i=vs(n,t.min,t.step),s=vs(r,t.min,t.step);if(i||s){e.isValid=!1,e.invalidKeys.push("stepMismatch");let a=i?n:r;return e.message=o(a,t.min,t.max,t.step)||`Value must be a multiple of ${t.step}.`,e}}}else{let n=t.value;if(n<t.min)return e.isValid=!1,e.invalidKeys.push("rangeUnderflow"),e.message=o(n,t.min,t.max,t.step)||`Value must be greater than or equal to ${t.min}.`,e;if(n>t.max)return e.isValid=!1,e.invalidKeys.push("rangeOverflow"),e.message=o(n,t.min,t.max,t.step)||`Value must be less than or equal to ${t.max}.`,e;if(t.step&&t.step!==1&&vs(n,t.min,t.step))return e.isValid=!1,e.invalidKeys.push("stepMismatch"),e.message=o(n,t.min,t.max,t.step)||`Value must be a multiple of ${t.step}.`,e}return e}}),bt=class extends Gt{constructor(){super(...arguments),this.draggableThumbMin=null,this.draggableThumbMax=null,this.hasSlotController=new po(this,"hint","label"),this.localize=new Wt(this),this.activeThumb=null,this.lastTrackPosition=null,this.label="",this.hint="",this.minValue=0,this.maxValue=50,this.defaultValue=this.getAttribute("value")==null?this.minValue:Number(this.getAttribute("value")),this._value=null,this.range=!1,this.disabled=!1,this.readonly=!1,this.orientation="horizontal",this.size="m",this.min=0,this.max=100,this.step=1,this.tooltipDistance=8,this.tooltipPlacement="top",this.withMarkers=!1,this.withTooltip=!1,this.withLabel=!1,this.withHint=!1}static get validators(){return[...super.validators,yh()]}get focusableAnchor(){return this.isRange?this.thumbMin||this.slider:this.slider}get validationTarget(){return this.focusableAnchor}get value(){if(this.valueHasChanged){let e=this._value??this.minValue??0;return be(e,this.min,this.max)}let t=this._value??this.defaultValue;return be(t,this.min,this.max)}set value(t){t=Number(t)??this.minValue,this._value!==t&&(this.valueHasChanged=!0,this._value=t)}get isRange(){return this.range}handleSizeChange(){_e(this.localName,this.size)}firstUpdated(t){super.firstUpdated(t),this.isRange?(this.draggableThumbMin=new Zn(this.thumbMin,{start:()=>{this.activeThumb="min",this.trackBoundingClientRect=this.track.getBoundingClientRect(),this.valueWhenDraggingStarted=this.minValue,this.customStates.set("dragging",!0),this.showRangeTooltips()},move:(e,o)=>{this.setThumbValueFromCoordinates(e,o,"min")},stop:()=>{this.minValue!==this.valueWhenDraggingStarted&&(this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0),this.hideRangeTooltips(),this.customStates.set("dragging",!1),this.valueWhenDraggingStarted=void 0,this.activeThumb=null}}),this.draggableThumbMax=new Zn(this.thumbMax,{start:()=>{this.activeThumb="max",this.trackBoundingClientRect=this.track.getBoundingClientRect(),this.valueWhenDraggingStarted=this.maxValue,this.customStates.set("dragging",!0),this.showRangeTooltips()},move:(e,o)=>{this.setThumbValueFromCoordinates(e,o,"max")},stop:()=>{this.maxValue!==this.valueWhenDraggingStarted&&(this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0),this.hideRangeTooltips(),this.customStates.set("dragging",!1),this.valueWhenDraggingStarted=void 0,this.activeThumb=null}}),this.draggableTrack=new Zn(this.track,{start:(e,o)=>{if(this.trackBoundingClientRect=this.track.getBoundingClientRect(),this.activeThumb)this.valueWhenDraggingStarted=this.activeThumb==="min"?this.minValue:this.maxValue;else{let n=this.getValueFromCoordinates(e,o),r=Math.abs(n-this.minValue),i=Math.abs(n-this.maxValue);if(r===i)if(n>this.maxValue)this.activeThumb="max";else if(n<this.minValue)this.activeThumb="min";else{let s=this.localize.dir()==="rtl",a=this.orientation==="vertical",l=a?o:e,c=this.lastTrackPosition||l;this.lastTrackPosition=l;let d=l>c!==s&&!a||l<c&&a;this.activeThumb=d?"max":"min"}else this.activeThumb=r<=i?"min":"max";this.valueWhenDraggingStarted=this.activeThumb==="min"?this.minValue:this.maxValue}this.customStates.set("dragging",!0),this.setThumbValueFromCoordinates(e,o,this.activeThumb),this.showRangeTooltips()},move:(e,o)=>{this.activeThumb&&this.setThumbValueFromCoordinates(e,o,this.activeThumb)},stop:()=>{this.activeThumb&&(this.activeThumb==="min"?this.minValue:this.maxValue)!==this.valueWhenDraggingStarted&&(this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0),this.hideRangeTooltips(),this.customStates.set("dragging",!1),this.valueWhenDraggingStarted=void 0,this.activeThumb=null}})):this.draggableTrack=new Zn(this.slider,{start:(e,o)=>{this.trackBoundingClientRect=this.track.getBoundingClientRect(),this.valueWhenDraggingStarted=this.value,this.customStates.set("dragging",!0),this.setValueFromCoordinates(e,o),this.showTooltip()},move:(e,o)=>{this.setValueFromCoordinates(e,o)},stop:()=>{this.value!==this.valueWhenDraggingStarted&&(this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0),this.hideTooltip(),this.customStates.set("dragging",!1),this.valueWhenDraggingStarted=void 0}})}willUpdate(t){this.isRange&&(t.has("minValue")||t.has("maxValue")||t.has("min")||t.has("max"))&&(this.minValue=be(this.minValue,this.min,this.maxValue),this.maxValue=be(this.maxValue,this.minValue,this.max)),super.willUpdate(t)}updated(t){if(this.isRange&&(t.has("minValue")||t.has("maxValue"))&&this.updateFormValue(),t.has("disabled")||t.has("readonly")){let e=!(this.disabled||this.readonly);this.isRange&&(this.draggableThumbMin&&this.draggableThumbMin.toggle(e),this.draggableThumbMax&&this.draggableThumbMax.toggle(e)),this.draggableTrack&&this.draggableTrack.toggle(e)}super.updated(t)}formDisabledCallback(t){this.disabled=t}formResetCallback(){this.isRange?(this.minValue=parseFloat(this.getAttribute("min-value")??String(this.min)),this.maxValue=parseFloat(this.getAttribute("max-value")??String(this.max))):(this._value=null,this.defaultValue=this.defaultValue??parseFloat(this.getAttribute("value")??String(this.min))),this.valueHasChanged=!1,this.hasInteracted=!1,super.formResetCallback()}clampAndRoundToStep(t){let e=Number(this.step),o=Number(this.min),n=Number(this.max);t=Math.round((t-o)/e)*e+o,t=be(t,o,n);let r=i=>(String(i).split(".")[1]||"").replace(/0+$/g,"").length;return parseFloat(t.toFixed(Math.max(r(e),r(o))))}getPercentageFromValue(t){return(t-this.min)/(this.max-this.min)*100}getValueFromCoordinates(t,e){let o=this.localize.dir()==="rtl",n=this.orientation==="vertical",{top:r,right:i,bottom:s,left:a,height:l,width:c}=this.trackBoundingClientRect,d=n?e:t,p=n?{start:r,end:s,size:l}:{start:a,end:i,size:c},h=(n||o?p.end-d:d-p.start)/p.size;return this.clampAndRoundToStep(this.min+(this.max-this.min)*h)}handleBlur(){this.isRange?requestAnimationFrame(()=>{let t=this.shadowRoot?.activeElement;t===this.thumbMin||t===this.thumbMax||this.hideRangeTooltips()}):this.hideTooltip(),this.customStates.set("focused",!1),this.dispatchEvent(new FocusEvent("blur",{bubbles:!0,composed:!0}))}handleFocus(t){let e=t.target;this.isRange?(e===this.thumbMin?this.activeThumb="min":e===this.thumbMax&&(this.activeThumb="max"),this.showRangeTooltips()):this.showTooltip(),this.customStates.set("focused",!0),this.dispatchEvent(new FocusEvent("focus",{bubbles:!0,composed:!0}))}handleKeyDown(t){let e=this.localize.dir()==="rtl",o=t.target;if(this.disabled||this.readonly||this.isRange&&(o===this.thumbMin?this.activeThumb="min":o===this.thumbMax&&(this.activeThumb="max"),!this.activeThumb))return;let n=this.isRange?this.activeThumb==="min"?this.minValue:this.maxValue:this.value,r=n;switch(t.key){case"ArrowUp":case(e?"ArrowLeft":"ArrowRight"):t.preventDefault(),r=this.clampAndRoundToStep(n+this.step);break;case"ArrowDown":case(e?"ArrowRight":"ArrowLeft"):t.preventDefault(),r=this.clampAndRoundToStep(n-this.step);break;case"Home":t.preventDefault(),r=this.isRange&&this.activeThumb==="min"?this.min:this.isRange?this.minValue:this.min;break;case"End":t.preventDefault(),r=this.isRange&&this.activeThumb==="max"?this.max:this.isRange?this.maxValue:this.max;break;case"PageUp":t.preventDefault();let i=Math.max(n+(this.max-this.min)/10,n+this.step);r=this.clampAndRoundToStep(i);break;case"PageDown":t.preventDefault();let s=Math.min(n-(this.max-this.min)/10,n-this.step);r=this.clampAndRoundToStep(s);break;case"Enter":ec(t,this);return}r!==n&&(this.isRange?(this.activeThumb==="min"?r>this.maxValue?(this.maxValue=r,this.minValue=r):this.minValue=Math.max(this.min,r):r<this.minValue?(this.minValue=r,this.maxValue=r):this.maxValue=Math.min(this.max,r),this.updateFormValue()):this.value=be(r,this.min,this.max),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0)}handleLabelPointerDown(t){t.preventDefault(),this.disabled||(this.isRange?this.thumbMin?.focus():this.slider.focus())}setValueFromCoordinates(t,e){let o=this.value;this.value=this.getValueFromCoordinates(t,e),this.value!==o&&this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))})}setThumbValueFromCoordinates(t,e,o){let n=this.getValueFromCoordinates(t,e),r=o==="min"?this.minValue:this.maxValue;o==="min"?n>this.maxValue?(this.maxValue=n,this.minValue=n):this.minValue=Math.max(this.min,n):n<this.minValue?(this.minValue=n,this.maxValue=n):this.maxValue=Math.min(this.max,n),r!==(o==="min"?this.minValue:this.maxValue)&&(this.updateFormValue(),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))}))}showTooltip(){this.withTooltip&&this.tooltip&&(this.tooltip.open=!0)}hideTooltip(){this.withTooltip&&this.tooltip&&(this.tooltip.open=!1)}showRangeTooltips(){if(!this.withTooltip)return;let t=this.shadowRoot?.getElementById("tooltip-thumb-min"),e=this.shadowRoot?.getElementById("tooltip-thumb-max");this.activeThumb==="min"?(t&&(t.open=!0),e&&(e.open=!1)):this.activeThumb==="max"&&(e&&(e.open=!0),t&&(t.open=!1))}hideRangeTooltips(){if(!this.withTooltip)return;let t=this.shadowRoot?.getElementById("tooltip-thumb-min"),e=this.shadowRoot?.getElementById("tooltip-thumb-max");t&&(t.open=!1),e&&(e.open=!1)}updateFormValue(t){if(this.isRange){let e=new FormData;e.append(this.name||"",String(this.minValue)),e.append(this.name||"",String(this.maxValue)),this.setValue(e,e);return}super.updateFormValue(t)}focus(){this.isRange?this.thumbMin?.focus():this.slider.focus()}blur(){if(this.isRange){for(let t of bs())if(t===this.thumbMin){this.thumbMin.blur();break}else if(t===this.thumbMax){this.thumbMax.blur();break}}else this.slider.blur()}stepDown(){if(this.isRange){let t=this.clampAndRoundToStep(this.minValue-this.step);this.minValue=be(t,this.min,this.maxValue),this.updateFormValue()}else{let t=this.clampAndRoundToStep(this.value-this.step);this.value=t}}stepUp(){if(this.isRange){let t=this.clampAndRoundToStep(this.maxValue+this.step);this.maxValue=be(t,this.minValue,this.max),this.updateFormValue()}else{let t=this.clampAndRoundToStep(this.value+this.step);this.value=t}}render(){let t=this.hasSlotController.test("label","withLabel"),e=this.hasSlotController.test("hint","withHint"),o=this.label?!0:!!t,n=this.hint?!0:!!e,r=this.hasSlotController.test("reference"),i=_t({xs:this.size==="xs",s:this.size==="s"||this.size==="small",m:this.size==="m"||this.size==="medium",l:this.size==="l"||this.size==="large",xl:this.size==="xl",small:this.size==="small"||this.size==="s",medium:this.size==="medium"||this.size==="m",large:this.size==="large"||this.size==="l",horizontal:this.orientation==="horizontal",vertical:this.orientation==="vertical",disabled:this.disabled}),s=[];if(this.withMarkers)for(let u=this.min;u<=this.max;u+=this.step)s.push(this.getPercentageFromValue(u));let a=nt`
      <label
        id="label"
        part="label"
        for=${this.isRange?"thumb-min":"text-box"}
        class=${_t({vh:!o,"has-label":o})}
        @pointerdown=${this.handleLabelPointerDown}
      >
        <slot name="label">${this.label}</slot>
      </label>
    `,l=nt`
      <div
        id="hint"
        part="hint"
        class=${_t({"has-slotted":n})}
      >
        <slot name="hint">${this.hint}</slot>
      </div>
    `,c=this.withMarkers?nt`
          <div id="markers" part="markers">
            ${s.map(u=>nt`<span part="marker" class="marker" style=${Bo({"--position":`${u}%`})}></span>`)}
          </div>
        `:"",d=r?nt`
          <div id="references" part="references" aria-hidden="true">
            <slot name="reference"></slot>
          </div>
        `:"",p=(u,h)=>this.withTooltip?nt`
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
          `:"";if(this.isRange){let u=be(this.getPercentageFromValue(this.minValue),0,100),h=be(this.getPercentageFromValue(this.maxValue),0,100);return nt`
        ${a}

        <div id="slider" part="slider" class=${i}>
          <div id="track" part="track">
            <div
              id="indicator"
              part="indicator"
              style=${Bo({"--start":`${Math.min(u,h)}%`,"--end":`${Math.max(u,h)}%`})}
            ></div>

            ${c}

            <span
              id="thumb-min"
              part="thumb thumb-min"
              style=${Bo({"--position":`${u}%`})}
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
              style=${Bo({"--position":`${h}%`})}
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
      `}else{let u=be(this.getPercentageFromValue(this.value),0,100),h=be(this.getPercentageFromValue(typeof this.indicatorOffset=="number"?this.indicatorOffset:this.min),0,100);return nt`
        ${a}

        <div
          id="slider"
          part="slider"
          class=${i}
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
              style=${Bo({"--start":`${h}%`,"--end":`${u}%`})}
            ></div>

            ${c}
            <span id="thumb" part="thumb" style=${Bo({"--position":`${u}%`})}></span>
          </div>

          ${d} ${l}
        </div>

        ${p("thumb",this.value)}
      `}}};bt.formAssociated=!0;bt.observeSlots=!0;bt.css=[ze,rn,tc];m([ct("#slider")],bt.prototype,"slider",2);m([ct("#thumb")],bt.prototype,"thumb",2);m([ct("#thumb-min")],bt.prototype,"thumbMin",2);m([ct("#thumb-max")],bt.prototype,"thumbMax",2);m([ct("#track")],bt.prototype,"track",2);m([ct("#tooltip")],bt.prototype,"tooltip",2);m([S()],bt.prototype,"label",2);m([S({attribute:"hint"})],bt.prototype,"hint",2);m([S({reflect:!0})],bt.prototype,"name",2);m([S({type:Number,attribute:"min-value"})],bt.prototype,"minValue",2);m([S({type:Number,attribute:"max-value"})],bt.prototype,"maxValue",2);m([S({attribute:"value",reflect:!0,type:Number})],bt.prototype,"defaultValue",2);m([Nt()],bt.prototype,"value",1);m([S({type:Boolean,reflect:!0})],bt.prototype,"range",2);m([S({type:Boolean})],bt.prototype,"disabled",2);m([S({type:Boolean,reflect:!0})],bt.prototype,"readonly",2);m([S({reflect:!0})],bt.prototype,"orientation",2);m([S({reflect:!0})],bt.prototype,"size",2);m([pt("size")],bt.prototype,"handleSizeChange",1);m([S({attribute:"indicator-offset",type:Number})],bt.prototype,"indicatorOffset",2);m([S({type:Number})],bt.prototype,"min",2);m([S({type:Number})],bt.prototype,"max",2);m([S({type:Number})],bt.prototype,"step",2);m([S({type:Boolean})],bt.prototype,"autofocus",2);m([S({attribute:"tooltip-distance",type:Number})],bt.prototype,"tooltipDistance",2);m([S({attribute:"tooltip-placement",reflect:!0})],bt.prototype,"tooltipPlacement",2);m([S({attribute:"with-markers",type:Boolean})],bt.prototype,"withMarkers",2);m([S({attribute:"with-tooltip",type:Boolean})],bt.prototype,"withTooltip",2);m([S({attribute:"with-label",type:Boolean})],bt.prototype,"withLabel",2);m([S({attribute:"with-hint",type:Boolean})],bt.prototype,"withHint",2);m([S({attribute:!1})],bt.prototype,"valueFormatter",2);bt=m([At("wa-slider")],bt);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var sc=dt`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function ac(t,e){for(;e;){if(e===t)return!0;e instanceof Element&&e.assignedSlot?e=e.assignedSlot:e.parentNode?e=e.parentNode:e instanceof ShadowRoot?e=e.host:e=null}return!1}var Dt=class extends Ot{constructor(){super(...arguments),this.dismissedByPress=!1,this.placement="top",this.disabled=!1,this.distance=8,this.open=!1,this.skidding=0,this.showDelay=150,this.hideDelay=0,this.trigger="hover focus",this.withoutArrow=!1,this.for=null,this.anchor=null,this.eventController=new AbortController,this.handleBlur=()=>{this.dismissedByPress=!1,this.hasTrigger("focus")&&this.hide()},this.handleClick=t=>{if(this.hasTrigger("click")){this.open?this.hide():this.show();return}this.hasTrigger("manual")||t.detail===0&&this.lightDismiss()},this.handleFocus=()=>{this.dismissedByPress||this.hasTrigger("focus")&&this.show()},this.handlePointerDown=t=>{t.pointerType==="touch"||this.hasTrigger("click")||this.hasTrigger("manual")||this.lightDismiss()},this.handleDocumentKeyDown=t=>{this.hasTrigger("manual")||t.key==="Escape"&&this.open&&qr(this)&&(t.preventDefault(),t.stopPropagation(),this.hide())},this.handleDocumentClick=t=>{this.hasTrigger("manual")||this.anchor&&t.composedPath().includes(this.anchor)||this.hide()},this.handleMouseOver=()=>{this.dismissedByPress||this.hasTrigger("hover")&&(clearTimeout(this.hoverTimeout),this.hoverTimeout=window.setTimeout(()=>this.show(),this.showDelay))},this.handleMouseOut=t=>{let e=t.relatedTarget,o=!!(e&&this.anchor&&ac(this.anchor,e)),n=!!(e&&ac(this,e));o||n||(this.dismissedByPress=!1,this.hasTrigger("hover")&&(clearTimeout(this.hoverTimeout),this.hoverTimeout=window.setTimeout(()=>{this.hide()},this.hideDelay)))}}connectedCallback(){super.connectedCallback(),typeof document<"u"&&(this.eventController.signal.aborted&&(this.eventController=new AbortController),this.addEventListener("mouseout",this.handleMouseOut),this.dismissedByPress=!1,this.open&&(this.open=!1,this.updateComplete.then(()=>{this.disabled||(this.open=!0)})),this.id||(this.id=rc("wa-tooltip-")),this.for&&this.anchor?(this.anchor=null,this.handleForChange()):this.for&&this.handleForChange())}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("keydown",this.handleDocumentKeyDown),document.removeEventListener("click",this.handleDocumentClick),dn(this),this.eventController.abort(null),this.anchor&&this.removeFromAriaLabelledBy(this.anchor,this.id)}firstUpdated(t){this.body.hidden=!this.open,this.open&&(this.popup.active=!0,this.popup.reposition()),super.firstUpdated(t)}lightDismiss(){clearTimeout(this.hoverTimeout),this.dismissedByPress=!0,this.hide()}hasTrigger(t){return this.trigger.split(" ").includes(t)}addToAriaLabelledBy(t,e){let n=(t.getAttribute("aria-labelledby")||"").split(/\s+/).filter(Boolean);n.includes(e)||(n.push(e),t.setAttribute("aria-labelledby",n.join(" ")))}removeFromAriaLabelledBy(t,e){let r=(t.getAttribute("aria-labelledby")||"").split(/\s+/).filter(Boolean).filter(i=>i!==e);r.length>0?t.setAttribute("aria-labelledby",r.join(" ")):t.removeAttribute("aria-labelledby")}async handleOpenChange(){if(this.open){if(this.disabled){this.open=!1;return}let t=new sn;if(this.dispatchEvent(t),t.defaultPrevented){this.open=!1;return}this.hasTrigger("manual")||(document.addEventListener("keydown",this.handleDocumentKeyDown,{signal:this.eventController.signal}),document.addEventListener("click",this.handleDocumentClick,{signal:this.eventController.signal}),Wr(this)),this.body.hidden=!1,this.popup.active=!0,await un(this.popup.popup,"show-with-scale"),this.popup.reposition(),this.dispatchEvent(new cn)}else{let t=new an;if(this.dispatchEvent(t),t.defaultPrevented){this.open=!0;return}document.removeEventListener("keydown",this.handleDocumentKeyDown),document.removeEventListener("click",this.handleDocumentClick),dn(this),await un(this.popup.popup,"hide-with-scale"),this.popup.active=!1,this.body.hidden=!0,this.dispatchEvent(new ln)}}handleForChange(){let t=this.getRootNode?.();if(!t)return;let e=this.for?t.getElementById?.(this.for):null,o=this.anchor;if(e===o)return;this.dismissedByPress=!1;let{signal:n}=this.eventController;e&&(this.addToAriaLabelledBy(e,this.id),e.addEventListener("blur",this.handleBlur,{capture:!0,signal:n}),e.addEventListener("focus",this.handleFocus,{capture:!0,signal:n}),e.addEventListener("click",this.handleClick,{signal:n}),e.addEventListener("pointerdown",this.handlePointerDown,{signal:n}),e.addEventListener("mouseover",this.handleMouseOver,{signal:n}),e.addEventListener("mouseout",this.handleMouseOut,{signal:n})),o&&(this.removeFromAriaLabelledBy(o,this.id),o.removeEventListener("blur",this.handleBlur,{capture:!0}),o.removeEventListener("focus",this.handleFocus,{capture:!0}),o.removeEventListener("click",this.handleClick),o.removeEventListener("pointerdown",this.handlePointerDown),o.removeEventListener("mouseover",this.handleMouseOver),o.removeEventListener("mouseout",this.handleMouseOut)),this.anchor=e}async handleOptionsChange(){this.hasUpdated&&(await this.updateComplete,this.popup.reposition())}handleDisabledChange(){this.disabled&&this.open&&this.hide()}async show(){if(!(this.open||this.disabled))return this.open=!0,Xe(this,"wa-after-show")}async hide(){if(this.open)return this.open=!1,Xe(this,"wa-after-hide")}render(){return nt`
      <wa-popup
        part="base tooltip"
        exportparts="
          popup:base__popup,
          arrow:base__arrow,
          popup:tooltip__popup,
          arrow:tooltip__arrow
        "
        class=${_t({tooltip:!0,"tooltip-open":this.open})}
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
    `}};Dt.css=sc;Dt.dependencies={"wa-popup":Mt};m([ct("slot:not([name])")],Dt.prototype,"defaultSlot",2);m([ct(".body")],Dt.prototype,"body",2);m([ct("wa-popup")],Dt.prototype,"popup",2);m([S()],Dt.prototype,"placement",2);m([S({type:Boolean,reflect:!0})],Dt.prototype,"disabled",2);m([S({type:Number})],Dt.prototype,"distance",2);m([S({type:Boolean,reflect:!0})],Dt.prototype,"open",2);m([S({type:Number})],Dt.prototype,"skidding",2);m([S({attribute:"show-delay",type:Number})],Dt.prototype,"showDelay",2);m([S({attribute:"hide-delay",type:Number})],Dt.prototype,"hideDelay",2);m([S()],Dt.prototype,"trigger",2);m([S({attribute:"without-arrow",type:Boolean,reflect:!0})],Dt.prototype,"withoutArrow",2);m([S()],Dt.prototype,"for",2);m([Nt()],Dt.prototype,"anchor",2);m([pt("open",{waitUntilFirstUpdate:!0})],Dt.prototype,"handleOpenChange",1);m([pt("for")],Dt.prototype,"handleForChange",1);m([pt(["distance","placement","skidding"])],Dt.prototype,"handleOptionsChange",1);m([pt("disabled")],Dt.prototype,"handleDisabledChange",1);Dt=m([At("wa-tooltip")],Dt);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var lc=dt`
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
 */var cc=co(class extends Oe{constructor(t){if(super(t),t.type!==fe.PROPERTY&&t.type!==fe.ATTRIBUTE&&t.type!==fe.BOOLEAN_ATTRIBUTE)throw Error("The `live` directive is not allowed on child or event bindings");if(!ll(t))throw Error("`live` bindings can only contain a single expression")}render(t){return t}update(t,[e]){if(e===Jt||e===Rt)return e;let o=t.element,n=t.name;if(t.type===fe.PROPERTY){if(e===o[n])return Jt}else if(t.type===fe.BOOLEAN_ATTRIBUTE){if(!!e===o.hasAttribute(n))return Jt}else if(t.type===fe.ATTRIBUTE&&o.getAttribute(n)===e+"")return Jt;return cl(t),e}});/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var qt=class extends Gt{constructor(){super(...arguments),this.hasSlotController=new po(this,"hint"),this.localize=new Wt(this),this.title="",this.name=null,this._value=this.getAttribute("value")??null,this.size="m",this.disabled=!1,this._checked=null,this.defaultChecked=this.hasAttribute("checked"),this.required=!1,this.hint="",this.withHint=!1}static get validators(){return[...super.validators,Ir()]}get value(){return this._value??"on"}set value(t){this._value=t}handleSizeChange(){_e(this.localName,this.size)}get checked(){return this.valueHasChanged?!!this._checked:this._checked??this.defaultChecked}set checked(t){this._checked=!!t,this.valueHasChanged=!0}handleClick(){this.hasInteracted=!0,this.checked=!this.checked,this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))})}handleKeyDown(t){let e=this.localize.dir()==="rtl";if(t.key==="ArrowLeft"){if(t.preventDefault(),this.checked===e)return;this.checked=e,this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0})),this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))})}if(t.key==="ArrowRight"){if(t.preventDefault(),this.checked===!e)return;this.checked=!e,this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0})),this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))})}}willUpdate(t){super.willUpdate(t),(t.has("value")||t.has("checked")||t.has("defaultChecked")||t.has("disabled"))&&this.handleValueOrCheckedChange()}handleValueOrCheckedChange(){if(this.didSSR&&!this.hasUpdated){this.updateComplete.then(()=>{this.handleValueOrCheckedChange()});return}this.setValue(this.checked?this.value:null,this._value),this.updateValidity()}handleStateChange(){this.hasUpdated&&(this.input.checked=this.checked),this.customStates.set("checked",this.checked),this.updateValidity()}handleDisabledChange(){this.updateValidity()}click(){this.input.click()}focus(t){this.input.focus(t)}blur(){this.input.blur()}setValue(t,e){if(!this.checked){this.internals.setFormValue(null,null);return}this.internals.setFormValue(t??"on",e)}formResetCallback(){this._checked=null,super.formResetCallback(),this.handleValueOrCheckedChange()}render(){let t=this.hasSlotController.test("hint","withHint"),e=this.hint?!0:!!t,o=this.didSSR&&!this.hasUpdated?this.checked:this.defaultChecked,n=this.didSSR&&!this.hasUpdated?null:cc(this.checked);return nt`
      <label
        part="base switch"
        class=${_t({checked:this.checked,disabled:this.disabled})}
      >
        <input
          class="input"
          type="checkbox"
          title=${this.title}
          name=${ae(this.name)}
          value=${ae(this.value)}
          .checked=${ae(n)}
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
        class=${_t({"has-slotted":e})}
        aria-hidden=${e?"false":"true"}
        >${this.hint}</slot
      >
    `}};qt.shadowRootOptions={...Gt.shadowRootOptions,delegatesFocus:!0};qt.css=[rn,ze,lc];m([ct('input[type="checkbox"]')],qt.prototype,"input",2);m([S()],qt.prototype,"title",2);m([S({reflect:!0})],qt.prototype,"name",2);m([S({reflect:!0})],qt.prototype,"value",1);m([S({reflect:!0})],qt.prototype,"size",2);m([pt("size")],qt.prototype,"handleSizeChange",1);m([S({type:Boolean})],qt.prototype,"disabled",2);m([S({type:Boolean,attribute:!1})],qt.prototype,"checked",1);m([S({type:Boolean,attribute:"checked",reflect:!0})],qt.prototype,"defaultChecked",2);m([S({type:Boolean,reflect:!0})],qt.prototype,"required",2);m([S({attribute:"hint"})],qt.prototype,"hint",2);m([S({attribute:"with-hint",type:Boolean})],qt.prototype,"withHint",2);m([pt(["checked","defaultChecked"])],qt.prototype,"handleStateChange",1);m([pt("disabled",{waitUntilFirstUpdate:!0})],qt.prototype,"handleDisabledChange",1);qt=m([At("wa-switch")],qt);qt.disableWarning?.("change-in-update");/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var dc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M213.66,101.66l-80,80a8,8,0,0,1-11.32,0l-80-80A8,8,0,0,1,53.66,90.34L128,164.69l74.34-74.35a8,8,0,0,1,11.32,11.32Z"/></svg>';var uc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M213.66,165.66a8,8,0,0,1-11.32,0L128,91.31,53.66,165.66a8,8,0,0,1-11.32-11.32l80-80a8,8,0,0,1,11.32,0l80,80A8,8,0,0,1,213.66,165.66Z"/></svg>';var pc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M165.66,202.34a8,8,0,0,1-11.32,11.32l-80-80a8,8,0,0,1,0-11.32l80-80a8,8,0,0,1,11.32,11.32L91.31,128Z"/></svg>';var hc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M181.66,133.66l-80,80a8,8,0,0,1-11.32-11.32L164.69,128,90.34,53.66a8,8,0,0,1,11.32-11.32l80,80A8,8,0,0,1,181.66,133.66Z"/></svg>';var mc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M229.66,77.66l-128,128a8,8,0,0,1-11.32,0l-56-56a8,8,0,0,1,11.32-11.32L96,188.69,218.34,66.34a8,8,0,0,1,11.32,11.32Z"/></svg>';var fc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z"/></svg>';var gc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M165.66,101.66,139.31,128l26.35,26.34a8,8,0,0,1-11.32,11.32L128,139.31l-26.34,26.35a8,8,0,0,1-11.32-11.32L116.69,128,90.34,101.66a8,8,0,0,1,11.32-11.32L128,116.69l26.34-26.35a8,8,0,0,1,11.32,11.32ZM232,128A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88,88,0,1,0-88,88A88.1,88.1,0,0,0,216,128Z"/></svg>';var bc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M224,128a8,8,0,0,1-8,8H40a8,8,0,0,1,0-16H216A8,8,0,0,1,224,128Z"/></svg>';var wc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M224,128a8,8,0,0,1-8,8H136v80a8,8,0,0,1-16,0V136H40a8,8,0,0,1,0-16h80V40a8,8,0,0,1,16,0v80h80A8,8,0,0,1,224,128Z"/></svg>';var vc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M247.31,124.76c-.35-.79-8.82-19.58-27.65-38.41C194.57,61.26,162.88,48,128,48S61.43,61.26,36.34,86.35C17.51,105.18,9,124,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208s66.57-13.26,91.66-38.34c18.83-18.83,27.3-37.61,27.65-38.4A8,8,0,0,0,247.31,124.76ZM128,192c-30.78,0-57.67-11.19-79.93-33.25A133.47,133.47,0,0,1,25,128,133.33,133.33,0,0,1,48.07,97.25C70.33,75.19,97.22,64,128,64s57.67,11.19,79.93,33.25A133.46,133.46,0,0,1,231.05,128C223.84,141.46,192.43,192,128,192Zm0-112a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Z"/></svg>';var yc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M53.92,34.62A8,8,0,1,0,42.08,45.38L61.32,66.55C25,88.84,9.38,123.2,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208a127.11,127.11,0,0,0,52.07-10.83l22,24.21a8,8,0,1,0,11.84-10.76Zm47.33,75.84,41.67,45.85a32,32,0,0,1-41.67-45.85ZM128,192c-30.78,0-57.67-11.19-79.93-33.25A133.16,133.16,0,0,1,25,128c4.69-8.79,19.66-33.39,47.35-49.38l18,19.75a48,48,0,0,0,63.66,70l14.73,16.2A112,112,0,0,1,128,192Zm6-95.43a8,8,0,0,1,3-15.72,48.16,48.16,0,0,1,38.77,42.64,8,8,0,0,1-7.22,8.71,6.39,6.39,0,0,1-.75,0,8,8,0,0,1-8-7.26A32.09,32.09,0,0,0,134,96.57Zm113.28,34.69c-.42.94-10.55,23.37-33.36,43.8a8,8,0,1,1-10.67-11.92A132.77,132.77,0,0,0,231.05,128a133.15,133.15,0,0,0-23.12-30.77C185.67,75.19,158.78,64,128,64a118.37,118.37,0,0,0-19.36,1.57A8,8,0,1,1,106,49.79,134,134,0,0,1,128,48c34.88,0,66.57,13.26,91.66,38.35,18.83,18.83,27.3,37.62,27.65,38.41A8,8,0,0,1,247.31,131.26Z"/></svg>';var xc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M104,60A12,12,0,1,1,92,48,12,12,0,0,1,104,60Zm60,12a12,12,0,1,0-12-12A12,12,0,0,0,164,72ZM92,116a12,12,0,1,0,12,12A12,12,0,0,0,92,116Zm72,0a12,12,0,1,0,12,12A12,12,0,0,0,164,116ZM92,184a12,12,0,1,0,12,12A12,12,0,0,0,92,184Zm72,0a12,12,0,1,0,12,12A12,12,0,0,0,164,184Z"/></svg>';var kc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M140,128a12,12,0,1,1-12-12A12,12,0,0,1,140,128Zm56-12a12,12,0,1,0,12,12A12,12,0,0,0,196,116ZM60,116a12,12,0,1,0,12,12A12,12,0,0,0,60,116Z"/></svg>';var Cc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M205.66,117.66a8,8,0,0,1-11.32,0L136,59.31V216a8,8,0,0,1-16,0V59.31L61.66,117.66a8,8,0,0,1-11.32-11.32l72-72a8,8,0,0,1,11.32,0l72,72A8,8,0,0,1,205.66,117.66Z"/></svg>';var Sc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M205.66,149.66l-72,72a8,8,0,0,1-11.32,0l-72-72a8,8,0,0,1,11.32-11.32L120,196.69V40a8,8,0,0,1,16,0V196.69l58.34-58.35a8,8,0,0,1,11.32,11.32Z"/></svg>';var Lc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M224,128a8,8,0,0,1-8,8H59.31l58.35,58.34a8,8,0,0,1-11.32,11.32l-72-72a8,8,0,0,1,0-11.32l72-72a8,8,0,0,1,11.32,11.32L59.31,120H216A8,8,0,0,1,224,128Z"/></svg>';var Ec='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M221.66,133.66l-72,72a8,8,0,0,1-11.32-11.32L196.69,136H40a8,8,0,0,1,0-16H196.69L138.34,61.66a8,8,0,0,1,11.32-11.32l72,72A8,8,0,0,1,221.66,133.66Z"/></svg>';var $c='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M216,48H176V40a24,24,0,0,0-24-24H104A24,24,0,0,0,80,40v8H40a8,8,0,0,0,0,16h8V208a16,16,0,0,0,16,16H192a16,16,0,0,0,16-16V64h8a8,8,0,0,0,0-16ZM96,40a8,8,0,0,1,8-8h48a8,8,0,0,1,8,8v8H96Zm96,168H64V64H192ZM112,104v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Zm48,0v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Z"/></svg>';var Ac='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M227.31,73.37,182.63,28.68a16,16,0,0,0-22.63,0L36.69,152A15.86,15.86,0,0,0,32,163.31V208a16,16,0,0,0,16,16H92.69A15.86,15.86,0,0,0,104,219.31L227.31,96a16,16,0,0,0,0-22.63ZM92.69,208H48V163.31l88-88L180.69,120ZM192,108.68,147.31,64l24-24L216,84.68Z"/></svg>';var Mc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M224,128a96,96,0,0,1-94.71,96H128A95.38,95.38,0,0,1,62.1,197.8a8,8,0,0,1,11-11.63A80,80,0,1,0,71.43,71.39a3.07,3.07,0,0,1-.26.25L44.59,96H72a8,8,0,0,1,0,16H24a8,8,0,0,1-8-8V56a8,8,0,0,1,16,0V85.8L60.25,60A96,96,0,0,1,224,128Z"/></svg>';var Tc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M178.48,115.7A44,44,0,0,0,148,40H80a8,8,0,0,0-8,8V200a8,8,0,0,0,8,8h80a48,48,0,0,0,18.48-92.3ZM88,56h60a28,28,0,0,1,0,56H88Zm72,136H88V128h72a32,32,0,0,1,0,64Z"/></svg>';var Rc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M200,56a8,8,0,0,1-8,8H157.77L115.1,192H144a8,8,0,0,1,0,16H64a8,8,0,0,1,0-16H98.23L140.9,64H112a8,8,0,0,1,0-16h80A8,8,0,0,1,200,56Z"/></svg>';var Oc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M200,224a8,8,0,0,1-8,8H64a8,8,0,0,1,0-16H192A8,8,0,0,1,200,224Zm-72-24a64.07,64.07,0,0,0,64-64V56a8,8,0,0,0-16,0v80a48,48,0,0,1-96,0V56a8,8,0,0,0-16,0v80A64.07,64.07,0,0,0,128,200Z"/></svg>';var _c='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M87.24,52.59a8,8,0,0,0-14.48,0l-64,136a8,8,0,1,0,14.48,6.81L39.9,160h80.2l16.66,35.4a8,8,0,1,0,14.48-6.81ZM47.43,144,80,74.79,112.57,144ZM200,96c-12.76,0-22.73,3.47-29.63,10.32a8,8,0,0,0,11.26,11.36c3.8-3.77,10-5.68,18.37-5.68,13.23,0,24,9,24,20v3.22A42.76,42.76,0,0,0,200,128c-22.06,0-40,16.15-40,36s17.94,36,40,36a42.73,42.73,0,0,0,24-7.25,8,8,0,0,0,16-.75V132C240,112.15,222.06,96,200,96Zm0,88c-13.23,0-24-9-24-20s10.77-20,24-20,24,9,24,20S213.23,184,200,184Z"/></svg>';var zc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M32,64a8,8,0,0,1,8-8H216a8,8,0,0,1,0,16H40A8,8,0,0,1,32,64Zm8,48H168a8,8,0,0,0,0-16H40a8,8,0,0,0,0,16Zm176,24H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm-48,40H40a8,8,0,0,0,0,16H168a8,8,0,0,0,0-16Z"/></svg>';var Pc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M32,64a8,8,0,0,1,8-8H216a8,8,0,0,1,0,16H40A8,8,0,0,1,32,64ZM64,96a8,8,0,0,0,0,16H192a8,8,0,0,0,0-16Zm152,40H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm-24,40H64a8,8,0,0,0,0,16H192a8,8,0,0,0,0-16Z"/></svg>';var Fc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M32,64a8,8,0,0,1,8-8H216a8,8,0,0,1,0,16H40A8,8,0,0,1,32,64ZM216,96H88a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm0,40H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm0,40H88a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Z"/></svg>';var Ic='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M32,64a8,8,0,0,1,8-8H216a8,8,0,0,1,0,16H40A8,8,0,0,1,32,64ZM216,96H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm0,40H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm0,40H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Z"/></svg>';/*! Phosphor Icons, MIT License, Copyright (c) 2023 Phosphor Icons. https://phosphoricons.com */var ti={"chevron-down":dc,"chevron-up":uc,"chevron-left":pc,"chevron-right":hc,check:mc,xmark:fc,"circle-xmark":gc,minus:bc,plus:wc,eye:vc,"eye-slash":yc,"grip-vertical":xc,ellipsis:kc,"arrow-up":Cc,"arrow-down":Sc,"arrow-left":Lc,"arrow-right":Ec,trash:$c,pencil:Ac,undo:Mc,"text-b":Tc,"text-italic":Rc,"text-underline":Oc,"text-aa":_c,"text-align-left":zc,"text-align-center":Pc,"text-align-right":Fc,"text-align-justify":Ic},Bc=t=>`data:image/svg+xml,${encodeURIComponent(t)}`;Vr("system",{resolver:(t,e,o,n)=>ti[t]?Bc(ti[t]):Nn.resolver(t,e,o,n),mutator:t=>t.setAttribute("fill","currentColor")});Vr("default",{resolver:t=>Bc(ti[t]??ti.ellipsis),mutator:t=>t.setAttribute("fill","currentColor")});var Nc=matchMedia("(prefers-color-scheme: dark)"),Dc=()=>document.documentElement.classList.toggle("wa-dark",Nc.matches);Dc();Nc.addEventListener("change",Dc);var Vt=["header","navigation","index","postRow","profile","topicList","memberList","boardStats"],Hc={board:"Board name",nav:"Navigation",category:"Category headers",forum:"Forum titles",topic:"Topic titles",postname:"Names on posts",posttext:"Post text",profilename:"Profile names",membername:"Member list names"},Vc={board:".mw-f-board, .mw-f-board a",nav:".mw-f-nav, .mw-f-nav a",category:".mw-f-category, .mw-f-category span",forum:".mw-f-forum, .mw-f-forum a",topic:".mw-f-topic, .mw-f-topic a",postname:".mw-f-postname, .mw-f-postname a",posttext:".postcolor",profilename:".mw-f-profilename",membername:".mw-f-membername, .mw-f-membername a"},jc={header:"Header",navigation:"Navigation and sidebar",category:"Category headers",forum:"Forums",topic:"Topics in a forum",post:"Posts",miniprofile:"Mini profiles on posts",profile:"Profiles",member:"Member list entries",stats:"Board stats"},ei=["topLeft","topRight","bottomRight","bottomLeft"],Wc={topLeft:"Top left",topRight:"Top right",bottomRight:"Bottom right",bottomLeft:"Bottom left"},qc=120,Uc={post:"Pictures on posts",profile:"Profile pictures",member:"Member list pictures",small:"Small pictures (menu, last post, topic starter)"},Gc={square:"Square corners",rounded:"Rounded corners",circle:"Circle",arch:"Arch (rounded top)"},Yc={none:"No frame",thin:"Thin line",thick:"Thick line",double:"Double line",floating:"Floating line"},Xc={border:"Strong lines",accent:"Accent",link:"Links",text:"Text"},Kc={top:"Top",center:"Center",bottom:"Bottom"};function Zc(t){return/^https:\/\/[^\s"'<>()\\]+$/.test(t)||t.length<=12&&!/[<>"'&\\`]/.test(t)}var No={newTopic:{label:"New Topic",macros:["A_POST"],size:"large"},reply:{label:"Add Reply",macros:["A_REPLY"],size:"large"},poll:{label:"New Poll",macros:["A_POLL"],size:"large"},closed:{label:"Closed",macros:["A_LOCKED_B","A_POLLONLY_B"],size:"large"},fastReply:{label:"Fast Reply",macros:["T_QREPLY"],size:"large"},topicOptions:{label:"Topic Options",macros:["T_OPTS"],size:"large"},addEvent:{label:"Add Event",macros:["CAL_NEWEVENT"],size:"large"},quote:{label:"Quote",macros:["P_QUOTE"],size:"small"},edit:{label:"Edit",macros:["P_EDIT"],size:"small"},delete:{label:"Delete",macros:["P_DELETE"],size:"small"},report:{label:"Report",macros:["P_REPORT"],size:"small"},pm:{label:"PM",macros:["P_MSG"],size:"small"},email:{label:"Email",macros:["P_EMAIL"],size:"small"},website:{label:"Website",macros:["P_WEBSITE"],size:"small"},card:{label:"Card",macros:["ADDRESS_CARD"],size:"small"}},oi=Object.keys(No),ys={words:"Words",emoji:"Emoji",both:"Emoji and words"},Jc=30;function ni(t){return t.length>=1&&t.length<=12&&!/[<>"'&\\`\s]/.test(t)}var pe={portrait:"Portrait",name:"Character name",alias:"Writer's alias",group:"Member group",fields:"Character facts",stats:"Post count",date:"Post date",links:"Links",about:"About",history:"History",writer:"The writer (OOC)",allposts:"All posts link",fact:"Your own fact",link:"Your own link",image:"Header image",boardname:"Board name",tagline:"Tagline",text:"Your own words",quicklinks:"Board links",search:"Search bar",toggle:"Light and dark switch",divider:"Ornament divider",cattitle:"Category name",staff:"Staff team",heading:"Heading",home:"Home link",active:"Active topics link",newposts:"New posts link",members:"Member list link",statslink:"Stats link",help:"Help link",searchlink:"Search page link",account:"Account menu",settings:"Settings link",messages:"Messages link",admincp:"Admin CP link",modcp:"Mod CP link",switcher:"Account switcher",logout:"Log out link",login:"Log in link",register:"Register link",forumtitle:"Forum name",forumimage:"Forum image",namepanel:"Name panel",description:"Forum description",subforums:"Subforums",forumstats:"Topic and reply counts",lastpost:"Last post",lastavatar:"Last poster's picture",lasttopic:"Last post's topic",lastby:"Last poster's name",lastdate:"Last post's date",leader:"Dotted leader line",topictitle:"Topic title",prefix:"Prefix",newmark:"New posts mark",modbox:"Moderator checkbox",pages:"Page links",topicdesc:"Topic description",starter:"Started by",topicstats:"Reply and view counts",replies:"Reply count",views:"View count",statstitle:"Stats title",activity:"Activity box",statlinks:"Stats links",totalposts:"Total posts",totaltopics:"Total topics",totalmembers:"Total members",onlinecount:"Online now count",recordonline:"Most online record",onlinelist:"Who is online",onlinetoday:"Online today",birthdays:"Birthdays",newest:"Newest member",listlinks:"Online list links",stafflink:"Staff list link",report:"Report link",delete:"Delete button",edit:"Edit button",quote:"Quote button",quoteline:"Quote under the name",status:"Online status",pm:"Message link",filetab:"File tab (group and number)",listtitle:"Forum title",activeusers:"Who is reading",sort:"Sort options",mltitle:"Directory title",mlsearch:"Search form",pagestop:"Page links (top)",pagesbottom:"Page links (bottom)",welcome:"Welcome and picture",hits:"Visit count",subtitle:"Subforums heading",entrytab:"Entry number tab",iclabel:"In character label",ooclabel:"Out of character label",accountfacts:"Played by, joined and last active",oocnotes:"Out of character notes",linked:"Linked accounts",starteravatar:"Topic starter's picture",startername:"Topic starter's name",startdate:"Date the topic started",topiccount:"Topic count",forumposts:"Post count (forum)",viewing:"Who is viewing count",playedby:"Played by",joined:"Joined date",lastactive:"Last active",myavatar:"Your picture (menu)",myname:"Welcome with your name"},Qc={lastpost:["lastavatar","lasttopic","lastby","lastdate"],starter:["starteravatar","startername","startdate"],forumstats:["topiccount","forumposts","viewing"],accountfacts:["playedby","joined","lastactive"],welcome:["myavatar","myname"],activity:["totalposts","totaltopics","totalmembers","newest"]},go=["fact","link","text"],Jn={pill:"Pill",box:"Box",line:"Plain line"},Qn={pill:"Pill",button:"Button",text:"Plain text link"},Xh=40,fn=999;function ri(t){return t.length<=300&&/^(https:\/\/|\/|index\.php|\?)/.test(t)&&!/["'<>\s\\`]/.test(t)}var ii=400;function si(t){return t.trim().length>0&&t.length<=ii&&!/[<>]/.test(t)}function gn(t){return t.trim().length>0&&t.length<=Xh&&!/[<>]/.test(t)}var Do=24,td=5;var ed=["blur","field","image","color","gradient","group"],od={post:"Behind the portrait on posts",profile:"Behind the portrait on profiles",header:"Behind the header"},nd={blur:"The portrait again, blurred",field:"A picture from each character's profile",image:"One picture for everyone",color:"A color",gradient:"A gradient",group:"The member's group color"},rd={post:{section:"postRow",parts:["postRow.icon","postRow.side","postRow.top"]},profile:{section:"profile",parts:["profile.cover","profile.single","profile.split","profile.tabbed"]},header:{section:"header",parts:["header.arch","header.custom","header.foundation","header.hero","header.slim","header.split"]}},id=["image","color","gradient"],tr={start:"Left",center:"Center",end:"Right",between:"Spread out"},te=80,ai=12,Ee=24,bn=64,li=400,sd=["start","center","end"],xs={start:"Left",center:"Center",end:"Right"},ks={start:"Top",center:"Middle",end:"Bottom"};var ci={text:{label:"Text",css:"var(--color-text)"},textMuted:{label:"Quiet text",css:"var(--color-text-light)"},accent:{label:"Accent",css:"var(--color-primary)"},onAccent:{label:"Text on accent",css:"var(--color-on-primary)"},link:{label:"Links",css:"var(--color-link)"},background:{label:"Page background",css:"var(--color-bg)"},surface:{label:"Panels",css:"var(--color-white)"},surfaceAlt:{label:"Boxes",css:"var(--color-accent)"},card:{label:"Cards",css:"var(--color-card-bg)"},border:{label:"Borders",css:"var(--color-border)"},borderStrong:{label:"Strong lines",css:"var(--color-border-dark)"},transparent:{label:"See-through",css:"transparent"}},ad={none:"As written",upper:"CAPITALS",lower:"lower case",title:"Each Word Capped",small:"Small capitals"},ld={left:"Left",center:"Center",right:"Right",justify:"Both edges"},cd={solid:"Solid",dashed:"Dashed",dotted:"Dotted",double:"Double"},dd={none:"None",soft:"Soft",strong:"Strong",glow:"Glow",inset:"Pressed in"},ud=["all","top","right","bottom","left"],er=[12,120],pd={square:"Square",portrait:"Tall (3 by 4)",tall:"Taller (2 by 3)",landscape:"Wide (4 by 3)",wide:"Wider (16 by 9)",banner:"Banner (3 by 1)",circle:"Circle",free:"Its own shape"},or=[24,1200],hd={top:"Top",center:"Middle",bottom:"Bottom",left:"Left",right:"Right"},Cs=80,md=12,fd=200;function bo(t){return t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Ss(t,e){let o=t.fields[e];return o?`<!-- |field_${o}| -->`:null}function gd(t,e){let o=e.slice(4);if(!(o in t))throw new Error(`Missing renderer value {{${e}}}`);return t[o]}function bd(t,e,o){if(o.includes("|"))return o.split("|").some(n=>bd(t,e,n));if(o.startsWith("raw:"))return gd(e,o).trim()!=="";if(o.startsWith("field:"))return Ss(t,o.slice(6))!==null;if(o==="board.tagline")return t.board.tagline.trim()!=="";if(o==="board.name")return!0;if(o.startsWith("image:")){let n=o.slice(6);if(n!=="header"&&n!=="background")throw new Error(`Unknown image {{#if ${o}}}`);return!!t.images[n]}throw new Error(`Unknown condition {{#if ${o}}}`)}function Ho(t,e,o={}){let n=/\{\{#(if|unless) ([\w:.|-]+)\}\}((?:(?!\{\{#(?:if|unless) )[\s\S])*?)\{\{\/\1\}\}/g,r=t;for(let i="";i!==r;)i=r,r=r.replace(n,(s,a,l,c)=>bd(e,o,l)!==(a==="if")?"":a==="if"&&l.split("|").every(d=>d.startsWith("field:"))?c.replace(/^(\s*<[a-zA-Z][\w-]*)(?=[\s>])(?![^>]*data-mw-empty)/,"$1 data-mw-empty-group"):c);if(r=r.replace(/\{\{([\w:.-]+)\}\}/g,(i,s)=>{if(s.startsWith("raw:"))return gd(o,s);if(s==="board.name")return bo(e.board.name);if(s==="board.tagline")return bo(e.board.tagline);if(s.startsWith("field:")){let a=Ss(e,s.slice(6));return a?`<span class="mw-fv" data-mw-empty>${a}</span>`:""}if(s.startsWith("fieldlink:")){let a=Ss(e,s.slice(10));return a?`<span class="mw-link-src" data-mw-empty hidden>${a}</span>`:""}throw new Error(`Unknown placeholder {{${s}}}`)}),/\{\{[#/]?[\w:.-]/.test(r))throw new Error("Unclosed or malformed placeholder left in template");return r}function wd(t){return new Set([...Object.keys(t.tokens.elements??{}),...Object.keys(t.moves??{})])}function vd(t){return Object.fromEntries(Object.entries(t.moves??{}).flatMap(([e,o])=>o.order?.length?[[e,o.order]]:[]))}var di=t=>`[data-mw-el="${t}"]`;function Ls(t,e){return typeof t=="string"?ci[t].css:t[e]}var Kh={none:"none",soft:"0 2px 8px rgba(0, 0, 0, 0.12)",strong:"0 6px 18px rgba(0, 0, 0, 0.3)",glow:"0 0 12px color-mix(in srgb, var(--color-primary) 60%, transparent)",inset:"inset 0 2px 6px rgba(0, 0, 0, 0.25)"},Zh={none:["text-transform","none"],upper:["text-transform","uppercase"],lower:["text-transform","lowercase"],title:["text-transform","capitalize"],small:["font-variant","small-caps"]},Qe=t=>`${Math.round(t*100)/100}px`,Jh=t=>/^[\w-]+$/.test(t)?t:`'${t.replace(/'/g,"")}'`;function Qh(t){let e=[];if(t.hide&&e.push("display: none"),t.font&&e.push(`font-family: ${Jh(t.font)}, var(--font-body)`),t.size!==void 0&&e.push(`font-size: ${Qe(t.size)}`),t.weight!==void 0&&e.push(`font-weight: ${t.weight}`),t.italic!==void 0&&e.push(`font-style: ${t.italic?"italic":"normal"}`),t.underline!==void 0&&e.push(`text-decoration-line: ${t.underline?"underline":"none"}`),t.case){let[o,n]=Zh[t.case];e.push(`${o}: ${n}`),t.case==="small"&&e.push("text-transform: none")}return t.spacing!==void 0&&e.push(`letter-spacing: ${Qe(t.spacing)}`),t.lineHeight!==void 0&&e.push(`line-height: ${t.lineHeight}`),t.align&&e.push(`text-align: ${t.align}`),t.padX!==void 0&&e.push(`padding-left: ${Qe(t.padX)}`,`padding-right: ${Qe(t.padX)}`),t.padY!==void 0&&e.push(`padding-top: ${Qe(t.padY)}`,`padding-bottom: ${Qe(t.padY)}`),t.radius!==void 0&&e.push(`border-radius: ${Qe(t.radius)}`),t.shadow&&e.push(`box-shadow: ${Kh[t.shadow]}`),t.opacity!==void 0&&e.push(`opacity: ${t.opacity}`),t.width!==void 0&&e.push(`width: ${Qe(t.width)}`,"max-width: 100%"),t.ratio&&t.ratio!=="free"&&e.push(`aspect-ratio: ${tm[t.ratio]}`,"height: auto","overflow: hidden","object-fit: cover"),t.ratio==="free"&&e.push("aspect-ratio: auto","height: auto"),t.ratio==="circle"?e.push("border-radius: 50%"):t.ratio&&t.radius===void 0&&e.push("border-radius: 0"),t.focus&&e.push(`object-position: ${t.focus}`,`background-position: ${t.focus}`),e}var tm={square:"1 / 1",portrait:"3 / 4",tall:"2 / 3",landscape:"4 / 3",wide:"16 / 9",banner:"3 / 1",circle:"1 / 1"};function em(t){let e=[];return t.ratio&&t.ratio!=="free"?e.push("width: 100%","height: 100%","max-width: none","object-fit: cover"):(t.ratio==="free"||t.width!==void 0)&&e.push("width: 100%","height: auto","max-width: none"),t.ratio&&e.push("border-radius: inherit"),t.focus&&e.push(`object-position: ${t.focus}`),e}function Es(t,e,o){let n=[];if(t.color&&n.push(`color: ${Ls(t.color,e)}`),t.gradient?n.push(`background: ${(o??Vo)(t.gradient)}`):t.background&&n.push(`background: ${Ls(t.background,e)}`),t.border){let r=t.border,i=`${Qe(r.width)} ${r.style} ${Ls(r.color,e)}`;n.push(r.sides==="all"?`border: ${i}`:`border-${r.sides}: ${i}`)}return n}var $s=(t,e)=>e.length?`${t} {
${e.map(o=>`  ${o} !important;`).join(`
`)}
}`:"";function yd(t){let e=[],o=t.tokens.themes,n=o.defaultTheme,r=n==="light"?"dark":"light";for(let[s,a]of Object.entries(t.tokens.elements??{}))if(e.push($s(di(s),[...Qh(a),...Es(a,n)])),e.push($s(`${di(s)} img`,em(a))),o[r]){let l=Es(a,n).join(),c=Es(a,r);c.join()!==l&&e.push($s(`:root[data-theme="${r}"] ${di(s)}`,c))}let i=Object.entries(t.moves??{}).filter(s=>!!s[1].nudge&&(s[1].nudge[0]!==0||s[1].nudge[1]!==0));return i.length&&e.push(`@media (min-width: 601px) and (min-device-width: 601px) {
${i.map(([s,a])=>`  ${di(s)} {
    translate: ${a.nudge[0]}px ${a.nudge[1]}px !important;
  }`).join(`
`)}
}`),e.filter(Boolean)}function ui(t){return/^[\w-]+$/.test(t)?t:`'${t.replace(/'/g,"")}'`}function wn(t){return`${Math.round(t*1e3)/10}%`}function nr(t){let e=t.tokens.backdrop?.kind;return e==="gradient"&&t.tokens.backdrop?.gradient?"gradient":e==="plain"?"plain":t.images.background?"photo":"plain"}function $e(t){return(t.stops?.length?[...t.stops]:[{color:t.from,at:0},{color:t.to,at:100}]).sort((o,n)=>o.at-n.at)}function Vo(t,e=1){let o=i=>e>=1?i:`color-mix(in srgb, ${i} ${wn(e)}, transparent)`,n=$e(t).map(i=>`${o(i.color)} ${Math.round(i.at*10)/10}%`).join(", "),r=`at ${t.x??50}% ${t.y??50}%`;return t.shape==="radial"?`radial-gradient(circle ${r}, ${n})`:t.shape==="conic"?`conic-gradient(from ${t.angle}deg ${r}, ${n})`:`linear-gradient(${t.angle}deg, ${n})`}function om(t){let e=[];for(let[o,n]of Object.entries(t)){let r=n.blur??(n.fill==="blur"||n.fill==="field"?24:0),i=r?`blur(${he(r)}) saturate(1.1) var(--bg-filter)`:"none",s=n.fill==="image"&&n.image?`background: url("${n.image}") center / cover no-repeat;`:n.fill==="color"&&n.color?`background: ${n.color};`:n.fill==="gradient"&&n.gradient?`background: ${Vo(n.gradient)};`:n.fill==="group"?"background: currentColor;":"";if(o==="header"){s&&e.push(`#logo .mw-box-header {
  ${s.replace(";"," !important;")}
}`);continue}let a=`.mw-cover-${o}`;if(n.fill==="blur"){n.blur!==void 0&&e.push(`${a} .mw-cover-back img {
  filter: ${i} !important;
}`);continue}if(n.fill==="field"){e.push(`${a}.mw-cover-has .mw-cover-back img {
  display: none !important;
}`),e.push(`${a}.mw-cover-has .mw-cover-back {
  background: var(--mw-cover-img) center / cover no-repeat;
  filter: ${i};
}`),n.blur!==void 0&&e.push(`${a}:not(.mw-cover-has) .mw-cover-back img {
  filter: ${i} !important;
}`);continue}s&&(e.push(`${a} .mw-cover-back img {
  display: none !important;
}`),e.push(`${a} .mw-cover-back {
  ${s}
  filter: ${n.fill==="image"?i:"none"};
}`))}return e}function nm(t){if(t.gradient)return Vo(t.gradient,t.strength);let e=`color-mix(in srgb, ${t.color} ${wn(t.strength)}, transparent)`;return`linear-gradient(${e}, ${e})`}function As(t,e,o,n,r){return[...n?[`--bg-image: ${Vo(n)};`,"--bg-filter: none;"]:[`--bg-filter: brightness(${e.brightness}) saturate(${e.saturation});`],...r&&!n?[`--bg-image: ${nm(r.layer)}, url("${r.photo}");`]:[],`--color-bg: ${t.background};`,`--color-white: ${t.surface};`,`--color-accent: ${t.surfaceAlt};`,`--color-primary: ${t.accent};`,`--color-on-primary: ${t.onAccent};`,`--color-secondary: ${t.link};`,`--color-text: ${t.text};`,`--color-text-light: ${t.textMuted};`,`--color-link: ${t.link};`,`--color-link-hover: ${t.accent};`,`--color-border: ${t.border};`,`--color-border-dark: ${t.borderStrong??`color-mix(in srgb, ${t.border} 70%, ${t.text})`};`,`--color-card-bg: color-mix(in srgb, ${t.card??t.surfaceAlt} ${wn(o.card)}, transparent);`,`--color-card-bg-alt: color-mix(in srgb, ${t.panel??t.surface} ${wn(o.panel)}, transparent);`]}var rm={compact:.75,cozy:1,spacious:1.3},im={none:0,soft:.08,strong:.25};function he(t){return`${Math.round(t*100)/100}px`}function xd(t){let e=t.tokens,o=e.typography,n=rm[e.shape.density],r=im[e.shape.shadow],i=[`--font-decorative: ${ui(o.headingFont)}, serif;`,`--font-display: ${ui(o.labelFont??o.bodyFont)}, sans-serif;`,`--font-body: ${ui(o.bodyFont)}, sans-serif;`,`--font-size-base: ${he(o.baseSizePx)};`,`--font-size-small: ${he(o.baseSizePx/o.scaleRatio)};`,`--font-size-medium: ${he(o.baseSizePx)};`,`--font-size-large: ${he(o.baseSizePx*o.scaleRatio)};`,"--font-shadow-small: none;",`--spacing-xs: ${he(4*n)};`,`--spacing-sm: ${he(8*n)};`,`--spacing-md: ${he(16*n)};`,`--spacing-lg: ${he(24*n)};`,`--spacing-xl: ${he(36*n)};`,"--avatar-userbar: 75px;","--avatar-miniprofile: 200px;","--avatar-topic: 36px;","--width-wrapper: 1200px;","--width-inner: 1100px;",`--radius-sm: ${he(e.shape.radiusPx)};`,`--radius-md: ${he(e.shape.radiusPx*1.25)};`,"--radius-lg: 999px;",`--border-width: ${he(e.shape.borderWidthPx)};`,"--transition-speed: 0.2s;",`--color-shadow: rgba(0, 0, 0, ${r});`,`--shadow-small: 0 2px 8px rgba(0, 0, 0, ${r});`,`--shadow-medium: -1px 3px 8px rgba(0, 0, 0, ${r*2});`,`--shadow-large: 5px 6px 8px rgba(0, 0, 0, ${r*2});`,`--bg-image: ${t.images.background&&nr(t)==="photo"?`url("${t.images.background}")`:"none"};`,`--header-image: ${t.images.header?`url("${t.images.header}")`:"none"};`],s=e.themes,a=s[s.defaultTheme],l=[],c=[],d=e.backgroundDim,p=w=>nr(t)==="gradient"?e.backdrop.gradient[w]:void 0,u=w=>{let k=e.backdrop?.overlay?.[w];return k&&t.images.background&&nr(t)==="photo"&&k.strength>0?{photo:t.images.background,layer:k}:void 0};l.push(`:root {
  ${[...i,...As(a,d[s.defaultTheme],e.panelOpacity[s.defaultTheme],p(s.defaultTheme),u(s.defaultTheme))].join(`
  `)}
}`);for(let w of["light","dark"]){let k=s[w];k&&l.push(`:root[data-theme="${w}"] {
  ${As(k,d[w],e.panelOpacity[w],p(w),u(w)).join(`
  `)}
}`)}if(s.light&&s.dark)for(let w of["light","dark"]){let k=s[w];l.push(`@media (prefers-color-scheme: ${w}) {
  :root:has(#redirect-screen) {
    ${As(k,d[w],e.panelOpacity[w],p(w),u(w)).join(`
    `)}
  }
}`)}let h=w=>Object.entries(e.groupColors).map(([k,I])=>`--group-${k}: ${typeof I=="string"?I:I[w]};`);if(Object.keys(e.groupColors).length){l.push(`:root {
  ${h(s.defaultTheme).join(`
  `)}
}`);for(let w of["light","dark"])s[w]&&l.push(`:root[data-theme="${w}"] {
  ${h(w).join(`
  `)}
}`)}for(let w of Object.keys(e.groupColors)){let k=`.group-${w}`;l.push(`${k},
${k} a:link,
${k} a:visited,
${k} a:hover,
${k} a:focus,
${k} a:active {
  color: var(--group-${w});
}`)}l.push(...om(e.covers??{})),c.push(...yd(t));let f={topLeft:"top-left",topRight:"top-right",bottomRight:"bottom-right",bottomLeft:"bottom-left"};for(let[w,k]of Object.entries(e.shape.corners??{})){let I=ei.filter(et=>k[et]!==void 0);if(!I.length)continue;let X=I.map(et=>`  border-${f[et]}-radius: ${he(k[et])} !important;`).join(`
`),G=w==="header"||w==="navigation"?"":`
  overflow: clip;`;l.push(`.mw-box-${w} {
${X}${G}
}`)}let $=Object.entries(e.positions??{});if($.length){let w=$.map(([k,{x:I,y:X}])=>{let G=wn(I),et=wn(X);return`  [data-mw-move="${k}"] {
    position: absolute;
    left: calc(16px + (100% - 32px) * ${I});
    top: calc(16px + (100% - 32px) * ${X});
    transform: translate(-${G}, -${et});
    margin: 0;
  }`});l.push(`@media (min-width: 601px) and (min-device-width: 601px) {
${w.join(`
`)}
}`)}for(let[w,k]of Object.entries(e.avatars??{})){let I=am(k);I.length&&l.push(`.mw-av-${w} img:not([aria-hidden="true"] img) {
${I.map(X=>`  ${X} !important;`).join(`
`)}
}`)}for(let[w,k]of Object.entries(e.typography.spotFonts??{})){let I=Vc[w];I&&l.push(`${I} {
  font-family: ${ui(k)}, var(--font-body) !important;
}`)}return l.push(...c),l.join(`

`)+`
`}function kd(t){let e=t.tokens.typography;return`https://fonts.googleapis.com/css2?${[...new Set([e.headingFont,e.bodyFont,e.labelFont,...Object.values(e.spotFonts??{}),...Object.values(t.tokens.elements??{}).map(r=>r.font)].filter(r=>!!r))].map(r=>`family=${encodeURIComponent(r).replace(/%20/g,"+")}`).join("&")}&display=swap`}var sm={border:"--color-border-dark",accent:"--color-accent",link:"--color-link",text:"--color-text"};function am(t){let e=[],o=`var(${sm[t.frameColor??"border"]})`;return t.shape==="square"&&e.push("border-radius: 0"),t.shape==="rounded"&&e.push("border-radius: 14px"),t.shape==="arch"&&e.push("border-radius: 999px 999px 0 0"),t.shape==="circle"&&e.push("border-radius: 50%","aspect-ratio: 1 / 1","height: auto","object-fit: cover"),(t.shape==="arch"||t.focus)&&e.push("object-fit: cover"),t.focus&&e.push(`object-position: center ${t.focus}`),t.frame==="none"&&e.push("border: 0","outline: 0"),t.frame==="thin"&&e.push(`border: 2px solid ${o}`,"outline: 0"),t.frame==="thick"&&e.push(`border: 5px solid ${o}`,"outline: 0"),t.frame==="double"&&e.push(`border: 6px double ${o}`,"outline: 0"),t.frame==="floating"&&e.push("border: 0",`outline: 2px solid ${o}`,"outline-offset: 4px"),t.frameColor&&!t.frame&&e.push(`border-color: ${o}`,`outline-color: ${o}`),t.frame&&t.frame!=="none"&&e.push("box-sizing: border-box"),[...new Set(e)]}var Ts=["none","botanical","celestial","deco","minimal"];function lm(t){let e=t+1831565813>>>0;return()=>{e=e+1831565813>>>0;let o=e;return o=Math.imul(o^o>>>15,o|1),o^=o+Math.imul(o^o>>>7,o|61),((o^o>>>14)>>>0)/4294967296}}var Et=t=>Number(t.toFixed(2));function ve(t,e,o){return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${t} ${e}" fill="none" stroke="#000" stroke-linecap="round" stroke-linejoin="round">${o}</svg>`}function ee(t,e,o,n,r){let i=o*Math.PI/180,s=t+Math.cos(i)*n,a=e+Math.sin(i)*n,l=n*.38,c=-Math.sin(i)*l,d=Math.cos(i)*l,p=(t+s)/2,u=(e+a)/2;if(!r)return`<path fill="#000" stroke="none" d="M${Et(t)} ${Et(e)} Q${Et(p+c)} ${Et(u+d)} ${Et(s)} ${Et(a)} Q${Et(p-c)} ${Et(u-d)} ${Et(t)} ${Et(e)}Z"/>`;let h=-Math.sin(i)*.45,f=Math.cos(i)*.45,$=(w,k,I)=>`M${Et(t+w)} ${Et(e+k)} Q${Et(p+c*I+w)} ${Et(u+d*I+k)} ${Et(s)} ${Et(a)} L${Et(t+w)} ${Et(e+k)}Z`;return`<path fill="#000" stroke="none" d="${$(h,f,1)} ${$(-h,-f,-1)}"/>`}function Ms(t,e,o){return`M${Et(t-o)} ${Et(e)} a${o} ${o} 0 1 0 ${Et(o*2)} 0 a${o} ${o} 0 1 0 ${Et(-o*2)} 0Z`}function vn(t,e,o,n,r,i=0,s=-90){let a=[];for(let c=0;c<o*2;c++){let d=c%2===0?n:r,p=(s+c*180/o)*Math.PI/180;a.push(`${Et(t+Math.cos(p)*d)} ${Et(e+Math.sin(p)*d)}`)}let l=`M${a.join(" L")}Z`;return i>0?`<path fill="#000" fill-rule="evenodd" stroke="none" d="${l} ${Ms(t,e,i)}"/>`:`<path fill="#000" stroke="none" d="${l}"/>`}function cm(t,e){let o=e>.6,n=1+Math.round(e*3),r=t()<.5,i=t()<.5?1:3,s='<path stroke-width="1.4" d="M12 22 Q12 14 12 4"/>';i===1?s+=ee(12,16,-60,9,o)+ee(12,12,-120,9,o):s+=ee(12,18,-35,8,o)+ee(12,14,-145,8,o)+ee(12,10,-90,7,o),r&&e>.3&&(s+='<circle fill="#000" stroke="none" cx="17" cy="6" r="1.6"/>');let a='<path stroke-width="1.2" d="M8 12 Q50 6 100 12 T192 12"/>';for(let d=1;d<=n;d++){let p=d*(70/(n+1));a+=ee(100-p-10,10,-150-t()*20,8,o),a+=ee(100+p+10,10,-30+t()*20,8,o)}let l=Math.floor(t()*3);if(l===0)a+=ee(100,12,-90,10,o)+ee(100,12,-45,9,o)+ee(100,12,-135,9,o),r&&(a+='<circle fill="#000" stroke="none" cx="100" cy="17" r="2"/>');else if(l===1)a+=ee(100,16,-60,12,o)+ee(100,16,-120,12,o),a+='<circle fill="#000" stroke="none" cx="100" cy="16" r="2.2"/>';else{for(let d=0;d<5;d++)a+=ee(100,12,-90+d*72,8,!1);a+=`<path fill="#000" fill-rule="evenodd" stroke="none" d="${Ms(100,12,3)} ${Ms(100,12,1.4)}"/>`}let c='<path stroke-width="1.4" d="M4 44 Q4 4 44 4"/>';return c+=ee(6,30,-20,9,o)+ee(18,8,70,9,o),e>.4&&(c+=ee(9,18,-45,8,o)+ee(30,6,30,8,o)),{divider:ve(200,24,a),mark:ve(24,24,s),corner:ve(48,48,c)}}function dm(t,e){let o=[4,5,6,8][Math.floor(t()*4)],n=t()<.4,r=n?'<path fill="#000" stroke="none" d="M15 3 A9 9 0 1 0 21 17 A7 7 0 1 1 15 3Z"/>'+vn(19,6,4,2.6,.9):vn(12,12,o,10,o>5?4.5:4,e>.6?1.6:0),i=2+Math.round(e*4),s='<path stroke-width="0.9" d="M6 12 H82 M118 12 H194"/>';for(let c=0;c<i;c++){let d=14+c*(62/i);s+=vn(d,12+(t()-.5)*6,4,1.8+t()*1.4,.7),s+=vn(200-d,12+(t()-.5)*6,4,1.8+t()*1.4,.7)}s+=n?'<path fill="#000" stroke="none" d="M103 3 A9 9 0 1 0 109 17 A7 7 0 1 1 103 3Z"/>':vn(100,12,o,10,o>5?4.5:4);let a='<path stroke-width="0.9" d="M4 40 Q6 6 40 4"/>',l=2+Math.round(e*3);for(let c=0;c<=l;c++){let d=c/l,p=(1-d)*(1-d)*4+2*(1-d)*d*6+d*d*40,u=(1-d)*(1-d)*40+2*(1-d)*d*6+d*d*4;a+=vn(p,u,4,c%2?2:3.2,.9)}return{divider:ve(200,24,s),mark:ve(24,24,r),corner:ve(48,48,a)}}function um(t,e){let o=3+Math.round(e*4),n=t()<.6,r=(d,p,u)=>{let f="";for(let $=0;$<o;$++){let w=Math.PI-$*Math.PI/o-($===0?0:.035),k=Math.PI-($+1)*Math.PI/o+($===o-1?0:.07/2);f+=`M${Et(d)} ${Et(p)} L${Et(d+Math.cos(w)*u)} ${Et(p-Math.sin(w)*u)} A${u} ${u} 0 0 1 ${Et(d+Math.cos(k)*u)} ${Et(p-Math.sin(k)*u)}Z `}return`<path fill="#000" stroke="none" d="${f.trim()}"/>`},i=(d,p,u)=>`<path fill="#000" fill-rule="evenodd" stroke="none" d="M${d} ${p-u} L${d+u} ${p} L${d} ${p+u} L${d-u} ${p}Z M${d} ${p-u/2} L${d+u/2} ${p} L${d} ${p+u/2} L${d-u/2} ${p}Z M${d} ${p-u/5} L${d+u/5} ${p} L${d} ${p+u/5} L${d-u/5} ${p}Z"/>`,s=n?r(12,20,10):i(12,12,10),a='<path stroke-width="1" d="M6 10 H74 L80 7 H88 M6 14 H74 L80 17 H88 M194 10 H126 L120 7 H112 M194 14 H126 L120 17 H112"/>';a+=n?r(100,18,10):i(100,12,10),e>.5&&(a+='<polygon fill="#000" stroke="none" points="40,12 43,9 46,12 43,15"/><polygon fill="#000" stroke="none" points="154,12 157,9 160,12 157,15"/>');let l=2+Math.round(e*2),c="";for(let d=0;d<l;d++){let p=4+d*6;c+=`<path stroke-width="1.2" d="M${p} 44 V${p} H44"/>`}return e>.5&&(c+=`<polygon fill="#000" stroke="none" points="${4+l*6},${4+l*6} ${7+l*6},${1+l*6} ${10+l*6},${4+l*6} ${7+l*6},${7+l*6}"/>`),{divider:ve(200,24,a),mark:ve(24,24,s),corner:ve(48,48,c)}}function pm(t,e){let o=["dot","diamond","bracket"][Math.floor(t()*3)],n=(a,l,c)=>o==="dot"?`<circle fill="#000" stroke="none" cx="${a}" cy="${l}" r="${c}"/>`:o==="diamond"?`<polygon fill="#000" stroke="none" points="${a},${l-c*1.4} ${a+c*1.4},${l} ${a},${l+c*1.4} ${a-c*1.4},${l}"/>`:`<path stroke-width="1.5" d="M${a-c} ${l-c*2} H${a-c*2} V${l+c*2} H${a-c} M${a+c} ${l-c*2} H${a+c*2} V${l+c*2} H${a+c}"/>`,r=n(12,12,4),i='<path stroke-width="1" d="M8 12 H88 M112 12 H192"/>'+n(100,12,4);e>.4&&(i+=n(8,12,1.6)+n(192,12,1.6)),e>.7&&(i+=n(94,12,1)+n(106,12,1));let s='<path stroke-width="1.2" d="M4 30 V4 H30"/>';return e>.5&&(s+='<path stroke-width="1" d="M10 22 V10 H22"/>'),{divider:ve(200,24,i),mark:ve(24,24,r),corner:ve(48,48,s)}}function Cd(t){let e=t.family;if(!Ts.includes(e))throw new Error(`Unknown ornament family "${t.family}"`);if(e==="none"||t.amount<=0&&!t.places)return null;let o=lm(t.seed),n=Math.min(1,Math.max(0,t.ornate??.5)),r=e==="botanical"?cm(o,n):e==="celestial"?dm(o,n):e==="deco"?um(o,n):pm(o,n);return{...r,corner:hm(r.corner)}}function hm(t){return t.replace(/stroke-width="([\d.]+)"/g,(e,o)=>`stroke-width="${Et(Number(o)*1.9)}"`)}var mm=["forums","posts","profile","topics","members","stats"];function rr(t){let e={header:!1,headings:!1,posts:!1,marks:!1,corners:[]};if(t.family==="none")return e;if(t.places)return t.places;if(t.amount<=0)return e;let o=fm(t.amount);return{header:!0,headings:!0,posts:!0,marks:o!=="light",corners:o==="heavy"?[...mm]:[]}}function Sd(t){let e=[];for(let o of["header","headings","posts","marks"])t[o]&&e.push(`mw-orn-${o}`);return t.corners.length&&e.push("mw-orn-corners",...t.corners.map(o=>`mw-orn-corners-${o}`)),e}function fm(t){return t<=0?"none":t<.4?"light":t<.75?"medium":"heavy"}var gm=/^<svg xmlns="http:\/\/www\.w3\.org\/2000\/svg"[^>]*>(?:<(?:path|circle|polygon|line|rect)\b[^<>]*\/>)*<\/svg>$/;function Ld(t,e){return gm.test(e)?e.length>6e3?`${t} ornament is too large`:null:`${t} ornament uses elements outside the shape grammar`}function pi(t){return`url("data:image/svg+xml,${encodeURIComponent(t).replace(/'/g,"%27").replace(/"/g,"%22")}")`}function bm(t,e,o){let n=e.modifiers??{};for(let i of Object.keys(o))if(!(e.retired&&i in e.retired)&&!(i in n))throw new Error(`${e.id} has no option "${i}"`);let r=e.bodyClass?[e.bodyClass]:[];for(let[i,s]of Object.entries(n)){let a=o[i]??s.default;if(!s.values.includes(a))throw new Error(`${e.id} option "${i}" must be one of ${s.values.join(", ")}, not ${String(a)}`);r.push(`mw-${t.toLowerCase()}-${i}-${String(a)}`)}return r}function Ed(t,e,o){return(t.parts.navigation.modifiers.place??e.modifiers?.place?.default??"above")==="below"?{navigation:"","navigation-below":o}:{navigation:o,"navigation-below":""}}var wm=["above","under","left","right","footer"];function $d(t){let e=Object.fromEntries(wm.map(n=>[`zone-${n}`,""]));return{header:t.replace(/<!--mw-zone:(above|under|left|right|footer)-->([\s\S]*?)<!--\/mw-zone-->/g,(n,r,i)=>(/^\s*<(\w+)[^>]*>\s*<\/\1>\s*$/.test(i)||(e[`zone-${r}`]+=i),"")),...e}}function vm(t){let e=t.tokens.toggle??{spot:"corner",look:"icon"},o=JSON.stringify({spot:e.spot,look:e.look,light:e.custom?.light??"",dark:e.custom?.dark??""});return JSON.stringify(o).slice(1,-1).replace(/</g,"\\u003c")}function Ad(t,e,o){let n=[],r=Vt.flatMap(k=>bm(k,e[k].manifest,t.parts[k].modifiers));for(let k of Vt)r.push(`mw-part-${k}-${t.parts[k].part.split(".").pop()}`);let i=t.tokens.forumImages,s=i.style==="auto"?e.index.manifest.forumImageDefault??"banner":i.style,a={none:"wide",thumbnail:"square",banner:"wide",tile:"landscape"},l=i.place==="auto"||!i.place?e.index.manifest.forumImagePlace??"auto":i.place,c=l==="left"||l==="right"||l==="alternate",d=i.shape==="auto"?c&&s!=="thumbnail"?"landscape":a[s]:i.shape;r.push(`mw-forumimg-${s}`,`mw-forumimg-shape-${d}`,`mw-forumimg-focus-${i.focus}`,`mw-forumimg-place-${l}`);let p=t.tokens.ornament,u=Cd(p);u&&r.push(`mw-ornament-${p.family}`,...Sd(rr(p)));for(let[k,I]of Object.entries(u??{})){let X=Ld(k,I);X&&n.push({check:"ornament",message:X})}let h=u?`:root {
  --orn-divider: ${pi(u.divider)};
  --orn-mark: ${pi(u.mark)};
  --orn-corner: ${pi(u.corner)};
}
`:`:root {
  --orn-divider: none;
  --orn-mark: none;
  --orn-corner: none;
}
`,f=t.tokens.themes,$={"theme-init":o.themeInit.trim(),"fonts-href":kd(t),"body-class":r.join(" "),"theme-toggle":f.light&&f.dark?"yes":"",phonebar:(t.parts.navigation.modifiers.phonebar??e.navigation.manifest.modifiers?.phonebar?.default)===!0?"yes":"","base-script":Ho(o.baseJs,t,{"default-theme":f.defaultTheme,"toggle-config":vm(t)}).trim(),"native-script":o.nativeJs.trim()};return{css:[xd(t),o.css.base,o.css.extra,o.css.native,o.css.frames,o.css.subforums,o.css.stock,h+o.css.ornament,...Vt.map(k=>e[k].css)].join(`
`),bodyClasses:r,raw:$,issues:n}}var ym={cols:12,gapX:8,gapY:6,place:{}};function De(t,e){return t.grid??(e?ym:void 0)}var ir=t=>typeof t=="string"?t:t.kind,Ae=(t,e,o,n)=>{let r=Math.round(Number(t));return Number.isFinite(r)?Math.max(e,Math.min(o,r)):n},Md=t=>sd.includes(t)?t:void 0;function Os(t,e){if(!t)return null;let o=Ae(t.c,1,e,0);if(!o)return null;let n={c:o,w:Ae(t.w,1,e-o+1,1),r:Ae(t.r,1,Ee,1),h:Ae(t.h,1,Ee,1)},r=Md(t.x),i=Md(t.y);return r&&(n.x=r),i&&(n.y=i),n}var sr=(t,e)=>t.c<e.c+e.w&&e.c<t.c+t.w&&t.r<e.r+e.h&&e.r<t.r+t.h;var Rs=t=>t.reduce((e,o)=>Math.max(e,o.r+o.h-1),0),Td=(t,e)=>t.r-e.r||t.c-e.c;function xm(t,e){return{cols:Ae(e?.cols??t.cols,1,ai,t.cols),minRows:Ae(e?.rows??t.rows??1,1,Ee,1),fill:!!t.fill,gapX:Ae(e?.gapX??t.gapX??12,0,bn,12),gapY:Ae(e?.gapY??t.gapY??8,0,bn,8),rowMin:Ae(e?.rowMin??t.rowMin??0,0,li,0)}}function to(t,e,o){let n=xm(t,o),r=[],i=[];e.forEach((a,l)=>{let c=o?.cells?.[l],d=Os(c!==void 0?c:t.place[ir(a)],n.cols);d&&!r.some(p=>sr(p.cell,d))?r.push({entry:a,index:l,cell:d}):i.push({entry:a,index:l})});for(let a of i){let l=Rs(r.map(c=>c.cell))+1;l>Ee||r.push({...a,cell:{c:1,w:n.cols,r:l,h:1}})}r.sort((a,l)=>Td(a.cell,l.cell));let s=(o?.held??[]).slice(0,Do);return{cols:n.cols,rows:Math.max(n.minRows,Rs(r.map(a=>a.cell))),fill:n.fill,gapX:n.gapX,gapY:n.gapY,rowMin:n.rowMin,items:r,held:s}}function Rd(t,e,o=!1){let n=`--mw-cols:${t.cols};--mw-rows:${t.rows};--mw-gx:${t.gapX}px;--mw-gy:${t.gapY}px;--mw-rmin:${t.rowMin}px`;return`<div class="mw-grid${t.fill?" mw-grid-fill":""}${o?" mw-grid-plain":""}"${e?` data-mw-grid="${e}"`:""} style="${n}">`}function Od(t){return{attrs:`data-mw-cell${t.x?` data-mw-x="${t.x}"`:""}${t.y?` data-mw-y="${t.y}"`:""}`,style:`--mw-c:${t.c};--mw-w:${t.w};--mw-r:${t.r};--mw-h:${t.h}`}}function yn(t,e,o){let n=to(t,e,o);return{list:n.items.map(r=>r.entry),cells:n.items.map(r=>r.cell),held:n.held.slice()}}function _d(t,e,o,n){for(let r=t.list.length-1;r>=0;r--){if(!sr(t.cells[r],e))continue;let[i]=t.list.splice(r,1);t.cells.splice(r,1),t.held.push({entry:i,...o&&!sr(o,e)?{spot:o,by:n}:{}})}}function zd(t,e,o){t.list.push(e),t.cells.push(o);let n=t.list.map((r,i)=>({e:r,c:t.cells[i]})).sort((r,i)=>Td(r.c,i.c));t.list=n.map(r=>r.e),t.cells=n.map(r=>r.c)}function xn(t,e,o,n){let r={list:t.list.slice(),cells:t.cells.slice(),held:t.held.slice()},i=Os(o,n);if(!i||!r.list[e])return t;let[s]=r.list.splice(e,1),[a]=r.cells.splice(e,1);return _d(r,i,a,ir(s)),zd(r,s,{...i,...a.x&&!o.x?{x:a.x}:{},...a.y&&!o.y?{y:a.y}:{}}),r}function jo(t,e,o,n){let r={list:t.list.slice(),cells:t.cells.slice(),held:t.held.slice()},i=Os(o,n);return!i||r.list.length>=Do?t:(_d(r,i,void 0,ir(e)),zd(r,e,i),r)}function kn(t,e,o,n){let r=t.held[e];if(!r)return t;let i={...t,held:t.held.filter((s,a)=>a!==e)};return jo(i,r.entry,o,n)}function ar(t,e){return{list:t.list.filter((o,n)=>n!==e),cells:t.cells.filter((o,n)=>n!==e),held:t.held.slice()}}function hi(t,e){return{...t,held:t.held.filter((o,n)=>n!==e)}}function lr(t,e,o,n,r){let i=t.cells[e];if(!i)return t;let s=t.cells.filter((p,u)=>u!==e),a=Ae(o,1,r-i.c+1,i.w),l=Ae(n,1,Ee-i.r+1,i.h),c=(p,u)=>!s.some(h=>sr(h,{...i,w:p,h:u}));for(;a>1&&!c(a,Math.min(l,i.h));)a--;for(;l>1&&!c(a,l);)l--;if(!c(a,l))return t;let d=t.cells.slice();return d[e]={c:i.c,w:a,r:i.r,h:l},{...t,cells:d}}function _s(t,e,o,n){let r=t.cells[e];if(!r)return t;let i=t.cells.slice(),s={c:r.c,w:r.w,r:r.r,h:r.h};return o&&(s.x=o),n&&(s.y=n),i[e]=s,{...t,cells:i}}function Pd(t,e,o){if(e===o)return t;let n=[],r=[],i=[];t.list.forEach((a,l)=>{let c=t.cells[l],d=Math.min(o,Math.max(1,Math.round((c.c-1)*o/e)+1)),p=Math.max(1,Math.min(o-d+1,Math.round(c.w*o/e))),u={...c,c:d,w:p};n.some(h=>sr(h,u))?i.push(a):(n.push(u),r.push(a))});let s={list:r,cells:n,held:t.held.slice()};for(let a of i)s=jo(s,a,{c:1,w:o,r:Rs(s.cells)+1,h:1},o);return s}function me(t,e,o,n){(t.slots??={})[e]=o.list.slice();let r=t.grid?.[e]??{},i={};for(let a of["cols","rows","gapX","gapY","rowMin"]){let l=n&&a in n?n[a]:r[a];l!==void 0&&(i[a]=l)}i.cells=o.cells.map(a=>({...a})),o.held.length&&(i.held=o.held.map(a=>({...a}))),(t.grid??={})[e]=i,delete t.layout?.[e],t.layout&&!Object.keys(t.layout).length&&delete t.layout;let s=t.pieces?.[e];if(s)for(let a of Object.keys(s))o.list.includes(a)||delete s[a];s&&!Object.keys(s).length&&delete t.pieces[e],t.pieces&&!Object.keys(t.pieces).length&&delete t.pieces}function Fd(t,e,o){let n=s=>JSON.stringify(s),r=t.map((s,a)=>({k:n(s),kind:ir(s),cell:e[a]??null,used:!1})),i=o.map(s=>{let a=r.find(l=>!l.used&&l.k===n(s));if(a)return a.used=!0,a.cell});return o.forEach((s,a)=>{if(i[a]!==void 0)return;let l=r[a];l&&!l.used&&l.kind===ir(s)?(l.used=!0,i[a]=l.cell):i[a]=null}),i}var Id=(t,e)=>e.length&&t.wrap?`${t.wrap[0]}${e.join(`
`)}${t.wrap[1]}`:e.join(`
`);function we(t,e){let o=[],n=0;return t.forEach((r,i)=>{let s=e?.row?.[i];for(i>0&&(s===void 0||s>n)&&(n+=1);o.length<=n;)o.push({items:[]});let a=e?.nudge?.[String(i)];o[n].items.push({entry:r,...a&&(a[0]||a[1])?{nudge:[mi(a[0]),mi(a[1])]}:{}})}),o.forEach((r,i)=>{let s=e?.align?.[String(i)];s&&Object.hasOwn(tr,s)&&(r.align=s)}),o.filter(r=>r.items.length)}var mi=t=>Math.max(-te,Math.min(te,Math.round(Number(t)||0)));function km(t){let e=[],o=[],n={},r={};t.filter(a=>a.items.length).forEach((a,l)=>{a.align&&(n[String(l)]=a.align);for(let c of a.items)c.nudge&&(c.nudge[0]||c.nudge[1])&&(r[String(e.length)]=[mi(c.nudge[0]),mi(c.nudge[1])]),e.push(c.entry),o.push(l)});let s={...o.every((a,l)=>a===l)?{}:{row:o},...Object.keys(n).length?{align:n}:{},...Object.keys(r).length?{nudge:r}:{}};return Object.keys(s).length?{list:e,layout:s}:{list:e}}function Wo(t,e,o,n){let r=t.map(a=>({...a,items:a.items.slice()})),i=r[e];if(!i||!i.items[o])return r;if(n==="left"||n==="right"){let a=n==="left"?o-1:o+1;return a<0||a>=i.items.length||([i.items[o],i.items[a]]=[i.items[a],i.items[o]]),r}let[s]=i.items.splice(o,1);if(i.items.length)r.splice(n==="up"?e:e+1,0,{items:[s]});else{let a=n==="up"?e-1:e+1;if(a<0||a>=r.length)return i.items.push(s),r;n==="up"?r[a].items.push(s):r[a].items.unshift(s),r.splice(e,1)}return r.filter(a=>a.items.length)}function Ps(t,e,o,n,r,i){if(e===n&&o===r)return t;let s=t.map(d=>({...d,items:d.items.slice()})),a=s[n]?.items[r],[l]=s[e]?.items.splice(o,1)??[];if(!l||!a)return t;let c=s.findIndex(d=>d.items.includes(a));if(i==="above"||i==="below")s.splice(i==="above"?c:c+1,0,{items:[l]});else{let d=s[c].items.indexOf(a);s[c].items.splice(i==="before"?d:d+1,0,l)}return s.filter(d=>d.items.length)}function He(t,e,o,n){let{list:r,layout:i}=km(o),s=t.grid?.[e];if(s){s.cells=Fd(t.slots?.[e]??n.slice(),s.cells??[],r),(t.slots??={})[e]=r,delete t.layout?.[e],t.layout&&!Object.keys(t.layout).length&&delete t.layout;return}r.length===n.length&&r.every((c,d)=>c===n[d])?delete t.slots?.[e]:(t.slots??={})[e]=r,t.slots&&!Object.keys(t.slots).length&&delete t.slots,i?(t.layout??={})[e]=i:delete t.layout?.[e],t.layout&&!Object.keys(t.layout).length&&delete t.layout;let l=t.pieces?.[e];if(l)for(let c of Object.keys(l))r.includes(c)||delete l[c];l&&!Object.keys(l).length&&delete t.pieces[e],t.pieces&&!Object.keys(t.pieces).length&&delete t.pieces}function cr(t,e,o,n,r,i,s){e!==r&&Fs(t,e,o,n,t,r,i,s)}function Fs(t,e,o,n,r,i,s,a){let l=we(t.slots?.[e]??o,t.layout?.[e]),c=eo(l,n);if(!c)return;let d=we(r.slots?.[i]??s,r.layout?.[i]),p=a?eo(d,a.index):null;if(a&&!p)return;let[u]=l[c[0]].items.splice(c[1],1),h={entry:u.entry};p?a.where==="above"||a.where==="below"?d.splice(a.where==="above"?p[0]:p[0]+1,0,{items:[h]}):d[p[0]].items.splice(a.where==="before"?p[1]:p[1]+1,0,h):d.push({items:[h]}),He(t,e,l.filter(f=>f.items.length),o),He(r,i,d,s)}function eo(t,e){let o=0;for(let n=0;n<t.length;n++)for(let r=0;r<t[n].items.length;r++)if(o++===e)return[n,r];return null}function zs(t,e){return t.replace(/<([a-zA-Z][\w-]*)/,o=>`${o} ${e}`)}function Bd(t,e,o,n){if(n&&!e.some(s=>s.items.length))return`<mw-drop data-mw-slot="${n}"></mw-drop>`;let r=0,i=e.map(s=>{let a=s.items.map(l=>{let c=o(l.entry);return l.nudge&&(c=zs(c,`data-mw-nudge style="--mw-nx:${l.nudge[0]}px;--mw-ny:${l.nudge[1]}px"`)),n&&(c=zs(c,`data-mw-piece="${n}.${r}" data-mw-kind="${typeof l.entry=="string"?l.entry:l.entry.kind}"`)),r++,c});return a.length>1||s.align?`<div class="mw-row mw-row-${s.align??"start"}">${a.join(`
`)}</div>`:a[0]});return Id(t,n&&i.length?[`<!--mw-slot ${n}-->`,...i,"<!--/mw-slot-->"]:i)}function Nd(t,e,o,n,r){let i=to(De(t,o),e,o);if(!i.items.length&&!r)return"";let s=i.items.map(a=>{let{attrs:l,style:c}=Od(a.cell),d=Cm(n(a.entry),l,c);return r&&(d=zs(d,`data-mw-piece="${r}.${a.index}" data-mw-kind="${typeof a.entry=="string"?a.entry:a.entry.kind}"`)),d});return Id(t,[`${Rd(i,r,!t.grid)}
${s.join(`
`)}
</div>`])}function Cm(t,e,o){let n=/<([a-zA-Z][\w-]*)((?:\s+[^>]*?)?)(\/?)>/.exec(t);if(!n)return t;let r=/\sstyle="([^"]*)"/.exec(n[2]),i=r?n[2].replace(r[0],""):n[2],s=r?`${o};${r[1]}`:o;return t.slice(0,n.index)+`<${n[1]} ${e} style="${s}"${i}${n[3]}>`+t.slice(n.index+n[0].length)}var Dd=/\{\{label:(\w+)\|([^}]*)\}\}/g,Sm=/\{\{#if field:(\w+)\}\}((?:(?!\{\{#if|\{\{\/if\}\})[\s\S])*?)\{\{\/if\}\}/g;function Lm(t){return[...t.matchAll(Dd)].map(e=>({role:e[1],label:e[2]}))}function Hd(t,e,o){let n=new Set(e.map(r=>r.role));for(let r of[...o.hide??[],...Object.keys(o.labels??{})])if(!n.has(r))throw new Error(`${t} has no fact "${r}"`);for(let r of Object.values(o.labels??{}))if(!gn(r))throw new Error(`${t}: bad words for a fact`);if(e.length&&e.every(r=>o.hide?.includes(r.role)))throw new Error(`${t} hides every fact. Take the piece out instead.`)}function Em(t,e){let o=new Set(e?.hide??[]);return t.replace(Sm,(n,r)=>o.has(r)&&n.includes(`{{label:${r}|`)?"":n).replace(Dd,(n,r,i)=>e?.labels?.[r]!==void 0?bo(e.labels[r]):i)}function $m(t,e){let o=new Set(e?.hide??[]);return t.replace(/<mw-f k="(\w+)">([\s\S]*?)<\/mw-f>/g,(n,r,i)=>o.has(r)?"":i).replace(/<mw-l k="(\w+)">([\s\S]*?)<\/mw-l>/g,(n,r,i)=>e?.labels?.[r]!==void 0?bo(e.labels[r]):i)}function Vd(t,e,o){for(let[n,r]of Object.entries(e.pieces??{}))for(let i of Object.keys(r))if(!o[n]?.includes(i))throw new Error(`${t.id} slot "${n}" has no "${i}" piece to set`);return(n,r)=>e.pieces?.[n]?.[r]}var oo=t=>typeof t=="string"?t:t.kind,Am=t=>go.includes(t),Mm={fact:"fact",link:"link"},jd=t=>typeof t=="string"||t.kind==="text"?void 0:t.style;function Is(t,e){let o=oo(e);return jd(e)?Mm[o]:t.blocks[o]}var Tm=t=>jd(t)?`${oo(t)}-styled`:oo(t);function Rm(t){if(typeof t=="string")throw new Error(`"${t}" needs its settings`);if(t.kind==="text"){if(!si(t.text))throw new Error("Bad words for a text piece");return}if(!gn(t.label))throw new Error(`Bad label for a ${t.kind}`);if(t.kind==="fact"&&!(Number.isInteger(t.field)&&t.field>=1&&t.field<=fn))throw new Error(`Bad field number ${String(t.field)}`);if(t.kind==="link"&&!ri(t.href))throw new Error("Bad link address");let e=t.kind==="fact"?Jn:Qn;if(t.style!==void 0&&!Object.hasOwn(e,t.style))throw new Error(`Bad style for a ${t.kind}`)}function Wd(t,e,o){return typeof e=="string"?t:t.replace(/\{\{custom:(\w+)\}\}|<mw-cv k="(\w+)"><\/mw-cv>/g,(n,r,i)=>{let s=r??i;if(e.kind==="text"){if(s==="text")return bo(e.text).replace(/\r?\n/g,"<br>");throw new Error(`{{custom:${s}}} does not fit a text piece`)}if(s==="label")return bo(e.label);if(s==="style")return e.style?` mwb-s-${e.style}`:"";if(s==="href"&&e.kind==="link")return bo(e.href);if(s==="value"&&e.kind==="fact")return`<span class="mw-fv" data-mw-empty>${o(e.field)}</span>`;throw new Error(`{{custom:${s}}} does not fit a ${e.kind}`)})}var Om=/\{\{slot:([\w-]+)\}\}/g;function fi(t,e){Bs(t,e);let o=t.slots??{},n=e.slots??{};for(let i of[...Object.keys(n),...Object.keys(e.layout??{})])if(!(i in o))throw new Error(`${t.id} has no slot "${i}"`);let r={};for(let[i,s]of Object.entries(o)){let a=n[i]??s.default;if(a.length>Do)throw new Error(`${t.id} slot "${i}" holds more than ${Do} pieces`);let l=new Set;for(let c of a){let d=oo(c);if(!(d in pe))throw new Error(`Unknown piece "${d}"`);if(!s.blocks[d])throw new Error(`${t.id} slot "${i}" cannot hold "${d}"`);if(Am(d)){Rm(c);continue}if(typeof c!="string")throw new Error(`"${d}" takes no settings`);if(l.has(d))throw new Error(`${t.id} slot "${i}" holds "${d}" twice`);l.add(d)}r[i]=a}return r}function Bs(t,e){for(let[o,n]of Object.entries(t.retired??{})){let r=e.modifiers;if(!(!r||!(o in r))){if(r[o]===!1)for(let[i,s]of Object.entries(t.slots??{})){let a=e.slots?.[i]??s.default,l=a.indexOf(n);if(l<0)continue;let c=we(a,e.layout?.[i]),d=eo(c,l);e.grid?.[i]?((e.slots??={})[i]=a.filter((p,u)=>u!==l),e.grid[i].cells=e.grid[i].cells?.filter((p,u)=>u!==l)):He(e,i,c.map((p,u)=>u===d[0]?{...p,items:p.items.filter((h,f)=>f!==d[1])}:p),s.default)}delete r[o]}}for(let[o,n]of Object.entries(t.slots??{})){let r=Object.keys(n.from??{});if(r.some(i=>e.slots?.[i]||e.layout?.[i]||e.grid?.[i]||e.pieces?.[i])){if(r.some(i=>e.slots?.[i])){let i=[];for(let a of r)for(let l of e.slots?.[a]??n.from[a])(typeof l!="string"||!i.includes(l))&&i.push(l);let s=new Set(r.flatMap(a=>n.from[a]));n.default.forEach((a,l)=>{!s.has(a)&&!i.includes(a)&&i.splice(Math.min(l,i.length),0,a)}),(e.slots??={})[o]=i.slice(0,Do)}for(let i of r)e.pieces?.[i]&&(e.pieces[o]={...e.pieces[i],...e.pieces[o]??{}}),delete e.slots?.[i],delete e.layout?.[i],delete e.grid?.[i],delete e.pieces?.[i];for(let i of["slots","layout","grid","pieces"])e[i]&&!Object.keys(e[i]).length&&delete e[i]}}}function _m(t,e,o){let n=t.slots?.[e];if(!n)throw new Error(`${t.id} uses {{slot:${e}}} but part.json has no such slot`);if(n.template!==o)throw new Error(`${t.id} slot "${e}" sits in ${o}, not ${n.template}`);return n}function qd(t,e,o,n,r,i=!1){let s=fi(o,n),a=Vd(o,n,s),l=t,c=new Set;for(;/\{\{slot:/.test(l);)if(l=l.replace(Om,(p,u)=>{if(c.has(u)&&e!=="wrapper")throw new Error(`${o.id} slot "${u}" shows twice`);return c.add(u),d(u)}),c.size>Object.keys(o.slots??{}).length+1)throw new Error(`${o.id}: slots inside slots go too deep`);return l;function d(p){let u=_m(o,p,e);return(De(u,n.grid?.[p])?(h,f)=>Nd(u,s[p],n.grid?.[p],h,f):(h,f)=>Bd(u,we(s[p],n.layout?.[p]),h,f))(h=>{let f=r(Is(u,h));if(typeof h!="string")return Wd(f,h,w=>`<!-- |field_${w}| -->`);let $=a(p,h);return $&&Hd(`${o.id} slot "${p}" ${h}`,Lm(f),$),Em(f,$)},i?`${o.section}.${p}`:void 0)}}function Ud(t,e,o,n=!1){if(!t.includes("<mw-slotset"))return t;let r=fi(e,o),i=Vd(e,o,r);return t.replace(/<mw-slotset n="([\w-]+)">([\s\S]*?)<\/mw-slotset>/g,(s,a,l)=>{let c=new Map;for(let f of l.matchAll(/<mw-b k="([\w-]+)">([\s\S]*?)<\/mw-b>/g))c.set(f[1],f[2]);let d=/<mw-fieldvals>([\s\S]*?)<\/mw-fieldvals>/.exec(l)?.[1],p=d?JSON.parse(d):{},u=r[a];if(!u)throw new Error(`${e.id} has no slot "${a}"`);let h=e.slots[a];return(De(h,o.grid?.[a])?(f,$)=>Nd(h,u,o.grid?.[a],f,$):(f,$)=>Bd(h,we(u,o.layout?.[a]),f,$))(f=>{let $=c.get(Tm(f))??"";if(typeof f!="string")return Wd($,f,k=>p[k]??"");let w=i(a,f);return w&&Hd(`${e.id} slot "${a}" ${f}`,[...$.matchAll(/<mw-f k="(\w+)">/g)].map(k=>({role:k[1],label:""})),w),$m($,w)},n?`${e.section}.${a}`:void 0)})}function Gd(t,e,o,n){if(!t.slots)return e;let r=fi(t,o),i=new Set;for(let[a,l]of Object.entries(r))for(let c of l)i.add(Is(t.slots[a],c));let s=[...i].sort().map(n).filter(a=>a.trim());return s.length?[e,...s].join(`
`):e}function Yd(t,e,o){let n={...t.fields};if(!t.slots)return n;let r=fi(t,e);for(let[i,s]of Object.entries(r))for(let a of s){let l=typeof a=="string"?e.pieces?.[i]?.[a]:void 0;for(let[c,d]of Object.entries(o(Is(t.slots[i],a))??{}))l?.hide?.includes(c)||(n[c]=l?.labels?.[c]?{...d,label:l.labels[c]}:d);typeof a!="string"&&a.kind==="fact"&&(n[`field_${a.field}`]={label:`${a.label} (field ${a.field})`,kind:"text"})}return n}function Xd(t){return Object.values(t.covers??{}).some(e=>e?.fill==="field")}var Kd=t=>t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;");function Zd(t){let e=No[t];return e.size==="large"?`<div class='button-large${t==="closed"?" closed":""}'>${e.label}</div>`:`<span class='button-small'>${e.label}</span>`}function zm(t,e){let o=No[t],n=Kd(e?.words?.trim()||o.label),r=e?.emoji?.trim(),i=e&&r&&ni(r)?e.show:"words";if(i==="words"&&n===o.label)return Zd(t);let s=o.size==="large"?"div":"span",a=[o.size==="large"?"button-large":"button-small",t==="closed"?"closed":"","mw-btn",i==="emoji"?"mw-btn-emoji":""].filter(Boolean).join(" "),l=i==="words"?"":`<span class='mw-btn-icon' aria-hidden='true'>${Kd(r)}</span>`,c=i==="emoji"?`<span class='mw-btn-sr'>${n}</span>`:i==="both"?` <span class='mw-btn-words'>${n}</span>`:n;return`<${s} class='${a}' data-mw-btn='${t}'>${l}${c}</${s}>`}function Jd(t,e){if(!e)return t;for(let o of oi){let n=zm(o,e[o]),r=Zd(o);n!==r&&(t=Pm(t,r,n))}return t}function Pm(t,e,o){return t.split(e).join(o).split(e.replace(/'/g,'"')).join(o)}var Fm=new Set(["area","base","br","col","embed","hr","img","input","link","meta","param","source","track","wbr"]);function wo(t,e,o){let n=t.indexOf(o,e);return n<0?t.length:n+o.length}function dr(t,e){let o=e+1;for(;o<t.length;){let n=t[o];if(t.startsWith("<!--",o))o=wo(t,o+4,"-->");else if(t.startsWith("{{",o))o=wo(t,o+2,"}}");else if(n==='"'||n==="'"){let r=o+1;for(;r<t.length&&t[r]!==n;)r=t.startsWith("<!--",r)?wo(t,r+4,"-->"):r+1;o=r+1}else{if(n===">")return o;o++}}return t.length-1}var Im=/ ?data-mw-el="([^"]*)"(?=\s*\/?>)/g;function tu(t,e){return e==="all"?t:t.replace(Im,(o,n)=>e.has(n)?o:"")}function Qd(t,e){let o=/^<([a-zA-Z][\w:-]*)/.exec(t.slice(e,e+80))[1].toLowerCase(),n=dr(t,e);if(Fm.has(o)||t[n-1]==="/")return n+1;let r=1,i=n+1;for(;i<t.length;)if(t.startsWith("<!--",i))i=wo(t,i+4,"-->");else if(t.startsWith("{{",i))i=wo(t,i+2,"}}");else if(t[i]==="<"){let s=/^<(\/?)([a-zA-Z][\w:-]*)/.exec(t.slice(i,i+80));if(!s||s[2].toLowerCase()!==o){i=s&&!s[1]?dr(t,i)+1:i+1;continue}if(s[1]){r-=1;let a=wo(t,i,">");if(r===0)return a;i=a}else{let a=dr(t,i);t[a-1]!=="/"&&(r+=1),i=a+1}}else i++;return t.length}function eu(t,e){let o=t;for(let[n,r]of Object.entries(e)){if(!r.length)continue;let i=`data-mw-el="${n}"`,s=0;for(;;){let a=o.indexOf(i,s);if(a<0)break;let l=o.lastIndexOf("<",a);for(;l>0&&!/^<[a-zA-Z]/.test(o.slice(l,l+2));)l=o.lastIndexOf("<",l-1);let c=dr(o,l),d=Qd(o,l),p=[],u=c+1,h=o.lastIndexOf("</",d-1);for(;u<h;)if(o.startsWith("<!--",u))u=wo(o,u+4,"-->");else if(o.startsWith("{{",u))u=wo(o,u+2,"}}");else if(/^<[a-zA-Z]/.test(o.slice(u,u+2))){let k=Qd(o,u),I=o.slice(u,dr(o,u)+1),X=new RegExp(`data-mw-el="${n.replace(/[.*+?^${}()|[\]\\/]/g,"\\$&")}\\.(\\d+)"`).exec(I);X&&p.push({start:u,end:k,n:Number(X[1])}),u=k}else u++;let f=k=>{let I=r.indexOf(k);return I<0?r.length+k:I},$=[...p].sort((k,I)=>f(k.n)-f(I.n)),w=o.slice(0,p[0]?.start??d);p.length>1&&(p.forEach((k,I)=>{w+=o.slice($[I].start,$[I].end),w+=o.slice(k.end,p[I+1]?.start??k.end)}),w+=o.slice(p[p.length-1].end),o=w),s=a+i.length}}return o}function ou(t,e,o,n={}){let r={};for(let h of Vt){let f=t.parts[h].part,$=e.parts[f];if(!$)throw new Error(`Preview data for ${f} is not loaded`);if($.manifest.section!==h)throw new Error(`${f} is a ${$.manifest.section} part, not ${h}`);r[h]=$}let i=Object.fromEntries(Vt.map(h=>{let f=r[h];return[h,{manifest:f.manifest,css:Gd(f.manifest,f.css,t.parts[h],$=>f.blocks[$]?.css??"")}]})),s=Ad(t,i,{...e.base,wrapper:""}),a=h=>r[h].pages[o],l={...e.page.cores,"core-CSS":`<style>
${s.css}
</style>`},c=h=>{let f=Vt.find(I=>r[I].manifest.slot===h),$=f?a(f):void 0,w=$?.wrapper;if(!f||!w)return"";let k=r[f];return Ho(qd(w,"wrapper",k.manifest,t.parts[f],I=>$.blocks?.[I]??k.blocks[I]?.html??"",n.markPieces),t,l)},d=Vt.map(h=>{let f=a(h)?.crumbs;return f?Ho(f,t,l):""}).join(""),p=e.page.board.replace(/<mw-region s="(\w+)" i="(\d+)"><\/mw-region>/g,(h,f,$)=>{let w=a(f),k=w?.regions[Number($)];if(k===void 0)throw new Error(`${r[f].manifest.id} has no region ${$} on the ${o} page`);let I=f;return Ho(Ud(k,r[I].manifest,t.parts[I],n.markPieces),t,w.values)}),u=Ho(e.page.shell,t,{...s.raw,...l,"core-BOARD":p,...$d(c("header")),...Ed(t,r.navigation.manifest,c("navigation")),crumbs:d,"license-comment":""});return u=tu(eu(u,vd(t)),n.inspect?"all":wd(t)),u=Jd(u,t.tokens.buttons),n.theme&&(u=u.replace("<html",`<html data-theme="${n.theme}"`)),{html:u,issues:s.issues}}var nu="A-Za-z0-9_-",Ns=/(\sclass\s*=\s*)(["'])([^"']*)\2/gi,gi=/(<style\b[^>]*>)([\s\S]*?)(<\/style>)/gi;function ru(t,e){return t.replace(/\/\*[\s\S]*?\*\/|url\([^)]*\)|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\.(-?[A-Za-z_][A-Za-z0-9_-]*)/g,(o,n)=>n?`.${e(n)}`:o)}function iu(t,e=Math.random){let o=new Set;for(let u of t.matchAll(Ns))for(let h of u[3].split(/\s+/))h&&o.add(h);let n=new Set,r=[];for(let u of t.matchAll(gi)){ru(u[2],h=>(n.add(h),h));for(let h of u[2].matchAll(/\[class\s*[*^$|~]?=\s*["']?([^"'\]]+)["']?\s*\]/g))r.push(h[1])}let i=t.replace(gi,"").replace(Ns," "),s=u=>new RegExp(`(^|[^${nu}])${u.replace(/[-]/g,"\\-")}($|[^${nu}])`).test(i),a={},l=new Map,c=new Set([...o,...n]);for(let u of o){if(!n.has(u)||/^\d/.test(u)||r.some(f=>u.includes(f))||s(u))continue;let h;do h="x"+Math.floor(e()*36**5).toString(36).padStart(5,"0");while(c.has(h));c.add(h),l.set(u,h),a[h]=u}let d=u=>l.get(u)??u;return{html:t.replace(Ns,(u,h,f,$)=>`${h}${f}${$.split(/(\s+)/).map(d).join("")}${f}`).replace(gi,(u,h,f,$)=>h+ru(f,d)+$),map:a}}function su(t){return t.replace(gi,(e,o,n,r)=>{let i=n.replace(/\/\*[\s\S]*?\*\/|url\([^)]*\)|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'/g,s=>s.startsWith("/*")?"":s);return o+i.replace(/\n\s*\n+/g,`
`).trim()+r})}function bi(t){return t.split(/[:(]/)[0].trim()}var Ds=t=>t.toLowerCase().replace(/[’']s\b/g,"").split(/[^a-z0-9]+/).filter(e=>e&&!["the","a","an","of","link","full","web","address","text","long"].includes(e));function Bm(t,e,o){let n=Ds(o);if(!n.length)return 0;let r=[Ds(bi(e)),Ds(t.replace(/([a-z])([A-Z])/g,"$1 $2"))],i=0;for(let s of r){if(!s.length)continue;if(s.join(" ")===n.join(" "))return 1;let a=s.filter(l=>n.includes(l)).length;i=Math.max(i,a/Math.max(s.length,n.length))}return i}function au(t,e,o={}){let n={},r=new Set;for(let[s,a]of Object.entries(o))s in t&&(n[s]=a,r.add(a));let i=[];for(let[s,a]of Object.entries(t))if(!(s in n||s.startsWith("field_")))for(let l of e){let c=Bm(s,a.label,l.name);c>=.5&&i.push({role:s,id:l.id,s:c})}i.sort((s,a)=>a.s-s.s);for(let s of i)s.role in n||r.has(s.id)||(n[s.role]=s.id,r.add(s.id));return n}function lu(){try{return(JSON.parse(localStorage.getItem("musewith-brief")??"{}").board?.fields??[]).flatMap(e=>Number.isInteger(e.id)&&e.id>0&&e.id<1e3?[{id:e.id,name:typeof e.name=="string"?e.name.slice(0,60):""}]:[])}catch{return[]}}var Nm={text:"A short answer, one line",long:"Long text, several paragraphs",url:"A full web address, starting with https://"};function cu(t,e){return Object.entries(t).map(([o,n])=>{let r=o.match(/^field_(\d+)$/),i=r?n.label.replace(/\s*\(field \d+\)$/,""):n.label.split(/[:(]/)[0].trim(),s=n.label.indexOf(":"),a=r||s<0?"":n.label.slice(s+1).trim();return{role:o,name:i,about:a?a.charAt(0).toUpperCase()+a.slice(1):"",answer:Nm[n.kind],field:r?Number(r[1]):e[o]??null}})}var ur=t=>t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");function du(t,e){let o=e.filter(i=>i.field!==null),n=e.filter(i=>i.field===null),r=i=>`<li><h3>${ur(i.name)}${i.field!==null?` <span class="num">field ${i.field}</span>`:""}</h3>${i.about?`<p>${ur(i.about)}</p>`:""}<p class="kind">${ur(i.answer)}</p></li>`;return`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${ur(t)}: field sheet</title>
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
<h1>${ur(t)}: field sheet</h1>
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
${e.length?"":"<p>This skin uses no custom profile fields.</p>"}
</body>
</html>
`}var ye=4.5,uu=12,Hs=[["text","background"],["text","surface"],["text","card"],["textMuted","background"],["textMuted","surface"],["link","background"],["link","surface"],["onAccent","accent"],["text","panel"]];function hr(t,e){let o=t.tokens.themes[e];if(!o)return null;let n=t.tokens.panelOpacity[e];return{...o,panel:ao(o.background,o.panel??o.surface,n.panel),card:ao(o.background,o.card??o.surfaceAlt,n.card)}}function pu(t){let e=[];for(let o of["light","dark"]){let n=hr(t,o);if(!n)continue;for(let[i,s]of Hs){let a=Ut(n[i],n[s]);a<ye&&e.push({check:"contrast",severity:"advice",message:`${o} theme: ${i} on ${s} is ${a.toFixed(2)}:1, needs ${ye}:1`})}let r=t.tokens.backdrop?.kind==="gradient"?t.tokens.backdrop.gradient?.[o]:void 0;if(r){let i=$e(r);i.forEach((s,a)=>{let l=a===0?"start":a===i.length-1?"end":`color ${a+1}`,c=Ut(n.text,s.color);c<ye&&e.push({check:"contrast",severity:"advice",message:`${o} theme: text on the gradient's ${l} ${l.startsWith("color")?"":"color "}is ${c.toFixed(2)}:1, needs ${ye}:1`.replace("  "," ")})})}for(let[i,s]of Object.entries(t.tokens.groupColors)){let a=typeof s=="string"?s:s[o];for(let l of["background","surface"]){let c=Ut(a,n[l]);c<ye&&e.push({check:"contrast",severity:"advice",message:`${o} theme: group ${i} color on ${l} is ${c.toFixed(2)}:1, needs ${ye}:1`})}}for(let i of t.tokens.prefixes){let s=Ut(i.color,n.surface);s<ye&&e.push({check:"contrast",severity:"advice",message:`${o} theme: prefix "${i.label}" on surface is ${s.toFixed(2)}:1, needs ${ye}:1`})}}return e.push(...Dm(t)),e}function pr(t,e,o){if(!e)return null;if(typeof e!="string")return e[o];let n=hr(t,o);return!n||e==="transparent"?null:e==="borderStrong"?n.borderStrong??ao(n.border,n.text,.5):n[e]??null}function Vs(t,e,o,n){let r=t.tokens.elements?.[e];if(!r||r.hide||!t.tokens.themes[o]||!r.color&&!r.background&&!r.gradient)return null;let i=r.color?pr(t,r.color,o):n?.color||hr(t,o).text,s=r.gradient?$e(r.gradient).map(l=>l.color):r.background?[pr(t,r.background,o)]:[],a=s.length&&s.every(Boolean)?s:n?.behind?[n.behind]:[];return!i||!a.length?null:{ratio:Math.min(...a.map(l=>Ut(i,l))),fg:i,bgs:a}}function Dm(t){let e=[];for(let o of["light","dark"])for(let n of Object.keys(t.tokens.elements??{})){let r=Vs(t,n,o);r&&r.ratio<ye&&e.push({check:"contrast",severity:"advice",message:`${o} theme: element ${n} text on its fill is ${r.ratio.toFixed(2)}:1, needs ${ye}:1`})}return e}function Hm(t){let e=t.tokens.typography;return e.baseSizePx/e.scaleRatio}function hu(t){let e=Hm(t);return e+1e-9<uu?[{check:"font-floor",message:`Smallest text is ${e.toFixed(2)}px, the floor is ${uu}px`}]:[]}var fu=/^#[0-9a-f]{6}$/,Vm=t=>fu.test(t);function wi(t){let e=t.trim().toLowerCase();return e.startsWith("#")||(e=`#${e}`),/^#[0-9a-f]{3}$/.test(e)&&(e=`#${e[1]}${e[1]}${e[2]}${e[2]}${e[3]}${e[3]}`),fu.test(e)?e:null}function mu(t){let e=parseInt(t.slice(1),16),o=(e>>16&255)/255,n=(e>>8&255)/255,r=(e&255)/255,i=Math.max(o,n,r),s=i-Math.min(o,n,r),a=0;return s&&(i===o?a=(n-r)/s%6:i===n?a=(r-o)/s+2:a=(o-n)/s+4,a*=60,a<0&&(a+=360)),{h:a,s:i?s/i:0,v:i}}function vi(t,e,o){let n=r=>{let i=(r+t/60)%6;return Math.round((o-o*e*Math.max(0,Math.min(i,4-i,1)))*255)};return`#${[n(5),n(3),n(1)].map(r=>r.toString(16).padStart(2,"0")).join("")}`}function jm(t,e=7){let o=tn(t);return Array.from({length:e},(n,r)=>Sr({...o,l:92-77*r/(e-1)}))}function Wm(){try{let t=localStorage.getItem("musewith-brief"),e=t?JSON.parse(t).palette:[];return Array.isArray(e)?e.filter(o=>typeof o=="string"&&Vm(o)).slice(0,12):[]}catch{return[]}}var Xt=(t,e={},o)=>{let n=document.createElement(t);for(let[r,i]of Object.entries(e))n.setAttribute(r,i);return o!==void 0&&(n.textContent=o),n},yi=null;function qo(t){let e=wi(t.value)??"#000000",o=mu(e),n=Xt("div",{class:"cp"}),r=Xt("button",{type:"button",class:"cp-button","aria-expanded":"false","aria-label":`${t.label}: ${e}. Change color`}),i=Xt("span",{class:"cp-chip","aria-hidden":"true"}),s=Xt("span",{class:"cp-code"});r.append(i,s);let a=Xt("div",{class:"cp-panel",role:"group","aria-label":`${t.label} color`});a.hidden=!0,n.append(r,a);let l=Xt("div",{class:"cp-square",role:"slider",tabindex:"0","aria-label":"Shade: left to right is color strength, top to bottom is brightness"}),c=Xt("span",{class:"cp-dot","aria-hidden":"true"});l.append(c);let d=Xt("input",{type:"range",min:"0",max:"359",step:"1",class:"cp-hue","aria-label":"Hue"}),p=Xt("input",{type:"text",class:"cp-hex",maxlength:"7",spellcheck:"false",autocomplete:"off","aria-label":"Hex code"}),u=Xt("div",{class:"cp-tools"});u.append(p);let h=window.EyeDropper;if(h){let K=Xt("button",{type:"button",class:"cp-small"},"Pick from screen");K.addEventListener("click",()=>{new h().open().then(at=>{let Q=wi(at.sRGBHex);Q&&G(Q)}).catch(()=>{})}),u.append(K)}let f=Xt("div",{class:"cp-swatches",role:"list","aria-label":"Lighter and darker"}),$=Xt("div",{class:"cp-reuse"}),w=Xt("p",{class:"cp-contrast","aria-live":"polite"}),k=Xt("button",{type:"button",class:"cp-small cp-done"},"Done");a.append(l,d,u,Xt("p",{class:"cp-head"},"Lighter and darker"),f,$,w,k);let I=(K,at)=>{let Q=Xt("button",{type:"button",class:"cp-swatch",role:"listitem",title:`${at} ${K}`,"aria-label":`${at} ${K}`});return Q.style.background=K,K===e&&Q.setAttribute("aria-current","true"),Q.addEventListener("click",()=>G(K)),Q};function X(K=!1){i.style.background=e,s.textContent=e,r.setAttribute("aria-label",`${t.label}: ${e}. Change color`),l.style.background=`linear-gradient(to top, #000, transparent), linear-gradient(to right, #fff, ${vi(o.h,1,1)})`,c.style.left=`${o.s*100}%`,c.style.top=`${(1-o.v)*100}%`,c.style.background=e,l.setAttribute("aria-valuetext",`${Math.round(o.s*100)}% strength, ${Math.round(o.v*100)}% brightness`),K||(d.value=String(Math.round(o.h))),document.activeElement!==p&&(p.value=e),f.replaceChildren(...jm(e).map((Q,ne)=>I(Q,ne<3?"Lighter":ne>3?"Darker":"Middle")));let at=t.against?.();if(at){let Q=Ut(e,at.hex);w.textContent=`Against ${at.label}: ${Q.toFixed(1)} to 1. ${Q>=4.5?"Easy to read.":Q>=3?"Fine for big text only.":"Hard to read."}`,w.className=`cp-contrast ${Q>=4.5?"cp-ok":"cp-low"}`}else w.textContent=""}function G(K,at){e=K,o=at??mu(K),X(!!at),t.onInput(e)}function et(){$.replaceChildren();let K=[["Your skin's colors",t.palette?.()??[]],["Your mood colors",Wm().map(at=>({label:"Mood color",hex:at}))]];for(let[at,Q]of K){let ne=new Set,Ht=Q.flatMap(jt=>{let Kt=wi(jt.hex);return!Kt||ne.has(Kt)?[]:(ne.add(Kt),[{label:jt.label,hex:Kt}])});if(!Ht.length)continue;let ie=Xt("div",{class:"cp-swatches",role:"list","aria-label":at});ie.append(...Ht.map(jt=>I(jt.hex,jt.label))),$.append(Xt("p",{class:"cp-head"},at),ie)}}let mt=K=>{let at=l.getBoundingClientRect(),Q=Math.min(1,Math.max(0,(K.clientX-at.left)/at.width)),ne=1-Math.min(1,Math.max(0,(K.clientY-at.top)/at.height)),Ht={h:o.h,s:Q,v:ne};G(vi(Ht.h,Q,ne),Ht)};l.addEventListener("pointerdown",K=>{l.setPointerCapture(K.pointerId),mt(K)}),l.addEventListener("pointermove",K=>{l.hasPointerCapture(K.pointerId)&&mt(K)}),l.addEventListener("keydown",K=>{let at=K.shiftKey?.1:.02,Q={...o};if(K.key==="ArrowLeft")Q.s=Math.max(0,Q.s-at);else if(K.key==="ArrowRight")Q.s=Math.min(1,Q.s+at);else if(K.key==="ArrowUp")Q.v=Math.min(1,Q.v+at);else if(K.key==="ArrowDown")Q.v=Math.max(0,Q.v-at);else return;K.preventDefault(),G(vi(Q.h,Q.s,Q.v),Q)}),d.addEventListener("input",()=>{let K={...o,h:Number(d.value)};G(vi(K.h,K.s,K.v),K)}),p.addEventListener("input",()=>{let K=wi(p.value);p.setAttribute("aria-invalid",K?"false":"true"),K&&K!==e&&G(K)}),p.addEventListener("blur",()=>{p.value=e,p.setAttribute("aria-invalid","false")});let Lt=()=>{a.hidden=!0,r.setAttribute("aria-expanded","false"),yi===Lt&&(yi=null)};return r.addEventListener("click",()=>{if(!a.hidden)return Lt();yi?.(),yi=Lt,et(),X(),a.hidden=!1,r.setAttribute("aria-expanded","true"),t.onOpen?.()}),k.addEventListener("click",()=>{Lt(),r.focus()}),a.addEventListener("keydown",K=>{K.key==="Escape"&&(Lt(),r.focus())}),X(),n}var Uo=(t,e,o)=>Math.max(e,Math.min(o,t));function Go(t,e,o){let n=tn(t);return Sr({l:e(n.l),a:n.a*o,b:n.b*o})}function gu(t,e){let o=e==="dark",n=o?.8:.6,r=tn(t.background).l,i=o?Uo(100-r,6,16):Uo(100-r,92,97),s=d=>Math.abs(tn(d).l-r),a={...t};a.background=Go(t.background,()=>i,n);for(let d of["surface","panel"]){let p=t[d];p&&(a[d]=Go(p,()=>o?Uo(i+s(p)*1.2,i,26):Uo(i+s(p)*1.2,i,100),n))}for(let d of["surfaceAlt","card"]){let p=t[d];p&&(a[d]=Go(p,()=>o?Uo(i+s(p)*1.2,i+3,30):Uo(i-s(p)*.4,82,i-3),n))}let l=(d,p)=>u=>Uo(100-u,d,p);a.border=Go(t.border,o?l(22,40):l(72,88),n),t.borderStrong&&(a.borderStrong=Go(t.borderStrong,o?l(32,58):l(55,78),n)),a.text=Go(t.text,o?l(82,94):l(8,22),n),a.textMuted=Go(t.textMuted,o?l(62,76):l(34,48),n);let c=[a.background,a.surface,a.surfaceAlt,a.panel,a.card].filter(d=>!!d);return a.text=en(a.text,c,7),a.textMuted=en(a.textMuted,c,4.5),a.link=en(t.link,c,4.5),a.accent=en(t.accent,[a.background,a.surface],3),a.onAccent=en(t.onAccent,[a.accent],4.5),a}var qm={300:"Light",400:"Regular",500:"Medium",600:"Semibold",700:"Bold",800:"Extra bold",900:"Black"},ki={header:"Header",navigation:"Navigation",index:"Forum index",postRow:"Posts",profile:"Profile",topicList:"Topic list",memberList:"Member list",boardStats:"Board stats"},Yo={skin:"Whole skin",header:"Wrapper: header and menu",index:"Forum rows and stats",topics:"Topic rows",posts:"Post rows and mini profiles",profile:"Profile",members:"Member list rows"},Um={index:"index",topics:"forum",posts:"topic",profile:"profile",members:"members"},bu={header:"header",navigation:"header",index:"index",boardStats:"index",topicList:"topics",postRow:"posts",profile:"profile",memberList:"members"},Me={background:"Page background",surface:"Panels",surfaceAlt:"Boxes",text:"Text",textMuted:"Quiet text",accent:"Accent",onAccent:"Text on accent",link:"Links",border:"Borders",panel:"Large panel tint",card:"Card tint",borderStrong:"Strong lines"},wu=["background","surface","surfaceAlt","text","textMuted","accent","onAccent","link","border"],vu=["panel","card","borderStrong"],Gm={background:"text",surface:"text",surfaceAlt:"text",panel:"text",card:"text",text:"surface",textMuted:"surface",link:"surface",accent:"onAccent",onAccent:"accent"},Ym={text:"text",textMuted:"text",link:"text",onAccent:"text",border:"line",borderStrong:"line"},Xm={forums:"Forums",posts:"Posts",profile:"Profile",topics:"Topics",members:"Members",stats:"Stats"},Km={above:"Above the header",below:"Under the header",tworows:"Two rows"},Cn=t=>t===!0?"On":t===!1?"Off":String(t).replace(/[-_]/g," ").replace(/^./,e=>e.toUpperCase());function y(t,e={},o){let n=document.createElement(t);for(let[r,i]of Object.entries(e))n.setAttribute(r,i);return o!==void 0&&(n.textContent=o),n}function Ft(t,e={},o){let n=document.createElement(t);for(let[r,i]of Object.entries(e))n.setAttribute(r,i);return o!==void 0&&(n.textContent=o),n}var Zm=0;function j(t,e,o){let n=y("div",{class:"tune-row"});n.dataset.find=e;let r=o.matches("wa-select, wa-slider, wa-switch")?o:o.querySelector(":scope > wa-select, :scope > wa-slider, :scope > wa-switch");if(r?.tagName==="WA-SWITCH")r.textContent=e;else if(r)r.setAttribute("label",e);else{let i=`tune-${++Zm}`;(o.matches("input, select")?o:o.querySelector("input, select")??o).id=i,n.append(y("label",{for:i},e))}return n.append(o),t.append(n),n}var js="(max-width: 699px)",ce="__none";function ht(t,e,o){let n=t[0]?.value===""&&t[0].label.endsWith("\u2026")?t[0].label:"",r=Ft("wa-select",{size:"small"});n&&r.setAttribute("placeholder",n);for(let s of n?t.slice(1):t)r.append(Ft("wa-option",{value:s.value||ce},s.label));return(s=>{let a=s||(n?"":ce);r.setAttribute("value",a),r.value=a})(e),r.addEventListener("change",()=>o(r.value===ce?"":r.value)),r}function Tt(t,e,o,n,r,i){let s=y("span",{class:"tune-slider"}),a=Ft("wa-slider",{min:String(t),max:String(e),step:String(o),value:String(n),size:"small"}),l=y("input",{type:"number",min:String(t),max:String(e),step:String(o),class:"tune-num","aria-label":"Type a number"}),c=y("output",{}),d=(String(o).split(".")[1]??"").length,p=u=>{let h=r(u),f=h.match(/^-?[\d.]+\s*([a-z%°]*)$/i);c.textContent=f?f[1]:h};return l.value=String(n),p(n),a.addEventListener("input",()=>{let u=Number(a.value);l.value=String(u),p(u),i(u)}),l.addEventListener("change",()=>{let u=Number(l.value);if(!Number.isFinite(u)||l.value.trim()===""){l.value=String(a.value);return}let h=Number((Math.round((Math.min(e,Math.max(t,u))-t)/o)*o+t).toFixed(d));l.value=String(h),a.value=h,p(h),i(h)}),s.append(a,l,c),s}function mr(t,e){let o=Ft("wa-switch",{size:"small"});return t&&o.setAttribute("checked",""),o.checked=t,o.addEventListener("change",()=>e(o.checked)),o}function Ve(t,e,o,n){let r=Ft("wa-button",{size:"small",appearance:"outlined",class:"tune-icon-btn",title:e});return r.append(Ft("wa-icon",{name:t,label:e})),r.disabled=o,r.addEventListener("click",n),r}function Xo(t,e,o,n){let r=Ft("wa-details",{class:t,summary:e,appearance:"plain"});return o&&r.setAttribute("open",""),n&&(r.addEventListener("wa-show",i=>i.target===r&&n(!0)),r.addEventListener("wa-hide",i=>i.target===r&&n(!1))),r}function xi(t,e,o,n){let r=y("div",{class:"tune-grad"}),i=y("div",{class:"tune-grad-strip",role:"img","aria-label":"How the gradient looks"});i.style.background=Vo({...e,shape:"linear",angle:90}),r.append(i);let s=(l,c)=>{l.stops=c.map(p=>({color:p.color,at:Math.round(p.at)}));let d=$e(l);l.from=d[0].color,l.to=d[d.length-1].color},a=$e(e);if(a.forEach((l,c)=>{let d=y("div",{class:"tune-grad-stop"}),p=`Color ${c+1}`;d.append(y("span",{class:"tune-grad-name"},p),qo({label:p,value:l.color,palette:n,onInput:h=>o(f=>{let $=$e(f);$[c].color=h,s(f,$)})}));let u=Tt(0,100,1,l.at,h=>`${Math.round(h)}%`,h=>o(f=>{let $=$e(f);$[c].at=h,s(f,$)}));if(u.classList.add("tune-grad-at"),d.append(u),a.length>2){let h=y("button",{type:"button",class:"pv-btn tune-small"},"Remove");h.setAttribute("aria-label",`Remove ${p.toLowerCase()}`),h.addEventListener("click",()=>o(f=>{let $=$e(f);$.splice(c,1),s(f,$)},!0)),d.append(h)}r.append(d)}),a.length<td){let l=y("button",{type:"button",class:"pv-btn tune-small"},"Add a color");l.addEventListener("click",()=>o(c=>{let d=$e(c),p=0;for(let $=1;$<d.length;$++)d[$].at-d[$-1].at>d[p+1].at-d[p].at&&(p=$-1);let u=d[p],h=d[p+1],f=[1,3,5].map($=>Math.round((parseInt(u.color.slice($,$+2),16)+parseInt(h.color.slice($,$+2),16))/2).toString(16).padStart(2,"0"));d.splice(p+1,0,{color:`#${f.join("")}`,at:(u.at+h.at)/2}),s(c,d)},!0)),r.append(l)}j(r,"Shape",ht([{value:"linear",label:"In a line"},{value:"radial",label:"In circles from a point"},{value:"conic",label:"Sweeping around a point"}],e.shape,l=>o(c=>c.shape=l,!0))),e.shape!=="radial"&&j(r,e.shape==="conic"?"Starting angle":"Direction",Tt(0,360,1,e.angle,l=>`${Math.round(l)}\xB0`,l=>o(c=>c.angle=Math.round(l)))),e.shape!=="linear"&&(j(r,"Center, left to right",Tt(0,100,1,e.x??50,l=>`${Math.round(l)}%`,l=>o(c=>c.x=Math.round(l)))),j(r,"Center, top to bottom",Tt(0,100,1,e.y??50,l=>`${Math.round(l)}%`,l=>o(c=>c.y=Math.round(l))))),t.append(r)}function yu(t,e){let o={},n=new Set,r="skin",i="",s=new Set,a=new Set,l=matchMedia("(min-width: 1100px)");l.addEventListener("change",()=>Jo());let c=matchMedia(js);c.addEventListener("change",()=>Jo());let d=null,p=null,u=null,h=null;function f(b,g,A,L){let x=`${r}:${g}`,O=n.has(x)||!a.has(r)&&!b.querySelector("wa-details.tune-group");O&&n.add(x);let P=Xo("tune-group",g,O,F=>F?n.add(x):n.delete(x));return L&&P.append(y("p",{class:"tune-also"},`Also changes: ${L}.`)),A&&P.append(y("p",{class:"tune-note"},A)),b.append(P),P}function $(b,g,A){let L=Ft("wa-select",{size:"small",value:b||ce});g&&L.append(Ft("wa-option",{value:ce},typeof g=="string"?g:"Same as body text"));let x=e.fonts.some(O=>O.fonts.includes(b??""));b&&!x&&L.append(Ft("wa-option",{value:b},b));for(let O of e.fonts){L.append(y("small",{},O.label));for(let P of O.fonts)L.append(Ft("wa-option",{value:P},P))}return L.value=b||ce,L.addEventListener("change",()=>A(L.value===ce?"":L.value)),L}let w=!1;function k(){if(w)return;w=!0;let b=e.fonts.flatMap(L=>L.fonts),g=[...new Set(b.join(""))].join(""),A=document.createElement("link");A.rel="stylesheet",A.href=`https://fonts.googleapis.com/css2?${b.map(L=>`family=${encodeURIComponent(L).replace(/%20/g,"+")}`).join("&")}&text=${encodeURIComponent(g)}&display=swap`,document.head.append(A)}function I(b,g,A){let L=y("div",{class:"tune-words",role:"toolbar","aria-label":"Words"}),x=Ft("wa-select",{size:"small",value:b.font||ce,class:"tune-words-font","aria-label":"Font"});x.append(Ft("wa-option",{value:ce},"The layout's font"));for(let Y of e.fonts){x.append(y("small",{},Y.label));for(let tt of Y.fonts){let it=Ft("wa-option",{value:tt},tt);it.style.fontFamily=`"${tt}", system-ui, sans-serif`,x.append(it)}}b.font&&!e.fonts.some(Y=>Y.fonts.includes(b.font))&&x.append(Ft("wa-option",{value:b.font},b.font)),x.value=b.font||ce,b.font&&(x.style.fontFamily=`"${b.font}", system-ui, sans-serif`),x.addEventListener("wa-show",k),x.addEventListener("pointerenter",k,{once:!0}),x.addEventListener("focusin",k,{once:!0}),x.addEventListener("change",()=>A(Y=>Y.font=x.value===ce?void 0:x.value,!0)),L.append(x);let O=y("div",{class:"tune-words-strip"}),P=(Y,tt,it,It)=>{let rt=Ft("wa-button",{size:"small",appearance:it?"accent":"outlined",variant:it?"brand":"neutral",class:"tune-icon-btn",title:tt});return rt.setAttribute("aria-pressed",String(it)),rt.append(Ft("wa-icon",{name:Y,label:tt})),rt.addEventListener("click",It),rt},F=Ft("wa-button-group",{label:"Bold, italic, underline"}),E=(b.weight??g.weight)>=600;F.append(P("text-b","Bold",E,()=>A(Y=>Y.weight=E?400:700,!0)),P("text-italic","Italic",b.italic===!0,()=>A(Y=>Y.italic=b.italic?void 0:!0,!0)),P("text-underline","Underline",b.underline===!0,()=>A(Y=>Y.underline=b.underline?void 0:!0,!0))),O.append(F);let v=Ft("wa-select",{size:"small",value:b.case??ce,class:"tune-words-case","aria-label":"Letters",title:"Letters"});v.append(Ft("wa-option",{value:ce},"Aa"));for(let[Y,tt]of Object.entries(ad))v.append(Ft("wa-option",{value:Y},tt));v.value=b.case??ce,v.addEventListener("change",()=>A(Y=>Y.case=v.value===ce?void 0:v.value,!0)),O.append(v);let R=Ft("wa-button-group",{label:"Line up"});for(let[Y,tt]of[["left","text-align-left"],["center","text-align-center"],["right","text-align-right"],["justify","text-align-justify"]]){let it=b.align===Y;R.append(P(tt,`Line up: ${ld[Y]}`,it,()=>A(It=>It.align=it?void 0:Y,!0)))}O.append(R);let z=b.size??(Math.round(g.size)||16),D=y("span",{class:"tune-words-size",role:"group","aria-label":"Text size"}),H=y("output",{"aria-live":"polite"},`${z} px`);b.size===void 0&&H.classList.add("tune-unset-out");let W=Y=>A(tt=>tt.size=Math.min(er[1],Math.max(er[0],z+Y)),!0);if(D.append(Ve("minus","Smaller text",z<=er[0],()=>W(-1)),H,Ve("plus","Bigger text",z>=er[1],()=>W(1))),O.append(D),L.append(O),b.size!==void 0||b.font||b.weight!==void 0||b.italic!==void 0||b.underline!==void 0||b.case||b.align){let Y=y("button",{type:"button",class:"tune-link"},"Words back to the layout's own");Y.addEventListener("click",()=>A(tt=>{for(let it of["size","font","weight","italic","underline","case","align"])delete tt[it]},!0)),L.append(Y)}return L}function X(b,g){let A=y("section",{class:"tune-inspect","aria-label":"The element you picked"}),L=A,x={layout:y("div",{class:"tune-inspect-pane",role:"tabpanel",id:"tune-pane-layout"}),style:y("div",{class:"tune-inspect-pane",role:"tabpanel",id:"tune-pane-style"})},O=n.has("insp-tab:style")||g.phone&&!n.has("insp-tab:layout")?"style":"layout",P=(T,M,C=x.style)=>{let _=`insp:${T}`,N=Xo("tune-inspect-group",T,n.has(_)||M&&!n.has(`!${_}`),q=>{n.delete(q?`!${_}`:_),n.add(q?_:`!${_}`)});C.append(N),L=N},F=y("div",{class:"tune-inspect-head"}),E=g.name.indexOf(": "),v=y("div");v.append(y("h3",{},E>0?g.name.slice(0,E):g.name)),E>0&&v.append(y("p",{class:"tune-note tune-inspect-what"},g.name.slice(E+2))),F.append(v);let R=y("button",{type:"button",class:"pv-btn"},"Done");R.addEventListener("click",()=>e.pick?.(null)),F.append(R),L.append(F);let z=y("div",{class:"tune-inspect-tabs",role:"tablist","aria-label":"Settings for it"});for(let[T,M]of[["layout","Layout"],["style","Style"]]){let C=y("button",{type:"button",role:"tab",id:`tune-tab-${T}`,"aria-controls":`tune-pane-${T}`,"aria-selected":String(T===O)},M);C.tabIndex=T===O?0:-1,C.addEventListener("click",()=>{n.delete("insp-tab:layout"),n.delete("insp-tab:style"),n.add(`insp-tab:${T}`);for(let[_,N]of Object.entries(x))N.hidden=_!==T;for(let _ of z.querySelectorAll("[role=tab]")){let N=_===C;_.setAttribute("aria-selected",String(N)),_.tabIndex=N?0:-1}}),C.addEventListener("keydown",_=>{if(_.key!=="ArrowLeft"&&_.key!=="ArrowRight")return;let N=z.querySelector(`[role=tab]:not(#${C.id})`);N.click(),N.focus()}),z.append(C)}A.append(z);for(let[T,M]of Object.entries(x))M.setAttribute("aria-labelledby",`tune-tab-${T}`),M.hidden=T!==O,A.append(M);if(L=x.layout,!g.phone&&g.piece){let[T,M,C]=g.piece.split("."),_=e.parts.find(q=>q.id===e.spec().parts[T]?.part),N=_?.slots?.[M];if(N){let q=y("div",{class:"tune-inspect-place"});q.append(y("p",{class:"tune-inspect-sub"},`Where it sits in ${N.label.replace(/^The /,"the ")}`)),at(q,T,M,N,_?.zones?_.slots:void 0,Number(C));let ot=y("button",{type:"button",class:"tune-link"},`Every piece in ${N.label.replace(/^The /,"the ")}`);ot.addEventListener("click",()=>{let st=bu[T];st&&(r=st),n.add(`${r}:Layout`),Jo(),t.querySelector(".tune-area")?.scrollIntoView({block:"start"})}),q.append(ot);let wt=e.splitParts?.(g.piece)??[];if(wt.length){let st=g.piece,U=y("button",{type:"button",class:"pv-btn"},"Split into pieces");U.addEventListener("click",()=>e.splitPiece?.(st)),q.append(y("p",{class:"tune-note"},`Split it into ${wt.join(", ")}, so each moves on its own.`),U)}x.layout.append(q)}}let D=g.address,H=e.spec().tokens.elements?.[D]??{},W=e.theme(),Y=e.spec().tokens.themes[W],tt=(T,M=!1)=>e.change(C=>{let _=C.tokens.elements??={},N=_[D]??={};T(N);for(let q of Object.keys(N))N[q]===void 0&&delete N[q];Object.keys(N).length||delete _[D],Object.keys(_).length||delete C.tokens.elements},M),it=T=>T===""?void 0:T;j(x.layout,"Hide it",mr(!!H.hide,T=>tt(M=>M.hide=T||void 0))),g.phone&&x.layout.append(y("p",{class:"tune-note"},"Moving things needs a tablet or computer."));let It=(T,M,C,_)=>{let N=M===void 0?"":typeof M=="string"?M:"own";j(L,T,ht([{value:"",label:"The layout's own"},...Object.entries(ci).map(([q,ot])=>({value:q,label:ot.label})),{value:"own",label:"A color of my own"}],N,q=>tt(ot=>{if(q==="own"){let wt=/^#[0-9a-f]{6}$/i.test(C)?C.toLowerCase():Y.accent;_(ot,{light:wt,dark:wt})}else _(ot,it(q))},!0))),M&&typeof M!="string"&&j(L,`${T}, ${W} theme`,qo({label:T,value:M[W],palette:Ht,onInput:q=>tt(ot=>_(ot,{...M,[W]:q}))}))};P("Colors",!1),It("Text color",H.color,g.now.color,(T,M)=>T.color=M),It("Fill",H.gradient?void 0:H.background,g.now.background,(T,M)=>{T.background=M,delete T.gradient}),j(L,"Gradient fill",mr(!!H.gradient,T=>tt(M=>{T?M.gradient={from:Y.accent,to:Y.surface,angle:135,shape:"linear",stops:[{color:Y.accent,at:0},{color:Y.surface,at:100}]}:delete M.gradient},!0))),H.gradient&&xi(L,H.gradient,(T,M)=>tt(C=>T(C.gradient),M),Ht);let rt=y("div",{class:"tune-warnings","aria-live":"polite"});L.append(rt),p=()=>{rt.textContent="";let T=e.spec(),M=e.theme(),C=Vs(T,D,M,g.seen?.theme===M?g.seen:void 0);if(!C)return;let _=C.ratio.toFixed(2);if(C.ratio>=ye){rt.append(y("p",{class:"tune-ok"},`Easy to read: ${_} to 1.`));return}rt.append(y("p",{class:"tune-warn-head"},`This text may be hard to read: ${_} to 1. Easy reading starts at 4.5 to 1. A fix is recommended, not required.`));let N=T.tokens.elements?.[D]??{},q=M==="light"?"dark":"light",ot=(vt,zt)=>{let Qt=T.tokens.themes[q]?pr(T,vt,q):null;return M==="light"?{light:zt,dark:Qt??zt}:{light:Qt??zt,dark:zt}},wt=y("div",{class:"tune-choices",role:"group","aria-label":"Ways to make it easier to read"}),st=new Set,U=(vt,zt,Qt,$n)=>{if(!zt||st.has(vt+zt+Qt))return;st.add(vt+zt+Qt);let An=y("button",{type:"button",class:"tune-choice"}),Pi=y("span",{class:"tune-sample","aria-hidden":"true"},"Aa");Pi.style.color=zt,Pi.style.background=Qt,An.append(Pi,y("span",{},vt)),An.addEventListener("click",()=>tt($n,!0)),wt.append(An)},gt=C.bgs[0],lt=C.bgs.every(vt=>Ut(vt,"#000000")<Ut(vt,"#ffffff"));for(let[vt,zt,Qt]of[["Darker text","#000000",4.5],["Lighter text","#ffffff",4.5],["Extra clear text",lt?"#ffffff":"#000000",7]]){let $n=Co(C.fg,C.bgs,zt,Qt);$n&&U(vt,$n,gt,An=>An.color=ot(N.color,$n))}let ut=!N.gradient&&N.background?pr(T,N.background,M):null;if(ut){let vt=Ut(C.fg,"#000000")<Ut(C.fg,"#ffffff"),zt=Co(ut,[C.fg],vt?"#ffffff":"#000000");zt&&U(vt?"Lighter fill":"Darker fill",C.fg,zt,Qt=>Qt.background=ot(N.background,zt))}wt.childElementCount&&(rt.append(y("p",{class:"tune-note"},"Pick one, or keep your colors as they are.")),rt.append(wt))},p(),P("Words",!g.now.pic),x.style.prepend(L),L.append(I(H,g.now,tt));let J=(T,M,C,_,N,q,ot)=>{let wt=H[M]??Math.min(_,Math.max(C,Math.round(q/N)*N)),st=j(L,T,Tt(C,_,N,wt,ot,U=>{st.classList.remove("tune-unset"),tt(gt=>gt[M]=U)}));if(H[M]===void 0)st.classList.add("tune-unset");else{let U=y("button",{type:"button",class:"tune-link"},"Use the layout's own");U.addEventListener("click",()=>tt(gt=>delete gt[M],!0)),st.append(U)}},ft=Xo("tune-inspect-group tune-more","More word settings",n.has("insp:more"),T=>T?n.add("insp:more"):n.delete("insp:more"));L.append(ft);let Ct=L;if(L=ft,j(L,"Weight",ht([{value:"",label:"The layout's own"},...[300,400,500,600,700,800,900].map(T=>({value:String(T),label:qm[T]??String(T)}))],H.weight?String(H.weight):"",T=>tt(M=>M.weight=T?Number(T):void 0))),J("Letter spacing","spacing",-2,20,.5,g.now.spacing,T=>`${T} px`),J("Line height","lineHeight",.8,3,.05,g.now.lineHeight||1.4,T=>`${T}\xD7`),L=Ct,g.now.pic){P("Picture",!0),j(L,"Shape",ht([{value:"",label:"The layout's own"},...Object.entries(pd).map(([T,M])=>({value:T,label:M}))],H.ratio??"",T=>tt(M=>M.ratio=it(T),!0)));{let T=Math.round(Math.min(or[1],Math.max(or[0],g.now.width||200))),M=j(L,"Width",Tt(or[0],or[1],1,H.width??T,C=>`${C} px`,C=>{M.classList.remove("tune-unset"),tt(_=>_.width=C)}));if(H.width===void 0)M.classList.add("tune-unset");else{let C=y("button",{type:"button",class:"tune-link"},"Use the layout's own");C.addEventListener("click",()=>tt(_=>delete _.width,!0)),M.append(C)}}j(L,"What stays in view",ht([{value:"",label:"The layout's own"},...Object.entries(hd).map(([T,M])=>({value:T,label:M}))],H.focus??"",T=>tt(M=>M.focus=it(T),!0))),L.append(y("p",{class:"tune-note"},"On phones a picture never runs wider than the screen. Images of any size are trimmed to fit the shape.")),x.style.prepend(L)}P("Shape and box",!1),J("Room at the sides","padX",0,Cs,1,g.now.padX,T=>`${T} px`),J("Room above and below","padY",0,Cs,1,g.now.padY,T=>`${T} px`);let $t=H.border;j(L,"Border",ht([{value:"",label:"The layout's own"},...Object.entries(cd).map(([T,M])=>({value:T,label:M})),{value:"none",label:"No border"}],$t?$t.width===0?"none":$t.style:"",T=>tt(M=>{T?T==="none"?M.border={width:0,style:"solid",color:"border",sides:"all"}:M.border={width:M.border?.width||2,style:T,color:M.border?.color??"border",sides:M.border?.sides??"all"}:delete M.border},!0))),$t&&$t.width>0&&(j(L,"Border width",Tt(1,md,1,$t.width,T=>`${T} px`,T=>tt(M=>M.border.width=T))),j(L,"Border on",ht(ud.map(T=>({value:T,label:T==="all"?"Every side":`The ${T} only`})),$t.sides,T=>tt(M=>M.border.sides=T))),It("Border color",$t.color,Y.border,(T,M)=>T.border.color=M??"border")),J("Corners","radius",0,fd,1,g.now.radius,T=>`${T} px`),j(L,"Shadow",ht([{value:"",label:"The layout's own"},...Object.entries(dd).map(([T,M])=>({value:T,label:M}))],H.shadow??"",T=>tt(M=>M.shadow=it(T))));{let T=j(L,"How solid",Tt(10,100,5,Math.round((H.opacity??(g.now.opacity||1))*100),M=>`${M} %`,M=>{T.classList.remove("tune-unset"),tt(C=>C.opacity=M/100)}));H.opacity===void 0&&T.classList.add("tune-unset")}if(!g.phone){let M=e.spec().moves?.[D]?.nudge??[0,0],C=(q,ot=!1)=>e.change(wt=>{let st=wt.moves??={},U=st[D]??={};q(U),U.nudge&&!U.nudge[0]&&!U.nudge[1]&&delete U.nudge,Object.keys(U).length||delete st[D],Object.keys(st).length||delete wt.moves},ot);P("Nudge it a little",!1,x.layout),L.append(y("p",{class:"tune-note"},"A layout change. Nudges show on screens wider than a phone.")),j(L,"Nudge left or right",Tt(-te,te,1,M[0],q=>`${q} px`,q=>C(ot=>ot.nudge=[q,ot.nudge?.[1]??0]))),j(L,"Nudge up or down",Tt(-te,te,1,M[1],q=>`${q} px`,q=>C(ot=>ot.nudge=[ot.nudge?.[0]??0,q])));let _=g.kids??[],N=g.me===void 0?-1:_.indexOf(g.me);if(_.length>1&&N>=0&&g.parents[0]){let q=g.parents[0].address,ot=y("div",{class:"tune-row tune-order"});ot.append(y("span",{},`Place ${N+1} of ${_.length} in the box around it`));let wt=st=>e.change(U=>{let gt=N+st;if(gt<0||gt>=_.length)return;let lt=[..._];[lt[N],lt[gt]]=[lt[gt],lt[N]];let ut=U.moves??={},vt=ut[q]??={};lt.every((zt,Qt)=>Qt===0||zt>lt[Qt-1])?delete vt.order:vt.order=lt,Object.keys(vt).length||delete ut[q],Object.keys(ut).length||delete U.moves},!0);ot.append(Ve("arrow-up","Move earlier",N===0,()=>wt(-1)),Ve("arrow-down","Move later",N===_.length-1,()=>wt(1))),L.append(ot)}}let Pt=y("div",{class:"tune-inspect-foot"});g.parents.length&&j(Pt,"Pick the box around it",ht([{value:"",label:"Choose a bigger box\u2026"},...g.parents.map(T=>({value:T.address,label:T.name}))],"",T=>T&&e.pick?.(T))),x.layout.append(Pt),A.append(y("p",{class:"tune-note"},"Settings here apply everywhere this shows, like every post's date."));let B=y("button",{type:"button",class:"pv-btn tune-fix"},"Use the layout's own look for this element");B.disabled=!e.spec().tokens.elements?.[D]&&!e.spec().moves?.[D],B.addEventListener("click",()=>e.change(T=>{delete T.tokens.elements?.[D],delete T.moves?.[D],T.tokens.elements&&!Object.keys(T.tokens.elements).length&&delete T.tokens.elements,T.moves&&!Object.keys(T.moves).length&&delete T.moves},!0)),A.append(B),b.append(A)}function G(b,g,A,L){let x=[],O=Hs.filter(([W])=>W===b).map(([,W])=>W),P=O.map(W=>g[W]),F=g[L[0]??O[0]],E=(W,Y,tt,it,It)=>{!tt||x.some(rt=>rt.role===Y&&rt.color===tt)||x.push({label:W,role:Y,color:tt,fg:it,bg:It})},v=Me[b].toLowerCase(),R=Co(g[b],P,"#000000"),z=Co(g[b],P,"#ffffff");E(`Darker ${v}`,b,R,R??"",F),E(`Lighter ${v}`,b,z,z??"",F);let D=P.every(W=>Ut(W,"#000000")<Ut(W,"#ffffff")),H=Co(g[b],P,D?"#ffffff":"#000000",7);E(`Extra clear ${v}`,b,H,H??"",F);for(let W of L){if(W==="panel"||W==="card"||!A[W])continue;let Y=Ut(g[b],"#000000")<Ut(g[b],"#ffffff"),tt=Co(A[W],[g[b]],Y?"#ffffff":"#000000");E(`${Y?"Lighter":"Darker"} ${Me[W].toLowerCase()}`,W,tt,g[b],tt??"")}return x}function et(){let b=e.spec(),g=e.theme();if(p?.(),d){d.textContent="";let A=pu(b).filter(L=>L.message.startsWith(`${g} theme`));if(!A.length)h=null,d.append(y("p",{class:"tune-ok"},"All text is easy to read on its background."));else{d.append(y("p",{class:"tune-warn-head"},"Some text may be hard to read. A fix is recommended, not required. You confirm your choice once at checkout."));let L=y("ul",{class:"tune-warn"}),x=hr(b,g),O=b.tokens.themes[g],P=new Map;for(let F of A){let E=F.message.match(/: (\w+) on (\w+) is ([\d.]+):1/);if(E&&E[1]in Me){let v=E[1];P.set(v,[...P.get(v)??[],E[2]]),L.append(y("li",{},`${Me[v]} on ${Me[E[2]].toLowerCase()}: ${E[3]} to 1. Easy reading starts at 4.5 to 1.`))}else if(E=F.message.match(/element (\S+) text on its fill is ([\d.]+):1/)){let v=E[1],R=y("li",{},`Text you styled yourself, on its fill: ${E[2]} to 1. `);if(e.pick){let z=y("button",{type:"button",class:"tune-link"},"Show it");z.addEventListener("click",()=>e.pick?.(v)),R.append(z)}L.append(R)}else L.append(y("li",{},F.message.replace(/^\w+ theme: /,"")))}d.append(L),h&&!P.has(h)&&(h=null);for(let[F,E]of P){let v=y("button",{type:"button",class:"pv-btn tune-fix","aria-expanded":String(h===F)},`Fix ${Me[F].toLowerCase()}`);v.addEventListener("click",()=>{h=h===F?null:F,et()}),d.append(v)}if(h){let F=h,E=y("div",{class:"tune-choices",role:"group","aria-label":`Ways to fix ${Me[F].toLowerCase()}`});E.append(y("p",{class:"tune-note"},"Pick one, or keep your colors as they are."));for(let R of G(F,x,O,P.get(F))){let z=y("button",{type:"button",class:"tune-choice"}),D=y("span",{class:"tune-sample","aria-hidden":"true"},"Aa");D.style.color=R.fg,D.style.background=R.bg,z.append(D,y("span",{},R.label)),z.addEventListener("click",()=>{h=null,e.change(H=>{H.tokens.themes[g][R.role]=R.color},!0)}),E.append(z)}let v=y("button",{type:"button",class:"pv-btn"},"Keep my colors");v.addEventListener("click",()=>{h=null,et()}),E.append(v),d.append(E)}}}if(u){let A=hu(b);u.textContent=A.length?"The smallest text would fall under 12px. Raise the text size or lower the step between sizes.":"",u.hidden=!A.length}}let mt;function Lt(b,g){let L=e.spec().parts[g],x="navigation.none",O=y("div",{class:"tune-part"});if(g==="navigation"&&e.parts.some(E=>E.id===x)){let E=L.part===x,v=y("label",{class:"tune-check"});v.append(mr(E,R=>e.change(z=>{if(R){mt=z.parts.navigation;let D=z.parts.navigation.modifiers.phonebar;z.parts.navigation={part:x,modifiers:D===void 0?{}:{phonebar:D}}}else z.parts.navigation=mt??{part:"navigation.foundation",modifiers:{}}},!0)),document.createTextNode("No navigation bar (keeps a small line of account links)")),O.append(v)}let P=e.parts.filter(E=>E.section===g&&E.id!==x);L.part!==x&&j(O,ki[g],ht(P.map(E=>({value:E.id,label:E.name})),L.part,E=>e.change(v=>{let R=e.parts.find(it=>it.id===E)?.modifiers??{},z=Object.fromEntries(Object.entries(v.parts[g].modifiers).filter(([it,It])=>R[it]?.values.includes(It))),D=e.parts.find(it=>it.id===E)?.slots??{},H=Object.fromEntries(Object.entries(v.parts[g].slots??{}).filter(([it,It])=>D[it]&&It.every(rt=>D[it].kinds.includes(typeof rt=="string"?rt:rt.kind)))),W={};for(let[it,It]of Object.entries(v.parts[g].pieces??{}))for(let[rt,J]of Object.entries(It)){let ft=D[it]?.facts?.[rt]?.map(Pt=>Pt.role)??[],Ct=J.hide?.filter(Pt=>ft.includes(Pt))??[],$t=Object.fromEntries(Object.entries(J.labels??{}).filter(([Pt])=>ft.includes(Pt)));!ft.length||ft.every(Pt=>Ct.includes(Pt))||!Ct.length&&!Object.keys($t).length||((W[it]??={})[rt]={...Ct.length?{hide:Ct}:{},...Object.keys($t).length?{labels:$t}:{}})}let Y=new Set(Object.keys(D)),tt=Object.fromEntries(Object.entries(v.parts[g].layout??{}).filter(([it])=>Y.has(it)&&it in H));v.parts[g]={part:E,modifiers:z,...Object.keys(H).length?{slots:H}:{},...Object.keys(W).length?{pieces:W}:{},...Object.keys(tt).length?{layout:tt}:{}}},!0)));let F=e.parts.find(E=>E.id===L.part);for(let[E,v]of Object.entries(F?.modifiers??{})){let R=L.modifiers[E]??v.default;j(O,v.label,ht(v.values.map(z=>({value:String(z),label:Km[String(z)]??Cn(z)})),String(R),z=>e.change(D=>{let H=v.values.find(W=>String(W)===z);D.parts[g].modifiers[E]=H}))).classList.add("tune-sub")}for(let[E,v]of Object.entries(F?.slots??{}))at(O,g,E,v,F?.zones?F.slots:void 0);b.append(O)}function K(b,g,A,L,x){cr(b,g,x[g].default,A,L,x[L].default)}function at(b,g,A,L,x,O){let P=De(L,e.spec().parts[g].grid?.[A]);if(P)return Q(b,g,A,L,P,O);let F=e.spec().parts[g],E=F.slots?.[A]??L.default,v=we(E,F.layout?.[A]),R=(J,ft=!0)=>e.change(Ct=>He(Ct.parts[g],A,J,L.default),ft),z=J=>typeof J=="string"?pe[J]??Cn(J):J.kind==="text"?`Your words: ${J.text.length>28?J.text.slice(0,28).trimEnd()+"\u2026":J.text}`:(J.kind==="fact"?`Fact: ${J.label} (field ${J.field})`:`Link: ${J.label}`)+(J.style?`, ${(J.kind==="fact"?Jn:Qn)[J.style]}`:""),D=y("div",{class:"tune-slot"}),H=O!==void 0;if(H||D.append(y("p",{class:"tune-slot-title"},`${L.label}: pieces in rows, top to bottom`)),E.length>1&&!H&&!L.grid){let J=y("button",{type:"button",class:"tune-slot-free"},"Place pieces freely");J.addEventListener("click",()=>e.change(ft=>{let Ct=[];v.forEach(($t,Pt)=>{let B=Math.min($t.items.length,12);$t.items.forEach((T,M)=>{let C=Math.max(1,Math.floor(12/B));Ct.push(M<12?{c:M*C+1,w:C,r:Pt+1,h:1}:{c:1,w:12,r:v.length+M-11,h:1})})}),me(ft.parts[g],A,{list:v.flatMap($t=>$t.items.map(Pt=>Pt.entry)),cells:Ct,held:[]})},!0)),D.append(J,y("p",{class:"tune-note"},"Places each piece on a grid you can drag pieces across and resize them on. Dragging a piece by its grip in the preview does this too."))}E.length&&O===void 0&&D.append(y("p",{class:"tune-note"},"The arrows move a piece between rows or along its row. Pieces in one row sit side by side when they fit, and stack on phones. In the preview you can also drag a piece by its grip: drop it on another piece to sit beside it, or on empty room in its box to line it up left, center or right."));let W=y("div",{class:"tune-slot-form"});if(W.hidden=!0,v.forEach((J,ft)=>{if(H&&!J.items.some((T,M)=>v.slice(0,ft).reduce((C,_)=>C+_.items.length,0)+M===O))return;let Ct=y("div",{class:"tune-slot-row",role:"group","aria-label":`Row ${ft+1}`}),$t=y("div",{class:"tune-slot-rowhead"});$t.append(y("span",{},`Row ${ft+1}`));let Pt=ht([{value:"",label:"The layout's own"},...Object.keys(tr).map(T=>({value:T,label:tr[T]}))],J.align??"",T=>{let M=v.map((C,_)=>_===ft?{...C,align:T===""?void 0:T}:C);R(M)});Pt.setAttribute("aria-label",`Line up row ${ft+1}`),$t.append(Pt),Ct.append($t);let B=y("ol",{class:"tune-slot-list"});J.items.forEach((T,M)=>{let C=T.entry,_=y("li");if(H&&v.slice(0,ft).reduce((U,gt)=>U+gt.items.length,0)+M!==O)return;_.append(y("span",{class:"tune-slot-name"},z(C)));let N=y("div",{class:"tune-piece-tools"}),q={"\u2191":"arrow-up","\u2193":"arrow-down","\u2190":"arrow-left","\u2192":"arrow-right",Remove:"trash",Edit:"pencil"},ot=(U,gt,lt,ut)=>N.append(Ve(q[U]??"ellipsis",`${gt} ${z(C)}`,lt,ut)),wt=J.items.length===1;if(ot("\u2191","Move up",ft===0&&wt,()=>R(Wo(v,ft,M,"up"))),ot("\u2193","Move down",ft===v.length-1&&wt,()=>R(Wo(v,ft,M,"down"))),ot("\u2190","Move left",M===0,()=>R(Wo(v,ft,M,"left"))),ot("\u2192","Move right",M===J.items.length-1,()=>R(Wo(v,ft,M,"right"))),ot("Remove","Remove",!1,()=>R(v.map((U,gt)=>gt===ft?{...U,items:U.items.filter((lt,ut)=>ut!==M)}:U))),typeof C!="string"&&ot("Edit","Edit",!1,()=>Kt(W,C.kind,U=>R(v.map((gt,lt)=>lt===ft?{...gt,items:gt.items.map((ut,vt)=>vt===M?{...ut,entry:U}:ut)}:gt)),()=>{},C)),_.append(N),x){let U=Object.entries(x).filter(([gt,lt])=>gt!==A&&lt.kinds.includes(typeof C=="string"?C:C.kind));if(U.length){let gt=v.slice(0,ft).reduce((ut,vt)=>ut+vt.items.length,0)+M,lt=ht([{value:"",label:"Move to\u2026"},...U.map(([ut,vt])=>({value:ut,label:vt.label}))],"",ut=>ut&&e.change(vt=>K(vt.parts[g],A,gt,ut,x),!0));lt.setAttribute("aria-label",`Move ${z(C)} to another zone`),_.append(lt)}}let st=typeof C=="string"?L.facts?.[C]:void 0;st&&typeof C=="string"&&_.append(jt(g,A,C,st)),H||_.append(ne(T,v,R,z(C))),B.append(_)}),Ct.append(B),D.append(Ct)}),H){D.append(W),b.append(D);return}E.length||D.append(y("p",{class:"tune-note"},"This spot is empty. Add a piece below."));let Y=go.filter(J=>L.kinds.includes(J)),tt=x?Object.entries(x).flatMap(([J,ft])=>J===A?[]:e.spec().parts[g].slots?.[J]??ft.default):[],it=L.kinds.filter(J=>!Y.includes(J)&&!E.includes(J)&&!tt.includes(J)),It=E.length>=12,rt=J=>R([...v,{items:[{entry:J}]}]);if(!It&&(it.length||Y.length)){let J=[{value:"",label:"Add a piece\u2026"},...it.map(Ct=>({value:Ct,label:z(Ct)}))];Y.includes("fact")&&J.push({value:"fact",label:"Your own fact (any custom field)\u2026"}),Y.includes("link")&&J.push({value:"link",label:"Your own link\u2026"}),Y.includes("text")&&J.push({value:"text",label:"Your own words\u2026"});let ft=ht(J,"",Ct=>{Ct==="fact"||Ct==="link"||Ct==="text"?Kt(W,Ct,rt,()=>ft.value=""):Ct&&rt(Ct)});j(D,"Add",ft)}if(It&&D.append(y("p",{class:"tune-note"},"This spot holds 12 pieces, the most it can take.")),D.append(W),F.slots?.[A]||F.layout?.[A]){let J=y("button",{type:"button",class:"tune-slot-reset"},"Back to the layout's own pieces");J.addEventListener("click",()=>R(we(L.default,void 0))),D.append(J)}b.append(D)}function Q(b,g,A,L,x,O){let P=e.spec().parts[g],F=P.slots?.[A]??L.default,E=P.grid?.[A],v=to(x,F,E),R=yn(x,F,E),z=(B,T,M=!0)=>e.change(C=>me(C.parts[g],A,B,T),M),D=B=>typeof B=="string"?pe[B]??Cn(B):B.kind==="text"?`Your words: ${B.text.length>28?B.text.slice(0,28).trimEnd()+"\u2026":B.text}`:B.kind==="fact"?`Fact: ${B.label} (field ${B.field})`:`Link: ${B.label}`,H=y("div",{class:"tune-slot tune-grid"}),W=O!==void 0;W||H.append(y("p",{class:"tune-slot-title"},`${L.label}: a grid of ${v.cols} columns`)),W||H.append(y("p",{class:"tune-note"},"Each piece fills a block of cells. In the preview, drag a piece by its grip to any cells, or drag its corner handle to make it bigger or smaller. A piece dropped on another sends that one to Waiting to be placed. Phones stack the pieces from top left to bottom right."));let Y=Xo("tune-grid-box","Grid settings",n.has(`grid:${g}.${A}`),B=>B?n.add(`grid:${g}.${A}`):n.delete(`grid:${g}.${A}`));j(Y,"Columns",Tt(1,ai,1,v.cols,B=>String(B),B=>z(Pd(R,v.cols,B),{cols:B},!1))),j(Y,"Space between columns",Tt(0,bn,2,v.gapX,B=>`${B}px`,B=>z(R,{gapX:B},!1))),j(Y,"Space between rows",Tt(0,bn,2,v.gapY,B=>`${B}px`,B=>z(R,{gapY:B},!1))),j(Y,"Shortest row",Tt(0,li,4,v.rowMin,B=>`${B}px`,B=>z(R,{rowMin:B},!1))),x.fill&&(Y.append(y("p",{class:"tune-note"},"The rows share the height of the box, so a piece can sit in a corner.")),j(Y,"Rows at least",Tt(1,8,1,Math.max(1,E?.rows??x.rows??1),B=>String(B),B=>z(R,{rows:B},!1)))),W||H.append(Y);let tt=(B,T,M,C,_)=>{let N=y("span",{class:"tune-step",role:"group","aria-label":B});return N.append(y("span",{class:"tune-step-label"},B)),N.append(Ve("minus",`Less ${B.toLowerCase()}`,T<=M,()=>_(T-1))),N.append(y("output",{},String(T))),N.append(Ve("plus",`More ${B.toLowerCase()}`,T>=C,()=>_(T+1))),N},it=y("div",{class:"tune-slot-form"});it.hidden=!0;let It=y("ol",{class:"tune-slot-list"});if(v.items.forEach((B,T)=>{let M=B.cell;if(W&&B.index!==O)return;let C=y("li");W||C.append(y("span",{class:"tune-slot-name"},D(B.entry))),C.append(y("span",{class:"tune-grid-where"},`${M.w===1?`Column ${M.c}`:`Columns ${M.c} to ${M.c+M.w-1}`}, ${M.h===1?`row ${M.r}`:`rows ${M.r} to ${M.r+M.h-1}`}`));let _=y("div",{class:"tune-piece-tools"});if(_.append(Ve("trash",`Remove ${D(B.entry)}`,!1,()=>z(ar(R,T)))),typeof B.entry!="string"){let U=B.entry;_.append(Ve("pencil",`Edit ${D(U)}`,!1,()=>Kt(it,U.kind,gt=>z({...R,list:R.list.map((lt,ut)=>ut===T?gt:lt)}),()=>{},U)))}C.append(_);let N=y("div",{class:"tune-grid-steps"});N.append(tt("Column",M.c,1,v.cols-M.w+1,U=>z(xn(R,T,{...M,c:U},v.cols)))),N.append(tt("Width",M.w,1,v.cols-M.c+1,U=>z(lr(R,T,U,M.h,v.cols)))),N.append(tt("Row",M.r,1,Ee,U=>z(xn(R,T,{...M,r:U},v.cols)))),N.append(tt("Height",M.h,1,Ee-M.r+1,U=>z(lr(R,T,M.w,U,v.cols)))),C.append(N);let q=ht([{value:"",label:"Fill the cells"},...Object.keys(xs).map(U=>({value:U,label:xs[U]}))],M.x??"",U=>z(_s(R,T,U||void 0,M.y)));q.setAttribute("aria-label",`${D(B.entry)}: across its cells`);let ot=ht([{value:"",label:"Fill the cells"},...Object.keys(ks).map(U=>({value:U,label:ks[U]}))],M.y??"",U=>z(_s(R,T,M.x,U||void 0)));ot.setAttribute("aria-label",`${D(B.entry)}: up and down in its cells`);let wt=y("div",{class:"tune-grid-align"});j(wt,"Across",q),j(wt,"Up and down",ot),C.append(wt);let st=typeof B.entry=="string"?L.facts?.[B.entry]:void 0;st&&typeof B.entry=="string"&&C.append(jt(g,A,B.entry,st)),It.append(C)}),H.append(It),W){H.append(it),b.append(H);return}if(v.items.length||H.append(y("p",{class:"tune-note"},"This box is empty. Add a piece below.")),v.held.length){let B=y("div",{class:"tune-held",role:"group","aria-label":"Waiting to be placed"});B.append(y("p",{class:"tune-slot-title"},"Waiting to be placed")),B.append(y("p",{class:"tune-note"},"These pieces don't show in the skin until you place them. Drag them from Add pieces above the preview, or use a button here."));let T=v.items.reduce((M,C)=>Math.max(M,C.cell.r+C.cell.h-1),0)+1;v.held.forEach((M,C)=>{let _=y("div",{class:"tune-held-item"});if(_.append(y("span",{class:"tune-slot-name"},D(M.entry))),M.spot){let q=y("button",{type:"button",class:"pv-btn"},`Put it where ${(pe[M.by]??"the other piece").toLowerCase()} was`);q.addEventListener("click",()=>z(kn(R,C,M.spot,v.cols))),_.append(q)}let N=y("button",{type:"button",class:"pv-btn"},"Put it in a new row");N.addEventListener("click",()=>z(kn(R,C,{c:1,w:v.cols,r:Math.min(Ee,T),h:1},v.cols))),_.append(N),_.append(Ve("trash",`Remove ${D(M.entry)}`,!1,()=>z(hi(R,C)))),B.append(_)}),H.append(B)}let rt=go.filter(B=>L.kinds.includes(B)),J=new Set([...R.list,...R.held.map(B=>B.entry)].filter(B=>typeof B=="string")),ft=Object.entries(e.parts.find(B=>B.id===e.spec().parts[g].part)?.slots??{}).flatMap(([B,T])=>B===A?[]:e.spec().parts[g].slots?.[B]??T.default),Ct=L.kinds.filter(B=>!rt.includes(B)&&!J.has(B)&&!ft.includes(B)),$t=v.items.reduce((B,T)=>Math.max(B,T.cell.r+T.cell.h-1),0)+1,Pt=B=>z(jo(R,B,{c:1,w:v.cols,r:Math.min(Ee,$t),h:1},v.cols));if(R.list.length<12&&(Ct.length||rt.length)){let B=[{value:"",label:"Add a piece\u2026"},...Ct.map(M=>({value:M,label:D(M)}))];rt.includes("fact")&&B.push({value:"fact",label:"Your own fact (any custom field)\u2026"}),rt.includes("link")&&B.push({value:"link",label:"Your own link\u2026"}),rt.includes("text")&&B.push({value:"text",label:"Your own words\u2026"});let T=ht(B,"",M=>{M==="fact"||M==="link"||M==="text"?Kt(it,M,Pt,()=>T.value=""):M&&Pt(M)});j(H,"Add",T)}if(H.append(it),!W&&!L.grid&&P.grid?.[A]){let B=y("button",{type:"button",class:"tune-slot-free"},"Back to rows");B.addEventListener("click",()=>e.change(T=>{let M=T.parts[g];delete M.grid?.[A],M.grid&&!Object.keys(M.grid).length&&delete M.grid},!0)),H.append(B)}if(P.slots?.[A]||P.grid?.[A]){let B=y("button",{type:"button",class:"tune-slot-reset"},"Back to the layout's own pieces");B.addEventListener("click",()=>e.change(T=>{let M=T.parts[g];delete M.slots?.[A],delete M.grid?.[A],M.slots&&!Object.keys(M.slots).length&&delete M.slots,M.grid&&!Object.keys(M.grid).length&&delete M.grid},!0)),H.append(B)}b.append(H)}function ne(b,g,A,L){let x=Xo("tune-nudge",b.nudge?`Nudged ${b.nudge[0]}, ${b.nudge[1]}`:"Nudge",!1);x.setAttribute("aria-label",`Nudge ${L}`);let O=(E,v)=>{let R=[...b.nudge??[0,0]];R[E]=v,R[0]||R[1]?b.nudge=R:delete b.nudge,A(g,!1)},P=E=>E?`${E>0?"+":""}${E}px`:"0";j(x,"Left and right",Tt(-te,te,1,b.nudge?.[0]??0,P,E=>O(0,E))).classList.add("tune-sub"),j(x,"Up and down",Tt(-te,te,1,b.nudge?.[1]??0,P,E=>O(1,E))).classList.add("tune-sub");let F=y("button",{type:"button",class:"pv-btn tune-small"},"No nudge");return F.addEventListener("click",()=>{delete b.nudge,A(g)}),x.append(F,y("p",{class:"tune-note"},"Nudges show on wide screens. Turn on Move things to drag pieces in the preview.")),x}function Ht(){let b=e.spec().tokens.themes[e.theme()];return b?[...wu,...vu].flatMap(g=>b[g]?[{label:Me[g],hex:b[g]}]:[]):[]}function ie(b){for(let[g,A]of Object.entries(b.pieces??{})){for(let[L,x]of Object.entries(A))x.hide&&!x.hide.length&&delete x.hide,x.labels&&!Object.keys(x.labels).length&&delete x.labels,!x.hide&&!x.labels&&delete A[L];Object.keys(A).length||delete b.pieces[g]}b.pieces&&!Object.keys(b.pieces).length&&delete b.pieces}function jt(b,g,A,L){let x=Xo("tune-slot-piece","Which facts show, and their words",!1),O=y("p",{class:"tune-note tune-slot-error",role:"alert"}),P=()=>e.spec().parts[b].pieces?.[g]?.[A]??{},F=E=>e.change(v=>{let R=v.parts[b];E(((R.pieces??={})[g]??={})[A]??={}),ie(R)});for(let E of L){let v=y("div",{class:"tune-slot-fact"}),R=mr(!P().hide?.includes(E.role),()=>{});R.setAttribute("aria-label",`Show ${E.label}`),R.addEventListener("change",()=>{let D=new Set(P().hide??[]);if(R.checked?D.delete(E.role):D.add(E.role),L.every(H=>D.has(H.role)))return R.checked=!0,void(O.textContent="Keep at least one fact. To show none, remove the piece.");O.textContent="",F(H=>H.hide=L.map(W=>W.role).filter(W=>D.has(W)))});let z=y("input",{type:"text",maxlength:"40",placeholder:E.label,"aria-label":`Words for ${E.label}`});z.value=P().labels?.[E.role]??"",z.addEventListener("change",()=>{let D=z.value.trim();if(D&&!gn(D))return void(O.textContent="Type 1 to 40 characters, with no < or >.");O.textContent="",F(H=>{let W={...H.labels??{}};D&&D!==E.label?W[E.role]=D:delete W[E.role],H.labels=W})}),v.append(R,z),x.append(v)}return x.append(O,y("p",{class:"tune-note"},"Leave the words blank to keep the layout's own.")),x}function Kt(b,g,A,L,x){if(b.replaceChildren(),b.hidden=!1,g==="text")return xe(b,A,L,x?.kind==="text"?x:void 0);if(x?.kind==="text")return;let O=y("input",{type:"text",maxlength:"40",placeholder:g==="fact"?"Hometown":"Discord"});x&&(O.value=x.label);let P=g==="fact"?y("input",{type:"number",min:"1",max:String(fn),step:"1",inputmode:"numeric",placeholder:"7"}):y("input",{type:"url",maxlength:"300",spellcheck:"false",placeholder:"https://"});x&&(P.value=x.kind==="fact"?String(x.field):x.href),g==="fact"&&(j(b,"Field number",P),b.append(y("p",{class:"tune-note"},"The number Jcink gives the field in Admin CP, Custom Profile Fields."))),j(b,g==="fact"?"Show it as":"Link words",O),g==="link"&&(j(b,"Goes to",P),b.append(y("p",{class:"tune-note"},"A full https:// address, or a board page starting with / or index.php.")));let F=g==="fact"?Jn:Qn,E=x?.style??"";j(b,"Looks like",ht([{value:"",label:"The layout's own style"},...Object.entries(F).map(([W,Y])=>({value:W,label:Y}))],E,W=>E=W));let v=y("p",{class:"tune-note tune-slot-error",role:"alert"}),R=y("button",{type:"button"},x?"Save":g==="fact"?"Add fact":"Add link"),z=y("button",{type:"button"},"Cancel"),D=()=>{b.hidden=!0,b.replaceChildren(),L()};R.addEventListener("click",()=>{let W=O.value.trim();if(!gn(W))return void(v.textContent="Type 1 to 40 characters, with no < or >.");if(g==="fact"){let Y=Number(P.value);if(!(Number.isInteger(Y)&&Y>=1&&Y<=fn))return void(v.textContent=`Type a field number from 1 to ${fn}.`);A({kind:g,field:Y,label:W,...E?{style:E}:{}})}else{let Y=P.value.trim();if(!ri(Y))return void(v.textContent="Start the address with https://, / or index.php, with no spaces or quotes.");A({kind:g,label:W,href:Y,...E?{style:E}:{}})}}),z.addEventListener("click",D);let H=y("div",{class:"tune-slot-formbuttons"});H.append(R,z),b.append(v,H),O.focus()}function xe(b,g,A,L){let x=y("textarea",{rows:"4",maxlength:String(ii),placeholder:"A line or two about your board"});L&&(x.value=L.text),j(b,"Your words",x);let O=y("p",{class:"tune-note tune-slot-error",role:"alert"}),P=y("button",{type:"button"},L?"Save":"Add words"),F=y("button",{type:"button"},"Cancel");P.addEventListener("click",()=>{let v=x.value.replace(/\r\n/g,`
`).trim();if(!si(v))return void(O.textContent=`Type 1 to ${ii} characters, with no < or >.`);g({kind:"text",text:v})}),F.addEventListener("click",()=>{b.hidden=!0,b.replaceChildren(),A()});let E=y("div",{class:"tune-slot-formbuttons"});E.append(P,F),b.append(O,E),x.focus()}function qe(b){let g=e.spec().tokens.toggle??{spot:"corner",look:"icon"},A=(L,x=!1)=>e.change(O=>L(O.tokens.toggle??={spot:"corner",look:"icon"}),x);if(j(b,"Toggle sits",ht([{value:"corner",label:"Floating in the corner"},{value:"nav",label:"In the navigation"},{value:"header",label:"In the header"},{value:"footer",label:"At the bottom of the page"}],g.spot,L=>A(x=>x.spot=L))).classList.add("tune-sub"),j(b,"Toggle shows",ht([{value:"icon",label:"Moon and sun"},{value:"words",label:"Words (Dark, Light)"},{value:"both",label:"Moon and sun with words"},{value:"custom",label:"My own emoji, word or image"}],g.look,L=>A(x=>x.look=L,!0))).classList.add("tune-sub"),g.look==="custom"){let L="An emoji, a word up to 12 letters, or an image address that starts with https://",x=y("p",{class:"tune-note"},L);for(let[O,P]of[["light","Shown in light theme"],["dark","Shown in dark theme"]]){let F=y("input",{type:"text",maxlength:"300",spellcheck:"false",placeholder:O==="light"?"\u{1F319}":"\u2600\uFE0F"});F.value=g.custom?.[O]??"",F.addEventListener("change",()=>{let E=F.value.trim();if(E&&!Zc(E)){x.textContent="That won't work. Use an emoji, a short word with no quotes or brackets, or an https:// image address.";return}x.textContent=L,A(v=>{v.custom??={},E?v.custom[O]=E:delete v.custom[O]})}),j(b,P,F).classList.add("tune-sub")}b.append(x)}b.append(y("p",{class:"tune-note"},"When the spot you pick isn't on screen (some headers hide on phones), the toggle floats in the corner instead."))}function Zt(b,g){if(c.matches)return;let A=f(b,"Layout","A layout change after purchase carries a small fee. Everything else here is free to change.");for(let L of g)Lt(A,L)}function se(b,g,A){let L=e.spec().tokens.typography,x=f(b,"Fonts","Give these spots a font of their own. The skin's main fonts are under Whole skin.",A);for(let O of g)j(x,Hc[O],$(L.spotFonts?.[O],"Keep the skin's font",P=>e.change(F=>{let E=F.tokens.typography,v={...E.spotFonts??{}};P?v[O]=P:delete v[O],Object.keys(v).length?E.spotFonts=v:delete E.spotFonts})))}function io(b,g){let A=e.spec().tokens.shape,L=f(b,"Corners","Each corner starts at the skin's roundness (Whole skin, Shape). A corner shows only where the box has a background or border.");for(let x of g){L.append(y("p",{class:"tune-sub-head"},jc[x]));let O=A.corners?.[x]??{},P=y("button",{type:"button",class:"pv-btn tune-fix"},"Use the skin's corners");for(let F of ei){let E=j(L,Wc[F],Tt(0,qc,1,O[F]??A.radiusPx,v=>`${v}px`,v=>e.change(R=>{let z=R.tokens.shape.corners??={};(z[x]??={})[F]=v})));E.classList.add("tune-corner"),O[F]===void 0&&E.classList.add("tune-unset"),E.querySelector(".tune-slider").addEventListener("input",()=>{E.classList.remove("tune-unset"),P.disabled=!1})}P.disabled=!A.corners?.[x],P.addEventListener("click",()=>e.change(F=>{let E=F.tokens.shape.corners;E&&(delete E[x],Object.keys(E).length||delete F.tokens.shape.corners)},!0)),L.append(P)}}function kr(b,g,A){let L=e.spec(),x=f(b,g==="small"?"Small pictures":Uc[g],`Anything left on "The layout's own" keeps the layout's look. Size stays with the layout.`,A),O=L.tokens.avatars?.[g]??{},P=(v,R)=>e.change(z=>{let D=z.tokens.avatars??={},H=D[g]??={};R?H[v]=R:delete H[v],Object.keys(H).length||delete D[g],Object.keys(D).length||delete z.tokens.avatars},!0),F=v=>[{value:"",label:"The layout's own"},...Object.entries(v).map(([R,z])=>({value:R,label:z}))];j(x,"Shape",ht(F(Gc),O.shape??"",v=>P("shape",v))),j(x,"Frame",ht(F(Yc),O.frame??"",v=>P("frame",v))),j(x,"Frame color",ht(F(Xc),O.frameColor??"",v=>P("frameColor",v))),j(x,"Keep in view",ht(F(Kc),O.focus??"",v=>P("focus",v)));let E=y("button",{type:"button",class:"pv-btn tune-fix"},"Use the layout's own look here");E.disabled=!L.tokens.avatars?.[g],E.addEventListener("click",()=>e.change(v=>{v.tokens.avatars&&(delete v.tokens.avatars[g],Object.keys(v.tokens.avatars).length||delete v.tokens.avatars)},!0)),x.append(E)}function Oi(b,g){let A=e.spec(),L=rd[g];if(!L.parts.includes(A.parts[L.section].part))return;let x=f(b,od[g],g==="header"?"What fills the header's box. A header photo still sits on top.":"The big picture behind the framed portrait. The framed portrait stays as it is."),O=A.tokens.covers?.[g],P=A.tokens.themes[A.tokens.themes.light?"light":"dark"],F=g==="header"?id:[...ed],E=(v,R=!1)=>e.change(z=>v(z.tokens.covers[g]),R);if(j(x,"Fill",ht([{value:"",label:"The layout's own"},...F.map(v=>({value:v,label:nd[v]}))],O?.fill??"",v=>e.change(R=>{let z=R.tokens.covers??={};if(!v)delete z[g];else{let D=z[g]??{fill:v};D.fill=v,v==="color"&&(D.color??=P.accent),v==="gradient"&&(D.gradient??={from:P.accent,to:P.background,angle:180,shape:"linear",stops:[{color:P.accent,at:0},{color:P.background,at:100}]}),z[g]=D}Object.keys(z).length||delete R.tokens.covers},!0))),!!O){if(O.fill==="image"){let v=y("input",{type:"text",inputmode:"url",placeholder:"https://",spellcheck:"false"});v.value=O.image??"";let R="Upload it to your board's File Manager, then paste its address.",z=y("p",{class:"tune-note"},R);v.addEventListener("change",()=>{let D=v.value.trim();if(D&&!/^https:\/\/[^\s"'<>()]+$/.test(D))return void(z.textContent="That address won't work. It must start with https:// and have no spaces, quotes or brackets.");z.textContent=R,E(H=>{D?H.image=D:delete H.image},!0)}),j(x,"Picture address",v),x.append(z)}if(O.fill==="field"&&x.append(y("p",{class:"tune-note"},"Each character pastes a picture address into a profile field. Pick that field under Whole skin, Custom profile fields. A blank field shows the blurred portrait.")),O.fill==="group"&&x.append(y("p",{class:"tune-note"},"Uses the colors under Whole skin, Member group colors. A group with no color there uses the text color.")),O.fill==="color"&&j(x,"Color",qo({label:"Cover color",value:O.color??P.accent,palette:Ht,onInput:v=>E(R=>R.color=v)})),O.fill==="gradient"&&O.gradient&&xi(x,O.gradient,(v,R)=>E(z=>v(z.gradient),R),Ht),O.fill==="blur"||O.fill==="field"||O.fill==="image"){let v=O.blur??(O.fill==="image"?0:24);j(x,"Blur",Tt(0,40,1,v,R=>R?`${R}px`:"Sharp",R=>E(z=>z.blur=R)))}}}let Qu={header:"Under the header",headings:"Under headings",posts:"Between posts",marks:"Marks before headings"};function ko(b,g,A,L="Ornaments"){let x=e.spec().tokens.ornament,O=f(b,L,"");if(x.family==="none"){O.append(y("p",{class:"tune-note"},"Pick an ornament style under Whole skin first."));return}let P=x.places??rr(x),F=v=>e.change(R=>{let z=structuredClone(R.tokens.ornament.places??rr(R.tokens.ornament));v(z),R.tokens.ornament.places=z}),E=(v,R,z)=>{let D=y("label",{class:"tune-check"});D.append(mr(R,z),document.createTextNode(v)),O.append(D)};for(let v of g)E(Qu[v],P[v],R=>F(z=>z[v]=R));for(let v of A)E(`Corners on ${Xm[v].toLowerCase()}`,P.corners.includes(v),R=>F(z=>{z.corners=R?[...new Set([...z.corners,v])]:z.corners.filter(D=>D!==v)}))}function tp(b){let g=e.spec(),A=e.theme(),L=f(b,"Board name","Your own words."),x=y("input",{type:"text",maxlength:"80"});x.value=g.board.name,x.addEventListener("input",()=>e.change(C=>C.board.name=x.value.trim()||"Your Board")),j(L,"Name",x);let O=y("input",{type:"text",maxlength:"160"});O.value=g.board.tagline,O.addEventListener("input",()=>e.change(C=>C.board.tagline=O.value.trim())),j(L,"Tagline",O);let P=f(b,"Themes","Both gives visitors a light and dark toggle. A visitor's own pick wins over the first theme."),F=g.tokens.themes,E=F.light&&F.dark?"both":F.light?"light":"dark";j(P,"This skin has",ht([{value:"both",label:"Light and dark, with a toggle"},{value:"light",label:"Light only"},{value:"dark",label:"Dark only"}],E,C=>e.change(_=>{let N=_.tokens.themes;for(let q of["light","dark"]){let ot=q==="light"?"dark":"light",wt=C==="both"||C===q;wt&&!N[q]&&(N[q]=o[q]??gu(N[ot],q)),!wt&&N[q]&&(o[q]=N[q],delete N[q])}N[N.defaultTheme]||(N.defaultTheme=N.light?"light":"dark")},!0))),E==="both"&&(j(P,"First theme",ht([{value:"light",label:"Light"},{value:"dark",label:"Dark"}],F.defaultTheme,C=>e.change(_=>_.tokens.themes.defaultTheme=C))),qe(P)),P.append(y("p",{class:"tune-note"},"A new theme starts from your other theme's colors, flipped. Tune it under Colors."));let v=f(b,`Colors (${A} theme)`,"Switch the view to Light or Dark to edit that theme."),R=g.tokens.themes[A],z=y("div",{class:"tune-colors"});for(let C of[...wu,...vu.filter(_=>R[_])]){let _=Gm[C],N=qo({label:Me[C],value:R[C],onInput:q=>e.change(ot=>ot.tokens.themes[A][C]=q),onOpen:()=>e.showColor?.(e.spec().tokens.themes[A][C],Ym[C]??"fill"),palette:Ht,against:()=>{let q=_&&e.spec().tokens.themes[A]?.[_];return q?{label:Me[_].toLowerCase(),hex:q}:void 0}});j(z,Me[C],N)}v.append(z),d=y("div",{class:"tune-warnings","aria-live":"polite"}),v.append(d);let D={1:"Validating",2:"Guests",3:"Members",4:"Admin",5:"Banned"},H={};try{let C=JSON.parse(localStorage.getItem("musewith-brief")??"{}");for(let _ of C.board?.groups??[])Number.isInteger(_.id)&&_.id>0&&_.id<1e3&&(H[String(_.id)]=typeof _.name=="string"?_.name.slice(0,40):"")}catch{}let W=f(b,`Member group colors (${A} theme)`,"Names of members in a group show in its color. Use the group numbers from your Admin CP.");for(let[C,_]of Object.entries(g.tokens.groupColors).sort((N,q)=>Number(N[0])-Number(q[0]))){let N=qo({label:`Group ${C}`,value:typeof _=="string"?_:_[A],onInput:st=>e.change(U=>{let gt=U.tokens.groupColors[C],lt=typeof gt=="string"?{light:gt,dark:gt}:{...gt};lt[A]=st,U.tokens.groupColors[C]=lt}),onOpen:()=>{let st=e.spec().tokens.groupColors[C];st&&e.showColor?.(typeof st=="string"?st:st[A],"text")},palette:Ht,against:()=>({label:"panels",hex:e.spec().tokens.themes[A].surface})}),q=H[C]||D[C],ot=j(W,q?`Group ${C} (${q})`:`Group ${C}`,N),wt=y("button",{type:"button",class:"pv-btn tune-small","aria-label":`Remove group ${C}`},"Remove");wt.addEventListener("click",()=>e.change(st=>delete st.tokens.groupColors[C],!0)),ot.classList.add("tune-gc"),ot.append(wt)}let Y=y("div",{class:"tune-row tune-add"}),tt=y("input",{type:"number",min:"1",max:"999",step:"1",placeholder:"Group number","aria-label":"Group number"}),it=y("button",{type:"button",class:"pv-btn"},"Add a group");it.addEventListener("click",()=>{let C=String(Math.trunc(Number(tt.value)));if(!/^[1-9]\d{0,2}$/.test(C)||C in g.tokens.groupColors)return;let _=g.tokens.themes[A].link;e.change(N=>N.tokens.groupColors[C]=_,!0)}),Y.append(tt,it),W.append(Y);let It=Object.keys(H).filter(C=>!(C in g.tokens.groupColors));if(It.length){let C=y("div",{class:"tune-row tune-add"});C.append(y("span",{class:"tune-note"},"From your brief:"));for(let _ of It){let N=y("button",{type:"button",class:"pv-btn"},H[_]?`Add ${H[_]} (${_})`:`Add group ${_}`);N.addEventListener("click",()=>e.change(q=>q.tokens.groupColors[_]=g.tokens.themes[A].link,!0)),C.append(N)}W.append(C)}let rt=f(b,"Background and panels",`What sits behind the page. The photo is shared by both themes. Gradients and panels are set for the ${A} theme.`),J=nr(g);if(j(rt,"Behind the page",ht([{value:"photo",label:"A photo"},{value:"gradient",label:"A gradient"},{value:"plain",label:"Plain color"}],J,C=>e.change(_=>{let N=_.tokens.backdrop??={kind:"plain"};if(N.kind=C,C==="gradient"&&!N.gradient){let q=ot=>{let wt=_.tokens.themes[ot]??_.tokens.themes[ot==="light"?"dark":"light"];return{from:wt.background,to:wt.surfaceAlt,angle:180,shape:"linear"}};N.gradient={light:q("light"),dark:q("dark")}}},!0))),J==="photo"||J==="plain"&&g.tokens.backdrop?.kind!=="plain"){let C=y("input",{type:"text",inputmode:"url",placeholder:"https://",spellcheck:"false"});C.value=g.images.background?.startsWith("blob:")?"":g.images.background??"";let _="Upload it to your board's File Manager, then paste its address.",N=y("p",{class:"tune-note"},_);C.addEventListener("change",()=>{let st=C.value.trim();if(st&&!/^https:\/\/[^\s"'<>()]+$/.test(st)){N.textContent="That address won't work. It must start with https:// and have no spaces, quotes or brackets.";return}N.textContent=_,e.change(U=>{st?U.images.background=st:delete U.images.background,U.tokens.backdrop&&(U.tokens.backdrop.kind="photo")},!0)}),j(rt,"Background photo",C),rt.append(N);let q=y("input",{type:"file",accept:"image/png, image/jpeg, image/webp, image/gif",class:"tune-file"});q.addEventListener("change",()=>{let st=q.files?.[0];st&&e.change(U=>{U.images.background?.startsWith("blob:")&&URL.revokeObjectURL(U.images.background),U.images.background=URL.createObjectURL(st),U.tokens.backdrop&&(U.tokens.backdrop.kind="photo")},!0)});let ot=y("label",{class:"pv-btn tune-file-btn"},"Try a picture from this device");ot.append(q);let wt=y("div",{class:"tune-row"});if(wt.append(ot),rt.append(wt),g.images.background?.startsWith("blob:")&&rt.append(y("p",{class:"tune-note"},"Showing a picture from this device, in this preview only. For your skin, upload it to your board's File Manager and paste its address above.")),g.images.background){let st=g.tokens.backgroundDim[A];j(rt,"Photo brightness",Tt(.1,1.5,.05,st.brightness,lt=>`${Math.round(lt*100)}%`,lt=>e.change(ut=>ut.tokens.backgroundDim[A].brightness=lt))),j(rt,"Photo color",Tt(0,2,.05,st.saturation,lt=>lt===0?"Gray":`${Math.round(lt*100)}%`,lt=>e.change(ut=>ut.tokens.backgroundDim[A].saturation=lt)));let U=g.tokens.backdrop?.overlay?.[A],gt=g.tokens.themes[A];if(j(rt,`Over the photo (${A} theme)`,ht([{value:"none",label:"Nothing"},{value:"color",label:"A color"},{value:"gradient",label:"A gradient"}],U?U.gradient?"gradient":"color":"none",lt=>e.change(ut=>{let vt=ut.tokens.backdrop??={kind:"photo"},zt=vt.overlay??={};if(lt==="none")delete zt[A];else{let Qt=zt[A]??{color:gt.background,strength:.4};lt==="gradient"?Qt.gradient??={from:gt.background,to:gt.text,angle:180,shape:"linear",stops:[{color:gt.background,at:0},{color:gt.text,at:100}]}:delete Qt.gradient,zt[A]=Qt}Object.keys(zt).length||delete vt.overlay},!0))),U){let lt=(ut,vt=!1)=>e.change(zt=>ut(zt.tokens.backdrop.overlay[A]),vt);U.gradient?xi(rt,U.gradient,(ut,vt)=>lt(zt=>ut(zt.gradient),vt),Ht):j(rt,"Overlay color",qo({label:"Overlay color",value:U.color,palette:Ht,onInput:ut=>lt(vt=>vt.color=ut)})),j(rt,"How strongly it covers the photo",Tt(0,1,.05,U.strength,ut=>`${Math.round(ut*100)}%`,ut=>lt(vt=>vt.strength=ut)))}}}J==="gradient"&&xi(rt,g.tokens.backdrop.gradient[A],(C,_)=>e.change(N=>C(N.tokens.backdrop.gradient[A]),_),Ht);let ft=g.tokens.panelOpacity[A];j(rt,"Cards",Tt(0,1,.05,ft.card,C=>`${Math.round(C*100)}% solid`,C=>e.change(_=>_.tokens.panelOpacity[A].card=C))),j(rt,"Large panels",Tt(0,1,.05,ft.panel,C=>`${Math.round(C*100)}% solid`,C=>e.change(_=>_.tokens.panelOpacity[A].panel=C))),rt.append(y("p",{class:"tune-note"},"Below 100% the background shows through. Readability tips under Colors update as you go."));let Ct=g.tokens.typography,$t=f(b,"Fonts and sizes","Each area can also give single spots a font of their own.");j($t,"Headings",$(Ct.headingFont,!1,C=>e.change(_=>_.tokens.typography.headingFont=C))),j($t,"Body text",$(Ct.bodyFont,!1,C=>e.change(_=>_.tokens.typography.bodyFont=C))),j($t,"Labels and buttons",$(Ct.labelFont,!0,C=>e.change(_=>{C?_.tokens.typography.labelFont=C:delete _.tokens.typography.labelFont}))),j($t,"Text size",Tt(13,20,.5,Ct.baseSizePx,C=>`${C}px`,C=>e.change(_=>_.tokens.typography.baseSizePx=C))),j($t,"Step between sizes",Tt(1.1,1.4,.01,Ct.scaleRatio,C=>C.toFixed(2),C=>e.change(_=>_.tokens.typography.scaleRatio=C))),u=y("p",{class:"tune-warn-head",role:"status"}),$t.append(u);let Pt=g.tokens.shape,B=f(b,"Shape and spacing","Each area can also shape the corners of its own boxes.");j(B,"Corner roundness",Tt(0,32,1,Pt.radiusPx,C=>`${C}px`,C=>e.change(_=>_.tokens.shape.radiusPx=C))),j(B,"Border width",Tt(0,4,.5,Pt.borderWidthPx,C=>`${C}px`,C=>e.change(_=>_.tokens.shape.borderWidthPx=C))),j(B,"Shadows",ht(["none","soft","strong"].map(C=>({value:C,label:Cn(C)})),Pt.shadow,C=>e.change(_=>_.tokens.shape.shadow=C))),j(B,"Spacing",ht([{value:"compact",label:"Compact"},{value:"cozy",label:"Cozy"},{value:"spacious",label:"Spacious"}],Pt.density,C=>e.change(_=>_.tokens.shape.density=C)));let T=g.tokens.ornament,M=f(b,"Ornaments","Each design is drawn from our own shape rules, never by AI. Each area picks where its ornaments show.");if(j(M,"Style",ht(Ts.map(C=>({value:C,label:C==="deco"?"Art Deco":Cn(C)})),T.family,C=>e.change(_=>{_.tokens.ornament.family=C,C!=="none"&&_.tokens.ornament.amount<=0&&!_.tokens.ornament.places&&(_.tokens.ornament.amount=.3)},!0))),T.family!=="none"){j(M,"Detail",Tt(0,1,.05,T.ornate??.5,N=>N<.34?"Plain":N<.67?"Medium":"Ornate",N=>e.change(q=>q.tokens.ornament.ornate=N)));let C=y("button",{type:"button",class:"pv-btn"},"Try another design");C.addEventListener("click",()=>e.change(N=>N.tokens.ornament.seed=(N.tokens.ornament.seed+1+Math.floor(Math.random()*997))%1e5));let _=y("div",{class:"tune-row"});_.append(C),M.append(_)}ko(b,["headings","marks"],[],"Ornaments on every heading"),ep(b),op(b)}function ep(b){let g=Object.entries(e.fieldRoles?.()??{}).filter(([E])=>!E.startsWith("field_"));if(!g.length)return;let A=e.spec(),L=lu(),x=f(b,"Custom profile fields","Pick the field from your board that fills each spot. A spot set to Not on my board stays out of the skin. The preview shows sample answers, so it looks the same whatever number you pick."),O=(E,v)=>e.change(R=>{v?R.fields[E]=v:delete R.fields[E]},!0);if(L.length){let E=y("button",{type:"button",class:"pv-btn"},"Match my fields by name"),v=y("p",{class:"tune-note",role:"status"});E.addEventListener("click",()=>{let z=au(Object.fromEntries(g),L);e.change(D=>{for(let[H]of g)delete D.fields[H];Object.assign(D.fields,z)},!0),v.textContent=`Matched ${Object.keys(z).length} of ${g.length} spots. Check each one below.`});let R=y("div",{class:"tune-row"});R.append(E),x.append(R,v)}else{let E=y("p",{class:"tune-note"}),v=y("a",{href:"/skin-builder/brief/"},"your brief");E.append("List your board's fields in ",v," to pick them by name. Or type each field's number from your Admin CP."),x.append(E)}for(let[E,v]of g){let R=A.fields[E],z;if(L.length){let H=[{value:"",label:"Not on my board"},...L.map(W=>({value:String(W.id),label:W.name?`Field ${W.id}: ${W.name}`:`Field ${W.id}`}))];R&&!L.some(W=>W.id===R)&&H.push({value:String(R),label:`Field ${R}`}),z=ht(H,R?String(R):"",W=>O(E,W?Number(W):null))}else{let H=y("input",{type:"number",min:"1",max:"999",step:"1",inputmode:"numeric",placeholder:"Not on my board"});H.value=R?String(R):"",H.addEventListener("change",()=>{let W=Math.trunc(Number(H.value));O(E,H.value.trim()&&W>=1&&W<=999?W:null)}),z=H}let D=j(x,bi(v.label),z);v.label!==bi(v.label)&&(D.title=v.label)}let P=y("button",{type:"button",class:"pv-btn"},"Download field sheet");P.addEventListener("click",()=>{let E=e.spec(),v=du(E.skinName,cu(e.fieldRoles?.()??{},E.fields)),R=y("a",{href:URL.createObjectURL(new Blob([v],{type:"text/html"})),download:`${E.skinName.replace(/[^\w -]+/g,"").trim()||"skin"} field sheet.html`});document.body.append(R),R.click(),R.remove(),setTimeout(()=>URL.revokeObjectURL(R.href),1e3)});let F=y("div",{class:"tune-row"});F.append(P),x.append(F)}function op(b){let g=e.spec().tokens.buttons??{},A=f(b,"Buttons","Each button can show its words, an emoji, or both. Paste or type any emoji. Emoji-only buttons keep their words for screen readers."),L=(x,O,P=!1)=>e.change(F=>{let E=F.tokens.buttons??={},v=E[x]??{show:"words"};O(v),v.show==="words"&&!v.words&&!v.emoji?delete E[x]:E[x]=v,Object.keys(E).length||delete F.tokens.buttons},P);for(let[x,O]of[["large","Topic and forum buttons"],["small","Post buttons"]]){A.append(y("p",{class:"tune-subhead"},O));for(let P of oi.filter(F=>No[F].size===x)){let F=g[P],E=No[P].label;j(A,E,ht(Object.keys(ys).map(R=>({value:R,label:ys[R]})),F?.show??"words",R=>L(P,z=>z.show=R,!0)));let v=F?.show??"words";if(v!=="emoji"){let R=y("input",{type:"text",maxlength:String(Jc),placeholder:E});R.value=F?.words??"",R.addEventListener("change",()=>{let z=R.value.trim().replace(/[<>]/g,"");R.value=z,L(P,D=>{z&&z!==E?D.words=z:delete D.words})}),j(A,"Words",R).classList.add("tune-sub")}if(v!=="words"){let R=y("p",{class:"tune-note"}),z=y("input",{type:"text",maxlength:"12",spellcheck:"false"});z.value=F?.emoji??"",z.addEventListener("change",()=>{let H=z.value.trim();if(H&&!ni(H)){R.textContent="That won't work. Use one emoji or a few characters, with no spaces, quotes or brackets.";return}R.textContent=H?"":"Add an emoji. Until then the button shows its words.",L(P,W=>{H?W.emoji=H:delete W.emoji})}),F?.emoji||(R.textContent="Add an emoji. Until then the button shows its words.");let D=j(A,"Emoji",z);D.classList.add("tune-sub"),R.id=`${z.id}-note`,z.setAttribute("aria-describedby",R.id),D.after(R)}}}}function np(b){Zt(b,["header","navigation"]),se(b,["board","nav"]),io(b,["header","navigation"]),Oi(b,"header"),ko(b,["header"],[])}function rp(b){let g=e.spec().tokens.forumImages;Zt(b,["index","boardStats"]),se(b,["category","forum"],"forum titles on the Topic list too");let A=f(b,"Forum images","Admins paste an image into each forum's description.");j(A,"Style",ht([{value:"auto",label:"The layout's own style"},{value:"none",label:"None"},{value:"thumbnail",label:"Thumbnail"},{value:"banner",label:"Banner"},{value:"tile",label:"Tile"}],g.style,x=>e.change(O=>O.tokens.forumImages.style=x))),j(A,"Shape",ht([{value:"auto",label:"Fit the style"},{value:"wide",label:"Wide"},{value:"landscape",label:"Landscape"},{value:"square",label:"Square"}],g.shape,x=>e.change(O=>O.tokens.forumImages.shape=x))),!!e.parts.find(x=>x.id===e.spec().parts.index.part)?.slots?.row?.grid?A.append(y("p",{class:"tune-note"},"This forum layout places its image as a piece: drag the Forum image piece in the preview, or set its cells under Index.")):j(A,"Where it sits",ht([{value:"auto",label:"The layout's own spot"},{value:"top",label:"Top"},{value:"left",label:"Left"},{value:"right",label:"Right"},{value:"alternate",label:"Left and right, taking turns"},{value:"center",label:"Center, under the description"},{value:"bottom",label:"Bottom"},{value:"behind",label:"Behind the words"}],g.place??"auto",x=>e.change(O=>O.tokens.forumImages.place=x))),j(A,"Keep in view",ht(["top","center","bottom"].map(x=>({value:x,label:Cn(x)})),g.focus,x=>e.change(O=>O.tokens.forumImages.focus=x))),io(b,["category","forum","stats"]),kr(b,"small","Header and menu, Topic list, Posts"),ko(b,[],["forums","stats"])}function ip(b){Zt(b,["topicList"]),se(b,["topic"]),io(b,["topic"]),ko(b,[],["topics"])}function sp(b){Zt(b,["postRow"]),se(b,["postname","posttext"]),io(b,["post","miniprofile"]),kr(b,"post"),Oi(b,"post"),ko(b,["posts"],["posts"])}function ap(b){Zt(b,["profile"]),se(b,["profilename"]),io(b,["profile"]),kr(b,"profile"),Oi(b,"profile"),ko(b,[],["profile"])}function lp(b){Zt(b,["memberList"]),se(b,["membername"]),io(b,["member"]),kr(b,"member"),ko(b,[],["members"])}let _i={skin:tp,header:np,index:rp,topics:ip,posts:sp,profile:ap,members:lp};function Jo(){let b=t.scrollTop,g=window.scrollY;t.style.minHeight=`${t.offsetHeight}px`;let A=()=>{t.scrollTop=b,Math.abs(window.scrollY-g)>1&&window.scrollTo(window.scrollX,g)};requestAnimationFrame(()=>{A(),requestAnimationFrame(()=>{A(),t.style.minHeight=""})}),t.textContent="",d=null,u=null,p=null;let L=y("div",{class:"tune-head"});L.append(y("h2",{},"Fine-tune")),t.append(L),t.append(dp());let x=e.picked?.();if(x&&x.address!==i){i=x.address;let O=(x.piece??x.address).split(/[.@/]/)[0],P=bu[O];P&&P!==r&&(r=P,s.add(P))}if(x||(i=""),x&&X(t,x),c.matches&&t.append(y("p",{class:"tune-note tune-phone"},"On a phone you can change colors, fonts, sizes, pictures, words and other looks. Layouts, pieces and moving things need a tablet or computer. Your layout stays as it is.")),l.matches){let O=Ft("wa-tab-group",{class:"tune-tabs",active:r,"aria-label":"Areas of the skin"}),P=y("div");for(let[F,E]of Object.entries(Yo)){O.append(Ft("wa-tab",{slot:"nav",panel:F},E));let v=Ft("wa-tab-panel",{name:F});F===r&&(P=y("div",{class:"tune-area",id:"tune-area","data-area":F}),v.append(P)),O.append(v)}O.addEventListener("wa-tab-show",F=>{let E=F.detail?.name;!E||E===r||!(E in Yo)||(r=E,zi(E),setTimeout(()=>{Jo(),t.querySelector(`wa-tab[panel="${E}"]`)?.focus()}))}),t.append(O),_i[r](P),a.add(r)}else for(let[O,P]of Object.entries(Yo)){let F=Xo("tune-area-fold",P,s.has(O),R=>{R?(s.add(O),zi(O)):s.delete(O)});F.setAttribute("appearance","outlined");let E=y("div",{class:"tune-area","data-area":O});F.append(E),t.append(F);let v=r;r=O,_i[O](E),a.add(O),r=v}et()}let En=[],so="",cp={colour:"color",radius:"corner",rounded:"corner",round:"corner",typeface:"font",bold:"weight",padding:"room",margin:"room",avatar:"picture",portrait:"picture",photo:"picture",nav:"menu",navigation:"menu",divider:"ornament",toggle:"switch"};function ia(b){for(let g=b.previousElementSibling;g;g=g.previousElementSibling)if(g.classList.contains("tune-sub-head"))return`${g.textContent}: ${b.dataset.find}`.trim();return(b.dataset.find??"").trim()}function sa(){let b={open:new Set(n),area:r,warnBox:d,floorBox:u},g=[];for(let A of Object.keys(Yo)){let L=y("div");r=A;try{_i[A](L)}catch{continue}for(let x of L.querySelectorAll("wa-details.tune-group")){let O=x.getAttribute("summary")??"";g.push({area:A,group:O,label:""});for(let P of x.querySelectorAll(".tune-row[data-find]")){let F=ia(P);F&&!g.some(E=>E.area===A&&E.group===O&&E.label===F)&&g.push({area:A,group:O,label:F})}}}n.clear();for(let A of b.open)n.add(A);r=b.area,d=b.warnBox,u=b.floorBox,En=g}function aa(b){let g=b.toLowerCase().split(/\s+/).filter(Boolean).map(L=>cp[L]??L);if(!g.length)return[];let A=En.map(L=>{let x=`${L.label} ${L.group} ${Yo[L.area]}`.toLowerCase();if(!g.every(P=>x.includes(P)))return null;let O=(L.label||L.group).toLowerCase();return{f:L,score:g.every(P=>O.includes(P))?L.label?1:0:2}}).filter(L=>!!L);return A.sort((L,x)=>L.score-x.score),A.slice(0,12).map(L=>L.f)}function la(b){r=b.area,s.add(b.area),n.add(`${b.area}:${b.group}`),so="",zi(b.area),Jo(),setTimeout(()=>{let g=[...t.querySelectorAll(`.tune-area[data-area="${b.area}"] wa-details.tune-group`)].find(L=>L.getAttribute("summary")===b.group);if(!g)return;g.open=!0;let A=b.label&&[...g.querySelectorAll(".tune-row[data-find]")].find(L=>ia(L)===b.label)||g;A.scrollIntoView({block:"center",behavior:document.body.classList.contains("pv-calm")?"auto":"smooth"}),A.classList.add("tune-found"),setTimeout(()=>A.classList.remove("tune-found"),2400),A.querySelector("input, select, wa-select, wa-slider, wa-switch, button")?.focus({preventScroll:!0})},80)}function dp(){let b=y("div",{class:"tune-search",role:"search"}),g=y("input",{type:"search",placeholder:"Find a setting: font, corners, buttons\u2026","aria-label":"Find a setting",autocomplete:"off","aria-controls":"tune-search-results"});g.value=so;let A=y("div",{class:"tune-search-results",id:"tune-search-results",role:"group","aria-label":"Settings found"}),L=()=>{if(A.textContent="",!so.trim())return;let x=aa(so);if(!x.length){A.append(y("p",{class:"tune-note"},"No setting by that name. Try another word, like color, font or corners."));return}for(let O of x){let P=y("button",{type:"button",class:"tune-search-hit"});P.append(y("span",{class:"tune-search-name"},O.label||O.group),y("span",{class:"tune-search-where"},O.label?`${Yo[O.area]} \u203A ${O.group}`:Yo[O.area])),P.addEventListener("click",()=>la(O)),P.addEventListener("keydown",F=>{let E=[...A.querySelectorAll(".tune-search-hit")],v=E.indexOf(P);if(F.key==="ArrowDown")(E[v+1]??E[0])?.focus();else if(F.key==="ArrowUp")(v===0?g:E[v-1])?.focus();else if(F.key==="Escape")g.focus();else return;F.preventDefault()}),A.append(P)}};return g.addEventListener("focus",()=>{En=[],setTimeout(()=>{En.length||sa(),L()})}),g.addEventListener("input",()=>{so=g.value,En.length||sa(),L()}),g.addEventListener("keydown",x=>{if(x.key==="Enter"){let O=aa(so)[0];O&&la(O),x.preventDefault()}else x.key==="ArrowDown"?(A.querySelector(".tune-search-hit")?.focus(),x.preventDefault()):x.key==="Escape"&&so&&(so="",g.value="",L(),x.preventDefault())}),b.append(g,A),b}function zi(b){let g=Um[b];g&&e.showPage?.(g)}return{refresh:et,redraw:Jo,customPiece:(b,g,A,L)=>Kt(b,g,A,L)}}var Jm="<svg xmlns='http://www.w3.org/2000/svg' width='260' height='160'><text x='10' y='90' transform='rotate(-24 130 80)' font-family='sans-serif' font-size='18' fill='rgba(128,128,128,0.16)'>MuseWith preview</text></svg>",Qm=`<style>
html::after{content:"";position:fixed;inset:0;z-index:2147483647;pointer-events:none;background-image:url("data:image/svg+xml,${encodeURIComponent(Jm)}");}
body{-webkit-user-select:none;user-select:none;}
</style>`,fr=t=>'<script>(function(){["contextmenu","copy","cut","dragstart"].forEach(function(t){document.addEventListener(t,function(e){e.preventDefault()},true)});document.addEventListener("keydown",function(e){var k=e.key.toLowerCase();if((e.ctrlKey||e.metaKey)&&(k==="z"||k==="y")){e.preventDefault();parent.postMessage({mwKey:{key:e.key,ctrlKey:e.ctrlKey,metaKey:e.metaKey,shiftKey:e.shiftKey}},"*")}},true);'+nf+ef+`var m=${JSON.stringify(t)};if(m)addEventListener("load",function(){var e=document.documentElement;for(var i=0;i<m.path.length&&e;i++)e=e.children[m.path[i]];if(!e)return;if(e===document.documentElement)scrollTo(0,m.top);else e.scrollTop=m.top;});var t;document.addEventListener("scroll",function(ev){var el=ev.target===document?document.documentElement:ev.target;clearTimeout(t);t=setTimeout(function(){var p=[],e=el;while(e&&e!==document.documentElement){p.unshift([].indexOf.call(e.parentElement.children,e));e=e.parentElement;}parent.postMessage({mwScroll:{path:p,top:el===document.documentElement?scrollY:el.scrollTop}},"*")},100)},true);})();<\/script>`,tf="@keyframes mwpvhl{0%,100%{outline-color:rgba(255,46,136,.95)}50%{outline-color:rgba(255,46,136,.25)}}.mw-pv-hl{outline:3px solid #ff2e88!important;outline-offset:2px!important;animation:mwpvhl .7s ease-in-out 4}",ef=`addEventListener("message",function(e){var f=e.data&&e.data.mwFind;if(e.source!==parent||!f||typeof f.hex!=="string")return;var n=parseInt(f.hex.slice(1),16),want="rgb("+(n>>16&255)+", "+(n>>8&255)+", "+(n&255)+")",hits=[];document.querySelectorAll(".mw-pv-hl").forEach(function(x){x.classList.remove("mw-pv-hl")});var all=document.body.getElementsByTagName("*");for(var i=0;i<all.length&&hits.length<60;i++){var el=all[i],cs=getComputedStyle(el);if(cs.display==="none"||cs.visibility==="hidden")continue;var r=el.getBoundingClientRect();if(r.width<2||r.height<2)continue;var ok=false;if(f.kind==="text"){if(cs.color===want){for(var c=el.firstChild;c;c=c.nextSibling)if(c.nodeType===3&&c.textContent.trim()){ok=true;break}}}else if(f.kind==="line"){ok=["Top","Right","Bottom","Left"].some(function(s){return parseFloat(cs["border"+s+"Width"])>0&&cs["border"+s+"Color"]===want})}else ok=cs.backgroundColor===want&&!hits.some(function(h){return h.contains(el)});if(ok)hits.push(el);}if(!document.getElementById("mw-pv-hlcss")){var st=document.createElement("style");st.id="mw-pv-hlcss";st.textContent=${JSON.stringify(tf)};document.head.appendChild(st);}hits.forEach(function(h){h.classList.add("mw-pv-hl")});if(hits[0])hits[0].scrollIntoView({block:"center",behavior:"smooth"});setTimeout(function(){hits.forEach(function(h){h.classList.remove("mw-pv-hl")})},3000);parent.postMessage({mwFound:hits.length},"*");});`,of="This link works on your real board. The preview shows five sample pages: Index, Forum, Topic, Profile and Member list.",nf=`function note(y){var n=document.getElementById("mw-pv-note");if(!n){n=document.createElement("div");n.id="mw-pv-note";n.setAttribute("role","status");n.style.cssText="position:fixed;left:50%;transform:translateX(-50%);z-index:2147483647;max-width:min(92vw,420px);padding:12px 16px;border-radius:8px;background:#1f2a2e;color:#fff;font:15px/1.45 system-ui,sans-serif;box-shadow:0 6px 24px rgba(0,0,0,.3);pointer-events:none;transition:opacity .3s";document.body.appendChild(n);}n.style.top=Math.max(8,Math.min(innerHeight-130,(y||0)+18))+"px";n.textContent=${JSON.stringify(of)};n.style.opacity="1";clearTimeout(n.t);n.t=setTimeout(function(){n.style.opacity="0"},3500);}function page(h){var u;try{u=new URL(h,"https://board.example/")}catch(x){return null}var path=u.pathname;if(!(path.slice(-9)==="index.php"||path.slice(-1)==="/"))return null;var q=u.searchParams,act=q.get("act");if(q.get("showforum"))return"forum";if(q.get("showtopic"))return"topic";if(q.get("showuser"))return"profile";if(act==="Members")return"members";if(!act||act==="idx")return"index";return null;}document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("a[href]");if(!a)return;var h=(a.getAttribute("href")||"").trim(),t=h.toLowerCase();if(!t||t.charAt(0)==="#"||t.indexOf("javascript:")===0)return;e.preventDefault();var p=page(h);if(p)parent.postMessage({mwGo:p},"*");else note(e.clientY);},true);document.addEventListener("submit",function(e){e.preventDefault();var r=e.target.getBoundingClientRect();note(r.bottom);},true);`,rf="<style>[data-mw-move]{outline:2px dashed #e0603f;outline-offset:4px;cursor:move;touch-action:none}[data-mw-move]:focus-visible{outline-style:solid}</style>",sf='(function(){var drag=null;function place(el,x,y){var X=(x*100).toFixed(1)+"%",Y=(y*100).toFixed(1)+"%";el.style.position="absolute";el.style.left="calc(16px + (100% - 32px) * "+x+")";el.style.top="calc(16px + (100% - 32px) * "+y+")";el.style.transform="translate(-"+X+",-"+Y+")";el.style.margin="0";}function where(el){var a=el.offsetParent||document.body,ar=a.getBoundingClientRect(),r=el.getBoundingClientRect(),w=ar.width-r.width-32,h=ar.height-r.height-32;return{x:w>0?Math.min(1,Math.max(0,(r.left-ar.left-16)/w)):0.5,y:h>0?Math.min(1,Math.max(0,(r.top-ar.top-16)/h)):0.5,a:ar,w:w,h:h,r:r};}function send(el,x,y){parent.postMessage({mwMove:{id:el.getAttribute("data-mw-move"),x:Math.round(x*100)/100,y:Math.round(y*100)/100}},"*");}document.querySelectorAll("[data-mw-move]").forEach(function(el){el.tabIndex=0;el.setAttribute("role","group");el.setAttribute("aria-label","Movable box. Drag it, or use the arrow keys.");el.addEventListener("keydown",function(e){var k={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(!k)return;e.preventDefault();var p=where(el),st=e.shiftKey?0.1:0.02,x=Math.min(1,Math.max(0,p.x+k[0]*st)),y=Math.min(1,Math.max(0,p.y+k[1]*st));place(el,x,y);send(el,x,y);});});document.addEventListener("pointerdown",function(e){var el=e.target.closest&&e.target.closest("[data-mw-move]");if(!el)return;e.preventDefault();var p=where(el);drag={el:el,sx:e.clientX,sy:e.clientY,p:p,x:p.x,y:p.y};el.setPointerCapture(e.pointerId);},true);document.addEventListener("pointermove",function(e){if(!drag)return;var p=drag.p,x=p.w>0?Math.min(1,Math.max(0,(p.r.left-p.a.left-16+e.clientX-drag.sx)/p.w)):0.5,y=p.h>0?Math.min(1,Math.max(0,(p.r.top-p.a.top-16+e.clientY-drag.sy)/p.h)):0.5;drag.x=x;drag.y=y;place(drag.el,x,y);},true);document.addEventListener("pointerup",function(){if(!drag)return;var d=drag;drag=null;if(d.x!==d.p.x||d.y!==d.p.y)send(d.el,d.x,d.y);},true);document.addEventListener("click",function(e){if(e.target.closest&&e.target.closest("[data-mw-move]")){e.preventDefault();e.stopImmediatePropagation();}},true);})();',af="<style>[data-mw-piece]{outline:1px dashed #2f6fd0;outline-offset:2px;cursor:grab;touch-action:none}[data-mw-piece]:focus-visible{outline:2px solid #2f6fd0}[data-mw-piece].mw-pv-drop{outline:2px solid #2f6fd0}</style>",lf='(function(){var drag=null,over=null;function id(el){return el.getAttribute("data-mw-piece")}function spot(v){var s=v.slice(0,v.indexOf("."));return s==="navigation"?"header":s}function send(m){parent.postMessage({mwPiece:m},"*")}function zone(t,x,y){var r=t.getBoundingClientRect();if(y<r.top+r.height/4)return"above";if(y>r.bottom-r.height/4)return"below";return x<r.left+r.width/2?"before":"after"}function target(x,y){var e=document.elementFromPoint(x,y),t=e&&e.closest&&e.closest("[data-mw-piece]");return t&&drag&&t!==drag.el&&spot(id(t))===spot(id(drag.el))&&id(t)!==id(drag.el)&&mwTakes(drag.el,t)?t:null}document.querySelectorAll("[data-mw-piece]").forEach(function(el){el.tabIndex=0;el.setAttribute("role","group");el.setAttribute("aria-label","Piece you can move. Drag it, or use the arrow keys. Alt and an arrow key moves it a row or a place.");el.addEventListener("keydown",function(e){var k={ArrowLeft:[-1,0,"left"],ArrowRight:[1,0,"right"],ArrowUp:[0,-1,"up"],ArrowDown:[0,1,"down"]}[e.key];if(!k||e.target!==el)return;e.preventDefault();e.stopPropagation();if(e.altKey)send({id:id(el),move:k[2]});else{var st=e.shiftKey?10:2;send({id:id(el),dx:k[0]*st,dy:k[1]*st});}});});document.addEventListener("pointerdown",function(e){var el=e.target.closest&&e.target.closest("[data-mw-piece]");if(!el)return;e.preventDefault();e.stopImmediatePropagation();drag={el:el,sx:e.clientX,sy:e.clientY,dx:0,dy:0,tray:false};el.style.pointerEvents="none";el.style.zIndex="50";},true);document.addEventListener("pointermove",function(e){if(!drag)return;e.stopImmediatePropagation();drag.dx=e.clientX-drag.sx;drag.dy=e.clientY-drag.sy;if(!drag.tray&&(Math.abs(drag.dx)>6||Math.abs(drag.dy)>6)){drag.tray=true;mwTrayShow(id(drag.el),drag.el.getAttribute("data-mw-kind"));}mwTrayAt(e.clientX,e.clientY);drag.el.style.translate="calc(var(--mw-nx, 0px) + "+drag.dx+"px) calc(var(--mw-ny, 0px) + "+drag.dy+"px)";var t=target(e.clientX,e.clientY);if(over&&over!==t)over.classList.remove("mw-pv-drop");if(t)t.classList.add("mw-pv-drop");over=t;},true);document.addEventListener("pointerup",function(e){if(!drag)return;e.stopImmediatePropagation();var d=drag,t=target(e.clientX,e.clientY),ts=mwTrayAt(e.clientX,e.clientY);mwTrayHide();drag=null;if(over)over.classList.remove("mw-pv-drop");over=null;d.el.style.pointerEvents="";d.el.style.zIndex="";if(t)send({id:id(d.el),to:id(t),where:zone(t,e.clientX,e.clientY)});else if(ts)send({id:id(d.el),toSlot:ts});else if(Math.abs(d.dx)>2||Math.abs(d.dy)>2)send({id:id(d.el),dx:Math.round(d.dx),dy:Math.round(d.dy)});else d.el.style.translate="";},true);document.addEventListener("click",function(e){if(e.target.closest&&e.target.closest("[data-mw-piece]")){e.preventDefault();e.stopImmediatePropagation();}},true);})();',xu="<style>[data-mw-piece].mw-pv-hover{outline:1px dashed #2f6fd0;outline-offset:2px}[data-mw-piece].mw-pv-drop{outline:2px solid #2f6fd0;outline-offset:2px}#mw-pv-grip{position:fixed;z-index:2147483646;display:none;width:22px;height:22px;border-radius:6px;background:#2f6fd0;color:#fff;font:700 14px/22px system-ui,sans-serif;text-align:center;cursor:grab;touch-action:none;box-shadow:0 2px 6px rgba(0,0,0,.3);user-select:none}#mw-pv-grip:active{cursor:grabbing}#mw-pv-tab{position:fixed;z-index:2147483646;display:none;padding:2px 10px;border-radius:999px;background:#2f6fd0;color:#fff;font:600 12px/20px system-ui,sans-serif;white-space:nowrap;cursor:grab;touch-action:none;box-shadow:0 2px 6px rgba(0,0,0,.3);user-select:none}#mw-pv-trash{position:fixed;z-index:2147483646;display:none;width:24px;height:24px;border-radius:6px;background:#b3261e;color:#fff;cursor:pointer;box-shadow:0 2px 6px rgba(0,0,0,.3);user-select:none;align-items:center;justify-content:center}#mw-pv-trash:hover{background:#8c1d18}#mw-pv-trash svg{width:16px;height:16px;display:block}#mw-pv-size{position:fixed;z-index:2147483646;display:none;width:22px;height:22px;border-radius:6px;background:#2f6fd0;color:#fff;font:700 14px/22px system-ui,sans-serif;text-align:center;cursor:nwse-resize;touch-action:none;box-shadow:0 2px 6px rgba(0,0,0,.3);user-select:none}</style>",ku=`(function(){var g=document.createElement("div"),cur=null,drag=null,over=null;g.id="mw-pv-grip";g.textContent="\u283F";g.title="Drag to move this piece";g.setAttribute("aria-hidden","true");document.body.appendChild(g);var sz=document.createElement("div");sz.id="mw-pv-size";sz.textContent="\u21F2";sz.title="Drag to make this piece wider or taller";sz.setAttribute("aria-hidden","true");document.body.appendChild(sz);var tr=document.createElement("div");tr.id="mw-pv-trash";tr.setAttribute("role","button");tr.innerHTML='<svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"><path d="M216 48h-40v-8a24 24 0 0 0-24-24h-48a24 24 0 0 0-24 24v8H40a8 8 0 0 0 0 16h8v144a16 16 0 0 0 16 16h128a16 16 0 0 0 16-16V64h8a8 8 0 0 0 0-16ZM96 40a8 8 0 0 1 8-8h48a8 8 0 0 1 8 8v8H96Zm96 168H64V64h128Zm-80-104v64a8 8 0 0 1-16 0v-64a8 8 0 0 1 16 0Zm48 0v64a8 8 0 0 1-16 0v-64a8 8 0 0 1 16 0Z"/></svg>';document.body.appendChild(tr);tr.addEventListener("pointerdown",function(e){e.stopPropagation();e.preventDefault()},true);tr.addEventListener("click",function(e){e.stopPropagation();e.preventDefault();var v=cur&&id(cur);show(null);if(v)parent.postMessage({mwRemove:{id:v}},"*")},true);var tb=document.createElement("div"),gcur=null;tb.id="mw-pv-tab";tb.setAttribute("aria-hidden","true");document.body.appendChild(tb);function id(el){return el.getAttribute("data-mw-piece")}function sec(v){var s=v.slice(0,v.indexOf("."));return s==="navigation"?"header":s}function show(el){if(cur&&cur!==el)cur.classList.remove("mw-pv-hover");if(gcur&&gcur!==el)gcur.classList.remove("mw-pv-hover");cur=el;if(!el){g.style.display="none";sz.style.display="none";tb.style.display="none";tr.style.display="none";gcur=null;return}el.classList.add("mw-pv-hover");var r=vis(el);g.style.left=r.left+2+"px";g.style.top=r.top+2+"px";g.style.display="block";tr.title="Take out "+nm(el)+" (it waits in Add pieces)";tr.setAttribute("aria-label",tr.title);tr.style.left=Math.max(r.left+28,r.right-26)+"px";tr.style.top=r.top+2+"px";tr.style.display="flex";gcur=null;for(var x=el;x;x=x.parentElement&&x.parentElement.closest("[data-mw-piece]")){if(mwInGrid(x)&&mwGridGeo(x.parentElement)){gcur=x;break}}if(gcur){var q=vis(gcur);sz.style.left=Math.max(q.left+28,q.right-24)+"px";sz.style.top=Math.max(q.top+2,q.bottom-24)+"px";sz.style.display="block";sz.title="Drag to make "+nm(gcur)+" bigger or smaller"}else sz.style.display="none";if(gcur&&gcur!==el){var q2=vis(gcur);tb.textContent="\u283F "+nm(gcur);tb.title="Drag to move "+nm(gcur);tb.style.display="block";tb.style.left=Math.min(q2.right-tb.offsetWidth-4,Math.max(q2.left+30,q2.left+(q2.right-q2.left-tb.offsetWidth)/2))+"px";tb.style.top=Math.max(2,q2.top-12)+"px";gcur.classList.add("mw-pv-hover")}else tb.style.display="none";}function nm(x){var k=x.getAttribute("data-mw-kind");return typeof KN!=="undefined"&&KN[k]?KN[k]:"this box"}function vis(el){var r=el.getBoundingClientRect(),L=r.left,T=r.top,R=r.right,B=r.bottom;for(var a=el.parentElement;a&&a!==document.documentElement;a=a.parentElement){var o=getComputedStyle(a).overflow;if(o!=="visible"){var q=a.getBoundingClientRect();L=Math.max(L,q.left);T=Math.max(T,q.top);R=Math.min(R,q.right);B=Math.min(B,q.bottom)}}L=Math.max(2,Math.min(L,innerWidth-50));T=Math.max(2,Math.min(T,innerHeight-50));R=Math.min(innerWidth-2,Math.max(R,L+48));B=Math.min(innerHeight-2,Math.max(B,T+48));return{left:L,top:T,right:R,bottom:B}}function zone(t,x,y){var r=t.getBoundingClientRect();if(y<r.top+r.height/4)return"above";if(y>r.bottom-r.height/4)return"below";return x<r.left+r.width/2?"before":"after"}function target(x,y){var e=document.elementFromPoint(x,y),t=e&&e.closest&&e.closest("[data-mw-piece]");return t&&drag&&t!==drag.el&&sec(id(t))===sec(id(drag.el))&&mwTakes(drag.el,t)?t:null}function area(el){var w=el.getBoundingClientRect().width;for(var a=el.parentElement;a&&a!==document.body;a=a.parentElement){var copies=a.querySelectorAll("[data-mw-piece]");for(var i=0;i<copies.length;i++)if(copies[i]!==el&&id(copies[i])===id(el))return null;if(a.getBoundingClientRect().width>w+24)return a}return null}var guide=null;function guideHide(){if(guide){guide.remove();guide=null}}function outer(el){var m=el&&el.closest&&el.closest("[data-mw-move]");return m&&m.offsetParent?{box:m,area:m.offsetParent}:null}function inside(r,x,y,pad){return x>=r.left&&x<=r.right&&y>=r.top-pad&&y<=r.bottom+pad}function third(r,x){var t=(x-r.left)/r.width;return t<1/3?"start":t>2/3?"end":"center"}function side(x,y){if(!drag)return null;if(drag.area){var r=drag.area.getBoundingClientRect();if(inside(r,x,y,drag.out?0:40))return{side:third(r,x),r:r,whole:false}}if(drag.out&&!mwSpots.some(function(d){var q=d.getBoundingClientRect();return x>=q.left&&x<=q.right&&y>=q.top&&y<=q.bottom})){var b=drag.out.box.getBoundingClientRect(),o=drag.out.area.getBoundingClientRect();if(inside(o,x,y,0)&&!inside(b,x,y,0))return{side:third(o,x),r:o,whole:true}}return null}function guideAt(x,y){var s=side(x,y);if(!s){guideHide();return null}var r=s.r,key=s.whole?"w":"p";if(guide&&guide.getAttribute("data-k")!==key)guideHide();if(!guide){guide=document.createElement("div");guide.id="mw-pv-guide";guide.setAttribute("data-k",key);guide.style.cssText="position:fixed;z-index:2147483645;display:flex;pointer-events:none;outline:2px dashed #2f6fd0;border-radius:6px;font:600 13px/1.2 system-ui,sans-serif;color:#fff";var words=s.whole?[["start","Move the whole box left"],["center","Whole box to the center"],["end","Move the whole box right"]]:[["start","Line up left"],["center","Center"],["end","Line up right"]];words.forEach(function(b){var d=document.createElement("div");d.setAttribute("data-side",b[0]);d.textContent=b[1];d.style.cssText="flex:1;display:flex;align-items:flex-start;justify-content:center;text-align:center;padding:4px 6px 0;background:rgba(47,111,208,.12)";guide.appendChild(d)});document.body.appendChild(guide)}guide.style.left=r.left+"px";guide.style.top=r.top+"px";guide.style.width=r.width+"px";guide.style.height=Math.max(28,r.height)+"px";[].forEach.call(guide.children,function(d){var on=d.getAttribute("data-side")===s.side;d.style.background=on?"rgba(47,111,208,.55)":"rgba(47,111,208,.12)";d.style.textShadow=on?"none":"0 0 3px #000"});return s}function boxY(o){var a=o.area.getBoundingClientRect(),r=o.box.getBoundingClientRect(),h=a.height-r.height-32;return h>0?Math.min(1,Math.max(0,Math.round((r.top-a.top-16)/h*100)/100)):0.5}document.addEventListener("pointermove",function(e){if(drag||rs)return;if(e.target===g||e.target===sz||e.target===tb||tr.contains(e.target))return;var el=e.target.closest&&e.target.closest("[data-mw-piece]");if(el!==cur)show(el);},true);document.addEventListener("scroll",function(){if(!drag&&!rs)show(null)},true);function gridFor(x,y){if(!drag)return null;x+=drag.ox;y+=drag.oy;if(drag.area&&inside(drag.area.getBoundingClientRect(),x,y,0))return null;var geo=mwGridAt(x,y,drag.el.getAttribute("data-mw-kind"),drag.el);if(!geo)return null;var mine=geo.g===drag.el.parentElement,c=mine?mwCellOf(drag.el):null,w=c?c.w:Math.max(1,Math.round(drag.w/((geo.xs[0][1]-geo.xs[0][0])||1))),h=c?c.h:1;var cell=mwSnap(geo,x,y,w,h,mine?drag.grab:null);if(mwFree(geo,x,y,drag.el))cell=mwFit(geo,x,y,cell,drag.el);return{geo:geo,cell:cell}}function down(e,el){if(!el)return;e.preventDefault();tr.style.display="none";var inG=mwInGrid(el),init=null,ox=0,oy=0;if(!inG&&innerWidth>600){var r0=el.getBoundingClientRect();init=mwMakeGrid(el);if(init){inG=true;var r1=el.getBoundingClientRect();ox=r1.left-r0.left;oy=r1.top-r0.top;e={clientX:e.clientX+ox,clientY:e.clientY+oy,pointerId:e.pointerId}}}drag={el:el,sx:e.clientX,sy:e.clientY,ox:ox,oy:oy,w:el.getBoundingClientRect().width,area:inG?null:area(el),out:inG?null:outer(el),grab:null,init:init};if(drag.out&&drag.area&&!drag.out.box.contains(drag.area))drag.area=null;if(inG){var geo=mwGridGeo(el.parentElement),c=mwCellOf(el);if(geo)drag.grab=[Math.max(0,Math.min(c.w-1,mwNear(geo.xs,e.clientX)-(c.c-1))),Math.max(0,Math.min(c.h-1,mwNear(geo.ys,e.clientY)-(c.r-1)))]}g.setPointerCapture(e.pointerId);el.style.pointerEvents="none";el.style.zIndex="50";el.style.opacity=".75";g.style.display="none";sz.style.display="none";tb.style.display="none";mwTrayShow(id(el),el.getAttribute("data-mw-kind"));}g.addEventListener("pointerdown",function(e){down(e,cur)});tb.addEventListener("pointerdown",function(e){down(e,gcur)});g.addEventListener("pointermove",function(e){if(!drag)return;drag.el.style.translate=(e.clientX+drag.ox-drag.sx)+"px "+(e.clientY+drag.oy-drag.sy)+"px";var t=target(e.clientX,e.clientY);if(mwInGrid(t))t=null;var gr=t?null:gridFor(e.clientX,e.clientY),ts=t||gr?(mwTrayAt(-1,-1),null):mwTrayAt(e.clientX,e.clientY);if(over&&over!==t)over.classList.remove("mw-pv-drop");if(t)t.classList.add("mw-pv-drop");over=t;if(gr)mwGridShow(gr.geo,gr.cell,drag.el);else mwGridHide();var sd=null;if(t||ts||gr)guideHide();else sd=guideAt(e.clientX,e.clientY);if(!t&&!ts&&!gr&&!sd){var nb=mwNearPiece(e.clientX,e.clientY,drag.el);if(nb){if(over&&over!==nb.t)over.classList.remove("mw-pv-drop");nb.t.classList.add("mw-pv-drop");over=nb.t}}});g.addEventListener("pointerup",function(e){if(!drag)return;var t=target(e.clientX,e.clientY);if(mwInGrid(t))t=null;var gr=t?null:gridFor(e.clientX,e.clientY),d=drag,ts=t||gr?null:mwTrayAt(e.clientX,e.clientY),s=t||ts||gr?null:side(e.clientX,e.clientY),nb=t||ts||gr||s?null:mwNearPiece(e.clientX,e.clientY,drag.el);mwTrayHide();guideHide();mwGridHide();drag=null;if(over)over.classList.remove("mw-pv-drop");over=null;d.el.style.pointerEvents="";d.el.style.zIndex="";d.el.style.opacity="";d.el.style.translate="";if(gr)parent.postMessage({mwGrid:{id:id(d.el),grid:gr.geo.g.getAttribute("data-mw-grid"),cell:gr.cell,init:d.init&&gr.geo.g.getAttribute("data-mw-grid")===id(d.el).split(".").slice(0,2).join(".")?d.init:undefined}},"*");else if(t)parent.postMessage({mwPiece:{id:id(d.el),to:id(t),where:zone(t,e.clientX,e.clientY)}},"*");else if(ts)parent.postMessage({mwPiece:{id:id(d.el),toSlot:ts}},"*");else if(nb)parent.postMessage({mwPiece:{id:id(d.el),to:id(nb.t),where:nb.where}},"*");else if(s&&s.whole)parent.postMessage({mwMove:{id:d.out.box.getAttribute("data-mw-move"),x:s.side==="start"?0:s.side==="end"?1:0.5,y:boxY(d.out)}},"*");else if(s)parent.postMessage({mwPiece:{id:id(d.el),side:s.side}},"*");else{show(null);if(d.init)parent.postMessage({mwRedraw:1},"*")}});var rs=null;sz.addEventListener("pointerdown",function(e){if(!gcur)return;var geo=mwGridGeo(gcur.parentElement);if(!geo)return;e.preventDefault();e.stopPropagation();rs={el:gcur,geo:geo,c:mwCellOf(gcur),cell:null};sz.setPointerCapture(e.pointerId);g.style.display="none";tb.style.display="none";});sz.addEventListener("pointermove",function(e){if(!rs)return;var c=rs.c,w=Math.max(1,Math.min(rs.geo.cols-c.c+1,mwNear(rs.geo.xs,e.clientX)-c.c+2)),h=Math.max(1,mwNear(rs.geo.ys,e.clientY)-c.r+2);while(w>1&&mwClash(rs.geo,{c:c.c,w:w,r:c.r,h:Math.min(h,c.h)},rs.el).length)w--;while(h>1&&mwClash(rs.geo,{c:c.c,w:w,r:c.r,h:h},rs.el).length)h--;rs.cell={c:c.c,w:w,r:c.r,h:h};mwGridShow(rs.geo,rs.cell,rs.el,w+" by "+h);});sz.addEventListener("pointerup",function(){if(!rs)return;var r=rs;rs=null;mwGridHide();show(null);if(r.cell&&(r.cell.w!==r.c.w||r.cell.h!==r.c.h))parent.postMessage({mwGridSize:{id:id(r.el),w:r.cell.w,h:r.cell.h}},"*");});})();`,Ws=t=>`var mwSlots=${JSON.stringify(t).replace(/</g,"\\u003c")},mwSpots=[];function mwBox(el){for(var a=el;a&&a.nodeType===1;a=a.parentElement){var r=a.getBoundingClientRect();if(r.width>4&&r.height>4)return{a:a,r:r}}return null}function mwRect(id,m){var name=id.split(".")[1],vw=innerWidth,vh=innerHeight;if(name==="left"||name==="right"){var iw=document.getElementById("innerwrapper"),b=(iw||document.body).getBoundingClientRect(),w=Math.min(140,b.width/3),t=Math.max(b.top,8),bt=Math.min(b.bottom,vh-8);if(bt-t<60)return null;return{left:name==="left"?b.left:b.right-w,top:t,width:w,height:bt-t}}var p=mwBox(m.parentElement);if(!p)return null;var kids=[].filter.call(p.a.children,function(k){return k.tagName!=="MW-DROP"&&k.getClientRects().length});if((name==="sidestart"||name==="sideend")&&kids.length){var lo=Infinity,hi=-Infinity;kids.forEach(function(k){var q=k.getBoundingClientRect();lo=Math.min(lo,q.left);hi=Math.max(hi,q.right)});var L=name==="sidestart"?p.r.left+8:hi+8,R=name==="sidestart"?lo-8:p.r.right-8;if(R-L<40)return null;return{left:L,top:p.r.top+8,width:R-L,height:p.r.height-16}}if(!kids.length&&name!=="above"&&name!=="under"&&name!=="footer")return{left:p.r.left,top:p.r.top,width:p.r.width,height:Math.max(40,p.r.height)};var y=m.getBoundingClientRect().top;if(!y&&!m.getClientRects().length)return null;return{left:p.r.left,top:y-22,width:p.r.width,height:44}}function mwTrayShow(pid,kind){mwTrayHide();var sec=pid.split(".")[0],own=pid.split(".").slice(0,2).join("."),wrapper=sec==="header"||sec==="navigation";var list=mwSlots.filter(function(s){var ss=s.id.split(".")[0];return s.empty&&s.id!==own&&(ss===sec||(wrapper&&(ss==="header"||ss==="navigation")))&&(!kind||s.kinds.indexOf(kind)>=0)}),left=[];list.forEach(function(s){var m=document.querySelector('mw-drop[data-mw-slot="'+s.id+'"]'),r=m&&mwRect(s.id,m);if(!r||r.top>innerHeight||r.top+r.height<0){left.push(s);return}var d=document.createElement("div");d.className="mw-pv-spot";d.setAttribute("data-mw-to-slot",s.id);d.textContent=s.label;d.style.cssText="position:fixed;z-index:2147483645;box-sizing:border-box;display:flex;align-items:center;justify-content:center;text-align:center;padding:4px;border:2px dashed #2f6fd0;border-radius:8px;background:rgba(47,111,208,.14);color:#fff;font:600 13px/1.2 system-ui,sans-serif;text-shadow:0 0 3px #000;pointer-events:none;left:"+r.left+"px;top:"+r.top+"px;width:"+r.width+"px;height:"+r.height+"px";document.body.appendChild(d);mwSpots.push(d)});if(!left.length)return;var t=document.createElement("div");t.id="mw-pv-tray";t.style.cssText="position:fixed;left:8px;right:8px;bottom:8px;z-index:2147483646;display:flex;flex-wrap:wrap;gap:8px;align-items:center;padding:10px;border-radius:10px;background:rgba(31,42,46,.94);color:#fff;font:14px/1.3 system-ui,sans-serif;box-shadow:0 6px 24px rgba(0,0,0,.35)";t.appendChild(document.createTextNode("More empty spots:"));left.forEach(function(s){var b=document.createElement("span");b.setAttribute("data-mw-to-slot",s.id);b.textContent=s.label;b.style.cssText="padding:8px 12px;border:2px dashed #8fb6f0;border-radius:8px";t.appendChild(b)});document.body.appendChild(t);}function mwTakes(from,to){var a=from.getAttribute("data-mw-piece"),b=to.getAttribute("data-mw-piece"),sa=a.split(".")[0],sb=b.split(".")[0];if(sa===sb)return true;var k=from.getAttribute("data-mw-kind"),s=null,id=b.split(".").slice(0,2).join(".");mwSlots.forEach(function(x){if(x.id===id)s=x});return !!s&&s.kinds.indexOf(k)>=0&&s.held.indexOf(k)<0}function mwTrayHide(){var t=document.getElementById("mw-pv-tray");if(t)t.remove();mwSpots.forEach(function(d){d.remove()});mwSpots=[];}function mwNearPiece(x,y,el){var own=el.getAttribute("data-mw-piece").split(".").slice(0,2).join("."),best=null,bd=161;[].forEach.call(document.querySelectorAll("[data-mw-piece]"),function(t){if(t===el||el.contains(t)||t.contains(el))return;var v=t.getAttribute("data-mw-piece");if(v.split(".").slice(0,2).join(".")===own||!mwTakes(el,t))return;var r=t.getBoundingClientRect();if(!r.width&&!r.height)return;var dx=x<r.left?r.left-x:x>r.right?x-r.right:0,dy=y<r.top?r.top-y:y>r.bottom?y-r.bottom:0,d=Math.max(dx,dy);if(d<bd){bd=d;best={t:t,where:dy>=dx?(y<r.top?"above":y>r.bottom?"below":x<r.left+r.width/2?"before":"after"):(x<r.left?"before":"after")}}});return best}function mwTrayAt(x,y){var hit=null,all=mwSpots.slice(),t=document.getElementById("mw-pv-tray");if(t)all=all.concat([].slice.call(t.querySelectorAll("[data-mw-to-slot]")));all.forEach(function(b){var r=b.getBoundingClientRect(),on=!hit&&x>=r.left&&x<=r.right&&y>=r.top&&y<=r.bottom;b.style.background=on?"rgba(47,111,208,.6)":b.className==="mw-pv-spot"?"rgba(47,111,208,.14)":"";if(on)hit=b.getAttribute("data-mw-to-slot")});return hit;}`,qs='var mwGO=null;function mwGridGeo(g){var cs=getComputedStyle(g);if(cs.display!=="grid")return null;var r=g.getBoundingClientRect(),n=function(v){return parseFloat(v)||0};var cw=cs.gridTemplateColumns.split(" ").map(n),rh=cs.gridTemplateRows.split(" ").map(n),gx=n(cs.columnGap),gy=n(cs.rowGap);var xs=[],x=r.left+n(cs.borderLeftWidth)+n(cs.paddingLeft);cw.forEach(function(w){xs.push([x,x+w]);x+=w+gx});var ys=[],y=r.top+n(cs.borderTopWidth)+n(cs.paddingTop);rh.forEach(function(h){ys.push([y,y+h]);y+=h+gy});var spare=Math.max(40,n(cs.getPropertyValue("--mw-rmin")));ys.push([y,y+spare]);return{g:g,r:r,xs:xs,ys:ys,cols:xs.length,bottom:y+spare}}function mwNear(a,v){for(var i=0;i<a.length-1;i++){if(v<(a[i][1]+a[i+1][0])/2)return i}return a.length-1}function mwCellOf(el){var s=el.style,n=function(k){return parseInt(s.getPropertyValue(k),10)||1};return{c:n("--mw-c"),w:n("--mw-w"),r:n("--mw-r"),h:n("--mw-h")}}function mwInGrid(el){return !!(el&&el.parentElement&&el.parentElement.hasAttribute("data-mw-grid")&&el.hasAttribute("data-mw-cell"))}function mwMakeGrid(el){var pid=el.getAttribute("data-mw-piece"),sid=pid.split(".").slice(0,2).join("."),s=null;mwSlots.forEach(function(q){if(q.id===sid)s=q});if(!s)return null;var st=null,a=el;for(;a&&!st;a=a.parentNode){var d=0;for(var p=a.previousSibling;p;p=p.previousSibling){if(p.nodeType!==8)continue;var t=p.data.trim();if(t==="/mw-slot")d++;else if(t.indexOf("mw-slot ")===0){if(d>0)d--;else if(t==="mw-slot "+sid){st=p;break}}}}if(!st)return null;var nodes=[],e=null,d2=0;for(var q=st.nextSibling;q;q=q.nextSibling){if(q.nodeType===8){var u=q.data.trim();if(u.indexOf("mw-slot ")===0)d2++;else if(u==="/mw-slot"){if(d2>0)d2--;else{e=q;break}}}nodes.push(q)}if(!e)return null;var P=st.parentNode,mine=[];nodes.forEach(function(n){if(n.nodeType!==1)return;var all=[n].concat([].slice.call(n.querySelectorAll("[data-mw-piece]")));all.forEach(function(k){var v=k.getAttribute("data-mw-piece");if(v&&v.split(".").slice(0,2).join(".")===sid&&!mine.some(function(m){return m.contains(k)}))mine.push(k)})});if(!mine.length)return null;var whole=[].every.call(P.children,function(k){return nodes.indexOf(k)>=0}),L,W;if(whole&&P.nodeType===1){var pr=P.getBoundingClientRect(),pc=getComputedStyle(P);L=pr.left+(parseFloat(pc.paddingLeft)||0)+(parseFloat(pc.borderLeftWidth)||0);W=pr.width-(parseFloat(pc.paddingLeft)||0)-(parseFloat(pc.paddingRight)||0)-(parseFloat(pc.borderLeftWidth)||0)-(parseFloat(pc.borderRightWidth)||0)}else{var lo=Infinity,hi=-Infinity;mine.forEach(function(m){var r=m.getBoundingClientRect();if(r.width){lo=Math.min(lo,r.left);hi=Math.max(hi,r.right)}});L=lo;W=hi-lo}if(!(W>20))return null;var n=0;mine.forEach(function(m){n=Math.max(n,(parseInt(m.getAttribute("data-mw-piece").split(".")[2],10)||0)+1)});var init=[];for(var i=0;i<n;i++)init.push(null);var seen=mine.map(function(m){return{m:m,r:m.getBoundingClientRect(),i:parseInt(m.getAttribute("data-mw-piece").split(".")[2],10)||0}}).filter(function(o){return o.r.width>0||o.r.height>0}).sort(function(x,y){return x.r.top-y.r.top||x.r.left-y.r.left});var bands=[];seen.forEach(function(o){var b=bands[bands.length-1];if(b&&o.r.top<b.bottom-2){b.items.push(o);b.bottom=Math.max(b.bottom,o.r.bottom)}else bands.push({items:[o],bottom:o.r.bottom})});var row=0;bands.forEach(function(b){row++;var end=0;b.items.sort(function(x,y){return x.r.left-y.r.left}).forEach(function(o){var c=Math.max(1,Math.min(12,Math.round((o.r.left-L)/W*12)+1)),w=Math.max(1,Math.round(o.r.width/W*12));if(c<=end)c=end+1;if(c>12){row++;c=1;end=0}w=Math.max(1,Math.min(w,13-c));end=c+w-1;init[o.i]={c:c,w:w,r:row,h:1,x:"start",y:"center"}})});var free=row;init.forEach(function(c,i){if(!c)init[i]={c:1,w:12,r:++free,h:1}});var g=document.createElement("div");g.setAttribute("data-mw-grid",sid);g.style.cssText="display:grid;grid-template-columns:repeat(12,minmax(0,1fr));column-gap:8px;row-gap:6px;min-width:0;box-sizing:border-box;"+(whole?"width:100%":"width:"+W+"px;flex:0 0 auto");P.insertBefore(g,st);mine.slice().sort(function(x,y){return(parseInt(x.getAttribute("data-mw-piece").split(".")[2],10)||0)-(parseInt(y.getAttribute("data-mw-piece").split(".")[2],10)||0)}).forEach(function(m){var c=init[parseInt(m.getAttribute("data-mw-piece").split(".")[2],10)||0];m.setAttribute("data-mw-cell","");if(c.x)m.setAttribute("data-mw-x",c.x);if(c.y)m.setAttribute("data-mw-y",c.y);["c","w","r","h"].forEach(function(k){m.style.setProperty("--mw-"+k,String(c[k]))});m.style.gridColumn=c.c+" / span "+c.w;m.style.gridRow=c.r+" / span "+c.h;m.style.justifySelf=c.x||"stretch";m.style.alignSelf=c.y||"stretch";m.style.margin="0";m.style.minWidth="0";g.appendChild(m)});nodes.forEach(function(k){if(k.parentNode===P)P.removeChild(k)});return init}function mwGridAt(x,y,kind,from){var best=null,area=Infinity;document.querySelectorAll("[data-mw-grid]").forEach(function(g){var geo=mwGridGeo(g);if(!geo||x<geo.r.left||x>geo.r.right||y<geo.r.top||y>geo.bottom)return;var gid=g.getAttribute("data-mw-grid"),s=null;mwSlots.forEach(function(q){if(q.id===gid)s=q});if(!s||(kind&&s.kinds.indexOf(kind)<0))return;if(from){var fid=from.getAttribute("data-mw-piece"),fs=fid.split(".")[0],gs=gid.split(".")[0],w=function(v){return v==="header"||v==="navigation"};if(fs!==gs&&!(w(fs)&&w(gs)))return;if(fid.split(".").slice(0,2).join(".")!==gid&&s.held.indexOf(kind)>=0)return}var a=geo.r.width*geo.r.height;if(a<area){area=a;best=geo}});return best}function mwSnap(geo,x,y,w,h,grab){w=Math.max(1,Math.min(geo.cols,w));h=Math.max(1,h);var gc=grab?grab[0]:Math.floor((w-1)/2),gr=grab?grab[1]:0;var c=mwNear(geo.xs,x)-gc,r=mwNear(geo.ys,y)-gr;c=Math.max(0,Math.min(geo.cols-w,c));r=Math.max(0,Math.min(geo.ys.length-1,r));return{c:c+1,w:w,r:r+1,h:h}}function mwClash(geo,cell,skip){var out=[];[].forEach.call(geo.g.children,function(k){if(k===skip||!k.hasAttribute("data-mw-cell"))return;var o=mwCellOf(k);if(o.c<cell.c+cell.w&&cell.c<o.c+o.w&&o.r<cell.r+cell.h&&cell.r<o.r+o.h)out.push(k)});return out}function mwFree(geo,x,y,skip){return !mwClash(geo,{c:mwNear(geo.xs,x)+1,w:1,r:mwNear(geo.ys,y)+1,h:1},skip).length}function mwFit(geo,x,y,cell,skip){var h=cell.h,w=cell.w;while(mwClash(geo,cell,skip).length&&(w>1||h>1)){if(h>1)h--;else w--;cell=mwSnap(geo,x,y,w,h,null)}return cell}function mwSpan(a,i,n){var last=a[Math.min(a.length-1,i+n-1)],extra=i+n-1>=a.length?(i+n-a.length)*44:0;return[a[Math.min(a.length-1,i)][0],last[1]+extra]}function mwGridHide(){if(mwGO){mwGO.box.remove();mwGO.hit.forEach(function(k){k.style.outline=""});mwGO=null}}function mwGridShow(geo,cell,skip,words){if(mwGO&&mwGO.g!==geo.g)mwGridHide();if(!mwGO){var b=document.createElement("div");b.id="mw-pv-grid";b.style.cssText="position:fixed;inset:0;z-index:2147483644;pointer-events:none";document.body.appendChild(b);mwGO={g:geo.g,box:b,hit:[]}}var b=mwGO.box;b.replaceChildren();geo.ys.forEach(function(ry,ri){geo.xs.forEach(function(cx){var d=document.createElement("div");d.style.cssText="position:fixed;box-sizing:border-box;border:1px dashed rgba(47,111,208,.55);background:rgba(47,111,208,"+(ri===geo.ys.length-1?".04":".08")+");left:"+cx[0]+"px;top:"+ry[0]+"px;width:"+(cx[1]-cx[0])+"px;height:"+(ry[1]-ry[0])+"px";b.appendChild(d)})});var hit=mwClash(geo,cell,skip);mwGO.hit.forEach(function(k){k.style.outline=""});hit.forEach(function(k){k.style.outline="3px solid #d35400"});mwGO.hit=hit;var X=mwSpan(geo.xs,cell.c-1,cell.w),Y=mwSpan(geo.ys,cell.r-1,cell.h),gh=document.createElement("div"),warn=hit.length>0,col=warn?"#d35400":"#2f6fd0";gh.textContent=warn?(hit.length===1?"1 piece goes to Waiting to be placed":hit.length+" pieces go to Waiting to be placed"):(words||"Drop here");gh.style.cssText="position:fixed;box-sizing:border-box;display:flex;align-items:center;justify-content:center;text-align:center;padding:4px;border:3px solid "+col+";border-radius:6px;background:"+(warn?"rgba(211,84,0,.28)":"rgba(47,111,208,.3)")+";color:#fff;font:600 13px/1.2 system-ui,sans-serif;text-shadow:0 0 3px #000;left:"+X[0]+"px;top:"+Y[0]+"px;width:"+(X[1]-X[0])+"px;height:"+(Y[1]-Y[0])+"px";b.appendChild(gh)}',Us=`(function(){var pl=null,lit=null,marked=[];function sid(v){return v.split(".").slice(0,2).join(".")}function slotOf(v){var s=null;mwSlots.forEach(function(x){if(x.id===sid(v))s=x});return s}function heldIn(sec,k){return mwSlots.some(function(x){return x.id.split(".")[0]===sec&&x.held.indexOf(k)>=0})}function ok(s){return !!s&&s.kinds.indexOf(pl.kind)>=0&&!(pl.own&&heldIn(s.id.split(".")[0],pl.kind))}function zone(t,x,y){var r=t.getBoundingClientRect();if(y<r.top+r.height/4)return"above";if(y>r.bottom-r.height/4)return"below";return x<r.left+r.width/2?"before":"after"}function draw(){mwTrayHide();marked.forEach(function(m){m.style.outline=""});marked=[];var left=[];mwSlots.forEach(function(s){if(!ok(s))return;if(!s.empty){document.querySelectorAll("[data-mw-piece]").forEach(function(p){if(sid(p.getAttribute("data-mw-piece"))===s.id){p.style.outline="2px dashed #2f6fd0";marked.push(p)}});return}var m=document.querySelector('mw-drop[data-mw-slot="'+s.id+'"]'),r=m&&mwRect(s.id,m);if(!r||r.top>innerHeight||r.top+r.height<0){left.push(s);return}var d=document.createElement("div");d.className="mw-pv-spot";d.setAttribute("data-mw-to-slot",s.id);d.textContent=s.label;d.style.cssText="position:fixed;z-index:2147483645;box-sizing:border-box;display:flex;align-items:center;justify-content:center;text-align:center;padding:4px;border:2px dashed #2f6fd0;border-radius:8px;background:rgba(47,111,208,.14);color:#fff;font:600 13px/1.2 system-ui,sans-serif;text-shadow:0 0 3px #000;pointer-events:none;left:"+r.left+"px;top:"+r.top+"px;width:"+r.width+"px;height:"+r.height+"px";document.body.appendChild(d);mwSpots.push(d)});if(left.length){var t=document.createElement("div");t.id="mw-pv-tray";t.style.cssText="position:fixed;left:8px;right:8px;bottom:8px;z-index:2147483646;display:flex;flex-wrap:wrap;gap:8px;align-items:center;padding:10px;border-radius:10px;background:rgba(31,42,46,.94);color:#fff;font:14px/1.3 system-ui,sans-serif;box-shadow:0 6px 24px rgba(0,0,0,.35)";t.appendChild(document.createTextNode("More empty spots:"));left.forEach(function(s){var b=document.createElement("span");b.setAttribute("data-mw-to-slot",s.id);b.textContent=s.label;b.style.cssText="padding:8px 12px;border:2px dashed #8fb6f0;border-radius:8px;cursor:pointer";t.appendChild(b)});document.body.appendChild(t)}}function piece(x,y){var e=document.elementFromPoint(x,y),t=e&&e.closest&&e.closest("[data-mw-piece]");return t&&ok(slotOf(t.getAttribute("data-mw-piece")))?t:null}function gridAt(x,y){var geo=mwGridAt(x,y,pl.kind,null);if(!geo||!ok(slotOf(geo.g.getAttribute("data-mw-grid")+".0")))return null;var cell=mwSnap(geo,x,y,Math.max(1,Math.round(geo.cols/2)),1,null);if(mwFree(geo,x,y,null))cell=mwFit(geo,x,y,cell,null);return{geo:geo,cell:cell}}function at(x,y){if(lit){lit.style.outline="2px dashed #2f6fd0";lit=null}var t=piece(x,y);if(mwInGrid(t))t=null;if(t){mwGridHide();mwTrayAt(-1,-1);t.style.outline="3px solid #2f6fd0";lit=t;return{to:t.getAttribute("data-mw-piece"),where:zone(t,x,y)}}var gr=gridAt(x,y);if(gr){mwTrayAt(-1,-1);mwGridShow(gr.geo,gr.cell,null);return{grid:gr.geo.g.getAttribute("data-mw-grid"),cell:gr.cell}}mwGridHide();var s=mwTrayAt(x,y);return s?{toSlot:s}:null}function end(){mwGridHide();mwTrayHide();marked.forEach(function(m){m.style.outline=""});marked=[];lit=null;pl=null;document.documentElement.style.cursor=""}function drop(x,y){var a=at(x,y);end();parent.postMessage({mwAdd:a},"*")}var st;addEventListener("scroll",function(){if(!pl)return;clearTimeout(st);st=setTimeout(draw,80)},true);addEventListener("message",function(e){if(e.source!==parent||!e.data)return;var d=e.data;if(d.mwPlace){pl={kind:String(d.mwPlace.kind),own:!!d.mwPlace.own};document.documentElement.style.cursor="copy";draw()}else if(d.mwPlaceEnd){end()}else if(pl&&d.mwPlaceAt){var y=d.mwPlaceAt.y;if(y<48)scrollBy(0,-24);else if(y>innerHeight-48)scrollBy(0,24);at(d.mwPlaceAt.x,y)}else if(pl&&d.mwPlaceDrop){drop(d.mwPlaceDrop.x,d.mwPlaceDrop.y)}});addEventListener("pointermove",function(e){if(pl&&e.pointerType==="mouse")at(e.clientX,e.clientY)},true);addEventListener("pointerdown",function(e){if(!pl)return;e.preventDefault();e.stopImmediatePropagation()},true);addEventListener("click",function(e){if(!pl)return;e.preventDefault();e.stopImmediatePropagation();drop(e.clientX,e.clientY)},true);addEventListener("keydown",function(e){if(pl&&e.key==="Escape"){end();parent.postMessage({mwAdd:null},"*")}},true);})();`,cf=".mw-pv-pick{outline:2px dashed #ff2e88!important;outline-offset:1px!important;cursor:pointer!important}.mw-pv-picked{outline:3px solid #ff2e88!important;outline-offset:2px!important}",Cu=t=>`var cur=null;function alpha(c){if(c==="transparent")return 0;var i=c.indexOf("/");if(i>=0)return parseFloat(c.slice(i+1));if(c.indexOf("rgba(")===0)return parseFloat(c.slice(5,-1).split(",")[3]);return 1}function behind(x){var l=[];for(;x&&x.nodeType===1;x=x.parentElement){var c=getComputedStyle(x).backgroundColor,a=alpha(c);if(a>0)l.push(c);if(a>=1)return l}l.push("rgb(255, 255, 255)");return l}function at(t){while(t&&t.nodeType===1&&!t.hasAttribute("data-mw-el"))t=t.parentElement;return t&&t.nodeType===1?t:null}function show(a){document.querySelectorAll(".mw-pv-picked").forEach(function(x){x.classList.remove("mw-pv-picked")});if(a)document.querySelectorAll("[data-mw-el]").forEach(function(x){if(x.getAttribute("data-mw-el")===a)x.classList.add("mw-pv-picked")})}addEventListener("load",function(){show(${JSON.stringify(t)})});var tag=document.createElement("div");tag.id="mw-pv-tag";tag.setAttribute("aria-hidden","true");tag.style.cssText="position:fixed;z-index:2147483646;display:none;pointer-events:none;padding:2px 8px;border-radius:6px;background:#c2185b;color:#fff;font:600 12px/1.5 system-ui,sans-serif;white-space:nowrap;box-shadow:0 2px 6px rgba(0,0,0,.3)";addEventListener("load",function(){document.body.appendChild(tag)});var KN=${JSON.stringify(pe).replace(/</g,"\\u003c")};function what(el){var t=el.tagName.toLowerCase();return t==="a"?"Link":t==="img"?"Picture":/^h[1-6]$/.test(t)?"Heading":t==="button"?"Button":t==="input"||t==="select"||t==="textarea"?"Box to type in":t==="p"||t==="span"||t==="b"||t==="i"||t==="em"||t==="strong"?"Words":t==="ul"||t==="ol"?"List":t==="li"?"List item":"Box"}function nameIt(el){var p=el.closest("[data-mw-piece]"),k=p&&KN[p.getAttribute("data-mw-kind")];if(p===el&&k)return k;return what(el)+(k?" in "+k:"")}function tagAt(el,x,y){if(!el){tag.style.display="none";return}tag.textContent=nameIt(el);tag.style.display="block";var w=tag.offsetWidth;tag.style.left=Math.max(4,Math.min(innerWidth-w-4,x+14))+"px";tag.style.top=Math.max(4,y-28)+"px"}document.addEventListener("mousemove",function(e){if(document.documentElement.style.cursor==="copy"){tagAt(null);return}tagAt(at(e.target),e.clientX,e.clientY)},true);document.addEventListener("mouseover",function(e){var el=at(e.target);if(cur)cur.classList.remove("mw-pv-pick");cur=el;if(el)el.classList.add("mw-pv-pick")},true);document.addEventListener("mouseleave",function(){if(cur)cur.classList.remove("mw-pv-pick");cur=null;tagAt(null)});document.addEventListener("keydown",function(e){if(e.key==="Escape"&&document.querySelector(".mw-pv-picked")){show(null);parent.postMessage({mwUnpick:true},"*")}});addEventListener("click",function(e){var el=at(e.target);if(!el)return;e.preventDefault();e.stopImmediatePropagation();var chain=[];for(var x=el;x;x=at(x.parentElement)){var w=(x.textContent||"").trim().slice(0,60);chain.push({a:x.getAttribute("data-mw-el"),tag:x.tagName.toLowerCase(),text:w,fg:getComputedStyle(x).color,bg:behind(x)});if(chain.length>12)break}var cs=getComputedStyle(el),n=function(v){return parseFloat(v)||0};chain[0].theme=document.documentElement.getAttribute("data-theme");chain[0].now={size:n(cs.fontSize),weight:n(cs.fontWeight),spacing:n(cs.letterSpacing),lineHeight:cs.lineHeight==="normal"?1.3:n(cs.lineHeight)/(n(cs.fontSize)||16),padX:n(cs.paddingLeft),padY:n(cs.paddingTop),radius:n(cs.borderTopLeftRadius),opacity:n(cs.opacity),color:cs.color,background:cs.backgroundColor,width:Math.round(el.getBoundingClientRect().width),pic:el.tagName==="IMG"||el.querySelector("img")||cs.backgroundImage.indexOf("url(")>=0?1:0};var up=at(el.parentElement);if(up){var pa=up.getAttribute("data-mw-el");var kids=[];for(var c=up.firstElementChild;c;c=c.nextElementSibling){var ca=c.getAttribute("data-mw-el");if(ca&&ca.indexOf(pa+".")===0&&ca.slice(pa.length+1).indexOf(".")<0)kids.push(Number(ca.slice(pa.length+1)))}var me=chain[0].a.indexOf(pa+".")===0?Number(chain[0].a.slice(pa.length+1)):NaN;if(me===me){chain[0].kids=kids;chain[0].me=me}}var pc=el.closest("[data-mw-piece]");show(chain[0].a);parent.postMessage({mwPick:{chain:chain,piece:pc?pc.getAttribute("data-mw-piece"):null}},"*")},true);addEventListener("submit",function(e){e.preventDefault();e.stopImmediatePropagation()},true);addEventListener("message",function(e){if(e.source===parent&&e.data&&"mwSelect" in e.data)show(e.data.mwSelect)});`;function Su(t,e,o="",n=[],r=null){let i=o==="move",s=`<style>${cf}</style>`,a=Qm+(i?rf+af:o==="handles"?xu:o==="edit"?xu+s:o==="pick"?s:""),l=i?fr(e).replace("<\/script>",`${Ws(n)}${qs}${Us}${lf}${sf}<\/script>`):o==="handles"?fr(e).replace("<\/script>",`${Ws(n)}${qs}${Us}${ku}<\/script>`):o==="edit"?fr(e).replace("<\/script>",`${Ws(n)}${qs}${Us}${Cu(r)}${ku}<\/script>`):o==="pick"?fr(e).replace("<\/script>",`${Cu(r)}<\/script>`):fr(e);return t.replace("</head>",`${a}</head>`).replace(/<\/body>(?![\s\S]*<\/body>)/,`${l}</body>`)}async function gr(t,e={}){let o=await fetch(t,{credentials:"same-origin",...e,headers:{"content-type":"application/json",...e.headers??{}}}),n=await o.json().catch(()=>({}));if(!o.ok)throw new Error(n.error||"Something went wrong. Please try again.");return n}async function Lu(){try{return!!(await gr("/api/me")).user}catch{return!1}}var Eu=()=>gr("/api/skins"),$u=t=>gr(`/api/skins/${encodeURIComponent(t)}`),Au=(t,e,o)=>gr("/api/skins",{method:"POST",body:JSON.stringify({...o?{id:o}:{},name:t,spec:Tu(e)})}),Mu=t=>gr(`/api/skins/${encodeURIComponent(t)}`,{method:"DELETE"});function Gs(t){return!!t.images.background?.startsWith("blob:")}function Tu(t){if(!Gs(t))return t;let e=structuredClone(t);return delete e.images.background,e}var Ys="musewith-preview-draft";function Ru(){try{let t=JSON.parse(localStorage.getItem(Ys)??"null");return t&&typeof t.base=="string"&&t.spec&&typeof t.spec=="object"?t:null}catch{return null}}function br(t){try{localStorage.setItem(Ys,JSON.stringify({...t,spec:Tu(t.spec)}))}catch{}}function Ci(){try{localStorage.removeItem(Ys)}catch{}}var Ko=matchMedia(js),df="/skin-builder/preview/pack/",Xs=new Map;function Sn(t){return Xs.has(t)||Xs.set(t,fetch(df+t).then(e=>{if(!e.ok)throw new Error(`Could not load ${t}`);return e.json()})),Xs.get(t)}var V={spec:"",page:"index",theme:"light",viewer:"member",width:matchMedia("(max-width: 699px)").matches?"phone":"desktop",zoom:!1,scroll:null,move:!1,picked:null},ro=new Map,Ei=[];function uf(t){let e={"m-2":"m-4","g-2":"g-4","acp-0":"acp-1","mcp-0":"mcp-1","group-2":"group-4"};return t=t.replace(/(<span\b[^>]*\bclass="[\w-]*username\b[^"]*"[^>]*>)\s*(<\/span>)/g,"$1Member Name$2"),t.replace(/\bclass=(["'])([^"']*)\1/g,(o,n,r)=>`class=${n}${r.split(/(\s+)/).map(i=>e[i]??i).join("")}${n}`)}var Z=t=>document.getElementById(t),St=()=>(ro.has(V.spec)||ro.set(V.spec,structuredClone((Ei.find(t=>t.id===V.spec)??Ei[0]).spec)),ro.get(V.spec));addEventListener("message",t=>{let e=Z("pv-frame");if(t.source!==e.contentWindow)return;typeof t.data?.mwScroll?.top=="number"&&(V.scroll=t.data.mwScroll);let o=t.data?.mwMove;if(o&&typeof o.id=="string"&&typeof o.x=="number"&&typeof o.y=="number"){let c=St();(c.tokens.positions??={})[o.id]={x:Math.min(1,Math.max(0,o.x)),y:Math.min(1,Math.max(0,o.y))},vo?.(),Bt()}let n=t.data?.mwPiece;n&&typeof n.id=="string"&&(Ju(n)&&vo?.(),Bt());let r=t.data?.mwGrid;r&&typeof r.id=="string"&&typeof r.grid=="string"&&(gf(r.id,r.grid,r.cell,r.init)&&vo?.(),Bt()),t.data?.mwRedraw&&Bt();let i=t.data?.mwRemove;i&&typeof i.id=="string"&&(wf(i.id)&&(V.picked=null,vo?.()),Bt());let s=t.data?.mwGridSize;if(s&&typeof s.id=="string"&&(bf(s.id,Number(s.w),Number(s.h))&&vo?.(),Bt()),We&&"mwAdd"in(t.data??{})){let c=t.data.mwAdd,{entry:d,held:p}=We;Te(!1),c&&Xu(d,c,p)&&vo?.(),Bt()}t.data?.mwUnpick&&V.picked&&(V.picked=null,Ri?.());let a=t.data?.mwPick;if(!V.move&&Array.isArray(a?.chain)&&a.chain.length&&typeof a.chain[0].a=="string"&&(V.picked=Sf(a.chain,typeof a.piece=="string"&&/^\w+\.\w+\.\d+$/.test(a.piece)?a.piece:void 0),qu?.()),typeof t.data?.mwFound=="number"&&yo){let c=t.data.mwFound===0?yo.pages.shift():void 0;c?(V.page=c,V.scroll=null,Bt()):yo=null}let l=t.data?.mwGo;(l==="index"||l==="forum"||l==="topic"||l==="profile"||l==="members")&&(V.page=l,V.scroll=null,Bt())});var kt={id:"",spec:null,list:[],max:25,member:!1},je=t=>Z("pv-save-status").textContent=t,pf=60,$i=new Map;function na(){let t=$i.get(V.spec);return t||$i.set(V.spec,t={undo:[],redo:[],last:JSON.stringify(St()),at:0}),t}function Wu(){let t=na(),e=JSON.stringify(St());if(e===t.last)return;let o=Date.now();(o-t.at>700||!t.undo.length)&&(t.undo.push(t.last),t.undo.length>pf&&t.undo.shift()),t.at=o,t.last=e,t.redo=[],xr()}function hf(){$i.delete(V.spec),xr()}function Si(t){let e=na(),o=t?e.undo:e.redo,n=t?e.redo:e.undo,r=o.pop();r!==void 0&&(n.push(JSON.stringify(St())),ro.set(V.spec,JSON.parse(r)),e.last=r,e.at=0,V.picked=null,br({base:V.spec,...kt.id?{savedId:kt.id}:{},name:Z("pv-name").value,spec:St()}),Ri?.(),xr(),Bt())}function xr(){let t=$i.get(V.spec);Z("pv-undo").disabled=!t?.undo.length,Z("pv-redo").disabled=!t?.redo.length}var Ou;function oe(){Wu(),clearTimeout(Ou),Ou=setTimeout(()=>br({base:V.spec,...kt.id?{savedId:kt.id}:{},name:Z("pv-name").value,spec:St()}),400)}var Ks=()=>{};function Ai(){if(Z("pv-back").textContent=kt.id?"Back to saved":"Start over",Z("pv-login").hidden=kt.member,Z("pv-save-tools").hidden=!kt.member,!kt.member)return;Z("pv-save").textContent=kt.id?"Save changes":"Save",Z("pv-save-new").hidden=!kt.id,Z("pv-delete").hidden=!kt.id;let t=Z("pv-saved");t.replaceChildren(Object.assign(document.createElement("option"),{value:"",textContent:kt.list.length?`Your saved skins (${kt.list.length} of ${kt.max})`:"No saved skins yet"}),...kt.list.map(e=>Object.assign(document.createElement("option"),{value:e.id,textContent:e.name}))),t.value=kt.id,t.disabled=!kt.list.length}async function Js(){let t=await Eu();kt.list=t.skins,kt.max=t.max}function Qs(t){for(let e of Vt){let o=t.parts[e],n=Re.find(i=>i.id===o.part),r=n?.slots??{};n&&Bs(n,o);for(let i of["slots","layout","pieces","grid"]){let s=o[i];if(s){for(let a of Object.keys(s))a in r||delete s[a];Object.keys(s).length||delete o[i]}}}return t}async function _u(t,e){je("Opening\u2026");try{let o=await $u(t);kt.id=o.id,kt.spec=structuredClone(o.spec),ro.set(V.spec,Qs(o.spec)),hf(),Z("pv-name").value=o.name,history.replaceState(null,"",`?skin=${encodeURIComponent(o.id)}`),Ci(),je(`Opened ${o.name}.`)}catch(o){je(o.message)}Ai(),e(),Bt()}async function zu(t){let e=Z("pv-name"),o=e.value.trim()||St().board.name;e.value=o;let n=St();je("Saving\u2026");try{let r=await Au(o,n,t?void 0:kt.id||void 0);kt.id=r.id,kt.spec=structuredClone(n),history.replaceState(null,"",`?skin=${encodeURIComponent(r.id)}`),await Js(),Ci(),je(`Saved ${r.name}.${Gs(n)?" The picture from this device stays here only. Paste its address from your board's File Manager to keep it.":""}`)}catch(r){je(r.message)}Ai()}var yo=null;function Pu(){yo&&Z("pv-frame").contentWindow?.postMessage({mwFind:{hex:yo.hex,kind:yo.kind}},"*")}var vo,qu,Uu=new Map,yr=12,wr={link:"Your own link",fact:"Your own fact",text:"Your own words"},We=null,no=!1,Fu=0,Mi=[],Gu,Ln=()=>Z("pv-frame").contentWindow;function mf(t){let e=St().parts[t],o=Object.entries(Re.find(a=>a.id===e.part)?.slots??{}),n=o.filter(([a,l])=>(e.slots?.[a]??l.default).length<yr),r=new Set(o.flatMap(([a,l])=>[...e.slots?.[a]??l.default,...(e.grid?.[a]?.held??[]).map(c=>c.entry)].filter(c=>typeof c=="string"))),i=[...new Set(n.flatMap(([,a])=>a.kinds))],s=go;return{own:i.filter(a=>!s.includes(a)&&!r.has(a)),custom:s.filter(a=>i.includes(a))}}function ff(t){if(typeof t=="string")return pe[t]??t;let e=t;return e.label?`${wr[e.kind]}: ${e.label}`:e.text?`${wr[e.kind]}: ${e.text.slice(0,24)}`:wr[e.kind]}var xo=(t,e)=>Re.find(o=>o.id===St().parts[t].part)?.slots?.[e];function ta(t,e){let o=St().parts[t];return Object.entries(Re.find(n=>n.id===o.part)?.slots??{}).some(([n,r])=>(o.slots?.[n]??r.default).includes(e)||(o.grid?.[n]?.held??[]).some(i=>i.entry===e))}var Ti=t=>!!t&&typeof t=="object"&&["c","w","r","h"].every(e=>Number.isInteger(t[e]));function Zo(t,e){let o=St().parts[t],n=xo(t,e),r=n&&De(n,o.grid?.[e]);if(!n||!r)return null;let i=o.slots?.[e]??n.default;return{st:yn(r,i,o.grid?.[e]),cols:to(r,i,o.grid?.[e]).cols}}function gf(t,e,o,n){if(!Ti(o))return!1;let[r,i,s]=t.split("."),[a,l]=e.split(".");if(!r||!i||!a||!l||!Vt.includes(a))return!1;if(Array.isArray(n)&&r===a&&i===l){let I=St().parts[a],X=xo(a,l),G=X?I.slots?.[l]??X.default:[];X&&!X.grid&&!I.grid?.[l]&&n.length===G.length&&n.every(et=>et===null||Ti(et))&&(me(I,l,{list:G.slice(),cells:[],held:[]}),I.grid[l].cells=n)}let c=Zo(a,l);if(!c)return!1;let d=St().parts[a];if(r===a&&i===l){let I=Number(s);return c.st.list[I]?(me(d,l,xn(c.st,I,o,c.cols)),oe(),!0):!1}let p=St().parts[r],u=xo(r,i),h=u?(p.slots?.[i]??u.default)[Number(s)]:void 0;if(h===void 0)return!1;let f=structuredClone(St().parts);if(!Ju({id:t,toSlot:e}))return!1;let $=Zo(a,l),w=JSON.stringify(h),k=$?$.st.list.map(I=>JSON.stringify(I)).lastIndexOf(w):-1;return!$||k<0?(St().parts=f,!1):(me(d,l,xn($.st,k,o,$.cols)),oe(),!0)}function bf(t,e,o){let[n,r,i]=t.split(".");if(!n||!r||!Vt.includes(n))return!1;let s=Zo(n,r),a=Number(i);if(!s||!s.st.list[a])return!1;let l=lr(s.st,a,e,o,s.cols);return l===s.st?!1:(me(St().parts[n],r,l),oe(),!0)}function wf(t){let[e,o,n]=t.split(".");if(!e||!o||!Vt.includes(e))return!1;let r=Number(n),i=Zo(e,o),s=St().parts[e];if(i){if(!i.st.list[r])return!1;me(s,o,ar(i.st,r))}else{let a=xo(e,o);if(!a)return!1;let l=we(s.slots?.[o]??a.default,s.layout?.[o]),c=eo(l,r);if(!c)return!1;He(s,o,l.map((d,p)=>p===c[0]?{...d,items:d.items.filter((u,h)=>h!==c[1])}:d),a.default)}return oe(),!0}function Yu(t){let[e,o,n]=t.split(".");if(!e||!o||!Vt.includes(e))return[];let r=xo(e,o),i=St().parts[e],s=r?(i.slots?.[o]??r.default)[Number(n)]:void 0;return typeof s!="string"?[]:(Qc[s]??[]).filter(a=>r.kinds.includes(a)&&!ta(e,a))}function vf(t){let e=Yu(t);if(!e.length)return!1;let[o,n,r]=t.split("."),i=Number(r),s=St().parts[o],a=xo(o,n),l=Zo(o,n);if(l){let c=l.st.cells[i];if(!c||l.st.list.length-1+e.length>yr)return!1;let d=ar(l.st,i),p=e.length,u=Math.max(0,...l.st.cells.map(h=>h.r+h.h-1));e.forEach((h,f)=>{let $=Math.floor(c.w/p),w=c.w>=p?{c:c.c+f*$,w:f===p-1?c.w-$*(p-1):$,r:c.r,h:c.h,x:"start",y:"center"}:{c:c.c,w:c.w,r:f===0?c.r:u+f,h:f===0?c.h:1,x:"start",y:"center"};d=jo(d,h,w,l.cols)}),me(s,n,d)}else{let c=s.slots?.[n]??a.default;if(c.length-1+e.length>yr)return!1;let d=we(c,s.layout?.[n]),p=eo(d,i);if(!p)return!1;He(s,n,d.map((u,h)=>h===p[0]?{...u,items:[...u.items.slice(0,p[1]),...e.map(f=>({entry:f})),...u.items.slice(p[1]+1)]}:u),a.default)}return oe(),!0}function Xu(t,e,o){if(o){let f=St().parts[o.section],$=xo(o.section,o.slot),w=$&&De($,f.grid?.[o.slot]);if(!$||!w)return!1;let k=yn(w,f.slots?.[o.slot]??$.default,f.grid?.[o.slot]);if(!k.held[o.h]||JSON.stringify(k.held[o.h].entry)!==JSON.stringify(t))return!1;if(typeof e.grid=="string"&&e.grid===`${o.section}.${o.slot}`&&Ti(e.cell))return me(f,o.slot,kn(k,o.h,e.cell,to(w,k.list,f.grid?.[o.slot]).cols)),oe(),!0;let I=structuredClone(f);return me(f,o.slot,hi(k,o.h)),Xu(t,e)?!0:(St().parts[o.section]=I,!1)}if(typeof e.grid=="string"&&Ti(e.cell)){let[f,$]=e.grid.split(".");if(!f||!$||!Vt.includes(f))return!1;let w=St().parts[f],k=xo(f,$),I=k&&De(k,w.grid?.[$]);if(!k||!I||!k.kinds.includes(oo(t))||typeof t=="string"&&ta(f,t))return!1;let X=yn(I,w.slots?.[$]??k.default,w.grid?.[$]);if(X.list.length>=yr)return!1;let G={...e.cell,x:e.cell.x??"start",y:e.cell.y??"center"};return me(w,$,jo(X,t,G,to(I,X.list,w.grid?.[$]).cols)),oe(),!0}let n=typeof e.to=="string"?e.to:typeof e.toSlot=="string"?e.toSlot:"",[r,i,s]=n.split(".");if(!r||!i||!Vt.includes(r))return!1;let a=St().parts[r],c=(Re.find(f=>f.id===a.part)?.slots??{})[i],d=oo(t);if(!c||!c.kinds.includes(d)||typeof t=="string"&&ta(r,t))return!1;let p=a.slots?.[i]??c.default;if(p.length>=yr)return!1;let u=[...we(p,a.layout?.[i]),{items:[{entry:t}]}],h=e.where;if(typeof e.to=="string"&&(h==="before"||h==="after"||h==="above"||h==="below")){let f=eo(u,Number(s));f&&(u=Ps(u,u.length-1,0,f[0],f[1],h))}return He(a,i,u,c.default),oe(),!0}function Zs(t,e,o){Te(!0),We={entry:t,chip:e,...o?{held:o}:{}},e?.setAttribute("aria-pressed","true"),Ln()?.postMessage({mwPlace:{kind:oo(t),own:typeof t=="string"&&!o}},"*"),vr("Now click or tap where it goes in the preview. Spots that take it are outlined. Press Escape or tap the piece again to stop.")}function Te(t){We&&(We.chip?.setAttribute("aria-pressed","false"),We=null,t&&Ln()?.postMessage({mwPlaceEnd:!0},"*"),vr())}function vr(t){let e=document.querySelector("#pv-drawer .pv-drawer-note");e&&(e.textContent=t??"Drag a piece onto the page, or tap it and then tap where it goes. Spots that take it light up.")}function Iu(t,e){let o=Z("pv-frame"),n=Z("pv-fit").getBoundingClientRect();if(t<n.left||t>n.right||e<n.top||e>n.bottom)return null;let r=o.getBoundingClientRect(),i=r.width/(o.offsetWidth||1);return{x:(t-r.left)/i,y:(e-r.top)/i}}function Bu(t,e,o,n){t.addEventListener("pointerdown",r=>{if(r.button!==0)return;let i=r.clientX,s=r.clientY,a=null,l=null;t.setPointerCapture(r.pointerId);let c=p=>{if(!a){if(Math.abs(p.clientX-i)<6&&Math.abs(p.clientY-s)<6||(l=e(),!l))return;Te(!0),a=document.createElement("div"),a.className="pv-ghost",a.textContent=t.textContent,document.body.append(a),Ln()?.postMessage({mwPlace:{kind:oo(l),own:typeof l=="string"&&!n}},"*"),We={entry:l,chip:null,...n?{held:n}:{}}}a.style.left=`${p.clientX}px`,a.style.top=`${p.clientY}px`;let u=Iu(p.clientX,p.clientY);u&&Ln()?.postMessage({mwPlaceAt:u},"*")},d=p=>{if(t.removeEventListener("pointermove",c),t.removeEventListener("pointerup",d),t.removeEventListener("pointercancel",d),!a){p.type==="pointerup"&&o();return}a.remove();let u=p.type==="pointerup"?Iu(p.clientX,p.clientY):null;u?Ln()?.postMessage({mwPlaceDrop:u},"*"):Te(!0)};t.addEventListener("pointermove",c),t.addEventListener("pointerup",d),t.addEventListener("pointercancel",d)}),t.addEventListener("keydown",r=>{(r.key==="Enter"||r.key===" ")&&(r.preventDefault(),o())})}function ra(){let t=Z("pv-drawer");t.hidden=!no;let e=Z("pv-add");if(e.setAttribute("aria-pressed",String(no)),e.textContent=no?"Close pieces":"Add pieces",!no)return;t.replaceChildren();let o=document.createElement("button");o.type="button",o.className="pv-btn tune-small pv-drawer-close",o.textContent="Close",o.setAttribute("aria-label","Close the pieces drawer"),o.addEventListener("click",()=>{no=!1,Te(!0),ra(),e.focus()}),t.append(o);let n=document.createElement("p");if(n.className="small pv-drawer-note",t.append(n),V.width==="phone"||Ko.matches){n.textContent="Switch to Desktop or Tablet to add pieces. Phones get the look settings.";return}vr();let r=document.createElement("div");r.className="pv-drawer-form",r.hidden=!0;let i=!1,s=c=>{let d=document.createElement("div");d.className="pv-drawer-group",d.setAttribute("role","group"),d.setAttribute("aria-label",c);let p=document.createElement("h3");return p.textContent=c,d.append(p),t.append(d),d},a=(c,d,p)=>{let u=document.createElement("button");return u.type="button",u.className=`pv-chip ${p}`,u.textContent=d,u.setAttribute("aria-pressed","false"),c.append(u),u};for(let c of Mi){let d=St().parts[c];for(let[p,u]of Object.entries(Re.find(h=>h.id===d.part)?.slots??{})){let h=Zo(c,p);if(!h?.st.held.length)continue;i=!0;let f=s(`Waiting to be placed: ${ki[c]}`);f.classList.add("pv-drawer-held"),h.st.held.forEach(($,w)=>{let k=ff($.entry),I={section:c,slot:p,h:w},X=a(f,k,"pv-chip-own");if(Bu(X,()=>$.entry,()=>We?.chip===X?Te(!0):Zs($.entry,X,I),I),$.spot){let G=document.createElement("button");G.type="button",G.className="pv-chip pv-chip-back",G.textContent=`Put it where ${$.by?pe[$.by]??$.by:"the other piece"} was`,G.setAttribute("aria-label",`Put ${k} where ${G.textContent.slice(14)}`),G.addEventListener("click",()=>{let et=Zo(c,p);et?.st.held[w]&&(me(St().parts[c],p,kn(et.st,w,$.spot,et.cols)),oe(),vo?.(),Bt())}),f.append(G)}})}}let l=new Set;for(let c of Mi){let{own:d,custom:p}=mf(c);for(let h of p)l.add(h);if(!d.length)continue;if(i=!0,!t.querySelector(".pv-drawer-spares")){let h=document.createElement("p");h.className="small pv-drawer-spares",h.innerHTML="<strong>Template pieces.</strong> Pieces this layout comes with that aren't on the page now. Take one out and it shows here, ready to add back.",t.append(h)}let u=s(`Template pieces: ${ki[c]}`);for(let h of d){let f=a(u,pe[h]??h,"pv-chip-own");Bu(f,()=>h,()=>We?.chip===f?Te(!0):Zs(h,f))}}if(l.size){i=!0;let c=s("Your own pieces");for(let d of go){if(!l.has(d))continue;let p=a(c,`${wr[d]}\u2026`,"pv-chip-mine");p.addEventListener("click",()=>{Te(!0),vr(`${wr[d]}: fill this in, then click or tap where it goes in the preview.`),queueMicrotask(()=>r.querySelector("input, textarea")?.focus()),Gu?.(r,d,u=>{r.hidden=!0,r.replaceChildren(),Zs(u,p)},()=>{r.hidden=!0,r.replaceChildren(),vr()})})}}t.append(r),i||(n.textContent="Every piece the components on this page can take is already in place. Try another page, or take a piece out in the panel.")}var yf={mini_profile:"Mini profile",post_row:"Post",profile:"Profile",forum_row:"Forum row",cat_head:"Category",topic_row:"Topic row",topic_list_head:"Topic list",board_stats:"Board stats",memberlist_row:"Member list entry",memberlist_head:"Member list",subf_head:"Subforums",redirect_row:"Link forum",crumbs:"Breadcrumb"},xf={a:"link",img:"picture",p:"words",ul:"list",ol:"list",li:"line in a list",button:"button",input:"box to type in",form:"form",nav:"menu",span:"words",strong:"bold words",b:"bold words",em:"words",i:"words",time:"date",table:"table",tr:"table row",td:"table cell",th:"table cell",label:"label",svg:"drawing",details:"drop-down",summary:"drop-down title",select:"menu",h1:"heading",h2:"heading",h3:"heading",h4:"heading",h5:"heading",h6:"heading"};function Ku(t){let e=t.split("@")[0];if(e==="zones/wrapper")return"Page zone";if(e.includes("/")){let[n,r]=e.split("/");return r==="wrapper"?kf[n.split(".")[0]]??"Page":yf[r]??"Page"}let o=Uu.get(e);return o?pe[o]??"Piece":"Piece"}var kf={header:"Header",navigation:"Menu"};function Nu(t){let e=(t.text??"").replace(/\s+/g," ").trim(),o=e.length>28?`${e.slice(0,26)}\u2026`:e;return`${Ku(t.a)}: ${xf[t.tag]??"box"}${o?` "${o}"`:""}`}function Zu(t){let e=r=>"#"+r.map(i=>Math.max(0,Math.min(255,Math.round(i))).toString(16).padStart(2,"0")).join(""),o=/^color\(srgb ([\d.e-]+) ([\d.e-]+) ([\d.e-]+)(?: \/ ([\d.]+))?\)/.exec(t??"");if(o)return{hex:e([o[1],o[2],o[3]].map(r=>Number(r)*255)),alpha:o[4]===void 0?1:Number(o[4])};let n=/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?/.exec(t??"");return n?{hex:e([n[1],n[2],n[3]].map(Number)),alpha:n[4]===void 0?1:Number(n[4])}:null}var ea=t=>{let e=Zu(t);return e&&e.alpha>0?e.hex:""};function Cf(t){if(!Array.isArray(t))return"";let e=t.map(n=>Zu(String(n))).filter(n=>!!n&&n.alpha>0);if(!e.length)return"";let o=e[e.length-1].hex;for(let n=e.length-2;n>=0;n--)o=ao(o,e[n].hex,Math.min(1,e[n].alpha));return o}function Du(t,e){let o=ea(String(t.fg??"")),n=Cf(t.bg);return o&&n&&(e==="light"||e==="dark")?{theme:e,color:o,behind:n}:void 0}function Sf(t,e){let o=t[0],n=o.now??{},r=i=>typeof n[i]=="number"&&Number.isFinite(n[i])?n[i]:0;return{address:o.a,name:Nu(o),parents:t.slice(1).map(i=>({address:i.a,name:Nu(i),seen:Du(i,o.theme)})),seen:Du(o,o.theme),now:{size:r("size"),weight:r("weight"),spacing:r("spacing"),lineHeight:Math.round(r("lineHeight")*20)/20,padX:r("padX"),padY:r("padY"),radius:r("radius"),opacity:r("opacity"),color:ea(String(n.color??"")),background:ea(String(n.background??"")),width:r("width"),pic:n.pic===1},...Array.isArray(o.kids)&&typeof o.me=="number"?{kids:o.kids.filter(i=>Number.isInteger(i)),me:o.me}:{},phone:V.width==="phone",...e?{piece:e}:{}}}var Re=[];function Ju(t){let[e,o,n]=t.id.split("."),r=St();if(!e||!o||!Vt.includes(e))return!1;let i=r.parts[e],s=Re.find(u=>u.id===i.part)?.slots?.[o]?.default;if(!s)return!1;let a=i.slots?.[o]??s,l=we(a,i.layout?.[o]),c=eo(l,Number(n));if(!c)return!1;let d=u=>{let h=Re.find(k=>k.id===i.part)?.slots?.[u],f=l[c[0]].items[c[1]].entry,$=typeof f=="string"?f:f.kind;if(!h||!h.kinds.includes($))return null;let w=i.slots?.[u]??h.default;return typeof f=="string"&&w.some(k=>k===$)?null:h},p=(u,h,f)=>{let $=["header","navigation"];if(!$.includes(e)||!$.includes(u)||u===e)return!1;let w=r.parts[u],k=Re.find(et=>et.id===w.part)?.slots?.[h],I=l[c[0]].items[c[1]].entry,X=typeof I=="string"?I:I.kind;if(!k||!k.kinds.includes(X))return!1;let G=w.slots?.[h]??k.default;return typeof I=="string"&&G.some(et=>et===X)?!1:(Fs(i,o,s,Number(n),w,h,k.default,f),oe(),!0)};if(typeof t.toSlot=="string"){let[u,h]=t.toSlot.split(".");if(u&&h&&u!==e)return p(u,h);let f=u===e&&h&&h!==o?d(h):null;return f?(cr(i,o,s,Number(n),h,f.default),oe(),!0):!1}if(typeof t.to=="string"&&["before","after","above","below"].includes(t.where)){let[u,h,f]=t.to.split(".");if(u&&h&&u!==e)return p(u,h,{index:Number(f),where:t.where});if(u===e&&h&&h!==o){let w=d(h);return w?(cr(i,o,s,Number(n),h,w.default,{index:Number(f),where:t.where}),oe(),!0):!1}let $=u===e&&h===o?eo(l,Number(f)):null;if(!$)return!1;l=Ps(l,c[0],c[1],$[0],$[1],t.where)}else if(t.side==="start"||t.side==="center"||t.side==="end"){l=l.map(f=>({...f,items:f.items.slice()}));let u=l[c[0]],[h]=u.items.splice(c[1],1);delete h.nudge,u.items.length?l.splice(c[0]+(c[1]===0?0:1),0,{align:t.side,items:[h]}):l[c[0]]={align:t.side,items:[h]}}else if(t.move==="up"||t.move==="down"||t.move==="left"||t.move==="right")l=Wo(l,c[0],c[1],t.move);else if(typeof t.dx=="number"&&typeof t.dy=="number"){let u=l[c[0]].items[c[1]],h=u.nudge??[0,0];u.nudge=[Math.max(-te,Math.min(te,Math.round(h[0]+t.dx))),Math.max(-te,Math.min(te,Math.round(h[1]+t.dy)))]}else return!1;return He(i,o,l,s),oe(),!0}var Hu=0,oa={},Ri=null;async function Bt(){let t=++Hu,e=Z("pv-status");e.textContent="Loading\u2026";try{let o=St();na(),xr();let[n,r]=await Promise.all([Sn("base.json"),Sn(`pages/${V.page}.json`)]),i=Object.values(o.parts).map(G=>G.part),s={};await Promise.all(i.map(async G=>s[G]=await Sn(`parts/${G}.json`)));for(let G of Object.values(s))for(let et of Object.values(G.manifest.slots??{}))for(let[mt,Lt]of Object.entries(et.blocks))Lt&&Uu.set(Lt,mt);if(t!==Hu)return;let a={};for(let G of Vt){let et=s[o.parts[G].part];Object.assign(a,Yd(et.manifest,o.parts[G],mt=>et.blocks[mt]?.fields))}Xd(o.tokens)||delete a.cover,JSON.stringify(a)!==JSON.stringify(oa)&&(oa=a,Ri?.());let l=o.tokens.themes,c=!!l.light,d=!!l.dark;V.theme==="dark"&&!d&&(V.theme="light"),V.theme==="light"&&!c&&(V.theme="dark");for(let G of document.querySelectorAll("[data-theme-pick]")){let et=G.dataset.themePick;G.hidden=et==="dark"?!d:!c}let p=V.move&&V.width!=="phone",u=!p,h=!p&&V.width!=="phone"&&!Ko.matches,f=ou(o,{base:n,page:r,parts:s},V.page,{theme:V.theme,markPieces:p||h||u,inspect:u}).html,$=V.viewer==="member"?uf(f):f,w=Z("pv-frame"),k=[];if(p||h)for(let G of Vt){let et=o.parts[G];for(let[mt,Lt]of Object.entries(Re.find(K=>K.id===et.part)?.slots??{})){let K=et.slots?.[mt]??Lt.default,at=(et.grid?.[mt]?.held??[]).map(Q=>Q.entry);k.push({id:`${G}.${mt}`,label:Lt.label,kinds:Lt.kinds,empty:!K.length,held:[...K,...at].filter(Q=>typeof Q=="string")})}}Mi=Vt.filter(G=>$.includes(`data-mw-piece="${G}.`)||$.includes(`data-mw-slot="${G}.`)),Te(!1);let I=Mi.reduce((G,et)=>G+Object.values(o.parts[et].grid??{}).reduce((mt,Lt)=>mt+(Lt.held?.length??0),0),0);I>Fu&&(p||h)&&(no=!0),Fu=I,ra(),w.srcdoc=Su(su(iu($).html),V.scroll,p?"move":h?"edit":"pick",k,V.picked?.address??null),Z("pv-style-note").hidden=p;let X=Z("pv-move-note");X.hidden=!V.move,X.textContent=V.width==="phone"?"Switch to Desktop or Tablet to move things. On phones, boxes stack in their usual place.":$.includes("data-mw-move")||$.includes("data-mw-piece")?"Drag a dashed box to move it. Drop a piece on another piece to put it beside, above or below it. Drop it anywhere else to nudge it a little. Arrow keys work too.":"Nothing on this page can move yet. Try the Hero image header on the Index.",Li(),e.textContent=""}catch(o){console.error(o),e.textContent="The preview didn't load. Please refresh the page and try again."}for(let o of document.querySelectorAll("[data-page]"))o.setAttribute("aria-pressed",String(o.dataset.page===V.page));for(let o of document.querySelectorAll("[data-theme-pick]"))o.setAttribute("aria-pressed",String(o.dataset.themePick===V.theme));for(let o of document.querySelectorAll("[data-viewer]"))o.setAttribute("aria-pressed",String(o.dataset.viewer===V.viewer));for(let o of document.querySelectorAll("[data-width]"))o.setAttribute("aria-pressed",String(o.dataset.width===V.width));Z("pv-move").setAttribute("aria-pressed",String(V.move))}var Vu={desktop:1280,tablet:768,phone:375};function Li(){let t=Z("pv-fit"),e=Z("pv-frame"),o=Z("pv-zoom"),n=t.parentElement,r=parseFloat(getComputedStyle(n).paddingLeft)+parseFloat(getComputedStyle(n).paddingRight),i=Math.max(200,n.clientWidth-r),s=V.width==="desktop"?Math.max(i,Vu.desktop):Vu[V.width],a=i<s,l=a&&!V.zoom?i/s:1,c=Math.round(innerHeight*(Ko.matches?.42:.8));e.style.width=`${s}px`,e.style.height=`${Math.round(c/l)}px`,e.style.transform=l<1?`scale(${l})`:"",t.style.width=`${Math.min(i,s*l)}px`,t.style.height=`${c}px`,t.classList.toggle("pv-zoomed",a&&V.zoom),o.hidden=!a,o.setAttribute("aria-pressed",String(V.zoom)),o.textContent=V.zoom?"Fit to screen":"Zoom in"}var ju,Lf=()=>{clearTimeout(ju),ju=setTimeout(()=>{Bt()},180)};async function Ef(){let[t,e,o]=await Promise.all([Sn("specs.json"),Sn("parts.json"),Sn("fonts.json")]);Re=e,Ei=t,Z("pv-frame").addEventListener("load",Pu);let n=Z("pv-spec");for(let w of t)n.append(Object.assign(document.createElement("option"),{value:w.id,textContent:w.name}));t.length===1&&(n.hidden=!0,n.previousElementSibling?.removeAttribute("for"),Object.assign(Z("pv-base"),{hidden:!1,textContent:t[0].name})),V.spec=t[0].id,t[0].spec.tokens.themes.defaultTheme==="dark"&&(V.theme="dark");let r=yu(Z("pv-tune"),{parts:e,fonts:o.groups,spec:St,theme:()=>{let w=St().tokens.themes;return w[V.theme]||(V.theme=w.light?"light":"dark"),V.theme},change(w,k){yo=null,w(St()),k?r.redraw():r.refresh(),Lf(),oe()},fieldRoles:()=>oa,picked:()=>V.picked,splitParts:w=>Yu(w).map(k=>pe[k]),splitPiece:w=>{vf(w)&&(V.picked=null,Z("pv-frame").contentWindow?.postMessage({mwSelect:null},"*"),Bt(),r.redraw())},pick(w){if(!w){V.picked=null,Z("pv-frame").contentWindow?.postMessage({mwSelect:null},"*"),r.redraw();return}let k=V.picked;if(k?.address===w){r.redraw();return}let I=k?k.parents.findIndex(X=>X.address===w):-1;if(k&&I>=0)V.picked={address:w,name:k.parents[I].name,parents:k.parents.slice(I+1),now:{...k.now,padX:0,padY:0,radius:0,color:"",background:""},seen:k.parents[I].seen,phone:k.phone};else if(V.picked={address:w,name:Ku(w),parents:[],now:{size:0,weight:0,spacing:0,lineHeight:0,padX:0,padY:0,radius:0,opacity:0,color:"",background:"",width:0},phone:V.width==="phone"},V.move){V.move=!1,r.redraw(),Bt();return}Z("pv-frame").contentWindow?.postMessage({mwSelect:w},"*"),r.redraw()},showColor(w,k){yo={hex:w,kind:k,pages:["index","topic","profile","forum","members"].filter(I=>I!==V.page)},Pu()},showPage(w){V.page!==w&&(V.page=w,V.scroll=null,Bt())},reset(){Ks()}});Ri=()=>r.redraw(),Ks=()=>{kt.spec?ro.set(V.spec,structuredClone(kt.spec)):ro.delete(V.spec),Wu(),Ci(),r.redraw(),Bt()},Z("pv-back").addEventListener("click",()=>Ks()),vo=()=>{r.redraw(),oe()},Gu=r.customPiece,Z("pv-add").addEventListener("click",()=>{no=!no,no&&V.move&&(V.move=!1,Bt()),Te(!0),ra()}),addEventListener("keydown",w=>{w.key==="Escape"&&(We?Te(!0):V.picked&&!w.target?.closest?.("input, textarea, wa-select, wa-dialog, .cp-panel")&&(V.picked=null,Ln()?.postMessage({mwSelect:null},"*"),r.redraw()))});let i=()=>r.redraw();kt.member=await Lu();let s=new URLSearchParams(location.search).get("skin"),a=Ru();if(kt.member){await Js().catch(()=>{});let w=s??a?.savedId;w&&kt.list.some(k=>k.id===w)&&(await _u(w,i),a&&a.savedId===w&&(ro.set(V.spec,Qs(a.spec)),Z("pv-name").value=a.name,br(a),je("Your unsaved changes are back. Press Save changes to keep them.")))}!kt.id&&a&&!a.savedId&&Ei.some(w=>w.id===a.base)&&(V.spec=a.base,n.value=a.base,ro.set(V.spec,Qs(a.spec)),Z("pv-name").value=a.name,br(a),je(kt.member?"Your unsaved changes are back. Press Save to keep them.":"Your changes from last time are back.")),Ai(),Z("pv-name").addEventListener("input",oe),Z("pv-save").addEventListener("click",()=>{zu(!1)}),Z("pv-save-new").addEventListener("click",()=>{zu(!0)}),Z("pv-saved").addEventListener("change",w=>{let k=w.target.value;k&&_u(k,i)}),Z("pv-delete").addEventListener("click",async()=>{let w=Z("pv-name").value||"this skin";if(!(!kt.id||!confirm(`Delete ${w}? This can't be undone.`))){try{await Mu(kt.id),kt.id="",kt.spec=null,history.replaceState(null,"",location.pathname),await Js(),oe(),je(`Deleted ${w}. What's on screen stays until you leave or press Undo all changes.`)}catch(k){je(k.message)}Ai()}}),Z("pv-zoom").addEventListener("click",()=>{V.zoom=!V.zoom,Li()}),new ResizeObserver(()=>Li()).observe(Z("pv-fit").parentElement);let l=()=>{Z("pv-move").hidden=Ko.matches,Z("pv-add").hidden=Ko.matches,Ko.matches&&V.move&&(V.move=!1,Bt()),Li()};Ko.addEventListener("change",l),l();let c="musewith-preview-a11y",d={};try{d=JSON.parse(localStorage.getItem(c)??"{}")??{}}catch{d={}}d.calm===void 0&&matchMedia("(prefers-reduced-motion: reduce)").matches&&(d.calm=!0);let p=Z("pv-a11y-btn"),u=Z("pv-a11y-menu");for(let w of u.querySelectorAll("input[data-a11y]")){let k=w.dataset.a11y;w.checked=!!d[k],document.body.classList.toggle(`pv-${k}`,w.checked),w.addEventListener("change",()=>{d[k]=w.checked,document.body.classList.toggle(`pv-${k}`,w.checked);try{localStorage.setItem(c,JSON.stringify(d))}catch{}})}let h=w=>{u.hidden=!w,p.setAttribute("aria-expanded",String(w))};p.addEventListener("click",()=>{h(u.hasAttribute("hidden")),u.hidden||u.querySelector("input")?.focus()}),u.addEventListener("keydown",w=>{w.key==="Escape"&&(h(!1),p.focus())}),addEventListener("pointerdown",w=>{!u.hidden&&!w.target.closest?.(".pv-a11y")&&h(!1)});let f="musewith-preview-tips";try{Z("pv-tips").hidden=localStorage.getItem(f)==="seen"}catch{Z("pv-tips").hidden=!1}Z("pv-tips-ok").addEventListener("click",()=>{Z("pv-tips").hidden=!0;try{localStorage.setItem(f,"seen")}catch{}}),Z("pv-undo").addEventListener("click",()=>Si(!0)),Z("pv-redo").addEventListener("click",()=>Si(!1));let $=w=>{if(!(w.ctrlKey||w.metaKey))return!1;let k=w.key.toLowerCase();if(k==="z")Si(!w.shiftKey);else if(k==="y")Si(!1);else return!1;return!0};addEventListener("keydown",w=>{let k=w.target;k&&(k.closest("input, textarea, [contenteditable]")||k.tagName==="WA-INPUT")||$(w)&&w.preventDefault()}),addEventListener("message",w=>{w.source===Z("pv-frame").contentWindow&&w.data?.mwKey&&$(w.data.mwKey)}),xr(),Z("pv-move").addEventListener("click",()=>{V.move=!V.move,V.move&&(V.picked=null,r.redraw()),Bt()}),qu=()=>{if(r.redraw(),Z("pv-tune").scrollTo({top:0}),document.body.classList.contains("pv-keys")){let w=document.querySelector(".tune-inspect h3");w&&(w.tabIndex=-1,w.focus())}},n.addEventListener("change",()=>{V.spec=n.value,V.scroll=null,r.redraw(),Bt()}),document.addEventListener("click",w=>{let k=w.target.closest(".pv-tools button, .pv-framebar button");if(k){if(k.dataset.page)V.page=k.dataset.page,V.scroll=null;else if(k.dataset.themePick)V.theme=k.dataset.themePick;else if(k.dataset.viewer)V.viewer=k.dataset.viewer;else if(k.dataset.width)V.width=k.dataset.width,V.zoom=!1;else return;r.redraw(),Bt()}}),await Bt(),r.redraw()}Ef();})();
