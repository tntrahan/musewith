"use strict";(()=>{function Mr(e){let t=/^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(e);if(!t)throw new Error(`Not a 6-digit hex color: ${e}`);return{r:parseInt(t[1],16),g:parseInt(t[2],16),b:parseInt(t[3],16)}}function cn(e){let t=e/255;return t<=.04045?t/12.92:Math.pow((t+.055)/1.055,2.4)}function Zi(e){let{r:t,g:o,b:n}=Mr(e);return .2126*cn(t)+.7152*cn(o)+.0722*cn(n)}function Ve(e,t){let o=Zi(e),n=Zi(t),[r,i]=o>=n?[o,n]:[n,o];return(r+.05)/(i+.05)}function dn(e){let{r:t,g:o,b:n}=Mr(e),r=cn(t),i=cn(o),s=cn(n),a=(r*.4124+i*.3576+s*.1805)/.95047,l=r*.2126+i*.7152+s*.0722,c=(r*.0193+i*.1192+s*.9505)/1.08883,d=h=>h>.008856?Math.cbrt(h):7.787*h+16/116,p=d(a),u=d(l),f=d(c);return{l:116*u-16,a:500*(p-u),b:200*(u-f)}}function $a({r:e,g:t,b:o}){let n=r=>Math.round(Math.max(0,Math.min(255,r))).toString(16).padStart(2,"0");return`#${n(e)}${n(t)}${n(o)}`}function go(e,t,o){let n=Mr(e),r=Mr(t);return $a({r:n.r+(r.r-n.r)*o,g:n.g+(r.g-n.g)*o,b:n.b+(r.b-n.b)*o})}function pn(e,t,o=4.5){let r=t.every(i=>Zi(i)<.18)?"#ffffff":"#000000";for(let i=0;i<=100;i++){let s=go(e,r,i/100);if(t.every(a=>Ve(s,a)>=o))return s}return r}function To(e,t,o,n=4.5){for(let r=0;r<=100;r++){let i=go(e,o,r/100);if(t.every(s=>Ve(i,s)>=n))return i}return null}function Tr(e){let t=(e.l+16)/116,o=t+e.a/500,n=t-e.b/200,r=u=>u**3>.008856?u**3:(u-16/116)/7.787,i=r(o)*.95047,s=r(t),a=r(n)*1.08883,l=[i*3.2406+s*-1.5372+a*-.4986,i*-.9689+s*1.8758+a*.0415,i*.0557+s*-.204+a*1.057],[c,d,p]=l.map(u=>{let f=Math.max(0,Math.min(1,u));return 255*(f<=.0031308?12.92*f:1.055*f**(1/2.4)-.055)});return $a({r:c,g:d,b:p})}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Aa=class extends Event{constructor(e){super("wa-tab-hide",{bubbles:!0,cancelable:!1,composed:!0}),this.detail=e}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ma=class extends Event{constructor(e){super("wa-tab-show",{bubbles:!0,cancelable:!1,composed:!0}),this.detail=e}};/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Rr=globalThis,_r=Rr.ShadowRoot&&(Rr.ShadyCSS===void 0||Rr.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Yi=Symbol(),Ta=new WeakMap,Un=class{constructor(t,o,n){if(this._$cssResult$=!0,n!==Yi)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=o}get styleSheet(){let t=this.o,o=this.t;if(_r&&t===void 0){let n=o!==void 0&&o.length===1;n&&(t=Ta.get(o)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),n&&Ta.set(o,t))}return t}toString(){return this.cssText}},Ra=e=>new Un(typeof e=="string"?e:e+"",void 0,Yi),re=(e,...t)=>{let o=e.length===1?e[0]:t.reduce((n,r,i)=>n+(s=>{if(s._$cssResult$===!0)return s.cssText;if(typeof s=="number")return s;throw Error("Value passed to 'css' function must be a 'css' function result: "+s+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(r)+e[i+1],e[0]);return new Un(o,e,Yi)},_a=(e,t)=>{if(_r)e.adoptedStyleSheets=t.map(o=>o instanceof CSSStyleSheet?o:o.styleSheet);else for(let o of t){let n=document.createElement("style"),r=Rr.litNonce;r!==void 0&&n.setAttribute("nonce",r),n.textContent=o.cssText,e.appendChild(n)}},Ji=_r?e=>e:e=>e instanceof CSSStyleSheet?(t=>{let o="";for(let n of t.cssRules)o+=n.cssText;return Ra(o)})(e):e;/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var{is:Ku,defineProperty:Xu,getOwnPropertyDescriptor:Zu,getOwnPropertyNames:Yu,getOwnPropertySymbols:Ju,getPrototypeOf:Qu}=Object,Or=globalThis,Oa=Or.trustedTypes,eh=Oa?Oa.emptyScript:"",th=Or.reactiveElementPolyfillSupport,Wn=(e,t)=>e,qn={toAttribute(e,t){switch(t){case Boolean:e=e?eh:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,t){let o=e;switch(t){case Boolean:o=e!==null;break;case Number:o=e===null?null:Number(e);break;case Object:case Array:try{o=JSON.parse(e)}catch{o=null}}return o}},Pr=(e,t)=>!Ku(e,t),Pa={attribute:!0,type:String,converter:qn,reflect:!1,useDefault:!1,hasChanged:Pr};Symbol.metadata??=Symbol("metadata"),Or.litPropertyMetadata??=new WeakMap;var to=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,o=Pa){if(o.state&&(o.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((o=Object.create(o)).wrapped=!0),this.elementProperties.set(t,o),!o.noAccessor){let n=Symbol(),r=this.getPropertyDescriptor(t,n,o);r!==void 0&&Xu(this.prototype,t,r)}}static getPropertyDescriptor(t,o,n){let{get:r,set:i}=Zu(this.prototype,t)??{get(){return this[o]},set(s){this[o]=s}};return{get:r,set(s){let a=r?.call(this);i?.call(this,s),this.requestUpdate(t,a,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??Pa}static _$Ei(){if(this.hasOwnProperty(Wn("elementProperties")))return;let t=Qu(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(Wn("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(Wn("properties"))){let o=this.properties,n=[...Yu(o),...Ju(o)];for(let r of n)this.createProperty(r,o[r])}let t=this[Symbol.metadata];if(t!==null){let o=litPropertyMetadata.get(t);if(o!==void 0)for(let[n,r]of o)this.elementProperties.set(n,r)}this._$Eh=new Map;for(let[o,n]of this.elementProperties){let r=this._$Eu(o,n);r!==void 0&&this._$Eh.set(r,o)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){let o=[];if(Array.isArray(t)){let n=new Set(t.flat(1/0).reverse());for(let r of n)o.unshift(Ji(r))}else t!==void 0&&o.push(Ji(t));return o}static _$Eu(t,o){let n=o.attribute;return n===!1?void 0:typeof n=="string"?n:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),this.renderRoot!==void 0&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){let t=new Map,o=this.constructor.elementProperties;for(let n of o.keys())this.hasOwnProperty(n)&&(t.set(n,this[n]),delete this[n]);t.size>0&&(this._$Ep=t)}createRenderRoot(){let t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return _a(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,o,n){this._$AK(t,n)}_$ET(t,o){let n=this.constructor.elementProperties.get(t),r=this.constructor._$Eu(t,n);if(r!==void 0&&n.reflect===!0){let i=(n.converter?.toAttribute!==void 0?n.converter:qn).toAttribute(o,n.type);this._$Em=t,i==null?this.removeAttribute(r):this.setAttribute(r,i),this._$Em=null}}_$AK(t,o){let n=this.constructor,r=n._$Eh.get(t);if(r!==void 0&&this._$Em!==r){let i=n.getPropertyOptions(r),s=typeof i.converter=="function"?{fromAttribute:i.converter}:i.converter?.fromAttribute!==void 0?i.converter:qn;this._$Em=r;let a=s.fromAttribute(o,i.type);this[r]=a??this._$Ej?.get(r)??a,this._$Em=null}}requestUpdate(t,o,n,r=!1,i){if(t!==void 0){let s=this.constructor;if(r===!1&&(i=this[t]),n??=s.getPropertyOptions(t),!((n.hasChanged??Pr)(i,o)||n.useDefault&&n.reflect&&i===this._$Ej?.get(t)&&!this.hasAttribute(s._$Eu(t,n))))return;this.C(t,o,n)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(t,o,{useDefault:n,reflect:r,wrapped:i},s){n&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,s??o??this[t]),i!==!0||s!==void 0)||(this._$AL.has(t)||(this.hasUpdated||n||(o=void 0),this._$AL.set(t,o)),r===!0&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(o){Promise.reject(o)}let t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[r,i]of this._$Ep)this[r]=i;this._$Ep=void 0}let n=this.constructor.elementProperties;if(n.size>0)for(let[r,i]of n){let{wrapped:s}=i,a=this[r];s!==!0||this._$AL.has(r)||a===void 0||this.C(r,void 0,i,a)}}let t=!1,o=this._$AL;try{t=this.shouldUpdate(o),t?(this.willUpdate(o),this._$EO?.forEach(n=>n.hostUpdate?.()),this.update(o)):this._$EM()}catch(n){throw t=!1,this._$EM(),n}t&&this._$AE(o)}willUpdate(t){}_$AE(t){this._$EO?.forEach(o=>o.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(o=>this._$ET(o,this[o])),this._$EM()}updated(t){}firstUpdated(t){}};to.elementStyles=[],to.shadowRootOptions={mode:"open"},to[Wn("elementProperties")]=new Map,to[Wn("finalized")]=new Map,th?.({ReactiveElement:to}),(Or.reactiveElementVersions??=[]).push("2.1.2");/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var es=globalThis,za=e=>e,zr=es.trustedTypes,Ia=zr?zr.createPolicy("lit-html",{createHTML:e=>e}):void 0,ts="$lit$",oo=`lit$${Math.random().toFixed(9).slice(2)}$`,os="?"+oo,oh=`<${os}>`,Oo=document,Kn=()=>Oo.createComment(""),Xn=e=>e===null||typeof e!="object"&&typeof e!="function",ns=Array.isArray,Va=e=>ns(e)||typeof e?.[Symbol.iterator]=="function",Qi=`[ 	
\f\r]`,Gn=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Fa=/-->/g,Ba=/>/g,Ro=RegExp(`>|${Qi}(?:([^\\s"'>=/]+)(${Qi}*=${Qi}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Da=/'/g,Na=/"/g,ja=/^(?:script|style|textarea|title)$/i,rs=e=>(t,...o)=>({_$litType$:e,strings:t,values:o}),Q=rs(1),Ua=rs(2),Wa=rs(3),Xe=Symbol.for("lit-noChange"),Le=Symbol.for("lit-nothing"),Ha=new WeakMap,_o=Oo.createTreeWalker(Oo,129);function qa(e,t){if(!ns(e)||!e.hasOwnProperty("raw"))throw Error("invalid template strings array");return Ia!==void 0?Ia.createHTML(t):t}var Ga=(e,t)=>{let o=e.length-1,n=[],r,i=t===2?"<svg>":t===3?"<math>":"",s=Gn;for(let a=0;a<o;a++){let l=e[a],c,d,p=-1,u=0;for(;u<l.length&&(s.lastIndex=u,d=s.exec(l),d!==null);)u=s.lastIndex,s===Gn?d[1]==="!--"?s=Fa:d[1]!==void 0?s=Ba:d[2]!==void 0?(ja.test(d[2])&&(r=RegExp("</"+d[2],"g")),s=Ro):d[3]!==void 0&&(s=Ro):s===Ro?d[0]===">"?(s=r??Gn,p=-1):d[1]===void 0?p=-2:(p=s.lastIndex-d[2].length,c=d[1],s=d[3]===void 0?Ro:d[3]==='"'?Na:Da):s===Na||s===Da?s=Ro:s===Fa||s===Ba?s=Gn:(s=Ro,r=void 0);let f=s===Ro&&e[a+1].startsWith("/>")?" ":"";i+=s===Gn?l+oh:p>=0?(n.push(c),l.slice(0,p)+ts+l.slice(p)+oo+f):l+oo+(p===-2?a:f)}return[qa(e,i+(e[o]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),n]},Zn=class e{constructor({strings:t,_$litType$:o},n){let r;this.parts=[];let i=0,s=0,a=t.length-1,l=this.parts,[c,d]=Ga(t,o);if(this.el=e.createElement(c,n),_o.currentNode=this.el.content,o===2||o===3){let p=this.el.content.firstChild;p.replaceWith(...p.childNodes)}for(;(r=_o.nextNode())!==null&&l.length<a;){if(r.nodeType===1){if(r.hasAttributes())for(let p of r.getAttributeNames())if(p.endsWith(ts)){let u=d[s++],f=r.getAttribute(p).split(oo),h=/([.?@])?(.*)/.exec(u);l.push({type:1,index:i,name:h[2],strings:f,ctor:h[1]==="."?Fr:h[1]==="?"?Br:h[1]==="@"?Dr:zo}),r.removeAttribute(p)}else p.startsWith(oo)&&(l.push({type:6,index:i}),r.removeAttribute(p));if(ja.test(r.tagName)){let p=r.textContent.split(oo),u=p.length-1;if(u>0){r.textContent=zr?zr.emptyScript:"";for(let f=0;f<u;f++)r.append(p[f],Kn()),_o.nextNode(),l.push({type:2,index:++i});r.append(p[u],Kn())}}}else if(r.nodeType===8)if(r.data===os)l.push({type:2,index:i});else{let p=-1;for(;(p=r.data.indexOf(oo,p+1))!==-1;)l.push({type:7,index:i}),p+=oo.length-1}i++}}static createElement(t,o){let n=Oo.createElement("template");return n.innerHTML=t,n}};function Po(e,t,o=e,n){if(t===Xe)return t;let r=n!==void 0?o._$Co?.[n]:o._$Cl,i=Xn(t)?void 0:t._$litDirective$;return r?.constructor!==i&&(r?._$AO?.(!1),i===void 0?r=void 0:(r=new i(e),r._$AT(e,o,n)),n!==void 0?(o._$Co??=[])[n]=r:o._$Cl=r),r!==void 0&&(t=Po(e,r._$AS(e,t.values),r,n)),t}var Ir=class{constructor(t,o){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=o}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){let{el:{content:o},parts:n}=this._$AD,r=(t?.creationScope??Oo).importNode(o,!0);_o.currentNode=r;let i=_o.nextNode(),s=0,a=0,l=n[0];for(;l!==void 0;){if(s===l.index){let c;l.type===2?c=new un(i,i.nextSibling,this,t):l.type===1?c=new l.ctor(i,l.name,l.strings,this,t):l.type===6&&(c=new Nr(i,this,t)),this._$AV.push(c),l=n[++a]}s!==l?.index&&(i=_o.nextNode(),s++)}return _o.currentNode=Oo,r}p(t){let o=0;for(let n of this._$AV)n!==void 0&&(n.strings!==void 0?(n._$AI(t,n,o),o+=n.strings.length-2):n._$AI(t[o])),o++}},un=class e{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,o,n,r){this.type=2,this._$AH=Le,this._$AN=void 0,this._$AA=t,this._$AB=o,this._$AM=n,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode,o=this._$AM;return o!==void 0&&t?.nodeType===11&&(t=o.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,o=this){t=Po(this,t,o),Xn(t)?t===Le||t==null||t===""?(this._$AH!==Le&&this._$AR(),this._$AH=Le):t!==this._$AH&&t!==Xe&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):Va(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==Le&&Xn(this._$AH)?this._$AA.nextSibling.data=t:this.T(Oo.createTextNode(t)),this._$AH=t}$(t){let{values:o,_$litType$:n}=t,r=typeof n=="number"?this._$AC(t):(n.el===void 0&&(n.el=Zn.createElement(qa(n.h,n.h[0]),this.options)),n);if(this._$AH?._$AD===r)this._$AH.p(o);else{let i=new Ir(r,this),s=i.u(this.options);i.p(o),this.T(s),this._$AH=i}}_$AC(t){let o=Ha.get(t.strings);return o===void 0&&Ha.set(t.strings,o=new Zn(t)),o}k(t){ns(this._$AH)||(this._$AH=[],this._$AR());let o=this._$AH,n,r=0;for(let i of t)r===o.length?o.push(n=new e(this.O(Kn()),this.O(Kn()),this,this.options)):n=o[r],n._$AI(i),r++;r<o.length&&(this._$AR(n&&n._$AB.nextSibling,r),o.length=r)}_$AR(t=this._$AA.nextSibling,o){for(this._$AP?.(!1,!0,o);t!==this._$AB;){let n=za(t).nextSibling;za(t).remove(),t=n}}setConnected(t){this._$AM===void 0&&(this._$Cv=t,this._$AP?.(t))}},zo=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,o,n,r,i){this.type=1,this._$AH=Le,this._$AN=void 0,this.element=t,this.name=o,this._$AM=r,this.options=i,n.length>2||n[0]!==""||n[1]!==""?(this._$AH=Array(n.length-1).fill(new String),this.strings=n):this._$AH=Le}_$AI(t,o=this,n,r){let i=this.strings,s=!1;if(i===void 0)t=Po(this,t,o,0),s=!Xn(t)||t!==this._$AH&&t!==Xe,s&&(this._$AH=t);else{let a=t,l,c;for(t=i[0],l=0;l<i.length-1;l++)c=Po(this,a[n+l],o,l),c===Xe&&(c=this._$AH[l]),s||=!Xn(c)||c!==this._$AH[l],c===Le?t=Le:t!==Le&&(t+=(c??"")+i[l+1]),this._$AH[l]=c}s&&!r&&this.j(t)}j(t){t===Le?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}},Fr=class extends zo{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===Le?void 0:t}},Br=class extends zo{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==Le)}},Dr=class extends zo{constructor(t,o,n,r,i){super(t,o,n,r,i),this.type=5}_$AI(t,o=this){if((t=Po(this,t,o,0)??Le)===Xe)return;let n=this._$AH,r=t===Le&&n!==Le||t.capture!==n.capture||t.once!==n.once||t.passive!==n.passive,i=t!==Le&&(n===Le||r);r&&this.element.removeEventListener(this.name,this,n),i&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}},Nr=class{constructor(t,o,n){this.element=t,this.type=6,this._$AN=void 0,this._$AM=o,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(t){Po(this,t)}},Ka={M:ts,P:oo,A:os,C:1,L:Ga,R:Ir,D:Va,V:Po,I:un,H:zo,N:Br,U:Dr,B:Fr,F:Nr},nh=es.litHtmlPolyfillSupport;nh?.(Zn,un),(es.litHtmlVersions??=[]).push("3.3.3");var Xa=(e,t,o)=>{let n=o?.renderBefore??t,r=n._$litPart$;if(r===void 0){let i=o?.renderBefore??null;n._$litPart$=r=new un(t.insertBefore(Kn(),i),i,void 0,o??{})}return r._$AI(e),r};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var is=globalThis,bo=class extends to{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){let o=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=Xa(o,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return Xe}};bo._$litElement$=!0,bo.finalized=!0,is.litElementHydrateSupport?.({LitElement:bo});var rh=is.litElementPolyfillSupport;rh?.({LitElement:bo});(is.litElementVersions??=[]).push("4.2.2");/**
 * @license
 * Copyright 2022 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Za=re`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function ih(e,t){return{top:Math.round(e.getBoundingClientRect().top-t.getBoundingClientRect().top),left:Math.round(e.getBoundingClientRect().left-t.getBoundingClientRect().left)}}function Io(e,t,o="vertical",n="smooth"){let r=ih(e,t),i=r.top+t.scrollTop,s=r.left+t.scrollLeft,a=t.scrollLeft,l=t.scrollLeft+t.offsetWidth,c=t.scrollTop,d=t.scrollTop+t.offsetHeight;(o==="horizontal"||o==="both")&&(s<a?t.scrollTo({left:s,behavior:n}):s+e.clientWidth>l&&t.scrollTo({left:s-t.offsetWidth+e.clientWidth,behavior:n})),(o==="vertical"||o==="both")&&(i<c?t.scrollTo({top:i,behavior:n}):i+e.clientHeight>d&&t.scrollTo({top:i-t.offsetHeight+e.clientHeight,behavior:n}))}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function ie(e,t){let o={waitUntilFirstUpdate:!1,...t};return(n,r)=>{let{update:i}=n,s=Array.isArray(e)?e:[e];n.update=function(a){s.forEach(l=>{let c=l;if(a.has(c)){let d=a.get(c),p=this[c];d!==p&&(!o.waitUntilFirstUpdate||this.hasUpdated)&&this[r](d,p)}}),i.call(this,a)}}}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var sh=Object.defineProperty,ah=Object.getOwnPropertyDescriptor,Ya=e=>{throw TypeError(e)},m=(e,t,o,n)=>{for(var r=n>1?void 0:n?ah(t,o):t,i=e.length-1,s;i>=0;i--)(s=e[i])&&(r=(n?s(t,o,r):s(r))||r);return n&&r&&sh(t,o,r),r},Ja=(e,t,o)=>t.has(e)||Ya("Cannot "+o),Qa=(e,t,o)=>(Ja(e,t,"read from private field"),o?o.call(e):t.get(e)),el=(e,t,o)=>t.has(e)?Ya("Cannot add the same private member more than once"):t instanceof WeakSet?t.add(e):t.set(e,o),tl=(e,t,o,n)=>(Ja(e,t,"write to private field"),n?n.call(e,o):t.set(e,o),o);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var xe=e=>(t,o)=>{o!==void 0?o.addInitializer(()=>{customElements.define(e,t)}):customElements.define(e,t)};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var lh={attribute:!0,type:String,converter:qn,reflect:!1,hasChanged:Pr},ch=(e=lh,t,o)=>{let{kind:n,metadata:r}=o,i=globalThis.litPropertyMetadata.get(r);if(i===void 0&&globalThis.litPropertyMetadata.set(r,i=new Map),n==="setter"&&((e=Object.create(e)).wrapped=!0),i.set(o.name,e),n==="accessor"){let{name:s}=o;return{set(a){let l=t.get.call(this);t.set.call(this,a),this.requestUpdate(s,l,e,!0,a)},init(a){return a!==void 0&&this.C(s,void 0,e,a),a}}}if(n==="setter"){let{name:s}=o;return function(a){let l=this[s];t.call(this,a),this.requestUpdate(s,l,e,!0,a)}}throw Error("Unsupported decorator location: "+n)};function x(e){return(t,o)=>typeof o=="object"?ch(e,t,o):((n,r,i)=>{let s=r.hasOwnProperty(i);return r.constructor.createProperty(i,n),s?Object.getOwnPropertyDescriptor(r,i):void 0})(e,t,o)}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function Pe(e){return x({...e,state:!0,attribute:!1})}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 *//**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Fo=(e,t,o)=>(o.configurable=!0,o.enumerable=!0,Reflect.decorate&&typeof t!="object"&&Object.defineProperty(e,t,o),o);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function ne(e,t){return(o,n,r)=>{let i=s=>s.renderRoot?.querySelector(e)??null;if(t){let{get:s,set:a}=typeof n=="object"?o:r??(()=>{let l=Symbol();return{get(){return this[l]},set(c){this[l]=c}}})();return Fo(o,n,{get(){let l=s.call(this);return l===void 0&&(l=i(this),(l!==null||this.hasUpdated)&&a.call(this,l)),l}})}return Fo(o,n,{get(){return i(this)}})}}/**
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
 *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var dh=re`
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
`,ph=/;\s+$/;function uh(e){return e.replace(/[A-Z]/g,t=>`-${t.toLowerCase()}`)}function ol(e){let{property:t,value:o,element:n}=e;if(o){let r=n.getAttribute("style")||"";r&&(r.match(ph)||(r+=";"),r+=" ");let i=`${t}: ${o}`;return r.includes(i)?void 0:`${r}${i};`}return null}var Hr,Ee=class extends bo{constructor(){super(),el(this,Hr,!1),this.initialReflectedProperties=new Map,this.didSSR=!!this.shadowRoot,this.customStates={set:(t,o)=>{if(this.internals?.states)try{o?this.internals.states.add(t):this.internals.states.delete(t)}catch(n){if(String(n).includes("must start with '--'"))console.error("Your browser implements an outdated version of CustomStateSet. Consider using a polyfill");else throw n}},has:t=>{if(!this.internals?.states)return!1;try{return this.internals.states.has(t)}catch{return!1}}};try{this.internals=this.attachInternals()}catch{console.error("Element internals are not supported in your browser. Consider using a polyfill")}this.customStates.set("wa-defined",!0);let e=this.constructor;for(let[t,o]of e.elementProperties)o.default==="inherit"&&o.initial!==void 0&&typeof t=="string"&&this.customStates.set(`initial-${t}-${o.initial}`,!0)}static get styles(){let e=Array.isArray(this.css)?this.css:this.css?[this.css]:[];return[dh,...e]}connectedCallback(){super.connectedCallback(),this.didSSR||this.shadowRoot?.prepend(document.createComment(` Web Awesome: https://webawesome.com/docs/components/${this.localName.replace("wa-","")} `)),this.didSSR&&this.updateComplete.then(()=>{this.shadowRoot?.prepend(document.createComment(` Web Awesome: https://webawesome.com/docs/components/${this.localName.replace("wa-","")} `))})}attributeChangedCallback(e,t,o){Qa(this,Hr)||(this.constructor.elementProperties.forEach((n,r)=>{n.reflect&&this[r]!=null&&this.initialReflectedProperties.set(r,this[r])}),tl(this,Hr,!0)),super.attributeChangedCallback(e,t,o)}willUpdate(e){super.willUpdate(e),this.initialReflectedProperties.forEach((t,o)=>{e.has(o)&&this[o]==null&&(this[o]=t)})}firstUpdated(e){super.firstUpdated(e),this.didSSR&&this.shadowRoot?.querySelectorAll("slot").forEach(t=>{t.dispatchEvent(new Event("slotchange",{bubbles:!0,composed:!1,cancelable:!1}))})}update(e){try{super.update(e)}catch(t){if(this.didSSR&&!this.hasUpdated){let o=new Event("lit-hydration-error",{bubbles:!0,composed:!0,cancelable:!1});o.error=t,this.dispatchEvent(o)}throw t}}setStyle(e,t){if(!this.style){let o=ol({property:uh(e),value:t,element:this});o&&this.setAttribute("style",o);return}this.style[e]=t}setStyleProperty(e,t){if(!this.style){let o=ol({property:e,value:t,element:this});o&&this.setAttribute("style",o);return}this.style.setProperty(e,t)}relayNativeEvent(e,t){e.stopImmediatePropagation(),this.dispatchEvent(new e.constructor(e.type,{...e,...t}))}};Hr=new WeakMap;m([x()],Ee.prototype,"dir",2);m([x()],Ee.prototype,"lang",2);m([x({type:Boolean,reflect:!0,attribute:"did-ssr"})],Ee.prototype,"didSSR",2);var ss=new Set,hn=new Map,no,as="ltr",ls="en",nl=typeof MutationObserver<"u"&&typeof document<"u"&&typeof document.documentElement<"u";if(nl){let e=new MutationObserver(rl);as=document.documentElement.dir||"ltr",ls=document.documentElement.lang||navigator.language,e.observe(document.documentElement,{attributes:!0,attributeFilter:["dir","lang"]})}function Yn(...e){e.map(t=>{let o=t.$code.toLowerCase();hn.has(o)?hn.set(o,Object.assign(Object.assign({},hn.get(o)),t)):hn.set(o,t),no||(no=t)}),rl()}function rl(){nl&&(as=document.documentElement.dir||"ltr",ls=document.documentElement.lang||navigator.language),[...ss.keys()].map(e=>{typeof e.requestUpdate=="function"&&e.requestUpdate()})}var Vr=class{constructor(t){this.host=t,this.host.addController(this)}hostConnected(){ss.add(this.host)}hostDisconnected(){ss.delete(this.host)}dir(){return`${this.host.dir||as}`.toLowerCase()}lang(){let t=`${this.host.lang||ls}`.toLowerCase().replace(/_/g,"-");try{return new Intl.Locale(t),t}catch{return no?no.$code.toLowerCase():"en"}}getTranslationData(t){var o,n;let r;try{r=new Intl.Locale(t.replace(/_/g,"-"))}catch{return{locale:void 0,language:"",region:"",primary:void 0,secondary:void 0}}let i=r.language.toLowerCase(),s=(n=(o=r.region)===null||o===void 0?void 0:o.toLowerCase())!==null&&n!==void 0?n:"",a=hn.get(`${i}-${s}`),l=hn.get(i);return{locale:r,language:i,region:s,primary:a,secondary:l}}exists(t,o){var n;let{primary:r,secondary:i}=this.getTranslationData((n=o.lang)!==null&&n!==void 0?n:this.lang());return o=Object.assign({includeFallback:!1},o),!!(r&&r[t]||i&&i[t]||o.includeFallback&&no&&no[t])}term(t,...o){let{primary:n,secondary:r}=this.getTranslationData(this.lang()),i;if(n&&n[t])i=n[t];else if(r&&r[t])i=r[t];else if(no&&no[t])i=no[t];else return console.error(`No translation found for: ${String(t)}`),String(t);return typeof i=="function"?i(...o):i}date(t,o){return t=new Date(t),new Intl.DateTimeFormat(this.lang(),o).format(t)}number(t,o){return t=Number(t),isNaN(t)?"":new Intl.NumberFormat(this.lang(),o).format(t)}relativeTime(t,o,n){return new Intl.RelativeTimeFormat(this.lang(),n).format(t,o)}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var il={$code:"en",$name:"English",$dir:"ltr",alignCenter:"Align center",alignEnd:"Align end",alignJustify:"Justify",alignment:"Alignment",alignStart:"Align start",allTagsRemoved:"All tags removed",alternativeText:"Alternative text",am:"AM",apply:"Apply",autosizeColumn:"Autosize column",blockquote:"Blockquote",bold:"Bold",bulletList:"Bulleted list",caption:"Caption",captions:"Captions",carousel:"Carousel",cell:"Cell",chooseDate:"Choose date",chooseDecade:"Choose decade",chooseMonth:"Choose month",chooseTime:"Choose time",chooseYear:"Choose year",clearEntry:"Clear entry",clearFilter:"Clear filter",clearFormatting:"Clear formatting",clearSort:"Clear sort",close:"Close",closeCalendar:"Close calendar",closeTimeInput:"Close time picker",code:"Code",codeBlock:"Code block",collapseRow:"Collapse row",colorBlue:"Blue",colorGray:"Gray",colorGreen:"Green",colorOrange:"Orange",colorPink:"Pink",colorPurple:"Purple",colorRed:"Red",colorYellow:"Yellow",column:"Column",columnMenu:"Column options",columnMovedToPosition:(e,t,o)=>`${e} moved to position ${t} of ${o}`,columns:"Columns",compactPageXOfY:(e,t)=>`${e} of ${t}`,completed:"Completed",copied:"Copied",copy:"Copy",createOption:e=>`Create "${e}"`,currentlyPlaying:"currently playing",currentValue:"Current value",date:"Date",datePickerKeyboardHelp:"Use arrow keys to change values; press Alt+Down Arrow to open the calendar.",day:"Day",dayPeriod:"AM/PM",decrement:"Decrement",deleteColumn:"Delete column",deleteRow:"Delete row",deleteTable:"Delete table",deselectAllRows:"Deselect all rows",disabled:"Disabled",dropFileHere:"Drop file here or click to browse",dropFilesHere:"Drop files here or click to browse",editEmbed:"Edit embed",editImage:"Edit image",editLink:"Edit link",embed:"Embed",embedPlaceholder:"Paste a URL or embed code",embedRemoved:"Embed removed",embedUrl:"Embed URL",empty:"Empty",endDate:"End date",enterAtLeastNumCharacters:e=>`Enter at least ${e} characters`,enterFullscreen:"Enter fullscreen",enterUpToNumCharacters:e=>`Enter up to ${e} characters`,error:"Error",exitFullscreen:"Exit fullscreen",expandRow:"Expand row",filterByColumn:e=>`Filter by ${e}`,filterFrom:"From",filterMax:"Max",filterMin:"Min",filterTo:"To",firstPage:"First page",formatMenu:"More formatting",formatting:"Formatting",goToSlide:(e,t)=>`Go to slide ${e} of ${t}`,heading:"Heading",headingLevel:e=>`Heading ${e}`,hideColumn:"Hide column",hidePassword:"Hide password",highlight:"Highlight",highlightColor:"Highlight color",horizontalRule:"Horizontal rule",hour:"Hour",image:"Image",imageRemoved:"Image removed",imageUrl:"Image URL",incompleteDate:"Enter a valid date.",increment:"Increment",indent:"Indent",inlineWithText:"In line with text",insertColumnAfter:"Insert column after",insertColumnBefore:"Insert column before",insertEmbed:"Insert embed",insertImage:"Insert image",insertLink:"Insert link",insertRowAbove:"Insert row above",insertRowBelow:"Insert row below",insertTable:"Insert table",insertTableOfSize:(e,t)=>`Insert ${e} by ${t} table`,italic:"Italic",jumpBackwardX:e=>`Jump back ${e} pages`,jumpForwardX:e=>`Jump forward ${e} pages`,keyAlt:"Alt",keyCtrl:"Ctrl",keyShift:"Shift",lastPage:"Last page",lightbox:"Lightbox",link:"Link",linkRemoved:"Link removed",linkUrl:"Link URL",lists:"Lists",loading:"Loading",locked:"Locked",mediaLoadError:"Unable to load media",mergeCells:"Merge cells",minute:"Minute",month:"Month",moreOptions:"More Options",moveColumnAfter:"Move column after",moveColumnBefore:"Move column before",moveRowDown:"Move row down",moveRowUp:"Move row up",mute:"Mute",nextDecade:"Next decade",nextMonth:"Next month",nextPage:"Next page",nextSlide:"Next slide",nextVideo:"Next Video",nextYear:"Next year",noColor:"No color",noData:"No data",noOptions:"No options",noResults:"No matching results",noSuggestions:"No suggestions",notCompleted:"Not completed",now:"Now",numCharacters:e=>e===1?"1 character":`${e} characters`,numCharactersRemaining:e=>e===1?"1 character remaining":`${e} characters remaining`,numOptionsAvailable:e=>e===0?"No options available":e===1?"1 option available":`${e} options available`,numOptionsSelected:e=>e===0?"No options selected":e===1?"1 option selected":`${e} options selected`,numRowsCopied:e=>e===1?"1 row copied":`${e} rows copied`,numRowsSelected:e=>e===1?"1 row selected":`${e} rows selected`,openInNewTab:"Open in new tab",openLink:"Open link",optionPosition:(e,t,o)=>`${e}, ${t} of ${o}`,optionsLoadError:"Options could not be loaded",orderedList:"Numbered list",outdent:"Outdent",pageXOfY:(e,t)=>`Page ${e} of ${t}`,pagination:"Pagination",paragraph:"Paragraph",pasteAsPlainText:"Paste as plain text",pause:"Pause",pauseAnimation:"Pause animation",pictureInPicture:"Picture in picture",pinLeft:"Pin left",pinRight:"Pin right",play:"Play",playAnimation:"Play animation",playbackSpeed:"Playback speed",playlist:"Playlist",pm:"PM",previousDecade:"Previous decade",previousMonth:"Previous month",previousPage:"Previous page",previousSlide:"Previous slide",previousVideo:"Previous video",previousYear:"Previous year",progress:"Progress",rangeTooLong:e=>e===1?"Select a range no longer than 1 day":`Select a range no longer than ${e} days`,rangeTooShort:e=>e===1?"Select a range at least 1 day long":`Select a range at least ${e} days long`,readonly:"Read-only",redo:"Redo",remove:"Remove",removeLink:"Remove link",resetColumns:"Reset columns",resize:"Resize",resizeColumn:"Resize column",row:"Row",rowsAndColumns:(e,t)=>`${e} rows, ${t} columns`,rowsPerPage:"Rows per page",scrollableRegion:"Scrollable region",scrollToEnd:"Scroll to end",scrollToStart:"Scroll to start",search:"Search",second:"Second",seek:"Seek",seekProgress:(e,t)=>`${e} of ${t}`,selectAColorFromTheScreen:"Select a color from the screen",selectAllRows:"Select all rows",selectCell:"Select cell",selected:"Selected",selectedDateLabel:e=>`Selected: ${e}`,selectedRangeLabel:e=>`Selected range: ${e}`,selectGroup:"Select group",selectionCleared:"Selection cleared",selectRow:"Select row",selectTable:"Select table",showingNofMRows:(e,t)=>`Showing ${e} of ${t} rows`,showingXtoYofZ:(e,t,o)=>`${e}\u2013${t} of ${o}`,showPassword:"Show password",slideNum:e=>`Slide ${e}`,sortAscending:"Sort ascending",sortColumn:"Sort column",sortDescending:"Sort descending",splitCell:"Split cell",startDate:"Start date",steps:"Steps",stepXOfY:(e,t)=>`Step ${e} of ${t}`,strikethrough:"Strikethrough",subscript:"Subscript",suggestions:"Suggestions",suggestionsAvailable:e=>e===1?"1 suggestion available":`${e} suggestions available`,suggestionsLoadError:"Suggestions could not be loaded",superscript:"Superscript",tableInserted:"Table inserted",tableOptions:"Table options",tableSize:"Table size",tagAdded:e=>`${e} added`,tagAlreadyAdded:e=>`${e} is already added`,tagInputKeyboardHelp:"Press Backspace or Delete to remove this tag.",tagRemoved:e=>`${e} removed`,textColor:"Text color",textStyle:"Text style",time:"Time",timeInputKeyboardHelp:"Use arrow keys to change values; press Alt+Down Arrow to open the time picker.",title:"Title",today:"Today",toggleColorFormat:"Toggle color format",toggleHeaderColumn:"Header column",toggleHeaderRow:"Header row",tooFewTags:e=>e===1?"Add at least 1 tag":`Add at least ${e} tags`,tooManyTags:e=>e===1?"Add no more than 1 tag":`Add no more than ${e} tags`,underline:"Underline",undo:"Undo",unmute:"Unmute",unpin:"Unpin",unpinColumn:"Unpin column",url:"URL",videoPlayer:"Video player",volume:"Volume",wrapTextEnd:"Image at end, text wraps",wrapTextStart:"Image at start, text wraps",year:"Year",zoomIn:"Zoom in",zoomOut:"Zoom out"};Yn(il);var sl=il;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var je=class extends Vr{lang(){return this.host.didSSR&&!this.host.hasUpdated?this.host.lang||"en":super.lang()}};Yn(sl);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var ft={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},wo=e=>(...t)=>({_$litDirective$:e,values:t}),Ht=class{constructor(t){}get _$AU(){return this._$AM._$AU}_$AT(t,o,n){this._$Ct=t,this._$AM=o,this._$Ci=n}_$AS(t,o){return this.update(t,o)}update(t,o){return this.render(...o)}};/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var $e=wo(class extends Ht{constructor(e){if(super(e),e.type!==ft.ATTRIBUTE||e.name!=="class"||e.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(e){return" "+Object.keys(e).filter(t=>e[t]).join(" ")+" "}update(e,[t]){if(this.st===void 0){this.st=new Set,e.strings!==void 0&&(this.nt=new Set(e.strings.join(" ").split(/\s/).filter(n=>n!=="")));for(let n in t)t[n]&&!this.nt?.has(n)&&this.st.add(n);return this.render(t)}let o=e.element.classList;for(let n of this.st)n in t||(o.remove(n),this.st.delete(n));for(let n in t){let r=!!t[n];r===this.st.has(n)||this.nt?.has(n)||(r?(o.add(n),this.st.add(n)):(o.remove(n),this.st.delete(n)))}return Xe}});/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var dt=class extends Ee{constructor(){super(...arguments),this.tabs=[],this.focusableTabs=[],this.panels=[],this.localize=new je(this),this.hasScrollControls=!1,this.active="",this.placement="top",this.activation="auto",this.withoutScrollControls=!1}connectedCallback(){super.connectedCallback(),!!1&&(this.resizeObserver=new ResizeObserver(()=>{this.updateScrollControls()}),this.mutationObserver=new MutationObserver(e=>{e.some(o=>!["aria-labelledby","aria-controls"].includes(o.attributeName))&&setTimeout(()=>this.setAriaLabels());let t=e.filter(o=>o.target.closest("wa-tab-group")===this);if(t.some(o=>o.attributeName==="disabled"))this.syncTabsAndPanels();else if(t.some(o=>o.attributeName==="active")){let n=t.filter(r=>r.attributeName==="active"&&r.target.tagName.toLowerCase()==="wa-tab").map(r=>r.target).find(r=>r.active);n&&n.closest("wa-tab-group")===this&&this.setActiveTab(n)}}),this.updateComplete.then(()=>{this.syncTabsAndPanels(),this.mutationObserver.observe(this,{attributes:!0,childList:!0,subtree:!0}),this.resizeObserver.observe(this.nav);let e=this.getActiveTab()??this.tabs[0];this.active&&(e=this.tabs.find(o=>o.panel===this.active)??e),e&&this.setActiveTab(e,{emitEvents:!1,scroll:!1}),new IntersectionObserver((o,n)=>{o[0].intersectionRatio>0&&(this.activeTab&&["top","bottom"].includes(this.placement)&&Io(this.activeTab,this.nav,"horizontal","auto"),n.unobserve(o[0].target))}).observe(this.tabGroup)}))}disconnectedCallback(){super.disconnectedCallback(),this.mutationObserver?.disconnect(),this.nav&&this.resizeObserver?.unobserve(this.nav)}getAllTabs(){return[...this.shadowRoot.querySelector('slot[name="nav"]').assignedElements()].filter(t=>t.tagName.toLowerCase()==="wa-tab")}getAllPanels(){return[...this.defaultSlot.assignedElements()].filter(e=>e.tagName.toLowerCase()==="wa-tab-panel")}getActiveTab(){return this.tabs.find(e=>e.active)}handleClick(e){let o=e.target.closest("wa-tab");o?.closest("wa-tab-group")===this&&o!==null&&this.setActiveTab(o,{scrollBehavior:"smooth"})}handleKeyDown(e){let o=e.target.closest("wa-tab");if(o?.closest("wa-tab-group")===this){if(["Enter"," "].includes(e.key)){o!==null&&(this.setActiveTab(o,{scrollBehavior:"smooth"}),e.preventDefault());return}if(["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Home","End"].includes(e.key)){let r=this.tabs.find(a=>a.matches(":focus")),i=this.localize.dir()==="rtl",s=null;if(r?.tagName.toLowerCase()==="wa-tab"){if(e.key==="Home")s=this.focusableTabs[0];else if(e.key==="End")s=this.focusableTabs[this.focusableTabs.length-1];else if(["top","bottom"].includes(this.placement)&&e.key===(i?"ArrowRight":"ArrowLeft")||["start","end"].includes(this.placement)&&e.key==="ArrowUp"){let a=this.tabs.findIndex(l=>l===r);s=this.findNextFocusableTab(a,"backward")}else if(["top","bottom"].includes(this.placement)&&e.key===(i?"ArrowLeft":"ArrowRight")||["start","end"].includes(this.placement)&&e.key==="ArrowDown"){let a=this.tabs.findIndex(l=>l===r);s=this.findNextFocusableTab(a,"forward")}if(!s)return;s.tabIndex=0,s.focus({preventScroll:!0}),this.activation==="auto"?this.setActiveTab(s,{scrollBehavior:"smooth"}):this.tabs.forEach(a=>{a.tabIndex=a===s?0:-1}),["top","bottom"].includes(this.placement)&&Io(s,this.nav,"horizontal"),e.preventDefault()}}}}findNextFocusableTab(e,t){let o=null,n=t==="forward"?1:-1,r=e+n;for(;e<this.tabs.length;){if(o=this.tabs[r]||null,o===null){t==="forward"?o=this.focusableTabs[0]:o=this.focusableTabs[this.focusableTabs.length-1];break}if(!o.disabled)break;r+=n}return o}handleScrollToStart(){this.nav.scroll({left:this.localize.dir()==="rtl"?this.nav.scrollLeft+this.nav.clientWidth:this.nav.scrollLeft-this.nav.clientWidth,behavior:"smooth"})}handleScrollToEnd(){this.nav.scroll({left:this.localize.dir()==="rtl"?this.nav.scrollLeft-this.nav.clientWidth:this.nav.scrollLeft+this.nav.clientWidth,behavior:"smooth"})}setActiveTab(e,t){if(t={emitEvents:!0,scrollBehavior:"auto",scroll:!0,...t},e.closest("wa-tab-group")===this&&e!==this.activeTab&&!e.disabled){let o=this.activeTab;this.active=e.panel,this.activeTab=e,this.tabs.forEach(n=>{n.active=n===this.activeTab,n.tabIndex=n===this.activeTab?0:-1}),this.panels.forEach(n=>n.active=n.name===this.activeTab?.panel),["top","bottom"].includes(this.placement)&&!t.scroll&&Io(this.activeTab,this.nav,"horizontal",t.scrollBehavior),t.emitEvents&&(o&&this.dispatchEvent(new Aa({name:o.panel})),this.dispatchEvent(new Ma({name:this.activeTab.panel})))}}setAriaLabels(){this.tabs.forEach(e=>{let t=this.panels.find(o=>o.name===e.panel);t&&(e.setAttribute("aria-controls",t.getAttribute("id")),t.setAttribute("aria-labelledby",e.getAttribute("id")))})}syncTabsAndPanels(){this.tabs=this.getAllTabs(),this.focusableTabs=this.tabs.filter(e=>!e.disabled),this.panels=this.getAllPanels(),this.setAriaLabels(),this.updateComplete.then(()=>this.updateScrollControls())}updateActiveTab(){let e=this.tabs.find(t=>t.panel===this.active);e&&this.setActiveTab(e,{scrollBehavior:"smooth"})}updateScrollControls(){this.withoutScrollControls?this.hasScrollControls=!1:this.hasScrollControls=["top","bottom"].includes(this.placement)&&this.nav.scrollWidth>this.nav.clientWidth+1}render(){let e=this.hasUpdated?this.localize.dir()==="rtl":this.dir==="rtl";return Q`
      <div
        part="base tab-group"
        class=${$e({"tab-group":!0,"tab-group-top":this.placement==="top","tab-group-bottom":this.placement==="bottom","tab-group-start":this.placement==="start","tab-group-end":this.placement==="end","tab-group-has-scroll-controls":this.hasScrollControls})}
        @click=${this.handleClick}
        @keydown=${this.handleKeyDown}
      >
        <div class="nav-container" part="nav">
          ${this.hasScrollControls?Q`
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

          ${this.hasScrollControls?Q`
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
    `}};dt.css=Za;m([ne(".tab-group")],dt.prototype,"tabGroup",2);m([ne(".body slot")],dt.prototype,"defaultSlot",2);m([ne(".nav")],dt.prototype,"nav",2);m([Pe()],dt.prototype,"hasScrollControls",2);m([x({reflect:!0})],dt.prototype,"active",2);m([x()],dt.prototype,"placement",2);m([x()],dt.prototype,"activation",2);m([x({attribute:"without-scroll-controls",type:Boolean})],dt.prototype,"withoutScrollControls",2);m([ie("active")],dt.prototype,"updateActiveTab",1);m([ie("withoutScrollControls",{waitUntilFirstUpdate:!0})],dt.prototype,"updateScrollControls",1);dt=m([xe("wa-tab-group")],dt);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var al=re`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var hh=0,vo=class extends Ee{constructor(){super(...arguments),this.attrId=++hh,this.componentId=`wa-tab-panel-${this.attrId}`,this.name="",this.active=!1,this.role="tabpanel"}connectedCallback(){super.connectedCallback(),this.id=(this.id||"").length>0?this.id:this.componentId}handleActiveChange(){this.setAttribute("aria-hidden",this.active?"false":"true")}render(){return Q`
      <div
        part="base tab-panel"
        class=${$e({"tab-panel":!0,"tab-panel-active":this.active})}
      >
        <slot></slot>
      </div>
    `}};vo.css=al;m([x({reflect:!0})],vo.prototype,"name",2);m([x({type:Boolean,reflect:!0})],vo.prototype,"active",2);m([x({reflect:!0})],vo.prototype,"role",2);m([ie("active")],vo.prototype,"handleActiveChange",1);vo=m([xe("wa-tab-panel")],vo);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ll=re`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var mh=0,gt=class extends Ee{constructor(){super(...arguments),this.attrId=++mh,this.componentId=`wa-tab-${this.attrId}`,this.panel="",this.active=!1,this.disabled=!1,this.tabIndex=0,this.slot="nav",this.role="tab"}handleActiveChange(){this.setAttribute("aria-selected",this.active?"true":"false")}handleDisabledChange(){this.setAttribute("aria-disabled",this.disabled?"true":"false"),this.disabled&&!this.active?this.tabIndex=-1:this.tabIndex=0}render(){return this.id=this.id?.length>0?this.id:this.componentId,Q`
      <div
        part="base tab"
        class=${$e({tab:!0,"tab-active":this.active})}
      >
        <slot></slot>
      </div>
    `}};gt.css=ll;m([ne(".tab")],gt.prototype,"tab",2);m([x({reflect:!0})],gt.prototype,"panel",2);m([x({type:Boolean,reflect:!0})],gt.prototype,"active",2);m([x({type:Boolean,reflect:!0})],gt.prototype,"disabled",2);m([x({type:Number,reflect:!0})],gt.prototype,"tabIndex",2);m([x({reflect:!0})],gt.prototype,"slot",2);m([x({reflect:!0})],gt.prototype,"role",2);m([ie("active")],gt.prototype,"handleActiveChange",1);m([ie("disabled")],gt.prototype,"handleDisabledChange",1);gt=m([xe("wa-tab")],gt);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var jr=()=>({checkValidity(e){let t=e.input,o={message:"",isValid:!0,invalidKeys:[]};if(!t)return o;let n=!0;if("checkValidity"in t&&(n=t.checkValidity()),n)return o;if(o.isValid=!1,"validationMessage"in t&&(o.message=t.validationMessage),!("validity"in t))return o.invalidKeys.push("customError"),o;for(let r in t.validity){if(r==="valid")continue;let i=r;t.validity[i]&&o.invalidKeys.push(i)}return o}});/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ur=class extends Event{constructor(){super("wa-invalid",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var fh=()=>({observedAttributes:["custom-error"],checkValidity(e){let t={message:"",isValid:!0,invalidKeys:[]};return e.customError&&(t.message=e.customError,t.isValid=!1,t.invalidKeys=["customError"]),t}}),qe=class extends Ee{constructor(){super(),this.name=null,this.disabled=!1,this.required=!1,this.assumeInteractionOn=["input"],this.validators=[],this.valueHasChanged=!1,this.hasInteracted=!1,this.customError=null,this.emittedEvents=[],this.emitInvalid=e=>{e.target===this&&(this.hasInteracted=!0,this.dispatchEvent(new Ur))},this.handleInteraction=e=>{let t=this.emittedEvents;t.includes(e.type)||t.push(e.type),t.length===this.assumeInteractionOn?.length&&(this.hasInteracted=!0)},"addEventListener"in this&&this.addEventListener("invalid",this.emitInvalid)}static get validators(){return[fh()]}static get observedAttributes(){let e=new Set(super.observedAttributes||[]);for(let t of this.validators)if(t.observedAttributes)for(let o of t.observedAttributes)e.add(o);return[...e]}connectedCallback(){super.connectedCallback(),this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>{this.updateValidity()}):this.updateValidity(),this.assumeInteractionOn.forEach(e=>{this.addEventListener?.(e,this.handleInteraction)})}firstUpdated(...e){super.firstUpdated(...e),this.updateValidity()}willUpdate(e){if(!!1&&e.has("customError")&&(this.customError||(this.customError=null),this.setCustomValidity(this.customError||"")),e.has("value")||e.has("disabled")||e.has("defaultValue")){let t=this.value;this.updateFormValue(t)}e.has("disabled")&&(this.customStates.set("disabled",this.disabled),(this.hasAttribute("disabled")||!!1&&!this.matches(":disabled"))&&this.toggleAttribute("disabled",this.disabled)),super.willUpdate(e),this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>this.updateValidity()):this.updateValidity()}updateFormValue(e){if(Array.isArray(e)){if(this.name){let t=new FormData;for(let o of e)t.append(this.name,o);this.setValue(t,t)}}else this.setValue(e,e)}get labels(){return this.internals.labels}getForm(){return this.internals.form}set form(e){e?this.setAttribute("form",e):this.removeAttribute("form")}get form(){return this.internals.form}get validity(){return this.internals.validity}get willValidate(){return this.internals.willValidate}get validationMessage(){return this.internals.validationMessage}checkValidity(){return this.updateValidity(),this.internals.checkValidity()}reportValidity(){return this.updateValidity(),this.hasInteracted=!0,this.internals.reportValidity()}get validationTarget(){return this.input||void 0}setValidity(...e){let t=e[0],o=e[1],n=e[2];n||(n=this.validationTarget),this.internals.setValidity(t,o,n||void 0),this.requestUpdate("validity"),this.setCustomStates()}setCustomStates(){let e=!!this.required,t=this.internals.validity.valid,o=this.hasInteracted;this.customStates.set("required",e),this.customStates.set("optional",!e),this.customStates.set("invalid",!t),this.customStates.set("valid",t),this.customStates.set("user-invalid",!t&&o),this.customStates.set("user-valid",t&&o)}setCustomValidity(e){if(!e){this.customError=null,this.setValidity({});return}this.customError=e,this.setValidity({customError:!0},e,this.validationTarget)}formResetCallback(){this.resetValidity(),this.hasInteracted=!1,this.valueHasChanged=!1,this.emittedEvents=[],this.updateValidity()}formDisabledCallback(e){this.disabled=e,this.updateValidity()}formStateRestoreCallback(e,t){this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>{this.value=e,t==="restore"&&this.resetValidity(),this.updateValidity()}):(this.value=e,t==="restore"&&this.resetValidity(),this.updateValidity())}setValue(...e){let[t,o]=e;this.internals.setFormValue(t,o)}get allValidators(){let e=this.constructor.validators||[],t=this.validators||[];return[...e,...t]}resetValidity(){this.setCustomValidity(""),this.setValidity({})}updateValidity(){if(this.disabled||this.hasAttribute("disabled")||!this.willValidate){this.resetValidity();return}let e=this.allValidators;if(!e?.length)return;let t={customError:!!this.customError},o=this.validationTarget||this.input||void 0,n="";for(let r of e){let{isValid:i,message:s,invalidKeys:a}=r.checkValidity(this);i||(n||(n=s),a?.length>=0&&a.forEach(l=>t[l]=!0))}n||(n=this.validationMessage),this.setValidity(t,n,o)}};qe.formAssociated=!0;m([x({reflect:!0})],qe.prototype,"name",2);m([x({type:Boolean})],qe.prototype,"disabled",2);m([x({state:!0,attribute:!1})],qe.prototype,"valueHasChanged",2);m([x({state:!0,attribute:!1})],qe.prototype,"hasInteracted",2);m([x({attribute:"custom-error",reflect:!0})],qe.prototype,"customError",2);m([x({attribute:!1,state:!0,type:Object})],qe.prototype,"validity",1);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var cl={small:"s",medium:"m",large:"l"},dl=new Set;function Vt(e,t){t in cl&&!dl.has(`${e}:${t}`)&&(dl.add(`${e}:${t}`),console.warn(`[${e}] size="${t}" is deprecated. Use size="${cl[t]}" instead. The long-form value will be removed in the next major version.`))}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var yo=class{constructor(e,...t){this.slotNames=[],this.handleSlotChange=o=>{let n=o.target;(this.slotNames.includes("[default]")&&!n.name||n.name&&this.slotNames.includes(n.name))&&this.host.requestUpdate()},(this.host=e).addController(this),this.slotNames=t}hasDefaultSlot(){return this.host.childNodes?[...this.host.childNodes].some(e=>{if(e.nodeType===Node.TEXT_NODE&&e.textContent.trim()!=="")return!0;if(e.nodeType===Node.ELEMENT_NODE){let t=e;if(t.tagName.toLowerCase()==="wa-visually-hidden")return!1;if(!t.hasAttribute("slot"))return!0}return!1}):!1}hasNamedSlot(e){return this.host.querySelector?.(`:scope > [slot="${e}"]`)!==null}test(e,t){return t&&this.host.didSSR&&!this.host.hasUpdated?!!this.host[t]:e==="[default]"?this.hasDefaultSlot():this.hasNamedSlot(e)}hostConnected(){let e=this.host.shadowRoot;e&&"addEventListener"in e&&e.addEventListener("slotchange",this.handleSlotChange)}hostDisconnected(){let e=this.host.shadowRoot;e&&"removeEventListener"in e&&e.removeEventListener("slotchange",this.handleSlotChange)}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var jt=re`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var pl=re`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Wr=re`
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
 */var st=e=>e??Le;/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var hl=Symbol.for(""),gh=e=>{if(e?.r===hl)return e?._$litStatic$};var cs=(e,...t)=>({_$litStatic$:t.reduce((o,n,r)=>o+(i=>{if(i._$litStatic$!==void 0)return i._$litStatic$;throw Error(`Value passed to 'literal' function must be a 'literal' result: ${i}. Use 'unsafeStatic' to pass non-literal values, but
            take care to ensure page security.`)})(n)+e[r+1],e[0]),r:hl}),ul=new Map,ds=e=>(t,...o)=>{let n=o.length,r,i,s=[],a=[],l,c=0,d=!1;for(;c<n;){for(l=t[c];c<n&&(i=o[c],(r=gh(i))!==void 0);)l+=r+t[++c],d=!0;c!==n&&a.push(i),s.push(l),c++}if(c===n&&s.push(t[n]),d){let p=s.join("$$lit$$");(t=ul.get(p))===void 0&&(s.raw=s,ul.set(p,t=s)),o=a}return e(t,...o)},qr=ds(Q),dg=ds(Ua),pg=ds(Wa);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var pe=class extends qe{constructor(){super(...arguments),this.assumeInteractionOn=["click"],this.hasSlotController=new yo(this,"[default]","start","end"),this.localize=new je(this),this.invalid=!1,this.isIconButton=!1,this.title="",this.variant="neutral",this.appearance="accent",this.size="m",this.withCaret=!1,this.withStart=!1,this.withEnd=!1,this.disabled=!1,this.loading=!1,this.pill=!1,this.type="button"}static get validators(){return[...super.validators,jr()]}handleSizeChange(){Vt(this.localName,this.size)}constructLightDOMButton(){let e=document.createElement("button");for(let t of this.attributes)t.name!=="style"&&e.setAttribute(t.name,t.value);return e.type=this.type,e.style.position="absolute !important",e.style.width="0 !important",e.style.height="0 !important",e.style.clipPath="inset(50%) !important",e.style.overflow="hidden !important",e.style.whiteSpace="nowrap !important",this.name&&(e.name=this.name),e.value=this.value||"",e}handleClick(e){if(this.disabled||this.loading){e.preventDefault(),e.stopImmediatePropagation();return}if(this.type!=="submit"&&this.type!=="reset"||!this.getForm())return;let o=!1,n=()=>{if(o||(o=!0,window.removeEventListener("click",r),e.defaultPrevented))return;let i=this.constructLightDOMButton();this.parentElement?.append(i),i.click(),i.remove()},r=i=>{i===e&&n()};window.addEventListener("click",r),setTimeout(n)}handleInvalid(){this.dispatchEvent(new Ur)}handleLabelSlotChange(){let e=this.labelSlot.assignedNodes({flatten:!0}),t=!1,o=!1,n=!1,r=!1;[...e].forEach(i=>{if(i.nodeType===Node.ELEMENT_NODE){let s=i;s.localName==="wa-icon"?(o=!0,t||(t=s.label!==void 0)):r=!0}else i.nodeType===Node.TEXT_NODE&&(i.textContent?.trim()||"").length>0&&(n=!0)}),this.isIconButton=o&&!n&&!r,this.customStates.set("icon-button",this.isIconButton),this.isIconButton&&!t&&console.warn('Icon buttons must have a label for screen readers. Add <wa-icon label="..."> to remove this warning.',this)}isButton(){return!this.href}isLink(){return!!this.href}handleDisabledChange(){this.customStates.set("disabled",this.disabled),this.updateValidity()}handleHrefChange(){this.customStates.set("link",this.isLink())}handleLoadingChange(){this.customStates.set("loading",this.loading)}setValue(...e){}click(){this.button.click()}focus(e){this.button.focus(e)}blur(){this.button.blur()}render(){let e=this.isLink(),t=e?cs`a`:cs`button`;return qr`
      <${t}
        part="base button"
        class=${$e({button:!0,caret:this.withCaret,disabled:this.disabled,loading:this.loading,rtl:this.localize.dir()==="rtl","has-label":this.hasSlotController.test("[default]"),"has-start":this.hasSlotController.test("start","withStart"),"has-end":this.hasSlotController.test("end","withEnd"),"is-icon-button":this.isIconButton})}
        ?disabled=${st(e?void 0:this.disabled)}
        type=${st(e?void 0:this.type)}
        title=${this.title}
        name=${st(e?void 0:this.name)}
        value=${st(e?void 0:this.value)}
        href=${st(e?this.href:void 0)}
        target=${st(e?this.target:void 0)}
        download=${st(e?this.download:void 0)}
        rel=${st(e&&this.rel?this.rel:void 0)}
        role=${st(e?void 0:"button")}
        aria-disabled=${st(e&&this.disabled?"true":void 0)}
        aria-busy=${this.loading?"true":"false"}
        tabindex=${this.disabled?"-1":"0"}
        @invalid=${this.isButton()?this.handleInvalid:null}
        @click=${this.handleClick}
      >
        <slot name="start" part="start" class="start"></slot>
        <slot part="label" class="label" @slotchange=${this.handleLabelSlotChange}></slot>
        <slot name="end" part="end" class="end"></slot>
        ${this.withCaret?qr`
                <wa-icon part="caret" class="caret" library="system" name="chevron-down" variant="solid"></wa-icon>
              `:""}
        ${this.loading?qr`<wa-spinner part="spinner"></wa-spinner>`:""}
      </${t}>
    `}};pe.shadowRootOptions={...qe.shadowRootOptions,delegatesFocus:!0};pe.css=[pl,Wr,jt];m([ne(".button")],pe.prototype,"button",2);m([ne("slot:not([name])")],pe.prototype,"labelSlot",2);m([Pe()],pe.prototype,"invalid",2);m([Pe()],pe.prototype,"isIconButton",2);m([x()],pe.prototype,"title",2);m([x({reflect:!0})],pe.prototype,"variant",2);m([x({reflect:!0})],pe.prototype,"appearance",2);m([x({reflect:!0})],pe.prototype,"size",2);m([ie("size")],pe.prototype,"handleSizeChange",1);m([x({attribute:"with-caret",type:Boolean,reflect:!0})],pe.prototype,"withCaret",2);m([x({attribute:"with-start",type:Boolean})],pe.prototype,"withStart",2);m([x({attribute:"with-end",type:Boolean})],pe.prototype,"withEnd",2);m([x({type:Boolean})],pe.prototype,"disabled",2);m([x({type:Boolean,reflect:!0})],pe.prototype,"loading",2);m([x({type:Boolean,reflect:!0})],pe.prototype,"pill",2);m([x()],pe.prototype,"type",2);m([x({reflect:!0})],pe.prototype,"name",2);m([x({reflect:!0})],pe.prototype,"value",2);m([x({reflect:!0})],pe.prototype,"href",2);m([x()],pe.prototype,"target",2);m([x()],pe.prototype,"rel",2);m([x()],pe.prototype,"download",2);m([x({attribute:"formaction"})],pe.prototype,"formAction",2);m([x({attribute:"formenctype"})],pe.prototype,"formEnctype",2);m([x({attribute:"formmethod"})],pe.prototype,"formMethod",2);m([x({attribute:"formnovalidate",type:Boolean})],pe.prototype,"formNoValidate",2);m([x({attribute:"formtarget"})],pe.prototype,"formTarget",2);m([ie("disabled",{waitUntilFirstUpdate:!0})],pe.prototype,"handleDisabledChange",1);m([ie("href")],pe.prototype,"handleHrefChange",1);m([ie("loading",{waitUntilFirstUpdate:!0})],pe.prototype,"handleLoadingChange",1);pe=m([xe("wa-button")],pe);pe.disableWarning?.("change-in-update");/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ml=re`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ps=class extends Ee{constructor(){super(...arguments),this.localize=new je(this)}render(){return Q`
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
    `}};ps.css=ml;ps=m([xe("wa-spinner")],ps);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var fl=class extends Event{constructor(){super("wa-error",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var gl=class extends Event{constructor(){super("wa-load",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var bl=re`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var us="",hs="";function xo(){return us||(us=document.querySelector("[data-fa-family]")?.getAttribute("data-fa-family")||"classic"),us}function Jn(){return hs||(hs=document.querySelector("[data-fa-variant]")?.getAttribute("data-fa-variant")||"solid"),hs}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var bh="",ms="";function wl(){return bh.replace(/\/$/,"")}function wh(e){ms=e}function vl(){if(!ms){let e=document.querySelector("[data-fa-kit-code]");e&&wh(e.getAttribute("data-fa-kit-code")||"")}return ms}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var yl="7.3.0";function fs(e,t,o){let n="solid";return t==="chisel"&&(n="chisel-regular"),t==="etch"&&(n="etch-solid"),t==="graphite"&&(n="graphite-thin"),t==="jelly"&&(n="jelly-regular",o==="duo-regular"&&(n="jelly-duo-regular"),o==="fill-regular"&&(n="jelly-fill-regular")),t==="jelly-duo"&&(n="jelly-duo-regular"),t==="jelly-fill"&&(n="jelly-fill-regular"),t==="notdog"&&(o==="solid"&&(n="notdog-solid"),o==="duo-solid"&&(n="notdog-duo-solid")),t==="notdog-duo"&&(n="notdog-duo-solid"),t==="slab"&&((o==="solid"||o==="regular")&&(n="slab-regular"),o==="press-regular"&&(n="slab-press-regular")),t==="slab-press"&&(n="slab-press-regular"),t==="slab-duo"&&(n="slab-duo-regular"),t==="slab-press-duo"&&(n="slab-press-duo-regular"),t==="thumbprint"&&(n="thumbprint-light"),t==="utility"&&(n="utility-semibold"),t==="utility-duo"&&(n="utility-duo-semibold"),t==="utility-fill"&&(n="utility-fill-semibold"),t==="whiteboard"&&(n="whiteboard-semibold"),t==="mosaic"&&(n="mosaic-solid"),t==="pixel"&&(n="pixel-regular"),t==="vellum"&&(n="vellum-solid"),t==="classic"&&(o==="thin"&&(n="thin"),o==="light"&&(n="light"),o==="regular"&&(n="regular"),o==="solid"&&(n="solid")),t==="duotone"&&(o==="thin"&&(n="duotone-thin"),o==="light"&&(n="duotone-light"),o==="regular"&&(n="duotone-regular"),o==="solid"&&(n="duotone")),t==="sharp"&&(o==="thin"&&(n="sharp-thin"),o==="light"&&(n="sharp-light"),o==="regular"&&(n="sharp-regular"),o==="solid"&&(n="sharp-solid")),t==="sharp-duotone"&&(o==="thin"&&(n="sharp-duotone-thin"),o==="light"&&(n="sharp-duotone-light"),o==="regular"&&(n="sharp-duotone-regular"),o==="solid"&&(n="sharp-duotone-solid")),t==="brands"&&(n="brands"),n}function vh(e,t,o){let n=fs(e,t,o),r=wl();if(r)return`${r}/${n}/${e}.svg`;let i=vl();return i.length>0?`https://ka-p.fontawesome.com/releases/v${yl}/svgs/${n}/${e}.svg?token=${encodeURIComponent(i)}`:`https://ka-f.fontawesome.com/releases/v${yl}/svgs/${n}/${e}.svg`}var yh={name:"default",resolver:(e,t,o)=>vh(e,t||xo(),o||Jn()),mutator:(e,t)=>{if(e.hasAttribute("fill")||e.setAttribute("fill","currentColor"),t&&!e.hasAttribute("data-duotone-initialized")){let o=t.family||xo(),{variant:n}=t;if(o==="duotone"||o==="sharp-duotone"||o==="notdog-duo"||o==="notdog"&&n==="duo-solid"||o==="jelly-duo"||o==="jelly"&&n==="duo-regular"||o==="utility-duo"||o==="slab-duo"||o==="slab-press-duo"||o==="thumbprint"){let r=[...e.querySelectorAll("path")],i=r.find(a=>!a.hasAttribute("opacity")),s=r.find(a=>a.hasAttribute("opacity"));if(!i||!s)return;if(i.setAttribute("data-duotone-primary",""),s.setAttribute("data-duotone-secondary",""),t.swapOpacity&&i&&s){let a=s.getAttribute("opacity")||"0.4";i.style.setProperty("--path-opacity",a),s.style.setProperty("--path-opacity","1")}e.setAttribute("data-duotone-initialized","")}}}},xl=yh;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var kl={};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function xh(e){return`data:image/svg+xml,${encodeURIComponent(e)}`}var Qn={solid:{"align-center":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M352 64c0-17.7-14.3-32-32-32L128 32c-17.7 0-32 14.3-32 32s14.3 32 32 32l192 0c17.7 0 32-14.3 32-32zm96 128c0-17.7-14.3-32-32-32L32 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32zM0 448c0 17.7 14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 416c-17.7 0-32 14.3-32 32zM352 320c0-17.7-14.3-32-32-32l-192 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l192 0c17.7 0 32-14.3 32-32z"/></svg>',"align-justify":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M448 64c0-17.7-14.3-32-32-32L32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l384 0c17.7 0 32-14.3 32-32zm0 256c0-17.7-14.3-32-32-32L32 288c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32zM0 192c0 17.7 14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 160c-17.7 0-32 14.3-32 32zM448 448c0-17.7-14.3-32-32-32L32 416c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32z"/></svg>',"align-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M288 64c0 17.7-14.3 32-32 32L32 96C14.3 96 0 81.7 0 64S14.3 32 32 32l224 0c17.7 0 32 14.3 32 32zm0 256c0 17.7-14.3 32-32 32L32 352c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32zM0 192c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 224c-17.7 0-32-14.3-32-32zM448 448c0 17.7-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"/></svg>',"align-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M448 64c0 17.7-14.3 32-32 32L192 96c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32zm0 256c0 17.7-14.3 32-32 32l-224 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32zM0 192c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 224c-17.7 0-32-14.3-32-32zM448 448c0 17.7-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"/></svg>',"arrow-down":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M169.4 502.6c12.5 12.5 32.8 12.5 45.3 0l160-160c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L224 402.7 224 32c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 370.7-105.4-105.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l160 160z"/></svg>',"arrow-up":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M214.6 9.4c-12.5-12.5-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L160 109.3 160 480c0 17.7 14.3 32 32 32s32-14.3 32-32l0-370.7 105.4 105.4c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-160-160z"/></svg>',"arrow-up-right-from-square":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M320 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l82.7 0-201.4 201.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L448 109.3 448 192c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160c0-17.7-14.3-32-32-32L320 0zM80 96C35.8 96 0 131.8 0 176L0 432c0 44.2 35.8 80 80 80l256 0c44.2 0 80-35.8 80-80l0-80c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 80c0 8.8-7.2 16-16 16L80 448c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l80 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L80 96z"/></svg>',backward:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M236.3 107.1C247.9 96 265 92.9 279.7 99.2C294.4 105.5 304 120 304 136L304 272.3L476.3 107.2C487.9 96 505 92.9 519.7 99.2C534.4 105.5 544 120 544 136L544 504C544 520 534.4 534.5 519.7 540.8C505 547.1 487.9 544 476.3 532.9L304 367.7L304 504C304 520 294.4 534.5 279.7 540.8C265 547.1 247.9 544 236.3 532.9L44.3 348.9C36.5 341.3 32 330.9 32 320C32 309.1 36.5 298.7 44.3 291.1L236.3 107.1z"/></svg>',"backward-step":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M491 100.8C478.1 93.8 462.3 94.5 450 102.6L192 272.1L192 128C192 110.3 177.7 96 160 96C142.3 96 128 110.3 128 128L128 512C128 529.7 142.3 544 160 544C177.7 544 192 529.7 192 512L192 367.9L450 537.5C462.3 545.6 478 546.3 491 539.3C504 532.3 512 518.8 512 504.1L512 136.1C512 121.4 503.9 107.9 491 100.9z"/></svg>',bars:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2026 Fonticons, Inc. --><path d="M0 96C0 78.3 14.3 64 32 64l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 128C14.3 128 0 113.7 0 96zM0 256c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32zM448 416c0 17.7-14.3 32-32 32L32 448c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"/></svg>',"angles-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M77.3 256 214.7 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256zm192 0L406.7 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L269.3 256z"/></svg>',"angles-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M434.7 256 297.3 118.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l160 160c12.5 12.5 12.5 32.8 0 45.3l-160 160c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L434.7 256zm-192 0L105.3 118.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l160 160c12.5 12.5 12.5 32.8 0 45.3l-160 160c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L242.7 256z"/></svg>',bold:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l32 0 0 320-32 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l224 0c70.7 0 128-57.3 128-128 0-46.5-24.8-87.3-62-109.7 18.7-22.3 30-51 30-82.3 0-70.7-57.3-128-128-128L32 32zM288 160c0 35.3-28.7 64-64 64l-96 0 0-128 96 0c35.3 0 64 28.7 64 64zM128 416l0-128 128 0c35.3 0 64 28.7 64 64s-28.7 64-64 64l-128 0z"/></svg>',check:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M434.8 70.1c14.3 10.4 17.5 30.4 7.1 44.7l-256 352c-5.5 7.6-14 12.3-23.4 13.1s-18.5-2.7-25.1-9.3l-128-128c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l101.5 101.5 234-321.7c10.4-14.3 30.4-17.5 44.7-7.1z"/></svg>',"chevron-down":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M201.4 406.6c12.5 12.5 32.8 12.5 45.3 0l192-192c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L224 338.7 54.6 169.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l192 192z"/></svg>',"chevron-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M9.4 233.4c-12.5 12.5-12.5 32.8 0 45.3l192 192c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256 246.6 86.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-192 192z"/></svg>',"chevron-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M311.1 233.4c12.5 12.5 12.5 32.8 0 45.3l-192 192c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L243.2 256 73.9 86.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l192 192z"/></svg>',circle:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z"/></svg>',"closed-captioning":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M64 192C64 156.7 92.7 128 128 128L512 128C547.3 128 576 156.7 576 192L576 448C576 483.3 547.3 512 512 512L128 512C92.7 512 64 483.3 64 448L64 192zM216 272L248 272C252.4 272 256 275.6 256 280C256 293.3 266.7 304 280 304C293.3 304 304 293.3 304 280C304 249.1 278.9 224 248 224L216 224C185.1 224 160 249.1 160 280L160 360C160 390.9 185.1 416 216 416L248 416C278.9 416 304 390.9 304 360C304 346.7 293.3 336 280 336C266.7 336 256 346.7 256 360C256 364.4 252.4 368 248 368L216 368C211.6 368 208 364.4 208 360L208 280C208 275.6 211.6 272 216 272zM384 280C384 275.6 387.6 272 392 272L424 272C428.4 272 432 275.6 432 280C432 293.3 442.7 304 456 304C469.3 304 480 293.3 480 280C480 249.1 454.9 224 424 224L392 224C361.1 224 336 249.1 336 280L336 360C336 390.9 361.1 416 392 416L424 416C454.9 416 480 390.9 480 360C480 346.7 469.3 336 456 336C442.7 336 432 346.7 432 360C432 364.4 428.4 368 424 368L392 368C387.6 368 384 364.4 384 360L384 280z"/></svg>',"closed-captioning-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M39 39.1C48.4 29.7 63.6 29.7 72.9 39.1L161.8 128L512 128C547.3 128 576 156.7 576 192L576 448C576 473.5 561.1 495.4 539.6 505.8L601 567.1C610.4 576.5 610.4 591.7 601 601C591.6 610.3 576.4 610.4 567.1 601L39 73.1C29.7 63.7 29.7 48.5 39 39.1zM384 350.1L384 279.9C384 275.5 387.6 271.9 392 271.9L424 271.9C428.4 271.9 432 275.5 432 279.9C432 293.2 442.7 303.9 456 303.9C469.3 303.9 480 293.2 480 279.9C480 249 454.9 223.9 424 223.9L392 223.9C361.1 223.9 336 249 336 279.9L336 302.1L384 350.1zM445.5 411.6C465.7 403.2 480 383.2 480 359.9C480 346.6 469.3 335.9 456 335.9C442.7 335.9 432 346.6 432 359.9C432 364.3 428.4 367.9 424 367.9L401.8 367.9L445.5 411.6zM162.3 264.1C160.8 269.1 160 274.5 160 280L160 360C160 390.9 185.1 416 216 416L248 416C266.1 416 282.1 407.5 292.4 394.2L410.2 512L128 512C92.7 512 64 483.3 64 448L64 192C64 184.2 65.4 176.7 68 169.8L162.3 264.1zM256.1 357.9C256 358.6 256 359.3 256 360C256 364.4 252.4 368 248 368L216 368C211.6 368 208 364.4 208 360L208 309.8L256.1 357.9z"/></svg>',code:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M360.8 1.2c-17-4.9-34.7 5-39.6 22l-128 448c-4.9 17 5 34.7 22 39.6s34.7-5 39.6-22l128-448c4.9-17-5-34.7-22-39.6zm64.6 136.1c-12.5 12.5-12.5 32.8 0 45.3l73.4 73.4-73.4 73.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l96-96c12.5-12.5 12.5-32.8 0-45.3l-96-96c-12.5-12.5-32.8-12.5-45.3 0zm-274.7 0c-12.5-12.5-32.8-12.5-45.3 0l-96 96c-12.5 12.5-12.5 32.8 0 45.3l96 96c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256 150.6 182.6c12.5-12.5 12.5-32.8 0-45.3z"/></svg>',compress:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M160 64c0-17.7-14.3-32-32-32S96 46.3 96 64l0 64-64 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l96 0c17.7 0 32-14.3 32-32l0-96zM32 320c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0 0 64c0 17.7 14.3 32 32 32s32-14.3 32-32l0-96c0-17.7-14.3-32-32-32l-96 0zM352 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 96c0 17.7 14.3 32 32 32l96 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-64 0 0-64zM320 320c-17.7 0-32 14.3-32 32l0 96c0 17.7 14.3 32 32 32s32-14.3 32-32l0-64 64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-96 0z"/></svg>',ellipsis:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.3.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M96 320C96 289.1 121.1 264 152 264C182.9 264 208 289.1 208 320C208 350.9 182.9 376 152 376C121.1 376 96 350.9 96 320zM264 320C264 289.1 289.1 264 320 264C350.9 264 376 289.1 376 320C376 350.9 350.9 376 320 376C289.1 376 264 350.9 264 320zM488 264C518.9 264 544 289.1 544 320C544 350.9 518.9 376 488 376C457.1 376 432 350.9 432 320C432 289.1 457.1 264 488 264z"/></svg>',"ellipsis-vertical":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M320 208C289.1 208 264 182.9 264 152C264 121.1 289.1 96 320 96C350.9 96 376 121.1 376 152C376 182.9 350.9 208 320 208zM320 432C350.9 432 376 457.1 376 488C376 518.9 350.9 544 320 544C289.1 544 264 518.9 264 488C264 457.1 289.1 432 320 432zM376 320C376 350.9 350.9 376 320 376C289.1 376 264 350.9 264 320C264 289.1 289.1 264 320 264C350.9 264 376 289.1 376 320z"/></svg>',eraser:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M178.5 416l123 0 65.3-65.3-173.5-173.5-126.7 126.7 112 112zM224 480l-45.5 0c-17 0-33.3-6.7-45.3-18.7L17 345C6.1 334.1 0 319.4 0 304s6.1-30.1 17-41L263 17C273.9 6.1 288.6 0 304 0s30.1 6.1 41 17L527 199c10.9 10.9 17 25.6 17 41s-6.1 30.1-17 41l-135 135 120 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-288 0z"/></svg>',expand:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 96C110.3 96 96 110.3 96 128L96 224C96 241.7 110.3 256 128 256C145.7 256 160 241.7 160 224L160 160L224 160C241.7 160 256 145.7 256 128C256 110.3 241.7 96 224 96L128 96zM160 416C160 398.3 145.7 384 128 384C110.3 384 96 398.3 96 416L96 512C96 529.7 110.3 544 128 544L224 544C241.7 544 256 529.7 256 512C256 494.3 241.7 480 224 480L160 480L160 416zM416 96C398.3 96 384 110.3 384 128C384 145.7 398.3 160 416 160L480 160L480 224C480 241.7 494.3 256 512 256C529.7 256 544 241.7 544 224L544 128C544 110.3 529.7 96 512 96L416 96zM544 416C544 398.3 529.7 384 512 384C494.3 384 480 398.3 480 416L480 480L416 480C398.3 480 384 494.3 384 512C384 529.7 398.3 544 416 544L512 544C529.7 544 544 529.7 544 512L544 416z"/></svg>',eyedropper:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M341.6 29.2l-101.6 101.6-9.4-9.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-9.4-9.4 101.6-101.6c39-39 39-102.2 0-141.1s-102.2-39-141.1 0zM55.4 323.3c-15 15-23.4 35.4-23.4 56.6l0 42.4-26.6 39.9c-8.5 12.7-6.8 29.6 4 40.4s27.7 12.5 40.4 4l39.9-26.6 42.4 0c21.2 0 41.6-8.4 56.6-23.4l109.4-109.4-45.3-45.3-109.4 109.4c-3 3-7.1 4.7-11.3 4.7l-36.1 0 0-36.1c0-4.2 1.7-8.3 4.7-11.3l109.4-109.4-45.3-45.3-109.4 109.4z"/></svg>',"fill-drip":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M309.7 71.6l-64.4 64.4 33.4 33.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0l-33.4-33.4-96.4 96.4c-2.9 2.9-5.1 6.5-6.3 10.3l321.5 0 53.7-53.7c4.9-4.9 7.6-11.5 7.6-18.3s-2.7-13.5-7.6-18.3L346.3 71.6C341.5 66.7 334.9 64 328 64s-13.5 2.7-18.3 7.6zM58.3 232.4l96.4-96.4-49.4-49.4c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0L200 90.7 264.4 26.3C281.3 9.5 304.1 0 328 0s46.7 9.5 63.6 26.3L517.7 152.4C534.5 169.3 544 192.1 544 216s-9.5 46.7-26.3 63.6L311.6 485.7C294.7 502.5 271.9 512 248 512s-46.7-9.5-63.6-26.3L58.3 359.6C41.5 342.7 32 319.9 32 296s9.5-46.7 26.3-63.6zM512 544c-35.3 0-64-28.7-64-64 0-25.2 32.6-79.6 51.2-108.7 6-9.4 19.5-9.4 25.5 0 18.7 29.1 51.2 83.5 51.2 108.7 0 35.3-28.7 64-64 64z"/></svg>',film:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 96C0 60.7 28.7 32 64 32l320 0c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96zM48 368l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0c-8.8 0-16 7.2-16 16zm304-16c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0zM48 240l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0c-8.8 0-16 7.2-16 16zm304-16c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0zM48 112l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16L64 96c-8.8 0-16 7.2-16 16zM352 96c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0z"/></svg>',filter:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 64C19.1 64 7.4 71.8 2.4 83.8S.2 109.5 9.4 118.6L192 301.3 192 416c0 8.5 3.4 16.6 9.4 22.6l64 64c9.2 9.2 22.9 11.9 34.9 6.9S320 492.9 320 480l0-178.7 182.6-182.6c9.2-9.2 11.9-22.9 6.9-34.9S492.9 64 480 64L32 64z"/></svg>',font:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M285.1 50.7C279.9 39.3 268.5 32 256 32s-23.9 7.3-29.1 18.7L59.5 416 48 416c-17.7 0-32 14.3-32 32s14.3 32 32 32l88 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-6.1 0 22-48 208.3 0 22 48-6.1 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l88 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-11.5 0-167.4-365.3zM330.8 304L181.2 304 256 140.8 330.8 304z"/></svg>',forward:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M403.7 107.1C392.1 96 375 92.9 360.3 99.2C345.6 105.5 336 120 336 136L336 272.3L163.7 107.2C152.1 96 135 92.9 120.3 99.2C105.6 105.5 96 120 96 136L96 504C96 520 105.6 534.5 120.3 540.8C135 547.1 152.1 544 163.7 532.9L336 367.7L336 504C336 520 345.6 534.5 360.3 540.8C375 547.1 392.1 544 403.7 532.9L595.7 348.9C603.6 341.4 608 330.9 608 320C608 309.1 603.5 298.7 595.7 291.1L403.7 107.1z"/></svg>',file:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M192 64C156.7 64 128 92.7 128 128L128 512C128 547.3 156.7 576 192 576L448 576C483.3 576 512 547.3 512 512L512 234.5C512 217.5 505.3 201.2 493.3 189.2L386.7 82.7C374.7 70.7 358.5 64 341.5 64L192 64zM453.5 240L360 240C346.7 240 336 229.3 336 216L336 122.5L453.5 240z"/></svg>',"file-audio":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM389.8 307.7C380.7 301.4 368.3 303.6 362 312.7C355.7 321.8 357.9 334.2 367 340.5C390.9 357.2 406.4 384.8 406.4 416C406.4 447.2 390.8 474.9 367 491.5C357.9 497.8 355.7 510.3 362 519.3C368.3 528.3 380.8 530.6 389.8 524.3C423.9 500.5 446.4 460.8 446.4 416C446.4 371.2 424 331.5 389.8 307.7zM208 376C199.2 376 192 383.2 192 392L192 440C192 448.8 199.2 456 208 456L232 456L259.2 490C262.2 493.8 266.8 496 271.7 496L272 496C280.8 496 288 488.8 288 480L288 352C288 343.2 280.8 336 272 336L271.7 336C266.8 336 262.2 338.2 259.2 342L232 376L208 376zM336 448.2C336 458.9 346.5 466.4 354.9 459.8C367.8 449.5 376 433.7 376 416C376 398.3 367.8 382.5 354.9 372.2C346.5 365.5 336 373.1 336 383.8L336 448.3z"/></svg>',"file-code":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM282.2 359.6C290.8 349.5 289.7 334.4 279.6 325.8C269.5 317.2 254.4 318.3 245.8 328.4L197.8 384.4C190.1 393.4 190.1 406.6 197.8 415.6L245.8 471.6C254.4 481.7 269.6 482.8 279.6 474.2C289.6 465.6 290.8 450.4 282.2 440.4L247.6 400L282.2 359.6zM394.2 328.4C385.6 318.3 370.4 317.2 360.4 325.8C350.4 334.4 349.2 349.6 357.8 359.6L392.4 400L357.8 440.4C349.2 450.5 350.3 465.6 360.4 474.2C370.5 482.8 385.6 481.7 394.2 471.6L442.2 415.6C449.9 406.6 449.9 393.4 442.2 384.4L394.2 328.4z"/></svg>',"file-excel":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM292 330.7C284.6 319.7 269.7 316.7 258.7 324C247.7 331.3 244.7 346.3 252 357.3L291.2 416L252 474.7C244.6 485.7 247.6 500.6 258.7 508C269.8 515.4 284.6 512.4 292 501.3L320 459.3L348 501.3C355.4 512.3 370.3 515.3 381.3 508C392.3 500.7 395.3 485.7 388 474.7L348.8 416L388 357.3C395.4 346.3 392.4 331.4 381.3 324C370.2 316.6 355.4 319.6 348 330.7L320 372.7L292 330.7z"/></svg>',"file-image":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM256 320C256 302.3 241.7 288 224 288C206.3 288 192 302.3 192 320C192 337.7 206.3 352 224 352C241.7 352 256 337.7 256 320zM220.6 512L419.4 512C435.2 512 448 499.2 448 483.4C448 476.1 445.2 469 440.1 463.7L343.3 361.9C337.3 355.6 328.9 352 320.1 352L319.8 352C311 352 302.7 355.6 296.6 361.9L199.9 463.7C194.8 469 192 476.1 192 483.4C192 499.2 204.8 512 220.6 512z"/></svg>',"file-pdf":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 64C92.7 64 64 92.7 64 128L64 512C64 547.3 92.7 576 128 576L208 576L208 464C208 428.7 236.7 400 272 400L448 400L448 234.5C448 217.5 441.3 201.2 429.3 189.2L322.7 82.7C310.7 70.7 294.5 64 277.5 64L128 64zM389.5 240L296 240C282.7 240 272 229.3 272 216L272 122.5L389.5 240zM272 444C261 444 252 453 252 464L252 592C252 603 261 612 272 612C283 612 292 603 292 592L292 564L304 564C337.1 564 364 537.1 364 504C364 470.9 337.1 444 304 444L272 444zM304 524L292 524L292 484L304 484C315 484 324 493 324 504C324 515 315 524 304 524zM400 444C389 444 380 453 380 464L380 592C380 603 389 612 400 612L432 612C460.7 612 484 588.7 484 560L484 496C484 467.3 460.7 444 432 444L400 444zM420 572L420 484L432 484C438.6 484 444 489.4 444 496L444 560C444 566.6 438.6 572 432 572L420 572zM508 464L508 592C508 603 517 612 528 612C539 612 548 603 548 592L548 548L576 548C587 548 596 539 596 528C596 517 587 508 576 508L548 508L548 484L576 484C587 484 596 475 596 464C596 453 587 444 576 444L528 444C517 444 508 453 508 464z"/></svg>',"file-powerpoint":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM280 320C266.7 320 256 330.7 256 344L256 488C256 501.3 266.7 512 280 512C293.3 512 304 501.3 304 488L304 464L328 464C367.8 464 400 431.8 400 392C400 352.2 367.8 320 328 320L280 320zM328 416L304 416L304 368L328 368C341.3 368 352 378.7 352 392C352 405.3 341.3 416 328 416z"/></svg>',"file-video":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM208 368L208 464C208 481.7 222.3 496 240 496L336 496C353.7 496 368 481.7 368 464L368 440L403 475C406.2 478.2 410.5 480 415 480C424.4 480 432 472.4 432 463L432 368.9C432 359.5 424.4 351.9 415 351.9C410.5 351.9 406.2 353.7 403 356.9L368 391.9L368 367.9C368 350.2 353.7 335.9 336 335.9L240 335.9C222.3 335.9 208 350.2 208 367.9z"/></svg>',"file-word":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM263.4 338.8C260.5 325.9 247.7 317.7 234.8 320.6C221.9 323.5 213.7 336.3 216.6 349.2L248.6 493.2C250.9 503.7 260 511.4 270.8 512C281.6 512.6 291.4 505.9 294.8 495.6L320 419.9L345.2 495.6C348.6 505.8 358.4 512.5 369.2 512C380 511.5 389.1 503.8 391.4 493.2L423.4 349.2C426.3 336.3 418.1 323.4 405.2 320.6C392.3 317.8 379.4 325.9 376.6 338.8L363.4 398.2L342.8 336.4C339.5 326.6 330.4 320 320 320C309.6 320 300.5 326.6 297.2 336.4L276.6 398.2L263.4 338.8z"/></svg>',"file-zipper":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM192 136C192 149.3 202.7 160 216 160L264 160C277.3 160 288 149.3 288 136C288 122.7 277.3 112 264 112L216 112C202.7 112 192 122.7 192 136zM192 232C192 245.3 202.7 256 216 256L264 256C277.3 256 288 245.3 288 232C288 218.7 277.3 208 264 208L216 208C202.7 208 192 218.7 192 232zM256 304L224 304C206.3 304 192 318.3 192 336L192 384C192 410.5 213.5 432 240 432C266.5 432 288 410.5 288 384L288 336C288 318.3 273.7 304 256 304zM240 368C248.8 368 256 375.2 256 384C256 392.8 248.8 400 240 400C231.2 400 224 392.8 224 384C224 375.2 231.2 368 240 368z"/></svg>',"forward-step":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M21 36.8c12.9-7 28.7-6.3 41 1.8L320 208.1 320 64c0-17.7 14.3-32 32-32s32 14.3 32 32l0 384c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-144.1-258 169.6c-12.3 8.1-28 8.8-41 1.8S0 454.7 0 440L0 72C0 57.3 8.1 43.8 21 36.8z"/></svg>',gauge:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zm320 96c0-26.9-16.5-49.9-40-59.3L280 120c0-13.3-10.7-24-24-24s-24 10.7-24 24l0 172.7c-23.5 9.5-40 32.5-40 59.3 0 35.3 28.7 64 64 64s64-28.7 64-64zM144 176a32 32 0 1 0 0-64 32 32 0 1 0 0 64zm-16 80a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm288 32a32 32 0 1 0 0-64 32 32 0 1 0 0 64zM400 144a32 32 0 1 0 -64 0 32 32 0 1 0 64 0z"/></svg>',gear:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M259.1 73.5C262.1 58.7 275.2 48 290.4 48L350.2 48C365.4 48 378.5 58.7 381.5 73.5L396 143.5C410.1 149.5 423.3 157.2 435.3 166.3L503.1 143.8C517.5 139 533.3 145 540.9 158.2L570.8 210C578.4 223.2 575.7 239.8 564.3 249.9L511 297.3C511.9 304.7 512.3 312.3 512.3 320C512.3 327.7 511.8 335.3 511 342.7L564.4 390.2C575.8 400.3 578.4 417 570.9 430.1L541 481.9C533.4 495 517.6 501.1 503.2 496.3L435.4 473.8C423.3 482.9 410.1 490.5 396.1 496.6L381.7 566.5C378.6 581.4 365.5 592 350.4 592L290.6 592C275.4 592 262.3 581.3 259.3 566.5L244.9 496.6C230.8 490.6 217.7 482.9 205.6 473.8L137.5 496.3C123.1 501.1 107.3 495.1 99.7 481.9L69.8 430.1C62.2 416.9 64.9 400.3 76.3 390.2L129.7 342.7C128.8 335.3 128.4 327.7 128.4 320C128.4 312.3 128.9 304.7 129.7 297.3L76.3 249.8C64.9 239.7 62.3 223 69.8 209.9L99.7 158.1C107.3 144.9 123.1 138.9 137.5 143.7L205.3 166.2C217.4 157.1 230.6 149.5 244.6 143.4L259.1 73.5zM320.3 400C364.5 399.8 400.2 363.9 400 319.7C399.8 275.5 363.9 239.8 319.7 240C275.5 240.2 239.8 276.1 240 320.3C240.2 364.5 276.1 400.2 320.3 400z"/></svg>',"grip-lines":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 288c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 288zm0-128c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 160z"/></svg>',"grip-vertical":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M128 40c0-22.1-17.9-40-40-40L40 0C17.9 0 0 17.9 0 40L0 88c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48zm0 192c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48zM0 424l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40zM320 40c0-22.1-17.9-40-40-40L232 0c-22.1 0-40 17.9-40 40l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48zM192 232l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40zM320 424c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48z"/></svg>',heading:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 64C0 46.3 14.3 32 32 32l96 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-16 0 0 112 224 0 0-112-16 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l96 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-16 0 0 320 16 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-96 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l16 0 0-144-224 0 0 144 16 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-96 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l16 0 0-320-16 0C14.3 96 0 81.7 0 64z"/></svg>',highlighter:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M315 315L473.4 99.9 444.1 70.6 229 229 315 315zm-187 5l0 0 0-71.7c0-15.3 7.2-29.6 19.5-38.6L420.6 8.4C428 2.9 437 0 446.2 0 457.6 0 468.5 4.5 476.6 12.6l54.8 54.8c8.1 8.1 12.6 19 12.6 30.5 0 9.2-2.9 18.2-8.4 25.6L334.4 396.5c-9 12.3-23.4 19.5-38.6 19.5l-71.7 0-25.4 25.4c-12.5 12.5-32.8 12.5-45.3 0l-50.7-50.7c-12.5-12.5-12.5-32.8 0-45.3L128 320zM7 466.3l51.7-51.7 70.6 70.6-19.7 19.7c-4.5 4.5-10.6 7-17 7L24 512c-13.3 0-24-10.7-24-24l0-4.7c0-6.4 2.5-12.5 7-17z"/></svg>',image:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M64 32C28.7 32 0 60.7 0 96L0 416c0 35.3 28.7 64 64 64l320 0c35.3 0 64-28.7 64-64l0-320c0-35.3-28.7-64-64-64L64 32zm64 80a48 48 0 1 1 0 96 48 48 0 1 1 0-96zM272 224c8.4 0 16.1 4.4 20.5 11.5l88 144c4.5 7.4 4.7 16.7 .5 24.3S368.7 416 360 416L88 416c-8.9 0-17.2-5-21.3-12.9s-3.5-17.5 1.6-24.8l56-80c4.5-6.4 11.8-10.2 19.7-10.2s15.2 3.8 19.7 10.2l26.4 37.8 61.4-100.5c4.4-7.1 12.1-11.5 20.5-11.5z"/></svg>',indent:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 64C0 46.3 14.3 32 32 32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 96C14.3 96 0 81.7 0 64zM192 192c0-17.7 14.3-32 32-32l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32zm32 96l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zM0 448c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32zM127.8 268.6L25.8 347.9C15.3 356.1 0 348.6 0 335.3L0 176.7c0-13.3 15.3-20.8 25.8-12.6l101.9 79.3c8.2 6.4 8.2 18.9 0 25.3z"/></svg>',indeterminate:'<svg part="indeterminate-icon" class="icon" viewBox="0 0 16 16"><g stroke="none" stroke-width="1" fill="none" fill-rule="evenodd" stroke-linecap="round"><g stroke="currentColor" stroke-width="2"><g transform="translate(2.285714 6.857143)"><path d="M10.2857143,1.14285714 L1.14285714,1.14285714"/></g></g></g></svg>',italic:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 64c0-17.7 14.3-32 32-32l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-58.7 0-133.3 320 64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l58.7 0 133.3-320-64 0c-17.7 0-32-14.3-32-32z"/></svg>',link:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M419.5 96c-16.6 0-32.7 4.5-46.8 12.7-15.8-16-34.2-29.4-54.5-39.5 28.2-24 64.1-37.2 101.3-37.2 86.4 0 156.5 70 156.5 156.5 0 41.5-16.5 81.3-45.8 110.6l-71.1 71.1c-29.3 29.3-69.1 45.8-110.6 45.8-86.4 0-156.5-70-156.5-156.5 0-1.5 0-3 .1-4.5 .5-17.7 15.2-31.6 32.9-31.1s31.6 15.2 31.1 32.9c0 .9 0 1.8 0 2.6 0 51.1 41.4 92.5 92.5 92.5 24.5 0 48-9.7 65.4-27.1l71.1-71.1c17.3-17.3 27.1-40.9 27.1-65.4 0-51.1-41.4-92.5-92.5-92.5zM275.2 173.3c-1.9-.8-3.8-1.9-5.5-3.1-12.6-6.5-27-10.2-42.1-10.2-24.5 0-48 9.7-65.4 27.1L91.1 258.2c-17.3 17.3-27.1 40.9-27.1 65.4 0 51.1 41.4 92.5 92.5 92.5 16.5 0 32.6-4.4 46.7-12.6 15.8 16 34.2 29.4 54.6 39.5-28.2 23.9-64 37.2-101.3 37.2-86.4 0-156.5-70-156.5-156.5 0-41.5 16.5-81.3 45.8-110.6l71.1-71.1c29.3-29.3 69.1-45.8 110.6-45.8 86.6 0 156.5 70.6 156.5 156.9 0 1.3 0 2.6 0 3.9-.4 17.7-15.1 31.6-32.8 31.2s-31.6-15.1-31.2-32.8c0-.8 0-1.5 0-2.3 0-33.7-18-63.3-44.8-79.6z"/></svg>',"link-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-122-122c4.2-3.4 8.3-7.1 12.1-10.9l71.1-71.1c29.3-29.3 45.8-69.1 45.8-110.6 0-86.4-70-156.5-156.5-156.5-37.3 0-73.1 13.3-101.3 37.2 20.3 10.1 38.7 23.5 54.5 39.5 14.1-8.3 30.2-12.7 46.8-12.7 51.1 0 92.5 41.4 92.5 92.5 0 24.5-9.7 48-27.1 65.4l-71.1 71.1c-3.9 3.9-8.1 7.4-12.6 10.5l-47.5-47.5c16.5-.9 29.7-14.4 30.2-31.1 0-1.3 0-2.6 0-3.9 0-86.3-69.9-156.9-156.5-156.9-19.2 0-37.9 3.5-55.5 10.2L41-24.9zM225.9 160c.6 0 1.1 0 1.7 0 15.1 0 29.5 3.7 42.1 10.2 1.8 1.2 3.6 2.3 5.5 3.1 26.8 16.3 44.8 45.9 44.8 79.6 0 .4 0 .8 0 1.2L225.9 160zM346.2 416L192 261.8c1.2 84.6 69.6 152.9 154.1 154.1zM139.7 209.5l-45.3-45.3-48.6 48.6c-29.3 29.3-45.8 69.1-45.8 110.6 0 86.4 70 156.5 156.5 156.5 37.2 0 73.1-13.3 101.3-37.2-20.3-10.1-38.8-23.5-54.6-39.5-14 8.2-30.1 12.6-46.7 12.6-51.1 0-92.5-41.4-92.5-92.5 0-24.5 9.7-48 27.1-65.4l48.6-48.6z"/></svg>',"list-ol":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 72C0 58.8 10.7 48 24 48l48 0c13.3 0 24 10.7 24 24l0 104 24 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-96 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l24 0 0-80-24 0C10.7 96 0 85.3 0 72zM30.4 301.2C41.8 292.6 55.7 288 70 288l4.9 0c33.7 0 61.1 27.4 61.1 61.1 0 19.6-9.4 37.9-25.2 49.4l-24 17.5 33.2 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-90.7 0C13.1 464 0 450.9 0 434.7 0 425.3 4.5 416.5 12.1 411l70.5-51.3c3.4-2.5 5.4-6.4 5.4-10.6 0-7.2-5.9-13.1-13.1-13.1L70 336c-3.9 0-7.7 1.3-10.8 3.6L38.4 355.2c-10.6 8-25.6 5.8-33.6-4.8S-1 324.8 9.6 316.8l20.8-15.6zM224 64l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zm0 160l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zm0 160l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32z"/></svg>',"list-ul":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 144a48 48 0 1 0 0-96 48 48 0 1 0 0 96zM192 64c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L192 64zm0 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-288 0zm0 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-288 0zM48 464a48 48 0 1 0 0-96 48 48 0 1 0 0 96zM96 256a48 48 0 1 0 -96 0 48 48 0 1 0 96 0z"/></svg>',"magnifying-glass":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM208 352a144 144 0 1 0 0-288 144 144 0 1 0 0 288z"/></svg>',"magnifying-glass-minus":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2026 Fonticons, Inc. --><path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM136 184c-13.3 0-24 10.7-24 24s10.7 24 24 24l144 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-144 0z"/></svg>',"magnifying-glass-plus":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2026 Fonticons, Inc. --><path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM208 112c-13.3 0-24 10.7-24 24l0 48-48 0c-13.3 0-24 10.7-24 24s10.7 24 24 24l48 0 0 48c0 13.3 10.7 24 24 24s24-10.7 24-24l0-48 48 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-48 0 0-48c0-13.3-10.7-24-24-24z"/></svg>',minus:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M0 256c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32z"/></svg>',outdent:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M.4 64c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-384 0C14.8 96 .4 81.7 .4 64zm192 128c0-17.7 14.3-32 32-32l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32zm32 96l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zM.4 448c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-384 0c-17.7 0-32-14.3-32-32zM.7 268.6c-8.2-6.4-8.2-18.9 0-25.3l101.9-79.3c10.5-8.2 25.8-.7 25.8 12.6l0 158.6c0 13.3-15.3 20.8-25.8 12.6L.7 268.6z"/></svg>',palette:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M512 256c0 .9 0 1.8 0 2.7-.4 36.5-33.6 61.3-70.1 61.3L344 320c-26.5 0-48 21.5-48 48 0 3.4 .4 6.7 1 9.9 2.1 10.2 6.5 20 10.8 29.9 6.1 13.8 12.1 27.5 12.1 42 0 31.8-21.6 60.7-53.4 62-3.5 .1-7 .2-10.6 .2-141.4 0-256-114.6-256-256S114.6 0 256 0 512 114.6 512 256zM128 288a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm0-96a32 32 0 1 0 0-64 32 32 0 1 0 0 64zM288 96a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm96 96a32 32 0 1 0 0-64 32 32 0 1 0 0 64z"/></svg>',paragraph:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M160 0L416 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-32 0 0 416c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-416-48 0 0 416c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-160-48 0C71.6 320 0 248.4 0 160S71.6 0 160 0z"/></svg>',paste:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M64 0C28.7 0 0 28.7 0 64L0 384c0 35.3 28.7 64 64 64l112 0 0-224c0-61.9 50.1-112 112-112l64 0 0-48c0-35.3-28.7-64-64-64L64 0zM248 112l-144 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l144 0c13.3 0 24 10.7 24 24s-10.7 24-24 24zm40 48c-35.3 0-64 28.7-64 64l0 224c0 35.3 28.7 64 64 64l160 0c35.3 0 64-28.7 64-64l0-165.5c0-17-6.7-33.3-18.7-45.3l-58.5-58.5c-12-12-28.3-18.7-45.3-18.7L288 160z"/></svg>',pause:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M48 32C21.5 32 0 53.5 0 80L0 432c0 26.5 21.5 48 48 48l64 0c26.5 0 48-21.5 48-48l0-352c0-26.5-21.5-48-48-48L48 32zm224 0c-26.5 0-48 21.5-48 48l0 352c0 26.5 21.5 48 48 48l64 0c26.5 0 48-21.5 48-48l0-352c0-26.5-21.5-48-48-48l-64 0z"/></svg>',"picture-in-picture":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M448 32c35.3 0 64 28.7 64 64l0 112-64 0 0-112-384 0 0 320 144 0 0 64-144 0-6.5-.3c-30.1-3.1-54.1-27-57.1-57.1L0 416 0 96C0 62.9 25.2 35.6 57.5 32.3L64 32 448 32zm16 224c26.5 0 48 21.5 48 48l0 128c0 26.5-21.5 48-48 48l-160 0c-26.5 0-48-21.5-48-48l0-128c0-26.5 21.5-48 48-48l160 0z"/></svg>',play:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M91.2 36.9c-12.4-6.8-27.4-6.5-39.6 .7S32 57.9 32 72l0 368c0 14.1 7.5 27.2 19.6 34.4s27.2 7.5 39.6 .7l336-184c12.8-7 20.8-20.5 20.8-35.1s-8-28.1-20.8-35.1l-336-184z"/></svg>',"play-circle":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zM188.3 147.1c-7.6 4.2-12.3 12.3-12.3 20.9l0 176c0 8.7 4.7 16.7 12.3 20.9s16.8 4.1 24.3-.5l144-88c7.1-4.4 11.5-12.1 11.5-20.5s-4.4-16.1-11.5-20.5l-144-88c-7.4-4.5-16.7-4.7-24.3-.5z"/></svg>',plus:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M352 128C352 110.3 337.7 96 320 96C302.3 96 288 110.3 288 128L288 288L128 288C110.3 288 96 302.3 96 320C96 337.7 110.3 352 128 352L288 352L288 512C288 529.7 302.3 544 320 544C337.7 544 352 529.7 352 512L352 352L512 352C529.7 352 544 337.7 544 320C544 302.3 529.7 288 512 288L352 288L352 128z"/></svg>',"quote-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 216C0 149.7 53.7 96 120 96l8 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-8 0c-30.9 0-56 25.1-56 56l0 8 64 0c35.3 0 64 28.7 64 64l0 64c0 35.3-28.7 64-64 64l-64 0c-35.3 0-64-28.7-64-64L0 216zm256 0c0-66.3 53.7-120 120-120l8 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-8 0c-30.9 0-56 25.1-56 56l0 8 64 0c35.3 0 64 28.7 64 64l0 64c0 35.3-28.7 64-64 64l-64 0c-35.3 0-64-28.7-64-64l0-136z"/></svg>',"rotate-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M24 192l144 0c9.7 0 18.5-5.8 22.2-14.8s1.7-19.3-5.2-26.2l-46.7-46.7c75.3-58.6 184.3-53.3 253.5 15.9 75 75 75 196.5 0 271.5s-196.5 75-271.5 0c-10.2-10.2-19-21.3-26.4-33-9.5-14.9-29.3-19.3-44.2-9.8s-19.3 29.3-9.8 44.2C49.7 408.7 61.4 423.5 75 437 175 537 337 537 437 437S537 175 437 75C342.8-19.3 193.3-24.7 92.7 58.8L41 7C34.1 .2 23.8-1.9 14.8 1.8S0 14.3 0 24L0 168c0 13.3 10.7 24 24 24z"/></svg>',"rotate-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M488 192l-144 0c-9.7 0-18.5-5.8-22.2-14.8s-1.7-19.3 5.2-26.2l46.7-46.7c-75.3-58.6-184.3-53.3-253.5 15.9-75 75-75 196.5 0 271.5s196.5 75 271.5 0c8.2-8.2 15.5-16.9 21.9-26.1 10.1-14.5 30.1-18 44.6-7.9s18 30.1 7.9 44.6c-8.5 12.2-18.2 23.8-29.1 34.7-100 100-262.1 100-362 0S-25 175 75 75c94.3-94.3 243.7-99.6 344.3-16.2L471 7c6.9-6.9 17.2-8.9 26.2-5.2S512 14.3 512 24l0 144c0 13.3-10.7 24-24 24z"/></svg>',star:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M309.5-18.9c-4.1-8-12.4-13.1-21.4-13.1s-17.3 5.1-21.4 13.1L193.1 125.3 33.2 150.7c-8.9 1.4-16.3 7.7-19.1 16.3s-.5 18 5.8 24.4l114.4 114.5-25.2 159.9c-1.4 8.9 2.3 17.9 9.6 23.2s16.9 6.1 25 2L288.1 417.6 432.4 491c8 4.1 17.7 3.3 25-2s11-14.2 9.6-23.2L441.7 305.9 556.1 191.4c6.4-6.4 8.6-15.8 5.8-24.4s-10.1-14.9-19.1-16.3L383 125.3 309.5-18.9z"/></svg>',strikethrough:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M96 157.5C96 88.2 152.2 32 221.5 32L368 32c17.7 0 32 14.3 32 32s-14.3 32-32 32L221.5 96c-34 0-61.5 27.5-61.5 61.5 0 31 23.1 57.2 53.9 61l44.1 5.5 222 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32s14.3-32 32-32l83.1 0C103 204.6 96 181.8 96 157.5zM349.2 336l65.5 0c.9 6.1 1.4 12.2 1.4 18.5 0 69.3-56.2 125.5-125.5 125.5L144 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l146.5 0c34 0 61.5-27.5 61.5-61.5 0-6.4-1-12.7-2.8-18.5z"/></svg>',subscript:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M96 64C78.3 64 64 78.3 64 96s14.3 32 32 32l15.3 0 89.6 128-89.6 128-15.3 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l32 0c10.4 0 20.2-5.1 26.2-13.6L240 311.8 325.8 434.4c6 8.6 15.8 13.6 26.2 13.6l32 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-15.3 0-89.6-128 89.6-128 15.3 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-32 0c-10.4 0-20.2 5.1-26.2 13.6L240 200.2 154.2 77.6C148.2 69.1 138.4 64 128 64L96 64zM544 320c0-11.1-5.7-21.4-15.2-27.2s-21.2-6.4-31.1-1.4l-32 16c-15.8 7.9-22.2 27.1-14.3 42.9 5.6 11.2 16.9 17.7 28.6 17.7l0 80c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l0-128z"/></svg>',superscript:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M544 32c0-11.1-5.7-21.4-15.2-27.2s-21.2-6.4-31.1-1.4l-32 16C449.9 27.3 443.5 46.5 451.4 62.3 457 73.5 468.3 80 480 80l0 80c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l0-128zM96 64C78.3 64 64 78.3 64 96s14.3 32 32 32l15.3 0 89.6 128-89.6 128-15.3 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l32 0c10.4 0 20.2-5.1 26.2-13.6L240 311.8 325.8 434.4c6 8.6 15.8 13.6 26.2 13.6l32 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-15.3 0-89.6-128 89.6-128 15.3 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-32 0c-10.4 0-20.2 5.1-26.2 13.6L240 200.2 154.2 77.6C148.2 69.1 138.4 64 128 64L96 64z"/></svg>',table:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M384 32c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64l-320 0-6.5-.3C25.2 476.4 0 449.1 0 416L0 96C0 60.7 28.7 32 64 32l320 0zM64 320l0 96 128 0 0-96-128 0zm192 0l0 96 128 0 0-96-128 0zM64 256l128 0 0-96-128 0 0 96zm192 0l128 0 0-96-128 0 0 96z"/></svg>',"table-cells":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M384 96l0 64-64 0 0-64 64 0zm0 128l0 64-64 0 0-64 64 0zm0 128l0 64-64 0 0-64 64 0zM256 288l-64 0 0-64 64 0 0 64zm-64 64l64 0 0 64-64 0 0-64zm-64-64l-64 0 0-64 64 0 0 64zM64 352l64 0 0 64-64 0 0-64zm0-192l0-64 64 0 0 64-64 0zm128 0l0-64 64 0 0 64-64 0zM64 32C28.7 32 0 60.7 0 96L0 416c0 35.3 28.7 64 64 64l320 0c35.3 0 64-28.7 64-64l0-320c0-35.3-28.7-64-64-64L64 32z"/></svg>',"table-cells-large":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M384 96l-128 0 0 128 128 0 0-128zm64 128l0 192c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96C0 60.7 28.7 32 64 32l320 0c35.3 0 64 28.7 64 64l0 128zM64 288l0 128 128 0 0-128-128 0zm128-64l0-128-128 0 0 128 128 0zm64 64l0 128 128 0 0-128-128 0z"/></svg>',"table-columns":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 96C0 60.7 28.7 32 64 32l320 0c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96zm64 64l0 256 128 0 0-256-128 0zm320 0l-128 0 0 256 128 0 0-256z"/></svg>',"text-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9L322.7 256.9 368.2 96 471 96 465 120.2c-4.3 17.1 6.1 34.5 23.3 38.8s34.5-6.1 38.8-23.3l11-44.1C545.6 61.3 522.7 32 491.5 32l-319 0c-19.8 0-37.3 12.1-44.5 30.1l-87-87zM180.4 114.5l4.6-18.5 116.7 0-30.8 109-90.5-90.5zM241 310.8L211.3 416 160 416c-17.7 0-32 14.3-32 32s14.3 32 32 32l160 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-42.2 0 15.1-53.3-51.9-51.9z"/></svg>',thumbtack:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 32C32 14.3 46.3 0 64 0L320 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-29.5 0 10.3 134.1c37.1 21.2 65.8 56.4 78.2 99.7l3.8 13.4c2.8 9.7 .8 20-5.2 28.1S362 352 352 352L32 352c-10 0-19.5-4.7-25.5-12.7s-8-18.4-5.2-28.1L5 297.8c12.4-43.3 41-78.5 78.2-99.7L93.5 64 64 64C46.3 64 32 49.7 32 32zM160 400l64 0 0 112c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-112z"/></svg>',trash:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M136.7 5.9L128 32 32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-96 0-8.7-26.1C306.9-7.2 294.7-16 280.9-16L167.1-16c-13.8 0-26 8.8-30.4 21.9zM416 144L32 144 53.1 467.1C54.7 492.4 75.7 512 101 512L347 512c25.3 0 46.3-19.6 47.9-44.9L416 144z"/></svg>',underline:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 32C0 14.3 14.3 0 32 0L96 0c17.7 0 32 14.3 32 32S113.7 64 96 64l0 160c0 53 43 96 96 96s96-43 96-96l0-160c-17.7 0-32-14.3-32-32S270.3 0 288 0l64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l0 160c0 88.4-71.6 160-160 160S32 312.4 32 224L32 64C14.3 64 0 49.7 0 32zM0 480c0-17.7 14.3-32 32-32l320 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 512c-17.7 0-32-14.3-32-32z"/></svg>',"up-down":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M406.6 502.6l96-96c9.2-9.2 11.9-22.9 6.9-34.9S492.9 352 480 352l-64 0 0-320c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 320-64 0c-12.9 0-24.6 7.8-29.6 19.8s-2.2 25.7 6.9 34.9l96 96c12.5 12.5 32.8 12.5 45.3 0zM150.6 9.4c-12.5-12.5-32.8-12.5-45.3 0l-96 96c-9.2 9.2-11.9 22.9-6.9 34.9S19.1 160 32 160l64 0 0 320c0 17.7 14.3 32 32 32s32-14.3 32-32l0-320 64 0c12.9 0 24.6-7.8 29.6-19.8s2.2-25.7-6.9-34.9l-96-96z"/></svg>',upload:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M352 173.3L352 384C352 401.7 337.7 416 320 416C302.3 416 288 401.7 288 384L288 173.3L246.6 214.7C234.1 227.2 213.8 227.2 201.3 214.7C188.8 202.2 188.8 181.9 201.3 169.4L297.3 73.4C309.8 60.9 330.1 60.9 342.6 73.4L438.6 169.4C451.1 181.9 451.1 202.2 438.6 214.7C426.1 227.2 405.8 227.2 393.3 214.7L352 173.3zM320 464C364.2 464 400 428.2 400 384L480 384C515.3 384 544 412.7 544 448L544 480C544 515.3 515.3 544 480 544L160 544C124.7 544 96 515.3 96 480L96 448C96 412.7 124.7 384 160 384L240 384C240 428.2 275.8 464 320 464zM464 488C477.3 488 488 477.3 488 464C488 450.7 477.3 440 464 440C450.7 440 440 450.7 440 464C440 477.3 450.7 488 464 488z"/></svg>',user:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M224 248a120 120 0 1 0 0-240 120 120 0 1 0 0 240zm-29.7 56C95.8 304 16 383.8 16 482.3 16 498.7 29.3 512 45.7 512l356.6 0c16.4 0 29.7-13.3 29.7-29.7 0-98.5-79.8-178.3-178.3-178.3l-59.4 0z"/></svg>',volume:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM441.1 107c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C443.3 170.7 464 210.9 464 256s-20.7 85.3-53.2 111.8c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5c43.2-35.2 70.9-88.9 70.9-149s-27.7-113.8-70.9-149zm-60.5 74.5c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C361.1 227.6 368 241 368 256s-6.9 28.4-17.7 37.3c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5C402.1 312.9 416 286.1 416 256s-13.9-56.9-35.5-74.5z"/></svg>',"volume-low":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM380.6 181.5c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C361.1 227.6 368 241 368 256s-6.9 28.4-17.7 37.3c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5C402.1 312.9 416 286.1 416 256s-13.9-56.9-35.5-74.5z"/></svg>',"volume-xmark":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM367 175c-9.4 9.4-9.4 24.6 0 33.9l47 47-47 47c-9.4 9.4-9.4 24.6 0 33.9s24.6 9.4 33.9 0l47-47 47 47c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-47-47 47-47c9.4-9.4 9.4-24.6 0-33.9s-24.6-9.4-33.9 0l-47 47-47-47c-9.4-9.4-24.6-9.4-33.9 0z"/></svg>',xmark:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M55.1 73.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L147.2 256 9.9 393.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192.5 301.3 329.9 438.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.8 256 375.1 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192.5 210.7 55.1 73.4z"/></svg>'},regular:{calendar:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M216 64C229.3 64 240 74.7 240 88L240 128L400 128L400 88C400 74.7 410.7 64 424 64C437.3 64 448 74.7 448 88L448 128L480 128C515.3 128 544 156.7 544 192L544 480C544 515.3 515.3 544 480 544L160 544C124.7 544 96 515.3 96 480L96 192C96 156.7 124.7 128 160 128L192 128L192 88C192 74.7 202.7 64 216 64zM216 176L160 176C151.2 176 144 183.2 144 192L144 240L496 240L496 192C496 183.2 488.8 176 480 176L216 176zM144 288L144 480C144 488.8 151.2 496 160 496L480 496C488.8 496 496 488.8 496 480L496 288L144 288z"/></svg>',"circle-question":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M464 256a208 208 0 1 0 -416 0 208 208 0 1 0 416 0zM0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zm256-80c-17.7 0-32 14.3-32 32 0 13.3-10.7 24-24 24s-24-10.7-24-24c0-44.2 35.8-80 80-80s80 35.8 80 80c0 47.2-36 67.2-56 74.5l0 3.8c0 13.3-10.7 24-24 24s-24-10.7-24-24l0-8.1c0-20.5 14.8-35.2 30.1-40.2 6.4-2.1 13.2-5.5 18.2-10.3 4.3-4.2 7.7-10 7.7-19.6 0-17.7-14.3-32-32-32zM224 368a32 32 0 1 1 64 0 32 32 0 1 1 -64 0z"/></svg>',"circle-xmark":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M256 48a208 208 0 1 1 0 416 208 208 0 1 1 0-416zm0 464a256 256 0 1 0 0-512 256 256 0 1 0 0 512zM167 167c-9.4 9.4-9.4 24.6 0 33.9l55 55-55 55c-9.4 9.4-9.4 24.6 0 33.9s24.6 9.4 33.9 0l55-55 55 55c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-55-55 55-55c9.4-9.4 9.4-24.6 0-33.9s-24.6-9.4-33.9 0l-55 55-55-55c-9.4-9.4-24.6-9.4-33.9 0z"/></svg>',clock:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M528 320C528 434.9 434.9 528 320 528C205.1 528 112 434.9 112 320C112 205.1 205.1 112 320 112C434.9 112 528 205.1 528 320zM64 320C64 461.4 178.6 576 320 576C461.4 576 576 461.4 576 320C576 178.6 461.4 64 320 64C178.6 64 64 178.6 64 320zM296 184L296 320C296 328 300 335.5 306.7 340L402.7 404C413.7 411.4 428.6 408.4 436 397.3C443.4 386.2 440.4 371.4 429.3 364L344 307.2L344 184C344 170.7 333.3 160 320 160C306.7 160 296 170.7 296 184z"/></svg>',copy:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M384 336l-192 0c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l133.5 0c4.2 0 8.3 1.7 11.3 4.7l58.5 58.5c3 3 4.7 7.1 4.7 11.3L400 320c0 8.8-7.2 16-16 16zM192 384l192 0c35.3 0 64-28.7 64-64l0-197.5c0-17-6.7-33.3-18.7-45.3L370.7 18.7C358.7 6.7 342.5 0 325.5 0L192 0c-35.3 0-64 28.7-64 64l0 256c0 35.3 28.7 64 64 64zM64 128c-35.3 0-64 28.7-64 64L0 448c0 35.3 28.7 64 64 64l192 0c35.3 0 64-28.7 64-64l0-16-48 0 0 16c0 8.8-7.2 16-16 16L64 464c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l16 0 0-48-16 0z"/></svg>',eye:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M288 80C222.8 80 169.2 109.6 128.1 147.7 89.6 183.5 63 226 49.4 256 63 286 89.6 328.5 128.1 364.3 169.2 402.4 222.8 432 288 432s118.8-29.6 159.9-67.7C486.4 328.5 513 286 526.6 256 513 226 486.4 183.5 447.9 147.7 406.8 109.6 353.2 80 288 80zM95.4 112.6C142.5 68.8 207.2 32 288 32s145.5 36.8 192.6 80.6c46.8 43.5 78.1 95.4 93 131.1 3.3 7.9 3.3 16.7 0 24.6-14.9 35.7-46.2 87.7-93 131.1-47.1 43.7-111.8 80.6-192.6 80.6S142.5 443.2 95.4 399.4c-46.8-43.5-78.1-95.4-93-131.1-3.3-7.9-3.3-16.7 0-24.6 14.9-35.7 46.2-87.7 93-131.1zM288 336c44.2 0 80-35.8 80-80 0-29.6-16.1-55.5-40-69.3-1.4 59.7-49.6 107.9-109.3 109.3 13.8 23.9 39.7 40 69.3 40zm-79.6-88.4c2.5 .3 5 .4 7.6 .4 35.3 0 64-28.7 64-64 0-2.6-.2-5.1-.4-7.6-37.4 3.9-67.2 33.7-71.1 71.1zm45.6-115c10.8-3 22.2-4.5 33.9-4.5 8.8 0 17.5 .9 25.8 2.6 .3 .1 .5 .1 .8 .2 57.9 12.2 101.4 63.7 101.4 125.2 0 70.7-57.3 128-128 128-61.6 0-113-43.5-125.2-101.4-1.8-8.6-2.8-17.5-2.8-26.6 0-11 1.4-21.8 4-32 .2-.7 .3-1.3 .5-1.9 11.9-43.4 46.1-77.6 89.5-89.5z"/></svg>',"eye-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-96.4-96.4c2.7-2.4 5.4-4.8 8-7.2 46.8-43.5 78.1-95.4 93-131.1 3.3-7.9 3.3-16.7 0-24.6-14.9-35.7-46.2-87.7-93-131.1-47.1-43.7-111.8-80.6-192.6-80.6-56.8 0-105.6 18.2-146 44.2L41-24.9zM176.9 111.1c32.1-18.9 69.2-31.1 111.1-31.1 65.2 0 118.8 29.6 159.9 67.7 38.5 35.7 65.1 78.3 78.6 108.3-13.6 30-40.2 72.5-78.6 108.3-3.1 2.8-6.2 5.6-9.4 8.4L393.8 328c14-20.5 22.2-45.3 22.2-72 0-70.7-57.3-128-128-128-26.7 0-51.5 8.2-72 22.2l-39.1-39.1zm182 182l-108-108c11.1-5.8 23.7-9.1 37.1-9.1 44.2 0 80 35.8 80 80 0 13.4-3.3 26-9.1 37.1zM103.4 173.2l-34-34c-32.6 36.8-55 75.8-66.9 104.5-3.3 7.9-3.3 16.7 0 24.6 14.9 35.7 46.2 87.7 93 131.1 47.1 43.7 111.8 80.6 192.6 80.6 37.3 0 71.2-7.9 101.5-20.6L352.2 422c-20 6.4-41.4 10-64.2 10-65.2 0-118.8-29.6-159.9-67.7-38.5-35.7-65.1-78.3-78.6-108.3 10.4-23.1 28.6-53.6 54-82.8z"/></svg>',star:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M288.1-32c9 0 17.3 5.1 21.4 13.1L383 125.3 542.9 150.7c8.9 1.4 16.3 7.7 19.1 16.3s.5 18-5.8 24.4L441.7 305.9 467 465.8c1.4 8.9-2.3 17.9-9.6 23.2s-17 6.1-25 2L288.1 417.6 143.8 491c-8 4.1-17.7 3.3-25-2s-11-14.2-9.6-23.2L134.4 305.9 20 191.4c-6.4-6.4-8.6-15.8-5.8-24.4s10.1-14.9 19.1-16.3l159.9-25.4 73.6-144.2c4.1-8 12.4-13.1 21.4-13.1zm0 76.8L230.3 158c-3.5 6.8-10 11.6-17.6 12.8l-125.5 20 89.8 89.9c5.4 5.4 7.9 13.1 6.7 20.7l-19.8 125.5 113.3-57.6c6.8-3.5 14.9-3.5 21.8 0l113.3 57.6-19.8-125.5c-1.2-7.6 1.3-15.3 6.7-20.7l89.8-89.9-125.5-20c-7.6-1.2-14.1-6-17.6-12.8L288.1 44.8z"/></svg>'}},Sl=new Map,kh={name:"system",resolver:(e,t="classic",o="solid")=>{let n=a=>{let l=a?.[o]?.[e]??(Qn[o]??Qn.solid)[e]??Qn.regular[e]??Qn.regular["circle-question"];return l?xh(l):""},r=fs(e,xo(),Jn()),i=kl[r];if(!i)return n();let s=Sl.get(r);return s||(s=i().then(a=>a.default,()=>{}),Sl.set(r,s)),s.then(n)},mutator:e=>{e.hasAttribute("fill")||e.setAttribute("fill","currentColor")}},er=kh;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Gr=[xl,er],gs=new Set;function bs(e){gs.add(e)}function ws(e){gs.delete(e)}function tr(e){return Gr.find(t=>t.name===e)}function Kr(e,t){Cl(e),Gr.push({name:e,resolver:t.resolver,mutator:t.mutator,spriteSheet:t.spriteSheet}),gs.forEach(o=>{o.library===e&&o.setIcon()})}function Cl(e){Gr=Gr.filter(t=>t.name!==e)}/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var{I:db}=Ka;var Ll=(e,t)=>t===void 0?e?._$litType$!==void 0:e?._$litType$===t;var El=e=>e.strings===void 0;var Sh={},$l=(e,t=Sh)=>e._$AH=t;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var or=Symbol(),Xr=Symbol(),vs,ys=new Map,Ge=class extends Ee{constructor(){super(...arguments),this.svg=null,this.autoWidth=!1,this.swapOpacity=!1,this.label="",this.library="default",this.rotate=0,this.resolveIcon=async(e,t)=>{let o;if(t?.spriteSheet){this.hasUpdated||await this.updateComplete,this.svg=Q`<svg part="svg">
        <use part="use" href="${e}"></use>
      </svg>`,await this.updateComplete;let n=this.shadowRoot.querySelector("[part='svg']");return typeof t.mutator=="function"&&t.mutator(n,this),this.svg}try{if(o=await fetch(e,{mode:"cors"}),!o.ok)return o.status===410?or:Xr}catch{return Xr}try{let n=document.createElement("div");n.innerHTML=await o.text();let r=n.firstElementChild;if(r?.tagName?.toLowerCase()!=="svg")return or;vs||(vs=new DOMParser);let s=vs.parseFromString(r.outerHTML,"text/html").body.querySelector("svg");return s?(s.part.add("svg"),document.adoptNode(s)):or}catch{return or}}}connectedCallback(){super.connectedCallback(),bs(this)}firstUpdated(e){super.firstUpdated(e),this.hasAttribute("rotate")&&this.style.setProperty("--rotate-angle",`${this.rotate}deg`),this.setIcon()}disconnectedCallback(){super.disconnectedCallback(),ws(this)}async getIconSource(){let e=tr(this.library),t=this.family||xo();if(this.name&&e){let o=this.canvas==="auto"||this.autoWidth,n;try{n=await e.resolver(this.name,t,this.variant,o)}catch{n=void 0}return{url:n,fromLibrary:!0}}return{url:this.src,fromLibrary:!1}}handleLabelChange(){typeof this.label=="string"&&this.label.length>0?(this.setAttribute("role","img"),this.setAttribute("aria-label",this.label),this.removeAttribute("aria-hidden")):(this.removeAttribute("role"),this.removeAttribute("aria-label"),this.setAttribute("aria-hidden","true"))}async setIcon(){let{url:e,fromLibrary:t}=await this.getIconSource(),o=t?tr(this.library):void 0;if(!e){this.svg=null;return}let n=ys.get(e);n||(n=this.resolveIcon(e,o),ys.set(e,n));let r=await n;r===Xr&&ys.delete(e);let i=await this.getIconSource();if(e===i.url){if(Ll(r)){this.svg=r;return}switch(r){case Xr:case or:this.svg=null,this.dispatchEvent(new fl);break;default:this.svg=r.cloneNode(!0),o?.mutator?.(this.svg,this),this.dispatchEvent(new gl)}}}willUpdate(e){return this.style||this.setStyleProperty("--rotate-angle",`${this.rotate}deg`),super.willUpdate(e)}updated(e){super.updated(e);let t=tr(this.library);this.hasAttribute("rotate")&&this.style.setProperty("--rotate-angle",`${this.rotate}deg`);let o=this.shadowRoot?.querySelector("svg");o&&t?.mutator?.(o,this)}render(){return this.hasUpdated?this.svg:Q`<svg part="svg" width="16" height="16" viewBox="0 0 16 16"></svg>`}};Ge.css=bl;m([Pe()],Ge.prototype,"svg",2);m([x({reflect:!0})],Ge.prototype,"name",2);m([x({reflect:!0})],Ge.prototype,"family",2);m([x({reflect:!0})],Ge.prototype,"variant",2);m([x({reflect:!0})],Ge.prototype,"canvas",2);m([x({attribute:"auto-width",type:Boolean,reflect:!0})],Ge.prototype,"autoWidth",2);m([x({attribute:"swap-opacity",type:Boolean,reflect:!0})],Ge.prototype,"swapOpacity",2);m([x()],Ge.prototype,"src",2);m([x()],Ge.prototype,"label",2);m([x({reflect:!0})],Ge.prototype,"library",2);m([x({type:Number,reflect:!0})],Ge.prototype,"rotate",2);m([x({type:String,reflect:!0})],Ge.prototype,"flip",2);m([x({type:String,reflect:!0})],Ge.prototype,"animation",2);m([ie("label")],Ge.prototype,"handleLabelChange",1);m([ie(["family","name","library","variant","src","autoWidth","canvas","swapOpacity"],{waitUntilFirstUpdate:!0})],Ge.prototype,"setIcon",1);Ge=m([xe("wa-icon")],Ge);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Al=re`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ml=class extends Event{constructor(){super("wa-clear",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Tl=(e={})=>{let{validationElement:t,validationProperty:o}=e;t||typeof document<"u"&&"createElement"in document&&(t=Object.assign(document.createElement("input"),{required:!0})),o||(o="value");let n={observedAttributes:["required"],message:t?.validationMessage,checkValidity(r){let i={message:"",isValid:!0,invalidKeys:[]};return(r.required??r.hasAttribute("required"))&&!r[o]&&(i.message=typeof n.message=="function"?n.message(r):n.message||"",i.isValid=!1,i.invalidKeys.push("valueMissing")),i}};return n};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var mn=re`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var fn=class extends Event{constructor(){super("wa-show",{bubbles:!0,cancelable:!0,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var gn=class extends Event{constructor(e){super("wa-hide",{bubbles:!0,cancelable:!0,composed:!0}),this.detail=e}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var bn=class extends Event{constructor(){super("wa-after-hide",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var wn=class extends Event{constructor(){super("wa-after-show",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Bo=[];function Zr(e){vn(e),Bo.push(e)}function vn(e){for(let t=Bo.length-1;t>=0;t--)if(Bo[t]===e){Bo.splice(t,1);break}}function Yr(e){return Bo.length>0&&Bo[Bo.length-1]===e}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function ro(e,t){return new Promise(o=>{function n(r){r.target===e&&(e.removeEventListener(t,n),o())}e.addEventListener(t,n)})}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */async function xs(e,t,o){return e.animate(t,o).finished.catch(()=>{})}async function yn(e,t){e.getAnimations(),e.classList.add(t),await new Promise(n=>requestAnimationFrame(()=>n()));let o=[];for(let n of e.getAnimations())n instanceof CSSAnimation&&n.effect?.getComputedTiming().endTime!==1/0&&o.push(n.finished);await Promise.allSettled(o),e.classList.remove(t)}function ks(e){return e=e.toString().toLowerCase(),e.indexOf("ms")>-1?parseFloat(e)||0:e.indexOf("s")>-1?(parseFloat(e)||0)*1e3:parseFloat(e)||0}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var nr=class extends Ht{constructor(t){if(super(t),this.it=Le,t.type!==ft.CHILD)throw Error(this.constructor.directiveName+"() can only be used in child bindings")}render(t){if(t===Le||t==null)return this._t=void 0,this.it=t;if(t===Xe)return t;if(typeof t!="string")throw Error(this.constructor.directiveName+"() called with a non-string value");if(t===this.it)return this._t;this.it=t;let o=[t];return o.raw=o,this._t={_$litType$:this.constructor.resultType,strings:o,values:[]}}};nr.directiveName="unsafeHTML",nr.resultType=1;var Rl=wo(nr);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ue=class extends qe{constructor(){super(...arguments),this.assumeInteractionOn=["blur","input"],this.cachedOptions=null,this.hasSlotController=new yo(this,"hint","label"),this.localize=new je(this),this.selectionOrder=new Map,this.typeToSelectString="",this.slotChangePending=!1,this.displayLabel="",this.selectedOptions=[],this.name="",this._defaultValue=null,this.size="m",this.placeholder="",this.multiple=!1,this.maxOptionsVisible=3,this.disabled=!1,this.withClear=!1,this.open=!1,this.appearance="outlined",this.pill=!1,this.label="",this.placement="bottom",this.hint="",this.withLabel=!1,this.withHint=!1,this.required=!1,this.getTag=e=>Q`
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
      `,this.handleDocumentFocusIn=e=>{let t=e.composedPath();this&&!t.includes(this)&&this.hide()},this.handleDocumentKeyDown=e=>{let t=e.target,o=t.closest('[part~="clear-button"]')!==null,n=t.closest("wa-button")!==null;if(!(o||n)){if(e.key==="Escape"&&this.open&&Yr(this)&&(e.preventDefault(),e.stopPropagation(),this.hide(),this.displayInput.focus({preventScroll:!0})),e.key==="Enter"||e.key===" "&&this.typeToSelectString===""){if(e.preventDefault(),e.stopImmediatePropagation(),!this.open){this.show();return}this.currentOption&&!this.currentOption.disabled&&(this.valueHasChanged=!0,this.hasInteracted=!0,this.multiple?this.toggleOptionSelection(this.currentOption):this.setSelectedOptions(this.currentOption),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.multiple||(this.hide(),this.displayInput.focus({preventScroll:!0})));return}if(["ArrowUp","ArrowDown","Home","End"].includes(e.key)){let r=this.getAllOptions(),i=r.indexOf(this.currentOption),s=Math.max(0,i);if(e.preventDefault(),!this.open&&(this.show(),this.currentOption))return;e.key==="ArrowDown"?(s=i+1,s>r.length-1&&(s=0)):e.key==="ArrowUp"?(s=i-1,s<0&&(s=r.length-1)):e.key==="Home"?s=0:e.key==="End"&&(s=r.length-1),this.setCurrentOption(r[s])}if(e.key?.length===1||e.key==="Backspace"){let r=this.getAllOptions();if(e.metaKey||e.ctrlKey||e.altKey)return;if(!this.open){if(e.key==="Backspace")return;this.show()}e.stopPropagation(),e.preventDefault(),clearTimeout(this.typeToSelectTimeout),this.typeToSelectTimeout=window.setTimeout(()=>this.typeToSelectString="",1e3),e.key==="Backspace"?this.typeToSelectString=this.typeToSelectString.slice(0,-1):this.typeToSelectString+=e.key.toLowerCase();for(let i of r)if(i.label.toLowerCase().startsWith(this.typeToSelectString)){this.setCurrentOption(i);break}}}},this.handleDocumentMouseDown=e=>{let t=e.composedPath();this&&!t.includes(this)&&this.hide()}}static get validators(){let e=[Tl({validationElement:Object.assign(document.createElement("select"),{required:!0})})];return[...super.validators,...e]}get validationTarget(){return this.valueInput}set defaultValue(e){this._defaultValue=this.convertDefaultValue(e)}get defaultValue(){return this.convertDefaultValue(this._defaultValue)}rawValuesEqual(e,t){return e==null&&t==null?!0:e==null||t==null||e.length!==t.length?!1:e.every((o,n)=>o===t[n])}convertDefaultValue(e){return!(this.multiple||this.hasAttribute("multiple"))&&Array.isArray(e)&&(e=e[0]),e}set value(e){let t=this.value;e instanceof FormData&&(e=e.getAll(this.name)),e!=null&&!Array.isArray(e)&&(e=[e]);let o=this._value;this._value=e??null,this.rawValuesEqual(o,this._value)||(this.valueHasChanged=!0,this.requestUpdate("value",t))}get value(){let e=this._value??this.defaultValue??null;e!=null&&(e=Array.isArray(e)?e:[e]),this.optionValues=new Set(this.getAllOptions().filter(o=>!o.disabled).map(o=>o.value));let t=e;return e!=null&&(t=e.filter(o=>this.optionValues.has(o)),t=this.multiple?t:t[0],t=t??null),t}handleSizeChange(){Vt(this.localName,this.size)}connectedCallback(){super.connectedCallback(),this.processSlotChange(),this.open=!1}disconnectedCallback(){super.disconnectedCallback(),this.removeOpenListeners(),this.cachedOptions=null}updateDefaultValue(){let t=this.getAllOptions().filter(o=>o.hasAttribute("selected")||o.defaultSelected);if(t.length>0){let o=t.map(n=>n.value);this._defaultValue=this.multiple?o:o[0]}this.hasAttribute("value")&&(this._defaultValue=this.getAttribute("value")||null)}addOpenListeners(){document.addEventListener("focusin",this.handleDocumentFocusIn),document.addEventListener("keydown",this.handleDocumentKeyDown),document.addEventListener("mousedown",this.handleDocumentMouseDown),Zr(this),this.getRootNode()!==document&&this.getRootNode().addEventListener("focusin",this.handleDocumentFocusIn)}removeOpenListeners(){document.removeEventListener("focusin",this.handleDocumentFocusIn),document.removeEventListener("keydown",this.handleDocumentKeyDown),document.removeEventListener("mousedown",this.handleDocumentMouseDown),vn(this),this.getRootNode()!==document&&this.getRootNode().removeEventListener("focusin",this.handleDocumentFocusIn)}handleFocus(){this.displayInput.setSelectionRange(0,0)}handleLabelClick(){this.displayInput.focus()}handleComboboxClick(e){e.preventDefault()}handleComboboxMouseDown(e){let o=e.composedPath().some(n=>n instanceof Element&&n.tagName.toLowerCase()==="wa-button");this.disabled||o||(e.preventDefault(),this.displayInput.focus({preventScroll:!0}),this.open=!this.open)}handleComboboxKeyDown(e){e.stopPropagation(),this.handleDocumentKeyDown(e)}handleClearClick(e){e.stopPropagation(),this.hasInteracted=!0,this.valueHasChanged=!0,this.value!==null&&(this.displayLabel="",this.selectionOrder.clear(),this.setSelectedOptions([]),this.displayInput.focus({preventScroll:!0}),this.updateComplete.then(()=>{this.dispatchEvent(new Ml),this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}))}handleClearMouseDown(e){e.stopPropagation(),e.preventDefault()}handleOptionClick(e){let o=e.target.closest("wa-option");o&&!o.disabled&&(this.hasInteracted=!0,this.valueHasChanged=!0,this.multiple?this.toggleOptionSelection(o):this.setSelectedOptions(o),this.updateComplete.then(()=>this.displayInput.focus({preventScroll:!0})),this.requestUpdate("value"),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.multiple||(this.hide(),this.displayInput.focus({preventScroll:!0})))}handleDefaultSlotChange(){this.slotChangePending||(this.slotChangePending=!0,queueMicrotask(()=>{this.slotChangePending=!1,this.processSlotChange()}))}processSlotChange(){if(customElements.get("wa-option")||customElements.whenDefined("wa-option").then(()=>this.handleDefaultSlotChange()),this.didSSR&&!this.hasUpdated){this.updateComplete.then(()=>{this.handleDefaultSlotChange()});return}this.cachedOptions=null;let e=this.getAllOptions();this.updateDefaultValue();let t=this.value;if(t==null||!this.valueHasChanged&&!this.hasInteracted){this.selectionChanged();return}Array.isArray(t)||(t=[t]);let o=e.filter(n=>t.includes(n.value));this.setSelectedOptions(o)}handleTagRemove(e,t){if(e.stopPropagation(),this.disabled)return;this.hasInteracted=!0,this.valueHasChanged=!0;let o=t;if(!o){let n=e.target.closest("wa-tag[data-value]");if(n){let r=n.dataset.value;o=this.selectedOptions.find(i=>i.value===r)}}o&&(this.toggleOptionSelection(o,!1),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}))}getAllOptions(){return this.cachedOptions?this.cachedOptions:this?.querySelectorAll?(this.cachedOptions=[...this.querySelectorAll("wa-option")],this.cachedOptions):[]}getFirstOption(){return this.querySelector("wa-option")}setCurrentOption(e){this.getAllOptions().forEach(o=>{o.current=!1,o.tabIndex=-1}),e&&(this.currentOption=e,e.current=!0,e.tabIndex=0,e.focus({preventScroll:!0}),this.open&&!this.listbox.hidden&&Io(e,this.listbox,"vertical","auto"))}setSelectedOptions(e){let t=this.getAllOptions(),o=Array.isArray(e)?e:[e];t.forEach(n=>{o.includes(n)||(n.selected=!1)}),o.length&&o.forEach(n=>n.selected=!0),this.selectionChanged()}toggleOptionSelection(e,t){t===!0||t===!1?e.selected=t:e.selected=!e.selected,this.selectionChanged()}selectionChanged(){let t=this.getAllOptions().filter(s=>{if(!this.hasInteracted&&!this.valueHasChanged){let a=this.defaultValue,l=Array.isArray(a)?a:[a];return s.hasAttribute("selected")||s.defaultSelected||s.selected||l?.includes(s.value)}return s.selected}),o=new Set(t.map(s=>s.value));for(let s of this.selectionOrder.keys())o.has(s)||this.selectionOrder.delete(s);let r=(this.selectionOrder.size>0?Math.max(...this.selectionOrder.values()):-1)+1;for(let s of t)this.selectionOrder.has(s.value)||this.selectionOrder.set(s.value,r++);this.selectedOptions=t.sort((s,a)=>{let l=this.selectionOrder.get(s.value)??0,c=this.selectionOrder.get(a.value)??0;return l-c});let i=new Set(this.selectedOptions.map(s=>s.value));if(i.size>0||this._value){let s=this._value;if(this._value==null){let a=this.defaultValue??[];this._value=Array.isArray(a)?a:[a]}this._value=this._value?.filter(a=>!this.optionValues?.has(a))??null,this._value?.unshift(...i),this.requestUpdate("value",s)}if(this.multiple)this.placeholder&&!this.value?.length?this.displayLabel="":this.displayLabel=this.localize.term("numOptionsSelected",this.selectedOptions.length);else{let s=this.selectedOptions[0];this.displayLabel=s?.label??""}this.updateComplete.then(()=>{this.updateValidity()})}get tags(){return this.selectedOptions.map((e,t)=>{if(t<this.maxOptionsVisible||this.maxOptionsVisible<=0){let o=this.getTag(e,t);return o?typeof o=="string"?Rl(o):o:null}else if(t===this.maxOptionsVisible)return Q`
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
        `;return null})}updated(e){super.updated(e),(e.has("value")||e.has("displayLabel"))&&this.customStates.set("blank",!this.value&&!this.displayLabel)}handleDisabledChange(){this.disabled&&this.open&&(this.open=!1)}handleValueChange(){let e=this.getAllOptions(),t=Array.isArray(this.value)?this.value:[this.value],o=e.filter(n=>t.includes(n.value));this.setSelectedOptions(o),this.updateValidity()}async handleOpenChange(){if(this.open&&!this.disabled){this.setCurrentOption(this.selectedOptions[0]||this.getFirstOption());let e=new fn;if(this.dispatchEvent(e),e.defaultPrevented){this.open=!1;return}this.addOpenListeners(),this.listbox.hidden=!1,this.popup.active=!0,requestAnimationFrame(()=>{this.setCurrentOption(this.currentOption)}),await yn(this.popup.popup,"show"),this.currentOption&&Io(this.currentOption,this.listbox,"vertical","auto"),this.dispatchEvent(new wn)}else{let e=new gn;if(this.dispatchEvent(e),e.defaultPrevented){this.open=!1;return}this.removeOpenListeners(),await yn(this.popup.popup,"hide"),this.listbox.hidden=!0,this.popup.active=!1,this.dispatchEvent(new bn)}}async show(){if(this.open||this.disabled){this.open=!1;return}return this.open=!0,ro(this,"wa-after-show")}async hide(){if(!this.open||this.disabled){this.open=!1;return}return this.open=!1,ro(this,"wa-after-hide")}focus(e){this.displayInput.focus(e)}blur(){this.displayInput.blur()}formResetCallback(){this.selectionOrder.clear(),this.value=this.defaultValue,super.formResetCallback(),this.handleValueChange(),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))})}render(){let e=this.hasSlotController.test("label","withLabel"),t=this.hasSlotController.test("hint","withHint"),o=this.label?!0:!!e,n=this.hint?!0:!!t,r=(this.hasUpdated||!1)&&this.withClear&&!this.disabled&&(this.displayLabel||this.value&&this.value.length>0);return Q`
      <div
        part="form-control"
        class=${$e({"form-control":!0,"form-control-has-label":o})}
      >
        <label
          id="label"
          part="form-control-label label"
          class=${$e({label:!0,"has-label":o})}
          aria-hidden=${o?"false":"true"}
          @click=${this.handleLabelClick}
        >
          <slot name="label">${this.label}</slot>
        </label>

        <div part="form-control-input" class="form-control-input">
          <wa-popup
            class=${$e({select:!0,open:this.open,disabled:this.disabled,enabled:!this.disabled,multiple:this.multiple,"has-selection":this.selectedOptions.length>0})}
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
              ${this.multiple&&this.hasUpdated?Q`<div part="tags" class="tags" @wa-remove=${this.handleTagRemove}>${this.tags}</div>`:""}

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

              ${r?Q`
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
          class=${$e({"has-slotted":n})}
          aria-hidden=${n?"false":"true"}
          >${this.hint}</slot
        >
      </div>
    `}};ue.css=[Al,mn,jt];m([ne(".select")],ue.prototype,"popup",2);m([ne(".combobox")],ue.prototype,"combobox",2);m([ne(".display-input")],ue.prototype,"displayInput",2);m([ne(".value-input")],ue.prototype,"valueInput",2);m([ne(".listbox")],ue.prototype,"listbox",2);m([Pe()],ue.prototype,"displayLabel",2);m([Pe()],ue.prototype,"currentOption",2);m([Pe()],ue.prototype,"selectedOptions",2);m([x({reflect:!0})],ue.prototype,"name",2);m([x({attribute:!1})],ue.prototype,"defaultValue",1);m([x({attribute:"value",reflect:!1})],ue.prototype,"value",1);m([x({reflect:!0})],ue.prototype,"size",2);m([ie("size")],ue.prototype,"handleSizeChange",1);m([x()],ue.prototype,"placeholder",2);m([x({type:Boolean,reflect:!0})],ue.prototype,"multiple",2);m([x({attribute:"max-options-visible",type:Number})],ue.prototype,"maxOptionsVisible",2);m([x({type:Boolean})],ue.prototype,"disabled",2);m([x({attribute:"with-clear",type:Boolean})],ue.prototype,"withClear",2);m([x({type:Boolean,reflect:!0})],ue.prototype,"open",2);m([x({reflect:!0})],ue.prototype,"appearance",2);m([x({type:Boolean,reflect:!0})],ue.prototype,"pill",2);m([x()],ue.prototype,"label",2);m([x({reflect:!0})],ue.prototype,"placement",2);m([x({attribute:"hint"})],ue.prototype,"hint",2);m([x({attribute:"with-label",type:Boolean})],ue.prototype,"withLabel",2);m([x({attribute:"with-hint",type:Boolean})],ue.prototype,"withHint",2);m([x({type:Boolean,reflect:!0})],ue.prototype,"required",2);m([x({attribute:!1})],ue.prototype,"getTag",2);m([ie("disabled",{waitUntilFirstUpdate:!0})],ue.prototype,"handleDisabledChange",1);m([ie("value",{waitUntilFirstUpdate:!0})],ue.prototype,"handleValueChange",1);m([ie("open",{waitUntilFirstUpdate:!0})],ue.prototype,"handleOpenChange",1);ue=m([xe("wa-select")],ue);ue.disableWarning?.("change-in-update");/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var _l=class extends Event{constructor(){super("wa-remove",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ol=re`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var io=class extends Ee{constructor(){super(...arguments),this.localize=new je(this),this.variant="neutral",this.appearance="filled-outlined",this.size="m",this.pill=!1,this.withRemove=!1}handleSizeChange(){Vt(this.localName,this.size)}handleRemoveClick(){this.dispatchEvent(new _l)}render(){return Q`
      <slot part="content" class="content"></slot>

      ${this.withRemove?Q`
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
    `}};io.css=[Ol,Wr,jt];m([x({reflect:!0})],io.prototype,"variant",2);m([x({reflect:!0})],io.prototype,"appearance",2);m([x({reflect:!0})],io.prototype,"size",2);m([ie("size")],io.prototype,"handleSizeChange",1);m([x({type:Boolean,reflect:!0})],io.prototype,"pill",2);m([x({attribute:"with-remove",type:Boolean})],io.prototype,"withRemove",2);io=m([xe("wa-tag")],io);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Pl=re`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function rr(e,t=0){if(!e||!globalThis.Node)return"";if(typeof e[Symbol.iterator]=="function")return(Array.isArray(e)?e:[...e]).map(r=>rr(r,--t)).join("");let o=e;if(o.nodeType===Node.TEXT_NODE)return o.textContent??"";if(o.nodeType===Node.ELEMENT_NODE){let n=o;if(n.hasAttribute("slot")||n.matches("style, script"))return"";if(n instanceof HTMLSlotElement){let r=n.assignedNodes({flatten:!0});if(r.length>0)return rr(r,--t)}return t>-1?rr(n,--t):n.textContent??""}return o.hasChildNodes()?rr(o.childNodes,--t):""}var At=class extends Ee{constructor(){super(...arguments),this.localize=new je(this),this.cachedDefaultLabel="",this.isInitialized=!1,this.isDefaultLabelDirty=!0,this.current=!1,this.value="",this.disabled=!1,this.selected=!1,this.defaultSelected=!1,this._label="",this.handleHover=e=>{e.type==="mouseenter"?this.customStates.set("hover",!0):e.type==="mouseleave"&&this.customStates.set("hover",!1)}}set label(e){let t=this._label;this._label=e||"",this._label!==t&&this.requestUpdate("label",t)}get label(){return this._label?this._label:this.defaultLabel}get defaultLabel(){return(this.isDefaultLabelDirty||!this.cachedDefaultLabel)&&this.updateDefaultLabel(),this.cachedDefaultLabel}connectedCallback(){super.connectedCallback(),this.setAttribute("role","option"),this.setAttribute("aria-selected","false"),this.addEventListener("mouseenter",this.handleHover),this.addEventListener("mouseleave",this.handleHover)}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener("mouseenter",this.handleHover),this.removeEventListener("mouseleave",this.handleHover)}handleDefaultSlotChange(){if(this.isDefaultLabelDirty=!0,!this.isInitialized){this.isInitialized=!0;return}let e=this.closest("wa-select, wa-combobox");e&&customElements.whenDefined(e.localName).then(()=>e.handleDefaultSlotChange?.())}willUpdate(e){e.has("defaultSelected")&&(this.didSSR&&this.hasUpdated||!this.didSSR)&&this.syncDefaultSelected(),super.willUpdate(e)}syncDefaultSelected(){if("closest"in this&&!this.closest("wa-combobox, wa-select")?.hasInteracted&&this.defaultSelected){let e=this.selected;this.selected=this.defaultSelected,this.requestUpdate("selected",e)}}updated(e){e.has("disabled")&&(this.setAttribute("aria-disabled",this.disabled?"true":"false"),this.customStates.set("disabled",this.disabled)),e.has("selected")&&(this.setAttribute("aria-selected",this.selected?"true":"false"),this.customStates.set("selected",this.selected)),e.has("value")&&(typeof this.value!="string"&&(this.value=String(this.value)),this.handleDefaultSlotChange()),e.has("current")&&this.customStates.set("current",this.current),super.updated(e)}async firstUpdated(e){if(super.firstUpdated(e),this.didSSR&&!this.hasUpdated?(await this.updateComplete,this.syncDefaultSelected()):this.syncDefaultSelected(),this.selected&&!this.defaultSelected){let t=this.closest("wa-select, wa-combobox");t&&!t.hasInteracted&&(await customElements.whenDefined(t?.localName),await t.updateComplete,t.selectionChanged?.())}}updateDefaultLabel(){let e=this.cachedDefaultLabel;this.cachedDefaultLabel=rr(this).trim(),this.isDefaultLabelDirty=!1;let t=this.cachedDefaultLabel!==e;return!this._label&&t&&this.requestUpdate("label",e),t}render(){let e=this.selected;return this.didSSR&&!this.hasUpdated?(this.updateComplete.then(()=>{this.requestUpdate()}),Le):Q`
      ${e?Q`<wa-icon
            part="checked-icon"
            class="check"
            name="check"
            library="system"
            variant="solid"
            aria-hidden="true"
          ></wa-icon>`:Q`<span part="checked-icon" class="check" aria-hidden="true"></span>`}
      <slot part="start" name="start" class="start"></slot>
      <slot part="label" class="label" @slotchange=${this.handleDefaultSlotChange}></slot>
      <slot part="end" name="end" class="end"></slot>
    `}};At.css=Pl;m([ne(".label")],At.prototype,"defaultSlot",2);m([Pe()],At.prototype,"current",2);m([x({reflect:!0})],At.prototype,"value",2);m([x({type:Boolean})],At.prototype,"disabled",2);m([x({type:Boolean,attribute:!1})],At.prototype,"selected",2);m([x({type:Boolean,attribute:"selected"})],At.prototype,"defaultSelected",2);m([x()],At.prototype,"label",1);At=m([xe("wa-option")],At);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var zl=class extends Event{constructor(){super("wa-reposition",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Il=re`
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
`;var Ut=Math.min,Mt=Math.max,sr=Math.round,ar=Math.floor,Wt=e=>({x:e,y:e}),Ch={left:"right",right:"left",bottom:"top",top:"bottom"};function Ss(e,t,o){return Mt(e,Ut(t,o))}function Do(e,t){return typeof e=="function"?e(t):e}function ko(e){return e.split("-")[0]}function No(e){return e.split("-")[1]}function Cs(e){return e==="x"?"y":"x"}function Qr(e){return e==="y"?"height":"width"}function qt(e){let t=e[0];return t==="t"||t==="b"?"y":"x"}function ei(e){return Cs(qt(e))}function Dl(e,t,o){o===void 0&&(o=!1);let n=No(e),r=ei(e),i=Qr(r),s=r==="x"?n===(o?"end":"start")?"right":"left":n==="start"?"bottom":"top";return t.reference[i]>t.floating[i]&&(s=ir(s)),[s,ir(s)]}function Nl(e){let t=ir(e);return[Jr(e),t,Jr(t)]}function Jr(e){return e.includes("start")?e.replace("start","end"):e.replace("end","start")}var Fl=["left","right"],Bl=["right","left"],Lh=["top","bottom"],Eh=["bottom","top"];function $h(e,t,o){switch(e){case"top":case"bottom":return o?t?Bl:Fl:t?Fl:Bl;case"left":case"right":return t?Lh:Eh;default:return[]}}function Hl(e,t,o,n){let r=No(e),i=$h(ko(e),o==="start",n);return r&&(i=i.map(s=>s+"-"+r),t&&(i=i.concat(i.map(Jr)))),i}function ir(e){let t=ko(e);return Ch[t]+e.slice(t.length)}function Ah(e){var t,o,n,r;return{top:(t=e.top)!=null?t:0,right:(o=e.right)!=null?o:0,bottom:(n=e.bottom)!=null?n:0,left:(r=e.left)!=null?r:0}}function Ls(e){return typeof e!="number"?Ah(e):{top:e,right:e,bottom:e,left:e}}function Ho(e){let{x:t,y:o,width:n,height:r}=e;return{width:n,height:r,top:o,left:t,right:t+n,bottom:o+r,x:t,y:o}}function Vl(e,t,o){let{reference:n,floating:r}=e,i=qt(t),s=ei(t),a=Qr(s),l=ko(t),c=i==="y",d=n.x+n.width/2-r.width/2,p=n.y+n.height/2-r.height/2,u=n[a]/2-r[a]/2,f;switch(l){case"top":f={x:d,y:n.y-r.height};break;case"bottom":f={x:d,y:n.y+n.height};break;case"right":f={x:n.x+n.width,y:p};break;case"left":f={x:n.x-r.width,y:p};break;default:f={x:n.x,y:n.y}}let h=No(t);return h&&(f[s]+=u*(h==="end"?1:-1)*(o&&c?-1:1)),f}async function jl(e,t){var o;t===void 0&&(t={});let{x:n,y:r,platform:i,rects:s,elements:a,strategy:l}=e,{boundary:c="clippingAncestors",rootBoundary:d="viewport",elementContext:p="floating",altBoundary:u=!1,padding:f=0}=Do(t,e),h=Ls(f),M=a[u?p==="floating"?"reference":"floating":p],S=Ho(await i.getClippingRect({element:(o=await(i.isElement==null?void 0:i.isElement(M)))==null||o?M:M.contextElement||await(i.getDocumentElement==null?void 0:i.getDocumentElement(a.floating)),boundary:c,rootBoundary:d,strategy:l})),O=p==="floating"?{x:n,y:r,width:s.floating.width,height:s.floating.height}:s.reference,C=await(i.getOffsetParent==null?void 0:i.getOffsetParent(a.floating)),w=await(i.isElement==null?void 0:i.isElement(C))&&await(i.getScale==null?void 0:i.getScale(C))||{x:1,y:1},H=Ho(i.convertOffsetParentRelativeRectToViewportRelativeRect?await i.convertOffsetParentRelativeRectToViewportRelativeRect({elements:a,rect:O,offsetParent:C,strategy:l}):O);return{top:(S.top-H.top+h.top)/w.y,bottom:(H.bottom-S.bottom+h.bottom)/w.y,left:(S.left-H.left+h.left)/w.x,right:(H.right-S.right+h.right)/w.x}}var Mh=50,Ul=async(e,t,o)=>{let{placement:n="bottom",strategy:r="absolute",middleware:i=[],platform:s}=o,a=s.detectOverflow?s:{...s,detectOverflow:jl},l=await(s.isRTL==null?void 0:s.isRTL(t)),c=await s.getElementRects({reference:e,floating:t,strategy:r}),{x:d,y:p}=Vl(c,n,l),u=n,f=0,h={};for(let b=0;b<i.length;b++){let M=i[b];if(!M)continue;let{name:S,fn:O}=M,{x:C,y:w,data:H,reset:U}=await O({x:d,y:p,initialPlacement:n,placement:u,strategy:r,middlewareData:h,rects:c,platform:a,elements:{reference:e,floating:t}});d=C??d,p=w??p,h[S]={...h[S],...H},U&&f<Mh&&(f++,typeof U=="object"&&(U.placement&&(u=U.placement),U.rects&&(c=U.rects===!0?await s.getElementRects({reference:e,floating:t,strategy:r}):U.rects),{x:d,y:p}=Vl(c,u,l)),b=-1)}return{x:d,y:p,placement:u,strategy:r,middlewareData:h}},Wl=e=>({name:"arrow",options:e,async fn(t){let{x:o,y:n,placement:r,rects:i,platform:s,elements:a,middlewareData:l}=t,{element:c,padding:d=0}=Do(e,t)||{};if(c==null)return{};let p=Ls(d),u={x:o,y:n},f=ei(r),h=Qr(f),b=await s.getDimensions(c),M=f==="y",S=M?"top":"left",O=M?"bottom":"right",C=M?"clientHeight":"clientWidth",w=i.reference[h]+i.reference[f]-u[f]-i.floating[h],H=u[f]-i.reference[f],U=await(s.getOffsetParent==null?void 0:s.getOffsetParent(c)),Z=U?U[C]:0;(!Z||!await(s.isElement==null?void 0:s.isElement(U)))&&(Z=a.floating[C]||i.floating[h]);let B=w/2-H/2,W=Z/2-b[h]/2-1,G=Ut(p[S],W),Ce=Ut(p[O],W),Ae=Z-b[h]-Ce,ce=Z/2-b[h]/2+B,de=Ss(G,ce,Ae),Te=!l.arrow&&No(r)!=null&&ce!==de&&i.reference[h]/2-(ce<G?G:Ce)-b[h]/2<0,ht=Te?ce<G?ce-G:ce-Ae:0;return{[f]:u[f]+ht,data:{[f]:de,centerOffset:ce-de-ht,...Te&&{alignmentOffset:ht}},reset:Te}}});var ql=function(e){return e===void 0&&(e={}),{name:"flip",options:e,async fn(t){var o,n;let{placement:r,middlewareData:i,rects:s,initialPlacement:a,platform:l,elements:c}=t,{mainAxis:d=!0,crossAxis:p=!0,fallbackPlacements:u,fallbackStrategy:f="bestFit",fallbackAxisSideDirection:h="none",flipAlignment:b=!0,...M}=Do(e,t);if((o=i.arrow)!=null&&o.alignmentOffset)return{};let S=ko(r),O=qt(a),C=ko(a)===a,w=await(l.isRTL==null?void 0:l.isRTL(c.floating)),H=u||(C||!b?[ir(a)]:Nl(a)),U=h!=="none";!u&&U&&H.push(...Hl(a,b,h,w));let Z=[a,...H],B=await l.detectOverflow(t,M),W=[],G=((n=i.flip)==null?void 0:n.overflows)||[];if(d&&W.push(B[S]),p){let de=Dl(r,s,w);W.push(B[de[0]],B[de[1]])}if(G=[...G,{placement:r,overflows:W}],!W.every(de=>de<=0)){var Ce,Ae;let de=(((Ce=i.flip)==null?void 0:Ce.index)||0)+1,Te=Z[de];if(Te&&(!(p==="alignment"?O!==qt(Te):!1)||G.every(Ne=>qt(Ne.placement)===O?Ne.overflows[0]>0:!0)))return{data:{index:de,overflows:G},reset:{placement:Te}};let ht=(Ae=G.filter(we=>we.overflows[0]<=0).sort((we,Ne)=>we.overflows[1]-Ne.overflows[1])[0])==null?void 0:Ae.placement;if(!ht)switch(f){case"bestFit":{var ce;let we=(ce=G.filter(Ne=>{if(U){let Je=qt(Ne.placement);return Je===O||Je==="y"}return!0}).map(Ne=>[Ne.placement,Ne.overflows.filter(Je=>Je>0).reduce((Je,sn)=>Je+sn,0)]).sort((Ne,Je)=>Ne[1]-Je[1])[0])==null?void 0:ce[0];we&&(ht=we);break}case"initialPlacement":ht=a;break}if(r!==ht)return{reset:{placement:ht}}}return{}}}};var Th=new Set(["left","top"]);async function Rh(e,t){let{placement:o,platform:n,elements:r}=e,i=await(n.isRTL==null?void 0:n.isRTL(r.floating)),s=ko(o),a=No(o),l=qt(o)==="y",c=Th.has(s)?-1:1,d=i&&l?-1:1,p=Do(t,e),{mainAxis:u,crossAxis:f,alignmentAxis:h}=typeof p=="number"?{mainAxis:p,crossAxis:0,alignmentAxis:null}:{mainAxis:p.mainAxis||0,crossAxis:p.crossAxis||0,alignmentAxis:p.alignmentAxis};return a&&typeof h=="number"&&(f=a==="end"?h*-1:h),l?{x:f*d,y:u*c}:{x:u*c,y:f*d}}var Gl=function(e){return e===void 0&&(e=0),{name:"offset",options:e,async fn(t){var o,n;let{x:r,y:i,placement:s,middlewareData:a}=t,l=await Rh(t,e);return s===((o=a.offset)==null?void 0:o.placement)&&(n=a.arrow)!=null&&n.alignmentOffset?{}:{x:r+l.x,y:i+l.y,data:{...l,placement:s}}}}},Kl=function(e){return e===void 0&&(e={}),{name:"shift",options:e,async fn(t){let{x:o,y:n,placement:r,platform:i}=t,{mainAxis:s=!0,crossAxis:a=!1,limiter:l={fn:O=>{let{x:C,y:w}=O;return{x:C,y:w}}},...c}=Do(e,t),d={x:o,y:n},p=await i.detectOverflow(t,c),u=qt(r),f=Cs(u),h=d[f],b=d[u],M=(O,C)=>Ss(C+p[O==="y"?"top":"left"],C,C-p[O==="y"?"bottom":"right"]);s&&(h=M(f,h)),a&&(b=M(u,b));let S=l.fn({...t,[f]:h,[u]:b});return{...S,data:{x:S.x-o,y:S.y-n,enabled:{[f]:s,[u]:a}}}}}};var Xl=function(e){return e===void 0&&(e={}),{name:"size",options:e,async fn(t){let{placement:o,rects:n,platform:r,elements:i}=t,{apply:s=()=>{},...a}=Do(e,t),l=await r.detectOverflow(t,a),c=ko(o),d=No(o),p=qt(o)==="y",{width:u,height:f}=n.floating,h,b;c==="top"||c==="bottom"?(h=c,b=d===(await(r.isRTL==null?void 0:r.isRTL(i.floating))?"start":"end")?"left":"right"):(b=c,h=d==="end"?"top":"bottom");let M=f-l.top-l.bottom,S=u-l.left-l.right,O=Ut(f-l[h],M),C=Ut(u-l[b],S),w=t.middlewareData.shift,H=!w,U=O,Z=C;w!=null&&w.enabled.x&&(Z=S),w!=null&&w.enabled.y&&(U=M),H&&!d&&(p?Z=u-2*Mt(l.left,l.right):U=f-2*Mt(l.top,l.bottom)),await s({...t,availableWidth:Z,availableHeight:U});let B=await r.getDimensions(i.floating);return u!==B.width||f!==B.height?{reset:{rects:!0}}:{}}}};function ti(){return typeof window<"u"}function jo(e){return Yl(e)?(e.nodeName||"").toLowerCase():"#document"}function at(e){var t;return(e==null||(t=e.ownerDocument)==null?void 0:t.defaultView)||window}function Gt(e){var t;return(t=(Yl(e)?e.ownerDocument:e.document)||window.document)==null?void 0:t.documentElement}function Yl(e){return ti()?e instanceof Node||e instanceof at(e).Node:!1}function Tt(e){return ti()?e instanceof Element||e instanceof at(e).Element:!1}function ao(e){return ti()?e instanceof HTMLElement||e instanceof at(e).HTMLElement:!1}function Zl(e){return!ti()||typeof ShadowRoot>"u"?!1:e instanceof ShadowRoot||e instanceof at(e).ShadowRoot}function lr(e){let{overflow:t,overflowX:o,overflowY:n,display:r}=Rt(e);return/auto|scroll|overlay|hidden|clip/.test(t+n+o)&&r!=="inline"&&r!=="contents"}function Jl(e){return/^(table|td|th)$/.test(jo(e))}function cr(e){try{if(e.matches(":popover-open"))return!0}catch{}try{return e.matches(":modal")}catch{return!1}}var _h=/transform|translate|scale|rotate|perspective|filter/,Oh=/paint|layout|strict|content/,Vo=e=>!!e&&e!=="none",Es;function xn(e){let t=Tt(e)?Rt(e):e;return Vo(t.transform)||Vo(t.translate)||Vo(t.scale)||Vo(t.rotate)||Vo(t.perspective)||!oi()&&(Vo(t.backdropFilter)||Vo(t.filter))||_h.test(t.willChange||"")||Oh.test(t.contain||"")}function Ql(e){let t=So(e);for(;ao(t)&&!kn(t);){if(xn(t))return t;if(cr(t))return null;t=So(t)}return null}function oi(){return Es==null&&(Es=typeof CSS<"u"&&CSS.supports&&CSS.supports("-webkit-backdrop-filter","none")),Es}function kn(e){return/^(html|body|#document)$/.test(jo(e))}function Rt(e){return at(e).getComputedStyle(e)}function dr(e){return Tt(e)?{scrollLeft:e.scrollLeft,scrollTop:e.scrollTop}:{scrollLeft:e.scrollX,scrollTop:e.scrollY}}function So(e){if(jo(e)==="html")return e;let t=e.assignedSlot||e.parentNode||Zl(e)&&e.host||Gt(e);return Zl(t)?t.host:t}function ec(e){let t=So(e);return kn(t)?(e.ownerDocument||e).body:ao(t)&&lr(t)?t:ec(t)}function so(e,t,o){var n;t===void 0&&(t=[]),o===void 0&&(o=!0);let r=ec(e),i=r===((n=e.ownerDocument)==null?void 0:n.body),s=at(r);if(i){let a=ni(s);return t.concat(s,s.visualViewport||[],lr(r)?r:[],a&&o?so(a):[])}else return t.concat(r,so(r,[],o))}function ni(e){return e.parent&&Object.getPrototypeOf(e.parent)?e.frameElement:null}function nc(e){let t=Rt(e),o=parseFloat(t.width)||0,n=parseFloat(t.height)||0,r=ao(e),i=r?e.offsetWidth:o,s=r?e.offsetHeight:n,a=sr(o)!==i||sr(n)!==s;return a&&(o=i,n=s),{width:o,height:n,$:a}}function As(e){return Tt(e)?e:e.contextElement}function Sn(e){let t=As(e);if(!ao(t))return Wt(1);let o=t.getBoundingClientRect(),{width:n,height:r,$:i}=nc(t),s=(i?sr(o.width):o.width)/n,a=(i?sr(o.height):o.height)/r;return(!s||!Number.isFinite(s))&&(s=1),(!a||!Number.isFinite(a))&&(a=1),{x:s,y:a}}var Ph=Wt(0);function rc(e){let t=at(e);return!oi()||!t.visualViewport?Ph:{x:t.visualViewport.offsetLeft,y:t.visualViewport.offsetTop}}function zh(e,t,o){return t===void 0&&(t=!1),!!o&&t&&o===at(e)}function Uo(e,t,o,n){t===void 0&&(t=!1),o===void 0&&(o=!1);let r=e.getBoundingClientRect(),i=As(e),s=Wt(1);t&&(n?Tt(n)&&(s=Sn(n)):s=Sn(e));let a=zh(i,o,n)?rc(i):Wt(0),l=(r.left+a.x)/s.x,c=(r.top+a.y)/s.y,d=r.width/s.x,p=r.height/s.y;if(i&&n){let u=at(i),f=Tt(n)?at(n):n,h=u,b=ni(h);for(;b&&f!==h;){let M=Sn(b),S=b.getBoundingClientRect(),O=Rt(b),C=S.left+(b.clientLeft+parseFloat(O.paddingLeft))*M.x,w=S.top+(b.clientTop+parseFloat(O.paddingTop))*M.y;l*=M.x,c*=M.y,d*=M.x,p*=M.y,l+=C,c+=w,h=at(b),b=ni(h)}}return Ho({width:d,height:p,x:l,y:c})}function ri(e,t){let o=dr(e).scrollLeft;return t?t.left+o:Uo(Gt(e)).left+o}function ic(e,t){let o=e.getBoundingClientRect(),n=o.left+t.scrollLeft-ri(e,o),r=o.top+t.scrollTop;return{x:n,y:r}}function Ih(e){let{elements:t,rect:o,offsetParent:n,strategy:r}=e,i=r==="fixed",s=Gt(n),a=t?cr(t.floating):!1;if(n===s||a&&i)return o;let l={scrollLeft:0,scrollTop:0},c=Wt(1),d=Wt(0),p=ao(n);if((p||!i)&&((jo(n)!=="body"||lr(s))&&(l=dr(n)),p)){let f=Uo(n);c=Sn(n),d.x=f.x+n.clientLeft,d.y=f.y+n.clientTop}let u=s&&!p&&!i?ic(s,l):Wt(0);return{width:o.width*c.x,height:o.height*c.y,x:o.x*c.x-l.scrollLeft*c.x+d.x+u.x,y:o.y*c.y-l.scrollTop*c.y+d.y+u.y}}function Fh(e){return e.getClientRects?Array.from(e.getClientRects()):[]}function Bh(e){let t=dr(e),o=e.ownerDocument.body,n=Mt(e.scrollWidth,e.clientWidth,o.scrollWidth,o.clientWidth),r=Mt(e.scrollHeight,e.clientHeight,o.scrollHeight,o.clientHeight),i=-t.scrollLeft+ri(e),s=-t.scrollTop;return Rt(o).direction==="rtl"&&(i+=Mt(e.clientWidth,o.clientWidth)-n),{width:n,height:r,x:i,y:s}}var Dh=25;function Nh(e,t,o){o===void 0&&(o="viewport");let n=o==="layoutViewport",r=at(e),i=Gt(e),s=r.visualViewport,a=i.clientWidth,l=i.clientHeight,c=0,d=0;if(s){let u=!oi()||t==="fixed";n?u||(c=-s.offsetLeft,d=-s.offsetTop):(a=s.width,l=s.height,u&&(c=s.offsetLeft,d=s.offsetTop))}if(ri(i)<=0){let u=i.ownerDocument,f=u.body,h=getComputedStyle(f),b=u.compatMode==="CSS1Compat"&&parseFloat(h.marginLeft)+parseFloat(h.marginRight)||0,M=Math.abs(i.clientWidth-f.clientWidth-b),S=getComputedStyle(i).scrollbarGutter==="stable both-edges"?M/2:M;S<=Dh&&(a-=S)}return{width:a,height:l,x:c,y:d}}function Hh(e,t){let o=Uo(e,!0,t==="fixed"),n=o.top+e.clientTop,r=o.left+e.clientLeft,i=Sn(e),s=e.clientWidth*i.x,a=e.clientHeight*i.y,l=r*i.x,c=n*i.y;return{width:s,height:a,x:l,y:c}}function tc(e,t,o){let n;if(t==="viewport"||t==="layoutViewport")n=Nh(e,o,t);else if(t==="document")n=Bh(Gt(e));else if(Tt(t))n=Hh(t,o);else{let r=rc(e);n={x:t.x-r.x,y:t.y-r.y,width:t.width,height:t.height}}return Ho(n)}function Vh(e,t){let o=t.get(e);if(o)return o;let n=so(e,[],!1).filter(a=>Tt(a)&&jo(a)!=="body"),r=null,i=Rt(e).position==="fixed",s=i?So(e):e;for(;Tt(s)&&!kn(s);){let a=Rt(s),l=xn(s),c=r?r.position:i?"fixed":"";!l&&(c==="fixed"||c==="absolute"&&a.position==="static")?n=n.filter(p=>p!==s):r=a,s=So(s)}return t.set(e,n),n}function jh(e){let{element:t,boundary:o,rootBoundary:n,strategy:r}=e,s=[...o==="clippingAncestors"?cr(t)?[]:Vh(t,this._c):[].concat(o),n],a=tc(t,s[0],r),l=a.top,c=a.right,d=a.bottom,p=a.left;for(let u=1;u<s.length;u++){let f=tc(t,s[u],r);l=Mt(f.top,l),c=Ut(f.right,c),d=Ut(f.bottom,d),p=Mt(f.left,p)}return{width:c-p,height:d-l,x:p,y:l}}function Uh(e){let{width:t,height:o}=nc(e);return{width:t,height:o}}function Wh(e,t,o){let n=ao(t),r=Gt(t),i=o==="fixed",s=Uo(e,!0,i,t),a={scrollLeft:0,scrollTop:0},l=Wt(0);if((n||!i)&&((jo(t)!=="body"||lr(r))&&(a=dr(t)),n)){let u=Uo(t,!0,i,t);l.x=u.x+t.clientLeft,l.y=u.y+t.clientTop}!n&&r&&(l.x=ri(r));let c=r&&!n&&!i?ic(r,a):Wt(0),d=s.left+a.scrollLeft-l.x-c.x,p=s.top+a.scrollTop-l.y-c.y;return{x:d,y:p,width:s.width,height:s.height}}function $s(e){return Rt(e).position==="static"}function oc(e,t){if(!ao(e)||Rt(e).position==="fixed")return null;if(t)return t(e);let o=e.offsetParent;return Gt(e)===o&&(o=o.ownerDocument.body),o}function sc(e,t){let o=at(e);if(cr(e))return o;if(!ao(e)){let r=So(e);for(;r&&!kn(r);){if(Tt(r)&&!$s(r))return r;r=So(r)}return o}let n=oc(e,t);for(;n&&Jl(n)&&$s(n);)n=oc(n,t);return n&&kn(n)&&$s(n)&&!xn(n)?o:n||Ql(e)||o}var qh=async function(e){let t=this.getOffsetParent||sc,o=this.getDimensions,n=await o(e.floating);return{reference:Wh(e.reference,await t(e.floating),e.strategy),floating:{x:0,y:0,width:n.width,height:n.height}}};function Gh(e){return Rt(e).direction==="rtl"}var pr={convertOffsetParentRelativeRectToViewportRelativeRect:Ih,getDocumentElement:Gt,getClippingRect:jh,getOffsetParent:sc,getElementRects:qh,getClientRects:Fh,getDimensions:Uh,getScale:Sn,isElement:Tt,isRTL:Gh};function ac(e,t){return e.x===t.x&&e.y===t.y&&e.width===t.width&&e.height===t.height}function Kh(e,t,o){let n=null,r,i=Gt(e);function s(){var d;clearTimeout(r),(d=n)==null||d.disconnect(),n=null}function a(d,p){d===void 0&&(d=!1),p===void 0&&(p=1),s();let u=e.getBoundingClientRect(),{left:f,top:h,width:b,height:M}=u;if(d||t(),!b||!M)return;let S=ar(h),O=ar(i.clientWidth-(f+b)),C=ar(i.clientHeight-(h+M)),w=ar(f),U={rootMargin:-S+"px "+-O+"px "+-C+"px "+-w+"px",threshold:Mt(0,Ut(1,p))||1},Z=!0;function B(W){let G=W[0].intersectionRatio;if(!ac(u,e.getBoundingClientRect()))return a();if(G!==p){if(!Z)return a();G?a(!1,G):r=setTimeout(()=>{a(!1,1e-7)},1e3)}Z=!1}try{n=new IntersectionObserver(B,{...U,root:i.ownerDocument})}catch{n=new IntersectionObserver(B,U)}n.observe(e)}let l=at(e),c=()=>a(o);return l.addEventListener("resize",c),a(!0),()=>{l.removeEventListener("resize",c),s()}}function lc(e,t,o,n){n===void 0&&(n={});let{ancestorScroll:r=!0,ancestorResize:i=!0,elementResize:s=typeof ResizeObserver=="function",layoutShift:a=typeof IntersectionObserver=="function",animationFrame:l=!1}=n,c=As(e),d=r||i?[...c?so(c):[],...t?so(t):[]]:[];d.forEach(S=>{r&&S.addEventListener("scroll",o),i&&S.addEventListener("resize",o)});let p=c&&a?Kh(c,o,i):null,u=-1,f=null;s&&(f=new ResizeObserver(S=>{let[O]=S;O&&O.target===c&&f&&t&&(f.unobserve(t),cancelAnimationFrame(u),u=requestAnimationFrame(()=>{var C;(C=f)==null||C.observe(t)})),o()}),c&&!l&&f.observe(c),t&&f.observe(t));let h,b=l?Uo(e):null;l&&M();function M(){let S=Uo(e);b&&!ac(b,S)&&o(),b=S,h=requestAnimationFrame(M)}return o(),()=>{var S;d.forEach(O=>{r&&O.removeEventListener("scroll",o),i&&O.removeEventListener("resize",o)}),p?.(),(S=f)==null||S.disconnect(),f=null,l&&cancelAnimationFrame(h)}}var cc=Gl;var dc=Kl,pc=ql,Ms=Xl;var uc=Wl;var hc=(e,t,o)=>{let n=new Map,r=o??{},i={...pr,...r.platform,_c:n};return Ul(e,t,{...r,platform:i})};function mc(e){return Xh(e)}function Ts(e){return e.assignedSlot?e.assignedSlot:e.parentNode instanceof ShadowRoot?e.parentNode.host:e.parentNode}function Xh(e){for(let t=e;t;t=Ts(t))if(t instanceof Element&&getComputedStyle(t).display==="none")return null;for(let t=Ts(e);t;t=Ts(t)){if(!(t instanceof Element))continue;let o=getComputedStyle(t);if(o.display!=="contents"&&(o.position!=="static"||xn(o)||t.tagName==="BODY"))return t}return null}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function fc(e){return e!==null&&typeof e=="object"&&"getBoundingClientRect"in e&&("contextElement"in e?e instanceof Element:!0)}var Zh=!!globalThis?.HTMLElement?.prototype.hasOwnProperty("popover"),ke=class extends Ee{constructor(){super(...arguments),this.localize=new je(this),this.SUPPORTS_POPOVER=!1,this.active=!1,this.placement="top",this.boundary="viewport",this.distance=0,this.skidding=0,this.arrow=!1,this.arrowPlacement="anchor",this.arrowPadding=10,this.flip=!1,this.flipFallbackPlacements="",this.flipFallbackStrategy="best-fit",this.flipPadding=0,this.shift=!1,this.shiftPadding=0,this.autoSizePadding=0,this.hoverBridge=!1,this.updateHoverBridge=()=>{if(this.hoverBridge&&this.anchorEl&&this.popup){let e=this.anchorEl.getBoundingClientRect(),t=this.popup.getBoundingClientRect(),o=this.placement.includes("top")||this.placement.includes("bottom"),n=0,r=0,i=0,s=0,a=0,l=0,c=0,d=0;o?e.top<t.top?(n=e.left,r=e.bottom,i=e.right,s=e.bottom,a=t.left,l=t.top,c=t.right,d=t.top):(n=t.left,r=t.bottom,i=t.right,s=t.bottom,a=e.left,l=e.top,c=e.right,d=e.top):e.left<t.left?(n=e.right,r=e.top,i=t.left,s=t.top,a=e.right,l=e.bottom,c=t.left,d=t.bottom):(n=t.right,r=t.top,i=e.left,s=e.top,a=t.right,l=t.bottom,c=e.left,d=e.bottom),this.style.setProperty("--hover-bridge-top-left-x",`${n}px`),this.style.setProperty("--hover-bridge-top-left-y",`${r}px`),this.style.setProperty("--hover-bridge-top-right-x",`${i}px`),this.style.setProperty("--hover-bridge-top-right-y",`${s}px`),this.style.setProperty("--hover-bridge-bottom-left-x",`${a}px`),this.style.setProperty("--hover-bridge-bottom-left-y",`${l}px`),this.style.setProperty("--hover-bridge-bottom-right-x",`${c}px`),this.style.setProperty("--hover-bridge-bottom-right-y",`${d}px`)}}}async connectedCallback(){super.connectedCallback(),await this.updateComplete,this.SUPPORTS_POPOVER=Zh,this.start()}disconnectedCallback(){super.disconnectedCallback(),this.stop()}async updated(e){super.updated(e),e.has("active")&&(this.active?this.start():this.stop()),e.has("anchor")&&this.handleAnchorChange(),this.active&&(await this.updateComplete,this.reposition())}async handleAnchorChange(){if(await this.stop(),this.anchor&&typeof this.anchor=="string"){let e=this.getRootNode();this.anchorEl=e.getElementById(this.anchor)}else this.anchor instanceof Element||fc(this.anchor)?this.anchorEl=this.anchor:this.anchorEl=this.querySelector('[slot="anchor"]');this.anchorEl instanceof HTMLSlotElement&&(this.anchorEl=this.anchorEl.assignedElements({flatten:!0})[0]),this.anchorEl&&this.start()}start(){if(!this.anchorEl||!this.active||!this.isConnected)return;this.cleanup?.(),this.cleanup=void 0,this.popup?.showPopover?.();let e=lc(this.anchorEl,this.popup,()=>{this.reposition()});if(!this.active||!this.isConnected){e();return}this.cleanup=e}async stop(){return new Promise(e=>{this.popup?.hidePopover?.(),this.cleanup?(this.cleanup(),this.cleanup=void 0,this.removeAttribute("data-current-placement"),this.style.removeProperty("--auto-size-available-width"),this.style.removeProperty("--auto-size-available-height"),requestAnimationFrame(()=>e())):e()})}reposition(){if(!this.active||!this.anchorEl||!this.popup)return;let e=[cc({mainAxis:this.distance,crossAxis:this.skidding})];this.sync?e.push(Ms({apply:({rects:n})=>{let r=this.sync==="width"||this.sync==="both",i=this.sync==="height"||this.sync==="both";this.popup.style.width=r?`${n.reference.width}px`:"",this.popup.style.height=i?`${n.reference.height}px`:""}})):(this.popup.style.width="",this.popup.style.height="");let t;this.SUPPORTS_POPOVER&&!fc(this.anchor)&&this.boundary==="scroll"&&(t=so(this.anchorEl).filter(n=>n instanceof Element)),this.flip&&e.push(pc({boundary:this.flipBoundary||t,fallbackPlacements:this.flipFallbackPlacements,fallbackStrategy:this.flipFallbackStrategy==="best-fit"?"bestFit":"initialPlacement",padding:this.flipPadding})),this.shift&&e.push(dc({boundary:this.shiftBoundary||t,padding:this.shiftPadding})),this.autoSize?e.push(Ms({boundary:this.autoSizeBoundary||t,padding:this.autoSizePadding,apply:({availableWidth:n,availableHeight:r})=>{this.autoSize==="vertical"||this.autoSize==="both"?this.style.setProperty("--auto-size-available-height",`${r}px`):this.style.removeProperty("--auto-size-available-height"),this.autoSize==="horizontal"||this.autoSize==="both"?this.style.setProperty("--auto-size-available-width",`${n}px`):this.style.removeProperty("--auto-size-available-width")}})):(this.style.removeProperty("--auto-size-available-width"),this.style.removeProperty("--auto-size-available-height")),this.arrow&&e.push(uc({element:this.arrowEl,padding:this.arrowPadding}));let o=this.SUPPORTS_POPOVER?n=>pr.getOffsetParent(n,mc):pr.getOffsetParent;hc(this.anchorEl,this.popup,{placement:this.placement,middleware:e,strategy:this.SUPPORTS_POPOVER?"absolute":"fixed",platform:{...pr,getOffsetParent:o}}).then(({x:n,y:r,middlewareData:i,placement:s})=>{let a=this.localize.dir()==="rtl",l={top:"bottom",right:"left",bottom:"top",left:"right"}[s.split("-")[0]];if(this.setAttribute("data-current-placement",s),Object.assign(this.popup.style,{left:`${n}px`,top:`${r}px`}),this.arrow){let c=i.arrow.x,d=i.arrow.y,p="",u="",f="",h="";if(this.arrowPlacement==="start"){let b=typeof c=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"";p=typeof d=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"",u=a?b:"",h=a?"":b}else if(this.arrowPlacement==="end"){let b=typeof c=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"";u=a?"":b,h=a?b:"",f=typeof d=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:""}else this.arrowPlacement==="center"?(h=typeof c=="number"?"calc(50% - var(--arrow-size-diagonal))":"",p=typeof d=="number"?"calc(50% - var(--arrow-size-diagonal))":""):(h=typeof c=="number"?`${c}px`:"",p=typeof d=="number"?`${d}px`:"");Object.assign(this.arrowEl.style,{top:p,right:u,bottom:f,left:h,[l]:"calc(var(--arrow-base-offset) - var(--arrow-size-diagonal))"})}}),requestAnimationFrame(()=>this.updateHoverBridge()),this.dispatchEvent(new zl)}render(){return Q`
      <slot name="anchor" @slotchange=${this.handleAnchorChange}></slot>

      <span
        part="hover-bridge"
        class=${$e({"popup-hover-bridge":!0,"popup-hover-bridge-visible":this.hoverBridge&&this.active})}
      ></span>

      <div
        popover="manual"
        part="popup"
        class=${$e({popup:!0,"popup-active":this.active,"popup-fixed":!this.SUPPORTS_POPOVER,"popup-has-arrow":this.arrow})}
      >
        <slot></slot>
        ${this.arrow?Q`<div part="arrow" class="arrow" role="presentation"></div>`:""}
      </div>
    `}};ke.css=Il;m([ne(".popup")],ke.prototype,"popup",2);m([ne(".arrow")],ke.prototype,"arrowEl",2);m([x({attribute:!1,type:Boolean})],ke.prototype,"SUPPORTS_POPOVER",2);m([x()],ke.prototype,"anchor",2);m([x({type:Boolean,reflect:!0})],ke.prototype,"active",2);m([x({reflect:!0})],ke.prototype,"placement",2);m([x()],ke.prototype,"boundary",2);m([x({type:Number})],ke.prototype,"distance",2);m([x({type:Number})],ke.prototype,"skidding",2);m([x({type:Boolean})],ke.prototype,"arrow",2);m([x({attribute:"arrow-placement"})],ke.prototype,"arrowPlacement",2);m([x({attribute:"arrow-padding",type:Number})],ke.prototype,"arrowPadding",2);m([x({type:Boolean})],ke.prototype,"flip",2);m([x({attribute:"flip-fallback-placements",converter:{fromAttribute:e=>e.split(" ").map(t=>t.trim()).filter(t=>t!==""),toAttribute:e=>e.join(" ")}})],ke.prototype,"flipFallbackPlacements",2);m([x({attribute:"flip-fallback-strategy"})],ke.prototype,"flipFallbackStrategy",2);m([x({type:Object})],ke.prototype,"flipBoundary",2);m([x({attribute:"flip-padding",type:Number})],ke.prototype,"flipPadding",2);m([x({type:Boolean})],ke.prototype,"shift",2);m([x({type:Object})],ke.prototype,"shiftBoundary",2);m([x({attribute:"shift-padding",type:Number})],ke.prototype,"shiftPadding",2);m([x({attribute:"auto-size"})],ke.prototype,"autoSize",2);m([x()],ke.prototype,"sync",2);m([x({type:Object})],ke.prototype,"autoSizeBoundary",2);m([x({attribute:"auto-size-padding",type:Number})],ke.prototype,"autoSizePadding",2);m([x({attribute:"hover-bridge",type:Boolean})],ke.prototype,"hoverBridge",2);ke=m([xe("wa-popup")],ke);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var gc=re`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Kt=class extends Ee{constructor(){super(...arguments),this.disableRole=!1,this.hasOutlined=!1,this.label="",this.orientation="horizontal"}handleLabelChange(){this.internals&&(this.internals.role=this.disableRole?"presentation":"group",this.internals.ariaLabel=this.disableRole?null:this.label||null)}handleFocus(e){ii(e.target)?.classList.add("button-focus")}handleBlur(e){ii(e.target)?.classList.remove("button-focus")}handleMouseOver(e){ii(e.target)?.classList.add("button-hover")}handleMouseOut(e){ii(e.target)?.classList.remove("button-hover")}render(){return Q`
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
    `}};Kt.css=[gc];m([ne("slot")],Kt.prototype,"defaultSlot",2);m([Pe()],Kt.prototype,"disableRole",2);m([Pe()],Kt.prototype,"hasOutlined",2);m([x()],Kt.prototype,"label",2);m([x({reflect:!0})],Kt.prototype,"orientation",2);m([ie(["label","disableRole"])],Kt.prototype,"handleLabelChange",1);Kt=m([xe("wa-button-group")],Kt);function ii(e){let t="wa-button, wa-radio-button";return e.closest(t)??e.querySelector(t)}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var bc=re`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Qe=class extends Ee{constructor(){super(...arguments),this.localize=new je(this),this.animationGeneration=0,this.isAnimating=!1,this.open=!1,this.disabled=!1,this.appearance="outlined",this.iconPlacement="end"}disconnectedCallback(){super.disconnectedCallback(),this.detailsObserver?.disconnect()}firstUpdated(e){super.firstUpdated(e),this.body.style.height=this.open?"auto":"0",this.open&&(this.details.open=!0),this.detailsObserver=new MutationObserver(t=>{for(let o of t)o.type==="attributes"&&o.attributeName==="open"&&(this.details.open?this.show():this.hide())}),this.detailsObserver.observe(this.details,{attributes:!0})}updated(e){e.has("isAnimating")&&this.customStates.set("animating",this.isAnimating)}handleSummaryClick(e){e.composedPath().some(n=>{if(!(n instanceof HTMLElement))return!1;let r=n.tagName?.toLowerCase();return["a","button","input","textarea","select"].includes(r)?!0:n instanceof qe?!("disabled"in n)||!n.disabled:!1})||(e.preventDefault(),this.disabled||(this.open?this.hide():this.show(),this.header.focus()))}handleSummaryKeyDown(e){(e.key==="Enter"||e.key===" ")&&(e.preventDefault(),this.open?this.hide():this.show()),(e.key==="ArrowUp"||e.key==="ArrowLeft")&&(e.preventDefault(),this.hide()),(e.key==="ArrowDown"||e.key==="ArrowRight")&&(e.preventDefault(),this.show())}closeOthersWithSameName(){if(!this.name)return;this.getRootNode().querySelectorAll(`wa-details[name="${this.name}"]`).forEach(o=>{o!==this&&o.open&&(o.open=!1)})}async handleOpenChange(){this.animationGeneration++;let e=this.animationGeneration;if(this.open){this.details.open=!0;let t=new fn;if(this.dispatchEvent(t),t.defaultPrevented){this.open=!1,this.details.open=!1;return}this.closeOthersWithSameName(),this.isAnimating=!0;let o=ks(getComputedStyle(this.body).getPropertyValue("--show-duration")),n=getComputedStyle(this.body).getPropertyValue("--wa-transition-easing")||"ease";if(await xs(this.body,[{height:"0",opacity:"0"},{height:`${this.body.scrollHeight}px`,opacity:"1"}],{duration:o,easing:n}),this.animationGeneration!==e)return;this.body.style.height="auto",this.isAnimating=!1,this.dispatchEvent(new wn)}else{let t=new gn;if(this.dispatchEvent(t),t.defaultPrevented){this.details.open=!0,this.open=!0;return}this.isAnimating=!0;let o=ks(getComputedStyle(this.body).getPropertyValue("--hide-duration")),n=getComputedStyle(this.body).getPropertyValue("--wa-transition-easing")||"ease";if(await xs(this.body,[{height:`${this.body.scrollHeight}px`,opacity:"1"},{height:"0",opacity:"0"}],{duration:o,easing:n}),this.animationGeneration!==e)return;this.body.style.height="0",this.isAnimating=!1,this.details.open=!1,this.dispatchEvent(new bn)}}async show(){if(!(this.open||this.disabled))return this.open=!0,ro(this,"wa-after-show")}async hide(){if(!(!this.open||this.disabled))return this.open=!1,ro(this,"wa-after-hide")}render(){let e=this.hasUpdated?this.localize.dir()==="rtl":this.dir==="rtl";return Q`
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
          class=${$e({body:!0,animating:this.isAnimating})}
          role="region"
          aria-labelledby="header"
        >
          <slot part="content" id="content" class="content"></slot>
        </div>
      </details>
    `}};Qe.css=bc;m([ne("details")],Qe.prototype,"details",2);m([ne("summary")],Qe.prototype,"header",2);m([ne(".body")],Qe.prototype,"body",2);m([ne(".expand-icon-slot")],Qe.prototype,"expandIconSlot",2);m([Pe()],Qe.prototype,"isAnimating",2);m([x({type:Boolean,reflect:!0})],Qe.prototype,"open",2);m([x()],Qe.prototype,"summary",2);m([x({reflect:!0})],Qe.prototype,"name",2);m([x({type:Boolean,reflect:!0})],Qe.prototype,"disabled",2);m([x({reflect:!0})],Qe.prototype,"appearance",2);m([x({attribute:"icon-placement",reflect:!0})],Qe.prototype,"iconPlacement",2);m([ie("open",{waitUntilFirstUpdate:!0})],Qe.prototype,"handleOpenChange",1);Qe=m([xe("wa-details")],Qe);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var wc=re`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function*Rs(e=document.activeElement){e!=null&&(yield e,"shadowRoot"in e&&e.shadowRoot&&e.shadowRoot.mode!=="closed"&&(yield*Rs(e.shadowRoot.activeElement)))}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function vc(e,t){let o=e.metaKey||e.ctrlKey||e.shiftKey||e.altKey;e.key==="Enter"&&!o&&setTimeout(()=>{!e.defaultPrevented&&!e.isComposing&&em(t)})}var Yh=new Map([["input",!0],["wa-input",!0],["wa-tag-input",!0],["wa-number-input",!0],["wa-otp-input",!0],["wa-slider",!0]]),Jh=new Map([["button",!1],["checkbox",!1],["color",!1],["date",!1],["datetime-local",!1],["email",!0],["file",!1],["hidden",!1],["image",!1],["month",!1],["number",!0],["password",!0],["radio",!1],["range",!1],["reset",!0],["search",!0],["submit",!1],["tel",!0],["text",!0],["time",!1],["url",!0],["week",!1]]),Qh=e=>{let t=e?.localName;if(!t||!!!Yh.get(t))return!1;if(t!=="input"&&t!=="wa-input")return!0;let n=e.type;return!!Jh.get(n)};function em(e){let t=null;if("form"in e&&(t=e.form),!t&&"getForm"in e&&(t=e.getForm()),!t)return;let o=Array.from(t.elements),n=o.find(r=>r.type==="submit");if(n){if(n.matches(":disabled"))return;["input","button"].includes(n.localName)?t.requestSubmit(n):n.click();return}o.filter(Qh).length===1&&t.requestSubmit(null)}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function tm(e,t){try{e.setPointerCapture(t.pointerId)}catch{}}var _s=typeof window<"u"&&"ontouchstart"in window,ur=class{constructor(e,t){this.isActive=!1,this.isDragging=!1,this.handleDragStart=o=>{let n="touches"in o?o.touches[0].clientX:o.clientX,r="touches"in o?o.touches[0].clientY:o.clientY;this.isDragging||!_s&&o.buttons>1||(this.isDragging=!0,o instanceof PointerEvent&&tm(this.element,o),document.addEventListener("pointerup",this.handleDragStop),document.addEventListener("pointermove",this.handleDragMove),document.addEventListener("pointercancel",this.handleDragStop),document.addEventListener("touchend",this.handleDragStop),document.addEventListener("touchmove",this.handleDragMove),document.addEventListener("touchcancel",this.handleDragStop),this.options.start(n,r))},this.handleDragStop=o=>{let n="changedTouches"in o?o.changedTouches[0].clientX:o.clientX,r="changedTouches"in o?o.changedTouches[0].clientY:o.clientY;this.isDragging=!1,document.removeEventListener("pointerup",this.handleDragStop),document.removeEventListener("pointermove",this.handleDragMove),document.removeEventListener("pointercancel",this.handleDragStop),document.removeEventListener("touchend",this.handleDragStop),document.removeEventListener("touchmove",this.handleDragMove),document.removeEventListener("touchcancel",this.handleDragStop),this.options.stop(n,r)},this.handleDragMove=o=>{let n="touches"in o?o.touches[0].clientX:o.clientX,r="touches"in o?o.touches[0].clientY:o.clientY;window.getSelection()?.removeAllRanges(),this.options.move(n,r)},this.element=e,this.options={start:()=>{},stop:()=>{},move:()=>{},...t},this.start()}start(){this.isActive||(this.element.addEventListener("pointerdown",this.handleDragStart),_s&&this.element.addEventListener("touchstart",this.handleDragStart),this.isActive=!0)}stop(){document.removeEventListener("pointerup",this.handleDragStop),document.removeEventListener("pointermove",this.handleDragMove),document.removeEventListener("pointercancel",this.handleDragStop),document.removeEventListener("touchend",this.handleDragStop),document.removeEventListener("touchmove",this.handleDragMove),document.removeEventListener("touchcancel",this.handleDragStop),this.element.removeEventListener("pointerdown",this.handleDragStart),_s&&this.element.removeEventListener("touchstart",this.handleDragStart),this.isActive=!1,this.isDragging=!1}toggle(e){(e!==void 0?e:!this.isActive)?this.start():this.stop()}};var yc="useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict";var xc=(e=21)=>{let t="",o=crypto.getRandomValues(new Uint8Array(e|=0));for(;e--;)t+=yc[o[e]&63];return t};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function bt(e,t,o){let n=r=>Object.is(r,-0)?0:r;return e<t?n(t):e>o?n(o):n(e)}function kc(e=""){return`${e}${xc()}`}/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Sc="important",om=" !"+Sc,Wo=wo(class extends Ht{constructor(e){if(super(e),e.type!==ft.ATTRIBUTE||e.name!=="style"||e.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(e){return Object.keys(e).reduce((t,o)=>{let n=e[o];return n==null?t:t+`${o=o.includes("-")?o:o.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${n};`},"")}update(e,[t]){let{style:o}=e.element;if(this.ft===void 0)return this.ft=new Set(Object.keys(t)),this.render(t);for(let n of this.ft)t[n]==null&&(this.ft.delete(n),n.includes("-")?o.removeProperty(n):o[n]=null);for(let n in t){let r=t[n];if(r!=null){this.ft.add(n);let i=typeof r=="string"&&r.endsWith(om);n.includes("-")||i?o.setProperty(n,i?r.slice(0,-11):r,i?Sc:""):o[n]=r}}return Xe}});/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Os(e,t,o){let n=(e-t)/o;return Math.abs(n-Math.round(n))>1e-9}var nm=()=>({observedAttributes:["min","max","step"],checkValidity(e){let t={message:"",isValid:!0,invalidKeys:[]},o=(n,r,i,s)=>{if(typeof document>"u")return"";let a=document.createElement("input");return a.type="range",a.min=String(r),a.max=String(i),a.step=String(s),a.value=String(n),a.checkValidity(),a.validationMessage};if(e.isRange){let n=e.minValue,r=e.maxValue;if(n<e.min)return t.isValid=!1,t.invalidKeys.push("rangeUnderflow"),t.message=o(n,e.min,e.max,e.step)||`Value must be greater than or equal to ${e.min}.`,t;if(r>e.max)return t.isValid=!1,t.invalidKeys.push("rangeOverflow"),t.message=o(r,e.min,e.max,e.step)||`Value must be less than or equal to ${e.max}.`,t;if(e.step&&e.step!==1){let i=Os(n,e.min,e.step),s=Os(r,e.min,e.step);if(i||s){t.isValid=!1,t.invalidKeys.push("stepMismatch");let a=i?n:r;return t.message=o(a,e.min,e.max,e.step)||`Value must be a multiple of ${e.step}.`,t}}}else{let n=e.value;if(n<e.min)return t.isValid=!1,t.invalidKeys.push("rangeUnderflow"),t.message=o(n,e.min,e.max,e.step)||`Value must be greater than or equal to ${e.min}.`,t;if(n>e.max)return t.isValid=!1,t.invalidKeys.push("rangeOverflow"),t.message=o(n,e.min,e.max,e.step)||`Value must be less than or equal to ${e.max}.`,t;if(e.step&&e.step!==1&&Os(n,e.min,e.step))return t.isValid=!1,t.invalidKeys.push("stepMismatch"),t.message=o(n,e.min,e.max,e.step)||`Value must be a multiple of ${e.step}.`,t}return t}}),ae=class extends qe{constructor(){super(...arguments),this.draggableThumbMin=null,this.draggableThumbMax=null,this.hasSlotController=new yo(this,"hint","label"),this.localize=new je(this),this.activeThumb=null,this.lastTrackPosition=null,this.label="",this.hint="",this.minValue=0,this.maxValue=50,this.defaultValue=this.getAttribute("value")==null?this.minValue:Number(this.getAttribute("value")),this._value=null,this.range=!1,this.disabled=!1,this.readonly=!1,this.orientation="horizontal",this.size="m",this.min=0,this.max=100,this.step=1,this.tooltipDistance=8,this.tooltipPlacement="top",this.withMarkers=!1,this.withTooltip=!1,this.withLabel=!1,this.withHint=!1}static get validators(){return[...super.validators,nm()]}get focusableAnchor(){return this.isRange?this.thumbMin||this.slider:this.slider}get validationTarget(){return this.focusableAnchor}get value(){if(this.valueHasChanged){let t=this._value??this.minValue??0;return bt(t,this.min,this.max)}let e=this._value??this.defaultValue;return bt(e,this.min,this.max)}set value(e){e=Number(e)??this.minValue,this._value!==e&&(this.valueHasChanged=!0,this._value=e)}get isRange(){return this.range}handleSizeChange(){Vt(this.localName,this.size)}firstUpdated(e){super.firstUpdated(e),this.isRange?(this.draggableThumbMin=new ur(this.thumbMin,{start:()=>{this.activeThumb="min",this.trackBoundingClientRect=this.track.getBoundingClientRect(),this.valueWhenDraggingStarted=this.minValue,this.customStates.set("dragging",!0),this.showRangeTooltips()},move:(t,o)=>{this.setThumbValueFromCoordinates(t,o,"min")},stop:()=>{this.minValue!==this.valueWhenDraggingStarted&&(this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0),this.hideRangeTooltips(),this.customStates.set("dragging",!1),this.valueWhenDraggingStarted=void 0,this.activeThumb=null}}),this.draggableThumbMax=new ur(this.thumbMax,{start:()=>{this.activeThumb="max",this.trackBoundingClientRect=this.track.getBoundingClientRect(),this.valueWhenDraggingStarted=this.maxValue,this.customStates.set("dragging",!0),this.showRangeTooltips()},move:(t,o)=>{this.setThumbValueFromCoordinates(t,o,"max")},stop:()=>{this.maxValue!==this.valueWhenDraggingStarted&&(this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0),this.hideRangeTooltips(),this.customStates.set("dragging",!1),this.valueWhenDraggingStarted=void 0,this.activeThumb=null}}),this.draggableTrack=new ur(this.track,{start:(t,o)=>{if(this.trackBoundingClientRect=this.track.getBoundingClientRect(),this.activeThumb)this.valueWhenDraggingStarted=this.activeThumb==="min"?this.minValue:this.maxValue;else{let n=this.getValueFromCoordinates(t,o),r=Math.abs(n-this.minValue),i=Math.abs(n-this.maxValue);if(r===i)if(n>this.maxValue)this.activeThumb="max";else if(n<this.minValue)this.activeThumb="min";else{let s=this.localize.dir()==="rtl",a=this.orientation==="vertical",l=a?o:t,c=this.lastTrackPosition||l;this.lastTrackPosition=l;let d=l>c!==s&&!a||l<c&&a;this.activeThumb=d?"max":"min"}else this.activeThumb=r<=i?"min":"max";this.valueWhenDraggingStarted=this.activeThumb==="min"?this.minValue:this.maxValue}this.customStates.set("dragging",!0),this.setThumbValueFromCoordinates(t,o,this.activeThumb),this.showRangeTooltips()},move:(t,o)=>{this.activeThumb&&this.setThumbValueFromCoordinates(t,o,this.activeThumb)},stop:()=>{this.activeThumb&&(this.activeThumb==="min"?this.minValue:this.maxValue)!==this.valueWhenDraggingStarted&&(this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0),this.hideRangeTooltips(),this.customStates.set("dragging",!1),this.valueWhenDraggingStarted=void 0,this.activeThumb=null}})):this.draggableTrack=new ur(this.slider,{start:(t,o)=>{this.trackBoundingClientRect=this.track.getBoundingClientRect(),this.valueWhenDraggingStarted=this.value,this.customStates.set("dragging",!0),this.setValueFromCoordinates(t,o),this.showTooltip()},move:(t,o)=>{this.setValueFromCoordinates(t,o)},stop:()=>{this.value!==this.valueWhenDraggingStarted&&(this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0),this.hideTooltip(),this.customStates.set("dragging",!1),this.valueWhenDraggingStarted=void 0}})}willUpdate(e){this.isRange&&(e.has("minValue")||e.has("maxValue")||e.has("min")||e.has("max"))&&(this.minValue=bt(this.minValue,this.min,this.maxValue),this.maxValue=bt(this.maxValue,this.minValue,this.max)),super.willUpdate(e)}updated(e){if(this.isRange&&(e.has("minValue")||e.has("maxValue"))&&this.updateFormValue(),e.has("disabled")||e.has("readonly")){let t=!(this.disabled||this.readonly);this.isRange&&(this.draggableThumbMin&&this.draggableThumbMin.toggle(t),this.draggableThumbMax&&this.draggableThumbMax.toggle(t)),this.draggableTrack&&this.draggableTrack.toggle(t)}super.updated(e)}formDisabledCallback(e){this.disabled=e}formResetCallback(){this.isRange?(this.minValue=parseFloat(this.getAttribute("min-value")??String(this.min)),this.maxValue=parseFloat(this.getAttribute("max-value")??String(this.max))):(this._value=null,this.defaultValue=this.defaultValue??parseFloat(this.getAttribute("value")??String(this.min))),this.valueHasChanged=!1,this.hasInteracted=!1,super.formResetCallback()}clampAndRoundToStep(e){let t=Number(this.step),o=Number(this.min),n=Number(this.max);e=Math.round((e-o)/t)*t+o,e=bt(e,o,n);let r=i=>(String(i).split(".")[1]||"").replace(/0+$/g,"").length;return parseFloat(e.toFixed(Math.max(r(t),r(o))))}getPercentageFromValue(e){return(e-this.min)/(this.max-this.min)*100}getValueFromCoordinates(e,t){let o=this.localize.dir()==="rtl",n=this.orientation==="vertical",{top:r,right:i,bottom:s,left:a,height:l,width:c}=this.trackBoundingClientRect,d=n?t:e,p=n?{start:r,end:s,size:l}:{start:a,end:i,size:c},f=(n||o?p.end-d:d-p.start)/p.size;return this.clampAndRoundToStep(this.min+(this.max-this.min)*f)}handleBlur(){this.isRange?requestAnimationFrame(()=>{let e=this.shadowRoot?.activeElement;e===this.thumbMin||e===this.thumbMax||this.hideRangeTooltips()}):this.hideTooltip(),this.customStates.set("focused",!1),this.dispatchEvent(new FocusEvent("blur",{bubbles:!0,composed:!0}))}handleFocus(e){let t=e.target;this.isRange?(t===this.thumbMin?this.activeThumb="min":t===this.thumbMax&&(this.activeThumb="max"),this.showRangeTooltips()):this.showTooltip(),this.customStates.set("focused",!0),this.dispatchEvent(new FocusEvent("focus",{bubbles:!0,composed:!0}))}handleKeyDown(e){let t=this.localize.dir()==="rtl",o=e.target;if(this.disabled||this.readonly||this.isRange&&(o===this.thumbMin?this.activeThumb="min":o===this.thumbMax&&(this.activeThumb="max"),!this.activeThumb))return;let n=this.isRange?this.activeThumb==="min"?this.minValue:this.maxValue:this.value,r=n;switch(e.key){case"ArrowUp":case(t?"ArrowLeft":"ArrowRight"):e.preventDefault(),r=this.clampAndRoundToStep(n+this.step);break;case"ArrowDown":case(t?"ArrowRight":"ArrowLeft"):e.preventDefault(),r=this.clampAndRoundToStep(n-this.step);break;case"Home":e.preventDefault(),r=this.isRange&&this.activeThumb==="min"?this.min:this.isRange?this.minValue:this.min;break;case"End":e.preventDefault(),r=this.isRange&&this.activeThumb==="max"?this.max:this.isRange?this.maxValue:this.max;break;case"PageUp":e.preventDefault();let i=Math.max(n+(this.max-this.min)/10,n+this.step);r=this.clampAndRoundToStep(i);break;case"PageDown":e.preventDefault();let s=Math.min(n-(this.max-this.min)/10,n-this.step);r=this.clampAndRoundToStep(s);break;case"Enter":vc(e,this);return}r!==n&&(this.isRange?(this.activeThumb==="min"?r>this.maxValue?(this.maxValue=r,this.minValue=r):this.minValue=Math.max(this.min,r):r<this.minValue?(this.minValue=r,this.maxValue=r):this.maxValue=Math.min(this.max,r),this.updateFormValue()):this.value=bt(r,this.min,this.max),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0)}handleLabelPointerDown(e){e.preventDefault(),this.disabled||(this.isRange?this.thumbMin?.focus():this.slider.focus())}setValueFromCoordinates(e,t){let o=this.value;this.value=this.getValueFromCoordinates(e,t),this.value!==o&&this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))})}setThumbValueFromCoordinates(e,t,o){let n=this.getValueFromCoordinates(e,t),r=o==="min"?this.minValue:this.maxValue;o==="min"?n>this.maxValue?(this.maxValue=n,this.minValue=n):this.minValue=Math.max(this.min,n):n<this.minValue?(this.minValue=n,this.maxValue=n):this.maxValue=Math.min(this.max,n),r!==(o==="min"?this.minValue:this.maxValue)&&(this.updateFormValue(),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))}))}showTooltip(){this.withTooltip&&this.tooltip&&(this.tooltip.open=!0)}hideTooltip(){this.withTooltip&&this.tooltip&&(this.tooltip.open=!1)}showRangeTooltips(){if(!this.withTooltip)return;let e=this.shadowRoot?.getElementById("tooltip-thumb-min"),t=this.shadowRoot?.getElementById("tooltip-thumb-max");this.activeThumb==="min"?(e&&(e.open=!0),t&&(t.open=!1)):this.activeThumb==="max"&&(t&&(t.open=!0),e&&(e.open=!1))}hideRangeTooltips(){if(!this.withTooltip)return;let e=this.shadowRoot?.getElementById("tooltip-thumb-min"),t=this.shadowRoot?.getElementById("tooltip-thumb-max");e&&(e.open=!1),t&&(t.open=!1)}updateFormValue(e){if(this.isRange){let t=new FormData;t.append(this.name||"",String(this.minValue)),t.append(this.name||"",String(this.maxValue)),this.setValue(t,t);return}super.updateFormValue(e)}focus(){this.isRange?this.thumbMin?.focus():this.slider.focus()}blur(){if(this.isRange){for(let e of Rs())if(e===this.thumbMin){this.thumbMin.blur();break}else if(e===this.thumbMax){this.thumbMax.blur();break}}else this.slider.blur()}stepDown(){if(this.isRange){let e=this.clampAndRoundToStep(this.minValue-this.step);this.minValue=bt(e,this.min,this.maxValue),this.updateFormValue()}else{let e=this.clampAndRoundToStep(this.value-this.step);this.value=e}}stepUp(){if(this.isRange){let e=this.clampAndRoundToStep(this.maxValue+this.step);this.maxValue=bt(e,this.minValue,this.max),this.updateFormValue()}else{let e=this.clampAndRoundToStep(this.value+this.step);this.value=e}}render(){let e=this.hasSlotController.test("label","withLabel"),t=this.hasSlotController.test("hint","withHint"),o=this.label?!0:!!e,n=this.hint?!0:!!t,r=this.hasSlotController.test("reference"),i=$e({xs:this.size==="xs",s:this.size==="s"||this.size==="small",m:this.size==="m"||this.size==="medium",l:this.size==="l"||this.size==="large",xl:this.size==="xl",small:this.size==="small"||this.size==="s",medium:this.size==="medium"||this.size==="m",large:this.size==="large"||this.size==="l",horizontal:this.orientation==="horizontal",vertical:this.orientation==="vertical",disabled:this.disabled}),s=[];if(this.withMarkers)for(let u=this.min;u<=this.max;u+=this.step)s.push(this.getPercentageFromValue(u));let a=Q`
      <label
        id="label"
        part="label"
        for=${this.isRange?"thumb-min":"text-box"}
        class=${$e({vh:!o,"has-label":o})}
        @pointerdown=${this.handleLabelPointerDown}
      >
        <slot name="label">${this.label}</slot>
      </label>
    `,l=Q`
      <div
        id="hint"
        part="hint"
        class=${$e({"has-slotted":n})}
      >
        <slot name="hint">${this.hint}</slot>
      </div>
    `,c=this.withMarkers?Q`
          <div id="markers" part="markers">
            ${s.map(u=>Q`<span part="marker" class="marker" style=${Wo({"--position":`${u}%`})}></span>`)}
          </div>
        `:"",d=r?Q`
          <div id="references" part="references" aria-hidden="true">
            <slot name="reference"></slot>
          </div>
        `:"",p=(u,f)=>this.withTooltip?Q`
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
                ${typeof this.valueFormatter=="function"?this.valueFormatter(f):this.localize.number(f)}
              </span>
            </wa-tooltip>
          `:"";if(this.isRange){let u=bt(this.getPercentageFromValue(this.minValue),0,100),f=bt(this.getPercentageFromValue(this.maxValue),0,100);return Q`
        ${a}

        <div id="slider" part="slider" class=${i}>
          <div id="track" part="track">
            <div
              id="indicator"
              part="indicator"
              style=${Wo({"--start":`${Math.min(u,f)}%`,"--end":`${Math.max(u,f)}%`})}
            ></div>

            ${c}

            <span
              id="thumb-min"
              part="thumb thumb-min"
              style=${Wo({"--position":`${u}%`})}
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
              style=${Wo({"--position":`${f}%`})}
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
      `}else{let u=bt(this.getPercentageFromValue(this.value),0,100),f=bt(this.getPercentageFromValue(typeof this.indicatorOffset=="number"?this.indicatorOffset:this.min),0,100);return Q`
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
              style=${Wo({"--start":`${f}%`,"--end":`${u}%`})}
            ></div>

            ${c}
            <span id="thumb" part="thumb" style=${Wo({"--position":`${u}%`})}></span>
          </div>

          ${d} ${l}
        </div>

        ${p("thumb",this.value)}
      `}}};ae.formAssociated=!0;ae.observeSlots=!0;ae.css=[jt,mn,wc];m([ne("#slider")],ae.prototype,"slider",2);m([ne("#thumb")],ae.prototype,"thumb",2);m([ne("#thumb-min")],ae.prototype,"thumbMin",2);m([ne("#thumb-max")],ae.prototype,"thumbMax",2);m([ne("#track")],ae.prototype,"track",2);m([ne("#tooltip")],ae.prototype,"tooltip",2);m([x()],ae.prototype,"label",2);m([x({attribute:"hint"})],ae.prototype,"hint",2);m([x({reflect:!0})],ae.prototype,"name",2);m([x({type:Number,attribute:"min-value"})],ae.prototype,"minValue",2);m([x({type:Number,attribute:"max-value"})],ae.prototype,"maxValue",2);m([x({attribute:"value",reflect:!0,type:Number})],ae.prototype,"defaultValue",2);m([Pe()],ae.prototype,"value",1);m([x({type:Boolean,reflect:!0})],ae.prototype,"range",2);m([x({type:Boolean})],ae.prototype,"disabled",2);m([x({type:Boolean,reflect:!0})],ae.prototype,"readonly",2);m([x({reflect:!0})],ae.prototype,"orientation",2);m([x({reflect:!0})],ae.prototype,"size",2);m([ie("size")],ae.prototype,"handleSizeChange",1);m([x({attribute:"indicator-offset",type:Number})],ae.prototype,"indicatorOffset",2);m([x({type:Number})],ae.prototype,"min",2);m([x({type:Number})],ae.prototype,"max",2);m([x({type:Number})],ae.prototype,"step",2);m([x({type:Boolean})],ae.prototype,"autofocus",2);m([x({attribute:"tooltip-distance",type:Number})],ae.prototype,"tooltipDistance",2);m([x({attribute:"tooltip-placement",reflect:!0})],ae.prototype,"tooltipPlacement",2);m([x({attribute:"with-markers",type:Boolean})],ae.prototype,"withMarkers",2);m([x({attribute:"with-tooltip",type:Boolean})],ae.prototype,"withTooltip",2);m([x({attribute:"with-label",type:Boolean})],ae.prototype,"withLabel",2);m([x({attribute:"with-hint",type:Boolean})],ae.prototype,"withHint",2);m([x({attribute:!1})],ae.prototype,"valueFormatter",2);ae=m([xe("wa-slider")],ae);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Cc=re`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Lc(e,t){for(;t;){if(t===e)return!0;t instanceof Element&&t.assignedSlot?t=t.assignedSlot:t.parentNode?t=t.parentNode:t instanceof ShadowRoot?t=t.host:t=null}return!1}var ze=class extends Ee{constructor(){super(...arguments),this.dismissedByPress=!1,this.placement="top",this.disabled=!1,this.distance=8,this.open=!1,this.skidding=0,this.showDelay=150,this.hideDelay=0,this.trigger="hover focus",this.withoutArrow=!1,this.for=null,this.anchor=null,this.eventController=new AbortController,this.handleBlur=()=>{this.dismissedByPress=!1,this.hasTrigger("focus")&&this.hide()},this.handleClick=e=>{if(this.hasTrigger("click")){this.open?this.hide():this.show();return}this.hasTrigger("manual")||e.detail===0&&this.lightDismiss()},this.handleFocus=()=>{this.dismissedByPress||this.hasTrigger("focus")&&this.show()},this.handlePointerDown=e=>{e.pointerType==="touch"||this.hasTrigger("click")||this.hasTrigger("manual")||this.lightDismiss()},this.handleDocumentKeyDown=e=>{this.hasTrigger("manual")||e.key==="Escape"&&this.open&&Yr(this)&&(e.preventDefault(),e.stopPropagation(),this.hide())},this.handleDocumentClick=e=>{this.hasTrigger("manual")||this.anchor&&e.composedPath().includes(this.anchor)||this.hide()},this.handleMouseOver=()=>{this.dismissedByPress||this.hasTrigger("hover")&&(clearTimeout(this.hoverTimeout),this.hoverTimeout=window.setTimeout(()=>this.show(),this.showDelay))},this.handleMouseOut=e=>{let t=e.relatedTarget,o=!!(t&&this.anchor&&Lc(this.anchor,t)),n=!!(t&&Lc(this,t));o||n||(this.dismissedByPress=!1,this.hasTrigger("hover")&&(clearTimeout(this.hoverTimeout),this.hoverTimeout=window.setTimeout(()=>{this.hide()},this.hideDelay)))}}connectedCallback(){super.connectedCallback(),typeof document<"u"&&(this.eventController.signal.aborted&&(this.eventController=new AbortController),this.addEventListener("mouseout",this.handleMouseOut),this.dismissedByPress=!1,this.open&&(this.open=!1,this.updateComplete.then(()=>{this.disabled||(this.open=!0)})),this.id||(this.id=kc("wa-tooltip-")),this.for&&this.anchor?(this.anchor=null,this.handleForChange()):this.for&&this.handleForChange())}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("keydown",this.handleDocumentKeyDown),document.removeEventListener("click",this.handleDocumentClick),vn(this),this.eventController.abort(null),this.anchor&&this.removeFromAriaLabelledBy(this.anchor,this.id)}firstUpdated(e){this.body.hidden=!this.open,this.open&&(this.popup.active=!0,this.popup.reposition()),super.firstUpdated(e)}lightDismiss(){clearTimeout(this.hoverTimeout),this.dismissedByPress=!0,this.hide()}hasTrigger(e){return this.trigger.split(" ").includes(e)}addToAriaLabelledBy(e,t){let n=(e.getAttribute("aria-labelledby")||"").split(/\s+/).filter(Boolean);n.includes(t)||(n.push(t),e.setAttribute("aria-labelledby",n.join(" ")))}removeFromAriaLabelledBy(e,t){let r=(e.getAttribute("aria-labelledby")||"").split(/\s+/).filter(Boolean).filter(i=>i!==t);r.length>0?e.setAttribute("aria-labelledby",r.join(" ")):e.removeAttribute("aria-labelledby")}async handleOpenChange(){if(this.open){if(this.disabled){this.open=!1;return}let e=new fn;if(this.dispatchEvent(e),e.defaultPrevented){this.open=!1;return}this.hasTrigger("manual")||(document.addEventListener("keydown",this.handleDocumentKeyDown,{signal:this.eventController.signal}),document.addEventListener("click",this.handleDocumentClick,{signal:this.eventController.signal}),Zr(this)),this.body.hidden=!1,this.popup.active=!0,await yn(this.popup.popup,"show-with-scale"),this.popup.reposition(),this.dispatchEvent(new wn)}else{let e=new gn;if(this.dispatchEvent(e),e.defaultPrevented){this.open=!0;return}document.removeEventListener("keydown",this.handleDocumentKeyDown),document.removeEventListener("click",this.handleDocumentClick),vn(this),await yn(this.popup.popup,"hide-with-scale"),this.popup.active=!1,this.body.hidden=!0,this.dispatchEvent(new bn)}}handleForChange(){let e=this.getRootNode?.();if(!e)return;let t=this.for?e.getElementById?.(this.for):null,o=this.anchor;if(t===o)return;this.dismissedByPress=!1;let{signal:n}=this.eventController;t&&(this.addToAriaLabelledBy(t,this.id),t.addEventListener("blur",this.handleBlur,{capture:!0,signal:n}),t.addEventListener("focus",this.handleFocus,{capture:!0,signal:n}),t.addEventListener("click",this.handleClick,{signal:n}),t.addEventListener("pointerdown",this.handlePointerDown,{signal:n}),t.addEventListener("mouseover",this.handleMouseOver,{signal:n}),t.addEventListener("mouseout",this.handleMouseOut,{signal:n})),o&&(this.removeFromAriaLabelledBy(o,this.id),o.removeEventListener("blur",this.handleBlur,{capture:!0}),o.removeEventListener("focus",this.handleFocus,{capture:!0}),o.removeEventListener("click",this.handleClick),o.removeEventListener("pointerdown",this.handlePointerDown),o.removeEventListener("mouseover",this.handleMouseOver),o.removeEventListener("mouseout",this.handleMouseOut)),this.anchor=t}async handleOptionsChange(){this.hasUpdated&&(await this.updateComplete,this.popup.reposition())}handleDisabledChange(){this.disabled&&this.open&&this.hide()}async show(){if(!(this.open||this.disabled))return this.open=!0,ro(this,"wa-after-show")}async hide(){if(this.open)return this.open=!1,ro(this,"wa-after-hide")}render(){return Q`
      <wa-popup
        part="base tooltip"
        exportparts="
          popup:base__popup,
          arrow:base__arrow,
          popup:tooltip__popup,
          arrow:tooltip__arrow
        "
        class=${$e({tooltip:!0,"tooltip-open":this.open})}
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
    `}};ze.css=Cc;ze.dependencies={"wa-popup":ke};m([ne("slot:not([name])")],ze.prototype,"defaultSlot",2);m([ne(".body")],ze.prototype,"body",2);m([ne("wa-popup")],ze.prototype,"popup",2);m([x()],ze.prototype,"placement",2);m([x({type:Boolean,reflect:!0})],ze.prototype,"disabled",2);m([x({type:Number})],ze.prototype,"distance",2);m([x({type:Boolean,reflect:!0})],ze.prototype,"open",2);m([x({type:Number})],ze.prototype,"skidding",2);m([x({attribute:"show-delay",type:Number})],ze.prototype,"showDelay",2);m([x({attribute:"hide-delay",type:Number})],ze.prototype,"hideDelay",2);m([x()],ze.prototype,"trigger",2);m([x({attribute:"without-arrow",type:Boolean,reflect:!0})],ze.prototype,"withoutArrow",2);m([x()],ze.prototype,"for",2);m([Pe()],ze.prototype,"anchor",2);m([ie("open",{waitUntilFirstUpdate:!0})],ze.prototype,"handleOpenChange",1);m([ie("for")],ze.prototype,"handleForChange",1);m([ie(["distance","placement","skidding"])],ze.prototype,"handleOptionsChange",1);m([ie("disabled")],ze.prototype,"handleDisabledChange",1);ze=m([xe("wa-tooltip")],ze);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ec=re`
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
 */var $c=wo(class extends Ht{constructor(e){if(super(e),e.type!==ft.PROPERTY&&e.type!==ft.ATTRIBUTE&&e.type!==ft.BOOLEAN_ATTRIBUTE)throw Error("The `live` directive is not allowed on child or event bindings");if(!El(e))throw Error("`live` bindings can only contain a single expression")}render(e){return e}update(e,[t]){if(t===Xe||t===Le)return t;let o=e.element,n=e.name;if(e.type===ft.PROPERTY){if(t===o[n])return Xe}else if(e.type===ft.BOOLEAN_ATTRIBUTE){if(!!t===o.hasAttribute(n))return Xe}else if(e.type===ft.ATTRIBUTE&&o.getAttribute(n)===t+"")return Xe;return $l(e),t}});/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ue=class extends qe{constructor(){super(...arguments),this.hasSlotController=new yo(this,"hint"),this.localize=new je(this),this.title="",this.name=null,this._value=this.getAttribute("value")??null,this.size="m",this.disabled=!1,this._checked=null,this.defaultChecked=this.hasAttribute("checked"),this.required=!1,this.hint="",this.withHint=!1}static get validators(){return[...super.validators,jr()]}get value(){return this._value??"on"}set value(e){this._value=e}handleSizeChange(){Vt(this.localName,this.size)}get checked(){return this.valueHasChanged?!!this._checked:this._checked??this.defaultChecked}set checked(e){this._checked=!!e,this.valueHasChanged=!0}handleClick(){this.hasInteracted=!0,this.checked=!this.checked,this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))})}handleKeyDown(e){let t=this.localize.dir()==="rtl";if(e.key==="ArrowLeft"){if(e.preventDefault(),this.checked===t)return;this.checked=t,this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0})),this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))})}if(e.key==="ArrowRight"){if(e.preventDefault(),this.checked===!t)return;this.checked=!t,this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0})),this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))})}}willUpdate(e){super.willUpdate(e),(e.has("value")||e.has("checked")||e.has("defaultChecked")||e.has("disabled"))&&this.handleValueOrCheckedChange()}handleValueOrCheckedChange(){if(this.didSSR&&!this.hasUpdated){this.updateComplete.then(()=>{this.handleValueOrCheckedChange()});return}this.setValue(this.checked?this.value:null,this._value),this.updateValidity()}handleStateChange(){this.hasUpdated&&(this.input.checked=this.checked),this.customStates.set("checked",this.checked),this.updateValidity()}handleDisabledChange(){this.updateValidity()}click(){this.input.click()}focus(e){this.input.focus(e)}blur(){this.input.blur()}setValue(e,t){if(!this.checked){this.internals.setFormValue(null,null);return}this.internals.setFormValue(e??"on",t)}formResetCallback(){this._checked=null,super.formResetCallback(),this.handleValueOrCheckedChange()}render(){let e=this.hasSlotController.test("hint","withHint"),t=this.hint?!0:!!e,o=this.didSSR&&!this.hasUpdated?this.checked:this.defaultChecked,n=this.didSSR&&!this.hasUpdated?null:$c(this.checked);return Q`
      <label
        part="base switch"
        class=${$e({checked:this.checked,disabled:this.disabled})}
      >
        <input
          class="input"
          type="checkbox"
          title=${this.title}
          name=${st(this.name)}
          value=${st(this.value)}
          .checked=${st(n)}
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
        class=${$e({"has-slotted":t})}
        aria-hidden=${t?"false":"true"}
        >${this.hint}</slot
      >
    `}};Ue.shadowRootOptions={...qe.shadowRootOptions,delegatesFocus:!0};Ue.css=[mn,jt,Ec];m([ne('input[type="checkbox"]')],Ue.prototype,"input",2);m([x()],Ue.prototype,"title",2);m([x({reflect:!0})],Ue.prototype,"name",2);m([x({reflect:!0})],Ue.prototype,"value",1);m([x({reflect:!0})],Ue.prototype,"size",2);m([ie("size")],Ue.prototype,"handleSizeChange",1);m([x({type:Boolean})],Ue.prototype,"disabled",2);m([x({type:Boolean,attribute:!1})],Ue.prototype,"checked",1);m([x({type:Boolean,attribute:"checked",reflect:!0})],Ue.prototype,"defaultChecked",2);m([x({type:Boolean,reflect:!0})],Ue.prototype,"required",2);m([x({attribute:"hint"})],Ue.prototype,"hint",2);m([x({attribute:"with-hint",type:Boolean})],Ue.prototype,"withHint",2);m([ie(["checked","defaultChecked"])],Ue.prototype,"handleStateChange",1);m([ie("disabled",{waitUntilFirstUpdate:!0})],Ue.prototype,"handleDisabledChange",1);Ue=m([xe("wa-switch")],Ue);Ue.disableWarning?.("change-in-update");/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ac='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M213.66,101.66l-80,80a8,8,0,0,1-11.32,0l-80-80A8,8,0,0,1,53.66,90.34L128,164.69l74.34-74.35a8,8,0,0,1,11.32,11.32Z"/></svg>';var Mc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M213.66,165.66a8,8,0,0,1-11.32,0L128,91.31,53.66,165.66a8,8,0,0,1-11.32-11.32l80-80a8,8,0,0,1,11.32,0l80,80A8,8,0,0,1,213.66,165.66Z"/></svg>';var Tc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M165.66,202.34a8,8,0,0,1-11.32,11.32l-80-80a8,8,0,0,1,0-11.32l80-80a8,8,0,0,1,11.32,11.32L91.31,128Z"/></svg>';var Rc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M181.66,133.66l-80,80a8,8,0,0,1-11.32-11.32L164.69,128,90.34,53.66a8,8,0,0,1,11.32-11.32l80,80A8,8,0,0,1,181.66,133.66Z"/></svg>';var _c='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M229.66,77.66l-128,128a8,8,0,0,1-11.32,0l-56-56a8,8,0,0,1,11.32-11.32L96,188.69,218.34,66.34a8,8,0,0,1,11.32,11.32Z"/></svg>';var Oc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z"/></svg>';var Pc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M165.66,101.66,139.31,128l26.35,26.34a8,8,0,0,1-11.32,11.32L128,139.31l-26.34,26.35a8,8,0,0,1-11.32-11.32L116.69,128,90.34,101.66a8,8,0,0,1,11.32-11.32L128,116.69l26.34-26.35a8,8,0,0,1,11.32,11.32ZM232,128A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88,88,0,1,0-88,88A88.1,88.1,0,0,0,216,128Z"/></svg>';var zc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M224,128a8,8,0,0,1-8,8H40a8,8,0,0,1,0-16H216A8,8,0,0,1,224,128Z"/></svg>';var Ic='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M224,128a8,8,0,0,1-8,8H136v80a8,8,0,0,1-16,0V136H40a8,8,0,0,1,0-16h80V40a8,8,0,0,1,16,0v80h80A8,8,0,0,1,224,128Z"/></svg>';var Fc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M247.31,124.76c-.35-.79-8.82-19.58-27.65-38.41C194.57,61.26,162.88,48,128,48S61.43,61.26,36.34,86.35C17.51,105.18,9,124,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208s66.57-13.26,91.66-38.34c18.83-18.83,27.3-37.61,27.65-38.4A8,8,0,0,0,247.31,124.76ZM128,192c-30.78,0-57.67-11.19-79.93-33.25A133.47,133.47,0,0,1,25,128,133.33,133.33,0,0,1,48.07,97.25C70.33,75.19,97.22,64,128,64s57.67,11.19,79.93,33.25A133.46,133.46,0,0,1,231.05,128C223.84,141.46,192.43,192,128,192Zm0-112a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Z"/></svg>';var Bc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M53.92,34.62A8,8,0,1,0,42.08,45.38L61.32,66.55C25,88.84,9.38,123.2,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208a127.11,127.11,0,0,0,52.07-10.83l22,24.21a8,8,0,1,0,11.84-10.76Zm47.33,75.84,41.67,45.85a32,32,0,0,1-41.67-45.85ZM128,192c-30.78,0-57.67-11.19-79.93-33.25A133.16,133.16,0,0,1,25,128c4.69-8.79,19.66-33.39,47.35-49.38l18,19.75a48,48,0,0,0,63.66,70l14.73,16.2A112,112,0,0,1,128,192Zm6-95.43a8,8,0,0,1,3-15.72,48.16,48.16,0,0,1,38.77,42.64,8,8,0,0,1-7.22,8.71,6.39,6.39,0,0,1-.75,0,8,8,0,0,1-8-7.26A32.09,32.09,0,0,0,134,96.57Zm113.28,34.69c-.42.94-10.55,23.37-33.36,43.8a8,8,0,1,1-10.67-11.92A132.77,132.77,0,0,0,231.05,128a133.15,133.15,0,0,0-23.12-30.77C185.67,75.19,158.78,64,128,64a118.37,118.37,0,0,0-19.36,1.57A8,8,0,1,1,106,49.79,134,134,0,0,1,128,48c34.88,0,66.57,13.26,91.66,38.35,18.83,18.83,27.3,37.62,27.65,38.41A8,8,0,0,1,247.31,131.26Z"/></svg>';var Dc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M104,60A12,12,0,1,1,92,48,12,12,0,0,1,104,60Zm60,12a12,12,0,1,0-12-12A12,12,0,0,0,164,72ZM92,116a12,12,0,1,0,12,12A12,12,0,0,0,92,116Zm72,0a12,12,0,1,0,12,12A12,12,0,0,0,164,116ZM92,184a12,12,0,1,0,12,12A12,12,0,0,0,92,184Zm72,0a12,12,0,1,0,12,12A12,12,0,0,0,164,184Z"/></svg>';var Nc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M140,128a12,12,0,1,1-12-12A12,12,0,0,1,140,128Zm56-12a12,12,0,1,0,12,12A12,12,0,0,0,196,116ZM60,116a12,12,0,1,0,12,12A12,12,0,0,0,60,116Z"/></svg>';var Hc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M205.66,117.66a8,8,0,0,1-11.32,0L136,59.31V216a8,8,0,0,1-16,0V59.31L61.66,117.66a8,8,0,0,1-11.32-11.32l72-72a8,8,0,0,1,11.32,0l72,72A8,8,0,0,1,205.66,117.66Z"/></svg>';var Vc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M205.66,149.66l-72,72a8,8,0,0,1-11.32,0l-72-72a8,8,0,0,1,11.32-11.32L120,196.69V40a8,8,0,0,1,16,0V196.69l58.34-58.35a8,8,0,0,1,11.32,11.32Z"/></svg>';var jc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M224,128a8,8,0,0,1-8,8H59.31l58.35,58.34a8,8,0,0,1-11.32,11.32l-72-72a8,8,0,0,1,0-11.32l72-72a8,8,0,0,1,11.32,11.32L59.31,120H216A8,8,0,0,1,224,128Z"/></svg>';var Uc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M221.66,133.66l-72,72a8,8,0,0,1-11.32-11.32L196.69,136H40a8,8,0,0,1,0-16H196.69L138.34,61.66a8,8,0,0,1,11.32-11.32l72,72A8,8,0,0,1,221.66,133.66Z"/></svg>';var Wc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M216,48H176V40a24,24,0,0,0-24-24H104A24,24,0,0,0,80,40v8H40a8,8,0,0,0,0,16h8V208a16,16,0,0,0,16,16H192a16,16,0,0,0,16-16V64h8a8,8,0,0,0,0-16ZM96,40a8,8,0,0,1,8-8h48a8,8,0,0,1,8,8v8H96Zm96,168H64V64H192ZM112,104v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Zm48,0v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Z"/></svg>';var qc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M227.31,73.37,182.63,28.68a16,16,0,0,0-22.63,0L36.69,152A15.86,15.86,0,0,0,32,163.31V208a16,16,0,0,0,16,16H92.69A15.86,15.86,0,0,0,104,219.31L227.31,96a16,16,0,0,0,0-22.63ZM92.69,208H48V163.31l88-88L180.69,120ZM192,108.68,147.31,64l24-24L216,84.68Z"/></svg>';var Gc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M224,128a96,96,0,0,1-94.71,96H128A95.38,95.38,0,0,1,62.1,197.8a8,8,0,0,1,11-11.63A80,80,0,1,0,71.43,71.39a3.07,3.07,0,0,1-.26.25L44.59,96H72a8,8,0,0,1,0,16H24a8,8,0,0,1-8-8V56a8,8,0,0,1,16,0V85.8L60.25,60A96,96,0,0,1,224,128Z"/></svg>';var Kc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M178.48,115.7A44,44,0,0,0,148,40H80a8,8,0,0,0-8,8V200a8,8,0,0,0,8,8h80a48,48,0,0,0,18.48-92.3ZM88,56h60a28,28,0,0,1,0,56H88Zm72,136H88V128h72a32,32,0,0,1,0,64Z"/></svg>';var Xc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M200,56a8,8,0,0,1-8,8H157.77L115.1,192H144a8,8,0,0,1,0,16H64a8,8,0,0,1,0-16H98.23L140.9,64H112a8,8,0,0,1,0-16h80A8,8,0,0,1,200,56Z"/></svg>';var Zc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M200,224a8,8,0,0,1-8,8H64a8,8,0,0,1,0-16H192A8,8,0,0,1,200,224Zm-72-24a64.07,64.07,0,0,0,64-64V56a8,8,0,0,0-16,0v80a48,48,0,0,1-96,0V56a8,8,0,0,0-16,0v80A64.07,64.07,0,0,0,128,200Z"/></svg>';var Yc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M87.24,52.59a8,8,0,0,0-14.48,0l-64,136a8,8,0,1,0,14.48,6.81L39.9,160h80.2l16.66,35.4a8,8,0,1,0,14.48-6.81ZM47.43,144,80,74.79,112.57,144ZM200,96c-12.76,0-22.73,3.47-29.63,10.32a8,8,0,0,0,11.26,11.36c3.8-3.77,10-5.68,18.37-5.68,13.23,0,24,9,24,20v3.22A42.76,42.76,0,0,0,200,128c-22.06,0-40,16.15-40,36s17.94,36,40,36a42.73,42.73,0,0,0,24-7.25,8,8,0,0,0,16-.75V132C240,112.15,222.06,96,200,96Zm0,88c-13.23,0-24-9-24-20s10.77-20,24-20,24,9,24,20S213.23,184,200,184Z"/></svg>';var Jc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M32,64a8,8,0,0,1,8-8H216a8,8,0,0,1,0,16H40A8,8,0,0,1,32,64Zm8,48H168a8,8,0,0,0,0-16H40a8,8,0,0,0,0,16Zm176,24H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm-48,40H40a8,8,0,0,0,0,16H168a8,8,0,0,0,0-16Z"/></svg>';var Qc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M32,64a8,8,0,0,1,8-8H216a8,8,0,0,1,0,16H40A8,8,0,0,1,32,64ZM64,96a8,8,0,0,0,0,16H192a8,8,0,0,0,0-16Zm152,40H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm-24,40H64a8,8,0,0,0,0,16H192a8,8,0,0,0,0-16Z"/></svg>';var ed='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M32,64a8,8,0,0,1,8-8H216a8,8,0,0,1,0,16H40A8,8,0,0,1,32,64ZM216,96H88a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm0,40H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm0,40H88a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Z"/></svg>';var td='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M32,64a8,8,0,0,1,8-8H216a8,8,0,0,1,0,16H40A8,8,0,0,1,32,64ZM216,96H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm0,40H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm0,40H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Z"/></svg>';/*! Phosphor Icons, MIT License, Copyright (c) 2023 Phosphor Icons. https://phosphoricons.com */var si={"chevron-down":Ac,"chevron-up":Mc,"chevron-left":Tc,"chevron-right":Rc,check:_c,xmark:Oc,"circle-xmark":Pc,minus:zc,plus:Ic,eye:Fc,"eye-slash":Bc,"grip-vertical":Dc,ellipsis:Nc,"arrow-up":Hc,"arrow-down":Vc,"arrow-left":jc,"arrow-right":Uc,trash:Wc,pencil:qc,undo:Gc,"text-b":Kc,"text-italic":Xc,"text-underline":Zc,"text-aa":Yc,"text-align-left":Jc,"text-align-center":Qc,"text-align-right":ed,"text-align-justify":td},od=e=>`data:image/svg+xml,${encodeURIComponent(e)}`;Kr("system",{resolver:(e,t,o,n)=>si[e]?od(si[e]):er.resolver(e,t,o,n),mutator:e=>e.setAttribute("fill","currentColor")});Kr("default",{resolver:e=>od(si[e]??si.ellipsis),mutator:e=>e.setAttribute("fill","currentColor")});var nd=matchMedia("(prefers-color-scheme: dark)"),rd=()=>document.documentElement.classList.toggle("wa-dark",nd.matches);rd();nd.addEventListener("change",rd);var Ie=["header","navigation","index","postRow","profile","topicList","memberList","boardStats"],id={board:"Board name",nav:"Navigation",category:"Category headers",forum:"Forum titles",topic:"Topic titles",postname:"Names on posts",posttext:"Post text",profilename:"Profile names",membername:"Member list names"},sd={board:".mw-f-board, .mw-f-board a",nav:".mw-f-nav, .mw-f-nav a",category:".mw-f-category, .mw-f-category span",forum:".mw-f-forum, .mw-f-forum a",topic:".mw-f-topic, .mw-f-topic a",postname:".mw-f-postname, .mw-f-postname a",posttext:".postcolor",profilename:".mw-f-profilename",membername:".mw-f-membername, .mw-f-membername a"},ad={header:"Header",navigation:"Navigation and sidebar",category:"Category headers",forum:"Forums",topic:"Topics in a forum",post:"Posts",miniprofile:"Mini profiles on posts",profile:"Profiles",member:"Member list entries",stats:"Board stats"},ai=["topLeft","topRight","bottomRight","bottomLeft"],ld={topLeft:"Top left",topRight:"Top right",bottomRight:"Bottom right",bottomLeft:"Bottom left"},cd=120,dd={post:"Pictures on posts",profile:"Profile pictures",member:"Member list pictures",small:"Small pictures (menu, last post, topic starter)"},pd={square:"Square corners",rounded:"Rounded corners",circle:"Circle",arch:"Arch (rounded top)"},ud={none:"No frame",thin:"Thin line",thick:"Thick line",double:"Double line",floating:"Floating line"},hd={border:"Strong lines",accent:"Accent",link:"Links",text:"Text"},md={top:"Top",center:"Center",bottom:"Bottom"};var fd={both:"Icons and words",icons:"Icons only"},gd={none:"No tile",round:"Round tile",soft:"Rounded square",square:"Square tile"},Ps=[14,32];function bd(e){return/^https:\/\/[^\s"'<>()\\]+$/.test(e)||e.length<=12&&!/[<>"'&\\`]/.test(e)}var qo={newTopic:{label:"New Topic",macros:["A_POST"],size:"large"},reply:{label:"Add Reply",macros:["A_REPLY"],size:"large"},poll:{label:"New Poll",macros:["A_POLL"],size:"large"},closed:{label:"Closed",macros:["A_LOCKED_B","A_POLLONLY_B"],size:"large"},fastReply:{label:"Fast Reply",macros:["T_QREPLY"],size:"large"},topicOptions:{label:"Topic Options",macros:["T_OPTS"],size:"large"},addEvent:{label:"Add Event",macros:["CAL_NEWEVENT"],size:"large"},quote:{label:"Quote",macros:["P_QUOTE"],size:"small"},edit:{label:"Edit",macros:["P_EDIT"],size:"small"},delete:{label:"Delete",macros:["P_DELETE"],size:"small"},report:{label:"Report",macros:["P_REPORT"],size:"small"},pm:{label:"PM",macros:["P_MSG"],size:"small"},email:{label:"Email",macros:["P_EMAIL"],size:"small"},website:{label:"Website",macros:["P_WEBSITE"],size:"small"},card:{label:"Card",macros:["ADDRESS_CARD"],size:"small"}},li=Object.keys(qo),zs={words:"Words",emoji:"Emoji",both:"Emoji and words"},wd=30;function ci(e){return e.length>=1&&e.length<=12&&!/[<>"'&\\`\s]/.test(e)}var Xt={portrait:"Portrait",name:"Character name",alias:"Writer's alias",group:"Member group",fields:"Character facts",stats:"Post count",date:"Post date",links:"Links",about:"About",history:"History",writer:"The writer (OOC)",allposts:"All posts link",fact:"Your own fact",link:"Your own link",image:"Header image",boardname:"Board name",tagline:"Tagline",text:"Your own words",quicklinks:"Board links",search:"Search bar",toggle:"Light and dark switch",divider:"Ornament divider",cattitle:"Category name",staff:"Staff team",heading:"Heading",home:"Home link",active:"Active topics link",newposts:"New posts link",members:"Member list link",statslink:"Stats link",help:"Help link",searchlink:"Search page link",account:"Account menu",settings:"Settings link",messages:"Messages link",admincp:"Admin CP link",modcp:"Mod CP link",switcher:"Account switcher",logout:"Log out link",login:"Log in link",register:"Register link",forumtitle:"Forum name",forumimage:"Forum image",namepanel:"Name panel",description:"Forum description",subforums:"Subforums",forumstats:"Topic and reply counts",lastpost:"Last post",lastavatar:"Last poster's picture",lasttopic:"Last post's topic",lastby:"Last poster's name",lastdate:"Last post's date",leader:"Dotted leader line",topictitle:"Topic title",prefix:"Prefix",newmark:"New posts mark",modbox:"Moderator checkbox",pages:"Page links",topicdesc:"Topic description",starter:"Started by",topicstats:"Reply and view counts",replies:"Reply count",views:"View count",statstitle:"Stats title",activity:"Activity box",statlinks:"Stats links",totalposts:"Total posts",totaltopics:"Total topics",totalmembers:"Total members",onlinecount:"Online now count",recordonline:"Most online record",onlinelist:"Who is online",onlinetoday:"Online today",birthdays:"Birthdays",newest:"Newest member",listlinks:"Online list links",stafflink:"Staff list link",report:"Report link",delete:"Delete button",edit:"Edit button",quote:"Quote button",quoteline:"Quote under the name",status:"Online status",pm:"Message link",filetab:"File tab (group and number)",listtitle:"Forum title",activeusers:"Who is reading",sort:"Sort options",mltitle:"Directory title",mlsearch:"Search form",pagestop:"Page links (top)",pagesbottom:"Page links (bottom)",welcome:"Welcome and picture",hits:"Visit count",subtitle:"Subforums heading",entrytab:"Entry number tab",iclabel:"In character label",ooclabel:"Out of character label",accountfacts:"Played by, joined and last active",oocnotes:"Out of character notes",linked:"Linked accounts",starteravatar:"Topic starter's picture",startername:"Topic starter's name",startdate:"Date the topic started",topiccount:"Topic count",forumposts:"Post count (forum)",viewing:"Who is viewing count",playedby:"Played by",joined:"Joined date",lastactive:"Last active",myavatar:"Your picture (menu)",myname:"Welcome with your name"},di={lastpost:["lastavatar","lasttopic","lastby","lastdate"],starter:["starteravatar","startername","startdate"],forumstats:["topiccount","forumposts","viewing"],accountfacts:["playedby","joined","lastactive"],welcome:["myavatar","myname"],activity:["totalposts","totaltopics","totalmembers","newest"]},lo=["fact","link","text"],vd={pill:"Pill",box:"Box",line:"Plain line"},yd={pill:"Pill",button:"Button",text:"Plain text link"},_m=40,xd=999;function Cn(e){return e.length<=300&&/^(https:\/\/|\/|index\.php|\?)/.test(e)&&!/["'<>\s\\`]/.test(e)}var pi=400;function Ln(e){return e.trim().length>0&&e.length<=pi&&!/[<>]/.test(e)}function Zt(e){return e.trim().length>0&&e.length<=_m&&!/[<>]/.test(e)}var pt=24,kd=5;var Sd=["blur","field","image","color","gradient","group"],Cd={post:"Behind the portrait on posts",profile:"Behind the portrait on profiles",header:"Behind the header"},Ld={blur:"The portrait again, blurred",field:"A picture from each character's profile",image:"One picture for everyone",color:"A color",gradient:"A gradient",group:"The member's group color"},Ed={post:{section:"postRow",parts:["postRow.icon","postRow.side","postRow.top"]},profile:{section:"profile",parts:["profile.cover","profile.single","profile.split","profile.tabbed"]},header:{section:"header",parts:["header.arch","header.custom","header.foundation","header.hero","header.slim","header.split"]}},$d=["image","color","gradient"];var yt=24,En=10,De=24,$n=64,ui=400,_t=["start","center","end"];var Is=/^[\w.-]+(~\d{1,2})?(\/[\w-]+)?@\d+(\.\d+)*$/;var hi={text:{label:"Text",css:"var(--color-text)"},textMuted:{label:"Quiet text",css:"var(--color-text-light)"},accent:{label:"Accent",css:"var(--color-primary)"},onAccent:{label:"Text on accent",css:"var(--color-on-primary)"},link:{label:"Links",css:"var(--color-link)"},background:{label:"Page background",css:"var(--color-bg)"},surface:{label:"Panels",css:"var(--color-white)"},surfaceAlt:{label:"Boxes",css:"var(--color-accent)"},card:{label:"Cards",css:"var(--color-card-bg)"},border:{label:"Borders",css:"var(--color-border)"},borderStrong:{label:"Strong lines",css:"var(--color-border-dark)"},transparent:{label:"See-through",css:"transparent"}},Ad={none:"As written",upper:"CAPITALS",lower:"lower case",title:"Each Word Capped",small:"Small capitals"},Md={left:"Left",center:"Center",right:"Right",justify:"Both edges"},Td={solid:"Solid",dashed:"Dashed",dotted:"Dotted",double:"Double"},Rd={none:"None",soft:"Soft",strong:"Strong",glow:"Glow",inset:"Pressed in"},_d={soft:"Soft",glow:"Glow",offset:"Offset in the accent color",lift:"Lifted"},Od=4,Pd={wave:"Waves",scallop:"Scallops",zigzag:"Zigzag",torn:"Torn paper",steps:"Notches",drip:"Drips"},zd={bottom:"Bottom",top:"Top",both:"Top and bottom"},Fs=[4,48],Id={dots:"Dots",lines:"Fine lines",stripes:"Wide stripes",grid:"Grid",crosshatch:"Crosshatch",grain:"Paper grain"},Fd=["all","top","right","bottom","left"],hr=[12,120],Bd={square:"Square",portrait:"Tall (3 by 4)",tall:"Taller (2 by 3)",landscape:"Wide (4 by 3)",wide:"Wider (16 by 9)",banner:"Banner (3 by 1)",circle:"Circle",free:"Its own shape"},mr=[24,1200],Dd={top:"Top",center:"Middle",bottom:"Bottom",left:"Left",right:"Right"},Bs=80,Nd=12,Hd=200;var Go={cols:12,gapX:8,gapY:6,place:{}},mi=(e,t,o,n)=>{let r=Math.round(Number(e));return Number.isFinite(r)?Math.max(t,Math.min(o,r)):n},Vd=e=>_t.includes(e)?e:void 0;function fi(e,t){if(!e)return null;let o=mi(e.c,1,t,0);if(!o)return null;let n={c:o,w:mi(e.w,1,t-o+1,1),r:mi(e.r,1,De,1),h:mi(e.h,1,De,1)},r=Vd(e.x),i=Vd(e.y);return r&&(n.x=r),i&&(n.y=i),n}var Ko=(e,t)=>e.c<t.c+t.w&&t.c<e.c+e.w&&e.r<t.r+t.h&&t.r<e.r+e.h,Ds=e=>e.reduce((t,o)=>Math.max(t,o.r+o.h-1),0);function jd(e,t,o=!1){let n=`--mw-cols:${e.cols};--mw-rows:${e.rows};--mw-gx:${e.gapX}px;--mw-gy:${e.gapY}px;--mw-rmin:${e.rowMin}px${Pm(e)}`;return`<div class="mw-grid${e.fill?" mw-grid-fill":""}${o?" mw-grid-plain":""}"${t?` data-mw-grid="${t}"`:""} style="${n}">`}var Om=40;function Pm(e){if(e.fill)return"";let t=Ds(e.cells),o=new Set;for(let i of e.cells)for(let s=i.r;s<i.r+i.h;s++)o.add(s);let n=[],r=!1;for(let i=1;i<=t;i++)o.has(i)?n.push("minmax(var(--mw-rmin, 0px), auto)"):(n.push(`${Math.max(Om,e.rowMin)}px`),r=!0);return r?`;--mw-trows:${n.join(" ")}`:""}function Ud(e,t=0){return{attrs:`data-mw-cell${e.x?` data-mw-x="${e.x}"`:""}${e.y?` data-mw-y="${e.y}"`:""}`,style:`--mw-c:${e.c};--mw-w:${e.w};--mw-r:${e.r};--mw-h:${e.h}${t?`;z-index:${Math.round(t)}`:""}`}}function Ns(e,t,o=12){let n={};if(t==="column")e.forEach((i,s)=>n[i]={c:1,w:o,r:s+1,h:1});else for(let i=0,s=1;i<e.length;i+=o,s++){let a=e.slice(i,i+o),l=Math.floor(o/a.length),c=1;a.forEach((d,p)=>{let u=p===a.length-1?o-c+1:l;n[d]={c,w:u,r:s,h:1},c+=u})}let r=Object.values(n).reduce((i,s)=>Math.max(i,s.r+s.h-1),1);return{cols:o,rows:r,cells:n}}function Wd(e,t,o,n=[]){let r=e[t];return r?r.fits.includes(o):n.includes(o)}var Hs=/^[a-z][a-z0-9-]{0,31}$/,Vs=/^c\d+$/,zm=19,Mn=/^([a-z][a-z0-9-]{0,31})~([2-9]|1[0-9])$/,Im=e=>Mn.exec(e)?.[1]??e,Yt=(e,t)=>`slot:${e}/${t}`;var fr=e=>e.pieces.filter(t=>!t.hidden),Tn=e=>e.pieces.filter(t=>t.hidden),Fm=e=>e.pieces.some(t=>t.hidden)?{...e,pieces:fr(e)}:e,We=e=>typeof e=="string"?e:e.kind,Re=e=>typeof e=="string",Bm=e=>lo.includes(e),Ot=(e,t)=>t.block??e.blocks[We(t.entry)];function js(e,t,o){let n=We(o.entry),r=Ot(t,o);if(!r)return`does not take "${n}"`;if(!e.scope)return t.kinds.includes(n)&&!o.block?null:`does not take "${n}"`;let i=e.scope[r];return i?i.kind!==n?`block "${r}" is not a ${n}`:Wd(e.scope,r,t.template)?null:`"${n}" cannot go in ${t.template}`:`has no block "${r}"`}function gr(e,t){return t==="wrapper"&&(e==="header"||e==="navigation")?"wrapper":`${e}:${t}`}var Rn=(e,t)=>e.r-t.r||e.c-t.c,Dm=e=>e.reduce((t,o)=>Math.max(t,o.r+o.h-1),0);function An(e){let t={cols:e.cols,gapX:e.gapX??12,gapY:e.gapY??8,rowMin:e.rowMin??0};return e.rows&&(t.rows=e.rows),t}function gi(e,t,o,n=r=>r.cell){let r=[],i=[];e.forEach((s,a)=>{let l=n(s,a),c=fi(l!==void 0?l:o[We(s.entry)],t);c&&!r.some(d=>Ko(d.cell,c))?r.push({...s,cell:c}):i.push(s)});for(let s of i){let a=Dm(r.map(l=>l.cell))+1;a>De||r.push({...s,cell:{c:1,w:t,r:a,h:1}})}return r.sort((s,a)=>Rn(s.cell,a.cell))}function br(e,t){let o=fr(e).map(({cell:p,layer:u,...f})=>f),n=Tn(e).map(({cell:p,layer:u,...f})=>f);if(t.grid)return{pieces:[...gi(o,t.grid.cols,t.grid.place,()=>{}),...n],grid:An(t.grid)};let r=t.layout??Ns(t.default,t.axis),i=o.filter(p=>Re(p.entry)).map(p=>p.id),s=t.default.filter(p=>i.includes(p)),l=i.every((p,u)=>p===s[u]&&r.cells[p])?r:Ns(o.map(p=>p.id),t.axis,r.cols),c=o.reduce((p,u)=>l.cells[u.id]?Math.max(p,l.cells[u.id].r+l.cells[u.id].h-1):p,0),d=o.map(p=>({...p,cell:{...l.cells[p.id]??{c:1,w:r.cols,r:++c,h:1}}}));return d.sort((p,u)=>Rn(p.cell,u.cell)),{pieces:[...d,...n],grid:{...An(Go),cols:r.cols}}}function Jt(e){let t=e.default.map(o=>({id:o,entry:o}));return e.grid?{pieces:gi(t,e.grid.cols,e.grid.place,()=>{}),grid:An(e.grid)}:{pieces:t}}function Xo(e,t,o,n){let r=e.parts[t];return(r&&e.layout?.boxes[Yt(r.part,n)])??Jt(o)}function Nm(e,t){let o=e.parts[t],n={};if(!o)return n;let r=`slot:${o.part}/`;for(let[i,s]of Object.entries(e.layout?.boxes??{}))i.startsWith(r)&&(n[i.slice(r.length)]=s);return n}function _n(e,t){let o=e.parts[t],n=Object.fromEntries(Object.entries(Nm(e,t)).map(([r,i])=>[r,Fm(i)]));return Object.keys(n).length?{...o,slots:n}:o}function Us(e,t,o){if(o){e.layout??={boxes:{}},e.layout.boxes[t]=o;return}e.layout&&(delete e.layout.boxes[t],Object.keys(e.layout.boxes).length||delete e.layout)}function bi(e){let t=new Set(Object.values(e.parts).map(o=>o?.part));for(let o of Object.keys(e.layout?.boxes??{})){let n=/^slot:([^/]+)\//.exec(o);n&&!t.has(n[1])&&Us(e,o,null)}}function xt(e,t){let o=new Map;for(let n of Ie){let r=e.parts[n],i=r&&t.parts[r.part];if(!(!r||!i))for(let[s,a]of Object.entries(i.slots)){let l=gr(n,a.template),c=o.get(l)??[];c.push({section:n,slot:s,def:a,arrangement:Xo(e,n,a,s)}),o.set(l,c)}}return o}function Hm(e){let t=new Map;for(let o of e)for(let n of o.def.default)t.set(n,(t.get(n)??0)+1);return t}function wi(e){let t=0;for(let o of e){let n=/^c(\d+)$/.exec(o.id);n&&(t=Math.max(t,Number(n[1])))}return`c${t+1}`}function vi(e,t){let o=new Set(e.map(n=>n.id));if(!o.has(t))return t;for(let n=2;n<=zm;n++)if(!o.has(`${t}~${n}`))return`${t}~${n}`;return null}var Zo=e=>e.flatMap(t=>t.arrangement.pieces);function yi(e,t,o){let n=[],r=new Map;for(let i of Ie){let s=e.parts[i];if(!s)continue;let a=t.parts[s.part];if(!a){n.push(`${i}: unknown part ${s.part}`);continue}a.section!==i&&n.push(`${i}: ${s.part} is a ${a.section} part`),r.set(s.part,i)}for(let i of Object.keys(e.layout?.boxes??{})){let s=/^slot:([^/]+)\/([\w-]+)$/.exec(i);s?r.has(s[1])?t.parts[s[1]]?.slots[s[2]]||n.push(`${s[1]} has no slot "${s[2]}"`):n.push(`box "${i}": ${s[1]} is not picked`):n.push(`unknown box "${i}"`)}for(let[i,s]of xt(e,t))o&&!o.has(i)||n.push(...Vm(i,s,t));return n}function Vm(e,t,o){let n=[],r=Hm(t),i=new Map,s=new Set;for(let{section:a,slot:l,def:c,arrangement:d}of t){let p=`${a}/${l}`,u=d.pieces;u.length>pt&&n.push(`${p}: more than ${pt} pieces`);let f=new Set;for(let h of u){let b=We(h.entry),M=js(o,c,h);M&&n.push(`${p}: ${M}`),h.block&&h.block===c.blocks[b]&&n.push(`${p}: "${h.id}" names the block it has anyway`),Re(h.entry)?(Bm(b)&&n.push(`${p}: "${b}" needs its settings`),(Im(h.id)!==b||!(Hs.test(h.id)||Mn.test(h.id)))&&n.push(`${p}: piece "${b}" has id "${h.id}"`),h.id!==b&&o.scope?.[Ot(c,h)??""]?.copyable===!1&&n.push(`${p}: "${b}" cannot be copied`),i.set(h.id,(i.get(h.id)??0)+1)):(Vs.test(h.id)||n.push(`${p}: buyer-made piece has id "${h.id}"`),s.has(h.id)&&n.push(`${e}: id "${h.id}" is used twice`),s.add(h.id),h.settings&&n.push(`${p}: "${h.id}" takes no settings`)),f.has(h.id)&&n.push(`${p}: id "${h.id}" is used twice`),f.add(h.id)}if(d.grid){let h=d.grid;h.cols>=1&&h.cols<=yt||n.push(`${p}: ${h.cols} columns`),h.rows!==void 0&&!(h.rows>=1&&h.rows<=De)&&n.push(`${p}: ${h.rows} rows`),h.gapX>=0&&h.gapX<=$n&&h.gapY>=0&&h.gapY<=$n||n.push(`${p}: gaps out of range`),h.rowMin>=0&&h.rowMin<=ui||n.push(`${p}: row height out of range`),d.lined&&n.push(`${p}: a grid cannot be lined up`);let b=fr(d);b.forEach((S,O)=>{let C=S.cell;if(!C)return n.push(`${p}: "${S.id}" has no cell`);(C.c<1||C.w<1||C.c+C.w-1>h.cols||C.r<1||C.h<1||C.r+C.h-1>De)&&n.push(`${p}: "${S.id}" sits outside the grid`);let w=b[O-1]?.cell;w&&Rn(w,C)>0&&n.push(`${p}: pieces are not in reading order`)});for(let S of Tn(d)){let O=S.cell;O&&(O.c<1||O.w<1||O.c+O.w-1>h.cols||O.r<1||O.h<1||O.r+O.h-1>De)&&n.push(`${p}: "${S.id}" sits outside the grid`)}for(let S of d.pieces)S.layer!==void 0&&!(Number.isInteger(S.layer)&&Math.abs(S.layer)<=En)&&n.push(`${p}: "${S.id}" has layer ${S.layer}`);let M=d.pieces.findIndex(S=>S.hidden);M>=0&&d.pieces.slice(M).some(S=>!S.hidden)&&n.push(`${p}: hidden pieces come last`)}else{for(let h of d.pieces)h.cell&&n.push(`${p}: "${h.id}" has a cell in a flow spot`);for(let h of d.pieces)h.layer!==void 0&&n.push(`${p}: "${h.id}" has a layer in a flow spot`)}}for(let[a,l]of i)l>Math.max(1,r.get(a)??0)&&n.push(`${e}: "${a}" shows ${l} times`);return n}var Ws={home:'<path d="M219.31,108.68l-80-80a16,16,0,0,0-22.62,0l-80,80A15.87,15.87,0,0,0,32,120v96a8,8,0,0,0,8,8h64a8,8,0,0,0,8-8V160h32v56a8,8,0,0,0,8,8h64a8,8,0,0,0,8-8V120A15.87,15.87,0,0,0,219.31,108.68ZM208,208H160V152a8,8,0,0,0-8-8H104a8,8,0,0,0-8,8v56H48V120l80-80,80,80Z"/>',active:'<path d="M232.07,186.76a80,80,0,0,0-62.5-114.17A80,80,0,1,0,23.93,138.76l-7.27,24.71a16,16,0,0,0,19.87,19.87l24.71-7.27a80.39,80.39,0,0,0,25.18,7.35,80,80,0,0,0,108.34,40.65l24.71,7.27a16,16,0,0,0,19.87-19.86ZM62,159.5a8.28,8.28,0,0,0-2.26.32L32,168l8.17-27.76a8,8,0,0,0-.63-6,64,64,0,1,1,26.26,26.26A8,8,0,0,0,62,159.5Zm153.79,28.73L224,216l-27.76-8.17a8,8,0,0,0-6,.63,64.05,64.05,0,0,1-85.87-24.88A79.93,79.93,0,0,0,174.7,89.71a64,64,0,0,1,41.75,92.48A8,8,0,0,0,215.82,188.23Z"/>',newposts:'<path d="M197.58,129.06,146,110l-19-51.62a15.92,15.92,0,0,0-29.88,0L78,110l-51.62,19a15.92,15.92,0,0,0,0,29.88L78,178l19,51.62a15.92,15.92,0,0,0,29.88,0L146,178l51.62-19a15.92,15.92,0,0,0,0-29.88ZM137,164.22a8,8,0,0,0-4.74,4.74L112,223.85,91.78,169A8,8,0,0,0,87,164.22L32.15,144,87,123.78A8,8,0,0,0,91.78,119L112,64.15,132.22,119a8,8,0,0,0,4.74,4.74L191.85,144ZM144,40a8,8,0,0,1,8-8h16V16a8,8,0,0,1,16,0V32h16a8,8,0,0,1,0,16H184V64a8,8,0,0,1-16,0V48H152A8,8,0,0,1,144,40ZM248,88a8,8,0,0,1-8,8h-8v8a8,8,0,0,1-16,0V96h-8a8,8,0,0,1,0-16h8V72a8,8,0,0,1,16,0v8h8A8,8,0,0,1,248,88Z"/>',members:'<path d="M117.25,157.92a60,60,0,1,0-66.5,0A95.83,95.83,0,0,0,3.53,195.63a8,8,0,1,0,13.4,8.74,80,80,0,0,1,134.14,0,8,8,0,0,0,13.4-8.74A95.83,95.83,0,0,0,117.25,157.92ZM40,108a44,44,0,1,1,44,44A44.05,44.05,0,0,1,40,108Zm210.14,98.7a8,8,0,0,1-11.07-2.33A79.83,79.83,0,0,0,172,168a8,8,0,0,1,0-16,44,44,0,1,0-16.34-84.87,8,8,0,1,1-5.94-14.85,60,60,0,0,1,55.53,105.64,95.83,95.83,0,0,1,47.22,37.71A8,8,0,0,1,250.14,206.7Z"/>',statslink:'<path d="M224,200h-8V40a8,8,0,0,0-8-8H152a8,8,0,0,0-8,8V80H96a8,8,0,0,0-8,8v40H48a8,8,0,0,0-8,8v64H32a8,8,0,0,0,0,16H224a8,8,0,0,0,0-16ZM160,48h40V200H160ZM104,96h40V200H104ZM56,144H88v56H56Z"/>',help:'<path d="M140,180a12,12,0,1,1-12-12A12,12,0,0,1,140,180ZM128,72c-22.06,0-40,16.15-40,36v4a8,8,0,0,0,16,0v-4c0-11,10.77-20,24-20s24,9,24,20-10.77,20-24,20a8,8,0,0,0-8,8v8a8,8,0,0,0,16,0v-.72c18.24-3.35,32-17.9,32-35.28C168,88.15,150.06,72,128,72Zm104,56A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88,88,0,1,0-88,88A88.1,88.1,0,0,0,216,128Z"/>',searchlink:'<path d="M229.66,218.34l-50.07-50.06a88.11,88.11,0,1,0-11.31,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z"/>',account:'<path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24ZM74.08,197.5a64,64,0,0,1,107.84,0,87.83,87.83,0,0,1-107.84,0ZM96,120a32,32,0,1,1,32,32A32,32,0,0,1,96,120Zm97.76,66.41a79.66,79.66,0,0,0-36.06-28.75,48,48,0,1,0-59.4,0,79.66,79.66,0,0,0-36.06,28.75,88,88,0,1,1,131.52,0Z"/>',settings:'<path d="M128,80a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Zm109.94-52.79a8,8,0,0,0-3.89-5.4l-29.83-17-.12-33.62a8,8,0,0,0-2.83-6.08,111.91,111.91,0,0,0-36.72-20.67,8,8,0,0,0-6.46.59L128,41.85,97.88,25a8,8,0,0,0-6.47-.6A112.1,112.1,0,0,0,54.73,45.15a8,8,0,0,0-2.83,6.07l-.15,33.65-29.83,17a8,8,0,0,0-3.89,5.4,106.47,106.47,0,0,0,0,41.56,8,8,0,0,0,3.89,5.4l29.83,17,.12,33.62a8,8,0,0,0,2.83,6.08,111.91,111.91,0,0,0,36.72,20.67,8,8,0,0,0,6.46-.59L128,214.15,158.12,231a7.91,7.91,0,0,0,3.9,1,8.09,8.09,0,0,0,2.57-.42,112.1,112.1,0,0,0,36.68-20.73,8,8,0,0,0,2.83-6.07l.15-33.65,29.83-17a8,8,0,0,0,3.89-5.4A106.47,106.47,0,0,0,237.94,107.21Zm-15,34.91-28.57,16.25a8,8,0,0,0-3,3c-.58,1-1.19,2.06-1.81,3.06a7.94,7.94,0,0,0-1.22,4.21l-.15,32.25a95.89,95.89,0,0,1-25.37,14.3L134,199.13a8,8,0,0,0-3.91-1h-.19c-1.21,0-2.43,0-3.64,0a8.08,8.08,0,0,0-4.1,1l-28.84,16.1A96,96,0,0,1,67.88,201l-.11-32.2a8,8,0,0,0-1.22-4.22c-.62-1-1.23-2-1.8-3.06a8.09,8.09,0,0,0-3-3.06l-28.6-16.29a90.49,90.49,0,0,1,0-28.26L61.67,97.63a8,8,0,0,0,3-3c.58-1,1.19-2.06,1.81-3.06a7.94,7.94,0,0,0,1.22-4.21l.15-32.25a95.89,95.89,0,0,1,25.37-14.3L122,56.87a8,8,0,0,0,4.1,1c1.21,0,2.43,0,3.64,0a8.08,8.08,0,0,0,4.1-1l28.84-16.1A96,96,0,0,1,188.12,55l.11,32.2a8,8,0,0,0,1.22,4.22c.62,1,1.23,2,1.8,3.06a8.09,8.09,0,0,0,3,3.06l28.6,16.29A90.49,90.49,0,0,1,222.9,142.12Z"/>',messages:'<path d="M224,48H32a8,8,0,0,0-8,8V192a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A8,8,0,0,0,224,48ZM203.43,64,128,133.15,52.57,64ZM216,192H40V74.19l82.59,75.71a8,8,0,0,0,10.82,0L216,74.19V192Z"/>',admincp:'<path d="M80.57,117A8,8,0,0,1,91,112.57l29,11.61V96a8,8,0,0,1,16,0v28.18l29-11.61A8,8,0,1,1,171,127.43l-30.31,12.12L158.4,163.2a8,8,0,1,1-12.8,9.6L128,149.33,110.4,172.8a8,8,0,1,1-12.8-9.6l17.74-23.65L85,127.43A8,8,0,0,1,80.57,117ZM224,56v56c0,52.72-25.52,84.67-46.93,102.19-23.06,18.86-46,25.27-47,25.53a8,8,0,0,1-4.2,0c-1-.26-23.91-6.67-47-25.53C57.52,196.67,32,164.72,32,112V56A16,16,0,0,1,48,40H208A16,16,0,0,1,224,56Zm-16,0L48,56l0,56c0,37.3,13.82,67.51,41.07,89.81A128.25,128.25,0,0,0,128,223.62a129.3,129.3,0,0,0,39.41-22.2C194.34,179.16,208,149.07,208,112Z"/>',modcp:'<path d="M208,40H48A16,16,0,0,0,32,56v56c0,52.72,25.52,84.67,46.93,102.19,23.06,18.86,46,25.26,47,25.53a8,8,0,0,0,4.2,0c1-.27,23.91-6.67,47-25.53C198.48,196.67,224,164.72,224,112V56A16,16,0,0,0,208,40Zm0,72c0,37.07-13.66,67.16-40.6,89.42A129.3,129.3,0,0,1,128,223.62a128.25,128.25,0,0,1-38.92-21.81C61.82,179.51,48,149.3,48,112l0-56,160,0ZM82.34,141.66a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32l-56,56a8,8,0,0,1-11.32,0Z"/>',switcher:'<path d="M213.66,181.66l-32,32a8,8,0,0,1-11.32-11.32L188.69,184H48a8,8,0,0,1,0-16H188.69l-18.35-18.34a8,8,0,0,1,11.32-11.32l32,32A8,8,0,0,1,213.66,181.66Zm-139.32-64a8,8,0,0,0,11.32-11.32L67.31,88H208a8,8,0,0,0,0-16H67.31L85.66,53.66A8,8,0,0,0,74.34,42.34l-32,32a8,8,0,0,0,0,11.32Z"/>',logout:'<path d="M120,216a8,8,0,0,1-8,8H48a8,8,0,0,1-8-8V40a8,8,0,0,1,8-8h64a8,8,0,0,1,0,16H56V208h56A8,8,0,0,1,120,216Zm109.66-93.66-40-40a8,8,0,0,0-11.32,11.32L204.69,120H112a8,8,0,0,0,0,16h92.69l-26.35,26.34a8,8,0,0,0,11.32,11.32l40-40A8,8,0,0,0,229.66,122.34Z"/>',login:'<path d="M141.66,133.66l-40,40a8,8,0,0,1-11.32-11.32L116.69,136H24a8,8,0,0,1,0-16h92.69L90.34,93.66a8,8,0,0,1,11.32-11.32l40,40A8,8,0,0,1,141.66,133.66ZM200,32H136a8,8,0,0,0,0,16h56V208H136a8,8,0,0,0,0,16h64a8,8,0,0,0,8-8V40A8,8,0,0,0,200,32Z"/>',register:'<path d="M256,136a8,8,0,0,1-8,8H232v16a8,8,0,0,1-16,0V144H200a8,8,0,0,1,0-16h16V112a8,8,0,0,1,16,0v16h16A8,8,0,0,1,256,136Zm-57.87,58.85a8,8,0,0,1-12.26,10.3C165.75,181.19,138.09,168,108,168s-57.75,13.19-77.87,37.15a8,8,0,0,1-12.25-10.3c14.94-17.78,33.52-30.41,54.17-37.17a68,68,0,1,1,71.9,0C164.6,164.44,183.18,177.07,198.13,194.85ZM108,152a52,52,0,1,0-52-52A52.06,52.06,0,0,0,108,152Z"/>',link:'<path d="M165.66,90.34a8,8,0,0,1,0,11.32l-64,64a8,8,0,0,1-11.32-11.32l64-64A8,8,0,0,1,165.66,90.34ZM215.6,40.4a56,56,0,0,0-79.2,0L106.34,70.45a8,8,0,0,0,11.32,11.32l30.06-30a40,40,0,0,1,56.57,56.56l-30.07,30.06a8,8,0,0,0,11.31,11.32L215.6,119.6a56,56,0,0,0,0-79.2ZM138.34,174.22l-30.06,30.06a40,40,0,1,1-56.56-56.57l30.05-30.05a8,8,0,0,0-11.32-11.32L40.4,136.4a56,56,0,0,0,79.2,79.2l30.06-30.07a8,8,0,0,0-11.32-11.31Z"/>'};function qd(e,t){return!Ws[t]||!/^\s*<a[\s>]/.test(e)?e:e.replace(/<a\b/,`<a data-mw-icon="${t}"`).replace(/<span (class="[^"]*\bnm-)/g,"<span data-mw-badge $1")}function Gd(e){return e.replace(/ data-mw-icon="[\w-]+"/g,"").replace(/<span data-mw-badge /g,"<span ")}var jm=e=>`url("data:image/svg+xml,${`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 256 256'>${e.replace(/"/g,"'")}</svg>`.replace(/%/g,"%25").replace(/</g,"%3C").replace(/>/g,"%3E").replace(/#/g,"%23")}")`,Um={round:"999px",soft:"8px",square:"0"};function Kd(e){if(!e)return[];let t=e.show==="icons",o=e.size?`${e.size}px`:t?"20px":"1.15em",n=[];n.push(`[data-mw-icon] {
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
}`);for(let[r,i]of Object.entries(Ws))n.push(`[data-mw-icon="${r}"] {
  --mw-ic: ${jm(i)};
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
}`),e.tile!=="none"){let r=t?"0":"0.4em 0.75em",i=t?`
  width: calc(var(--mw-ic-size) + 16px) !important;
  height: calc(var(--mw-ic-size) + 16px) !important;`:"";n.push(`[data-mw-icon] {
  display: inline-flex !important;
  align-items: center;
  justify-content: center;
  padding: ${r} !important;${i}
  background: color-mix(in srgb, var(--color-primary) 14%, transparent) !important;
  border-radius: ${Um[e.tile]} !important;
  text-decoration: none;
  box-sizing: border-box;
}`,`[data-mw-icon]:hover,
[data-mw-icon]:focus-visible {
  background: color-mix(in srgb, var(--color-primary) 26%, transparent) !important;
}`)}return n}function Co(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function qs(e,t){let o=e.fields[t];return o?`<!-- |field_${o}| -->`:null}function Xd(e,t){let o=t.slice(4);if(!(o in e))throw new Error(`Missing renderer value {{${t}}}`);return e[o]}function Zd(e,t,o){if(o.includes("|"))return o.split("|").some(n=>Zd(e,t,n));if(o.startsWith("raw:"))return Xd(t,o).trim()!=="";if(o.startsWith("field:"))return qs(e,o.slice(6))!==null;if(o==="board.tagline")return e.board.tagline.trim()!=="";if(o==="board.name")return!0;if(o.startsWith("image:")){let n=o.slice(6);if(n!=="header"&&n!=="background")throw new Error(`Unknown image {{#if ${o}}}`);return!!e.images[n]}throw new Error(`Unknown condition {{#if ${o}}}`)}function Yo(e,t,o={}){let n=/\{\{#(if|unless) ([\w:.|-]+)\}\}((?:(?!\{\{#(?:if|unless) )[\s\S])*?)\{\{\/\1\}\}/g,r=e;for(let i="";i!==r;)i=r,r=r.replace(n,(s,a,l,c)=>Zd(t,o,l)!==(a==="if")?"":a==="if"&&l.split("|").every(d=>d.startsWith("field:"))?c.replace(/^(\s*<[a-zA-Z][\w-]*)(?=[\s>])(?![^>]*data-mw-empty)/,"$1 data-mw-empty-group"):c);if(r=r.replace(/\{\{([\w:.-]+)\}\}/g,(i,s)=>{if(s.startsWith("raw:"))return Xd(o,s);if(s==="board.name")return Co(t.board.name);if(s==="board.tagline")return Co(t.board.tagline);if(s.startsWith("field:")){let a=qs(t,s.slice(6));return a?`<span class="mw-fv" data-mw-empty>${a}</span>`:""}if(s.startsWith("fieldlink:")){let a=qs(t,s.slice(10));return a?`<span class="mw-link-src" data-mw-empty hidden>${a}</span>`:""}throw new Error(`Unknown placeholder {{${s}}}`)}),/\{\{[#/]?[\w:.-]/.test(r))throw new Error("Unclosed or malformed placeholder left in template");return r}function Jd(e){return new Set(Object.keys(e.tokens.elements??{}))}var Gs=e=>`[data-mw-el="${e}"]`;function xi(e,t){return typeof e=="string"?hi[e].css:e[t]}var Wm={none:"none",soft:"0 2px 8px rgba(0, 0, 0, 0.12)",strong:"0 6px 18px rgba(0, 0, 0, 0.3)",glow:"0 0 12px color-mix(in srgb, var(--color-primary) 60%, transparent)",inset:"inset 0 2px 6px rgba(0, 0, 0, 0.25)"},qm={soft:"0 1px 3px rgba(0, 0, 0, 0.35)",glow:"0 0 8px color-mix(in srgb, var(--color-primary) 70%, transparent)",offset:"2px 2px 0 var(--color-primary)",lift:"0 3px 0 rgba(0, 0, 0, 0.2), 0 6px 12px rgba(0, 0, 0, 0.2)"},Gm={soft:"drop-shadow(0 1px 2px rgba(0, 0, 0, 0.35))",glow:"drop-shadow(0 0 6px color-mix(in srgb, var(--color-primary) 70%, transparent))",offset:"drop-shadow(2px 2px 0 var(--color-primary))",lift:"drop-shadow(0 3px 0 rgba(0, 0, 0, 0.2)) drop-shadow(0 6px 8px rgba(0, 0, 0, 0.2))"},Km={none:["text-transform","none"],upper:["text-transform","uppercase"],lower:["text-transform","lowercase"],title:["text-transform","capitalize"],small:["font-variant","small-caps"]},kt=e=>`${Math.round(e*100)/100}px`,Xm=e=>/^[\w-]+$/.test(e)?e:`'${e.replace(/'/g,"")}'`;function Zm(e){let t=[];if(e.hide&&t.push("display: none"),e.font&&t.push(`font-family: ${Xm(e.font)}, var(--font-body)`),e.size!==void 0&&t.push(`font-size: ${kt(e.size)}`),e.weight!==void 0&&t.push(`font-weight: ${e.weight}`),e.italic!==void 0&&t.push(`font-style: ${e.italic?"italic":"normal"}`),e.underline!==void 0&&t.push(`text-decoration-line: ${e.underline?"underline":"none"}`),e.case){let[o,n]=Km[e.case];t.push(`${o}: ${n}`),e.case==="small"&&t.push("text-transform: none")}return e.spacing!==void 0&&t.push(`letter-spacing: ${kt(e.spacing)}`),e.lineHeight!==void 0&&t.push(`line-height: ${e.lineHeight}`),e.align&&t.push(`text-align: ${e.align}`),e.padX!==void 0&&t.push(`padding-left: ${kt(e.padX)}`,`padding-right: ${kt(e.padX)}`),e.padY!==void 0&&t.push(`padding-top: ${kt(e.padY)}`,`padding-bottom: ${kt(e.padY)}`),e.radius!==void 0&&t.push(`border-radius: ${kt(e.radius)}`),e.shadow&&t.push(`box-shadow: ${Wm[e.shadow]}`),e.opacity!==void 0&&t.push(`opacity: ${e.opacity}`),e.textShadow&&t.push(e.textGradient?`filter: ${Gm[e.textShadow]}`:`text-shadow: ${qm[e.textShadow]}`),e.width!==void 0&&t.push(`width: ${kt(e.width)}`,"max-width: 100%"),e.ratio&&e.ratio!=="free"&&t.push(`aspect-ratio: ${Ym[e.ratio]}`,"height: auto","overflow: hidden","object-fit: cover"),e.ratio==="free"&&t.push("aspect-ratio: auto","height: auto"),e.ratio==="circle"?t.push("border-radius: 50%"):e.ratio&&e.radius===void 0&&t.push("border-radius: 0"),e.focus&&t.push(`object-position: ${e.focus}`,`background-position: ${e.focus}`),t.push(...tf(e)),t}var Ym={square:"1 / 1",portrait:"3 / 4",tall:"2 / 3",landscape:"4 / 3",wide:"16 / 9",banner:"3 / 1",circle:"1 / 1"};function Jm(e){let t=[];return e.ratio&&e.ratio!=="free"?t.push("width: 100%","height: 100%","max-width: none","object-fit: cover"):(e.ratio==="free"||e.width!==void 0)&&t.push("width: 100%","height: auto","max-width: none"),e.ratio&&t.push("border-radius: inherit"),e.focus&&t.push(`object-position: ${e.focus}`),t}function Ks(e,t,o){let n=[];e.color&&n.push(`color: ${xi(e.color,t)}`);let r=o??Jo,i=!e.gradient&&e.background?xi(e.background,t):void 0,s=[];if(e.textGradient&&s.push({image:r(e.textGradient),size:"auto",clip:"text"}),e.texture)for(let[a,l]of Qm(e.texture,t))s.push({image:a,size:l,clip:"padding-box"});if(e.gradient&&s.push({image:r(e.gradient),size:"auto",clip:"padding-box"}),!s.length)i&&n.push(`background: ${i}`);else if(s[s.length-1].clip==="text"&&s.push({image:"linear-gradient(transparent, transparent)",size:"auto",clip:"padding-box"}),i&&n.push(`background-color: ${i}`),n.push(`background-image: ${s.map(a=>a.image).join(", ")}`),n.push(`background-size: ${s.map(a=>a.size).join(", ")}`,"background-repeat: repeat","background-position: 0 0"),e.textGradient){let a=s.map(l=>l.clip).join(", ");n.push(`-webkit-background-clip: ${a}`,`background-clip: ${a}`),n.push("-webkit-text-fill-color: transparent","color: transparent")}if(e.stroke&&n.push(`-webkit-text-stroke: ${kt(e.stroke.width*2)} ${xi(e.stroke.color,t)}`,"paint-order: stroke fill"),e.border){let a=e.border,l=`${kt(a.width)} ${a.style} ${xi(a.color,t)}`;n.push(a.sides==="all"?`border: ${l}`:`border-${a.sides}: ${l}`)}return n}function Qm(e,t){let o=`color-mix(in srgb, var(--color-text) ${Math.round(e.strength*100)}%, transparent)`;switch(e.kind){case"dots":return[[`radial-gradient(${o} 1px, transparent 1.6px)`,"10px 10px"]];case"lines":return[[`repeating-linear-gradient(45deg, ${o} 0 1px, transparent 1px 6px)`,"auto"]];case"stripes":return[[`repeating-linear-gradient(-45deg, ${o} 0 10px, transparent 10px 20px)`,"auto"]];case"grid":return[[`linear-gradient(${o} 1px, transparent 1px)`,"16px 16px"],[`linear-gradient(90deg, ${o} 1px, transparent 1px)`,"16px 16px"]];case"crosshatch":return[[`repeating-linear-gradient(45deg, ${o} 0 1px, transparent 1px 7px)`,"auto"],[`repeating-linear-gradient(-45deg, ${o} 0 1px, transparent 1px 7px)`,"auto"]];case"grain":{let n=t==="dark"?1:0,r=Math.round(e.strength*2*100)/100,i=`<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 ${n} 0 0 0 0 ${n} 0 0 0 0 ${n} ${r} 0 0 0 0'/></filter><rect width='100%' height='100%' filter='url(#n)'/></svg>`;return[[Qd(i),"160px 160px"]]}}}var Qd=e=>`url("data:image/svg+xml,${e.replace(/%/g,"%25").replace(/</g,"%3C").replace(/>/g,"%3E").replace(/#/g,"%23")}")`,ef={wave:"M0 0H40V10C35 0 25 0 20 10S5 20 0 10Z",scallop:"M0 0H40V6A10 10 0 0 1 20 6A10 10 0 0 1 0 6Z",zigzag:"M0 0H40V8L30 20L20 8L10 20L0 8Z",torn:"M0 0H40V12L37 15L33 11L29 17L25 12L21 16L17 10L13 14L9 11L5 16L0 12Z",steps:"M0 0H40V8H30V18H20V8H10V18H0Z",drip:"M0 0H40V6H35C35 6 35 17 32 17S29 6 29 6H17C17 6 17 12 15 12S13 6 13 6H0Z"};function Yd(e,t){let o=`<path d='${ef[e]}'/>`;return Qd(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 20' preserveAspectRatio='none'>${t?`<g transform='matrix(1 0 0 -1 0 20)'>${o}</g>`:o}</svg>`)}function tf(e){let t=e.edge;if(!t)return[];let o=t.size,n=`${o*2}px ${o}px`,r=`${Yd(t.shape,!0)} top center / ${n} repeat-x`,i=`${Yd(t.shape,!1)} bottom center / ${n} repeat-x`,s=(d,p)=>`linear-gradient(#000 0 0) ${d} / 100% calc(100% - ${p}px) no-repeat`,a=t.side==="bottom"?[i,s("top",o-1)]:t.side==="top"?[r,s("bottom",o-1)]:[r,i,s("center",2*o-2)],l=[`-webkit-mask: ${a.join(", ")}`,`mask: ${a.join(", ")}`],c=(e.padY??6)+o;return t.side!=="top"&&l.push(`padding-bottom: ${kt(c)}`),t.side!=="bottom"&&l.push(`padding-top: ${kt(c)}`),l}var Xs=(e,t)=>t.length?`${e} {
${t.map(o=>`  ${o} !important;`).join(`
`)}
}`:"";function ep(e){let t=[],o=e.tokens.themes,n=o.defaultTheme,r=n==="light"?"dark":"light";for(let[i,s]of Object.entries(e.tokens.elements??{}))if(t.push(Xs(Gs(i),[...Zm(s),...Ks(s,n)])),t.push(Xs(`${Gs(i)} img`,Jm(s))),o[r]){let a=Ks(s,n).join(),l=Ks(s,r);l.join()!==a&&t.push(Xs(`:root[data-theme="${r}"] ${Gs(i)}`,l))}return t.filter(Boolean)}function ki(e){return/^[\w-]+$/.test(e)?e:`'${e.replace(/'/g,"")}'`}function Si(e){return`${Math.round(e*1e3)/10}%`}function wr(e){let t=e.tokens.backdrop?.kind;return t==="gradient"&&e.tokens.backdrop?.gradient?"gradient":t==="plain"?"plain":e.images.background?"photo":"plain"}function St(e){return(e.stops?.length?[...e.stops]:[{color:e.from,at:0},{color:e.to,at:100}]).sort((o,n)=>o.at-n.at)}function Jo(e,t=1){let o=i=>t>=1?i:`color-mix(in srgb, ${i} ${Si(t)}, transparent)`,n=St(e).map(i=>`${o(i.color)} ${Math.round(i.at*10)/10}%`).join(", "),r=`at ${e.x??50}% ${e.y??50}%`;return e.shape==="radial"?`radial-gradient(circle ${r}, ${n})`:e.shape==="conic"?`conic-gradient(from ${e.angle}deg ${r}, ${n})`:`linear-gradient(${e.angle}deg, ${n})`}function of(e){let t=[];for(let[o,n]of Object.entries(e)){let r=n.blur??(n.fill==="blur"||n.fill==="field"?24:0),i=r?`blur(${ut(r)}) saturate(1.1) var(--bg-filter)`:"none",s=n.fill==="image"&&n.image?`background: url("${n.image}") center / cover no-repeat;`:n.fill==="color"&&n.color?`background: ${n.color};`:n.fill==="gradient"&&n.gradient?`background: ${Jo(n.gradient)};`:n.fill==="group"?"background: currentColor;":"";if(o==="header"){s&&t.push(`#logo .mw-box-header {
  ${s.replace(";"," !important;")}
}`);continue}let a=`.mw-cover-${o}`;if(n.fill==="blur"){n.blur!==void 0&&t.push(`${a} .mw-cover-back img {
  filter: ${i} !important;
}`);continue}if(n.fill==="field"){t.push(`${a}.mw-cover-has .mw-cover-back img {
  display: none !important;
}`),t.push(`${a}.mw-cover-has .mw-cover-back {
  background: var(--mw-cover-img) center / cover no-repeat;
  filter: ${i};
}`),n.blur!==void 0&&t.push(`${a}:not(.mw-cover-has) .mw-cover-back img {
  filter: ${i} !important;
}`);continue}s&&(t.push(`${a} .mw-cover-back img {
  display: none !important;
}`),t.push(`${a} .mw-cover-back {
  ${s}
  filter: ${n.fill==="image"?i:"none"};
}`))}return t}function nf(e){if(e.gradient)return Jo(e.gradient,e.strength);let t=`color-mix(in srgb, ${e.color} ${Si(e.strength)}, transparent)`;return`linear-gradient(${t}, ${t})`}function Zs(e,t,o,n,r){return[...n?[`--bg-image: ${Jo(n)};`,"--bg-filter: none;"]:[`--bg-filter: brightness(${t.brightness}) saturate(${t.saturation});`],...r&&!n?[`--bg-image: ${nf(r.layer)}, url("${r.photo}");`]:[],`--color-bg: ${e.background};`,`--color-white: ${e.surface};`,`--color-accent: ${e.surfaceAlt};`,`--color-primary: ${e.accent};`,`--color-on-primary: ${e.onAccent};`,`--color-secondary: ${e.link};`,`--color-text: ${e.text};`,`--color-text-light: ${e.textMuted};`,`--color-link: ${e.link};`,`--color-link-hover: ${e.accent};`,`--color-border: ${e.border};`,`--color-border-dark: ${e.borderStrong??`color-mix(in srgb, ${e.border} 70%, ${e.text})`};`,`--color-card-bg: color-mix(in srgb, ${e.card??e.surfaceAlt} ${Si(o.card)}, transparent);`,`--color-card-bg-alt: color-mix(in srgb, ${e.panel??e.surface} ${Si(o.panel)}, transparent);`]}var rf={compact:.75,cozy:1,spacious:1.3},sf={none:0,soft:.08,strong:.25};function ut(e){return`${Math.round(e*100)/100}px`}function tp(e){let t=e.tokens,o=t.typography,n=rf[t.shape.density],r=sf[t.shape.shadow],i=[`--font-decorative: ${ki(o.headingFont)}, serif;`,`--font-display: ${ki(o.labelFont??o.bodyFont)}, sans-serif;`,`--font-body: ${ki(o.bodyFont)}, sans-serif;`,`--font-size-base: ${ut(o.baseSizePx)};`,`--font-size-small: ${ut(o.baseSizePx/o.scaleRatio)};`,`--font-size-medium: ${ut(o.baseSizePx)};`,`--font-size-large: ${ut(o.baseSizePx*o.scaleRatio)};`,"--font-shadow-small: none;",`--spacing-xs: ${ut(4*n)};`,`--spacing-sm: ${ut(8*n)};`,`--spacing-md: ${ut(16*n)};`,`--spacing-lg: ${ut(24*n)};`,`--spacing-xl: ${ut(36*n)};`,"--avatar-userbar: 75px;","--avatar-miniprofile: 200px;","--avatar-topic: 36px;","--width-wrapper: 1200px;","--width-inner: 1100px;",`--radius-sm: ${ut(t.shape.radiusPx)};`,`--radius-md: ${ut(t.shape.radiusPx*1.25)};`,"--radius-lg: 999px;",`--border-width: ${ut(t.shape.borderWidthPx)};`,"--transition-speed: 0.2s;",`--color-shadow: rgba(0, 0, 0, ${r});`,`--shadow-small: 0 2px 8px rgba(0, 0, 0, ${r});`,`--shadow-medium: -1px 3px 8px rgba(0, 0, 0, ${r*2});`,`--shadow-large: 5px 6px 8px rgba(0, 0, 0, ${r*2});`,`--bg-image: ${e.images.background&&wr(e)==="photo"?`url("${e.images.background}")`:"none"};`,`--header-image: ${e.images.header?`url("${e.images.header}")`:"none"};`],s=t.themes,a=s[s.defaultTheme],l=[],c=[],d=t.backgroundDim,p=b=>wr(e)==="gradient"?t.backdrop.gradient[b]:void 0,u=b=>{let M=t.backdrop?.overlay?.[b];return M&&e.images.background&&wr(e)==="photo"&&M.strength>0?{photo:e.images.background,layer:M}:void 0};l.push(`:root {
  ${[...i,...Zs(a,d[s.defaultTheme],t.panelOpacity[s.defaultTheme],p(s.defaultTheme),u(s.defaultTheme))].join(`
  `)}
}`);for(let b of["light","dark"]){let M=s[b];M&&l.push(`:root[data-theme="${b}"] {
  ${Zs(M,d[b],t.panelOpacity[b],p(b),u(b)).join(`
  `)}
}`)}if(s.light&&s.dark)for(let b of["light","dark"]){let M=s[b];l.push(`@media (prefers-color-scheme: ${b}) {
  :root:has(#redirect-screen) {
    ${Zs(M,d[b],t.panelOpacity[b],p(b),u(b)).join(`
    `)}
  }
}`)}let f=b=>Object.entries(t.groupColors).map(([M,S])=>`--group-${M}: ${typeof S=="string"?S:S[b]};`);if(Object.keys(t.groupColors).length){l.push(`:root {
  ${f(s.defaultTheme).join(`
  `)}
}`);for(let b of["light","dark"])s[b]&&l.push(`:root[data-theme="${b}"] {
  ${f(b).join(`
  `)}
}`)}for(let b of Object.keys(t.groupColors)){let M=`.group-${b}`;l.push(`${M},
${M} a:link,
${M} a:visited,
${M} a:hover,
${M} a:focus,
${M} a:active {
  color: var(--group-${b});
}`)}l.push(...of(t.covers??{})),l.push(...Kd(t.menuIcons)),c.push(...ep(e));let h={topLeft:"top-left",topRight:"top-right",bottomRight:"bottom-right",bottomLeft:"bottom-left"};for(let[b,M]of Object.entries(t.shape.corners??{})){let S=ai.filter(w=>M[w]!==void 0);if(!S.length)continue;let O=S.map(w=>`  border-${h[w]}-radius: ${ut(M[w])} !important;`).join(`
`),C=b==="header"||b==="navigation"?"":`
  overflow: clip;`;l.push(`.mw-box-${b} {
${O}${C}
}`)}for(let[b,M]of Object.entries(t.avatars??{})){let S=lf(M);S.length&&l.push(`.mw-av-${b} img:not([aria-hidden="true"] img) {
${S.map(O=>`  ${O} !important;`).join(`
`)}
}`)}for(let[b,M]of Object.entries(t.typography.spotFonts??{})){let S=sd[b];S&&l.push(`${S} {
  font-family: ${ki(M)}, var(--font-body) !important;
}`)}return l.push(...c),l.join(`

`)+`
`}function op(e){let t=e.tokens.typography;return`https://fonts.googleapis.com/css2?${[...new Set([t.headingFont,t.bodyFont,t.labelFont,...Object.values(t.spotFonts??{}),...Object.values(e.tokens.elements??{}).map(r=>r.font)].filter(r=>!!r))].map(r=>`family=${encodeURIComponent(r).replace(/%20/g,"+")}`).join("&")}&display=swap`}var af={border:"--color-border-dark",accent:"--color-accent",link:"--color-link",text:"--color-text"};function lf(e){let t=[],o=`var(${af[e.frameColor??"border"]})`;return e.shape==="square"&&t.push("border-radius: 0"),e.shape==="rounded"&&t.push("border-radius: 14px"),e.shape==="arch"&&t.push("border-radius: 999px 999px 0 0"),e.shape==="circle"&&t.push("border-radius: 50%","aspect-ratio: 1 / 1","height: auto","object-fit: cover"),(e.shape==="arch"||e.focus)&&t.push("object-fit: cover"),e.focus&&t.push(`object-position: center ${e.focus}`),e.frame==="none"&&t.push("border: 0","outline: 0"),e.frame==="thin"&&t.push(`border: 2px solid ${o}`,"outline: 0"),e.frame==="thick"&&t.push(`border: 5px solid ${o}`,"outline: 0"),e.frame==="double"&&t.push(`border: 6px double ${o}`,"outline: 0"),e.frame==="floating"&&t.push("border: 0",`outline: 2px solid ${o}`,"outline-offset: 4px"),e.frameColor&&!e.frame&&t.push(`border-color: ${o}`,`outline-color: ${o}`),e.frame&&e.frame!=="none"&&t.push("box-sizing: border-box"),[...new Set(t)]}var Js=["none","botanical","celestial","deco","minimal"];function cf(e){let t=e+1831565813>>>0;return()=>{t=t+1831565813>>>0;let o=t;return o=Math.imul(o^o>>>15,o|1),o^=o+Math.imul(o^o>>>7,o|61),((o^o>>>14)>>>0)/4294967296}}var ye=e=>Number(e.toFixed(2));function Ct(e,t,o){return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${e} ${t}" fill="none" stroke="#000" stroke-linecap="round" stroke-linejoin="round">${o}</svg>`}function Ye(e,t,o,n,r){let i=o*Math.PI/180,s=e+Math.cos(i)*n,a=t+Math.sin(i)*n,l=n*.38,c=-Math.sin(i)*l,d=Math.cos(i)*l,p=(e+s)/2,u=(t+a)/2;if(!r)return`<path fill="#000" stroke="none" d="M${ye(e)} ${ye(t)} Q${ye(p+c)} ${ye(u+d)} ${ye(s)} ${ye(a)} Q${ye(p-c)} ${ye(u-d)} ${ye(e)} ${ye(t)}Z"/>`;let f=-Math.sin(i)*.45,h=Math.cos(i)*.45,b=(M,S,O)=>`M${ye(e+M)} ${ye(t+S)} Q${ye(p+c*O+M)} ${ye(u+d*O+S)} ${ye(s)} ${ye(a)} L${ye(e+M)} ${ye(t+S)}Z`;return`<path fill="#000" stroke="none" d="${b(f,h,1)} ${b(-f,-h,-1)}"/>`}function Ys(e,t,o){return`M${ye(e-o)} ${ye(t)} a${o} ${o} 0 1 0 ${ye(o*2)} 0 a${o} ${o} 0 1 0 ${ye(-o*2)} 0Z`}function On(e,t,o,n,r,i=0,s=-90){let a=[];for(let c=0;c<o*2;c++){let d=c%2===0?n:r,p=(s+c*180/o)*Math.PI/180;a.push(`${ye(e+Math.cos(p)*d)} ${ye(t+Math.sin(p)*d)}`)}let l=`M${a.join(" L")}Z`;return i>0?`<path fill="#000" fill-rule="evenodd" stroke="none" d="${l} ${Ys(e,t,i)}"/>`:`<path fill="#000" stroke="none" d="${l}"/>`}function df(e,t){let o=t>.6,n=1+Math.round(t*3),r=e()<.5,i=e()<.5?1:3,s='<path stroke-width="1.4" d="M12 22 Q12 14 12 4"/>';i===1?s+=Ye(12,16,-60,9,o)+Ye(12,12,-120,9,o):s+=Ye(12,18,-35,8,o)+Ye(12,14,-145,8,o)+Ye(12,10,-90,7,o),r&&t>.3&&(s+='<circle fill="#000" stroke="none" cx="17" cy="6" r="1.6"/>');let a='<path stroke-width="1.2" d="M8 12 Q50 6 100 12 T192 12"/>';for(let d=1;d<=n;d++){let p=d*(70/(n+1));a+=Ye(100-p-10,10,-150-e()*20,8,o),a+=Ye(100+p+10,10,-30+e()*20,8,o)}let l=Math.floor(e()*3);if(l===0)a+=Ye(100,12,-90,10,o)+Ye(100,12,-45,9,o)+Ye(100,12,-135,9,o),r&&(a+='<circle fill="#000" stroke="none" cx="100" cy="17" r="2"/>');else if(l===1)a+=Ye(100,16,-60,12,o)+Ye(100,16,-120,12,o),a+='<circle fill="#000" stroke="none" cx="100" cy="16" r="2.2"/>';else{for(let d=0;d<5;d++)a+=Ye(100,12,-90+d*72,8,!1);a+=`<path fill="#000" fill-rule="evenodd" stroke="none" d="${Ys(100,12,3)} ${Ys(100,12,1.4)}"/>`}let c='<path stroke-width="1.4" d="M4 44 Q4 4 44 4"/>';return c+=Ye(6,30,-20,9,o)+Ye(18,8,70,9,o),t>.4&&(c+=Ye(9,18,-45,8,o)+Ye(30,6,30,8,o)),{divider:Ct(200,24,a),mark:Ct(24,24,s),corner:Ct(48,48,c)}}function pf(e,t){let o=[4,5,6,8][Math.floor(e()*4)],n=e()<.4,r=n?'<path fill="#000" stroke="none" d="M15 3 A9 9 0 1 0 21 17 A7 7 0 1 1 15 3Z"/>'+On(19,6,4,2.6,.9):On(12,12,o,10,o>5?4.5:4,t>.6?1.6:0),i=2+Math.round(t*4),s='<path stroke-width="0.9" d="M6 12 H82 M118 12 H194"/>';for(let c=0;c<i;c++){let d=14+c*(62/i);s+=On(d,12+(e()-.5)*6,4,1.8+e()*1.4,.7),s+=On(200-d,12+(e()-.5)*6,4,1.8+e()*1.4,.7)}s+=n?'<path fill="#000" stroke="none" d="M103 3 A9 9 0 1 0 109 17 A7 7 0 1 1 103 3Z"/>':On(100,12,o,10,o>5?4.5:4);let a='<path stroke-width="0.9" d="M4 40 Q6 6 40 4"/>',l=2+Math.round(t*3);for(let c=0;c<=l;c++){let d=c/l,p=(1-d)*(1-d)*4+2*(1-d)*d*6+d*d*40,u=(1-d)*(1-d)*40+2*(1-d)*d*6+d*d*4;a+=On(p,u,4,c%2?2:3.2,.9)}return{divider:Ct(200,24,s),mark:Ct(24,24,r),corner:Ct(48,48,a)}}function uf(e,t){let o=3+Math.round(t*4),n=e()<.6,r=(d,p,u)=>{let h="";for(let b=0;b<o;b++){let M=Math.PI-b*Math.PI/o-(b===0?0:.035),S=Math.PI-(b+1)*Math.PI/o+(b===o-1?0:.07/2);h+=`M${ye(d)} ${ye(p)} L${ye(d+Math.cos(M)*u)} ${ye(p-Math.sin(M)*u)} A${u} ${u} 0 0 1 ${ye(d+Math.cos(S)*u)} ${ye(p-Math.sin(S)*u)}Z `}return`<path fill="#000" stroke="none" d="${h.trim()}"/>`},i=(d,p,u)=>`<path fill="#000" fill-rule="evenodd" stroke="none" d="M${d} ${p-u} L${d+u} ${p} L${d} ${p+u} L${d-u} ${p}Z M${d} ${p-u/2} L${d+u/2} ${p} L${d} ${p+u/2} L${d-u/2} ${p}Z M${d} ${p-u/5} L${d+u/5} ${p} L${d} ${p+u/5} L${d-u/5} ${p}Z"/>`,s=n?r(12,20,10):i(12,12,10),a='<path stroke-width="1" d="M6 10 H74 L80 7 H88 M6 14 H74 L80 17 H88 M194 10 H126 L120 7 H112 M194 14 H126 L120 17 H112"/>';a+=n?r(100,18,10):i(100,12,10),t>.5&&(a+='<polygon fill="#000" stroke="none" points="40,12 43,9 46,12 43,15"/><polygon fill="#000" stroke="none" points="154,12 157,9 160,12 157,15"/>');let l=2+Math.round(t*2),c="";for(let d=0;d<l;d++){let p=4+d*6;c+=`<path stroke-width="1.2" d="M${p} 44 V${p} H44"/>`}return t>.5&&(c+=`<polygon fill="#000" stroke="none" points="${4+l*6},${4+l*6} ${7+l*6},${1+l*6} ${10+l*6},${4+l*6} ${7+l*6},${7+l*6}"/>`),{divider:Ct(200,24,a),mark:Ct(24,24,s),corner:Ct(48,48,c)}}function hf(e,t){let o=["dot","diamond","bracket"][Math.floor(e()*3)],n=(a,l,c)=>o==="dot"?`<circle fill="#000" stroke="none" cx="${a}" cy="${l}" r="${c}"/>`:o==="diamond"?`<polygon fill="#000" stroke="none" points="${a},${l-c*1.4} ${a+c*1.4},${l} ${a},${l+c*1.4} ${a-c*1.4},${l}"/>`:`<path stroke-width="1.5" d="M${a-c} ${l-c*2} H${a-c*2} V${l+c*2} H${a-c} M${a+c} ${l-c*2} H${a+c*2} V${l+c*2} H${a+c}"/>`,r=n(12,12,4),i='<path stroke-width="1" d="M8 12 H88 M112 12 H192"/>'+n(100,12,4);t>.4&&(i+=n(8,12,1.6)+n(192,12,1.6)),t>.7&&(i+=n(94,12,1)+n(106,12,1));let s='<path stroke-width="1.2" d="M4 30 V4 H30"/>';return t>.5&&(s+='<path stroke-width="1" d="M10 22 V10 H22"/>'),{divider:Ct(200,24,i),mark:Ct(24,24,r),corner:Ct(48,48,s)}}function np(e){let t=e.family;if(!Js.includes(t))throw new Error(`Unknown ornament family "${e.family}"`);if(t==="none"||e.amount<=0&&!e.places)return null;let o=cf(e.seed),n=Math.min(1,Math.max(0,e.ornate??.5)),r=t==="botanical"?df(o,n):t==="celestial"?pf(o,n):t==="deco"?uf(o,n):hf(o,n);return{...r,corner:mf(r.corner)}}function mf(e){return e.replace(/stroke-width="([\d.]+)"/g,(t,o)=>`stroke-width="${ye(Number(o)*1.9)}"`)}var ff=["forums","posts","profile","topics","members","stats"];function vr(e){let t={header:!1,headings:!1,posts:!1,marks:!1,corners:[]};if(e.family==="none")return t;if(e.places)return e.places;if(e.amount<=0)return t;let o=gf(e.amount);return{header:!0,headings:!0,posts:!0,marks:o!=="light",corners:o==="heavy"?[...ff]:[]}}function rp(e){let t=[];for(let o of["header","headings","posts","marks"])e[o]&&t.push(`mw-orn-${o}`);return e.corners.length&&t.push("mw-orn-corners",...e.corners.map(o=>`mw-orn-corners-${o}`)),t}function gf(e){return e<=0?"none":e<.4?"light":e<.75?"medium":"heavy"}var bf=/^<svg xmlns="http:\/\/www\.w3\.org\/2000\/svg"[^>]*>(?:<(?:path|circle|polygon|line|rect)\b[^<>]*\/>)*<\/svg>$/;function ip(e,t){return bf.test(t)?t.length>6e3?`${e} ornament is too large`:null:`${e} ornament uses elements outside the shape grammar`}function Ci(e){return`url("data:image/svg+xml,${encodeURIComponent(e).replace(/'/g,"%27").replace(/"/g,"%22")}")`}function wf(e,t,o){let n=t.modifiers??{};for(let i of Object.keys(o))if(!(i in n))throw new Error(`${t.id} has no option "${i}"`);let r=t.bodyClass?[t.bodyClass]:[];for(let[i,s]of Object.entries(n)){let a=o[i]??s.default;if(!s.values.includes(a))throw new Error(`${t.id} option "${i}" must be one of ${s.values.join(", ")}, not ${String(a)}`);r.push(`mw-${e.toLowerCase()}-${i}-${String(a)}`)}return r}function sp(e,t,o){return(e.parts.navigation.modifiers.place??t.modifiers?.place?.default??"above")==="below"?{navigation:"","navigation-below":o}:{navigation:o,"navigation-below":""}}var vf=["above","under","left","right","footer"];function ap(e){let t=Object.fromEntries(vf.map(n=>[`zone-${n}`,""]));return{header:e.replace(/<!--mw-zone:(above|under|left|right|footer)-->([\s\S]*?)<!--\/mw-zone-->/g,(n,r,i)=>(/^\s*<(\w+)[^>]*>\s*<\/\1>\s*$/.test(i)||(t[`zone-${r}`]+=i),"")),...t}}function yf(e){let t=e.tokens.toggle??{spot:"corner",look:"icon"},o=JSON.stringify({spot:t.spot,look:t.look,light:t.custom?.light??"",dark:t.custom?.dark??""});return JSON.stringify(o).slice(1,-1).replace(/</g,"\\u003c")}function lp(e,t,o){let n=[],r=Ie.flatMap(S=>wf(S,t[S].manifest,e.parts[S].modifiers));for(let S of Ie)r.push(`mw-part-${S}-${e.parts[S].part.split(".").pop()}`);let i=e.tokens.forumImages,s=i.style==="auto"?t.index.manifest.forumImageDefault??"banner":i.style,a={none:"wide",thumbnail:"square",banner:"wide",tile:"landscape"},l=i.place==="auto"||!i.place?t.index.manifest.forumImagePlace??"auto":i.place,c=l==="left"||l==="right"||l==="alternate",d=i.shape==="auto"?c&&s!=="thumbnail"?"landscape":a[s]:i.shape;r.push(`mw-forumimg-${s}`,`mw-forumimg-shape-${d}`,`mw-forumimg-focus-${i.focus}`,`mw-forumimg-place-${l}`);let p=e.tokens.ornament,u=np(p);u&&r.push(`mw-ornament-${p.family}`,...rp(vr(p)));for(let[S,O]of Object.entries(u??{})){let C=ip(S,O);C&&n.push({check:"ornament",message:C})}let f=u?`:root {
  --orn-divider: ${Ci(u.divider)};
  --orn-mark: ${Ci(u.mark)};
  --orn-corner: ${Ci(u.corner)};
}
`:`:root {
  --orn-divider: none;
  --orn-mark: none;
  --orn-corner: none;
}
`,h=e.tokens.themes,b={"theme-init":o.themeInit.trim(),"fonts-href":op(e),"body-class":r.join(" "),"theme-toggle":h.light&&h.dark?"yes":"",phonebar:(e.parts.navigation.modifiers.phonebar??t.navigation.manifest.modifiers?.phonebar?.default)===!0?"yes":"","base-script":Yo(o.baseJs,e,{"default-theme":h.defaultTheme,"toggle-config":yf(e)}).trim(),"native-script":o.nativeJs.trim()};return{css:[tp(e),o.css.base,o.css.extra,o.css.native,o.css.frames,o.css.subforums,o.css.stock,f+o.css.ornament,...Ie.map(S=>t[S].css)].join(`
`),bodyClasses:r,raw:b,issues:n}}function cp(e,t){let o=Object.fromEntries(Object.entries(e.blocks).filter(n=>typeof n[1]=="string"));return{label:e.label,template:e.template,kinds:Object.keys(o),blocks:o,default:[...e.default],axis:e.axis??"column",...e.grid?{grid:e.grid}:{},...t?{layout:t}:{}}}var dp=(e,t)=>t.length&&e.wrap?`${e.wrap[0]}${t.join(`
`)}${e.wrap[1]}`:t.join(`
`),pp=e=>typeof e=="string"?e:e.kind;function xf(e,t){return e.replace(/<([a-zA-Z][\w-]*)/,o=>`${o} ${t}`)}function up(e,t,o,n){let r=(s,a)=>{let l=o(s);return e.template==="wrapper"&&(l=qd(l,pp(s.entry))),a&&(l=a(l)),n&&(l=xf(l,`data-mw-piece="${n}/${s.id}" data-mw-kind="${pp(s.entry)}"`)),l};if(t.grid){if(!t.pieces.length&&!n)return"";let s=t.grid,a=e.grid??Go,l=t.pieces.map(p=>p.cell),c={cols:s.cols,rows:Math.max(s.rows??1,Ds(l)),fill:!!a.fill&&!!e.grid,gapX:s.gapX,gapY:s.gapY,rowMin:s.rowMin,cells:l},d=t.pieces.map(p=>r(p,u=>{let{attrs:f,style:h}=Ud(p.cell,p.layer);return kf(u,f,h)}));return dp(e,[`${jd(c,n,!e.grid)}
${d.join(`
`)}
</div>`])}if(n&&!t.pieces.length)return`<mw-drop data-mw-slot="${n}"></mw-drop>`;let i=t.pieces.map(s=>r(s));return dp(e,n&&i.length?[`<!--mw-slot ${n}-->`,...i,"<!--/mw-slot-->"]:i)}function kf(e,t,o){let n=/<([a-zA-Z][\w-]*)((?:\s+[^>]*?)?)(\/?)>/.exec(e);if(!n)return e;let r=/\sstyle="([^"]*)"/.exec(n[2]),i=r?n[2].replace(r[0],""):n[2],s=r?`${o};${r[1]}`:o;return e.slice(0,n.index)+`<${n[1]} ${t} style="${s}"${i}${n[3]}>`+e.slice(n.index+n[0].length)}var hp=/\{\{label:(\w+)\|([^}]*)\}\}/g,Sf=/\{\{#if field:(\w+)\}\}((?:(?!\{\{#if|\{\{\/if\}\})[\s\S])*?)\{\{\/if\}\}/g;function Cf(e){return[...e.matchAll(hp)].map(t=>({role:t[1],label:t[2]}))}function mp(e,t,o){let n=new Set(t.map(r=>r.role));for(let r of[...o.hide??[],...Object.keys(o.labels??{})])if(!n.has(r))throw new Error(`${e} has no fact "${r}"`);for(let r of Object.values(o.labels??{}))if(!Zt(r))throw new Error(`${e}: bad words for a fact`);if(t.length&&t.every(r=>o.hide?.includes(r.role)))throw new Error(`${e} hides every fact. Take the piece out instead.`)}function Lf(e,t){let o=new Set(t?.hide??[]);return e.replace(Sf,(n,r)=>o.has(r)&&n.includes(`{{label:${r}|`)?"":n).replace(hp,(n,r,i)=>t?.labels?.[r]!==void 0?Co(t.labels[r]):i)}function Ef(e,t){let o=new Set(t?.hide??[]);return e.replace(/<mw-f k="(\w+)">([\s\S]*?)<\/mw-f>/g,(n,r,i)=>o.has(r)?"":i).replace(/<mw-l k="(\w+)">([\s\S]*?)<\/mw-l>/g,(n,r,i)=>t?.labels?.[r]!==void 0?Co(t.labels[r]):i)}var Li=e=>typeof e=="string"?e:e.kind,$f=e=>lo.includes(e),Af={fact:"fact",link:"link"},fp=e=>typeof e=="string"||e.kind==="text"?void 0:e.style;function Mf(e,t){let o=Li(t);return fp(t)?Af[o]:e.blocks[o]}var Ei=(e,t)=>t.block??Mf(e,t.entry),Tf=e=>e.block?`b:${e.block}`:fp(e.entry)?`${Li(e.entry)}-styled`:Li(e.entry);function gp(e,t,o){let n=Mn.exec(o)?.[2];return n?e.replaceAll(`data-mw-el="${t}@`,`data-mw-el="${t}~${n}@`).replace(/(\s(?:id|for))="([^"]+)"/g,(r,i,s)=>`${i}="${s}-${n}"`).replace(/(\saria-(?:labelledby|describedby|controls|owns))="([^"]+)"/g,(r,i,s)=>`${i}="${s.split(/\s+/).map(a=>`${a}-${n}`).join(" ")}"`).replace(/(\shref)="#([^"]+)"/g,(r,i,s)=>`${i}="#${s}-${n}"`):e}function Rf(e){if(typeof e=="string")throw new Error(`"${e}" needs its settings`);if(e.kind==="text"){if(!Ln(e.text))throw new Error("Bad words for a text piece");return}if(!Zt(e.label))throw new Error(`Bad label for a ${e.kind}`);if(e.kind==="fact"&&!(Number.isInteger(e.field)&&e.field>=1&&e.field<=xd))throw new Error(`Bad field number ${String(e.field)}`);if(e.kind==="link"&&!Cn(e.href))throw new Error("Bad link address");let t=e.kind==="fact"?vd:yd;if(e.style!==void 0&&!Object.hasOwn(t,e.style))throw new Error(`Bad style for a ${e.kind}`)}function bp(e,t,o){return typeof t=="string"?e:e.replace(/\{\{custom:(\w+)\}\}|<mw-cv k="(\w+)"><\/mw-cv>/g,(n,r,i)=>{let s=r??i;if(t.kind==="text"){if(s==="text")return Co(t.text).replace(/\r?\n/g,"<br>");throw new Error(`{{custom:${s}}} does not fit a text piece`)}if(s==="label")return Co(t.label);if(s==="style")return t.style?` mwb-s-${t.style}`:"";if(s==="href"&&t.kind==="link")return Co(t.href);if(s==="value"&&t.kind==="fact")return`<span class="mw-fv" data-mw-empty>${o(t.field)}</span>`;throw new Error(`{{custom:${s}}} does not fit a ${t.kind}`)})}var _f=/\{\{slot:([\w-]+)\}\}/g;function $i(e,t){let o=e.slots??{};for(let r of Object.keys(t.slots??{}))if(!(r in o))throw new Error(`${e.id} has no slot "${r}"`);let n={};for(let[r,i]of Object.entries(o)){let s=t.slots?.[r]??Jt(cp(i));if(s.pieces.length>pt)throw new Error(`${e.id} slot "${r}" holds more than ${pt} pieces`);let a=new Set;for(let l of s.pieces){let c=Li(l.entry);if(!(c in Xt))throw new Error(`Unknown piece "${c}"`);if(!l.block&&!i.blocks[c])throw new Error(`${e.id} slot "${r}" cannot hold "${c}"`);if(l.block&&!/^[\w-]+$/.test(l.block))throw new Error(`Bad block id ${l.block}`);if($f(c)){Rf(l.entry);continue}if(typeof l.entry!="string")throw new Error(`"${c}" takes no settings`);if(a.has(l.id))throw new Error(`${e.id} slot "${r}" holds "${l.id}" twice`);a.add(l.id)}if(s.grid){for(let l of s.pieces)if(!l.cell)throw new Error(`${e.id} slot "${r}": "${l.id}" has no cell`)}n[r]=s}return n}function Of(e,t,o){let n=e.slots?.[t];if(!n)throw new Error(`${e.id} uses {{slot:${t}}} but part.json has no such slot`);if(n.template!==o)throw new Error(`${e.id} slot "${t}" sits in ${o}, not ${n.template}`);return n}function wp(e,t,o,n,r,i=!1){let s=$i(o,n),a=e,l=new Set;for(;/\{\{slot:/.test(a);)if(a=a.replace(_f,(d,p)=>{if(l.has(p)&&t!=="wrapper")throw new Error(`${o.id} slot "${p}" shows twice`);return l.add(p),c(p)}),l.size>Object.keys(o.slots??{}).length+1)throw new Error(`${o.id}: slots inside slots go too deep`);return a;function c(d){let p=Of(o,d,t);return up(p,s[d],u=>{let f=Ei(p,u),h=gp(r(f),f,u.id);return typeof u.entry!="string"?bp(h,u.entry,b=>`<!-- |field_${b}| -->`):(u.settings&&mp(`${o.id} slot "${d}" ${u.entry}`,Cf(h),u.settings),Lf(h,u.settings))},i?`${o.section}/${d}`:void 0)}}function vp(e,t,o,n=!1,r=()=>{}){if(!e.includes("<mw-slotset"))return e;let i=$i(t,o);return e.replace(/<mw-slotset n="([\w-]+)">([\s\S]*?)<\/mw-slotset>/g,(s,a,l)=>{let c=new Map;for(let h of l.matchAll(/<mw-b k="([\w:-]+)">([\s\S]*?)<\/mw-b>/g))c.set(h[1],h[2]);let d=/<mw-fieldvals>([\s\S]*?)<\/mw-fieldvals>/.exec(l)?.[1],p=d?JSON.parse(d):{},u=i[a];if(!u)throw new Error(`${t.id} has no slot "${a}"`);let f=t.slots[a];return up(f,u,h=>{let b=Ei(f,h),M=gp(c.get(Tf(h))??(h.block?r(h.block):void 0)??"",b,h.id);return typeof h.entry!="string"?bp(M,h.entry,S=>p[S]??""):(h.settings&&mp(`${t.id} slot "${a}" ${h.entry}`,[...M.matchAll(/<mw-f k="(\w+)">/g)].map(S=>({role:S[1],label:""})),h.settings),Ef(M,h.settings))},n?`${t.section}/${a}`:void 0)})}function yp(e,t,o,n){if(!e.slots)return t;let r=$i(e,o),i=new Set;for(let[a,l]of Object.entries(r))for(let c of l.pieces)i.add(Ei(e.slots[a],c));let s=[...i].sort().map(n).filter(a=>a.trim());return s.length?[t,...s].join(`
`):t}function xp(e,t,o){let n={...e.fields};if(!e.slots)return n;let r=$i(e,t);for(let[i,s]of Object.entries(r))for(let a of s.pieces){let l=a.entry,c=typeof l=="string"?a.settings:void 0;for(let[d,p]of Object.entries(o(Ei(e.slots[i],a))??{}))c?.hide?.includes(d)||(n[d]=c?.labels?.[d]?{...p,label:c.labels[d]}:p);typeof l!="string"&&l.kind==="fact"&&(n[`field_${l.field}`]={label:`${l.label} (field ${l.field})`,kind:"text"})}return n}function kp(e){return Object.values(e.covers??{}).some(t=>t?.fill==="field")}var Sp=e=>e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;");function Cp(e){let t=qo[e];return t.size==="large"?`<div class='button-large${e==="closed"?" closed":""}'>${t.label}</div>`:`<span class='button-small'>${t.label}</span>`}function Pf(e,t){let o=qo[e],n=Sp(t?.words?.trim()||o.label),r=t?.emoji?.trim(),i=t&&r&&ci(r)?t.show:"words";if(i==="words"&&n===o.label)return Cp(e);let s=o.size==="large"?"div":"span",a=[o.size==="large"?"button-large":"button-small",e==="closed"?"closed":"","mw-btn",i==="emoji"?"mw-btn-emoji":""].filter(Boolean).join(" "),l=i==="words"?"":`<span class='mw-btn-icon' aria-hidden='true'>${Sp(r)}</span>`,c=i==="emoji"?`<span class='mw-btn-sr'>${n}</span>`:i==="both"?` <span class='mw-btn-words'>${n}</span>`:n;return`<${s} class='${a}' data-mw-btn='${e}'>${l}${c}</${s}>`}function Lp(e,t){if(!t)return e;for(let o of li){let n=Pf(o,t[o]),r=Cp(o);n!==r&&(e=zf(e,r,n))}return e}function zf(e,t,o){return e.split(t).join(o).split(t.replace(/'/g,'"')).join(o)}var If=/ ?data-mw-el="([^"]*)"(?=\s*\/?>)/g;function Ep(e,t){return t==="all"?e:e.replace(If,(o,n)=>t.has(n)?o:"")}function $p(e,t,o,n={}){let r={};for(let f of Ie){let h=e.parts[f].part,b=t.parts[h];if(!b)throw new Error(`Preview data for ${h} is not loaded`);if(b.manifest.section!==f)throw new Error(`${h} is a ${b.manifest.section} part, not ${f}`);r[f]=b}let i=Object.fromEntries(Ie.map(f=>{let h=r[f];return[f,{manifest:h.manifest,css:yp(h.manifest,h.css,_n(e,f),b=>h.blocks[b]?.css??t.blocks?.[b]?.css??"")}]})),s=lp(e,i,{...t.base,wrapper:""}),a=f=>r[f].pages[o],l={...t.page.cores,"core-CSS":`<style>
${s.css}
</style>`},c=f=>{let h=Ie.find(O=>r[O].manifest.slot===f),M=(h?a(h):void 0)?.wrapper;if(!h||!M)return"";let S=r[h];return Yo(wp(M,"wrapper",S.manifest,_n(e,h),O=>t.page.blocks?.[O]??S.blocks[O]?.html??t.blocks?.[O]?.html??"",n.markPieces),e,l)},d=Ie.map(f=>{let h=a(f)?.crumbs;return h?Yo(h,e,l):""}).join(""),p=t.page.board.replace(/<mw-region s="(\w+)" i="(\d+)"><\/mw-region>/g,(f,h,b)=>{let M=a(h),S=M?.regions[Number(b)];if(S===void 0)throw new Error(`${r[h].manifest.id} has no region ${b} on the ${o} page`);let O=h;return Yo(vp(S,r[O].manifest,_n(e,O),n.markPieces,C=>t.blocks?.[C]?.html),e,M.values)}),u=Yo(t.page.shell,e,{...s.raw,...l,"core-BOARD":p,...ap(c("header")),...sp(e,r.navigation.manifest,c("navigation")),crumbs:d,"license-comment":""});return u=Ep(u,n.inspect?"all":Jd(e)),e.tokens.menuIcons||(u=Gd(u)),u=Lp(u,e.tokens.buttons),n.theme&&(u=u.replace("<html",`<html data-theme="${n.theme}"`)),{html:u,issues:s.issues}}var Ap="A-Za-z0-9_-",Qs=/(\sclass\s*=\s*)(["'])([^"']*)\2/gi,Ai=/(<style\b[^>]*>)([\s\S]*?)(<\/style>)/gi;function Mp(e,t){return e.replace(/\/\*[\s\S]*?\*\/|url\([^)]*\)|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\.(-?[A-Za-z_][A-Za-z0-9_-]*)/g,(o,n)=>n?`.${t(n)}`:o)}function Tp(e,t=Math.random){let o=new Set;for(let u of e.matchAll(Qs))for(let f of u[3].split(/\s+/))f&&o.add(f);let n=new Set,r=[];for(let u of e.matchAll(Ai)){Mp(u[2],f=>(n.add(f),f));for(let f of u[2].matchAll(/\[class\s*[*^$|~]?=\s*["']?([^"'\]]+)["']?\s*\]/g))r.push(f[1])}let i=e.replace(Ai,"").replace(Qs," "),s=u=>new RegExp(`(^|[^${Ap}])${u.replace(/[-]/g,"\\-")}($|[^${Ap}])`).test(i),a={},l=new Map,c=new Set([...o,...n]);for(let u of o){if(!n.has(u)||/^\d/.test(u)||r.some(h=>u.includes(h))||s(u))continue;let f;do f="x"+Math.floor(t()*36**5).toString(36).padStart(5,"0");while(c.has(f));c.add(f),l.set(u,f),a[f]=u}let d=u=>l.get(u)??u;return{html:e.replace(Qs,(u,f,h,b)=>`${f}${h}${b.split(/(\s+)/).map(d).join("")}${h}`).replace(Ai,(u,f,h,b)=>f+Mp(h,d)+b),map:a}}function Rp(e){return e.replace(Ai,(t,o,n,r)=>{let i=n.replace(/\/\*[\s\S]*?\*\/|url\([^)]*\)|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'/g,s=>s.startsWith("/*")?"":s);return o+i.replace(/\n\s*\n+/g,`
`).trim()+r})}var Ff={wrapper:"details for the whole page",cat_head:"category details",subf_head:"subforum details",forum_row:"forum details",redirect_row:"redirect forum details",topic_list_head:"topic list details",topic_row:"topic details",post_row:"post details",mini_profile:"the poster's details",profile:"profile details",memberlist_head:"member list details",memberlist_row:"member details",board_stats:"board stats"},Bf=["wrapper","profile","memberlist_row","mini_profile","post_row"],Pn="Can't go here.";function Mi(e){return{fits:[...e.fits],...e.fields.length?{fields:!0}:{},...e.macros.some(t=>t.startsWith("<%"))?{frame:!0}:{}}}function _p(e,t){if(e.fields&&!Bf.includes(t))return`${Pn} Profile fields only show in posts, profiles, the member list and the page frame.`;if(e.frame)return`${Pn} This piece only works in the page frame.`;let o=e.fits.find(r=>r!==t)??e.fits[0],n=o?Ff[o]:void 0;return n?`${Pn} This piece shows ${n}.`:`${Pn} This spot does not take this piece.`}var Ti=class extends Error{},he=e=>{throw new Ti(e)};function ot(e){let t=e.entry;return typeof t=="string"?Xt[t]??t:t.kind==="link"?`Link "${t.label}"`:t.kind==="fact"?`Fact "${t.label}"`:"Your words"}function zp(e,t,o){let n=structuredClone(e),r=[],i=new Set;try{jf(n,t,o,r,i)}catch(a){if(a instanceof Ti)return{ok:!1,reason:a.message};throw a}let s=yi(n,o,i);return s.length?{ok:!1,reason:s[0]}:{ok:!0,spec:n,notes:r}}function et(e,t,o,n){let r=e.parts[t.section],i=r&&o.parts[r.part]?.slots[t.slot];if(!r||!i)return he(`There is no spot "${t.slot}" here`);let s=gr(t.section,i.template);return n.add(s),{spec:e,ref:t,pick:r,def:i,a:structuredClone(Xo(e,t.section,i,t.slot)),component:s,lib:o}}function tt(e){let t=e.a;if(t.grid){let o=t.pieces.filter(n=>!n.hidden).sort((n,r)=>Rn(n.cell,r.cell));t.pieces=[...o,...t.pieces.filter(n=>n.hidden)]}for(let o of t.pieces)o.layer===0&&delete o.layer;Us(e.spec,Yt(e.pick.part,e.ref.slot),JSON.stringify(t)===JSON.stringify(Jt(e.def))?null:t)}function ea(e){e.a.grid||(e.a.lined&&he("This spot keeps its pieces in a line. Turn on Place freely first."),e.a=br(e.a,e.def))}var Ip=e=>e.reduce((t,o)=>o.cell&&!o.hidden?Math.max(t,o.cell.r+o.cell.h-1):t,0),ta=(e,t)=>e.section===t.section&&e.slot===t.slot;function Lo(e,t){let o=e.a.pieces.findIndex(r=>r.id===t);if(o<0)return he("That piece is not in this spot");let n=e.a.pieces[o];return{list:n.hidden?"held":"pieces",i:o,piece:n}}function Op(e,t){let o=Lo(e,t);e.a.pieces.splice(o.i,1);let{cell:n,hidden:r,layer:i,...s}=o.piece;return s}function Pp(e,t,o){e.a.pieces.some(a=>a.id===t.id)&&he(`${ot(t)} is already in this spot`);let n=Df(e.lib,e.def,t);if(n&&he(n),o.kind==="insert"){e.a.grid&&he("This spot places pieces freely. Drop it on the cells.");let a=e.a.pieces.filter(d=>!d.hidden),l=Math.max(0,Math.min(a.length,Math.round(o.index))),c=l<a.length?e.a.pieces.indexOf(a[l]):e.a.pieces.length;e.a.pieces.splice(c,0,t);return}ea(e);let r=fi(o.cell,e.a.grid.cols),i=o.cell;if(!r||r.c!==i.c||r.w!==i.w||r.r!==i.r||r.h!==i.h||r.r+r.h-1>De)return he("That place is outside the grid");let s=Bp(e.a.pieces,r);e.a.pieces.push({...t,cell:r,...s?{layer:s}:{}})}function Df(e,t,o){if(!js(e,t,o))return null;let n=Ot(t,o),r=n?e.scope?.[n]:void 0;return r?_p(Mi(r),t.template):`${Pn} This spot does not take ${ot(o)}.`}function Fp(e,t){return(xt(e.spec,e.lib).get(e.component)??[]).flatMap(n=>n.arrangement.pieces.filter(r=>!(t&&ta(n,t.slot)&&r.id===t.id)))}function Nf(e,t,o,n,r){let i=We(e.entry),s=Ot(t.def,e),{block:a,...l}=e,c=o.def.blocks[i]?l:{...l,...s?{block:s}:{}};Ot(o.def,c)!==s&&c.settings&&(delete c.settings,r.push(`${ot(c)} takes this spot's look, so its settings start fresh`));let d=Fp(o,{slot:n,id:n.id});if(d.some(p=>p.id===c.id)){let p=Re(c.entry)?vi(d,i):wi(d);if(!p)return he(`This part of the skin has ${ot(c)} as many times as it can`);c.id=p}return c}function Hf(e,t){let o=e.grid.cols,n=e.pieces.filter(i=>!i.hidden&&i.cell).map(i=>i.cell),r={...t,c:t.c+t.w};return r.c+r.w-1<=o&&!n.some(i=>Ko(i,r))?r:{...t,r:Math.min(De-t.h+1,Ip(e.pieces)+1)}}function Bp(e,t){let o=e.filter(n=>!n.hidden&&n.cell&&Ko(n.cell,t));return o.length?Math.min(En,Math.max(...o.map(n=>n.layer??0))+1):0}function Vf(e,t,o,n,r){let i=Math.floor(t/e),s=1;return Array.from({length:e},(a,l)=>{let c=l===e-1?t-s+1:i,d={c:s,w:c,r:o,h:1};return n&&(d.x=n),r&&(d.y=r),s+=c,d})}function jf(e,t,o,n,r){switch(t.t){case"drop":{let i=et(e,t.piece,o,r),s=ta(t.piece,t.target.slot),a=s?i:et(e,t.target.slot,o,r),l=Op(i,t.piece.id),c=s?l:Nf(l,i,a,t.piece,n);Pp(a,c,t.target),tt(i),s||tt(a);return}case"add":{let i=et(e,t.target.slot,o,r),s=structuredClone(t.entry);Re(s)||(s.kind==="link"?Zt(s.label)&&Cn(s.href):s.kind==="fact"?Zt(s.label)&&Number.isInteger(s.field)&&s.field>0:Ln(s.text))||he("That piece needs its words checked");let a=xt(e,o).get(i.component)??[],l=We(s),c=Re(s)?vi(Zo(a),l):wi(Zo(a));if(!c)return he(`This part of the skin has ${ot({entry:s})} as many times as it can`);let d=i.def.blocks[l]?void 0:t.block??a.map(u=>u.def.blocks[l]).find(u=>u);Pp(i,{id:c,entry:s,...d?{block:d}:{}},t.target),tt(i);return}case"copy":{let i=et(e,t.piece,o,r),s=Lo(i,t.piece.id);s.list!=="pieces"&&he("Show it first");let a=Ot(i.def,s.piece);a&&o.scope?.[a]?.copyable===!1&&he(`${ot(s.piece)} holds a spot of its own, so it can't be copied`);let l=Fp(i),c=Re(s.piece.entry)?vi(l,We(s.piece.entry)):wi(l);if(!c)return he(`This part of the skin has ${ot(s.piece)} as many times as it can`);let{cell:d,layer:p,hidden:u,...f}=structuredClone(s.piece),h={...f,id:c};if(i.a.grid&&d){let b=Hf(i.a,d),M=Bp(i.a.pieces,b);i.a.pieces.push({...h,cell:b,...M?{layer:M}:{}})}else i.a.pieces.splice(s.i+1,0,h);n.push(`${ot(h)} copied`),tt(i);return}case"resize":{let i=et(e,t.piece,o,r);ea(i);let s=Lo(i,t.piece.id);s.list!=="pieces"&&he("Show it first");let a=s.piece.cell,l={...a,c:Math.round(t.c??a.c),r:Math.round(t.r??a.r),w:Math.round(t.w),h:Math.round(t.h)};(l.c<1||l.r<1)&&he("It does not fit there"),(l.w<1||l.h<1||l.c+l.w-1>i.a.grid.cols||l.r+l.h-1>De)&&he("It does not fit there"),s.piece.cell=l,tt(i);return}case"align":{let i=et(e,t.piece,o,r);ea(i);let s=Lo(i,t.piece.id);s.list!=="pieces"&&he("Show it first");let a={...s.piece.cell};for(let l of["x","y"]){if(!(l in t))continue;let c=t[l];c===void 0?delete a[l]:_t.includes(c)?a[l]=c:he("Unknown line-up")}s.piece.cell=a,tt(i);return}case"remove":{let i=et(e,t.piece,o,r);Op(i,t.piece.id),tt(i);return}case"hide":case"show":{let i=et(e,t.piece,o,r),s=Lo(i,t.piece.id);if(s.list==="held"==(t.t==="hide"))return he(t.t==="hide"?"It is hidden already":"It shows already");let a={...s.piece};t.t==="hide"?a.hidden=!0:(delete a.hidden,i.a.grid&&(!a.cell||a.cell.c+a.cell.w-1>i.a.grid.cols)&&(a.cell={c:1,w:i.a.grid.cols,r:Math.min(De,Ip(i.a.pieces)+1),h:1})),i.a.pieces[s.i]=a,tt(i);return}case"layer":{let i=et(e,t.piece,o,r);if(!i.a.grid)return he("Only pieces placed freely stack");let s=Lo(i,t.piece.id);s.list!=="pieces"&&he("Show it first");let a=s.piece.layer??0,l=i.a.pieces.filter(p=>p!==s.piece&&!p.hidden).map(p=>p.layer??0),c={front:Math.max(a,...l.map(p=>p+1)),back:Math.min(a,...l.map(p=>p-1)),forward:a+1,backward:a-1}[t.to],d=Math.max(-En,Math.min(En,c));if(d===a)return he(t.to==="front"||t.to==="forward"?"It is on top already":"It is at the back already");s.piece.layer=d,tt(i);return}case"freeUp":{let i=et(e,t.slot,o,r);if(i.a.grid)return he("This spot already places pieces freely");let{lined:s,...a}=i.a;i.a=br(a,i.def),tt(i);return}case"lineUp":{let i=et(e,t.slot,o,r);if(!i.a.grid&&i.a.lined)return he("This spot already keeps its pieces in a line");let s=({cell:l,layer:c,...d})=>d,a=i.a.pieces.filter(l=>!l.hidden);i.a.grid&&a.sort((l,c)=>Rn(l.cell,c.cell)),i.a={pieces:[...a.map(s),...i.a.pieces.filter(l=>l.hidden).map(s)],lined:!0},tt(i);return}case"finer":{let i=et(e,t.slot,o,r);if(!i.a.grid)return he("Turn on Place freely first");if(i.a.grid.cols*2>yt)return he("The grid is as fine as it goes");i.a.grid={...i.a.grid,cols:i.a.grid.cols*2};for(let s of i.a.pieces)s.cell&&(s.cell={...s.cell,c:s.cell.c*2-1,w:s.cell.w*2});tt(i);return}case"split":{let i=et(e,t.piece,o,r),s=Lo(i,t.piece.id);s.list!=="pieces"&&he("Show it first");let a=We(s.piece.entry),l=di[a];if(!l)return he(`${ot(s.piece)} does not split`);let c=xt(e,o).get(i.component)??[],d=new Set(Zo(c).map(u=>u.id)),p=l.filter(u=>i.def.kinds.includes(u)&&!d.has(u));if(p.length||he("Nothing to split into here"),i.a.grid){let u=s.piece.cell;u.w<p.length&&he(`Make it at least ${p.length} columns wide first`);let f=Vf(p.length,u.w,u.r,"start").map(h=>({...h,c:h.c+u.c-1,h:u.h}));i.a.pieces.splice(s.i,1,...p.map((h,b)=>({id:h,entry:h,cell:f[b]})))}else i.a.pieces.splice(s.i,1,...p.map(u=>({id:u,entry:u})));tt(i);return}case"settings":{let i=et(e,t.piece,o,r),s=Lo(i,t.piece.id);Re(s.piece.entry)||he("Edit this piece's words instead");let a=t.settings;if(!a||!a.hide?.length&&!(a.labels&&Object.keys(a.labels).length))delete s.piece.settings;else{a.hide&&!a.hide.every(c=>/^\w+$/.test(c))&&he("Unknown fact"),a.labels&&!Object.entries(a.labels).every(([c,d])=>/^\w+$/.test(c)&&Zt(d))&&he("A label needs 1 to 40 characters, with no < or >");let l={};a.hide?.length&&(l.hide=[...a.hide]),a.labels&&Object.keys(a.labels).length&&(l.labels={...a.labels}),s.piece.settings=l}tt(i);return}case"box":{let i=et(e,t.slot,o,r);if(!i.a.grid)return he("Turn on Place freely first");let s={...i.a.grid},a=t.box,l=(c,d,p)=>c===void 0||Number.isInteger(c)&&c>=d&&c<=p;if((!l(a.cols,1,yt)||!l(a.rows,1,De)||!l(a.gapX,0,$n)||!l(a.gapY,0,$n)||!l(a.rowMin,0,ui))&&he("That setting is out of range"),a.rows!==void 0&&(s.rows=a.rows),"rows"in a&&a.rows===void 0&&delete s.rows,a.gapX!==void 0&&(s.gapX=a.gapX),a.gapY!==void 0&&(s.gapY=a.gapY),a.rowMin!==void 0&&(s.rowMin=a.rowMin),a.cols!==void 0&&a.cols!==s.cols){let c=s.cols,d=a.cols,p=u=>{let f=Math.min(d,Math.floor((u.c-1)*d/c)+1),h=Math.max(1,Math.min(d-f+1,Math.round(u.w*d/c)));return{...u,c:f,w:h}};s.cols=d;for(let u of i.a.pieces)u.cell&&(u.cell=p(u.cell))}i.a.grid=s,tt(i);return}case"reset":{let i=et(e,t.slot,o,r),s=(xt(e,o).get(i.component)??[]).filter(u=>!ta(u,t.slot)),a=new Map;for(let u of xt(e,o).get(i.component)??[])for(let f of u.def.default)a.set(f,(a.get(f)??0)+1);let l=new Map;for(let u of Zo(s))Re(u.entry)&&l.set(u.id,(l.get(u.id)??0)+1);let c=Jt(i.def),d=u=>(l.get(u.id)??0)<Math.max(1,a.get(u.id)??0),p=c.pieces.filter(u=>!d(u));for(let u of p)n.push(`${ot(u)} stays where you put it`);i.a={...c,pieces:c.pieces.filter(d)},tt(i);return}}}var Dp=/image|portrait|avatar|picture|photo/,Uf={start:"Start",center:"Middle",end:"End"},zn=null,oe=(e,t={},...o)=>{let n=document.createElement(e);for(let[r,i]of Object.entries(t))n.setAttribute(r,i);return n.append(...o),n};function Pt(e,t,o=!1){let n=oe("button",{type:"button",class:"pv-btn tune-small","aria-label":t},e);return n.disabled=o,n}function Np(e,t,o,n,r={}){let i=oe("div",{class:"tune-slot"});e.append(i);let s="id"in t?t.id:null,a=()=>{i.replaceChildren();let l=o.spec().parts[t.section],c=l&&n.parts[l.part]?.slots[t.slot];if(!l||!c)return;let d={section:t.section,slot:t.slot},p=Xo(o.spec(),t.section,c,t.slot),u=`${d.section}/${d.slot}`,f=r.label??c.label;i.classList.toggle("tune-grid",!!p.grid);let h=(w,H,U)=>{let Z=o.dispatch(w);if(!Z.ok){let B=H.querySelector(":scope > .tune-slot-error");B||H.append(B=oe("p",{class:"tune-note tune-slot-error",role:"alert"})),B.textContent=Z.reason;return}U&&(zn=`${u}/${U}`),i.isConnected&&a()};i.append(oe("p",{class:"tune-slot-title"},`${f}: ${p.grid?"pieces placed freely":"pieces in order"}`));let b=oe("div",{class:"tune-row tune-slot-free"}),M=oe("input",{type:"checkbox",id:`free-${u.replace("/","-")}`});if(M.checked=!!p.grid,M.addEventListener("change",()=>h(M.checked?{t:"freeUp",slot:d}:{t:"lineUp",slot:d},b)),b.append(M,oe("label",{for:M.id},"Place freely")),p.grid&&p.grid.cols*2<=yt){let w=Pt("Finer grid",`Finer grid: ${p.grid.cols*2} columns`);w.addEventListener("click",()=>h({t:"finer",slot:d},b)),b.append(w)}i.append(b),!p.grid&&!p.lined&&i.append(oe("p",{class:"tune-note"},"Drop a piece anywhere in this spot to place it freely."));let S=oe("ol",{class:"tune-slot-list"}),O=fr(p),C=Tn(p);if((!s||!O.some(w=>w.id===s))&&(s=O[0]?.id??null),O.forEach((w,H)=>{let U={...d,id:w.id},Z=ot(w),B=oe("li",{tabindex:"0","data-piece":w.id,"aria-label":Z});"id"in t&&w.id===t.id&&B.classList.add("tune-slot-focus"),B.append(oe("span",{class:"tune-slot-name"},Z));let W=oe("div",{class:"tune-piece-tools"});if(p.grid){if(w.id!==s){let ce=Pt("Place",`Place ${Z}`);ce.addEventListener("click",()=>{s=w.id,zn=`${u}/${w.id}`,a()}),W.append(ce)}}else{let ce=Pt("\u2191",`Move ${Z} up`,H===0),de=Pt("\u2193",`Move ${Z} down`,H===O.length-1);ce.addEventListener("click",()=>h({t:"drop",piece:U,target:{kind:"insert",slot:d,index:H-1}},B)),de.addEventListener("click",()=>h({t:"drop",piece:U,target:{kind:"insert",slot:d,index:H+1}},B)),W.append(ce,de)}let G=Pt("Hide",`Hide ${Z}`);G.addEventListener("click",()=>h({t:"hide",piece:U},B));let Ce=Pt("Take out",`Take out ${Z}`);if(Ce.addEventListener("click",()=>h({t:"remove",piece:U},B)),W.append(G,Ce),B.append(W),B.addEventListener("keydown",ce=>{if(ce.target!==B)return;let de=w.cell,Te=null;if(!p.grid)ce.key==="ArrowUp"&&H>0&&(Te={t:"drop",piece:U,target:{kind:"insert",slot:d,index:H-1}}),ce.key==="ArrowDown"&&H<O.length-1&&(Te={t:"drop",piece:U,target:{kind:"insert",slot:d,index:H+1}});else if(de){let we={ArrowLeft:{c:de.c-1},ArrowRight:{c:de.c+1},ArrowUp:{r:de.r-1},ArrowDown:{r:de.r+1}}[ce.key];we&&(Te={t:"drop",piece:U,target:{kind:"cell",slot:d,cell:{...de,...we}}})}Te&&(ce.preventDefault(),h(Te,B,w.id))}),p.grid&&w.cell&&w.id===s){B.append(Wf(U,w.cell,p.grid.cols,h));let ce=oe("div",{class:"tune-row tune-slot-layer"},oe("span",{},`Layer ${w.layer??0}`));for(let[we,Ne]of[["forward","Bring forward"],["backward","Send back"]]){let Je=Pt(Ne,`${Ne}: ${Z}`);Je.addEventListener("click",()=>h({t:"layer",piece:U,to:we},ce,U.id)),ce.append(Je)}B.append(ce);let de=We(w.entry),Te=O.filter(we=>we!==w&&we.cell&&Ko(we.cell,w.cell)).map(we=>We(we.entry));if(Dp.test(de)?null:Te.some(we=>Dp.test(we))?w:null){let we=oe("div",{class:"tune-slot-advice",role:"note"},oe("p",{class:"tune-note"},"Words over a picture can be hard to read. Check them in light and dark.")),Ne=c.blocks[de]?`${c.blocks[de]}@0`:null;if(Ne&&r.shade){let Je=r.shaded?.(Ne)??!1,sn=Pt(Je?"Shade added":"Add a shade behind the words","Add a shade behind the words",Je);sn.addEventListener("click",()=>{r.shade(Ne),zn=`${u}/${w.id}`,a()}),we.append(sn)}B.append(we)}}let Ae=typeof w.entry=="string"?r.facts?.[We(w.entry)]:void 0;Ae&&B.append(qf(U,w.settings??{},Ae,h)),S.append(B)}),i.append(S),O.length||i.append(oe("p",{class:"tune-note"},"This spot is empty. Drag a piece here from Add pieces.")),C.length){let w=oe("div",{class:"tune-slot-held"},oe("p",{class:"tune-slot-title"},"Hidden")),H=oe("ul",{class:"tune-slot-list"});for(let U of C){let Z={...d,id:U.id},B=ot(U),W=oe("li",{tabindex:"0","data-piece":U.id,"aria-label":`${B}, hidden. Press Enter to show it.`}),G=()=>h({t:"show",piece:Z},W,U.id),Ce=Pt("Show",`Show ${B}`);Ce.addEventListener("click",G),W.addEventListener("keydown",Ae=>{Ae.key==="Enter"&&Ae.target===W&&(Ae.preventDefault(),G())}),W.append(oe("span",{class:"tune-slot-name"},B),oe("div",{class:"tune-piece-tools"},Ce)),H.append(W)}w.append(H),i.append(w)}if(o.spec().layout?.boxes[Yt(l.part,t.slot)]){let w=oe("button",{type:"button",class:"tune-slot-reset"},"Back to the layout's own pieces"),H=oe("div",{},w);w.addEventListener("click",()=>h({t:"reset",slot:d},H)),i.append(H)}if(zn?.startsWith(`${u}/`)){let w=zn.slice(u.length+1);zn=null,[...i.querySelectorAll("li[data-piece]")].find(H=>H.dataset.piece===w)?.focus()}};a()}function Wf(e,t,o,n){let r=oe("div",{class:"tune-cell"}),i={section:e.section,slot:e.slot},s=l=>({t:"drop",piece:e,target:{kind:"cell",slot:i,cell:{...t,...l}}}),a=[["Column",t.c,1,o-t.w+1,l=>s({c:l})],["Width",t.w,1,o-t.c+1,l=>({t:"resize",piece:e,w:l,h:t.h})],["Row",t.r,1,1/0,l=>s({r:l})],["Height",t.h,1,1/0,l=>({t:"resize",piece:e,w:t.w,h:l})]];for(let[l,c,d,p,u]of a){let f=oe("div",{class:"tune-row tune-stepper"},oe("span",{},l)),h=Pt("\u2212",`${l} down`,c<=d),b=Pt("+",`${l} up`,c>=p);h.addEventListener("click",()=>n(u(c-1),f,e.id)),b.addEventListener("click",()=>n(u(c+1),f,e.id)),f.append(h,oe("output",{"aria-label":l},String(c)),b),r.append(f)}for(let[l,c]of[["x","Line up across"],["y","Line up top to bottom"]]){let d=oe("div",{class:"tune-row"}),p=oe("select",{"aria-label":c});p.append(oe("option",{value:""},"Fill its cells"),..._t.map(u=>oe("option",{value:u},Uf[u]))),p.value=t[l]??"",p.addEventListener("change",()=>n({t:"align",piece:e,[l]:p.value||void 0},d,e.id)),d.append(oe("label",{},c),p),r.append(d)}return r}function qf(e,t,o,n){let r=oe("details",{class:"tune-slot-piece"},oe("summary",{},"Which facts show, and their words")),i=s=>{let a=structuredClone(t);s(a),a.hide&&!a.hide.length&&delete a.hide,a.labels&&!Object.keys(a.labels).length&&delete a.labels,n({t:"settings",piece:e,settings:a.hide||a.labels?a:null},r)};for(let s of o){let a=oe("div",{class:"tune-slot-fact"}),l=oe("input",{type:"checkbox","aria-label":`Show ${s.label}`});l.checked=!t.hide?.includes(s.role),l.addEventListener("change",()=>{let d=new Set(t.hide??[]);if(l.checked?d.delete(s.role):d.add(s.role),o.every(p=>d.has(p.role))){l.checked=!0;let p=r.querySelector(":scope > .tune-slot-error");p||r.append(p=oe("p",{class:"tune-note tune-slot-error",role:"alert"})),p.textContent="Keep at least one fact. To show none, take the piece out.";return}i(p=>p.hide=o.map(u=>u.role).filter(u=>d.has(u)))});let c=oe("input",{type:"text",maxlength:"40",placeholder:s.label,"aria-label":`Words for ${s.label}`});c.value=t.labels?.[s.role]??"",c.addEventListener("change",()=>{let d=c.value.trim();i(p=>{let u={...p.labels??{}};d&&d!==s.label?u[s.role]=d:delete u[s.role],p.labels=u})}),a.append(l,c),r.append(a)}return r.append(oe("p",{class:"tune-note"},"Leave the words blank to keep the layout's own.")),r}function Ri(e){return e.split(/[:(]/)[0].trim()}var oa=e=>e.toLowerCase().replace(/[’']s\b/g,"").split(/[^a-z0-9]+/).filter(t=>t&&!["the","a","an","of","link","full","web","address","text","long"].includes(t));function Gf(e,t,o){let n=oa(o);if(!n.length)return 0;let r=[oa(Ri(t)),oa(e.replace(/([a-z])([A-Z])/g,"$1 $2"))],i=0;for(let s of r){if(!s.length)continue;if(s.join(" ")===n.join(" "))return 1;let a=s.filter(l=>n.includes(l)).length;i=Math.max(i,a/Math.max(s.length,n.length))}return i}function Hp(e,t,o={}){let n={},r=new Set;for(let[s,a]of Object.entries(o))s in e&&(n[s]=a,r.add(a));let i=[];for(let[s,a]of Object.entries(e))if(!(s in n||s.startsWith("field_")))for(let l of t){let c=Gf(s,a.label,l.name);c>=.5&&i.push({role:s,id:l.id,s:c})}i.sort((s,a)=>a.s-s.s);for(let s of i)s.role in n||r.has(s.id)||(n[s.role]=s.id,r.add(s.id));return n}function Vp(){try{return(JSON.parse(localStorage.getItem("musewith-brief")??"{}").board?.fields??[]).flatMap(t=>Number.isInteger(t.id)&&t.id>0&&t.id<1e3?[{id:t.id,name:typeof t.name=="string"?t.name.slice(0,60):""}]:[])}catch{return[]}}var Kf={text:"A short answer, one line",long:"Long text, several paragraphs",url:"A full web address, starting with https://"};function jp(e,t){return Object.entries(e).map(([o,n])=>{let r=o.match(/^field_(\d+)$/),i=r?n.label.replace(/\s*\(field \d+\)$/,""):n.label.split(/[:(]/)[0].trim(),s=n.label.indexOf(":"),a=r||s<0?"":n.label.slice(s+1).trim();return{role:o,name:i,about:a?a.charAt(0).toUpperCase()+a.slice(1):"",answer:Kf[n.kind],field:r?Number(r[1]):t[o]??null}})}var yr=e=>e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");function Up(e,t){let o=t.filter(i=>i.field!==null),n=t.filter(i=>i.field===null),r=i=>`<li><h3>${yr(i.name)}${i.field!==null?` <span class="num">field ${i.field}</span>`:""}</h3>${i.about?`<p>${yr(i.about)}</p>`:""}<p class="kind">${yr(i.answer)}</p></li>`;return`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${yr(e)}: field sheet</title>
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
<h1>${yr(e)}: field sheet</h1>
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
${t.length?"":"<p>This skin uses no custom profile fields.</p>"}
</body>
</html>
`}var Lt=4.5,Wp=12,na=[["text","background"],["text","surface"],["text","card"],["textMuted","background"],["textMuted","surface"],["link","background"],["link","surface"],["onAccent","accent"],["text","panel"]];function kr(e,t){let o=e.tokens.themes[t];if(!o)return null;let n=e.tokens.panelOpacity[t];return{...o,panel:go(o.background,o.panel??o.surface,n.panel),card:go(o.background,o.card??o.surfaceAlt,n.card)}}function qp(e){let t=[];for(let o of["light","dark"]){let n=kr(e,o);if(!n)continue;for(let[i,s]of na){let a=Ve(n[i],n[s]);a<Lt&&t.push({check:"contrast",severity:"advice",message:`${o} theme: ${i} on ${s} is ${a.toFixed(2)}:1, needs ${Lt}:1`})}let r=e.tokens.backdrop?.kind==="gradient"?e.tokens.backdrop.gradient?.[o]:void 0;if(r){let i=St(r);i.forEach((s,a)=>{let l=a===0?"start":a===i.length-1?"end":`color ${a+1}`,c=Ve(n.text,s.color);c<Lt&&t.push({check:"contrast",severity:"advice",message:`${o} theme: text on the gradient's ${l} ${l.startsWith("color")?"":"color "}is ${c.toFixed(2)}:1, needs ${Lt}:1`.replace("  "," ")})})}for(let[i,s]of Object.entries(e.tokens.groupColors)){let a=typeof s=="string"?s:s[o];for(let l of["background","surface"]){let c=Ve(a,n[l]);c<Lt&&t.push({check:"contrast",severity:"advice",message:`${o} theme: group ${i} color on ${l} is ${c.toFixed(2)}:1, needs ${Lt}:1`})}}for(let i of e.tokens.prefixes){let s=Ve(i.color,n.surface);s<Lt&&t.push({check:"contrast",severity:"advice",message:`${o} theme: prefix "${i.label}" on surface is ${s.toFixed(2)}:1, needs ${Lt}:1`})}}return t.push(...Xf(e)),t}function xr(e,t,o){if(!t)return null;if(typeof t!="string")return t[o];let n=kr(e,o);return!n||t==="transparent"?null:t==="borderStrong"?n.borderStrong??go(n.border,n.text,.5):n[t]??null}function ra(e,t,o,n){let r=e.tokens.elements?.[t];if(!r||r.hide||!e.tokens.themes[o]||!r.color&&!r.background&&!r.gradient&&!r.textGradient)return null;let i=r.gradient?St(r.gradient).map(l=>l.color):r.background?[xr(e,r.background,o)]:[],s=i.length&&i.every(Boolean)?i:n?.behind?[n.behind]:[];if(!s.length)return null;if(r.textGradient){let l=St(r.textGradient).map(c=>({fg:c.color,ratio:Math.min(...s.map(d=>Ve(c.color,d)))})).sort((c,d)=>c.ratio-d.ratio)[0];return{ratio:l.ratio,fg:l.fg,bgs:s,letters:!0}}let a=r.color?xr(e,r.color,o):n?.color||kr(e,o).text;return a?{ratio:Math.min(...s.map(l=>Ve(a,l))),fg:a,bgs:s}:null}function Xf(e){let t=[];for(let o of["light","dark"])for(let n of Object.keys(e.tokens.elements??{})){let r=ra(e,n,o);r&&r.ratio<Lt&&t.push({check:"contrast",severity:"advice",message:`${o} theme: element ${n} text on its fill is ${r.ratio.toFixed(2)}:1, needs ${Lt}:1`})}return t}function Zf(e){let t=e.tokens.typography;return t.baseSizePx/t.scaleRatio}function Gp(e){let t=Zf(e);return t+1e-9<Wp?[{check:"font-floor",message:`Smallest text is ${t.toFixed(2)}px, the floor is ${Wp}px`}]:[]}var Xp=/^#[0-9a-f]{6}$/,Yf=e=>Xp.test(e);function _i(e){let t=e.trim().toLowerCase();return t.startsWith("#")||(t=`#${t}`),/^#[0-9a-f]{3}$/.test(t)&&(t=`#${t[1]}${t[1]}${t[2]}${t[2]}${t[3]}${t[3]}`),Xp.test(t)?t:null}function Kp(e){let t=parseInt(e.slice(1),16),o=(t>>16&255)/255,n=(t>>8&255)/255,r=(t&255)/255,i=Math.max(o,n,r),s=i-Math.min(o,n,r),a=0;return s&&(i===o?a=(n-r)/s%6:i===n?a=(r-o)/s+2:a=(o-n)/s+4,a*=60,a<0&&(a+=360)),{h:a,s:i?s/i:0,v:i}}function Oi(e,t,o){let n=r=>{let i=(r+e/60)%6;return Math.round((o-o*t*Math.max(0,Math.min(i,4-i,1)))*255)};return`#${[n(5),n(3),n(1)].map(r=>r.toString(16).padStart(2,"0")).join("")}`}function Jf(e,t=7){let o=dn(e);return Array.from({length:t},(n,r)=>Tr({...o,l:92-77*r/(t-1)}))}function Qf(){try{let e=localStorage.getItem("musewith-brief"),t=e?JSON.parse(e).palette:[];return Array.isArray(t)?t.filter(o=>typeof o=="string"&&Yf(o)).slice(0,12):[]}catch{return[]}}var Ke=(e,t={},o)=>{let n=document.createElement(e);for(let[r,i]of Object.entries(t))n.setAttribute(r,i);return o!==void 0&&(n.textContent=o),n},Pi=null;function Qo(e){let t=_i(e.value)??"#000000",o=Kp(t),n=Ke("div",{class:"cp"}),r=Ke("button",{type:"button",class:"cp-button","aria-expanded":"false","aria-label":`${e.label}: ${t}. Change color`}),i=Ke("span",{class:"cp-chip","aria-hidden":"true"}),s=Ke("span",{class:"cp-code"});r.append(i,s);let a=Ke("div",{class:"cp-panel",role:"group","aria-label":`${e.label} color`});a.hidden=!0,n.append(r,a);let l=Ke("div",{class:"cp-square",role:"slider",tabindex:"0","aria-label":"Shade: left to right is color strength, top to bottom is brightness"}),c=Ke("span",{class:"cp-dot","aria-hidden":"true"});l.append(c);let d=Ke("input",{type:"range",min:"0",max:"359",step:"1",class:"cp-hue","aria-label":"Hue"}),p=Ke("input",{type:"text",class:"cp-hex",maxlength:"7",spellcheck:"false",autocomplete:"off","aria-label":"Hex code"}),u=Ke("div",{class:"cp-tools"});u.append(p);let f=window.EyeDropper;if(f){let B=Ke("button",{type:"button",class:"cp-small"},"Pick from screen");B.addEventListener("click",()=>{new f().open().then(W=>{let G=_i(W.sRGBHex);G&&w(G)}).catch(()=>{})}),u.append(B)}let h=Ke("div",{class:"cp-swatches",role:"list","aria-label":"Lighter and darker"}),b=Ke("div",{class:"cp-reuse"}),M=Ke("p",{class:"cp-contrast","aria-live":"polite"}),S=Ke("button",{type:"button",class:"cp-small cp-done"},"Done");a.append(l,d,u,Ke("p",{class:"cp-head"},"Lighter and darker"),h,b,M,S);let O=(B,W)=>{let G=Ke("button",{type:"button",class:"cp-swatch",role:"listitem",title:`${W} ${B}`,"aria-label":`${W} ${B}`});return G.style.background=B,B===t&&G.setAttribute("aria-current","true"),G.addEventListener("click",()=>w(B)),G};function C(B=!1){i.style.background=t,s.textContent=t,r.setAttribute("aria-label",`${e.label}: ${t}. Change color`),l.style.background=`linear-gradient(to top, #000, transparent), linear-gradient(to right, #fff, ${Oi(o.h,1,1)})`,c.style.left=`${o.s*100}%`,c.style.top=`${(1-o.v)*100}%`,c.style.background=t,l.setAttribute("aria-valuetext",`${Math.round(o.s*100)}% strength, ${Math.round(o.v*100)}% brightness`),B||(d.value=String(Math.round(o.h))),document.activeElement!==p&&(p.value=t),h.replaceChildren(...Jf(t).map((G,Ce)=>O(G,Ce<3?"Lighter":Ce>3?"Darker":"Middle")));let W=e.against?.();if(W){let G=Ve(t,W.hex);M.textContent=`Against ${W.label}: ${G.toFixed(1)} to 1. ${G>=4.5?"Easy to read.":G>=3?"Fine for big text only.":"Hard to read."}`,M.className=`cp-contrast ${G>=4.5?"cp-ok":"cp-low"}`}else M.textContent=""}function w(B,W){t=B,o=W??Kp(B),C(!!W),e.onInput(t)}function H(){b.replaceChildren();let B=[["Your skin's colors",e.palette?.()??[]],["Your mood colors",Qf().map(W=>({label:"Mood color",hex:W}))]];for(let[W,G]of B){let Ce=new Set,Ae=G.flatMap(de=>{let Te=_i(de.hex);return!Te||Ce.has(Te)?[]:(Ce.add(Te),[{label:de.label,hex:Te}])});if(!Ae.length)continue;let ce=Ke("div",{class:"cp-swatches",role:"list","aria-label":W});ce.append(...Ae.map(de=>O(de.hex,de.label))),b.append(Ke("p",{class:"cp-head"},W),ce)}}let U=B=>{let W=l.getBoundingClientRect(),G=Math.min(1,Math.max(0,(B.clientX-W.left)/W.width)),Ce=1-Math.min(1,Math.max(0,(B.clientY-W.top)/W.height)),Ae={h:o.h,s:G,v:Ce};w(Oi(Ae.h,G,Ce),Ae)};l.addEventListener("pointerdown",B=>{l.setPointerCapture(B.pointerId),U(B)}),l.addEventListener("pointermove",B=>{l.hasPointerCapture(B.pointerId)&&U(B)}),l.addEventListener("keydown",B=>{let W=B.shiftKey?.1:.02,G={...o};if(B.key==="ArrowLeft")G.s=Math.max(0,G.s-W);else if(B.key==="ArrowRight")G.s=Math.min(1,G.s+W);else if(B.key==="ArrowUp")G.v=Math.min(1,G.v+W);else if(B.key==="ArrowDown")G.v=Math.max(0,G.v-W);else return;B.preventDefault(),w(Oi(G.h,G.s,G.v),G)}),d.addEventListener("input",()=>{let B={...o,h:Number(d.value)};w(Oi(B.h,B.s,B.v),B)}),p.addEventListener("input",()=>{let B=_i(p.value);p.setAttribute("aria-invalid",B?"false":"true"),B&&B!==t&&w(B)}),p.addEventListener("blur",()=>{p.value=t,p.setAttribute("aria-invalid","false")});let Z=()=>{a.hidden=!0,r.setAttribute("aria-expanded","false"),Pi===Z&&(Pi=null)};return r.addEventListener("click",()=>{if(!a.hidden)return Z();Pi?.(),Pi=Z,H(),C(),a.hidden=!1,r.setAttribute("aria-expanded","true"),e.onOpen?.()}),S.addEventListener("click",()=>{Z(),r.focus()}),a.addEventListener("keydown",B=>{B.key==="Escape"&&(Z(),r.focus())}),C(),n}var en=(e,t,o)=>Math.max(t,Math.min(o,e));function tn(e,t,o){let n=dn(e);return Tr({l:t(n.l),a:n.a*o,b:n.b*o})}function Zp(e,t){let o=t==="dark",n=o?.8:.6,r=dn(e.background).l,i=o?en(100-r,6,16):en(100-r,92,97),s=d=>Math.abs(dn(d).l-r),a={...e};a.background=tn(e.background,()=>i,n);for(let d of["surface","panel"]){let p=e[d];p&&(a[d]=tn(p,()=>o?en(i+s(p)*1.2,i,26):en(i+s(p)*1.2,i,100),n))}for(let d of["surfaceAlt","card"]){let p=e[d];p&&(a[d]=tn(p,()=>o?en(i+s(p)*1.2,i+3,30):en(i-s(p)*.4,82,i-3),n))}let l=(d,p)=>u=>en(100-u,d,p);a.border=tn(e.border,o?l(22,40):l(72,88),n),e.borderStrong&&(a.borderStrong=tn(e.borderStrong,o?l(32,58):l(55,78),n)),a.text=tn(e.text,o?l(82,94):l(8,22),n),a.textMuted=tn(e.textMuted,o?l(62,76):l(34,48),n);let c=[a.background,a.surface,a.surfaceAlt,a.panel,a.card].filter(d=>!!d);return a.text=pn(a.text,c,7),a.textMuted=pn(a.textMuted,c,4.5),a.link=pn(e.link,c,4.5),a.accent=pn(e.accent,[a.background,a.surface],3),a.onAccent=pn(e.onAccent,[a.accent],4.5),a}var e0={300:"Light",400:"Regular",500:"Medium",600:"Semibold",700:"Bold",800:"Extra bold",900:"Black"},ia={header:"Header",navigation:"Navigation",index:"Forum index",postRow:"Posts",profile:"Profile",topicList:"Topic list",memberList:"Member list",boardStats:"Board stats"},on={skin:"Whole skin",header:"Wrapper: header and menu",index:"Forum rows and stats",topics:"Topic rows",posts:"Post rows and mini profiles",profile:"Profile",members:"Member list rows"},t0={index:"index",topics:"forum",posts:"topic",profile:"profile",members:"members"},Yp={header:"header",navigation:"header",index:"index",boardStats:"index",topicList:"topics",postRow:"posts",profile:"profile",memberList:"members"},zt={background:"Page background",surface:"Panels",surfaceAlt:"Boxes",text:"Text",textMuted:"Quiet text",accent:"Accent",onAccent:"Text on accent",link:"Links",border:"Borders",panel:"Large panel tint",card:"Card tint",borderStrong:"Strong lines"},Jp=["background","surface","surfaceAlt","text","textMuted","accent","onAccent","link","border"],Qp=["panel","card","borderStrong"],o0={background:"text",surface:"text",surfaceAlt:"text",panel:"text",card:"text",text:"surface",textMuted:"surface",link:"surface",accent:"onAccent",onAccent:"accent"},n0={text:"text",textMuted:"text",link:"text",onAccent:"text",border:"line",borderStrong:"line"},r0={forums:"Forums",posts:"Posts",profile:"Profile",topics:"Topics",members:"Members",stats:"Stats"},i0={above:"Above the header",below:"Under the header",tworows:"Two rows"},zi=e=>e===!0?"On":e===!1?"Off":String(e).replace(/[-_]/g," ").replace(/^./,t=>t.toUpperCase());function R(e,t={},o){let n=document.createElement(e);for(let[r,i]of Object.entries(t))n.setAttribute(r,i);return o!==void 0&&(n.textContent=o),n}function Me(e,t={},o){let n=document.createElement(e);for(let[r,i]of Object.entries(t))n.setAttribute(r,i);return o!==void 0&&(n.textContent=o),n}var s0=0;function V(e,t,o){let n=R("div",{class:"tune-row"});n.dataset.find=t;let r=o.matches("wa-select, wa-slider, wa-switch")?o:o.querySelector(":scope > wa-select, :scope > wa-slider, :scope > wa-switch");if(r?.tagName==="WA-SWITCH")r.textContent=t;else if(r)r.setAttribute("label",t);else{let i=`tune-${++s0}`;(o.matches("input, select")?o:o.querySelector("input, select")??o).id=i,n.append(R("label",{for:i},t))}return n.append(o),e.append(n),n}var sa="(max-width: 699px)",lt="__none";function le(e,t,o){let n=e[0]?.value===""&&e[0].label.endsWith("\u2026")?e[0].label:"",r=Me("wa-select",{size:"small"});n&&r.setAttribute("placeholder",n);for(let s of n?e.slice(1):e)r.append(Me("wa-option",{value:s.value||lt},s.label));return(s=>{let a=s||(n?"":lt);r.setAttribute("value",a),r.value=a})(t),r.addEventListener("change",()=>o(r.value===lt?"":r.value)),r}function _e(e,t,o,n,r,i){let s=R("span",{class:"tune-slider"}),a=Me("wa-slider",{min:String(e),max:String(t),step:String(o),value:String(n),size:"small"}),l=R("input",{type:"number",min:String(e),max:String(t),step:String(o),class:"tune-num","aria-label":"Type a number"}),c=R("output",{}),d=(String(o).split(".")[1]??"").length,p=u=>{let f=r(u),h=f.match(/^-?[\d.]+\s*([a-z%°]*)$/i);c.textContent=h?h[1]:f};return l.value=String(n),p(n),a.addEventListener("input",()=>{let u=Number(a.value);l.value=String(u),p(u),i(u)}),l.addEventListener("change",()=>{let u=Number(l.value);if(!Number.isFinite(u)||l.value.trim()===""){l.value=String(a.value);return}let f=Number((Math.round((Math.min(t,Math.max(e,u))-e)/o)*o+e).toFixed(d));l.value=String(f),a.value=f,p(f),i(f)}),s.append(a,l,c),s}function Sr(e,t){let o=Me("wa-switch",{size:"small"});return e&&o.setAttribute("checked",""),o.checked=e,o.addEventListener("change",()=>t(o.checked)),o}function eu(e,t,o,n){let r=Me("wa-button",{size:"small",appearance:"outlined",class:"tune-icon-btn",title:t});return r.append(Me("wa-icon",{name:e,label:t})),r.disabled=o,r.addEventListener("click",n),r}function Cr(e,t,o,n){let r=Me("wa-details",{class:e,summary:t,appearance:"plain"});return o&&r.setAttribute("open",""),n&&(r.addEventListener("wa-show",i=>i.target===r&&n(!0)),r.addEventListener("wa-hide",i=>i.target===r&&n(!1))),r}function Lr(e,t,o,n){let r=R("div",{class:"tune-grad"}),i=R("div",{class:"tune-grad-strip",role:"img","aria-label":"How the gradient looks"});i.style.background=Jo({...t,shape:"linear",angle:90}),r.append(i);let s=(l,c)=>{l.stops=c.map(p=>({color:p.color,at:Math.round(p.at)}));let d=St(l);l.from=d[0].color,l.to=d[d.length-1].color},a=St(t);if(a.forEach((l,c)=>{let d=R("div",{class:"tune-grad-stop"}),p=`Color ${c+1}`;d.append(R("span",{class:"tune-grad-name"},p),Qo({label:p,value:l.color,palette:n,onInput:f=>o(h=>{let b=St(h);b[c].color=f,s(h,b)})}));let u=_e(0,100,1,l.at,f=>`${Math.round(f)}%`,f=>o(h=>{let b=St(h);b[c].at=f,s(h,b)}));if(u.classList.add("tune-grad-at"),d.append(u),a.length>2){let f=R("button",{type:"button",class:"pv-btn tune-small"},"Remove");f.setAttribute("aria-label",`Remove ${p.toLowerCase()}`),f.addEventListener("click",()=>o(h=>{let b=St(h);b.splice(c,1),s(h,b)},!0)),d.append(f)}r.append(d)}),a.length<kd){let l=R("button",{type:"button",class:"pv-btn tune-small"},"Add a color");l.addEventListener("click",()=>o(c=>{let d=St(c),p=0;for(let b=1;b<d.length;b++)d[b].at-d[b-1].at>d[p+1].at-d[p].at&&(p=b-1);let u=d[p],f=d[p+1],h=[1,3,5].map(b=>Math.round((parseInt(u.color.slice(b,b+2),16)+parseInt(f.color.slice(b,b+2),16))/2).toString(16).padStart(2,"0"));d.splice(p+1,0,{color:`#${h.join("")}`,at:(u.at+f.at)/2}),s(c,d)},!0)),r.append(l)}V(r,"Shape",le([{value:"linear",label:"In a line"},{value:"radial",label:"In circles from a point"},{value:"conic",label:"Sweeping around a point"}],t.shape,l=>o(c=>c.shape=l,!0))),t.shape!=="radial"&&V(r,t.shape==="conic"?"Starting angle":"Direction",_e(0,360,1,t.angle,l=>`${Math.round(l)}\xB0`,l=>o(c=>c.angle=Math.round(l)))),t.shape!=="linear"&&(V(r,"Center, left to right",_e(0,100,1,t.x??50,l=>`${Math.round(l)}%`,l=>o(c=>c.x=Math.round(l)))),V(r,"Center, top to bottom",_e(0,100,1,t.y??50,l=>`${Math.round(l)}%`,l=>o(c=>c.y=Math.round(l))))),e.append(r)}function tu(e,t){let o={},n=new Set,r="skin",i="",s=new Set,a=new Set,l=matchMedia("(min-width: 1100px)");l.addEventListener("change",()=>an());let c=matchMedia(sa);c.addEventListener("change",()=>an());let d=null,p=null,u=null,f=null;function h(k,y,_,L){let E=`${r}:${y}`,T=n.has(E)||!a.has(r)&&!k.querySelector("wa-details.tune-group");T&&n.add(E);let P=Cr("tune-group",y,T,I=>I?n.add(E):n.delete(E));return L&&P.append(R("p",{class:"tune-also"},`Also changes: ${L}.`)),_&&P.append(R("p",{class:"tune-note"},_)),k.append(P),P}function b(k,y,_){let L=Me("wa-select",{size:"small",value:k||lt});y&&L.append(Me("wa-option",{value:lt},typeof y=="string"?y:"Same as body text"));let E=t.fonts.some(T=>T.fonts.includes(k??""));k&&!E&&L.append(Me("wa-option",{value:k},k));for(let T of t.fonts){L.append(R("small",{},T.label));for(let P of T.fonts)L.append(Me("wa-option",{value:P},P))}return L.value=k||lt,L.addEventListener("change",()=>_(L.value===lt?"":L.value)),L}let M=!1;function S(){if(M)return;M=!0;let k=t.fonts.flatMap(L=>L.fonts),y=[...new Set(k.join(""))].join(""),_=document.createElement("link");_.rel="stylesheet",_.href=`https://fonts.googleapis.com/css2?${k.map(L=>`family=${encodeURIComponent(L).replace(/%20/g,"+")}`).join("&")}&text=${encodeURIComponent(y)}&display=swap`,document.head.append(_)}function O(k,y,_){let L=R("div",{class:"tune-words",role:"toolbar","aria-label":"Words"}),E=Me("wa-select",{size:"small",value:k.font||lt,class:"tune-words-font","aria-label":"Font"});E.append(Me("wa-option",{value:lt},"The layout's font"));for(let J of t.fonts){E.append(R("small",{},J.label));for(let K of J.fonts){let ge=Me("wa-option",{value:K},K);ge.style.fontFamily=`"${K}", system-ui, sans-serif`,E.append(ge)}}k.font&&!t.fonts.some(J=>J.fonts.includes(k.font))&&E.append(Me("wa-option",{value:k.font},k.font)),E.value=k.font||lt,k.font&&(E.style.fontFamily=`"${k.font}", system-ui, sans-serif`),E.addEventListener("wa-show",S),E.addEventListener("pointerenter",S,{once:!0}),E.addEventListener("focusin",S,{once:!0}),E.addEventListener("change",()=>_(J=>J.font=E.value===lt?void 0:E.value,!0)),L.append(E);let T=R("div",{class:"tune-words-strip"}),P=(J,K,ge,He)=>{let ve=Me("wa-button",{size:"small",appearance:ge?"accent":"outlined",variant:ge?"brand":"neutral",class:"tune-icon-btn",title:K});return ve.setAttribute("aria-pressed",String(ge)),ve.append(Me("wa-icon",{name:J,label:K})),ve.addEventListener("click",He),ve},I=Me("wa-button-group",{label:"Bold, italic, underline"}),A=(k.weight??y.weight)>=600;I.append(P("text-b","Bold",A,()=>_(J=>J.weight=A?400:700,!0)),P("text-italic","Italic",k.italic===!0,()=>_(J=>J.italic=k.italic?void 0:!0,!0)),P("text-underline","Underline",k.underline===!0,()=>_(J=>J.underline=k.underline?void 0:!0,!0))),T.append(I);let $=Me("wa-select",{size:"small",value:k.case??lt,class:"tune-words-case","aria-label":"Letters",title:"Letters"});$.append(Me("wa-option",{value:lt},"Aa"));for(let[J,K]of Object.entries(Ad))$.append(Me("wa-option",{value:J},K));$.value=k.case??lt,$.addEventListener("change",()=>_(J=>J.case=$.value===lt?void 0:$.value,!0)),T.append($);let z=Me("wa-button-group",{label:"Line up"});for(let[J,K]of[["left","text-align-left"],["center","text-align-center"],["right","text-align-right"],["justify","text-align-justify"]]){let ge=k.align===J;z.append(P(K,`Line up: ${Md[J]}`,ge,()=>_(He=>He.align=ge?void 0:J,!0)))}T.append(z);let D=k.size??(Math.round(y.size)||16),X=R("span",{class:"tune-words-size",role:"group","aria-label":"Text size"}),N=R("output",{"aria-live":"polite"},`${D} px`);k.size===void 0&&N.classList.add("tune-unset-out");let Y=J=>_(K=>K.size=Math.min(hr[1],Math.max(hr[0],D+J)),!0);if(X.append(eu("minus","Smaller text",D<=hr[0],()=>Y(-1)),N,eu("plus","Bigger text",D>=hr[1],()=>Y(1))),T.append(X),L.append(T),k.size!==void 0||k.font||k.weight!==void 0||k.italic!==void 0||k.underline!==void 0||k.case||k.align){let J=R("button",{type:"button",class:"tune-link"},"Words back to the layout's own");J.addEventListener("click",()=>_(K=>{for(let ge of["size","font","weight","italic","underline","case","align"])delete K[ge]},!0)),L.append(J)}return L}function C(k,y){let _=R("section",{class:"tune-inspect","aria-label":"The element you picked"}),L=_,E={layout:R("div",{class:"tune-inspect-pane",role:"tabpanel",id:"tune-pane-layout"}),style:R("div",{class:"tune-inspect-pane",role:"tabpanel",id:"tune-pane-style"})},T=n.has("insp-tab:style")||y.phone&&!n.has("insp-tab:layout")?"style":"layout",P=(g,v,F=E.style)=>{let q=`insp:${g}`,ee=Cr("tune-inspect-group",g,n.has(q)||v&&!n.has(`!${q}`),se=>{n.delete(se?`!${q}`:q),n.add(se?q:`!${q}`)});F.append(ee),L=ee},I=R("div",{class:"tune-inspect-head"}),A=y.name.indexOf(": "),$=R("div");$.append(R("h3",{},A>0?y.name.slice(0,A):y.name)),A>0&&$.append(R("p",{class:"tune-note tune-inspect-what"},y.name.slice(A+2))),I.append($);let z=R("button",{type:"button",class:"pv-btn"},"Done");z.addEventListener("click",()=>t.pick?.(null)),I.append(z),L.append(I);let D=R("div",{class:"tune-inspect-tabs",role:"tablist","aria-label":"Settings for it"});for(let[g,v]of[["layout","Layout"],["style","Style"]]){let F=R("button",{type:"button",role:"tab",id:`tune-tab-${g}`,"aria-controls":`tune-pane-${g}`,"aria-selected":String(g===T)},v);F.tabIndex=g===T?0:-1,F.addEventListener("click",()=>{n.delete("insp-tab:layout"),n.delete("insp-tab:style"),n.add(`insp-tab:${g}`);for(let[q,ee]of Object.entries(E))ee.hidden=q!==g;for(let q of D.querySelectorAll("[role=tab]")){let ee=q===F;q.setAttribute("aria-selected",String(ee)),q.tabIndex=ee?0:-1}}),F.addEventListener("keydown",q=>{if(q.key!=="ArrowLeft"&&q.key!=="ArrowRight")return;let ee=D.querySelector(`[role=tab]:not(#${F.id})`);ee.click(),ee.focus()}),D.append(F)}_.append(D);for(let[g,v]of Object.entries(E))v.setAttribute("aria-labelledby",`tune-tab-${g}`),v.hidden=g!==T,_.append(v);if(L=E.layout,!y.phone&&y.piece){let[g,v,F]=y.piece.split("/"),ee=t.parts.find(se=>se.id===t.spec().parts[g]?.part)?.slots?.[v];if(ee){let se=R("div",{class:"tune-inspect-place"});se.append(R("p",{class:"tune-inspect-sub"},`Where it sits in ${ee.label.replace(/^The /,"the ")}`)),B(se,g,v,ee,F);let me=R("button",{type:"button",class:"tune-link"},`Every piece in ${ee.label.replace(/^The /,"the ")}`);me.addEventListener("click",()=>{let Oe=Yp[g];Oe&&(r=Oe),n.add(`${r}:Layout`),an(),e.querySelector(".tune-area")?.scrollIntoView({block:"start"})}),se.append(me);let fe=t.splitParts?.(y.piece)??[];if(fe.length){let Oe=y.piece,Se=R("button",{type:"button",class:"pv-btn"},"Split into pieces");Se.addEventListener("click",()=>t.splitPiece?.(Oe)),se.append(R("p",{class:"tune-note"},`Split it into ${fe.join(", ")}, so each moves on its own.`),Se)}E.layout.append(se)}}let X=y.address,N=t.spec().tokens.elements?.[X]??{},Y=t.theme(),J=t.spec().tokens.themes[Y],K=(g,v=!1)=>t.change(F=>{let q=F.tokens.elements??={},ee=q[X]??={};g(ee);for(let se of Object.keys(ee))ee[se]===void 0&&delete ee[se];Object.keys(ee).length||delete q[X],Object.keys(q).length||delete F.tokens.elements},v),ge=g=>g===""?void 0:g;V(E.layout,"Hide it",Sr(!!N.hide,g=>K(v=>v.hide=g||void 0))),y.phone&&E.layout.append(R("p",{class:"tune-note"},"Moving things needs a tablet or computer."));let He=(g,v,F,q)=>{let ee=v===void 0?"":typeof v=="string"?v:"own";V(L,g,le([{value:"",label:"The layout's own"},...Object.entries(hi).map(([se,me])=>({value:se,label:me.label})),{value:"own",label:"A color of my own"}],ee,se=>K(me=>{if(se==="own"){let fe=/^#[0-9a-f]{6}$/i.test(F)?F.toLowerCase():J.accent;q(me,{light:fe,dark:fe})}else q(me,ge(se))},!0))),v&&typeof v!="string"&&V(L,`${g}, ${Y} theme`,Qo({label:g,value:v[Y],palette:W,onInput:se=>K(me=>q(me,{...v,[Y]:se}))}))};P("Colors",!1),He("Text color",N.color,y.now.color,(g,v)=>g.color=v),He("Fill",N.gradient?void 0:N.background,y.now.background,(g,v)=>{g.background=v,delete g.gradient}),V(L,"Gradient fill",Sr(!!N.gradient,g=>K(v=>{g?v.gradient={from:J.accent,to:J.surface,angle:135,shape:"linear",stops:[{color:J.accent,at:0},{color:J.surface,at:100}]}:delete v.gradient},!0))),N.gradient&&Lr(L,N.gradient,(g,v)=>K(F=>g(F.gradient),v),W);let ve=R("div",{class:"tune-warnings","aria-live":"polite"});L.append(ve),p=()=>{ve.textContent="";let g=t.spec(),v=t.theme(),F=ra(g,X,v,y.seen?.theme===v?y.seen:void 0);if(!F)return;let q=F.ratio.toFixed(2);if(F.ratio>=Lt){ve.append(R("p",{class:"tune-ok"},`Easy to read: ${q} to 1.`));return}ve.append(R("p",{class:"tune-warn-head"},`This text may be hard to read: ${q} to 1. Easy reading starts at 4.5 to 1. A fix is recommended, not required.`));let ee=g.tokens.elements?.[X]??{},se=v==="light"?"dark":"light",me=(Ze,it)=>{let Nt=g.tokens.themes[se]?xr(g,Ze,se):null;return v==="light"?{light:it,dark:Nt??it}:{light:Nt??it,dark:it}},fe=R("div",{class:"tune-choices",role:"group","aria-label":"Ways to make it easier to read"}),Oe=new Set,Se=(Ze,it,Nt,Vn)=>{if(!it||Oe.has(Ze+it+Nt))return;Oe.add(Ze+it+Nt);let jn=R("button",{type:"button",class:"tune-choice"}),Xi=R("span",{class:"tune-sample","aria-hidden":"true"},"Aa");Xi.style.color=it,Xi.style.background=Nt,jn.append(Xi,R("span",{},Ze)),jn.addEventListener("click",()=>K(Vn,!0)),fe.append(jn)},Be=F.bgs[0],vt=F.bgs.every(Ze=>Ve(Ze,"#000000")<Ve(Ze,"#ffffff"));if(F.letters){ve.append(R("p",{class:"tune-note"},"The hardest part is the gradient color "+F.fg+". Move that color in Text effects, or keep it as it is."));return}for(let[Ze,it,Nt]of[["Darker text","#000000",4.5],["Lighter text","#ffffff",4.5],["Extra clear text",vt?"#ffffff":"#000000",7]]){let Vn=To(F.fg,F.bgs,it,Nt);Vn&&Se(Ze,Vn,Be,jn=>jn.color=me(ee.color,Vn))}let $t=!ee.gradient&&ee.background?xr(g,ee.background,v):null;if($t){let Ze=Ve(F.fg,"#000000")<Ve(F.fg,"#ffffff"),it=To($t,[F.fg],Ze?"#ffffff":"#000000");it&&Se(Ze?"Lighter fill":"Darker fill",F.fg,it,Nt=>Nt.background=me(ee.background,it))}fe.childElementCount&&(ve.append(R("p",{class:"tune-note"},"Pick one, or keep your colors as they are.")),ve.append(fe))},p(),P("Words",!y.now.pic),E.style.prepend(L),L.append(O(N,y.now,K));let Dt=(g,v,F,q,ee,se,me)=>{let fe=N[v]??Math.min(q,Math.max(F,Math.round(se/ee)*ee)),Oe=V(L,g,_e(F,q,ee,fe,me,Se=>{Oe.classList.remove("tune-unset"),K(Be=>Be[v]=Se)}));if(N[v]===void 0)Oe.classList.add("tune-unset");else{let Se=R("button",{type:"button",class:"tune-link"},"Use the layout's own");Se.addEventListener("click",()=>K(Be=>delete Be[v],!0)),Oe.append(Se)}},Hn=Cr("tune-inspect-group tune-more","More word settings",n.has("insp:more"),g=>g?n.add("insp:more"):n.delete("insp:more"));L.append(Hn);let fo=L;L=Hn,V(L,"Weight",le([{value:"",label:"The layout's own"},...[300,400,500,600,700,800,900].map(g=>({value:String(g),label:e0[g]??String(g)}))],N.weight?String(N.weight):"",g=>K(v=>v.weight=g?Number(g):void 0))),Dt("Letter spacing","spacing",-2,20,.5,y.now.spacing,g=>`${g} px`),Dt("Line height","lineHeight",.8,3,.05,y.now.lineHeight||1.4,g=>`${g}\xD7`),L=fo;let eo=Cr("tune-inspect-group tune-more","Text effects",n.has("insp:fx")||!!(N.textGradient||N.stroke||N.textShadow),g=>g?n.add("insp:fx"):n.delete("insp:fx"));L.append(eo),L=eo,V(L,"Gradient letters",Sr(!!N.textGradient,g=>K(v=>{g?v.textGradient={from:J.accent,to:J.text,angle:90,shape:"linear",stops:[{color:J.accent,at:0},{color:J.text,at:100}]}:delete v.textGradient},!0))),N.textGradient&&(L.append(R("p",{class:"tune-note"},"Check it in both themes. Every color of the gradient has to read well on what sits behind it.")),Lr(L,N.textGradient,(g,v)=>K(F=>g(F.textGradient),v),W));let Ao=N.stroke?.width??0;if(V(L,"Outline",_e(0,Od,.5,Ao,g=>g?`${g} px`:"None",g=>K(v=>{g?v.stroke={width:g,color:v.stroke?.color??"text"}:delete v.stroke},!!g!=!!Ao))),N.stroke&&He("Outline color",N.stroke.color,J.text,(g,v)=>g.stroke={width:g.stroke?.width??1,color:v??"text"}),V(L,"Text shadow",le([{value:"",label:"None"},...Object.entries(_d).map(([g,v])=>({value:g,label:v}))],N.textShadow??"",g=>K(v=>v.textShadow=ge(g)))),L=fo,y.now.pic){P("Picture",!0),V(L,"Shape",le([{value:"",label:"The layout's own"},...Object.entries(Bd).map(([g,v])=>({value:g,label:v}))],N.ratio??"",g=>K(v=>v.ratio=ge(g),!0)));{let g=Math.round(Math.min(mr[1],Math.max(mr[0],y.now.width||200))),v=V(L,"Width",_e(mr[0],mr[1],1,N.width??g,F=>`${F} px`,F=>{v.classList.remove("tune-unset"),K(q=>q.width=F)}));if(N.width===void 0)v.classList.add("tune-unset");else{let F=R("button",{type:"button",class:"tune-link"},"Use the layout's own");F.addEventListener("click",()=>K(q=>delete q.width,!0)),v.append(F)}}V(L,"What stays in view",le([{value:"",label:"The layout's own"},...Object.entries(Dd).map(([g,v])=>({value:g,label:v}))],N.focus??"",g=>K(v=>v.focus=ge(g),!0))),L.append(R("p",{class:"tune-note"},"On phones a picture never runs wider than the screen. Images of any size are trimmed to fit the shape.")),E.style.prepend(L)}P("Shape and box",!1),Dt("Room at the sides","padX",0,Bs,1,y.now.padX,g=>`${g} px`),Dt("Room above and below","padY",0,Bs,1,y.now.padY,g=>`${g} px`);let mt=N.border;if(V(L,"Border",le([{value:"",label:"The layout's own"},...Object.entries(Td).map(([g,v])=>({value:g,label:v})),{value:"none",label:"No border"}],mt?mt.width===0?"none":mt.style:"",g=>K(v=>{g?g==="none"?v.border={width:0,style:"solid",color:"border",sides:"all"}:v.border={width:v.border?.width||2,style:g,color:v.border?.color??"border",sides:v.border?.sides??"all"}:delete v.border},!0))),mt&&mt.width>0&&(V(L,"Border width",_e(1,Nd,1,mt.width,g=>`${g} px`,g=>K(v=>v.border.width=g))),V(L,"Border on",le(Fd.map(g=>({value:g,label:g==="all"?"Every side":`The ${g} only`})),mt.sides,g=>K(v=>v.border.sides=g))),He("Border color",mt.color,J.border,(g,v)=>g.border.color=v??"border")),Dt("Corners","radius",0,Hd,1,y.now.radius,g=>`${g} px`),V(L,"Edge shape",le([{value:"",label:"Straight (the layout's own)"},...Object.entries(Pd).map(([g,v])=>({value:g,label:v}))],N.edge?.shape??"",g=>K(v=>{g?v.edge={shape:g,side:v.edge?.side??"bottom",size:v.edge?.size??12}:delete v.edge},!0))),N.edge){let g=N.edge;V(L,"Shaped side",le(Object.entries(zd).map(([v,F])=>({value:v,label:F})),g.side,v=>K(F=>F.edge={...g,side:v}))),V(L,"Edge size",_e(Fs[0],Fs[1],1,g.size,v=>`${v} px`,v=>K(F=>F.edge={...F.edge,size:v}))),L.append(R("p",{class:"tune-note"},"The shape trims the box's own edge, its shadow included. Room for it is added inside, so the words stay clear."))}V(L,"Texture",le([{value:"",label:"None"},...Object.entries(Id).map(([g,v])=>({value:g,label:v}))],N.texture?.kind??"",g=>K(v=>{g?v.texture={kind:g,strength:v.texture?.strength??.12}:delete v.texture},!0))),N.texture&&V(L,"Texture strength",_e(3,50,1,Math.round(N.texture.strength*100),g=>`${g} %`,g=>K(v=>v.texture={...v.texture,strength:g/100}))),V(L,"Shadow",le([{value:"",label:"The layout's own"},...Object.entries(Rd).map(([g,v])=>({value:g,label:v}))],N.shadow??"",g=>K(v=>v.shadow=ge(g))));{let g=V(L,"How solid",_e(10,100,5,Math.round((N.opacity??(y.now.opacity||1))*100),v=>`${v} %`,v=>{g.classList.remove("tune-unset"),K(F=>F.opacity=v/100)}));N.opacity===void 0&&g.classList.add("tune-unset")}let ln=R("div",{class:"tune-inspect-foot"});y.parents.length&&V(ln,"Pick the box around it",le([{value:"",label:"Choose a bigger box\u2026"},...y.parents.map(g=>({value:g.address,label:g.name}))],"",g=>g&&t.pick?.(g))),E.layout.append(ln),_.append(R("p",{class:"tune-note"},"Settings here apply everywhere this shows, like every post's date."));let Mo=R("button",{type:"button",class:"pv-btn tune-fix"},"Use the layout's own look for this element");Mo.disabled=!t.spec().tokens.elements?.[X],Mo.addEventListener("click",()=>t.change(g=>{delete g.tokens.elements?.[X],g.tokens.elements&&!Object.keys(g.tokens.elements).length&&delete g.tokens.elements},!0)),_.append(Mo),k.append(_)}function w(k,y,_,L){let E=[],T=na.filter(([Y])=>Y===k).map(([,Y])=>Y),P=T.map(Y=>y[Y]),I=y[L[0]??T[0]],A=(Y,J,K,ge,He)=>{!K||E.some(ve=>ve.role===J&&ve.color===K)||E.push({label:Y,role:J,color:K,fg:ge,bg:He})},$=zt[k].toLowerCase(),z=To(y[k],P,"#000000"),D=To(y[k],P,"#ffffff");A(`Darker ${$}`,k,z,z??"",I),A(`Lighter ${$}`,k,D,D??"",I);let X=P.every(Y=>Ve(Y,"#000000")<Ve(Y,"#ffffff")),N=To(y[k],P,X?"#ffffff":"#000000",7);A(`Extra clear ${$}`,k,N,N??"",I);for(let Y of L){if(Y==="panel"||Y==="card"||!_[Y])continue;let J=Ve(y[k],"#000000")<Ve(y[k],"#ffffff"),K=To(_[Y],[y[k]],J?"#ffffff":"#000000");A(`${J?"Lighter":"Darker"} ${zt[Y].toLowerCase()}`,Y,K,y[k],K??"")}return E}function H(){let k=t.spec(),y=t.theme();if(p?.(),d){d.textContent="";let _=qp(k).filter(L=>L.message.startsWith(`${y} theme`));if(!_.length)f=null,d.append(R("p",{class:"tune-ok"},"All text is easy to read on its background."));else{d.append(R("p",{class:"tune-warn-head"},"Some text may be hard to read. A fix is recommended, not required. You confirm your choice once at checkout."));let L=R("ul",{class:"tune-warn"}),E=kr(k,y),T=k.tokens.themes[y],P=new Map;for(let I of _){let A=I.message.match(/: (\w+) on (\w+) is ([\d.]+):1/);if(A&&A[1]in zt){let $=A[1];P.set($,[...P.get($)??[],A[2]]),L.append(R("li",{},`${zt[$]} on ${zt[A[2]].toLowerCase()}: ${A[3]} to 1. Easy reading starts at 4.5 to 1.`))}else if(A=I.message.match(/element (\S+) text on its fill is ([\d.]+):1/)){let $=A[1],z=R("li",{},`Text you styled yourself, on its fill: ${A[2]} to 1. `);if(t.pick){let D=R("button",{type:"button",class:"tune-link"},"Show it");D.addEventListener("click",()=>t.pick?.($)),z.append(D)}L.append(z)}else L.append(R("li",{},I.message.replace(/^\w+ theme: /,"")))}d.append(L),f&&!P.has(f)&&(f=null);for(let[I,A]of P){let $=R("button",{type:"button",class:"pv-btn tune-fix","aria-expanded":String(f===I)},`Fix ${zt[I].toLowerCase()}`);$.addEventListener("click",()=>{f=f===I?null:I,H()}),d.append($)}if(f){let I=f,A=R("div",{class:"tune-choices",role:"group","aria-label":`Ways to fix ${zt[I].toLowerCase()}`});A.append(R("p",{class:"tune-note"},"Pick one, or keep your colors as they are."));for(let z of w(I,E,T,P.get(I))){let D=R("button",{type:"button",class:"tune-choice"}),X=R("span",{class:"tune-sample","aria-hidden":"true"},"Aa");X.style.color=z.fg,X.style.background=z.bg,D.append(X,R("span",{},z.label)),D.addEventListener("click",()=>{f=null,t.change(N=>{N.tokens.themes[y][z.role]=z.color},!0)}),A.append(D)}let $=R("button",{type:"button",class:"pv-btn"},"Keep my colors");$.addEventListener("click",()=>{f=null,H()}),A.append($),d.append(A)}}}if(u){let _=Gp(k);u.textContent=_.length?"The smallest text would fall under 12px. Raise the text size or lower the step between sizes.":"",u.hidden=!_.length}}let U;function Z(k,y){let L=t.spec().parts[y],E="navigation.none",T=R("div",{class:"tune-part"});if(y==="navigation"&&t.parts.some(A=>A.id===E)){let A=L.part===E,$=R("label",{class:"tune-check"});$.append(Sr(A,z=>t.change(D=>{if(z){U=D.parts.navigation;let X=D.parts.navigation.modifiers.phonebar;D.parts.navigation={part:E,modifiers:X===void 0?{}:{phonebar:X}}}else D.parts.navigation=U??{part:"navigation.foundation",modifiers:{}}},!0)),document.createTextNode("No navigation bar (keeps a small line of account links)")),T.append($)}let P=t.parts.filter(A=>A.section===y&&A.id!==E);L.part!==E&&V(T,ia[y],le(P.map(A=>({value:A.id,label:A.name})),L.part,A=>t.change($=>{let z=t.parts.find(ge=>ge.id===A)?.modifiers??{},D=Object.fromEntries(Object.entries($.parts[y].modifiers).filter(([ge,He])=>z[ge]?.values.includes(He))),X=$.parts[y].part;$.parts[y]={part:A,modifiers:D};let N=$.layout?.boxes??{},Y=`slot:${X}/`,J=t.lib.parts[A]?.slots??{},K=[];for(let ge of Object.keys(N)){let He=ge.startsWith(Y)?ge.slice(Y.length):null;He===null||!(He in J)||(N[Yt(A,He)]=N[ge],K.push(Yt(A,He)))}if(bi($),K.length&&yi($,t.lib).length)for(let ge of K)delete $.layout?.boxes[ge];$.layout&&!Object.keys($.layout.boxes).length&&delete $.layout},!0)));let I=t.parts.find(A=>A.id===L.part);for(let[A,$]of Object.entries(I?.modifiers??{})){let z=L.modifiers[A]??$.default;V(T,$.label,le($.values.map(D=>({value:String(D),label:i0[String(D)]??zi(D)})),String(z),D=>t.change(X=>{let N=$.values.find(Y=>String(Y)===D);X.parts[y].modifiers[A]=N}))).classList.add("tune-sub")}for(let[A,$]of Object.entries(I?.slots??{}))B(T,y,A,$);k.append(T)}function B(k,y,_,L,E){Np(k,E!==void 0?{section:y,slot:_,id:E}:{section:y,slot:_},{spec:t.spec,dispatch:P=>t.dispatch(P)},t.lib,{label:L.label,...L.facts?{facts:L.facts}:{},shade:P=>t.change(I=>{let A=I.tokens.elements??={};A[P]={...A[P],background:"surface",padX:8,padY:4,radius:4}}),shaded:P=>!!t.spec().tokens.elements?.[P]?.background})}function W(){let k=t.spec().tokens.themes[t.theme()];return k?[...Jp,...Qp].flatMap(y=>k[y]?[{label:zt[y],hex:k[y]}]:[]):[]}function G(k){let y=t.spec().tokens.toggle??{spot:"corner",look:"icon"},_=(L,E=!1)=>t.change(T=>L(T.tokens.toggle??={spot:"corner",look:"icon"}),E);if(V(k,"Toggle sits",le([{value:"corner",label:"Floating in the corner"},{value:"nav",label:"In the navigation"},{value:"header",label:"In the header"},{value:"footer",label:"At the bottom of the page"}],y.spot,L=>_(E=>E.spot=L))).classList.add("tune-sub"),V(k,"Toggle shows",le([{value:"icon",label:"Moon and sun"},{value:"words",label:"Words (Dark, Light)"},{value:"both",label:"Moon and sun with words"},{value:"custom",label:"My own emoji, word or image"}],y.look,L=>_(E=>E.look=L,!0))).classList.add("tune-sub"),y.look==="custom"){let L="An emoji, a word up to 12 letters, or an image address that starts with https://",E=R("p",{class:"tune-note"},L);for(let[T,P]of[["light","Shown in light theme"],["dark","Shown in dark theme"]]){let I=R("input",{type:"text",maxlength:"300",spellcheck:"false",placeholder:T==="light"?"\u{1F319}":"\u2600\uFE0F"});I.value=y.custom?.[T]??"",I.addEventListener("change",()=>{let A=I.value.trim();if(A&&!bd(A)){E.textContent="That won't work. Use an emoji, a short word with no quotes or brackets, or an https:// image address.";return}E.textContent=L,_($=>{$.custom??={},A?$.custom[T]=A:delete $.custom[T]})}),V(k,P,I).classList.add("tune-sub")}k.append(E)}k.append(R("p",{class:"tune-note"},"When the spot you pick isn't on screen (some headers hide on phones), the toggle floats in the corner instead."))}function Ce(k,y){if(c.matches)return;let _=h(k,"Layout","A layout change after purchase carries a small fee. Everything else here is free to change.");for(let L of y)Z(_,L)}function Ae(k,y,_){let L=t.spec().tokens.typography,E=h(k,"Fonts","Give these spots a font of their own. The skin's main fonts are under Whole skin.",_);for(let T of y)V(E,id[T],b(L.spotFonts?.[T],"Keep the skin's font",P=>t.change(I=>{let A=I.tokens.typography,$={...A.spotFonts??{}};P?$[T]=P:delete $[T],Object.keys($).length?A.spotFonts=$:delete A.spotFonts})))}function ce(k,y){let _=t.spec().tokens.shape,L=h(k,"Corners","Each corner starts at the skin's roundness (Whole skin, Shape). A corner shows only where the box has a background or border.");for(let E of y){L.append(R("p",{class:"tune-sub-head"},ad[E]));let T=_.corners?.[E]??{},P=R("button",{type:"button",class:"pv-btn tune-fix"},"Use the skin's corners");for(let I of ai){let A=V(L,ld[I],_e(0,cd,1,T[I]??_.radiusPx,$=>`${$}px`,$=>t.change(z=>{let D=z.tokens.shape.corners??={};(D[E]??={})[I]=$})));A.classList.add("tune-corner"),T[I]===void 0&&A.classList.add("tune-unset"),A.querySelector(".tune-slider").addEventListener("input",()=>{A.classList.remove("tune-unset"),P.disabled=!1})}P.disabled=!_.corners?.[E],P.addEventListener("click",()=>t.change(I=>{let A=I.tokens.shape.corners;A&&(delete A[E],Object.keys(A).length||delete I.tokens.shape.corners)},!0)),L.append(P)}}function de(k,y,_){let L=t.spec(),E=h(k,y==="small"?"Small pictures":dd[y],`Anything left on "The layout's own" keeps the layout's look. Size stays with the layout.`,_),T=L.tokens.avatars?.[y]??{},P=($,z)=>t.change(D=>{let X=D.tokens.avatars??={},N=X[y]??={};z?N[$]=z:delete N[$],Object.keys(N).length||delete X[y],Object.keys(X).length||delete D.tokens.avatars},!0),I=$=>[{value:"",label:"The layout's own"},...Object.entries($).map(([z,D])=>({value:z,label:D}))];V(E,"Shape",le(I(pd),T.shape??"",$=>P("shape",$))),V(E,"Frame",le(I(ud),T.frame??"",$=>P("frame",$))),V(E,"Frame color",le(I(hd),T.frameColor??"",$=>P("frameColor",$))),V(E,"Keep in view",le(I(md),T.focus??"",$=>P("focus",$)));let A=R("button",{type:"button",class:"pv-btn tune-fix"},"Use the layout's own look here");A.disabled=!L.tokens.avatars?.[y],A.addEventListener("click",()=>t.change($=>{$.tokens.avatars&&(delete $.tokens.avatars[y],Object.keys($.tokens.avatars).length||delete $.tokens.avatars)},!0)),E.append(A)}function Te(k,y){let _=t.spec(),L=Ed[y];if(!L.parts.includes(_.parts[L.section].part))return;let E=h(k,Cd[y],y==="header"?"What fills the header's box. A header photo still sits on top.":"The big picture behind the framed portrait. The framed portrait stays as it is."),T=_.tokens.covers?.[y],P=_.tokens.themes[_.tokens.themes.light?"light":"dark"],I=y==="header"?$d:[...Sd],A=($,z=!1)=>t.change(D=>$(D.tokens.covers[y]),z);if(V(E,"Fill",le([{value:"",label:"The layout's own"},...I.map($=>({value:$,label:Ld[$]}))],T?.fill??"",$=>t.change(z=>{let D=z.tokens.covers??={};if(!$)delete D[y];else{let X=D[y]??{fill:$};X.fill=$,$==="color"&&(X.color??=P.accent),$==="gradient"&&(X.gradient??={from:P.accent,to:P.background,angle:180,shape:"linear",stops:[{color:P.accent,at:0},{color:P.background,at:100}]}),D[y]=X}Object.keys(D).length||delete z.tokens.covers},!0))),!!T){if(T.fill==="image"){let $=R("input",{type:"text",inputmode:"url",placeholder:"https://",spellcheck:"false"});$.value=T.image??"";let z="Upload it to your board's File Manager, then paste its address.",D=R("p",{class:"tune-note"},z);$.addEventListener("change",()=>{let X=$.value.trim();if(X&&!/^https:\/\/[^\s"'<>()]+$/.test(X))return void(D.textContent="That address won't work. It must start with https:// and have no spaces, quotes or brackets.");D.textContent=z,A(N=>{X?N.image=X:delete N.image},!0)}),V(E,"Picture address",$),E.append(D)}if(T.fill==="field"&&E.append(R("p",{class:"tune-note"},"Each character pastes a picture address into a profile field. Pick that field under Whole skin, Custom profile fields. A blank field shows the blurred portrait.")),T.fill==="group"&&E.append(R("p",{class:"tune-note"},"Uses the colors under Whole skin, Member group colors. A group with no color there uses the text color.")),T.fill==="color"&&V(E,"Color",Qo({label:"Cover color",value:T.color??P.accent,palette:W,onInput:$=>A(z=>z.color=$)})),T.fill==="gradient"&&T.gradient&&Lr(E,T.gradient,($,z)=>A(D=>$(D.gradient),z),W),T.fill==="blur"||T.fill==="field"||T.fill==="image"){let $=T.blur??(T.fill==="image"?0:24);V(E,"Blur",_e(0,40,1,$,z=>z?`${z}px`:"Sharp",z=>A(D=>D.blur=z)))}}}let ht={header:"Under the header",headings:"Under headings",posts:"Between posts",marks:"Marks before headings"};function we(k,y,_,L="Ornaments"){let E=t.spec().tokens.ornament,T=h(k,L,"");if(E.family==="none"){T.append(R("p",{class:"tune-note"},"Pick an ornament style under Whole skin first."));return}let P=E.places??vr(E),I=$=>t.change(z=>{let D=structuredClone(z.tokens.ornament.places??vr(z.tokens.ornament));$(D),z.tokens.ornament.places=D}),A=($,z,D)=>{let X=R("label",{class:"tune-check"});X.append(Sr(z,D),document.createTextNode($)),T.append(X)};for(let $ of y)A(ht[$],P[$],z=>I(D=>D[$]=z));for(let $ of _)A(`Corners on ${r0[$].toLowerCase()}`,P.corners.includes($),z=>I(D=>{D.corners=z?[...new Set([...D.corners,$])]:D.corners.filter(X=>X!==$)}))}function Ne(k){let y=t.spec(),_=t.theme(),L=h(k,"Board name","Your own words."),E=R("input",{type:"text",maxlength:"80"});E.value=y.board.name,E.addEventListener("input",()=>t.change(g=>g.board.name=E.value.trim()||"Your Board")),V(L,"Name",E);let T=R("input",{type:"text",maxlength:"160"});T.value=y.board.tagline,T.addEventListener("input",()=>t.change(g=>g.board.tagline=T.value.trim())),V(L,"Tagline",T);let P=h(k,"Themes","Both gives visitors a light and dark toggle. A visitor's own pick wins over the first theme."),I=y.tokens.themes,A=I.light&&I.dark?"both":I.light?"light":"dark";V(P,"This skin has",le([{value:"both",label:"Light and dark, with a toggle"},{value:"light",label:"Light only"},{value:"dark",label:"Dark only"}],A,g=>t.change(v=>{let F=v.tokens.themes;for(let q of["light","dark"]){let ee=q==="light"?"dark":"light",se=g==="both"||g===q;se&&!F[q]&&(F[q]=o[q]??Zp(F[ee],q)),!se&&F[q]&&(o[q]=F[q],delete F[q])}F[F.defaultTheme]||(F.defaultTheme=F.light?"light":"dark")},!0))),A==="both"&&(V(P,"First theme",le([{value:"light",label:"Light"},{value:"dark",label:"Dark"}],I.defaultTheme,g=>t.change(v=>v.tokens.themes.defaultTheme=g))),G(P)),P.append(R("p",{class:"tune-note"},"A new theme starts from your other theme's colors, flipped. Tune it under Colors."));let $=h(k,`Colors (${_} theme)`,"Switch the view to Light or Dark to edit that theme."),z=y.tokens.themes[_],D=R("div",{class:"tune-colors"});for(let g of[...Jp,...Qp.filter(v=>z[v])]){let v=o0[g],F=Qo({label:zt[g],value:z[g],onInput:q=>t.change(ee=>ee.tokens.themes[_][g]=q),onOpen:()=>t.showColor?.(t.spec().tokens.themes[_][g],n0[g]??"fill"),palette:W,against:()=>{let q=v&&t.spec().tokens.themes[_]?.[v];return q?{label:zt[v].toLowerCase(),hex:q}:void 0}});V(D,zt[g],F)}$.append(D),d=R("div",{class:"tune-warnings","aria-live":"polite"}),$.append(d);let X={1:"Validating",2:"Guests",3:"Members",4:"Admin",5:"Banned"},N={};try{let g=JSON.parse(localStorage.getItem("musewith-brief")??"{}");for(let v of g.board?.groups??[])Number.isInteger(v.id)&&v.id>0&&v.id<1e3&&(N[String(v.id)]=typeof v.name=="string"?v.name.slice(0,40):"")}catch{}let Y=h(k,`Member group colors (${_} theme)`,"Names of members in a group show in its color. Use the group numbers from your Admin CP.");for(let[g,v]of Object.entries(y.tokens.groupColors).sort((F,q)=>Number(F[0])-Number(q[0]))){let F=Qo({label:`Group ${g}`,value:typeof v=="string"?v:v[_],onInput:me=>t.change(fe=>{let Oe=fe.tokens.groupColors[g],Se=typeof Oe=="string"?{light:Oe,dark:Oe}:{...Oe};Se[_]=me,fe.tokens.groupColors[g]=Se}),onOpen:()=>{let me=t.spec().tokens.groupColors[g];me&&t.showColor?.(typeof me=="string"?me:me[_],"text")},palette:W,against:()=>({label:"panels",hex:t.spec().tokens.themes[_].surface})}),q=N[g]||X[g],ee=V(Y,q?`Group ${g} (${q})`:`Group ${g}`,F),se=R("button",{type:"button",class:"pv-btn tune-small","aria-label":`Remove group ${g}`},"Remove");se.addEventListener("click",()=>t.change(me=>delete me.tokens.groupColors[g],!0)),ee.classList.add("tune-gc"),ee.append(se)}let J=R("div",{class:"tune-row tune-add"}),K=R("input",{type:"number",min:"1",max:"999",step:"1",placeholder:"Group number","aria-label":"Group number"}),ge=R("button",{type:"button",class:"pv-btn"},"Add a group");ge.addEventListener("click",()=>{let g=String(Math.trunc(Number(K.value)));if(!/^[1-9]\d{0,2}$/.test(g)||g in y.tokens.groupColors)return;let v=y.tokens.themes[_].link;t.change(F=>F.tokens.groupColors[g]=v,!0)}),J.append(K,ge),Y.append(J);let He=Object.keys(N).filter(g=>!(g in y.tokens.groupColors));if(He.length){let g=R("div",{class:"tune-row tune-add"});g.append(R("span",{class:"tune-note"},"From your brief:"));for(let v of He){let F=R("button",{type:"button",class:"pv-btn"},N[v]?`Add ${N[v]} (${v})`:`Add group ${v}`);F.addEventListener("click",()=>t.change(q=>q.tokens.groupColors[v]=y.tokens.themes[_].link,!0)),g.append(F)}Y.append(g)}let ve=h(k,"Background and panels",`What sits behind the page. The photo is shared by both themes. Gradients and panels are set for the ${_} theme.`),Dt=wr(y);if(V(ve,"Behind the page",le([{value:"photo",label:"A photo"},{value:"gradient",label:"A gradient"},{value:"plain",label:"Plain color"}],Dt,g=>t.change(v=>{let F=v.tokens.backdrop??={kind:"plain"};if(F.kind=g,g==="gradient"&&!F.gradient){let q=ee=>{let se=v.tokens.themes[ee]??v.tokens.themes[ee==="light"?"dark":"light"];return{from:se.background,to:se.surfaceAlt,angle:180,shape:"linear"}};F.gradient={light:q("light"),dark:q("dark")}}},!0))),Dt==="photo"||Dt==="plain"&&y.tokens.backdrop?.kind!=="plain"){let g=R("input",{type:"text",inputmode:"url",placeholder:"https://",spellcheck:"false"});g.value=y.images.background?.startsWith("blob:")?"":y.images.background??"";let v="Upload it to your board's File Manager, then paste its address.",F=R("p",{class:"tune-note"},v);g.addEventListener("change",()=>{let me=g.value.trim();if(me&&!/^https:\/\/[^\s"'<>()]+$/.test(me)){F.textContent="That address won't work. It must start with https:// and have no spaces, quotes or brackets.";return}F.textContent=v,t.change(fe=>{me?fe.images.background=me:delete fe.images.background,fe.tokens.backdrop&&(fe.tokens.backdrop.kind="photo")},!0)}),V(ve,"Background photo",g),ve.append(F);let q=R("input",{type:"file",accept:"image/png, image/jpeg, image/webp, image/gif",class:"tune-file"});q.addEventListener("change",()=>{let me=q.files?.[0];me&&t.change(fe=>{fe.images.background?.startsWith("blob:")&&URL.revokeObjectURL(fe.images.background),fe.images.background=URL.createObjectURL(me),fe.tokens.backdrop&&(fe.tokens.backdrop.kind="photo")},!0)});let ee=R("label",{class:"pv-btn tune-file-btn"},"Try a picture from this device");ee.append(q);let se=R("div",{class:"tune-row"});if(se.append(ee),ve.append(se),y.images.background?.startsWith("blob:")&&ve.append(R("p",{class:"tune-note"},"Showing a picture from this device, in this preview only. For your skin, upload it to your board's File Manager and paste its address above.")),y.images.background){let me=y.tokens.backgroundDim[_];V(ve,"Photo brightness",_e(.1,1.5,.05,me.brightness,Se=>`${Math.round(Se*100)}%`,Se=>t.change(Be=>Be.tokens.backgroundDim[_].brightness=Se))),V(ve,"Photo color",_e(0,2,.05,me.saturation,Se=>Se===0?"Gray":`${Math.round(Se*100)}%`,Se=>t.change(Be=>Be.tokens.backgroundDim[_].saturation=Se)));let fe=y.tokens.backdrop?.overlay?.[_],Oe=y.tokens.themes[_];if(V(ve,`Over the photo (${_} theme)`,le([{value:"none",label:"Nothing"},{value:"color",label:"A color"},{value:"gradient",label:"A gradient"}],fe?fe.gradient?"gradient":"color":"none",Se=>t.change(Be=>{let vt=Be.tokens.backdrop??={kind:"photo"},$t=vt.overlay??={};if(Se==="none")delete $t[_];else{let Ze=$t[_]??{color:Oe.background,strength:.4};Se==="gradient"?Ze.gradient??={from:Oe.background,to:Oe.text,angle:180,shape:"linear",stops:[{color:Oe.background,at:0},{color:Oe.text,at:100}]}:delete Ze.gradient,$t[_]=Ze}Object.keys($t).length||delete vt.overlay},!0))),fe){let Se=(Be,vt=!1)=>t.change($t=>Be($t.tokens.backdrop.overlay[_]),vt);fe.gradient?Lr(ve,fe.gradient,(Be,vt)=>Se($t=>Be($t.gradient),vt),W):V(ve,"Overlay color",Qo({label:"Overlay color",value:fe.color,palette:W,onInput:Be=>Se(vt=>vt.color=Be)})),V(ve,"How strongly it covers the photo",_e(0,1,.05,fe.strength,Be=>`${Math.round(Be*100)}%`,Be=>Se(vt=>vt.strength=Be)))}}}Dt==="gradient"&&Lr(ve,y.tokens.backdrop.gradient[_],(g,v)=>t.change(F=>g(F.tokens.backdrop.gradient[_]),v),W);let Hn=y.tokens.panelOpacity[_];V(ve,"Cards",_e(0,1,.05,Hn.card,g=>`${Math.round(g*100)}% solid`,g=>t.change(v=>v.tokens.panelOpacity[_].card=g))),V(ve,"Large panels",_e(0,1,.05,Hn.panel,g=>`${Math.round(g*100)}% solid`,g=>t.change(v=>v.tokens.panelOpacity[_].panel=g))),ve.append(R("p",{class:"tune-note"},"Below 100% the background shows through. Readability tips under Colors update as you go."));let fo=y.tokens.typography,eo=h(k,"Fonts and sizes","Each area can also give single spots a font of their own.");V(eo,"Headings",b(fo.headingFont,!1,g=>t.change(v=>v.tokens.typography.headingFont=g))),V(eo,"Body text",b(fo.bodyFont,!1,g=>t.change(v=>v.tokens.typography.bodyFont=g))),V(eo,"Labels and buttons",b(fo.labelFont,!0,g=>t.change(v=>{g?v.tokens.typography.labelFont=g:delete v.tokens.typography.labelFont}))),V(eo,"Text size",_e(13,20,.5,fo.baseSizePx,g=>`${g}px`,g=>t.change(v=>v.tokens.typography.baseSizePx=g))),V(eo,"Step between sizes",_e(1.1,1.4,.01,fo.scaleRatio,g=>g.toFixed(2),g=>t.change(v=>v.tokens.typography.scaleRatio=g))),u=R("p",{class:"tune-warn-head",role:"status"}),eo.append(u);let Ao=y.tokens.shape,mt=h(k,"Shape and spacing","Each area can also shape the corners of its own boxes.");V(mt,"Corner roundness",_e(0,32,1,Ao.radiusPx,g=>`${g}px`,g=>t.change(v=>v.tokens.shape.radiusPx=g))),V(mt,"Border width",_e(0,4,.5,Ao.borderWidthPx,g=>`${g}px`,g=>t.change(v=>v.tokens.shape.borderWidthPx=g))),V(mt,"Shadows",le(["none","soft","strong"].map(g=>({value:g,label:zi(g)})),Ao.shadow,g=>t.change(v=>v.tokens.shape.shadow=g))),V(mt,"Spacing",le([{value:"compact",label:"Compact"},{value:"cozy",label:"Cozy"},{value:"spacious",label:"Spacious"}],Ao.density,g=>t.change(v=>v.tokens.shape.density=g)));let ln=y.tokens.ornament,Mo=h(k,"Ornaments","Each design is drawn from our own shape rules, never by AI. Each area picks where its ornaments show.");if(V(Mo,"Style",le(Js.map(g=>({value:g,label:g==="deco"?"Art Deco":zi(g)})),ln.family,g=>t.change(v=>{v.tokens.ornament.family=g,g!=="none"&&v.tokens.ornament.amount<=0&&!v.tokens.ornament.places&&(v.tokens.ornament.amount=.3)},!0))),ln.family!=="none"){V(Mo,"Detail",_e(0,1,.05,ln.ornate??.5,F=>F<.34?"Plain":F<.67?"Medium":"Ornate",F=>t.change(q=>q.tokens.ornament.ornate=F)));let g=R("button",{type:"button",class:"pv-btn"},"Try another design");g.addEventListener("click",()=>t.change(F=>F.tokens.ornament.seed=(F.tokens.ornament.seed+1+Math.floor(Math.random()*997))%1e5));let v=R("div",{class:"tune-row"});v.append(g),Mo.append(v)}we(k,["headings","marks"],[],"Ornaments on every heading"),Je(k),sn(k)}function Je(k){let y=Object.entries(t.fieldRoles?.()??{}).filter(([A])=>!A.startsWith("field_"));if(!y.length)return;let _=t.spec(),L=Vp(),E=h(k,"Custom profile fields","Pick the field from your board that fills each spot. A spot set to Not on my board stays out of the skin. The preview shows sample answers, so it looks the same whatever number you pick."),T=(A,$)=>t.change(z=>{$?z.fields[A]=$:delete z.fields[A]},!0);if(L.length){let A=R("button",{type:"button",class:"pv-btn"},"Match my fields by name"),$=R("p",{class:"tune-note",role:"status"});A.addEventListener("click",()=>{let D=Hp(Object.fromEntries(y),L);t.change(X=>{for(let[N]of y)delete X.fields[N];Object.assign(X.fields,D)},!0),$.textContent=`Matched ${Object.keys(D).length} of ${y.length} spots. Check each one below.`});let z=R("div",{class:"tune-row"});z.append(A),E.append(z,$)}else{let A=R("p",{class:"tune-note"}),$=R("a",{href:"/skin-builder/brief/"},"your brief");A.append("List your board's fields in ",$," to pick them by name. Or type each field's number from your Admin CP."),E.append(A)}for(let[A,$]of y){let z=_.fields[A],D;if(L.length){let N=[{value:"",label:"Not on my board"},...L.map(Y=>({value:String(Y.id),label:Y.name?`Field ${Y.id}: ${Y.name}`:`Field ${Y.id}`}))];z&&!L.some(Y=>Y.id===z)&&N.push({value:String(z),label:`Field ${z}`}),D=le(N,z?String(z):"",Y=>T(A,Y?Number(Y):null))}else{let N=R("input",{type:"number",min:"1",max:"999",step:"1",inputmode:"numeric",placeholder:"Not on my board"});N.value=z?String(z):"",N.addEventListener("change",()=>{let Y=Math.trunc(Number(N.value));T(A,N.value.trim()&&Y>=1&&Y<=999?Y:null)}),D=N}let X=V(E,Ri($.label),D);$.label!==Ri($.label)&&(X.title=$.label)}let P=R("button",{type:"button",class:"pv-btn"},"Download field sheet");P.addEventListener("click",()=>{let A=t.spec(),$=Up(A.skinName,jp(t.fieldRoles?.()??{},A.fields)),z=R("a",{href:URL.createObjectURL(new Blob([$],{type:"text/html"})),download:`${A.skinName.replace(/[^\w -]+/g,"").trim()||"skin"} field sheet.html`});document.body.append(z),z.click(),z.remove(),setTimeout(()=>URL.revokeObjectURL(z.href),1e3)});let I=R("div",{class:"tune-row"});I.append(P),E.append(I)}function sn(k){let y=t.spec().tokens.buttons??{},_=h(k,"Buttons","Each button can show its words, an emoji, or both. Paste or type any emoji. Emoji-only buttons keep their words for screen readers."),L=(E,T,P=!1)=>t.change(I=>{let A=I.tokens.buttons??={},$=A[E]??{show:"words"};T($),$.show==="words"&&!$.words&&!$.emoji?delete A[E]:A[E]=$,Object.keys(A).length||delete I.tokens.buttons},P);for(let[E,T]of[["large","Topic and forum buttons"],["small","Post buttons"]]){_.append(R("p",{class:"tune-subhead"},T));for(let P of li.filter(I=>qo[I].size===E)){let I=y[P],A=qo[P].label;V(_,A,le(Object.keys(zs).map(z=>({value:z,label:zs[z]})),I?.show??"words",z=>L(P,D=>D.show=z,!0)));let $=I?.show??"words";if($!=="emoji"){let z=R("input",{type:"text",maxlength:String(wd),placeholder:A});z.value=I?.words??"",z.addEventListener("change",()=>{let D=z.value.trim().replace(/[<>]/g,"");z.value=D,L(P,X=>{D&&D!==A?X.words=D:delete X.words})}),V(_,"Words",z).classList.add("tune-sub")}if($!=="words"){let z=R("p",{class:"tune-note"}),D=R("input",{type:"text",maxlength:"12",spellcheck:"false"});D.value=I?.emoji??"",D.addEventListener("change",()=>{let N=D.value.trim();if(N&&!ci(N)){z.textContent="That won't work. Use one emoji or a few characters, with no spaces, quotes or brackets.";return}z.textContent=N?"":"Add an emoji. Until then the button shows its words.",L(P,Y=>{N?Y.emoji=N:delete Y.emoji})}),I?.emoji||(z.textContent="Add an emoji. Until then the button shows its words.");let X=V(_,"Emoji",D);X.classList.add("tune-sub"),z.id=`${D.id}-note`,D.setAttribute("aria-describedby",z.id),X.after(z)}}}}function Du(k){let y=t.spec().tokens.menuIcons,_=h(k,"Menu icons","Icons for every menu and header link. Icons only keeps the words for screen readers, and the new messages count sits on the envelope.");if(V(_,"Menu links show",le([{value:"",label:"Words only (the layout's own)"},...Object.entries(fd).map(([E,T])=>({value:E,label:T}))],y?.show??"",E=>t.change(T=>{E?T.tokens.menuIcons={...T.tokens.menuIcons??{tile:"none"},show:E}:delete T.tokens.menuIcons},!0))),!y)return;V(_,"Tile",le(Object.entries(gd).map(([E,T])=>({value:E,label:T})),y.tile,E=>t.change(T=>T.tokens.menuIcons.tile=E)));let L=y.size??(y.show==="icons"?20:16);V(_,"Icon size",_e(Ps[0],Ps[1],1,L,E=>`${E} px`,E=>t.change(T=>T.tokens.menuIcons.size=E)))}function Nu(k){Ce(k,["header","navigation"]),Ae(k,["board","nav"]),Du(k),ce(k,["header","navigation"]),Te(k,"header"),we(k,["header"],[])}function Hu(k){let y=t.spec().tokens.forumImages;Ce(k,["index","boardStats"]),Ae(k,["category","forum"],"forum titles on the Topic list too");let _=h(k,"Forum images","Admins paste an image into each forum's description.");V(_,"Style",le([{value:"auto",label:"The layout's own style"},{value:"none",label:"None"},{value:"thumbnail",label:"Thumbnail"},{value:"banner",label:"Banner"},{value:"tile",label:"Tile"}],y.style,E=>t.change(T=>T.tokens.forumImages.style=E))),V(_,"Shape",le([{value:"auto",label:"Fit the style"},{value:"wide",label:"Wide"},{value:"landscape",label:"Landscape"},{value:"square",label:"Square"}],y.shape,E=>t.change(T=>T.tokens.forumImages.shape=E))),!!t.parts.find(E=>E.id===t.spec().parts.index.part)?.slots?.row?.grid?_.append(R("p",{class:"tune-note"},"This forum layout places its image as a piece: drag the Forum image piece in the preview, or set its cells under Index.")):V(_,"Where it sits",le([{value:"auto",label:"The layout's own spot"},{value:"top",label:"Top"},{value:"left",label:"Left"},{value:"right",label:"Right"},{value:"alternate",label:"Left and right, taking turns"},{value:"center",label:"Center, under the description"},{value:"bottom",label:"Bottom"},{value:"behind",label:"Behind the words"}],y.place??"auto",E=>t.change(T=>T.tokens.forumImages.place=E))),V(_,"Keep in view",le(["top","center","bottom"].map(E=>({value:E,label:zi(E)})),y.focus,E=>t.change(T=>T.tokens.forumImages.focus=E))),ce(k,["category","forum","stats"]),de(k,"small","Header and menu, Topic list, Posts"),we(k,[],["forums","stats"])}function Vu(k){Ce(k,["topicList"]),Ae(k,["topic"]),ce(k,["topic"]),we(k,[],["topics"])}function ju(k){Ce(k,["postRow"]),Ae(k,["postname","posttext"]),ce(k,["post","miniprofile"]),de(k,"post"),Te(k,"post"),we(k,["posts"],["posts"])}function Uu(k){Ce(k,["profile"]),Ae(k,["profilename"]),ce(k,["profile"]),de(k,"profile"),Te(k,"profile"),we(k,[],["profile"])}function Wu(k){Ce(k,["memberList"]),Ae(k,["membername"]),ce(k,["member"]),de(k,"member"),we(k,[],["members"])}let Gi={skin:Ne,header:Nu,index:Hu,topics:Vu,posts:ju,profile:Uu,members:Wu};function an(){let k=e.scrollTop,y=window.scrollY;e.style.minHeight=`${e.offsetHeight}px`;let _=()=>{e.scrollTop=k,Math.abs(window.scrollY-y)>1&&window.scrollTo(window.scrollX,y)};requestAnimationFrame(()=>{_(),requestAnimationFrame(()=>{_(),e.style.minHeight=""})}),e.textContent="",d=null,u=null,p=null;let L=R("div",{class:"tune-head"});L.append(R("h2",{},"Fine-tune")),e.append(L),e.append(Gu());let E=t.picked?.();if(E&&E.address!==i){i=E.address;let T=(E.piece??E.address).split(/[.@/]/)[0],P=Yp[T];P&&P!==r&&(r=P,s.add(P))}if(E||(i=""),E&&C(e,E),c.matches&&e.append(R("p",{class:"tune-note tune-phone"},"On a phone you can change colors, fonts, sizes, pictures, words and other looks. Layouts, pieces and moving things need a tablet or computer. Your layout stays as it is.")),l.matches){let T=Me("wa-tab-group",{class:"tune-tabs",active:r,"aria-label":"Areas of the skin"}),P=R("div");for(let[I,A]of Object.entries(on)){T.append(Me("wa-tab",{slot:"nav",panel:I},A));let $=Me("wa-tab-panel",{name:I});I===r&&(P=R("div",{class:"tune-area",id:"tune-area","data-area":I}),$.append(P)),T.append($)}T.addEventListener("wa-tab-show",I=>{let A=I.detail?.name;!A||A===r||!(A in on)||(r=A,Ki(A),setTimeout(()=>{an(),e.querySelector(`wa-tab[panel="${A}"]`)?.focus()}))}),e.append(T),Gi[r](P),a.add(r)}else for(let[T,P]of Object.entries(on)){let I=Cr("tune-area-fold",P,s.has(T),z=>{z?(s.add(T),Ki(T)):s.delete(T)});I.setAttribute("appearance","outlined");let A=R("div",{class:"tune-area","data-area":T});I.append(A),e.append(I);let $=r;r=T,Gi[T](A),a.add(T),r=$}H()}let Nn=[],mo="",qu={colour:"color",radius:"corner",rounded:"corner",round:"corner",typeface:"font",bold:"weight",padding:"room",margin:"room",avatar:"picture",portrait:"picture",photo:"picture",nav:"menu",navigation:"menu",divider:"ornament",toggle:"switch"};function Sa(k){for(let y=k.previousElementSibling;y;y=y.previousElementSibling)if(y.classList.contains("tune-sub-head"))return`${y.textContent}: ${k.dataset.find}`.trim();return(k.dataset.find??"").trim()}function Ca(){let k={open:new Set(n),area:r,warnBox:d,floorBox:u},y=[];for(let _ of Object.keys(on)){let L=R("div");r=_;try{Gi[_](L)}catch{continue}for(let E of L.querySelectorAll("wa-details.tune-group")){let T=E.getAttribute("summary")??"";y.push({area:_,group:T,label:""});for(let P of E.querySelectorAll(".tune-row[data-find]")){let I=Sa(P);I&&!y.some(A=>A.area===_&&A.group===T&&A.label===I)&&y.push({area:_,group:T,label:I})}}}n.clear();for(let _ of k.open)n.add(_);r=k.area,d=k.warnBox,u=k.floorBox,Nn=y}function La(k){let y=k.toLowerCase().split(/\s+/).filter(Boolean).map(L=>qu[L]??L);if(!y.length)return[];let _=Nn.map(L=>{let E=`${L.label} ${L.group} ${on[L.area]}`.toLowerCase();if(!y.every(P=>E.includes(P)))return null;let T=(L.label||L.group).toLowerCase();return{f:L,score:y.every(P=>T.includes(P))?L.label?1:0:2}}).filter(L=>!!L);return _.sort((L,E)=>L.score-E.score),_.slice(0,12).map(L=>L.f)}function Ea(k){r=k.area,s.add(k.area),n.add(`${k.area}:${k.group}`),mo="",Ki(k.area),an(),setTimeout(()=>{let y=[...e.querySelectorAll(`.tune-area[data-area="${k.area}"] wa-details.tune-group`)].find(L=>L.getAttribute("summary")===k.group);if(!y)return;y.open=!0;let _=k.label&&[...y.querySelectorAll(".tune-row[data-find]")].find(L=>Sa(L)===k.label)||y;_.scrollIntoView({block:"center",behavior:document.body.classList.contains("pv-calm")?"auto":"smooth"}),_.classList.add("tune-found"),setTimeout(()=>_.classList.remove("tune-found"),2400),_.querySelector("input, select, wa-select, wa-slider, wa-switch, button")?.focus({preventScroll:!0})},80)}function Gu(){let k=R("div",{class:"tune-search",role:"search"}),y=R("input",{type:"search",placeholder:"Find a setting: font, corners, buttons\u2026","aria-label":"Find a setting",autocomplete:"off","aria-controls":"tune-search-results"});y.value=mo;let _=R("div",{class:"tune-search-results",id:"tune-search-results",role:"group","aria-label":"Settings found"}),L=()=>{if(_.textContent="",!mo.trim())return;let E=La(mo);if(!E.length){_.append(R("p",{class:"tune-note"},"No setting by that name. Try another word, like color, font or corners."));return}for(let T of E){let P=R("button",{type:"button",class:"tune-search-hit"});P.append(R("span",{class:"tune-search-name"},T.label||T.group),R("span",{class:"tune-search-where"},T.label?`${on[T.area]} \u203A ${T.group}`:on[T.area])),P.addEventListener("click",()=>Ea(T)),P.addEventListener("keydown",I=>{let A=[..._.querySelectorAll(".tune-search-hit")],$=A.indexOf(P);if(I.key==="ArrowDown")(A[$+1]??A[0])?.focus();else if(I.key==="ArrowUp")($===0?y:A[$-1])?.focus();else if(I.key==="Escape")y.focus();else return;I.preventDefault()}),_.append(P)}};return y.addEventListener("focus",()=>{Nn=[],setTimeout(()=>{Nn.length||Ca(),L()})}),y.addEventListener("input",()=>{mo=y.value,Nn.length||Ca(),L()}),y.addEventListener("keydown",E=>{if(E.key==="Enter"){let T=La(mo)[0];T&&Ea(T),E.preventDefault()}else E.key==="ArrowDown"?(_.querySelector(".tune-search-hit")?.focus(),E.preventDefault()):E.key==="Escape"&&mo&&(mo="",y.value="",L(),E.preventDefault())}),k.append(y,_),k}function Ki(k){let y=t0[k];y&&t.showPage?.(y)}return{refresh:H,redraw:an}}var a0="<svg xmlns='http://www.w3.org/2000/svg' width='260' height='160'><text x='10' y='90' transform='rotate(-24 130 80)' font-family='sans-serif' font-size='18' fill='rgba(128,128,128,0.16)'>MuseWith preview</text></svg>",l0=`<style>
html::after{content:"";position:fixed;inset:0;z-index:2147483647;pointer-events:none;background-image:url("data:image/svg+xml,${encodeURIComponent(a0)}");}
body{-webkit-user-select:none;user-select:none;}
html[data-mw-dragging],html[data-mw-dragging] *{cursor:grabbing!important;}
</style>`,c0=e=>e.replace(/<\/(script)/gi,"<\\/$1").replace(/<!--/g,"<\\!--");function ou(e,t,o){let n=`<script>window.__MW=${JSON.stringify(t).replace(/</g,"\\u003c")}<\/script><script>${c0(o)}<\/script>`;return e.replace("</head>",()=>`${l0}</head>`).replace(/<\/body>(?![\s\S]*<\/body>)/,()=>`${n}</body>`)}var Er=2,lu=3,wt={nudges:"Small nudges on pieces were removed. Pieces now line up on a grid instead.",order:"Element order inside pieces was reset. Move whole pieces instead.",elementNudges:"Small nudges on elements were removed.",positions:"Moved boxes went back to their layout's own place.",dropped:"Some pieces no longer fit their spot and were taken out.",retired:"A retired option was turned into its piece."},nn=class extends Error{},Fe=e=>!!e&&typeof e=="object"&&!Array.isArray(e),d0=(e,t)=>JSON.stringify(e)===JSON.stringify(t),nu=e=>lo.includes(e),cu=e=>_t.includes(e)?e:void 0;function du(e,t){if(!Fe(e))throw new nn("This is not a saved skin.");let o=e.specVersion??1;if(o!==1&&o!==2&&o!==3)throw typeof o=="number"&&o>lu?new nn(`This skin was saved by a newer MuseWith (version ${o}). Reload the page and try again.`):new nn(`Unknown skin version: ${String(o)}`);let n=structuredClone(e),r=new Set;if(o===3)return u0(n,t)&&(p0(n),au(n,t,r),aa(n)),bi(n),{spec:n,notes:[...r]};if(o===2)return au(n,t,r),aa(n),{spec:iu(n),notes:[...r]};let i=Fe(n.parts)?n.parts:{},s={},a=t.migrations.filter(d=>d.version<=Er);for(let d of Ie){let p=i[d];if(!Fe(p))continue;let u=t.parts[p.part];for(let f of a)h0(p,f.slotRenames[p.part]??{},f.oldDefaults[p.part]??{},u,r);s[d]=m0(p,u,r)}for(let d of ru(s,t).values()){let p=0;for(let u of d){let f=s[u.section]?.slots?.[u.slot];if(f)for(let h of[...f.pieces,...f.held??[]])Re(h.entry)||(h.id=`c${++p}`)}}for(let d of a){for(let p of Ie){let u=s[p];if(u){for(let[f,h]of Object.entries(d.retired[u.part]??{}))if(f in u.modifiers){if(u.modifiers[f]===!1){let b=t.parts[u.part];for(let[M,S]of Object.entries(b?.slots??{})){let O=u.slots?.[M]??Jt(S);if(!O.pieces.some(w=>w.id===h)&&!O.held?.some(w=>w.id===h))continue;let C={...O,pieces:O.pieces.filter(w=>w.id!==h)};O.held&&(C.held=O.held.filter(w=>w.id!==h)),la(u,M,S,C)}r.add(wt.retired)}delete u.modifiers[f]}}}pu(n,d.addressRenames)}for(let d of ru(s,t).values()){let p=new Map;for(let f of d)for(let h of f.def.default)p.set(h,(p.get(h)??0)+1);let u=new Map;for(let f of d){let h=s[f.section],b=C=>{if(!Re(C.entry))return!0;let w=(u.get(C.id)??0)+1;return u.set(C.id,w),w<=Math.max(1,p.get(C.id)??0)?!0:(r.add(wt.dropped),!1)},M=f.arrangement,S=M.pieces.filter(b),O=M.held?.filter(b);(S.length!==M.pieces.length||O?.length!==M.held?.length)&&la(h,f.slot,f.def,{...M,pieces:S,...O?{held:O}:{}})}}for(let d of Ie)s[d]&&(i[d]=s[d]);let l=n.moves;if(Fe(l))for(let d of Object.values(l))Fe(d)&&Array.isArray(d.order)&&r.add(wt.order),Fe(d)&&Array.isArray(d.nudge)&&(d.nudge[0]||d.nudge[1])&&r.add(wt.elementNudges);delete n.moves;let c=n.tokens;if(Fe(c)&&"positions"in c){let d=c.positions;Fe(d)&&Object.keys(d).length&&r.add(wt.positions),delete c.positions}return n.specVersion=Er,n.libraryVersion=t.version,aa(n),{spec:iu(n),notes:[...r]}}function ru(e,t){let o=new Map;for(let n of Ie){let r=e[n],i=r&&t.parts[r.part];if(!(!r||!i))for(let[s,a]of Object.entries(i.slots)){let l=a.template==="wrapper"&&(n==="header"||n==="navigation")?"wrapper":`${n}:${a.template}`,c=o.get(l)??[];c.push({section:n,slot:s,def:a,arrangement:r.slots?.[s]??Jt(a)}),o.set(l,c)}}return o}function aa(e){let t=Fe(e.parts)?e.parts:{},o=Fe(e.layout)&&Fe(e.layout.boxes)?e.layout.boxes:{};for(let n of Object.values(t))if(Fe(n)){for(let[r,i]of Object.entries(n.slots??{})){let s=i.held??[],a=i.grid?i.pieces.reduce((p,u)=>Math.max(p,u.cell?u.cell.r+u.cell.h-1:0),0):0,l=s.map(({cell:p,...u})=>{let f={...u,hidden:!0};return i.grid&&a<De&&(f.cell={c:1,w:i.grid.cols,r:++a,h:1}),f}),{held:c,...d}=i;o[Yt(n.part,r)]={...d,pieces:[...i.pieces,...l]}}delete n.slots}Object.keys(o).length?e.layout={boxes:o}:delete e.layout,e.specVersion=lu}function p0(e){let t=Fe(e.parts)?e.parts:{},o=Fe(e.layout)&&Fe(e.layout.boxes)?e.layout.boxes:{};for(let n of Object.values(t)){if(!Fe(n))continue;let r=`slot:${n.part}/`;for(let[i,s]of Object.entries(o)){if(!i.startsWith(r))continue;let a=s.pieces.filter(l=>l.hidden).map(({cell:l,hidden:c,...d})=>d);(n.slots??={})[i.slice(r.length)]={...s,pieces:s.pieces.filter(l=>!l.hidden),...a.length?{held:a}:{}}}}delete e.layout,e.specVersion=Er}function u0(e,t){let o=typeof e.libraryVersion=="number"?e.libraryVersion:Er;return t.migrations.some(n=>n.version>o)}function iu(e){let{specVersion:t,libraryVersion:o,...n}=e;return{specVersion:t,libraryVersion:o,...n}}function h0(e,t,o,n,r){let i=new Map;for(let[s,a]of Object.entries(t))i.set(a,[...i.get(a)??[],s]);for(let[s,a]of i)if(a.filter(c=>e.slots?.[c]||e.layout?.[c]||e.grid?.[c]||e.pieces?.[c]).length){if(a.some(c=>e.slots?.[c])){let c=[...e.slots?.[s]??[]],d=p=>{if(Re(p)&&c.includes(p))return r.add(wt.dropped);c.push(p)};for(let p of a)for(let u of e.slots?.[p]??o[p]??[])d(u);if(!e.slots?.[s]){let p=new Set(a.flatMap(u=>o[u]??[]));(n?.slots[s]?.default??[]).forEach((u,f)=>{!p.has(u)&&!c.includes(u)&&c.splice(Math.min(f,c.length),0,u)})}(e.slots??={})[s]=c.slice(0,pt)}for(let c of a)e.pieces?.[c]&&(e.pieces[s]={...e.pieces[c],...e.pieces[s]??{}}),e.layout?.[c]?.nudge&&Object.keys(e.layout[c].nudge).length&&r.add(wt.nudges),delete e.slots?.[c],delete e.layout?.[c],delete e.grid?.[c],delete e.pieces?.[c]}}function m0(e,t,o){let n={part:e.part,modifiers:{...Fe(e.modifiers)?e.modifiers:{}}},r=new Set([...Object.keys(e.slots??{}),...Object.keys(e.layout??{}),...Object.keys(e.grid??{}),...Object.keys(e.pieces??{})]);for(let i of r){let s=t?.slots[i];if(!s){(e.slots?.[i]?.length||e.grid?.[i]?.held?.length)&&o.add(wt.dropped);continue}la(n,i,s,f0(s,e.slots?.[i],e.layout?.[i],e.grid?.[i],e.pieces?.[i],o))}return n}function la(e,t,o,n){if(d0(n,Jt(o))){delete e.slots?.[t],e.slots&&!Object.keys(e.slots).length&&delete e.slots;return}(e.slots??={})[t]=n}function f0(e,t,o,n,r,i){let s=[],a=new Set;(t??e.default).forEach((b,M)=>{let S=We(b);if(!(e.kinds.includes(S)&&(Re(b)?!nu(S)&&!a.has(S):nu(S))))return i.add(wt.dropped);Re(b)&&a.add(S),s.push({piece:su({id:Re(b)?S:"c0",entry:structuredClone(b)},r),index:M})}),o?.nudge&&Object.values(o.nudge).some(b=>Array.isArray(b)&&(b[0]||b[1]))&&i.add(wt.nudges);let c=s.slice(0,pt),d=(n?.held??[]).map(b=>b.entry).filter(b=>{let M=b!==void 0&&e.kinds.includes(We(b))&&(!Re(b)||!a.has(b));return M?Re(b)&&a.add(b):i.add(wt.dropped),M}).map(b=>su({id:Re(b)?b:"c0",entry:structuredClone(b)},r)).slice(0,Math.max(0,pt-c.length)),p=e.grid??(n?Go:void 0);if(p){let b={...An(p)};return n&&(n.cols&&(b.cols=n.cols),n.rows&&(b.rows=n.rows),n.gapX!==void 0&&(b.gapX=n.gapX),n.gapY!==void 0&&(b.gapY=n.gapY),n.rowMin!==void 0&&(b.rowMin=n.rowMin)),{pieces:gi(c.map(S=>S.piece),b.cols,p.place,(S,O)=>n?.cells?.[c[O].index]),grid:b,...d.length?{held:d}:{}}}d.length&&i.add(wt.dropped);let u=g0(c,o);if(u.every(b=>b.items.length===1&&!b.align))return{pieces:c.map(b=>b.piece)};let f=[],h=0;for(let b of u)for(let M=0;M<b.items.length;M+=12){let S=b.items.slice(M,M+12);h+=1;let O=S.length,C=Math.floor(12/O),w=1;S.forEach((H,U)=>{let Z=U===O-1?13-w:C,B={c:w,w:Z,r:h,h:1},W=b.align==="between"?U===0?"start":U===O-1?"end":"center":cu(b.align);W&&(B.x=W),f.push({...H,cell:B}),w+=Z})}return{pieces:f,grid:An(Go)}}function su(e,t){let o=Re(e.entry)?t?.[e.entry]:void 0;return o&&(o.hide?.length||o.labels&&Object.keys(o.labels).length)&&(e.settings=structuredClone(o)),e}function g0(e,t){let o=[],n=0;return e.forEach(({piece:r,index:i},s)=>{let a=t?.row?.[i];for(s>0&&(a===void 0||a>n)&&(n+=1);o.length<=n;)o.push({items:[]});o[n].items.push(r)}),o.forEach((r,i)=>{let s=t?.align?.[String(i)];(s==="between"||cu(s))&&(r.align=s)}),o.filter(r=>r.items.length)}function pu(e,t){let o=e.tokens;if(!Fe(o)||!Fe(o.elements)||!Object.keys(t).length)return;let n=o.elements;o.elements=Object.fromEntries(Object.entries(n).map(([r,i])=>[t[r]??r,i]))}function au(e,t,o){let n=typeof e.libraryVersion=="number"?e.libraryVersion:Er,r=t.migrations.filter(s=>s.version>n);if(!r.length)return;let i=Fe(e.parts)?e.parts:{};for(let s of r){for(let a of Object.values(i))if(Fe(a)){for(let[l,c]of Object.entries(s.slotRenames[a.part]??{})){let d=a.slots?.[l];if(d)if(delete a.slots[l],a.slots[c]){let p=a.slots[c],u=new Set([...p.pieces,...p.held??[]].map(h=>h.id)),f=[...d.pieces,...d.held??[]].filter(h=>!u.has(h.id)).map(({cell:h,...b})=>b);f.length<d.pieces.length+(d.held?.length??0)&&o.add(wt.dropped),p.grid?p.held=[...p.held??[],...f].slice(0,pt):p.pieces=[...p.pieces,...f].slice(0,pt)}else a.slots[c]=d}for(let[l,c]of Object.entries(s.retired[a.part]??{}))if(!(!Fe(a.modifiers)||!(l in a.modifiers))){if(a.modifiers[l]===!1)for(let d of Object.values(a.slots??{}))d.pieces=d.pieces.filter(p=>p.id!==c),d.held&&(d.held=d.held.filter(p=>p.id!==c));delete a.modifiers[l]}}pu(e,s.addressRenames)}e.libraryVersion=t.version}var Ii=class{past=[];future=[];lastKey=null;lastAt=0;record(t,o,n=Date.now()){o!==void 0&&o===this.lastKey&&n-this.lastAt<700&&this.past.length>0||(this.past.push(JSON.stringify(t)),this.past.length>60&&this.past.shift()),this.future=[],this.lastKey=o??null,this.lastAt=n}undo(t){let o=this.past.pop();return o===void 0?null:(this.future.push(JSON.stringify(t)),this.lastKey=null,JSON.parse(o))}redo(t){let o=this.future.pop();return o===void 0?null:(this.past.push(JSON.stringify(t)),this.lastKey=null,JSON.parse(o))}canUndo(){return this.past.length>0}canRedo(){return this.future.length>0}clear(){this.past=[],this.future=[],this.lastKey=null}};var Fi=class{constructor(t,o,n=()=>{}){this.lib=t;this.onChange=n;this.current=structuredClone(o)}lib;onChange;current;history=new Ii;spec(){return this.current}dispatch(t){let o=zp(this.current,t,this.lib);return o.ok&&(this.history.record(this.current),this.current=o.spec,this.onChange(this.current,"edit")),o}look(t,o){let n=JSON.stringify(this.current);o(this.current),JSON.stringify(this.current)!==n&&(this.history.record(JSON.parse(n),t),this.onChange(this.current,"look"))}load(t,o=!1){o?this.history.clear():this.history.record(this.current),this.current=structuredClone(t),this.onChange(this.current,"load")}undo(){let t=this.history.undo(this.current);t&&(this.current=t,this.onChange(this.current,"undo"))}redo(){let t=this.history.redo(this.current);t&&(this.current=t,this.onChange(this.current,"redo"))}canUndo(){return this.history.canUndo()}canRedo(){return this.history.canRedo()}};var b0=["index","forum","topic","profile","members"],Bi=class extends Error{},Ft=()=>{throw new Bi},co=e=>e&&typeof e=="object"&&!Array.isArray(e)?e:Ft(),It=(e,t,o)=>typeof e=="number"&&Number.isInteger(e)&&e>=t&&e<=o?e:Ft(),da=e=>typeof e=="number"&&Number.isFinite(e)?e:Ft(),ca=e=>typeof e=="boolean"?e:Ft(),Et=(e,t,o)=>typeof e=="string"&&e.length<=t&&(!o||o.test(e))?e:Ft(),In=(e,t)=>t.includes(e)?e:Ft();function pa(e){let t=co(e);return{section:In(t.section,Ie),slot:Et(t.slot,40,/^[\w-]+$/)}}function rn(e){let t=co(e),o=Et(t.id,40);return!Hs.test(o)&&!Vs.test(o)&&!Mn.test(o)&&Ft(),{...pa(t),id:o}}function w0(e){let t=co(e);return t.piece!==void 0?{piece:rn(t.piece)}:{address:Et(t.address,200,Is)}}function v0(e){let t=co(e),o={c:It(t.c,1,yt),w:It(t.w,1,yt),r:It(t.r,1,De),h:It(t.h,1,De)};return t.x!==void 0&&(o.x=In(t.x,_t)),t.y!==void 0&&(o.y=In(t.y,_t)),o}function uu(e){let t=co(e);return t.kind==="insert"?{kind:"insert",slot:pa(t.slot),index:It(t.index,0,pt)}:t.kind==="cell"?{kind:"cell",slot:pa(t.slot),cell:v0(t.cell)}:Ft()}function y0(e){let t=co(e),o={a:Et(t.a,200,Is),tag:Et(t.tag,20,/^[a-z][a-z0-9-]*$/)};if(t.text!==void 0&&(o.text=Et(t.text,200)),t.fg!==void 0&&(o.fg=Et(t.fg,80)),t.bg!==void 0&&((!Array.isArray(t.bg)||t.bg.length>40)&&Ft(),o.bg=t.bg.map(n=>Et(n,200))),t.theme!==void 0&&(o.theme=In(t.theme,["light","dark"])),t.now!==void 0){let n=co(t.now);Object.keys(n).length>30&&Ft(),o.now=Object.fromEntries(Object.entries(n).map(([r,i])=>[Et(r,30,/^\w+$/),typeof i=="number"?da(i):Et(i,80)]))}return o}function hu(e){try{let t=co(e),o=It(t.gen,0,Number.MAX_SAFE_INTEGER);switch(t.t){case"ready":return{t:"ready",gen:o};case"drop":return{t:"drop",gen:o,piece:rn(t.piece),target:uu(t.target)};case"add":return{t:"add",gen:o,target:t.target===null?null:uu(t.target)};case"resize":return{t:"resize",gen:o,piece:rn(t.piece),c:It(t.c,1,yt),r:It(t.r,1,De),w:It(t.w,1,yt),h:It(t.h,1,De)};case"remove":return{t:"remove",gen:o,piece:rn(t.piece)};case"copy":return{t:"copy",gen:o,piece:rn(t.piece)};case"layer":return{t:"layer",gen:o,piece:rn(t.piece),to:In(t.to,["front","back","forward","backward"])};case"select":{let n=t.ref===null?null:w0(t.ref);if(!Array.isArray(t.chain)||t.chain.length>13||n&&!t.chain.length||!n&&t.chain.length)return Ft();let r={t:"select",gen:o,ref:n,chain:t.chain.map(y0)};return t.piece!==void 0&&t.piece!==null&&(r.piece=rn(t.piece)),t.open===!0&&(r.open=!0),r}case"scroll":{let n=co(t.anchor);return{t:"scroll",gen:o,anchor:{value:n.value===null?null:Et(n.value,200),offset:da(n.offset),top:da(n.top)}}}case"key":return{t:"key",gen:o,key:Et(t.key,20),ctrl:ca(t.ctrl),meta:ca(t.meta),shift:ca(t.shift)};case"found":return{t:"found",gen:o,count:It(t.count,0,1e6)};case"go":return{t:"go",gen:o,page:In(t.page,b0)};default:return null}}catch(t){if(t instanceof Bi)return null;throw t}}var x0=4e3,Di=class{constructor(t,o,n,r=()=>{}){this.onMessage=n;this.onShow=r;let i=o.cloneNode(!1);i.id=`${o.id}-b`,o.after(i),this.frames=[o,i],t.style.position="relative";for(let s of this.frames)Object.assign(s.style,{position:"absolute",top:"0",left:"0"});this.hide(i),addEventListener("message",s=>this.receive(s))}onMessage;onShow;frames;front=0;shown=-1;pending=-1;timer;all(){return[...this.frames]}shownFrame(){return this.frames[this.front]}get gen(){return this.shown}show(t,o){this.pending=o;let n=this.frames[1-this.front];n.srcdoc=t,clearTimeout(this.timer),this.timer=setTimeout(()=>this.swap(o),x0)}toFrame(t,o){let n=this.shownFrame(),r=n.getBoundingClientRect(),i=n.offsetWidth?r.width/n.offsetWidth:1;return{x:(t-r.left)/i,y:(o-r.top)/i}}post(t){this.shown<0||this.shownFrame().contentWindow?.postMessage({...t,gen:this.shown},"*")}hide(t){t.style.visibility="hidden",t.style.pointerEvents="none",t.setAttribute("aria-hidden","true"),t.tabIndex=-1}swap(t){if(t!==this.pending)return;clearTimeout(this.timer);let o=this.frames[this.front];this.front=1-this.front;let n=this.frames[this.front];this.shown=t,this.pending=-1,n.style.visibility="",n.style.pointerEvents="",n.removeAttribute("aria-hidden"),n.removeAttribute("tabindex"),this.hide(o),this.onShow()}receive(t){let o=this.frames.findIndex(r=>r.contentWindow===t.source);if(o<0)return;let n=hu(t.data);if(n){if(n.t==="ready"){o!==this.front&&n.gen===this.pending&&this.swap(n.gen);return}o===this.front&&n.gen===this.shown&&this.onMessage(n)}}};var k0={index:["header","navigation","index","boardStats"],forum:["header","navigation","topicList"],topic:["header","navigation","postRow"],profile:["header","navigation","profile"],members:["header","navigation","memberList"]},S0={link:"Your own link",fact:"Your own fact",text:"Your own words"},nt=(e,t={},...o)=>{let n=document.createElement(e);for(let[r,i]of Object.entries(t))n.setAttribute(r,i);return n.append(...o),n},Ni=class{constructor(t,o,n){this.button=t;this.box=o;this.host=n;t.addEventListener("click",()=>this.toggle(!this.open))}button;box;host;open=!1;form=null;made=new Map;toggle(t){this.open=t,this.draw()}draw(){let{button:t,box:o}=this;if(o.hidden=!this.open,t.setAttribute("aria-pressed",String(this.open)),t.textContent=this.open?"Close pieces":"Add pieces",!this.open)return;o.replaceChildren();let n=nt("button",{type:"button",class:"pv-btn tune-small pv-drawer-close","aria-label":"Close the pieces drawer"},"Close");if(n.addEventListener("click",()=>{this.toggle(!1),t.focus()}),o.append(n),this.host.phone()){o.append(nt("p",{class:"small pv-drawer-note"},"Switch to Desktop or Tablet to add pieces. Phones get the look settings."));return}o.append(nt("p",{class:"small pv-drawer-note"},"Drag a piece onto the page. A pink bar or box shows where it lands. Let go anywhere else to stop."));let r=this.host.spec(),i=this.host.lib(),s=new Set(k0[this.host.page()]),a=[];for(let[l,c]of xt(r,i)){let d=c.filter(w=>s.has(w.section));if(!d.length)continue;let p=d[0].section,u=nt("div",{class:"pv-drawer-group"},nt("h3",{},this.host.componentName(l,p)));for(let w of d)for(let H of Tn(w.arrangement)){let U=this.chip(`\u21A9 ${ot(H)}`,"pv-chip pv-chip-back"),Z={section:w.section,slot:w.slot,id:H.id};this.drag(U,()=>({entry:null,kind:We(H.entry),own:Re(H.entry),piece:Z})),u.append(U)}let f=new Set(Zo(c).filter(w=>Re(w.entry)).map(w=>We(w.entry))),h=[...new Set(d.flatMap(w=>w.def.kinds))],b=w=>Xt[w]??w,M=w=>d.some(H=>i.scope?.[H.def.blocks[w]??""]?.copyable!==!1),S=h.filter(w=>!lo.includes(w));for(let w of[...S.filter(H=>!f.has(H)),...S.filter(H=>f.has(H)&&M(H))]){let H=this.chip(f.has(w)?`${b(w)} (another)`:b(w),"pv-chip");H.dataset.kind=w;let U=d.map(Z=>Z.def.blocks[w]).find(Z=>Z);this.drag(H,()=>({entry:w,kind:w,own:!0,...U?{block:U}:{}})),u.append(H)}let O=d[0].def.template,C=new Map;for(let[,w]of xt(r,i))for(let H of w)for(let U of H.arrangement.pieces){let Z=We(U.entry),B=Ot(H.def,U),W=B?i.scope?.[B]:void 0;!B||!W||!Re(U.entry)||h.includes(Z)||C.has(Z)||!W.copyable||!W.fits.includes(O)||C.set(Z,B)}for(let[w,H]of C){let U=this.chip(b(w),"pv-chip");U.dataset.kind=w,U.dataset.block=H,this.drag(U,()=>({entry:w,kind:w,own:!0,block:H})),u.append(U)}for(let w of lo){if(!h.includes(w))continue;let H=this.made.get(`${l}:${w}`);if(H){let Z=this.chip(`${ot({entry:H})}`,"pv-chip pv-chip-own");this.drag(Z,()=>({entry:H,kind:w,own:!1})),u.append(Z)}let U=nt("button",{type:"button",class:"pv-chip pv-chip-own","aria-expanded":String(this.form?.key===l&&this.form.kind===w)},`${S0[w]}\u2026`);U.addEventListener("click",()=>{this.form=this.form?.key===l&&this.form.kind===w?null:{key:l,kind:w},this.draw()}),u.append(U),this.form?.key===l&&this.form.kind===w&&u.append(this.ownForm(l,w))}u.children.length>1&&a.push(u)}a.length||o.append(nt("p",{class:"small"},"Every piece on this page is in place.")),o.append(...a)}chip(t,o){return nt("button",{type:"button",class:o},t)}ownForm(t,o){let n=nt("form",{class:"pv-drawer-form"}),r=nt("p",{class:"tune-note tune-slot-error",role:"alert"}),i=(a,l)=>{let c=nt("input",l);return n.append(nt("label",{class:"tune-row"},a,c)),c},s;if(o==="link"){let a=i("Words",{type:"text",maxlength:"40",name:"label",required:""}),l=i("Address",{type:"text",name:"href",placeholder:"https://\u2026 or index.php?\u2026",required:""});s=()=>Zt(a.value.trim())?Cn(l.value.trim())?{kind:"link",label:a.value.trim(),href:l.value.trim()}:"Start the address with https://, /, index.php or ?, with no spaces or quotes.":"Type 1 to 40 characters, with no < or >."}else if(o==="fact"){let a=i("Words beside it",{type:"text",maxlength:"40",name:"label",required:""}),l=i("Custom field number",{type:"number",min:"1",step:"1",name:"field",required:""});s=()=>Zt(a.value.trim())?Number.isInteger(Number(l.value))&&Number(l.value)>0?{kind:"fact",label:a.value.trim(),field:Number(l.value)}:"Type the field's number from your Admin CP.":"Type 1 to 40 characters, with no < or >."}else{let a=nt("textarea",{name:"text",maxlength:String(pi),rows:"3",required:""});n.append(nt("label",{class:"tune-row"},"Your words",a)),s=()=>Ln(a.value.trim())?{kind:"text",text:a.value.trim()}:`Type up to ${pi} characters, with no < or >.`}return n.append(nt("button",{type:"submit",class:"pv-btn"},"Make the piece"),r),n.addEventListener("submit",a=>{a.preventDefault();let l=s();if(typeof l=="string")return void(r.textContent=l);this.made.set(`${t}:${o}`,l),this.form=null,this.draw()}),n}drag(t,o){t.style.touchAction="none",t.addEventListener("pointerdown",n=>{if(n.button!==0)return;let r=n.pointerId,i=n.clientX,s=n.clientY,a=null;try{t.setPointerCapture(r)}catch{}let l=this.host.stage(),c=l.shownFrame().parentElement,d=(S,O)=>{let C=c.getBoundingClientRect();return S<C.left||S>C.right||O<C.top||O>C.bottom?{x:-1e5,y:-1e5}:l.toFrame(S,O)},p=S=>{if(S.pointerId===r){if(!a){if(Math.hypot(S.clientX-i,S.clientY-s)<4)return;let O=o();this.host.arm(O.entry,O.block),l.post({t:"armAdd",kind:O.kind,own:O.own,...O.block?{block:O.block}:{},...O.piece?{piece:O.piece}:{}}),a=nt("div",{class:"pv-ghost"},t.textContent??""),document.body.append(a)}a.style.left=`${S.clientX}px`,a.style.top=`${S.clientY}px`,l.post({t:"pointer",phase:"move",...d(S.clientX,S.clientY)})}},u=S=>{t.removeEventListener("pointermove",p),t.removeEventListener("pointerup",f),t.removeEventListener("pointercancel",h),removeEventListener("keydown",b,!0),removeEventListener("blur",M),a&&(a.remove(),S?l.post({t:"pointer",phase:"up",...d(S.clientX,S.clientY)}):(this.host.arm(null),l.post({t:"pointer",phase:"cancel",x:0,y:0})))},f=S=>S.pointerId===r&&u(S),h=S=>S.pointerId===r&&u(null),b=S=>{S.key==="Escape"&&a&&(S.preventDefault(),S.stopImmediatePropagation(),u(null))},M=()=>u(null);t.addEventListener("pointermove",p),t.addEventListener("pointerup",f),t.addEventListener("pointercancel",h),addEventListener("keydown",b,!0),addEventListener("blur",M)})}};async function $r(e,t={}){let o=await fetch(e,{credentials:"same-origin",...t,headers:{"content-type":"application/json",...t.headers??{}}}),n=await o.json().catch(()=>({}));if(!o.ok)throw new Error(n.error||"Something went wrong. Please try again.");return n}async function mu(){try{return!!(await $r("/api/me")).user}catch{return!1}}var fu=()=>$r("/api/skins"),gu=e=>$r(`/api/skins/${encodeURIComponent(e)}`),bu=(e,t,o)=>$r("/api/skins",{method:"POST",body:JSON.stringify({...o?{id:o}:{},name:e,spec:vu(t)})}),wu=e=>$r(`/api/skins/${encodeURIComponent(e)}`,{method:"DELETE"});function ua(e){return!!e.images.background?.startsWith("blob:")}function vu(e){if(!ua(e))return e;let t=structuredClone(e);return delete t.images.background,t}var ha="musewith-preview-draft";function yu(){try{let e=JSON.parse(localStorage.getItem(ha)??"null");return e&&typeof e.base=="string"&&e.spec&&typeof e.spec=="object"?e:null}catch{return null}}function xu(e){try{localStorage.setItem(ha,JSON.stringify({...e,spec:vu(e.spec)}))}catch{}}function Hi(){try{localStorage.removeItem(ha)}catch{}}var Ui=matchMedia(sa),C0="/skin-builder/preview/pack/",ma=new Map;function $o(e){return ma.has(e)||ma.set(e,fetch(C0+e).then(t=>{if(!t.ok)throw new Error(`Could not load ${e}`);return t.json()})),ma.get(e)}var j={spec:"",page:"index",theme:"light",viewer:"member",width:matchMedia("(max-width: 699px)").matches?"phone":"desktop",zoom:!1,scroll:null,selected:null,selectedRef:null},ga=new Map,uo,Dn=[];function L0(e){let t={"m-2":"m-4","g-2":"g-4","acp-0":"acp-1","mcp-0":"mcp-1","group-2":"group-4"};return e=e.replace(/(<span\b[^>]*\bclass="[\w-]*username\b[^"]*"[^>]*>)\s*(<\/span>)/g,"$1Member Name$2"),e.replace(/\bclass=(["'])([^"']*)\1/g,(o,n,r)=>`class=${n}${r.split(/(\s+)/).map(i=>t[i]??i).join("")}${n}`)}var te=e=>document.getElementById(e);function Bt(){let e=ga.get(j.spec);if(!e){let t=(Dn.find(o=>o.id===j.spec)??Dn[0]).spec;ga.set(j.spec,e=new Fi(uo,t,E0))}return e}var ho=()=>Bt().spec();function E0(e,t){t!=="load"&&wa(),ka(),t!=="look"&&(t!=="edit"&&Ar(),qi?.(),po())}function ba(e,t=[]){try{let o=du(e,uo),n=[...new Set([...t,...o.notes])];return n.length&&rt(n.join(" ")),o.spec}catch(o){return rt(o instanceof nn?o.message:"This skin couldn't be opened."),null}}var Eo,Bn=null,Ru=null,_u=()=>!1,Vi=e=>`${e.section}/${e.slot}/${e.id}`;function $0(e){switch(e.t){case"scroll":j.scroll=e.anchor;return;case"select":if(!e.ref){if(!j.selected)return;Ar(),qi?.();return}j.selected=_0(e.chain,e.piece?Vi(e.piece):void 0),j.selectedRef=e.ref,Ou?.();return;case"drop":{let t=j.selectedRef;t&&"piece"in t&&Vi(t.piece)===Vi(e.piece)&&(j.selectedRef={piece:{...e.target.slot,id:e.piece.id}}),Fn({t:"drop",piece:e.piece,target:e.target});return}case"add":Bn&&e.target&&Fn({t:"add",entry:Bn.entry,...Bn.block?{block:Bn.block}:{},target:e.target}),Bn=null;return;case"resize":Fn({t:"resize",piece:e.piece,c:e.c,r:e.r,w:e.w,h:e.h});return;case"remove":j.selected?.piece?.startsWith(Vi(e.piece))&&Ar(),Fn({t:"remove",piece:e.piece});return;case"layer":Fn({t:"layer",piece:e.piece,to:e.to});return;case"copy":Fn({t:"copy",piece:e.piece});return;case"key":_u({key:e.key,ctrlKey:e.ctrl,metaKey:e.meta,shiftKey:e.shift});return;case"found":{if(!Qt)return;let t=e.count===0?Qt.pages.shift():void 0;t?(j.page=t,j.scroll=null,po()):Qt=null;return}case"go":j.page=e.page,j.scroll=null,po();return}}function Fn(e){Qt=null;let t=Bt().dispatch(e);t.ok?t.notes.length&&rt(t.notes.join(". ")+"."):rt(t.reason)}var be={id:"",spec:null,list:[],max:25,member:!1},rt=e=>te("pv-save-status").textContent=e;function ka(){let e=ga.get(j.spec);te("pv-undo").disabled=!e?.canUndo(),te("pv-redo").disabled=!e?.canRedo()}var ku;function wa(){clearTimeout(ku),ku=setTimeout(()=>xu({base:j.spec,...be.id?{savedId:be.id}:{},name:te("pv-name").value,spec:ho()}),400)}var fa=()=>{};function Wi(){if(te("pv-back").textContent=be.id?"Back to saved":"Start over",te("pv-login").hidden=be.member,te("pv-save-tools").hidden=!be.member,!be.member)return;te("pv-save").textContent=be.id?"Save changes":"Save",te("pv-save-new").hidden=!be.id,te("pv-delete").hidden=!be.id;let e=te("pv-saved");e.replaceChildren(Object.assign(document.createElement("option"),{value:"",textContent:be.list.length?`Your saved skins (${be.list.length} of ${be.max})`:"No saved skins yet"}),...be.list.map(t=>Object.assign(document.createElement("option"),{value:t.id,textContent:t.name}))),e.value=be.id,e.disabled=!be.list.length}async function va(){let e=await fu();be.list=e.skins,be.max=e.max}async function Su(e,t){rt("Opening\u2026");try{let o=await gu(e);rt(`Opened ${o.name}.`);let n=ba(o.spec,o.notes);if(!n)return;be.id=o.id,be.spec=structuredClone(n),te("pv-name").value=o.name,history.replaceState(null,"",`?skin=${encodeURIComponent(o.id)}`),Hi(),Bt().load(n,!0)}catch(o){rt(o.message)}Wi(),t(),po()}async function Cu(e){let t=te("pv-name"),o=t.value.trim()||ho().board.name;t.value=o;let n=ho();rt("Saving\u2026");try{let r=await bu(o,n,e?void 0:be.id||void 0);be.id=r.id,be.spec=structuredClone(n),history.replaceState(null,"",`?skin=${encodeURIComponent(r.id)}`),await va(),Hi(),rt(`Saved ${r.name}.${ua(n)?" The picture from this device stays here only. Paste its address from your board's File Manager to keep it.":""}`)}catch(r){rt(r.message)}Wi()}var Qt=null;function Lu(){Qt&&Eo.post({t:"find",hex:Qt.hex,kind:Qt.kind})}var Ou;function Ar(){j.selected=null,j.selectedRef=null}var Pu=new Map;function zu(e){let[t,o,n]=e.split("/");return!t||!o||!n||!Ie.includes(t)?null:{section:t,slot:o,id:n}}function A0(e){let t=zu(e);if(!t)return[];let o=ho().parts[t.section],n=uo.parts[o.part]?.slots[t.slot];if(!n)return[];let r=Xo(ho(),t.section,n,t.slot).pieces.find(i=>i.id===t.id);return!r||typeof r.entry!="string"?[]:(di[r.entry]??[]).filter(i=>n.kinds.includes(i))}var Iu={mini_profile:"Mini profile",post_row:"Post",profile:"Profile",forum_row:"Forum row",cat_head:"Category",topic_row:"Topic row",topic_list_head:"Topic list",board_stats:"Board stats",memberlist_row:"Member list entry",memberlist_head:"Member list",subf_head:"Subforums",redirect_row:"Link forum",crumbs:"Breadcrumb"},M0={a:"link",img:"picture",p:"words",ul:"list",ol:"list",li:"line in a list",button:"button",input:"box to type in",form:"form",nav:"menu",span:"words",strong:"bold words",b:"bold words",em:"words",i:"words",time:"date",table:"table",tr:"table row",td:"table cell",th:"table cell",label:"label",svg:"drawing",details:"drop-down",summary:"drop-down title",select:"menu",h1:"heading",h2:"heading",h3:"heading",h4:"heading",h5:"heading",h6:"heading"};function Fu(e){let t=e.split("@")[0];if(t==="zones/wrapper")return"Page zone";if(t.includes("/")){let[r,i]=t.split("/");return i==="wrapper"?T0[r.split(".")[0]]??"Page":Iu[i]??"Page"}let o=t.replace(/~\d+$/,""),n=Pu.get(o)??uo.scope?.[o]?.kind;return n?Xt[n]??"Piece":"Piece"}var T0={header:"Header",navigation:"Menu"};function Eu(e){let t=(e.text??"").replace(/\s+/g," ").trim(),o=t.length>28?`${t.slice(0,26)}\u2026`:t;return`${Fu(e.a)}: ${M0[e.tag]??"box"}${o?` "${o}"`:""}`}function Bu(e){let t=r=>"#"+r.map(i=>Math.max(0,Math.min(255,Math.round(i))).toString(16).padStart(2,"0")).join(""),o=/^color\(srgb ([\d.e-]+) ([\d.e-]+) ([\d.e-]+)(?: \/ ([\d.]+))?\)/.exec(e??"");if(o)return{hex:t([o[1],o[2],o[3]].map(r=>Number(r)*255)),alpha:o[4]===void 0?1:Number(o[4])};let n=/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?/.exec(e??"");return n?{hex:t([n[1],n[2],n[3]].map(Number)),alpha:n[4]===void 0?1:Number(n[4])}:null}var ya=e=>{let t=Bu(e);return t&&t.alpha>0?t.hex:""};function R0(e){if(!Array.isArray(e))return"";let t=e.map(n=>Bu(String(n))).filter(n=>!!n&&n.alpha>0);if(!t.length)return"";let o=t[t.length-1].hex;for(let n=t.length-2;n>=0;n--)o=go(o,t[n].hex,Math.min(1,t[n].alpha));return o}function $u(e,t){let o=ya(String(e.fg??"")),n=R0(e.bg);return o&&n&&(t==="light"||t==="dark")?{theme:t,color:o,behind:n}:void 0}function _0(e,t){let o=e[0],n=o.now??{},r=i=>typeof n[i]=="number"&&Number.isFinite(n[i])?n[i]:0;return{address:o.a,name:Eu(o),parents:e.slice(1).map(i=>({address:i.a,name:Eu(i),seen:$u(i,o.theme)})),seen:$u(o,o.theme),now:{size:r("size"),weight:r("weight"),spacing:r("spacing"),lineHeight:Math.round(r("lineHeight")*20)/20,padX:r("padX"),padY:r("padY"),radius:r("radius"),opacity:r("opacity"),color:ya(String(n.color??"")),background:ya(String(n.background??"")),width:r("width"),pic:n.pic===1},phone:j.width==="phone",...t?{piece:t}:{}}}var Au=0,O0=0;function P0(e,t){let o={};for(let[,n]of xt(e,uo))for(let{section:r,slot:i,def:s,arrangement:a}of n){let l={component:gr(r,s.template),takes:s.kinds,template:s.template,mode:a.grid?"grid":"flow",axis:s.axis},c=Object.fromEntries(a.pieces.flatMap(p=>{let u=Ot(s,p);return u?[[p.id,u]]:[]}));Object.keys(c).length&&(l.pieceBlocks=c),a.lined&&(l.lined=!0);let d=a.grid||a.lined?a:br(a,s);if(d.grid){l.cols=d.grid.cols;let p=d.pieces.filter(h=>!h.hidden);l.cells=p.map(h=>({id:h.id,cell:h.cell}));let u=Object.fromEntries(p.filter(h=>h.layer).map(h=>[h.id,h.layer]));Object.keys(u).length&&(l.layers=u);let f=s.grid?.place??s.layout?.cells??{};l.sizes=Object.fromEntries(Object.entries(f).map(([h,b])=>[h,{w:b.w,h:b.h}]))}o[`${r}/${i}`]=l}return{gen:t,mode:j.width==="phone"||Ui.matches?"pick":"edit",slots:o,scope:I0(),names:Xt,selected:j.selectedRef??(j.selected?{address:j.selected.address}:null),scroll:j.scroll}}var z0=null;function I0(){return z0??=Object.fromEntries(Object.entries(uo.scope??{}).map(([e,t])=>[e,Mi(t)]))}var xa={},qi=null;async function po(){let e=++Au,t=te("pv-status");t.textContent="Loading\u2026";try{let o=ho();ka();let[n,r,i]=await Promise.all([$o("base.json"),$o(`pages/${j.page}.json`),$o("blocks.json")]),s=Object.values(o.parts).map(b=>b.part),a={};await Promise.all(s.map(async b=>a[b]=await $o(`parts/${b}.json`)));for(let b of Object.values(a))for(let M of Object.values(b.manifest.slots??{}))for(let[S,O]of Object.entries(M.blocks))O&&Pu.set(O,S);if(e!==Au)return;let l={};for(let b of Ie){let M=a[o.parts[b].part];Object.assign(l,xp(M.manifest,_n(o,b),S=>M.blocks[S]?.fields??i[S]?.fields))}kp(o.tokens)||delete l.cover,JSON.stringify(l)!==JSON.stringify(xa)&&(xa=l,qi?.());let c=o.tokens.themes,d=!!c.light,p=!!c.dark;j.theme==="dark"&&!p&&(j.theme="light"),j.theme==="light"&&!d&&(j.theme="dark");for(let b of document.querySelectorAll("[data-theme-pick]")){let M=b.dataset.themePick;b.hidden=M==="dark"?!p:!d}let u=$p(o,{base:n,page:r,parts:a,blocks:i},j.page,{theme:j.theme,markPieces:!0,inspect:!0}).html,f=j.viewer==="member"?L0(u):u,h=++O0;Eo.show(ou(Rp(Tp(f).html),P0(o,h),'"use strict";(()=>{var gt=Object.defineProperty;var bt=(n,e,t)=>e in n?gt(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var R=(n,e,t)=>bt(n,typeof e!="symbol"?e+"":e,t);var me=["header","navigation","index","postRow","profile","topicList","memberList","boardStats"];var xt={newTopic:{label:"New Topic",macros:["A_POST"],size:"large"},reply:{label:"Add Reply",macros:["A_REPLY"],size:"large"},poll:{label:"New Poll",macros:["A_POLL"],size:"large"},closed:{label:"Closed",macros:["A_LOCKED_B","A_POLLONLY_B"],size:"large"},fastReply:{label:"Fast Reply",macros:["T_QREPLY"],size:"large"},topicOptions:{label:"Topic Options",macros:["T_OPTS"],size:"large"},addEvent:{label:"Add Event",macros:["CAL_NEWEVENT"],size:"large"},quote:{label:"Quote",macros:["P_QUOTE"],size:"small"},edit:{label:"Edit",macros:["P_EDIT"],size:"small"},delete:{label:"Delete",macros:["P_DELETE"],size:"small"},report:{label:"Report",macros:["P_REPORT"],size:"small"},pm:{label:"PM",macros:["P_MSG"],size:"small"},email:{label:"Email",macros:["P_EMAIL"],size:"small"},website:{label:"Website",macros:["P_WEBSITE"],size:"small"},card:{label:"Card",macros:["ADDRESS_CARD"],size:"small"}},ln=Object.keys(xt);var Pe=/^[\\w.-]+(~\\d{1,2})?(\\/[\\w-]+)?@\\d+(\\.\\d+)*$/;var Oe=/^[a-z][a-z0-9-]{0,31}$/,V=/^c\\d+$/;var Ie=/^([a-z][a-z0-9-]{0,31})~([2-9]|1[0-9])$/;var j=class extends Error{},F=()=>{throw new j},q=n=>n&&typeof n=="object"&&!Array.isArray(n)?n:F();var De=n=>typeof n=="number"&&Number.isFinite(n)?n:F(),Et=n=>typeof n=="boolean"?n:F(),G=(n,e,t)=>typeof n=="string"&&n.length<=e&&(!t||t.test(n))?n:F(),U=(n,e)=>e.includes(n)?n:F();function kt(n){let e=q(n);return{section:U(e.section,me),slot:G(e.slot,40,/^[\\w-]+$/)}}function Be(n){let e=q(n),t=G(e.id,40);return!Oe.test(t)&&!V.test(t)&&!Ie.test(t)&&F(),{...kt(e),id:t}}function Rt(n){let e=q(n);return e.piece!==void 0?{piece:Be(e.piece)}:{address:G(e.address,200,Pe)}}function Ne(n,e){try{let t=q(n);if(t.gen!==e)return null;switch(t.t){case"armAdd":{let o={t:"armAdd",gen:e,kind:G(t.kind,40,/^[\\w-]+$/),own:Et(t.own)};return t.piece!==void 0&&(o.piece=Be(t.piece)),t.block!==void 0&&(o.block=G(t.block,64,/^[\\w-]+$/)),o}case"pointer":return{t:"pointer",gen:e,phase:U(t.phase,["move","up","cancel"]),x:De(t.x),y:De(t.y)};case"find":return{t:"find",gen:e,hex:G(t.hex,7,/^#[0-9a-fA-F]{6}$/),kind:U(t.kind,["text","fill","line"])};case"select":return{t:"select",gen:e,ref:t.ref===null?null:Rt(t.ref)};case"step":return{t:"step",gen:e,key:U(t.key,["Escape"])};default:return null}}catch(t){if(t instanceof j)return null;throw t}}var Tt={wrapper:"details for the whole page",cat_head:"category details",subf_head:"subforum details",forum_row:"forum details",redirect_row:"redirect forum details",topic_list_head:"topic list details",topic_row:"topic details",post_row:"post details",mini_profile:"the poster\'s details",profile:"profile details",memberlist_head:"member list details",memberlist_row:"member details",board_stats:"board stats"},Lt=["wrapper","profile","memberlist_row","mini_profile","post_row"],I="Can\'t go here.";function Ge(n,e){if(n.fields&&!Lt.includes(e))return`${I} Profile fields only show in posts, profiles, the member list and the page frame.`;if(n.frame)return`${I} This piece only works in the page frame.`;let t=n.fits.find(r=>r!==e)??n.fits[0],o=t?Tt[t]:void 0;return o?`${I} This piece shows ${o}.`:`${I} This spot does not take this piece.`}var Z=12,W=24,We=48,At={w:4,h:1},He=(n,e)=>n.section===e.section&&n.slot===e.slot,Q=n=>(n.right-n.left)*(n.bottom-n.top),ze=(n,e)=>n.left>=e.left-1&&n.right<=e.right+1&&n.top>=e.top-1&&n.bottom<=e.bottom+1;function vt(n){let e={left:n.left-Z,top:n.top-Z,right:n.right+Z,bottom:n.bottom+Z};if(e.bottom-e.top<W){let t=(e.top+e.bottom)/2;e.top=t-W/2,e.bottom=t+W/2}if(e.right-e.left<W){let t=(e.left+e.right)/2;e.left=t-W/2,e.right=t+W/2}return e}var Xe=(n,e)=>{let t=vt(n.rect);return e.x>=t.left&&e.x<=t.right&&e.y>=t.top&&e.y<=t.bottom};function J(n,e,t){if(n.takes.includes(e.kind))return null;if(!e.block)return`${I} This spot does not take this piece.`;let o=t?.[e.block];return!o||!n.template?`${I} This spot does not take this piece.`:o.fits.includes(n.template)?null:Ge(o,n.template)}function Mt(n,e,t,o){return!(!Xe(n,e)||J(n,t,o)||t.self?.some(r=>ze(n.rect,r)))}function Ye(n,e,t,o){let r=n.filter(s=>Xe(s,e)&&!t.self?.some(i=>ze(s.rect,i))).map(s=>({at:s,reason:J(s,t,o)})).filter(s=>!!s.reason);return r.sort((s,i)=>i.at.depth-s.at.depth||Q(s.at.rect)-Q(i.at.rect)),r[0]??null}function Ke(n,e,t,o){let r=n.filter(i=>Mt(i,e,t,o));if(!r.length)return null;r.sort((i,l)=>l.depth-i.depth||Q(i.rect)-Q(l.rect));let s=r[0];return{target:s.mode==="grid"||s.xs?$t(s,e,t):_t(s,e,t),at:s}}function Ct(n,e,t){return t==="column"?(n.top+n.bottom)/2<e.y:e.y>n.bottom?!0:e.y<n.top?!1:(n.left+n.right)/2<e.x}function _t(n,e,t){let o=t.piece&&He(t.piece,n.slot)?t.piece.id:void 0,r=n.pieces.filter(s=>s.id!==o&&Ct(s.rect,e,n.axis)).length;return{kind:"insert",slot:n.slot,index:r}}function Fe(n,e){let t=0,o=1/0;return n.forEach(([r,s],i)=>{let l=e<r?r-e:e>s?e-s:0;l<o&&(o=l,t=i)}),t+1}var Pt=(n,e)=>n.c<e.c+e.w&&e.c<n.c+n.w&&n.r<e.r+e.h&&e.r<n.r+n.h;function he(n,e,t){return(n.cells??[]).filter(o=>o.id!==t&&Pt(o.cell,e)).map(o=>o.id)}function $t(n,e,t){let o=n.xs??[[n.rect.left,n.rect.right]],r=n.ys??[[n.rect.top,n.rect.bottom]],s=o.length,i=r.length,l=!!t.piece&&He(t.piece,n.slot),a=l?t.piece.id:void 0,f=l&&t.size?t.size:n.sizes?.[t.kind]??At,x=l&&t.grab?t.grab:[0,0],u=Math.max(1,Math.min(s,f.w)),d=Math.max(1,Math.min(i,f.h)),E=Fe(o,e.x),w=Fe(r,e.y),y=(S,T)=>({c:Math.max(1,Math.min(s-S+1,E-Math.min(x[0],S-1))),w:S,r:Math.max(1,Math.min(i-T+1,w-Math.min(x[1],T-1))),h:T}),L=y(u,d);if(!l&&!he(n,{c:E,w:1,r:w,h:1}).length){for(;u>1&&he(n,L=y(u,d)).length;)u--;for(;d>1&&he(n,L=y(u,d)).length;)d--;L=y(u,d)}return{kind:"cell",slot:n.slot,cell:L}}var Ot=4;function Y(n,e){let t=0,o=1/0;return n.forEach(([r,s],i)=>{let l=e<r?r-e:e>s?e-s:0;l<o&&(o=l,t=i)}),t+1}function Ve(n,e,t){let o=n[Math.min(n.length,t.c)-1],r=n[Math.min(n.length,t.c+t.w-1)-1],s=e[Math.min(e.length,t.r)-1],i=e[Math.min(e.length,t.r+t.h-1)-1];return{left:o[0],top:s[0],right:r[1],bottom:i[1]}}var It=(n,e)=>n.section===e.section&&n.slot===e.slot;function Dt(n,e,t,o,r,s){let i=n.filter(w=>w.empty&&!J(w,o,r)).map(w=>({...w.rect,key:`${w.slot.section}/${w.slot.slot}`}));if(!t||!e){let w=s?Ye(n,s,o,r):null;return{target:null,spots:i,...w?{refused:{...w.at.rect,reason:w.reason}}:{}}}if(t.kind==="cell"){let w=e.xs??[[e.rect.left,e.rect.right]],y=e.ys??[[e.rect.top,e.rect.bottom]],L={target:t,spots:i,box:Ve(w,y,t.cell)};if(e.mode==="flow"){let S=y[0][0],T=y[Math.max(0,y.length-3)][1];L.grid=w.map(([A,v])=>({left:A,right:v,top:S,bottom:Math.max(T,S+24)}))}return L}let l=o.piece&&It(o.piece,e.slot)?o.piece.id:void 0,a=e.pieces.filter(w=>w.id!==l);if(!a.length)return{target:t,spots:i,box:e.rect};let f=3,x=a[t.index],u=a[t.index-1];if(e.axis==="column"){let w=x?x.rect.top-f:u.rect.bottom+f,y=(x??u).rect;return{target:t,spots:i,bar:{left:y.left,right:y.right,top:w-2,bottom:w+2}}}let d=(x??u).rect,E=x?d.left-f:d.right+f;return{target:t,spots:i,bar:{left:E-2,right:E+2,top:d.top,bottom:d.bottom}}}function Bt(n,e,t,o,r,s){let{c:i,r:l}=n,a=n.c+n.w-1,f=n.r+n.h-1;return e.includes("e")&&(a=Math.max(i,Math.min(r,t))),e.includes("w")&&(i=Math.min(a,Math.max(1,t))),e.includes("s")&&(f=Math.max(l,Math.min(s,o))),e.includes("n")&&(l=Math.min(f,Math.max(1,o))),{...n,c:i,r:l,w:a-i+1,h:f-l+1}}var ee=class{constructor(e){R(this,"host",e);R(this,"state","idle");R(this,"pointer",-1);R(this,"from",{x:0,y:0});R(this,"grab",null);R(this,"scene",[]);R(this,"now",null)}press(e,t,o,r,s=!1){return this.state!=="idle"?!1:(this.pointer=e,this.from={x:t,y:o},this.grab=r,this.state="pressed",s&&this.begin(t,o),!0)}move(e,t,o){if(!(this.state==="idle"||e!==this.pointer)){if(this.state==="pressed"){if(Math.hypot(t-this.from.x,o-this.from.y)<Ot)return;this.begin(t,o);return}this.track(t,o)}}release(e,t,o){if(this.state==="idle"||e!==this.pointer)return;let r=this.state==="dragging";r&&this.track(t,o);let s=this.now,i=this.grab;if(this.end(),!(!r||!s)){if(i.kind==="resize"){let l=s.size;l&&(l.c!==i.cell.c||l.r!==i.cell.r||l.w!==i.cell.w||l.h!==i.cell.h)&&this.host.send({t:"resize",piece:i.piece,c:l.c,r:l.r,w:l.w,h:l.h});return}s.target&&(i.kind==="move"?this.host.send({t:"drop",piece:i.piece,target:s.target}):this.host.send({t:"add",target:s.target}))}}cancel(){this.state!=="idle"&&this.end()}rescan(){this.state==="dragging"&&(this.scene=this.host.scene())}listen(e){e.addEventListener("pointermove",t=>this.move(t.pointerId,t.clientX,t.clientY),!0),e.addEventListener("pointerup",t=>this.release(t.pointerId,t.clientX,t.clientY),!0),e.addEventListener("pointercancel",t=>{t.pointerId===this.pointer&&this.cancel()},!0),e.addEventListener("keydown",t=>{t.key==="Escape"&&this.state!=="idle"&&(t.preventDefault(),t.stopImmediatePropagation(),this.cancel())},!0),e.addEventListener("blur",()=>this.cancel()),e.addEventListener("scroll",()=>this.rescan(),!0)}lost(e){e===this.pointer&&this.cancel()}begin(e,t){this.state="dragging",this.scene=this.host.scene(),this.track(e,t)}track(e,t){let o=this.grab;if(o.kind==="resize"){let r=Bt(o.cell,o.edge,Y(o.xs,e),Y(o.ys,t),o.xs.length,o.ys.length);this.now={target:null,spots:[],box:Ve(o.xs,o.ys,r),size:r}}else{let r=this.host.scope?.(),s=Ke(this.scene,{x:e,y:t},o.info,r);this.now=Dt(this.scene,s?.at??null,s?.target??null,o.info,r,{x:e,y:t})}this.host.draw(this.now)}end(){this.state="idle",this.pointer=-1,this.grab=null,this.now=null,this.scene=[],this.host.draw(null)}};var Nt="@keyframes mwpvhl{0%,100%{outline-color:rgba(255,46,136,.95)}50%{outline-color:rgba(255,46,136,.25)}}[data-mw-found]{outline:3px solid #ff2e88!important;outline-offset:2px!important;animation:mwpvhl .7s ease-in-out 4}";function Ue(n,e,t){let o=n.defaultView;if(!n.querySelector("style[data-mw-find]")){let a=n.createElement("style");a.setAttribute("data-mw-find",""),a.textContent=Nt,n.head.appendChild(a)}for(let a of n.querySelectorAll("[data-mw-found]"))a.removeAttribute("data-mw-found");let r=parseInt(e.slice(1),16),s=`rgb(${r>>16&255}, ${r>>8&255}, ${r&255})`,i=[],l=n.body.getElementsByTagName("*");for(let a=0;a<l.length&&i.length<60;a++){let f=l[a],x=o.getComputedStyle(f);if(x.display==="none"||x.visibility==="hidden")continue;let u=f.getBoundingClientRect();if(u.width<2||u.height<2)continue;let d=!1;t==="text"?d=x.color===s&&[...f.childNodes].some(E=>E.nodeType===3&&!!E.textContent?.trim()):t==="line"?d=["Top","Right","Bottom","Left"].some(E=>parseFloat(x.getPropertyValue(`border-${E.toLowerCase()}-width`))>0&&x.getPropertyValue(`border-${E.toLowerCase()}-color`)===s):d=x.backgroundColor===s&&!i.some(E=>E.contains(f)),d&&i.push(f)}for(let a of i)a.setAttribute("data-mw-found","");return i[0]?.scrollIntoView({block:"center",behavior:"smooth"}),setTimeout(()=>i.forEach(a=>a.removeAttribute("data-mw-found")),3e3),i.length}var je="This link works on your real board. The preview shows five sample pages: Index, Forum, Topic, Profile and Member list.";function Gt(n){let e;try{e=new URL(n,"https://board.example/")}catch{return null}if(!(e.pathname.endsWith("index.php")||e.pathname.endsWith("/")))return null;let t=e.searchParams,o=t.get("act");return t.get("showforum")?"forum":t.get("showtopic")?"topic":t.get("showuser")?"profile":o==="Members"?"members":!o||o==="idx"?"index":null}function qe(n,e,t){n.addEventListener("click",o=>{let r=o.target?.closest?.("a[href]");if(!r)return;let s=(r.getAttribute("href")??"").trim(),i=s.toLowerCase();if(!i||i.startsWith("#")||i.startsWith("javascript:"))return;o.preventDefault();let l=Gt(s);l?e(l):t(je,o.clientY)},!0),n.addEventListener("submit",o=>{o.preventDefault(),t(je,o.target.getBoundingClientRect().bottom)},!0)}var H="#c2185b",Ft=`\n:host{all:initial}\n*{box-sizing:border-box}\n#tools,#fb{position:fixed;inset:0;pointer-events:none}\nbutton{all:initial;position:fixed;display:none;align-items:center;justify-content:center;pointer-events:auto;touch-action:none;\n  min-width:24px;height:24px;padding:0 6px;border-radius:6px;background:${H};color:#fff;font:600 12px/1 system-ui,sans-serif;\n  box-shadow:0 2px 6px rgba(0,0,0,.35);cursor:grab;white-space:nowrap;user-select:none;-webkit-user-select:none}\nbutton:focus-visible{outline:2px solid #fff;outline-offset:1px}\n#sel{position:fixed;display:none;border:2px solid ${H};border-radius:2px}\n#ghosts>div{position:fixed;border:1px dashed rgba(194,24,91,.55);border-radius:2px}\n#tb{position:fixed;display:none;gap:3px;align-items:center;pointer-events:auto;padding:2px;border-radius:8px;background:#fff;box-shadow:0 2px 8px rgba(0,0,0,.35)}\n#tb button{position:static;display:flex;min-width:28px;height:28px}\n#tb button[hidden]{display:none}\n#tb button:disabled{opacity:.45;cursor:default}\n#trash{background:#b71c1c;cursor:pointer}\n#move{cursor:grab}\n#name,#parent,#settings{cursor:pointer}\n#tbnote{display:none;padding:0 6px;color:#333;font:12px/1 system-ui,sans-serif;white-space:nowrap}\n#menu{position:fixed;display:none;flex-direction:column;gap:2px;padding:4px;border-radius:8px;background:#fff;pointer-events:auto;box-shadow:0 2px 8px rgba(0,0,0,.35)}\n#menu button{position:static;display:flex;justify-content:flex-start;height:28px;cursor:pointer}\n.h{min-width:0;width:24px;height:24px;padding:0;background:transparent;box-shadow:none;border-radius:0}\n.h::after{content:"";width:10px;height:10px;background:#fff;border:2px solid ${H};border-radius:2px}\n@media (pointer:coarse){#tb button,#menu button{min-width:44px;height:44px}.h{width:44px;height:44px}}\n#tag{position:fixed;display:none;padding:2px 8px;border-radius:6px;background:${H};color:#fff;font:600 12px/1.5 system-ui,sans-serif;white-space:nowrap;box-shadow:0 2px 6px rgba(0,0,0,.3)}\n#bar{position:fixed;display:none;background:${H};border-radius:2px;box-shadow:0 0 0 1px #fff}\n#box{position:fixed;display:none;border:2px solid ${H};background:rgba(194,24,91,.14);border-radius:4px}\n#grid>div{position:fixed;border-left:1px dashed rgba(194,24,91,.35);border-right:1px dashed rgba(194,24,91,.35);background:rgba(194,24,91,.04)}\n#note{position:fixed;display:none;left:50%;transform:translateX(-50%);max-width:min(92vw,420px);padding:12px 16px;border-radius:8px;background:#1f2a2e;color:#fff;font:15px/1.45 system-ui,sans-serif;box-shadow:0 6px 24px rgba(0,0,0,.3)}\n#spots>div{position:fixed;border:2px dashed rgba(194,24,91,.7);border-radius:4px;background:rgba(194,24,91,.06)}\n#refused{position:fixed;display:none;border:2px solid #b71c1c;background:rgba(183,28,28,.08);border-radius:4px}\n#refused span{position:absolute;left:0;top:-26px;max-width:320px;padding:2px 8px;border-radius:6px;background:#b71c1c;color:#fff;font:600 12px/1.5 system-ui,sans-serif;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n`,te=["n","ne","e","se","s","sw","w","nw"];function D(n,e){n.style.display="block",n.style.left=`${e.left}px`,n.style.top=`${e.top}px`,n.style.width=`${Math.max(0,e.right-e.left)}px`,n.style.height=`${Math.max(0,e.bottom-e.top)}px`}var ne=class{constructor(e){R(this,"host");R(this,"root");R(this,"tools");R(this,"tag");R(this,"sel");R(this,"ghosts");R(this,"tbnote");R(this,"view",null);R(this,"bar");R(this,"box");R(this,"grid");R(this,"spots");R(this,"refused");R(this,"refusedWords");R(this,"noteEl");R(this,"noteTimer");this.host=e.createElement("mw-overlay"),this.host.setAttribute("aria-hidden","true"),this.host.style.cssText="all:initial;position:fixed;inset:0;z-index:2147483646;pointer-events:none;display:block",this.root=this.host.attachShadow({mode:"open"});let t=e.createElement("style");t.textContent=Ft;let o=(a,f,x,u="")=>{let d=e.createElement(a);return d.id=f,u&&(d.textContent=u),x.appendChild(d),d};this.root.appendChild(t);let r=o("div","fb",this.root);this.spots=o("div","spots",r),this.grid=o("div","grid",r),this.box=o("div","box",r),this.bar=o("div","bar",r),this.refused=o("div","refused",r),this.refusedWords=o("span","refusedwords",this.refused);let s=o("div","tools",this.root);this.ghosts=o("div","ghosts",s),this.sel=o("div","sel",s);let i={};for(let a of te){let f=o("button",`h-${a}`,s);f.className="h",f.dataset.edge=a,f.title="Drag to resize",f.style.cursor=`${a}-resize`,i[a]=f}let l=o("div","tb",s);l.setAttribute("role","toolbar"),this.tools={bar:l,move:o("button","move",l,"\\u283F"),name:o("button","name",l),parent:o("button","parent",l,"\\u2934"),settings:o("button","settings",l,"\\u2699"),forward:o("button","forward",l,"\\u2B06"),backward:o("button","backward",l,"\\u2B07"),copy:o("button","copy",l,"\\u29C9"),trash:o("button","trash",l,"\\u{1F5D1}"),menu:o("div","menu",s),handles:i},this.tbnote=o("span","tbnote",l),this.tools.move.title="Drag to move",this.tools.name.title="The boxes around it",this.tools.parent.title="Select the box around it",this.tools.settings.title="Its settings",this.tools.trash.title="Take it out",this.tools.forward.title="Bring forward",this.tools.backward.title="Send back",this.tools.copy.title="Copy (Ctrl+D)",this.tag=o("div","tag",this.root),this.noteEl=o("div","note",this.root),this.noteEl.setAttribute("role","status"),e.documentElement.appendChild(this.host)}showSelection(e,t=this.view){let{bar:o,menu:r,handles:s,move:i,trash:l}=this.tools;this.view=e?t:null,this.ghosts.replaceChildren();for(let S of Object.values(s))S.style.display="none";if(!e||!t){this.sel.style.display="none",delete this.sel.dataset.ref,o.style.display="none",r.style.display="none";return}let a=this.host.ownerDocument,f=a.defaultView;this.sel.dataset.ref=t.ref,D(this.sel,{left:e.left-2,top:e.top-2,right:e.right+2,bottom:e.bottom+2});for(let S of t.others){let T=a.createElement("div");D(T,S),this.ghosts.appendChild(T)}this.tools.name.textContent=t.name,this.tools.parent.disabled=!t.chain.length,i.hidden=!t.move,l.hidden=!t.remove,this.tools.forward.hidden=this.tools.backward.hidden=!t.layers,this.tools.copy.hidden=!t.copy,this.tbnote.textContent=t.note??"",this.tbnote.style.display=t.note?"block":"none",o.style.display="flex";let x=o.offsetWidth,u=o.offsetHeight,d=e.top-u-6;if(d<2&&(d=e.top<2&&e.bottom>u+12?4:e.bottom+6),o.style.left=`${Math.max(2,Math.min(f.innerWidth-x-2,e.left))}px`,o.style.top=`${Math.max(2,Math.min(f.innerHeight-u-2,d))}px`,r.style.display!=="none"&&this.placeMenu(),!t.handles)return;let E=s.n.offsetWidth||24,w=e.right-e.left<40||e.bottom-e.top<40?E/2:0,y={w:e.left-w,c:(e.left+e.right)/2,e:e.right+w},L={n:e.top-w,c:(e.top+e.bottom)/2,s:e.bottom+w};for(let S of te){let T=S.includes("w")?y.w:S.includes("e")?y.e:y.c,A=S.includes("n")?L.n:S.includes("s")?L.s:L.c,v=s[S];v.style.display="flex",v.style.left=`${T-E/2}px`,v.style.top=`${A-E/2}px`}}toggleMenu(e=this.tools.menu.style.display==="none"){let{menu:t}=this.tools;if(!e||!this.view?.chain.length){t.style.display="none";return}let o=this.host.ownerDocument;t.replaceChildren(...this.view.chain.map((r,s)=>{let i=o.createElement("button");return i.textContent=r,i.dataset.level=String(s+1),i})),t.style.display="flex",this.placeMenu()}placeMenu(){let{menu:e,name:t}=this.tools,o=this.host.ownerDocument.defaultView,r=t.getBoundingClientRect();e.style.left=`${Math.max(2,Math.min(o.innerWidth-e.offsetWidth-2,r.left))}px`;let s=r.bottom+4;e.style.top=`${s+e.offsetHeight<o.innerHeight?s:Math.max(2,r.top-e.offsetHeight-4)}px`}showTag(e,t=0,o=0){if(!e){this.tag.style.display="none";return}let r=this.host.ownerDocument.defaultView;this.tag.textContent=e,this.tag.style.display="block";let s=this.tag.offsetWidth;this.tag.style.left=`${Math.max(4,Math.min(r.innerWidth-s-4,t+14))}px`,this.tag.style.top=`${Math.max(4,o-28)}px`}note(e,t){let o=this.host.ownerDocument.defaultView;this.noteEl.textContent=e,this.noteEl.style.display="block",this.noteEl.style.top=`${Math.max(8,Math.min(o.innerHeight-130,t+18))}px`,clearTimeout(this.noteTimer),this.noteTimer=setTimeout(()=>this.noteEl.style.display="none",3500)}draw(e){if(this.bar.style.display="none",this.box.style.display="none",this.refused.style.display="none",this.spots.replaceChildren(),this.grid.replaceChildren(),!e)return;let t=this.host.ownerDocument;for(let o of e.spots){let r=t.createElement("div");r.dataset.slot=o.key,D(r,o),this.spots.appendChild(r)}for(let o of e.grid??[]){let r=t.createElement("div");D(r,o),this.grid.appendChild(r)}e.bar&&D(this.bar,e.bar),e.box&&D(this.box,e.box),e.refused&&(D(this.refused,e.refused),this.refusedWords.textContent=e.refused.reason)}};var Wt="[data-mw-hover]{outline:2px dashed #ff2e88!important;outline-offset:1px!important;cursor:pointer!important}";function Ht(n){if(n==="transparent")return 0;let e=n.indexOf("/");return e>=0?parseFloat(n.slice(e+1)):n.startsWith("rgba(")?parseFloat(n.slice(5,-1).split(",")[3]):1}function zt(n,e){let t=[];for(;e;e=e.parentElement){let o=n.getComputedStyle(e).backgroundColor,r=Ht(o);if(r>0&&t.push(o),r>=1)return t}return t.push("rgb(255, 255, 255)"),t}var oe=n=>{let e=n;for(;e&&e.nodeType===1&&!e.hasAttribute("data-mw-el");)e=e.parentElement;return e&&e.nodeType===1?e:null};function Xt(n){let e=n.tagName.toLowerCase();return e==="a"?"Link":e==="img"?"Picture":/^h[1-6]$/.test(e)?"Heading":e==="button"?"Button":e==="input"||e==="select"||e==="textarea"?"Box to type in":["p","span","b","i","em","strong"].includes(e)?"Words":e==="ul"||e==="ol"?"List":e==="li"?"List item":"Box"}function ge(n,e){let t=n.closest("[data-mw-piece]"),o=t&&e[t.getAttribute("data-mw-kind")??""];return t===n&&o?o:Xt(n)+(o?` in ${o}`:"")}function Ze(n,e){let t=n.document,o=[];for(let l=oe(e);l&&(o.push({a:l.getAttribute("data-mw-el"),tag:l.tagName.toLowerCase(),text:(l.textContent??"").trim().slice(0,60),fg:n.getComputedStyle(l).color,bg:zt(n,l)}),!(o.length>12));l=oe(l.parentElement));if(!o.length)return o;let r=oe(e),s=n.getComputedStyle(r),i=l=>parseFloat(l)||0;return o[0].theme=t.documentElement.getAttribute("data-theme")==="dark"?"dark":"light",o[0].now={size:i(s.fontSize),weight:i(s.fontWeight),spacing:i(s.letterSpacing),lineHeight:s.lineHeight==="normal"?1.3:i(s.lineHeight)/(i(s.fontSize)||16),padX:i(s.paddingLeft),padY:i(s.paddingTop),radius:i(s.borderTopLeftRadius),opacity:i(s.opacity),color:s.color,background:s.backgroundColor,width:Math.round(r.getBoundingClientRect().width),pic:r.tagName==="IMG"||r.querySelector("img")||s.backgroundImage.includes("url(")?1:0},o}function Qe(n,e,t,o){let r=n.defaultView,s=n.createElement("style");s.setAttribute("data-mw-frame",""),s.textContent=Wt,n.head.append(s);let i=null,l=(a,f,x)=>{if(a===t.host){t.showTag(null);return}let u=o()?null:oe(a);u!==i&&(i?.removeAttribute("data-mw-hover"),i=u,i?.setAttribute("data-mw-hover","")),t.showTag(u?ge(u,e.names):null,f,x)};return n.addEventListener("mouseleave",()=>l(null,0,0)),r.addEventListener("submit",a=>{a.preventDefault(),a.stopImmediatePropagation()},!0),{hover:l}}function Je(n,e){for(let t of["contextmenu","copy","cut","dragstart"])n.addEventListener(t,o=>o.preventDefault(),!0);n.addEventListener("keydown",t=>{let o=t.key.toLowerCase();(t.ctrlKey||t.metaKey)&&(o==="z"||o==="y")&&(t.preventDefault(),e({key:t.key,ctrl:t.ctrlKey,meta:t.metaKey,shift:t.shiftKey}))},!0)}var be={w:160,wMax:480},tt=40,nt="data-mw-piece";function re(n){let e=n.getBoundingClientRect();return e.width<=0&&e.height<=0?null:{left:e.left,top:e.top,right:e.right,bottom:e.bottom}}var Yt=n=>n.length?n.reduce((e,t)=>({left:Math.min(e.left,t.left),top:Math.min(e.top,t.top),right:Math.max(e.right,t.right),bottom:Math.max(e.bottom,t.bottom)})):null;function xe(n){let e=0;for(let t=n.parentElement;t;t=t.parentElement)t.hasAttribute(nt)&&e++;return e}function Kt(n){let[e,t]=n.split("/");return{section:e,slot:t}}function ot(n,e){let t=[];for(let o of n){let r=o.getAttribute(nt);if(!r||!r.startsWith(e+"/"))continue;let s=re(o);s&&t.push({id:r.slice(e.length+1),rect:s,el:o})}return t}function ye(n,e,t,o,r){return{slot:Kt(n),component:e.component,rect:o,depth:r,takes:e.takes,template:e.template,mode:e.mode,axis:e.axis,pieces:[],...e.sizes?{sizes:e.sizes}:{}}}function et(n,e,t,o,r){let s=n&&n!=="none"?n.split(/\\s+/).map(a=>parseFloat(a)).filter(a=>Number.isFinite(a)):[],i=s.length?s:Array.from({length:Math.max(1,r)},()=>(t-o*(r-1))/Math.max(1,r)),l=e;return i.map(a=>{let f=[l,l+a];return l+=a+o,f})}function we(n,e,t,o){let r=re(n);if(!r)return null;let s=n.ownerDocument.defaultView.getComputedStyle(n),i=S=>parseFloat(S)||0,l=r.left+i(s.paddingLeft)+i(s.borderLeftWidth),a=r.top+i(s.paddingTop)+i(s.borderTopWidth),f=r.right-r.left-i(s.paddingLeft)-i(s.paddingRight),x=r.bottom-r.top-i(s.paddingTop)-i(s.paddingBottom),u=i(s.columnGap),d=i(s.rowGap),E=(t.cells??[]).reduce((S,T)=>Math.max(S,T.cell.r+T.cell.h-1),1),w=et(s.gridTemplateColumns,l,f,u,t.cols??12),y=et(s.gridTemplateRows,a,x,d,E);for(let S=0;S<2;S++){let T=y[y.length-1][1];y.push([T+d,T+d+tt])}let L=ye(e,t,o,{...r,bottom:Math.max(r.bottom,y[y.length-1][1])},xe(n));return L.pieces=ot([...n.children],e).map(({id:S,rect:T})=>({id:S,rect:T})),L.xs=w,L.ys=y,L.cells=t.cells??[],L}function se(n,e,t,o){let r=Math.max(1,(e-n-o*(t-1))/t);return Array.from({length:t},(s,i)=>[n+i*(r+o),n+i*(r+o)+r])}function Vt(n,e){if(e.mode!=="flow"||e.lined||!e.cells||!e.cols)return;let t=e.cells.reduce((o,r)=>Math.max(o,r.cell.r+r.cell.h-1),1);n.xs=se(n.rect.left,n.rect.right,e.cols,8),n.ys=Ut(n,e.cells,t);for(let o=0;o<2;o++){let r=n.ys[n.ys.length-1][1];n.ys.push([r+6,r+6+tt])}n.cells=e.cells}function Ut(n,e,t){let o=Array(t+2).fill(void 0),r=Array(t+2).fill(void 0);for(let l of n.pieces){let a=e.find(x=>x.id===l.id)?.cell;if(!a)continue;o[a.r]=Math.min(o[a.r]??1/0,l.rect.top);let f=a.r+a.h-1;r[f]=Math.max(r[f]??-1/0,l.rect.bottom)}let s=se(n.rect.top,n.rect.bottom,t,6),i=[];for(let l=1;l<=t;l++){let a=i[l-2]?.[1]??n.rect.top-6,f=Math.max(o[l]??s[l-1][0],a+1),x=r[l]??(o[l+1]!==void 0?o[l+1]-6:s[l-1][1]);x<=f&&(x=f+8),i.push([f,x])}return i}function Se(n,e){let t=[],o=n.createTreeWalker(n.body??n.documentElement,128);for(let r=o.nextNode();r;r=o.nextNode()){let s=/^mw-slot (\\w+\\/[\\w-]+)$/.exec(r.data.trim()),i=s&&e.slots[s[1]];if(!s||!i)continue;let l=s[1],a=[];for(let d=r.nextSibling;d&&!(d.nodeType===8&&d.data.trim()==="/mw-slot");d=d.nextSibling)d.nodeType===1&&a.push(d);let f=ot(a,l),x=Yt(f.map(d=>d.rect));if(!x)continue;let u=ye(l,i,e,x,xe(r));u.pieces=f.map(({id:d,rect:E})=>({id:d,rect:E})),Vt(u,i),t.push(u)}for(let r of n.querySelectorAll("[data-mw-grid]")){let s=r.getAttribute("data-mw-grid"),i=e.slots[s],l=i&&we(r,s,i,e);l&&t.push(l)}for(let r of n.querySelectorAll("mw-drop[data-mw-slot]")){let s=r.getAttribute("data-mw-slot"),i=e.slots[s];if(!i)continue;let l=r.getBoundingClientRect();if(!l.left&&!l.top&&!l.width&&!l.height&&!r.offsetParent)continue;let a=r.parentElement;for(;a&&n.defaultView.getComputedStyle(a).display==="contents";)a=a.parentElement;let f=a?a.getBoundingClientRect().right-l.left:be.w,x=Math.max(be.w,Math.min(be.wMax,f)),u=ye(s,i,e,{left:l.left,top:l.top,right:l.left+x,bottom:l.top+We},xe(r));i.mode==="flow"&&!i.lined&&i.cols&&(u.xs=se(u.rect.left,u.rect.right,i.cols,8),u.ys=[[u.rect.top,u.rect.bottom]],u.cells=[]),u.empty=!0,t.push(u)}return jt(t.filter(r=>r.empty)),t}function jt(n){let e=new Set;for(let t of n){if(e.has(t))continue;let o=n.filter(l=>Math.abs(l.rect.left-t.rect.left)<1&&Math.abs(l.rect.top-t.rect.top)<1);if(o.forEach(l=>e.add(l)),o.length<2)continue;let{left:r,right:s}=t.rect,i=(s-r-4*(o.length-1))/o.length;o.forEach((l,a)=>{l.rect={...l.rect,left:r+a*(i+4),right:r+a*(i+4)+i},l.xs&&(l.xs=se(l.rect.left,l.rect.right,l.xs.length,8))})}}var rt=["data-mw-piece","data-mw-el"];function qt(n,e){for(let t=e;t;t=t.parentElement){let o=n.getComputedStyle(t).position;if(o==="fixed"||o==="sticky")return!0}return!1}function Zt(n,e,t,o){let r=0;for(let s of n.querySelectorAll(`[${e}]`)){if(s===o)return r;s.getAttribute(e)===t&&r++}return 0}function Qt(n){let e=n.defaultView,t=e.scrollY;for(let o of[.15,.3,.5]){let r=n.elementFromPoint(e.innerWidth/2,e.innerHeight*o);for(;r&&!rt.some(l=>r.hasAttribute(l));)r=r.parentElement;if(!r||qt(e,r))continue;let s=rt.find(l=>r.hasAttribute(l)),i=r.getAttribute(s);return{value:`${s==="data-mw-piece"?"p":"e"}:${i}#${Zt(n,s,i,r)}`,offset:r.getBoundingClientRect().top,top:t}}return{value:null,offset:0,top:t}}function Jt(n,e){for(let t=e.parentElement;t&&t!==t.ownerDocument.body&&t!==t.ownerDocument.documentElement;t=t.parentElement){let o=n.getComputedStyle(t).overflowY;if((o==="auto"||o==="scroll")&&t.scrollHeight>t.clientHeight)return t}return null}function st(n,e){if(!e)return;let t=n.defaultView,o=e.value&&/^([pe]):(.+)#(\\d+)$/.exec(e.value);if(o){let r=o[1]==="p"?"data-mw-piece":"data-mw-el",s=[...n.querySelectorAll(`[${r}]`)].filter(i=>i.getAttribute(r)===o[2])[Number(o[3])];if(s){let i=s.getBoundingClientRect().top-e.offset,l=Jt(t,s);l?l.scrollTop+=i:t.scrollBy(0,i);return}}t.scrollTo(0,e.top)}function it(n,e){let t;n.addEventListener("scroll",()=>{clearTimeout(t),t=setTimeout(()=>e(Qt(n)),100)},!0)}var ie=n=>n?"address"in n?`a:${n.address}`:`p:${n.piece.section}/${n.piece.slot}/${n.piece.id}`:"",le=(n,e)=>ie(n)===ie(e);function lt(n,e){let t=e;for(let o=0;t&&o<64;o++){if(n.exists(t)&&!n.locked(t))return t;t=n.parent(t)}return null}function ct(n,e,t){let o=n.children(e?n.parent(e):null).filter(s=>!n.locked(s));if(!o.length)return e;if(!e)return t===1?o[0]:o[o.length-1];let r=o.findIndex(s=>le(s,e));return r<0?o[0]:o[(r+t+o.length)%o.length]}function Ee(n,e,t){let o=n.selected&&t.exists(n.selected)?n.selected:null;switch(e.t){case"click":return{selected:lt(t,e.target)};case"background":return{selected:null};case"escape":return{selected:o?lt(t,t.parent(o)):null};case"tab":return{selected:ct(t,o,1)};case"shiftTab":return{selected:ct(t,o,-1)};case"enter":return o?{selected:t.children(o).find(s=>!t.locked(s))??o}:{selected:null};case"redraw":return{selected:o}}}var ke="[data-mw-el],[data-mw-piece]";function P(n){let e=n&&/^(\\w+)\\/([\\w-]+)\\/([\\w-]+(?:~\\d{1,2})?)$/.exec(n);return e?{section:e[1],slot:e[2],id:e[3]}:null}var en=n=>`${n.section}/${n.slot}/${n.id}`;function Re(n){return(n&&n.nodeType===1?n:n?.parentElement??null)?.closest?.(ke)??null}function B(n){let e=P(n.getAttribute("data-mw-piece"));return e?{piece:e}:{address:n.getAttribute("data-mw-el")}}function z(n,e){let[t,o]="piece"in e?["data-mw-piece",en(e.piece)]:["data-mw-el",e.address];return[...n.querySelectorAll(`[${t}]`)].filter(r=>r.getAttribute(t)===o&&!("address"in e&&r.hasAttribute("data-mw-piece")))}function _(n){let e=n.getBoundingClientRect();if(e.width>0||e.height>0)return{left:e.left,top:e.top,right:e.right,bottom:e.bottom};let t=null;for(let o of n.children){let r=_(o);r&&(t=t?{left:Math.min(t.left,r.left),top:Math.min(t.top,r.top),right:Math.max(t.right,r.right),bottom:Math.max(t.bottom,r.bottom)}:r)}return t}function K(n,e){return e.find(t=>{let o=_(t);return o&&o.bottom>0&&o.top<n.innerHeight})??e[0]??null}function N(n){return n.parentElement?.closest(ke)??null}var ce=n=>n.hasAttribute("data-mw-lock");function at(n,e){let t=n.defaultView,o=s=>{let i=z(n,s),l=e();if(l){let a=i.find(f=>f===l||f.contains(l)||l.contains(f));if(a)return a}return K(t,i)},r=s=>{let i=s??n.body;return i?[...i.querySelectorAll(ke)].filter(l=>N(l)===s&&_(l)).map(B):[]};return{parent:s=>{let i=o(s),l=i&&N(i);return l?B(l):null},children:s=>r(s?o(s):null),exists:s=>{let i=o(s);return!!i&&!!_(i)},locked:s=>{let i=o(s);return!i||ce(i)}}}var Te=-2,tn=1500,nn=4;function on(n){let e=n.__MW;if(!e)return;let t=e,o=n.document,r=c=>n.parent.postMessage({...c,gen:t.gen},"*"),s=t.mode==="edit",i=new ne(o),l=!1,a=new ee({scene:()=>Se(o,t),scope:()=>t.scope,send:c=>r(c),draw:c=>{i.draw(c),c?(o.documentElement.setAttribute("data-mw-dragging",""),l=!0,E&&(A(E,!1),E=null),i.showSelection(null)):(o.documentElement.removeAttribute("data-mw-dragging"),ae())}}),f=()=>a.state==="dragging";a.listen(n),Je(o,c=>r({t:"key",...c})),qe(o,c=>r({t:"go",page:c}),(c,p)=>i.note(c,p));let x=Qe(o,t,i,f),u=null,d=null,E=null,w=at(o,()=>d),y=c=>c?.closest("[data-mw-piece]")??null,L=c=>c.parentElement?.hasAttribute("data-mw-grid")?c.parentElement:null,S=c=>ge(c,t.names),T=(c=!1)=>{if(!u||!d){r({t:"select",ref:null,chain:[]});return}let p=Ze(n,d);if(!p.length)return;let h=P(y(d)?.getAttribute("data-mw-piece")??null);r({t:"select",ref:u,chain:p,...h?{piece:h}:{},...c?{open:!0}:{}})};function A(c,p=!0){let h=c?B(c):null,m=!le(h,u)||c!==d;u=h,d=c,i.toggleMenu(!1),ae(),p&&m&&T()}function v(c){let p=Ee({selected:u},c,w).selected;if(!p)return A(null);let h=z(o,p),m=d?h.find(g=>g.contains(d)||d.contains(g)):void 0;A(m??K(n,h))}function ae(){if(f())return;let c=d&&d.isConnected?_(d):null;if(!d||!c){i.showSelection(null);return}let p=y(d),h=p===d,m=z(o,B(d)).filter(k=>k!==d).map(_).filter(k=>!!k),g=[];for(let k=N(d);k&&g.length<12;k=N(k))!ce(k)&&_(k)&&g.push(S(k));let b=[];p&&!h&&b.push(`Moves the ${S(p)}`),m.length&&b.push(`Changes every one (${m.length+1})`),i.showSelection(c,{name:S(d),chain:g,move:s&&!!p&&!!pe(p,c.left,c.top),remove:s&&!!p,handles:s&&h&&!!Ae(p,"se"),layers:s&&!!p&&!!L(p),copy:s&&!!p,...b.length?{note:b.join(" \\xB7 ")}:{},others:m,ref:ie(u)})}let Le=(c,p,h)=>{let m=`${p.section}/${p.slot}`,g=L(c);return g?we(g,m,h,t):Se(o,t).find(b=>b.xs&&`${b.slot.section}/${b.slot.slot}`===m&&b.pieces.some(k=>k.id===p.id))??null},pe=(c,p,h)=>{let m=P(c.getAttribute("data-mw-piece")),g=m&&t.slots[`${m.section}/${m.slot}`];if(!m||!g)return null;let b=c.getAttribute("data-mw-kind")??m.id,k=re(c),C={kind:"move",piece:m,info:{piece:m,component:g.component,kind:b,own:!V.test(m.id),...g.pieceBlocks?.[m.id]?{block:g.pieceBlocks[m.id]}:{},...k?{self:[k]}:{}}},M=g.cells?.find(O=>O.id===m.id)?.cell,$=M&&Le(c,m,g);return M&&$?.xs&&$.ys&&(C.info.size={w:M.w,h:M.h},C.info.grab=[Math.max(0,Math.min(M.w-1,Y($.xs,p)-M.c)),Math.max(0,Math.min(M.h-1,Y($.ys,h)-M.r))]),C},Ae=(c,p)=>{let h=P(c.getAttribute("data-mw-piece")),m=h&&t.slots[`${h.section}/${h.slot}`],g=m?.cells?.find(k=>k.id===h.id)?.cell,b=h&&m&&g&&Le(c,h,m);return b&&b.xs&&b.ys?{kind:"resize",piece:h,cell:g,edge:p,xs:b.xs,ys:b.ys.slice(0,-1)}:null},de=(c,p,h)=>{if(!p||!a.press(c.pointerId,c.clientX,c.clientY,p))return!1;c.preventDefault(),n.focus();try{h?.setPointerCapture(c.pointerId)}catch{}return!0},ve=()=>{let c=P(y(d)?.getAttribute("data-mw-piece")??null);!s||!c||(r({t:"remove",piece:c}),A(null,!1))};if(s){let{move:c,trash:p,handles:h}=i.tools;c.addEventListener("pointerdown",g=>{let b=y(d);g.button===0&&b&&de(g,pe(b,g.clientX,g.clientY),c)});for(let g of te)h[g].addEventListener("pointerdown",b=>{let k=y(d);b.button===0&&k&&k===d&&de(b,Ae(k,g),h[g])});for(let g of[c,...Object.values(h)])g.addEventListener("lostpointercapture",b=>a.lost(b.pointerId));p.addEventListener("click",()=>ve());let m=g=>{let b=P(y(d)?.getAttribute("data-mw-piece")??null);b&&r({t:"layer",piece:b,to:g})};i.tools.copy.addEventListener("click",()=>Me()),i.tools.forward.addEventListener("click",()=>m("forward")),i.tools.backward.addEventListener("click",()=>m("backward")),o.addEventListener("pointerdown",g=>{if(g.button!==0||g.target===i.host||a.state!=="idle")return;let b=Re(g.target);if(!b)return;let k=d&&(d===b||d.contains(b))?y(d):null,C=k??y(b);C&&(E=k?null:C,de(g,pe(C,g.clientX,g.clientY),null)||(E=null))},!0)}let ue={x:0,y:0};o.addEventListener("pointerdown",c=>ue={x:c.clientX,y:c.clientY},!0),n.addEventListener("click",c=>{if(c.target===i.host){l=!1;return}if(c.preventDefault(),c.stopImmediatePropagation(),E=null,l){l=!1;return}if(Math.hypot(c.clientX-ue.x,c.clientY-ue.y)>nn)return;let p=Re(c.target);if(!p)return v({t:"background"});let h=Ee({selected:u},{t:"click",target:B(p)},w).selected,m=p;for(;m&&h&&!le(B(m),h);)m=N(m);A(h?m:null)},!0);let{name:pt,parent:dt,settings:ut,menu:ft}=i.tools;pt.addEventListener("click",()=>i.toggleMenu()),dt.addEventListener("click",()=>v({t:"escape"})),ut.addEventListener("click",()=>T(!0)),ft.addEventListener("click",c=>{let p=Number(c.composedPath()[0]?.dataset?.level??0),h=d;for(let m=0;h&&m<p;)h=N(h),h&&!ce(h)&&_(h)&&m++;h&&A(h)}),n.addEventListener("keydown",c=>{if(a.state!=="idle")return;let p=c.key;if(p==="Escape"&&u)v({t:"escape"});else if(p==="Tab"&&u)v({t:c.shiftKey?"shiftTab":"tab"});else if(p==="Enter"&&u)v({t:"enter"});else if((p==="Delete"||p==="Backspace")&&u&&s)ve();else if(p.toLowerCase()==="d"&&(c.ctrlKey||c.metaKey)&&u&&s)Me();else if(p.startsWith("Arrow")&&u&&s)mt(p,c.shiftKey);else return;c.preventDefault(),c.stopImmediatePropagation()},!0);function Me(){let c=P(y(d)?.getAttribute("data-mw-piece")??null);c&&r({t:"copy",piece:c})}function mt(c,p){let h=y(d),m=P(h?.getAttribute("data-mw-piece")??null),g=m&&t.slots[`${m.section}/${m.slot}`],b=g?.cells?.find(O=>O.id===m.id)?.cell;if(!m||!g||!b||!g.cols)return;let k=c==="ArrowLeft"?-1:c==="ArrowRight"?1:0,C=c==="ArrowUp"?-1:c==="ArrowDown"?1:0;if(p){let O=b.w+k,_e=b.h+C;O>=1&&_e>=1&&b.c+O-1<=g.cols&&r({t:"resize",piece:m,c:b.c,r:b.r,w:O,h:_e});return}let M=b.c+k,$=b.r+C;M<1||$<1||M+b.w-1>g.cols||r({t:"drop",piece:m,target:{kind:"cell",slot:{section:m.section,slot:m.slot},cell:{...b,c:M,r:$}}})}let fe=0,Ce=()=>{fe||(fe=n.requestAnimationFrame(()=>{fe=0,a.state==="idle"&&ae()}))};n.addEventListener("scroll",Ce,!0),n.addEventListener("resize",Ce),o.addEventListener("pointermove",c=>x.hover(c.target,c.clientX,c.clientY),!0);let X=null,ht=c=>{let p=c.block?{block:c.block}:{};if(!c.piece)return{kind:"add",info:{kind:c.kind,own:c.own,...p}};let h=t.slots[`${c.piece.section}/${c.piece.slot}`],m=h?.pieceBlocks?.[c.piece.id];return h?{kind:"move",piece:c.piece,info:{piece:c.piece,component:h.component,kind:c.kind,own:c.own,...m?{block:m}:p}}:null};n.addEventListener("message",c=>{if(c.source!==n.parent)return;let p=Ne(c.data,t.gen);if(p){if(p.t==="select")A(p.ref?K(n,z(o,p.ref)):null,!1);else if(p.t==="step")v({t:"escape"});else if(p.t==="find")r({t:"found",count:Ue(o,p.hex,p.kind)});else if(p.t==="armAdd")X=s?{kind:p.kind,own:p.own,...p.block?{block:p.block}:{},...p.piece?{piece:p.piece}:{}}:null;else if(p.t==="pointer")if(p.phase==="cancel")X=null,a.cancel();else if(a.state==="idle"&&X&&p.phase==="move"){let h=ht(X);h&&a.press(Te,p.x,p.y,h,!0)}else p.phase==="move"?a.move(Te,p.x,p.y):(X=null,a.release(Te,p.x,p.y))}}),it(o,c=>r({t:"scroll",anchor:c})),new Promise(c=>o.readyState==="complete"?c():n.addEventListener("load",()=>c())).then(()=>Promise.race([o.fonts?.ready??Promise.resolve(),new Promise(c=>setTimeout(c,tn))])).then(()=>{if(st(o,t.scroll),t.selected){let c=K(n,z(o,t.selected));c&&_(c)?A(c,!1):r({t:"select",ref:null,chain:[]})}r({t:"ready"})})}on(window);})();\n'),h),ji(),t.textContent=""}catch(o){console.error(o),t.textContent="The preview didn't load. Please refresh the page and try again."}Ru?.draw();for(let o of document.querySelectorAll("[data-page]"))o.setAttribute("aria-pressed",String(o.dataset.page===j.page));for(let o of document.querySelectorAll("[data-theme-pick]"))o.setAttribute("aria-pressed",String(o.dataset.themePick===j.theme));for(let o of document.querySelectorAll("[data-viewer]"))o.setAttribute("aria-pressed",String(o.dataset.viewer===j.viewer));for(let o of document.querySelectorAll("[data-width]"))o.setAttribute("aria-pressed",String(o.dataset.width===j.width))}var Mu={desktop:1280,tablet:768,phone:375};function ji(){let e=te("pv-fit"),t=te("pv-zoom"),o=e.parentElement,n=parseFloat(getComputedStyle(o).paddingLeft)+parseFloat(getComputedStyle(o).paddingRight),r=Math.max(200,o.clientWidth-n),i=j.width==="desktop"?Math.max(r,Mu.desktop):Mu[j.width],s=r<i,a=s&&!j.zoom?r/i:1,l=Math.round(innerHeight*(Ui.matches?.42:.8));for(let c of Eo.all())c.style.width=`${i}px`,c.style.height=`${Math.round(l/a)}px`,c.style.transform=a<1?`scale(${a})`:"";e.style.width=`${Math.min(r,i*a)}px`,e.style.height=`${l}px`,e.classList.toggle("pv-zoomed",s&&j.zoom),t.hidden=!s,t.setAttribute("aria-pressed",String(j.zoom)),t.textContent=j.zoom?"Fit to screen":"Zoom in"}var Tu,F0=()=>{clearTimeout(Tu),Tu=setTimeout(()=>{po()},180)};async function B0(){let[e,t,o,n]=await Promise.all([$o("specs.json"),$o("parts.json"),$o("fonts.json"),$o("library.json")]);uo=n,Dn=e,Eo=new Di(te("pv-fit"),te("pv-frame"),$0,Lu);let r=te("pv-spec");for(let C of e)r.append(Object.assign(document.createElement("option"),{value:C.id,textContent:C.name}));e.length===1&&(r.hidden=!0,r.previousElementSibling?.removeAttribute("for"),Object.assign(te("pv-base"),{hidden:!1,textContent:e[0].name})),j.spec=e[0].id,e[0].spec.tokens.themes.defaultTheme==="dark"&&(j.theme="dark");let i=tu(te("pv-tune"),{parts:t,lib:uo,dispatch(C){Qt=null;let w=Bt().dispatch(C);return w.ok&&w.notes.length&&rt(w.notes.join(". ")+"."),w},fonts:o.groups,spec:ho,theme:()=>{let C=ho().tokens.themes;return C[j.theme]||(j.theme=C.light?"light":"dark"),j.theme},change(C,w){Qt=null,Bt().look("panel",C),w?i.redraw():i.refresh(),F0()},fieldRoles:()=>xa,picked:()=>j.selected,splitParts:C=>A0(C).map(w=>Xt[w]),splitPiece:C=>{let w=zu(C);if(!w)return;Ar();let H=Bt().dispatch({t:"split",piece:w});H.ok||(rt(H.reason),i.redraw())},pick(C){if(!C){Ar(),Eo.post({t:"select",ref:null}),i.redraw();return}let w=j.selected;if(w?.address===C){i.redraw();return}let H=w?w.parents.findIndex(U=>U.address===C):-1;w&&H>=0?j.selected={address:C,name:w.parents[H].name,parents:w.parents.slice(H+1),now:{...w.now,padX:0,padY:0,radius:0,color:"",background:""},seen:w.parents[H].seen,phone:w.phone}:j.selected={address:C,name:Fu(C),parents:[],now:{size:0,weight:0,spacing:0,lineHeight:0,padX:0,padY:0,radius:0,opacity:0,color:"",background:"",width:0},phone:j.width==="phone"},j.selectedRef={address:C},Eo.post({t:"select",ref:{address:C}}),i.redraw()},showColor(C,w){Qt={hex:C,kind:w,pages:["index","topic","profile","forum","members"].filter(H=>H!==j.page)},Lu()},showPage(C){j.page!==C&&(j.page=C,j.scroll=null,po())},reset(){fa()}});qi=()=>i.redraw(),Ru=new Ni(te("pv-add"),te("pv-drawer"),{spec:ho,lib:()=>uo,page:()=>j.page,phone:()=>j.width==="phone"||Ui.matches,stage:()=>Eo,componentName:(C,w)=>C==="wrapper"?"Header and menu":Iu[C.split(":")[1]??""]??ia[w],arm:(C,w)=>Bn=C?{entry:C,...w?{block:w}:{}}:null}),fa=()=>{let C=be.spec??(Dn.find(w=>w.id===j.spec)??Dn[0]).spec;Bt().load(C),Hi()},te("pv-back").addEventListener("click",()=>fa()),addEventListener("keydown",C=>{C.key==="Escape"&&j.selected&&!C.target?.closest?.("input, textarea, wa-select, wa-dialog, .cp-panel")&&Eo.post({t:"step",key:"Escape"})});let s=()=>i.redraw();be.member=await mu();let a=new URLSearchParams(location.search).get("skin"),l=yu();if(be.member){await va().catch(()=>{});let C=a??l?.savedId;if(C&&be.list.some(w=>w.id===C)){await Su(C,s);let w=l&&l.savedId===C?ba(l.spec):null;l&&w&&(Bt().load(w),te("pv-name").value=l.name,rt("Your unsaved changes are back. Press Save changes to keep them."))}}let c=!be.id&&l&&!l.savedId&&Dn.some(C=>C.id===l.base)?ba(l.spec):null;l&&c&&(j.spec=l.base,r.value=l.base,Bt().load(c,!0),te("pv-name").value=l.name,rt(be.member?"Your unsaved changes are back. Press Save to keep them.":"Your changes from last time are back.")),Wi(),te("pv-name").addEventListener("input",wa),te("pv-save").addEventListener("click",()=>{Cu(!1)}),te("pv-save-new").addEventListener("click",()=>{Cu(!0)}),te("pv-saved").addEventListener("change",C=>{let w=C.target.value;w&&Su(w,s)}),te("pv-delete").addEventListener("click",async()=>{let C=te("pv-name").value||"this skin";if(!(!be.id||!confirm(`Delete ${C}? This can't be undone.`))){try{await wu(be.id),be.id="",be.spec=null,history.replaceState(null,"",location.pathname),await va(),wa(),rt(`Deleted ${C}. What's on screen stays until you leave or press Undo all changes.`)}catch(w){rt(w.message)}Wi()}}),te("pv-zoom").addEventListener("click",()=>{j.zoom=!j.zoom,ji()}),new ResizeObserver(()=>ji()).observe(te("pv-fit").parentElement);let d=()=>ji();Ui.addEventListener("change",d),d();let p="musewith-preview-a11y",u={};try{u=JSON.parse(localStorage.getItem(p)??"{}")??{}}catch{u={}}u.calm===void 0&&matchMedia("(prefers-reduced-motion: reduce)").matches&&(u.calm=!0);let f=te("pv-a11y-btn"),h=te("pv-a11y-menu");for(let C of h.querySelectorAll("input[data-a11y]")){let w=C.dataset.a11y;C.checked=!!u[w],document.body.classList.toggle(`pv-${w}`,C.checked),C.addEventListener("change",()=>{u[w]=C.checked,document.body.classList.toggle(`pv-${w}`,C.checked);try{localStorage.setItem(p,JSON.stringify(u))}catch{}})}let b=C=>{h.hidden=!C,f.setAttribute("aria-expanded",String(C))};f.addEventListener("click",()=>{b(h.hasAttribute("hidden")),h.hidden||h.querySelector("input")?.focus()}),h.addEventListener("keydown",C=>{C.key==="Escape"&&(b(!1),f.focus())}),addEventListener("pointerdown",C=>{!h.hidden&&!C.target.closest?.(".pv-a11y")&&b(!1)});let M="musewith-preview-tips";try{te("pv-tips").hidden=localStorage.getItem(M)==="seen"}catch{te("pv-tips").hidden=!1}te("pv-tips-ok").addEventListener("click",()=>{te("pv-tips").hidden=!0;try{localStorage.setItem(M,"seen")}catch{}});let S=C=>C?Bt().undo():Bt().redo();te("pv-undo").addEventListener("click",()=>S(!0)),te("pv-redo").addEventListener("click",()=>S(!1));let O=C=>{if(!(C.ctrlKey||C.metaKey))return!1;let w=C.key.toLowerCase();if(w==="z")S(!C.shiftKey);else if(w==="y")S(!1);else return!1;return!0};addEventListener("keydown",C=>{let w=C.target;w&&(w.closest("input, textarea, [contenteditable]")||w.tagName==="WA-INPUT")||O(C)&&C.preventDefault()}),_u=O,ka(),Ou=()=>{if(i.redraw(),te("pv-tune").scrollTo({top:0}),document.body.classList.contains("pv-keys")){let C=document.querySelector(".tune-inspect h3");C&&(C.tabIndex=-1,C.focus())}},r.addEventListener("change",()=>{j.spec=r.value,j.scroll=null,i.redraw(),po()}),document.addEventListener("click",C=>{let w=C.target.closest(".pv-tools button, .pv-framebar button");if(w){if(w.dataset.page)j.page=w.dataset.page,j.scroll=null;else if(w.dataset.themePick)j.theme=w.dataset.themePick;else if(w.dataset.viewer)j.viewer=w.dataset.viewer;else if(w.dataset.width)j.width=w.dataset.width,j.zoom=!1;else return;i.redraw(),po()}}),await po(),i.redraw()}B0();})();
