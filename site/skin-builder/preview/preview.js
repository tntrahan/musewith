"use strict";(()=>{function dr(t){let e=/^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(t);if(!e)throw new Error(`Not a 6-digit hex color: ${t}`);return{r:parseInt(e[1],16),g:parseInt(e[2],16),b:parseInt(e[3],16)}}function Qo(t){let e=t/255;return e<=.04045?e/12.92:Math.pow((e+.055)/1.055,2.4)}function Mi(t){let{r:e,g:o,b:n}=dr(t);return .2126*Qo(e)+.7152*Qo(o)+.0722*Qo(n)}function _t(t,e){let o=Mi(t),n=Mi(e),[r,i]=o>=n?[o,n]:[n,o];return(r+.05)/(i+.05)}function tn(t){let{r:e,g:o,b:n}=dr(t),r=Qo(e),i=Qo(o),s=Qo(n),a=(r*.4124+i*.3576+s*.1805)/.95047,l=r*.2126+i*.7152+s*.0722,c=(r*.0193+i*.1192+s*.9505)/1.08883,d=g=>g>.008856?Math.cbrt(g):7.787*g+16/116,u=d(a),p=d(l),f=d(c);return{l:116*p-16,a:500*(u-p),b:200*(p-f)}}function na({r:t,g:e,b:o}){let n=r=>Math.round(Math.max(0,Math.min(255,r))).toString(16).padStart(2,"0");return`#${n(t)}${n(e)}${n(o)}`}function ro(t,e,o){let n=dr(t),r=dr(e);return na({r:n.r+(r.r-n.r)*o,g:n.g+(r.g-n.g)*o,b:n.b+(r.b-n.b)*o})}function en(t,e,o=4.5){let r=e.every(i=>Mi(i)<.18)?"#ffffff":"#000000";for(let i=0;i<=100;i++){let s=ro(t,r,i/100);if(e.every(a=>_t(s,a)>=o))return s}return r}function yo(t,e,o,n=4.5){for(let r=0;r<=100;r++){let i=ro(t,o,r/100);if(e.every(s=>_t(i,s)>=n))return i}return null}function pr(t){let e=(t.l+16)/116,o=e+t.a/500,n=e-t.b/200,r=p=>p**3>.008856?p**3:(p-16/116)/7.787,i=r(o)*.95047,s=r(e),a=r(n)*1.08883,l=[i*3.2406+s*-1.5372+a*-.4986,i*-.9689+s*1.8758+a*.0415,i*.0557+s*-.204+a*1.057],[c,d,u]=l.map(p=>{let f=Math.max(0,Math.min(1,p));return 255*(f<=.0031308?12.92*f:1.055*f**(1/2.4)-.055)});return na({r:c,g:d,b:u})}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ra=class extends Event{constructor(t){super("wa-tab-hide",{bubbles:!0,cancelable:!1,composed:!0}),this.detail=t}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ia=class extends Event{constructor(t){super("wa-tab-show",{bubbles:!0,cancelable:!1,composed:!0}),this.detail=t}};/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var ur=globalThis,hr=ur.ShadowRoot&&(ur.ShadyCSS===void 0||ur.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Ti=Symbol(),sa=new WeakMap,An=class{constructor(e,o,n){if(this._$cssResult$=!0,n!==Ti)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=o}get styleSheet(){let e=this.o,o=this.t;if(hr&&e===void 0){let n=o!==void 0&&o.length===1;n&&(e=sa.get(o)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),n&&sa.set(o,e))}return e}toString(){return this.cssText}},aa=t=>new An(typeof t=="string"?t:t+"",void 0,Ti),tt=(t,...e)=>{let o=t.length===1?t[0]:e.reduce((n,r,i)=>n+(s=>{if(s._$cssResult$===!0)return s.cssText;if(typeof s=="number")return s;throw Error("Value passed to 'css' function must be a 'css' function result: "+s+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(r)+t[i+1],t[0]);return new An(o,t,Ti)},la=(t,e)=>{if(hr)t.adoptedStyleSheets=e.map(o=>o instanceof CSSStyleSheet?o:o.styleSheet);else for(let o of e){let n=document.createElement("style"),r=ur.litNonce;r!==void 0&&n.setAttribute("nonce",r),n.textContent=o.cssText,t.appendChild(n)}},Ri=hr?t=>t:t=>t instanceof CSSStyleSheet?(e=>{let o="";for(let n of e.cssRules)o+=n.cssText;return aa(o)})(t):t;/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var{is:uu,defineProperty:hu,getOwnPropertyDescriptor:mu,getOwnPropertyNames:fu,getOwnPropertySymbols:gu,getPrototypeOf:bu}=Object,mr=globalThis,ca=mr.trustedTypes,wu=ca?ca.emptyScript:"",vu=mr.reactiveElementPolyfillSupport,Mn=(t,e)=>t,Tn={toAttribute(t,e){switch(e){case Boolean:t=t?wu:null;break;case Object:case Array:t=t==null?t:JSON.stringify(t)}return t},fromAttribute(t,e){let o=t;switch(e){case Boolean:o=t!==null;break;case Number:o=t===null?null:Number(t);break;case Object:case Array:try{o=JSON.parse(t)}catch{o=null}}return o}},fr=(t,e)=>!uu(t,e),da={attribute:!0,type:String,converter:Tn,reflect:!1,useDefault:!1,hasChanged:fr};Symbol.metadata??=Symbol("metadata"),mr.litPropertyMetadata??=new WeakMap;var Ue=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,o=da){if(o.state&&(o.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((o=Object.create(o)).wrapped=!0),this.elementProperties.set(e,o),!o.noAccessor){let n=Symbol(),r=this.getPropertyDescriptor(e,n,o);r!==void 0&&hu(this.prototype,e,r)}}static getPropertyDescriptor(e,o,n){let{get:r,set:i}=mu(this.prototype,e)??{get(){return this[o]},set(s){this[o]=s}};return{get:r,set(s){let a=r?.call(this);i?.call(this,s),this.requestUpdate(e,a,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??da}static _$Ei(){if(this.hasOwnProperty(Mn("elementProperties")))return;let e=bu(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(Mn("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(Mn("properties"))){let o=this.properties,n=[...fu(o),...gu(o)];for(let r of n)this.createProperty(r,o[r])}let e=this[Symbol.metadata];if(e!==null){let o=litPropertyMetadata.get(e);if(o!==void 0)for(let[n,r]of o)this.elementProperties.set(n,r)}this._$Eh=new Map;for(let[o,n]of this.elementProperties){let r=this._$Eu(o,n);r!==void 0&&this._$Eh.set(r,o)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let o=[];if(Array.isArray(e)){let n=new Set(e.flat(1/0).reverse());for(let r of n)o.unshift(Ri(r))}else e!==void 0&&o.push(Ri(e));return o}static _$Eu(e,o){let n=o.attribute;return n===!1?void 0:typeof n=="string"?n:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,o=this.constructor.elementProperties;for(let n of o.keys())this.hasOwnProperty(n)&&(e.set(n,this[n]),delete this[n]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return la(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,o,n){this._$AK(e,n)}_$ET(e,o){let n=this.constructor.elementProperties.get(e),r=this.constructor._$Eu(e,n);if(r!==void 0&&n.reflect===!0){let i=(n.converter?.toAttribute!==void 0?n.converter:Tn).toAttribute(o,n.type);this._$Em=e,i==null?this.removeAttribute(r):this.setAttribute(r,i),this._$Em=null}}_$AK(e,o){let n=this.constructor,r=n._$Eh.get(e);if(r!==void 0&&this._$Em!==r){let i=n.getPropertyOptions(r),s=typeof i.converter=="function"?{fromAttribute:i.converter}:i.converter?.fromAttribute!==void 0?i.converter:Tn;this._$Em=r;let a=s.fromAttribute(o,i.type);this[r]=a??this._$Ej?.get(r)??a,this._$Em=null}}requestUpdate(e,o,n,r=!1,i){if(e!==void 0){let s=this.constructor;if(r===!1&&(i=this[e]),n??=s.getPropertyOptions(e),!((n.hasChanged??fr)(i,o)||n.useDefault&&n.reflect&&i===this._$Ej?.get(e)&&!this.hasAttribute(s._$Eu(e,n))))return;this.C(e,o,n)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,o,{useDefault:n,reflect:r,wrapped:i},s){n&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,s??o??this[e]),i!==!0||s!==void 0)||(this._$AL.has(e)||(this.hasUpdated||n||(o=void 0),this._$AL.set(e,o)),r===!0&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(o){Promise.reject(o)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[r,i]of this._$Ep)this[r]=i;this._$Ep=void 0}let n=this.constructor.elementProperties;if(n.size>0)for(let[r,i]of n){let{wrapped:s}=i,a=this[r];s!==!0||this._$AL.has(r)||a===void 0||this.C(r,void 0,i,a)}}let e=!1,o=this._$AL;try{e=this.shouldUpdate(o),e?(this.willUpdate(o),this._$EO?.forEach(n=>n.hostUpdate?.()),this.update(o)):this._$EM()}catch(n){throw e=!1,this._$EM(),n}e&&this._$AE(o)}willUpdate(e){}_$AE(e){this._$EO?.forEach(o=>o.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(o=>this._$ET(o,this[o])),this._$EM()}updated(e){}firstUpdated(e){}};Ue.elementStyles=[],Ue.shadowRootOptions={mode:"open"},Ue[Mn("elementProperties")]=new Map,Ue[Mn("finalized")]=new Map,vu?.({ReactiveElement:Ue}),(mr.reactiveElementVersions??=[]).push("2.1.2");/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Oi=globalThis,pa=t=>t,gr=Oi.trustedTypes,ua=gr?gr.createPolicy("lit-html",{createHTML:t=>t}):void 0,zi="$lit$",We=`lit$${Math.random().toFixed(9).slice(2)}$`,Pi="?"+We,yu=`<${Pi}>`,Co=document,_n=()=>Co.createComment(""),On=t=>t===null||typeof t!="object"&&typeof t!="function",Fi=Array.isArray,wa=t=>Fi(t)||typeof t?.[Symbol.iterator]=="function",_i=`[ 	
\f\r]`,Rn=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,ha=/-->/g,ma=/>/g,xo=RegExp(`>|${_i}(?:([^\\s"'>=/]+)(${_i}*=${_i}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),fa=/'/g,ga=/"/g,va=/^(?:script|style|textarea|title)$/i,Ii=t=>(e,...o)=>({_$litType$:t,strings:e,values:o}),K=Ii(1),ya=Ii(2),xa=Ii(3),Ht=Symbol.for("lit-noChange"),vt=Symbol.for("lit-nothing"),ba=new WeakMap,ko=Co.createTreeWalker(Co,129);function ka(t,e){if(!Fi(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return ua!==void 0?ua.createHTML(e):e}var Ca=(t,e)=>{let o=t.length-1,n=[],r,i=e===2?"<svg>":e===3?"<math>":"",s=Rn;for(let a=0;a<o;a++){let l=t[a],c,d,u=-1,p=0;for(;p<l.length&&(s.lastIndex=p,d=s.exec(l),d!==null);)p=s.lastIndex,s===Rn?d[1]==="!--"?s=ha:d[1]!==void 0?s=ma:d[2]!==void 0?(va.test(d[2])&&(r=RegExp("</"+d[2],"g")),s=xo):d[3]!==void 0&&(s=xo):s===xo?d[0]===">"?(s=r??Rn,u=-1):d[1]===void 0?u=-2:(u=s.lastIndex-d[2].length,c=d[1],s=d[3]===void 0?xo:d[3]==='"'?ga:fa):s===ga||s===fa?s=xo:s===ha||s===ma?s=Rn:(s=xo,r=void 0);let f=s===xo&&t[a+1].startsWith("/>")?" ":"";i+=s===Rn?l+yu:u>=0?(n.push(c),l.slice(0,u)+zi+l.slice(u)+We+f):l+We+(u===-2?a:f)}return[ka(t,i+(t[o]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),n]},zn=class t{constructor({strings:e,_$litType$:o},n){let r;this.parts=[];let i=0,s=0,a=e.length-1,l=this.parts,[c,d]=Ca(e,o);if(this.el=t.createElement(c,n),ko.currentNode=this.el.content,o===2||o===3){let u=this.el.content.firstChild;u.replaceWith(...u.childNodes)}for(;(r=ko.nextNode())!==null&&l.length<a;){if(r.nodeType===1){if(r.hasAttributes())for(let u of r.getAttributeNames())if(u.endsWith(zi)){let p=d[s++],f=r.getAttribute(u).split(We),g=/([.?@])?(.*)/.exec(p);l.push({type:1,index:i,name:g[2],strings:f,ctor:g[1]==="."?wr:g[1]==="?"?vr:g[1]==="@"?yr:Lo}),r.removeAttribute(u)}else u.startsWith(We)&&(l.push({type:6,index:i}),r.removeAttribute(u));if(va.test(r.tagName)){let u=r.textContent.split(We),p=u.length-1;if(p>0){r.textContent=gr?gr.emptyScript:"";for(let f=0;f<p;f++)r.append(u[f],_n()),ko.nextNode(),l.push({type:2,index:++i});r.append(u[p],_n())}}}else if(r.nodeType===8)if(r.data===Pi)l.push({type:2,index:i});else{let u=-1;for(;(u=r.data.indexOf(We,u+1))!==-1;)l.push({type:7,index:i}),u+=We.length-1}i++}}static createElement(e,o){let n=Co.createElement("template");return n.innerHTML=e,n}};function So(t,e,o=t,n){if(e===Ht)return e;let r=n!==void 0?o._$Co?.[n]:o._$Cl,i=On(e)?void 0:e._$litDirective$;return r?.constructor!==i&&(r?._$AO?.(!1),i===void 0?r=void 0:(r=new i(t),r._$AT(t,o,n)),n!==void 0?(o._$Co??=[])[n]=r:o._$Cl=r),r!==void 0&&(e=So(t,r._$AS(t,e.values),r,n)),e}var br=class{constructor(e,o){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=o}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:o},parts:n}=this._$AD,r=(e?.creationScope??Co).importNode(o,!0);ko.currentNode=r;let i=ko.nextNode(),s=0,a=0,l=n[0];for(;l!==void 0;){if(s===l.index){let c;l.type===2?c=new on(i,i.nextSibling,this,e):l.type===1?c=new l.ctor(i,l.name,l.strings,this,e):l.type===6&&(c=new xr(i,this,e)),this._$AV.push(c),l=n[++a]}s!==l?.index&&(i=ko.nextNode(),s++)}return ko.currentNode=Co,r}p(e){let o=0;for(let n of this._$AV)n!==void 0&&(n.strings!==void 0?(n._$AI(e,n,o),o+=n.strings.length-2):n._$AI(e[o])),o++}},on=class t{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,o,n,r){this.type=2,this._$AH=vt,this._$AN=void 0,this._$AA=e,this._$AB=o,this._$AM=n,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,o=this._$AM;return o!==void 0&&e?.nodeType===11&&(e=o.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,o=this){e=So(this,e,o),On(e)?e===vt||e==null||e===""?(this._$AH!==vt&&this._$AR(),this._$AH=vt):e!==this._$AH&&e!==Ht&&this._(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):wa(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==vt&&On(this._$AH)?this._$AA.nextSibling.data=e:this.T(Co.createTextNode(e)),this._$AH=e}$(e){let{values:o,_$litType$:n}=e,r=typeof n=="number"?this._$AC(e):(n.el===void 0&&(n.el=zn.createElement(ka(n.h,n.h[0]),this.options)),n);if(this._$AH?._$AD===r)this._$AH.p(o);else{let i=new br(r,this),s=i.u(this.options);i.p(o),this.T(s),this._$AH=i}}_$AC(e){let o=ba.get(e.strings);return o===void 0&&ba.set(e.strings,o=new zn(e)),o}k(e){Fi(this._$AH)||(this._$AH=[],this._$AR());let o=this._$AH,n,r=0;for(let i of e)r===o.length?o.push(n=new t(this.O(_n()),this.O(_n()),this,this.options)):n=o[r],n._$AI(i),r++;r<o.length&&(this._$AR(n&&n._$AB.nextSibling,r),o.length=r)}_$AR(e=this._$AA.nextSibling,o){for(this._$AP?.(!1,!0,o);e!==this._$AB;){let n=pa(e).nextSibling;pa(e).remove(),e=n}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},Lo=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,o,n,r,i){this.type=1,this._$AH=vt,this._$AN=void 0,this.element=e,this.name=o,this._$AM=r,this.options=i,n.length>2||n[0]!==""||n[1]!==""?(this._$AH=Array(n.length-1).fill(new String),this.strings=n):this._$AH=vt}_$AI(e,o=this,n,r){let i=this.strings,s=!1;if(i===void 0)e=So(this,e,o,0),s=!On(e)||e!==this._$AH&&e!==Ht,s&&(this._$AH=e);else{let a=e,l,c;for(e=i[0],l=0;l<i.length-1;l++)c=So(this,a[n+l],o,l),c===Ht&&(c=this._$AH[l]),s||=!On(c)||c!==this._$AH[l],c===vt?e=vt:e!==vt&&(e+=(c??"")+i[l+1]),this._$AH[l]=c}s&&!r&&this.j(e)}j(e){e===vt?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}},wr=class extends Lo{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===vt?void 0:e}},vr=class extends Lo{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==vt)}},yr=class extends Lo{constructor(e,o,n,r,i){super(e,o,n,r,i),this.type=5}_$AI(e,o=this){if((e=So(this,e,o,0)??vt)===Ht)return;let n=this._$AH,r=e===vt&&n!==vt||e.capture!==n.capture||e.once!==n.once||e.passive!==n.passive,i=e!==vt&&(n===vt||r);r&&this.element.removeEventListener(this.name,this,n),i&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},xr=class{constructor(e,o,n){this.element=e,this.type=6,this._$AN=void 0,this._$AM=o,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(e){So(this,e)}},Sa={M:zi,P:We,A:Pi,C:1,L:Ca,R:br,D:wa,V:So,I:on,H:Lo,N:vr,U:yr,B:wr,F:xr},xu=Oi.litHtmlPolyfillSupport;xu?.(zn,on),(Oi.litHtmlVersions??=[]).push("3.3.3");var La=(t,e,o)=>{let n=o?.renderBefore??e,r=n._$litPart$;if(r===void 0){let i=o?.renderBefore??null;n._$litPart$=r=new on(e.insertBefore(_n(),i),i,void 0,o??{})}return r._$AI(t),r};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Bi=globalThis,io=class extends Ue{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let o=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=La(o,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return Ht}};io._$litElement$=!0,io.finalized=!0,Bi.litElementHydrateSupport?.({LitElement:io});var ku=Bi.litElementPolyfillSupport;ku?.({LitElement:io});(Bi.litElementVersions??=[]).push("4.2.2");/**
 * @license
 * Copyright 2022 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ea=tt`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Cu(t,e){return{top:Math.round(t.getBoundingClientRect().top-e.getBoundingClientRect().top),left:Math.round(t.getBoundingClientRect().left-e.getBoundingClientRect().left)}}function Eo(t,e,o="vertical",n="smooth"){let r=Cu(t,e),i=r.top+e.scrollTop,s=r.left+e.scrollLeft,a=e.scrollLeft,l=e.scrollLeft+e.offsetWidth,c=e.scrollTop,d=e.scrollTop+e.offsetHeight;(o==="horizontal"||o==="both")&&(s<a?e.scrollTo({left:s,behavior:n}):s+t.clientWidth>l&&e.scrollTo({left:s-e.offsetWidth+t.clientWidth,behavior:n})),(o==="vertical"||o==="both")&&(i<c?e.scrollTo({top:i,behavior:n}):i+t.clientHeight>d&&e.scrollTo({top:i-e.offsetHeight+t.clientHeight,behavior:n}))}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function et(t,e){let o={waitUntilFirstUpdate:!1,...e};return(n,r)=>{let{update:i}=n,s=Array.isArray(t)?t:[t];n.update=function(a){s.forEach(l=>{let c=l;if(a.has(c)){let d=a.get(c),u=this[c];d!==u&&(!o.waitUntilFirstUpdate||this.hasUpdated)&&this[r](d,u)}}),i.call(this,a)}}}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Su=Object.defineProperty,Lu=Object.getOwnPropertyDescriptor,$a=t=>{throw TypeError(t)},h=(t,e,o,n)=>{for(var r=n>1?void 0:n?Lu(e,o):e,i=t.length-1,s;i>=0;i--)(s=t[i])&&(r=(n?s(e,o,r):s(r))||r);return n&&r&&Su(e,o,r),r},Aa=(t,e,o)=>e.has(t)||$a("Cannot "+o),Ma=(t,e,o)=>(Aa(t,e,"read from private field"),o?o.call(t):e.get(t)),Ta=(t,e,o)=>e.has(t)?$a("Cannot add the same private member more than once"):e instanceof WeakSet?e.add(t):e.set(t,o),Ra=(t,e,o,n)=>(Aa(t,e,"write to private field"),n?n.call(t,o):e.set(t,o),o);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var mt=t=>(e,o)=>{o!==void 0?o.addInitializer(()=>{customElements.define(t,e)}):customElements.define(t,e)};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Eu={attribute:!0,type:String,converter:Tn,reflect:!1,hasChanged:fr},$u=(t=Eu,e,o)=>{let{kind:n,metadata:r}=o,i=globalThis.litPropertyMetadata.get(r);if(i===void 0&&globalThis.litPropertyMetadata.set(r,i=new Map),n==="setter"&&((t=Object.create(t)).wrapped=!0),i.set(o.name,t),n==="accessor"){let{name:s}=o;return{set(a){let l=e.get.call(this);e.set.call(this,a),this.requestUpdate(s,l,t,!0,a)},init(a){return a!==void 0&&this.C(s,void 0,t,a),a}}}if(n==="setter"){let{name:s}=o;return function(a){let l=this[s];e.call(this,a),this.requestUpdate(s,l,t,!0,a)}}throw Error("Unsupported decorator location: "+n)};function x(t){return(e,o)=>typeof o=="object"?$u(t,e,o):((n,r,i)=>{let s=r.hasOwnProperty(i);return r.constructor.createProperty(i,n),s?Object.getOwnPropertyDescriptor(r,i):void 0})(t,e,o)}/**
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
 */var $o=(t,e,o)=>(o.configurable=!0,o.enumerable=!0,Reflect.decorate&&typeof e!="object"&&Object.defineProperty(t,e,o),o);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function Q(t,e){return(o,n,r)=>{let i=s=>s.renderRoot?.querySelector(t)??null;if(e){let{get:s,set:a}=typeof n=="object"?o:r??(()=>{let l=Symbol();return{get(){return this[l]},set(c){this[l]=c}}})();return $o(o,n,{get(){let l=s.call(this);return l===void 0&&(l=i(this),(l!==null||this.hasUpdated)&&a.call(this,l)),l}})}return $o(o,n,{get(){return i(this)}})}}/**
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
 *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Au=tt`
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
`,Mu=/;\s+$/;function Tu(t){return t.replace(/[A-Z]/g,e=>`-${e.toLowerCase()}`)}function _a(t){let{property:e,value:o,element:n}=t;if(o){let r=n.getAttribute("style")||"";r&&(r.match(Mu)||(r+=";"),r+=" ");let i=`${e}: ${o}`;return r.includes(i)?void 0:`${r}${i};`}return null}var kr,yt=class extends io{constructor(){super(),Ta(this,kr,!1),this.initialReflectedProperties=new Map,this.didSSR=!!this.shadowRoot,this.customStates={set:(e,o)=>{if(this.internals?.states)try{o?this.internals.states.add(e):this.internals.states.delete(e)}catch(n){if(String(n).includes("must start with '--'"))console.error("Your browser implements an outdated version of CustomStateSet. Consider using a polyfill");else throw n}},has:e=>{if(!this.internals?.states)return!1;try{return this.internals.states.has(e)}catch{return!1}}};try{this.internals=this.attachInternals()}catch{console.error("Element internals are not supported in your browser. Consider using a polyfill")}this.customStates.set("wa-defined",!0);let t=this.constructor;for(let[e,o]of t.elementProperties)o.default==="inherit"&&o.initial!==void 0&&typeof e=="string"&&this.customStates.set(`initial-${e}-${o.initial}`,!0)}static get styles(){let t=Array.isArray(this.css)?this.css:this.css?[this.css]:[];return[Au,...t]}connectedCallback(){super.connectedCallback(),this.didSSR||this.shadowRoot?.prepend(document.createComment(` Web Awesome: https://webawesome.com/docs/components/${this.localName.replace("wa-","")} `)),this.didSSR&&this.updateComplete.then(()=>{this.shadowRoot?.prepend(document.createComment(` Web Awesome: https://webawesome.com/docs/components/${this.localName.replace("wa-","")} `))})}attributeChangedCallback(t,e,o){Ma(this,kr)||(this.constructor.elementProperties.forEach((n,r)=>{n.reflect&&this[r]!=null&&this.initialReflectedProperties.set(r,this[r])}),Ra(this,kr,!0)),super.attributeChangedCallback(t,e,o)}willUpdate(t){super.willUpdate(t),this.initialReflectedProperties.forEach((e,o)=>{t.has(o)&&this[o]==null&&(this[o]=e)})}firstUpdated(t){super.firstUpdated(t),this.didSSR&&this.shadowRoot?.querySelectorAll("slot").forEach(e=>{e.dispatchEvent(new Event("slotchange",{bubbles:!0,composed:!1,cancelable:!1}))})}update(t){try{super.update(t)}catch(e){if(this.didSSR&&!this.hasUpdated){let o=new Event("lit-hydration-error",{bubbles:!0,composed:!0,cancelable:!1});o.error=e,this.dispatchEvent(o)}throw e}}setStyle(t,e){if(!this.style){let o=_a({property:Tu(t),value:e,element:this});o&&this.setAttribute("style",o);return}this.style[t]=e}setStyleProperty(t,e){if(!this.style){let o=_a({property:t,value:e,element:this});o&&this.setAttribute("style",o);return}this.style.setProperty(t,e)}relayNativeEvent(t,e){t.stopImmediatePropagation(),this.dispatchEvent(new t.constructor(t.type,{...t,...e}))}};kr=new WeakMap;h([x()],yt.prototype,"dir",2);h([x()],yt.prototype,"lang",2);h([x({type:Boolean,reflect:!0,attribute:"did-ssr"})],yt.prototype,"didSSR",2);var Di=new Set,nn=new Map,qe,Ni="ltr",Hi="en",Oa=typeof MutationObserver<"u"&&typeof document<"u"&&typeof document.documentElement<"u";if(Oa){let t=new MutationObserver(za);Ni=document.documentElement.dir||"ltr",Hi=document.documentElement.lang||navigator.language,t.observe(document.documentElement,{attributes:!0,attributeFilter:["dir","lang"]})}function Pn(...t){t.map(e=>{let o=e.$code.toLowerCase();nn.has(o)?nn.set(o,Object.assign(Object.assign({},nn.get(o)),e)):nn.set(o,e),qe||(qe=e)}),za()}function za(){Oa&&(Ni=document.documentElement.dir||"ltr",Hi=document.documentElement.lang||navigator.language),[...Di.keys()].map(t=>{typeof t.requestUpdate=="function"&&t.requestUpdate()})}var Cr=class{constructor(e){this.host=e,this.host.addController(this)}hostConnected(){Di.add(this.host)}hostDisconnected(){Di.delete(this.host)}dir(){return`${this.host.dir||Ni}`.toLowerCase()}lang(){let e=`${this.host.lang||Hi}`.toLowerCase().replace(/_/g,"-");try{return new Intl.Locale(e),e}catch{return qe?qe.$code.toLowerCase():"en"}}getTranslationData(e){var o,n;let r;try{r=new Intl.Locale(e.replace(/_/g,"-"))}catch{return{locale:void 0,language:"",region:"",primary:void 0,secondary:void 0}}let i=r.language.toLowerCase(),s=(n=(o=r.region)===null||o===void 0?void 0:o.toLowerCase())!==null&&n!==void 0?n:"",a=nn.get(`${i}-${s}`),l=nn.get(i);return{locale:r,language:i,region:s,primary:a,secondary:l}}exists(e,o){var n;let{primary:r,secondary:i}=this.getTranslationData((n=o.lang)!==null&&n!==void 0?n:this.lang());return o=Object.assign({includeFallback:!1},o),!!(r&&r[e]||i&&i[e]||o.includeFallback&&qe&&qe[e])}term(e,...o){let{primary:n,secondary:r}=this.getTranslationData(this.lang()),i;if(n&&n[e])i=n[e];else if(r&&r[e])i=r[e];else if(qe&&qe[e])i=qe[e];else return console.error(`No translation found for: ${String(e)}`),String(e);return typeof i=="function"?i(...o):i}date(e,o){return e=new Date(e),new Intl.DateTimeFormat(this.lang(),o).format(e)}number(e,o){return e=Number(e),isNaN(e)?"":new Intl.NumberFormat(this.lang(),o).format(e)}relativeTime(e,o,n){return new Intl.RelativeTimeFormat(this.lang(),n).format(e,o)}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Pa={$code:"en",$name:"English",$dir:"ltr",alignCenter:"Align center",alignEnd:"Align end",alignJustify:"Justify",alignment:"Alignment",alignStart:"Align start",allTagsRemoved:"All tags removed",alternativeText:"Alternative text",am:"AM",apply:"Apply",autosizeColumn:"Autosize column",blockquote:"Blockquote",bold:"Bold",bulletList:"Bulleted list",caption:"Caption",captions:"Captions",carousel:"Carousel",cell:"Cell",chooseDate:"Choose date",chooseDecade:"Choose decade",chooseMonth:"Choose month",chooseTime:"Choose time",chooseYear:"Choose year",clearEntry:"Clear entry",clearFilter:"Clear filter",clearFormatting:"Clear formatting",clearSort:"Clear sort",close:"Close",closeCalendar:"Close calendar",closeTimeInput:"Close time picker",code:"Code",codeBlock:"Code block",collapseRow:"Collapse row",colorBlue:"Blue",colorGray:"Gray",colorGreen:"Green",colorOrange:"Orange",colorPink:"Pink",colorPurple:"Purple",colorRed:"Red",colorYellow:"Yellow",column:"Column",columnMenu:"Column options",columnMovedToPosition:(t,e,o)=>`${t} moved to position ${e} of ${o}`,columns:"Columns",compactPageXOfY:(t,e)=>`${t} of ${e}`,completed:"Completed",copied:"Copied",copy:"Copy",createOption:t=>`Create "${t}"`,currentlyPlaying:"currently playing",currentValue:"Current value",date:"Date",datePickerKeyboardHelp:"Use arrow keys to change values; press Alt+Down Arrow to open the calendar.",day:"Day",dayPeriod:"AM/PM",decrement:"Decrement",deleteColumn:"Delete column",deleteRow:"Delete row",deleteTable:"Delete table",deselectAllRows:"Deselect all rows",disabled:"Disabled",dropFileHere:"Drop file here or click to browse",dropFilesHere:"Drop files here or click to browse",editEmbed:"Edit embed",editImage:"Edit image",editLink:"Edit link",embed:"Embed",embedPlaceholder:"Paste a URL or embed code",embedRemoved:"Embed removed",embedUrl:"Embed URL",empty:"Empty",endDate:"End date",enterAtLeastNumCharacters:t=>`Enter at least ${t} characters`,enterFullscreen:"Enter fullscreen",enterUpToNumCharacters:t=>`Enter up to ${t} characters`,error:"Error",exitFullscreen:"Exit fullscreen",expandRow:"Expand row",filterByColumn:t=>`Filter by ${t}`,filterFrom:"From",filterMax:"Max",filterMin:"Min",filterTo:"To",firstPage:"First page",formatMenu:"More formatting",formatting:"Formatting",goToSlide:(t,e)=>`Go to slide ${t} of ${e}`,heading:"Heading",headingLevel:t=>`Heading ${t}`,hideColumn:"Hide column",hidePassword:"Hide password",highlight:"Highlight",highlightColor:"Highlight color",horizontalRule:"Horizontal rule",hour:"Hour",image:"Image",imageRemoved:"Image removed",imageUrl:"Image URL",incompleteDate:"Enter a valid date.",increment:"Increment",indent:"Indent",inlineWithText:"In line with text",insertColumnAfter:"Insert column after",insertColumnBefore:"Insert column before",insertEmbed:"Insert embed",insertImage:"Insert image",insertLink:"Insert link",insertRowAbove:"Insert row above",insertRowBelow:"Insert row below",insertTable:"Insert table",insertTableOfSize:(t,e)=>`Insert ${t} by ${e} table`,italic:"Italic",jumpBackwardX:t=>`Jump back ${t} pages`,jumpForwardX:t=>`Jump forward ${t} pages`,keyAlt:"Alt",keyCtrl:"Ctrl",keyShift:"Shift",lastPage:"Last page",lightbox:"Lightbox",link:"Link",linkRemoved:"Link removed",linkUrl:"Link URL",lists:"Lists",loading:"Loading",locked:"Locked",mediaLoadError:"Unable to load media",mergeCells:"Merge cells",minute:"Minute",month:"Month",moreOptions:"More Options",moveColumnAfter:"Move column after",moveColumnBefore:"Move column before",moveRowDown:"Move row down",moveRowUp:"Move row up",mute:"Mute",nextDecade:"Next decade",nextMonth:"Next month",nextPage:"Next page",nextSlide:"Next slide",nextVideo:"Next Video",nextYear:"Next year",noColor:"No color",noData:"No data",noOptions:"No options",noResults:"No matching results",noSuggestions:"No suggestions",notCompleted:"Not completed",now:"Now",numCharacters:t=>t===1?"1 character":`${t} characters`,numCharactersRemaining:t=>t===1?"1 character remaining":`${t} characters remaining`,numOptionsAvailable:t=>t===0?"No options available":t===1?"1 option available":`${t} options available`,numOptionsSelected:t=>t===0?"No options selected":t===1?"1 option selected":`${t} options selected`,numRowsCopied:t=>t===1?"1 row copied":`${t} rows copied`,numRowsSelected:t=>t===1?"1 row selected":`${t} rows selected`,openInNewTab:"Open in new tab",openLink:"Open link",optionPosition:(t,e,o)=>`${t}, ${e} of ${o}`,optionsLoadError:"Options could not be loaded",orderedList:"Numbered list",outdent:"Outdent",pageXOfY:(t,e)=>`Page ${t} of ${e}`,pagination:"Pagination",paragraph:"Paragraph",pasteAsPlainText:"Paste as plain text",pause:"Pause",pauseAnimation:"Pause animation",pictureInPicture:"Picture in picture",pinLeft:"Pin left",pinRight:"Pin right",play:"Play",playAnimation:"Play animation",playbackSpeed:"Playback speed",playlist:"Playlist",pm:"PM",previousDecade:"Previous decade",previousMonth:"Previous month",previousPage:"Previous page",previousSlide:"Previous slide",previousVideo:"Previous video",previousYear:"Previous year",progress:"Progress",rangeTooLong:t=>t===1?"Select a range no longer than 1 day":`Select a range no longer than ${t} days`,rangeTooShort:t=>t===1?"Select a range at least 1 day long":`Select a range at least ${t} days long`,readonly:"Read-only",redo:"Redo",remove:"Remove",removeLink:"Remove link",resetColumns:"Reset columns",resize:"Resize",resizeColumn:"Resize column",row:"Row",rowsAndColumns:(t,e)=>`${t} rows, ${e} columns`,rowsPerPage:"Rows per page",scrollableRegion:"Scrollable region",scrollToEnd:"Scroll to end",scrollToStart:"Scroll to start",search:"Search",second:"Second",seek:"Seek",seekProgress:(t,e)=>`${t} of ${e}`,selectAColorFromTheScreen:"Select a color from the screen",selectAllRows:"Select all rows",selectCell:"Select cell",selected:"Selected",selectedDateLabel:t=>`Selected: ${t}`,selectedRangeLabel:t=>`Selected range: ${t}`,selectGroup:"Select group",selectionCleared:"Selection cleared",selectRow:"Select row",selectTable:"Select table",showingNofMRows:(t,e)=>`Showing ${t} of ${e} rows`,showingXtoYofZ:(t,e,o)=>`${t}\u2013${e} of ${o}`,showPassword:"Show password",slideNum:t=>`Slide ${t}`,sortAscending:"Sort ascending",sortColumn:"Sort column",sortDescending:"Sort descending",splitCell:"Split cell",startDate:"Start date",steps:"Steps",stepXOfY:(t,e)=>`Step ${t} of ${e}`,strikethrough:"Strikethrough",subscript:"Subscript",suggestions:"Suggestions",suggestionsAvailable:t=>t===1?"1 suggestion available":`${t} suggestions available`,suggestionsLoadError:"Suggestions could not be loaded",superscript:"Superscript",tableInserted:"Table inserted",tableOptions:"Table options",tableSize:"Table size",tagAdded:t=>`${t} added`,tagAlreadyAdded:t=>`${t} is already added`,tagInputKeyboardHelp:"Press Backspace or Delete to remove this tag.",tagRemoved:t=>`${t} removed`,textColor:"Text color",textStyle:"Text style",time:"Time",timeInputKeyboardHelp:"Use arrow keys to change values; press Alt+Down Arrow to open the time picker.",title:"Title",today:"Today",toggleColorFormat:"Toggle color format",toggleHeaderColumn:"Header column",toggleHeaderRow:"Header row",tooFewTags:t=>t===1?"Add at least 1 tag":`Add at least ${t} tags`,tooManyTags:t=>t===1?"Add no more than 1 tag":`Add no more than ${t} tags`,underline:"Underline",undo:"Undo",unmute:"Unmute",unpin:"Unpin",unpinColumn:"Unpin column",url:"URL",videoPlayer:"Video player",volume:"Volume",wrapTextEnd:"Image at end, text wraps",wrapTextStart:"Image at start, text wraps",year:"Year",zoomIn:"Zoom in",zoomOut:"Zoom out"};Pn(Pa);var Fa=Pa;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ot=class extends Cr{lang(){return this.host.didSSR&&!this.host.hasUpdated?this.host.lang||"en":super.lang()}};Pn(Fa);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var ce={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},so=t=>(...e)=>({_$litDirective$:t,values:e}),_e=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,o,n){this._$Ct=e,this._$AM=o,this._$Ci=n}_$AS(e,o){return this.update(e,o)}update(e,o){return this.render(...o)}};/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var xt=so(class extends _e{constructor(t){if(super(t),t.type!==ce.ATTRIBUTE||t.name!=="class"||t.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(t){return" "+Object.keys(t).filter(e=>t[e]).join(" ")+" "}update(t,[e]){if(this.st===void 0){this.st=new Set,t.strings!==void 0&&(this.nt=new Set(t.strings.join(" ").split(/\s/).filter(n=>n!=="")));for(let n in e)e[n]&&!this.nt?.has(n)&&this.st.add(n);return this.render(e)}let o=t.element.classList;for(let n of this.st)n in e||(o.remove(n),this.st.delete(n));for(let n in e){let r=!!e[n];r===this.st.has(n)||this.nt?.has(n)||(r?(o.add(n),this.st.add(n)):(o.remove(n),this.st.delete(n)))}return Ht}});/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ee=class extends yt{constructor(){super(...arguments),this.tabs=[],this.focusableTabs=[],this.panels=[],this.localize=new Ot(this),this.hasScrollControls=!1,this.active="",this.placement="top",this.activation="auto",this.withoutScrollControls=!1}connectedCallback(){super.connectedCallback(),!!1&&(this.resizeObserver=new ResizeObserver(()=>{this.updateScrollControls()}),this.mutationObserver=new MutationObserver(t=>{t.some(o=>!["aria-labelledby","aria-controls"].includes(o.attributeName))&&setTimeout(()=>this.setAriaLabels());let e=t.filter(o=>o.target.closest("wa-tab-group")===this);if(e.some(o=>o.attributeName==="disabled"))this.syncTabsAndPanels();else if(e.some(o=>o.attributeName==="active")){let n=e.filter(r=>r.attributeName==="active"&&r.target.tagName.toLowerCase()==="wa-tab").map(r=>r.target).find(r=>r.active);n&&n.closest("wa-tab-group")===this&&this.setActiveTab(n)}}),this.updateComplete.then(()=>{this.syncTabsAndPanels(),this.mutationObserver.observe(this,{attributes:!0,childList:!0,subtree:!0}),this.resizeObserver.observe(this.nav);let t=this.getActiveTab()??this.tabs[0];this.active&&(t=this.tabs.find(o=>o.panel===this.active)??t),t&&this.setActiveTab(t,{emitEvents:!1,scroll:!1}),new IntersectionObserver((o,n)=>{o[0].intersectionRatio>0&&(this.activeTab&&["top","bottom"].includes(this.placement)&&Eo(this.activeTab,this.nav,"horizontal","auto"),n.unobserve(o[0].target))}).observe(this.tabGroup)}))}disconnectedCallback(){super.disconnectedCallback(),this.mutationObserver?.disconnect(),this.nav&&this.resizeObserver?.unobserve(this.nav)}getAllTabs(){return[...this.shadowRoot.querySelector('slot[name="nav"]').assignedElements()].filter(e=>e.tagName.toLowerCase()==="wa-tab")}getAllPanels(){return[...this.defaultSlot.assignedElements()].filter(t=>t.tagName.toLowerCase()==="wa-tab-panel")}getActiveTab(){return this.tabs.find(t=>t.active)}handleClick(t){let o=t.target.closest("wa-tab");o?.closest("wa-tab-group")===this&&o!==null&&this.setActiveTab(o,{scrollBehavior:"smooth"})}handleKeyDown(t){let o=t.target.closest("wa-tab");if(o?.closest("wa-tab-group")===this){if(["Enter"," "].includes(t.key)){o!==null&&(this.setActiveTab(o,{scrollBehavior:"smooth"}),t.preventDefault());return}if(["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Home","End"].includes(t.key)){let r=this.tabs.find(a=>a.matches(":focus")),i=this.localize.dir()==="rtl",s=null;if(r?.tagName.toLowerCase()==="wa-tab"){if(t.key==="Home")s=this.focusableTabs[0];else if(t.key==="End")s=this.focusableTabs[this.focusableTabs.length-1];else if(["top","bottom"].includes(this.placement)&&t.key===(i?"ArrowRight":"ArrowLeft")||["start","end"].includes(this.placement)&&t.key==="ArrowUp"){let a=this.tabs.findIndex(l=>l===r);s=this.findNextFocusableTab(a,"backward")}else if(["top","bottom"].includes(this.placement)&&t.key===(i?"ArrowLeft":"ArrowRight")||["start","end"].includes(this.placement)&&t.key==="ArrowDown"){let a=this.tabs.findIndex(l=>l===r);s=this.findNextFocusableTab(a,"forward")}if(!s)return;s.tabIndex=0,s.focus({preventScroll:!0}),this.activation==="auto"?this.setActiveTab(s,{scrollBehavior:"smooth"}):this.tabs.forEach(a=>{a.tabIndex=a===s?0:-1}),["top","bottom"].includes(this.placement)&&Eo(s,this.nav,"horizontal"),t.preventDefault()}}}}findNextFocusableTab(t,e){let o=null,n=e==="forward"?1:-1,r=t+n;for(;t<this.tabs.length;){if(o=this.tabs[r]||null,o===null){e==="forward"?o=this.focusableTabs[0]:o=this.focusableTabs[this.focusableTabs.length-1];break}if(!o.disabled)break;r+=n}return o}handleScrollToStart(){this.nav.scroll({left:this.localize.dir()==="rtl"?this.nav.scrollLeft+this.nav.clientWidth:this.nav.scrollLeft-this.nav.clientWidth,behavior:"smooth"})}handleScrollToEnd(){this.nav.scroll({left:this.localize.dir()==="rtl"?this.nav.scrollLeft-this.nav.clientWidth:this.nav.scrollLeft+this.nav.clientWidth,behavior:"smooth"})}setActiveTab(t,e){if(e={emitEvents:!0,scrollBehavior:"auto",scroll:!0,...e},t.closest("wa-tab-group")===this&&t!==this.activeTab&&!t.disabled){let o=this.activeTab;this.active=t.panel,this.activeTab=t,this.tabs.forEach(n=>{n.active=n===this.activeTab,n.tabIndex=n===this.activeTab?0:-1}),this.panels.forEach(n=>n.active=n.name===this.activeTab?.panel),["top","bottom"].includes(this.placement)&&!e.scroll&&Eo(this.activeTab,this.nav,"horizontal",e.scrollBehavior),e.emitEvents&&(o&&this.dispatchEvent(new ra({name:o.panel})),this.dispatchEvent(new ia({name:this.activeTab.panel})))}}setAriaLabels(){this.tabs.forEach(t=>{let e=this.panels.find(o=>o.name===t.panel);e&&(t.setAttribute("aria-controls",e.getAttribute("id")),e.setAttribute("aria-labelledby",t.getAttribute("id")))})}syncTabsAndPanels(){this.tabs=this.getAllTabs(),this.focusableTabs=this.tabs.filter(t=>!t.disabled),this.panels=this.getAllPanels(),this.setAriaLabels(),this.updateComplete.then(()=>this.updateScrollControls())}updateActiveTab(){let t=this.tabs.find(e=>e.panel===this.active);t&&this.setActiveTab(t,{scrollBehavior:"smooth"})}updateScrollControls(){this.withoutScrollControls?this.hasScrollControls=!1:this.hasScrollControls=["top","bottom"].includes(this.placement)&&this.nav.scrollWidth>this.nav.clientWidth+1}render(){let t=this.hasUpdated?this.localize.dir()==="rtl":this.dir==="rtl";return K`
      <div
        part="base tab-group"
        class=${xt({"tab-group":!0,"tab-group-top":this.placement==="top","tab-group-bottom":this.placement==="bottom","tab-group-start":this.placement==="start","tab-group-end":this.placement==="end","tab-group-has-scroll-controls":this.hasScrollControls})}
        @click=${this.handleClick}
        @keydown=${this.handleKeyDown}
      >
        <div class="nav-container" part="nav">
          ${this.hasScrollControls?K`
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

          ${this.hasScrollControls?K`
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
    `}};ee.css=Ea;h([Q(".tab-group")],ee.prototype,"tabGroup",2);h([Q(".body slot")],ee.prototype,"defaultSlot",2);h([Q(".nav")],ee.prototype,"nav",2);h([$t()],ee.prototype,"hasScrollControls",2);h([x({reflect:!0})],ee.prototype,"active",2);h([x()],ee.prototype,"placement",2);h([x()],ee.prototype,"activation",2);h([x({attribute:"without-scroll-controls",type:Boolean})],ee.prototype,"withoutScrollControls",2);h([et("active")],ee.prototype,"updateActiveTab",1);h([et("withoutScrollControls",{waitUntilFirstUpdate:!0})],ee.prototype,"updateScrollControls",1);ee=h([mt("wa-tab-group")],ee);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ia=tt`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ru=0,ao=class extends yt{constructor(){super(...arguments),this.attrId=++Ru,this.componentId=`wa-tab-panel-${this.attrId}`,this.name="",this.active=!1,this.role="tabpanel"}connectedCallback(){super.connectedCallback(),this.id=(this.id||"").length>0?this.id:this.componentId}handleActiveChange(){this.setAttribute("aria-hidden",this.active?"false":"true")}render(){return K`
      <div
        part="base tab-panel"
        class=${xt({"tab-panel":!0,"tab-panel-active":this.active})}
      >
        <slot></slot>
      </div>
    `}};ao.css=Ia;h([x({reflect:!0})],ao.prototype,"name",2);h([x({type:Boolean,reflect:!0})],ao.prototype,"active",2);h([x({reflect:!0})],ao.prototype,"role",2);h([et("active")],ao.prototype,"handleActiveChange",1);ao=h([mt("wa-tab-panel")],ao);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ba=tt`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var _u=0,de=class extends yt{constructor(){super(...arguments),this.attrId=++_u,this.componentId=`wa-tab-${this.attrId}`,this.panel="",this.active=!1,this.disabled=!1,this.tabIndex=0,this.slot="nav",this.role="tab"}handleActiveChange(){this.setAttribute("aria-selected",this.active?"true":"false")}handleDisabledChange(){this.setAttribute("aria-disabled",this.disabled?"true":"false"),this.disabled&&!this.active?this.tabIndex=-1:this.tabIndex=0}render(){return this.id=this.id?.length>0?this.id:this.componentId,K`
      <div
        part="base tab"
        class=${xt({tab:!0,"tab-active":this.active})}
      >
        <slot></slot>
      </div>
    `}};de.css=Ba;h([Q(".tab")],de.prototype,"tab",2);h([x({reflect:!0})],de.prototype,"panel",2);h([x({type:Boolean,reflect:!0})],de.prototype,"active",2);h([x({type:Boolean,reflect:!0})],de.prototype,"disabled",2);h([x({type:Number,reflect:!0})],de.prototype,"tabIndex",2);h([x({reflect:!0})],de.prototype,"slot",2);h([x({reflect:!0})],de.prototype,"role",2);h([et("active")],de.prototype,"handleActiveChange",1);h([et("disabled")],de.prototype,"handleDisabledChange",1);de=h([mt("wa-tab")],de);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Sr=()=>({checkValidity(t){let e=t.input,o={message:"",isValid:!0,invalidKeys:[]};if(!e)return o;let n=!0;if("checkValidity"in e&&(n=e.checkValidity()),n)return o;if(o.isValid=!1,"validationMessage"in e&&(o.message=e.validationMessage),!("validity"in e))return o.invalidKeys.push("customError"),o;for(let r in e.validity){if(r==="valid")continue;let i=r;e.validity[i]&&o.invalidKeys.push(i)}return o}});/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Lr=class extends Event{constructor(){super("wa-invalid",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ou=()=>({observedAttributes:["custom-error"],checkValidity(t){let e={message:"",isValid:!0,invalidKeys:[]};return t.customError&&(e.message=t.customError,e.isValid=!1,e.invalidKeys=["customError"]),e}}),It=class extends yt{constructor(){super(),this.name=null,this.disabled=!1,this.required=!1,this.assumeInteractionOn=["input"],this.validators=[],this.valueHasChanged=!1,this.hasInteracted=!1,this.customError=null,this.emittedEvents=[],this.emitInvalid=t=>{t.target===this&&(this.hasInteracted=!0,this.dispatchEvent(new Lr))},this.handleInteraction=t=>{let e=this.emittedEvents;e.includes(t.type)||e.push(t.type),e.length===this.assumeInteractionOn?.length&&(this.hasInteracted=!0)},"addEventListener"in this&&this.addEventListener("invalid",this.emitInvalid)}static get validators(){return[Ou()]}static get observedAttributes(){let t=new Set(super.observedAttributes||[]);for(let e of this.validators)if(e.observedAttributes)for(let o of e.observedAttributes)t.add(o);return[...t]}connectedCallback(){super.connectedCallback(),this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>{this.updateValidity()}):this.updateValidity(),this.assumeInteractionOn.forEach(t=>{this.addEventListener?.(t,this.handleInteraction)})}firstUpdated(...t){super.firstUpdated(...t),this.updateValidity()}willUpdate(t){if(!!1&&t.has("customError")&&(this.customError||(this.customError=null),this.setCustomValidity(this.customError||"")),t.has("value")||t.has("disabled")||t.has("defaultValue")){let e=this.value;this.updateFormValue(e)}t.has("disabled")&&(this.customStates.set("disabled",this.disabled),(this.hasAttribute("disabled")||!!1&&!this.matches(":disabled"))&&this.toggleAttribute("disabled",this.disabled)),super.willUpdate(t),this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>this.updateValidity()):this.updateValidity()}updateFormValue(t){if(Array.isArray(t)){if(this.name){let e=new FormData;for(let o of t)e.append(this.name,o);this.setValue(e,e)}}else this.setValue(t,t)}get labels(){return this.internals.labels}getForm(){return this.internals.form}set form(t){t?this.setAttribute("form",t):this.removeAttribute("form")}get form(){return this.internals.form}get validity(){return this.internals.validity}get willValidate(){return this.internals.willValidate}get validationMessage(){return this.internals.validationMessage}checkValidity(){return this.updateValidity(),this.internals.checkValidity()}reportValidity(){return this.updateValidity(),this.hasInteracted=!0,this.internals.reportValidity()}get validationTarget(){return this.input||void 0}setValidity(...t){let e=t[0],o=t[1],n=t[2];n||(n=this.validationTarget),this.internals.setValidity(e,o,n||void 0),this.requestUpdate("validity"),this.setCustomStates()}setCustomStates(){let t=!!this.required,e=this.internals.validity.valid,o=this.hasInteracted;this.customStates.set("required",t),this.customStates.set("optional",!t),this.customStates.set("invalid",!e),this.customStates.set("valid",e),this.customStates.set("user-invalid",!e&&o),this.customStates.set("user-valid",e&&o)}setCustomValidity(t){if(!t){this.customError=null,this.setValidity({});return}this.customError=t,this.setValidity({customError:!0},t,this.validationTarget)}formResetCallback(){this.resetValidity(),this.hasInteracted=!1,this.valueHasChanged=!1,this.emittedEvents=[],this.updateValidity()}formDisabledCallback(t){this.disabled=t,this.updateValidity()}formStateRestoreCallback(t,e){this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>{this.value=t,e==="restore"&&this.resetValidity(),this.updateValidity()}):(this.value=t,e==="restore"&&this.resetValidity(),this.updateValidity())}setValue(...t){let[e,o]=t;this.internals.setFormValue(e,o)}get allValidators(){let t=this.constructor.validators||[],e=this.validators||[];return[...t,...e]}resetValidity(){this.setCustomValidity(""),this.setValidity({})}updateValidity(){if(this.disabled||this.hasAttribute("disabled")||!this.willValidate){this.resetValidity();return}let t=this.allValidators;if(!t?.length)return;let e={customError:!!this.customError},o=this.validationTarget||this.input||void 0,n="";for(let r of t){let{isValid:i,message:s,invalidKeys:a}=r.checkValidity(this);i||(n||(n=s),a?.length>=0&&a.forEach(l=>e[l]=!0))}n||(n=this.validationMessage),this.setValidity(e,n,o)}};It.formAssociated=!0;h([x({reflect:!0})],It.prototype,"name",2);h([x({type:Boolean})],It.prototype,"disabled",2);h([x({state:!0,attribute:!1})],It.prototype,"valueHasChanged",2);h([x({state:!0,attribute:!1})],It.prototype,"hasInteracted",2);h([x({attribute:"custom-error",reflect:!0})],It.prototype,"customError",2);h([x({attribute:!1,state:!0,type:Object})],It.prototype,"validity",1);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Da={small:"s",medium:"m",large:"l"},Na=new Set;function Oe(t,e){e in Da&&!Na.has(`${t}:${e}`)&&(Na.add(`${t}:${e}`),console.warn(`[${t}] size="${e}" is deprecated. Use size="${Da[e]}" instead. The long-form value will be removed in the next major version.`))}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var lo=class{constructor(t,...e){this.slotNames=[],this.handleSlotChange=o=>{let n=o.target;(this.slotNames.includes("[default]")&&!n.name||n.name&&this.slotNames.includes(n.name))&&this.host.requestUpdate()},(this.host=t).addController(this),this.slotNames=e}hasDefaultSlot(){return this.host.childNodes?[...this.host.childNodes].some(t=>{if(t.nodeType===Node.TEXT_NODE&&t.textContent.trim()!=="")return!0;if(t.nodeType===Node.ELEMENT_NODE){let e=t;if(e.tagName.toLowerCase()==="wa-visually-hidden")return!1;if(!e.hasAttribute("slot"))return!0}return!1}):!1}hasNamedSlot(t){return this.host.querySelector?.(`:scope > [slot="${t}"]`)!==null}test(t,e){return e&&this.host.didSSR&&!this.host.hasUpdated?!!this.host[e]:t==="[default]"?this.hasDefaultSlot():this.hasNamedSlot(t)}hostConnected(){let t=this.host.shadowRoot;t&&"addEventListener"in t&&t.addEventListener("slotchange",this.handleSlotChange)}hostDisconnected(){let t=this.host.shadowRoot;t&&"removeEventListener"in t&&t.removeEventListener("slotchange",this.handleSlotChange)}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ze=tt`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ha=tt`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Er=tt`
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
 */var ja=Symbol.for(""),zu=t=>{if(t?.r===ja)return t?._$litStatic$};var Vi=(t,...e)=>({_$litStatic$:e.reduce((o,n,r)=>o+(i=>{if(i._$litStatic$!==void 0)return i._$litStatic$;throw Error(`Value passed to 'literal' function must be a 'literal' result: ${i}. Use 'unsafeStatic' to pass non-literal values, but
            take care to ensure page security.`)})(n)+t[r+1],t[0]),r:ja}),Va=new Map,ji=t=>(e,...o)=>{let n=o.length,r,i,s=[],a=[],l,c=0,d=!1;for(;c<n;){for(l=e[c];c<n&&(i=o[c],(r=zu(i))!==void 0);)l+=r+e[++c],d=!0;c!==n&&a.push(i),s.push(l),c++}if(c===n&&s.push(e[n]),d){let u=s.join("$$lit$$");(e=Va.get(u))===void 0&&(s.raw=s,Va.set(u,e=s)),o=a}return t(e,...o)},$r=ji(K),h1=ji(ya),m1=ji(xa);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var st=class extends It{constructor(){super(...arguments),this.assumeInteractionOn=["click"],this.hasSlotController=new lo(this,"[default]","start","end"),this.localize=new Ot(this),this.invalid=!1,this.isIconButton=!1,this.title="",this.variant="neutral",this.appearance="accent",this.size="m",this.withCaret=!1,this.withStart=!1,this.withEnd=!1,this.disabled=!1,this.loading=!1,this.pill=!1,this.type="button"}static get validators(){return[...super.validators,Sr()]}handleSizeChange(){Oe(this.localName,this.size)}constructLightDOMButton(){let t=document.createElement("button");for(let e of this.attributes)e.name!=="style"&&t.setAttribute(e.name,e.value);return t.type=this.type,t.style.position="absolute !important",t.style.width="0 !important",t.style.height="0 !important",t.style.clipPath="inset(50%) !important",t.style.overflow="hidden !important",t.style.whiteSpace="nowrap !important",this.name&&(t.name=this.name),t.value=this.value||"",t}handleClick(t){if(this.disabled||this.loading){t.preventDefault(),t.stopImmediatePropagation();return}if(this.type!=="submit"&&this.type!=="reset"||!this.getForm())return;let o=!1,n=()=>{if(o||(o=!0,window.removeEventListener("click",r),t.defaultPrevented))return;let i=this.constructLightDOMButton();this.parentElement?.append(i),i.click(),i.remove()},r=i=>{i===t&&n()};window.addEventListener("click",r),setTimeout(n)}handleInvalid(){this.dispatchEvent(new Lr)}handleLabelSlotChange(){let t=this.labelSlot.assignedNodes({flatten:!0}),e=!1,o=!1,n=!1,r=!1;[...t].forEach(i=>{if(i.nodeType===Node.ELEMENT_NODE){let s=i;s.localName==="wa-icon"?(o=!0,e||(e=s.label!==void 0)):r=!0}else i.nodeType===Node.TEXT_NODE&&(i.textContent?.trim()||"").length>0&&(n=!0)}),this.isIconButton=o&&!n&&!r,this.customStates.set("icon-button",this.isIconButton),this.isIconButton&&!e&&console.warn('Icon buttons must have a label for screen readers. Add <wa-icon label="..."> to remove this warning.',this)}isButton(){return!this.href}isLink(){return!!this.href}handleDisabledChange(){this.customStates.set("disabled",this.disabled),this.updateValidity()}handleHrefChange(){this.customStates.set("link",this.isLink())}handleLoadingChange(){this.customStates.set("loading",this.loading)}setValue(...t){}click(){this.button.click()}focus(t){this.button.focus(t)}blur(){this.button.blur()}render(){let t=this.isLink(),e=t?Vi`a`:Vi`button`;return $r`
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
        ${this.withCaret?$r`
                <wa-icon part="caret" class="caret" library="system" name="chevron-down" variant="solid"></wa-icon>
              `:""}
        ${this.loading?$r`<wa-spinner part="spinner"></wa-spinner>`:""}
      </${e}>
    `}};st.shadowRootOptions={...It.shadowRootOptions,delegatesFocus:!0};st.css=[Ha,Er,ze];h([Q(".button")],st.prototype,"button",2);h([Q("slot:not([name])")],st.prototype,"labelSlot",2);h([$t()],st.prototype,"invalid",2);h([$t()],st.prototype,"isIconButton",2);h([x()],st.prototype,"title",2);h([x({reflect:!0})],st.prototype,"variant",2);h([x({reflect:!0})],st.prototype,"appearance",2);h([x({reflect:!0})],st.prototype,"size",2);h([et("size")],st.prototype,"handleSizeChange",1);h([x({attribute:"with-caret",type:Boolean,reflect:!0})],st.prototype,"withCaret",2);h([x({attribute:"with-start",type:Boolean})],st.prototype,"withStart",2);h([x({attribute:"with-end",type:Boolean})],st.prototype,"withEnd",2);h([x({type:Boolean})],st.prototype,"disabled",2);h([x({type:Boolean,reflect:!0})],st.prototype,"loading",2);h([x({type:Boolean,reflect:!0})],st.prototype,"pill",2);h([x()],st.prototype,"type",2);h([x({reflect:!0})],st.prototype,"name",2);h([x({reflect:!0})],st.prototype,"value",2);h([x({reflect:!0})],st.prototype,"href",2);h([x()],st.prototype,"target",2);h([x()],st.prototype,"rel",2);h([x()],st.prototype,"download",2);h([x({attribute:"formaction"})],st.prototype,"formAction",2);h([x({attribute:"formenctype"})],st.prototype,"formEnctype",2);h([x({attribute:"formmethod"})],st.prototype,"formMethod",2);h([x({attribute:"formnovalidate",type:Boolean})],st.prototype,"formNoValidate",2);h([x({attribute:"formtarget"})],st.prototype,"formTarget",2);h([et("disabled",{waitUntilFirstUpdate:!0})],st.prototype,"handleDisabledChange",1);h([et("href")],st.prototype,"handleHrefChange",1);h([et("loading",{waitUntilFirstUpdate:!0})],st.prototype,"handleLoadingChange",1);st=h([mt("wa-button")],st);st.disableWarning?.("change-in-update");/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ua=tt`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ui=class extends yt{constructor(){super(...arguments),this.localize=new Ot(this)}render(){return K`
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
    `}};Ui.css=Ua;Ui=h([mt("wa-spinner")],Ui);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Wa=class extends Event{constructor(){super("wa-error",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var qa=class extends Event{constructor(){super("wa-load",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ga=tt`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Wi="",qi="";function co(){return Wi||(Wi=document.querySelector("[data-fa-family]")?.getAttribute("data-fa-family")||"classic"),Wi}function Fn(){return qi||(qi=document.querySelector("[data-fa-variant]")?.getAttribute("data-fa-variant")||"solid"),qi}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Pu="",Gi="";function Za(){return Pu.replace(/\/$/,"")}function Fu(t){Gi=t}function Ka(){if(!Gi){let t=document.querySelector("[data-fa-kit-code]");t&&Fu(t.getAttribute("data-fa-kit-code")||"")}return Gi}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Xa="7.3.0";function Zi(t,e,o){let n="solid";return e==="chisel"&&(n="chisel-regular"),e==="etch"&&(n="etch-solid"),e==="graphite"&&(n="graphite-thin"),e==="jelly"&&(n="jelly-regular",o==="duo-regular"&&(n="jelly-duo-regular"),o==="fill-regular"&&(n="jelly-fill-regular")),e==="jelly-duo"&&(n="jelly-duo-regular"),e==="jelly-fill"&&(n="jelly-fill-regular"),e==="notdog"&&(o==="solid"&&(n="notdog-solid"),o==="duo-solid"&&(n="notdog-duo-solid")),e==="notdog-duo"&&(n="notdog-duo-solid"),e==="slab"&&((o==="solid"||o==="regular")&&(n="slab-regular"),o==="press-regular"&&(n="slab-press-regular")),e==="slab-press"&&(n="slab-press-regular"),e==="slab-duo"&&(n="slab-duo-regular"),e==="slab-press-duo"&&(n="slab-press-duo-regular"),e==="thumbprint"&&(n="thumbprint-light"),e==="utility"&&(n="utility-semibold"),e==="utility-duo"&&(n="utility-duo-semibold"),e==="utility-fill"&&(n="utility-fill-semibold"),e==="whiteboard"&&(n="whiteboard-semibold"),e==="mosaic"&&(n="mosaic-solid"),e==="pixel"&&(n="pixel-regular"),e==="vellum"&&(n="vellum-solid"),e==="classic"&&(o==="thin"&&(n="thin"),o==="light"&&(n="light"),o==="regular"&&(n="regular"),o==="solid"&&(n="solid")),e==="duotone"&&(o==="thin"&&(n="duotone-thin"),o==="light"&&(n="duotone-light"),o==="regular"&&(n="duotone-regular"),o==="solid"&&(n="duotone")),e==="sharp"&&(o==="thin"&&(n="sharp-thin"),o==="light"&&(n="sharp-light"),o==="regular"&&(n="sharp-regular"),o==="solid"&&(n="sharp-solid")),e==="sharp-duotone"&&(o==="thin"&&(n="sharp-duotone-thin"),o==="light"&&(n="sharp-duotone-light"),o==="regular"&&(n="sharp-duotone-regular"),o==="solid"&&(n="sharp-duotone-solid")),e==="brands"&&(n="brands"),n}function Iu(t,e,o){let n=Zi(t,e,o),r=Za();if(r)return`${r}/${n}/${t}.svg`;let i=Ka();return i.length>0?`https://ka-p.fontawesome.com/releases/v${Xa}/svgs/${n}/${t}.svg?token=${encodeURIComponent(i)}`:`https://ka-f.fontawesome.com/releases/v${Xa}/svgs/${n}/${t}.svg`}var Bu={name:"default",resolver:(t,e,o)=>Iu(t,e||co(),o||Fn()),mutator:(t,e)=>{if(t.hasAttribute("fill")||t.setAttribute("fill","currentColor"),e&&!t.hasAttribute("data-duotone-initialized")){let o=e.family||co(),{variant:n}=e;if(o==="duotone"||o==="sharp-duotone"||o==="notdog-duo"||o==="notdog"&&n==="duo-solid"||o==="jelly-duo"||o==="jelly"&&n==="duo-regular"||o==="utility-duo"||o==="slab-duo"||o==="slab-press-duo"||o==="thumbprint"){let r=[...t.querySelectorAll("path")],i=r.find(a=>!a.hasAttribute("opacity")),s=r.find(a=>a.hasAttribute("opacity"));if(!i||!s)return;if(i.setAttribute("data-duotone-primary",""),s.setAttribute("data-duotone-secondary",""),e.swapOpacity&&i&&s){let a=s.getAttribute("opacity")||"0.4";i.style.setProperty("--path-opacity",a),s.style.setProperty("--path-opacity","1")}t.setAttribute("data-duotone-initialized","")}}}},Ya=Bu;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ja={};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Du(t){return`data:image/svg+xml,${encodeURIComponent(t)}`}var In={solid:{"align-center":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M352 64c0-17.7-14.3-32-32-32L128 32c-17.7 0-32 14.3-32 32s14.3 32 32 32l192 0c17.7 0 32-14.3 32-32zm96 128c0-17.7-14.3-32-32-32L32 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32zM0 448c0 17.7 14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 416c-17.7 0-32 14.3-32 32zM352 320c0-17.7-14.3-32-32-32l-192 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l192 0c17.7 0 32-14.3 32-32z"/></svg>',"align-justify":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M448 64c0-17.7-14.3-32-32-32L32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l384 0c17.7 0 32-14.3 32-32zm0 256c0-17.7-14.3-32-32-32L32 288c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32zM0 192c0 17.7 14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 160c-17.7 0-32 14.3-32 32zM448 448c0-17.7-14.3-32-32-32L32 416c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32z"/></svg>',"align-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M288 64c0 17.7-14.3 32-32 32L32 96C14.3 96 0 81.7 0 64S14.3 32 32 32l224 0c17.7 0 32 14.3 32 32zm0 256c0 17.7-14.3 32-32 32L32 352c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32zM0 192c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 224c-17.7 0-32-14.3-32-32zM448 448c0 17.7-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"/></svg>',"align-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M448 64c0 17.7-14.3 32-32 32L192 96c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32zm0 256c0 17.7-14.3 32-32 32l-224 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32zM0 192c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 224c-17.7 0-32-14.3-32-32zM448 448c0 17.7-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"/></svg>',"arrow-down":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M169.4 502.6c12.5 12.5 32.8 12.5 45.3 0l160-160c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L224 402.7 224 32c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 370.7-105.4-105.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l160 160z"/></svg>',"arrow-up":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M214.6 9.4c-12.5-12.5-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L160 109.3 160 480c0 17.7 14.3 32 32 32s32-14.3 32-32l0-370.7 105.4 105.4c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-160-160z"/></svg>',"arrow-up-right-from-square":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M320 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l82.7 0-201.4 201.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L448 109.3 448 192c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160c0-17.7-14.3-32-32-32L320 0zM80 96C35.8 96 0 131.8 0 176L0 432c0 44.2 35.8 80 80 80l256 0c44.2 0 80-35.8 80-80l0-80c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 80c0 8.8-7.2 16-16 16L80 448c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l80 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L80 96z"/></svg>',backward:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M236.3 107.1C247.9 96 265 92.9 279.7 99.2C294.4 105.5 304 120 304 136L304 272.3L476.3 107.2C487.9 96 505 92.9 519.7 99.2C534.4 105.5 544 120 544 136L544 504C544 520 534.4 534.5 519.7 540.8C505 547.1 487.9 544 476.3 532.9L304 367.7L304 504C304 520 294.4 534.5 279.7 540.8C265 547.1 247.9 544 236.3 532.9L44.3 348.9C36.5 341.3 32 330.9 32 320C32 309.1 36.5 298.7 44.3 291.1L236.3 107.1z"/></svg>',"backward-step":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M491 100.8C478.1 93.8 462.3 94.5 450 102.6L192 272.1L192 128C192 110.3 177.7 96 160 96C142.3 96 128 110.3 128 128L128 512C128 529.7 142.3 544 160 544C177.7 544 192 529.7 192 512L192 367.9L450 537.5C462.3 545.6 478 546.3 491 539.3C504 532.3 512 518.8 512 504.1L512 136.1C512 121.4 503.9 107.9 491 100.9z"/></svg>',bars:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2026 Fonticons, Inc. --><path d="M0 96C0 78.3 14.3 64 32 64l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 128C14.3 128 0 113.7 0 96zM0 256c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32zM448 416c0 17.7-14.3 32-32 32L32 448c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"/></svg>',"angles-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M77.3 256 214.7 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256zm192 0L406.7 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L269.3 256z"/></svg>',"angles-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M434.7 256 297.3 118.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l160 160c12.5 12.5 12.5 32.8 0 45.3l-160 160c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L434.7 256zm-192 0L105.3 118.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l160 160c12.5 12.5 12.5 32.8 0 45.3l-160 160c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L242.7 256z"/></svg>',bold:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l32 0 0 320-32 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l224 0c70.7 0 128-57.3 128-128 0-46.5-24.8-87.3-62-109.7 18.7-22.3 30-51 30-82.3 0-70.7-57.3-128-128-128L32 32zM288 160c0 35.3-28.7 64-64 64l-96 0 0-128 96 0c35.3 0 64 28.7 64 64zM128 416l0-128 128 0c35.3 0 64 28.7 64 64s-28.7 64-64 64l-128 0z"/></svg>',check:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M434.8 70.1c14.3 10.4 17.5 30.4 7.1 44.7l-256 352c-5.5 7.6-14 12.3-23.4 13.1s-18.5-2.7-25.1-9.3l-128-128c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l101.5 101.5 234-321.7c10.4-14.3 30.4-17.5 44.7-7.1z"/></svg>',"chevron-down":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M201.4 406.6c12.5 12.5 32.8 12.5 45.3 0l192-192c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L224 338.7 54.6 169.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l192 192z"/></svg>',"chevron-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M9.4 233.4c-12.5 12.5-12.5 32.8 0 45.3l192 192c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256 246.6 86.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-192 192z"/></svg>',"chevron-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M311.1 233.4c12.5 12.5 12.5 32.8 0 45.3l-192 192c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L243.2 256 73.9 86.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l192 192z"/></svg>',circle:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z"/></svg>',"closed-captioning":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M64 192C64 156.7 92.7 128 128 128L512 128C547.3 128 576 156.7 576 192L576 448C576 483.3 547.3 512 512 512L128 512C92.7 512 64 483.3 64 448L64 192zM216 272L248 272C252.4 272 256 275.6 256 280C256 293.3 266.7 304 280 304C293.3 304 304 293.3 304 280C304 249.1 278.9 224 248 224L216 224C185.1 224 160 249.1 160 280L160 360C160 390.9 185.1 416 216 416L248 416C278.9 416 304 390.9 304 360C304 346.7 293.3 336 280 336C266.7 336 256 346.7 256 360C256 364.4 252.4 368 248 368L216 368C211.6 368 208 364.4 208 360L208 280C208 275.6 211.6 272 216 272zM384 280C384 275.6 387.6 272 392 272L424 272C428.4 272 432 275.6 432 280C432 293.3 442.7 304 456 304C469.3 304 480 293.3 480 280C480 249.1 454.9 224 424 224L392 224C361.1 224 336 249.1 336 280L336 360C336 390.9 361.1 416 392 416L424 416C454.9 416 480 390.9 480 360C480 346.7 469.3 336 456 336C442.7 336 432 346.7 432 360C432 364.4 428.4 368 424 368L392 368C387.6 368 384 364.4 384 360L384 280z"/></svg>',"closed-captioning-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M39 39.1C48.4 29.7 63.6 29.7 72.9 39.1L161.8 128L512 128C547.3 128 576 156.7 576 192L576 448C576 473.5 561.1 495.4 539.6 505.8L601 567.1C610.4 576.5 610.4 591.7 601 601C591.6 610.3 576.4 610.4 567.1 601L39 73.1C29.7 63.7 29.7 48.5 39 39.1zM384 350.1L384 279.9C384 275.5 387.6 271.9 392 271.9L424 271.9C428.4 271.9 432 275.5 432 279.9C432 293.2 442.7 303.9 456 303.9C469.3 303.9 480 293.2 480 279.9C480 249 454.9 223.9 424 223.9L392 223.9C361.1 223.9 336 249 336 279.9L336 302.1L384 350.1zM445.5 411.6C465.7 403.2 480 383.2 480 359.9C480 346.6 469.3 335.9 456 335.9C442.7 335.9 432 346.6 432 359.9C432 364.3 428.4 367.9 424 367.9L401.8 367.9L445.5 411.6zM162.3 264.1C160.8 269.1 160 274.5 160 280L160 360C160 390.9 185.1 416 216 416L248 416C266.1 416 282.1 407.5 292.4 394.2L410.2 512L128 512C92.7 512 64 483.3 64 448L64 192C64 184.2 65.4 176.7 68 169.8L162.3 264.1zM256.1 357.9C256 358.6 256 359.3 256 360C256 364.4 252.4 368 248 368L216 368C211.6 368 208 364.4 208 360L208 309.8L256.1 357.9z"/></svg>',code:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M360.8 1.2c-17-4.9-34.7 5-39.6 22l-128 448c-4.9 17 5 34.7 22 39.6s34.7-5 39.6-22l128-448c4.9-17-5-34.7-22-39.6zm64.6 136.1c-12.5 12.5-12.5 32.8 0 45.3l73.4 73.4-73.4 73.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l96-96c12.5-12.5 12.5-32.8 0-45.3l-96-96c-12.5-12.5-32.8-12.5-45.3 0zm-274.7 0c-12.5-12.5-32.8-12.5-45.3 0l-96 96c-12.5 12.5-12.5 32.8 0 45.3l96 96c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256 150.6 182.6c12.5-12.5 12.5-32.8 0-45.3z"/></svg>',compress:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M160 64c0-17.7-14.3-32-32-32S96 46.3 96 64l0 64-64 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l96 0c17.7 0 32-14.3 32-32l0-96zM32 320c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0 0 64c0 17.7 14.3 32 32 32s32-14.3 32-32l0-96c0-17.7-14.3-32-32-32l-96 0zM352 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 96c0 17.7 14.3 32 32 32l96 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-64 0 0-64zM320 320c-17.7 0-32 14.3-32 32l0 96c0 17.7 14.3 32 32 32s32-14.3 32-32l0-64 64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-96 0z"/></svg>',ellipsis:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.3.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M96 320C96 289.1 121.1 264 152 264C182.9 264 208 289.1 208 320C208 350.9 182.9 376 152 376C121.1 376 96 350.9 96 320zM264 320C264 289.1 289.1 264 320 264C350.9 264 376 289.1 376 320C376 350.9 350.9 376 320 376C289.1 376 264 350.9 264 320zM488 264C518.9 264 544 289.1 544 320C544 350.9 518.9 376 488 376C457.1 376 432 350.9 432 320C432 289.1 457.1 264 488 264z"/></svg>',"ellipsis-vertical":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M320 208C289.1 208 264 182.9 264 152C264 121.1 289.1 96 320 96C350.9 96 376 121.1 376 152C376 182.9 350.9 208 320 208zM320 432C350.9 432 376 457.1 376 488C376 518.9 350.9 544 320 544C289.1 544 264 518.9 264 488C264 457.1 289.1 432 320 432zM376 320C376 350.9 350.9 376 320 376C289.1 376 264 350.9 264 320C264 289.1 289.1 264 320 264C350.9 264 376 289.1 376 320z"/></svg>',eraser:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M178.5 416l123 0 65.3-65.3-173.5-173.5-126.7 126.7 112 112zM224 480l-45.5 0c-17 0-33.3-6.7-45.3-18.7L17 345C6.1 334.1 0 319.4 0 304s6.1-30.1 17-41L263 17C273.9 6.1 288.6 0 304 0s30.1 6.1 41 17L527 199c10.9 10.9 17 25.6 17 41s-6.1 30.1-17 41l-135 135 120 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-288 0z"/></svg>',expand:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 96C110.3 96 96 110.3 96 128L96 224C96 241.7 110.3 256 128 256C145.7 256 160 241.7 160 224L160 160L224 160C241.7 160 256 145.7 256 128C256 110.3 241.7 96 224 96L128 96zM160 416C160 398.3 145.7 384 128 384C110.3 384 96 398.3 96 416L96 512C96 529.7 110.3 544 128 544L224 544C241.7 544 256 529.7 256 512C256 494.3 241.7 480 224 480L160 480L160 416zM416 96C398.3 96 384 110.3 384 128C384 145.7 398.3 160 416 160L480 160L480 224C480 241.7 494.3 256 512 256C529.7 256 544 241.7 544 224L544 128C544 110.3 529.7 96 512 96L416 96zM544 416C544 398.3 529.7 384 512 384C494.3 384 480 398.3 480 416L480 480L416 480C398.3 480 384 494.3 384 512C384 529.7 398.3 544 416 544L512 544C529.7 544 544 529.7 544 512L544 416z"/></svg>',eyedropper:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M341.6 29.2l-101.6 101.6-9.4-9.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-9.4-9.4 101.6-101.6c39-39 39-102.2 0-141.1s-102.2-39-141.1 0zM55.4 323.3c-15 15-23.4 35.4-23.4 56.6l0 42.4-26.6 39.9c-8.5 12.7-6.8 29.6 4 40.4s27.7 12.5 40.4 4l39.9-26.6 42.4 0c21.2 0 41.6-8.4 56.6-23.4l109.4-109.4-45.3-45.3-109.4 109.4c-3 3-7.1 4.7-11.3 4.7l-36.1 0 0-36.1c0-4.2 1.7-8.3 4.7-11.3l109.4-109.4-45.3-45.3-109.4 109.4z"/></svg>',"fill-drip":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M309.7 71.6l-64.4 64.4 33.4 33.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0l-33.4-33.4-96.4 96.4c-2.9 2.9-5.1 6.5-6.3 10.3l321.5 0 53.7-53.7c4.9-4.9 7.6-11.5 7.6-18.3s-2.7-13.5-7.6-18.3L346.3 71.6C341.5 66.7 334.9 64 328 64s-13.5 2.7-18.3 7.6zM58.3 232.4l96.4-96.4-49.4-49.4c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0L200 90.7 264.4 26.3C281.3 9.5 304.1 0 328 0s46.7 9.5 63.6 26.3L517.7 152.4C534.5 169.3 544 192.1 544 216s-9.5 46.7-26.3 63.6L311.6 485.7C294.7 502.5 271.9 512 248 512s-46.7-9.5-63.6-26.3L58.3 359.6C41.5 342.7 32 319.9 32 296s9.5-46.7 26.3-63.6zM512 544c-35.3 0-64-28.7-64-64 0-25.2 32.6-79.6 51.2-108.7 6-9.4 19.5-9.4 25.5 0 18.7 29.1 51.2 83.5 51.2 108.7 0 35.3-28.7 64-64 64z"/></svg>',film:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 96C0 60.7 28.7 32 64 32l320 0c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96zM48 368l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0c-8.8 0-16 7.2-16 16zm304-16c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0zM48 240l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0c-8.8 0-16 7.2-16 16zm304-16c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0zM48 112l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16L64 96c-8.8 0-16 7.2-16 16zM352 96c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0z"/></svg>',filter:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 64C19.1 64 7.4 71.8 2.4 83.8S.2 109.5 9.4 118.6L192 301.3 192 416c0 8.5 3.4 16.6 9.4 22.6l64 64c9.2 9.2 22.9 11.9 34.9 6.9S320 492.9 320 480l0-178.7 182.6-182.6c9.2-9.2 11.9-22.9 6.9-34.9S492.9 64 480 64L32 64z"/></svg>',font:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M285.1 50.7C279.9 39.3 268.5 32 256 32s-23.9 7.3-29.1 18.7L59.5 416 48 416c-17.7 0-32 14.3-32 32s14.3 32 32 32l88 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-6.1 0 22-48 208.3 0 22 48-6.1 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l88 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-11.5 0-167.4-365.3zM330.8 304L181.2 304 256 140.8 330.8 304z"/></svg>',forward:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M403.7 107.1C392.1 96 375 92.9 360.3 99.2C345.6 105.5 336 120 336 136L336 272.3L163.7 107.2C152.1 96 135 92.9 120.3 99.2C105.6 105.5 96 120 96 136L96 504C96 520 105.6 534.5 120.3 540.8C135 547.1 152.1 544 163.7 532.9L336 367.7L336 504C336 520 345.6 534.5 360.3 540.8C375 547.1 392.1 544 403.7 532.9L595.7 348.9C603.6 341.4 608 330.9 608 320C608 309.1 603.5 298.7 595.7 291.1L403.7 107.1z"/></svg>',file:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M192 64C156.7 64 128 92.7 128 128L128 512C128 547.3 156.7 576 192 576L448 576C483.3 576 512 547.3 512 512L512 234.5C512 217.5 505.3 201.2 493.3 189.2L386.7 82.7C374.7 70.7 358.5 64 341.5 64L192 64zM453.5 240L360 240C346.7 240 336 229.3 336 216L336 122.5L453.5 240z"/></svg>',"file-audio":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM389.8 307.7C380.7 301.4 368.3 303.6 362 312.7C355.7 321.8 357.9 334.2 367 340.5C390.9 357.2 406.4 384.8 406.4 416C406.4 447.2 390.8 474.9 367 491.5C357.9 497.8 355.7 510.3 362 519.3C368.3 528.3 380.8 530.6 389.8 524.3C423.9 500.5 446.4 460.8 446.4 416C446.4 371.2 424 331.5 389.8 307.7zM208 376C199.2 376 192 383.2 192 392L192 440C192 448.8 199.2 456 208 456L232 456L259.2 490C262.2 493.8 266.8 496 271.7 496L272 496C280.8 496 288 488.8 288 480L288 352C288 343.2 280.8 336 272 336L271.7 336C266.8 336 262.2 338.2 259.2 342L232 376L208 376zM336 448.2C336 458.9 346.5 466.4 354.9 459.8C367.8 449.5 376 433.7 376 416C376 398.3 367.8 382.5 354.9 372.2C346.5 365.5 336 373.1 336 383.8L336 448.3z"/></svg>',"file-code":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM282.2 359.6C290.8 349.5 289.7 334.4 279.6 325.8C269.5 317.2 254.4 318.3 245.8 328.4L197.8 384.4C190.1 393.4 190.1 406.6 197.8 415.6L245.8 471.6C254.4 481.7 269.6 482.8 279.6 474.2C289.6 465.6 290.8 450.4 282.2 440.4L247.6 400L282.2 359.6zM394.2 328.4C385.6 318.3 370.4 317.2 360.4 325.8C350.4 334.4 349.2 349.6 357.8 359.6L392.4 400L357.8 440.4C349.2 450.5 350.3 465.6 360.4 474.2C370.5 482.8 385.6 481.7 394.2 471.6L442.2 415.6C449.9 406.6 449.9 393.4 442.2 384.4L394.2 328.4z"/></svg>',"file-excel":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM292 330.7C284.6 319.7 269.7 316.7 258.7 324C247.7 331.3 244.7 346.3 252 357.3L291.2 416L252 474.7C244.6 485.7 247.6 500.6 258.7 508C269.8 515.4 284.6 512.4 292 501.3L320 459.3L348 501.3C355.4 512.3 370.3 515.3 381.3 508C392.3 500.7 395.3 485.7 388 474.7L348.8 416L388 357.3C395.4 346.3 392.4 331.4 381.3 324C370.2 316.6 355.4 319.6 348 330.7L320 372.7L292 330.7z"/></svg>',"file-image":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM256 320C256 302.3 241.7 288 224 288C206.3 288 192 302.3 192 320C192 337.7 206.3 352 224 352C241.7 352 256 337.7 256 320zM220.6 512L419.4 512C435.2 512 448 499.2 448 483.4C448 476.1 445.2 469 440.1 463.7L343.3 361.9C337.3 355.6 328.9 352 320.1 352L319.8 352C311 352 302.7 355.6 296.6 361.9L199.9 463.7C194.8 469 192 476.1 192 483.4C192 499.2 204.8 512 220.6 512z"/></svg>',"file-pdf":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 64C92.7 64 64 92.7 64 128L64 512C64 547.3 92.7 576 128 576L208 576L208 464C208 428.7 236.7 400 272 400L448 400L448 234.5C448 217.5 441.3 201.2 429.3 189.2L322.7 82.7C310.7 70.7 294.5 64 277.5 64L128 64zM389.5 240L296 240C282.7 240 272 229.3 272 216L272 122.5L389.5 240zM272 444C261 444 252 453 252 464L252 592C252 603 261 612 272 612C283 612 292 603 292 592L292 564L304 564C337.1 564 364 537.1 364 504C364 470.9 337.1 444 304 444L272 444zM304 524L292 524L292 484L304 484C315 484 324 493 324 504C324 515 315 524 304 524zM400 444C389 444 380 453 380 464L380 592C380 603 389 612 400 612L432 612C460.7 612 484 588.7 484 560L484 496C484 467.3 460.7 444 432 444L400 444zM420 572L420 484L432 484C438.6 484 444 489.4 444 496L444 560C444 566.6 438.6 572 432 572L420 572zM508 464L508 592C508 603 517 612 528 612C539 612 548 603 548 592L548 548L576 548C587 548 596 539 596 528C596 517 587 508 576 508L548 508L548 484L576 484C587 484 596 475 596 464C596 453 587 444 576 444L528 444C517 444 508 453 508 464z"/></svg>',"file-powerpoint":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM280 320C266.7 320 256 330.7 256 344L256 488C256 501.3 266.7 512 280 512C293.3 512 304 501.3 304 488L304 464L328 464C367.8 464 400 431.8 400 392C400 352.2 367.8 320 328 320L280 320zM328 416L304 416L304 368L328 368C341.3 368 352 378.7 352 392C352 405.3 341.3 416 328 416z"/></svg>',"file-video":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM208 368L208 464C208 481.7 222.3 496 240 496L336 496C353.7 496 368 481.7 368 464L368 440L403 475C406.2 478.2 410.5 480 415 480C424.4 480 432 472.4 432 463L432 368.9C432 359.5 424.4 351.9 415 351.9C410.5 351.9 406.2 353.7 403 356.9L368 391.9L368 367.9C368 350.2 353.7 335.9 336 335.9L240 335.9C222.3 335.9 208 350.2 208 367.9z"/></svg>',"file-word":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM263.4 338.8C260.5 325.9 247.7 317.7 234.8 320.6C221.9 323.5 213.7 336.3 216.6 349.2L248.6 493.2C250.9 503.7 260 511.4 270.8 512C281.6 512.6 291.4 505.9 294.8 495.6L320 419.9L345.2 495.6C348.6 505.8 358.4 512.5 369.2 512C380 511.5 389.1 503.8 391.4 493.2L423.4 349.2C426.3 336.3 418.1 323.4 405.2 320.6C392.3 317.8 379.4 325.9 376.6 338.8L363.4 398.2L342.8 336.4C339.5 326.6 330.4 320 320 320C309.6 320 300.5 326.6 297.2 336.4L276.6 398.2L263.4 338.8z"/></svg>',"file-zipper":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM192 136C192 149.3 202.7 160 216 160L264 160C277.3 160 288 149.3 288 136C288 122.7 277.3 112 264 112L216 112C202.7 112 192 122.7 192 136zM192 232C192 245.3 202.7 256 216 256L264 256C277.3 256 288 245.3 288 232C288 218.7 277.3 208 264 208L216 208C202.7 208 192 218.7 192 232zM256 304L224 304C206.3 304 192 318.3 192 336L192 384C192 410.5 213.5 432 240 432C266.5 432 288 410.5 288 384L288 336C288 318.3 273.7 304 256 304zM240 368C248.8 368 256 375.2 256 384C256 392.8 248.8 400 240 400C231.2 400 224 392.8 224 384C224 375.2 231.2 368 240 368z"/></svg>',"forward-step":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M21 36.8c12.9-7 28.7-6.3 41 1.8L320 208.1 320 64c0-17.7 14.3-32 32-32s32 14.3 32 32l0 384c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-144.1-258 169.6c-12.3 8.1-28 8.8-41 1.8S0 454.7 0 440L0 72C0 57.3 8.1 43.8 21 36.8z"/></svg>',gauge:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zm320 96c0-26.9-16.5-49.9-40-59.3L280 120c0-13.3-10.7-24-24-24s-24 10.7-24 24l0 172.7c-23.5 9.5-40 32.5-40 59.3 0 35.3 28.7 64 64 64s64-28.7 64-64zM144 176a32 32 0 1 0 0-64 32 32 0 1 0 0 64zm-16 80a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm288 32a32 32 0 1 0 0-64 32 32 0 1 0 0 64zM400 144a32 32 0 1 0 -64 0 32 32 0 1 0 64 0z"/></svg>',gear:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M259.1 73.5C262.1 58.7 275.2 48 290.4 48L350.2 48C365.4 48 378.5 58.7 381.5 73.5L396 143.5C410.1 149.5 423.3 157.2 435.3 166.3L503.1 143.8C517.5 139 533.3 145 540.9 158.2L570.8 210C578.4 223.2 575.7 239.8 564.3 249.9L511 297.3C511.9 304.7 512.3 312.3 512.3 320C512.3 327.7 511.8 335.3 511 342.7L564.4 390.2C575.8 400.3 578.4 417 570.9 430.1L541 481.9C533.4 495 517.6 501.1 503.2 496.3L435.4 473.8C423.3 482.9 410.1 490.5 396.1 496.6L381.7 566.5C378.6 581.4 365.5 592 350.4 592L290.6 592C275.4 592 262.3 581.3 259.3 566.5L244.9 496.6C230.8 490.6 217.7 482.9 205.6 473.8L137.5 496.3C123.1 501.1 107.3 495.1 99.7 481.9L69.8 430.1C62.2 416.9 64.9 400.3 76.3 390.2L129.7 342.7C128.8 335.3 128.4 327.7 128.4 320C128.4 312.3 128.9 304.7 129.7 297.3L76.3 249.8C64.9 239.7 62.3 223 69.8 209.9L99.7 158.1C107.3 144.9 123.1 138.9 137.5 143.7L205.3 166.2C217.4 157.1 230.6 149.5 244.6 143.4L259.1 73.5zM320.3 400C364.5 399.8 400.2 363.9 400 319.7C399.8 275.5 363.9 239.8 319.7 240C275.5 240.2 239.8 276.1 240 320.3C240.2 364.5 276.1 400.2 320.3 400z"/></svg>',"grip-lines":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 288c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 288zm0-128c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 160z"/></svg>',"grip-vertical":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M128 40c0-22.1-17.9-40-40-40L40 0C17.9 0 0 17.9 0 40L0 88c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48zm0 192c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48zM0 424l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40zM320 40c0-22.1-17.9-40-40-40L232 0c-22.1 0-40 17.9-40 40l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48zM192 232l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40zM320 424c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48z"/></svg>',heading:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 64C0 46.3 14.3 32 32 32l96 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-16 0 0 112 224 0 0-112-16 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l96 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-16 0 0 320 16 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-96 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l16 0 0-144-224 0 0 144 16 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-96 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l16 0 0-320-16 0C14.3 96 0 81.7 0 64z"/></svg>',highlighter:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M315 315L473.4 99.9 444.1 70.6 229 229 315 315zm-187 5l0 0 0-71.7c0-15.3 7.2-29.6 19.5-38.6L420.6 8.4C428 2.9 437 0 446.2 0 457.6 0 468.5 4.5 476.6 12.6l54.8 54.8c8.1 8.1 12.6 19 12.6 30.5 0 9.2-2.9 18.2-8.4 25.6L334.4 396.5c-9 12.3-23.4 19.5-38.6 19.5l-71.7 0-25.4 25.4c-12.5 12.5-32.8 12.5-45.3 0l-50.7-50.7c-12.5-12.5-12.5-32.8 0-45.3L128 320zM7 466.3l51.7-51.7 70.6 70.6-19.7 19.7c-4.5 4.5-10.6 7-17 7L24 512c-13.3 0-24-10.7-24-24l0-4.7c0-6.4 2.5-12.5 7-17z"/></svg>',image:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M64 32C28.7 32 0 60.7 0 96L0 416c0 35.3 28.7 64 64 64l320 0c35.3 0 64-28.7 64-64l0-320c0-35.3-28.7-64-64-64L64 32zm64 80a48 48 0 1 1 0 96 48 48 0 1 1 0-96zM272 224c8.4 0 16.1 4.4 20.5 11.5l88 144c4.5 7.4 4.7 16.7 .5 24.3S368.7 416 360 416L88 416c-8.9 0-17.2-5-21.3-12.9s-3.5-17.5 1.6-24.8l56-80c4.5-6.4 11.8-10.2 19.7-10.2s15.2 3.8 19.7 10.2l26.4 37.8 61.4-100.5c4.4-7.1 12.1-11.5 20.5-11.5z"/></svg>',indent:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 64C0 46.3 14.3 32 32 32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 96C14.3 96 0 81.7 0 64zM192 192c0-17.7 14.3-32 32-32l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32zm32 96l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zM0 448c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32zM127.8 268.6L25.8 347.9C15.3 356.1 0 348.6 0 335.3L0 176.7c0-13.3 15.3-20.8 25.8-12.6l101.9 79.3c8.2 6.4 8.2 18.9 0 25.3z"/></svg>',indeterminate:'<svg part="indeterminate-icon" class="icon" viewBox="0 0 16 16"><g stroke="none" stroke-width="1" fill="none" fill-rule="evenodd" stroke-linecap="round"><g stroke="currentColor" stroke-width="2"><g transform="translate(2.285714 6.857143)"><path d="M10.2857143,1.14285714 L1.14285714,1.14285714"/></g></g></g></svg>',italic:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 64c0-17.7 14.3-32 32-32l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-58.7 0-133.3 320 64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l58.7 0 133.3-320-64 0c-17.7 0-32-14.3-32-32z"/></svg>',link:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M419.5 96c-16.6 0-32.7 4.5-46.8 12.7-15.8-16-34.2-29.4-54.5-39.5 28.2-24 64.1-37.2 101.3-37.2 86.4 0 156.5 70 156.5 156.5 0 41.5-16.5 81.3-45.8 110.6l-71.1 71.1c-29.3 29.3-69.1 45.8-110.6 45.8-86.4 0-156.5-70-156.5-156.5 0-1.5 0-3 .1-4.5 .5-17.7 15.2-31.6 32.9-31.1s31.6 15.2 31.1 32.9c0 .9 0 1.8 0 2.6 0 51.1 41.4 92.5 92.5 92.5 24.5 0 48-9.7 65.4-27.1l71.1-71.1c17.3-17.3 27.1-40.9 27.1-65.4 0-51.1-41.4-92.5-92.5-92.5zM275.2 173.3c-1.9-.8-3.8-1.9-5.5-3.1-12.6-6.5-27-10.2-42.1-10.2-24.5 0-48 9.7-65.4 27.1L91.1 258.2c-17.3 17.3-27.1 40.9-27.1 65.4 0 51.1 41.4 92.5 92.5 92.5 16.5 0 32.6-4.4 46.7-12.6 15.8 16 34.2 29.4 54.6 39.5-28.2 23.9-64 37.2-101.3 37.2-86.4 0-156.5-70-156.5-156.5 0-41.5 16.5-81.3 45.8-110.6l71.1-71.1c29.3-29.3 69.1-45.8 110.6-45.8 86.6 0 156.5 70.6 156.5 156.9 0 1.3 0 2.6 0 3.9-.4 17.7-15.1 31.6-32.8 31.2s-31.6-15.1-31.2-32.8c0-.8 0-1.5 0-2.3 0-33.7-18-63.3-44.8-79.6z"/></svg>',"link-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-122-122c4.2-3.4 8.3-7.1 12.1-10.9l71.1-71.1c29.3-29.3 45.8-69.1 45.8-110.6 0-86.4-70-156.5-156.5-156.5-37.3 0-73.1 13.3-101.3 37.2 20.3 10.1 38.7 23.5 54.5 39.5 14.1-8.3 30.2-12.7 46.8-12.7 51.1 0 92.5 41.4 92.5 92.5 0 24.5-9.7 48-27.1 65.4l-71.1 71.1c-3.9 3.9-8.1 7.4-12.6 10.5l-47.5-47.5c16.5-.9 29.7-14.4 30.2-31.1 0-1.3 0-2.6 0-3.9 0-86.3-69.9-156.9-156.5-156.9-19.2 0-37.9 3.5-55.5 10.2L41-24.9zM225.9 160c.6 0 1.1 0 1.7 0 15.1 0 29.5 3.7 42.1 10.2 1.8 1.2 3.6 2.3 5.5 3.1 26.8 16.3 44.8 45.9 44.8 79.6 0 .4 0 .8 0 1.2L225.9 160zM346.2 416L192 261.8c1.2 84.6 69.6 152.9 154.1 154.1zM139.7 209.5l-45.3-45.3-48.6 48.6c-29.3 29.3-45.8 69.1-45.8 110.6 0 86.4 70 156.5 156.5 156.5 37.2 0 73.1-13.3 101.3-37.2-20.3-10.1-38.8-23.5-54.6-39.5-14 8.2-30.1 12.6-46.7 12.6-51.1 0-92.5-41.4-92.5-92.5 0-24.5 9.7-48 27.1-65.4l48.6-48.6z"/></svg>',"list-ol":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 72C0 58.8 10.7 48 24 48l48 0c13.3 0 24 10.7 24 24l0 104 24 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-96 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l24 0 0-80-24 0C10.7 96 0 85.3 0 72zM30.4 301.2C41.8 292.6 55.7 288 70 288l4.9 0c33.7 0 61.1 27.4 61.1 61.1 0 19.6-9.4 37.9-25.2 49.4l-24 17.5 33.2 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-90.7 0C13.1 464 0 450.9 0 434.7 0 425.3 4.5 416.5 12.1 411l70.5-51.3c3.4-2.5 5.4-6.4 5.4-10.6 0-7.2-5.9-13.1-13.1-13.1L70 336c-3.9 0-7.7 1.3-10.8 3.6L38.4 355.2c-10.6 8-25.6 5.8-33.6-4.8S-1 324.8 9.6 316.8l20.8-15.6zM224 64l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zm0 160l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zm0 160l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32z"/></svg>',"list-ul":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 144a48 48 0 1 0 0-96 48 48 0 1 0 0 96zM192 64c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L192 64zm0 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-288 0zm0 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-288 0zM48 464a48 48 0 1 0 0-96 48 48 0 1 0 0 96zM96 256a48 48 0 1 0 -96 0 48 48 0 1 0 96 0z"/></svg>',"magnifying-glass":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM208 352a144 144 0 1 0 0-288 144 144 0 1 0 0 288z"/></svg>',"magnifying-glass-minus":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2026 Fonticons, Inc. --><path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM136 184c-13.3 0-24 10.7-24 24s10.7 24 24 24l144 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-144 0z"/></svg>',"magnifying-glass-plus":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2026 Fonticons, Inc. --><path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM208 112c-13.3 0-24 10.7-24 24l0 48-48 0c-13.3 0-24 10.7-24 24s10.7 24 24 24l48 0 0 48c0 13.3 10.7 24 24 24s24-10.7 24-24l0-48 48 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-48 0 0-48c0-13.3-10.7-24-24-24z"/></svg>',minus:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M0 256c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32z"/></svg>',outdent:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M.4 64c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-384 0C14.8 96 .4 81.7 .4 64zm192 128c0-17.7 14.3-32 32-32l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32zm32 96l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zM.4 448c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-384 0c-17.7 0-32-14.3-32-32zM.7 268.6c-8.2-6.4-8.2-18.9 0-25.3l101.9-79.3c10.5-8.2 25.8-.7 25.8 12.6l0 158.6c0 13.3-15.3 20.8-25.8 12.6L.7 268.6z"/></svg>',palette:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M512 256c0 .9 0 1.8 0 2.7-.4 36.5-33.6 61.3-70.1 61.3L344 320c-26.5 0-48 21.5-48 48 0 3.4 .4 6.7 1 9.9 2.1 10.2 6.5 20 10.8 29.9 6.1 13.8 12.1 27.5 12.1 42 0 31.8-21.6 60.7-53.4 62-3.5 .1-7 .2-10.6 .2-141.4 0-256-114.6-256-256S114.6 0 256 0 512 114.6 512 256zM128 288a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm0-96a32 32 0 1 0 0-64 32 32 0 1 0 0 64zM288 96a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm96 96a32 32 0 1 0 0-64 32 32 0 1 0 0 64z"/></svg>',paragraph:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M160 0L416 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-32 0 0 416c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-416-48 0 0 416c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-160-48 0C71.6 320 0 248.4 0 160S71.6 0 160 0z"/></svg>',paste:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M64 0C28.7 0 0 28.7 0 64L0 384c0 35.3 28.7 64 64 64l112 0 0-224c0-61.9 50.1-112 112-112l64 0 0-48c0-35.3-28.7-64-64-64L64 0zM248 112l-144 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l144 0c13.3 0 24 10.7 24 24s-10.7 24-24 24zm40 48c-35.3 0-64 28.7-64 64l0 224c0 35.3 28.7 64 64 64l160 0c35.3 0 64-28.7 64-64l0-165.5c0-17-6.7-33.3-18.7-45.3l-58.5-58.5c-12-12-28.3-18.7-45.3-18.7L288 160z"/></svg>',pause:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M48 32C21.5 32 0 53.5 0 80L0 432c0 26.5 21.5 48 48 48l64 0c26.5 0 48-21.5 48-48l0-352c0-26.5-21.5-48-48-48L48 32zm224 0c-26.5 0-48 21.5-48 48l0 352c0 26.5 21.5 48 48 48l64 0c26.5 0 48-21.5 48-48l0-352c0-26.5-21.5-48-48-48l-64 0z"/></svg>',"picture-in-picture":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M448 32c35.3 0 64 28.7 64 64l0 112-64 0 0-112-384 0 0 320 144 0 0 64-144 0-6.5-.3c-30.1-3.1-54.1-27-57.1-57.1L0 416 0 96C0 62.9 25.2 35.6 57.5 32.3L64 32 448 32zm16 224c26.5 0 48 21.5 48 48l0 128c0 26.5-21.5 48-48 48l-160 0c-26.5 0-48-21.5-48-48l0-128c0-26.5 21.5-48 48-48l160 0z"/></svg>',play:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M91.2 36.9c-12.4-6.8-27.4-6.5-39.6 .7S32 57.9 32 72l0 368c0 14.1 7.5 27.2 19.6 34.4s27.2 7.5 39.6 .7l336-184c12.8-7 20.8-20.5 20.8-35.1s-8-28.1-20.8-35.1l-336-184z"/></svg>',"play-circle":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zM188.3 147.1c-7.6 4.2-12.3 12.3-12.3 20.9l0 176c0 8.7 4.7 16.7 12.3 20.9s16.8 4.1 24.3-.5l144-88c7.1-4.4 11.5-12.1 11.5-20.5s-4.4-16.1-11.5-20.5l-144-88c-7.4-4.5-16.7-4.7-24.3-.5z"/></svg>',plus:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M352 128C352 110.3 337.7 96 320 96C302.3 96 288 110.3 288 128L288 288L128 288C110.3 288 96 302.3 96 320C96 337.7 110.3 352 128 352L288 352L288 512C288 529.7 302.3 544 320 544C337.7 544 352 529.7 352 512L352 352L512 352C529.7 352 544 337.7 544 320C544 302.3 529.7 288 512 288L352 288L352 128z"/></svg>',"quote-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 216C0 149.7 53.7 96 120 96l8 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-8 0c-30.9 0-56 25.1-56 56l0 8 64 0c35.3 0 64 28.7 64 64l0 64c0 35.3-28.7 64-64 64l-64 0c-35.3 0-64-28.7-64-64L0 216zm256 0c0-66.3 53.7-120 120-120l8 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-8 0c-30.9 0-56 25.1-56 56l0 8 64 0c35.3 0 64 28.7 64 64l0 64c0 35.3-28.7 64-64 64l-64 0c-35.3 0-64-28.7-64-64l0-136z"/></svg>',"rotate-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M24 192l144 0c9.7 0 18.5-5.8 22.2-14.8s1.7-19.3-5.2-26.2l-46.7-46.7c75.3-58.6 184.3-53.3 253.5 15.9 75 75 75 196.5 0 271.5s-196.5 75-271.5 0c-10.2-10.2-19-21.3-26.4-33-9.5-14.9-29.3-19.3-44.2-9.8s-19.3 29.3-9.8 44.2C49.7 408.7 61.4 423.5 75 437 175 537 337 537 437 437S537 175 437 75C342.8-19.3 193.3-24.7 92.7 58.8L41 7C34.1 .2 23.8-1.9 14.8 1.8S0 14.3 0 24L0 168c0 13.3 10.7 24 24 24z"/></svg>',"rotate-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M488 192l-144 0c-9.7 0-18.5-5.8-22.2-14.8s-1.7-19.3 5.2-26.2l46.7-46.7c-75.3-58.6-184.3-53.3-253.5 15.9-75 75-75 196.5 0 271.5s196.5 75 271.5 0c8.2-8.2 15.5-16.9 21.9-26.1 10.1-14.5 30.1-18 44.6-7.9s18 30.1 7.9 44.6c-8.5 12.2-18.2 23.8-29.1 34.7-100 100-262.1 100-362 0S-25 175 75 75c94.3-94.3 243.7-99.6 344.3-16.2L471 7c6.9-6.9 17.2-8.9 26.2-5.2S512 14.3 512 24l0 144c0 13.3-10.7 24-24 24z"/></svg>',star:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M309.5-18.9c-4.1-8-12.4-13.1-21.4-13.1s-17.3 5.1-21.4 13.1L193.1 125.3 33.2 150.7c-8.9 1.4-16.3 7.7-19.1 16.3s-.5 18 5.8 24.4l114.4 114.5-25.2 159.9c-1.4 8.9 2.3 17.9 9.6 23.2s16.9 6.1 25 2L288.1 417.6 432.4 491c8 4.1 17.7 3.3 25-2s11-14.2 9.6-23.2L441.7 305.9 556.1 191.4c6.4-6.4 8.6-15.8 5.8-24.4s-10.1-14.9-19.1-16.3L383 125.3 309.5-18.9z"/></svg>',strikethrough:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M96 157.5C96 88.2 152.2 32 221.5 32L368 32c17.7 0 32 14.3 32 32s-14.3 32-32 32L221.5 96c-34 0-61.5 27.5-61.5 61.5 0 31 23.1 57.2 53.9 61l44.1 5.5 222 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32s14.3-32 32-32l83.1 0C103 204.6 96 181.8 96 157.5zM349.2 336l65.5 0c.9 6.1 1.4 12.2 1.4 18.5 0 69.3-56.2 125.5-125.5 125.5L144 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l146.5 0c34 0 61.5-27.5 61.5-61.5 0-6.4-1-12.7-2.8-18.5z"/></svg>',subscript:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M96 64C78.3 64 64 78.3 64 96s14.3 32 32 32l15.3 0 89.6 128-89.6 128-15.3 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l32 0c10.4 0 20.2-5.1 26.2-13.6L240 311.8 325.8 434.4c6 8.6 15.8 13.6 26.2 13.6l32 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-15.3 0-89.6-128 89.6-128 15.3 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-32 0c-10.4 0-20.2 5.1-26.2 13.6L240 200.2 154.2 77.6C148.2 69.1 138.4 64 128 64L96 64zM544 320c0-11.1-5.7-21.4-15.2-27.2s-21.2-6.4-31.1-1.4l-32 16c-15.8 7.9-22.2 27.1-14.3 42.9 5.6 11.2 16.9 17.7 28.6 17.7l0 80c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l0-128z"/></svg>',superscript:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M544 32c0-11.1-5.7-21.4-15.2-27.2s-21.2-6.4-31.1-1.4l-32 16C449.9 27.3 443.5 46.5 451.4 62.3 457 73.5 468.3 80 480 80l0 80c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l0-128zM96 64C78.3 64 64 78.3 64 96s14.3 32 32 32l15.3 0 89.6 128-89.6 128-15.3 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l32 0c10.4 0 20.2-5.1 26.2-13.6L240 311.8 325.8 434.4c6 8.6 15.8 13.6 26.2 13.6l32 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-15.3 0-89.6-128 89.6-128 15.3 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-32 0c-10.4 0-20.2 5.1-26.2 13.6L240 200.2 154.2 77.6C148.2 69.1 138.4 64 128 64L96 64z"/></svg>',table:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M384 32c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64l-320 0-6.5-.3C25.2 476.4 0 449.1 0 416L0 96C0 60.7 28.7 32 64 32l320 0zM64 320l0 96 128 0 0-96-128 0zm192 0l0 96 128 0 0-96-128 0zM64 256l128 0 0-96-128 0 0 96zm192 0l128 0 0-96-128 0 0 96z"/></svg>',"table-cells":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M384 96l0 64-64 0 0-64 64 0zm0 128l0 64-64 0 0-64 64 0zm0 128l0 64-64 0 0-64 64 0zM256 288l-64 0 0-64 64 0 0 64zm-64 64l64 0 0 64-64 0 0-64zm-64-64l-64 0 0-64 64 0 0 64zM64 352l64 0 0 64-64 0 0-64zm0-192l0-64 64 0 0 64-64 0zm128 0l0-64 64 0 0 64-64 0zM64 32C28.7 32 0 60.7 0 96L0 416c0 35.3 28.7 64 64 64l320 0c35.3 0 64-28.7 64-64l0-320c0-35.3-28.7-64-64-64L64 32z"/></svg>',"table-cells-large":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M384 96l-128 0 0 128 128 0 0-128zm64 128l0 192c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96C0 60.7 28.7 32 64 32l320 0c35.3 0 64 28.7 64 64l0 128zM64 288l0 128 128 0 0-128-128 0zm128-64l0-128-128 0 0 128 128 0zm64 64l0 128 128 0 0-128-128 0z"/></svg>',"table-columns":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 96C0 60.7 28.7 32 64 32l320 0c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96zm64 64l0 256 128 0 0-256-128 0zm320 0l-128 0 0 256 128 0 0-256z"/></svg>',"text-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9L322.7 256.9 368.2 96 471 96 465 120.2c-4.3 17.1 6.1 34.5 23.3 38.8s34.5-6.1 38.8-23.3l11-44.1C545.6 61.3 522.7 32 491.5 32l-319 0c-19.8 0-37.3 12.1-44.5 30.1l-87-87zM180.4 114.5l4.6-18.5 116.7 0-30.8 109-90.5-90.5zM241 310.8L211.3 416 160 416c-17.7 0-32 14.3-32 32s14.3 32 32 32l160 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-42.2 0 15.1-53.3-51.9-51.9z"/></svg>',thumbtack:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 32C32 14.3 46.3 0 64 0L320 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-29.5 0 10.3 134.1c37.1 21.2 65.8 56.4 78.2 99.7l3.8 13.4c2.8 9.7 .8 20-5.2 28.1S362 352 352 352L32 352c-10 0-19.5-4.7-25.5-12.7s-8-18.4-5.2-28.1L5 297.8c12.4-43.3 41-78.5 78.2-99.7L93.5 64 64 64C46.3 64 32 49.7 32 32zM160 400l64 0 0 112c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-112z"/></svg>',trash:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M136.7 5.9L128 32 32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-96 0-8.7-26.1C306.9-7.2 294.7-16 280.9-16L167.1-16c-13.8 0-26 8.8-30.4 21.9zM416 144L32 144 53.1 467.1C54.7 492.4 75.7 512 101 512L347 512c25.3 0 46.3-19.6 47.9-44.9L416 144z"/></svg>',underline:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 32C0 14.3 14.3 0 32 0L96 0c17.7 0 32 14.3 32 32S113.7 64 96 64l0 160c0 53 43 96 96 96s96-43 96-96l0-160c-17.7 0-32-14.3-32-32S270.3 0 288 0l64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l0 160c0 88.4-71.6 160-160 160S32 312.4 32 224L32 64C14.3 64 0 49.7 0 32zM0 480c0-17.7 14.3-32 32-32l320 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 512c-17.7 0-32-14.3-32-32z"/></svg>',"up-down":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M406.6 502.6l96-96c9.2-9.2 11.9-22.9 6.9-34.9S492.9 352 480 352l-64 0 0-320c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 320-64 0c-12.9 0-24.6 7.8-29.6 19.8s-2.2 25.7 6.9 34.9l96 96c12.5 12.5 32.8 12.5 45.3 0zM150.6 9.4c-12.5-12.5-32.8-12.5-45.3 0l-96 96c-9.2 9.2-11.9 22.9-6.9 34.9S19.1 160 32 160l64 0 0 320c0 17.7 14.3 32 32 32s32-14.3 32-32l0-320 64 0c12.9 0 24.6-7.8 29.6-19.8s2.2-25.7-6.9-34.9l-96-96z"/></svg>',upload:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M352 173.3L352 384C352 401.7 337.7 416 320 416C302.3 416 288 401.7 288 384L288 173.3L246.6 214.7C234.1 227.2 213.8 227.2 201.3 214.7C188.8 202.2 188.8 181.9 201.3 169.4L297.3 73.4C309.8 60.9 330.1 60.9 342.6 73.4L438.6 169.4C451.1 181.9 451.1 202.2 438.6 214.7C426.1 227.2 405.8 227.2 393.3 214.7L352 173.3zM320 464C364.2 464 400 428.2 400 384L480 384C515.3 384 544 412.7 544 448L544 480C544 515.3 515.3 544 480 544L160 544C124.7 544 96 515.3 96 480L96 448C96 412.7 124.7 384 160 384L240 384C240 428.2 275.8 464 320 464zM464 488C477.3 488 488 477.3 488 464C488 450.7 477.3 440 464 440C450.7 440 440 450.7 440 464C440 477.3 450.7 488 464 488z"/></svg>',user:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M224 248a120 120 0 1 0 0-240 120 120 0 1 0 0 240zm-29.7 56C95.8 304 16 383.8 16 482.3 16 498.7 29.3 512 45.7 512l356.6 0c16.4 0 29.7-13.3 29.7-29.7 0-98.5-79.8-178.3-178.3-178.3l-59.4 0z"/></svg>',volume:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM441.1 107c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C443.3 170.7 464 210.9 464 256s-20.7 85.3-53.2 111.8c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5c43.2-35.2 70.9-88.9 70.9-149s-27.7-113.8-70.9-149zm-60.5 74.5c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C361.1 227.6 368 241 368 256s-6.9 28.4-17.7 37.3c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5C402.1 312.9 416 286.1 416 256s-13.9-56.9-35.5-74.5z"/></svg>',"volume-low":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM380.6 181.5c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C361.1 227.6 368 241 368 256s-6.9 28.4-17.7 37.3c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5C402.1 312.9 416 286.1 416 256s-13.9-56.9-35.5-74.5z"/></svg>',"volume-xmark":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM367 175c-9.4 9.4-9.4 24.6 0 33.9l47 47-47 47c-9.4 9.4-9.4 24.6 0 33.9s24.6 9.4 33.9 0l47-47 47 47c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-47-47 47-47c9.4-9.4 9.4-24.6 0-33.9s-24.6-9.4-33.9 0l-47 47-47-47c-9.4-9.4-24.6-9.4-33.9 0z"/></svg>',xmark:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M55.1 73.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L147.2 256 9.9 393.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192.5 301.3 329.9 438.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.8 256 375.1 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192.5 210.7 55.1 73.4z"/></svg>'},regular:{calendar:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M216 64C229.3 64 240 74.7 240 88L240 128L400 128L400 88C400 74.7 410.7 64 424 64C437.3 64 448 74.7 448 88L448 128L480 128C515.3 128 544 156.7 544 192L544 480C544 515.3 515.3 544 480 544L160 544C124.7 544 96 515.3 96 480L96 192C96 156.7 124.7 128 160 128L192 128L192 88C192 74.7 202.7 64 216 64zM216 176L160 176C151.2 176 144 183.2 144 192L144 240L496 240L496 192C496 183.2 488.8 176 480 176L216 176zM144 288L144 480C144 488.8 151.2 496 160 496L480 496C488.8 496 496 488.8 496 480L496 288L144 288z"/></svg>',"circle-question":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M464 256a208 208 0 1 0 -416 0 208 208 0 1 0 416 0zM0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zm256-80c-17.7 0-32 14.3-32 32 0 13.3-10.7 24-24 24s-24-10.7-24-24c0-44.2 35.8-80 80-80s80 35.8 80 80c0 47.2-36 67.2-56 74.5l0 3.8c0 13.3-10.7 24-24 24s-24-10.7-24-24l0-8.1c0-20.5 14.8-35.2 30.1-40.2 6.4-2.1 13.2-5.5 18.2-10.3 4.3-4.2 7.7-10 7.7-19.6 0-17.7-14.3-32-32-32zM224 368a32 32 0 1 1 64 0 32 32 0 1 1 -64 0z"/></svg>',"circle-xmark":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M256 48a208 208 0 1 1 0 416 208 208 0 1 1 0-416zm0 464a256 256 0 1 0 0-512 256 256 0 1 0 0 512zM167 167c-9.4 9.4-9.4 24.6 0 33.9l55 55-55 55c-9.4 9.4-9.4 24.6 0 33.9s24.6 9.4 33.9 0l55-55 55 55c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-55-55 55-55c9.4-9.4 9.4-24.6 0-33.9s-24.6-9.4-33.9 0l-55 55-55-55c-9.4-9.4-24.6-9.4-33.9 0z"/></svg>',clock:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M528 320C528 434.9 434.9 528 320 528C205.1 528 112 434.9 112 320C112 205.1 205.1 112 320 112C434.9 112 528 205.1 528 320zM64 320C64 461.4 178.6 576 320 576C461.4 576 576 461.4 576 320C576 178.6 461.4 64 320 64C178.6 64 64 178.6 64 320zM296 184L296 320C296 328 300 335.5 306.7 340L402.7 404C413.7 411.4 428.6 408.4 436 397.3C443.4 386.2 440.4 371.4 429.3 364L344 307.2L344 184C344 170.7 333.3 160 320 160C306.7 160 296 170.7 296 184z"/></svg>',copy:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M384 336l-192 0c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l133.5 0c4.2 0 8.3 1.7 11.3 4.7l58.5 58.5c3 3 4.7 7.1 4.7 11.3L400 320c0 8.8-7.2 16-16 16zM192 384l192 0c35.3 0 64-28.7 64-64l0-197.5c0-17-6.7-33.3-18.7-45.3L370.7 18.7C358.7 6.7 342.5 0 325.5 0L192 0c-35.3 0-64 28.7-64 64l0 256c0 35.3 28.7 64 64 64zM64 128c-35.3 0-64 28.7-64 64L0 448c0 35.3 28.7 64 64 64l192 0c35.3 0 64-28.7 64-64l0-16-48 0 0 16c0 8.8-7.2 16-16 16L64 464c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l16 0 0-48-16 0z"/></svg>',eye:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M288 80C222.8 80 169.2 109.6 128.1 147.7 89.6 183.5 63 226 49.4 256 63 286 89.6 328.5 128.1 364.3 169.2 402.4 222.8 432 288 432s118.8-29.6 159.9-67.7C486.4 328.5 513 286 526.6 256 513 226 486.4 183.5 447.9 147.7 406.8 109.6 353.2 80 288 80zM95.4 112.6C142.5 68.8 207.2 32 288 32s145.5 36.8 192.6 80.6c46.8 43.5 78.1 95.4 93 131.1 3.3 7.9 3.3 16.7 0 24.6-14.9 35.7-46.2 87.7-93 131.1-47.1 43.7-111.8 80.6-192.6 80.6S142.5 443.2 95.4 399.4c-46.8-43.5-78.1-95.4-93-131.1-3.3-7.9-3.3-16.7 0-24.6 14.9-35.7 46.2-87.7 93-131.1zM288 336c44.2 0 80-35.8 80-80 0-29.6-16.1-55.5-40-69.3-1.4 59.7-49.6 107.9-109.3 109.3 13.8 23.9 39.7 40 69.3 40zm-79.6-88.4c2.5 .3 5 .4 7.6 .4 35.3 0 64-28.7 64-64 0-2.6-.2-5.1-.4-7.6-37.4 3.9-67.2 33.7-71.1 71.1zm45.6-115c10.8-3 22.2-4.5 33.9-4.5 8.8 0 17.5 .9 25.8 2.6 .3 .1 .5 .1 .8 .2 57.9 12.2 101.4 63.7 101.4 125.2 0 70.7-57.3 128-128 128-61.6 0-113-43.5-125.2-101.4-1.8-8.6-2.8-17.5-2.8-26.6 0-11 1.4-21.8 4-32 .2-.7 .3-1.3 .5-1.9 11.9-43.4 46.1-77.6 89.5-89.5z"/></svg>',"eye-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-96.4-96.4c2.7-2.4 5.4-4.8 8-7.2 46.8-43.5 78.1-95.4 93-131.1 3.3-7.9 3.3-16.7 0-24.6-14.9-35.7-46.2-87.7-93-131.1-47.1-43.7-111.8-80.6-192.6-80.6-56.8 0-105.6 18.2-146 44.2L41-24.9zM176.9 111.1c32.1-18.9 69.2-31.1 111.1-31.1 65.2 0 118.8 29.6 159.9 67.7 38.5 35.7 65.1 78.3 78.6 108.3-13.6 30-40.2 72.5-78.6 108.3-3.1 2.8-6.2 5.6-9.4 8.4L393.8 328c14-20.5 22.2-45.3 22.2-72 0-70.7-57.3-128-128-128-26.7 0-51.5 8.2-72 22.2l-39.1-39.1zm182 182l-108-108c11.1-5.8 23.7-9.1 37.1-9.1 44.2 0 80 35.8 80 80 0 13.4-3.3 26-9.1 37.1zM103.4 173.2l-34-34c-32.6 36.8-55 75.8-66.9 104.5-3.3 7.9-3.3 16.7 0 24.6 14.9 35.7 46.2 87.7 93 131.1 47.1 43.7 111.8 80.6 192.6 80.6 37.3 0 71.2-7.9 101.5-20.6L352.2 422c-20 6.4-41.4 10-64.2 10-65.2 0-118.8-29.6-159.9-67.7-38.5-35.7-65.1-78.3-78.6-108.3 10.4-23.1 28.6-53.6 54-82.8z"/></svg>',star:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M288.1-32c9 0 17.3 5.1 21.4 13.1L383 125.3 542.9 150.7c8.9 1.4 16.3 7.7 19.1 16.3s.5 18-5.8 24.4L441.7 305.9 467 465.8c1.4 8.9-2.3 17.9-9.6 23.2s-17 6.1-25 2L288.1 417.6 143.8 491c-8 4.1-17.7 3.3-25-2s-11-14.2-9.6-23.2L134.4 305.9 20 191.4c-6.4-6.4-8.6-15.8-5.8-24.4s10.1-14.9 19.1-16.3l159.9-25.4 73.6-144.2c4.1-8 12.4-13.1 21.4-13.1zm0 76.8L230.3 158c-3.5 6.8-10 11.6-17.6 12.8l-125.5 20 89.8 89.9c5.4 5.4 7.9 13.1 6.7 20.7l-19.8 125.5 113.3-57.6c6.8-3.5 14.9-3.5 21.8 0l113.3 57.6-19.8-125.5c-1.2-7.6 1.3-15.3 6.7-20.7l89.8-89.9-125.5-20c-7.6-1.2-14.1-6-17.6-12.8L288.1 44.8z"/></svg>'}},Qa=new Map,Nu={name:"system",resolver:(t,e="classic",o="solid")=>{let n=a=>{let l=a?.[o]?.[t]??(In[o]??In.solid)[t]??In.regular[t]??In.regular["circle-question"];return l?Du(l):""},r=Zi(t,co(),Fn()),i=Ja[r];if(!i)return n();let s=Qa.get(r);return s||(s=i().then(a=>a.default,()=>{}),Qa.set(r,s)),s.then(n)},mutator:t=>{t.hasAttribute("fill")||t.setAttribute("fill","currentColor")}},Bn=Nu;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ar=[Ya,Bn],Ki=new Set;function Xi(t){Ki.add(t)}function Yi(t){Ki.delete(t)}function Dn(t){return Ar.find(e=>e.name===t)}function Mr(t,e){tl(t),Ar.push({name:t,resolver:e.resolver,mutator:e.mutator,spriteSheet:e.spriteSheet}),Ki.forEach(o=>{o.library===t&&o.setIcon()})}function tl(t){Ar=Ar.filter(e=>e.name!==t)}/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var{I:hg}=Sa;var el=(t,e)=>e===void 0?t?._$litType$!==void 0:t?._$litType$===e;var ol=t=>t.strings===void 0;var Hu={},nl=(t,e=Hu)=>t._$AH=e;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Nn=Symbol(),Tr=Symbol(),Ji,Qi=new Map,Bt=class extends yt{constructor(){super(...arguments),this.svg=null,this.autoWidth=!1,this.swapOpacity=!1,this.label="",this.library="default",this.rotate=0,this.resolveIcon=async(t,e)=>{let o;if(e?.spriteSheet){this.hasUpdated||await this.updateComplete,this.svg=K`<svg part="svg">
        <use part="use" href="${t}"></use>
      </svg>`,await this.updateComplete;let n=this.shadowRoot.querySelector("[part='svg']");return typeof e.mutator=="function"&&e.mutator(n,this),this.svg}try{if(o=await fetch(t,{mode:"cors"}),!o.ok)return o.status===410?Nn:Tr}catch{return Tr}try{let n=document.createElement("div");n.innerHTML=await o.text();let r=n.firstElementChild;if(r?.tagName?.toLowerCase()!=="svg")return Nn;Ji||(Ji=new DOMParser);let s=Ji.parseFromString(r.outerHTML,"text/html").body.querySelector("svg");return s?(s.part.add("svg"),document.adoptNode(s)):Nn}catch{return Nn}}}connectedCallback(){super.connectedCallback(),Xi(this)}firstUpdated(t){super.firstUpdated(t),this.hasAttribute("rotate")&&this.style.setProperty("--rotate-angle",`${this.rotate}deg`),this.setIcon()}disconnectedCallback(){super.disconnectedCallback(),Yi(this)}async getIconSource(){let t=Dn(this.library),e=this.family||co();if(this.name&&t){let o=this.canvas==="auto"||this.autoWidth,n;try{n=await t.resolver(this.name,e,this.variant,o)}catch{n=void 0}return{url:n,fromLibrary:!0}}return{url:this.src,fromLibrary:!1}}handleLabelChange(){typeof this.label=="string"&&this.label.length>0?(this.setAttribute("role","img"),this.setAttribute("aria-label",this.label),this.removeAttribute("aria-hidden")):(this.removeAttribute("role"),this.removeAttribute("aria-label"),this.setAttribute("aria-hidden","true"))}async setIcon(){let{url:t,fromLibrary:e}=await this.getIconSource(),o=e?Dn(this.library):void 0;if(!t){this.svg=null;return}let n=Qi.get(t);n||(n=this.resolveIcon(t,o),Qi.set(t,n));let r=await n;r===Tr&&Qi.delete(t);let i=await this.getIconSource();if(t===i.url){if(el(r)){this.svg=r;return}switch(r){case Tr:case Nn:this.svg=null,this.dispatchEvent(new Wa);break;default:this.svg=r.cloneNode(!0),o?.mutator?.(this.svg,this),this.dispatchEvent(new qa)}}}willUpdate(t){return this.style||this.setStyleProperty("--rotate-angle",`${this.rotate}deg`),super.willUpdate(t)}updated(t){super.updated(t);let e=Dn(this.library);this.hasAttribute("rotate")&&this.style.setProperty("--rotate-angle",`${this.rotate}deg`);let o=this.shadowRoot?.querySelector("svg");o&&e?.mutator?.(o,this)}render(){return this.hasUpdated?this.svg:K`<svg part="svg" width="16" height="16" viewBox="0 0 16 16"></svg>`}};Bt.css=Ga;h([$t()],Bt.prototype,"svg",2);h([x({reflect:!0})],Bt.prototype,"name",2);h([x({reflect:!0})],Bt.prototype,"family",2);h([x({reflect:!0})],Bt.prototype,"variant",2);h([x({reflect:!0})],Bt.prototype,"canvas",2);h([x({attribute:"auto-width",type:Boolean,reflect:!0})],Bt.prototype,"autoWidth",2);h([x({attribute:"swap-opacity",type:Boolean,reflect:!0})],Bt.prototype,"swapOpacity",2);h([x()],Bt.prototype,"src",2);h([x()],Bt.prototype,"label",2);h([x({reflect:!0})],Bt.prototype,"library",2);h([x({type:Number,reflect:!0})],Bt.prototype,"rotate",2);h([x({type:String,reflect:!0})],Bt.prototype,"flip",2);h([x({type:String,reflect:!0})],Bt.prototype,"animation",2);h([et("label")],Bt.prototype,"handleLabelChange",1);h([et(["family","name","library","variant","src","autoWidth","canvas","swapOpacity"],{waitUntilFirstUpdate:!0})],Bt.prototype,"setIcon",1);Bt=h([mt("wa-icon")],Bt);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var rl=tt`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var il=class extends Event{constructor(){super("wa-clear",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var sl=(t={})=>{let{validationElement:e,validationProperty:o}=t;e||typeof document<"u"&&"createElement"in document&&(e=Object.assign(document.createElement("input"),{required:!0})),o||(o="value");let n={observedAttributes:["required"],message:e?.validationMessage,checkValidity(r){let i={message:"",isValid:!0,invalidKeys:[]};return(r.required??r.hasAttribute("required"))&&!r[o]&&(i.message=typeof n.message=="function"?n.message(r):n.message||"",i.isValid=!1,i.invalidKeys.push("valueMissing")),i}};return n};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var rn=tt`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var sn=class extends Event{constructor(){super("wa-show",{bubbles:!0,cancelable:!0,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var an=class extends Event{constructor(t){super("wa-hide",{bubbles:!0,cancelable:!0,composed:!0}),this.detail=t}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ln=class extends Event{constructor(){super("wa-after-hide",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var cn=class extends Event{constructor(){super("wa-after-show",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ao=[];function Rr(t){dn(t),Ao.push(t)}function dn(t){for(let e=Ao.length-1;e>=0;e--)if(Ao[e]===t){Ao.splice(e,1);break}}function _r(t){return Ao.length>0&&Ao[Ao.length-1]===t}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Ge(t,e){return new Promise(o=>{function n(r){r.target===t&&(t.removeEventListener(e,n),o())}t.addEventListener(e,n)})}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */async function ts(t,e,o){return t.animate(e,o).finished.catch(()=>{})}async function pn(t,e){t.getAnimations(),t.classList.add(e),await new Promise(n=>requestAnimationFrame(()=>n()));let o=[];for(let n of t.getAnimations())n instanceof CSSAnimation&&n.effect?.getComputedTiming().endTime!==1/0&&o.push(n.finished);await Promise.allSettled(o),t.classList.remove(e)}function es(t){return t=t.toString().toLowerCase(),t.indexOf("ms")>-1?parseFloat(t)||0:t.indexOf("s")>-1?(parseFloat(t)||0)*1e3:parseFloat(t)||0}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Hn=class extends _e{constructor(e){if(super(e),this.it=vt,e.type!==ce.CHILD)throw Error(this.constructor.directiveName+"() can only be used in child bindings")}render(e){if(e===vt||e==null)return this._t=void 0,this.it=e;if(e===Ht)return e;if(typeof e!="string")throw Error(this.constructor.directiveName+"() called with a non-string value");if(e===this.it)return this._t;this.it=e;let o=[e];return o.raw=o,this._t={_$litType$:this.constructor.resultType,strings:o,values:[]}}};Hn.directiveName="unsafeHTML",Hn.resultType=1;var al=so(Hn);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var at=class extends It{constructor(){super(...arguments),this.assumeInteractionOn=["blur","input"],this.cachedOptions=null,this.hasSlotController=new lo(this,"hint","label"),this.localize=new Ot(this),this.selectionOrder=new Map,this.typeToSelectString="",this.slotChangePending=!1,this.displayLabel="",this.selectedOptions=[],this.name="",this._defaultValue=null,this.size="m",this.placeholder="",this.multiple=!1,this.maxOptionsVisible=3,this.disabled=!1,this.withClear=!1,this.open=!1,this.appearance="outlined",this.pill=!1,this.label="",this.placement="bottom",this.hint="",this.withLabel=!1,this.withHint=!1,this.required=!1,this.getTag=t=>K`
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
      `,this.handleDocumentFocusIn=t=>{let e=t.composedPath();this&&!e.includes(this)&&this.hide()},this.handleDocumentKeyDown=t=>{let e=t.target,o=e.closest('[part~="clear-button"]')!==null,n=e.closest("wa-button")!==null;if(!(o||n)){if(t.key==="Escape"&&this.open&&_r(this)&&(t.preventDefault(),t.stopPropagation(),this.hide(),this.displayInput.focus({preventScroll:!0})),t.key==="Enter"||t.key===" "&&this.typeToSelectString===""){if(t.preventDefault(),t.stopImmediatePropagation(),!this.open){this.show();return}this.currentOption&&!this.currentOption.disabled&&(this.valueHasChanged=!0,this.hasInteracted=!0,this.multiple?this.toggleOptionSelection(this.currentOption):this.setSelectedOptions(this.currentOption),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.multiple||(this.hide(),this.displayInput.focus({preventScroll:!0})));return}if(["ArrowUp","ArrowDown","Home","End"].includes(t.key)){let r=this.getAllOptions(),i=r.indexOf(this.currentOption),s=Math.max(0,i);if(t.preventDefault(),!this.open&&(this.show(),this.currentOption))return;t.key==="ArrowDown"?(s=i+1,s>r.length-1&&(s=0)):t.key==="ArrowUp"?(s=i-1,s<0&&(s=r.length-1)):t.key==="Home"?s=0:t.key==="End"&&(s=r.length-1),this.setCurrentOption(r[s])}if(t.key?.length===1||t.key==="Backspace"){let r=this.getAllOptions();if(t.metaKey||t.ctrlKey||t.altKey)return;if(!this.open){if(t.key==="Backspace")return;this.show()}t.stopPropagation(),t.preventDefault(),clearTimeout(this.typeToSelectTimeout),this.typeToSelectTimeout=window.setTimeout(()=>this.typeToSelectString="",1e3),t.key==="Backspace"?this.typeToSelectString=this.typeToSelectString.slice(0,-1):this.typeToSelectString+=t.key.toLowerCase();for(let i of r)if(i.label.toLowerCase().startsWith(this.typeToSelectString)){this.setCurrentOption(i);break}}}},this.handleDocumentMouseDown=t=>{let e=t.composedPath();this&&!e.includes(this)&&this.hide()}}static get validators(){let t=[sl({validationElement:Object.assign(document.createElement("select"),{required:!0})})];return[...super.validators,...t]}get validationTarget(){return this.valueInput}set defaultValue(t){this._defaultValue=this.convertDefaultValue(t)}get defaultValue(){return this.convertDefaultValue(this._defaultValue)}rawValuesEqual(t,e){return t==null&&e==null?!0:t==null||e==null||t.length!==e.length?!1:t.every((o,n)=>o===e[n])}convertDefaultValue(t){return!(this.multiple||this.hasAttribute("multiple"))&&Array.isArray(t)&&(t=t[0]),t}set value(t){let e=this.value;t instanceof FormData&&(t=t.getAll(this.name)),t!=null&&!Array.isArray(t)&&(t=[t]);let o=this._value;this._value=t??null,this.rawValuesEqual(o,this._value)||(this.valueHasChanged=!0,this.requestUpdate("value",e))}get value(){let t=this._value??this.defaultValue??null;t!=null&&(t=Array.isArray(t)?t:[t]),this.optionValues=new Set(this.getAllOptions().filter(o=>!o.disabled).map(o=>o.value));let e=t;return t!=null&&(e=t.filter(o=>this.optionValues.has(o)),e=this.multiple?e:e[0],e=e??null),e}handleSizeChange(){Oe(this.localName,this.size)}connectedCallback(){super.connectedCallback(),this.processSlotChange(),this.open=!1}disconnectedCallback(){super.disconnectedCallback(),this.removeOpenListeners(),this.cachedOptions=null}updateDefaultValue(){let e=this.getAllOptions().filter(o=>o.hasAttribute("selected")||o.defaultSelected);if(e.length>0){let o=e.map(n=>n.value);this._defaultValue=this.multiple?o:o[0]}this.hasAttribute("value")&&(this._defaultValue=this.getAttribute("value")||null)}addOpenListeners(){document.addEventListener("focusin",this.handleDocumentFocusIn),document.addEventListener("keydown",this.handleDocumentKeyDown),document.addEventListener("mousedown",this.handleDocumentMouseDown),Rr(this),this.getRootNode()!==document&&this.getRootNode().addEventListener("focusin",this.handleDocumentFocusIn)}removeOpenListeners(){document.removeEventListener("focusin",this.handleDocumentFocusIn),document.removeEventListener("keydown",this.handleDocumentKeyDown),document.removeEventListener("mousedown",this.handleDocumentMouseDown),dn(this),this.getRootNode()!==document&&this.getRootNode().removeEventListener("focusin",this.handleDocumentFocusIn)}handleFocus(){this.displayInput.setSelectionRange(0,0)}handleLabelClick(){this.displayInput.focus()}handleComboboxClick(t){t.preventDefault()}handleComboboxMouseDown(t){let o=t.composedPath().some(n=>n instanceof Element&&n.tagName.toLowerCase()==="wa-button");this.disabled||o||(t.preventDefault(),this.displayInput.focus({preventScroll:!0}),this.open=!this.open)}handleComboboxKeyDown(t){t.stopPropagation(),this.handleDocumentKeyDown(t)}handleClearClick(t){t.stopPropagation(),this.hasInteracted=!0,this.valueHasChanged=!0,this.value!==null&&(this.displayLabel="",this.selectionOrder.clear(),this.setSelectedOptions([]),this.displayInput.focus({preventScroll:!0}),this.updateComplete.then(()=>{this.dispatchEvent(new il),this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}))}handleClearMouseDown(t){t.stopPropagation(),t.preventDefault()}handleOptionClick(t){let o=t.target.closest("wa-option");o&&!o.disabled&&(this.hasInteracted=!0,this.valueHasChanged=!0,this.multiple?this.toggleOptionSelection(o):this.setSelectedOptions(o),this.updateComplete.then(()=>this.displayInput.focus({preventScroll:!0})),this.requestUpdate("value"),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.multiple||(this.hide(),this.displayInput.focus({preventScroll:!0})))}handleDefaultSlotChange(){this.slotChangePending||(this.slotChangePending=!0,queueMicrotask(()=>{this.slotChangePending=!1,this.processSlotChange()}))}processSlotChange(){if(customElements.get("wa-option")||customElements.whenDefined("wa-option").then(()=>this.handleDefaultSlotChange()),this.didSSR&&!this.hasUpdated){this.updateComplete.then(()=>{this.handleDefaultSlotChange()});return}this.cachedOptions=null;let t=this.getAllOptions();this.updateDefaultValue();let e=this.value;if(e==null||!this.valueHasChanged&&!this.hasInteracted){this.selectionChanged();return}Array.isArray(e)||(e=[e]);let o=t.filter(n=>e.includes(n.value));this.setSelectedOptions(o)}handleTagRemove(t,e){if(t.stopPropagation(),this.disabled)return;this.hasInteracted=!0,this.valueHasChanged=!0;let o=e;if(!o){let n=t.target.closest("wa-tag[data-value]");if(n){let r=n.dataset.value;o=this.selectedOptions.find(i=>i.value===r)}}o&&(this.toggleOptionSelection(o,!1),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}))}getAllOptions(){return this.cachedOptions?this.cachedOptions:this?.querySelectorAll?(this.cachedOptions=[...this.querySelectorAll("wa-option")],this.cachedOptions):[]}getFirstOption(){return this.querySelector("wa-option")}setCurrentOption(t){this.getAllOptions().forEach(o=>{o.current=!1,o.tabIndex=-1}),t&&(this.currentOption=t,t.current=!0,t.tabIndex=0,t.focus({preventScroll:!0}),this.open&&!this.listbox.hidden&&Eo(t,this.listbox,"vertical","auto"))}setSelectedOptions(t){let e=this.getAllOptions(),o=Array.isArray(t)?t:[t];e.forEach(n=>{o.includes(n)||(n.selected=!1)}),o.length&&o.forEach(n=>n.selected=!0),this.selectionChanged()}toggleOptionSelection(t,e){e===!0||e===!1?t.selected=e:t.selected=!t.selected,this.selectionChanged()}selectionChanged(){let e=this.getAllOptions().filter(s=>{if(!this.hasInteracted&&!this.valueHasChanged){let a=this.defaultValue,l=Array.isArray(a)?a:[a];return s.hasAttribute("selected")||s.defaultSelected||s.selected||l?.includes(s.value)}return s.selected}),o=new Set(e.map(s=>s.value));for(let s of this.selectionOrder.keys())o.has(s)||this.selectionOrder.delete(s);let r=(this.selectionOrder.size>0?Math.max(...this.selectionOrder.values()):-1)+1;for(let s of e)this.selectionOrder.has(s.value)||this.selectionOrder.set(s.value,r++);this.selectedOptions=e.sort((s,a)=>{let l=this.selectionOrder.get(s.value)??0,c=this.selectionOrder.get(a.value)??0;return l-c});let i=new Set(this.selectedOptions.map(s=>s.value));if(i.size>0||this._value){let s=this._value;if(this._value==null){let a=this.defaultValue??[];this._value=Array.isArray(a)?a:[a]}this._value=this._value?.filter(a=>!this.optionValues?.has(a))??null,this._value?.unshift(...i),this.requestUpdate("value",s)}if(this.multiple)this.placeholder&&!this.value?.length?this.displayLabel="":this.displayLabel=this.localize.term("numOptionsSelected",this.selectedOptions.length);else{let s=this.selectedOptions[0];this.displayLabel=s?.label??""}this.updateComplete.then(()=>{this.updateValidity()})}get tags(){return this.selectedOptions.map((t,e)=>{if(e<this.maxOptionsVisible||this.maxOptionsVisible<=0){let o=this.getTag(t,e);return o?typeof o=="string"?al(o):o:null}else if(e===this.maxOptionsVisible)return K`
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
        `;return null})}updated(t){super.updated(t),(t.has("value")||t.has("displayLabel"))&&this.customStates.set("blank",!this.value&&!this.displayLabel)}handleDisabledChange(){this.disabled&&this.open&&(this.open=!1)}handleValueChange(){let t=this.getAllOptions(),e=Array.isArray(this.value)?this.value:[this.value],o=t.filter(n=>e.includes(n.value));this.setSelectedOptions(o),this.updateValidity()}async handleOpenChange(){if(this.open&&!this.disabled){this.setCurrentOption(this.selectedOptions[0]||this.getFirstOption());let t=new sn;if(this.dispatchEvent(t),t.defaultPrevented){this.open=!1;return}this.addOpenListeners(),this.listbox.hidden=!1,this.popup.active=!0,requestAnimationFrame(()=>{this.setCurrentOption(this.currentOption)}),await pn(this.popup.popup,"show"),this.currentOption&&Eo(this.currentOption,this.listbox,"vertical","auto"),this.dispatchEvent(new cn)}else{let t=new an;if(this.dispatchEvent(t),t.defaultPrevented){this.open=!1;return}this.removeOpenListeners(),await pn(this.popup.popup,"hide"),this.listbox.hidden=!0,this.popup.active=!1,this.dispatchEvent(new ln)}}async show(){if(this.open||this.disabled){this.open=!1;return}return this.open=!0,Ge(this,"wa-after-show")}async hide(){if(!this.open||this.disabled){this.open=!1;return}return this.open=!1,Ge(this,"wa-after-hide")}focus(t){this.displayInput.focus(t)}blur(){this.displayInput.blur()}formResetCallback(){this.selectionOrder.clear(),this.value=this.defaultValue,super.formResetCallback(),this.handleValueChange(),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))})}render(){let t=this.hasSlotController.test("label","withLabel"),e=this.hasSlotController.test("hint","withHint"),o=this.label?!0:!!t,n=this.hint?!0:!!e,r=(this.hasUpdated||!1)&&this.withClear&&!this.disabled&&(this.displayLabel||this.value&&this.value.length>0);return K`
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
              ${this.multiple&&this.hasUpdated?K`<div part="tags" class="tags" @wa-remove=${this.handleTagRemove}>${this.tags}</div>`:""}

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

              ${r?K`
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
    `}};at.css=[rl,rn,ze];h([Q(".select")],at.prototype,"popup",2);h([Q(".combobox")],at.prototype,"combobox",2);h([Q(".display-input")],at.prototype,"displayInput",2);h([Q(".value-input")],at.prototype,"valueInput",2);h([Q(".listbox")],at.prototype,"listbox",2);h([$t()],at.prototype,"displayLabel",2);h([$t()],at.prototype,"currentOption",2);h([$t()],at.prototype,"selectedOptions",2);h([x({reflect:!0})],at.prototype,"name",2);h([x({attribute:!1})],at.prototype,"defaultValue",1);h([x({attribute:"value",reflect:!1})],at.prototype,"value",1);h([x({reflect:!0})],at.prototype,"size",2);h([et("size")],at.prototype,"handleSizeChange",1);h([x()],at.prototype,"placeholder",2);h([x({type:Boolean,reflect:!0})],at.prototype,"multiple",2);h([x({attribute:"max-options-visible",type:Number})],at.prototype,"maxOptionsVisible",2);h([x({type:Boolean})],at.prototype,"disabled",2);h([x({attribute:"with-clear",type:Boolean})],at.prototype,"withClear",2);h([x({type:Boolean,reflect:!0})],at.prototype,"open",2);h([x({reflect:!0})],at.prototype,"appearance",2);h([x({type:Boolean,reflect:!0})],at.prototype,"pill",2);h([x()],at.prototype,"label",2);h([x({reflect:!0})],at.prototype,"placement",2);h([x({attribute:"hint"})],at.prototype,"hint",2);h([x({attribute:"with-label",type:Boolean})],at.prototype,"withLabel",2);h([x({attribute:"with-hint",type:Boolean})],at.prototype,"withHint",2);h([x({type:Boolean,reflect:!0})],at.prototype,"required",2);h([x({attribute:!1})],at.prototype,"getTag",2);h([et("disabled",{waitUntilFirstUpdate:!0})],at.prototype,"handleDisabledChange",1);h([et("value",{waitUntilFirstUpdate:!0})],at.prototype,"handleValueChange",1);h([et("open",{waitUntilFirstUpdate:!0})],at.prototype,"handleOpenChange",1);at=h([mt("wa-select")],at);at.disableWarning?.("change-in-update");/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ll=class extends Event{constructor(){super("wa-remove",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var cl=tt`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ze=class extends yt{constructor(){super(...arguments),this.localize=new Ot(this),this.variant="neutral",this.appearance="filled-outlined",this.size="m",this.pill=!1,this.withRemove=!1}handleSizeChange(){Oe(this.localName,this.size)}handleRemoveClick(){this.dispatchEvent(new ll)}render(){return K`
      <slot part="content" class="content"></slot>

      ${this.withRemove?K`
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
    `}};Ze.css=[cl,Er,ze];h([x({reflect:!0})],Ze.prototype,"variant",2);h([x({reflect:!0})],Ze.prototype,"appearance",2);h([x({reflect:!0})],Ze.prototype,"size",2);h([et("size")],Ze.prototype,"handleSizeChange",1);h([x({type:Boolean,reflect:!0})],Ze.prototype,"pill",2);h([x({attribute:"with-remove",type:Boolean})],Ze.prototype,"withRemove",2);Ze=h([mt("wa-tag")],Ze);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var dl=tt`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Vn(t,e=0){if(!t||!globalThis.Node)return"";if(typeof t[Symbol.iterator]=="function")return(Array.isArray(t)?t:[...t]).map(r=>Vn(r,--e)).join("");let o=t;if(o.nodeType===Node.TEXT_NODE)return o.textContent??"";if(o.nodeType===Node.ELEMENT_NODE){let n=o;if(n.hasAttribute("slot")||n.matches("style, script"))return"";if(n instanceof HTMLSlotElement){let r=n.assignedNodes({flatten:!0});if(r.length>0)return Vn(r,--e)}return e>-1?Vn(n,--e):n.textContent??""}return o.hasChildNodes()?Vn(o.childNodes,--e):""}var ke=class extends yt{constructor(){super(...arguments),this.localize=new Ot(this),this.cachedDefaultLabel="",this.isInitialized=!1,this.isDefaultLabelDirty=!0,this.current=!1,this.value="",this.disabled=!1,this.selected=!1,this.defaultSelected=!1,this._label="",this.handleHover=t=>{t.type==="mouseenter"?this.customStates.set("hover",!0):t.type==="mouseleave"&&this.customStates.set("hover",!1)}}set label(t){let e=this._label;this._label=t||"",this._label!==e&&this.requestUpdate("label",e)}get label(){return this._label?this._label:this.defaultLabel}get defaultLabel(){return(this.isDefaultLabelDirty||!this.cachedDefaultLabel)&&this.updateDefaultLabel(),this.cachedDefaultLabel}connectedCallback(){super.connectedCallback(),this.setAttribute("role","option"),this.setAttribute("aria-selected","false"),this.addEventListener("mouseenter",this.handleHover),this.addEventListener("mouseleave",this.handleHover)}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener("mouseenter",this.handleHover),this.removeEventListener("mouseleave",this.handleHover)}handleDefaultSlotChange(){if(this.isDefaultLabelDirty=!0,!this.isInitialized){this.isInitialized=!0;return}let t=this.closest("wa-select, wa-combobox");t&&customElements.whenDefined(t.localName).then(()=>t.handleDefaultSlotChange?.())}willUpdate(t){t.has("defaultSelected")&&(this.didSSR&&this.hasUpdated||!this.didSSR)&&this.syncDefaultSelected(),super.willUpdate(t)}syncDefaultSelected(){if("closest"in this&&!this.closest("wa-combobox, wa-select")?.hasInteracted&&this.defaultSelected){let t=this.selected;this.selected=this.defaultSelected,this.requestUpdate("selected",t)}}updated(t){t.has("disabled")&&(this.setAttribute("aria-disabled",this.disabled?"true":"false"),this.customStates.set("disabled",this.disabled)),t.has("selected")&&(this.setAttribute("aria-selected",this.selected?"true":"false"),this.customStates.set("selected",this.selected)),t.has("value")&&(typeof this.value!="string"&&(this.value=String(this.value)),this.handleDefaultSlotChange()),t.has("current")&&this.customStates.set("current",this.current),super.updated(t)}async firstUpdated(t){if(super.firstUpdated(t),this.didSSR&&!this.hasUpdated?(await this.updateComplete,this.syncDefaultSelected()):this.syncDefaultSelected(),this.selected&&!this.defaultSelected){let e=this.closest("wa-select, wa-combobox");e&&!e.hasInteracted&&(await customElements.whenDefined(e?.localName),await e.updateComplete,e.selectionChanged?.())}}updateDefaultLabel(){let t=this.cachedDefaultLabel;this.cachedDefaultLabel=Vn(this).trim(),this.isDefaultLabelDirty=!1;let e=this.cachedDefaultLabel!==t;return!this._label&&e&&this.requestUpdate("label",t),e}render(){let t=this.selected;return this.didSSR&&!this.hasUpdated?(this.updateComplete.then(()=>{this.requestUpdate()}),vt):K`
      ${t?K`<wa-icon
            part="checked-icon"
            class="check"
            name="check"
            library="system"
            variant="solid"
            aria-hidden="true"
          ></wa-icon>`:K`<span part="checked-icon" class="check" aria-hidden="true"></span>`}
      <slot part="start" name="start" class="start"></slot>
      <slot part="label" class="label" @slotchange=${this.handleDefaultSlotChange}></slot>
      <slot part="end" name="end" class="end"></slot>
    `}};ke.css=dl;h([Q(".label")],ke.prototype,"defaultSlot",2);h([$t()],ke.prototype,"current",2);h([x({reflect:!0})],ke.prototype,"value",2);h([x({type:Boolean})],ke.prototype,"disabled",2);h([x({type:Boolean,attribute:!1})],ke.prototype,"selected",2);h([x({type:Boolean,attribute:"selected"})],ke.prototype,"defaultSelected",2);h([x()],ke.prototype,"label",1);ke=h([mt("wa-option")],ke);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var pl=class extends Event{constructor(){super("wa-reposition",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ul=tt`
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
`;var Pe=Math.min,Ce=Math.max,Un=Math.round,Wn=Math.floor,Fe=t=>({x:t,y:t}),Vu={left:"right",right:"left",bottom:"top",top:"bottom"};function os(t,e,o){return Ce(t,Pe(e,o))}function Mo(t,e){return typeof t=="function"?t(e):t}function po(t){return t.split("-")[0]}function To(t){return t.split("-")[1]}function ns(t){return t==="x"?"y":"x"}function zr(t){return t==="y"?"height":"width"}function Ie(t){let e=t[0];return e==="t"||e==="b"?"y":"x"}function Pr(t){return ns(Ie(t))}function fl(t,e,o){o===void 0&&(o=!1);let n=To(t),r=Pr(t),i=zr(r),s=r==="x"?n===(o?"end":"start")?"right":"left":n==="start"?"bottom":"top";return e.reference[i]>e.floating[i]&&(s=jn(s)),[s,jn(s)]}function gl(t){let e=jn(t);return[Or(t),e,Or(e)]}function Or(t){return t.includes("start")?t.replace("start","end"):t.replace("end","start")}var hl=["left","right"],ml=["right","left"],ju=["top","bottom"],Uu=["bottom","top"];function Wu(t,e,o){switch(t){case"top":case"bottom":return o?e?ml:hl:e?hl:ml;case"left":case"right":return e?ju:Uu;default:return[]}}function bl(t,e,o,n){let r=To(t),i=Wu(po(t),o==="start",n);return r&&(i=i.map(s=>s+"-"+r),e&&(i=i.concat(i.map(Or)))),i}function jn(t){let e=po(t);return Vu[e]+t.slice(e.length)}function qu(t){var e,o,n,r;return{top:(e=t.top)!=null?e:0,right:(o=t.right)!=null?o:0,bottom:(n=t.bottom)!=null?n:0,left:(r=t.left)!=null?r:0}}function rs(t){return typeof t!="number"?qu(t):{top:t,right:t,bottom:t,left:t}}function Ro(t){let{x:e,y:o,width:n,height:r}=t;return{width:n,height:r,top:o,left:e,right:e+n,bottom:o+r,x:e,y:o}}function wl(t,e,o){let{reference:n,floating:r}=t,i=Ie(e),s=Pr(e),a=zr(s),l=po(e),c=i==="y",d=n.x+n.width/2-r.width/2,u=n.y+n.height/2-r.height/2,p=n[a]/2-r[a]/2,f;switch(l){case"top":f={x:d,y:n.y-r.height};break;case"bottom":f={x:d,y:n.y+n.height};break;case"right":f={x:n.x+n.width,y:u};break;case"left":f={x:n.x-r.width,y:u};break;default:f={x:n.x,y:n.y}}let g=To(e);return g&&(f[s]+=p*(g==="end"?1:-1)*(o&&c?-1:1)),f}async function vl(t,e){var o;e===void 0&&(e={});let{x:n,y:r,platform:i,rects:s,elements:a,strategy:l}=t,{boundary:c="clippingAncestors",rootBoundary:d="viewport",elementContext:u="floating",altBoundary:p=!1,padding:f=0}=Mo(e,t),g=rs(f),_=a[p?u==="floating"?"reference":"floating":u],T=Ro(await i.getClippingRect({element:(o=await(i.isElement==null?void 0:i.isElement(_)))==null||o?_:_.contextElement||await(i.getDocumentElement==null?void 0:i.getDocumentElement(a.floating)),boundary:c,rootBoundary:d,strategy:l})),N=u==="floating"?{x:n,y:r,width:s.floating.width,height:s.floating.height}:s.reference,M=await(i.getOffsetParent==null?void 0:i.getOffsetParent(a.floating)),O=await(i.isElement==null?void 0:i.isElement(M))&&await(i.getScale==null?void 0:i.getScale(M))||{x:1,y:1},ct=Ro(i.convertOffsetParentRelativeRectToViewportRelativeRect?await i.convertOffsetParentRelativeRectToViewportRelativeRect({elements:a,rect:N,offsetParent:M,strategy:l}):N);return{top:(T.top-ct.top+g.top)/O.y,bottom:(ct.bottom-T.bottom+g.bottom)/O.y,left:(T.left-ct.left+g.left)/O.x,right:(ct.right-T.right+g.right)/O.x}}var Gu=50,yl=async(t,e,o)=>{let{placement:n="bottom",strategy:r="absolute",middleware:i=[],platform:s}=o,a=s.detectOverflow?s:{...s,detectOverflow:vl},l=await(s.isRTL==null?void 0:s.isRTL(e)),c=await s.getElementRects({reference:t,floating:e,strategy:r}),{x:d,y:u}=wl(c,n,l),p=n,f=0,g={};for(let b=0;b<i.length;b++){let _=i[b];if(!_)continue;let{name:T,fn:N}=_,{x:M,y:O,data:ct,reset:dt}=await N({x:d,y:u,initialPlacement:n,placement:p,strategy:r,middlewareData:g,rects:c,platform:a,elements:{reference:t,floating:e}});d=M??d,u=O??u,g[T]={...g[T],...ct},dt&&f<Gu&&(f++,typeof dt=="object"&&(dt.placement&&(p=dt.placement),dt.rects&&(c=dt.rects===!0?await s.getElementRects({reference:t,floating:e,strategy:r}):dt.rects),{x:d,y:u}=wl(c,p,l)),b=-1)}return{x:d,y:u,placement:p,strategy:r,middlewareData:g}},xl=t=>({name:"arrow",options:t,async fn(e){let{x:o,y:n,placement:r,rects:i,platform:s,elements:a,middlewareData:l}=e,{element:c,padding:d=0}=Mo(t,e)||{};if(c==null)return{};let u=rs(d),p={x:o,y:n},f=Pr(r),g=zr(f),b=await s.getDimensions(c),_=f==="y",T=_?"top":"left",N=_?"bottom":"right",M=_?"clientHeight":"clientWidth",O=i.reference[g]+i.reference[f]-p[f]-i.floating[g],ct=p[f]-i.reference[f],dt=await(s.getOffsetParent==null?void 0:s.getOffsetParent(c)),kt=dt?dt[M]:0;(!kt||!await(s.isElement==null?void 0:s.isElement(dt)))&&(kt=a.floating[M]||i.floating[g]);let W=O/2-ct/2,Y=kt/2-b[g]/2-1,G=Pe(u[T],Y),Ut=Pe(u[N],Y),ie=kt-b[g]-Ut,Rt=kt/2-b[g]/2+W,St=os(G,Rt,ie),Ft=!l.arrow&&To(r)!=null&&Rt!==St&&i.reference[g]/2-(Rt<G?G:Ut)-b[g]/2<0,Qt=Ft?Rt<G?Rt-G:Rt-ie:0;return{[f]:p[f]+Qt,data:{[f]:St,centerOffset:Rt-St-Qt,...Ft&&{alignmentOffset:Qt}},reset:Ft}}});var kl=function(t){return t===void 0&&(t={}),{name:"flip",options:t,async fn(e){var o,n;let{placement:r,middlewareData:i,rects:s,initialPlacement:a,platform:l,elements:c}=e,{mainAxis:d=!0,crossAxis:u=!0,fallbackPlacements:p,fallbackStrategy:f="bestFit",fallbackAxisSideDirection:g="none",flipAlignment:b=!0,..._}=Mo(t,e);if((o=i.arrow)!=null&&o.alignmentOffset)return{};let T=po(r),N=Ie(a),M=po(a)===a,O=await(l.isRTL==null?void 0:l.isRTL(c.floating)),ct=p||(M||!b?[jn(a)]:gl(a)),dt=g!=="none";!p&&dt&&ct.push(...bl(a,b,g,O));let kt=[a,...ct],W=await l.detectOverflow(e,_),Y=[],G=((n=i.flip)==null?void 0:n.overflows)||[];if(d&&Y.push(W[T]),u){let St=fl(r,s,O);Y.push(W[St[0]],W[St[1]])}if(G=[...G,{placement:r,overflows:Y}],!Y.every(St=>St<=0)){var Ut,ie;let St=(((Ut=i.flip)==null?void 0:Ut.index)||0)+1,Ft=kt[St];if(Ft&&(!(u==="alignment"?N!==Ie(Ft):!1)||G.every(se=>Ie(se.placement)===N?se.overflows[0]>0:!0)))return{data:{index:St,overflows:G},reset:{placement:Ft}};let Qt=(ie=G.filter(ye=>ye.overflows[0]<=0).sort((ye,se)=>ye.overflows[1]-se.overflows[1])[0])==null?void 0:ie.placement;if(!Qt)switch(f){case"bestFit":{var Rt;let ye=(Rt=G.filter(se=>{if(dt){let Wt=Ie(se.placement);return Wt===N||Wt==="y"}return!0}).map(se=>[se.placement,se.overflows.filter(Wt=>Wt>0).reduce((Wt,Li)=>Wt+Li,0)]).sort((se,Wt)=>se[1]-Wt[1])[0])==null?void 0:Rt[0];ye&&(Qt=ye);break}case"initialPlacement":Qt=a;break}if(r!==Qt)return{reset:{placement:Qt}}}return{}}}};var Zu=new Set(["left","top"]);async function Ku(t,e){let{placement:o,platform:n,elements:r}=t,i=await(n.isRTL==null?void 0:n.isRTL(r.floating)),s=po(o),a=To(o),l=Ie(o)==="y",c=Zu.has(s)?-1:1,d=i&&l?-1:1,u=Mo(e,t),{mainAxis:p,crossAxis:f,alignmentAxis:g}=typeof u=="number"?{mainAxis:u,crossAxis:0,alignmentAxis:null}:{mainAxis:u.mainAxis||0,crossAxis:u.crossAxis||0,alignmentAxis:u.alignmentAxis};return a&&typeof g=="number"&&(f=a==="end"?g*-1:g),l?{x:f*d,y:p*c}:{x:p*c,y:f*d}}var Cl=function(t){return t===void 0&&(t=0),{name:"offset",options:t,async fn(e){var o,n;let{x:r,y:i,placement:s,middlewareData:a}=e,l=await Ku(e,t);return s===((o=a.offset)==null?void 0:o.placement)&&(n=a.arrow)!=null&&n.alignmentOffset?{}:{x:r+l.x,y:i+l.y,data:{...l,placement:s}}}}},Sl=function(t){return t===void 0&&(t={}),{name:"shift",options:t,async fn(e){let{x:o,y:n,placement:r,platform:i}=e,{mainAxis:s=!0,crossAxis:a=!1,limiter:l={fn:N=>{let{x:M,y:O}=N;return{x:M,y:O}}},...c}=Mo(t,e),d={x:o,y:n},u=await i.detectOverflow(e,c),p=Ie(r),f=ns(p),g=d[f],b=d[p],_=(N,M)=>os(M+u[N==="y"?"top":"left"],M,M-u[N==="y"?"bottom":"right"]);s&&(g=_(f,g)),a&&(b=_(p,b));let T=l.fn({...e,[f]:g,[p]:b});return{...T,data:{x:T.x-o,y:T.y-n,enabled:{[f]:s,[p]:a}}}}}};var Ll=function(t){return t===void 0&&(t={}),{name:"size",options:t,async fn(e){let{placement:o,rects:n,platform:r,elements:i}=e,{apply:s=()=>{},...a}=Mo(t,e),l=await r.detectOverflow(e,a),c=po(o),d=To(o),u=Ie(o)==="y",{width:p,height:f}=n.floating,g,b;c==="top"||c==="bottom"?(g=c,b=d===(await(r.isRTL==null?void 0:r.isRTL(i.floating))?"start":"end")?"left":"right"):(b=c,g=d==="end"?"top":"bottom");let _=f-l.top-l.bottom,T=p-l.left-l.right,N=Pe(f-l[g],_),M=Pe(p-l[b],T),O=e.middlewareData.shift,ct=!O,dt=N,kt=M;O!=null&&O.enabled.x&&(kt=T),O!=null&&O.enabled.y&&(dt=_),ct&&!d&&(u?kt=p-2*Ce(l.left,l.right):dt=f-2*Ce(l.top,l.bottom)),await s({...e,availableWidth:kt,availableHeight:dt});let W=await r.getDimensions(i.floating);return p!==W.width||f!==W.height?{reset:{rects:!0}}:{}}}};function Fr(){return typeof window<"u"}function Oo(t){return $l(t)?(t.nodeName||"").toLowerCase():"#document"}function Xt(t){var e;return(t==null||(e=t.ownerDocument)==null?void 0:e.defaultView)||window}function Be(t){var e;return(e=($l(t)?t.ownerDocument:t.document)||window.document)==null?void 0:e.documentElement}function $l(t){return Fr()?t instanceof Node||t instanceof Xt(t).Node:!1}function Se(t){return Fr()?t instanceof Element||t instanceof Xt(t).Element:!1}function Xe(t){return Fr()?t instanceof HTMLElement||t instanceof Xt(t).HTMLElement:!1}function El(t){return!Fr()||typeof ShadowRoot>"u"?!1:t instanceof ShadowRoot||t instanceof Xt(t).ShadowRoot}function qn(t){let{overflow:e,overflowX:o,overflowY:n,display:r}=Le(t);return/auto|scroll|overlay|hidden|clip/.test(e+n+o)&&r!=="inline"&&r!=="contents"}function Al(t){return/^(table|td|th)$/.test(Oo(t))}function Gn(t){try{if(t.matches(":popover-open"))return!0}catch{}try{return t.matches(":modal")}catch{return!1}}var Xu=/transform|translate|scale|rotate|perspective|filter/,Yu=/paint|layout|strict|content/,_o=t=>!!t&&t!=="none",is;function un(t){let e=Se(t)?Le(t):t;return _o(e.transform)||_o(e.translate)||_o(e.scale)||_o(e.rotate)||_o(e.perspective)||!Ir()&&(_o(e.backdropFilter)||_o(e.filter))||Xu.test(e.willChange||"")||Yu.test(e.contain||"")}function Ml(t){let e=uo(t);for(;Xe(e)&&!hn(e);){if(un(e))return e;if(Gn(e))return null;e=uo(e)}return null}function Ir(){return is==null&&(is=typeof CSS<"u"&&CSS.supports&&CSS.supports("-webkit-backdrop-filter","none")),is}function hn(t){return/^(html|body|#document)$/.test(Oo(t))}function Le(t){return Xt(t).getComputedStyle(t)}function Zn(t){return Se(t)?{scrollLeft:t.scrollLeft,scrollTop:t.scrollTop}:{scrollLeft:t.scrollX,scrollTop:t.scrollY}}function uo(t){if(Oo(t)==="html")return t;let e=t.assignedSlot||t.parentNode||El(t)&&t.host||Be(t);return El(e)?e.host:e}function Tl(t){let e=uo(t);return hn(e)?(t.ownerDocument||t).body:Xe(e)&&qn(e)?e:Tl(e)}function Ke(t,e,o){var n;e===void 0&&(e=[]),o===void 0&&(o=!0);let r=Tl(t),i=r===((n=t.ownerDocument)==null?void 0:n.body),s=Xt(r);if(i){let a=Br(s);return e.concat(s,s.visualViewport||[],qn(r)?r:[],a&&o?Ke(a):[])}else return e.concat(r,Ke(r,[],o))}function Br(t){return t.parent&&Object.getPrototypeOf(t.parent)?t.frameElement:null}function Ol(t){let e=Le(t),o=parseFloat(e.width)||0,n=parseFloat(e.height)||0,r=Xe(t),i=r?t.offsetWidth:o,s=r?t.offsetHeight:n,a=Un(o)!==i||Un(n)!==s;return a&&(o=i,n=s),{width:o,height:n,$:a}}function as(t){return Se(t)?t:t.contextElement}function mn(t){let e=as(t);if(!Xe(e))return Fe(1);let o=e.getBoundingClientRect(),{width:n,height:r,$:i}=Ol(e),s=(i?Un(o.width):o.width)/n,a=(i?Un(o.height):o.height)/r;return(!s||!Number.isFinite(s))&&(s=1),(!a||!Number.isFinite(a))&&(a=1),{x:s,y:a}}var Ju=Fe(0);function zl(t){let e=Xt(t);return!Ir()||!e.visualViewport?Ju:{x:e.visualViewport.offsetLeft,y:e.visualViewport.offsetTop}}function Qu(t,e,o){return e===void 0&&(e=!1),!!o&&e&&o===Xt(t)}function zo(t,e,o,n){e===void 0&&(e=!1),o===void 0&&(o=!1);let r=t.getBoundingClientRect(),i=as(t),s=Fe(1);e&&(n?Se(n)&&(s=mn(n)):s=mn(t));let a=Qu(i,o,n)?zl(i):Fe(0),l=(r.left+a.x)/s.x,c=(r.top+a.y)/s.y,d=r.width/s.x,u=r.height/s.y;if(i&&n){let p=Xt(i),f=Se(n)?Xt(n):n,g=p,b=Br(g);for(;b&&f!==g;){let _=mn(b),T=b.getBoundingClientRect(),N=Le(b),M=T.left+(b.clientLeft+parseFloat(N.paddingLeft))*_.x,O=T.top+(b.clientTop+parseFloat(N.paddingTop))*_.y;l*=_.x,c*=_.y,d*=_.x,u*=_.y,l+=M,c+=O,g=Xt(b),b=Br(g)}}return Ro({width:d,height:u,x:l,y:c})}function Dr(t,e){let o=Zn(t).scrollLeft;return e?e.left+o:zo(Be(t)).left+o}function Pl(t,e){let o=t.getBoundingClientRect(),n=o.left+e.scrollLeft-Dr(t,o),r=o.top+e.scrollTop;return{x:n,y:r}}function th(t){let{elements:e,rect:o,offsetParent:n,strategy:r}=t,i=r==="fixed",s=Be(n),a=e?Gn(e.floating):!1;if(n===s||a&&i)return o;let l={scrollLeft:0,scrollTop:0},c=Fe(1),d=Fe(0),u=Xe(n);if((u||!i)&&((Oo(n)!=="body"||qn(s))&&(l=Zn(n)),u)){let f=zo(n);c=mn(n),d.x=f.x+n.clientLeft,d.y=f.y+n.clientTop}let p=s&&!u&&!i?Pl(s,l):Fe(0);return{width:o.width*c.x,height:o.height*c.y,x:o.x*c.x-l.scrollLeft*c.x+d.x+p.x,y:o.y*c.y-l.scrollTop*c.y+d.y+p.y}}function eh(t){return t.getClientRects?Array.from(t.getClientRects()):[]}function oh(t){let e=Zn(t),o=t.ownerDocument.body,n=Ce(t.scrollWidth,t.clientWidth,o.scrollWidth,o.clientWidth),r=Ce(t.scrollHeight,t.clientHeight,o.scrollHeight,o.clientHeight),i=-e.scrollLeft+Dr(t),s=-e.scrollTop;return Le(o).direction==="rtl"&&(i+=Ce(t.clientWidth,o.clientWidth)-n),{width:n,height:r,x:i,y:s}}var nh=25;function rh(t,e,o){o===void 0&&(o="viewport");let n=o==="layoutViewport",r=Xt(t),i=Be(t),s=r.visualViewport,a=i.clientWidth,l=i.clientHeight,c=0,d=0;if(s){let p=!Ir()||e==="fixed";n?p||(c=-s.offsetLeft,d=-s.offsetTop):(a=s.width,l=s.height,p&&(c=s.offsetLeft,d=s.offsetTop))}if(Dr(i)<=0){let p=i.ownerDocument,f=p.body,g=getComputedStyle(f),b=p.compatMode==="CSS1Compat"&&parseFloat(g.marginLeft)+parseFloat(g.marginRight)||0,_=Math.abs(i.clientWidth-f.clientWidth-b),T=getComputedStyle(i).scrollbarGutter==="stable both-edges"?_/2:_;T<=nh&&(a-=T)}return{width:a,height:l,x:c,y:d}}function ih(t,e){let o=zo(t,!0,e==="fixed"),n=o.top+t.clientTop,r=o.left+t.clientLeft,i=mn(t),s=t.clientWidth*i.x,a=t.clientHeight*i.y,l=r*i.x,c=n*i.y;return{width:s,height:a,x:l,y:c}}function Rl(t,e,o){let n;if(e==="viewport"||e==="layoutViewport")n=rh(t,o,e);else if(e==="document")n=oh(Be(t));else if(Se(e))n=ih(e,o);else{let r=zl(t);n={x:e.x-r.x,y:e.y-r.y,width:e.width,height:e.height}}return Ro(n)}function sh(t,e){let o=e.get(t);if(o)return o;let n=Ke(t,[],!1).filter(a=>Se(a)&&Oo(a)!=="body"),r=null,i=Le(t).position==="fixed",s=i?uo(t):t;for(;Se(s)&&!hn(s);){let a=Le(s),l=un(s),c=r?r.position:i?"fixed":"";!l&&(c==="fixed"||c==="absolute"&&a.position==="static")?n=n.filter(u=>u!==s):r=a,s=uo(s)}return e.set(t,n),n}function ah(t){let{element:e,boundary:o,rootBoundary:n,strategy:r}=t,s=[...o==="clippingAncestors"?Gn(e)?[]:sh(e,this._c):[].concat(o),n],a=Rl(e,s[0],r),l=a.top,c=a.right,d=a.bottom,u=a.left;for(let p=1;p<s.length;p++){let f=Rl(e,s[p],r);l=Ce(f.top,l),c=Pe(f.right,c),d=Pe(f.bottom,d),u=Ce(f.left,u)}return{width:c-u,height:d-l,x:u,y:l}}function lh(t){let{width:e,height:o}=Ol(t);return{width:e,height:o}}function ch(t,e,o){let n=Xe(e),r=Be(e),i=o==="fixed",s=zo(t,!0,i,e),a={scrollLeft:0,scrollTop:0},l=Fe(0);if((n||!i)&&((Oo(e)!=="body"||qn(r))&&(a=Zn(e)),n)){let p=zo(e,!0,i,e);l.x=p.x+e.clientLeft,l.y=p.y+e.clientTop}!n&&r&&(l.x=Dr(r));let c=r&&!n&&!i?Pl(r,a):Fe(0),d=s.left+a.scrollLeft-l.x-c.x,u=s.top+a.scrollTop-l.y-c.y;return{x:d,y:u,width:s.width,height:s.height}}function ss(t){return Le(t).position==="static"}function _l(t,e){if(!Xe(t)||Le(t).position==="fixed")return null;if(e)return e(t);let o=t.offsetParent;return Be(t)===o&&(o=o.ownerDocument.body),o}function Fl(t,e){let o=Xt(t);if(Gn(t))return o;if(!Xe(t)){let r=uo(t);for(;r&&!hn(r);){if(Se(r)&&!ss(r))return r;r=uo(r)}return o}let n=_l(t,e);for(;n&&Al(n)&&ss(n);)n=_l(n,e);return n&&hn(n)&&ss(n)&&!un(n)?o:n||Ml(t)||o}var dh=async function(t){let e=this.getOffsetParent||Fl,o=this.getDimensions,n=await o(t.floating);return{reference:ch(t.reference,await e(t.floating),t.strategy),floating:{x:0,y:0,width:n.width,height:n.height}}};function ph(t){return Le(t).direction==="rtl"}var Kn={convertOffsetParentRelativeRectToViewportRelativeRect:th,getDocumentElement:Be,getClippingRect:ah,getOffsetParent:Fl,getElementRects:dh,getClientRects:eh,getDimensions:lh,getScale:mn,isElement:Se,isRTL:ph};function Il(t,e){return t.x===e.x&&t.y===e.y&&t.width===e.width&&t.height===e.height}function uh(t,e,o){let n=null,r,i=Be(t);function s(){var d;clearTimeout(r),(d=n)==null||d.disconnect(),n=null}function a(d,u){d===void 0&&(d=!1),u===void 0&&(u=1),s();let p=t.getBoundingClientRect(),{left:f,top:g,width:b,height:_}=p;if(d||e(),!b||!_)return;let T=Wn(g),N=Wn(i.clientWidth-(f+b)),M=Wn(i.clientHeight-(g+_)),O=Wn(f),dt={rootMargin:-T+"px "+-N+"px "+-M+"px "+-O+"px",threshold:Ce(0,Pe(1,u))||1},kt=!0;function W(Y){let G=Y[0].intersectionRatio;if(!Il(p,t.getBoundingClientRect()))return a();if(G!==u){if(!kt)return a();G?a(!1,G):r=setTimeout(()=>{a(!1,1e-7)},1e3)}kt=!1}try{n=new IntersectionObserver(W,{...dt,root:i.ownerDocument})}catch{n=new IntersectionObserver(W,dt)}n.observe(t)}let l=Xt(t),c=()=>a(o);return l.addEventListener("resize",c),a(!0),()=>{l.removeEventListener("resize",c),s()}}function Bl(t,e,o,n){n===void 0&&(n={});let{ancestorScroll:r=!0,ancestorResize:i=!0,elementResize:s=typeof ResizeObserver=="function",layoutShift:a=typeof IntersectionObserver=="function",animationFrame:l=!1}=n,c=as(t),d=r||i?[...c?Ke(c):[],...e?Ke(e):[]]:[];d.forEach(T=>{r&&T.addEventListener("scroll",o),i&&T.addEventListener("resize",o)});let u=c&&a?uh(c,o,i):null,p=-1,f=null;s&&(f=new ResizeObserver(T=>{let[N]=T;N&&N.target===c&&f&&e&&(f.unobserve(e),cancelAnimationFrame(p),p=requestAnimationFrame(()=>{var M;(M=f)==null||M.observe(e)})),o()}),c&&!l&&f.observe(c),e&&f.observe(e));let g,b=l?zo(t):null;l&&_();function _(){let T=zo(t);b&&!Il(b,T)&&o(),b=T,g=requestAnimationFrame(_)}return o(),()=>{var T;d.forEach(N=>{r&&N.removeEventListener("scroll",o),i&&N.removeEventListener("resize",o)}),u?.(),(T=f)==null||T.disconnect(),f=null,l&&cancelAnimationFrame(g)}}var Dl=Cl;var Nl=Sl,Hl=kl,ls=Ll;var Vl=xl;var jl=(t,e,o)=>{let n=new Map,r=o??{},i={...Kn,...r.platform,_c:n};return yl(t,e,{...r,platform:i})};function Ul(t){return hh(t)}function cs(t){return t.assignedSlot?t.assignedSlot:t.parentNode instanceof ShadowRoot?t.parentNode.host:t.parentNode}function hh(t){for(let e=t;e;e=cs(e))if(e instanceof Element&&getComputedStyle(e).display==="none")return null;for(let e=cs(t);e;e=cs(e)){if(!(e instanceof Element))continue;let o=getComputedStyle(e);if(o.display!=="contents"&&(o.position!=="static"||un(o)||e.tagName==="BODY"))return e}return null}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Wl(t){return t!==null&&typeof t=="object"&&"getBoundingClientRect"in t&&("contextElement"in t?t instanceof Element:!0)}var mh=!!globalThis?.HTMLElement?.prototype.hasOwnProperty("popover"),ft=class extends yt{constructor(){super(...arguments),this.localize=new Ot(this),this.SUPPORTS_POPOVER=!1,this.active=!1,this.placement="top",this.boundary="viewport",this.distance=0,this.skidding=0,this.arrow=!1,this.arrowPlacement="anchor",this.arrowPadding=10,this.flip=!1,this.flipFallbackPlacements="",this.flipFallbackStrategy="best-fit",this.flipPadding=0,this.shift=!1,this.shiftPadding=0,this.autoSizePadding=0,this.hoverBridge=!1,this.updateHoverBridge=()=>{if(this.hoverBridge&&this.anchorEl&&this.popup){let t=this.anchorEl.getBoundingClientRect(),e=this.popup.getBoundingClientRect(),o=this.placement.includes("top")||this.placement.includes("bottom"),n=0,r=0,i=0,s=0,a=0,l=0,c=0,d=0;o?t.top<e.top?(n=t.left,r=t.bottom,i=t.right,s=t.bottom,a=e.left,l=e.top,c=e.right,d=e.top):(n=e.left,r=e.bottom,i=e.right,s=e.bottom,a=t.left,l=t.top,c=t.right,d=t.top):t.left<e.left?(n=t.right,r=t.top,i=e.left,s=e.top,a=t.right,l=t.bottom,c=e.left,d=e.bottom):(n=e.right,r=e.top,i=t.left,s=t.top,a=e.right,l=e.bottom,c=t.left,d=t.bottom),this.style.setProperty("--hover-bridge-top-left-x",`${n}px`),this.style.setProperty("--hover-bridge-top-left-y",`${r}px`),this.style.setProperty("--hover-bridge-top-right-x",`${i}px`),this.style.setProperty("--hover-bridge-top-right-y",`${s}px`),this.style.setProperty("--hover-bridge-bottom-left-x",`${a}px`),this.style.setProperty("--hover-bridge-bottom-left-y",`${l}px`),this.style.setProperty("--hover-bridge-bottom-right-x",`${c}px`),this.style.setProperty("--hover-bridge-bottom-right-y",`${d}px`)}}}async connectedCallback(){super.connectedCallback(),await this.updateComplete,this.SUPPORTS_POPOVER=mh,this.start()}disconnectedCallback(){super.disconnectedCallback(),this.stop()}async updated(t){super.updated(t),t.has("active")&&(this.active?this.start():this.stop()),t.has("anchor")&&this.handleAnchorChange(),this.active&&(await this.updateComplete,this.reposition())}async handleAnchorChange(){if(await this.stop(),this.anchor&&typeof this.anchor=="string"){let t=this.getRootNode();this.anchorEl=t.getElementById(this.anchor)}else this.anchor instanceof Element||Wl(this.anchor)?this.anchorEl=this.anchor:this.anchorEl=this.querySelector('[slot="anchor"]');this.anchorEl instanceof HTMLSlotElement&&(this.anchorEl=this.anchorEl.assignedElements({flatten:!0})[0]),this.anchorEl&&this.start()}start(){if(!this.anchorEl||!this.active||!this.isConnected)return;this.cleanup?.(),this.cleanup=void 0,this.popup?.showPopover?.();let t=Bl(this.anchorEl,this.popup,()=>{this.reposition()});if(!this.active||!this.isConnected){t();return}this.cleanup=t}async stop(){return new Promise(t=>{this.popup?.hidePopover?.(),this.cleanup?(this.cleanup(),this.cleanup=void 0,this.removeAttribute("data-current-placement"),this.style.removeProperty("--auto-size-available-width"),this.style.removeProperty("--auto-size-available-height"),requestAnimationFrame(()=>t())):t()})}reposition(){if(!this.active||!this.anchorEl||!this.popup)return;let t=[Dl({mainAxis:this.distance,crossAxis:this.skidding})];this.sync?t.push(ls({apply:({rects:n})=>{let r=this.sync==="width"||this.sync==="both",i=this.sync==="height"||this.sync==="both";this.popup.style.width=r?`${n.reference.width}px`:"",this.popup.style.height=i?`${n.reference.height}px`:""}})):(this.popup.style.width="",this.popup.style.height="");let e;this.SUPPORTS_POPOVER&&!Wl(this.anchor)&&this.boundary==="scroll"&&(e=Ke(this.anchorEl).filter(n=>n instanceof Element)),this.flip&&t.push(Hl({boundary:this.flipBoundary||e,fallbackPlacements:this.flipFallbackPlacements,fallbackStrategy:this.flipFallbackStrategy==="best-fit"?"bestFit":"initialPlacement",padding:this.flipPadding})),this.shift&&t.push(Nl({boundary:this.shiftBoundary||e,padding:this.shiftPadding})),this.autoSize?t.push(ls({boundary:this.autoSizeBoundary||e,padding:this.autoSizePadding,apply:({availableWidth:n,availableHeight:r})=>{this.autoSize==="vertical"||this.autoSize==="both"?this.style.setProperty("--auto-size-available-height",`${r}px`):this.style.removeProperty("--auto-size-available-height"),this.autoSize==="horizontal"||this.autoSize==="both"?this.style.setProperty("--auto-size-available-width",`${n}px`):this.style.removeProperty("--auto-size-available-width")}})):(this.style.removeProperty("--auto-size-available-width"),this.style.removeProperty("--auto-size-available-height")),this.arrow&&t.push(Vl({element:this.arrowEl,padding:this.arrowPadding}));let o=this.SUPPORTS_POPOVER?n=>Kn.getOffsetParent(n,Ul):Kn.getOffsetParent;jl(this.anchorEl,this.popup,{placement:this.placement,middleware:t,strategy:this.SUPPORTS_POPOVER?"absolute":"fixed",platform:{...Kn,getOffsetParent:o}}).then(({x:n,y:r,middlewareData:i,placement:s})=>{let a=this.localize.dir()==="rtl",l={top:"bottom",right:"left",bottom:"top",left:"right"}[s.split("-")[0]];if(this.setAttribute("data-current-placement",s),Object.assign(this.popup.style,{left:`${n}px`,top:`${r}px`}),this.arrow){let c=i.arrow.x,d=i.arrow.y,u="",p="",f="",g="";if(this.arrowPlacement==="start"){let b=typeof c=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"";u=typeof d=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"",p=a?b:"",g=a?"":b}else if(this.arrowPlacement==="end"){let b=typeof c=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"";p=a?"":b,g=a?b:"",f=typeof d=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:""}else this.arrowPlacement==="center"?(g=typeof c=="number"?"calc(50% - var(--arrow-size-diagonal))":"",u=typeof d=="number"?"calc(50% - var(--arrow-size-diagonal))":""):(g=typeof c=="number"?`${c}px`:"",u=typeof d=="number"?`${d}px`:"");Object.assign(this.arrowEl.style,{top:u,right:p,bottom:f,left:g,[l]:"calc(var(--arrow-base-offset) - var(--arrow-size-diagonal))"})}}),requestAnimationFrame(()=>this.updateHoverBridge()),this.dispatchEvent(new pl)}render(){return K`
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
        ${this.arrow?K`<div part="arrow" class="arrow" role="presentation"></div>`:""}
      </div>
    `}};ft.css=ul;h([Q(".popup")],ft.prototype,"popup",2);h([Q(".arrow")],ft.prototype,"arrowEl",2);h([x({attribute:!1,type:Boolean})],ft.prototype,"SUPPORTS_POPOVER",2);h([x()],ft.prototype,"anchor",2);h([x({type:Boolean,reflect:!0})],ft.prototype,"active",2);h([x({reflect:!0})],ft.prototype,"placement",2);h([x()],ft.prototype,"boundary",2);h([x({type:Number})],ft.prototype,"distance",2);h([x({type:Number})],ft.prototype,"skidding",2);h([x({type:Boolean})],ft.prototype,"arrow",2);h([x({attribute:"arrow-placement"})],ft.prototype,"arrowPlacement",2);h([x({attribute:"arrow-padding",type:Number})],ft.prototype,"arrowPadding",2);h([x({type:Boolean})],ft.prototype,"flip",2);h([x({attribute:"flip-fallback-placements",converter:{fromAttribute:t=>t.split(" ").map(e=>e.trim()).filter(e=>e!==""),toAttribute:t=>t.join(" ")}})],ft.prototype,"flipFallbackPlacements",2);h([x({attribute:"flip-fallback-strategy"})],ft.prototype,"flipFallbackStrategy",2);h([x({type:Object})],ft.prototype,"flipBoundary",2);h([x({attribute:"flip-padding",type:Number})],ft.prototype,"flipPadding",2);h([x({type:Boolean})],ft.prototype,"shift",2);h([x({type:Object})],ft.prototype,"shiftBoundary",2);h([x({attribute:"shift-padding",type:Number})],ft.prototype,"shiftPadding",2);h([x({attribute:"auto-size"})],ft.prototype,"autoSize",2);h([x()],ft.prototype,"sync",2);h([x({type:Object})],ft.prototype,"autoSizeBoundary",2);h([x({attribute:"auto-size-padding",type:Number})],ft.prototype,"autoSizePadding",2);h([x({attribute:"hover-bridge",type:Boolean})],ft.prototype,"hoverBridge",2);ft=h([mt("wa-popup")],ft);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ql=tt`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var De=class extends yt{constructor(){super(...arguments),this.disableRole=!1,this.hasOutlined=!1,this.label="",this.orientation="horizontal"}handleLabelChange(){this.internals&&(this.internals.role=this.disableRole?"presentation":"group",this.internals.ariaLabel=this.disableRole?null:this.label||null)}handleFocus(t){Nr(t.target)?.classList.add("button-focus")}handleBlur(t){Nr(t.target)?.classList.remove("button-focus")}handleMouseOver(t){Nr(t.target)?.classList.add("button-hover")}handleMouseOut(t){Nr(t.target)?.classList.remove("button-hover")}render(){return K`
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
    `}};De.css=[ql];h([Q("slot")],De.prototype,"defaultSlot",2);h([$t()],De.prototype,"disableRole",2);h([$t()],De.prototype,"hasOutlined",2);h([x()],De.prototype,"label",2);h([x({reflect:!0})],De.prototype,"orientation",2);h([et(["label","disableRole"])],De.prototype,"handleLabelChange",1);De=h([mt("wa-button-group")],De);function Nr(t){let e="wa-button, wa-radio-button";return t.closest(e)??t.querySelector(e)}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Gl=tt`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var qt=class extends yt{constructor(){super(...arguments),this.localize=new Ot(this),this.animationGeneration=0,this.isAnimating=!1,this.open=!1,this.disabled=!1,this.appearance="outlined",this.iconPlacement="end"}disconnectedCallback(){super.disconnectedCallback(),this.detailsObserver?.disconnect()}firstUpdated(t){super.firstUpdated(t),this.body.style.height=this.open?"auto":"0",this.open&&(this.details.open=!0),this.detailsObserver=new MutationObserver(e=>{for(let o of e)o.type==="attributes"&&o.attributeName==="open"&&(this.details.open?this.show():this.hide())}),this.detailsObserver.observe(this.details,{attributes:!0})}updated(t){t.has("isAnimating")&&this.customStates.set("animating",this.isAnimating)}handleSummaryClick(t){t.composedPath().some(n=>{if(!(n instanceof HTMLElement))return!1;let r=n.tagName?.toLowerCase();return["a","button","input","textarea","select"].includes(r)?!0:n instanceof It?!("disabled"in n)||!n.disabled:!1})||(t.preventDefault(),this.disabled||(this.open?this.hide():this.show(),this.header.focus()))}handleSummaryKeyDown(t){(t.key==="Enter"||t.key===" ")&&(t.preventDefault(),this.open?this.hide():this.show()),(t.key==="ArrowUp"||t.key==="ArrowLeft")&&(t.preventDefault(),this.hide()),(t.key==="ArrowDown"||t.key==="ArrowRight")&&(t.preventDefault(),this.show())}closeOthersWithSameName(){if(!this.name)return;this.getRootNode().querySelectorAll(`wa-details[name="${this.name}"]`).forEach(o=>{o!==this&&o.open&&(o.open=!1)})}async handleOpenChange(){this.animationGeneration++;let t=this.animationGeneration;if(this.open){this.details.open=!0;let e=new sn;if(this.dispatchEvent(e),e.defaultPrevented){this.open=!1,this.details.open=!1;return}this.closeOthersWithSameName(),this.isAnimating=!0;let o=es(getComputedStyle(this.body).getPropertyValue("--show-duration")),n=getComputedStyle(this.body).getPropertyValue("--wa-transition-easing")||"ease";if(await ts(this.body,[{height:"0",opacity:"0"},{height:`${this.body.scrollHeight}px`,opacity:"1"}],{duration:o,easing:n}),this.animationGeneration!==t)return;this.body.style.height="auto",this.isAnimating=!1,this.dispatchEvent(new cn)}else{let e=new an;if(this.dispatchEvent(e),e.defaultPrevented){this.details.open=!0,this.open=!0;return}this.isAnimating=!0;let o=es(getComputedStyle(this.body).getPropertyValue("--hide-duration")),n=getComputedStyle(this.body).getPropertyValue("--wa-transition-easing")||"ease";if(await ts(this.body,[{height:`${this.body.scrollHeight}px`,opacity:"1"},{height:"0",opacity:"0"}],{duration:o,easing:n}),this.animationGeneration!==t)return;this.body.style.height="0",this.isAnimating=!1,this.details.open=!1,this.dispatchEvent(new ln)}}async show(){if(!(this.open||this.disabled))return this.open=!0,Ge(this,"wa-after-show")}async hide(){if(!(!this.open||this.disabled))return this.open=!1,Ge(this,"wa-after-hide")}render(){let t=this.hasUpdated?this.localize.dir()==="rtl":this.dir==="rtl";return K`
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
    `}};qt.css=Gl;h([Q("details")],qt.prototype,"details",2);h([Q("summary")],qt.prototype,"header",2);h([Q(".body")],qt.prototype,"body",2);h([Q(".expand-icon-slot")],qt.prototype,"expandIconSlot",2);h([$t()],qt.prototype,"isAnimating",2);h([x({type:Boolean,reflect:!0})],qt.prototype,"open",2);h([x()],qt.prototype,"summary",2);h([x({reflect:!0})],qt.prototype,"name",2);h([x({type:Boolean,reflect:!0})],qt.prototype,"disabled",2);h([x({reflect:!0})],qt.prototype,"appearance",2);h([x({attribute:"icon-placement",reflect:!0})],qt.prototype,"iconPlacement",2);h([et("open",{waitUntilFirstUpdate:!0})],qt.prototype,"handleOpenChange",1);qt=h([mt("wa-details")],qt);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Zl=tt`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function*ds(t=document.activeElement){t!=null&&(yield t,"shadowRoot"in t&&t.shadowRoot&&t.shadowRoot.mode!=="closed"&&(yield*ds(t.shadowRoot.activeElement)))}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Kl(t,e){let o=t.metaKey||t.ctrlKey||t.shiftKey||t.altKey;t.key==="Enter"&&!o&&setTimeout(()=>{!t.defaultPrevented&&!t.isComposing&&wh(e)})}var fh=new Map([["input",!0],["wa-input",!0],["wa-tag-input",!0],["wa-number-input",!0],["wa-otp-input",!0],["wa-slider",!0]]),gh=new Map([["button",!1],["checkbox",!1],["color",!1],["date",!1],["datetime-local",!1],["email",!0],["file",!1],["hidden",!1],["image",!1],["month",!1],["number",!0],["password",!0],["radio",!1],["range",!1],["reset",!0],["search",!0],["submit",!1],["tel",!0],["text",!0],["time",!1],["url",!0],["week",!1]]),bh=t=>{let e=t?.localName;if(!e||!!!fh.get(e))return!1;if(e!=="input"&&e!=="wa-input")return!0;let n=t.type;return!!gh.get(n)};function wh(t){let e=null;if("form"in t&&(e=t.form),!e&&"getForm"in t&&(e=t.getForm()),!e)return;let o=Array.from(e.elements),n=o.find(r=>r.type==="submit");if(n){if(n.matches(":disabled"))return;["input","button"].includes(n.localName)?e.requestSubmit(n):n.click();return}o.filter(bh).length===1&&e.requestSubmit(null)}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function vh(t,e){try{t.setPointerCapture(e.pointerId)}catch{}}var ps=typeof window<"u"&&"ontouchstart"in window,Xn=class{constructor(t,e){this.isActive=!1,this.isDragging=!1,this.handleDragStart=o=>{let n="touches"in o?o.touches[0].clientX:o.clientX,r="touches"in o?o.touches[0].clientY:o.clientY;this.isDragging||!ps&&o.buttons>1||(this.isDragging=!0,o instanceof PointerEvent&&vh(this.element,o),document.addEventListener("pointerup",this.handleDragStop),document.addEventListener("pointermove",this.handleDragMove),document.addEventListener("pointercancel",this.handleDragStop),document.addEventListener("touchend",this.handleDragStop),document.addEventListener("touchmove",this.handleDragMove),document.addEventListener("touchcancel",this.handleDragStop),this.options.start(n,r))},this.handleDragStop=o=>{let n="changedTouches"in o?o.changedTouches[0].clientX:o.clientX,r="changedTouches"in o?o.changedTouches[0].clientY:o.clientY;this.isDragging=!1,document.removeEventListener("pointerup",this.handleDragStop),document.removeEventListener("pointermove",this.handleDragMove),document.removeEventListener("pointercancel",this.handleDragStop),document.removeEventListener("touchend",this.handleDragStop),document.removeEventListener("touchmove",this.handleDragMove),document.removeEventListener("touchcancel",this.handleDragStop),this.options.stop(n,r)},this.handleDragMove=o=>{let n="touches"in o?o.touches[0].clientX:o.clientX,r="touches"in o?o.touches[0].clientY:o.clientY;window.getSelection()?.removeAllRanges(),this.options.move(n,r)},this.element=t,this.options={start:()=>{},stop:()=>{},move:()=>{},...e},this.start()}start(){this.isActive||(this.element.addEventListener("pointerdown",this.handleDragStart),ps&&this.element.addEventListener("touchstart",this.handleDragStart),this.isActive=!0)}stop(){document.removeEventListener("pointerup",this.handleDragStop),document.removeEventListener("pointermove",this.handleDragMove),document.removeEventListener("pointercancel",this.handleDragStop),document.removeEventListener("touchend",this.handleDragStop),document.removeEventListener("touchmove",this.handleDragMove),document.removeEventListener("touchcancel",this.handleDragStop),this.element.removeEventListener("pointerdown",this.handleDragStart),ps&&this.element.removeEventListener("touchstart",this.handleDragStart),this.isActive=!1,this.isDragging=!1}toggle(t){(t!==void 0?t:!this.isActive)?this.start():this.stop()}};var Xl="useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict";var Yl=(t=21)=>{let e="",o=crypto.getRandomValues(new Uint8Array(t|=0));for(;t--;)e+=Xl[o[t]&63];return e};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function pe(t,e,o){let n=r=>Object.is(r,-0)?0:r;return t<e?n(e):t>o?n(o):n(t)}function Jl(t=""){return`${t}${Yl()}`}/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Ql="important",yh=" !"+Ql,Po=so(class extends _e{constructor(t){if(super(t),t.type!==ce.ATTRIBUTE||t.name!=="style"||t.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(t){return Object.keys(t).reduce((e,o)=>{let n=t[o];return n==null?e:e+`${o=o.includes("-")?o:o.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${n};`},"")}update(t,[e]){let{style:o}=t.element;if(this.ft===void 0)return this.ft=new Set(Object.keys(e)),this.render(e);for(let n of this.ft)e[n]==null&&(this.ft.delete(n),n.includes("-")?o.removeProperty(n):o[n]=null);for(let n in e){let r=e[n];if(r!=null){this.ft.add(n);let i=typeof r=="string"&&r.endsWith(yh);n.includes("-")||i?o.setProperty(n,i?r.slice(0,-11):r,i?Ql:""):o[n]=r}}return Ht}});/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function us(t,e,o){let n=(t-e)/o;return Math.abs(n-Math.round(n))>1e-9}var xh=()=>({observedAttributes:["min","max","step"],checkValidity(t){let e={message:"",isValid:!0,invalidKeys:[]},o=(n,r,i,s)=>{if(typeof document>"u")return"";let a=document.createElement("input");return a.type="range",a.min=String(r),a.max=String(i),a.step=String(s),a.value=String(n),a.checkValidity(),a.validationMessage};if(t.isRange){let n=t.minValue,r=t.maxValue;if(n<t.min)return e.isValid=!1,e.invalidKeys.push("rangeUnderflow"),e.message=o(n,t.min,t.max,t.step)||`Value must be greater than or equal to ${t.min}.`,e;if(r>t.max)return e.isValid=!1,e.invalidKeys.push("rangeOverflow"),e.message=o(r,t.min,t.max,t.step)||`Value must be less than or equal to ${t.max}.`,e;if(t.step&&t.step!==1){let i=us(n,t.min,t.step),s=us(r,t.min,t.step);if(i||s){e.isValid=!1,e.invalidKeys.push("stepMismatch");let a=i?n:r;return e.message=o(a,t.min,t.max,t.step)||`Value must be a multiple of ${t.step}.`,e}}}else{let n=t.value;if(n<t.min)return e.isValid=!1,e.invalidKeys.push("rangeUnderflow"),e.message=o(n,t.min,t.max,t.step)||`Value must be greater than or equal to ${t.min}.`,e;if(n>t.max)return e.isValid=!1,e.invalidKeys.push("rangeOverflow"),e.message=o(n,t.min,t.max,t.step)||`Value must be less than or equal to ${t.max}.`,e;if(t.step&&t.step!==1&&us(n,t.min,t.step))return e.isValid=!1,e.invalidKeys.push("stepMismatch"),e.message=o(n,t.min,t.max,t.step)||`Value must be a multiple of ${t.step}.`,e}return e}}),nt=class extends It{constructor(){super(...arguments),this.draggableThumbMin=null,this.draggableThumbMax=null,this.hasSlotController=new lo(this,"hint","label"),this.localize=new Ot(this),this.activeThumb=null,this.lastTrackPosition=null,this.label="",this.hint="",this.minValue=0,this.maxValue=50,this.defaultValue=this.getAttribute("value")==null?this.minValue:Number(this.getAttribute("value")),this._value=null,this.range=!1,this.disabled=!1,this.readonly=!1,this.orientation="horizontal",this.size="m",this.min=0,this.max=100,this.step=1,this.tooltipDistance=8,this.tooltipPlacement="top",this.withMarkers=!1,this.withTooltip=!1,this.withLabel=!1,this.withHint=!1}static get validators(){return[...super.validators,xh()]}get focusableAnchor(){return this.isRange?this.thumbMin||this.slider:this.slider}get validationTarget(){return this.focusableAnchor}get value(){if(this.valueHasChanged){let e=this._value??this.minValue??0;return pe(e,this.min,this.max)}let t=this._value??this.defaultValue;return pe(t,this.min,this.max)}set value(t){t=Number(t)??this.minValue,this._value!==t&&(this.valueHasChanged=!0,this._value=t)}get isRange(){return this.range}handleSizeChange(){Oe(this.localName,this.size)}firstUpdated(t){super.firstUpdated(t),this.isRange?(this.draggableThumbMin=new Xn(this.thumbMin,{start:()=>{this.activeThumb="min",this.trackBoundingClientRect=this.track.getBoundingClientRect(),this.valueWhenDraggingStarted=this.minValue,this.customStates.set("dragging",!0),this.showRangeTooltips()},move:(e,o)=>{this.setThumbValueFromCoordinates(e,o,"min")},stop:()=>{this.minValue!==this.valueWhenDraggingStarted&&(this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0),this.hideRangeTooltips(),this.customStates.set("dragging",!1),this.valueWhenDraggingStarted=void 0,this.activeThumb=null}}),this.draggableThumbMax=new Xn(this.thumbMax,{start:()=>{this.activeThumb="max",this.trackBoundingClientRect=this.track.getBoundingClientRect(),this.valueWhenDraggingStarted=this.maxValue,this.customStates.set("dragging",!0),this.showRangeTooltips()},move:(e,o)=>{this.setThumbValueFromCoordinates(e,o,"max")},stop:()=>{this.maxValue!==this.valueWhenDraggingStarted&&(this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0),this.hideRangeTooltips(),this.customStates.set("dragging",!1),this.valueWhenDraggingStarted=void 0,this.activeThumb=null}}),this.draggableTrack=new Xn(this.track,{start:(e,o)=>{if(this.trackBoundingClientRect=this.track.getBoundingClientRect(),this.activeThumb)this.valueWhenDraggingStarted=this.activeThumb==="min"?this.minValue:this.maxValue;else{let n=this.getValueFromCoordinates(e,o),r=Math.abs(n-this.minValue),i=Math.abs(n-this.maxValue);if(r===i)if(n>this.maxValue)this.activeThumb="max";else if(n<this.minValue)this.activeThumb="min";else{let s=this.localize.dir()==="rtl",a=this.orientation==="vertical",l=a?o:e,c=this.lastTrackPosition||l;this.lastTrackPosition=l;let d=l>c!==s&&!a||l<c&&a;this.activeThumb=d?"max":"min"}else this.activeThumb=r<=i?"min":"max";this.valueWhenDraggingStarted=this.activeThumb==="min"?this.minValue:this.maxValue}this.customStates.set("dragging",!0),this.setThumbValueFromCoordinates(e,o,this.activeThumb),this.showRangeTooltips()},move:(e,o)=>{this.activeThumb&&this.setThumbValueFromCoordinates(e,o,this.activeThumb)},stop:()=>{this.activeThumb&&(this.activeThumb==="min"?this.minValue:this.maxValue)!==this.valueWhenDraggingStarted&&(this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0),this.hideRangeTooltips(),this.customStates.set("dragging",!1),this.valueWhenDraggingStarted=void 0,this.activeThumb=null}})):this.draggableTrack=new Xn(this.slider,{start:(e,o)=>{this.trackBoundingClientRect=this.track.getBoundingClientRect(),this.valueWhenDraggingStarted=this.value,this.customStates.set("dragging",!0),this.setValueFromCoordinates(e,o),this.showTooltip()},move:(e,o)=>{this.setValueFromCoordinates(e,o)},stop:()=>{this.value!==this.valueWhenDraggingStarted&&(this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0),this.hideTooltip(),this.customStates.set("dragging",!1),this.valueWhenDraggingStarted=void 0}})}willUpdate(t){this.isRange&&(t.has("minValue")||t.has("maxValue")||t.has("min")||t.has("max"))&&(this.minValue=pe(this.minValue,this.min,this.maxValue),this.maxValue=pe(this.maxValue,this.minValue,this.max)),super.willUpdate(t)}updated(t){if(this.isRange&&(t.has("minValue")||t.has("maxValue"))&&this.updateFormValue(),t.has("disabled")||t.has("readonly")){let e=!(this.disabled||this.readonly);this.isRange&&(this.draggableThumbMin&&this.draggableThumbMin.toggle(e),this.draggableThumbMax&&this.draggableThumbMax.toggle(e)),this.draggableTrack&&this.draggableTrack.toggle(e)}super.updated(t)}formDisabledCallback(t){this.disabled=t}formResetCallback(){this.isRange?(this.minValue=parseFloat(this.getAttribute("min-value")??String(this.min)),this.maxValue=parseFloat(this.getAttribute("max-value")??String(this.max))):(this._value=null,this.defaultValue=this.defaultValue??parseFloat(this.getAttribute("value")??String(this.min))),this.valueHasChanged=!1,this.hasInteracted=!1,super.formResetCallback()}clampAndRoundToStep(t){let e=Number(this.step),o=Number(this.min),n=Number(this.max);t=Math.round((t-o)/e)*e+o,t=pe(t,o,n);let r=i=>(String(i).split(".")[1]||"").replace(/0+$/g,"").length;return parseFloat(t.toFixed(Math.max(r(e),r(o))))}getPercentageFromValue(t){return(t-this.min)/(this.max-this.min)*100}getValueFromCoordinates(t,e){let o=this.localize.dir()==="rtl",n=this.orientation==="vertical",{top:r,right:i,bottom:s,left:a,height:l,width:c}=this.trackBoundingClientRect,d=n?e:t,u=n?{start:r,end:s,size:l}:{start:a,end:i,size:c},f=(n||o?u.end-d:d-u.start)/u.size;return this.clampAndRoundToStep(this.min+(this.max-this.min)*f)}handleBlur(){this.isRange?requestAnimationFrame(()=>{let t=this.shadowRoot?.activeElement;t===this.thumbMin||t===this.thumbMax||this.hideRangeTooltips()}):this.hideTooltip(),this.customStates.set("focused",!1),this.dispatchEvent(new FocusEvent("blur",{bubbles:!0,composed:!0}))}handleFocus(t){let e=t.target;this.isRange?(e===this.thumbMin?this.activeThumb="min":e===this.thumbMax&&(this.activeThumb="max"),this.showRangeTooltips()):this.showTooltip(),this.customStates.set("focused",!0),this.dispatchEvent(new FocusEvent("focus",{bubbles:!0,composed:!0}))}handleKeyDown(t){let e=this.localize.dir()==="rtl",o=t.target;if(this.disabled||this.readonly||this.isRange&&(o===this.thumbMin?this.activeThumb="min":o===this.thumbMax&&(this.activeThumb="max"),!this.activeThumb))return;let n=this.isRange?this.activeThumb==="min"?this.minValue:this.maxValue:this.value,r=n;switch(t.key){case"ArrowUp":case(e?"ArrowLeft":"ArrowRight"):t.preventDefault(),r=this.clampAndRoundToStep(n+this.step);break;case"ArrowDown":case(e?"ArrowRight":"ArrowLeft"):t.preventDefault(),r=this.clampAndRoundToStep(n-this.step);break;case"Home":t.preventDefault(),r=this.isRange&&this.activeThumb==="min"?this.min:this.isRange?this.minValue:this.min;break;case"End":t.preventDefault(),r=this.isRange&&this.activeThumb==="max"?this.max:this.isRange?this.maxValue:this.max;break;case"PageUp":t.preventDefault();let i=Math.max(n+(this.max-this.min)/10,n+this.step);r=this.clampAndRoundToStep(i);break;case"PageDown":t.preventDefault();let s=Math.min(n-(this.max-this.min)/10,n-this.step);r=this.clampAndRoundToStep(s);break;case"Enter":Kl(t,this);return}r!==n&&(this.isRange?(this.activeThumb==="min"?r>this.maxValue?(this.maxValue=r,this.minValue=r):this.minValue=Math.max(this.min,r):r<this.minValue?(this.minValue=r,this.maxValue=r):this.maxValue=Math.min(this.max,r),this.updateFormValue()):this.value=pe(r,this.min,this.max),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0)}handleLabelPointerDown(t){t.preventDefault(),this.disabled||(this.isRange?this.thumbMin?.focus():this.slider.focus())}setValueFromCoordinates(t,e){let o=this.value;this.value=this.getValueFromCoordinates(t,e),this.value!==o&&this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))})}setThumbValueFromCoordinates(t,e,o){let n=this.getValueFromCoordinates(t,e),r=o==="min"?this.minValue:this.maxValue;o==="min"?n>this.maxValue?(this.maxValue=n,this.minValue=n):this.minValue=Math.max(this.min,n):n<this.minValue?(this.minValue=n,this.maxValue=n):this.maxValue=Math.min(this.max,n),r!==(o==="min"?this.minValue:this.maxValue)&&(this.updateFormValue(),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))}))}showTooltip(){this.withTooltip&&this.tooltip&&(this.tooltip.open=!0)}hideTooltip(){this.withTooltip&&this.tooltip&&(this.tooltip.open=!1)}showRangeTooltips(){if(!this.withTooltip)return;let t=this.shadowRoot?.getElementById("tooltip-thumb-min"),e=this.shadowRoot?.getElementById("tooltip-thumb-max");this.activeThumb==="min"?(t&&(t.open=!0),e&&(e.open=!1)):this.activeThumb==="max"&&(e&&(e.open=!0),t&&(t.open=!1))}hideRangeTooltips(){if(!this.withTooltip)return;let t=this.shadowRoot?.getElementById("tooltip-thumb-min"),e=this.shadowRoot?.getElementById("tooltip-thumb-max");t&&(t.open=!1),e&&(e.open=!1)}updateFormValue(t){if(this.isRange){let e=new FormData;e.append(this.name||"",String(this.minValue)),e.append(this.name||"",String(this.maxValue)),this.setValue(e,e);return}super.updateFormValue(t)}focus(){this.isRange?this.thumbMin?.focus():this.slider.focus()}blur(){if(this.isRange){for(let t of ds())if(t===this.thumbMin){this.thumbMin.blur();break}else if(t===this.thumbMax){this.thumbMax.blur();break}}else this.slider.blur()}stepDown(){if(this.isRange){let t=this.clampAndRoundToStep(this.minValue-this.step);this.minValue=pe(t,this.min,this.maxValue),this.updateFormValue()}else{let t=this.clampAndRoundToStep(this.value-this.step);this.value=t}}stepUp(){if(this.isRange){let t=this.clampAndRoundToStep(this.maxValue+this.step);this.maxValue=pe(t,this.minValue,this.max),this.updateFormValue()}else{let t=this.clampAndRoundToStep(this.value+this.step);this.value=t}}render(){let t=this.hasSlotController.test("label","withLabel"),e=this.hasSlotController.test("hint","withHint"),o=this.label?!0:!!t,n=this.hint?!0:!!e,r=this.hasSlotController.test("reference"),i=xt({xs:this.size==="xs",s:this.size==="s"||this.size==="small",m:this.size==="m"||this.size==="medium",l:this.size==="l"||this.size==="large",xl:this.size==="xl",small:this.size==="small"||this.size==="s",medium:this.size==="medium"||this.size==="m",large:this.size==="large"||this.size==="l",horizontal:this.orientation==="horizontal",vertical:this.orientation==="vertical",disabled:this.disabled}),s=[];if(this.withMarkers)for(let p=this.min;p<=this.max;p+=this.step)s.push(this.getPercentageFromValue(p));let a=K`
      <label
        id="label"
        part="label"
        for=${this.isRange?"thumb-min":"text-box"}
        class=${xt({vh:!o,"has-label":o})}
        @pointerdown=${this.handleLabelPointerDown}
      >
        <slot name="label">${this.label}</slot>
      </label>
    `,l=K`
      <div
        id="hint"
        part="hint"
        class=${xt({"has-slotted":n})}
      >
        <slot name="hint">${this.hint}</slot>
      </div>
    `,c=this.withMarkers?K`
          <div id="markers" part="markers">
            ${s.map(p=>K`<span part="marker" class="marker" style=${Po({"--position":`${p}%`})}></span>`)}
          </div>
        `:"",d=r?K`
          <div id="references" part="references" aria-hidden="true">
            <slot name="reference"></slot>
          </div>
        `:"",u=(p,f)=>this.withTooltip?K`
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
                ${typeof this.valueFormatter=="function"?this.valueFormatter(f):this.localize.number(f)}
              </span>
            </wa-tooltip>
          `:"";if(this.isRange){let p=pe(this.getPercentageFromValue(this.minValue),0,100),f=pe(this.getPercentageFromValue(this.maxValue),0,100);return K`
        ${a}

        <div id="slider" part="slider" class=${i}>
          <div id="track" part="track">
            <div
              id="indicator"
              part="indicator"
              style=${Po({"--start":`${Math.min(p,f)}%`,"--end":`${Math.max(p,f)}%`})}
            ></div>

            ${c}

            <span
              id="thumb-min"
              part="thumb thumb-min"
              style=${Po({"--position":`${p}%`})}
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
              style=${Po({"--position":`${f}%`})}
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
      `}else{let p=pe(this.getPercentageFromValue(this.value),0,100),f=pe(this.getPercentageFromValue(typeof this.indicatorOffset=="number"?this.indicatorOffset:this.min),0,100);return K`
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
              style=${Po({"--start":`${f}%`,"--end":`${p}%`})}
            ></div>

            ${c}
            <span id="thumb" part="thumb" style=${Po({"--position":`${p}%`})}></span>
          </div>

          ${d} ${l}
        </div>

        ${u("thumb",this.value)}
      `}}};nt.formAssociated=!0;nt.observeSlots=!0;nt.css=[ze,rn,Zl];h([Q("#slider")],nt.prototype,"slider",2);h([Q("#thumb")],nt.prototype,"thumb",2);h([Q("#thumb-min")],nt.prototype,"thumbMin",2);h([Q("#thumb-max")],nt.prototype,"thumbMax",2);h([Q("#track")],nt.prototype,"track",2);h([Q("#tooltip")],nt.prototype,"tooltip",2);h([x()],nt.prototype,"label",2);h([x({attribute:"hint"})],nt.prototype,"hint",2);h([x({reflect:!0})],nt.prototype,"name",2);h([x({type:Number,attribute:"min-value"})],nt.prototype,"minValue",2);h([x({type:Number,attribute:"max-value"})],nt.prototype,"maxValue",2);h([x({attribute:"value",reflect:!0,type:Number})],nt.prototype,"defaultValue",2);h([$t()],nt.prototype,"value",1);h([x({type:Boolean,reflect:!0})],nt.prototype,"range",2);h([x({type:Boolean})],nt.prototype,"disabled",2);h([x({type:Boolean,reflect:!0})],nt.prototype,"readonly",2);h([x({reflect:!0})],nt.prototype,"orientation",2);h([x({reflect:!0})],nt.prototype,"size",2);h([et("size")],nt.prototype,"handleSizeChange",1);h([x({attribute:"indicator-offset",type:Number})],nt.prototype,"indicatorOffset",2);h([x({type:Number})],nt.prototype,"min",2);h([x({type:Number})],nt.prototype,"max",2);h([x({type:Number})],nt.prototype,"step",2);h([x({type:Boolean})],nt.prototype,"autofocus",2);h([x({attribute:"tooltip-distance",type:Number})],nt.prototype,"tooltipDistance",2);h([x({attribute:"tooltip-placement",reflect:!0})],nt.prototype,"tooltipPlacement",2);h([x({attribute:"with-markers",type:Boolean})],nt.prototype,"withMarkers",2);h([x({attribute:"with-tooltip",type:Boolean})],nt.prototype,"withTooltip",2);h([x({attribute:"with-label",type:Boolean})],nt.prototype,"withLabel",2);h([x({attribute:"with-hint",type:Boolean})],nt.prototype,"withHint",2);h([x({attribute:!1})],nt.prototype,"valueFormatter",2);nt=h([mt("wa-slider")],nt);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var tc=tt`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function ec(t,e){for(;e;){if(e===t)return!0;e instanceof Element&&e.assignedSlot?e=e.assignedSlot:e.parentNode?e=e.parentNode:e instanceof ShadowRoot?e=e.host:e=null}return!1}var At=class extends yt{constructor(){super(...arguments),this.dismissedByPress=!1,this.placement="top",this.disabled=!1,this.distance=8,this.open=!1,this.skidding=0,this.showDelay=150,this.hideDelay=0,this.trigger="hover focus",this.withoutArrow=!1,this.for=null,this.anchor=null,this.eventController=new AbortController,this.handleBlur=()=>{this.dismissedByPress=!1,this.hasTrigger("focus")&&this.hide()},this.handleClick=t=>{if(this.hasTrigger("click")){this.open?this.hide():this.show();return}this.hasTrigger("manual")||t.detail===0&&this.lightDismiss()},this.handleFocus=()=>{this.dismissedByPress||this.hasTrigger("focus")&&this.show()},this.handlePointerDown=t=>{t.pointerType==="touch"||this.hasTrigger("click")||this.hasTrigger("manual")||this.lightDismiss()},this.handleDocumentKeyDown=t=>{this.hasTrigger("manual")||t.key==="Escape"&&this.open&&_r(this)&&(t.preventDefault(),t.stopPropagation(),this.hide())},this.handleDocumentClick=t=>{this.hasTrigger("manual")||this.anchor&&t.composedPath().includes(this.anchor)||this.hide()},this.handleMouseOver=()=>{this.dismissedByPress||this.hasTrigger("hover")&&(clearTimeout(this.hoverTimeout),this.hoverTimeout=window.setTimeout(()=>this.show(),this.showDelay))},this.handleMouseOut=t=>{let e=t.relatedTarget,o=!!(e&&this.anchor&&ec(this.anchor,e)),n=!!(e&&ec(this,e));o||n||(this.dismissedByPress=!1,this.hasTrigger("hover")&&(clearTimeout(this.hoverTimeout),this.hoverTimeout=window.setTimeout(()=>{this.hide()},this.hideDelay)))}}connectedCallback(){super.connectedCallback(),typeof document<"u"&&(this.eventController.signal.aborted&&(this.eventController=new AbortController),this.addEventListener("mouseout",this.handleMouseOut),this.dismissedByPress=!1,this.open&&(this.open=!1,this.updateComplete.then(()=>{this.disabled||(this.open=!0)})),this.id||(this.id=Jl("wa-tooltip-")),this.for&&this.anchor?(this.anchor=null,this.handleForChange()):this.for&&this.handleForChange())}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("keydown",this.handleDocumentKeyDown),document.removeEventListener("click",this.handleDocumentClick),dn(this),this.eventController.abort(null),this.anchor&&this.removeFromAriaLabelledBy(this.anchor,this.id)}firstUpdated(t){this.body.hidden=!this.open,this.open&&(this.popup.active=!0,this.popup.reposition()),super.firstUpdated(t)}lightDismiss(){clearTimeout(this.hoverTimeout),this.dismissedByPress=!0,this.hide()}hasTrigger(t){return this.trigger.split(" ").includes(t)}addToAriaLabelledBy(t,e){let n=(t.getAttribute("aria-labelledby")||"").split(/\s+/).filter(Boolean);n.includes(e)||(n.push(e),t.setAttribute("aria-labelledby",n.join(" ")))}removeFromAriaLabelledBy(t,e){let r=(t.getAttribute("aria-labelledby")||"").split(/\s+/).filter(Boolean).filter(i=>i!==e);r.length>0?t.setAttribute("aria-labelledby",r.join(" ")):t.removeAttribute("aria-labelledby")}async handleOpenChange(){if(this.open){if(this.disabled){this.open=!1;return}let t=new sn;if(this.dispatchEvent(t),t.defaultPrevented){this.open=!1;return}this.hasTrigger("manual")||(document.addEventListener("keydown",this.handleDocumentKeyDown,{signal:this.eventController.signal}),document.addEventListener("click",this.handleDocumentClick,{signal:this.eventController.signal}),Rr(this)),this.body.hidden=!1,this.popup.active=!0,await pn(this.popup.popup,"show-with-scale"),this.popup.reposition(),this.dispatchEvent(new cn)}else{let t=new an;if(this.dispatchEvent(t),t.defaultPrevented){this.open=!0;return}document.removeEventListener("keydown",this.handleDocumentKeyDown),document.removeEventListener("click",this.handleDocumentClick),dn(this),await pn(this.popup.popup,"hide-with-scale"),this.popup.active=!1,this.body.hidden=!0,this.dispatchEvent(new ln)}}handleForChange(){let t=this.getRootNode?.();if(!t)return;let e=this.for?t.getElementById?.(this.for):null,o=this.anchor;if(e===o)return;this.dismissedByPress=!1;let{signal:n}=this.eventController;e&&(this.addToAriaLabelledBy(e,this.id),e.addEventListener("blur",this.handleBlur,{capture:!0,signal:n}),e.addEventListener("focus",this.handleFocus,{capture:!0,signal:n}),e.addEventListener("click",this.handleClick,{signal:n}),e.addEventListener("pointerdown",this.handlePointerDown,{signal:n}),e.addEventListener("mouseover",this.handleMouseOver,{signal:n}),e.addEventListener("mouseout",this.handleMouseOut,{signal:n})),o&&(this.removeFromAriaLabelledBy(o,this.id),o.removeEventListener("blur",this.handleBlur,{capture:!0}),o.removeEventListener("focus",this.handleFocus,{capture:!0}),o.removeEventListener("click",this.handleClick),o.removeEventListener("pointerdown",this.handlePointerDown),o.removeEventListener("mouseover",this.handleMouseOver),o.removeEventListener("mouseout",this.handleMouseOut)),this.anchor=e}async handleOptionsChange(){this.hasUpdated&&(await this.updateComplete,this.popup.reposition())}handleDisabledChange(){this.disabled&&this.open&&this.hide()}async show(){if(!(this.open||this.disabled))return this.open=!0,Ge(this,"wa-after-show")}async hide(){if(this.open)return this.open=!1,Ge(this,"wa-after-hide")}render(){return K`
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
    `}};At.css=tc;At.dependencies={"wa-popup":ft};h([Q("slot:not([name])")],At.prototype,"defaultSlot",2);h([Q(".body")],At.prototype,"body",2);h([Q("wa-popup")],At.prototype,"popup",2);h([x()],At.prototype,"placement",2);h([x({type:Boolean,reflect:!0})],At.prototype,"disabled",2);h([x({type:Number})],At.prototype,"distance",2);h([x({type:Boolean,reflect:!0})],At.prototype,"open",2);h([x({type:Number})],At.prototype,"skidding",2);h([x({attribute:"show-delay",type:Number})],At.prototype,"showDelay",2);h([x({attribute:"hide-delay",type:Number})],At.prototype,"hideDelay",2);h([x()],At.prototype,"trigger",2);h([x({attribute:"without-arrow",type:Boolean,reflect:!0})],At.prototype,"withoutArrow",2);h([x()],At.prototype,"for",2);h([$t()],At.prototype,"anchor",2);h([et("open",{waitUntilFirstUpdate:!0})],At.prototype,"handleOpenChange",1);h([et("for")],At.prototype,"handleForChange",1);h([et(["distance","placement","skidding"])],At.prototype,"handleOptionsChange",1);h([et("disabled")],At.prototype,"handleDisabledChange",1);At=h([mt("wa-tooltip")],At);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var oc=tt`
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
 */var nc=so(class extends _e{constructor(t){if(super(t),t.type!==ce.PROPERTY&&t.type!==ce.ATTRIBUTE&&t.type!==ce.BOOLEAN_ATTRIBUTE)throw Error("The `live` directive is not allowed on child or event bindings");if(!ol(t))throw Error("`live` bindings can only contain a single expression")}render(t){return t}update(t,[e]){if(e===Ht||e===vt)return e;let o=t.element,n=t.name;if(t.type===ce.PROPERTY){if(e===o[n])return Ht}else if(t.type===ce.BOOLEAN_ATTRIBUTE){if(!!e===o.hasAttribute(n))return Ht}else if(t.type===ce.ATTRIBUTE&&o.getAttribute(n)===e+"")return Ht;return nl(t),e}});/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var zt=class extends It{constructor(){super(...arguments),this.hasSlotController=new lo(this,"hint"),this.localize=new Ot(this),this.title="",this.name=null,this._value=this.getAttribute("value")??null,this.size="m",this.disabled=!1,this._checked=null,this.defaultChecked=this.hasAttribute("checked"),this.required=!1,this.hint="",this.withHint=!1}static get validators(){return[...super.validators,Sr()]}get value(){return this._value??"on"}set value(t){this._value=t}handleSizeChange(){Oe(this.localName,this.size)}get checked(){return this.valueHasChanged?!!this._checked:this._checked??this.defaultChecked}set checked(t){this._checked=!!t,this.valueHasChanged=!0}handleClick(){this.hasInteracted=!0,this.checked=!this.checked,this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))})}handleKeyDown(t){let e=this.localize.dir()==="rtl";if(t.key==="ArrowLeft"){if(t.preventDefault(),this.checked===e)return;this.checked=e,this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0})),this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))})}if(t.key==="ArrowRight"){if(t.preventDefault(),this.checked===!e)return;this.checked=!e,this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0})),this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))})}}willUpdate(t){super.willUpdate(t),(t.has("value")||t.has("checked")||t.has("defaultChecked")||t.has("disabled"))&&this.handleValueOrCheckedChange()}handleValueOrCheckedChange(){if(this.didSSR&&!this.hasUpdated){this.updateComplete.then(()=>{this.handleValueOrCheckedChange()});return}this.setValue(this.checked?this.value:null,this._value),this.updateValidity()}handleStateChange(){this.hasUpdated&&(this.input.checked=this.checked),this.customStates.set("checked",this.checked),this.updateValidity()}handleDisabledChange(){this.updateValidity()}click(){this.input.click()}focus(t){this.input.focus(t)}blur(){this.input.blur()}setValue(t,e){if(!this.checked){this.internals.setFormValue(null,null);return}this.internals.setFormValue(t??"on",e)}formResetCallback(){this._checked=null,super.formResetCallback(),this.handleValueOrCheckedChange()}render(){let t=this.hasSlotController.test("hint","withHint"),e=this.hint?!0:!!t,o=this.didSSR&&!this.hasUpdated?this.checked:this.defaultChecked,n=this.didSSR&&!this.hasUpdated?null:nc(this.checked);return K`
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
    `}};zt.shadowRootOptions={...It.shadowRootOptions,delegatesFocus:!0};zt.css=[rn,ze,oc];h([Q('input[type="checkbox"]')],zt.prototype,"input",2);h([x()],zt.prototype,"title",2);h([x({reflect:!0})],zt.prototype,"name",2);h([x({reflect:!0})],zt.prototype,"value",1);h([x({reflect:!0})],zt.prototype,"size",2);h([et("size")],zt.prototype,"handleSizeChange",1);h([x({type:Boolean})],zt.prototype,"disabled",2);h([x({type:Boolean,attribute:!1})],zt.prototype,"checked",1);h([x({type:Boolean,attribute:"checked",reflect:!0})],zt.prototype,"defaultChecked",2);h([x({type:Boolean,reflect:!0})],zt.prototype,"required",2);h([x({attribute:"hint"})],zt.prototype,"hint",2);h([x({attribute:"with-hint",type:Boolean})],zt.prototype,"withHint",2);h([et(["checked","defaultChecked"])],zt.prototype,"handleStateChange",1);h([et("disabled",{waitUntilFirstUpdate:!0})],zt.prototype,"handleDisabledChange",1);zt=h([mt("wa-switch")],zt);zt.disableWarning?.("change-in-update");/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var rc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M213.66,101.66l-80,80a8,8,0,0,1-11.32,0l-80-80A8,8,0,0,1,53.66,90.34L128,164.69l74.34-74.35a8,8,0,0,1,11.32,11.32Z"/></svg>';var ic='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M213.66,165.66a8,8,0,0,1-11.32,0L128,91.31,53.66,165.66a8,8,0,0,1-11.32-11.32l80-80a8,8,0,0,1,11.32,0l80,80A8,8,0,0,1,213.66,165.66Z"/></svg>';var sc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M165.66,202.34a8,8,0,0,1-11.32,11.32l-80-80a8,8,0,0,1,0-11.32l80-80a8,8,0,0,1,11.32,11.32L91.31,128Z"/></svg>';var ac='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M181.66,133.66l-80,80a8,8,0,0,1-11.32-11.32L164.69,128,90.34,53.66a8,8,0,0,1,11.32-11.32l80,80A8,8,0,0,1,181.66,133.66Z"/></svg>';var lc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M229.66,77.66l-128,128a8,8,0,0,1-11.32,0l-56-56a8,8,0,0,1,11.32-11.32L96,188.69,218.34,66.34a8,8,0,0,1,11.32,11.32Z"/></svg>';var cc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z"/></svg>';var dc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M165.66,101.66,139.31,128l26.35,26.34a8,8,0,0,1-11.32,11.32L128,139.31l-26.34,26.35a8,8,0,0,1-11.32-11.32L116.69,128,90.34,101.66a8,8,0,0,1,11.32-11.32L128,116.69l26.34-26.35a8,8,0,0,1,11.32,11.32ZM232,128A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88,88,0,1,0-88,88A88.1,88.1,0,0,0,216,128Z"/></svg>';var pc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M224,128a8,8,0,0,1-8,8H40a8,8,0,0,1,0-16H216A8,8,0,0,1,224,128Z"/></svg>';var uc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M224,128a8,8,0,0,1-8,8H136v80a8,8,0,0,1-16,0V136H40a8,8,0,0,1,0-16h80V40a8,8,0,0,1,16,0v80h80A8,8,0,0,1,224,128Z"/></svg>';var hc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M247.31,124.76c-.35-.79-8.82-19.58-27.65-38.41C194.57,61.26,162.88,48,128,48S61.43,61.26,36.34,86.35C17.51,105.18,9,124,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208s66.57-13.26,91.66-38.34c18.83-18.83,27.3-37.61,27.65-38.4A8,8,0,0,0,247.31,124.76ZM128,192c-30.78,0-57.67-11.19-79.93-33.25A133.47,133.47,0,0,1,25,128,133.33,133.33,0,0,1,48.07,97.25C70.33,75.19,97.22,64,128,64s57.67,11.19,79.93,33.25A133.46,133.46,0,0,1,231.05,128C223.84,141.46,192.43,192,128,192Zm0-112a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Z"/></svg>';var mc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M53.92,34.62A8,8,0,1,0,42.08,45.38L61.32,66.55C25,88.84,9.38,123.2,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208a127.11,127.11,0,0,0,52.07-10.83l22,24.21a8,8,0,1,0,11.84-10.76Zm47.33,75.84,41.67,45.85a32,32,0,0,1-41.67-45.85ZM128,192c-30.78,0-57.67-11.19-79.93-33.25A133.16,133.16,0,0,1,25,128c4.69-8.79,19.66-33.39,47.35-49.38l18,19.75a48,48,0,0,0,63.66,70l14.73,16.2A112,112,0,0,1,128,192Zm6-95.43a8,8,0,0,1,3-15.72,48.16,48.16,0,0,1,38.77,42.64,8,8,0,0,1-7.22,8.71,6.39,6.39,0,0,1-.75,0,8,8,0,0,1-8-7.26A32.09,32.09,0,0,0,134,96.57Zm113.28,34.69c-.42.94-10.55,23.37-33.36,43.8a8,8,0,1,1-10.67-11.92A132.77,132.77,0,0,0,231.05,128a133.15,133.15,0,0,0-23.12-30.77C185.67,75.19,158.78,64,128,64a118.37,118.37,0,0,0-19.36,1.57A8,8,0,1,1,106,49.79,134,134,0,0,1,128,48c34.88,0,66.57,13.26,91.66,38.35,18.83,18.83,27.3,37.62,27.65,38.41A8,8,0,0,1,247.31,131.26Z"/></svg>';var fc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M104,60A12,12,0,1,1,92,48,12,12,0,0,1,104,60Zm60,12a12,12,0,1,0-12-12A12,12,0,0,0,164,72ZM92,116a12,12,0,1,0,12,12A12,12,0,0,0,92,116Zm72,0a12,12,0,1,0,12,12A12,12,0,0,0,164,116ZM92,184a12,12,0,1,0,12,12A12,12,0,0,0,92,184Zm72,0a12,12,0,1,0,12,12A12,12,0,0,0,164,184Z"/></svg>';var gc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M140,128a12,12,0,1,1-12-12A12,12,0,0,1,140,128Zm56-12a12,12,0,1,0,12,12A12,12,0,0,0,196,116ZM60,116a12,12,0,1,0,12,12A12,12,0,0,0,60,116Z"/></svg>';var bc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M205.66,117.66a8,8,0,0,1-11.32,0L136,59.31V216a8,8,0,0,1-16,0V59.31L61.66,117.66a8,8,0,0,1-11.32-11.32l72-72a8,8,0,0,1,11.32,0l72,72A8,8,0,0,1,205.66,117.66Z"/></svg>';var wc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M205.66,149.66l-72,72a8,8,0,0,1-11.32,0l-72-72a8,8,0,0,1,11.32-11.32L120,196.69V40a8,8,0,0,1,16,0V196.69l58.34-58.35a8,8,0,0,1,11.32,11.32Z"/></svg>';var vc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M224,128a8,8,0,0,1-8,8H59.31l58.35,58.34a8,8,0,0,1-11.32,11.32l-72-72a8,8,0,0,1,0-11.32l72-72a8,8,0,0,1,11.32,11.32L59.31,120H216A8,8,0,0,1,224,128Z"/></svg>';var yc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M221.66,133.66l-72,72a8,8,0,0,1-11.32-11.32L196.69,136H40a8,8,0,0,1,0-16H196.69L138.34,61.66a8,8,0,0,1,11.32-11.32l72,72A8,8,0,0,1,221.66,133.66Z"/></svg>';var xc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M216,48H176V40a24,24,0,0,0-24-24H104A24,24,0,0,0,80,40v8H40a8,8,0,0,0,0,16h8V208a16,16,0,0,0,16,16H192a16,16,0,0,0,16-16V64h8a8,8,0,0,0,0-16ZM96,40a8,8,0,0,1,8-8h48a8,8,0,0,1,8,8v8H96Zm96,168H64V64H192ZM112,104v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Zm48,0v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Z"/></svg>';var kc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M227.31,73.37,182.63,28.68a16,16,0,0,0-22.63,0L36.69,152A15.86,15.86,0,0,0,32,163.31V208a16,16,0,0,0,16,16H92.69A15.86,15.86,0,0,0,104,219.31L227.31,96a16,16,0,0,0,0-22.63ZM92.69,208H48V163.31l88-88L180.69,120ZM192,108.68,147.31,64l24-24L216,84.68Z"/></svg>';var Cc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M224,128a96,96,0,0,1-94.71,96H128A95.38,95.38,0,0,1,62.1,197.8a8,8,0,0,1,11-11.63A80,80,0,1,0,71.43,71.39a3.07,3.07,0,0,1-.26.25L44.59,96H72a8,8,0,0,1,0,16H24a8,8,0,0,1-8-8V56a8,8,0,0,1,16,0V85.8L60.25,60A96,96,0,0,1,224,128Z"/></svg>';var Sc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M178.48,115.7A44,44,0,0,0,148,40H80a8,8,0,0,0-8,8V200a8,8,0,0,0,8,8h80a48,48,0,0,0,18.48-92.3ZM88,56h60a28,28,0,0,1,0,56H88Zm72,136H88V128h72a32,32,0,0,1,0,64Z"/></svg>';var Lc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M200,56a8,8,0,0,1-8,8H157.77L115.1,192H144a8,8,0,0,1,0,16H64a8,8,0,0,1,0-16H98.23L140.9,64H112a8,8,0,0,1,0-16h80A8,8,0,0,1,200,56Z"/></svg>';var Ec='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M200,224a8,8,0,0,1-8,8H64a8,8,0,0,1,0-16H192A8,8,0,0,1,200,224Zm-72-24a64.07,64.07,0,0,0,64-64V56a8,8,0,0,0-16,0v80a48,48,0,0,1-96,0V56a8,8,0,0,0-16,0v80A64.07,64.07,0,0,0,128,200Z"/></svg>';var $c='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M87.24,52.59a8,8,0,0,0-14.48,0l-64,136a8,8,0,1,0,14.48,6.81L39.9,160h80.2l16.66,35.4a8,8,0,1,0,14.48-6.81ZM47.43,144,80,74.79,112.57,144ZM200,96c-12.76,0-22.73,3.47-29.63,10.32a8,8,0,0,0,11.26,11.36c3.8-3.77,10-5.68,18.37-5.68,13.23,0,24,9,24,20v3.22A42.76,42.76,0,0,0,200,128c-22.06,0-40,16.15-40,36s17.94,36,40,36a42.73,42.73,0,0,0,24-7.25,8,8,0,0,0,16-.75V132C240,112.15,222.06,96,200,96Zm0,88c-13.23,0-24-9-24-20s10.77-20,24-20,24,9,24,20S213.23,184,200,184Z"/></svg>';var Ac='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M32,64a8,8,0,0,1,8-8H216a8,8,0,0,1,0,16H40A8,8,0,0,1,32,64Zm8,48H168a8,8,0,0,0,0-16H40a8,8,0,0,0,0,16Zm176,24H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm-48,40H40a8,8,0,0,0,0,16H168a8,8,0,0,0,0-16Z"/></svg>';var Mc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M32,64a8,8,0,0,1,8-8H216a8,8,0,0,1,0,16H40A8,8,0,0,1,32,64ZM64,96a8,8,0,0,0,0,16H192a8,8,0,0,0,0-16Zm152,40H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm-24,40H64a8,8,0,0,0,0,16H192a8,8,0,0,0,0-16Z"/></svg>';var Tc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M32,64a8,8,0,0,1,8-8H216a8,8,0,0,1,0,16H40A8,8,0,0,1,32,64ZM216,96H88a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm0,40H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm0,40H88a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Z"/></svg>';var Rc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M32,64a8,8,0,0,1,8-8H216a8,8,0,0,1,0,16H40A8,8,0,0,1,32,64ZM216,96H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm0,40H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm0,40H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Z"/></svg>';/*! Phosphor Icons, MIT License, Copyright (c) 2023 Phosphor Icons. https://phosphoricons.com */var Hr={"chevron-down":rc,"chevron-up":ic,"chevron-left":sc,"chevron-right":ac,check:lc,xmark:cc,"circle-xmark":dc,minus:pc,plus:uc,eye:hc,"eye-slash":mc,"grip-vertical":fc,ellipsis:gc,"arrow-up":bc,"arrow-down":wc,"arrow-left":vc,"arrow-right":yc,trash:xc,pencil:kc,undo:Cc,"text-b":Sc,"text-italic":Lc,"text-underline":Ec,"text-aa":$c,"text-align-left":Ac,"text-align-center":Mc,"text-align-right":Tc,"text-align-justify":Rc},_c=t=>`data:image/svg+xml,${encodeURIComponent(t)}`;Mr("system",{resolver:(t,e,o,n)=>Hr[t]?_c(Hr[t]):Bn.resolver(t,e,o,n),mutator:t=>t.setAttribute("fill","currentColor")});Mr("default",{resolver:t=>_c(Hr[t]??Hr.ellipsis),mutator:t=>t.setAttribute("fill","currentColor")});var Oc=matchMedia("(prefers-color-scheme: dark)"),zc=()=>document.documentElement.classList.toggle("wa-dark",Oc.matches);zc();Oc.addEventListener("change",zc);var hs={home:'<path d="M219.31,108.68l-80-80a16,16,0,0,0-22.62,0l-80,80A15.87,15.87,0,0,0,32,120v96a8,8,0,0,0,8,8h64a8,8,0,0,0,8-8V160h32v56a8,8,0,0,0,8,8h64a8,8,0,0,0,8-8V120A15.87,15.87,0,0,0,219.31,108.68ZM208,208H160V152a8,8,0,0,0-8-8H104a8,8,0,0,0-8,8v56H48V120l80-80,80,80Z"/>',active:'<path d="M232.07,186.76a80,80,0,0,0-62.5-114.17A80,80,0,1,0,23.93,138.76l-7.27,24.71a16,16,0,0,0,19.87,19.87l24.71-7.27a80.39,80.39,0,0,0,25.18,7.35,80,80,0,0,0,108.34,40.65l24.71,7.27a16,16,0,0,0,19.87-19.86ZM62,159.5a8.28,8.28,0,0,0-2.26.32L32,168l8.17-27.76a8,8,0,0,0-.63-6,64,64,0,1,1,26.26,26.26A8,8,0,0,0,62,159.5Zm153.79,28.73L224,216l-27.76-8.17a8,8,0,0,0-6,.63,64.05,64.05,0,0,1-85.87-24.88A79.93,79.93,0,0,0,174.7,89.71a64,64,0,0,1,41.75,92.48A8,8,0,0,0,215.82,188.23Z"/>',newposts:'<path d="M197.58,129.06,146,110l-19-51.62a15.92,15.92,0,0,0-29.88,0L78,110l-51.62,19a15.92,15.92,0,0,0,0,29.88L78,178l19,51.62a15.92,15.92,0,0,0,29.88,0L146,178l51.62-19a15.92,15.92,0,0,0,0-29.88ZM137,164.22a8,8,0,0,0-4.74,4.74L112,223.85,91.78,169A8,8,0,0,0,87,164.22L32.15,144,87,123.78A8,8,0,0,0,91.78,119L112,64.15,132.22,119a8,8,0,0,0,4.74,4.74L191.85,144ZM144,40a8,8,0,0,1,8-8h16V16a8,8,0,0,1,16,0V32h16a8,8,0,0,1,0,16H184V64a8,8,0,0,1-16,0V48H152A8,8,0,0,1,144,40ZM248,88a8,8,0,0,1-8,8h-8v8a8,8,0,0,1-16,0V96h-8a8,8,0,0,1,0-16h8V72a8,8,0,0,1,16,0v8h8A8,8,0,0,1,248,88Z"/>',members:'<path d="M117.25,157.92a60,60,0,1,0-66.5,0A95.83,95.83,0,0,0,3.53,195.63a8,8,0,1,0,13.4,8.74,80,80,0,0,1,134.14,0,8,8,0,0,0,13.4-8.74A95.83,95.83,0,0,0,117.25,157.92ZM40,108a44,44,0,1,1,44,44A44.05,44.05,0,0,1,40,108Zm210.14,98.7a8,8,0,0,1-11.07-2.33A79.83,79.83,0,0,0,172,168a8,8,0,0,1,0-16,44,44,0,1,0-16.34-84.87,8,8,0,1,1-5.94-14.85,60,60,0,0,1,55.53,105.64,95.83,95.83,0,0,1,47.22,37.71A8,8,0,0,1,250.14,206.7Z"/>',statslink:'<path d="M224,200h-8V40a8,8,0,0,0-8-8H152a8,8,0,0,0-8,8V80H96a8,8,0,0,0-8,8v40H48a8,8,0,0,0-8,8v64H32a8,8,0,0,0,0,16H224a8,8,0,0,0,0-16ZM160,48h40V200H160ZM104,96h40V200H104ZM56,144H88v56H56Z"/>',help:'<path d="M140,180a12,12,0,1,1-12-12A12,12,0,0,1,140,180ZM128,72c-22.06,0-40,16.15-40,36v4a8,8,0,0,0,16,0v-4c0-11,10.77-20,24-20s24,9,24,20-10.77,20-24,20a8,8,0,0,0-8,8v8a8,8,0,0,0,16,0v-.72c18.24-3.35,32-17.9,32-35.28C168,88.15,150.06,72,128,72Zm104,56A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88,88,0,1,0-88,88A88.1,88.1,0,0,0,216,128Z"/>',searchlink:'<path d="M229.66,218.34l-50.07-50.06a88.11,88.11,0,1,0-11.31,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z"/>',account:'<path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24ZM74.08,197.5a64,64,0,0,1,107.84,0,87.83,87.83,0,0,1-107.84,0ZM96,120a32,32,0,1,1,32,32A32,32,0,0,1,96,120Zm97.76,66.41a79.66,79.66,0,0,0-36.06-28.75,48,48,0,1,0-59.4,0,79.66,79.66,0,0,0-36.06,28.75,88,88,0,1,1,131.52,0Z"/>',settings:'<path d="M128,80a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Zm109.94-52.79a8,8,0,0,0-3.89-5.4l-29.83-17-.12-33.62a8,8,0,0,0-2.83-6.08,111.91,111.91,0,0,0-36.72-20.67,8,8,0,0,0-6.46.59L128,41.85,97.88,25a8,8,0,0,0-6.47-.6A112.1,112.1,0,0,0,54.73,45.15a8,8,0,0,0-2.83,6.07l-.15,33.65-29.83,17a8,8,0,0,0-3.89,5.4,106.47,106.47,0,0,0,0,41.56,8,8,0,0,0,3.89,5.4l29.83,17,.12,33.62a8,8,0,0,0,2.83,6.08,111.91,111.91,0,0,0,36.72,20.67,8,8,0,0,0,6.46-.59L128,214.15,158.12,231a7.91,7.91,0,0,0,3.9,1,8.09,8.09,0,0,0,2.57-.42,112.1,112.1,0,0,0,36.68-20.73,8,8,0,0,0,2.83-6.07l.15-33.65,29.83-17a8,8,0,0,0,3.89-5.4A106.47,106.47,0,0,0,237.94,107.21Zm-15,34.91-28.57,16.25a8,8,0,0,0-3,3c-.58,1-1.19,2.06-1.81,3.06a7.94,7.94,0,0,0-1.22,4.21l-.15,32.25a95.89,95.89,0,0,1-25.37,14.3L134,199.13a8,8,0,0,0-3.91-1h-.19c-1.21,0-2.43,0-3.64,0a8.08,8.08,0,0,0-4.1,1l-28.84,16.1A96,96,0,0,1,67.88,201l-.11-32.2a8,8,0,0,0-1.22-4.22c-.62-1-1.23-2-1.8-3.06a8.09,8.09,0,0,0-3-3.06l-28.6-16.29a90.49,90.49,0,0,1,0-28.26L61.67,97.63a8,8,0,0,0,3-3c.58-1,1.19-2.06,1.81-3.06a7.94,7.94,0,0,0,1.22-4.21l.15-32.25a95.89,95.89,0,0,1,25.37-14.3L122,56.87a8,8,0,0,0,4.1,1c1.21,0,2.43,0,3.64,0a8.08,8.08,0,0,0,4.1-1l28.84-16.1A96,96,0,0,1,188.12,55l.11,32.2a8,8,0,0,0,1.22,4.22c.62,1,1.23,2,1.8,3.06a8.09,8.09,0,0,0,3,3.06l28.6,16.29A90.49,90.49,0,0,1,222.9,142.12Z"/>',messages:'<path d="M224,48H32a8,8,0,0,0-8,8V192a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A8,8,0,0,0,224,48ZM203.43,64,128,133.15,52.57,64ZM216,192H40V74.19l82.59,75.71a8,8,0,0,0,10.82,0L216,74.19V192Z"/>',admincp:'<path d="M80.57,117A8,8,0,0,1,91,112.57l29,11.61V96a8,8,0,0,1,16,0v28.18l29-11.61A8,8,0,1,1,171,127.43l-30.31,12.12L158.4,163.2a8,8,0,1,1-12.8,9.6L128,149.33,110.4,172.8a8,8,0,1,1-12.8-9.6l17.74-23.65L85,127.43A8,8,0,0,1,80.57,117ZM224,56v56c0,52.72-25.52,84.67-46.93,102.19-23.06,18.86-46,25.27-47,25.53a8,8,0,0,1-4.2,0c-1-.26-23.91-6.67-47-25.53C57.52,196.67,32,164.72,32,112V56A16,16,0,0,1,48,40H208A16,16,0,0,1,224,56Zm-16,0L48,56l0,56c0,37.3,13.82,67.51,41.07,89.81A128.25,128.25,0,0,0,128,223.62a129.3,129.3,0,0,0,39.41-22.2C194.34,179.16,208,149.07,208,112Z"/>',modcp:'<path d="M208,40H48A16,16,0,0,0,32,56v56c0,52.72,25.52,84.67,46.93,102.19,23.06,18.86,46,25.26,47,25.53a8,8,0,0,0,4.2,0c1-.27,23.91-6.67,47-25.53C198.48,196.67,224,164.72,224,112V56A16,16,0,0,0,208,40Zm0,72c0,37.07-13.66,67.16-40.6,89.42A129.3,129.3,0,0,1,128,223.62a128.25,128.25,0,0,1-38.92-21.81C61.82,179.51,48,149.3,48,112l0-56,160,0ZM82.34,141.66a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32l-56,56a8,8,0,0,1-11.32,0Z"/>',switcher:'<path d="M213.66,181.66l-32,32a8,8,0,0,1-11.32-11.32L188.69,184H48a8,8,0,0,1,0-16H188.69l-18.35-18.34a8,8,0,0,1,11.32-11.32l32,32A8,8,0,0,1,213.66,181.66Zm-139.32-64a8,8,0,0,0,11.32-11.32L67.31,88H208a8,8,0,0,0,0-16H67.31L85.66,53.66A8,8,0,0,0,74.34,42.34l-32,32a8,8,0,0,0,0,11.32Z"/>',logout:'<path d="M120,216a8,8,0,0,1-8,8H48a8,8,0,0,1-8-8V40a8,8,0,0,1,8-8h64a8,8,0,0,1,0,16H56V208h56A8,8,0,0,1,120,216Zm109.66-93.66-40-40a8,8,0,0,0-11.32,11.32L204.69,120H112a8,8,0,0,0,0,16h92.69l-26.35,26.34a8,8,0,0,0,11.32,11.32l40-40A8,8,0,0,0,229.66,122.34Z"/>',login:'<path d="M141.66,133.66l-40,40a8,8,0,0,1-11.32-11.32L116.69,136H24a8,8,0,0,1,0-16h92.69L90.34,93.66a8,8,0,0,1,11.32-11.32l40,40A8,8,0,0,1,141.66,133.66ZM200,32H136a8,8,0,0,0,0,16h56V208H136a8,8,0,0,0,0,16h64a8,8,0,0,0,8-8V40A8,8,0,0,0,200,32Z"/>',register:'<path d="M256,136a8,8,0,0,1-8,8H232v16a8,8,0,0,1-16,0V144H200a8,8,0,0,1,0-16h16V112a8,8,0,0,1,16,0v16h16A8,8,0,0,1,256,136Zm-57.87,58.85a8,8,0,0,1-12.26,10.3C165.75,181.19,138.09,168,108,168s-57.75,13.19-77.87,37.15a8,8,0,0,1-12.25-10.3c14.94-17.78,33.52-30.41,54.17-37.17a68,68,0,1,1,71.9,0C164.6,164.44,183.18,177.07,198.13,194.85ZM108,152a52,52,0,1,0-52-52A52.06,52.06,0,0,0,108,152Z"/>',link:'<path d="M165.66,90.34a8,8,0,0,1,0,11.32l-64,64a8,8,0,0,1-11.32-11.32l64-64A8,8,0,0,1,165.66,90.34ZM215.6,40.4a56,56,0,0,0-79.2,0L106.34,70.45a8,8,0,0,0,11.32,11.32l30.06-30a40,40,0,0,1,56.57,56.56l-30.07,30.06a8,8,0,0,0,11.31,11.32L215.6,119.6a56,56,0,0,0,0-79.2ZM138.34,174.22l-30.06,30.06a40,40,0,1,1-56.56-56.57l30.05-30.05a8,8,0,0,0-11.32-11.32L40.4,136.4a56,56,0,0,0,79.2,79.2l30.06-30.07a8,8,0,0,0-11.32-11.31Z"/>'};function Pc(t,e){return!hs[e]||!/^\s*<a[\s>]/.test(t)?t:t.replace(/<a\b/,`<a data-mw-icon="${e}"`).replace(/<span (class="[^"]*\bnm-)/g,"<span data-mw-badge $1")}function Fc(t){return t.replace(/ data-mw-icon="[\w-]+"/g,"").replace(/<span data-mw-badge /g,"<span ")}var Xh=t=>`url("data:image/svg+xml,${`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 256 256'>${t.replace(/"/g,"'")}</svg>`.replace(/%/g,"%25").replace(/</g,"%3C").replace(/>/g,"%3E").replace(/#/g,"%23")}")`,Yh={round:"999px",soft:"8px",square:"0"};function Ic(t){if(!t)return[];let e=t.show==="icons",o=t.size?`${t.size}px`:e?"20px":"1.15em",n=[];n.push(`[data-mw-icon] {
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
}`);for(let[r,i]of Object.entries(hs))n.push(`[data-mw-icon="${r}"] {
  --mw-ic: ${Xh(i)};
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
}`),t.tile!=="none"){let r=e?"0":"0.4em 0.75em",i=e?`
  width: calc(var(--mw-ic-size) + 16px) !important;
  height: calc(var(--mw-ic-size) + 16px) !important;`:"";n.push(`[data-mw-icon] {
  display: inline-flex !important;
  align-items: center;
  justify-content: center;
  padding: ${r} !important;${i}
  background: color-mix(in srgb, var(--color-primary) 14%, transparent) !important;
  border-radius: ${Yh[t.tile]} !important;
  text-decoration: none;
  box-sizing: border-box;
}`,`[data-mw-icon]:hover,
[data-mw-icon]:focus-visible {
  background: color-mix(in srgb, var(--color-primary) 26%, transparent) !important;
}`)}return n}var Tt=["header","navigation","index","postRow","profile","topicList","memberList","boardStats"],Bc={board:"Board name",nav:"Navigation",category:"Category headers",forum:"Forum titles",topic:"Topic titles",postname:"Names on posts",posttext:"Post text",profilename:"Profile names",membername:"Member list names"},Dc={board:".mw-f-board, .mw-f-board a",nav:".mw-f-nav, .mw-f-nav a",category:".mw-f-category, .mw-f-category span",forum:".mw-f-forum, .mw-f-forum a",topic:".mw-f-topic, .mw-f-topic a",postname:".mw-f-postname, .mw-f-postname a",posttext:".postcolor",profilename:".mw-f-profilename",membername:".mw-f-membername, .mw-f-membername a"},Nc={header:"Header",navigation:"Navigation and sidebar",category:"Category headers",forum:"Forums",topic:"Topics in a forum",post:"Posts",miniprofile:"Mini profiles on posts",profile:"Profiles",member:"Member list entries",stats:"Board stats"},Vr=["topLeft","topRight","bottomRight","bottomLeft"],Hc={topLeft:"Top left",topRight:"Top right",bottomRight:"Bottom right",bottomLeft:"Bottom left"},Vc=120,jc={post:"Pictures on posts",profile:"Profile pictures",member:"Member list pictures",small:"Small pictures (menu, last post, topic starter)"},Uc={square:"Square corners",rounded:"Rounded corners",circle:"Circle",arch:"Arch (rounded top)"},Wc={none:"No frame",thin:"Thin line",thick:"Thick line",double:"Double line",floating:"Floating line"},qc={border:"Strong lines",accent:"Accent",link:"Links",text:"Text"},Gc={top:"Top",center:"Center",bottom:"Bottom"};var Zc={both:"Icons and words",icons:"Icons only"},Kc={none:"No tile",round:"Round tile",soft:"Rounded square",square:"Square tile"},ms=[14,32];function Xc(t){return/^https:\/\/[^\s"'<>()\\]+$/.test(t)||t.length<=12&&!/[<>"'&\\`]/.test(t)}var Fo={newTopic:{label:"New Topic",macros:["A_POST"],size:"large"},reply:{label:"Add Reply",macros:["A_REPLY"],size:"large"},poll:{label:"New Poll",macros:["A_POLL"],size:"large"},closed:{label:"Closed",macros:["A_LOCKED_B","A_POLLONLY_B"],size:"large"},fastReply:{label:"Fast Reply",macros:["T_QREPLY"],size:"large"},topicOptions:{label:"Topic Options",macros:["T_OPTS"],size:"large"},addEvent:{label:"Add Event",macros:["CAL_NEWEVENT"],size:"large"},quote:{label:"Quote",macros:["P_QUOTE"],size:"small"},edit:{label:"Edit",macros:["P_EDIT"],size:"small"},delete:{label:"Delete",macros:["P_DELETE"],size:"small"},report:{label:"Report",macros:["P_REPORT"],size:"small"},pm:{label:"PM",macros:["P_MSG"],size:"small"},email:{label:"Email",macros:["P_EMAIL"],size:"small"},website:{label:"Website",macros:["P_WEBSITE"],size:"small"},card:{label:"Card",macros:["ADDRESS_CARD"],size:"small"}},jr=Object.keys(Fo),fs={words:"Words",emoji:"Emoji",both:"Emoji and words"},Yc=30;function Ur(t){return t.length>=1&&t.length<=12&&!/[<>"'&\\`\s]/.test(t)}var Ne={portrait:"Portrait",name:"Character name",alias:"Writer's alias",group:"Member group",fields:"Character facts",stats:"Post count",date:"Post date",links:"Links",about:"About",history:"History",writer:"The writer (OOC)",allposts:"All posts link",fact:"Your own fact",link:"Your own link",image:"Header image",boardname:"Board name",tagline:"Tagline",text:"Your own words",quicklinks:"Board links",search:"Search bar",toggle:"Light and dark switch",divider:"Ornament divider",cattitle:"Category name",staff:"Staff team",heading:"Heading",home:"Home link",active:"Active topics link",newposts:"New posts link",members:"Member list link",statslink:"Stats link",help:"Help link",searchlink:"Search page link",account:"Account menu",settings:"Settings link",messages:"Messages link",admincp:"Admin CP link",modcp:"Mod CP link",switcher:"Account switcher",logout:"Log out link",login:"Log in link",register:"Register link",forumtitle:"Forum name",forumimage:"Forum image",namepanel:"Name panel",description:"Forum description",subforums:"Subforums",forumstats:"Topic and reply counts",lastpost:"Last post",lastavatar:"Last poster's picture",lasttopic:"Last post's topic",lastby:"Last poster's name",lastdate:"Last post's date",leader:"Dotted leader line",topictitle:"Topic title",prefix:"Prefix",newmark:"New posts mark",modbox:"Moderator checkbox",pages:"Page links",topicdesc:"Topic description",starter:"Started by",topicstats:"Reply and view counts",replies:"Reply count",views:"View count",statstitle:"Stats title",activity:"Activity box",statlinks:"Stats links",totalposts:"Total posts",totaltopics:"Total topics",totalmembers:"Total members",onlinecount:"Online now count",recordonline:"Most online record",onlinelist:"Who is online",onlinetoday:"Online today",birthdays:"Birthdays",newest:"Newest member",listlinks:"Online list links",stafflink:"Staff list link",report:"Report link",delete:"Delete button",edit:"Edit button",quote:"Quote button",quoteline:"Quote under the name",status:"Online status",pm:"Message link",filetab:"File tab (group and number)",listtitle:"Forum title",activeusers:"Who is reading",sort:"Sort options",mltitle:"Directory title",mlsearch:"Search form",pagestop:"Page links (top)",pagesbottom:"Page links (bottom)",welcome:"Welcome and picture",hits:"Visit count",subtitle:"Subforums heading",entrytab:"Entry number tab",iclabel:"In character label",ooclabel:"Out of character label",accountfacts:"Played by, joined and last active",oocnotes:"Out of character notes",linked:"Linked accounts",starteravatar:"Topic starter's picture",startername:"Topic starter's name",startdate:"Date the topic started",topiccount:"Topic count",forumposts:"Post count (forum)",viewing:"Who is viewing count",playedby:"Played by",joined:"Joined date",lastactive:"Last active",myavatar:"Your picture (menu)",myname:"Welcome with your name"},Wr={lastpost:["lastavatar","lasttopic","lastby","lastdate"],starter:["starteravatar","startername","startdate"],forumstats:["topiccount","forumposts","viewing"],accountfacts:["playedby","joined","lastactive"],welcome:["myavatar","myname"],activity:["totalposts","totaltopics","totalmembers","newest"]},fn=["fact","link","text"],qr={pill:"Pill",box:"Box",line:"Plain line"},Gr={pill:"Pill",button:"Button",text:"Plain text link"},Jh=40,Jc=999;function Zr(t){return t.length<=300&&/^(https:\/\/|\/|index\.php|\?)/.test(t)&&!/["'<>\s\\`]/.test(t)}var Qh=400;function Kr(t){return t.trim().length>0&&t.length<=Qh&&!/[<>]/.test(t)}function Ye(t){return t.trim().length>0&&t.length<=Jh&&!/[<>]/.test(t)}var oe=24,Qc=5;var td=["blur","field","image","color","gradient","group"],ed={post:"Behind the portrait on posts",profile:"Behind the portrait on profiles",header:"Behind the header"},od={blur:"The portrait again, blurred",field:"A picture from each character's profile",image:"One picture for everyone",color:"A color",gradient:"A gradient",group:"The member's group color"},nd={post:{section:"postRow",parts:["postRow.icon","postRow.side","postRow.top"]},profile:{section:"profile",parts:["profile.cover","profile.single","profile.split","profile.tabbed"]},header:{section:"header",parts:["header.arch","header.custom","header.foundation","header.hero","header.slim","header.split"]}},rd=["image","color","gradient"];var ho=12,Yt=24,gn=64,Xr=400,Je=["start","center","end"];var id=/^[\w.-]+(\/[\w-]+)?@\d+(\.\d+)*$/;var Yr={text:{label:"Text",css:"var(--color-text)"},textMuted:{label:"Quiet text",css:"var(--color-text-light)"},accent:{label:"Accent",css:"var(--color-primary)"},onAccent:{label:"Text on accent",css:"var(--color-on-primary)"},link:{label:"Links",css:"var(--color-link)"},background:{label:"Page background",css:"var(--color-bg)"},surface:{label:"Panels",css:"var(--color-white)"},surfaceAlt:{label:"Boxes",css:"var(--color-accent)"},card:{label:"Cards",css:"var(--color-card-bg)"},border:{label:"Borders",css:"var(--color-border)"},borderStrong:{label:"Strong lines",css:"var(--color-border-dark)"},transparent:{label:"See-through",css:"transparent"}},sd={none:"As written",upper:"CAPITALS",lower:"lower case",title:"Each Word Capped",small:"Small capitals"},ad={left:"Left",center:"Center",right:"Right",justify:"Both edges"},ld={solid:"Solid",dashed:"Dashed",dotted:"Dotted",double:"Double"},cd={none:"None",soft:"Soft",strong:"Strong",glow:"Glow",inset:"Pressed in"},dd={soft:"Soft",glow:"Glow",offset:"Offset in the accent color",lift:"Lifted"},pd=4,ud={wave:"Waves",scallop:"Scallops",zigzag:"Zigzag",torn:"Torn paper",steps:"Notches",drip:"Drips"},hd={bottom:"Bottom",top:"Top",both:"Top and bottom"},gs=[4,48],md={dots:"Dots",lines:"Fine lines",stripes:"Wide stripes",grid:"Grid",crosshatch:"Crosshatch",grain:"Paper grain"},fd=["all","top","right","bottom","left"],Yn=[12,120],gd={square:"Square",portrait:"Tall (3 by 4)",tall:"Taller (2 by 3)",landscape:"Wide (4 by 3)",wide:"Wider (16 by 9)",banner:"Banner (3 by 1)",circle:"Circle",free:"Its own shape"},Jn=[24,1200],bd={top:"Top",center:"Middle",bottom:"Bottom",left:"Left",right:"Right"},bs=80,wd=12,vd=200;function mo(t){return t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function ws(t,e){let o=t.fields[e];return o?`<!-- |field_${o}| -->`:null}function yd(t,e){let o=e.slice(4);if(!(o in t))throw new Error(`Missing renderer value {{${e}}}`);return t[o]}function xd(t,e,o){if(o.includes("|"))return o.split("|").some(n=>xd(t,e,n));if(o.startsWith("raw:"))return yd(e,o).trim()!=="";if(o.startsWith("field:"))return ws(t,o.slice(6))!==null;if(o==="board.tagline")return t.board.tagline.trim()!=="";if(o==="board.name")return!0;if(o.startsWith("image:")){let n=o.slice(6);if(n!=="header"&&n!=="background")throw new Error(`Unknown image {{#if ${o}}}`);return!!t.images[n]}throw new Error(`Unknown condition {{#if ${o}}}`)}function Io(t,e,o={}){let n=/\{\{#(if|unless) ([\w:.|-]+)\}\}((?:(?!\{\{#(?:if|unless) )[\s\S])*?)\{\{\/\1\}\}/g,r=t;for(let i="";i!==r;)i=r,r=r.replace(n,(s,a,l,c)=>xd(e,o,l)!==(a==="if")?"":a==="if"&&l.split("|").every(d=>d.startsWith("field:"))?c.replace(/^(\s*<[a-zA-Z][\w-]*)(?=[\s>])(?![^>]*data-mw-empty)/,"$1 data-mw-empty-group"):c);if(r=r.replace(/\{\{([\w:.-]+)\}\}/g,(i,s)=>{if(s.startsWith("raw:"))return yd(o,s);if(s==="board.name")return mo(e.board.name);if(s==="board.tagline")return mo(e.board.tagline);if(s.startsWith("field:")){let a=ws(e,s.slice(6));return a?`<span class="mw-fv" data-mw-empty>${a}</span>`:""}if(s.startsWith("fieldlink:")){let a=ws(e,s.slice(10));return a?`<span class="mw-link-src" data-mw-empty hidden>${a}</span>`:""}throw new Error(`Unknown placeholder {{${s}}}`)}),/\{\{[#/]?[\w:.-]/.test(r))throw new Error("Unclosed or malformed placeholder left in template");return r}function Cd(t){return new Set(Object.keys(t.tokens.elements??{}))}var vs=t=>`[data-mw-el="${t}"]`;function Jr(t,e){return typeof t=="string"?Yr[t].css:t[e]}var tm={none:"none",soft:"0 2px 8px rgba(0, 0, 0, 0.12)",strong:"0 6px 18px rgba(0, 0, 0, 0.3)",glow:"0 0 12px color-mix(in srgb, var(--color-primary) 60%, transparent)",inset:"inset 0 2px 6px rgba(0, 0, 0, 0.25)"},em={soft:"0 1px 3px rgba(0, 0, 0, 0.35)",glow:"0 0 8px color-mix(in srgb, var(--color-primary) 70%, transparent)",offset:"2px 2px 0 var(--color-primary)",lift:"0 3px 0 rgba(0, 0, 0, 0.2), 0 6px 12px rgba(0, 0, 0, 0.2)"},om={soft:"drop-shadow(0 1px 2px rgba(0, 0, 0, 0.35))",glow:"drop-shadow(0 0 6px color-mix(in srgb, var(--color-primary) 70%, transparent))",offset:"drop-shadow(2px 2px 0 var(--color-primary))",lift:"drop-shadow(0 3px 0 rgba(0, 0, 0, 0.2)) drop-shadow(0 6px 8px rgba(0, 0, 0, 0.2))"},nm={none:["text-transform","none"],upper:["text-transform","uppercase"],lower:["text-transform","lowercase"],title:["text-transform","capitalize"],small:["font-variant","small-caps"]},ge=t=>`${Math.round(t*100)/100}px`,rm=t=>/^[\w-]+$/.test(t)?t:`'${t.replace(/'/g,"")}'`;function im(t){let e=[];if(t.hide&&e.push("display: none"),t.font&&e.push(`font-family: ${rm(t.font)}, var(--font-body)`),t.size!==void 0&&e.push(`font-size: ${ge(t.size)}`),t.weight!==void 0&&e.push(`font-weight: ${t.weight}`),t.italic!==void 0&&e.push(`font-style: ${t.italic?"italic":"normal"}`),t.underline!==void 0&&e.push(`text-decoration-line: ${t.underline?"underline":"none"}`),t.case){let[o,n]=nm[t.case];e.push(`${o}: ${n}`),t.case==="small"&&e.push("text-transform: none")}return t.spacing!==void 0&&e.push(`letter-spacing: ${ge(t.spacing)}`),t.lineHeight!==void 0&&e.push(`line-height: ${t.lineHeight}`),t.align&&e.push(`text-align: ${t.align}`),t.padX!==void 0&&e.push(`padding-left: ${ge(t.padX)}`,`padding-right: ${ge(t.padX)}`),t.padY!==void 0&&e.push(`padding-top: ${ge(t.padY)}`,`padding-bottom: ${ge(t.padY)}`),t.radius!==void 0&&e.push(`border-radius: ${ge(t.radius)}`),t.shadow&&e.push(`box-shadow: ${tm[t.shadow]}`),t.opacity!==void 0&&e.push(`opacity: ${t.opacity}`),t.textShadow&&e.push(t.textGradient?`filter: ${om[t.textShadow]}`:`text-shadow: ${em[t.textShadow]}`),t.width!==void 0&&e.push(`width: ${ge(t.width)}`,"max-width: 100%"),t.ratio&&t.ratio!=="free"&&e.push(`aspect-ratio: ${sm[t.ratio]}`,"height: auto","overflow: hidden","object-fit: cover"),t.ratio==="free"&&e.push("aspect-ratio: auto","height: auto"),t.ratio==="circle"?e.push("border-radius: 50%"):t.ratio&&t.radius===void 0&&e.push("border-radius: 0"),t.focus&&e.push(`object-position: ${t.focus}`,`background-position: ${t.focus}`),e.push(...dm(t)),e}var sm={square:"1 / 1",portrait:"3 / 4",tall:"2 / 3",landscape:"4 / 3",wide:"16 / 9",banner:"3 / 1",circle:"1 / 1"};function am(t){let e=[];return t.ratio&&t.ratio!=="free"?e.push("width: 100%","height: 100%","max-width: none","object-fit: cover"):(t.ratio==="free"||t.width!==void 0)&&e.push("width: 100%","height: auto","max-width: none"),t.ratio&&e.push("border-radius: inherit"),t.focus&&e.push(`object-position: ${t.focus}`),e}function ys(t,e,o){let n=[];t.color&&n.push(`color: ${Jr(t.color,e)}`);let r=o??Bo,i=!t.gradient&&t.background?Jr(t.background,e):void 0,s=[];if(t.textGradient&&s.push({image:r(t.textGradient),size:"auto",clip:"text"}),t.texture)for(let[a,l]of lm(t.texture,e))s.push({image:a,size:l,clip:"padding-box"});if(t.gradient&&s.push({image:r(t.gradient),size:"auto",clip:"padding-box"}),!s.length)i&&n.push(`background: ${i}`);else if(s[s.length-1].clip==="text"&&s.push({image:"linear-gradient(transparent, transparent)",size:"auto",clip:"padding-box"}),i&&n.push(`background-color: ${i}`),n.push(`background-image: ${s.map(a=>a.image).join(", ")}`),n.push(`background-size: ${s.map(a=>a.size).join(", ")}`,"background-repeat: repeat","background-position: 0 0"),t.textGradient){let a=s.map(l=>l.clip).join(", ");n.push(`-webkit-background-clip: ${a}`,`background-clip: ${a}`),n.push("-webkit-text-fill-color: transparent","color: transparent")}if(t.stroke&&n.push(`-webkit-text-stroke: ${ge(t.stroke.width*2)} ${Jr(t.stroke.color,e)}`,"paint-order: stroke fill"),t.border){let a=t.border,l=`${ge(a.width)} ${a.style} ${Jr(a.color,e)}`;n.push(a.sides==="all"?`border: ${l}`:`border-${a.sides}: ${l}`)}return n}function lm(t,e){let o=`color-mix(in srgb, var(--color-text) ${Math.round(t.strength*100)}%, transparent)`;switch(t.kind){case"dots":return[[`radial-gradient(${o} 1px, transparent 1.6px)`,"10px 10px"]];case"lines":return[[`repeating-linear-gradient(45deg, ${o} 0 1px, transparent 1px 6px)`,"auto"]];case"stripes":return[[`repeating-linear-gradient(-45deg, ${o} 0 10px, transparent 10px 20px)`,"auto"]];case"grid":return[[`linear-gradient(${o} 1px, transparent 1px)`,"16px 16px"],[`linear-gradient(90deg, ${o} 1px, transparent 1px)`,"16px 16px"]];case"crosshatch":return[[`repeating-linear-gradient(45deg, ${o} 0 1px, transparent 1px 7px)`,"auto"],[`repeating-linear-gradient(-45deg, ${o} 0 1px, transparent 1px 7px)`,"auto"]];case"grain":{let n=e==="dark"?1:0,r=Math.round(t.strength*2*100)/100,i=`<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 ${n} 0 0 0 0 ${n} 0 0 0 0 ${n} ${r} 0 0 0 0'/></filter><rect width='100%' height='100%' filter='url(#n)'/></svg>`;return[[Sd(i),"160px 160px"]]}}}var Sd=t=>`url("data:image/svg+xml,${t.replace(/%/g,"%25").replace(/</g,"%3C").replace(/>/g,"%3E").replace(/#/g,"%23")}")`,cm={wave:"M0 0H40V10C35 0 25 0 20 10S5 20 0 10Z",scallop:"M0 0H40V6A10 10 0 0 1 20 6A10 10 0 0 1 0 6Z",zigzag:"M0 0H40V8L30 20L20 8L10 20L0 8Z",torn:"M0 0H40V12L37 15L33 11L29 17L25 12L21 16L17 10L13 14L9 11L5 16L0 12Z",steps:"M0 0H40V8H30V18H20V8H10V18H0Z",drip:"M0 0H40V6H35C35 6 35 17 32 17S29 6 29 6H17C17 6 17 12 15 12S13 6 13 6H0Z"};function kd(t,e){let o=`<path d='${cm[t]}'/>`;return Sd(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 20' preserveAspectRatio='none'>${e?`<g transform='matrix(1 0 0 -1 0 20)'>${o}</g>`:o}</svg>`)}function dm(t){let e=t.edge;if(!e)return[];let o=e.size,n=`${o*2}px ${o}px`,r=`${kd(e.shape,!0)} top center / ${n} repeat-x`,i=`${kd(e.shape,!1)} bottom center / ${n} repeat-x`,s=(d,u)=>`linear-gradient(#000 0 0) ${d} / 100% calc(100% - ${u}px) no-repeat`,a=e.side==="bottom"?[i,s("top",o-1)]:e.side==="top"?[r,s("bottom",o-1)]:[r,i,s("center",2*o-2)],l=[`-webkit-mask: ${a.join(", ")}`,`mask: ${a.join(", ")}`],c=(t.padY??6)+o;return e.side!=="top"&&l.push(`padding-bottom: ${ge(c)}`),e.side!=="bottom"&&l.push(`padding-top: ${ge(c)}`),l}var xs=(t,e)=>e.length?`${t} {
${e.map(o=>`  ${o} !important;`).join(`
`)}
}`:"";function Ld(t){let e=[],o=t.tokens.themes,n=o.defaultTheme,r=n==="light"?"dark":"light";for(let[i,s]of Object.entries(t.tokens.elements??{}))if(e.push(xs(vs(i),[...im(s),...ys(s,n)])),e.push(xs(`${vs(i)} img`,am(s))),o[r]){let a=ys(s,n).join(),l=ys(s,r);l.join()!==a&&e.push(xs(`:root[data-theme="${r}"] ${vs(i)}`,l))}return e.filter(Boolean)}function Qr(t){return/^[\w-]+$/.test(t)?t:`'${t.replace(/'/g,"")}'`}function ti(t){return`${Math.round(t*1e3)/10}%`}function Qn(t){let e=t.tokens.backdrop?.kind;return e==="gradient"&&t.tokens.backdrop?.gradient?"gradient":e==="plain"?"plain":t.images.background?"photo":"plain"}function be(t){return(t.stops?.length?[...t.stops]:[{color:t.from,at:0},{color:t.to,at:100}]).sort((o,n)=>o.at-n.at)}function Bo(t,e=1){let o=i=>e>=1?i:`color-mix(in srgb, ${i} ${ti(e)}, transparent)`,n=be(t).map(i=>`${o(i.color)} ${Math.round(i.at*10)/10}%`).join(", "),r=`at ${t.x??50}% ${t.y??50}%`;return t.shape==="radial"?`radial-gradient(circle ${r}, ${n})`:t.shape==="conic"?`conic-gradient(from ${t.angle}deg ${r}, ${n})`:`linear-gradient(${t.angle}deg, ${n})`}function pm(t){let e=[];for(let[o,n]of Object.entries(t)){let r=n.blur??(n.fill==="blur"||n.fill==="field"?24:0),i=r?`blur(${ne(r)}) saturate(1.1) var(--bg-filter)`:"none",s=n.fill==="image"&&n.image?`background: url("${n.image}") center / cover no-repeat;`:n.fill==="color"&&n.color?`background: ${n.color};`:n.fill==="gradient"&&n.gradient?`background: ${Bo(n.gradient)};`:n.fill==="group"?"background: currentColor;":"";if(o==="header"){s&&e.push(`#logo .mw-box-header {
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
}`))}return e}function um(t){if(t.gradient)return Bo(t.gradient,t.strength);let e=`color-mix(in srgb, ${t.color} ${ti(t.strength)}, transparent)`;return`linear-gradient(${e}, ${e})`}function ks(t,e,o,n,r){return[...n?[`--bg-image: ${Bo(n)};`,"--bg-filter: none;"]:[`--bg-filter: brightness(${e.brightness}) saturate(${e.saturation});`],...r&&!n?[`--bg-image: ${um(r.layer)}, url("${r.photo}");`]:[],`--color-bg: ${t.background};`,`--color-white: ${t.surface};`,`--color-accent: ${t.surfaceAlt};`,`--color-primary: ${t.accent};`,`--color-on-primary: ${t.onAccent};`,`--color-secondary: ${t.link};`,`--color-text: ${t.text};`,`--color-text-light: ${t.textMuted};`,`--color-link: ${t.link};`,`--color-link-hover: ${t.accent};`,`--color-border: ${t.border};`,`--color-border-dark: ${t.borderStrong??`color-mix(in srgb, ${t.border} 70%, ${t.text})`};`,`--color-card-bg: color-mix(in srgb, ${t.card??t.surfaceAlt} ${ti(o.card)}, transparent);`,`--color-card-bg-alt: color-mix(in srgb, ${t.panel??t.surface} ${ti(o.panel)}, transparent);`]}var hm={compact:.75,cozy:1,spacious:1.3},mm={none:0,soft:.08,strong:.25};function ne(t){return`${Math.round(t*100)/100}px`}function Ed(t){let e=t.tokens,o=e.typography,n=hm[e.shape.density],r=mm[e.shape.shadow],i=[`--font-decorative: ${Qr(o.headingFont)}, serif;`,`--font-display: ${Qr(o.labelFont??o.bodyFont)}, sans-serif;`,`--font-body: ${Qr(o.bodyFont)}, sans-serif;`,`--font-size-base: ${ne(o.baseSizePx)};`,`--font-size-small: ${ne(o.baseSizePx/o.scaleRatio)};`,`--font-size-medium: ${ne(o.baseSizePx)};`,`--font-size-large: ${ne(o.baseSizePx*o.scaleRatio)};`,"--font-shadow-small: none;",`--spacing-xs: ${ne(4*n)};`,`--spacing-sm: ${ne(8*n)};`,`--spacing-md: ${ne(16*n)};`,`--spacing-lg: ${ne(24*n)};`,`--spacing-xl: ${ne(36*n)};`,"--avatar-userbar: 75px;","--avatar-miniprofile: 200px;","--avatar-topic: 36px;","--width-wrapper: 1200px;","--width-inner: 1100px;",`--radius-sm: ${ne(e.shape.radiusPx)};`,`--radius-md: ${ne(e.shape.radiusPx*1.25)};`,"--radius-lg: 999px;",`--border-width: ${ne(e.shape.borderWidthPx)};`,"--transition-speed: 0.2s;",`--color-shadow: rgba(0, 0, 0, ${r});`,`--shadow-small: 0 2px 8px rgba(0, 0, 0, ${r});`,`--shadow-medium: -1px 3px 8px rgba(0, 0, 0, ${r*2});`,`--shadow-large: 5px 6px 8px rgba(0, 0, 0, ${r*2});`,`--bg-image: ${t.images.background&&Qn(t)==="photo"?`url("${t.images.background}")`:"none"};`,`--header-image: ${t.images.header?`url("${t.images.header}")`:"none"};`],s=e.themes,a=s[s.defaultTheme],l=[],c=[],d=e.backgroundDim,u=b=>Qn(t)==="gradient"?e.backdrop.gradient[b]:void 0,p=b=>{let _=e.backdrop?.overlay?.[b];return _&&t.images.background&&Qn(t)==="photo"&&_.strength>0?{photo:t.images.background,layer:_}:void 0};l.push(`:root {
  ${[...i,...ks(a,d[s.defaultTheme],e.panelOpacity[s.defaultTheme],u(s.defaultTheme),p(s.defaultTheme))].join(`
  `)}
}`);for(let b of["light","dark"]){let _=s[b];_&&l.push(`:root[data-theme="${b}"] {
  ${ks(_,d[b],e.panelOpacity[b],u(b),p(b)).join(`
  `)}
}`)}if(s.light&&s.dark)for(let b of["light","dark"]){let _=s[b];l.push(`@media (prefers-color-scheme: ${b}) {
  :root:has(#redirect-screen) {
    ${ks(_,d[b],e.panelOpacity[b],u(b),p(b)).join(`
    `)}
  }
}`)}let f=b=>Object.entries(e.groupColors).map(([_,T])=>`--group-${_}: ${typeof T=="string"?T:T[b]};`);if(Object.keys(e.groupColors).length){l.push(`:root {
  ${f(s.defaultTheme).join(`
  `)}
}`);for(let b of["light","dark"])s[b]&&l.push(`:root[data-theme="${b}"] {
  ${f(b).join(`
  `)}
}`)}for(let b of Object.keys(e.groupColors)){let _=`.group-${b}`;l.push(`${_},
${_} a:link,
${_} a:visited,
${_} a:hover,
${_} a:focus,
${_} a:active {
  color: var(--group-${b});
}`)}l.push(...pm(e.covers??{})),l.push(...Ic(e.menuIcons)),c.push(...Ld(t));let g={topLeft:"top-left",topRight:"top-right",bottomRight:"bottom-right",bottomLeft:"bottom-left"};for(let[b,_]of Object.entries(e.shape.corners??{})){let T=Vr.filter(O=>_[O]!==void 0);if(!T.length)continue;let N=T.map(O=>`  border-${g[O]}-radius: ${ne(_[O])} !important;`).join(`
`),M=b==="header"||b==="navigation"?"":`
  overflow: clip;`;l.push(`.mw-box-${b} {
${N}${M}
}`)}for(let[b,_]of Object.entries(e.avatars??{})){let T=gm(_);T.length&&l.push(`.mw-av-${b} img:not([aria-hidden="true"] img) {
${T.map(N=>`  ${N} !important;`).join(`
`)}
}`)}for(let[b,_]of Object.entries(e.typography.spotFonts??{})){let T=Dc[b];T&&l.push(`${T} {
  font-family: ${Qr(_)}, var(--font-body) !important;
}`)}return l.push(...c),l.join(`

`)+`
`}function $d(t){let e=t.tokens.typography;return`https://fonts.googleapis.com/css2?${[...new Set([e.headingFont,e.bodyFont,e.labelFont,...Object.values(e.spotFonts??{}),...Object.values(t.tokens.elements??{}).map(r=>r.font)].filter(r=>!!r))].map(r=>`family=${encodeURIComponent(r).replace(/%20/g,"+")}`).join("&")}&display=swap`}var fm={border:"--color-border-dark",accent:"--color-accent",link:"--color-link",text:"--color-text"};function gm(t){let e=[],o=`var(${fm[t.frameColor??"border"]})`;return t.shape==="square"&&e.push("border-radius: 0"),t.shape==="rounded"&&e.push("border-radius: 14px"),t.shape==="arch"&&e.push("border-radius: 999px 999px 0 0"),t.shape==="circle"&&e.push("border-radius: 50%","aspect-ratio: 1 / 1","height: auto","object-fit: cover"),(t.shape==="arch"||t.focus)&&e.push("object-fit: cover"),t.focus&&e.push(`object-position: center ${t.focus}`),t.frame==="none"&&e.push("border: 0","outline: 0"),t.frame==="thin"&&e.push(`border: 2px solid ${o}`,"outline: 0"),t.frame==="thick"&&e.push(`border: 5px solid ${o}`,"outline: 0"),t.frame==="double"&&e.push(`border: 6px double ${o}`,"outline: 0"),t.frame==="floating"&&e.push("border: 0",`outline: 2px solid ${o}`,"outline-offset: 4px"),t.frameColor&&!t.frame&&e.push(`border-color: ${o}`,`outline-color: ${o}`),t.frame&&t.frame!=="none"&&e.push("box-sizing: border-box"),[...new Set(e)]}var Ss=["none","botanical","celestial","deco","minimal"];function bm(t){let e=t+1831565813>>>0;return()=>{e=e+1831565813>>>0;let o=e;return o=Math.imul(o^o>>>15,o|1),o^=o+Math.imul(o^o>>>7,o|61),((o^o>>>14)>>>0)/4294967296}}var ht=t=>Number(t.toFixed(2));function we(t,e,o){return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${t} ${e}" fill="none" stroke="#000" stroke-linecap="round" stroke-linejoin="round">${o}</svg>`}function jt(t,e,o,n,r){let i=o*Math.PI/180,s=t+Math.cos(i)*n,a=e+Math.sin(i)*n,l=n*.38,c=-Math.sin(i)*l,d=Math.cos(i)*l,u=(t+s)/2,p=(e+a)/2;if(!r)return`<path fill="#000" stroke="none" d="M${ht(t)} ${ht(e)} Q${ht(u+c)} ${ht(p+d)} ${ht(s)} ${ht(a)} Q${ht(u-c)} ${ht(p-d)} ${ht(t)} ${ht(e)}Z"/>`;let f=-Math.sin(i)*.45,g=Math.cos(i)*.45,b=(_,T,N)=>`M${ht(t+_)} ${ht(e+T)} Q${ht(u+c*N+_)} ${ht(p+d*N+T)} ${ht(s)} ${ht(a)} L${ht(t+_)} ${ht(e+T)}Z`;return`<path fill="#000" stroke="none" d="${b(f,g,1)} ${b(-f,-g,-1)}"/>`}function Cs(t,e,o){return`M${ht(t-o)} ${ht(e)} a${o} ${o} 0 1 0 ${ht(o*2)} 0 a${o} ${o} 0 1 0 ${ht(-o*2)} 0Z`}function bn(t,e,o,n,r,i=0,s=-90){let a=[];for(let c=0;c<o*2;c++){let d=c%2===0?n:r,u=(s+c*180/o)*Math.PI/180;a.push(`${ht(t+Math.cos(u)*d)} ${ht(e+Math.sin(u)*d)}`)}let l=`M${a.join(" L")}Z`;return i>0?`<path fill="#000" fill-rule="evenodd" stroke="none" d="${l} ${Cs(t,e,i)}"/>`:`<path fill="#000" stroke="none" d="${l}"/>`}function wm(t,e){let o=e>.6,n=1+Math.round(e*3),r=t()<.5,i=t()<.5?1:3,s='<path stroke-width="1.4" d="M12 22 Q12 14 12 4"/>';i===1?s+=jt(12,16,-60,9,o)+jt(12,12,-120,9,o):s+=jt(12,18,-35,8,o)+jt(12,14,-145,8,o)+jt(12,10,-90,7,o),r&&e>.3&&(s+='<circle fill="#000" stroke="none" cx="17" cy="6" r="1.6"/>');let a='<path stroke-width="1.2" d="M8 12 Q50 6 100 12 T192 12"/>';for(let d=1;d<=n;d++){let u=d*(70/(n+1));a+=jt(100-u-10,10,-150-t()*20,8,o),a+=jt(100+u+10,10,-30+t()*20,8,o)}let l=Math.floor(t()*3);if(l===0)a+=jt(100,12,-90,10,o)+jt(100,12,-45,9,o)+jt(100,12,-135,9,o),r&&(a+='<circle fill="#000" stroke="none" cx="100" cy="17" r="2"/>');else if(l===1)a+=jt(100,16,-60,12,o)+jt(100,16,-120,12,o),a+='<circle fill="#000" stroke="none" cx="100" cy="16" r="2.2"/>';else{for(let d=0;d<5;d++)a+=jt(100,12,-90+d*72,8,!1);a+=`<path fill="#000" fill-rule="evenodd" stroke="none" d="${Cs(100,12,3)} ${Cs(100,12,1.4)}"/>`}let c='<path stroke-width="1.4" d="M4 44 Q4 4 44 4"/>';return c+=jt(6,30,-20,9,o)+jt(18,8,70,9,o),e>.4&&(c+=jt(9,18,-45,8,o)+jt(30,6,30,8,o)),{divider:we(200,24,a),mark:we(24,24,s),corner:we(48,48,c)}}function vm(t,e){let o=[4,5,6,8][Math.floor(t()*4)],n=t()<.4,r=n?'<path fill="#000" stroke="none" d="M15 3 A9 9 0 1 0 21 17 A7 7 0 1 1 15 3Z"/>'+bn(19,6,4,2.6,.9):bn(12,12,o,10,o>5?4.5:4,e>.6?1.6:0),i=2+Math.round(e*4),s='<path stroke-width="0.9" d="M6 12 H82 M118 12 H194"/>';for(let c=0;c<i;c++){let d=14+c*(62/i);s+=bn(d,12+(t()-.5)*6,4,1.8+t()*1.4,.7),s+=bn(200-d,12+(t()-.5)*6,4,1.8+t()*1.4,.7)}s+=n?'<path fill="#000" stroke="none" d="M103 3 A9 9 0 1 0 109 17 A7 7 0 1 1 103 3Z"/>':bn(100,12,o,10,o>5?4.5:4);let a='<path stroke-width="0.9" d="M4 40 Q6 6 40 4"/>',l=2+Math.round(e*3);for(let c=0;c<=l;c++){let d=c/l,u=(1-d)*(1-d)*4+2*(1-d)*d*6+d*d*40,p=(1-d)*(1-d)*40+2*(1-d)*d*6+d*d*4;a+=bn(u,p,4,c%2?2:3.2,.9)}return{divider:we(200,24,s),mark:we(24,24,r),corner:we(48,48,a)}}function ym(t,e){let o=3+Math.round(e*4),n=t()<.6,r=(d,u,p)=>{let g="";for(let b=0;b<o;b++){let _=Math.PI-b*Math.PI/o-(b===0?0:.035),T=Math.PI-(b+1)*Math.PI/o+(b===o-1?0:.07/2);g+=`M${ht(d)} ${ht(u)} L${ht(d+Math.cos(_)*p)} ${ht(u-Math.sin(_)*p)} A${p} ${p} 0 0 1 ${ht(d+Math.cos(T)*p)} ${ht(u-Math.sin(T)*p)}Z `}return`<path fill="#000" stroke="none" d="${g.trim()}"/>`},i=(d,u,p)=>`<path fill="#000" fill-rule="evenodd" stroke="none" d="M${d} ${u-p} L${d+p} ${u} L${d} ${u+p} L${d-p} ${u}Z M${d} ${u-p/2} L${d+p/2} ${u} L${d} ${u+p/2} L${d-p/2} ${u}Z M${d} ${u-p/5} L${d+p/5} ${u} L${d} ${u+p/5} L${d-p/5} ${u}Z"/>`,s=n?r(12,20,10):i(12,12,10),a='<path stroke-width="1" d="M6 10 H74 L80 7 H88 M6 14 H74 L80 17 H88 M194 10 H126 L120 7 H112 M194 14 H126 L120 17 H112"/>';a+=n?r(100,18,10):i(100,12,10),e>.5&&(a+='<polygon fill="#000" stroke="none" points="40,12 43,9 46,12 43,15"/><polygon fill="#000" stroke="none" points="154,12 157,9 160,12 157,15"/>');let l=2+Math.round(e*2),c="";for(let d=0;d<l;d++){let u=4+d*6;c+=`<path stroke-width="1.2" d="M${u} 44 V${u} H44"/>`}return e>.5&&(c+=`<polygon fill="#000" stroke="none" points="${4+l*6},${4+l*6} ${7+l*6},${1+l*6} ${10+l*6},${4+l*6} ${7+l*6},${7+l*6}"/>`),{divider:we(200,24,a),mark:we(24,24,s),corner:we(48,48,c)}}function xm(t,e){let o=["dot","diamond","bracket"][Math.floor(t()*3)],n=(a,l,c)=>o==="dot"?`<circle fill="#000" stroke="none" cx="${a}" cy="${l}" r="${c}"/>`:o==="diamond"?`<polygon fill="#000" stroke="none" points="${a},${l-c*1.4} ${a+c*1.4},${l} ${a},${l+c*1.4} ${a-c*1.4},${l}"/>`:`<path stroke-width="1.5" d="M${a-c} ${l-c*2} H${a-c*2} V${l+c*2} H${a-c} M${a+c} ${l-c*2} H${a+c*2} V${l+c*2} H${a+c}"/>`,r=n(12,12,4),i='<path stroke-width="1" d="M8 12 H88 M112 12 H192"/>'+n(100,12,4);e>.4&&(i+=n(8,12,1.6)+n(192,12,1.6)),e>.7&&(i+=n(94,12,1)+n(106,12,1));let s='<path stroke-width="1.2" d="M4 30 V4 H30"/>';return e>.5&&(s+='<path stroke-width="1" d="M10 22 V10 H22"/>'),{divider:we(200,24,i),mark:we(24,24,r),corner:we(48,48,s)}}function Ad(t){let e=t.family;if(!Ss.includes(e))throw new Error(`Unknown ornament family "${t.family}"`);if(e==="none"||t.amount<=0&&!t.places)return null;let o=bm(t.seed),n=Math.min(1,Math.max(0,t.ornate??.5)),r=e==="botanical"?wm(o,n):e==="celestial"?vm(o,n):e==="deco"?ym(o,n):xm(o,n);return{...r,corner:km(r.corner)}}function km(t){return t.replace(/stroke-width="([\d.]+)"/g,(e,o)=>`stroke-width="${ht(Number(o)*1.9)}"`)}var Cm=["forums","posts","profile","topics","members","stats"];function tr(t){let e={header:!1,headings:!1,posts:!1,marks:!1,corners:[]};if(t.family==="none")return e;if(t.places)return t.places;if(t.amount<=0)return e;let o=Sm(t.amount);return{header:!0,headings:!0,posts:!0,marks:o!=="light",corners:o==="heavy"?[...Cm]:[]}}function Md(t){let e=[];for(let o of["header","headings","posts","marks"])t[o]&&e.push(`mw-orn-${o}`);return t.corners.length&&e.push("mw-orn-corners",...t.corners.map(o=>`mw-orn-corners-${o}`)),e}function Sm(t){return t<=0?"none":t<.4?"light":t<.75?"medium":"heavy"}var Lm=/^<svg xmlns="http:\/\/www\.w3\.org\/2000\/svg"[^>]*>(?:<(?:path|circle|polygon|line|rect)\b[^<>]*\/>)*<\/svg>$/;function Td(t,e){return Lm.test(e)?e.length>6e3?`${t} ornament is too large`:null:`${t} ornament uses elements outside the shape grammar`}function ei(t){return`url("data:image/svg+xml,${encodeURIComponent(t).replace(/'/g,"%27").replace(/"/g,"%22")}")`}function Em(t,e,o){let n=e.modifiers??{};for(let i of Object.keys(o))if(!(i in n))throw new Error(`${e.id} has no option "${i}"`);let r=e.bodyClass?[e.bodyClass]:[];for(let[i,s]of Object.entries(n)){let a=o[i]??s.default;if(!s.values.includes(a))throw new Error(`${e.id} option "${i}" must be one of ${s.values.join(", ")}, not ${String(a)}`);r.push(`mw-${t.toLowerCase()}-${i}-${String(a)}`)}return r}function Rd(t,e,o){return(t.parts.navigation.modifiers.place??e.modifiers?.place?.default??"above")==="below"?{navigation:"","navigation-below":o}:{navigation:o,"navigation-below":""}}var $m=["above","under","left","right","footer"];function _d(t){let e=Object.fromEntries($m.map(n=>[`zone-${n}`,""]));return{header:t.replace(/<!--mw-zone:(above|under|left|right|footer)-->([\s\S]*?)<!--\/mw-zone-->/g,(n,r,i)=>(/^\s*<(\w+)[^>]*>\s*<\/\1>\s*$/.test(i)||(e[`zone-${r}`]+=i),"")),...e}}function Am(t){let e=t.tokens.toggle??{spot:"corner",look:"icon"},o=JSON.stringify({spot:e.spot,look:e.look,light:e.custom?.light??"",dark:e.custom?.dark??""});return JSON.stringify(o).slice(1,-1).replace(/</g,"\\u003c")}function Od(t,e,o){let n=[],r=Tt.flatMap(T=>Em(T,e[T].manifest,t.parts[T].modifiers));for(let T of Tt)r.push(`mw-part-${T}-${t.parts[T].part.split(".").pop()}`);let i=t.tokens.forumImages,s=i.style==="auto"?e.index.manifest.forumImageDefault??"banner":i.style,a={none:"wide",thumbnail:"square",banner:"wide",tile:"landscape"},l=i.place==="auto"||!i.place?e.index.manifest.forumImagePlace??"auto":i.place,c=l==="left"||l==="right"||l==="alternate",d=i.shape==="auto"?c&&s!=="thumbnail"?"landscape":a[s]:i.shape;r.push(`mw-forumimg-${s}`,`mw-forumimg-shape-${d}`,`mw-forumimg-focus-${i.focus}`,`mw-forumimg-place-${l}`);let u=t.tokens.ornament,p=Ad(u);p&&r.push(`mw-ornament-${u.family}`,...Md(tr(u)));for(let[T,N]of Object.entries(p??{})){let M=Td(T,N);M&&n.push({check:"ornament",message:M})}let f=p?`:root {
  --orn-divider: ${ei(p.divider)};
  --orn-mark: ${ei(p.mark)};
  --orn-corner: ${ei(p.corner)};
}
`:`:root {
  --orn-divider: none;
  --orn-mark: none;
  --orn-corner: none;
}
`,g=t.tokens.themes,b={"theme-init":o.themeInit.trim(),"fonts-href":$d(t),"body-class":r.join(" "),"theme-toggle":g.light&&g.dark?"yes":"",phonebar:(t.parts.navigation.modifiers.phonebar??e.navigation.manifest.modifiers?.phonebar?.default)===!0?"yes":"","base-script":Io(o.baseJs,t,{"default-theme":g.defaultTheme,"toggle-config":Am(t)}).trim(),"native-script":o.nativeJs.trim()};return{css:[Ed(t),o.css.base,o.css.extra,o.css.native,o.css.frames,o.css.subforums,o.css.stock,f+o.css.ornament,...Tt.map(T=>e[T].css)].join(`
`),bodyClasses:r,raw:b,issues:n}}var Do={cols:12,gapX:8,gapY:6,place:{}},oi=(t,e,o,n)=>{let r=Math.round(Number(t));return Number.isFinite(r)?Math.max(e,Math.min(o,r)):n},zd=t=>Je.includes(t)?t:void 0;function ni(t,e){if(!t)return null;let o=oi(t.c,1,e,0);if(!o)return null;let n={c:o,w:oi(t.w,1,e-o+1,1),r:oi(t.r,1,Yt,1),h:oi(t.h,1,Yt,1)},r=zd(t.x),i=zd(t.y);return r&&(n.x=r),i&&(n.y=i),n}var wn=(t,e)=>t.c<e.c+e.w&&e.c<t.c+t.w&&t.r<e.r+e.h&&e.r<t.r+t.h,Ls=t=>t.reduce((e,o)=>Math.max(e,o.r+o.h-1),0);function Pd(t,e,o=!1){let n=`--mw-cols:${t.cols};--mw-rows:${t.rows};--mw-gx:${t.gapX}px;--mw-gy:${t.gapY}px;--mw-rmin:${t.rowMin}px${Tm(t)}`;return`<div class="mw-grid${t.fill?" mw-grid-fill":""}${o?" mw-grid-plain":""}"${e?` data-mw-grid="${e}"`:""} style="${n}">`}var Mm=40;function Tm(t){if(t.fill)return"";let e=Ls(t.cells),o=new Set;for(let i of t.cells)for(let s=i.r;s<i.r+i.h;s++)o.add(s);let n=[],r=!1;for(let i=1;i<=e;i++)o.has(i)?n.push("minmax(var(--mw-rmin, 0px), auto)"):(n.push(`${Math.max(Mm,t.rowMin)}px`),r=!0);return r?`;--mw-trows:${n.join(" ")}`:""}function Fd(t){return{attrs:`data-mw-cell${t.x?` data-mw-x="${t.x}"`:""}${t.y?` data-mw-y="${t.y}"`:""}`,style:`--mw-c:${t.c};--mw-w:${t.w};--mw-r:${t.r};--mw-h:${t.h}`}}var Es=/^[a-z][a-z0-9-]{0,31}$/,$s=/^c\d+$/,He=t=>typeof t=="string"?t:t.kind,Pt=t=>typeof t=="string",Rm=t=>fn.includes(t);function er(t,e){return e==="wrapper"&&(t==="header"||t==="navigation")?"wrapper":`${t}:${e}`}var ri=(t,e)=>t.r-e.r||t.c-e.c,_m=t=>t.reduce((e,o)=>Math.max(e,o.r+o.h-1),0);function No(t){let e={cols:t.cols,gapX:t.gapX??12,gapY:t.gapY??8,rowMin:t.rowMin??0};return t.rows&&(e.rows=t.rows),e}function vn(t,e,o,n=r=>r.cell){let r=[],i=[];t.forEach((s,a)=>{let l=n(s,a),c=ni(l!==void 0?l:o[He(s.entry)],e);c&&!r.some(d=>wn(d.cell,c))?r.push({...s,cell:c}):i.push(s)});for(let s of i){let a=_m(r.map(l=>l.cell))+1;a>Yt||r.push({...s,cell:{c:1,w:e,r:a,h:1}})}return r.sort((s,a)=>ri(s.cell,a.cell))}function Qe(t){let e=t.default.map(o=>({id:o,entry:o}));return t.grid?{pieces:vn(e,t.grid.cols,t.grid.place,()=>{}),grid:No(t.grid)}:{pieces:e}}function Ho(t,e,o){return t.slots?.[o]??Qe(e)}function Ee(t,e){let o=new Map;for(let n of Tt){let r=t[n],i=r&&e.parts[r.part];if(!(!r||!i))for(let[s,a]of Object.entries(i.slots)){let l=er(n,a.template),c=o.get(l)??[];c.push({section:n,slot:s,def:a,arrangement:Ho(r,a,s)}),o.set(l,c)}}return o}function Om(t){let e=new Map;for(let o of t)for(let n of o.def.default)e.set(n,(e.get(n)??0)+1);return e}function Id(t){let e=0;for(let o of t){let n=/^c(\d+)$/.exec(o.id);n&&(e=Math.max(e,Number(n[1])))}return`c${e+1}`}var fo=t=>t.flatMap(e=>[...e.arrangement.pieces,...e.arrangement.held??[]]);function ii(t,e,o){let n=[];for(let r of Tt){let i=t[r];if(!i)continue;let s=e.parts[i.part];if(!s){n.push(`${r}: unknown part ${i.part}`);continue}s.section!==r&&n.push(`${r}: ${i.part} is a ${s.section} part`);for(let a of Object.keys(i.slots??{}))s.slots[a]||n.push(`${i.part} has no slot "${a}"`)}for(let[r,i]of Ee(t,e))o&&!o.has(r)||n.push(...zm(r,i));return n}function zm(t,e){let o=[],n=Om(e),r=new Map,i=new Set;for(let{section:s,slot:a,def:l,arrangement:c}of e){let d=`${s}/${a}`,u=c.held??[],p=[...c.pieces,...u];p.length>oe&&o.push(`${d}: more than ${oe} pieces`);let f=new Set;for(let g of p){let b=He(g.entry);l.kinds.includes(b)||o.push(`${d}: does not take "${b}"`),Pt(g.entry)?(Rm(b)&&o.push(`${d}: "${b}" needs its settings`),(g.id!==b||!Es.test(g.id))&&o.push(`${d}: piece "${b}" has id "${g.id}"`),r.set(b,(r.get(b)??0)+1)):($s.test(g.id)||o.push(`${d}: buyer-made piece has id "${g.id}"`),i.has(g.id)&&o.push(`${t}: id "${g.id}" is used twice`),i.add(g.id),g.settings&&o.push(`${d}: "${g.id}" takes no settings`)),f.has(g.id)&&o.push(`${d}: id "${g.id}" is used twice`),f.add(g.id)}if(c.grid){let g=c.grid;g.cols>=1&&g.cols<=ho||o.push(`${d}: ${g.cols} columns`),g.rows!==void 0&&!(g.rows>=1&&g.rows<=Yt)&&o.push(`${d}: ${g.rows} rows`),g.gapX>=0&&g.gapX<=gn&&g.gapY>=0&&g.gapY<=gn||o.push(`${d}: gaps out of range`),g.rowMin>=0&&g.rowMin<=Xr||o.push(`${d}: row height out of range`),c.pieces.forEach((b,_)=>{let T=b.cell;if(!T)return o.push(`${d}: "${b.id}" has no cell`);(T.c<1||T.w<1||T.c+T.w-1>g.cols||T.r<1||T.h<1||T.r+T.h-1>Yt)&&o.push(`${d}: "${b.id}" sits outside the grid`),c.pieces.slice(0,_).forEach(M=>{M.cell&&wn(M.cell,T)&&o.push(`${d}: "${M.id}" and "${b.id}" overlap`)});let N=c.pieces[_-1]?.cell;N&&ri(N,T)>0&&o.push(`${d}: pieces are not in reading order`)});for(let b of u)b.cell&&o.push(`${d}: waiting piece "${b.id}" has a cell`)}else{for(let g of c.pieces)g.cell&&o.push(`${d}: "${g.id}" has a cell in a flow spot`);c.held&&o.push(`${d}: a flow spot has waiting pieces`)}}for(let[s,a]of r)a>Math.max(1,n.get(s)??0)&&o.push(`${t}: "${s}" shows ${a} times`);return o}function Bd(t){let e=Object.fromEntries(Object.entries(t.blocks).filter(o=>typeof o[1]=="string"));return{label:t.label,template:t.template,kinds:Object.keys(e),blocks:e,default:[...t.default],axis:t.axis??"column",...t.grid?{grid:t.grid}:{}}}var Dd=(t,e)=>e.length&&t.wrap?`${t.wrap[0]}${e.join(`
`)}${t.wrap[1]}`:e.join(`
`),Nd=t=>typeof t=="string"?t:t.kind;function Pm(t,e){return t.replace(/<([a-zA-Z][\w-]*)/,o=>`${o} ${e}`)}function Hd(t,e,o,n){let r=(s,a)=>{let l=o(s);return t.template==="wrapper"&&(l=Pc(l,Nd(s.entry))),a&&(l=a(l)),n&&(l=Pm(l,`data-mw-piece="${n}/${s.id}" data-mw-kind="${Nd(s.entry)}"`)),l};if(e.grid){if(!e.pieces.length&&!n)return"";let s=e.grid,a=t.grid??Do,l=e.pieces.map(u=>u.cell),c={cols:s.cols,rows:Math.max(s.rows??1,Ls(l)),fill:!!a.fill&&!!t.grid,gapX:s.gapX,gapY:s.gapY,rowMin:s.rowMin,cells:l},d=e.pieces.map(u=>r(u,p=>{let{attrs:f,style:g}=Fd(u.cell);return Fm(p,f,g)}));return Dd(t,[`${Pd(c,n,!t.grid)}
${d.join(`
`)}
</div>`])}if(n&&!e.pieces.length)return`<mw-drop data-mw-slot="${n}"></mw-drop>`;let i=e.pieces.map(s=>r(s));return Dd(t,n&&i.length?[`<!--mw-slot ${n}-->`,...i,"<!--/mw-slot-->"]:i)}function Fm(t,e,o){let n=/<([a-zA-Z][\w-]*)((?:\s+[^>]*?)?)(\/?)>/.exec(t);if(!n)return t;let r=/\sstyle="([^"]*)"/.exec(n[2]),i=r?n[2].replace(r[0],""):n[2],s=r?`${o};${r[1]}`:o;return t.slice(0,n.index)+`<${n[1]} ${e} style="${s}"${i}${n[3]}>`+t.slice(n.index+n[0].length)}var Vd=/\{\{label:(\w+)\|([^}]*)\}\}/g,Im=/\{\{#if field:(\w+)\}\}((?:(?!\{\{#if|\{\{\/if\}\})[\s\S])*?)\{\{\/if\}\}/g;function Bm(t){return[...t.matchAll(Vd)].map(e=>({role:e[1],label:e[2]}))}function jd(t,e,o){let n=new Set(e.map(r=>r.role));for(let r of[...o.hide??[],...Object.keys(o.labels??{})])if(!n.has(r))throw new Error(`${t} has no fact "${r}"`);for(let r of Object.values(o.labels??{}))if(!Ye(r))throw new Error(`${t}: bad words for a fact`);if(e.length&&e.every(r=>o.hide?.includes(r.role)))throw new Error(`${t} hides every fact. Take the piece out instead.`)}function Dm(t,e){let o=new Set(e?.hide??[]);return t.replace(Im,(n,r)=>o.has(r)&&n.includes(`{{label:${r}|`)?"":n).replace(Vd,(n,r,i)=>e?.labels?.[r]!==void 0?mo(e.labels[r]):i)}function Nm(t,e){let o=new Set(e?.hide??[]);return t.replace(/<mw-f k="(\w+)">([\s\S]*?)<\/mw-f>/g,(n,r,i)=>o.has(r)?"":i).replace(/<mw-l k="(\w+)">([\s\S]*?)<\/mw-l>/g,(n,r,i)=>e?.labels?.[r]!==void 0?mo(e.labels[r]):i)}var si=t=>typeof t=="string"?t:t.kind,Hm=t=>fn.includes(t),Vm={fact:"fact",link:"link"},Ud=t=>typeof t=="string"||t.kind==="text"?void 0:t.style;function As(t,e){let o=si(e);return Ud(e)?Vm[o]:t.blocks[o]}var jm=t=>Ud(t)?`${si(t)}-styled`:si(t);function Um(t){if(typeof t=="string")throw new Error(`"${t}" needs its settings`);if(t.kind==="text"){if(!Kr(t.text))throw new Error("Bad words for a text piece");return}if(!Ye(t.label))throw new Error(`Bad label for a ${t.kind}`);if(t.kind==="fact"&&!(Number.isInteger(t.field)&&t.field>=1&&t.field<=Jc))throw new Error(`Bad field number ${String(t.field)}`);if(t.kind==="link"&&!Zr(t.href))throw new Error("Bad link address");let e=t.kind==="fact"?qr:Gr;if(t.style!==void 0&&!Object.hasOwn(e,t.style))throw new Error(`Bad style for a ${t.kind}`)}function Wd(t,e,o){return typeof e=="string"?t:t.replace(/\{\{custom:(\w+)\}\}|<mw-cv k="(\w+)"><\/mw-cv>/g,(n,r,i)=>{let s=r??i;if(e.kind==="text"){if(s==="text")return mo(e.text).replace(/\r?\n/g,"<br>");throw new Error(`{{custom:${s}}} does not fit a text piece`)}if(s==="label")return mo(e.label);if(s==="style")return e.style?` mwb-s-${e.style}`:"";if(s==="href"&&e.kind==="link")return mo(e.href);if(s==="value"&&e.kind==="fact")return`<span class="mw-fv" data-mw-empty>${o(e.field)}</span>`;throw new Error(`{{custom:${s}}} does not fit a ${e.kind}`)})}var Wm=/\{\{slot:([\w-]+)\}\}/g;function ai(t,e){let o=t.slots??{};for(let r of Object.keys(e.slots??{}))if(!(r in o))throw new Error(`${t.id} has no slot "${r}"`);let n={};for(let[r,i]of Object.entries(o)){let s=e.slots?.[r]??Qe(Bd(i));if(s.pieces.length+(s.held?.length??0)>oe)throw new Error(`${t.id} slot "${r}" holds more than ${oe} pieces`);let a=new Set;for(let l of[...s.pieces,...s.held??[]]){let c=si(l.entry);if(!(c in Ne))throw new Error(`Unknown piece "${c}"`);if(!i.blocks[c])throw new Error(`${t.id} slot "${r}" cannot hold "${c}"`);if(Hm(c)){Um(l.entry);continue}if(typeof l.entry!="string")throw new Error(`"${c}" takes no settings`);if(a.has(c))throw new Error(`${t.id} slot "${r}" holds "${c}" twice`);a.add(c)}if(s.grid){for(let l of s.pieces)if(!l.cell)throw new Error(`${t.id} slot "${r}": "${l.id}" has no cell`)}n[r]=s}return n}function qm(t,e,o){let n=t.slots?.[e];if(!n)throw new Error(`${t.id} uses {{slot:${e}}} but part.json has no such slot`);if(n.template!==o)throw new Error(`${t.id} slot "${e}" sits in ${o}, not ${n.template}`);return n}function qd(t,e,o,n,r,i=!1){let s=ai(o,n),a=t,l=new Set;for(;/\{\{slot:/.test(a);)if(a=a.replace(Wm,(d,u)=>{if(l.has(u)&&e!=="wrapper")throw new Error(`${o.id} slot "${u}" shows twice`);return l.add(u),c(u)}),l.size>Object.keys(o.slots??{}).length+1)throw new Error(`${o.id}: slots inside slots go too deep`);return a;function c(d){let u=qm(o,d,e);return Hd(u,s[d],p=>{let f=r(As(u,p.entry));return typeof p.entry!="string"?Wd(f,p.entry,g=>`<!-- |field_${g}| -->`):(p.settings&&jd(`${o.id} slot "${d}" ${p.entry}`,Bm(f),p.settings),Dm(f,p.settings))},i?`${o.section}/${d}`:void 0)}}function Gd(t,e,o,n=!1){if(!t.includes("<mw-slotset"))return t;let r=ai(e,o);return t.replace(/<mw-slotset n="([\w-]+)">([\s\S]*?)<\/mw-slotset>/g,(i,s,a)=>{let l=new Map;for(let f of a.matchAll(/<mw-b k="([\w-]+)">([\s\S]*?)<\/mw-b>/g))l.set(f[1],f[2]);let c=/<mw-fieldvals>([\s\S]*?)<\/mw-fieldvals>/.exec(a)?.[1],d=c?JSON.parse(c):{},u=r[s];if(!u)throw new Error(`${e.id} has no slot "${s}"`);let p=e.slots[s];return Hd(p,u,f=>{let g=l.get(jm(f.entry))??"";return typeof f.entry!="string"?Wd(g,f.entry,b=>d[b]??""):(f.settings&&jd(`${e.id} slot "${s}" ${f.entry}`,[...g.matchAll(/<mw-f k="(\w+)">/g)].map(b=>({role:b[1],label:""})),f.settings),Nm(g,f.settings))},n?`${e.section}/${s}`:void 0)})}function Zd(t,e,o,n){if(!t.slots)return e;let r=ai(t,o),i=new Set;for(let[a,l]of Object.entries(r))for(let c of l.pieces)i.add(As(t.slots[a],c.entry));let s=[...i].sort().map(n).filter(a=>a.trim());return s.length?[e,...s].join(`
`):e}function Kd(t,e,o){let n={...t.fields};if(!t.slots)return n;let r=ai(t,e);for(let[i,s]of Object.entries(r))for(let a of s.pieces){let l=a.entry,c=typeof l=="string"?a.settings:void 0;for(let[d,u]of Object.entries(o(As(t.slots[i],l))??{}))c?.hide?.includes(d)||(n[d]=c?.labels?.[d]?{...u,label:c.labels[d]}:u);typeof l!="string"&&l.kind==="fact"&&(n[`field_${l.field}`]={label:`${l.label} (field ${l.field})`,kind:"text"})}return n}function Xd(t){return Object.values(t.covers??{}).some(e=>e?.fill==="field")}var Yd=t=>t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;");function Jd(t){let e=Fo[t];return e.size==="large"?`<div class='button-large${t==="closed"?" closed":""}'>${e.label}</div>`:`<span class='button-small'>${e.label}</span>`}function Gm(t,e){let o=Fo[t],n=Yd(e?.words?.trim()||o.label),r=e?.emoji?.trim(),i=e&&r&&Ur(r)?e.show:"words";if(i==="words"&&n===o.label)return Jd(t);let s=o.size==="large"?"div":"span",a=[o.size==="large"?"button-large":"button-small",t==="closed"?"closed":"","mw-btn",i==="emoji"?"mw-btn-emoji":""].filter(Boolean).join(" "),l=i==="words"?"":`<span class='mw-btn-icon' aria-hidden='true'>${Yd(r)}</span>`,c=i==="emoji"?`<span class='mw-btn-sr'>${n}</span>`:i==="both"?` <span class='mw-btn-words'>${n}</span>`:n;return`<${s} class='${a}' data-mw-btn='${t}'>${l}${c}</${s}>`}function Qd(t,e){if(!e)return t;for(let o of jr){let n=Gm(o,e[o]),r=Jd(o);n!==r&&(t=Zm(t,r,n))}return t}function Zm(t,e,o){return t.split(e).join(o).split(e.replace(/'/g,'"')).join(o)}var Km=/ ?data-mw-el="([^"]*)"(?=\s*\/?>)/g;function tp(t,e){return e==="all"?t:t.replace(Km,(o,n)=>e.has(n)?o:"")}function ep(t,e,o,n={}){let r={};for(let f of Tt){let g=t.parts[f].part,b=e.parts[g];if(!b)throw new Error(`Preview data for ${g} is not loaded`);if(b.manifest.section!==f)throw new Error(`${g} is a ${b.manifest.section} part, not ${f}`);r[f]=b}let i=Object.fromEntries(Tt.map(f=>{let g=r[f];return[f,{manifest:g.manifest,css:Zd(g.manifest,g.css,t.parts[f],b=>g.blocks[b]?.css??"")}]})),s=Od(t,i,{...e.base,wrapper:""}),a=f=>r[f].pages[o],l={...e.page.cores,"core-CSS":`<style>
${s.css}
</style>`},c=f=>{let g=Tt.find(N=>r[N].manifest.slot===f),b=g?a(g):void 0,_=b?.wrapper;if(!g||!_)return"";let T=r[g];return Io(qd(_,"wrapper",T.manifest,t.parts[g],N=>b.blocks?.[N]??T.blocks[N]?.html??"",n.markPieces),t,l)},d=Tt.map(f=>{let g=a(f)?.crumbs;return g?Io(g,t,l):""}).join(""),u=e.page.board.replace(/<mw-region s="(\w+)" i="(\d+)"><\/mw-region>/g,(f,g,b)=>{let _=a(g),T=_?.regions[Number(b)];if(T===void 0)throw new Error(`${r[g].manifest.id} has no region ${b} on the ${o} page`);let N=g;return Io(Gd(T,r[N].manifest,t.parts[N],n.markPieces),t,_.values)}),p=Io(e.page.shell,t,{...s.raw,...l,"core-BOARD":u,..._d(c("header")),...Rd(t,r.navigation.manifest,c("navigation")),crumbs:d,"license-comment":""});return p=tp(p,n.inspect?"all":Cd(t)),t.tokens.menuIcons||(p=Fc(p)),p=Qd(p,t.tokens.buttons),n.theme&&(p=p.replace("<html",`<html data-theme="${n.theme}"`)),{html:p,issues:s.issues}}var op="A-Za-z0-9_-",Ms=/(\sclass\s*=\s*)(["'])([^"']*)\2/gi,li=/(<style\b[^>]*>)([\s\S]*?)(<\/style>)/gi;function np(t,e){return t.replace(/\/\*[\s\S]*?\*\/|url\([^)]*\)|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\.(-?[A-Za-z_][A-Za-z0-9_-]*)/g,(o,n)=>n?`.${e(n)}`:o)}function rp(t,e=Math.random){let o=new Set;for(let p of t.matchAll(Ms))for(let f of p[3].split(/\s+/))f&&o.add(f);let n=new Set,r=[];for(let p of t.matchAll(li)){np(p[2],f=>(n.add(f),f));for(let f of p[2].matchAll(/\[class\s*[*^$|~]?=\s*["']?([^"'\]]+)["']?\s*\]/g))r.push(f[1])}let i=t.replace(li,"").replace(Ms," "),s=p=>new RegExp(`(^|[^${op}])${p.replace(/[-]/g,"\\-")}($|[^${op}])`).test(i),a={},l=new Map,c=new Set([...o,...n]);for(let p of o){if(!n.has(p)||/^\d/.test(p)||r.some(g=>p.includes(g))||s(p))continue;let f;do f="x"+Math.floor(e()*36**5).toString(36).padStart(5,"0");while(c.has(f));c.add(f),l.set(p,f),a[f]=p}let d=p=>l.get(p)??p;return{html:t.replace(Ms,(p,f,g,b)=>`${f}${g}${b.split(/(\s+)/).map(d).join("")}${g}`).replace(li,(p,f,g,b)=>f+np(g,d)+b),map:a}}function ip(t){return t.replace(li,(e,o,n,r)=>{let i=n.replace(/\/\*[\s\S]*?\*\/|url\([^)]*\)|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'/g,s=>s.startsWith("/*")?"":s);return o+i.replace(/\n\s*\n+/g,`
`).trim()+r})}function ci(t){return t.split(/[:(]/)[0].trim()}var Ts=t=>t.toLowerCase().replace(/[’']s\b/g,"").split(/[^a-z0-9]+/).filter(e=>e&&!["the","a","an","of","link","full","web","address","text","long"].includes(e));function Xm(t,e,o){let n=Ts(o);if(!n.length)return 0;let r=[Ts(ci(e)),Ts(t.replace(/([a-z])([A-Z])/g,"$1 $2"))],i=0;for(let s of r){if(!s.length)continue;if(s.join(" ")===n.join(" "))return 1;let a=s.filter(l=>n.includes(l)).length;i=Math.max(i,a/Math.max(s.length,n.length))}return i}function sp(t,e,o={}){let n={},r=new Set;for(let[s,a]of Object.entries(o))s in t&&(n[s]=a,r.add(a));let i=[];for(let[s,a]of Object.entries(t))if(!(s in n||s.startsWith("field_")))for(let l of e){let c=Xm(s,a.label,l.name);c>=.5&&i.push({role:s,id:l.id,s:c})}i.sort((s,a)=>a.s-s.s);for(let s of i)s.role in n||r.has(s.id)||(n[s.role]=s.id,r.add(s.id));return n}function ap(){try{return(JSON.parse(localStorage.getItem("musewith-brief")??"{}").board?.fields??[]).flatMap(e=>Number.isInteger(e.id)&&e.id>0&&e.id<1e3?[{id:e.id,name:typeof e.name=="string"?e.name.slice(0,60):""}]:[])}catch{return[]}}var Ym={text:"A short answer, one line",long:"Long text, several paragraphs",url:"A full web address, starting with https://"};function lp(t,e){return Object.entries(t).map(([o,n])=>{let r=o.match(/^field_(\d+)$/),i=r?n.label.replace(/\s*\(field \d+\)$/,""):n.label.split(/[:(]/)[0].trim(),s=n.label.indexOf(":"),a=r||s<0?"":n.label.slice(s+1).trim();return{role:o,name:i,about:a?a.charAt(0).toUpperCase()+a.slice(1):"",answer:Ym[n.kind],field:r?Number(r[1]):e[o]??null}})}var or=t=>t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");function cp(t,e){let o=e.filter(i=>i.field!==null),n=e.filter(i=>i.field===null),r=i=>`<li><h3>${or(i.name)}${i.field!==null?` <span class="num">field ${i.field}</span>`:""}</h3>${i.about?`<p>${or(i.about)}</p>`:""}<p class="kind">${or(i.answer)}</p></li>`;return`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${or(t)}: field sheet</title>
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
<h1>${or(t)}: field sheet</h1>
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
`}var ve=4.5,dp=12,Rs=[["text","background"],["text","surface"],["text","card"],["textMuted","background"],["textMuted","surface"],["link","background"],["link","surface"],["onAccent","accent"],["text","panel"]];function rr(t,e){let o=t.tokens.themes[e];if(!o)return null;let n=t.tokens.panelOpacity[e];return{...o,panel:ro(o.background,o.panel??o.surface,n.panel),card:ro(o.background,o.card??o.surfaceAlt,n.card)}}function pp(t){let e=[];for(let o of["light","dark"]){let n=rr(t,o);if(!n)continue;for(let[i,s]of Rs){let a=_t(n[i],n[s]);a<ve&&e.push({check:"contrast",severity:"advice",message:`${o} theme: ${i} on ${s} is ${a.toFixed(2)}:1, needs ${ve}:1`})}let r=t.tokens.backdrop?.kind==="gradient"?t.tokens.backdrop.gradient?.[o]:void 0;if(r){let i=be(r);i.forEach((s,a)=>{let l=a===0?"start":a===i.length-1?"end":`color ${a+1}`,c=_t(n.text,s.color);c<ve&&e.push({check:"contrast",severity:"advice",message:`${o} theme: text on the gradient's ${l} ${l.startsWith("color")?"":"color "}is ${c.toFixed(2)}:1, needs ${ve}:1`.replace("  "," ")})})}for(let[i,s]of Object.entries(t.tokens.groupColors)){let a=typeof s=="string"?s:s[o];for(let l of["background","surface"]){let c=_t(a,n[l]);c<ve&&e.push({check:"contrast",severity:"advice",message:`${o} theme: group ${i} color on ${l} is ${c.toFixed(2)}:1, needs ${ve}:1`})}}for(let i of t.tokens.prefixes){let s=_t(i.color,n.surface);s<ve&&e.push({check:"contrast",severity:"advice",message:`${o} theme: prefix "${i.label}" on surface is ${s.toFixed(2)}:1, needs ${ve}:1`})}}return e.push(...Jm(t)),e}function nr(t,e,o){if(!e)return null;if(typeof e!="string")return e[o];let n=rr(t,o);return!n||e==="transparent"?null:e==="borderStrong"?n.borderStrong??ro(n.border,n.text,.5):n[e]??null}function _s(t,e,o,n){let r=t.tokens.elements?.[e];if(!r||r.hide||!t.tokens.themes[o]||!r.color&&!r.background&&!r.gradient&&!r.textGradient)return null;let i=r.gradient?be(r.gradient).map(l=>l.color):r.background?[nr(t,r.background,o)]:[],s=i.length&&i.every(Boolean)?i:n?.behind?[n.behind]:[];if(!s.length)return null;if(r.textGradient){let l=be(r.textGradient).map(c=>({fg:c.color,ratio:Math.min(...s.map(d=>_t(c.color,d)))})).sort((c,d)=>c.ratio-d.ratio)[0];return{ratio:l.ratio,fg:l.fg,bgs:s,letters:!0}}let a=r.color?nr(t,r.color,o):n?.color||rr(t,o).text;return a?{ratio:Math.min(...s.map(l=>_t(a,l))),fg:a,bgs:s}:null}function Jm(t){let e=[];for(let o of["light","dark"])for(let n of Object.keys(t.tokens.elements??{})){let r=_s(t,n,o);r&&r.ratio<ve&&e.push({check:"contrast",severity:"advice",message:`${o} theme: element ${n} text on its fill is ${r.ratio.toFixed(2)}:1, needs ${ve}:1`})}return e}function Qm(t){let e=t.tokens.typography;return e.baseSizePx/e.scaleRatio}function up(t){let e=Qm(t);return e+1e-9<dp?[{check:"font-floor",message:`Smallest text is ${e.toFixed(2)}px, the floor is ${dp}px`}]:[]}var mp=/^#[0-9a-f]{6}$/,tf=t=>mp.test(t);function di(t){let e=t.trim().toLowerCase();return e.startsWith("#")||(e=`#${e}`),/^#[0-9a-f]{3}$/.test(e)&&(e=`#${e[1]}${e[1]}${e[2]}${e[2]}${e[3]}${e[3]}`),mp.test(e)?e:null}function hp(t){let e=parseInt(t.slice(1),16),o=(e>>16&255)/255,n=(e>>8&255)/255,r=(e&255)/255,i=Math.max(o,n,r),s=i-Math.min(o,n,r),a=0;return s&&(i===o?a=(n-r)/s%6:i===n?a=(r-o)/s+2:a=(o-n)/s+4,a*=60,a<0&&(a+=360)),{h:a,s:i?s/i:0,v:i}}function pi(t,e,o){let n=r=>{let i=(r+t/60)%6;return Math.round((o-o*e*Math.max(0,Math.min(i,4-i,1)))*255)};return`#${[n(5),n(3),n(1)].map(r=>r.toString(16).padStart(2,"0")).join("")}`}function ef(t,e=7){let o=tn(t);return Array.from({length:e},(n,r)=>pr({...o,l:92-77*r/(e-1)}))}function of(){try{let t=localStorage.getItem("musewith-brief"),e=t?JSON.parse(t).palette:[];return Array.isArray(e)?e.filter(o=>typeof o=="string"&&tf(o)).slice(0,12):[]}catch{return[]}}var Dt=(t,e={},o)=>{let n=document.createElement(t);for(let[r,i]of Object.entries(e))n.setAttribute(r,i);return o!==void 0&&(n.textContent=o),n},ui=null;function Vo(t){let e=di(t.value)??"#000000",o=hp(e),n=Dt("div",{class:"cp"}),r=Dt("button",{type:"button",class:"cp-button","aria-expanded":"false","aria-label":`${t.label}: ${e}. Change color`}),i=Dt("span",{class:"cp-chip","aria-hidden":"true"}),s=Dt("span",{class:"cp-code"});r.append(i,s);let a=Dt("div",{class:"cp-panel",role:"group","aria-label":`${t.label} color`});a.hidden=!0,n.append(r,a);let l=Dt("div",{class:"cp-square",role:"slider",tabindex:"0","aria-label":"Shade: left to right is color strength, top to bottom is brightness"}),c=Dt("span",{class:"cp-dot","aria-hidden":"true"});l.append(c);let d=Dt("input",{type:"range",min:"0",max:"359",step:"1",class:"cp-hue","aria-label":"Hue"}),u=Dt("input",{type:"text",class:"cp-hex",maxlength:"7",spellcheck:"false",autocomplete:"off","aria-label":"Hex code"}),p=Dt("div",{class:"cp-tools"});p.append(u);let f=window.EyeDropper;if(f){let W=Dt("button",{type:"button",class:"cp-small"},"Pick from screen");W.addEventListener("click",()=>{new f().open().then(Y=>{let G=di(Y.sRGBHex);G&&O(G)}).catch(()=>{})}),p.append(W)}let g=Dt("div",{class:"cp-swatches",role:"list","aria-label":"Lighter and darker"}),b=Dt("div",{class:"cp-reuse"}),_=Dt("p",{class:"cp-contrast","aria-live":"polite"}),T=Dt("button",{type:"button",class:"cp-small cp-done"},"Done");a.append(l,d,p,Dt("p",{class:"cp-head"},"Lighter and darker"),g,b,_,T);let N=(W,Y)=>{let G=Dt("button",{type:"button",class:"cp-swatch",role:"listitem",title:`${Y} ${W}`,"aria-label":`${Y} ${W}`});return G.style.background=W,W===e&&G.setAttribute("aria-current","true"),G.addEventListener("click",()=>O(W)),G};function M(W=!1){i.style.background=e,s.textContent=e,r.setAttribute("aria-label",`${t.label}: ${e}. Change color`),l.style.background=`linear-gradient(to top, #000, transparent), linear-gradient(to right, #fff, ${pi(o.h,1,1)})`,c.style.left=`${o.s*100}%`,c.style.top=`${(1-o.v)*100}%`,c.style.background=e,l.setAttribute("aria-valuetext",`${Math.round(o.s*100)}% strength, ${Math.round(o.v*100)}% brightness`),W||(d.value=String(Math.round(o.h))),document.activeElement!==u&&(u.value=e),g.replaceChildren(...ef(e).map((G,Ut)=>N(G,Ut<3?"Lighter":Ut>3?"Darker":"Middle")));let Y=t.against?.();if(Y){let G=_t(e,Y.hex);_.textContent=`Against ${Y.label}: ${G.toFixed(1)} to 1. ${G>=4.5?"Easy to read.":G>=3?"Fine for big text only.":"Hard to read."}`,_.className=`cp-contrast ${G>=4.5?"cp-ok":"cp-low"}`}else _.textContent=""}function O(W,Y){e=W,o=Y??hp(W),M(!!Y),t.onInput(e)}function ct(){b.replaceChildren();let W=[["Your skin's colors",t.palette?.()??[]],["Your mood colors",of().map(Y=>({label:"Mood color",hex:Y}))]];for(let[Y,G]of W){let Ut=new Set,ie=G.flatMap(St=>{let Ft=di(St.hex);return!Ft||Ut.has(Ft)?[]:(Ut.add(Ft),[{label:St.label,hex:Ft}])});if(!ie.length)continue;let Rt=Dt("div",{class:"cp-swatches",role:"list","aria-label":Y});Rt.append(...ie.map(St=>N(St.hex,St.label))),b.append(Dt("p",{class:"cp-head"},Y),Rt)}}let dt=W=>{let Y=l.getBoundingClientRect(),G=Math.min(1,Math.max(0,(W.clientX-Y.left)/Y.width)),Ut=1-Math.min(1,Math.max(0,(W.clientY-Y.top)/Y.height)),ie={h:o.h,s:G,v:Ut};O(pi(ie.h,G,Ut),ie)};l.addEventListener("pointerdown",W=>{l.setPointerCapture(W.pointerId),dt(W)}),l.addEventListener("pointermove",W=>{l.hasPointerCapture(W.pointerId)&&dt(W)}),l.addEventListener("keydown",W=>{let Y=W.shiftKey?.1:.02,G={...o};if(W.key==="ArrowLeft")G.s=Math.max(0,G.s-Y);else if(W.key==="ArrowRight")G.s=Math.min(1,G.s+Y);else if(W.key==="ArrowUp")G.v=Math.min(1,G.v+Y);else if(W.key==="ArrowDown")G.v=Math.max(0,G.v-Y);else return;W.preventDefault(),O(pi(G.h,G.s,G.v),G)}),d.addEventListener("input",()=>{let W={...o,h:Number(d.value)};O(pi(W.h,W.s,W.v),W)}),u.addEventListener("input",()=>{let W=di(u.value);u.setAttribute("aria-invalid",W?"false":"true"),W&&W!==e&&O(W)}),u.addEventListener("blur",()=>{u.value=e,u.setAttribute("aria-invalid","false")});let kt=()=>{a.hidden=!0,r.setAttribute("aria-expanded","false"),ui===kt&&(ui=null)};return r.addEventListener("click",()=>{if(!a.hidden)return kt();ui?.(),ui=kt,ct(),M(),a.hidden=!1,r.setAttribute("aria-expanded","true"),t.onOpen?.()}),T.addEventListener("click",()=>{kt(),r.focus()}),a.addEventListener("keydown",W=>{W.key==="Escape"&&(kt(),r.focus())}),M(),n}var jo=(t,e,o)=>Math.max(e,Math.min(o,t));function Uo(t,e,o){let n=tn(t);return pr({l:e(n.l),a:n.a*o,b:n.b*o})}function fp(t,e){let o=e==="dark",n=o?.8:.6,r=tn(t.background).l,i=o?jo(100-r,6,16):jo(100-r,92,97),s=d=>Math.abs(tn(d).l-r),a={...t};a.background=Uo(t.background,()=>i,n);for(let d of["surface","panel"]){let u=t[d];u&&(a[d]=Uo(u,()=>o?jo(i+s(u)*1.2,i,26):jo(i+s(u)*1.2,i,100),n))}for(let d of["surfaceAlt","card"]){let u=t[d];u&&(a[d]=Uo(u,()=>o?jo(i+s(u)*1.2,i+3,30):jo(i-s(u)*.4,82,i-3),n))}let l=(d,u)=>p=>jo(100-p,d,u);a.border=Uo(t.border,o?l(22,40):l(72,88),n),t.borderStrong&&(a.borderStrong=Uo(t.borderStrong,o?l(32,58):l(55,78),n)),a.text=Uo(t.text,o?l(82,94):l(8,22),n),a.textMuted=Uo(t.textMuted,o?l(62,76):l(34,48),n);let c=[a.background,a.surface,a.surfaceAlt,a.panel,a.card].filter(d=>!!d);return a.text=en(a.text,c,7),a.textMuted=en(a.textMuted,c,4.5),a.link=en(t.link,c,4.5),a.accent=en(t.accent,[a.background,a.surface],3),a.onAccent=en(t.onAccent,[a.accent],4.5),a}var nf={300:"Light",400:"Regular",500:"Medium",600:"Semibold",700:"Bold",800:"Extra bold",900:"Black"},rf={header:"Header",navigation:"Navigation",index:"Forum index",postRow:"Posts",profile:"Profile",topicList:"Topic list",memberList:"Member list",boardStats:"Board stats"},Wo={skin:"Whole skin",header:"Wrapper: header and menu",index:"Forum rows and stats",topics:"Topic rows",posts:"Post rows and mini profiles",profile:"Profile",members:"Member list rows"},sf={index:"index",topics:"forum",posts:"topic",profile:"profile",members:"members"},gp={header:"header",navigation:"header",index:"index",boardStats:"index",topicList:"topics",postRow:"posts",profile:"profile",memberList:"members"},$e={background:"Page background",surface:"Panels",surfaceAlt:"Boxes",text:"Text",textMuted:"Quiet text",accent:"Accent",onAccent:"Text on accent",link:"Links",border:"Borders",panel:"Large panel tint",card:"Card tint",borderStrong:"Strong lines"},bp=["background","surface","surfaceAlt","text","textMuted","accent","onAccent","link","border"],wp=["panel","card","borderStrong"],af={background:"text",surface:"text",surfaceAlt:"text",panel:"text",card:"text",text:"surface",textMuted:"surface",link:"surface",accent:"onAccent",onAccent:"accent"},lf={text:"text",textMuted:"text",link:"text",onAccent:"text",border:"line",borderStrong:"line"},cf={forums:"Forums",posts:"Posts",profile:"Profile",topics:"Topics",members:"Members",stats:"Stats"},df={above:"Above the header",below:"Under the header",tworows:"Two rows"},ir=t=>t===!0?"On":t===!1?"Off":String(t).replace(/[-_]/g," ").replace(/^./,e=>e.toUpperCase());function E(t,e={},o){let n=document.createElement(t);for(let[r,i]of Object.entries(e))n.setAttribute(r,i);return o!==void 0&&(n.textContent=o),n}function Ct(t,e={},o){let n=document.createElement(t);for(let[r,i]of Object.entries(e))n.setAttribute(r,i);return o!==void 0&&(n.textContent=o),n}var pf=0;function D(t,e,o){let n=E("div",{class:"tune-row"});n.dataset.find=e;let r=o.matches("wa-select, wa-slider, wa-switch")?o:o.querySelector(":scope > wa-select, :scope > wa-slider, :scope > wa-switch");if(r?.tagName==="WA-SWITCH")r.textContent=e;else if(r)r.setAttribute("label",e);else{let i=`tune-${++pf}`;(o.matches("input, select")?o:o.querySelector("input, select")??o).id=i,n.append(E("label",{for:i},e))}return n.append(o),t.append(n),n}var Os="(max-width: 699px)",Jt="__none";function rt(t,e,o){let n=t[0]?.value===""&&t[0].label.endsWith("\u2026")?t[0].label:"",r=Ct("wa-select",{size:"small"});n&&r.setAttribute("placeholder",n);for(let s of n?t.slice(1):t)r.append(Ct("wa-option",{value:s.value||Jt},s.label));return(s=>{let a=s||(n?"":Jt);r.setAttribute("value",a),r.value=a})(e),r.addEventListener("change",()=>o(r.value===Jt?"":r.value)),r}function Lt(t,e,o,n,r,i){let s=E("span",{class:"tune-slider"}),a=Ct("wa-slider",{min:String(t),max:String(e),step:String(o),value:String(n),size:"small"}),l=E("input",{type:"number",min:String(t),max:String(e),step:String(o),class:"tune-num","aria-label":"Type a number"}),c=E("output",{}),d=(String(o).split(".")[1]??"").length,u=p=>{let f=r(p),g=f.match(/^-?[\d.]+\s*([a-z%°]*)$/i);c.textContent=g?g[1]:f};return l.value=String(n),u(n),a.addEventListener("input",()=>{let p=Number(a.value);l.value=String(p),u(p),i(p)}),l.addEventListener("change",()=>{let p=Number(l.value);if(!Number.isFinite(p)||l.value.trim()===""){l.value=String(a.value);return}let f=Number((Math.round((Math.min(e,Math.max(t,p))-t)/o)*o+t).toFixed(d));l.value=String(f),a.value=f,u(f),i(f)}),s.append(a,l,c),s}function yn(t,e){let o=Ct("wa-switch",{size:"small"});return t&&o.setAttribute("checked",""),o.checked=t,o.addEventListener("change",()=>e(o.checked)),o}function sr(t,e,o,n){let r=Ct("wa-button",{size:"small",appearance:"outlined",class:"tune-icon-btn",title:e});return r.append(Ct("wa-icon",{name:t,label:e})),r.disabled=o,r.addEventListener("click",n),r}function xn(t,e,o,n){let r=Ct("wa-details",{class:t,summary:e,appearance:"plain"});return o&&r.setAttribute("open",""),n&&(r.addEventListener("wa-show",i=>i.target===r&&n(!0)),r.addEventListener("wa-hide",i=>i.target===r&&n(!1))),r}function ar(t,e,o,n){let r=E("div",{class:"tune-grad"}),i=E("div",{class:"tune-grad-strip",role:"img","aria-label":"How the gradient looks"});i.style.background=Bo({...e,shape:"linear",angle:90}),r.append(i);let s=(l,c)=>{l.stops=c.map(u=>({color:u.color,at:Math.round(u.at)}));let d=be(l);l.from=d[0].color,l.to=d[d.length-1].color},a=be(e);if(a.forEach((l,c)=>{let d=E("div",{class:"tune-grad-stop"}),u=`Color ${c+1}`;d.append(E("span",{class:"tune-grad-name"},u),Vo({label:u,value:l.color,palette:n,onInput:f=>o(g=>{let b=be(g);b[c].color=f,s(g,b)})}));let p=Lt(0,100,1,l.at,f=>`${Math.round(f)}%`,f=>o(g=>{let b=be(g);b[c].at=f,s(g,b)}));if(p.classList.add("tune-grad-at"),d.append(p),a.length>2){let f=E("button",{type:"button",class:"pv-btn tune-small"},"Remove");f.setAttribute("aria-label",`Remove ${u.toLowerCase()}`),f.addEventListener("click",()=>o(g=>{let b=be(g);b.splice(c,1),s(g,b)},!0)),d.append(f)}r.append(d)}),a.length<Qc){let l=E("button",{type:"button",class:"pv-btn tune-small"},"Add a color");l.addEventListener("click",()=>o(c=>{let d=be(c),u=0;for(let b=1;b<d.length;b++)d[b].at-d[b-1].at>d[u+1].at-d[u].at&&(u=b-1);let p=d[u],f=d[u+1],g=[1,3,5].map(b=>Math.round((parseInt(p.color.slice(b,b+2),16)+parseInt(f.color.slice(b,b+2),16))/2).toString(16).padStart(2,"0"));d.splice(u+1,0,{color:`#${g.join("")}`,at:(p.at+f.at)/2}),s(c,d)},!0)),r.append(l)}D(r,"Shape",rt([{value:"linear",label:"In a line"},{value:"radial",label:"In circles from a point"},{value:"conic",label:"Sweeping around a point"}],e.shape,l=>o(c=>c.shape=l,!0))),e.shape!=="radial"&&D(r,e.shape==="conic"?"Starting angle":"Direction",Lt(0,360,1,e.angle,l=>`${Math.round(l)}\xB0`,l=>o(c=>c.angle=Math.round(l)))),e.shape!=="linear"&&(D(r,"Center, left to right",Lt(0,100,1,e.x??50,l=>`${Math.round(l)}%`,l=>o(c=>c.x=Math.round(l)))),D(r,"Center, top to bottom",Lt(0,100,1,e.y??50,l=>`${Math.round(l)}%`,l=>o(c=>c.y=Math.round(l))))),t.append(r)}function vp(t,e){let o={},n=new Set,r="skin",i="",s=new Set,a=new Set,l=matchMedia("(min-width: 1100px)");l.addEventListener("change",()=>Yo());let c=matchMedia(Os);c.addEventListener("change",()=>Yo());let d=null,u=null,p=null,f=null;function g(y,w,A,C){let S=`${r}:${w}`,$=n.has(S)||!a.has(r)&&!y.querySelector("wa-details.tune-group");$&&n.add(S);let F=xn("tune-group",w,$,R=>R?n.add(S):n.delete(S));return C&&F.append(E("p",{class:"tune-also"},`Also changes: ${C}.`)),A&&F.append(E("p",{class:"tune-note"},A)),y.append(F),F}function b(y,w,A){let C=Ct("wa-select",{size:"small",value:y||Jt});w&&C.append(Ct("wa-option",{value:Jt},typeof w=="string"?w:"Same as body text"));let S=e.fonts.some($=>$.fonts.includes(y??""));y&&!S&&C.append(Ct("wa-option",{value:y},y));for(let $ of e.fonts){C.append(E("small",{},$.label));for(let F of $.fonts)C.append(Ct("wa-option",{value:F},F))}return C.value=y||Jt,C.addEventListener("change",()=>A(C.value===Jt?"":C.value)),C}let _=!1;function T(){if(_)return;_=!0;let y=e.fonts.flatMap(C=>C.fonts),w=[...new Set(y.join(""))].join(""),A=document.createElement("link");A.rel="stylesheet",A.href=`https://fonts.googleapis.com/css2?${y.map(C=>`family=${encodeURIComponent(C).replace(/%20/g,"+")}`).join("&")}&text=${encodeURIComponent(w)}&display=swap`,document.head.append(A)}function N(y,w,A){let C=E("div",{class:"tune-words",role:"toolbar","aria-label":"Words"}),S=Ct("wa-select",{size:"small",value:y.font||Jt,class:"tune-words-font","aria-label":"Font"});S.append(Ct("wa-option",{value:Jt},"The layout's font"));for(let j of e.fonts){S.append(E("small",{},j.label));for(let q of j.fonts){let wt=Ct("wa-option",{value:q},q);wt.style.fontFamily=`"${q}", system-ui, sans-serif`,S.append(wt)}}y.font&&!e.fonts.some(j=>j.fonts.includes(y.font))&&S.append(Ct("wa-option",{value:y.font},y.font)),S.value=y.font||Jt,y.font&&(S.style.fontFamily=`"${y.font}", system-ui, sans-serif`),S.addEventListener("wa-show",T),S.addEventListener("pointerenter",T,{once:!0}),S.addEventListener("focusin",T,{once:!0}),S.addEventListener("change",()=>A(j=>j.font=S.value===Jt?void 0:S.value,!0)),C.append(S);let $=E("div",{class:"tune-words-strip"}),F=(j,q,wt,Nt)=>{let it=Ct("wa-button",{size:"small",appearance:wt?"accent":"outlined",variant:wt?"brand":"neutral",class:"tune-icon-btn",title:q});return it.setAttribute("aria-pressed",String(wt)),it.append(Ct("wa-icon",{name:j,label:q})),it.addEventListener("click",Nt),it},R=Ct("wa-button-group",{label:"Bold, italic, underline"}),L=(y.weight??w.weight)>=600;R.append(F("text-b","Bold",L,()=>A(j=>j.weight=L?400:700,!0)),F("text-italic","Italic",y.italic===!0,()=>A(j=>j.italic=y.italic?void 0:!0,!0)),F("text-underline","Underline",y.underline===!0,()=>A(j=>j.underline=y.underline?void 0:!0,!0))),$.append(R);let k=Ct("wa-select",{size:"small",value:y.case??Jt,class:"tune-words-case","aria-label":"Letters",title:"Letters"});k.append(Ct("wa-option",{value:Jt},"Aa"));for(let[j,q]of Object.entries(sd))k.append(Ct("wa-option",{value:j},q));k.value=y.case??Jt,k.addEventListener("change",()=>A(j=>j.case=k.value===Jt?void 0:k.value,!0)),$.append(k);let z=Ct("wa-button-group",{label:"Line up"});for(let[j,q]of[["left","text-align-left"],["center","text-align-center"],["right","text-align-right"],["justify","text-align-justify"]]){let wt=y.align===j;z.append(F(q,`Line up: ${ad[j]}`,wt,()=>A(Nt=>Nt.align=wt?void 0:j,!0)))}$.append(z);let P=y.size??(Math.round(w.size)||16),V=E("span",{class:"tune-words-size",role:"group","aria-label":"Text size"}),I=E("output",{"aria-live":"polite"},`${P} px`);y.size===void 0&&I.classList.add("tune-unset-out");let Z=j=>A(q=>q.size=Math.min(Yn[1],Math.max(Yn[0],P+j)),!0);if(V.append(sr("minus","Smaller text",P<=Yn[0],()=>Z(-1)),I,sr("plus","Bigger text",P>=Yn[1],()=>Z(1))),$.append(V),C.append($),y.size!==void 0||y.font||y.weight!==void 0||y.italic!==void 0||y.underline!==void 0||y.case||y.align){let j=E("button",{type:"button",class:"tune-link"},"Words back to the layout's own");j.addEventListener("click",()=>A(q=>{for(let wt of["size","font","weight","italic","underline","case","align"])delete q[wt]},!0)),C.append(j)}return C}function M(y,w){let A=E("section",{class:"tune-inspect","aria-label":"The element you picked"}),C=A,S={layout:E("div",{class:"tune-inspect-pane",role:"tabpanel",id:"tune-pane-layout"}),style:E("div",{class:"tune-inspect-pane",role:"tabpanel",id:"tune-pane-style"})},$=n.has("insp-tab:style")||w.phone&&!n.has("insp-tab:layout")?"style":"layout",F=(m,v,B=S.style)=>{let U=`insp:${m}`,X=xn("tune-inspect-group",m,n.has(U)||v&&!n.has(`!${U}`),ot=>{n.delete(ot?`!${U}`:U),n.add(ot?U:`!${U}`)});B.append(X),C=X},R=E("div",{class:"tune-inspect-head"}),L=w.name.indexOf(": "),k=E("div");k.append(E("h3",{},L>0?w.name.slice(0,L):w.name)),L>0&&k.append(E("p",{class:"tune-note tune-inspect-what"},w.name.slice(L+2))),R.append(k);let z=E("button",{type:"button",class:"pv-btn"},"Done");z.addEventListener("click",()=>e.pick?.(null)),R.append(z),C.append(R);let P=E("div",{class:"tune-inspect-tabs",role:"tablist","aria-label":"Settings for it"});for(let[m,v]of[["layout","Layout"],["style","Style"]]){let B=E("button",{type:"button",role:"tab",id:`tune-tab-${m}`,"aria-controls":`tune-pane-${m}`,"aria-selected":String(m===$)},v);B.tabIndex=m===$?0:-1,B.addEventListener("click",()=>{n.delete("insp-tab:layout"),n.delete("insp-tab:style"),n.add(`insp-tab:${m}`);for(let[U,X]of Object.entries(S))X.hidden=U!==m;for(let U of P.querySelectorAll("[role=tab]")){let X=U===B;U.setAttribute("aria-selected",String(X)),U.tabIndex=X?0:-1}}),B.addEventListener("keydown",U=>{if(U.key!=="ArrowLeft"&&U.key!=="ArrowRight")return;let X=P.querySelector(`[role=tab]:not(#${B.id})`);X.click(),X.focus()}),P.append(B)}A.append(P);for(let[m,v]of Object.entries(S))v.setAttribute("aria-labelledby",`tune-tab-${m}`),v.hidden=m!==$,A.append(v);if(C=S.layout,!w.phone&&w.piece){let[m,v,B]=w.piece.split("/"),X=e.parts.find(ot=>ot.id===e.spec().parts[m]?.part)?.slots?.[v];if(X){let ot=E("div",{class:"tune-inspect-place"});ot.append(E("p",{class:"tune-inspect-sub"},`Where it sits in ${X.label.replace(/^The /,"the ")}`)),Y(ot,m,v,X,B);let lt=E("button",{type:"button",class:"tune-link"},`Every piece in ${X.label.replace(/^The /,"the ")}`);lt.addEventListener("click",()=>{let Et=gp[m];Et&&(r=Et),n.add(`${r}:Layout`),Yo(),t.querySelector(".tune-area")?.scrollIntoView({block:"start"})}),ot.append(lt);let pt=e.splitParts?.(w.piece)??[];if(pt.length){let Et=w.piece,gt=E("button",{type:"button",class:"pv-btn"},"Split into pieces");gt.addEventListener("click",()=>e.splitPiece?.(Et)),ot.append(E("p",{class:"tune-note"},`Split it into ${pt.join(", ")}, so each moves on its own.`),gt)}S.layout.append(ot)}}let V=w.address,I=e.spec().tokens.elements?.[V]??{},Z=e.theme(),j=e.spec().tokens.themes[Z],q=(m,v=!1)=>e.change(B=>{let U=B.tokens.elements??={},X=U[V]??={};m(X);for(let ot of Object.keys(X))X[ot]===void 0&&delete X[ot];Object.keys(X).length||delete U[V],Object.keys(U).length||delete B.tokens.elements},v),wt=m=>m===""?void 0:m;D(S.layout,"Hide it",yn(!!I.hide,m=>q(v=>v.hide=m||void 0))),w.phone&&S.layout.append(E("p",{class:"tune-note"},"Moving things needs a tablet or computer."));let Nt=(m,v,B,U)=>{let X=v===void 0?"":typeof v=="string"?v:"own";D(C,m,rt([{value:"",label:"The layout's own"},...Object.entries(Yr).map(([ot,lt])=>({value:ot,label:lt.label})),{value:"own",label:"A color of my own"}],X,ot=>q(lt=>{if(ot==="own"){let pt=/^#[0-9a-f]{6}$/i.test(B)?B.toLowerCase():j.accent;U(lt,{light:pt,dark:pt})}else U(lt,wt(ot))},!0))),v&&typeof v!="string"&&D(C,`${m}, ${Z} theme`,Vo({label:m,value:v[Z],palette:G,onInput:ot=>q(lt=>U(lt,{...v,[Z]:ot}))}))};F("Colors",!1),Nt("Text color",I.color,w.now.color,(m,v)=>m.color=v),Nt("Fill",I.gradient?void 0:I.background,w.now.background,(m,v)=>{m.background=v,delete m.gradient}),D(C,"Gradient fill",yn(!!I.gradient,m=>q(v=>{m?v.gradient={from:j.accent,to:j.surface,angle:135,shape:"linear",stops:[{color:j.accent,at:0},{color:j.surface,at:100}]}:delete v.gradient},!0))),I.gradient&&ar(C,I.gradient,(m,v)=>q(B=>m(B.gradient),v),G);let it=E("div",{class:"tune-warnings","aria-live":"polite"});C.append(it),u=()=>{it.textContent="";let m=e.spec(),v=e.theme(),B=_s(m,V,v,w.seen?.theme===v?w.seen:void 0);if(!B)return;let U=B.ratio.toFixed(2);if(B.ratio>=ve){it.append(E("p",{class:"tune-ok"},`Easy to read: ${U} to 1.`));return}it.append(E("p",{class:"tune-warn-head"},`This text may be hard to read: ${U} to 1. Easy reading starts at 4.5 to 1. A fix is recommended, not required.`));let X=m.tokens.elements?.[V]??{},ot=v==="light"?"dark":"light",lt=(Vt,Zt)=>{let Re=m.tokens.themes[ot]?nr(m,Vt,ot):null;return v==="light"?{light:Zt,dark:Re??Zt}:{light:Re??Zt,dark:Zt}},pt=E("div",{class:"tune-choices",role:"group","aria-label":"Ways to make it easier to read"}),Et=new Set,gt=(Vt,Zt,Re,En)=>{if(!Zt||Et.has(Vt+Zt+Re))return;Et.add(Vt+Zt+Re);let $n=E("button",{type:"button",class:"tune-choice"}),Ai=E("span",{class:"tune-sample","aria-hidden":"true"},"Aa");Ai.style.color=Zt,Ai.style.background=Re,$n.append(Ai,E("span",{},Vt)),$n.addEventListener("click",()=>q(En,!0)),pt.append($n)},Mt=B.bgs[0],fe=B.bgs.every(Vt=>_t(Vt,"#000000")<_t(Vt,"#ffffff"));if(B.letters){it.append(E("p",{class:"tune-note"},"The hardest part is the gradient color "+B.fg+". Move that color in Text effects, or keep it as it is."));return}for(let[Vt,Zt,Re]of[["Darker text","#000000",4.5],["Lighter text","#ffffff",4.5],["Extra clear text",fe?"#ffffff":"#000000",7]]){let En=yo(B.fg,B.bgs,Zt,Re);En&&gt(Vt,En,Mt,$n=>$n.color=lt(X.color,En))}let xe=!X.gradient&&X.background?nr(m,X.background,v):null;if(xe){let Vt=_t(B.fg,"#000000")<_t(B.fg,"#ffffff"),Zt=yo(xe,[B.fg],Vt?"#ffffff":"#000000");Zt&&gt(Vt?"Lighter fill":"Darker fill",B.fg,Zt,Re=>Re.background=lt(X.background,Zt))}pt.childElementCount&&(it.append(E("p",{class:"tune-note"},"Pick one, or keep your colors as they are.")),it.append(pt))},u(),F("Words",!w.now.pic),S.style.prepend(C),C.append(N(I,w.now,q));let ae=(m,v,B,U,X,ot,lt)=>{let pt=I[v]??Math.min(U,Math.max(B,Math.round(ot/X)*X)),Et=D(C,m,Lt(B,U,X,pt,lt,gt=>{Et.classList.remove("tune-unset"),q(Mt=>Mt[v]=gt)}));if(I[v]===void 0)Et.classList.add("tune-unset");else{let gt=E("button",{type:"button",class:"tune-link"},"Use the layout's own");gt.addEventListener("click",()=>q(Mt=>delete Mt[v],!0)),Et.append(gt)}},Ln=xn("tune-inspect-group tune-more","More word settings",n.has("insp:more"),m=>m?n.add("insp:more"):n.delete("insp:more"));C.append(Ln);let no=C;C=Ln,D(C,"Weight",rt([{value:"",label:"The layout's own"},...[300,400,500,600,700,800,900].map(m=>({value:String(m),label:nf[m]??String(m)}))],I.weight?String(I.weight):"",m=>q(v=>v.weight=m?Number(m):void 0))),ae("Letter spacing","spacing",-2,20,.5,w.now.spacing,m=>`${m} px`),ae("Line height","lineHeight",.8,3,.05,w.now.lineHeight||1.4,m=>`${m}\xD7`),C=no;let je=xn("tune-inspect-group tune-more","Text effects",n.has("insp:fx")||!!(I.textGradient||I.stroke||I.textShadow),m=>m?n.add("insp:fx"):n.delete("insp:fx"));C.append(je),C=je,D(C,"Gradient letters",yn(!!I.textGradient,m=>q(v=>{m?v.textGradient={from:j.accent,to:j.text,angle:90,shape:"linear",stops:[{color:j.accent,at:0},{color:j.text,at:100}]}:delete v.textGradient},!0))),I.textGradient&&(C.append(E("p",{class:"tune-note"},"Check it in both themes. Every color of the gradient has to read well on what sits behind it.")),ar(C,I.textGradient,(m,v)=>q(B=>m(B.textGradient),v),G));let wo=I.stroke?.width??0;if(D(C,"Outline",Lt(0,pd,.5,wo,m=>m?`${m} px`:"None",m=>q(v=>{m?v.stroke={width:m,color:v.stroke?.color??"text"}:delete v.stroke},!!m!=!!wo))),I.stroke&&Nt("Outline color",I.stroke.color,j.text,(m,v)=>m.stroke={width:m.stroke?.width??1,color:v??"text"}),D(C,"Text shadow",rt([{value:"",label:"None"},...Object.entries(dd).map(([m,v])=>({value:m,label:v}))],I.textShadow??"",m=>q(v=>v.textShadow=wt(m)))),C=no,w.now.pic){F("Picture",!0),D(C,"Shape",rt([{value:"",label:"The layout's own"},...Object.entries(gd).map(([m,v])=>({value:m,label:v}))],I.ratio??"",m=>q(v=>v.ratio=wt(m),!0)));{let m=Math.round(Math.min(Jn[1],Math.max(Jn[0],w.now.width||200))),v=D(C,"Width",Lt(Jn[0],Jn[1],1,I.width??m,B=>`${B} px`,B=>{v.classList.remove("tune-unset"),q(U=>U.width=B)}));if(I.width===void 0)v.classList.add("tune-unset");else{let B=E("button",{type:"button",class:"tune-link"},"Use the layout's own");B.addEventListener("click",()=>q(U=>delete U.width,!0)),v.append(B)}}D(C,"What stays in view",rt([{value:"",label:"The layout's own"},...Object.entries(bd).map(([m,v])=>({value:m,label:v}))],I.focus??"",m=>q(v=>v.focus=wt(m),!0))),C.append(E("p",{class:"tune-note"},"On phones a picture never runs wider than the screen. Images of any size are trimmed to fit the shape.")),S.style.prepend(C)}F("Shape and box",!1),ae("Room at the sides","padX",0,bs,1,w.now.padX,m=>`${m} px`),ae("Room above and below","padY",0,bs,1,w.now.padY,m=>`${m} px`);let le=I.border;if(D(C,"Border",rt([{value:"",label:"The layout's own"},...Object.entries(ld).map(([m,v])=>({value:m,label:v})),{value:"none",label:"No border"}],le?le.width===0?"none":le.style:"",m=>q(v=>{m?m==="none"?v.border={width:0,style:"solid",color:"border",sides:"all"}:v.border={width:v.border?.width||2,style:m,color:v.border?.color??"border",sides:v.border?.sides??"all"}:delete v.border},!0))),le&&le.width>0&&(D(C,"Border width",Lt(1,wd,1,le.width,m=>`${m} px`,m=>q(v=>v.border.width=m))),D(C,"Border on",rt(fd.map(m=>({value:m,label:m==="all"?"Every side":`The ${m} only`})),le.sides,m=>q(v=>v.border.sides=m))),Nt("Border color",le.color,j.border,(m,v)=>m.border.color=v??"border")),ae("Corners","radius",0,vd,1,w.now.radius,m=>`${m} px`),D(C,"Edge shape",rt([{value:"",label:"Straight (the layout's own)"},...Object.entries(ud).map(([m,v])=>({value:m,label:v}))],I.edge?.shape??"",m=>q(v=>{m?v.edge={shape:m,side:v.edge?.side??"bottom",size:v.edge?.size??12}:delete v.edge},!0))),I.edge){let m=I.edge;D(C,"Shaped side",rt(Object.entries(hd).map(([v,B])=>({value:v,label:B})),m.side,v=>q(B=>B.edge={...m,side:v}))),D(C,"Edge size",Lt(gs[0],gs[1],1,m.size,v=>`${v} px`,v=>q(B=>B.edge={...B.edge,size:v}))),C.append(E("p",{class:"tune-note"},"The shape trims the box's own edge, its shadow included. Room for it is added inside, so the words stay clear."))}D(C,"Texture",rt([{value:"",label:"None"},...Object.entries(md).map(([m,v])=>({value:m,label:v}))],I.texture?.kind??"",m=>q(v=>{m?v.texture={kind:m,strength:v.texture?.strength??.12}:delete v.texture},!0))),I.texture&&D(C,"Texture strength",Lt(3,50,1,Math.round(I.texture.strength*100),m=>`${m} %`,m=>q(v=>v.texture={...v.texture,strength:m/100}))),D(C,"Shadow",rt([{value:"",label:"The layout's own"},...Object.entries(cd).map(([m,v])=>({value:m,label:v}))],I.shadow??"",m=>q(v=>v.shadow=wt(m))));{let m=D(C,"How solid",Lt(10,100,5,Math.round((I.opacity??(w.now.opacity||1))*100),v=>`${v} %`,v=>{m.classList.remove("tune-unset"),q(B=>B.opacity=v/100)}));I.opacity===void 0&&m.classList.add("tune-unset")}let Jo=E("div",{class:"tune-inspect-foot"});w.parents.length&&D(Jo,"Pick the box around it",rt([{value:"",label:"Choose a bigger box\u2026"},...w.parents.map(m=>({value:m.address,label:m.name}))],"",m=>m&&e.pick?.(m))),S.layout.append(Jo),A.append(E("p",{class:"tune-note"},"Settings here apply everywhere this shows, like every post's date."));let vo=E("button",{type:"button",class:"pv-btn tune-fix"},"Use the layout's own look for this element");vo.disabled=!e.spec().tokens.elements?.[V],vo.addEventListener("click",()=>e.change(m=>{delete m.tokens.elements?.[V],m.tokens.elements&&!Object.keys(m.tokens.elements).length&&delete m.tokens.elements},!0)),A.append(vo),y.append(A)}function O(y,w,A,C){let S=[],$=Rs.filter(([Z])=>Z===y).map(([,Z])=>Z),F=$.map(Z=>w[Z]),R=w[C[0]??$[0]],L=(Z,j,q,wt,Nt)=>{!q||S.some(it=>it.role===j&&it.color===q)||S.push({label:Z,role:j,color:q,fg:wt,bg:Nt})},k=$e[y].toLowerCase(),z=yo(w[y],F,"#000000"),P=yo(w[y],F,"#ffffff");L(`Darker ${k}`,y,z,z??"",R),L(`Lighter ${k}`,y,P,P??"",R);let V=F.every(Z=>_t(Z,"#000000")<_t(Z,"#ffffff")),I=yo(w[y],F,V?"#ffffff":"#000000",7);L(`Extra clear ${k}`,y,I,I??"",R);for(let Z of C){if(Z==="panel"||Z==="card"||!A[Z])continue;let j=_t(w[y],"#000000")<_t(w[y],"#ffffff"),q=yo(A[Z],[w[y]],j?"#ffffff":"#000000");L(`${j?"Lighter":"Darker"} ${$e[Z].toLowerCase()}`,Z,q,w[y],q??"")}return S}function ct(){let y=e.spec(),w=e.theme();if(u?.(),d){d.textContent="";let A=pp(y).filter(C=>C.message.startsWith(`${w} theme`));if(!A.length)f=null,d.append(E("p",{class:"tune-ok"},"All text is easy to read on its background."));else{d.append(E("p",{class:"tune-warn-head"},"Some text may be hard to read. A fix is recommended, not required. You confirm your choice once at checkout."));let C=E("ul",{class:"tune-warn"}),S=rr(y,w),$=y.tokens.themes[w],F=new Map;for(let R of A){let L=R.message.match(/: (\w+) on (\w+) is ([\d.]+):1/);if(L&&L[1]in $e){let k=L[1];F.set(k,[...F.get(k)??[],L[2]]),C.append(E("li",{},`${$e[k]} on ${$e[L[2]].toLowerCase()}: ${L[3]} to 1. Easy reading starts at 4.5 to 1.`))}else if(L=R.message.match(/element (\S+) text on its fill is ([\d.]+):1/)){let k=L[1],z=E("li",{},`Text you styled yourself, on its fill: ${L[2]} to 1. `);if(e.pick){let P=E("button",{type:"button",class:"tune-link"},"Show it");P.addEventListener("click",()=>e.pick?.(k)),z.append(P)}C.append(z)}else C.append(E("li",{},R.message.replace(/^\w+ theme: /,"")))}d.append(C),f&&!F.has(f)&&(f=null);for(let[R,L]of F){let k=E("button",{type:"button",class:"pv-btn tune-fix","aria-expanded":String(f===R)},`Fix ${$e[R].toLowerCase()}`);k.addEventListener("click",()=>{f=f===R?null:R,ct()}),d.append(k)}if(f){let R=f,L=E("div",{class:"tune-choices",role:"group","aria-label":`Ways to fix ${$e[R].toLowerCase()}`});L.append(E("p",{class:"tune-note"},"Pick one, or keep your colors as they are."));for(let z of O(R,S,$,F.get(R))){let P=E("button",{type:"button",class:"tune-choice"}),V=E("span",{class:"tune-sample","aria-hidden":"true"},"Aa");V.style.color=z.fg,V.style.background=z.bg,P.append(V,E("span",{},z.label)),P.addEventListener("click",()=>{f=null,e.change(I=>{I.tokens.themes[w][z.role]=z.color},!0)}),L.append(P)}let k=E("button",{type:"button",class:"pv-btn"},"Keep my colors");k.addEventListener("click",()=>{f=null,ct()}),L.append(k),d.append(L)}}}if(p){let A=up(y);p.textContent=A.length?"The smallest text would fall under 12px. Raise the text size or lower the step between sizes.":"",p.hidden=!A.length}}let dt;function kt(y,w){let C=e.spec().parts[w],S="navigation.none",$=E("div",{class:"tune-part"});if(w==="navigation"&&e.parts.some(L=>L.id===S)){let L=C.part===S,k=E("label",{class:"tune-check"});k.append(yn(L,z=>e.change(P=>{if(z){dt=P.parts.navigation;let V=P.parts.navigation.modifiers.phonebar;P.parts.navigation={part:S,modifiers:V===void 0?{}:{phonebar:V}}}else P.parts.navigation=dt??{part:"navigation.foundation",modifiers:{}}},!0)),document.createTextNode("No navigation bar (keeps a small line of account links)")),$.append(k)}let F=e.parts.filter(L=>L.section===w&&L.id!==S);C.part!==S&&D($,rf[w],rt(F.map(L=>({value:L.id,label:L.name})),C.part,L=>e.change(k=>{let z=e.parts.find(I=>I.id===L)?.modifiers??{},P=Object.fromEntries(Object.entries(k.parts[w].modifiers).filter(([I,Z])=>z[I]?.values.includes(Z))),V=k.parts[w].slots;if(k.parts[w]={part:L,modifiers:P},V){let I=e.lib.parts[L]?.slots??{},Z=Object.fromEntries(Object.entries(V).filter(([j])=>j in I));Object.keys(Z).length&&(k.parts[w].slots=Z,ii(k.parts,e.lib).length&&delete k.parts[w].slots)}},!0)));let R=e.parts.find(L=>L.id===C.part);for(let[L,k]of Object.entries(R?.modifiers??{})){let z=C.modifiers[L]??k.default;D($,k.label,rt(k.values.map(P=>({value:String(P),label:df[String(P)]??ir(P)})),String(z),P=>e.change(V=>{let I=k.values.find(Z=>String(Z)===P);V.parts[w].modifiers[L]=I}))).classList.add("tune-sub")}for(let[L,k]of Object.entries(R?.slots??{}))Y($,w,L,k);y.append($)}let W=y=>typeof y=="string"?Ne[y]??ir(y):y.kind==="text"?`Your words: ${y.text.length>28?y.text.slice(0,28).trimEnd()+"\u2026":y.text}`:(y.kind==="fact"?`Fact: ${y.label} (field ${y.field})`:`Link: ${y.label}`)+(y.style?`, ${(y.kind==="fact"?qr:Gr)[y.style]}`:"");function Y(y,w,A,C,S){let $=e.spec().parts[w],F=e.lib.parts[$.part]?.slots[A];if(!F)return;let R=Ho($,F,A),L={section:w,slot:A},k=E("div",{class:R.grid?"tune-slot tune-grid":"tune-slot"}),z=E("p",{class:"tune-note tune-slot-error",role:"alert"}),P=j=>{let q=e.dispatch(j);q.ok||(z.textContent=q.reason)},V=S!==void 0;V||k.append(E("p",{class:"tune-slot-title"},`${C.label}: ${R.grid?"pieces placed freely":"pieces in order"}`));let I=R.pieces,Z=E("ol",{class:"tune-slot-list"});if(I.forEach((j,q)=>{if(V&&j.id!==S)return;let wt=E("li");wt.append(E("span",{class:"tune-slot-name"},W(j.entry)));let Nt=E("div",{class:"tune-piece-tools"}),it={...L,id:j.id};R.grid||(Nt.append(sr("arrow-up",`Move ${W(j.entry)} up`,q===0,()=>P({t:"drop",piece:it,target:{kind:"insert",slot:L,index:q-1}}))),Nt.append(sr("arrow-down",`Move ${W(j.entry)} down`,q===I.length-1,()=>P({t:"drop",piece:it,target:{kind:"insert",slot:L,index:q+1}})))),Nt.append(sr("trash",`Remove ${W(j.entry)}`,!1,()=>P({t:"remove",piece:it}))),wt.append(Nt);let ae=typeof j.entry=="string"?C.facts?.[j.entry]:void 0;ae&&wt.append(Ut(it,j.settings??{},ae,P)),Z.append(wt)}),k.append(Z),!V&&(I.length||k.append(E("p",{class:"tune-note"},"This spot is empty.")),R.held?.length&&k.append(E("p",{class:"tune-note"},`Waiting to be placed: ${R.held.map(j=>W(j.entry)).join(", ")}.`)),$.slots?.[A])){let j=E("button",{type:"button",class:"tune-slot-reset"},"Back to the layout's own pieces");j.addEventListener("click",()=>P({t:"reset",slot:L})),k.append(j)}k.append(z),y.append(k)}function G(){let y=e.spec().tokens.themes[e.theme()];return y?[...bp,...wp].flatMap(w=>y[w]?[{label:$e[w],hex:y[w]}]:[]):[]}function Ut(y,w,A,C){let S=xn("tune-slot-piece","Which facts show, and their words",!1),$=E("p",{class:"tune-note tune-slot-error",role:"alert"}),F=R=>{let L=structuredClone(w);R(L),L.hide&&!L.hide.length&&delete L.hide,L.labels&&!Object.keys(L.labels).length&&delete L.labels,C({t:"settings",piece:y,settings:L.hide||L.labels?L:null})};for(let R of A){let L=E("div",{class:"tune-slot-fact"}),k=yn(!w.hide?.includes(R.role),()=>{});k.setAttribute("aria-label",`Show ${R.label}`),k.addEventListener("change",()=>{let P=new Set(w.hide??[]);if(k.checked?P.delete(R.role):P.add(R.role),A.every(V=>P.has(V.role)))return k.checked=!0,void($.textContent="Keep at least one fact. To show none, remove the piece.");$.textContent="",F(V=>V.hide=A.map(I=>I.role).filter(I=>P.has(I)))});let z=E("input",{type:"text",maxlength:"40",placeholder:R.label,"aria-label":`Words for ${R.label}`});z.value=w.labels?.[R.role]??"",z.addEventListener("change",()=>{let P=z.value.trim();if(P&&!Ye(P))return void($.textContent="Type 1 to 40 characters, with no < or >.");$.textContent="",F(V=>{let I={...V.labels??{}};P&&P!==R.label?I[R.role]=P:delete I[R.role],V.labels=I})}),L.append(k,z),S.append(L)}return S.append($,E("p",{class:"tune-note"},"Leave the words blank to keep the layout's own.")),S}function ie(y){let w=e.spec().tokens.toggle??{spot:"corner",look:"icon"},A=(C,S=!1)=>e.change($=>C($.tokens.toggle??={spot:"corner",look:"icon"}),S);if(D(y,"Toggle sits",rt([{value:"corner",label:"Floating in the corner"},{value:"nav",label:"In the navigation"},{value:"header",label:"In the header"},{value:"footer",label:"At the bottom of the page"}],w.spot,C=>A(S=>S.spot=C))).classList.add("tune-sub"),D(y,"Toggle shows",rt([{value:"icon",label:"Moon and sun"},{value:"words",label:"Words (Dark, Light)"},{value:"both",label:"Moon and sun with words"},{value:"custom",label:"My own emoji, word or image"}],w.look,C=>A(S=>S.look=C,!0))).classList.add("tune-sub"),w.look==="custom"){let C="An emoji, a word up to 12 letters, or an image address that starts with https://",S=E("p",{class:"tune-note"},C);for(let[$,F]of[["light","Shown in light theme"],["dark","Shown in dark theme"]]){let R=E("input",{type:"text",maxlength:"300",spellcheck:"false",placeholder:$==="light"?"\u{1F319}":"\u2600\uFE0F"});R.value=w.custom?.[$]??"",R.addEventListener("change",()=>{let L=R.value.trim();if(L&&!Xc(L)){S.textContent="That won't work. Use an emoji, a short word with no quotes or brackets, or an https:// image address.";return}S.textContent=C,A(k=>{k.custom??={},L?k.custom[$]=L:delete k.custom[$]})}),D(y,F,R).classList.add("tune-sub")}y.append(S)}y.append(E("p",{class:"tune-note"},"When the spot you pick isn't on screen (some headers hide on phones), the toggle floats in the corner instead."))}function Rt(y,w){if(c.matches)return;let A=g(y,"Layout","A layout change after purchase carries a small fee. Everything else here is free to change.");for(let C of w)kt(A,C)}function St(y,w,A){let C=e.spec().tokens.typography,S=g(y,"Fonts","Give these spots a font of their own. The skin's main fonts are under Whole skin.",A);for(let $ of w)D(S,Bc[$],b(C.spotFonts?.[$],"Keep the skin's font",F=>e.change(R=>{let L=R.tokens.typography,k={...L.spotFonts??{}};F?k[$]=F:delete k[$],Object.keys(k).length?L.spotFonts=k:delete L.spotFonts})))}function Ft(y,w){let A=e.spec().tokens.shape,C=g(y,"Corners","Each corner starts at the skin's roundness (Whole skin, Shape). A corner shows only where the box has a background or border.");for(let S of w){C.append(E("p",{class:"tune-sub-head"},Nc[S]));let $=A.corners?.[S]??{},F=E("button",{type:"button",class:"pv-btn tune-fix"},"Use the skin's corners");for(let R of Vr){let L=D(C,Hc[R],Lt(0,Vc,1,$[R]??A.radiusPx,k=>`${k}px`,k=>e.change(z=>{let P=z.tokens.shape.corners??={};(P[S]??={})[R]=k})));L.classList.add("tune-corner"),$[R]===void 0&&L.classList.add("tune-unset"),L.querySelector(".tune-slider").addEventListener("input",()=>{L.classList.remove("tune-unset"),F.disabled=!1})}F.disabled=!A.corners?.[S],F.addEventListener("click",()=>e.change(R=>{let L=R.tokens.shape.corners;L&&(delete L[S],Object.keys(L).length||delete R.tokens.shape.corners)},!0)),C.append(F)}}function Qt(y,w,A){let C=e.spec(),S=g(y,w==="small"?"Small pictures":jc[w],`Anything left on "The layout's own" keeps the layout's look. Size stays with the layout.`,A),$=C.tokens.avatars?.[w]??{},F=(k,z)=>e.change(P=>{let V=P.tokens.avatars??={},I=V[w]??={};z?I[k]=z:delete I[k],Object.keys(I).length||delete V[w],Object.keys(V).length||delete P.tokens.avatars},!0),R=k=>[{value:"",label:"The layout's own"},...Object.entries(k).map(([z,P])=>({value:z,label:P}))];D(S,"Shape",rt(R(Uc),$.shape??"",k=>F("shape",k))),D(S,"Frame",rt(R(Wc),$.frame??"",k=>F("frame",k))),D(S,"Frame color",rt(R(qc),$.frameColor??"",k=>F("frameColor",k))),D(S,"Keep in view",rt(R(Gc),$.focus??"",k=>F("focus",k)));let L=E("button",{type:"button",class:"pv-btn tune-fix"},"Use the layout's own look here");L.disabled=!C.tokens.avatars?.[w],L.addEventListener("click",()=>e.change(k=>{k.tokens.avatars&&(delete k.tokens.avatars[w],Object.keys(k.tokens.avatars).length||delete k.tokens.avatars)},!0)),S.append(L)}function ye(y,w){let A=e.spec(),C=nd[w];if(!C.parts.includes(A.parts[C.section].part))return;let S=g(y,ed[w],w==="header"?"What fills the header's box. A header photo still sits on top.":"The big picture behind the framed portrait. The framed portrait stays as it is."),$=A.tokens.covers?.[w],F=A.tokens.themes[A.tokens.themes.light?"light":"dark"],R=w==="header"?rd:[...td],L=(k,z=!1)=>e.change(P=>k(P.tokens.covers[w]),z);if(D(S,"Fill",rt([{value:"",label:"The layout's own"},...R.map(k=>({value:k,label:od[k]}))],$?.fill??"",k=>e.change(z=>{let P=z.tokens.covers??={};if(!k)delete P[w];else{let V=P[w]??{fill:k};V.fill=k,k==="color"&&(V.color??=F.accent),k==="gradient"&&(V.gradient??={from:F.accent,to:F.background,angle:180,shape:"linear",stops:[{color:F.accent,at:0},{color:F.background,at:100}]}),P[w]=V}Object.keys(P).length||delete z.tokens.covers},!0))),!!$){if($.fill==="image"){let k=E("input",{type:"text",inputmode:"url",placeholder:"https://",spellcheck:"false"});k.value=$.image??"";let z="Upload it to your board's File Manager, then paste its address.",P=E("p",{class:"tune-note"},z);k.addEventListener("change",()=>{let V=k.value.trim();if(V&&!/^https:\/\/[^\s"'<>()]+$/.test(V))return void(P.textContent="That address won't work. It must start with https:// and have no spaces, quotes or brackets.");P.textContent=z,L(I=>{V?I.image=V:delete I.image},!0)}),D(S,"Picture address",k),S.append(P)}if($.fill==="field"&&S.append(E("p",{class:"tune-note"},"Each character pastes a picture address into a profile field. Pick that field under Whole skin, Custom profile fields. A blank field shows the blurred portrait.")),$.fill==="group"&&S.append(E("p",{class:"tune-note"},"Uses the colors under Whole skin, Member group colors. A group with no color there uses the text color.")),$.fill==="color"&&D(S,"Color",Vo({label:"Cover color",value:$.color??F.accent,palette:G,onInput:k=>L(z=>z.color=k)})),$.fill==="gradient"&&$.gradient&&ar(S,$.gradient,(k,z)=>L(P=>k(P.gradient),z),G),$.fill==="blur"||$.fill==="field"||$.fill==="image"){let k=$.blur??($.fill==="image"?0:24);D(S,"Blur",Lt(0,40,1,k,z=>z?`${z}px`:"Sharp",z=>L(P=>P.blur=z)))}}}let se={header:"Under the header",headings:"Under headings",posts:"Between posts",marks:"Marks before headings"};function Wt(y,w,A,C="Ornaments"){let S=e.spec().tokens.ornament,$=g(y,C,"");if(S.family==="none"){$.append(E("p",{class:"tune-note"},"Pick an ornament style under Whole skin first."));return}let F=S.places??tr(S),R=k=>e.change(z=>{let P=structuredClone(z.tokens.ornament.places??tr(z.tokens.ornament));k(P),z.tokens.ornament.places=P}),L=(k,z,P)=>{let V=E("label",{class:"tune-check"});V.append(yn(z,P),document.createTextNode(k)),$.append(V)};for(let k of w)L(se[k],F[k],z=>R(P=>P[k]=z));for(let k of A)L(`Corners on ${cf[k].toLowerCase()}`,F.corners.includes(k),z=>R(P=>{P.corners=z?[...new Set([...P.corners,k])]:P.corners.filter(V=>V!==k)}))}function Li(y){let w=e.spec(),A=e.theme(),C=g(y,"Board name","Your own words."),S=E("input",{type:"text",maxlength:"80"});S.value=w.board.name,S.addEventListener("input",()=>e.change(m=>m.board.name=S.value.trim()||"Your Board")),D(C,"Name",S);let $=E("input",{type:"text",maxlength:"160"});$.value=w.board.tagline,$.addEventListener("input",()=>e.change(m=>m.board.tagline=$.value.trim())),D(C,"Tagline",$);let F=g(y,"Themes","Both gives visitors a light and dark toggle. A visitor's own pick wins over the first theme."),R=w.tokens.themes,L=R.light&&R.dark?"both":R.light?"light":"dark";D(F,"This skin has",rt([{value:"both",label:"Light and dark, with a toggle"},{value:"light",label:"Light only"},{value:"dark",label:"Dark only"}],L,m=>e.change(v=>{let B=v.tokens.themes;for(let U of["light","dark"]){let X=U==="light"?"dark":"light",ot=m==="both"||m===U;ot&&!B[U]&&(B[U]=o[U]??fp(B[X],U)),!ot&&B[U]&&(o[U]=B[U],delete B[U])}B[B.defaultTheme]||(B.defaultTheme=B.light?"light":"dark")},!0))),L==="both"&&(D(F,"First theme",rt([{value:"light",label:"Light"},{value:"dark",label:"Dark"}],R.defaultTheme,m=>e.change(v=>v.tokens.themes.defaultTheme=m))),ie(F)),F.append(E("p",{class:"tune-note"},"A new theme starts from your other theme's colors, flipped. Tune it under Colors."));let k=g(y,`Colors (${A} theme)`,"Switch the view to Light or Dark to edit that theme."),z=w.tokens.themes[A],P=E("div",{class:"tune-colors"});for(let m of[...bp,...wp.filter(v=>z[v])]){let v=af[m],B=Vo({label:$e[m],value:z[m],onInput:U=>e.change(X=>X.tokens.themes[A][m]=U),onOpen:()=>e.showColor?.(e.spec().tokens.themes[A][m],lf[m]??"fill"),palette:G,against:()=>{let U=v&&e.spec().tokens.themes[A]?.[v];return U?{label:$e[v].toLowerCase(),hex:U}:void 0}});D(P,$e[m],B)}k.append(P),d=E("div",{class:"tune-warnings","aria-live":"polite"}),k.append(d);let V={1:"Validating",2:"Guests",3:"Members",4:"Admin",5:"Banned"},I={};try{let m=JSON.parse(localStorage.getItem("musewith-brief")??"{}");for(let v of m.board?.groups??[])Number.isInteger(v.id)&&v.id>0&&v.id<1e3&&(I[String(v.id)]=typeof v.name=="string"?v.name.slice(0,40):"")}catch{}let Z=g(y,`Member group colors (${A} theme)`,"Names of members in a group show in its color. Use the group numbers from your Admin CP.");for(let[m,v]of Object.entries(w.tokens.groupColors).sort((B,U)=>Number(B[0])-Number(U[0]))){let B=Vo({label:`Group ${m}`,value:typeof v=="string"?v:v[A],onInput:lt=>e.change(pt=>{let Et=pt.tokens.groupColors[m],gt=typeof Et=="string"?{light:Et,dark:Et}:{...Et};gt[A]=lt,pt.tokens.groupColors[m]=gt}),onOpen:()=>{let lt=e.spec().tokens.groupColors[m];lt&&e.showColor?.(typeof lt=="string"?lt:lt[A],"text")},palette:G,against:()=>({label:"panels",hex:e.spec().tokens.themes[A].surface})}),U=I[m]||V[m],X=D(Z,U?`Group ${m} (${U})`:`Group ${m}`,B),ot=E("button",{type:"button",class:"pv-btn tune-small","aria-label":`Remove group ${m}`},"Remove");ot.addEventListener("click",()=>e.change(lt=>delete lt.tokens.groupColors[m],!0)),X.classList.add("tune-gc"),X.append(ot)}let j=E("div",{class:"tune-row tune-add"}),q=E("input",{type:"number",min:"1",max:"999",step:"1",placeholder:"Group number","aria-label":"Group number"}),wt=E("button",{type:"button",class:"pv-btn"},"Add a group");wt.addEventListener("click",()=>{let m=String(Math.trunc(Number(q.value)));if(!/^[1-9]\d{0,2}$/.test(m)||m in w.tokens.groupColors)return;let v=w.tokens.themes[A].link;e.change(B=>B.tokens.groupColors[m]=v,!0)}),j.append(q,wt),Z.append(j);let Nt=Object.keys(I).filter(m=>!(m in w.tokens.groupColors));if(Nt.length){let m=E("div",{class:"tune-row tune-add"});m.append(E("span",{class:"tune-note"},"From your brief:"));for(let v of Nt){let B=E("button",{type:"button",class:"pv-btn"},I[v]?`Add ${I[v]} (${v})`:`Add group ${v}`);B.addEventListener("click",()=>e.change(U=>U.tokens.groupColors[v]=w.tokens.themes[A].link,!0)),m.append(B)}Z.append(m)}let it=g(y,"Background and panels",`What sits behind the page. The photo is shared by both themes. Gradients and panels are set for the ${A} theme.`),ae=Qn(w);if(D(it,"Behind the page",rt([{value:"photo",label:"A photo"},{value:"gradient",label:"A gradient"},{value:"plain",label:"Plain color"}],ae,m=>e.change(v=>{let B=v.tokens.backdrop??={kind:"plain"};if(B.kind=m,m==="gradient"&&!B.gradient){let U=X=>{let ot=v.tokens.themes[X]??v.tokens.themes[X==="light"?"dark":"light"];return{from:ot.background,to:ot.surfaceAlt,angle:180,shape:"linear"}};B.gradient={light:U("light"),dark:U("dark")}}},!0))),ae==="photo"||ae==="plain"&&w.tokens.backdrop?.kind!=="plain"){let m=E("input",{type:"text",inputmode:"url",placeholder:"https://",spellcheck:"false"});m.value=w.images.background?.startsWith("blob:")?"":w.images.background??"";let v="Upload it to your board's File Manager, then paste its address.",B=E("p",{class:"tune-note"},v);m.addEventListener("change",()=>{let lt=m.value.trim();if(lt&&!/^https:\/\/[^\s"'<>()]+$/.test(lt)){B.textContent="That address won't work. It must start with https:// and have no spaces, quotes or brackets.";return}B.textContent=v,e.change(pt=>{lt?pt.images.background=lt:delete pt.images.background,pt.tokens.backdrop&&(pt.tokens.backdrop.kind="photo")},!0)}),D(it,"Background photo",m),it.append(B);let U=E("input",{type:"file",accept:"image/png, image/jpeg, image/webp, image/gif",class:"tune-file"});U.addEventListener("change",()=>{let lt=U.files?.[0];lt&&e.change(pt=>{pt.images.background?.startsWith("blob:")&&URL.revokeObjectURL(pt.images.background),pt.images.background=URL.createObjectURL(lt),pt.tokens.backdrop&&(pt.tokens.backdrop.kind="photo")},!0)});let X=E("label",{class:"pv-btn tune-file-btn"},"Try a picture from this device");X.append(U);let ot=E("div",{class:"tune-row"});if(ot.append(X),it.append(ot),w.images.background?.startsWith("blob:")&&it.append(E("p",{class:"tune-note"},"Showing a picture from this device, in this preview only. For your skin, upload it to your board's File Manager and paste its address above.")),w.images.background){let lt=w.tokens.backgroundDim[A];D(it,"Photo brightness",Lt(.1,1.5,.05,lt.brightness,gt=>`${Math.round(gt*100)}%`,gt=>e.change(Mt=>Mt.tokens.backgroundDim[A].brightness=gt))),D(it,"Photo color",Lt(0,2,.05,lt.saturation,gt=>gt===0?"Gray":`${Math.round(gt*100)}%`,gt=>e.change(Mt=>Mt.tokens.backgroundDim[A].saturation=gt)));let pt=w.tokens.backdrop?.overlay?.[A],Et=w.tokens.themes[A];if(D(it,`Over the photo (${A} theme)`,rt([{value:"none",label:"Nothing"},{value:"color",label:"A color"},{value:"gradient",label:"A gradient"}],pt?pt.gradient?"gradient":"color":"none",gt=>e.change(Mt=>{let fe=Mt.tokens.backdrop??={kind:"photo"},xe=fe.overlay??={};if(gt==="none")delete xe[A];else{let Vt=xe[A]??{color:Et.background,strength:.4};gt==="gradient"?Vt.gradient??={from:Et.background,to:Et.text,angle:180,shape:"linear",stops:[{color:Et.background,at:0},{color:Et.text,at:100}]}:delete Vt.gradient,xe[A]=Vt}Object.keys(xe).length||delete fe.overlay},!0))),pt){let gt=(Mt,fe=!1)=>e.change(xe=>Mt(xe.tokens.backdrop.overlay[A]),fe);pt.gradient?ar(it,pt.gradient,(Mt,fe)=>gt(xe=>Mt(xe.gradient),fe),G):D(it,"Overlay color",Vo({label:"Overlay color",value:pt.color,palette:G,onInput:Mt=>gt(fe=>fe.color=Mt)})),D(it,"How strongly it covers the photo",Lt(0,1,.05,pt.strength,Mt=>`${Math.round(Mt*100)}%`,Mt=>gt(fe=>fe.strength=Mt)))}}}ae==="gradient"&&ar(it,w.tokens.backdrop.gradient[A],(m,v)=>e.change(B=>m(B.tokens.backdrop.gradient[A]),v),G);let Ln=w.tokens.panelOpacity[A];D(it,"Cards",Lt(0,1,.05,Ln.card,m=>`${Math.round(m*100)}% solid`,m=>e.change(v=>v.tokens.panelOpacity[A].card=m))),D(it,"Large panels",Lt(0,1,.05,Ln.panel,m=>`${Math.round(m*100)}% solid`,m=>e.change(v=>v.tokens.panelOpacity[A].panel=m))),it.append(E("p",{class:"tune-note"},"Below 100% the background shows through. Readability tips under Colors update as you go."));let no=w.tokens.typography,je=g(y,"Fonts and sizes","Each area can also give single spots a font of their own.");D(je,"Headings",b(no.headingFont,!1,m=>e.change(v=>v.tokens.typography.headingFont=m))),D(je,"Body text",b(no.bodyFont,!1,m=>e.change(v=>v.tokens.typography.bodyFont=m))),D(je,"Labels and buttons",b(no.labelFont,!0,m=>e.change(v=>{m?v.tokens.typography.labelFont=m:delete v.tokens.typography.labelFont}))),D(je,"Text size",Lt(13,20,.5,no.baseSizePx,m=>`${m}px`,m=>e.change(v=>v.tokens.typography.baseSizePx=m))),D(je,"Step between sizes",Lt(1.1,1.4,.01,no.scaleRatio,m=>m.toFixed(2),m=>e.change(v=>v.tokens.typography.scaleRatio=m))),p=E("p",{class:"tune-warn-head",role:"status"}),je.append(p);let wo=w.tokens.shape,le=g(y,"Shape and spacing","Each area can also shape the corners of its own boxes.");D(le,"Corner roundness",Lt(0,32,1,wo.radiusPx,m=>`${m}px`,m=>e.change(v=>v.tokens.shape.radiusPx=m))),D(le,"Border width",Lt(0,4,.5,wo.borderWidthPx,m=>`${m}px`,m=>e.change(v=>v.tokens.shape.borderWidthPx=m))),D(le,"Shadows",rt(["none","soft","strong"].map(m=>({value:m,label:ir(m)})),wo.shadow,m=>e.change(v=>v.tokens.shape.shadow=m))),D(le,"Spacing",rt([{value:"compact",label:"Compact"},{value:"cozy",label:"Cozy"},{value:"spacious",label:"Spacious"}],wo.density,m=>e.change(v=>v.tokens.shape.density=m)));let Jo=w.tokens.ornament,vo=g(y,"Ornaments","Each design is drawn from our own shape rules, never by AI. Each area picks where its ornaments show.");if(D(vo,"Style",rt(Ss.map(m=>({value:m,label:m==="deco"?"Art Deco":ir(m)})),Jo.family,m=>e.change(v=>{v.tokens.ornament.family=m,m!=="none"&&v.tokens.ornament.amount<=0&&!v.tokens.ornament.places&&(v.tokens.ornament.amount=.3)},!0))),Jo.family!=="none"){D(vo,"Detail",Lt(0,1,.05,Jo.ornate??.5,B=>B<.34?"Plain":B<.67?"Medium":"Ornate",B=>e.change(U=>U.tokens.ornament.ornate=B)));let m=E("button",{type:"button",class:"pv-btn"},"Try another design");m.addEventListener("click",()=>e.change(B=>B.tokens.ornament.seed=(B.tokens.ornament.seed+1+Math.floor(Math.random()*997))%1e5));let v=E("div",{class:"tune-row"});v.append(m),vo.append(v)}Wt(y,["headings","marks"],[],"Ornaments on every heading"),eu(y),ou(y)}function eu(y){let w=Object.entries(e.fieldRoles?.()??{}).filter(([L])=>!L.startsWith("field_"));if(!w.length)return;let A=e.spec(),C=ap(),S=g(y,"Custom profile fields","Pick the field from your board that fills each spot. A spot set to Not on my board stays out of the skin. The preview shows sample answers, so it looks the same whatever number you pick."),$=(L,k)=>e.change(z=>{k?z.fields[L]=k:delete z.fields[L]},!0);if(C.length){let L=E("button",{type:"button",class:"pv-btn"},"Match my fields by name"),k=E("p",{class:"tune-note",role:"status"});L.addEventListener("click",()=>{let P=sp(Object.fromEntries(w),C);e.change(V=>{for(let[I]of w)delete V.fields[I];Object.assign(V.fields,P)},!0),k.textContent=`Matched ${Object.keys(P).length} of ${w.length} spots. Check each one below.`});let z=E("div",{class:"tune-row"});z.append(L),S.append(z,k)}else{let L=E("p",{class:"tune-note"}),k=E("a",{href:"/skin-builder/brief/"},"your brief");L.append("List your board's fields in ",k," to pick them by name. Or type each field's number from your Admin CP."),S.append(L)}for(let[L,k]of w){let z=A.fields[L],P;if(C.length){let I=[{value:"",label:"Not on my board"},...C.map(Z=>({value:String(Z.id),label:Z.name?`Field ${Z.id}: ${Z.name}`:`Field ${Z.id}`}))];z&&!C.some(Z=>Z.id===z)&&I.push({value:String(z),label:`Field ${z}`}),P=rt(I,z?String(z):"",Z=>$(L,Z?Number(Z):null))}else{let I=E("input",{type:"number",min:"1",max:"999",step:"1",inputmode:"numeric",placeholder:"Not on my board"});I.value=z?String(z):"",I.addEventListener("change",()=>{let Z=Math.trunc(Number(I.value));$(L,I.value.trim()&&Z>=1&&Z<=999?Z:null)}),P=I}let V=D(S,ci(k.label),P);k.label!==ci(k.label)&&(V.title=k.label)}let F=E("button",{type:"button",class:"pv-btn"},"Download field sheet");F.addEventListener("click",()=>{let L=e.spec(),k=cp(L.skinName,lp(e.fieldRoles?.()??{},L.fields)),z=E("a",{href:URL.createObjectURL(new Blob([k],{type:"text/html"})),download:`${L.skinName.replace(/[^\w -]+/g,"").trim()||"skin"} field sheet.html`});document.body.append(z),z.click(),z.remove(),setTimeout(()=>URL.revokeObjectURL(z.href),1e3)});let R=E("div",{class:"tune-row"});R.append(F),S.append(R)}function ou(y){let w=e.spec().tokens.buttons??{},A=g(y,"Buttons","Each button can show its words, an emoji, or both. Paste or type any emoji. Emoji-only buttons keep their words for screen readers."),C=(S,$,F=!1)=>e.change(R=>{let L=R.tokens.buttons??={},k=L[S]??{show:"words"};$(k),k.show==="words"&&!k.words&&!k.emoji?delete L[S]:L[S]=k,Object.keys(L).length||delete R.tokens.buttons},F);for(let[S,$]of[["large","Topic and forum buttons"],["small","Post buttons"]]){A.append(E("p",{class:"tune-subhead"},$));for(let F of jr.filter(R=>Fo[R].size===S)){let R=w[F],L=Fo[F].label;D(A,L,rt(Object.keys(fs).map(z=>({value:z,label:fs[z]})),R?.show??"words",z=>C(F,P=>P.show=z,!0)));let k=R?.show??"words";if(k!=="emoji"){let z=E("input",{type:"text",maxlength:String(Yc),placeholder:L});z.value=R?.words??"",z.addEventListener("change",()=>{let P=z.value.trim().replace(/[<>]/g,"");z.value=P,C(F,V=>{P&&P!==L?V.words=P:delete V.words})}),D(A,"Words",z).classList.add("tune-sub")}if(k!=="words"){let z=E("p",{class:"tune-note"}),P=E("input",{type:"text",maxlength:"12",spellcheck:"false"});P.value=R?.emoji??"",P.addEventListener("change",()=>{let I=P.value.trim();if(I&&!Ur(I)){z.textContent="That won't work. Use one emoji or a few characters, with no spaces, quotes or brackets.";return}z.textContent=I?"":"Add an emoji. Until then the button shows its words.",C(F,Z=>{I?Z.emoji=I:delete Z.emoji})}),R?.emoji||(z.textContent="Add an emoji. Until then the button shows its words.");let V=D(A,"Emoji",P);V.classList.add("tune-sub"),z.id=`${P.id}-note`,P.setAttribute("aria-describedby",z.id),V.after(z)}}}}function nu(y){let w=e.spec().tokens.menuIcons,A=g(y,"Menu icons","Icons for every menu and header link. Icons only keeps the words for screen readers, and the new messages count sits on the envelope.");if(D(A,"Menu links show",rt([{value:"",label:"Words only (the layout's own)"},...Object.entries(Zc).map(([S,$])=>({value:S,label:$}))],w?.show??"",S=>e.change($=>{S?$.tokens.menuIcons={...$.tokens.menuIcons??{tile:"none"},show:S}:delete $.tokens.menuIcons},!0))),!w)return;D(A,"Tile",rt(Object.entries(Kc).map(([S,$])=>({value:S,label:$})),w.tile,S=>e.change($=>$.tokens.menuIcons.tile=S)));let C=w.size??(w.show==="icons"?20:16);D(A,"Icon size",Lt(ms[0],ms[1],1,C,S=>`${S} px`,S=>e.change($=>$.tokens.menuIcons.size=S)))}function ru(y){Rt(y,["header","navigation"]),St(y,["board","nav"]),nu(y),Ft(y,["header","navigation"]),ye(y,"header"),Wt(y,["header"],[])}function iu(y){let w=e.spec().tokens.forumImages;Rt(y,["index","boardStats"]),St(y,["category","forum"],"forum titles on the Topic list too");let A=g(y,"Forum images","Admins paste an image into each forum's description.");D(A,"Style",rt([{value:"auto",label:"The layout's own style"},{value:"none",label:"None"},{value:"thumbnail",label:"Thumbnail"},{value:"banner",label:"Banner"},{value:"tile",label:"Tile"}],w.style,S=>e.change($=>$.tokens.forumImages.style=S))),D(A,"Shape",rt([{value:"auto",label:"Fit the style"},{value:"wide",label:"Wide"},{value:"landscape",label:"Landscape"},{value:"square",label:"Square"}],w.shape,S=>e.change($=>$.tokens.forumImages.shape=S))),!!e.parts.find(S=>S.id===e.spec().parts.index.part)?.slots?.row?.grid?A.append(E("p",{class:"tune-note"},"This forum layout places its image as a piece: drag the Forum image piece in the preview, or set its cells under Index.")):D(A,"Where it sits",rt([{value:"auto",label:"The layout's own spot"},{value:"top",label:"Top"},{value:"left",label:"Left"},{value:"right",label:"Right"},{value:"alternate",label:"Left and right, taking turns"},{value:"center",label:"Center, under the description"},{value:"bottom",label:"Bottom"},{value:"behind",label:"Behind the words"}],w.place??"auto",S=>e.change($=>$.tokens.forumImages.place=S))),D(A,"Keep in view",rt(["top","center","bottom"].map(S=>({value:S,label:ir(S)})),w.focus,S=>e.change($=>$.tokens.forumImages.focus=S))),Ft(y,["category","forum","stats"]),Qt(y,"small","Header and menu, Topic list, Posts"),Wt(y,[],["forums","stats"])}function su(y){Rt(y,["topicList"]),St(y,["topic"]),Ft(y,["topic"]),Wt(y,[],["topics"])}function au(y){Rt(y,["postRow"]),St(y,["postname","posttext"]),Ft(y,["post","miniprofile"]),Qt(y,"post"),ye(y,"post"),Wt(y,["posts"],["posts"])}function lu(y){Rt(y,["profile"]),St(y,["profilename"]),Ft(y,["profile"]),Qt(y,"profile"),ye(y,"profile"),Wt(y,[],["profile"])}function cu(y){Rt(y,["memberList"]),St(y,["membername"]),Ft(y,["member"]),Qt(y,"member"),Wt(y,[],["members"])}let Ei={skin:Li,header:ru,index:iu,topics:su,posts:au,profile:lu,members:cu};function Yo(){let y=t.scrollTop,w=window.scrollY;t.style.minHeight=`${t.offsetHeight}px`;let A=()=>{t.scrollTop=y,Math.abs(window.scrollY-w)>1&&window.scrollTo(window.scrollX,w)};requestAnimationFrame(()=>{A(),requestAnimationFrame(()=>{A(),t.style.minHeight=""})}),t.textContent="",d=null,p=null,u=null;let C=E("div",{class:"tune-head"});C.append(E("h2",{},"Fine-tune")),t.append(C),t.append(pu());let S=e.picked?.();if(S&&S.address!==i){i=S.address;let $=(S.piece??S.address).split(/[.@/]/)[0],F=gp[$];F&&F!==r&&(r=F,s.add(F))}if(S||(i=""),S&&M(t,S),c.matches&&t.append(E("p",{class:"tune-note tune-phone"},"On a phone you can change colors, fonts, sizes, pictures, words and other looks. Layouts, pieces and moving things need a tablet or computer. Your layout stays as it is.")),l.matches){let $=Ct("wa-tab-group",{class:"tune-tabs",active:r,"aria-label":"Areas of the skin"}),F=E("div");for(let[R,L]of Object.entries(Wo)){$.append(Ct("wa-tab",{slot:"nav",panel:R},L));let k=Ct("wa-tab-panel",{name:R});R===r&&(F=E("div",{class:"tune-area",id:"tune-area","data-area":R}),k.append(F)),$.append(k)}$.addEventListener("wa-tab-show",R=>{let L=R.detail?.name;!L||L===r||!(L in Wo)||(r=L,$i(L),setTimeout(()=>{Yo(),t.querySelector(`wa-tab[panel="${L}"]`)?.focus()}))}),t.append($),Ei[r](F),a.add(r)}else for(let[$,F]of Object.entries(Wo)){let R=xn("tune-area-fold",F,s.has($),z=>{z?(s.add($),$i($)):s.delete($)});R.setAttribute("appearance","outlined");let L=E("div",{class:"tune-area","data-area":$});R.append(L),t.append(R);let k=r;r=$,Ei[$](L),a.add($),r=k}ct()}let Sn=[],oo="",du={colour:"color",radius:"corner",rounded:"corner",round:"corner",typeface:"font",bold:"weight",padding:"room",margin:"room",avatar:"picture",portrait:"picture",photo:"picture",nav:"menu",navigation:"menu",divider:"ornament",toggle:"switch"};function Qs(y){for(let w=y.previousElementSibling;w;w=w.previousElementSibling)if(w.classList.contains("tune-sub-head"))return`${w.textContent}: ${y.dataset.find}`.trim();return(y.dataset.find??"").trim()}function ta(){let y={open:new Set(n),area:r,warnBox:d,floorBox:p},w=[];for(let A of Object.keys(Wo)){let C=E("div");r=A;try{Ei[A](C)}catch{continue}for(let S of C.querySelectorAll("wa-details.tune-group")){let $=S.getAttribute("summary")??"";w.push({area:A,group:$,label:""});for(let F of S.querySelectorAll(".tune-row[data-find]")){let R=Qs(F);R&&!w.some(L=>L.area===A&&L.group===$&&L.label===R)&&w.push({area:A,group:$,label:R})}}}n.clear();for(let A of y.open)n.add(A);r=y.area,d=y.warnBox,p=y.floorBox,Sn=w}function ea(y){let w=y.toLowerCase().split(/\s+/).filter(Boolean).map(C=>du[C]??C);if(!w.length)return[];let A=Sn.map(C=>{let S=`${C.label} ${C.group} ${Wo[C.area]}`.toLowerCase();if(!w.every(F=>S.includes(F)))return null;let $=(C.label||C.group).toLowerCase();return{f:C,score:w.every(F=>$.includes(F))?C.label?1:0:2}}).filter(C=>!!C);return A.sort((C,S)=>C.score-S.score),A.slice(0,12).map(C=>C.f)}function oa(y){r=y.area,s.add(y.area),n.add(`${y.area}:${y.group}`),oo="",$i(y.area),Yo(),setTimeout(()=>{let w=[...t.querySelectorAll(`.tune-area[data-area="${y.area}"] wa-details.tune-group`)].find(C=>C.getAttribute("summary")===y.group);if(!w)return;w.open=!0;let A=y.label&&[...w.querySelectorAll(".tune-row[data-find]")].find(C=>Qs(C)===y.label)||w;A.scrollIntoView({block:"center",behavior:document.body.classList.contains("pv-calm")?"auto":"smooth"}),A.classList.add("tune-found"),setTimeout(()=>A.classList.remove("tune-found"),2400),A.querySelector("input, select, wa-select, wa-slider, wa-switch, button")?.focus({preventScroll:!0})},80)}function pu(){let y=E("div",{class:"tune-search",role:"search"}),w=E("input",{type:"search",placeholder:"Find a setting: font, corners, buttons\u2026","aria-label":"Find a setting",autocomplete:"off","aria-controls":"tune-search-results"});w.value=oo;let A=E("div",{class:"tune-search-results",id:"tune-search-results",role:"group","aria-label":"Settings found"}),C=()=>{if(A.textContent="",!oo.trim())return;let S=ea(oo);if(!S.length){A.append(E("p",{class:"tune-note"},"No setting by that name. Try another word, like color, font or corners."));return}for(let $ of S){let F=E("button",{type:"button",class:"tune-search-hit"});F.append(E("span",{class:"tune-search-name"},$.label||$.group),E("span",{class:"tune-search-where"},$.label?`${Wo[$.area]} \u203A ${$.group}`:Wo[$.area])),F.addEventListener("click",()=>oa($)),F.addEventListener("keydown",R=>{let L=[...A.querySelectorAll(".tune-search-hit")],k=L.indexOf(F);if(R.key==="ArrowDown")(L[k+1]??L[0])?.focus();else if(R.key==="ArrowUp")(k===0?w:L[k-1])?.focus();else if(R.key==="Escape")w.focus();else return;R.preventDefault()}),A.append(F)}};return w.addEventListener("focus",()=>{Sn=[],setTimeout(()=>{Sn.length||ta(),C()})}),w.addEventListener("input",()=>{oo=w.value,Sn.length||ta(),C()}),w.addEventListener("keydown",S=>{if(S.key==="Enter"){let $=ea(oo)[0];$&&oa($),S.preventDefault()}else S.key==="ArrowDown"?(A.querySelector(".tune-search-hit")?.focus(),S.preventDefault()):S.key==="Escape"&&oo&&(oo="",w.value="",C(),S.preventDefault())}),y.append(w,A),y}function $i(y){let w=sf[y];w&&e.showPage?.(w)}return{refresh:ct,redraw:Yo}}var uf="<svg xmlns='http://www.w3.org/2000/svg' width='260' height='160'><text x='10' y='90' transform='rotate(-24 130 80)' font-family='sans-serif' font-size='18' fill='rgba(128,128,128,0.16)'>MuseWith preview</text></svg>",hf=`<style>
html::after{content:"";position:fixed;inset:0;z-index:2147483647;pointer-events:none;background-image:url("data:image/svg+xml,${encodeURIComponent(uf)}");}
body{-webkit-user-select:none;user-select:none;}
html[data-mw-dragging],html[data-mw-dragging] *{cursor:grabbing!important;}
</style>`,mf=t=>t.replace(/<\/(script)/gi,"<\\/$1").replace(/<!--/g,"<\\!--");function yp(t,e,o){let n=`<script>window.__MW=${JSON.stringify(e).replace(/</g,"\\u003c")}<\/script><script>${mf(o)}<\/script>`;return t.replace("</head>",()=>`${hf}</head>`).replace(/<\/body>(?![\s\S]*<\/body>)/,()=>`${n}</body>`)}var hi=2,ue={nudges:"Small nudges on pieces were removed. Pieces now line up on a grid instead.",order:"Element order inside pieces was reset. Move whole pieces instead.",elementNudges:"Small nudges on elements were removed.",positions:"Moved boxes went back to their layout's own place.",dropped:"Some pieces no longer fit their spot and were taken out.",retired:"A retired option was turned into its piece."},qo=class extends Error{},re=t=>!!t&&typeof t=="object"&&!Array.isArray(t),ff=(t,e)=>JSON.stringify(t)===JSON.stringify(e),xp=t=>fn.includes(t),Cp=t=>Je.includes(t)?t:void 0;function Sp(t,e){if(!re(t))throw new qo("This is not a saved skin.");let o=t.specVersion??1;if(o!==1&&o!==2)throw typeof o=="number"&&o>hi?new qo(`This skin was saved by a newer MuseWith (version ${o}). Reload the page and try again.`):new qo(`Unknown skin version: ${String(o)}`);let n=structuredClone(t),r=new Set;if(o===2)return xf(n,e,r),{spec:n,notes:[...r]};let i=re(n.parts)?n.parts:{},s={},a=e.migrations.filter(d=>d.version<=hi);for(let d of Tt){let u=i[d];if(!re(u))continue;let p=e.parts[u.part];for(let f of a)bf(u,f.slotRenames[u.part]??{},f.oldDefaults[u.part]??{},p,r);s[d]=wf(u,p,r)}for(let d of Ee(s,e).values()){let u=0;for(let p of d){let f=s[p.section]?.slots?.[p.slot];if(f)for(let g of[...f.pieces,...f.held??[]])Pt(g.entry)||(g.id=`c${++u}`)}}for(let d of a){for(let u of Tt){let p=s[u];if(p){for(let[f,g]of Object.entries(d.retired[p.part]??{}))if(f in p.modifiers){if(p.modifiers[f]===!1){let b=e.parts[p.part];for(let[_,T]of Object.entries(b?.slots??{})){let N=p.slots?.[_]??Qe(T);if(!N.pieces.some(O=>O.id===g)&&!N.held?.some(O=>O.id===g))continue;let M={...N,pieces:N.pieces.filter(O=>O.id!==g)};N.held&&(M.held=N.held.filter(O=>O.id!==g)),zs(p,_,T,M)}r.add(ue.retired)}delete p.modifiers[f]}}}Lp(n,d.addressRenames)}for(let d of Ee(s,e).values()){let u=new Map;for(let f of d)for(let g of f.def.default)u.set(g,(u.get(g)??0)+1);let p=new Map;for(let f of d){let g=s[f.section],b=M=>{if(!Pt(M.entry))return!0;let O=(p.get(M.id)??0)+1;return p.set(M.id,O),O<=Math.max(1,u.get(M.id)??0)?!0:(r.add(ue.dropped),!1)},_=f.arrangement,T=_.pieces.filter(b),N=_.held?.filter(b);(T.length!==_.pieces.length||N?.length!==_.held?.length)&&zs(g,f.slot,f.def,{..._,pieces:T,...N?{held:N}:{}})}}for(let d of Tt)s[d]&&(i[d]=s[d]);let l=n.moves;if(re(l))for(let d of Object.values(l))re(d)&&Array.isArray(d.order)&&r.add(ue.order),re(d)&&Array.isArray(d.nudge)&&(d.nudge[0]||d.nudge[1])&&r.add(ue.elementNudges);delete n.moves;let c=n.tokens;if(re(c)&&"positions"in c){let d=c.positions;re(d)&&Object.keys(d).length&&r.add(ue.positions),delete c.positions}return n.specVersion=hi,n.libraryVersion=e.version,{spec:gf(n),notes:[...r]}}function gf(t){let{specVersion:e,libraryVersion:o,...n}=t;return{specVersion:e,libraryVersion:o,...n}}function bf(t,e,o,n,r){let i=new Map;for(let[s,a]of Object.entries(e))i.set(a,[...i.get(a)??[],s]);for(let[s,a]of i)if(a.filter(c=>t.slots?.[c]||t.layout?.[c]||t.grid?.[c]||t.pieces?.[c]).length){if(a.some(c=>t.slots?.[c])){let c=[...t.slots?.[s]??[]],d=u=>{if(Pt(u)&&c.includes(u))return r.add(ue.dropped);c.push(u)};for(let u of a)for(let p of t.slots?.[u]??o[u]??[])d(p);if(!t.slots?.[s]){let u=new Set(a.flatMap(p=>o[p]??[]));(n?.slots[s]?.default??[]).forEach((p,f)=>{!u.has(p)&&!c.includes(p)&&c.splice(Math.min(f,c.length),0,p)})}(t.slots??={})[s]=c.slice(0,oe)}for(let c of a)t.pieces?.[c]&&(t.pieces[s]={...t.pieces[c],...t.pieces[s]??{}}),t.layout?.[c]?.nudge&&Object.keys(t.layout[c].nudge).length&&r.add(ue.nudges),delete t.slots?.[c],delete t.layout?.[c],delete t.grid?.[c],delete t.pieces?.[c]}}function wf(t,e,o){let n={part:t.part,modifiers:{...re(t.modifiers)?t.modifiers:{}}},r=new Set([...Object.keys(t.slots??{}),...Object.keys(t.layout??{}),...Object.keys(t.grid??{}),...Object.keys(t.pieces??{})]);for(let i of r){let s=e?.slots[i];if(!s){(t.slots?.[i]?.length||t.grid?.[i]?.held?.length)&&o.add(ue.dropped);continue}zs(n,i,s,vf(s,t.slots?.[i],t.layout?.[i],t.grid?.[i],t.pieces?.[i],o))}return n}function zs(t,e,o,n){if(ff(n,Qe(o))){delete t.slots?.[e],t.slots&&!Object.keys(t.slots).length&&delete t.slots;return}(t.slots??={})[e]=n}function vf(t,e,o,n,r,i){let s=[],a=new Set;(e??t.default).forEach((b,_)=>{let T=He(b);if(!(t.kinds.includes(T)&&(Pt(b)?!xp(T)&&!a.has(T):xp(T))))return i.add(ue.dropped);Pt(b)&&a.add(T),s.push({piece:kp({id:Pt(b)?T:"c0",entry:structuredClone(b)},r),index:_})}),o?.nudge&&Object.values(o.nudge).some(b=>Array.isArray(b)&&(b[0]||b[1]))&&i.add(ue.nudges);let c=s.slice(0,oe),d=(n?.held??[]).map(b=>b.entry).filter(b=>{let _=b!==void 0&&t.kinds.includes(He(b))&&(!Pt(b)||!a.has(b));return _?Pt(b)&&a.add(b):i.add(ue.dropped),_}).map(b=>kp({id:Pt(b)?b:"c0",entry:structuredClone(b)},r)).slice(0,Math.max(0,oe-c.length)),u=t.grid??(n?Do:void 0);if(u){let b={...No(u)};return n&&(n.cols&&(b.cols=n.cols),n.rows&&(b.rows=n.rows),n.gapX!==void 0&&(b.gapX=n.gapX),n.gapY!==void 0&&(b.gapY=n.gapY),n.rowMin!==void 0&&(b.rowMin=n.rowMin)),{pieces:vn(c.map(T=>T.piece),b.cols,u.place,(T,N)=>n?.cells?.[c[N].index]),grid:b,...d.length?{held:d}:{}}}d.length&&i.add(ue.dropped);let p=yf(c,o);if(p.every(b=>b.items.length===1&&!b.align))return{pieces:c.map(b=>b.piece)};let f=[],g=0;for(let b of p)for(let _=0;_<b.items.length;_+=12){let T=b.items.slice(_,_+12);g+=1;let N=T.length,M=Math.floor(12/N),O=1;T.forEach((ct,dt)=>{let kt=dt===N-1?13-O:M,W={c:O,w:kt,r:g,h:1},Y=b.align==="between"?dt===0?"start":dt===N-1?"end":"center":Cp(b.align);Y&&(W.x=Y),f.push({...ct,cell:W}),O+=kt})}return{pieces:f,grid:No(Do)}}function kp(t,e){let o=Pt(t.entry)?e?.[t.entry]:void 0;return o&&(o.hide?.length||o.labels&&Object.keys(o.labels).length)&&(t.settings=structuredClone(o)),t}function yf(t,e){let o=[],n=0;return t.forEach(({piece:r,index:i},s)=>{let a=e?.row?.[i];for(s>0&&(a===void 0||a>n)&&(n+=1);o.length<=n;)o.push({items:[]});o[n].items.push(r)}),o.forEach((r,i)=>{let s=e?.align?.[String(i)];(s==="between"||Cp(s))&&(r.align=s)}),o.filter(r=>r.items.length)}function Lp(t,e){let o=t.tokens;if(!re(o)||!re(o.elements)||!Object.keys(e).length)return;let n=o.elements;o.elements=Object.fromEntries(Object.entries(n).map(([r,i])=>[e[r]??r,i]))}function xf(t,e,o){let n=typeof t.libraryVersion=="number"?t.libraryVersion:hi,r=e.migrations.filter(s=>s.version>n);if(!r.length)return;let i=re(t.parts)?t.parts:{};for(let s of r){for(let a of Object.values(i))if(re(a)){for(let[l,c]of Object.entries(s.slotRenames[a.part]??{})){let d=a.slots?.[l];if(d)if(delete a.slots[l],a.slots[c]){let u=a.slots[c],p=new Set(fo([{arrangement:u}]).map(g=>g.id)),f=[...d.pieces,...d.held??[]].filter(g=>!p.has(g.id)).map(({cell:g,...b})=>b);f.length<d.pieces.length+(d.held?.length??0)&&o.add(ue.dropped),u.grid?u.held=[...u.held??[],...f].slice(0,oe):u.pieces=[...u.pieces,...f].slice(0,oe)}else a.slots[c]=d}for(let[l,c]of Object.entries(s.retired[a.part]??{}))if(!(!re(a.modifiers)||!(l in a.modifiers))){if(a.modifiers[l]===!1)for(let d of Object.values(a.slots??{}))d.pieces=d.pieces.filter(u=>u.id!==c),d.held&&(d.held=d.held.filter(u=>u.id!==c));delete a.modifiers[l]}}Lp(t,s.addressRenames)}t.libraryVersion=e.version}var mi=class extends Error{},bt=t=>{throw new mi(t)};function Zo(t){let e=t.entry;return typeof e=="string"?Ne[e]??e:e.kind==="link"?`Link "${e.label}"`:e.kind==="fact"?`Fact "${e.label}"`:"Your words"}function Ap(t,e,o){let n=structuredClone(t),r=[],i=new Set;try{Cf(n,e,o,r,i)}catch(a){if(a instanceof mi)return{ok:!1,reason:a.message};throw a}let s=ii(n.parts,o,i);return s.length?{ok:!1,reason:s[0]}:{ok:!0,spec:n,notes:r}}function he(t,e,o,n){let r=t.parts[e.section],i=r&&o.parts[r.part]?.slots[e.slot];if(!r||!i)return bt(`There is no spot "${e.slot}" here`);let s=er(e.section,i.template);return n.add(s),{ref:e,pick:r,def:i,a:structuredClone(Ho(r,i,e.slot)),component:s}}function me(t){let e=t.a;e.held&&!e.held.length&&delete e.held,e.grid&&e.pieces.sort((o,n)=>ri(o.cell,n.cell)),JSON.stringify(e)===JSON.stringify(Qe(t.def))?(delete t.pick.slots?.[t.ref.slot],t.pick.slots&&!Object.keys(t.pick.slots).length&&delete t.pick.slots):(t.pick.slots??={})[t.ref.slot]=e}var Ep=(t,e)=>t.section===e.section&&t.slot===e.slot;function Go(t,e){let o=t.a.pieces.findIndex(n=>n.id===e);return o>=0?{list:"pieces",i:o,piece:t.a.pieces[o]}:(o=t.a.held?.findIndex(n=>n.id===e)??-1,o>=0?{list:"held",i:o,piece:t.a.held[o]}:bt("That piece is not in this spot"))}function Ps(t,e){let o=Go(t,e);(o.list==="pieces"?t.a.pieces:t.a.held).splice(o.i,1);let{cell:n,...r}=o.piece;return r}function Fs(t,e,o,n){if((t.a.pieces.some(s=>s.id===e.id)||t.a.held?.some(s=>s.id===e.id))&&bt(`${Zo(e)} is already in this spot`),t.def.kinds.includes(He(e.entry))||bt(`This spot does not take ${Zo(e)}`),o.kind==="insert"){t.a.grid&&bt("This spot places pieces freely. Drop it on the cells.");let s=Math.max(0,Math.min(t.a.pieces.length,Math.round(o.index)));t.a.pieces.splice(s,0,e);return}t.a.grid||bt("This spot keeps its pieces in order. Turn on Place freely first.");let r=ni(o.cell,t.a.grid.cols),i=o.cell;if(!r||r.c!==i.c||r.w!==i.w||r.r!==i.r||r.h!==i.h||r.r+r.h-1>Yt)return bt("That place is outside the grid");kf(t,r,n),t.a.pieces.push({...e,cell:r})}function kf(t,e,o){let n=t.a.pieces.filter(r=>r.cell&&wn(r.cell,e));if(n.length){t.a.pieces=t.a.pieces.filter(r=>!n.includes(r)),t.a.held=[...t.a.held??[],...n.map(({cell:r,...i})=>i)];for(let r of n)o.push(`${Zo(r)} went to Waiting`)}}function $p(t,e,o,n,r){let i=Math.floor(e/t),s=1;return Array.from({length:t},(a,l)=>{let c=l===t-1?e-s+1:i,d={c:s,w:c,r:o,h:1};return n&&(d.x=n),r&&(d.y=r),s+=c,d})}function Cf(t,e,o,n,r){switch(e.t){case"drop":{let i=he(t,e.piece,o,r),s=Ep(e.piece,e.target.slot),a=s?i:he(t,e.target.slot,o,r);a.component!==i.component&&bt("Pieces stay in their own part of the skin");let l=Ps(i,e.piece.id);Fs(a,l,e.target,n),me(i),s||me(a);return}case"add":{let i=he(t,e.target.slot,o,r),s=structuredClone(e.entry);Pt(s)||(s.kind==="link"?Ye(s.label)&&Zr(s.href):s.kind==="fact"?Ye(s.label)&&Number.isInteger(s.field)&&s.field>0:Kr(s.text))||bt("That piece needs its words checked");let a=Ee(t.parts,o).get(i.component)??[],l=Pt(s)?s:Id(fo(a));Fs(i,{id:l,entry:s},e.target,n),me(i);return}case"resize":{let i=he(t,e.piece,o,r);if(!i.a.grid)return bt("Only pieces placed freely change size");let s=Go(i,e.piece.id);s.list!=="pieces"&&bt("Place it first");let a=s.piece.cell,l={c:a.c,r:a.r,w:Math.round(e.w),h:Math.round(e.h)};(l.w<1||l.h<1||l.c+l.w-1>i.a.grid.cols||l.r+l.h-1>Yt)&&bt("It does not fit there"),i.a.pieces.some(c=>c.id!==s.piece.id&&wn(c.cell,l))&&bt("Not enough free room"),s.piece.cell=l,me(i);return}case"align":{let i=he(t,e.piece,o,r);if(!i.a.grid)return bt("Only pieces placed freely line up in their cells");let s=Go(i,e.piece.id);s.list!=="pieces"&&bt("Place it first");let a={...s.piece.cell};for(let l of["x","y"]){if(!(l in e))continue;let c=e[l];c===void 0?delete a[l]:Je.includes(c)?a[l]=c:bt("Unknown line-up")}s.piece.cell=a,me(i);return}case"remove":{let i=he(t,e.piece,o,r),s=Go(i,e.piece.id),a=Ps(i,e.piece.id);i.a.grid&&s.list==="pieces"&&(i.a.held=[...i.a.held??[],a],n.push(`${Zo(a)} went to Waiting`)),me(i);return}case"unhold":{let i=he(t,e.piece,o,r);Go(i,e.piece.id).list!=="held"&&bt("That piece is not waiting");let s=Ps(i,e.piece.id);Fs(i,s,{kind:"cell",slot:e.piece,cell:e.cell},n),me(i);return}case"freeOn":{let i=he(t,e.slot,o,r);if(i.a.grid)return bt("This spot already places pieces freely");let s=i.a.pieces;if(i.def.grid)i.a={pieces:vn(s,i.def.grid.cols,i.def.grid.place,()=>{}),grid:No(i.def.grid)};else{let a=No(Do),l=[];if(i.def.axis==="column")s.forEach((c,d)=>l.push({...c,cell:{c:1,w:a.cols,r:d+1,h:1}}));else for(let c=0,d=1;c<s.length;c+=a.cols,d++){let u=s.slice(c,c+a.cols);$p(u.length,a.cols,d,"start","center").forEach((p,f)=>l.push({...u[f],cell:p}))}i.a={pieces:l,grid:a}}me(i);return}case"freeOff":{let i=he(t,e.slot,o,r);if(!i.a.grid)return bt("This spot already keeps its pieces in order");let s=i.a.pieces.map(({cell:a,...l})=>l);for(let a of i.a.held??[])Pt(a.entry)?n.push(`${Zo(a)} went back to Add pieces`):s.push(a);i.a={pieces:s},me(i);return}case"split":{let i=he(t,e.piece,o,r),s=Go(i,e.piece.id);s.list!=="pieces"&&bt("Place it first");let a=He(s.piece.entry),l=Wr[a];if(!l)return bt(`${Zo(s.piece)} does not split`);let c=Ee(t.parts,o).get(i.component)??[],d=new Set(fo(c).map(p=>p.id)),u=l.filter(p=>i.def.kinds.includes(p)&&!d.has(p));if(u.length||bt("Nothing to split into here"),i.a.grid){let p=s.piece.cell;p.w<u.length&&bt(`Make it at least ${u.length} columns wide first`);let f=$p(u.length,p.w,p.r,"start").map(g=>({...g,c:g.c+p.c-1,h:p.h}));i.a.pieces.splice(s.i,1,...u.map((g,b)=>({id:g,entry:g,cell:f[b]})))}else i.a.pieces.splice(s.i,1,...u.map(p=>({id:p,entry:p})));me(i);return}case"settings":{let i=he(t,e.piece,o,r),s=Go(i,e.piece.id);Pt(s.piece.entry)||bt("Edit this piece's words instead");let a=e.settings;if(!a||!a.hide?.length&&!(a.labels&&Object.keys(a.labels).length))delete s.piece.settings;else{a.hide&&!a.hide.every(c=>/^\w+$/.test(c))&&bt("Unknown fact"),a.labels&&!Object.entries(a.labels).every(([c,d])=>/^\w+$/.test(c)&&Ye(d))&&bt("A label needs 1 to 40 characters, with no < or >");let l={};a.hide?.length&&(l.hide=[...a.hide]),a.labels&&Object.keys(a.labels).length&&(l.labels={...a.labels}),s.piece.settings=l}me(i);return}case"box":{let i=he(t,e.slot,o,r);if(!i.a.grid)return bt("Turn on Place freely first");let s={...i.a.grid},a=e.box,l=(c,d,u)=>c===void 0||Number.isInteger(c)&&c>=d&&c<=u;if((!l(a.cols,1,ho)||!l(a.rows,1,Yt)||!l(a.gapX,0,gn)||!l(a.gapY,0,gn)||!l(a.rowMin,0,Xr))&&bt("That setting is out of range"),a.rows!==void 0&&(s.rows=a.rows),"rows"in a&&a.rows===void 0&&delete s.rows,a.gapX!==void 0&&(s.gapX=a.gapX),a.gapY!==void 0&&(s.gapY=a.gapY),a.rowMin!==void 0&&(s.rowMin=a.rowMin),a.cols!==void 0&&a.cols!==s.cols){let c=s.cols,d=a.cols,u=p=>{let f=Math.min(d,Math.floor((p.c-1)*d/c)+1),g=Math.max(1,Math.min(d-f+1,Math.round(p.w*d/c)));return{...p,c:f,w:g}};s.cols=d,i.a.pieces=vn(i.a.pieces,d,{},p=>u(p.cell))}i.a.grid=s,me(i);return}case"reset":{let i=he(t,e.slot,o,r),s=(Ee(t.parts,o).get(i.component)??[]).filter(p=>!Ep(p,e.slot)),a=new Map;for(let p of Ee(t.parts,o).get(i.component)??[])for(let f of p.def.default)a.set(f,(a.get(f)??0)+1);let l=new Map;for(let p of fo(s))Pt(p.entry)&&l.set(p.id,(l.get(p.id)??0)+1);let c=Qe(i.def),d=p=>(l.get(p.id)??0)<Math.max(1,a.get(p.id)??0),u=c.pieces.filter(p=>!d(p));for(let p of u)n.push(`${Zo(p)} stays where you put it`);i.a={...c,pieces:c.pieces.filter(d)},me(i);return}}}var fi=class{past=[];future=[];lastKey=null;lastAt=0;record(e,o,n=Date.now()){o!==void 0&&o===this.lastKey&&n-this.lastAt<700&&this.past.length>0||(this.past.push(JSON.stringify(e)),this.past.length>60&&this.past.shift()),this.future=[],this.lastKey=o??null,this.lastAt=n}undo(e){let o=this.past.pop();return o===void 0?null:(this.future.push(JSON.stringify(e)),this.lastKey=null,JSON.parse(o))}redo(e){let o=this.future.pop();return o===void 0?null:(this.past.push(JSON.stringify(e)),this.lastKey=null,JSON.parse(o))}canUndo(){return this.past.length>0}canRedo(){return this.future.length>0}clear(){this.past=[],this.future=[],this.lastKey=null}};var gi=class{constructor(e,o,n=()=>{}){this.lib=e;this.onChange=n;this.current=structuredClone(o)}lib;onChange;current;history=new fi;spec(){return this.current}dispatch(e){let o=Ap(this.current,e,this.lib);return o.ok&&(this.history.record(this.current),this.current=o.spec,this.onChange(this.current,"edit")),o}look(e,o){let n=JSON.stringify(this.current);o(this.current),JSON.stringify(this.current)!==n&&(this.history.record(JSON.parse(n),e),this.onChange(this.current,"look"))}load(e,o=!1){o?this.history.clear():this.history.record(this.current),this.current=structuredClone(e),this.onChange(this.current,"load")}undo(){let e=this.history.undo(this.current);e&&(this.current=e,this.onChange(this.current,"undo"))}redo(){let e=this.history.redo(this.current);e&&(this.current=e,this.onChange(this.current,"redo"))}canUndo(){return this.history.canUndo()}canRedo(){return this.history.canRedo()}};var Sf=["index","forum","topic","profile","members"],wi=class extends Error{},Me=()=>{throw new wi},go=t=>t&&typeof t=="object"&&!Array.isArray(t)?t:Me(),to=(t,e,o)=>typeof t=="number"&&Number.isInteger(t)&&t>=e&&t<=o?t:Me(),Bs=t=>typeof t=="number"&&Number.isFinite(t)?t:Me(),Is=t=>typeof t=="boolean"?t:Me(),Ae=(t,e,o)=>typeof t=="string"&&t.length<=e&&(!o||o.test(t))?t:Me(),lr=(t,e)=>e.includes(t)?t:Me();function Ds(t){let e=go(t);return{section:lr(e.section,Tt),slot:Ae(e.slot,40,/^[\w-]+$/)}}function bi(t){let e=go(t),o=Ae(e.id,40);return!Es.test(o)&&!$s.test(o)&&Me(),{...Ds(e),id:o}}function Lf(t){let e=go(t),o={c:to(e.c,1,ho),w:to(e.w,1,ho),r:to(e.r,1,Yt),h:to(e.h,1,Yt)};return e.x!==void 0&&(o.x=lr(e.x,Je)),e.y!==void 0&&(o.y=lr(e.y,Je)),o}function Mp(t){let e=go(t);return e.kind==="insert"?{kind:"insert",slot:Ds(e.slot),index:to(e.index,0,oe)}:e.kind==="cell"?{kind:"cell",slot:Ds(e.slot),cell:Lf(e.cell)}:Me()}function Ef(t){let e=go(t),o={a:Ae(e.a,200,id),tag:Ae(e.tag,20,/^[a-z][a-z0-9-]*$/)};if(e.text!==void 0&&(o.text=Ae(e.text,200)),e.fg!==void 0&&(o.fg=Ae(e.fg,80)),e.bg!==void 0&&((!Array.isArray(e.bg)||e.bg.length>40)&&Me(),o.bg=e.bg.map(n=>Ae(n,200))),e.theme!==void 0&&(o.theme=lr(e.theme,["light","dark"])),e.now!==void 0){let n=go(e.now);Object.keys(n).length>30&&Me(),o.now=Object.fromEntries(Object.entries(n).map(([r,i])=>[Ae(r,30,/^\w+$/),typeof i=="number"?Bs(i):Ae(i,80)]))}return o}function Tp(t){try{let e=go(t),o=to(e.gen,0,Number.MAX_SAFE_INTEGER);switch(e.t){case"ready":return{t:"ready",gen:o};case"drop":return{t:"drop",gen:o,piece:bi(e.piece),target:Mp(e.target)};case"add":return{t:"add",gen:o,target:e.target===null?null:Mp(e.target)};case"resize":return{t:"resize",gen:o,piece:bi(e.piece),w:to(e.w,1,ho),h:to(e.h,1,Yt)};case"remove":return{t:"remove",gen:o,piece:bi(e.piece)};case"pick":{if(!Array.isArray(e.chain)||!e.chain.length||e.chain.length>13)return Me();let n={t:"pick",gen:o,chain:e.chain.map(Ef)};return e.piece!==void 0&&e.piece!==null&&(n.piece=bi(e.piece)),n}case"scroll":{let n=go(e.anchor);return{t:"scroll",gen:o,anchor:{value:n.value===null?null:Ae(n.value,200),offset:Bs(n.offset),top:Bs(n.top)}}}case"key":return{t:"key",gen:o,key:Ae(e.key,20),ctrl:Is(e.ctrl),meta:Is(e.meta),shift:Is(e.shift)};case"found":return{t:"found",gen:o,count:to(e.count,0,1e6)};case"go":return{t:"go",gen:o,page:lr(e.page,Sf)};default:return null}}catch(e){if(e instanceof wi)return null;throw e}}var $f=4e3,vi=class{constructor(e,o,n,r=()=>{}){this.onMessage=n;this.onShow=r;let i=o.cloneNode(!1);i.id=`${o.id}-b`,o.after(i),this.frames=[o,i],e.style.position="relative";for(let s of this.frames)Object.assign(s.style,{position:"absolute",top:"0",left:"0"});this.hide(i),addEventListener("message",s=>this.receive(s))}onMessage;onShow;frames;front=0;shown=-1;pending=-1;timer;all(){return[...this.frames]}shownFrame(){return this.frames[this.front]}get gen(){return this.shown}show(e,o){this.pending=o;let n=this.frames[1-this.front];n.srcdoc=e,clearTimeout(this.timer),this.timer=setTimeout(()=>this.swap(o),$f)}toFrame(e,o){let n=this.shownFrame(),r=n.getBoundingClientRect(),i=n.offsetWidth?r.width/n.offsetWidth:1;return{x:(e-r.left)/i,y:(o-r.top)/i}}post(e){this.shown<0||this.shownFrame().contentWindow?.postMessage({...e,gen:this.shown},"*")}hide(e){e.style.visibility="hidden",e.style.pointerEvents="none",e.setAttribute("aria-hidden","true"),e.tabIndex=-1}swap(e){if(e!==this.pending)return;clearTimeout(this.timer);let o=this.frames[this.front];this.front=1-this.front;let n=this.frames[this.front];this.shown=e,this.pending=-1,n.style.visibility="",n.style.pointerEvents="",n.removeAttribute("aria-hidden"),n.removeAttribute("tabindex"),this.hide(o),this.onShow()}receive(e){let o=this.frames.findIndex(r=>r.contentWindow===e.source);if(o<0)return;let n=Tp(e.data);if(n){if(n.t==="ready"){o!==this.front&&n.gen===this.pending&&this.swap(n.gen);return}o===this.front&&n.gen===this.shown&&this.onMessage(n)}}};async function cr(t,e={}){let o=await fetch(t,{credentials:"same-origin",...e,headers:{"content-type":"application/json",...e.headers??{}}}),n=await o.json().catch(()=>({}));if(!o.ok)throw new Error(n.error||"Something went wrong. Please try again.");return n}async function Rp(){try{return!!(await cr("/api/me")).user}catch{return!1}}var _p=()=>cr("/api/skins"),Op=t=>cr(`/api/skins/${encodeURIComponent(t)}`),zp=(t,e,o)=>cr("/api/skins",{method:"POST",body:JSON.stringify({...o?{id:o}:{},name:t,spec:Fp(e)})}),Pp=t=>cr(`/api/skins/${encodeURIComponent(t)}`,{method:"DELETE"});function Ns(t){return!!t.images.background?.startsWith("blob:")}function Fp(t){if(!Ns(t))return t;let e=structuredClone(t);return delete e.images.background,e}var Hs="musewith-preview-draft";function Ip(){try{let t=JSON.parse(localStorage.getItem(Hs)??"null");return t&&typeof t.base=="string"&&t.spec&&typeof t.spec=="object"?t:null}catch{return null}}function Bp(t){try{localStorage.setItem(Hs,JSON.stringify({...t,spec:Fp(t.spec)}))}catch{}}function yi(){try{localStorage.removeItem(Hs)}catch{}}var Ys=matchMedia(Os),Af="/skin-builder/preview/pack/",Vs=new Map;function Ko(t){return Vs.has(t)||Vs.set(t,fetch(Af+t).then(e=>{if(!e.ok)throw new Error(`Could not load ${t}`);return e.json()})),Vs.get(t)}var H={spec:"",page:"index",theme:"light",viewer:"member",width:matchMedia("(max-width: 699px)").matches?"phone":"desktop",zoom:!1,scroll:null,picked:null},Ws=new Map,Cn,kn=[];function Mf(t){let e={"m-2":"m-4","g-2":"g-4","acp-0":"acp-1","mcp-0":"mcp-1","group-2":"group-4"};return t=t.replace(/(<span\b[^>]*\bclass="[\w-]*username\b[^"]*"[^>]*>)\s*(<\/span>)/g,"$1Member Name$2"),t.replace(/\bclass=(["'])([^"']*)\1/g,(o,n,r)=>`class=${n}${r.split(/(\s+)/).map(i=>e[i]??i).join("")}${n}`)}var J=t=>document.getElementById(t);function Te(){let t=Ws.get(H.spec);if(!t){let e=(kn.find(o=>o.id===H.spec)??kn[0]).spec;Ws.set(H.spec,t=new gi(Cn,e,Tf))}return t}var Xo=()=>Te().spec();function Tf(t,e){e!=="load"&&Gs(),Js(),e!=="look"&&(e!=="edit"&&(H.picked=null),Si?.(),eo())}function qs(t,e=[]){try{let o=Sp(t,Cn),n=[...new Set([...e,...o.notes])];return n.length&&Gt(n.join(" ")),o.spec}catch(o){return Gt(o instanceof qo?o.message:"This skin couldn't be opened."),null}}var bo,js=null,Kp=()=>!1,Dp=t=>`${t.section}/${t.slot}/${t.id}`;function Rf(t){switch(t.t){case"scroll":H.scroll=t.anchor;return;case"pick":H.picked=If(t.chain,t.piece?Dp(t.piece):void 0),Xp?.();return;case"drop":xi({t:"drop",piece:t.piece,target:t.target});return;case"add":js&&t.target&&xi({t:"add",entry:js,target:t.target}),js=null;return;case"resize":xi({t:"resize",piece:t.piece,w:t.w,h:t.h});return;case"remove":H.picked?.piece?.startsWith(Dp(t.piece))&&(H.picked=null),xi({t:"remove",piece:t.piece});return;case"key":t.key==="Escape"?H.picked&&(H.picked=null,bo.post({t:"select",address:null}),Si?.()):Kp({key:t.key,ctrlKey:t.ctrl,metaKey:t.meta,shiftKey:t.shift});return;case"found":{if(!Ve)return;let e=t.count===0?Ve.pages.shift():void 0;e?(H.page=e,H.scroll=null,eo()):Ve=null;return}case"go":H.page=t.page,H.scroll=null,eo();return}}function xi(t){Ve=null;let e=Te().dispatch(t);e.ok?e.notes.length&&Gt(e.notes.join(". ")+"."):Gt(e.reason)}var ut={id:"",spec:null,list:[],max:25,member:!1},Gt=t=>J("pv-save-status").textContent=t;function Js(){let t=Ws.get(H.spec);J("pv-undo").disabled=!t?.canUndo(),J("pv-redo").disabled=!t?.canRedo()}var Np;function Gs(){clearTimeout(Np),Np=setTimeout(()=>Bp({base:H.spec,...ut.id?{savedId:ut.id}:{},name:J("pv-name").value,spec:Xo()}),400)}var Us=()=>{};function Ci(){if(J("pv-back").textContent=ut.id?"Back to saved":"Start over",J("pv-login").hidden=ut.member,J("pv-save-tools").hidden=!ut.member,!ut.member)return;J("pv-save").textContent=ut.id?"Save changes":"Save",J("pv-save-new").hidden=!ut.id,J("pv-delete").hidden=!ut.id;let t=J("pv-saved");t.replaceChildren(Object.assign(document.createElement("option"),{value:"",textContent:ut.list.length?`Your saved skins (${ut.list.length} of ${ut.max})`:"No saved skins yet"}),...ut.list.map(e=>Object.assign(document.createElement("option"),{value:e.id,textContent:e.name}))),t.value=ut.id,t.disabled=!ut.list.length}async function Zs(){let t=await _p();ut.list=t.skins,ut.max=t.max}async function Hp(t,e){Gt("Opening\u2026");try{let o=await Op(t);Gt(`Opened ${o.name}.`);let n=qs(o.spec,o.notes);if(!n)return;ut.id=o.id,ut.spec=structuredClone(n),J("pv-name").value=o.name,history.replaceState(null,"",`?skin=${encodeURIComponent(o.id)}`),yi(),Te().load(n,!0)}catch(o){Gt(o.message)}Ci(),e(),eo()}async function Vp(t){let e=J("pv-name"),o=e.value.trim()||Xo().board.name;e.value=o;let n=Xo();Gt("Saving\u2026");try{let r=await zp(o,n,t?void 0:ut.id||void 0);ut.id=r.id,ut.spec=structuredClone(n),history.replaceState(null,"",`?skin=${encodeURIComponent(r.id)}`),await Zs(),yi(),Gt(`Saved ${r.name}.${Ns(n)?" The picture from this device stays here only. Paste its address from your board's File Manager to keep it.":""}`)}catch(r){Gt(r.message)}Ci()}var Ve=null;function jp(){Ve&&bo.post({t:"find",hex:Ve.hex,kind:Ve.kind})}var Xp,Yp=new Map;function Jp(t){let[e,o,n]=t.split("/");return!e||!o||!n||!Tt.includes(e)?null:{section:e,slot:o,id:n}}function _f(t){let e=Jp(t);if(!e)return[];let o=Xo().parts[e.section],n=Cn.parts[o.part]?.slots[e.slot];if(!n)return[];let r=Ho(o,n,e.slot).pieces.find(i=>i.id===e.id);return!r||typeof r.entry!="string"?[]:(Wr[r.entry]??[]).filter(i=>n.kinds.includes(i))}var Of={mini_profile:"Mini profile",post_row:"Post",profile:"Profile",forum_row:"Forum row",cat_head:"Category",topic_row:"Topic row",topic_list_head:"Topic list",board_stats:"Board stats",memberlist_row:"Member list entry",memberlist_head:"Member list",subf_head:"Subforums",redirect_row:"Link forum",crumbs:"Breadcrumb"},zf={a:"link",img:"picture",p:"words",ul:"list",ol:"list",li:"line in a list",button:"button",input:"box to type in",form:"form",nav:"menu",span:"words",strong:"bold words",b:"bold words",em:"words",i:"words",time:"date",table:"table",tr:"table row",td:"table cell",th:"table cell",label:"label",svg:"drawing",details:"drop-down",summary:"drop-down title",select:"menu",h1:"heading",h2:"heading",h3:"heading",h4:"heading",h5:"heading",h6:"heading"};function Qp(t){let e=t.split("@")[0];if(e==="zones/wrapper")return"Page zone";if(e.includes("/")){let[n,r]=e.split("/");return r==="wrapper"?Pf[n.split(".")[0]]??"Page":Of[r]??"Page"}let o=Yp.get(e);return o?Ne[o]??"Piece":"Piece"}var Pf={header:"Header",navigation:"Menu"};function Up(t){let e=(t.text??"").replace(/\s+/g," ").trim(),o=e.length>28?`${e.slice(0,26)}\u2026`:e;return`${Qp(t.a)}: ${zf[t.tag]??"box"}${o?` "${o}"`:""}`}function tu(t){let e=r=>"#"+r.map(i=>Math.max(0,Math.min(255,Math.round(i))).toString(16).padStart(2,"0")).join(""),o=/^color\(srgb ([\d.e-]+) ([\d.e-]+) ([\d.e-]+)(?: \/ ([\d.]+))?\)/.exec(t??"");if(o)return{hex:e([o[1],o[2],o[3]].map(r=>Number(r)*255)),alpha:o[4]===void 0?1:Number(o[4])};let n=/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?/.exec(t??"");return n?{hex:e([n[1],n[2],n[3]].map(Number)),alpha:n[4]===void 0?1:Number(n[4])}:null}var Ks=t=>{let e=tu(t);return e&&e.alpha>0?e.hex:""};function Ff(t){if(!Array.isArray(t))return"";let e=t.map(n=>tu(String(n))).filter(n=>!!n&&n.alpha>0);if(!e.length)return"";let o=e[e.length-1].hex;for(let n=e.length-2;n>=0;n--)o=ro(o,e[n].hex,Math.min(1,e[n].alpha));return o}function Wp(t,e){let o=Ks(String(t.fg??"")),n=Ff(t.bg);return o&&n&&(e==="light"||e==="dark")?{theme:e,color:o,behind:n}:void 0}function If(t,e){let o=t[0],n=o.now??{},r=i=>typeof n[i]=="number"&&Number.isFinite(n[i])?n[i]:0;return{address:o.a,name:Up(o),parents:t.slice(1).map(i=>({address:i.a,name:Up(i),seen:Wp(i,o.theme)})),seen:Wp(o,o.theme),now:{size:r("size"),weight:r("weight"),spacing:r("spacing"),lineHeight:Math.round(r("lineHeight")*20)/20,padX:r("padX"),padY:r("padY"),radius:r("radius"),opacity:r("opacity"),color:Ks(String(n.color??"")),background:Ks(String(n.background??"")),width:r("width"),pic:n.pic===1},phone:H.width==="phone",...e?{piece:e}:{}}}var qp=0,Bf=0;function Df(t,e){let o={},n={};for(let[r,i]of Ee(t.parts,Cn)){n[r]=[...new Set(fo(i).filter(s=>Pt(s.entry)).map(s=>He(s.entry)))];for(let{section:s,slot:a,def:l,arrangement:c}of i){let d={component:er(s,l.template),takes:l.kinds,mode:c.grid?"grid":"flow",axis:l.axis};if(c.grid){d.cols=c.grid.cols,d.cells=c.pieces.map(p=>({id:p.id,cell:p.cell}));let u=l.grid?.place??{};d.sizes=Object.fromEntries(Object.entries(u).map(([p,f])=>[p,{w:f.w,h:f.h}]))}o[`${s}/${a}`]=d}}return{gen:e,mode:H.width==="phone"||Ys.matches?"pick":"edit",slots:o,own:n,names:Ne,picked:H.picked?.address??null,scroll:H.scroll}}var Xs={},Si=null;async function eo(){let t=++qp,e=J("pv-status");e.textContent="Loading\u2026";try{let o=Xo();Js();let[n,r]=await Promise.all([Ko("base.json"),Ko(`pages/${H.page}.json`)]),i=Object.values(o.parts).map(g=>g.part),s={};await Promise.all(i.map(async g=>s[g]=await Ko(`parts/${g}.json`)));for(let g of Object.values(s))for(let b of Object.values(g.manifest.slots??{}))for(let[_,T]of Object.entries(b.blocks))T&&Yp.set(T,_);if(t!==qp)return;let a={};for(let g of Tt){let b=s[o.parts[g].part];Object.assign(a,Kd(b.manifest,o.parts[g],_=>b.blocks[_]?.fields))}Xd(o.tokens)||delete a.cover,JSON.stringify(a)!==JSON.stringify(Xs)&&(Xs=a,Si?.());let l=o.tokens.themes,c=!!l.light,d=!!l.dark;H.theme==="dark"&&!d&&(H.theme="light"),H.theme==="light"&&!c&&(H.theme="dark");for(let g of document.querySelectorAll("[data-theme-pick]")){let b=g.dataset.themePick;g.hidden=b==="dark"?!d:!c}let u=ep(o,{base:n,page:r,parts:s},H.page,{theme:H.theme,markPieces:!0,inspect:!0}).html,p=H.viewer==="member"?Mf(u):u,f=++Bf;bo.show(yp(ip(rp(p).html),Df(o,f),'"use strict";(()=>{var xt=Object.defineProperty;var wt=(n,t,e)=>t in n?xt(n,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):n[t]=e;var y=(n,t,e)=>wt(n,typeof t!="symbol"?t+"":t,e);var yt={newTopic:{label:"New Topic",macros:["A_POST"],size:"large"},reply:{label:"Add Reply",macros:["A_REPLY"],size:"large"},poll:{label:"New Poll",macros:["A_POLL"],size:"large"},closed:{label:"Closed",macros:["A_LOCKED_B","A_POLLONLY_B"],size:"large"},fastReply:{label:"Fast Reply",macros:["T_QREPLY"],size:"large"},topicOptions:{label:"Topic Options",macros:["T_OPTS"],size:"large"},addEvent:{label:"Add Event",macros:["CAL_NEWEVENT"],size:"large"},quote:{label:"Quote",macros:["P_QUOTE"],size:"small"},edit:{label:"Edit",macros:["P_EDIT"],size:"small"},delete:{label:"Delete",macros:["P_DELETE"],size:"small"},report:{label:"Report",macros:["P_REPORT"],size:"small"},pm:{label:"PM",macros:["P_MSG"],size:"small"},email:{label:"Email",macros:["P_EMAIL"],size:"small"},website:{label:"Website",macros:["P_WEBSITE"],size:"small"},card:{label:"Card",macros:["ADDRESS_CARD"],size:"small"}},ee=Object.keys(yt);var U=/^[\\w.-]+(\\/[\\w-]+)?@\\d+(\\.\\d+)*$/;var N=/^c\\d+$/;var _=class extends Error{},A=()=>{throw new _},Rt=n=>n&&typeof n=="object"&&!Array.isArray(n)?n:A();var j=n=>typeof n=="number"&&Number.isFinite(n)?n:A(),Lt=n=>typeof n=="boolean"?n:A(),G=(n,t,e)=>typeof n=="string"&&n.length<=t&&(!e||e.test(n))?n:A(),q=(n,t)=>t.includes(n)?n:A();function Q(n,t){try{let e=Rt(n);if(e.gen!==t)return null;switch(e.t){case"armAdd":return{t:"armAdd",gen:t,kind:G(e.kind,40,/^[\\w-]+$/),own:Lt(e.own)};case"pointer":return{t:"pointer",gen:t,phase:q(e.phase,["move","up","cancel"]),x:j(e.x),y:j(e.y)};case"find":return{t:"find",gen:t,hex:G(e.hex,7,/^#[0-9a-fA-F]{6}$/),kind:q(e.kind,["text","fill","line"])};case"select":return{t:"select",gen:t,address:e.address===null?null:G(e.address,200,U)};default:return null}}catch(e){if(e instanceof _)return null;throw e}}var At={w:4,h:1},B=(n,t)=>n.section===t.section&&n.slot===t.slot,Z=n=>(n.right-n.left)*(n.bottom-n.top),Mt=(n,t)=>n.left>=t.left-1&&n.right<=t.right+1&&n.top>=t.top-1&&n.bottom<=t.bottom+1;function Ct(n){let t={left:n.left-12,top:n.top-12,right:n.right+12,bottom:n.bottom+12};if(t.bottom-t.top<32){let o=(t.top+t.bottom)/2;t.top=o-32/2,t.bottom=o+32/2}return t}function vt(n,t,e){let o=Ct(n.rect);if(t.x<o.left||t.x>o.right||t.y<o.top||t.y>o.bottom||!n.takes.includes(e.kind)||e.component!==void 0&&e.component!==n.component)return!1;let r=!!e.piece&&e.component===n.component;return!(e.own&&((n.pieces.some(s=>s.id===e.kind)||n.cells?.some(s=>s.id===e.kind))&&!(e.piece&&B(e.piece,n.slot))||n.ownInComponent.includes(e.kind)&&!r)||e.self?.some(i=>Mt(n.rect,i)))}function tt(n,t,e){let o=n.filter(i=>vt(i,t,e));if(!o.length)return null;o.sort((i,s)=>s.depth-i.depth||Z(i.rect)-Z(s.rect));let r=o[0];return{target:r.mode==="grid"?Ot(r,t,e):Pt(r,t,e),at:r}}function _t(n,t,e){return e==="column"?(n.top+n.bottom)/2<t.y:t.y>n.bottom?!0:t.y<n.top?!1:(n.left+n.right)/2<t.x}function Pt(n,t,e){let o=e.piece&&B(e.piece,n.slot)?e.piece.id:void 0,r=n.pieces.filter(i=>i.id!==o&&_t(i.rect,t,n.axis)).length;return{kind:"insert",slot:n.slot,index:r}}function J(n,t){let e=0,o=1/0;return n.forEach(([r,i],s)=>{let a=t<r?r-t:t>i?t-i:0;a<o&&(o=a,e=s)}),e+1}var It=(n,t)=>n.c<t.c+t.w&&t.c<n.c+n.w&&n.r<t.r+t.h&&t.r<n.r+n.h;function M(n,t,e){return(n.cells??[]).filter(o=>o.id!==e&&It(o.cell,t)).map(o=>o.id)}function Ot(n,t,e){let o=n.xs??[[n.rect.left,n.rect.right]],r=n.ys??[[n.rect.top,n.rect.bottom]],i=o.length,s=r.length,a=!!e.piece&&B(e.piece,n.slot),u=a?e.piece.id:void 0,m=a&&e.size?e.size:n.sizes?.[e.kind]??At,f=a&&e.grab?e.grab:[0,0],d=Math.max(1,Math.min(i,m.w)),c=Math.max(1,Math.min(s,m.h)),h=J(o,t.x),g=J(r,t.y),b=(p,w)=>({c:Math.max(1,Math.min(i-p+1,h-Math.min(f[0],p-1))),w:p,r:Math.max(1,Math.min(s-w+1,g-Math.min(f[1],w-1))),h:w}),l=b(d,c);if(!a&&!M(n,{c:h,w:1,r:g,h:1}).length){for(;d>1&&M(n,l=b(d,c)).length;)d--;for(;c>1&&M(n,l=b(d,c)).length;)c--;l=b(d,c)}return{kind:"cell",slot:n.slot,cell:l}}var Dt=4;function C(n,t){let e=0,o=1/0;return n.forEach(([r,i],s)=>{let a=t<r?r-t:t>i?t-i:0;a<o&&(o=a,e=s)}),e+1}function nt(n,t,e){let o=n[Math.min(n.length,e.c)-1],r=n[Math.min(n.length,e.c+e.w-1)-1],i=t[Math.min(t.length,e.r)-1],s=t[Math.min(t.length,e.r+e.h-1)-1];return{left:o[0],top:i[0],right:r[1],bottom:s[1]}}var et=(n,t)=>n.section===t.section&&n.slot===t.slot;function $t(n,t,e,o){let r=n.filter(c=>!c.pieces.length&&c.mode==="flow"&&c.takes.includes(o.kind)).map(c=>c.rect);if(!e||!t)return{target:null,spots:r};if(e.kind==="cell"){let c=o.piece&&et(o.piece,t.slot)?o.piece.id:void 0;return{target:e,spots:r,box:nt(t.xs??[[t.rect.left,t.rect.right]],t.ys??[[t.rect.top,t.rect.bottom]],e.cell),warn:M(t,e.cell,c).length}}let i=o.piece&&et(o.piece,t.slot)?o.piece.id:void 0,s=t.pieces.filter(c=>c.id!==i);if(!s.length)return{target:e,spots:r,box:t.rect};let a=3,u=s[e.index],m=s[e.index-1];if(t.axis==="column"){let c=u?u.rect.top-a:m.rect.bottom+a,h=(u??m).rect;return{target:e,spots:r,bar:{left:h.left,right:h.right,top:c-2,bottom:c+2}}}let f=(u??m).rect,d=u?f.left-a:f.right+a;return{target:e,spots:r,bar:{left:d-2,right:d+2,top:f.top,bottom:f.bottom}}}var P=class{constructor(t){y(this,"host",t);y(this,"state","idle");y(this,"pointer",-1);y(this,"from",{x:0,y:0});y(this,"grab",null);y(this,"scene",[]);y(this,"now",null)}press(t,e,o,r,i=!1){return this.state!=="idle"?!1:(this.pointer=t,this.from={x:e,y:o},this.grab=r,this.state="pressed",i&&this.begin(e,o),!0)}move(t,e,o){if(!(this.state==="idle"||t!==this.pointer)){if(this.state==="pressed"){if(Math.hypot(e-this.from.x,o-this.from.y)<Dt)return;this.begin(e,o);return}this.track(e,o)}}release(t,e,o){if(this.state==="idle"||t!==this.pointer)return;let r=this.state==="dragging";r&&this.track(e,o);let i=this.now,s=this.grab;if(this.end(),!(!r||!i)){if(s.kind==="resize"){i.size&&(i.size.w!==s.cell.w||i.size.h!==s.cell.h)&&this.host.send({t:"resize",piece:s.piece,...i.size});return}i.target&&(s.kind==="move"?this.host.send({t:"drop",piece:s.piece,target:i.target}):this.host.send({t:"add",target:i.target}))}}cancel(){this.state!=="idle"&&this.end()}rescan(){this.state==="dragging"&&(this.scene=this.host.scene())}listen(t){t.addEventListener("pointermove",e=>this.move(e.pointerId,e.clientX,e.clientY),!0),t.addEventListener("pointerup",e=>this.release(e.pointerId,e.clientX,e.clientY),!0),t.addEventListener("pointercancel",e=>{e.pointerId===this.pointer&&this.cancel()},!0),t.addEventListener("keydown",e=>{e.key==="Escape"&&this.state!=="idle"&&(e.preventDefault(),e.stopImmediatePropagation(),this.cancel())},!0),t.addEventListener("blur",()=>this.cancel()),t.addEventListener("scroll",()=>this.rescan(),!0)}lost(t){t===this.pointer&&this.cancel()}begin(t,e){this.state="dragging",this.scene=this.host.scene(),this.track(t,e)}track(t,e){let o=this.grab;if(o.kind==="resize"){let r=o.cell,i=Math.max(1,Math.min(o.xs.length-r.c+1,C(o.xs,t)-r.c+1)),s=Math.max(1,Math.min(o.ys.length-r.r+1,C(o.ys,e)-r.r+1));this.now={target:null,spots:[],box:nt(o.xs,o.ys,{...r,w:i,h:s}),size:{w:i,h:s}}}else{let r=tt(this.scene,{x:t,y:e},o.info);this.now=$t(this.scene,r?.at??null,r?.target??null,o.info)}this.host.draw(this.now)}end(){this.state="idle",this.pointer=-1,this.grab=null,this.now=null,this.scene=[],this.host.draw(null)}};var Nt="@keyframes mwpvhl{0%,100%{outline-color:rgba(255,46,136,.95)}50%{outline-color:rgba(255,46,136,.25)}}[data-mw-found]{outline:3px solid #ff2e88!important;outline-offset:2px!important;animation:mwpvhl .7s ease-in-out 4}";function ot(n,t,e){let o=n.defaultView;if(!n.querySelector("style[data-mw-find]")){let u=n.createElement("style");u.setAttribute("data-mw-find",""),u.textContent=Nt,n.head.appendChild(u)}for(let u of n.querySelectorAll("[data-mw-found]"))u.removeAttribute("data-mw-found");let r=parseInt(t.slice(1),16),i=`rgb(${r>>16&255}, ${r>>8&255}, ${r&255})`,s=[],a=n.body.getElementsByTagName("*");for(let u=0;u<a.length&&s.length<60;u++){let m=a[u],f=o.getComputedStyle(m);if(f.display==="none"||f.visibility==="hidden")continue;let d=m.getBoundingClientRect();if(d.width<2||d.height<2)continue;let c=!1;e==="text"?c=f.color===i&&[...m.childNodes].some(h=>h.nodeType===3&&!!h.textContent?.trim()):e==="line"?c=["Top","Right","Bottom","Left"].some(h=>parseFloat(f.getPropertyValue(`border-${h.toLowerCase()}-width`))>0&&f.getPropertyValue(`border-${h.toLowerCase()}-color`)===i):c=f.backgroundColor===i&&!s.some(h=>h.contains(m)),c&&s.push(m)}for(let u of s)u.setAttribute("data-mw-found","");return s[0]?.scrollIntoView({block:"center",behavior:"smooth"}),setTimeout(()=>s.forEach(u=>u.removeAttribute("data-mw-found")),3e3),s.length}var rt="This link works on your real board. The preview shows five sample pages: Index, Forum, Topic, Profile and Member list.";function Gt(n){let t;try{t=new URL(n,"https://board.example/")}catch{return null}if(!(t.pathname.endsWith("index.php")||t.pathname.endsWith("/")))return null;let e=t.searchParams,o=e.get("act");return e.get("showforum")?"forum":e.get("showtopic")?"topic":e.get("showuser")?"profile":o==="Members"?"members":!o||o==="idx"?"index":null}function it(n,t,e){n.addEventListener("click",o=>{let r=o.target?.closest?.("a[href]");if(!r)return;let i=(r.getAttribute("href")??"").trim(),s=i.toLowerCase();if(!s||s.startsWith("#")||s.startsWith("javascript:"))return;o.preventDefault();let a=Gt(i);a?t(a):e(rt,o.clientY)},!0),n.addEventListener("submit",o=>{o.preventDefault(),e(rt,o.target.getBoundingClientRect().bottom)},!0)}var I="#c2185b",st="#e65100",Bt=`\n:host{all:initial}\n*{box-sizing:border-box}\n#tools,#fb{position:fixed;inset:0;pointer-events:none}\nbutton{all:initial;position:fixed;display:none;align-items:center;justify-content:center;pointer-events:auto;touch-action:none;\n  min-width:24px;height:24px;padding:0 6px;border-radius:6px;background:${I};color:#fff;font:600 12px/1 system-ui,sans-serif;\n  box-shadow:0 2px 6px rgba(0,0,0,.35);cursor:grab;white-space:nowrap;user-select:none;-webkit-user-select:none}\nbutton:focus-visible{outline:2px solid #fff;outline-offset:1px}\n#trash{background:#b71c1c;cursor:pointer}\n#resize{cursor:nwse-resize;min-width:18px;height:18px;padding:0;border-radius:4px}\n#tag{position:fixed;display:none;padding:2px 8px;border-radius:6px;background:${I};color:#fff;font:600 12px/1.5 system-ui,sans-serif;white-space:nowrap;box-shadow:0 2px 6px rgba(0,0,0,.3)}\n#bar{position:fixed;display:none;background:${I};border-radius:2px;box-shadow:0 0 0 1px #fff}\n#box{position:fixed;display:none;border:2px solid ${I};background:rgba(194,24,91,.14);border-radius:4px}\n#box[data-warn]{border-color:${st};background:rgba(230,81,0,.16)}\n#warn{position:fixed;display:none;padding:2px 8px;border-radius:6px;background:${st};color:#fff;font:600 12px/1.5 system-ui,sans-serif;white-space:nowrap}\n#note{position:fixed;display:none;left:50%;transform:translateX(-50%);max-width:min(92vw,420px);padding:12px 16px;border-radius:8px;background:#1f2a2e;color:#fff;font:15px/1.45 system-ui,sans-serif;box-shadow:0 6px 24px rgba(0,0,0,.3)}\n#spots>div{position:fixed;border:2px dashed rgba(194,24,91,.7);border-radius:4px;background:rgba(194,24,91,.06)}\n`;function F(n,t){n.style.display="block",n.style.left=`${t.left}px`,n.style.top=`${t.top}px`,n.style.width=`${Math.max(0,t.right-t.left)}px`,n.style.height=`${Math.max(0,t.bottom-t.top)}px`}var O=class{constructor(t){y(this,"host");y(this,"root");y(this,"tools");y(this,"tag");y(this,"bar");y(this,"box");y(this,"warn");y(this,"spots");y(this,"noteEl");y(this,"noteTimer");this.host=t.createElement("mw-overlay"),this.host.setAttribute("aria-hidden","true"),this.host.style.cssText="all:initial;position:fixed;inset:0;z-index:2147483646;pointer-events:none;display:block",this.root=this.host.attachShadow({mode:"open"});let e=t.createElement("style");e.textContent=Bt;let o=(s,a,u,m="")=>{let f=t.createElement(s);return f.id=a,m&&(f.textContent=m),u.appendChild(f),f};this.root.appendChild(e);let r=o("div","fb",this.root);this.spots=o("div","spots",r),this.box=o("div","box",r),this.bar=o("div","bar",r),this.warn=o("div","warn",r);let i=o("div","tools",this.root);this.tools={grip:o("button","grip",i,"\\u283F"),tab:o("button","tab",i),trash:o("button","trash",i,"\\u{1F5D1}"),resize:o("button","resize",i,"\\u2921")},this.tools.grip.title="Drag to move",this.tools.trash.title="Take it out",this.tools.resize.title="Drag to resize",this.tag=o("div","tag",this.root),this.noteEl=o("div","note",this.root),this.noteEl.setAttribute("role","status"),t.documentElement.appendChild(this.host)}showTools(t,e={}){let{grip:o,tab:r,trash:i,resize:s}=this.tools;for(let d of[o,r,i,s])d.style.display="none";if(!t)return;let a=this.host.ownerDocument.defaultView,u=(d,c)=>Math.max(2,Math.min(a.innerWidth-c-2,d)),m=(d,c)=>Math.max(2,Math.min(a.innerHeight-c-2,d)),f=(d,c,h,g,b)=>{d.style.display="flex",d.style.left=`${u(c,g)}px`,d.style.top=`${m(h,b)}px`};f(o,t.left+2,t.top+2,24,24),f(i,t.right-26,t.top+2,24,24),e.grid&&f(s,t.right-20,t.bottom-20,18,18),e.tab&&(r.textContent=`\\u283F ${e.tab.name}`,f(r,e.tab.rect.left+30,e.tab.rect.top-12,r.offsetWidth||80,24))}showTag(t,e=0,o=0){if(!t){this.tag.style.display="none";return}let r=this.host.ownerDocument.defaultView;this.tag.textContent=t,this.tag.style.display="block";let i=this.tag.offsetWidth;this.tag.style.left=`${Math.max(4,Math.min(r.innerWidth-i-4,e+14))}px`,this.tag.style.top=`${Math.max(4,o-28)}px`}note(t,e){let o=this.host.ownerDocument.defaultView;this.noteEl.textContent=t,this.noteEl.style.display="block",this.noteEl.style.top=`${Math.max(8,Math.min(o.innerHeight-130,e+18))}px`,clearTimeout(this.noteTimer),this.noteTimer=setTimeout(()=>this.noteEl.style.display="none",3500)}draw(t){if(this.bar.style.display="none",this.box.style.display="none",this.warn.style.display="none",this.box.removeAttribute("data-warn"),this.spots.replaceChildren(),!t)return;let e=this.host.ownerDocument;for(let o of t.spots){let r=e.createElement("div");F(r,o),this.spots.appendChild(r)}t.bar&&F(this.bar,t.bar),t.box&&(F(this.box,t.box),t.warn&&(this.box.setAttribute("data-warn",""),this.warn.textContent=t.warn===1?"1 piece goes to Waiting":`${t.warn} pieces go to Waiting`,this.warn.style.display="block",this.warn.style.left=`${t.box.left}px`,this.warn.style.top=`${Math.max(2,t.box.top-24)}px`))}};var Ft="[data-mw-hover]{outline:2px dashed #ff2e88!important;outline-offset:1px!important;cursor:pointer!important}",Wt=n=>`[data-mw-el="${n.replace(/["\\\\]/g,"")}"]{outline:3px solid #ff2e88!important;outline-offset:2px!important}`;function zt(n){if(n==="transparent")return 0;let t=n.indexOf("/");return t>=0?parseFloat(n.slice(t+1)):n.startsWith("rgba(")?parseFloat(n.slice(5,-1).split(",")[3]):1}function Ht(n,t){let e=[];for(;t;t=t.parentElement){let o=n.getComputedStyle(t).backgroundColor,r=zt(o);if(r>0&&e.push(o),r>=1)return e}return e.push("rgb(255, 255, 255)"),e}var W=n=>{let t=n;for(;t&&t.nodeType===1&&!t.hasAttribute("data-mw-el");)t=t.parentElement;return t&&t.nodeType===1?t:null};function v(n){let t=n?.getAttribute("data-mw-piece"),e=t&&/^(\\w+)\\/([\\w-]+)\\/([\\w-]+)$/.exec(t);return e?{section:e[1],slot:e[2],id:e[3]}:null}function Xt(n){let t=n.tagName.toLowerCase();return t==="a"?"Link":t==="img"?"Picture":/^h[1-6]$/.test(t)?"Heading":t==="button"?"Button":t==="input"||t==="select"||t==="textarea"?"Box to type in":["p","span","b","i","em","strong"].includes(t)?"Words":t==="ul"||t==="ol"?"List":t==="li"?"List item":"Box"}function z(n,t){let e=n.closest("[data-mw-piece]"),o=e&&t[e.getAttribute("data-mw-kind")??""];return e===n&&o?o:Xt(n)+(o?` in ${o}`:"")}function lt(n,t,e,o,r){let i=n.defaultView,s=n.createElement("style");s.setAttribute("data-mw-frame","");let a=n.createElement("style");a.setAttribute("data-mw-frame",""),s.textContent=Ft,n.head.append(s,a);let u=null,m=d=>a.textContent=d?Wt(d):"";m(t.picked);let f=(d,c,h)=>{if(d===e.host)return;let g=r()?null:W(d);g!==u&&(u?.removeAttribute("data-mw-hover"),u=g,u?.setAttribute("data-mw-hover","")),e.showTag(g?z(g,t.names):null,c,h)};return n.addEventListener("mouseleave",()=>f(null,0,0)),i.addEventListener("click",d=>{if(d.target===e.host)return;let c=W(d.target);if(!c||r())return;d.preventDefault(),d.stopImmediatePropagation();let h=[];for(let l=c;l&&(h.push({a:l.getAttribute("data-mw-el"),tag:l.tagName.toLowerCase(),text:(l.textContent??"").trim().slice(0,60),fg:i.getComputedStyle(l).color,bg:Ht(i,l)}),!(h.length>12));l=W(l.parentElement));let g=i.getComputedStyle(c),b=l=>parseFloat(l)||0;h[0].theme=n.documentElement.getAttribute("data-theme")==="dark"?"dark":"light",h[0].now={size:b(g.fontSize),weight:b(g.fontWeight),spacing:b(g.letterSpacing),lineHeight:g.lineHeight==="normal"?1.3:b(g.lineHeight)/(b(g.fontSize)||16),padX:b(g.paddingLeft),padY:b(g.paddingTop),radius:b(g.borderTopLeftRadius),opacity:b(g.opacity),color:g.color,background:g.backgroundColor,width:Math.round(c.getBoundingClientRect().width),pic:c.tagName==="IMG"||c.querySelector("img")||g.backgroundImage.includes("url(")?1:0},m(h[0].a),o(h,v(c.closest("[data-mw-piece]")))},!0),i.addEventListener("submit",d=>{d.preventDefault(),d.stopImmediatePropagation()},!0),{select:m,hover:f}}function at(n,t){for(let e of["contextmenu","copy","cut","dragstart"])n.addEventListener(e,o=>o.preventDefault(),!0);n.addEventListener("keydown",e=>{let o=e.key.toLowerCase();(e.ctrlKey||e.metaKey)&&(o==="z"||o==="y")?(e.preventDefault(),t({key:e.key,ctrl:e.ctrlKey,meta:e.metaKey,shift:e.shiftKey})):e.key==="Escape"&&t({key:"Escape",ctrl:!1,meta:!1,shift:!1})},!0)}var ct={w:64,h:28},Yt=40,ut="data-mw-piece";function L(n){let t=n.getBoundingClientRect();return t.width<=0&&t.height<=0?null:{left:t.left,top:t.top,right:t.right,bottom:t.bottom}}var Vt=n=>n.length?n.reduce((t,e)=>({left:Math.min(t.left,e.left),top:Math.min(t.top,e.top),right:Math.max(t.right,e.right),bottom:Math.max(t.bottom,e.bottom)})):null;function H(n){let t=0;for(let e=n.parentElement;e;e=e.parentElement)e.hasAttribute(ut)&&t++;return t}function Ut(n){let[t,e]=n.split("/");return{section:t,slot:e}}function dt(n,t){let e=[];for(let o of n){let r=o.getAttribute(ut);if(!r||!r.startsWith(t+"/"))continue;let i=L(o);i&&e.push({id:r.slice(t.length+1),rect:i,el:o})}return e}function X(n,t,e,o,r){return{slot:Ut(n),component:t.component,rect:o,depth:r,takes:t.takes,ownInComponent:e.own[t.component]??[],mode:t.mode,axis:t.axis,pieces:[],...t.sizes?{sizes:t.sizes}:{}}}function pt(n,t,e,o,r){let i=n&&n!=="none"?n.split(/\\s+/).map(u=>parseFloat(u)).filter(u=>Number.isFinite(u)):[],s=i.length?i:Array.from({length:Math.max(1,r)},()=>(e-o*(r-1))/Math.max(1,r)),a=t;return s.map(u=>{let m=[a,a+u];return a+=u+o,m})}function D(n,t,e,o){let r=L(n);if(!r)return null;let i=n.ownerDocument.defaultView.getComputedStyle(n),s=p=>parseFloat(p)||0,a=r.left+s(i.paddingLeft)+s(i.borderLeftWidth),u=r.top+s(i.paddingTop)+s(i.borderTopWidth),m=r.right-r.left-s(i.paddingLeft)-s(i.paddingRight),f=r.bottom-r.top-s(i.paddingTop)-s(i.paddingBottom),d=s(i.columnGap),c=s(i.rowGap),h=(e.cells??[]).reduce((p,w)=>Math.max(p,w.cell.r+w.cell.h-1),1),g=pt(i.gridTemplateColumns,a,m,d,e.cols??12),b=pt(i.gridTemplateRows,u,f,c,h);for(let p=0;p<2;p++){let w=b[b.length-1][1];b.push([w+c,w+c+Yt])}let l=X(t,e,o,{...r,bottom:Math.max(r.bottom,b[b.length-1][1])},H(n));return l.pieces=dt([...n.children],t).map(({id:p,rect:w})=>({id:p,rect:w})),l.xs=g,l.ys=b,l.cells=e.cells??[],l}function mt(n,t){let e=[],o=n.createTreeWalker(n.body??n.documentElement,128);for(let r=o.nextNode();r;r=o.nextNode()){let i=/^mw-slot (\\w+\\/[\\w-]+)$/.exec(r.data.trim()),s=i&&t.slots[i[1]];if(!i||!s)continue;let a=i[1],u=[];for(let c=r.nextSibling;c&&!(c.nodeType===8&&c.data.trim()==="/mw-slot");c=c.nextSibling)c.nodeType===1&&u.push(c);let m=dt(u,a),f=Vt(m.map(c=>c.rect));if(!f)continue;let d=X(a,s,t,f,H(r));d.pieces=m.map(({id:c,rect:h})=>({id:c,rect:h})),e.push(d)}for(let r of n.querySelectorAll("[data-mw-grid]")){let i=r.getAttribute("data-mw-grid"),s=t.slots[i],a=s&&D(r,i,s,t);a&&e.push(a)}for(let r of n.querySelectorAll("mw-drop[data-mw-slot]")){let i=r.getAttribute("data-mw-slot"),s=t.slots[i];if(!s)continue;let a=r.getBoundingClientRect();!a.left&&!a.top&&!a.width&&!a.height&&!r.offsetParent||e.push(X(i,s,t,{left:a.left,top:a.top,right:a.left+ct.w,bottom:a.top+ct.h},H(r)))}return e}var ft=["data-mw-piece","data-mw-el"];function Kt(n,t){for(let e=t;e;e=e.parentElement){let o=n.getComputedStyle(e).position;if(o==="fixed"||o==="sticky")return!0}return!1}function jt(n,t,e,o){let r=0;for(let i of n.querySelectorAll(`[${t}]`)){if(i===o)return r;i.getAttribute(t)===e&&r++}return 0}function qt(n){let t=n.defaultView,e=t.scrollY;for(let o of[.15,.3,.5]){let r=n.elementFromPoint(t.innerWidth/2,t.innerHeight*o);for(;r&&!ft.some(a=>r.hasAttribute(a));)r=r.parentElement;if(!r||Kt(t,r))continue;let i=ft.find(a=>r.hasAttribute(a)),s=r.getAttribute(i);return{value:`${i==="data-mw-piece"?"p":"e"}:${s}#${jt(n,i,s,r)}`,offset:r.getBoundingClientRect().top,top:e}}return{value:null,offset:0,top:e}}function Qt(n,t){for(let e=t.parentElement;e&&e!==e.ownerDocument.body&&e!==e.ownerDocument.documentElement;e=e.parentElement){let o=n.getComputedStyle(e).overflowY;if((o==="auto"||o==="scroll")&&e.scrollHeight>e.clientHeight)return e}return null}function gt(n,t){if(!t)return;let e=n.defaultView,o=t.value&&/^([pe]):(.+)#(\\d+)$/.exec(t.value);if(o){let r=o[1]==="p"?"data-mw-piece":"data-mw-el",i=[...n.querySelectorAll(`[${r}]`)].filter(s=>s.getAttribute(r)===o[2])[Number(o[3])];if(i){let s=i.getBoundingClientRect().top-t.offset,a=Qt(e,i);a?a.scrollTop+=s:e.scrollBy(0,s);return}}e.scrollTo(0,t.top)}function ht(n,t){let e;n.addEventListener("scroll",()=>{clearTimeout(e),e=setTimeout(()=>t(qt(n)),100)},!0)}var Y=-2,Zt=1500;function Jt(n){let t=n.__MW;if(!t)return;let e=n.document,o=l=>n.parent.postMessage({...l,gen:t.gen},"*"),r=new O(e),i=new P({scene:()=>mt(e,t),send:l=>o(l),draw:l=>{r.draw(l),l?e.documentElement.setAttribute("data-mw-dragging",""):e.documentElement.removeAttribute("data-mw-dragging")}}),s=()=>i.state==="dragging";i.listen(n),at(e,l=>o({t:"key",...l})),it(e,l=>o({t:"go",page:l}),(l,p)=>r.note(l,p));let a=lt(e,t,r,(l,p)=>o({t:"pick",chain:l,...p?{piece:p}:{}}),s),u=null,m=null,f=l=>l.parentElement?.hasAttribute("data-mw-grid")?l.parentElement:null,d=(l,p,w)=>{let E=v(l),R=E&&t.slots[`${E.section}/${E.slot}`];if(!E||!R)return null;let x=l.getAttribute("data-mw-kind")??E.id,S=L(l),T={kind:"move",piece:E,info:{piece:E,component:R.component,kind:x,own:!N.test(E.id),...S?{self:[S]}:{}}},k=R.cells?.find(bt=>bt.id===E.id)?.cell,V=f(l),$=k&&V&&D(V,`${E.section}/${E.slot}`,R,t);return k&&$&&(T.info.size={w:k.w,h:k.h},T.info.grab=[Math.max(0,Math.min(k.w-1,C($.xs,p)-k.c)),Math.max(0,Math.min(k.h-1,C($.ys,w)-k.r))]),T},c=l=>{let p=v(l),w=p&&t.slots[`${p.section}/${p.slot}`],E=w?.cells?.find(S=>S.id===p.id)?.cell,R=f(l),x=p&&w&&E&&R&&D(R,`${p.section}/${p.slot}`,w,t);return x?{kind:"resize",piece:p,cell:E,xs:x.xs,ys:x.ys.slice(0,-1)}:null},h=()=>{let l=u&&L(u),p=m&&L(m);r.showTools(l??null,{grid:!!u&&!!f(u),...m&&p?{tab:{rect:p,name:z(m,t.names)}}:{}})};if(t.mode==="edit"){e.addEventListener("pointermove",x=>{if(i.state!=="idle"||x.target===r.host)return;let S=x.target?.closest?.("[data-mw-piece]")??null,T=S?.parentElement?.closest("[data-mw-piece]")??null,k=T&&f(T)?T:null;(S!==u||k!==m)&&(u=S,m=k,h())},!0),n.addEventListener("scroll",()=>i.state==="idle"&&h(),!0);let{grip:l,tab:p,trash:w,resize:E}=r.tools,R=(x,S)=>x.addEventListener("pointerdown",T=>{if(T.button!==0)return;let k=S(T.clientX,T.clientY);if(!(!k||!i.press(T.pointerId,T.clientX,T.clientY,k))){T.preventDefault();try{x.setPointerCapture(T.pointerId)}catch{}}});R(l,(x,S)=>u?d(u,x,S):null),R(p,(x,S)=>m?d(m,x,S):null),R(E,()=>u?c(u):null);for(let x of[l,p,E])x.addEventListener("lostpointercapture",S=>i.lost(S.pointerId));w.addEventListener("click",()=>{let x=v(u);x&&o({t:"remove",piece:x})})}e.addEventListener("pointermove",l=>a.hover(l.target,l.clientX,l.clientY),!0);let g=null;n.addEventListener("message",l=>{if(l.source!==n.parent)return;let p=Q(l.data,t.gen);p&&(p.t==="select"?a.select(p.address):p.t==="find"?o({t:"found",count:ot(e,p.hex,p.kind)}):p.t==="armAdd"?g=t.mode==="edit"?{kind:p.kind,own:p.own}:null:p.t==="pointer"&&(p.phase==="cancel"?(g=null,i.cancel()):i.state==="idle"&&g&&p.phase==="move"?i.press(Y,p.x,p.y,{kind:"add",info:{kind:g.kind,own:g.own}},!0):p.phase==="move"?i.move(Y,p.x,p.y):(g=null,i.release(Y,p.x,p.y))))}),ht(e,l=>o({t:"scroll",anchor:l})),new Promise(l=>e.readyState==="complete"?l():n.addEventListener("load",()=>l())).then(()=>Promise.race([e.fonts?.ready??Promise.resolve(),new Promise(l=>setTimeout(l,Zt))])).then(()=>{gt(e,t.scroll),o({t:"ready"})})}Jt(window);})();\n'),f),ki(),e.textContent=""}catch(o){console.error(o),e.textContent="The preview didn't load. Please refresh the page and try again."}for(let o of document.querySelectorAll("[data-page]"))o.setAttribute("aria-pressed",String(o.dataset.page===H.page));for(let o of document.querySelectorAll("[data-theme-pick]"))o.setAttribute("aria-pressed",String(o.dataset.themePick===H.theme));for(let o of document.querySelectorAll("[data-viewer]"))o.setAttribute("aria-pressed",String(o.dataset.viewer===H.viewer));for(let o of document.querySelectorAll("[data-width]"))o.setAttribute("aria-pressed",String(o.dataset.width===H.width))}var Gp={desktop:1280,tablet:768,phone:375};function ki(){let t=J("pv-fit"),e=J("pv-zoom"),o=t.parentElement,n=parseFloat(getComputedStyle(o).paddingLeft)+parseFloat(getComputedStyle(o).paddingRight),r=Math.max(200,o.clientWidth-n),i=H.width==="desktop"?Math.max(r,Gp.desktop):Gp[H.width],s=r<i,a=s&&!H.zoom?r/i:1,l=Math.round(innerHeight*(Ys.matches?.42:.8));for(let c of bo.all())c.style.width=`${i}px`,c.style.height=`${Math.round(l/a)}px`,c.style.transform=a<1?`scale(${a})`:"";t.style.width=`${Math.min(r,i*a)}px`,t.style.height=`${l}px`,t.classList.toggle("pv-zoomed",s&&H.zoom),e.hidden=!s,e.setAttribute("aria-pressed",String(H.zoom)),e.textContent=H.zoom?"Fit to screen":"Zoom in"}var Zp,Nf=()=>{clearTimeout(Zp),Zp=setTimeout(()=>{eo()},180)};async function Hf(){let[t,e,o,n]=await Promise.all([Ko("specs.json"),Ko("parts.json"),Ko("fonts.json"),Ko("library.json")]);Cn=n,kn=t,bo=new vi(J("pv-fit"),J("pv-frame"),Rf,jp);let r=J("pv-spec");for(let M of t)r.append(Object.assign(document.createElement("option"),{value:M.id,textContent:M.name}));t.length===1&&(r.hidden=!0,r.previousElementSibling?.removeAttribute("for"),Object.assign(J("pv-base"),{hidden:!1,textContent:t[0].name})),H.spec=t[0].id,t[0].spec.tokens.themes.defaultTheme==="dark"&&(H.theme="dark");let i=vp(J("pv-tune"),{parts:e,lib:Cn,dispatch(M){Ve=null;let O=Te().dispatch(M);return O.ok&&O.notes.length&&Gt(O.notes.join(". ")+"."),O},fonts:o.groups,spec:Xo,theme:()=>{let M=Xo().tokens.themes;return M[H.theme]||(H.theme=M.light?"light":"dark"),H.theme},change(M,O){Ve=null,Te().look("panel",M),O?i.redraw():i.refresh(),Nf()},fieldRoles:()=>Xs,picked:()=>H.picked,splitParts:M=>_f(M).map(O=>Ne[O]),splitPiece:M=>{let O=Jp(M);if(!O)return;H.picked=null;let ct=Te().dispatch({t:"split",piece:O});ct.ok||(Gt(ct.reason),i.redraw())},pick(M){if(!M){H.picked=null,bo.post({t:"select",address:null}),i.redraw();return}let O=H.picked;if(O?.address===M){i.redraw();return}let ct=O?O.parents.findIndex(dt=>dt.address===M):-1;O&&ct>=0?H.picked={address:M,name:O.parents[ct].name,parents:O.parents.slice(ct+1),now:{...O.now,padX:0,padY:0,radius:0,color:"",background:""},seen:O.parents[ct].seen,phone:O.phone}:H.picked={address:M,name:Qp(M),parents:[],now:{size:0,weight:0,spacing:0,lineHeight:0,padX:0,padY:0,radius:0,opacity:0,color:"",background:"",width:0},phone:H.width==="phone"},bo.post({t:"select",address:M}),i.redraw()},showColor(M,O){Ve={hex:M,kind:O,pages:["index","topic","profile","forum","members"].filter(ct=>ct!==H.page)},jp()},showPage(M){H.page!==M&&(H.page=M,H.scroll=null,eo())},reset(){Us()}});Si=()=>i.redraw(),Us=()=>{let M=ut.spec??(kn.find(O=>O.id===H.spec)??kn[0]).spec;Te().load(M),yi()},J("pv-back").addEventListener("click",()=>Us()),addEventListener("keydown",M=>{M.key==="Escape"&&H.picked&&!M.target?.closest?.("input, textarea, wa-select, wa-dialog, .cp-panel")&&(H.picked=null,bo.post({t:"select",address:null}),i.redraw())});let s=()=>i.redraw();ut.member=await Rp();let a=new URLSearchParams(location.search).get("skin"),l=Ip();if(ut.member){await Zs().catch(()=>{});let M=a??l?.savedId;if(M&&ut.list.some(O=>O.id===M)){await Hp(M,s);let O=l&&l.savedId===M?qs(l.spec):null;l&&O&&(Te().load(O),J("pv-name").value=l.name,Gt("Your unsaved changes are back. Press Save changes to keep them."))}}let c=!ut.id&&l&&!l.savedId&&kn.some(M=>M.id===l.base)?qs(l.spec):null;l&&c&&(H.spec=l.base,r.value=l.base,Te().load(c,!0),J("pv-name").value=l.name,Gt(ut.member?"Your unsaved changes are back. Press Save to keep them.":"Your changes from last time are back.")),Ci(),J("pv-name").addEventListener("input",Gs),J("pv-save").addEventListener("click",()=>{Vp(!1)}),J("pv-save-new").addEventListener("click",()=>{Vp(!0)}),J("pv-saved").addEventListener("change",M=>{let O=M.target.value;O&&Hp(O,s)}),J("pv-delete").addEventListener("click",async()=>{let M=J("pv-name").value||"this skin";if(!(!ut.id||!confirm(`Delete ${M}? This can't be undone.`))){try{await Pp(ut.id),ut.id="",ut.spec=null,history.replaceState(null,"",location.pathname),await Zs(),Gs(),Gt(`Deleted ${M}. What's on screen stays until you leave or press Undo all changes.`)}catch(O){Gt(O.message)}Ci()}}),J("pv-zoom").addEventListener("click",()=>{H.zoom=!H.zoom,ki()}),new ResizeObserver(()=>ki()).observe(J("pv-fit").parentElement);let d=()=>ki();Ys.addEventListener("change",d),d();let u="musewith-preview-a11y",p={};try{p=JSON.parse(localStorage.getItem(u)??"{}")??{}}catch{p={}}p.calm===void 0&&matchMedia("(prefers-reduced-motion: reduce)").matches&&(p.calm=!0);let f=J("pv-a11y-btn"),g=J("pv-a11y-menu");for(let M of g.querySelectorAll("input[data-a11y]")){let O=M.dataset.a11y;M.checked=!!p[O],document.body.classList.toggle(`pv-${O}`,M.checked),M.addEventListener("change",()=>{p[O]=M.checked,document.body.classList.toggle(`pv-${O}`,M.checked);try{localStorage.setItem(u,JSON.stringify(p))}catch{}})}let b=M=>{g.hidden=!M,f.setAttribute("aria-expanded",String(M))};f.addEventListener("click",()=>{b(g.hasAttribute("hidden")),g.hidden||g.querySelector("input")?.focus()}),g.addEventListener("keydown",M=>{M.key==="Escape"&&(b(!1),f.focus())}),addEventListener("pointerdown",M=>{!g.hidden&&!M.target.closest?.(".pv-a11y")&&b(!1)});let _="musewith-preview-tips";try{J("pv-tips").hidden=localStorage.getItem(_)==="seen"}catch{J("pv-tips").hidden=!1}J("pv-tips-ok").addEventListener("click",()=>{J("pv-tips").hidden=!0;try{localStorage.setItem(_,"seen")}catch{}});let T=M=>M?Te().undo():Te().redo();J("pv-undo").addEventListener("click",()=>T(!0)),J("pv-redo").addEventListener("click",()=>T(!1));let N=M=>{if(!(M.ctrlKey||M.metaKey))return!1;let O=M.key.toLowerCase();if(O==="z")T(!M.shiftKey);else if(O==="y")T(!1);else return!1;return!0};addEventListener("keydown",M=>{let O=M.target;O&&(O.closest("input, textarea, [contenteditable]")||O.tagName==="WA-INPUT")||N(M)&&M.preventDefault()}),Kp=N,Js(),Xp=()=>{if(i.redraw(),J("pv-tune").scrollTo({top:0}),document.body.classList.contains("pv-keys")){let M=document.querySelector(".tune-inspect h3");M&&(M.tabIndex=-1,M.focus())}},r.addEventListener("change",()=>{H.spec=r.value,H.scroll=null,i.redraw(),eo()}),document.addEventListener("click",M=>{let O=M.target.closest(".pv-tools button, .pv-framebar button");if(O){if(O.dataset.page)H.page=O.dataset.page,H.scroll=null;else if(O.dataset.themePick)H.theme=O.dataset.themePick;else if(O.dataset.viewer)H.viewer=O.dataset.viewer;else if(O.dataset.width)H.width=O.dataset.width,H.zoom=!1;else return;i.redraw(),eo()}}),await eo(),i.redraw()}Hf();})();
