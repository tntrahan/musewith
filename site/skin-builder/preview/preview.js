"use strict";(()=>{function Lr(e){let t=/^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(e);if(!t)throw new Error(`Not a 6-digit hex color: ${e}`);return{r:parseInt(t[1],16),g:parseInt(t[2],16),b:parseInt(t[3],16)}}function sn(e){let t=e/255;return t<=.04045?t/12.92:Math.pow((t+.055)/1.055,2.4)}function ji(e){let{r:t,g:o,b:n}=Lr(e);return .2126*sn(t)+.7152*sn(o)+.0722*sn(n)}function He(e,t){let o=ji(e),n=ji(t),[r,i]=o>=n?[o,n]:[n,o];return(r+.05)/(i+.05)}function an(e){let{r:t,g:o,b:n}=Lr(e),r=sn(t),i=sn(o),s=sn(n),a=(r*.4124+i*.3576+s*.1805)/.95047,l=r*.2126+i*.7152+s*.0722,c=(r*.0193+i*.1192+s*.9505)/1.08883,d=b=>b>.008856?Math.cbrt(b):7.787*b+16/116,p=d(a),u=d(l),h=d(c);return{l:116*u-16,a:500*(p-u),b:200*(u-h)}}function va({r:e,g:t,b:o}){let n=r=>Math.round(Math.max(0,Math.min(255,r))).toString(16).padStart(2,"0");return`#${n(e)}${n(t)}${n(o)}`}function mo(e,t,o){let n=Lr(e),r=Lr(t);return va({r:n.r+(r.r-n.r)*o,g:n.g+(r.g-n.g)*o,b:n.b+(r.b-n.b)*o})}function ln(e,t,o=4.5){let r=t.every(i=>ji(i)<.18)?"#ffffff":"#000000";for(let i=0;i<=100;i++){let s=mo(e,r,i/100);if(t.every(a=>He(s,a)>=o))return s}return r}function $o(e,t,o,n=4.5){for(let r=0;r<=100;r++){let i=mo(e,o,r/100);if(t.every(s=>He(i,s)>=n))return i}return null}function Er(e){let t=(e.l+16)/116,o=t+e.a/500,n=t-e.b/200,r=u=>u**3>.008856?u**3:(u-16/116)/7.787,i=r(o)*.95047,s=r(t),a=r(n)*1.08883,l=[i*3.2406+s*-1.5372+a*-.4986,i*-.9689+s*1.8758+a*.0415,i*.0557+s*-.204+a*1.057],[c,d,p]=l.map(u=>{let h=Math.max(0,Math.min(1,u));return 255*(h<=.0031308?12.92*h:1.055*h**(1/2.4)-.055)});return va({r:c,g:d,b:p})}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ya=class extends Event{constructor(e){super("wa-tab-hide",{bubbles:!0,cancelable:!1,composed:!0}),this.detail=e}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var xa=class extends Event{constructor(e){super("wa-tab-show",{bubbles:!0,cancelable:!1,composed:!0}),this.detail=e}};/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var $r=globalThis,Ar=$r.ShadowRoot&&($r.ShadyCSS===void 0||$r.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Ui=Symbol(),ka=new WeakMap,Bn=class{constructor(t,o,n){if(this._$cssResult$=!0,n!==Ui)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=o}get styleSheet(){let t=this.o,o=this.t;if(Ar&&t===void 0){let n=o!==void 0&&o.length===1;n&&(t=ka.get(o)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),n&&ka.set(o,t))}return t}toString(){return this.cssText}},Sa=e=>new Bn(typeof e=="string"?e:e+"",void 0,Ui),re=(e,...t)=>{let o=e.length===1?e[0]:t.reduce((n,r,i)=>n+(s=>{if(s._$cssResult$===!0)return s.cssText;if(typeof s=="number")return s;throw Error("Value passed to 'css' function must be a 'css' function result: "+s+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(r)+e[i+1],e[0]);return new Bn(o,e,Ui)},Ca=(e,t)=>{if(Ar)e.adoptedStyleSheets=t.map(o=>o instanceof CSSStyleSheet?o:o.styleSheet);else for(let o of t){let n=document.createElement("style"),r=$r.litNonce;r!==void 0&&n.setAttribute("nonce",r),n.textContent=o.cssText,e.appendChild(n)}},Wi=Ar?e=>e:e=>e instanceof CSSStyleSheet?(t=>{let o="";for(let n of t.cssRules)o+=n.cssText;return Sa(o)})(e):e;/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var{is:Iu,defineProperty:Fu,getOwnPropertyDescriptor:Du,getOwnPropertyNames:Bu,getOwnPropertySymbols:Nu,getPrototypeOf:Hu}=Object,Mr=globalThis,La=Mr.trustedTypes,Vu=La?La.emptyScript:"",ju=Mr.reactiveElementPolyfillSupport,Nn=(e,t)=>e,Hn={toAttribute(e,t){switch(t){case Boolean:e=e?Vu:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,t){let o=e;switch(t){case Boolean:o=e!==null;break;case Number:o=e===null?null:Number(e);break;case Object:case Array:try{o=JSON.parse(e)}catch{o=null}}return o}},Tr=(e,t)=>!Iu(e,t),Ea={attribute:!0,type:String,converter:Hn,reflect:!1,useDefault:!1,hasChanged:Tr};Symbol.metadata??=Symbol("metadata"),Mr.litPropertyMetadata??=new WeakMap;var eo=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,o=Ea){if(o.state&&(o.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((o=Object.create(o)).wrapped=!0),this.elementProperties.set(t,o),!o.noAccessor){let n=Symbol(),r=this.getPropertyDescriptor(t,n,o);r!==void 0&&Fu(this.prototype,t,r)}}static getPropertyDescriptor(t,o,n){let{get:r,set:i}=Du(this.prototype,t)??{get(){return this[o]},set(s){this[o]=s}};return{get:r,set(s){let a=r?.call(this);i?.call(this,s),this.requestUpdate(t,a,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??Ea}static _$Ei(){if(this.hasOwnProperty(Nn("elementProperties")))return;let t=Hu(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(Nn("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(Nn("properties"))){let o=this.properties,n=[...Bu(o),...Nu(o)];for(let r of n)this.createProperty(r,o[r])}let t=this[Symbol.metadata];if(t!==null){let o=litPropertyMetadata.get(t);if(o!==void 0)for(let[n,r]of o)this.elementProperties.set(n,r)}this._$Eh=new Map;for(let[o,n]of this.elementProperties){let r=this._$Eu(o,n);r!==void 0&&this._$Eh.set(r,o)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){let o=[];if(Array.isArray(t)){let n=new Set(t.flat(1/0).reverse());for(let r of n)o.unshift(Wi(r))}else t!==void 0&&o.push(Wi(t));return o}static _$Eu(t,o){let n=o.attribute;return n===!1?void 0:typeof n=="string"?n:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),this.renderRoot!==void 0&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){let t=new Map,o=this.constructor.elementProperties;for(let n of o.keys())this.hasOwnProperty(n)&&(t.set(n,this[n]),delete this[n]);t.size>0&&(this._$Ep=t)}createRenderRoot(){let t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Ca(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,o,n){this._$AK(t,n)}_$ET(t,o){let n=this.constructor.elementProperties.get(t),r=this.constructor._$Eu(t,n);if(r!==void 0&&n.reflect===!0){let i=(n.converter?.toAttribute!==void 0?n.converter:Hn).toAttribute(o,n.type);this._$Em=t,i==null?this.removeAttribute(r):this.setAttribute(r,i),this._$Em=null}}_$AK(t,o){let n=this.constructor,r=n._$Eh.get(t);if(r!==void 0&&this._$Em!==r){let i=n.getPropertyOptions(r),s=typeof i.converter=="function"?{fromAttribute:i.converter}:i.converter?.fromAttribute!==void 0?i.converter:Hn;this._$Em=r;let a=s.fromAttribute(o,i.type);this[r]=a??this._$Ej?.get(r)??a,this._$Em=null}}requestUpdate(t,o,n,r=!1,i){if(t!==void 0){let s=this.constructor;if(r===!1&&(i=this[t]),n??=s.getPropertyOptions(t),!((n.hasChanged??Tr)(i,o)||n.useDefault&&n.reflect&&i===this._$Ej?.get(t)&&!this.hasAttribute(s._$Eu(t,n))))return;this.C(t,o,n)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(t,o,{useDefault:n,reflect:r,wrapped:i},s){n&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,s??o??this[t]),i!==!0||s!==void 0)||(this._$AL.has(t)||(this.hasUpdated||n||(o=void 0),this._$AL.set(t,o)),r===!0&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(o){Promise.reject(o)}let t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[r,i]of this._$Ep)this[r]=i;this._$Ep=void 0}let n=this.constructor.elementProperties;if(n.size>0)for(let[r,i]of n){let{wrapped:s}=i,a=this[r];s!==!0||this._$AL.has(r)||a===void 0||this.C(r,void 0,i,a)}}let t=!1,o=this._$AL;try{t=this.shouldUpdate(o),t?(this.willUpdate(o),this._$EO?.forEach(n=>n.hostUpdate?.()),this.update(o)):this._$EM()}catch(n){throw t=!1,this._$EM(),n}t&&this._$AE(o)}willUpdate(t){}_$AE(t){this._$EO?.forEach(o=>o.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(o=>this._$ET(o,this[o])),this._$EM()}updated(t){}firstUpdated(t){}};eo.elementStyles=[],eo.shadowRootOptions={mode:"open"},eo[Nn("elementProperties")]=new Map,eo[Nn("finalized")]=new Map,ju?.({ReactiveElement:eo}),(Mr.reactiveElementVersions??=[]).push("2.1.2");/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Gi=globalThis,$a=e=>e,Rr=Gi.trustedTypes,Aa=Rr?Rr.createPolicy("lit-html",{createHTML:e=>e}):void 0,Ki="$lit$",to=`lit$${Math.random().toFixed(9).slice(2)}$`,Xi="?"+to,Uu=`<${Xi}>`,To=document,jn=()=>To.createComment(""),Un=e=>e===null||typeof e!="object"&&typeof e!="function",Zi=Array.isArray,Pa=e=>Zi(e)||typeof e?.[Symbol.iterator]=="function",qi=`[ 	
\f\r]`,Vn=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Ma=/-->/g,Ta=/>/g,Ao=RegExp(`>|${qi}(?:([^\\s"'>=/]+)(${qi}*=${qi}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Ra=/'/g,_a=/"/g,za=/^(?:script|style|textarea|title)$/i,Yi=e=>(t,...o)=>({_$litType$:e,strings:t,values:o}),J=Yi(1),Ia=Yi(2),Fa=Yi(3),Ke=Symbol.for("lit-noChange"),Le=Symbol.for("lit-nothing"),Oa=new WeakMap,Mo=To.createTreeWalker(To,129);function Da(e,t){if(!Zi(e)||!e.hasOwnProperty("raw"))throw Error("invalid template strings array");return Aa!==void 0?Aa.createHTML(t):t}var Ba=(e,t)=>{let o=e.length-1,n=[],r,i=t===2?"<svg>":t===3?"<math>":"",s=Vn;for(let a=0;a<o;a++){let l=e[a],c,d,p=-1,u=0;for(;u<l.length&&(s.lastIndex=u,d=s.exec(l),d!==null);)u=s.lastIndex,s===Vn?d[1]==="!--"?s=Ma:d[1]!==void 0?s=Ta:d[2]!==void 0?(za.test(d[2])&&(r=RegExp("</"+d[2],"g")),s=Ao):d[3]!==void 0&&(s=Ao):s===Ao?d[0]===">"?(s=r??Vn,p=-1):d[1]===void 0?p=-2:(p=s.lastIndex-d[2].length,c=d[1],s=d[3]===void 0?Ao:d[3]==='"'?_a:Ra):s===_a||s===Ra?s=Ao:s===Ma||s===Ta?s=Vn:(s=Ao,r=void 0);let h=s===Ao&&e[a+1].startsWith("/>")?" ":"";i+=s===Vn?l+Uu:p>=0?(n.push(c),l.slice(0,p)+Ki+l.slice(p)+to+h):l+to+(p===-2?a:h)}return[Da(e,i+(e[o]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),n]},Wn=class e{constructor({strings:t,_$litType$:o},n){let r;this.parts=[];let i=0,s=0,a=t.length-1,l=this.parts,[c,d]=Ba(t,o);if(this.el=e.createElement(c,n),Mo.currentNode=this.el.content,o===2||o===3){let p=this.el.content.firstChild;p.replaceWith(...p.childNodes)}for(;(r=Mo.nextNode())!==null&&l.length<a;){if(r.nodeType===1){if(r.hasAttributes())for(let p of r.getAttributeNames())if(p.endsWith(Ki)){let u=d[s++],h=r.getAttribute(p).split(to),b=/([.?@])?(.*)/.exec(u);l.push({type:1,index:i,name:b[2],strings:h,ctor:b[1]==="."?Or:b[1]==="?"?Pr:b[1]==="@"?zr:_o}),r.removeAttribute(p)}else p.startsWith(to)&&(l.push({type:6,index:i}),r.removeAttribute(p));if(za.test(r.tagName)){let p=r.textContent.split(to),u=p.length-1;if(u>0){r.textContent=Rr?Rr.emptyScript:"";for(let h=0;h<u;h++)r.append(p[h],jn()),Mo.nextNode(),l.push({type:2,index:++i});r.append(p[u],jn())}}}else if(r.nodeType===8)if(r.data===Xi)l.push({type:2,index:i});else{let p=-1;for(;(p=r.data.indexOf(to,p+1))!==-1;)l.push({type:7,index:i}),p+=to.length-1}i++}}static createElement(t,o){let n=To.createElement("template");return n.innerHTML=t,n}};function Ro(e,t,o=e,n){if(t===Ke)return t;let r=n!==void 0?o._$Co?.[n]:o._$Cl,i=Un(t)?void 0:t._$litDirective$;return r?.constructor!==i&&(r?._$AO?.(!1),i===void 0?r=void 0:(r=new i(e),r._$AT(e,o,n)),n!==void 0?(o._$Co??=[])[n]=r:o._$Cl=r),r!==void 0&&(t=Ro(e,r._$AS(e,t.values),r,n)),t}var _r=class{constructor(t,o){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=o}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){let{el:{content:o},parts:n}=this._$AD,r=(t?.creationScope??To).importNode(o,!0);Mo.currentNode=r;let i=Mo.nextNode(),s=0,a=0,l=n[0];for(;l!==void 0;){if(s===l.index){let c;l.type===2?c=new cn(i,i.nextSibling,this,t):l.type===1?c=new l.ctor(i,l.name,l.strings,this,t):l.type===6&&(c=new Ir(i,this,t)),this._$AV.push(c),l=n[++a]}s!==l?.index&&(i=Mo.nextNode(),s++)}return Mo.currentNode=To,r}p(t){let o=0;for(let n of this._$AV)n!==void 0&&(n.strings!==void 0?(n._$AI(t,n,o),o+=n.strings.length-2):n._$AI(t[o])),o++}},cn=class e{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,o,n,r){this.type=2,this._$AH=Le,this._$AN=void 0,this._$AA=t,this._$AB=o,this._$AM=n,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode,o=this._$AM;return o!==void 0&&t?.nodeType===11&&(t=o.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,o=this){t=Ro(this,t,o),Un(t)?t===Le||t==null||t===""?(this._$AH!==Le&&this._$AR(),this._$AH=Le):t!==this._$AH&&t!==Ke&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):Pa(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==Le&&Un(this._$AH)?this._$AA.nextSibling.data=t:this.T(To.createTextNode(t)),this._$AH=t}$(t){let{values:o,_$litType$:n}=t,r=typeof n=="number"?this._$AC(t):(n.el===void 0&&(n.el=Wn.createElement(Da(n.h,n.h[0]),this.options)),n);if(this._$AH?._$AD===r)this._$AH.p(o);else{let i=new _r(r,this),s=i.u(this.options);i.p(o),this.T(s),this._$AH=i}}_$AC(t){let o=Oa.get(t.strings);return o===void 0&&Oa.set(t.strings,o=new Wn(t)),o}k(t){Zi(this._$AH)||(this._$AH=[],this._$AR());let o=this._$AH,n,r=0;for(let i of t)r===o.length?o.push(n=new e(this.O(jn()),this.O(jn()),this,this.options)):n=o[r],n._$AI(i),r++;r<o.length&&(this._$AR(n&&n._$AB.nextSibling,r),o.length=r)}_$AR(t=this._$AA.nextSibling,o){for(this._$AP?.(!1,!0,o);t!==this._$AB;){let n=$a(t).nextSibling;$a(t).remove(),t=n}}setConnected(t){this._$AM===void 0&&(this._$Cv=t,this._$AP?.(t))}},_o=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,o,n,r,i){this.type=1,this._$AH=Le,this._$AN=void 0,this.element=t,this.name=o,this._$AM=r,this.options=i,n.length>2||n[0]!==""||n[1]!==""?(this._$AH=Array(n.length-1).fill(new String),this.strings=n):this._$AH=Le}_$AI(t,o=this,n,r){let i=this.strings,s=!1;if(i===void 0)t=Ro(this,t,o,0),s=!Un(t)||t!==this._$AH&&t!==Ke,s&&(this._$AH=t);else{let a=t,l,c;for(t=i[0],l=0;l<i.length-1;l++)c=Ro(this,a[n+l],o,l),c===Ke&&(c=this._$AH[l]),s||=!Un(c)||c!==this._$AH[l],c===Le?t=Le:t!==Le&&(t+=(c??"")+i[l+1]),this._$AH[l]=c}s&&!r&&this.j(t)}j(t){t===Le?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}},Or=class extends _o{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===Le?void 0:t}},Pr=class extends _o{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==Le)}},zr=class extends _o{constructor(t,o,n,r,i){super(t,o,n,r,i),this.type=5}_$AI(t,o=this){if((t=Ro(this,t,o,0)??Le)===Ke)return;let n=this._$AH,r=t===Le&&n!==Le||t.capture!==n.capture||t.once!==n.once||t.passive!==n.passive,i=t!==Le&&(n===Le||r);r&&this.element.removeEventListener(this.name,this,n),i&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}},Ir=class{constructor(t,o,n){this.element=t,this.type=6,this._$AN=void 0,this._$AM=o,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(t){Ro(this,t)}},Na={M:Ki,P:to,A:Xi,C:1,L:Ba,R:_r,D:Pa,V:Ro,I:cn,H:_o,N:Pr,U:zr,B:Or,F:Ir},Wu=Gi.litHtmlPolyfillSupport;Wu?.(Wn,cn),(Gi.litHtmlVersions??=[]).push("3.3.3");var Ha=(e,t,o)=>{let n=o?.renderBefore??t,r=n._$litPart$;if(r===void 0){let i=o?.renderBefore??null;n._$litPart$=r=new cn(t.insertBefore(jn(),i),i,void 0,o??{})}return r._$AI(e),r};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Ji=globalThis,fo=class extends eo{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){let o=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=Ha(o,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return Ke}};fo._$litElement$=!0,fo.finalized=!0,Ji.litElementHydrateSupport?.({LitElement:fo});var qu=Ji.litElementPolyfillSupport;qu?.({LitElement:fo});(Ji.litElementVersions??=[]).push("4.2.2");/**
 * @license
 * Copyright 2022 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Va=re`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Gu(e,t){return{top:Math.round(e.getBoundingClientRect().top-t.getBoundingClientRect().top),left:Math.round(e.getBoundingClientRect().left-t.getBoundingClientRect().left)}}function Oo(e,t,o="vertical",n="smooth"){let r=Gu(e,t),i=r.top+t.scrollTop,s=r.left+t.scrollLeft,a=t.scrollLeft,l=t.scrollLeft+t.offsetWidth,c=t.scrollTop,d=t.scrollTop+t.offsetHeight;(o==="horizontal"||o==="both")&&(s<a?t.scrollTo({left:s,behavior:n}):s+e.clientWidth>l&&t.scrollTo({left:s-t.offsetWidth+e.clientWidth,behavior:n})),(o==="vertical"||o==="both")&&(i<c?t.scrollTo({top:i,behavior:n}):i+e.clientHeight>d&&t.scrollTo({top:i-t.offsetHeight+e.clientHeight,behavior:n}))}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function ie(e,t){let o={waitUntilFirstUpdate:!1,...t};return(n,r)=>{let{update:i}=n,s=Array.isArray(e)?e:[e];n.update=function(a){s.forEach(l=>{let c=l;if(a.has(c)){let d=a.get(c),p=this[c];d!==p&&(!o.waitUntilFirstUpdate||this.hasUpdated)&&this[r](d,p)}}),i.call(this,a)}}}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ku=Object.defineProperty,Xu=Object.getOwnPropertyDescriptor,ja=e=>{throw TypeError(e)},f=(e,t,o,n)=>{for(var r=n>1?void 0:n?Xu(t,o):t,i=e.length-1,s;i>=0;i--)(s=e[i])&&(r=(n?s(t,o,r):s(r))||r);return n&&r&&Ku(t,o,r),r},Ua=(e,t,o)=>t.has(e)||ja("Cannot "+o),Wa=(e,t,o)=>(Ua(e,t,"read from private field"),o?o.call(e):t.get(e)),qa=(e,t,o)=>t.has(e)?ja("Cannot add the same private member more than once"):t instanceof WeakSet?t.add(e):t.set(e,o),Ga=(e,t,o,n)=>(Ua(e,t,"write to private field"),n?n.call(e,o):t.set(e,o),o);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var xe=e=>(t,o)=>{o!==void 0?o.addInitializer(()=>{customElements.define(e,t)}):customElements.define(e,t)};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Zu={attribute:!0,type:String,converter:Hn,reflect:!1,hasChanged:Tr},Yu=(e=Zu,t,o)=>{let{kind:n,metadata:r}=o,i=globalThis.litPropertyMetadata.get(r);if(i===void 0&&globalThis.litPropertyMetadata.set(r,i=new Map),n==="setter"&&((e=Object.create(e)).wrapped=!0),i.set(o.name,e),n==="accessor"){let{name:s}=o;return{set(a){let l=t.get.call(this);t.set.call(this,a),this.requestUpdate(s,l,e,!0,a)},init(a){return a!==void 0&&this.C(s,void 0,e,a),a}}}if(n==="setter"){let{name:s}=o;return function(a){let l=this[s];t.call(this,a),this.requestUpdate(s,l,e,!0,a)}}throw Error("Unsupported decorator location: "+n)};function y(e){return(t,o)=>typeof o=="object"?Yu(e,t,o):((n,r,i)=>{let s=r.hasOwnProperty(i);return r.constructor.createProperty(i,n),s?Object.getOwnPropertyDescriptor(r,i):void 0})(e,t,o)}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function Pe(e){return y({...e,state:!0,attribute:!1})}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 *//**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Po=(e,t,o)=>(o.configurable=!0,o.enumerable=!0,Reflect.decorate&&typeof t!="object"&&Object.defineProperty(e,t,o),o);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function oe(e,t){return(o,n,r)=>{let i=s=>s.renderRoot?.querySelector(e)??null;if(t){let{get:s,set:a}=typeof n=="object"?o:r??(()=>{let l=Symbol();return{get(){return this[l]},set(c){this[l]=c}}})();return Po(o,n,{get(){let l=s.call(this);return l===void 0&&(l=i(this),(l!==null||this.hasUpdated)&&a.call(this,l)),l}})}return Po(o,n,{get(){return i(this)}})}}/**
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
 *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ju=re`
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
`,Qu=/;\s+$/;function eh(e){return e.replace(/[A-Z]/g,t=>`-${t.toLowerCase()}`)}function Ka(e){let{property:t,value:o,element:n}=e;if(o){let r=n.getAttribute("style")||"";r&&(r.match(Qu)||(r+=";"),r+=" ");let i=`${t}: ${o}`;return r.includes(i)?void 0:`${r}${i};`}return null}var Fr,Ee=class extends fo{constructor(){super(),qa(this,Fr,!1),this.initialReflectedProperties=new Map,this.didSSR=!!this.shadowRoot,this.customStates={set:(t,o)=>{if(this.internals?.states)try{o?this.internals.states.add(t):this.internals.states.delete(t)}catch(n){if(String(n).includes("must start with '--'"))console.error("Your browser implements an outdated version of CustomStateSet. Consider using a polyfill");else throw n}},has:t=>{if(!this.internals?.states)return!1;try{return this.internals.states.has(t)}catch{return!1}}};try{this.internals=this.attachInternals()}catch{console.error("Element internals are not supported in your browser. Consider using a polyfill")}this.customStates.set("wa-defined",!0);let e=this.constructor;for(let[t,o]of e.elementProperties)o.default==="inherit"&&o.initial!==void 0&&typeof t=="string"&&this.customStates.set(`initial-${t}-${o.initial}`,!0)}static get styles(){let e=Array.isArray(this.css)?this.css:this.css?[this.css]:[];return[Ju,...e]}connectedCallback(){super.connectedCallback(),this.didSSR||this.shadowRoot?.prepend(document.createComment(` Web Awesome: https://webawesome.com/docs/components/${this.localName.replace("wa-","")} `)),this.didSSR&&this.updateComplete.then(()=>{this.shadowRoot?.prepend(document.createComment(` Web Awesome: https://webawesome.com/docs/components/${this.localName.replace("wa-","")} `))})}attributeChangedCallback(e,t,o){Wa(this,Fr)||(this.constructor.elementProperties.forEach((n,r)=>{n.reflect&&this[r]!=null&&this.initialReflectedProperties.set(r,this[r])}),Ga(this,Fr,!0)),super.attributeChangedCallback(e,t,o)}willUpdate(e){super.willUpdate(e),this.initialReflectedProperties.forEach((t,o)=>{e.has(o)&&this[o]==null&&(this[o]=t)})}firstUpdated(e){super.firstUpdated(e),this.didSSR&&this.shadowRoot?.querySelectorAll("slot").forEach(t=>{t.dispatchEvent(new Event("slotchange",{bubbles:!0,composed:!1,cancelable:!1}))})}update(e){try{super.update(e)}catch(t){if(this.didSSR&&!this.hasUpdated){let o=new Event("lit-hydration-error",{bubbles:!0,composed:!0,cancelable:!1});o.error=t,this.dispatchEvent(o)}throw t}}setStyle(e,t){if(!this.style){let o=Ka({property:eh(e),value:t,element:this});o&&this.setAttribute("style",o);return}this.style[e]=t}setStyleProperty(e,t){if(!this.style){let o=Ka({property:e,value:t,element:this});o&&this.setAttribute("style",o);return}this.style.setProperty(e,t)}relayNativeEvent(e,t){e.stopImmediatePropagation(),this.dispatchEvent(new e.constructor(e.type,{...e,...t}))}};Fr=new WeakMap;f([y()],Ee.prototype,"dir",2);f([y()],Ee.prototype,"lang",2);f([y({type:Boolean,reflect:!0,attribute:"did-ssr"})],Ee.prototype,"didSSR",2);var Qi=new Set,dn=new Map,oo,es="ltr",ts="en",Xa=typeof MutationObserver<"u"&&typeof document<"u"&&typeof document.documentElement<"u";if(Xa){let e=new MutationObserver(Za);es=document.documentElement.dir||"ltr",ts=document.documentElement.lang||navigator.language,e.observe(document.documentElement,{attributes:!0,attributeFilter:["dir","lang"]})}function qn(...e){e.map(t=>{let o=t.$code.toLowerCase();dn.has(o)?dn.set(o,Object.assign(Object.assign({},dn.get(o)),t)):dn.set(o,t),oo||(oo=t)}),Za()}function Za(){Xa&&(es=document.documentElement.dir||"ltr",ts=document.documentElement.lang||navigator.language),[...Qi.keys()].map(e=>{typeof e.requestUpdate=="function"&&e.requestUpdate()})}var Dr=class{constructor(t){this.host=t,this.host.addController(this)}hostConnected(){Qi.add(this.host)}hostDisconnected(){Qi.delete(this.host)}dir(){return`${this.host.dir||es}`.toLowerCase()}lang(){let t=`${this.host.lang||ts}`.toLowerCase().replace(/_/g,"-");try{return new Intl.Locale(t),t}catch{return oo?oo.$code.toLowerCase():"en"}}getTranslationData(t){var o,n;let r;try{r=new Intl.Locale(t.replace(/_/g,"-"))}catch{return{locale:void 0,language:"",region:"",primary:void 0,secondary:void 0}}let i=r.language.toLowerCase(),s=(n=(o=r.region)===null||o===void 0?void 0:o.toLowerCase())!==null&&n!==void 0?n:"",a=dn.get(`${i}-${s}`),l=dn.get(i);return{locale:r,language:i,region:s,primary:a,secondary:l}}exists(t,o){var n;let{primary:r,secondary:i}=this.getTranslationData((n=o.lang)!==null&&n!==void 0?n:this.lang());return o=Object.assign({includeFallback:!1},o),!!(r&&r[t]||i&&i[t]||o.includeFallback&&oo&&oo[t])}term(t,...o){let{primary:n,secondary:r}=this.getTranslationData(this.lang()),i;if(n&&n[t])i=n[t];else if(r&&r[t])i=r[t];else if(oo&&oo[t])i=oo[t];else return console.error(`No translation found for: ${String(t)}`),String(t);return typeof i=="function"?i(...o):i}date(t,o){return t=new Date(t),new Intl.DateTimeFormat(this.lang(),o).format(t)}number(t,o){return t=Number(t),isNaN(t)?"":new Intl.NumberFormat(this.lang(),o).format(t)}relativeTime(t,o,n){return new Intl.RelativeTimeFormat(this.lang(),n).format(t,o)}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ya={$code:"en",$name:"English",$dir:"ltr",alignCenter:"Align center",alignEnd:"Align end",alignJustify:"Justify",alignment:"Alignment",alignStart:"Align start",allTagsRemoved:"All tags removed",alternativeText:"Alternative text",am:"AM",apply:"Apply",autosizeColumn:"Autosize column",blockquote:"Blockquote",bold:"Bold",bulletList:"Bulleted list",caption:"Caption",captions:"Captions",carousel:"Carousel",cell:"Cell",chooseDate:"Choose date",chooseDecade:"Choose decade",chooseMonth:"Choose month",chooseTime:"Choose time",chooseYear:"Choose year",clearEntry:"Clear entry",clearFilter:"Clear filter",clearFormatting:"Clear formatting",clearSort:"Clear sort",close:"Close",closeCalendar:"Close calendar",closeTimeInput:"Close time picker",code:"Code",codeBlock:"Code block",collapseRow:"Collapse row",colorBlue:"Blue",colorGray:"Gray",colorGreen:"Green",colorOrange:"Orange",colorPink:"Pink",colorPurple:"Purple",colorRed:"Red",colorYellow:"Yellow",column:"Column",columnMenu:"Column options",columnMovedToPosition:(e,t,o)=>`${e} moved to position ${t} of ${o}`,columns:"Columns",compactPageXOfY:(e,t)=>`${e} of ${t}`,completed:"Completed",copied:"Copied",copy:"Copy",createOption:e=>`Create "${e}"`,currentlyPlaying:"currently playing",currentValue:"Current value",date:"Date",datePickerKeyboardHelp:"Use arrow keys to change values; press Alt+Down Arrow to open the calendar.",day:"Day",dayPeriod:"AM/PM",decrement:"Decrement",deleteColumn:"Delete column",deleteRow:"Delete row",deleteTable:"Delete table",deselectAllRows:"Deselect all rows",disabled:"Disabled",dropFileHere:"Drop file here or click to browse",dropFilesHere:"Drop files here or click to browse",editEmbed:"Edit embed",editImage:"Edit image",editLink:"Edit link",embed:"Embed",embedPlaceholder:"Paste a URL or embed code",embedRemoved:"Embed removed",embedUrl:"Embed URL",empty:"Empty",endDate:"End date",enterAtLeastNumCharacters:e=>`Enter at least ${e} characters`,enterFullscreen:"Enter fullscreen",enterUpToNumCharacters:e=>`Enter up to ${e} characters`,error:"Error",exitFullscreen:"Exit fullscreen",expandRow:"Expand row",filterByColumn:e=>`Filter by ${e}`,filterFrom:"From",filterMax:"Max",filterMin:"Min",filterTo:"To",firstPage:"First page",formatMenu:"More formatting",formatting:"Formatting",goToSlide:(e,t)=>`Go to slide ${e} of ${t}`,heading:"Heading",headingLevel:e=>`Heading ${e}`,hideColumn:"Hide column",hidePassword:"Hide password",highlight:"Highlight",highlightColor:"Highlight color",horizontalRule:"Horizontal rule",hour:"Hour",image:"Image",imageRemoved:"Image removed",imageUrl:"Image URL",incompleteDate:"Enter a valid date.",increment:"Increment",indent:"Indent",inlineWithText:"In line with text",insertColumnAfter:"Insert column after",insertColumnBefore:"Insert column before",insertEmbed:"Insert embed",insertImage:"Insert image",insertLink:"Insert link",insertRowAbove:"Insert row above",insertRowBelow:"Insert row below",insertTable:"Insert table",insertTableOfSize:(e,t)=>`Insert ${e} by ${t} table`,italic:"Italic",jumpBackwardX:e=>`Jump back ${e} pages`,jumpForwardX:e=>`Jump forward ${e} pages`,keyAlt:"Alt",keyCtrl:"Ctrl",keyShift:"Shift",lastPage:"Last page",lightbox:"Lightbox",link:"Link",linkRemoved:"Link removed",linkUrl:"Link URL",lists:"Lists",loading:"Loading",locked:"Locked",mediaLoadError:"Unable to load media",mergeCells:"Merge cells",minute:"Minute",month:"Month",moreOptions:"More Options",moveColumnAfter:"Move column after",moveColumnBefore:"Move column before",moveRowDown:"Move row down",moveRowUp:"Move row up",mute:"Mute",nextDecade:"Next decade",nextMonth:"Next month",nextPage:"Next page",nextSlide:"Next slide",nextVideo:"Next Video",nextYear:"Next year",noColor:"No color",noData:"No data",noOptions:"No options",noResults:"No matching results",noSuggestions:"No suggestions",notCompleted:"Not completed",now:"Now",numCharacters:e=>e===1?"1 character":`${e} characters`,numCharactersRemaining:e=>e===1?"1 character remaining":`${e} characters remaining`,numOptionsAvailable:e=>e===0?"No options available":e===1?"1 option available":`${e} options available`,numOptionsSelected:e=>e===0?"No options selected":e===1?"1 option selected":`${e} options selected`,numRowsCopied:e=>e===1?"1 row copied":`${e} rows copied`,numRowsSelected:e=>e===1?"1 row selected":`${e} rows selected`,openInNewTab:"Open in new tab",openLink:"Open link",optionPosition:(e,t,o)=>`${e}, ${t} of ${o}`,optionsLoadError:"Options could not be loaded",orderedList:"Numbered list",outdent:"Outdent",pageXOfY:(e,t)=>`Page ${e} of ${t}`,pagination:"Pagination",paragraph:"Paragraph",pasteAsPlainText:"Paste as plain text",pause:"Pause",pauseAnimation:"Pause animation",pictureInPicture:"Picture in picture",pinLeft:"Pin left",pinRight:"Pin right",play:"Play",playAnimation:"Play animation",playbackSpeed:"Playback speed",playlist:"Playlist",pm:"PM",previousDecade:"Previous decade",previousMonth:"Previous month",previousPage:"Previous page",previousSlide:"Previous slide",previousVideo:"Previous video",previousYear:"Previous year",progress:"Progress",rangeTooLong:e=>e===1?"Select a range no longer than 1 day":`Select a range no longer than ${e} days`,rangeTooShort:e=>e===1?"Select a range at least 1 day long":`Select a range at least ${e} days long`,readonly:"Read-only",redo:"Redo",remove:"Remove",removeLink:"Remove link",resetColumns:"Reset columns",resize:"Resize",resizeColumn:"Resize column",row:"Row",rowsAndColumns:(e,t)=>`${e} rows, ${t} columns`,rowsPerPage:"Rows per page",scrollableRegion:"Scrollable region",scrollToEnd:"Scroll to end",scrollToStart:"Scroll to start",search:"Search",second:"Second",seek:"Seek",seekProgress:(e,t)=>`${e} of ${t}`,selectAColorFromTheScreen:"Select a color from the screen",selectAllRows:"Select all rows",selectCell:"Select cell",selected:"Selected",selectedDateLabel:e=>`Selected: ${e}`,selectedRangeLabel:e=>`Selected range: ${e}`,selectGroup:"Select group",selectionCleared:"Selection cleared",selectRow:"Select row",selectTable:"Select table",showingNofMRows:(e,t)=>`Showing ${e} of ${t} rows`,showingXtoYofZ:(e,t,o)=>`${e}\u2013${t} of ${o}`,showPassword:"Show password",slideNum:e=>`Slide ${e}`,sortAscending:"Sort ascending",sortColumn:"Sort column",sortDescending:"Sort descending",splitCell:"Split cell",startDate:"Start date",steps:"Steps",stepXOfY:(e,t)=>`Step ${e} of ${t}`,strikethrough:"Strikethrough",subscript:"Subscript",suggestions:"Suggestions",suggestionsAvailable:e=>e===1?"1 suggestion available":`${e} suggestions available`,suggestionsLoadError:"Suggestions could not be loaded",superscript:"Superscript",tableInserted:"Table inserted",tableOptions:"Table options",tableSize:"Table size",tagAdded:e=>`${e} added`,tagAlreadyAdded:e=>`${e} is already added`,tagInputKeyboardHelp:"Press Backspace or Delete to remove this tag.",tagRemoved:e=>`${e} removed`,textColor:"Text color",textStyle:"Text style",time:"Time",timeInputKeyboardHelp:"Use arrow keys to change values; press Alt+Down Arrow to open the time picker.",title:"Title",today:"Today",toggleColorFormat:"Toggle color format",toggleHeaderColumn:"Header column",toggleHeaderRow:"Header row",tooFewTags:e=>e===1?"Add at least 1 tag":`Add at least ${e} tags`,tooManyTags:e=>e===1?"Add no more than 1 tag":`Add no more than ${e} tags`,underline:"Underline",undo:"Undo",unmute:"Unmute",unpin:"Unpin",unpinColumn:"Unpin column",url:"URL",videoPlayer:"Video player",volume:"Volume",wrapTextEnd:"Image at end, text wraps",wrapTextStart:"Image at start, text wraps",year:"Year",zoomIn:"Zoom in",zoomOut:"Zoom out"};qn(Ya);var Ja=Ya;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ve=class extends Dr{lang(){return this.host.didSSR&&!this.host.hasUpdated?this.host.lang||"en":super.lang()}};qn(Ja);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var mt={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},go=e=>(...t)=>({_$litDirective$:e,values:t}),Dt=class{constructor(t){}get _$AU(){return this._$AM._$AU}_$AT(t,o,n){this._$Ct=t,this._$AM=o,this._$Ci=n}_$AS(t,o){return this.update(t,o)}update(t,o){return this.render(...o)}};/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var $e=go(class extends Dt{constructor(e){if(super(e),e.type!==mt.ATTRIBUTE||e.name!=="class"||e.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(e){return" "+Object.keys(e).filter(t=>e[t]).join(" ")+" "}update(e,[t]){if(this.st===void 0){this.st=new Set,e.strings!==void 0&&(this.nt=new Set(e.strings.join(" ").split(/\s/).filter(n=>n!=="")));for(let n in t)t[n]&&!this.nt?.has(n)&&this.st.add(n);return this.render(t)}let o=e.element.classList;for(let n of this.st)n in t||(o.remove(n),this.st.delete(n));for(let n in t){let r=!!t[n];r===this.st.has(n)||this.nt?.has(n)||(r?(o.add(n),this.st.add(n)):(o.remove(n),this.st.delete(n)))}return Ke}});/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ct=class extends Ee{constructor(){super(...arguments),this.tabs=[],this.focusableTabs=[],this.panels=[],this.localize=new Ve(this),this.hasScrollControls=!1,this.active="",this.placement="top",this.activation="auto",this.withoutScrollControls=!1}connectedCallback(){super.connectedCallback(),!!1&&(this.resizeObserver=new ResizeObserver(()=>{this.updateScrollControls()}),this.mutationObserver=new MutationObserver(e=>{e.some(o=>!["aria-labelledby","aria-controls"].includes(o.attributeName))&&setTimeout(()=>this.setAriaLabels());let t=e.filter(o=>o.target.closest("wa-tab-group")===this);if(t.some(o=>o.attributeName==="disabled"))this.syncTabsAndPanels();else if(t.some(o=>o.attributeName==="active")){let n=t.filter(r=>r.attributeName==="active"&&r.target.tagName.toLowerCase()==="wa-tab").map(r=>r.target).find(r=>r.active);n&&n.closest("wa-tab-group")===this&&this.setActiveTab(n)}}),this.updateComplete.then(()=>{this.syncTabsAndPanels(),this.mutationObserver.observe(this,{attributes:!0,childList:!0,subtree:!0}),this.resizeObserver.observe(this.nav);let e=this.getActiveTab()??this.tabs[0];this.active&&(e=this.tabs.find(o=>o.panel===this.active)??e),e&&this.setActiveTab(e,{emitEvents:!1,scroll:!1}),new IntersectionObserver((o,n)=>{o[0].intersectionRatio>0&&(this.activeTab&&["top","bottom"].includes(this.placement)&&Oo(this.activeTab,this.nav,"horizontal","auto"),n.unobserve(o[0].target))}).observe(this.tabGroup)}))}disconnectedCallback(){super.disconnectedCallback(),this.mutationObserver?.disconnect(),this.nav&&this.resizeObserver?.unobserve(this.nav)}getAllTabs(){return[...this.shadowRoot.querySelector('slot[name="nav"]').assignedElements()].filter(t=>t.tagName.toLowerCase()==="wa-tab")}getAllPanels(){return[...this.defaultSlot.assignedElements()].filter(e=>e.tagName.toLowerCase()==="wa-tab-panel")}getActiveTab(){return this.tabs.find(e=>e.active)}handleClick(e){let o=e.target.closest("wa-tab");o?.closest("wa-tab-group")===this&&o!==null&&this.setActiveTab(o,{scrollBehavior:"smooth"})}handleKeyDown(e){let o=e.target.closest("wa-tab");if(o?.closest("wa-tab-group")===this){if(["Enter"," "].includes(e.key)){o!==null&&(this.setActiveTab(o,{scrollBehavior:"smooth"}),e.preventDefault());return}if(["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Home","End"].includes(e.key)){let r=this.tabs.find(a=>a.matches(":focus")),i=this.localize.dir()==="rtl",s=null;if(r?.tagName.toLowerCase()==="wa-tab"){if(e.key==="Home")s=this.focusableTabs[0];else if(e.key==="End")s=this.focusableTabs[this.focusableTabs.length-1];else if(["top","bottom"].includes(this.placement)&&e.key===(i?"ArrowRight":"ArrowLeft")||["start","end"].includes(this.placement)&&e.key==="ArrowUp"){let a=this.tabs.findIndex(l=>l===r);s=this.findNextFocusableTab(a,"backward")}else if(["top","bottom"].includes(this.placement)&&e.key===(i?"ArrowLeft":"ArrowRight")||["start","end"].includes(this.placement)&&e.key==="ArrowDown"){let a=this.tabs.findIndex(l=>l===r);s=this.findNextFocusableTab(a,"forward")}if(!s)return;s.tabIndex=0,s.focus({preventScroll:!0}),this.activation==="auto"?this.setActiveTab(s,{scrollBehavior:"smooth"}):this.tabs.forEach(a=>{a.tabIndex=a===s?0:-1}),["top","bottom"].includes(this.placement)&&Oo(s,this.nav,"horizontal"),e.preventDefault()}}}}findNextFocusableTab(e,t){let o=null,n=t==="forward"?1:-1,r=e+n;for(;e<this.tabs.length;){if(o=this.tabs[r]||null,o===null){t==="forward"?o=this.focusableTabs[0]:o=this.focusableTabs[this.focusableTabs.length-1];break}if(!o.disabled)break;r+=n}return o}handleScrollToStart(){this.nav.scroll({left:this.localize.dir()==="rtl"?this.nav.scrollLeft+this.nav.clientWidth:this.nav.scrollLeft-this.nav.clientWidth,behavior:"smooth"})}handleScrollToEnd(){this.nav.scroll({left:this.localize.dir()==="rtl"?this.nav.scrollLeft-this.nav.clientWidth:this.nav.scrollLeft+this.nav.clientWidth,behavior:"smooth"})}setActiveTab(e,t){if(t={emitEvents:!0,scrollBehavior:"auto",scroll:!0,...t},e.closest("wa-tab-group")===this&&e!==this.activeTab&&!e.disabled){let o=this.activeTab;this.active=e.panel,this.activeTab=e,this.tabs.forEach(n=>{n.active=n===this.activeTab,n.tabIndex=n===this.activeTab?0:-1}),this.panels.forEach(n=>n.active=n.name===this.activeTab?.panel),["top","bottom"].includes(this.placement)&&!t.scroll&&Oo(this.activeTab,this.nav,"horizontal",t.scrollBehavior),t.emitEvents&&(o&&this.dispatchEvent(new ya({name:o.panel})),this.dispatchEvent(new xa({name:this.activeTab.panel})))}}setAriaLabels(){this.tabs.forEach(e=>{let t=this.panels.find(o=>o.name===e.panel);t&&(e.setAttribute("aria-controls",t.getAttribute("id")),t.setAttribute("aria-labelledby",e.getAttribute("id")))})}syncTabsAndPanels(){this.tabs=this.getAllTabs(),this.focusableTabs=this.tabs.filter(e=>!e.disabled),this.panels=this.getAllPanels(),this.setAriaLabels(),this.updateComplete.then(()=>this.updateScrollControls())}updateActiveTab(){let e=this.tabs.find(t=>t.panel===this.active);e&&this.setActiveTab(e,{scrollBehavior:"smooth"})}updateScrollControls(){this.withoutScrollControls?this.hasScrollControls=!1:this.hasScrollControls=["top","bottom"].includes(this.placement)&&this.nav.scrollWidth>this.nav.clientWidth+1}render(){let e=this.hasUpdated?this.localize.dir()==="rtl":this.dir==="rtl";return J`
      <div
        part="base tab-group"
        class=${$e({"tab-group":!0,"tab-group-top":this.placement==="top","tab-group-bottom":this.placement==="bottom","tab-group-start":this.placement==="start","tab-group-end":this.placement==="end","tab-group-has-scroll-controls":this.hasScrollControls})}
        @click=${this.handleClick}
        @keydown=${this.handleKeyDown}
      >
        <div class="nav-container" part="nav">
          ${this.hasScrollControls?J`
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

          ${this.hasScrollControls?J`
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
    `}};ct.css=Va;f([oe(".tab-group")],ct.prototype,"tabGroup",2);f([oe(".body slot")],ct.prototype,"defaultSlot",2);f([oe(".nav")],ct.prototype,"nav",2);f([Pe()],ct.prototype,"hasScrollControls",2);f([y({reflect:!0})],ct.prototype,"active",2);f([y()],ct.prototype,"placement",2);f([y()],ct.prototype,"activation",2);f([y({attribute:"without-scroll-controls",type:Boolean})],ct.prototype,"withoutScrollControls",2);f([ie("active")],ct.prototype,"updateActiveTab",1);f([ie("withoutScrollControls",{waitUntilFirstUpdate:!0})],ct.prototype,"updateScrollControls",1);ct=f([xe("wa-tab-group")],ct);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Qa=re`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var th=0,bo=class extends Ee{constructor(){super(...arguments),this.attrId=++th,this.componentId=`wa-tab-panel-${this.attrId}`,this.name="",this.active=!1,this.role="tabpanel"}connectedCallback(){super.connectedCallback(),this.id=(this.id||"").length>0?this.id:this.componentId}handleActiveChange(){this.setAttribute("aria-hidden",this.active?"false":"true")}render(){return J`
      <div
        part="base tab-panel"
        class=${$e({"tab-panel":!0,"tab-panel-active":this.active})}
      >
        <slot></slot>
      </div>
    `}};bo.css=Qa;f([y({reflect:!0})],bo.prototype,"name",2);f([y({type:Boolean,reflect:!0})],bo.prototype,"active",2);f([y({reflect:!0})],bo.prototype,"role",2);f([ie("active")],bo.prototype,"handleActiveChange",1);bo=f([xe("wa-tab-panel")],bo);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var el=re`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var oh=0,ft=class extends Ee{constructor(){super(...arguments),this.attrId=++oh,this.componentId=`wa-tab-${this.attrId}`,this.panel="",this.active=!1,this.disabled=!1,this.tabIndex=0,this.slot="nav",this.role="tab"}handleActiveChange(){this.setAttribute("aria-selected",this.active?"true":"false")}handleDisabledChange(){this.setAttribute("aria-disabled",this.disabled?"true":"false"),this.disabled&&!this.active?this.tabIndex=-1:this.tabIndex=0}render(){return this.id=this.id?.length>0?this.id:this.componentId,J`
      <div
        part="base tab"
        class=${$e({tab:!0,"tab-active":this.active})}
      >
        <slot></slot>
      </div>
    `}};ft.css=el;f([oe(".tab")],ft.prototype,"tab",2);f([y({reflect:!0})],ft.prototype,"panel",2);f([y({type:Boolean,reflect:!0})],ft.prototype,"active",2);f([y({type:Boolean,reflect:!0})],ft.prototype,"disabled",2);f([y({type:Number,reflect:!0})],ft.prototype,"tabIndex",2);f([y({reflect:!0})],ft.prototype,"slot",2);f([y({reflect:!0})],ft.prototype,"role",2);f([ie("active")],ft.prototype,"handleActiveChange",1);f([ie("disabled")],ft.prototype,"handleDisabledChange",1);ft=f([xe("wa-tab")],ft);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Br=()=>({checkValidity(e){let t=e.input,o={message:"",isValid:!0,invalidKeys:[]};if(!t)return o;let n=!0;if("checkValidity"in t&&(n=t.checkValidity()),n)return o;if(o.isValid=!1,"validationMessage"in t&&(o.message=t.validationMessage),!("validity"in t))return o.invalidKeys.push("customError"),o;for(let r in t.validity){if(r==="valid")continue;let i=r;t.validity[i]&&o.invalidKeys.push(i)}return o}});/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Nr=class extends Event{constructor(){super("wa-invalid",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var nh=()=>({observedAttributes:["custom-error"],checkValidity(e){let t={message:"",isValid:!0,invalidKeys:[]};return e.customError&&(t.message=e.customError,t.isValid=!1,t.invalidKeys=["customError"]),t}}),We=class extends Ee{constructor(){super(),this.name=null,this.disabled=!1,this.required=!1,this.assumeInteractionOn=["input"],this.validators=[],this.valueHasChanged=!1,this.hasInteracted=!1,this.customError=null,this.emittedEvents=[],this.emitInvalid=e=>{e.target===this&&(this.hasInteracted=!0,this.dispatchEvent(new Nr))},this.handleInteraction=e=>{let t=this.emittedEvents;t.includes(e.type)||t.push(e.type),t.length===this.assumeInteractionOn?.length&&(this.hasInteracted=!0)},"addEventListener"in this&&this.addEventListener("invalid",this.emitInvalid)}static get validators(){return[nh()]}static get observedAttributes(){let e=new Set(super.observedAttributes||[]);for(let t of this.validators)if(t.observedAttributes)for(let o of t.observedAttributes)e.add(o);return[...e]}connectedCallback(){super.connectedCallback(),this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>{this.updateValidity()}):this.updateValidity(),this.assumeInteractionOn.forEach(e=>{this.addEventListener?.(e,this.handleInteraction)})}firstUpdated(...e){super.firstUpdated(...e),this.updateValidity()}willUpdate(e){if(!!1&&e.has("customError")&&(this.customError||(this.customError=null),this.setCustomValidity(this.customError||"")),e.has("value")||e.has("disabled")||e.has("defaultValue")){let t=this.value;this.updateFormValue(t)}e.has("disabled")&&(this.customStates.set("disabled",this.disabled),(this.hasAttribute("disabled")||!!1&&!this.matches(":disabled"))&&this.toggleAttribute("disabled",this.disabled)),super.willUpdate(e),this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>this.updateValidity()):this.updateValidity()}updateFormValue(e){if(Array.isArray(e)){if(this.name){let t=new FormData;for(let o of e)t.append(this.name,o);this.setValue(t,t)}}else this.setValue(e,e)}get labels(){return this.internals.labels}getForm(){return this.internals.form}set form(e){e?this.setAttribute("form",e):this.removeAttribute("form")}get form(){return this.internals.form}get validity(){return this.internals.validity}get willValidate(){return this.internals.willValidate}get validationMessage(){return this.internals.validationMessage}checkValidity(){return this.updateValidity(),this.internals.checkValidity()}reportValidity(){return this.updateValidity(),this.hasInteracted=!0,this.internals.reportValidity()}get validationTarget(){return this.input||void 0}setValidity(...e){let t=e[0],o=e[1],n=e[2];n||(n=this.validationTarget),this.internals.setValidity(t,o,n||void 0),this.requestUpdate("validity"),this.setCustomStates()}setCustomStates(){let e=!!this.required,t=this.internals.validity.valid,o=this.hasInteracted;this.customStates.set("required",e),this.customStates.set("optional",!e),this.customStates.set("invalid",!t),this.customStates.set("valid",t),this.customStates.set("user-invalid",!t&&o),this.customStates.set("user-valid",t&&o)}setCustomValidity(e){if(!e){this.customError=null,this.setValidity({});return}this.customError=e,this.setValidity({customError:!0},e,this.validationTarget)}formResetCallback(){this.resetValidity(),this.hasInteracted=!1,this.valueHasChanged=!1,this.emittedEvents=[],this.updateValidity()}formDisabledCallback(e){this.disabled=e,this.updateValidity()}formStateRestoreCallback(e,t){this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>{this.value=e,t==="restore"&&this.resetValidity(),this.updateValidity()}):(this.value=e,t==="restore"&&this.resetValidity(),this.updateValidity())}setValue(...e){let[t,o]=e;this.internals.setFormValue(t,o)}get allValidators(){let e=this.constructor.validators||[],t=this.validators||[];return[...e,...t]}resetValidity(){this.setCustomValidity(""),this.setValidity({})}updateValidity(){if(this.disabled||this.hasAttribute("disabled")||!this.willValidate){this.resetValidity();return}let e=this.allValidators;if(!e?.length)return;let t={customError:!!this.customError},o=this.validationTarget||this.input||void 0,n="";for(let r of e){let{isValid:i,message:s,invalidKeys:a}=r.checkValidity(this);i||(n||(n=s),a?.length>=0&&a.forEach(l=>t[l]=!0))}n||(n=this.validationMessage),this.setValidity(t,n,o)}};We.formAssociated=!0;f([y({reflect:!0})],We.prototype,"name",2);f([y({type:Boolean})],We.prototype,"disabled",2);f([y({state:!0,attribute:!1})],We.prototype,"valueHasChanged",2);f([y({state:!0,attribute:!1})],We.prototype,"hasInteracted",2);f([y({attribute:"custom-error",reflect:!0})],We.prototype,"customError",2);f([y({attribute:!1,state:!0,type:Object})],We.prototype,"validity",1);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var tl={small:"s",medium:"m",large:"l"},ol=new Set;function Bt(e,t){t in tl&&!ol.has(`${e}:${t}`)&&(ol.add(`${e}:${t}`),console.warn(`[${e}] size="${t}" is deprecated. Use size="${tl[t]}" instead. The long-form value will be removed in the next major version.`))}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var wo=class{constructor(e,...t){this.slotNames=[],this.handleSlotChange=o=>{let n=o.target;(this.slotNames.includes("[default]")&&!n.name||n.name&&this.slotNames.includes(n.name))&&this.host.requestUpdate()},(this.host=e).addController(this),this.slotNames=t}hasDefaultSlot(){return this.host.childNodes?[...this.host.childNodes].some(e=>{if(e.nodeType===Node.TEXT_NODE&&e.textContent.trim()!=="")return!0;if(e.nodeType===Node.ELEMENT_NODE){let t=e;if(t.tagName.toLowerCase()==="wa-visually-hidden")return!1;if(!t.hasAttribute("slot"))return!0}return!1}):!1}hasNamedSlot(e){return this.host.querySelector?.(`:scope > [slot="${e}"]`)!==null}test(e,t){return t&&this.host.didSSR&&!this.host.hasUpdated?!!this.host[t]:e==="[default]"?this.hasDefaultSlot():this.hasNamedSlot(e)}hostConnected(){let e=this.host.shadowRoot;e&&"addEventListener"in e&&e.addEventListener("slotchange",this.handleSlotChange)}hostDisconnected(){let e=this.host.shadowRoot;e&&"removeEventListener"in e&&e.removeEventListener("slotchange",this.handleSlotChange)}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Nt=re`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var nl=re`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Hr=re`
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
 */var nt=e=>e??Le;/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var il=Symbol.for(""),rh=e=>{if(e?.r===il)return e?._$litStatic$};var os=(e,...t)=>({_$litStatic$:t.reduce((o,n,r)=>o+(i=>{if(i._$litStatic$!==void 0)return i._$litStatic$;throw Error(`Value passed to 'literal' function must be a 'literal' result: ${i}. Use 'unsafeStatic' to pass non-literal values, but
            take care to ensure page security.`)})(n)+e[r+1],e[0]),r:il}),rl=new Map,ns=e=>(t,...o)=>{let n=o.length,r,i,s=[],a=[],l,c=0,d=!1;for(;c<n;){for(l=t[c];c<n&&(i=o[c],(r=rh(i))!==void 0);)l+=r+t[++c],d=!0;c!==n&&a.push(i),s.push(l),c++}if(c===n&&s.push(t[n]),d){let p=s.join("$$lit$$");(t=rl.get(p))===void 0&&(s.raw=s,rl.set(p,t=s)),o=a}return e(t,...o)},Vr=ns(J),U1=ns(Ia),W1=ns(Fa);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var pe=class extends We{constructor(){super(...arguments),this.assumeInteractionOn=["click"],this.hasSlotController=new wo(this,"[default]","start","end"),this.localize=new Ve(this),this.invalid=!1,this.isIconButton=!1,this.title="",this.variant="neutral",this.appearance="accent",this.size="m",this.withCaret=!1,this.withStart=!1,this.withEnd=!1,this.disabled=!1,this.loading=!1,this.pill=!1,this.type="button"}static get validators(){return[...super.validators,Br()]}handleSizeChange(){Bt(this.localName,this.size)}constructLightDOMButton(){let e=document.createElement("button");for(let t of this.attributes)t.name!=="style"&&e.setAttribute(t.name,t.value);return e.type=this.type,e.style.position="absolute !important",e.style.width="0 !important",e.style.height="0 !important",e.style.clipPath="inset(50%) !important",e.style.overflow="hidden !important",e.style.whiteSpace="nowrap !important",this.name&&(e.name=this.name),e.value=this.value||"",e}handleClick(e){if(this.disabled||this.loading){e.preventDefault(),e.stopImmediatePropagation();return}if(this.type!=="submit"&&this.type!=="reset"||!this.getForm())return;let o=!1,n=()=>{if(o||(o=!0,window.removeEventListener("click",r),e.defaultPrevented))return;let i=this.constructLightDOMButton();this.parentElement?.append(i),i.click(),i.remove()},r=i=>{i===e&&n()};window.addEventListener("click",r),setTimeout(n)}handleInvalid(){this.dispatchEvent(new Nr)}handleLabelSlotChange(){let e=this.labelSlot.assignedNodes({flatten:!0}),t=!1,o=!1,n=!1,r=!1;[...e].forEach(i=>{if(i.nodeType===Node.ELEMENT_NODE){let s=i;s.localName==="wa-icon"?(o=!0,t||(t=s.label!==void 0)):r=!0}else i.nodeType===Node.TEXT_NODE&&(i.textContent?.trim()||"").length>0&&(n=!0)}),this.isIconButton=o&&!n&&!r,this.customStates.set("icon-button",this.isIconButton),this.isIconButton&&!t&&console.warn('Icon buttons must have a label for screen readers. Add <wa-icon label="..."> to remove this warning.',this)}isButton(){return!this.href}isLink(){return!!this.href}handleDisabledChange(){this.customStates.set("disabled",this.disabled),this.updateValidity()}handleHrefChange(){this.customStates.set("link",this.isLink())}handleLoadingChange(){this.customStates.set("loading",this.loading)}setValue(...e){}click(){this.button.click()}focus(e){this.button.focus(e)}blur(){this.button.blur()}render(){let e=this.isLink(),t=e?os`a`:os`button`;return Vr`
      <${t}
        part="base button"
        class=${$e({button:!0,caret:this.withCaret,disabled:this.disabled,loading:this.loading,rtl:this.localize.dir()==="rtl","has-label":this.hasSlotController.test("[default]"),"has-start":this.hasSlotController.test("start","withStart"),"has-end":this.hasSlotController.test("end","withEnd"),"is-icon-button":this.isIconButton})}
        ?disabled=${nt(e?void 0:this.disabled)}
        type=${nt(e?void 0:this.type)}
        title=${this.title}
        name=${nt(e?void 0:this.name)}
        value=${nt(e?void 0:this.value)}
        href=${nt(e?this.href:void 0)}
        target=${nt(e?this.target:void 0)}
        download=${nt(e?this.download:void 0)}
        rel=${nt(e&&this.rel?this.rel:void 0)}
        role=${nt(e?void 0:"button")}
        aria-disabled=${nt(e&&this.disabled?"true":void 0)}
        aria-busy=${this.loading?"true":"false"}
        tabindex=${this.disabled?"-1":"0"}
        @invalid=${this.isButton()?this.handleInvalid:null}
        @click=${this.handleClick}
      >
        <slot name="start" part="start" class="start"></slot>
        <slot part="label" class="label" @slotchange=${this.handleLabelSlotChange}></slot>
        <slot name="end" part="end" class="end"></slot>
        ${this.withCaret?Vr`
                <wa-icon part="caret" class="caret" library="system" name="chevron-down" variant="solid"></wa-icon>
              `:""}
        ${this.loading?Vr`<wa-spinner part="spinner"></wa-spinner>`:""}
      </${t}>
    `}};pe.shadowRootOptions={...We.shadowRootOptions,delegatesFocus:!0};pe.css=[nl,Hr,Nt];f([oe(".button")],pe.prototype,"button",2);f([oe("slot:not([name])")],pe.prototype,"labelSlot",2);f([Pe()],pe.prototype,"invalid",2);f([Pe()],pe.prototype,"isIconButton",2);f([y()],pe.prototype,"title",2);f([y({reflect:!0})],pe.prototype,"variant",2);f([y({reflect:!0})],pe.prototype,"appearance",2);f([y({reflect:!0})],pe.prototype,"size",2);f([ie("size")],pe.prototype,"handleSizeChange",1);f([y({attribute:"with-caret",type:Boolean,reflect:!0})],pe.prototype,"withCaret",2);f([y({attribute:"with-start",type:Boolean})],pe.prototype,"withStart",2);f([y({attribute:"with-end",type:Boolean})],pe.prototype,"withEnd",2);f([y({type:Boolean})],pe.prototype,"disabled",2);f([y({type:Boolean,reflect:!0})],pe.prototype,"loading",2);f([y({type:Boolean,reflect:!0})],pe.prototype,"pill",2);f([y()],pe.prototype,"type",2);f([y({reflect:!0})],pe.prototype,"name",2);f([y({reflect:!0})],pe.prototype,"value",2);f([y({reflect:!0})],pe.prototype,"href",2);f([y()],pe.prototype,"target",2);f([y()],pe.prototype,"rel",2);f([y()],pe.prototype,"download",2);f([y({attribute:"formaction"})],pe.prototype,"formAction",2);f([y({attribute:"formenctype"})],pe.prototype,"formEnctype",2);f([y({attribute:"formmethod"})],pe.prototype,"formMethod",2);f([y({attribute:"formnovalidate",type:Boolean})],pe.prototype,"formNoValidate",2);f([y({attribute:"formtarget"})],pe.prototype,"formTarget",2);f([ie("disabled",{waitUntilFirstUpdate:!0})],pe.prototype,"handleDisabledChange",1);f([ie("href")],pe.prototype,"handleHrefChange",1);f([ie("loading",{waitUntilFirstUpdate:!0})],pe.prototype,"handleLoadingChange",1);pe=f([xe("wa-button")],pe);pe.disableWarning?.("change-in-update");/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var sl=re`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var rs=class extends Ee{constructor(){super(...arguments),this.localize=new Ve(this)}render(){return J`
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
    `}};rs.css=sl;rs=f([xe("wa-spinner")],rs);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var al=class extends Event{constructor(){super("wa-error",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ll=class extends Event{constructor(){super("wa-load",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var cl=re`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var is="",ss="";function vo(){return is||(is=document.querySelector("[data-fa-family]")?.getAttribute("data-fa-family")||"classic"),is}function Gn(){return ss||(ss=document.querySelector("[data-fa-variant]")?.getAttribute("data-fa-variant")||"solid"),ss}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ih="",as="";function dl(){return ih.replace(/\/$/,"")}function sh(e){as=e}function pl(){if(!as){let e=document.querySelector("[data-fa-kit-code]");e&&sh(e.getAttribute("data-fa-kit-code")||"")}return as}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ul="7.3.0";function ls(e,t,o){let n="solid";return t==="chisel"&&(n="chisel-regular"),t==="etch"&&(n="etch-solid"),t==="graphite"&&(n="graphite-thin"),t==="jelly"&&(n="jelly-regular",o==="duo-regular"&&(n="jelly-duo-regular"),o==="fill-regular"&&(n="jelly-fill-regular")),t==="jelly-duo"&&(n="jelly-duo-regular"),t==="jelly-fill"&&(n="jelly-fill-regular"),t==="notdog"&&(o==="solid"&&(n="notdog-solid"),o==="duo-solid"&&(n="notdog-duo-solid")),t==="notdog-duo"&&(n="notdog-duo-solid"),t==="slab"&&((o==="solid"||o==="regular")&&(n="slab-regular"),o==="press-regular"&&(n="slab-press-regular")),t==="slab-press"&&(n="slab-press-regular"),t==="slab-duo"&&(n="slab-duo-regular"),t==="slab-press-duo"&&(n="slab-press-duo-regular"),t==="thumbprint"&&(n="thumbprint-light"),t==="utility"&&(n="utility-semibold"),t==="utility-duo"&&(n="utility-duo-semibold"),t==="utility-fill"&&(n="utility-fill-semibold"),t==="whiteboard"&&(n="whiteboard-semibold"),t==="mosaic"&&(n="mosaic-solid"),t==="pixel"&&(n="pixel-regular"),t==="vellum"&&(n="vellum-solid"),t==="classic"&&(o==="thin"&&(n="thin"),o==="light"&&(n="light"),o==="regular"&&(n="regular"),o==="solid"&&(n="solid")),t==="duotone"&&(o==="thin"&&(n="duotone-thin"),o==="light"&&(n="duotone-light"),o==="regular"&&(n="duotone-regular"),o==="solid"&&(n="duotone")),t==="sharp"&&(o==="thin"&&(n="sharp-thin"),o==="light"&&(n="sharp-light"),o==="regular"&&(n="sharp-regular"),o==="solid"&&(n="sharp-solid")),t==="sharp-duotone"&&(o==="thin"&&(n="sharp-duotone-thin"),o==="light"&&(n="sharp-duotone-light"),o==="regular"&&(n="sharp-duotone-regular"),o==="solid"&&(n="sharp-duotone-solid")),t==="brands"&&(n="brands"),n}function ah(e,t,o){let n=ls(e,t,o),r=dl();if(r)return`${r}/${n}/${e}.svg`;let i=pl();return i.length>0?`https://ka-p.fontawesome.com/releases/v${ul}/svgs/${n}/${e}.svg?token=${encodeURIComponent(i)}`:`https://ka-f.fontawesome.com/releases/v${ul}/svgs/${n}/${e}.svg`}var lh={name:"default",resolver:(e,t,o)=>ah(e,t||vo(),o||Gn()),mutator:(e,t)=>{if(e.hasAttribute("fill")||e.setAttribute("fill","currentColor"),t&&!e.hasAttribute("data-duotone-initialized")){let o=t.family||vo(),{variant:n}=t;if(o==="duotone"||o==="sharp-duotone"||o==="notdog-duo"||o==="notdog"&&n==="duo-solid"||o==="jelly-duo"||o==="jelly"&&n==="duo-regular"||o==="utility-duo"||o==="slab-duo"||o==="slab-press-duo"||o==="thumbprint"){let r=[...e.querySelectorAll("path")],i=r.find(a=>!a.hasAttribute("opacity")),s=r.find(a=>a.hasAttribute("opacity"));if(!i||!s)return;if(i.setAttribute("data-duotone-primary",""),s.setAttribute("data-duotone-secondary",""),t.swapOpacity&&i&&s){let a=s.getAttribute("opacity")||"0.4";i.style.setProperty("--path-opacity",a),s.style.setProperty("--path-opacity","1")}e.setAttribute("data-duotone-initialized","")}}}},hl=lh;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ml={};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function ch(e){return`data:image/svg+xml,${encodeURIComponent(e)}`}var Kn={solid:{"align-center":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M352 64c0-17.7-14.3-32-32-32L128 32c-17.7 0-32 14.3-32 32s14.3 32 32 32l192 0c17.7 0 32-14.3 32-32zm96 128c0-17.7-14.3-32-32-32L32 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32zM0 448c0 17.7 14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 416c-17.7 0-32 14.3-32 32zM352 320c0-17.7-14.3-32-32-32l-192 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l192 0c17.7 0 32-14.3 32-32z"/></svg>',"align-justify":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M448 64c0-17.7-14.3-32-32-32L32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l384 0c17.7 0 32-14.3 32-32zm0 256c0-17.7-14.3-32-32-32L32 288c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32zM0 192c0 17.7 14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 160c-17.7 0-32 14.3-32 32zM448 448c0-17.7-14.3-32-32-32L32 416c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32z"/></svg>',"align-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M288 64c0 17.7-14.3 32-32 32L32 96C14.3 96 0 81.7 0 64S14.3 32 32 32l224 0c17.7 0 32 14.3 32 32zm0 256c0 17.7-14.3 32-32 32L32 352c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32zM0 192c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 224c-17.7 0-32-14.3-32-32zM448 448c0 17.7-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"/></svg>',"align-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M448 64c0 17.7-14.3 32-32 32L192 96c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32zm0 256c0 17.7-14.3 32-32 32l-224 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32zM0 192c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 224c-17.7 0-32-14.3-32-32zM448 448c0 17.7-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"/></svg>',"arrow-down":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M169.4 502.6c12.5 12.5 32.8 12.5 45.3 0l160-160c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L224 402.7 224 32c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 370.7-105.4-105.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l160 160z"/></svg>',"arrow-up":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M214.6 9.4c-12.5-12.5-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L160 109.3 160 480c0 17.7 14.3 32 32 32s32-14.3 32-32l0-370.7 105.4 105.4c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-160-160z"/></svg>',"arrow-up-right-from-square":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M320 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l82.7 0-201.4 201.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L448 109.3 448 192c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160c0-17.7-14.3-32-32-32L320 0zM80 96C35.8 96 0 131.8 0 176L0 432c0 44.2 35.8 80 80 80l256 0c44.2 0 80-35.8 80-80l0-80c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 80c0 8.8-7.2 16-16 16L80 448c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l80 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L80 96z"/></svg>',backward:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M236.3 107.1C247.9 96 265 92.9 279.7 99.2C294.4 105.5 304 120 304 136L304 272.3L476.3 107.2C487.9 96 505 92.9 519.7 99.2C534.4 105.5 544 120 544 136L544 504C544 520 534.4 534.5 519.7 540.8C505 547.1 487.9 544 476.3 532.9L304 367.7L304 504C304 520 294.4 534.5 279.7 540.8C265 547.1 247.9 544 236.3 532.9L44.3 348.9C36.5 341.3 32 330.9 32 320C32 309.1 36.5 298.7 44.3 291.1L236.3 107.1z"/></svg>',"backward-step":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M491 100.8C478.1 93.8 462.3 94.5 450 102.6L192 272.1L192 128C192 110.3 177.7 96 160 96C142.3 96 128 110.3 128 128L128 512C128 529.7 142.3 544 160 544C177.7 544 192 529.7 192 512L192 367.9L450 537.5C462.3 545.6 478 546.3 491 539.3C504 532.3 512 518.8 512 504.1L512 136.1C512 121.4 503.9 107.9 491 100.9z"/></svg>',bars:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2026 Fonticons, Inc. --><path d="M0 96C0 78.3 14.3 64 32 64l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 128C14.3 128 0 113.7 0 96zM0 256c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32zM448 416c0 17.7-14.3 32-32 32L32 448c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"/></svg>',"angles-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M77.3 256 214.7 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256zm192 0L406.7 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L269.3 256z"/></svg>',"angles-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M434.7 256 297.3 118.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l160 160c12.5 12.5 12.5 32.8 0 45.3l-160 160c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L434.7 256zm-192 0L105.3 118.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l160 160c12.5 12.5 12.5 32.8 0 45.3l-160 160c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L242.7 256z"/></svg>',bold:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l32 0 0 320-32 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l224 0c70.7 0 128-57.3 128-128 0-46.5-24.8-87.3-62-109.7 18.7-22.3 30-51 30-82.3 0-70.7-57.3-128-128-128L32 32zM288 160c0 35.3-28.7 64-64 64l-96 0 0-128 96 0c35.3 0 64 28.7 64 64zM128 416l0-128 128 0c35.3 0 64 28.7 64 64s-28.7 64-64 64l-128 0z"/></svg>',check:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M434.8 70.1c14.3 10.4 17.5 30.4 7.1 44.7l-256 352c-5.5 7.6-14 12.3-23.4 13.1s-18.5-2.7-25.1-9.3l-128-128c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l101.5 101.5 234-321.7c10.4-14.3 30.4-17.5 44.7-7.1z"/></svg>',"chevron-down":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M201.4 406.6c12.5 12.5 32.8 12.5 45.3 0l192-192c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L224 338.7 54.6 169.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l192 192z"/></svg>',"chevron-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M9.4 233.4c-12.5 12.5-12.5 32.8 0 45.3l192 192c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256 246.6 86.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-192 192z"/></svg>',"chevron-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M311.1 233.4c12.5 12.5 12.5 32.8 0 45.3l-192 192c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L243.2 256 73.9 86.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l192 192z"/></svg>',circle:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z"/></svg>',"closed-captioning":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M64 192C64 156.7 92.7 128 128 128L512 128C547.3 128 576 156.7 576 192L576 448C576 483.3 547.3 512 512 512L128 512C92.7 512 64 483.3 64 448L64 192zM216 272L248 272C252.4 272 256 275.6 256 280C256 293.3 266.7 304 280 304C293.3 304 304 293.3 304 280C304 249.1 278.9 224 248 224L216 224C185.1 224 160 249.1 160 280L160 360C160 390.9 185.1 416 216 416L248 416C278.9 416 304 390.9 304 360C304 346.7 293.3 336 280 336C266.7 336 256 346.7 256 360C256 364.4 252.4 368 248 368L216 368C211.6 368 208 364.4 208 360L208 280C208 275.6 211.6 272 216 272zM384 280C384 275.6 387.6 272 392 272L424 272C428.4 272 432 275.6 432 280C432 293.3 442.7 304 456 304C469.3 304 480 293.3 480 280C480 249.1 454.9 224 424 224L392 224C361.1 224 336 249.1 336 280L336 360C336 390.9 361.1 416 392 416L424 416C454.9 416 480 390.9 480 360C480 346.7 469.3 336 456 336C442.7 336 432 346.7 432 360C432 364.4 428.4 368 424 368L392 368C387.6 368 384 364.4 384 360L384 280z"/></svg>',"closed-captioning-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M39 39.1C48.4 29.7 63.6 29.7 72.9 39.1L161.8 128L512 128C547.3 128 576 156.7 576 192L576 448C576 473.5 561.1 495.4 539.6 505.8L601 567.1C610.4 576.5 610.4 591.7 601 601C591.6 610.3 576.4 610.4 567.1 601L39 73.1C29.7 63.7 29.7 48.5 39 39.1zM384 350.1L384 279.9C384 275.5 387.6 271.9 392 271.9L424 271.9C428.4 271.9 432 275.5 432 279.9C432 293.2 442.7 303.9 456 303.9C469.3 303.9 480 293.2 480 279.9C480 249 454.9 223.9 424 223.9L392 223.9C361.1 223.9 336 249 336 279.9L336 302.1L384 350.1zM445.5 411.6C465.7 403.2 480 383.2 480 359.9C480 346.6 469.3 335.9 456 335.9C442.7 335.9 432 346.6 432 359.9C432 364.3 428.4 367.9 424 367.9L401.8 367.9L445.5 411.6zM162.3 264.1C160.8 269.1 160 274.5 160 280L160 360C160 390.9 185.1 416 216 416L248 416C266.1 416 282.1 407.5 292.4 394.2L410.2 512L128 512C92.7 512 64 483.3 64 448L64 192C64 184.2 65.4 176.7 68 169.8L162.3 264.1zM256.1 357.9C256 358.6 256 359.3 256 360C256 364.4 252.4 368 248 368L216 368C211.6 368 208 364.4 208 360L208 309.8L256.1 357.9z"/></svg>',code:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M360.8 1.2c-17-4.9-34.7 5-39.6 22l-128 448c-4.9 17 5 34.7 22 39.6s34.7-5 39.6-22l128-448c4.9-17-5-34.7-22-39.6zm64.6 136.1c-12.5 12.5-12.5 32.8 0 45.3l73.4 73.4-73.4 73.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l96-96c12.5-12.5 12.5-32.8 0-45.3l-96-96c-12.5-12.5-32.8-12.5-45.3 0zm-274.7 0c-12.5-12.5-32.8-12.5-45.3 0l-96 96c-12.5 12.5-12.5 32.8 0 45.3l96 96c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256 150.6 182.6c12.5-12.5 12.5-32.8 0-45.3z"/></svg>',compress:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M160 64c0-17.7-14.3-32-32-32S96 46.3 96 64l0 64-64 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l96 0c17.7 0 32-14.3 32-32l0-96zM32 320c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0 0 64c0 17.7 14.3 32 32 32s32-14.3 32-32l0-96c0-17.7-14.3-32-32-32l-96 0zM352 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 96c0 17.7 14.3 32 32 32l96 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-64 0 0-64zM320 320c-17.7 0-32 14.3-32 32l0 96c0 17.7 14.3 32 32 32s32-14.3 32-32l0-64 64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-96 0z"/></svg>',ellipsis:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.3.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M96 320C96 289.1 121.1 264 152 264C182.9 264 208 289.1 208 320C208 350.9 182.9 376 152 376C121.1 376 96 350.9 96 320zM264 320C264 289.1 289.1 264 320 264C350.9 264 376 289.1 376 320C376 350.9 350.9 376 320 376C289.1 376 264 350.9 264 320zM488 264C518.9 264 544 289.1 544 320C544 350.9 518.9 376 488 376C457.1 376 432 350.9 432 320C432 289.1 457.1 264 488 264z"/></svg>',"ellipsis-vertical":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M320 208C289.1 208 264 182.9 264 152C264 121.1 289.1 96 320 96C350.9 96 376 121.1 376 152C376 182.9 350.9 208 320 208zM320 432C350.9 432 376 457.1 376 488C376 518.9 350.9 544 320 544C289.1 544 264 518.9 264 488C264 457.1 289.1 432 320 432zM376 320C376 350.9 350.9 376 320 376C289.1 376 264 350.9 264 320C264 289.1 289.1 264 320 264C350.9 264 376 289.1 376 320z"/></svg>',eraser:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M178.5 416l123 0 65.3-65.3-173.5-173.5-126.7 126.7 112 112zM224 480l-45.5 0c-17 0-33.3-6.7-45.3-18.7L17 345C6.1 334.1 0 319.4 0 304s6.1-30.1 17-41L263 17C273.9 6.1 288.6 0 304 0s30.1 6.1 41 17L527 199c10.9 10.9 17 25.6 17 41s-6.1 30.1-17 41l-135 135 120 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-288 0z"/></svg>',expand:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 96C110.3 96 96 110.3 96 128L96 224C96 241.7 110.3 256 128 256C145.7 256 160 241.7 160 224L160 160L224 160C241.7 160 256 145.7 256 128C256 110.3 241.7 96 224 96L128 96zM160 416C160 398.3 145.7 384 128 384C110.3 384 96 398.3 96 416L96 512C96 529.7 110.3 544 128 544L224 544C241.7 544 256 529.7 256 512C256 494.3 241.7 480 224 480L160 480L160 416zM416 96C398.3 96 384 110.3 384 128C384 145.7 398.3 160 416 160L480 160L480 224C480 241.7 494.3 256 512 256C529.7 256 544 241.7 544 224L544 128C544 110.3 529.7 96 512 96L416 96zM544 416C544 398.3 529.7 384 512 384C494.3 384 480 398.3 480 416L480 480L416 480C398.3 480 384 494.3 384 512C384 529.7 398.3 544 416 544L512 544C529.7 544 544 529.7 544 512L544 416z"/></svg>',eyedropper:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M341.6 29.2l-101.6 101.6-9.4-9.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-9.4-9.4 101.6-101.6c39-39 39-102.2 0-141.1s-102.2-39-141.1 0zM55.4 323.3c-15 15-23.4 35.4-23.4 56.6l0 42.4-26.6 39.9c-8.5 12.7-6.8 29.6 4 40.4s27.7 12.5 40.4 4l39.9-26.6 42.4 0c21.2 0 41.6-8.4 56.6-23.4l109.4-109.4-45.3-45.3-109.4 109.4c-3 3-7.1 4.7-11.3 4.7l-36.1 0 0-36.1c0-4.2 1.7-8.3 4.7-11.3l109.4-109.4-45.3-45.3-109.4 109.4z"/></svg>',"fill-drip":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M309.7 71.6l-64.4 64.4 33.4 33.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0l-33.4-33.4-96.4 96.4c-2.9 2.9-5.1 6.5-6.3 10.3l321.5 0 53.7-53.7c4.9-4.9 7.6-11.5 7.6-18.3s-2.7-13.5-7.6-18.3L346.3 71.6C341.5 66.7 334.9 64 328 64s-13.5 2.7-18.3 7.6zM58.3 232.4l96.4-96.4-49.4-49.4c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0L200 90.7 264.4 26.3C281.3 9.5 304.1 0 328 0s46.7 9.5 63.6 26.3L517.7 152.4C534.5 169.3 544 192.1 544 216s-9.5 46.7-26.3 63.6L311.6 485.7C294.7 502.5 271.9 512 248 512s-46.7-9.5-63.6-26.3L58.3 359.6C41.5 342.7 32 319.9 32 296s9.5-46.7 26.3-63.6zM512 544c-35.3 0-64-28.7-64-64 0-25.2 32.6-79.6 51.2-108.7 6-9.4 19.5-9.4 25.5 0 18.7 29.1 51.2 83.5 51.2 108.7 0 35.3-28.7 64-64 64z"/></svg>',film:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 96C0 60.7 28.7 32 64 32l320 0c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96zM48 368l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0c-8.8 0-16 7.2-16 16zm304-16c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0zM48 240l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0c-8.8 0-16 7.2-16 16zm304-16c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0zM48 112l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16L64 96c-8.8 0-16 7.2-16 16zM352 96c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0z"/></svg>',filter:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 64C19.1 64 7.4 71.8 2.4 83.8S.2 109.5 9.4 118.6L192 301.3 192 416c0 8.5 3.4 16.6 9.4 22.6l64 64c9.2 9.2 22.9 11.9 34.9 6.9S320 492.9 320 480l0-178.7 182.6-182.6c9.2-9.2 11.9-22.9 6.9-34.9S492.9 64 480 64L32 64z"/></svg>',font:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M285.1 50.7C279.9 39.3 268.5 32 256 32s-23.9 7.3-29.1 18.7L59.5 416 48 416c-17.7 0-32 14.3-32 32s14.3 32 32 32l88 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-6.1 0 22-48 208.3 0 22 48-6.1 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l88 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-11.5 0-167.4-365.3zM330.8 304L181.2 304 256 140.8 330.8 304z"/></svg>',forward:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M403.7 107.1C392.1 96 375 92.9 360.3 99.2C345.6 105.5 336 120 336 136L336 272.3L163.7 107.2C152.1 96 135 92.9 120.3 99.2C105.6 105.5 96 120 96 136L96 504C96 520 105.6 534.5 120.3 540.8C135 547.1 152.1 544 163.7 532.9L336 367.7L336 504C336 520 345.6 534.5 360.3 540.8C375 547.1 392.1 544 403.7 532.9L595.7 348.9C603.6 341.4 608 330.9 608 320C608 309.1 603.5 298.7 595.7 291.1L403.7 107.1z"/></svg>',file:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M192 64C156.7 64 128 92.7 128 128L128 512C128 547.3 156.7 576 192 576L448 576C483.3 576 512 547.3 512 512L512 234.5C512 217.5 505.3 201.2 493.3 189.2L386.7 82.7C374.7 70.7 358.5 64 341.5 64L192 64zM453.5 240L360 240C346.7 240 336 229.3 336 216L336 122.5L453.5 240z"/></svg>',"file-audio":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM389.8 307.7C380.7 301.4 368.3 303.6 362 312.7C355.7 321.8 357.9 334.2 367 340.5C390.9 357.2 406.4 384.8 406.4 416C406.4 447.2 390.8 474.9 367 491.5C357.9 497.8 355.7 510.3 362 519.3C368.3 528.3 380.8 530.6 389.8 524.3C423.9 500.5 446.4 460.8 446.4 416C446.4 371.2 424 331.5 389.8 307.7zM208 376C199.2 376 192 383.2 192 392L192 440C192 448.8 199.2 456 208 456L232 456L259.2 490C262.2 493.8 266.8 496 271.7 496L272 496C280.8 496 288 488.8 288 480L288 352C288 343.2 280.8 336 272 336L271.7 336C266.8 336 262.2 338.2 259.2 342L232 376L208 376zM336 448.2C336 458.9 346.5 466.4 354.9 459.8C367.8 449.5 376 433.7 376 416C376 398.3 367.8 382.5 354.9 372.2C346.5 365.5 336 373.1 336 383.8L336 448.3z"/></svg>',"file-code":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM282.2 359.6C290.8 349.5 289.7 334.4 279.6 325.8C269.5 317.2 254.4 318.3 245.8 328.4L197.8 384.4C190.1 393.4 190.1 406.6 197.8 415.6L245.8 471.6C254.4 481.7 269.6 482.8 279.6 474.2C289.6 465.6 290.8 450.4 282.2 440.4L247.6 400L282.2 359.6zM394.2 328.4C385.6 318.3 370.4 317.2 360.4 325.8C350.4 334.4 349.2 349.6 357.8 359.6L392.4 400L357.8 440.4C349.2 450.5 350.3 465.6 360.4 474.2C370.5 482.8 385.6 481.7 394.2 471.6L442.2 415.6C449.9 406.6 449.9 393.4 442.2 384.4L394.2 328.4z"/></svg>',"file-excel":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM292 330.7C284.6 319.7 269.7 316.7 258.7 324C247.7 331.3 244.7 346.3 252 357.3L291.2 416L252 474.7C244.6 485.7 247.6 500.6 258.7 508C269.8 515.4 284.6 512.4 292 501.3L320 459.3L348 501.3C355.4 512.3 370.3 515.3 381.3 508C392.3 500.7 395.3 485.7 388 474.7L348.8 416L388 357.3C395.4 346.3 392.4 331.4 381.3 324C370.2 316.6 355.4 319.6 348 330.7L320 372.7L292 330.7z"/></svg>',"file-image":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM256 320C256 302.3 241.7 288 224 288C206.3 288 192 302.3 192 320C192 337.7 206.3 352 224 352C241.7 352 256 337.7 256 320zM220.6 512L419.4 512C435.2 512 448 499.2 448 483.4C448 476.1 445.2 469 440.1 463.7L343.3 361.9C337.3 355.6 328.9 352 320.1 352L319.8 352C311 352 302.7 355.6 296.6 361.9L199.9 463.7C194.8 469 192 476.1 192 483.4C192 499.2 204.8 512 220.6 512z"/></svg>',"file-pdf":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 64C92.7 64 64 92.7 64 128L64 512C64 547.3 92.7 576 128 576L208 576L208 464C208 428.7 236.7 400 272 400L448 400L448 234.5C448 217.5 441.3 201.2 429.3 189.2L322.7 82.7C310.7 70.7 294.5 64 277.5 64L128 64zM389.5 240L296 240C282.7 240 272 229.3 272 216L272 122.5L389.5 240zM272 444C261 444 252 453 252 464L252 592C252 603 261 612 272 612C283 612 292 603 292 592L292 564L304 564C337.1 564 364 537.1 364 504C364 470.9 337.1 444 304 444L272 444zM304 524L292 524L292 484L304 484C315 484 324 493 324 504C324 515 315 524 304 524zM400 444C389 444 380 453 380 464L380 592C380 603 389 612 400 612L432 612C460.7 612 484 588.7 484 560L484 496C484 467.3 460.7 444 432 444L400 444zM420 572L420 484L432 484C438.6 484 444 489.4 444 496L444 560C444 566.6 438.6 572 432 572L420 572zM508 464L508 592C508 603 517 612 528 612C539 612 548 603 548 592L548 548L576 548C587 548 596 539 596 528C596 517 587 508 576 508L548 508L548 484L576 484C587 484 596 475 596 464C596 453 587 444 576 444L528 444C517 444 508 453 508 464z"/></svg>',"file-powerpoint":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM280 320C266.7 320 256 330.7 256 344L256 488C256 501.3 266.7 512 280 512C293.3 512 304 501.3 304 488L304 464L328 464C367.8 464 400 431.8 400 392C400 352.2 367.8 320 328 320L280 320zM328 416L304 416L304 368L328 368C341.3 368 352 378.7 352 392C352 405.3 341.3 416 328 416z"/></svg>',"file-video":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM208 368L208 464C208 481.7 222.3 496 240 496L336 496C353.7 496 368 481.7 368 464L368 440L403 475C406.2 478.2 410.5 480 415 480C424.4 480 432 472.4 432 463L432 368.9C432 359.5 424.4 351.9 415 351.9C410.5 351.9 406.2 353.7 403 356.9L368 391.9L368 367.9C368 350.2 353.7 335.9 336 335.9L240 335.9C222.3 335.9 208 350.2 208 367.9z"/></svg>',"file-word":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM263.4 338.8C260.5 325.9 247.7 317.7 234.8 320.6C221.9 323.5 213.7 336.3 216.6 349.2L248.6 493.2C250.9 503.7 260 511.4 270.8 512C281.6 512.6 291.4 505.9 294.8 495.6L320 419.9L345.2 495.6C348.6 505.8 358.4 512.5 369.2 512C380 511.5 389.1 503.8 391.4 493.2L423.4 349.2C426.3 336.3 418.1 323.4 405.2 320.6C392.3 317.8 379.4 325.9 376.6 338.8L363.4 398.2L342.8 336.4C339.5 326.6 330.4 320 320 320C309.6 320 300.5 326.6 297.2 336.4L276.6 398.2L263.4 338.8z"/></svg>',"file-zipper":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM192 136C192 149.3 202.7 160 216 160L264 160C277.3 160 288 149.3 288 136C288 122.7 277.3 112 264 112L216 112C202.7 112 192 122.7 192 136zM192 232C192 245.3 202.7 256 216 256L264 256C277.3 256 288 245.3 288 232C288 218.7 277.3 208 264 208L216 208C202.7 208 192 218.7 192 232zM256 304L224 304C206.3 304 192 318.3 192 336L192 384C192 410.5 213.5 432 240 432C266.5 432 288 410.5 288 384L288 336C288 318.3 273.7 304 256 304zM240 368C248.8 368 256 375.2 256 384C256 392.8 248.8 400 240 400C231.2 400 224 392.8 224 384C224 375.2 231.2 368 240 368z"/></svg>',"forward-step":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M21 36.8c12.9-7 28.7-6.3 41 1.8L320 208.1 320 64c0-17.7 14.3-32 32-32s32 14.3 32 32l0 384c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-144.1-258 169.6c-12.3 8.1-28 8.8-41 1.8S0 454.7 0 440L0 72C0 57.3 8.1 43.8 21 36.8z"/></svg>',gauge:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zm320 96c0-26.9-16.5-49.9-40-59.3L280 120c0-13.3-10.7-24-24-24s-24 10.7-24 24l0 172.7c-23.5 9.5-40 32.5-40 59.3 0 35.3 28.7 64 64 64s64-28.7 64-64zM144 176a32 32 0 1 0 0-64 32 32 0 1 0 0 64zm-16 80a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm288 32a32 32 0 1 0 0-64 32 32 0 1 0 0 64zM400 144a32 32 0 1 0 -64 0 32 32 0 1 0 64 0z"/></svg>',gear:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M259.1 73.5C262.1 58.7 275.2 48 290.4 48L350.2 48C365.4 48 378.5 58.7 381.5 73.5L396 143.5C410.1 149.5 423.3 157.2 435.3 166.3L503.1 143.8C517.5 139 533.3 145 540.9 158.2L570.8 210C578.4 223.2 575.7 239.8 564.3 249.9L511 297.3C511.9 304.7 512.3 312.3 512.3 320C512.3 327.7 511.8 335.3 511 342.7L564.4 390.2C575.8 400.3 578.4 417 570.9 430.1L541 481.9C533.4 495 517.6 501.1 503.2 496.3L435.4 473.8C423.3 482.9 410.1 490.5 396.1 496.6L381.7 566.5C378.6 581.4 365.5 592 350.4 592L290.6 592C275.4 592 262.3 581.3 259.3 566.5L244.9 496.6C230.8 490.6 217.7 482.9 205.6 473.8L137.5 496.3C123.1 501.1 107.3 495.1 99.7 481.9L69.8 430.1C62.2 416.9 64.9 400.3 76.3 390.2L129.7 342.7C128.8 335.3 128.4 327.7 128.4 320C128.4 312.3 128.9 304.7 129.7 297.3L76.3 249.8C64.9 239.7 62.3 223 69.8 209.9L99.7 158.1C107.3 144.9 123.1 138.9 137.5 143.7L205.3 166.2C217.4 157.1 230.6 149.5 244.6 143.4L259.1 73.5zM320.3 400C364.5 399.8 400.2 363.9 400 319.7C399.8 275.5 363.9 239.8 319.7 240C275.5 240.2 239.8 276.1 240 320.3C240.2 364.5 276.1 400.2 320.3 400z"/></svg>',"grip-lines":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 288c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 288zm0-128c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 160z"/></svg>',"grip-vertical":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M128 40c0-22.1-17.9-40-40-40L40 0C17.9 0 0 17.9 0 40L0 88c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48zm0 192c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48zM0 424l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40zM320 40c0-22.1-17.9-40-40-40L232 0c-22.1 0-40 17.9-40 40l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48zM192 232l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40zM320 424c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48z"/></svg>',heading:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 64C0 46.3 14.3 32 32 32l96 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-16 0 0 112 224 0 0-112-16 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l96 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-16 0 0 320 16 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-96 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l16 0 0-144-224 0 0 144 16 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-96 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l16 0 0-320-16 0C14.3 96 0 81.7 0 64z"/></svg>',highlighter:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M315 315L473.4 99.9 444.1 70.6 229 229 315 315zm-187 5l0 0 0-71.7c0-15.3 7.2-29.6 19.5-38.6L420.6 8.4C428 2.9 437 0 446.2 0 457.6 0 468.5 4.5 476.6 12.6l54.8 54.8c8.1 8.1 12.6 19 12.6 30.5 0 9.2-2.9 18.2-8.4 25.6L334.4 396.5c-9 12.3-23.4 19.5-38.6 19.5l-71.7 0-25.4 25.4c-12.5 12.5-32.8 12.5-45.3 0l-50.7-50.7c-12.5-12.5-12.5-32.8 0-45.3L128 320zM7 466.3l51.7-51.7 70.6 70.6-19.7 19.7c-4.5 4.5-10.6 7-17 7L24 512c-13.3 0-24-10.7-24-24l0-4.7c0-6.4 2.5-12.5 7-17z"/></svg>',image:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M64 32C28.7 32 0 60.7 0 96L0 416c0 35.3 28.7 64 64 64l320 0c35.3 0 64-28.7 64-64l0-320c0-35.3-28.7-64-64-64L64 32zm64 80a48 48 0 1 1 0 96 48 48 0 1 1 0-96zM272 224c8.4 0 16.1 4.4 20.5 11.5l88 144c4.5 7.4 4.7 16.7 .5 24.3S368.7 416 360 416L88 416c-8.9 0-17.2-5-21.3-12.9s-3.5-17.5 1.6-24.8l56-80c4.5-6.4 11.8-10.2 19.7-10.2s15.2 3.8 19.7 10.2l26.4 37.8 61.4-100.5c4.4-7.1 12.1-11.5 20.5-11.5z"/></svg>',indent:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 64C0 46.3 14.3 32 32 32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 96C14.3 96 0 81.7 0 64zM192 192c0-17.7 14.3-32 32-32l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32zm32 96l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zM0 448c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32zM127.8 268.6L25.8 347.9C15.3 356.1 0 348.6 0 335.3L0 176.7c0-13.3 15.3-20.8 25.8-12.6l101.9 79.3c8.2 6.4 8.2 18.9 0 25.3z"/></svg>',indeterminate:'<svg part="indeterminate-icon" class="icon" viewBox="0 0 16 16"><g stroke="none" stroke-width="1" fill="none" fill-rule="evenodd" stroke-linecap="round"><g stroke="currentColor" stroke-width="2"><g transform="translate(2.285714 6.857143)"><path d="M10.2857143,1.14285714 L1.14285714,1.14285714"/></g></g></g></svg>',italic:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 64c0-17.7 14.3-32 32-32l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-58.7 0-133.3 320 64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l58.7 0 133.3-320-64 0c-17.7 0-32-14.3-32-32z"/></svg>',link:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M419.5 96c-16.6 0-32.7 4.5-46.8 12.7-15.8-16-34.2-29.4-54.5-39.5 28.2-24 64.1-37.2 101.3-37.2 86.4 0 156.5 70 156.5 156.5 0 41.5-16.5 81.3-45.8 110.6l-71.1 71.1c-29.3 29.3-69.1 45.8-110.6 45.8-86.4 0-156.5-70-156.5-156.5 0-1.5 0-3 .1-4.5 .5-17.7 15.2-31.6 32.9-31.1s31.6 15.2 31.1 32.9c0 .9 0 1.8 0 2.6 0 51.1 41.4 92.5 92.5 92.5 24.5 0 48-9.7 65.4-27.1l71.1-71.1c17.3-17.3 27.1-40.9 27.1-65.4 0-51.1-41.4-92.5-92.5-92.5zM275.2 173.3c-1.9-.8-3.8-1.9-5.5-3.1-12.6-6.5-27-10.2-42.1-10.2-24.5 0-48 9.7-65.4 27.1L91.1 258.2c-17.3 17.3-27.1 40.9-27.1 65.4 0 51.1 41.4 92.5 92.5 92.5 16.5 0 32.6-4.4 46.7-12.6 15.8 16 34.2 29.4 54.6 39.5-28.2 23.9-64 37.2-101.3 37.2-86.4 0-156.5-70-156.5-156.5 0-41.5 16.5-81.3 45.8-110.6l71.1-71.1c29.3-29.3 69.1-45.8 110.6-45.8 86.6 0 156.5 70.6 156.5 156.9 0 1.3 0 2.6 0 3.9-.4 17.7-15.1 31.6-32.8 31.2s-31.6-15.1-31.2-32.8c0-.8 0-1.5 0-2.3 0-33.7-18-63.3-44.8-79.6z"/></svg>',"link-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-122-122c4.2-3.4 8.3-7.1 12.1-10.9l71.1-71.1c29.3-29.3 45.8-69.1 45.8-110.6 0-86.4-70-156.5-156.5-156.5-37.3 0-73.1 13.3-101.3 37.2 20.3 10.1 38.7 23.5 54.5 39.5 14.1-8.3 30.2-12.7 46.8-12.7 51.1 0 92.5 41.4 92.5 92.5 0 24.5-9.7 48-27.1 65.4l-71.1 71.1c-3.9 3.9-8.1 7.4-12.6 10.5l-47.5-47.5c16.5-.9 29.7-14.4 30.2-31.1 0-1.3 0-2.6 0-3.9 0-86.3-69.9-156.9-156.5-156.9-19.2 0-37.9 3.5-55.5 10.2L41-24.9zM225.9 160c.6 0 1.1 0 1.7 0 15.1 0 29.5 3.7 42.1 10.2 1.8 1.2 3.6 2.3 5.5 3.1 26.8 16.3 44.8 45.9 44.8 79.6 0 .4 0 .8 0 1.2L225.9 160zM346.2 416L192 261.8c1.2 84.6 69.6 152.9 154.1 154.1zM139.7 209.5l-45.3-45.3-48.6 48.6c-29.3 29.3-45.8 69.1-45.8 110.6 0 86.4 70 156.5 156.5 156.5 37.2 0 73.1-13.3 101.3-37.2-20.3-10.1-38.8-23.5-54.6-39.5-14 8.2-30.1 12.6-46.7 12.6-51.1 0-92.5-41.4-92.5-92.5 0-24.5 9.7-48 27.1-65.4l48.6-48.6z"/></svg>',"list-ol":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 72C0 58.8 10.7 48 24 48l48 0c13.3 0 24 10.7 24 24l0 104 24 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-96 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l24 0 0-80-24 0C10.7 96 0 85.3 0 72zM30.4 301.2C41.8 292.6 55.7 288 70 288l4.9 0c33.7 0 61.1 27.4 61.1 61.1 0 19.6-9.4 37.9-25.2 49.4l-24 17.5 33.2 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-90.7 0C13.1 464 0 450.9 0 434.7 0 425.3 4.5 416.5 12.1 411l70.5-51.3c3.4-2.5 5.4-6.4 5.4-10.6 0-7.2-5.9-13.1-13.1-13.1L70 336c-3.9 0-7.7 1.3-10.8 3.6L38.4 355.2c-10.6 8-25.6 5.8-33.6-4.8S-1 324.8 9.6 316.8l20.8-15.6zM224 64l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zm0 160l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zm0 160l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32z"/></svg>',"list-ul":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 144a48 48 0 1 0 0-96 48 48 0 1 0 0 96zM192 64c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L192 64zm0 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-288 0zm0 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-288 0zM48 464a48 48 0 1 0 0-96 48 48 0 1 0 0 96zM96 256a48 48 0 1 0 -96 0 48 48 0 1 0 96 0z"/></svg>',"magnifying-glass":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM208 352a144 144 0 1 0 0-288 144 144 0 1 0 0 288z"/></svg>',"magnifying-glass-minus":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2026 Fonticons, Inc. --><path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM136 184c-13.3 0-24 10.7-24 24s10.7 24 24 24l144 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-144 0z"/></svg>',"magnifying-glass-plus":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2026 Fonticons, Inc. --><path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM208 112c-13.3 0-24 10.7-24 24l0 48-48 0c-13.3 0-24 10.7-24 24s10.7 24 24 24l48 0 0 48c0 13.3 10.7 24 24 24s24-10.7 24-24l0-48 48 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-48 0 0-48c0-13.3-10.7-24-24-24z"/></svg>',minus:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M0 256c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32z"/></svg>',outdent:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M.4 64c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-384 0C14.8 96 .4 81.7 .4 64zm192 128c0-17.7 14.3-32 32-32l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32zm32 96l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zM.4 448c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-384 0c-17.7 0-32-14.3-32-32zM.7 268.6c-8.2-6.4-8.2-18.9 0-25.3l101.9-79.3c10.5-8.2 25.8-.7 25.8 12.6l0 158.6c0 13.3-15.3 20.8-25.8 12.6L.7 268.6z"/></svg>',palette:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M512 256c0 .9 0 1.8 0 2.7-.4 36.5-33.6 61.3-70.1 61.3L344 320c-26.5 0-48 21.5-48 48 0 3.4 .4 6.7 1 9.9 2.1 10.2 6.5 20 10.8 29.9 6.1 13.8 12.1 27.5 12.1 42 0 31.8-21.6 60.7-53.4 62-3.5 .1-7 .2-10.6 .2-141.4 0-256-114.6-256-256S114.6 0 256 0 512 114.6 512 256zM128 288a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm0-96a32 32 0 1 0 0-64 32 32 0 1 0 0 64zM288 96a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm96 96a32 32 0 1 0 0-64 32 32 0 1 0 0 64z"/></svg>',paragraph:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M160 0L416 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-32 0 0 416c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-416-48 0 0 416c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-160-48 0C71.6 320 0 248.4 0 160S71.6 0 160 0z"/></svg>',paste:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M64 0C28.7 0 0 28.7 0 64L0 384c0 35.3 28.7 64 64 64l112 0 0-224c0-61.9 50.1-112 112-112l64 0 0-48c0-35.3-28.7-64-64-64L64 0zM248 112l-144 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l144 0c13.3 0 24 10.7 24 24s-10.7 24-24 24zm40 48c-35.3 0-64 28.7-64 64l0 224c0 35.3 28.7 64 64 64l160 0c35.3 0 64-28.7 64-64l0-165.5c0-17-6.7-33.3-18.7-45.3l-58.5-58.5c-12-12-28.3-18.7-45.3-18.7L288 160z"/></svg>',pause:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M48 32C21.5 32 0 53.5 0 80L0 432c0 26.5 21.5 48 48 48l64 0c26.5 0 48-21.5 48-48l0-352c0-26.5-21.5-48-48-48L48 32zm224 0c-26.5 0-48 21.5-48 48l0 352c0 26.5 21.5 48 48 48l64 0c26.5 0 48-21.5 48-48l0-352c0-26.5-21.5-48-48-48l-64 0z"/></svg>',"picture-in-picture":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M448 32c35.3 0 64 28.7 64 64l0 112-64 0 0-112-384 0 0 320 144 0 0 64-144 0-6.5-.3c-30.1-3.1-54.1-27-57.1-57.1L0 416 0 96C0 62.9 25.2 35.6 57.5 32.3L64 32 448 32zm16 224c26.5 0 48 21.5 48 48l0 128c0 26.5-21.5 48-48 48l-160 0c-26.5 0-48-21.5-48-48l0-128c0-26.5 21.5-48 48-48l160 0z"/></svg>',play:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M91.2 36.9c-12.4-6.8-27.4-6.5-39.6 .7S32 57.9 32 72l0 368c0 14.1 7.5 27.2 19.6 34.4s27.2 7.5 39.6 .7l336-184c12.8-7 20.8-20.5 20.8-35.1s-8-28.1-20.8-35.1l-336-184z"/></svg>',"play-circle":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zM188.3 147.1c-7.6 4.2-12.3 12.3-12.3 20.9l0 176c0 8.7 4.7 16.7 12.3 20.9s16.8 4.1 24.3-.5l144-88c7.1-4.4 11.5-12.1 11.5-20.5s-4.4-16.1-11.5-20.5l-144-88c-7.4-4.5-16.7-4.7-24.3-.5z"/></svg>',plus:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M352 128C352 110.3 337.7 96 320 96C302.3 96 288 110.3 288 128L288 288L128 288C110.3 288 96 302.3 96 320C96 337.7 110.3 352 128 352L288 352L288 512C288 529.7 302.3 544 320 544C337.7 544 352 529.7 352 512L352 352L512 352C529.7 352 544 337.7 544 320C544 302.3 529.7 288 512 288L352 288L352 128z"/></svg>',"quote-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 216C0 149.7 53.7 96 120 96l8 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-8 0c-30.9 0-56 25.1-56 56l0 8 64 0c35.3 0 64 28.7 64 64l0 64c0 35.3-28.7 64-64 64l-64 0c-35.3 0-64-28.7-64-64L0 216zm256 0c0-66.3 53.7-120 120-120l8 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-8 0c-30.9 0-56 25.1-56 56l0 8 64 0c35.3 0 64 28.7 64 64l0 64c0 35.3-28.7 64-64 64l-64 0c-35.3 0-64-28.7-64-64l0-136z"/></svg>',"rotate-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M24 192l144 0c9.7 0 18.5-5.8 22.2-14.8s1.7-19.3-5.2-26.2l-46.7-46.7c75.3-58.6 184.3-53.3 253.5 15.9 75 75 75 196.5 0 271.5s-196.5 75-271.5 0c-10.2-10.2-19-21.3-26.4-33-9.5-14.9-29.3-19.3-44.2-9.8s-19.3 29.3-9.8 44.2C49.7 408.7 61.4 423.5 75 437 175 537 337 537 437 437S537 175 437 75C342.8-19.3 193.3-24.7 92.7 58.8L41 7C34.1 .2 23.8-1.9 14.8 1.8S0 14.3 0 24L0 168c0 13.3 10.7 24 24 24z"/></svg>',"rotate-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M488 192l-144 0c-9.7 0-18.5-5.8-22.2-14.8s-1.7-19.3 5.2-26.2l46.7-46.7c-75.3-58.6-184.3-53.3-253.5 15.9-75 75-75 196.5 0 271.5s196.5 75 271.5 0c8.2-8.2 15.5-16.9 21.9-26.1 10.1-14.5 30.1-18 44.6-7.9s18 30.1 7.9 44.6c-8.5 12.2-18.2 23.8-29.1 34.7-100 100-262.1 100-362 0S-25 175 75 75c94.3-94.3 243.7-99.6 344.3-16.2L471 7c6.9-6.9 17.2-8.9 26.2-5.2S512 14.3 512 24l0 144c0 13.3-10.7 24-24 24z"/></svg>',star:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M309.5-18.9c-4.1-8-12.4-13.1-21.4-13.1s-17.3 5.1-21.4 13.1L193.1 125.3 33.2 150.7c-8.9 1.4-16.3 7.7-19.1 16.3s-.5 18 5.8 24.4l114.4 114.5-25.2 159.9c-1.4 8.9 2.3 17.9 9.6 23.2s16.9 6.1 25 2L288.1 417.6 432.4 491c8 4.1 17.7 3.3 25-2s11-14.2 9.6-23.2L441.7 305.9 556.1 191.4c6.4-6.4 8.6-15.8 5.8-24.4s-10.1-14.9-19.1-16.3L383 125.3 309.5-18.9z"/></svg>',strikethrough:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M96 157.5C96 88.2 152.2 32 221.5 32L368 32c17.7 0 32 14.3 32 32s-14.3 32-32 32L221.5 96c-34 0-61.5 27.5-61.5 61.5 0 31 23.1 57.2 53.9 61l44.1 5.5 222 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32s14.3-32 32-32l83.1 0C103 204.6 96 181.8 96 157.5zM349.2 336l65.5 0c.9 6.1 1.4 12.2 1.4 18.5 0 69.3-56.2 125.5-125.5 125.5L144 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l146.5 0c34 0 61.5-27.5 61.5-61.5 0-6.4-1-12.7-2.8-18.5z"/></svg>',subscript:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M96 64C78.3 64 64 78.3 64 96s14.3 32 32 32l15.3 0 89.6 128-89.6 128-15.3 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l32 0c10.4 0 20.2-5.1 26.2-13.6L240 311.8 325.8 434.4c6 8.6 15.8 13.6 26.2 13.6l32 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-15.3 0-89.6-128 89.6-128 15.3 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-32 0c-10.4 0-20.2 5.1-26.2 13.6L240 200.2 154.2 77.6C148.2 69.1 138.4 64 128 64L96 64zM544 320c0-11.1-5.7-21.4-15.2-27.2s-21.2-6.4-31.1-1.4l-32 16c-15.8 7.9-22.2 27.1-14.3 42.9 5.6 11.2 16.9 17.7 28.6 17.7l0 80c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l0-128z"/></svg>',superscript:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M544 32c0-11.1-5.7-21.4-15.2-27.2s-21.2-6.4-31.1-1.4l-32 16C449.9 27.3 443.5 46.5 451.4 62.3 457 73.5 468.3 80 480 80l0 80c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l0-128zM96 64C78.3 64 64 78.3 64 96s14.3 32 32 32l15.3 0 89.6 128-89.6 128-15.3 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l32 0c10.4 0 20.2-5.1 26.2-13.6L240 311.8 325.8 434.4c6 8.6 15.8 13.6 26.2 13.6l32 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-15.3 0-89.6-128 89.6-128 15.3 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-32 0c-10.4 0-20.2 5.1-26.2 13.6L240 200.2 154.2 77.6C148.2 69.1 138.4 64 128 64L96 64z"/></svg>',table:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M384 32c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64l-320 0-6.5-.3C25.2 476.4 0 449.1 0 416L0 96C0 60.7 28.7 32 64 32l320 0zM64 320l0 96 128 0 0-96-128 0zm192 0l0 96 128 0 0-96-128 0zM64 256l128 0 0-96-128 0 0 96zm192 0l128 0 0-96-128 0 0 96z"/></svg>',"table-cells":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M384 96l0 64-64 0 0-64 64 0zm0 128l0 64-64 0 0-64 64 0zm0 128l0 64-64 0 0-64 64 0zM256 288l-64 0 0-64 64 0 0 64zm-64 64l64 0 0 64-64 0 0-64zm-64-64l-64 0 0-64 64 0 0 64zM64 352l64 0 0 64-64 0 0-64zm0-192l0-64 64 0 0 64-64 0zm128 0l0-64 64 0 0 64-64 0zM64 32C28.7 32 0 60.7 0 96L0 416c0 35.3 28.7 64 64 64l320 0c35.3 0 64-28.7 64-64l0-320c0-35.3-28.7-64-64-64L64 32z"/></svg>',"table-cells-large":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M384 96l-128 0 0 128 128 0 0-128zm64 128l0 192c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96C0 60.7 28.7 32 64 32l320 0c35.3 0 64 28.7 64 64l0 128zM64 288l0 128 128 0 0-128-128 0zm128-64l0-128-128 0 0 128 128 0zm64 64l0 128 128 0 0-128-128 0z"/></svg>',"table-columns":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 96C0 60.7 28.7 32 64 32l320 0c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96zm64 64l0 256 128 0 0-256-128 0zm320 0l-128 0 0 256 128 0 0-256z"/></svg>',"text-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9L322.7 256.9 368.2 96 471 96 465 120.2c-4.3 17.1 6.1 34.5 23.3 38.8s34.5-6.1 38.8-23.3l11-44.1C545.6 61.3 522.7 32 491.5 32l-319 0c-19.8 0-37.3 12.1-44.5 30.1l-87-87zM180.4 114.5l4.6-18.5 116.7 0-30.8 109-90.5-90.5zM241 310.8L211.3 416 160 416c-17.7 0-32 14.3-32 32s14.3 32 32 32l160 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-42.2 0 15.1-53.3-51.9-51.9z"/></svg>',thumbtack:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 32C32 14.3 46.3 0 64 0L320 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-29.5 0 10.3 134.1c37.1 21.2 65.8 56.4 78.2 99.7l3.8 13.4c2.8 9.7 .8 20-5.2 28.1S362 352 352 352L32 352c-10 0-19.5-4.7-25.5-12.7s-8-18.4-5.2-28.1L5 297.8c12.4-43.3 41-78.5 78.2-99.7L93.5 64 64 64C46.3 64 32 49.7 32 32zM160 400l64 0 0 112c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-112z"/></svg>',trash:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M136.7 5.9L128 32 32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-96 0-8.7-26.1C306.9-7.2 294.7-16 280.9-16L167.1-16c-13.8 0-26 8.8-30.4 21.9zM416 144L32 144 53.1 467.1C54.7 492.4 75.7 512 101 512L347 512c25.3 0 46.3-19.6 47.9-44.9L416 144z"/></svg>',underline:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 32C0 14.3 14.3 0 32 0L96 0c17.7 0 32 14.3 32 32S113.7 64 96 64l0 160c0 53 43 96 96 96s96-43 96-96l0-160c-17.7 0-32-14.3-32-32S270.3 0 288 0l64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l0 160c0 88.4-71.6 160-160 160S32 312.4 32 224L32 64C14.3 64 0 49.7 0 32zM0 480c0-17.7 14.3-32 32-32l320 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 512c-17.7 0-32-14.3-32-32z"/></svg>',"up-down":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M406.6 502.6l96-96c9.2-9.2 11.9-22.9 6.9-34.9S492.9 352 480 352l-64 0 0-320c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 320-64 0c-12.9 0-24.6 7.8-29.6 19.8s-2.2 25.7 6.9 34.9l96 96c12.5 12.5 32.8 12.5 45.3 0zM150.6 9.4c-12.5-12.5-32.8-12.5-45.3 0l-96 96c-9.2 9.2-11.9 22.9-6.9 34.9S19.1 160 32 160l64 0 0 320c0 17.7 14.3 32 32 32s32-14.3 32-32l0-320 64 0c12.9 0 24.6-7.8 29.6-19.8s2.2-25.7-6.9-34.9l-96-96z"/></svg>',upload:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M352 173.3L352 384C352 401.7 337.7 416 320 416C302.3 416 288 401.7 288 384L288 173.3L246.6 214.7C234.1 227.2 213.8 227.2 201.3 214.7C188.8 202.2 188.8 181.9 201.3 169.4L297.3 73.4C309.8 60.9 330.1 60.9 342.6 73.4L438.6 169.4C451.1 181.9 451.1 202.2 438.6 214.7C426.1 227.2 405.8 227.2 393.3 214.7L352 173.3zM320 464C364.2 464 400 428.2 400 384L480 384C515.3 384 544 412.7 544 448L544 480C544 515.3 515.3 544 480 544L160 544C124.7 544 96 515.3 96 480L96 448C96 412.7 124.7 384 160 384L240 384C240 428.2 275.8 464 320 464zM464 488C477.3 488 488 477.3 488 464C488 450.7 477.3 440 464 440C450.7 440 440 450.7 440 464C440 477.3 450.7 488 464 488z"/></svg>',user:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M224 248a120 120 0 1 0 0-240 120 120 0 1 0 0 240zm-29.7 56C95.8 304 16 383.8 16 482.3 16 498.7 29.3 512 45.7 512l356.6 0c16.4 0 29.7-13.3 29.7-29.7 0-98.5-79.8-178.3-178.3-178.3l-59.4 0z"/></svg>',volume:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM441.1 107c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C443.3 170.7 464 210.9 464 256s-20.7 85.3-53.2 111.8c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5c43.2-35.2 70.9-88.9 70.9-149s-27.7-113.8-70.9-149zm-60.5 74.5c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C361.1 227.6 368 241 368 256s-6.9 28.4-17.7 37.3c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5C402.1 312.9 416 286.1 416 256s-13.9-56.9-35.5-74.5z"/></svg>',"volume-low":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM380.6 181.5c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C361.1 227.6 368 241 368 256s-6.9 28.4-17.7 37.3c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5C402.1 312.9 416 286.1 416 256s-13.9-56.9-35.5-74.5z"/></svg>',"volume-xmark":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM367 175c-9.4 9.4-9.4 24.6 0 33.9l47 47-47 47c-9.4 9.4-9.4 24.6 0 33.9s24.6 9.4 33.9 0l47-47 47 47c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-47-47 47-47c9.4-9.4 9.4-24.6 0-33.9s-24.6-9.4-33.9 0l-47 47-47-47c-9.4-9.4-24.6-9.4-33.9 0z"/></svg>',xmark:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M55.1 73.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L147.2 256 9.9 393.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192.5 301.3 329.9 438.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.8 256 375.1 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192.5 210.7 55.1 73.4z"/></svg>'},regular:{calendar:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M216 64C229.3 64 240 74.7 240 88L240 128L400 128L400 88C400 74.7 410.7 64 424 64C437.3 64 448 74.7 448 88L448 128L480 128C515.3 128 544 156.7 544 192L544 480C544 515.3 515.3 544 480 544L160 544C124.7 544 96 515.3 96 480L96 192C96 156.7 124.7 128 160 128L192 128L192 88C192 74.7 202.7 64 216 64zM216 176L160 176C151.2 176 144 183.2 144 192L144 240L496 240L496 192C496 183.2 488.8 176 480 176L216 176zM144 288L144 480C144 488.8 151.2 496 160 496L480 496C488.8 496 496 488.8 496 480L496 288L144 288z"/></svg>',"circle-question":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M464 256a208 208 0 1 0 -416 0 208 208 0 1 0 416 0zM0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zm256-80c-17.7 0-32 14.3-32 32 0 13.3-10.7 24-24 24s-24-10.7-24-24c0-44.2 35.8-80 80-80s80 35.8 80 80c0 47.2-36 67.2-56 74.5l0 3.8c0 13.3-10.7 24-24 24s-24-10.7-24-24l0-8.1c0-20.5 14.8-35.2 30.1-40.2 6.4-2.1 13.2-5.5 18.2-10.3 4.3-4.2 7.7-10 7.7-19.6 0-17.7-14.3-32-32-32zM224 368a32 32 0 1 1 64 0 32 32 0 1 1 -64 0z"/></svg>',"circle-xmark":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M256 48a208 208 0 1 1 0 416 208 208 0 1 1 0-416zm0 464a256 256 0 1 0 0-512 256 256 0 1 0 0 512zM167 167c-9.4 9.4-9.4 24.6 0 33.9l55 55-55 55c-9.4 9.4-9.4 24.6 0 33.9s24.6 9.4 33.9 0l55-55 55 55c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-55-55 55-55c9.4-9.4 9.4-24.6 0-33.9s-24.6-9.4-33.9 0l-55 55-55-55c-9.4-9.4-24.6-9.4-33.9 0z"/></svg>',clock:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M528 320C528 434.9 434.9 528 320 528C205.1 528 112 434.9 112 320C112 205.1 205.1 112 320 112C434.9 112 528 205.1 528 320zM64 320C64 461.4 178.6 576 320 576C461.4 576 576 461.4 576 320C576 178.6 461.4 64 320 64C178.6 64 64 178.6 64 320zM296 184L296 320C296 328 300 335.5 306.7 340L402.7 404C413.7 411.4 428.6 408.4 436 397.3C443.4 386.2 440.4 371.4 429.3 364L344 307.2L344 184C344 170.7 333.3 160 320 160C306.7 160 296 170.7 296 184z"/></svg>',copy:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M384 336l-192 0c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l133.5 0c4.2 0 8.3 1.7 11.3 4.7l58.5 58.5c3 3 4.7 7.1 4.7 11.3L400 320c0 8.8-7.2 16-16 16zM192 384l192 0c35.3 0 64-28.7 64-64l0-197.5c0-17-6.7-33.3-18.7-45.3L370.7 18.7C358.7 6.7 342.5 0 325.5 0L192 0c-35.3 0-64 28.7-64 64l0 256c0 35.3 28.7 64 64 64zM64 128c-35.3 0-64 28.7-64 64L0 448c0 35.3 28.7 64 64 64l192 0c35.3 0 64-28.7 64-64l0-16-48 0 0 16c0 8.8-7.2 16-16 16L64 464c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l16 0 0-48-16 0z"/></svg>',eye:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M288 80C222.8 80 169.2 109.6 128.1 147.7 89.6 183.5 63 226 49.4 256 63 286 89.6 328.5 128.1 364.3 169.2 402.4 222.8 432 288 432s118.8-29.6 159.9-67.7C486.4 328.5 513 286 526.6 256 513 226 486.4 183.5 447.9 147.7 406.8 109.6 353.2 80 288 80zM95.4 112.6C142.5 68.8 207.2 32 288 32s145.5 36.8 192.6 80.6c46.8 43.5 78.1 95.4 93 131.1 3.3 7.9 3.3 16.7 0 24.6-14.9 35.7-46.2 87.7-93 131.1-47.1 43.7-111.8 80.6-192.6 80.6S142.5 443.2 95.4 399.4c-46.8-43.5-78.1-95.4-93-131.1-3.3-7.9-3.3-16.7 0-24.6 14.9-35.7 46.2-87.7 93-131.1zM288 336c44.2 0 80-35.8 80-80 0-29.6-16.1-55.5-40-69.3-1.4 59.7-49.6 107.9-109.3 109.3 13.8 23.9 39.7 40 69.3 40zm-79.6-88.4c2.5 .3 5 .4 7.6 .4 35.3 0 64-28.7 64-64 0-2.6-.2-5.1-.4-7.6-37.4 3.9-67.2 33.7-71.1 71.1zm45.6-115c10.8-3 22.2-4.5 33.9-4.5 8.8 0 17.5 .9 25.8 2.6 .3 .1 .5 .1 .8 .2 57.9 12.2 101.4 63.7 101.4 125.2 0 70.7-57.3 128-128 128-61.6 0-113-43.5-125.2-101.4-1.8-8.6-2.8-17.5-2.8-26.6 0-11 1.4-21.8 4-32 .2-.7 .3-1.3 .5-1.9 11.9-43.4 46.1-77.6 89.5-89.5z"/></svg>',"eye-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-96.4-96.4c2.7-2.4 5.4-4.8 8-7.2 46.8-43.5 78.1-95.4 93-131.1 3.3-7.9 3.3-16.7 0-24.6-14.9-35.7-46.2-87.7-93-131.1-47.1-43.7-111.8-80.6-192.6-80.6-56.8 0-105.6 18.2-146 44.2L41-24.9zM176.9 111.1c32.1-18.9 69.2-31.1 111.1-31.1 65.2 0 118.8 29.6 159.9 67.7 38.5 35.7 65.1 78.3 78.6 108.3-13.6 30-40.2 72.5-78.6 108.3-3.1 2.8-6.2 5.6-9.4 8.4L393.8 328c14-20.5 22.2-45.3 22.2-72 0-70.7-57.3-128-128-128-26.7 0-51.5 8.2-72 22.2l-39.1-39.1zm182 182l-108-108c11.1-5.8 23.7-9.1 37.1-9.1 44.2 0 80 35.8 80 80 0 13.4-3.3 26-9.1 37.1zM103.4 173.2l-34-34c-32.6 36.8-55 75.8-66.9 104.5-3.3 7.9-3.3 16.7 0 24.6 14.9 35.7 46.2 87.7 93 131.1 47.1 43.7 111.8 80.6 192.6 80.6 37.3 0 71.2-7.9 101.5-20.6L352.2 422c-20 6.4-41.4 10-64.2 10-65.2 0-118.8-29.6-159.9-67.7-38.5-35.7-65.1-78.3-78.6-108.3 10.4-23.1 28.6-53.6 54-82.8z"/></svg>',star:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M288.1-32c9 0 17.3 5.1 21.4 13.1L383 125.3 542.9 150.7c8.9 1.4 16.3 7.7 19.1 16.3s.5 18-5.8 24.4L441.7 305.9 467 465.8c1.4 8.9-2.3 17.9-9.6 23.2s-17 6.1-25 2L288.1 417.6 143.8 491c-8 4.1-17.7 3.3-25-2s-11-14.2-9.6-23.2L134.4 305.9 20 191.4c-6.4-6.4-8.6-15.8-5.8-24.4s10.1-14.9 19.1-16.3l159.9-25.4 73.6-144.2c4.1-8 12.4-13.1 21.4-13.1zm0 76.8L230.3 158c-3.5 6.8-10 11.6-17.6 12.8l-125.5 20 89.8 89.9c5.4 5.4 7.9 13.1 6.7 20.7l-19.8 125.5 113.3-57.6c6.8-3.5 14.9-3.5 21.8 0l113.3 57.6-19.8-125.5c-1.2-7.6 1.3-15.3 6.7-20.7l89.8-89.9-125.5-20c-7.6-1.2-14.1-6-17.6-12.8L288.1 44.8z"/></svg>'}},fl=new Map,dh={name:"system",resolver:(e,t="classic",o="solid")=>{let n=a=>{let l=a?.[o]?.[e]??(Kn[o]??Kn.solid)[e]??Kn.regular[e]??Kn.regular["circle-question"];return l?ch(l):""},r=ls(e,vo(),Gn()),i=ml[r];if(!i)return n();let s=fl.get(r);return s||(s=i().then(a=>a.default,()=>{}),fl.set(r,s)),s.then(n)},mutator:e=>{e.hasAttribute("fill")||e.setAttribute("fill","currentColor")}},Xn=dh;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var jr=[hl,Xn],cs=new Set;function ds(e){cs.add(e)}function ps(e){cs.delete(e)}function Zn(e){return jr.find(t=>t.name===e)}function Ur(e,t){gl(e),jr.push({name:e,resolver:t.resolver,mutator:t.mutator,spriteSheet:t.spriteSheet}),cs.forEach(o=>{o.library===e&&o.setIcon()})}function gl(e){jr=jr.filter(t=>t.name!==e)}/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var{I:Ug}=Na;var bl=(e,t)=>t===void 0?e?._$litType$!==void 0:e?._$litType$===t;var wl=e=>e.strings===void 0;var ph={},vl=(e,t=ph)=>e._$AH=t;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Yn=Symbol(),Wr=Symbol(),us,hs=new Map,qe=class extends Ee{constructor(){super(...arguments),this.svg=null,this.autoWidth=!1,this.swapOpacity=!1,this.label="",this.library="default",this.rotate=0,this.resolveIcon=async(e,t)=>{let o;if(t?.spriteSheet){this.hasUpdated||await this.updateComplete,this.svg=J`<svg part="svg">
        <use part="use" href="${e}"></use>
      </svg>`,await this.updateComplete;let n=this.shadowRoot.querySelector("[part='svg']");return typeof t.mutator=="function"&&t.mutator(n,this),this.svg}try{if(o=await fetch(e,{mode:"cors"}),!o.ok)return o.status===410?Yn:Wr}catch{return Wr}try{let n=document.createElement("div");n.innerHTML=await o.text();let r=n.firstElementChild;if(r?.tagName?.toLowerCase()!=="svg")return Yn;us||(us=new DOMParser);let s=us.parseFromString(r.outerHTML,"text/html").body.querySelector("svg");return s?(s.part.add("svg"),document.adoptNode(s)):Yn}catch{return Yn}}}connectedCallback(){super.connectedCallback(),ds(this)}firstUpdated(e){super.firstUpdated(e),this.hasAttribute("rotate")&&this.style.setProperty("--rotate-angle",`${this.rotate}deg`),this.setIcon()}disconnectedCallback(){super.disconnectedCallback(),ps(this)}async getIconSource(){let e=Zn(this.library),t=this.family||vo();if(this.name&&e){let o=this.canvas==="auto"||this.autoWidth,n;try{n=await e.resolver(this.name,t,this.variant,o)}catch{n=void 0}return{url:n,fromLibrary:!0}}return{url:this.src,fromLibrary:!1}}handleLabelChange(){typeof this.label=="string"&&this.label.length>0?(this.setAttribute("role","img"),this.setAttribute("aria-label",this.label),this.removeAttribute("aria-hidden")):(this.removeAttribute("role"),this.removeAttribute("aria-label"),this.setAttribute("aria-hidden","true"))}async setIcon(){let{url:e,fromLibrary:t}=await this.getIconSource(),o=t?Zn(this.library):void 0;if(!e){this.svg=null;return}let n=hs.get(e);n||(n=this.resolveIcon(e,o),hs.set(e,n));let r=await n;r===Wr&&hs.delete(e);let i=await this.getIconSource();if(e===i.url){if(bl(r)){this.svg=r;return}switch(r){case Wr:case Yn:this.svg=null,this.dispatchEvent(new al);break;default:this.svg=r.cloneNode(!0),o?.mutator?.(this.svg,this),this.dispatchEvent(new ll)}}}willUpdate(e){return this.style||this.setStyleProperty("--rotate-angle",`${this.rotate}deg`),super.willUpdate(e)}updated(e){super.updated(e);let t=Zn(this.library);this.hasAttribute("rotate")&&this.style.setProperty("--rotate-angle",`${this.rotate}deg`);let o=this.shadowRoot?.querySelector("svg");o&&t?.mutator?.(o,this)}render(){return this.hasUpdated?this.svg:J`<svg part="svg" width="16" height="16" viewBox="0 0 16 16"></svg>`}};qe.css=cl;f([Pe()],qe.prototype,"svg",2);f([y({reflect:!0})],qe.prototype,"name",2);f([y({reflect:!0})],qe.prototype,"family",2);f([y({reflect:!0})],qe.prototype,"variant",2);f([y({reflect:!0})],qe.prototype,"canvas",2);f([y({attribute:"auto-width",type:Boolean,reflect:!0})],qe.prototype,"autoWidth",2);f([y({attribute:"swap-opacity",type:Boolean,reflect:!0})],qe.prototype,"swapOpacity",2);f([y()],qe.prototype,"src",2);f([y()],qe.prototype,"label",2);f([y({reflect:!0})],qe.prototype,"library",2);f([y({type:Number,reflect:!0})],qe.prototype,"rotate",2);f([y({type:String,reflect:!0})],qe.prototype,"flip",2);f([y({type:String,reflect:!0})],qe.prototype,"animation",2);f([ie("label")],qe.prototype,"handleLabelChange",1);f([ie(["family","name","library","variant","src","autoWidth","canvas","swapOpacity"],{waitUntilFirstUpdate:!0})],qe.prototype,"setIcon",1);qe=f([xe("wa-icon")],qe);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var yl=re`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var xl=class extends Event{constructor(){super("wa-clear",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var kl=(e={})=>{let{validationElement:t,validationProperty:o}=e;t||typeof document<"u"&&"createElement"in document&&(t=Object.assign(document.createElement("input"),{required:!0})),o||(o="value");let n={observedAttributes:["required"],message:t?.validationMessage,checkValidity(r){let i={message:"",isValid:!0,invalidKeys:[]};return(r.required??r.hasAttribute("required"))&&!r[o]&&(i.message=typeof n.message=="function"?n.message(r):n.message||"",i.isValid=!1,i.invalidKeys.push("valueMissing")),i}};return n};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var pn=re`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var un=class extends Event{constructor(){super("wa-show",{bubbles:!0,cancelable:!0,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var hn=class extends Event{constructor(e){super("wa-hide",{bubbles:!0,cancelable:!0,composed:!0}),this.detail=e}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var mn=class extends Event{constructor(){super("wa-after-hide",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var fn=class extends Event{constructor(){super("wa-after-show",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var zo=[];function qr(e){gn(e),zo.push(e)}function gn(e){for(let t=zo.length-1;t>=0;t--)if(zo[t]===e){zo.splice(t,1);break}}function Gr(e){return zo.length>0&&zo[zo.length-1]===e}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function no(e,t){return new Promise(o=>{function n(r){r.target===e&&(e.removeEventListener(t,n),o())}e.addEventListener(t,n)})}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */async function ms(e,t,o){return e.animate(t,o).finished.catch(()=>{})}async function bn(e,t){e.getAnimations(),e.classList.add(t),await new Promise(n=>requestAnimationFrame(()=>n()));let o=[];for(let n of e.getAnimations())n instanceof CSSAnimation&&n.effect?.getComputedTiming().endTime!==1/0&&o.push(n.finished);await Promise.allSettled(o),e.classList.remove(t)}function fs(e){return e=e.toString().toLowerCase(),e.indexOf("ms")>-1?parseFloat(e)||0:e.indexOf("s")>-1?(parseFloat(e)||0)*1e3:parseFloat(e)||0}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Jn=class extends Dt{constructor(t){if(super(t),this.it=Le,t.type!==mt.CHILD)throw Error(this.constructor.directiveName+"() can only be used in child bindings")}render(t){if(t===Le||t==null)return this._t=void 0,this.it=t;if(t===Ke)return t;if(typeof t!="string")throw Error(this.constructor.directiveName+"() called with a non-string value");if(t===this.it)return this._t;this.it=t;let o=[t];return o.raw=o,this._t={_$litType$:this.constructor.resultType,strings:o,values:[]}}};Jn.directiveName="unsafeHTML",Jn.resultType=1;var Sl=go(Jn);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ue=class extends We{constructor(){super(...arguments),this.assumeInteractionOn=["blur","input"],this.cachedOptions=null,this.hasSlotController=new wo(this,"hint","label"),this.localize=new Ve(this),this.selectionOrder=new Map,this.typeToSelectString="",this.slotChangePending=!1,this.displayLabel="",this.selectedOptions=[],this.name="",this._defaultValue=null,this.size="m",this.placeholder="",this.multiple=!1,this.maxOptionsVisible=3,this.disabled=!1,this.withClear=!1,this.open=!1,this.appearance="outlined",this.pill=!1,this.label="",this.placement="bottom",this.hint="",this.withLabel=!1,this.withHint=!1,this.required=!1,this.getTag=e=>J`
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
      `,this.handleDocumentFocusIn=e=>{let t=e.composedPath();this&&!t.includes(this)&&this.hide()},this.handleDocumentKeyDown=e=>{let t=e.target,o=t.closest('[part~="clear-button"]')!==null,n=t.closest("wa-button")!==null;if(!(o||n)){if(e.key==="Escape"&&this.open&&Gr(this)&&(e.preventDefault(),e.stopPropagation(),this.hide(),this.displayInput.focus({preventScroll:!0})),e.key==="Enter"||e.key===" "&&this.typeToSelectString===""){if(e.preventDefault(),e.stopImmediatePropagation(),!this.open){this.show();return}this.currentOption&&!this.currentOption.disabled&&(this.valueHasChanged=!0,this.hasInteracted=!0,this.multiple?this.toggleOptionSelection(this.currentOption):this.setSelectedOptions(this.currentOption),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.multiple||(this.hide(),this.displayInput.focus({preventScroll:!0})));return}if(["ArrowUp","ArrowDown","Home","End"].includes(e.key)){let r=this.getAllOptions(),i=r.indexOf(this.currentOption),s=Math.max(0,i);if(e.preventDefault(),!this.open&&(this.show(),this.currentOption))return;e.key==="ArrowDown"?(s=i+1,s>r.length-1&&(s=0)):e.key==="ArrowUp"?(s=i-1,s<0&&(s=r.length-1)):e.key==="Home"?s=0:e.key==="End"&&(s=r.length-1),this.setCurrentOption(r[s])}if(e.key?.length===1||e.key==="Backspace"){let r=this.getAllOptions();if(e.metaKey||e.ctrlKey||e.altKey)return;if(!this.open){if(e.key==="Backspace")return;this.show()}e.stopPropagation(),e.preventDefault(),clearTimeout(this.typeToSelectTimeout),this.typeToSelectTimeout=window.setTimeout(()=>this.typeToSelectString="",1e3),e.key==="Backspace"?this.typeToSelectString=this.typeToSelectString.slice(0,-1):this.typeToSelectString+=e.key.toLowerCase();for(let i of r)if(i.label.toLowerCase().startsWith(this.typeToSelectString)){this.setCurrentOption(i);break}}}},this.handleDocumentMouseDown=e=>{let t=e.composedPath();this&&!t.includes(this)&&this.hide()}}static get validators(){let e=[kl({validationElement:Object.assign(document.createElement("select"),{required:!0})})];return[...super.validators,...e]}get validationTarget(){return this.valueInput}set defaultValue(e){this._defaultValue=this.convertDefaultValue(e)}get defaultValue(){return this.convertDefaultValue(this._defaultValue)}rawValuesEqual(e,t){return e==null&&t==null?!0:e==null||t==null||e.length!==t.length?!1:e.every((o,n)=>o===t[n])}convertDefaultValue(e){return!(this.multiple||this.hasAttribute("multiple"))&&Array.isArray(e)&&(e=e[0]),e}set value(e){let t=this.value;e instanceof FormData&&(e=e.getAll(this.name)),e!=null&&!Array.isArray(e)&&(e=[e]);let o=this._value;this._value=e??null,this.rawValuesEqual(o,this._value)||(this.valueHasChanged=!0,this.requestUpdate("value",t))}get value(){let e=this._value??this.defaultValue??null;e!=null&&(e=Array.isArray(e)?e:[e]),this.optionValues=new Set(this.getAllOptions().filter(o=>!o.disabled).map(o=>o.value));let t=e;return e!=null&&(t=e.filter(o=>this.optionValues.has(o)),t=this.multiple?t:t[0],t=t??null),t}handleSizeChange(){Bt(this.localName,this.size)}connectedCallback(){super.connectedCallback(),this.processSlotChange(),this.open=!1}disconnectedCallback(){super.disconnectedCallback(),this.removeOpenListeners(),this.cachedOptions=null}updateDefaultValue(){let t=this.getAllOptions().filter(o=>o.hasAttribute("selected")||o.defaultSelected);if(t.length>0){let o=t.map(n=>n.value);this._defaultValue=this.multiple?o:o[0]}this.hasAttribute("value")&&(this._defaultValue=this.getAttribute("value")||null)}addOpenListeners(){document.addEventListener("focusin",this.handleDocumentFocusIn),document.addEventListener("keydown",this.handleDocumentKeyDown),document.addEventListener("mousedown",this.handleDocumentMouseDown),qr(this),this.getRootNode()!==document&&this.getRootNode().addEventListener("focusin",this.handleDocumentFocusIn)}removeOpenListeners(){document.removeEventListener("focusin",this.handleDocumentFocusIn),document.removeEventListener("keydown",this.handleDocumentKeyDown),document.removeEventListener("mousedown",this.handleDocumentMouseDown),gn(this),this.getRootNode()!==document&&this.getRootNode().removeEventListener("focusin",this.handleDocumentFocusIn)}handleFocus(){this.displayInput.setSelectionRange(0,0)}handleLabelClick(){this.displayInput.focus()}handleComboboxClick(e){e.preventDefault()}handleComboboxMouseDown(e){let o=e.composedPath().some(n=>n instanceof Element&&n.tagName.toLowerCase()==="wa-button");this.disabled||o||(e.preventDefault(),this.displayInput.focus({preventScroll:!0}),this.open=!this.open)}handleComboboxKeyDown(e){e.stopPropagation(),this.handleDocumentKeyDown(e)}handleClearClick(e){e.stopPropagation(),this.hasInteracted=!0,this.valueHasChanged=!0,this.value!==null&&(this.displayLabel="",this.selectionOrder.clear(),this.setSelectedOptions([]),this.displayInput.focus({preventScroll:!0}),this.updateComplete.then(()=>{this.dispatchEvent(new xl),this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}))}handleClearMouseDown(e){e.stopPropagation(),e.preventDefault()}handleOptionClick(e){let o=e.target.closest("wa-option");o&&!o.disabled&&(this.hasInteracted=!0,this.valueHasChanged=!0,this.multiple?this.toggleOptionSelection(o):this.setSelectedOptions(o),this.updateComplete.then(()=>this.displayInput.focus({preventScroll:!0})),this.requestUpdate("value"),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.multiple||(this.hide(),this.displayInput.focus({preventScroll:!0})))}handleDefaultSlotChange(){this.slotChangePending||(this.slotChangePending=!0,queueMicrotask(()=>{this.slotChangePending=!1,this.processSlotChange()}))}processSlotChange(){if(customElements.get("wa-option")||customElements.whenDefined("wa-option").then(()=>this.handleDefaultSlotChange()),this.didSSR&&!this.hasUpdated){this.updateComplete.then(()=>{this.handleDefaultSlotChange()});return}this.cachedOptions=null;let e=this.getAllOptions();this.updateDefaultValue();let t=this.value;if(t==null||!this.valueHasChanged&&!this.hasInteracted){this.selectionChanged();return}Array.isArray(t)||(t=[t]);let o=e.filter(n=>t.includes(n.value));this.setSelectedOptions(o)}handleTagRemove(e,t){if(e.stopPropagation(),this.disabled)return;this.hasInteracted=!0,this.valueHasChanged=!0;let o=t;if(!o){let n=e.target.closest("wa-tag[data-value]");if(n){let r=n.dataset.value;o=this.selectedOptions.find(i=>i.value===r)}}o&&(this.toggleOptionSelection(o,!1),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}))}getAllOptions(){return this.cachedOptions?this.cachedOptions:this?.querySelectorAll?(this.cachedOptions=[...this.querySelectorAll("wa-option")],this.cachedOptions):[]}getFirstOption(){return this.querySelector("wa-option")}setCurrentOption(e){this.getAllOptions().forEach(o=>{o.current=!1,o.tabIndex=-1}),e&&(this.currentOption=e,e.current=!0,e.tabIndex=0,e.focus({preventScroll:!0}),this.open&&!this.listbox.hidden&&Oo(e,this.listbox,"vertical","auto"))}setSelectedOptions(e){let t=this.getAllOptions(),o=Array.isArray(e)?e:[e];t.forEach(n=>{o.includes(n)||(n.selected=!1)}),o.length&&o.forEach(n=>n.selected=!0),this.selectionChanged()}toggleOptionSelection(e,t){t===!0||t===!1?e.selected=t:e.selected=!e.selected,this.selectionChanged()}selectionChanged(){let t=this.getAllOptions().filter(s=>{if(!this.hasInteracted&&!this.valueHasChanged){let a=this.defaultValue,l=Array.isArray(a)?a:[a];return s.hasAttribute("selected")||s.defaultSelected||s.selected||l?.includes(s.value)}return s.selected}),o=new Set(t.map(s=>s.value));for(let s of this.selectionOrder.keys())o.has(s)||this.selectionOrder.delete(s);let r=(this.selectionOrder.size>0?Math.max(...this.selectionOrder.values()):-1)+1;for(let s of t)this.selectionOrder.has(s.value)||this.selectionOrder.set(s.value,r++);this.selectedOptions=t.sort((s,a)=>{let l=this.selectionOrder.get(s.value)??0,c=this.selectionOrder.get(a.value)??0;return l-c});let i=new Set(this.selectedOptions.map(s=>s.value));if(i.size>0||this._value){let s=this._value;if(this._value==null){let a=this.defaultValue??[];this._value=Array.isArray(a)?a:[a]}this._value=this._value?.filter(a=>!this.optionValues?.has(a))??null,this._value?.unshift(...i),this.requestUpdate("value",s)}if(this.multiple)this.placeholder&&!this.value?.length?this.displayLabel="":this.displayLabel=this.localize.term("numOptionsSelected",this.selectedOptions.length);else{let s=this.selectedOptions[0];this.displayLabel=s?.label??""}this.updateComplete.then(()=>{this.updateValidity()})}get tags(){return this.selectedOptions.map((e,t)=>{if(t<this.maxOptionsVisible||this.maxOptionsVisible<=0){let o=this.getTag(e,t);return o?typeof o=="string"?Sl(o):o:null}else if(t===this.maxOptionsVisible)return J`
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
        `;return null})}updated(e){super.updated(e),(e.has("value")||e.has("displayLabel"))&&this.customStates.set("blank",!this.value&&!this.displayLabel)}handleDisabledChange(){this.disabled&&this.open&&(this.open=!1)}handleValueChange(){let e=this.getAllOptions(),t=Array.isArray(this.value)?this.value:[this.value],o=e.filter(n=>t.includes(n.value));this.setSelectedOptions(o),this.updateValidity()}async handleOpenChange(){if(this.open&&!this.disabled){this.setCurrentOption(this.selectedOptions[0]||this.getFirstOption());let e=new un;if(this.dispatchEvent(e),e.defaultPrevented){this.open=!1;return}this.addOpenListeners(),this.listbox.hidden=!1,this.popup.active=!0,requestAnimationFrame(()=>{this.setCurrentOption(this.currentOption)}),await bn(this.popup.popup,"show"),this.currentOption&&Oo(this.currentOption,this.listbox,"vertical","auto"),this.dispatchEvent(new fn)}else{let e=new hn;if(this.dispatchEvent(e),e.defaultPrevented){this.open=!1;return}this.removeOpenListeners(),await bn(this.popup.popup,"hide"),this.listbox.hidden=!0,this.popup.active=!1,this.dispatchEvent(new mn)}}async show(){if(this.open||this.disabled){this.open=!1;return}return this.open=!0,no(this,"wa-after-show")}async hide(){if(!this.open||this.disabled){this.open=!1;return}return this.open=!1,no(this,"wa-after-hide")}focus(e){this.displayInput.focus(e)}blur(){this.displayInput.blur()}formResetCallback(){this.selectionOrder.clear(),this.value=this.defaultValue,super.formResetCallback(),this.handleValueChange(),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))})}render(){let e=this.hasSlotController.test("label","withLabel"),t=this.hasSlotController.test("hint","withHint"),o=this.label?!0:!!e,n=this.hint?!0:!!t,r=(this.hasUpdated||!1)&&this.withClear&&!this.disabled&&(this.displayLabel||this.value&&this.value.length>0);return J`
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
              ${this.multiple&&this.hasUpdated?J`<div part="tags" class="tags" @wa-remove=${this.handleTagRemove}>${this.tags}</div>`:""}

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

              ${r?J`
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
    `}};ue.css=[yl,pn,Nt];f([oe(".select")],ue.prototype,"popup",2);f([oe(".combobox")],ue.prototype,"combobox",2);f([oe(".display-input")],ue.prototype,"displayInput",2);f([oe(".value-input")],ue.prototype,"valueInput",2);f([oe(".listbox")],ue.prototype,"listbox",2);f([Pe()],ue.prototype,"displayLabel",2);f([Pe()],ue.prototype,"currentOption",2);f([Pe()],ue.prototype,"selectedOptions",2);f([y({reflect:!0})],ue.prototype,"name",2);f([y({attribute:!1})],ue.prototype,"defaultValue",1);f([y({attribute:"value",reflect:!1})],ue.prototype,"value",1);f([y({reflect:!0})],ue.prototype,"size",2);f([ie("size")],ue.prototype,"handleSizeChange",1);f([y()],ue.prototype,"placeholder",2);f([y({type:Boolean,reflect:!0})],ue.prototype,"multiple",2);f([y({attribute:"max-options-visible",type:Number})],ue.prototype,"maxOptionsVisible",2);f([y({type:Boolean})],ue.prototype,"disabled",2);f([y({attribute:"with-clear",type:Boolean})],ue.prototype,"withClear",2);f([y({type:Boolean,reflect:!0})],ue.prototype,"open",2);f([y({reflect:!0})],ue.prototype,"appearance",2);f([y({type:Boolean,reflect:!0})],ue.prototype,"pill",2);f([y()],ue.prototype,"label",2);f([y({reflect:!0})],ue.prototype,"placement",2);f([y({attribute:"hint"})],ue.prototype,"hint",2);f([y({attribute:"with-label",type:Boolean})],ue.prototype,"withLabel",2);f([y({attribute:"with-hint",type:Boolean})],ue.prototype,"withHint",2);f([y({type:Boolean,reflect:!0})],ue.prototype,"required",2);f([y({attribute:!1})],ue.prototype,"getTag",2);f([ie("disabled",{waitUntilFirstUpdate:!0})],ue.prototype,"handleDisabledChange",1);f([ie("value",{waitUntilFirstUpdate:!0})],ue.prototype,"handleValueChange",1);f([ie("open",{waitUntilFirstUpdate:!0})],ue.prototype,"handleOpenChange",1);ue=f([xe("wa-select")],ue);ue.disableWarning?.("change-in-update");/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Cl=class extends Event{constructor(){super("wa-remove",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ll=re`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ro=class extends Ee{constructor(){super(...arguments),this.localize=new Ve(this),this.variant="neutral",this.appearance="filled-outlined",this.size="m",this.pill=!1,this.withRemove=!1}handleSizeChange(){Bt(this.localName,this.size)}handleRemoveClick(){this.dispatchEvent(new Cl)}render(){return J`
      <slot part="content" class="content"></slot>

      ${this.withRemove?J`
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
    `}};ro.css=[Ll,Hr,Nt];f([y({reflect:!0})],ro.prototype,"variant",2);f([y({reflect:!0})],ro.prototype,"appearance",2);f([y({reflect:!0})],ro.prototype,"size",2);f([ie("size")],ro.prototype,"handleSizeChange",1);f([y({type:Boolean,reflect:!0})],ro.prototype,"pill",2);f([y({attribute:"with-remove",type:Boolean})],ro.prototype,"withRemove",2);ro=f([xe("wa-tag")],ro);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var El=re`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Qn(e,t=0){if(!e||!globalThis.Node)return"";if(typeof e[Symbol.iterator]=="function")return(Array.isArray(e)?e:[...e]).map(r=>Qn(r,--t)).join("");let o=e;if(o.nodeType===Node.TEXT_NODE)return o.textContent??"";if(o.nodeType===Node.ELEMENT_NODE){let n=o;if(n.hasAttribute("slot")||n.matches("style, script"))return"";if(n instanceof HTMLSlotElement){let r=n.assignedNodes({flatten:!0});if(r.length>0)return Qn(r,--t)}return t>-1?Qn(n,--t):n.textContent??""}return o.hasChildNodes()?Qn(o.childNodes,--t):""}var Et=class extends Ee{constructor(){super(...arguments),this.localize=new Ve(this),this.cachedDefaultLabel="",this.isInitialized=!1,this.isDefaultLabelDirty=!0,this.current=!1,this.value="",this.disabled=!1,this.selected=!1,this.defaultSelected=!1,this._label="",this.handleHover=e=>{e.type==="mouseenter"?this.customStates.set("hover",!0):e.type==="mouseleave"&&this.customStates.set("hover",!1)}}set label(e){let t=this._label;this._label=e||"",this._label!==t&&this.requestUpdate("label",t)}get label(){return this._label?this._label:this.defaultLabel}get defaultLabel(){return(this.isDefaultLabelDirty||!this.cachedDefaultLabel)&&this.updateDefaultLabel(),this.cachedDefaultLabel}connectedCallback(){super.connectedCallback(),this.setAttribute("role","option"),this.setAttribute("aria-selected","false"),this.addEventListener("mouseenter",this.handleHover),this.addEventListener("mouseleave",this.handleHover)}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener("mouseenter",this.handleHover),this.removeEventListener("mouseleave",this.handleHover)}handleDefaultSlotChange(){if(this.isDefaultLabelDirty=!0,!this.isInitialized){this.isInitialized=!0;return}let e=this.closest("wa-select, wa-combobox");e&&customElements.whenDefined(e.localName).then(()=>e.handleDefaultSlotChange?.())}willUpdate(e){e.has("defaultSelected")&&(this.didSSR&&this.hasUpdated||!this.didSSR)&&this.syncDefaultSelected(),super.willUpdate(e)}syncDefaultSelected(){if("closest"in this&&!this.closest("wa-combobox, wa-select")?.hasInteracted&&this.defaultSelected){let e=this.selected;this.selected=this.defaultSelected,this.requestUpdate("selected",e)}}updated(e){e.has("disabled")&&(this.setAttribute("aria-disabled",this.disabled?"true":"false"),this.customStates.set("disabled",this.disabled)),e.has("selected")&&(this.setAttribute("aria-selected",this.selected?"true":"false"),this.customStates.set("selected",this.selected)),e.has("value")&&(typeof this.value!="string"&&(this.value=String(this.value)),this.handleDefaultSlotChange()),e.has("current")&&this.customStates.set("current",this.current),super.updated(e)}async firstUpdated(e){if(super.firstUpdated(e),this.didSSR&&!this.hasUpdated?(await this.updateComplete,this.syncDefaultSelected()):this.syncDefaultSelected(),this.selected&&!this.defaultSelected){let t=this.closest("wa-select, wa-combobox");t&&!t.hasInteracted&&(await customElements.whenDefined(t?.localName),await t.updateComplete,t.selectionChanged?.())}}updateDefaultLabel(){let e=this.cachedDefaultLabel;this.cachedDefaultLabel=Qn(this).trim(),this.isDefaultLabelDirty=!1;let t=this.cachedDefaultLabel!==e;return!this._label&&t&&this.requestUpdate("label",e),t}render(){let e=this.selected;return this.didSSR&&!this.hasUpdated?(this.updateComplete.then(()=>{this.requestUpdate()}),Le):J`
      ${e?J`<wa-icon
            part="checked-icon"
            class="check"
            name="check"
            library="system"
            variant="solid"
            aria-hidden="true"
          ></wa-icon>`:J`<span part="checked-icon" class="check" aria-hidden="true"></span>`}
      <slot part="start" name="start" class="start"></slot>
      <slot part="label" class="label" @slotchange=${this.handleDefaultSlotChange}></slot>
      <slot part="end" name="end" class="end"></slot>
    `}};Et.css=El;f([oe(".label")],Et.prototype,"defaultSlot",2);f([Pe()],Et.prototype,"current",2);f([y({reflect:!0})],Et.prototype,"value",2);f([y({type:Boolean})],Et.prototype,"disabled",2);f([y({type:Boolean,attribute:!1})],Et.prototype,"selected",2);f([y({type:Boolean,attribute:"selected"})],Et.prototype,"defaultSelected",2);f([y()],Et.prototype,"label",1);Et=f([xe("wa-option")],Et);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var $l=class extends Event{constructor(){super("wa-reposition",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Al=re`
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
`;var Ht=Math.min,$t=Math.max,tr=Math.round,or=Math.floor,Vt=e=>({x:e,y:e}),uh={left:"right",right:"left",bottom:"top",top:"bottom"};function gs(e,t,o){return $t(e,Ht(t,o))}function Io(e,t){return typeof e=="function"?e(t):e}function yo(e){return e.split("-")[0]}function Fo(e){return e.split("-")[1]}function bs(e){return e==="x"?"y":"x"}function Xr(e){return e==="y"?"height":"width"}function jt(e){let t=e[0];return t==="t"||t==="b"?"y":"x"}function Zr(e){return bs(jt(e))}function Rl(e,t,o){o===void 0&&(o=!1);let n=Fo(e),r=Zr(e),i=Xr(r),s=r==="x"?n===(o?"end":"start")?"right":"left":n==="start"?"bottom":"top";return t.reference[i]>t.floating[i]&&(s=er(s)),[s,er(s)]}function _l(e){let t=er(e);return[Kr(e),t,Kr(t)]}function Kr(e){return e.includes("start")?e.replace("start","end"):e.replace("end","start")}var Ml=["left","right"],Tl=["right","left"],hh=["top","bottom"],mh=["bottom","top"];function fh(e,t,o){switch(e){case"top":case"bottom":return o?t?Tl:Ml:t?Ml:Tl;case"left":case"right":return t?hh:mh;default:return[]}}function Ol(e,t,o,n){let r=Fo(e),i=fh(yo(e),o==="start",n);return r&&(i=i.map(s=>s+"-"+r),t&&(i=i.concat(i.map(Kr)))),i}function er(e){let t=yo(e);return uh[t]+e.slice(t.length)}function gh(e){var t,o,n,r;return{top:(t=e.top)!=null?t:0,right:(o=e.right)!=null?o:0,bottom:(n=e.bottom)!=null?n:0,left:(r=e.left)!=null?r:0}}function ws(e){return typeof e!="number"?gh(e):{top:e,right:e,bottom:e,left:e}}function Do(e){let{x:t,y:o,width:n,height:r}=e;return{width:n,height:r,top:o,left:t,right:t+n,bottom:o+r,x:t,y:o}}function Pl(e,t,o){let{reference:n,floating:r}=e,i=jt(t),s=Zr(t),a=Xr(s),l=yo(t),c=i==="y",d=n.x+n.width/2-r.width/2,p=n.y+n.height/2-r.height/2,u=n[a]/2-r[a]/2,h;switch(l){case"top":h={x:d,y:n.y-r.height};break;case"bottom":h={x:d,y:n.y+n.height};break;case"right":h={x:n.x+n.width,y:p};break;case"left":h={x:n.x-r.width,y:p};break;default:h={x:n.x,y:n.y}}let b=Fo(t);return b&&(h[s]+=u*(b==="end"?1:-1)*(o&&c?-1:1)),h}async function zl(e,t){var o;t===void 0&&(t={});let{x:n,y:r,platform:i,rects:s,elements:a,strategy:l}=e,{boundary:c="clippingAncestors",rootBoundary:d="viewport",elementContext:p="floating",altBoundary:u=!1,padding:h=0}=Io(t,e),b=ws(h),$=a[u?p==="floating"?"reference":"floating":p],k=Do(await i.getClippingRect({element:(o=await(i.isElement==null?void 0:i.isElement($)))==null||o?$:$.contextElement||await(i.getDocumentElement==null?void 0:i.getDocumentElement(a.floating)),boundary:c,rootBoundary:d,strategy:l})),O=p==="floating"?{x:n,y:r,width:s.floating.width,height:s.floating.height}:s.reference,A=await(i.getOffsetParent==null?void 0:i.getOffsetParent(a.floating)),L=await(i.isElement==null?void 0:i.isElement(A))&&await(i.getScale==null?void 0:i.getScale(A))||{x:1,y:1},K=Do(i.convertOffsetParentRelativeRectToViewportRelativeRect?await i.convertOffsetParentRelativeRectToViewportRelativeRect({elements:a,rect:O,offsetParent:A,strategy:l}):O);return{top:(k.top-K.top+b.top)/L.y,bottom:(K.bottom-k.bottom+b.bottom)/L.y,left:(k.left-K.left+b.left)/L.x,right:(K.right-k.right+b.right)/L.x}}var bh=50,Il=async(e,t,o)=>{let{placement:n="bottom",strategy:r="absolute",middleware:i=[],platform:s}=o,a=s.detectOverflow?s:{...s,detectOverflow:zl},l=await(s.isRTL==null?void 0:s.isRTL(t)),c=await s.getElementRects({reference:e,floating:t,strategy:r}),{x:d,y:p}=Pl(c,n,l),u=n,h=0,b={};for(let m=0;m<i.length;m++){let $=i[m];if(!$)continue;let{name:k,fn:O}=$,{x:A,y:L,data:K,reset:X}=await O({x:d,y:p,initialPlacement:n,placement:u,strategy:r,middlewareData:b,rects:c,platform:a,elements:{reference:e,floating:t}});d=A??d,p=L??p,b[k]={...b[k],...K},X&&h<bh&&(h++,typeof X=="object"&&(X.placement&&(u=X.placement),X.rects&&(c=X.rects===!0?await s.getElementRects({reference:e,floating:t,strategy:r}):X.rects),{x:d,y:p}=Pl(c,u,l)),m=-1)}return{x:d,y:p,placement:u,strategy:r,middlewareData:b}},Fl=e=>({name:"arrow",options:e,async fn(t){let{x:o,y:n,placement:r,rects:i,platform:s,elements:a,middlewareData:l}=t,{element:c,padding:d=0}=Io(e,t)||{};if(c==null)return{};let p=ws(d),u={x:o,y:n},h=Zr(r),b=Xr(h),m=await s.getDimensions(c),$=h==="y",k=$?"top":"left",O=$?"bottom":"right",A=$?"clientHeight":"clientWidth",L=i.reference[b]+i.reference[h]-u[h]-i.floating[b],K=u[h]-i.reference[h],X=await(s.getOffsetParent==null?void 0:s.getOffsetParent(c)),ne=X?X[A]:0;(!ne||!await(s.isElement==null?void 0:s.isElement(X)))&&(ne=a.floating[A]||i.floating[b]);let B=L/2-K/2,U=ne/2-m[b]/2-1,W=Ht(p[k],U),Ce=Ht(p[O],U),Ae=ne-m[b]-Ce,ce=ne/2-m[b]/2+B,de=gs(W,ce,Ae),Te=!l.arrow&&Fo(r)!=null&&ce!==de&&i.reference[b]/2-(ce<W?W:Ce)-m[b]/2<0,ut=Te?ce<W?ce-W:ce-Ae:0;return{[h]:u[h]+ut,data:{[h]:de,centerOffset:ce-de-ut,...Te&&{alignmentOffset:ut}},reset:Te}}});var Dl=function(e){return e===void 0&&(e={}),{name:"flip",options:e,async fn(t){var o,n;let{placement:r,middlewareData:i,rects:s,initialPlacement:a,platform:l,elements:c}=t,{mainAxis:d=!0,crossAxis:p=!0,fallbackPlacements:u,fallbackStrategy:h="bestFit",fallbackAxisSideDirection:b="none",flipAlignment:m=!0,...$}=Io(e,t);if((o=i.arrow)!=null&&o.alignmentOffset)return{};let k=yo(r),O=jt(a),A=yo(a)===a,L=await(l.isRTL==null?void 0:l.isRTL(c.floating)),K=u||(A||!m?[er(a)]:_l(a)),X=b!=="none";!u&&X&&K.push(...Ol(a,m,b,L));let ne=[a,...K],B=await l.detectOverflow(t,$),U=[],W=((n=i.flip)==null?void 0:n.overflows)||[];if(d&&U.push(B[k]),p){let de=Rl(r,s,L);U.push(B[de[0]],B[de[1]])}if(W=[...W,{placement:r,overflows:U}],!U.every(de=>de<=0)){var Ce,Ae;let de=(((Ce=i.flip)==null?void 0:Ce.index)||0)+1,Te=ne[de];if(Te&&(!(p==="alignment"?O!==jt(Te):!1)||W.every(Be=>jt(Be.placement)===O?Be.overflows[0]>0:!0)))return{data:{index:de,overflows:W},reset:{placement:Te}};let ut=(Ae=W.filter(be=>be.overflows[0]<=0).sort((be,Be)=>be.overflows[1]-Be.overflows[1])[0])==null?void 0:Ae.placement;if(!ut)switch(h){case"bestFit":{var ce;let be=(ce=W.filter(Be=>{if(X){let Je=jt(Be.placement);return Je===O||Je==="y"}return!0}).map(Be=>[Be.placement,Be.overflows.filter(Je=>Je>0).reduce((Je,on)=>Je+on,0)]).sort((Be,Je)=>Be[1]-Je[1])[0])==null?void 0:ce[0];be&&(ut=be);break}case"initialPlacement":ut=a;break}if(r!==ut)return{reset:{placement:ut}}}return{}}}};var wh=new Set(["left","top"]);async function vh(e,t){let{placement:o,platform:n,elements:r}=e,i=await(n.isRTL==null?void 0:n.isRTL(r.floating)),s=yo(o),a=Fo(o),l=jt(o)==="y",c=wh.has(s)?-1:1,d=i&&l?-1:1,p=Io(t,e),{mainAxis:u,crossAxis:h,alignmentAxis:b}=typeof p=="number"?{mainAxis:p,crossAxis:0,alignmentAxis:null}:{mainAxis:p.mainAxis||0,crossAxis:p.crossAxis||0,alignmentAxis:p.alignmentAxis};return a&&typeof b=="number"&&(h=a==="end"?b*-1:b),l?{x:h*d,y:u*c}:{x:u*c,y:h*d}}var Bl=function(e){return e===void 0&&(e=0),{name:"offset",options:e,async fn(t){var o,n;let{x:r,y:i,placement:s,middlewareData:a}=t,l=await vh(t,e);return s===((o=a.offset)==null?void 0:o.placement)&&(n=a.arrow)!=null&&n.alignmentOffset?{}:{x:r+l.x,y:i+l.y,data:{...l,placement:s}}}}},Nl=function(e){return e===void 0&&(e={}),{name:"shift",options:e,async fn(t){let{x:o,y:n,placement:r,platform:i}=t,{mainAxis:s=!0,crossAxis:a=!1,limiter:l={fn:O=>{let{x:A,y:L}=O;return{x:A,y:L}}},...c}=Io(e,t),d={x:o,y:n},p=await i.detectOverflow(t,c),u=jt(r),h=bs(u),b=d[h],m=d[u],$=(O,A)=>gs(A+p[O==="y"?"top":"left"],A,A-p[O==="y"?"bottom":"right"]);s&&(b=$(h,b)),a&&(m=$(u,m));let k=l.fn({...t,[h]:b,[u]:m});return{...k,data:{x:k.x-o,y:k.y-n,enabled:{[h]:s,[u]:a}}}}}};var Hl=function(e){return e===void 0&&(e={}),{name:"size",options:e,async fn(t){let{placement:o,rects:n,platform:r,elements:i}=t,{apply:s=()=>{},...a}=Io(e,t),l=await r.detectOverflow(t,a),c=yo(o),d=Fo(o),p=jt(o)==="y",{width:u,height:h}=n.floating,b,m;c==="top"||c==="bottom"?(b=c,m=d===(await(r.isRTL==null?void 0:r.isRTL(i.floating))?"start":"end")?"left":"right"):(m=c,b=d==="end"?"top":"bottom");let $=h-l.top-l.bottom,k=u-l.left-l.right,O=Ht(h-l[b],$),A=Ht(u-l[m],k),L=t.middlewareData.shift,K=!L,X=O,ne=A;L!=null&&L.enabled.x&&(ne=k),L!=null&&L.enabled.y&&(X=$),K&&!d&&(p?ne=u-2*$t(l.left,l.right):X=h-2*$t(l.top,l.bottom)),await s({...t,availableWidth:ne,availableHeight:X});let B=await r.getDimensions(i.floating);return u!==B.width||h!==B.height?{reset:{rects:!0}}:{}}}};function Yr(){return typeof window<"u"}function No(e){return jl(e)?(e.nodeName||"").toLowerCase():"#document"}function rt(e){var t;return(e==null||(t=e.ownerDocument)==null?void 0:t.defaultView)||window}function Ut(e){var t;return(t=(jl(e)?e.ownerDocument:e.document)||window.document)==null?void 0:t.documentElement}function jl(e){return Yr()?e instanceof Node||e instanceof rt(e).Node:!1}function At(e){return Yr()?e instanceof Element||e instanceof rt(e).Element:!1}function so(e){return Yr()?e instanceof HTMLElement||e instanceof rt(e).HTMLElement:!1}function Vl(e){return!Yr()||typeof ShadowRoot>"u"?!1:e instanceof ShadowRoot||e instanceof rt(e).ShadowRoot}function nr(e){let{overflow:t,overflowX:o,overflowY:n,display:r}=Mt(e);return/auto|scroll|overlay|hidden|clip/.test(t+n+o)&&r!=="inline"&&r!=="contents"}function Ul(e){return/^(table|td|th)$/.test(No(e))}function rr(e){try{if(e.matches(":popover-open"))return!0}catch{}try{return e.matches(":modal")}catch{return!1}}var yh=/transform|translate|scale|rotate|perspective|filter/,xh=/paint|layout|strict|content/,Bo=e=>!!e&&e!=="none",vs;function wn(e){let t=At(e)?Mt(e):e;return Bo(t.transform)||Bo(t.translate)||Bo(t.scale)||Bo(t.rotate)||Bo(t.perspective)||!Jr()&&(Bo(t.backdropFilter)||Bo(t.filter))||yh.test(t.willChange||"")||xh.test(t.contain||"")}function Wl(e){let t=xo(e);for(;so(t)&&!vn(t);){if(wn(t))return t;if(rr(t))return null;t=xo(t)}return null}function Jr(){return vs==null&&(vs=typeof CSS<"u"&&CSS.supports&&CSS.supports("-webkit-backdrop-filter","none")),vs}function vn(e){return/^(html|body|#document)$/.test(No(e))}function Mt(e){return rt(e).getComputedStyle(e)}function ir(e){return At(e)?{scrollLeft:e.scrollLeft,scrollTop:e.scrollTop}:{scrollLeft:e.scrollX,scrollTop:e.scrollY}}function xo(e){if(No(e)==="html")return e;let t=e.assignedSlot||e.parentNode||Vl(e)&&e.host||Ut(e);return Vl(t)?t.host:t}function ql(e){let t=xo(e);return vn(t)?(e.ownerDocument||e).body:so(t)&&nr(t)?t:ql(t)}function io(e,t,o){var n;t===void 0&&(t=[]),o===void 0&&(o=!0);let r=ql(e),i=r===((n=e.ownerDocument)==null?void 0:n.body),s=rt(r);if(i){let a=Qr(s);return t.concat(s,s.visualViewport||[],nr(r)?r:[],a&&o?io(a):[])}else return t.concat(r,io(r,[],o))}function Qr(e){return e.parent&&Object.getPrototypeOf(e.parent)?e.frameElement:null}function Xl(e){let t=Mt(e),o=parseFloat(t.width)||0,n=parseFloat(t.height)||0,r=so(e),i=r?e.offsetWidth:o,s=r?e.offsetHeight:n,a=tr(o)!==i||tr(n)!==s;return a&&(o=i,n=s),{width:o,height:n,$:a}}function xs(e){return At(e)?e:e.contextElement}function yn(e){let t=xs(e);if(!so(t))return Vt(1);let o=t.getBoundingClientRect(),{width:n,height:r,$:i}=Xl(t),s=(i?tr(o.width):o.width)/n,a=(i?tr(o.height):o.height)/r;return(!s||!Number.isFinite(s))&&(s=1),(!a||!Number.isFinite(a))&&(a=1),{x:s,y:a}}var kh=Vt(0);function Zl(e){let t=rt(e);return!Jr()||!t.visualViewport?kh:{x:t.visualViewport.offsetLeft,y:t.visualViewport.offsetTop}}function Sh(e,t,o){return t===void 0&&(t=!1),!!o&&t&&o===rt(e)}function Ho(e,t,o,n){t===void 0&&(t=!1),o===void 0&&(o=!1);let r=e.getBoundingClientRect(),i=xs(e),s=Vt(1);t&&(n?At(n)&&(s=yn(n)):s=yn(e));let a=Sh(i,o,n)?Zl(i):Vt(0),l=(r.left+a.x)/s.x,c=(r.top+a.y)/s.y,d=r.width/s.x,p=r.height/s.y;if(i&&n){let u=rt(i),h=At(n)?rt(n):n,b=u,m=Qr(b);for(;m&&h!==b;){let $=yn(m),k=m.getBoundingClientRect(),O=Mt(m),A=k.left+(m.clientLeft+parseFloat(O.paddingLeft))*$.x,L=k.top+(m.clientTop+parseFloat(O.paddingTop))*$.y;l*=$.x,c*=$.y,d*=$.x,p*=$.y,l+=A,c+=L,b=rt(m),m=Qr(b)}}return Do({width:d,height:p,x:l,y:c})}function ei(e,t){let o=ir(e).scrollLeft;return t?t.left+o:Ho(Ut(e)).left+o}function Yl(e,t){let o=e.getBoundingClientRect(),n=o.left+t.scrollLeft-ei(e,o),r=o.top+t.scrollTop;return{x:n,y:r}}function Ch(e){let{elements:t,rect:o,offsetParent:n,strategy:r}=e,i=r==="fixed",s=Ut(n),a=t?rr(t.floating):!1;if(n===s||a&&i)return o;let l={scrollLeft:0,scrollTop:0},c=Vt(1),d=Vt(0),p=so(n);if((p||!i)&&((No(n)!=="body"||nr(s))&&(l=ir(n)),p)){let h=Ho(n);c=yn(n),d.x=h.x+n.clientLeft,d.y=h.y+n.clientTop}let u=s&&!p&&!i?Yl(s,l):Vt(0);return{width:o.width*c.x,height:o.height*c.y,x:o.x*c.x-l.scrollLeft*c.x+d.x+u.x,y:o.y*c.y-l.scrollTop*c.y+d.y+u.y}}function Lh(e){return e.getClientRects?Array.from(e.getClientRects()):[]}function Eh(e){let t=ir(e),o=e.ownerDocument.body,n=$t(e.scrollWidth,e.clientWidth,o.scrollWidth,o.clientWidth),r=$t(e.scrollHeight,e.clientHeight,o.scrollHeight,o.clientHeight),i=-t.scrollLeft+ei(e),s=-t.scrollTop;return Mt(o).direction==="rtl"&&(i+=$t(e.clientWidth,o.clientWidth)-n),{width:n,height:r,x:i,y:s}}var $h=25;function Ah(e,t,o){o===void 0&&(o="viewport");let n=o==="layoutViewport",r=rt(e),i=Ut(e),s=r.visualViewport,a=i.clientWidth,l=i.clientHeight,c=0,d=0;if(s){let u=!Jr()||t==="fixed";n?u||(c=-s.offsetLeft,d=-s.offsetTop):(a=s.width,l=s.height,u&&(c=s.offsetLeft,d=s.offsetTop))}if(ei(i)<=0){let u=i.ownerDocument,h=u.body,b=getComputedStyle(h),m=u.compatMode==="CSS1Compat"&&parseFloat(b.marginLeft)+parseFloat(b.marginRight)||0,$=Math.abs(i.clientWidth-h.clientWidth-m),k=getComputedStyle(i).scrollbarGutter==="stable both-edges"?$/2:$;k<=$h&&(a-=k)}return{width:a,height:l,x:c,y:d}}function Mh(e,t){let o=Ho(e,!0,t==="fixed"),n=o.top+e.clientTop,r=o.left+e.clientLeft,i=yn(e),s=e.clientWidth*i.x,a=e.clientHeight*i.y,l=r*i.x,c=n*i.y;return{width:s,height:a,x:l,y:c}}function Gl(e,t,o){let n;if(t==="viewport"||t==="layoutViewport")n=Ah(e,o,t);else if(t==="document")n=Eh(Ut(e));else if(At(t))n=Mh(t,o);else{let r=Zl(e);n={x:t.x-r.x,y:t.y-r.y,width:t.width,height:t.height}}return Do(n)}function Th(e,t){let o=t.get(e);if(o)return o;let n=io(e,[],!1).filter(a=>At(a)&&No(a)!=="body"),r=null,i=Mt(e).position==="fixed",s=i?xo(e):e;for(;At(s)&&!vn(s);){let a=Mt(s),l=wn(s),c=r?r.position:i?"fixed":"";!l&&(c==="fixed"||c==="absolute"&&a.position==="static")?n=n.filter(p=>p!==s):r=a,s=xo(s)}return t.set(e,n),n}function Rh(e){let{element:t,boundary:o,rootBoundary:n,strategy:r}=e,s=[...o==="clippingAncestors"?rr(t)?[]:Th(t,this._c):[].concat(o),n],a=Gl(t,s[0],r),l=a.top,c=a.right,d=a.bottom,p=a.left;for(let u=1;u<s.length;u++){let h=Gl(t,s[u],r);l=$t(h.top,l),c=Ht(h.right,c),d=Ht(h.bottom,d),p=$t(h.left,p)}return{width:c-p,height:d-l,x:p,y:l}}function _h(e){let{width:t,height:o}=Xl(e);return{width:t,height:o}}function Oh(e,t,o){let n=so(t),r=Ut(t),i=o==="fixed",s=Ho(e,!0,i,t),a={scrollLeft:0,scrollTop:0},l=Vt(0);if((n||!i)&&((No(t)!=="body"||nr(r))&&(a=ir(t)),n)){let u=Ho(t,!0,i,t);l.x=u.x+t.clientLeft,l.y=u.y+t.clientTop}!n&&r&&(l.x=ei(r));let c=r&&!n&&!i?Yl(r,a):Vt(0),d=s.left+a.scrollLeft-l.x-c.x,p=s.top+a.scrollTop-l.y-c.y;return{x:d,y:p,width:s.width,height:s.height}}function ys(e){return Mt(e).position==="static"}function Kl(e,t){if(!so(e)||Mt(e).position==="fixed")return null;if(t)return t(e);let o=e.offsetParent;return Ut(e)===o&&(o=o.ownerDocument.body),o}function Jl(e,t){let o=rt(e);if(rr(e))return o;if(!so(e)){let r=xo(e);for(;r&&!vn(r);){if(At(r)&&!ys(r))return r;r=xo(r)}return o}let n=Kl(e,t);for(;n&&Ul(n)&&ys(n);)n=Kl(n,t);return n&&vn(n)&&ys(n)&&!wn(n)?o:n||Wl(e)||o}var Ph=async function(e){let t=this.getOffsetParent||Jl,o=this.getDimensions,n=await o(e.floating);return{reference:Oh(e.reference,await t(e.floating),e.strategy),floating:{x:0,y:0,width:n.width,height:n.height}}};function zh(e){return Mt(e).direction==="rtl"}var sr={convertOffsetParentRelativeRectToViewportRelativeRect:Ch,getDocumentElement:Ut,getClippingRect:Rh,getOffsetParent:Jl,getElementRects:Ph,getClientRects:Lh,getDimensions:_h,getScale:yn,isElement:At,isRTL:zh};function Ql(e,t){return e.x===t.x&&e.y===t.y&&e.width===t.width&&e.height===t.height}function Ih(e,t,o){let n=null,r,i=Ut(e);function s(){var d;clearTimeout(r),(d=n)==null||d.disconnect(),n=null}function a(d,p){d===void 0&&(d=!1),p===void 0&&(p=1),s();let u=e.getBoundingClientRect(),{left:h,top:b,width:m,height:$}=u;if(d||t(),!m||!$)return;let k=or(b),O=or(i.clientWidth-(h+m)),A=or(i.clientHeight-(b+$)),L=or(h),X={rootMargin:-k+"px "+-O+"px "+-A+"px "+-L+"px",threshold:$t(0,Ht(1,p))||1},ne=!0;function B(U){let W=U[0].intersectionRatio;if(!Ql(u,e.getBoundingClientRect()))return a();if(W!==p){if(!ne)return a();W?a(!1,W):r=setTimeout(()=>{a(!1,1e-7)},1e3)}ne=!1}try{n=new IntersectionObserver(B,{...X,root:i.ownerDocument})}catch{n=new IntersectionObserver(B,X)}n.observe(e)}let l=rt(e),c=()=>a(o);return l.addEventListener("resize",c),a(!0),()=>{l.removeEventListener("resize",c),s()}}function ec(e,t,o,n){n===void 0&&(n={});let{ancestorScroll:r=!0,ancestorResize:i=!0,elementResize:s=typeof ResizeObserver=="function",layoutShift:a=typeof IntersectionObserver=="function",animationFrame:l=!1}=n,c=xs(e),d=r||i?[...c?io(c):[],...t?io(t):[]]:[];d.forEach(k=>{r&&k.addEventListener("scroll",o),i&&k.addEventListener("resize",o)});let p=c&&a?Ih(c,o,i):null,u=-1,h=null;s&&(h=new ResizeObserver(k=>{let[O]=k;O&&O.target===c&&h&&t&&(h.unobserve(t),cancelAnimationFrame(u),u=requestAnimationFrame(()=>{var A;(A=h)==null||A.observe(t)})),o()}),c&&!l&&h.observe(c),t&&h.observe(t));let b,m=l?Ho(e):null;l&&$();function $(){let k=Ho(e);m&&!Ql(m,k)&&o(),m=k,b=requestAnimationFrame($)}return o(),()=>{var k;d.forEach(O=>{r&&O.removeEventListener("scroll",o),i&&O.removeEventListener("resize",o)}),p?.(),(k=h)==null||k.disconnect(),h=null,l&&cancelAnimationFrame(b)}}var tc=Bl;var oc=Nl,nc=Dl,ks=Hl;var rc=Fl;var ic=(e,t,o)=>{let n=new Map,r=o??{},i={...sr,...r.platform,_c:n};return Il(e,t,{...r,platform:i})};function sc(e){return Fh(e)}function Ss(e){return e.assignedSlot?e.assignedSlot:e.parentNode instanceof ShadowRoot?e.parentNode.host:e.parentNode}function Fh(e){for(let t=e;t;t=Ss(t))if(t instanceof Element&&getComputedStyle(t).display==="none")return null;for(let t=Ss(e);t;t=Ss(t)){if(!(t instanceof Element))continue;let o=getComputedStyle(t);if(o.display!=="contents"&&(o.position!=="static"||wn(o)||t.tagName==="BODY"))return t}return null}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function ac(e){return e!==null&&typeof e=="object"&&"getBoundingClientRect"in e&&("contextElement"in e?e instanceof Element:!0)}var Dh=!!globalThis?.HTMLElement?.prototype.hasOwnProperty("popover"),ke=class extends Ee{constructor(){super(...arguments),this.localize=new Ve(this),this.SUPPORTS_POPOVER=!1,this.active=!1,this.placement="top",this.boundary="viewport",this.distance=0,this.skidding=0,this.arrow=!1,this.arrowPlacement="anchor",this.arrowPadding=10,this.flip=!1,this.flipFallbackPlacements="",this.flipFallbackStrategy="best-fit",this.flipPadding=0,this.shift=!1,this.shiftPadding=0,this.autoSizePadding=0,this.hoverBridge=!1,this.updateHoverBridge=()=>{if(this.hoverBridge&&this.anchorEl&&this.popup){let e=this.anchorEl.getBoundingClientRect(),t=this.popup.getBoundingClientRect(),o=this.placement.includes("top")||this.placement.includes("bottom"),n=0,r=0,i=0,s=0,a=0,l=0,c=0,d=0;o?e.top<t.top?(n=e.left,r=e.bottom,i=e.right,s=e.bottom,a=t.left,l=t.top,c=t.right,d=t.top):(n=t.left,r=t.bottom,i=t.right,s=t.bottom,a=e.left,l=e.top,c=e.right,d=e.top):e.left<t.left?(n=e.right,r=e.top,i=t.left,s=t.top,a=e.right,l=e.bottom,c=t.left,d=t.bottom):(n=t.right,r=t.top,i=e.left,s=e.top,a=t.right,l=t.bottom,c=e.left,d=e.bottom),this.style.setProperty("--hover-bridge-top-left-x",`${n}px`),this.style.setProperty("--hover-bridge-top-left-y",`${r}px`),this.style.setProperty("--hover-bridge-top-right-x",`${i}px`),this.style.setProperty("--hover-bridge-top-right-y",`${s}px`),this.style.setProperty("--hover-bridge-bottom-left-x",`${a}px`),this.style.setProperty("--hover-bridge-bottom-left-y",`${l}px`),this.style.setProperty("--hover-bridge-bottom-right-x",`${c}px`),this.style.setProperty("--hover-bridge-bottom-right-y",`${d}px`)}}}async connectedCallback(){super.connectedCallback(),await this.updateComplete,this.SUPPORTS_POPOVER=Dh,this.start()}disconnectedCallback(){super.disconnectedCallback(),this.stop()}async updated(e){super.updated(e),e.has("active")&&(this.active?this.start():this.stop()),e.has("anchor")&&this.handleAnchorChange(),this.active&&(await this.updateComplete,this.reposition())}async handleAnchorChange(){if(await this.stop(),this.anchor&&typeof this.anchor=="string"){let e=this.getRootNode();this.anchorEl=e.getElementById(this.anchor)}else this.anchor instanceof Element||ac(this.anchor)?this.anchorEl=this.anchor:this.anchorEl=this.querySelector('[slot="anchor"]');this.anchorEl instanceof HTMLSlotElement&&(this.anchorEl=this.anchorEl.assignedElements({flatten:!0})[0]),this.anchorEl&&this.start()}start(){if(!this.anchorEl||!this.active||!this.isConnected)return;this.cleanup?.(),this.cleanup=void 0,this.popup?.showPopover?.();let e=ec(this.anchorEl,this.popup,()=>{this.reposition()});if(!this.active||!this.isConnected){e();return}this.cleanup=e}async stop(){return new Promise(e=>{this.popup?.hidePopover?.(),this.cleanup?(this.cleanup(),this.cleanup=void 0,this.removeAttribute("data-current-placement"),this.style.removeProperty("--auto-size-available-width"),this.style.removeProperty("--auto-size-available-height"),requestAnimationFrame(()=>e())):e()})}reposition(){if(!this.active||!this.anchorEl||!this.popup)return;let e=[tc({mainAxis:this.distance,crossAxis:this.skidding})];this.sync?e.push(ks({apply:({rects:n})=>{let r=this.sync==="width"||this.sync==="both",i=this.sync==="height"||this.sync==="both";this.popup.style.width=r?`${n.reference.width}px`:"",this.popup.style.height=i?`${n.reference.height}px`:""}})):(this.popup.style.width="",this.popup.style.height="");let t;this.SUPPORTS_POPOVER&&!ac(this.anchor)&&this.boundary==="scroll"&&(t=io(this.anchorEl).filter(n=>n instanceof Element)),this.flip&&e.push(nc({boundary:this.flipBoundary||t,fallbackPlacements:this.flipFallbackPlacements,fallbackStrategy:this.flipFallbackStrategy==="best-fit"?"bestFit":"initialPlacement",padding:this.flipPadding})),this.shift&&e.push(oc({boundary:this.shiftBoundary||t,padding:this.shiftPadding})),this.autoSize?e.push(ks({boundary:this.autoSizeBoundary||t,padding:this.autoSizePadding,apply:({availableWidth:n,availableHeight:r})=>{this.autoSize==="vertical"||this.autoSize==="both"?this.style.setProperty("--auto-size-available-height",`${r}px`):this.style.removeProperty("--auto-size-available-height"),this.autoSize==="horizontal"||this.autoSize==="both"?this.style.setProperty("--auto-size-available-width",`${n}px`):this.style.removeProperty("--auto-size-available-width")}})):(this.style.removeProperty("--auto-size-available-width"),this.style.removeProperty("--auto-size-available-height")),this.arrow&&e.push(rc({element:this.arrowEl,padding:this.arrowPadding}));let o=this.SUPPORTS_POPOVER?n=>sr.getOffsetParent(n,sc):sr.getOffsetParent;ic(this.anchorEl,this.popup,{placement:this.placement,middleware:e,strategy:this.SUPPORTS_POPOVER?"absolute":"fixed",platform:{...sr,getOffsetParent:o}}).then(({x:n,y:r,middlewareData:i,placement:s})=>{let a=this.localize.dir()==="rtl",l={top:"bottom",right:"left",bottom:"top",left:"right"}[s.split("-")[0]];if(this.setAttribute("data-current-placement",s),Object.assign(this.popup.style,{left:`${n}px`,top:`${r}px`}),this.arrow){let c=i.arrow.x,d=i.arrow.y,p="",u="",h="",b="";if(this.arrowPlacement==="start"){let m=typeof c=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"";p=typeof d=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"",u=a?m:"",b=a?"":m}else if(this.arrowPlacement==="end"){let m=typeof c=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"";u=a?"":m,b=a?m:"",h=typeof d=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:""}else this.arrowPlacement==="center"?(b=typeof c=="number"?"calc(50% - var(--arrow-size-diagonal))":"",p=typeof d=="number"?"calc(50% - var(--arrow-size-diagonal))":""):(b=typeof c=="number"?`${c}px`:"",p=typeof d=="number"?`${d}px`:"");Object.assign(this.arrowEl.style,{top:p,right:u,bottom:h,left:b,[l]:"calc(var(--arrow-base-offset) - var(--arrow-size-diagonal))"})}}),requestAnimationFrame(()=>this.updateHoverBridge()),this.dispatchEvent(new $l)}render(){return J`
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
        ${this.arrow?J`<div part="arrow" class="arrow" role="presentation"></div>`:""}
      </div>
    `}};ke.css=Al;f([oe(".popup")],ke.prototype,"popup",2);f([oe(".arrow")],ke.prototype,"arrowEl",2);f([y({attribute:!1,type:Boolean})],ke.prototype,"SUPPORTS_POPOVER",2);f([y()],ke.prototype,"anchor",2);f([y({type:Boolean,reflect:!0})],ke.prototype,"active",2);f([y({reflect:!0})],ke.prototype,"placement",2);f([y()],ke.prototype,"boundary",2);f([y({type:Number})],ke.prototype,"distance",2);f([y({type:Number})],ke.prototype,"skidding",2);f([y({type:Boolean})],ke.prototype,"arrow",2);f([y({attribute:"arrow-placement"})],ke.prototype,"arrowPlacement",2);f([y({attribute:"arrow-padding",type:Number})],ke.prototype,"arrowPadding",2);f([y({type:Boolean})],ke.prototype,"flip",2);f([y({attribute:"flip-fallback-placements",converter:{fromAttribute:e=>e.split(" ").map(t=>t.trim()).filter(t=>t!==""),toAttribute:e=>e.join(" ")}})],ke.prototype,"flipFallbackPlacements",2);f([y({attribute:"flip-fallback-strategy"})],ke.prototype,"flipFallbackStrategy",2);f([y({type:Object})],ke.prototype,"flipBoundary",2);f([y({attribute:"flip-padding",type:Number})],ke.prototype,"flipPadding",2);f([y({type:Boolean})],ke.prototype,"shift",2);f([y({type:Object})],ke.prototype,"shiftBoundary",2);f([y({attribute:"shift-padding",type:Number})],ke.prototype,"shiftPadding",2);f([y({attribute:"auto-size"})],ke.prototype,"autoSize",2);f([y()],ke.prototype,"sync",2);f([y({type:Object})],ke.prototype,"autoSizeBoundary",2);f([y({attribute:"auto-size-padding",type:Number})],ke.prototype,"autoSizePadding",2);f([y({attribute:"hover-bridge",type:Boolean})],ke.prototype,"hoverBridge",2);ke=f([xe("wa-popup")],ke);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var lc=re`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Wt=class extends Ee{constructor(){super(...arguments),this.disableRole=!1,this.hasOutlined=!1,this.label="",this.orientation="horizontal"}handleLabelChange(){this.internals&&(this.internals.role=this.disableRole?"presentation":"group",this.internals.ariaLabel=this.disableRole?null:this.label||null)}handleFocus(e){ti(e.target)?.classList.add("button-focus")}handleBlur(e){ti(e.target)?.classList.remove("button-focus")}handleMouseOver(e){ti(e.target)?.classList.add("button-hover")}handleMouseOut(e){ti(e.target)?.classList.remove("button-hover")}render(){return J`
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
    `}};Wt.css=[lc];f([oe("slot")],Wt.prototype,"defaultSlot",2);f([Pe()],Wt.prototype,"disableRole",2);f([Pe()],Wt.prototype,"hasOutlined",2);f([y()],Wt.prototype,"label",2);f([y({reflect:!0})],Wt.prototype,"orientation",2);f([ie(["label","disableRole"])],Wt.prototype,"handleLabelChange",1);Wt=f([xe("wa-button-group")],Wt);function ti(e){let t="wa-button, wa-radio-button";return e.closest(t)??e.querySelector(t)}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var cc=re`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Qe=class extends Ee{constructor(){super(...arguments),this.localize=new Ve(this),this.animationGeneration=0,this.isAnimating=!1,this.open=!1,this.disabled=!1,this.appearance="outlined",this.iconPlacement="end"}disconnectedCallback(){super.disconnectedCallback(),this.detailsObserver?.disconnect()}firstUpdated(e){super.firstUpdated(e),this.body.style.height=this.open?"auto":"0",this.open&&(this.details.open=!0),this.detailsObserver=new MutationObserver(t=>{for(let o of t)o.type==="attributes"&&o.attributeName==="open"&&(this.details.open?this.show():this.hide())}),this.detailsObserver.observe(this.details,{attributes:!0})}updated(e){e.has("isAnimating")&&this.customStates.set("animating",this.isAnimating)}handleSummaryClick(e){e.composedPath().some(n=>{if(!(n instanceof HTMLElement))return!1;let r=n.tagName?.toLowerCase();return["a","button","input","textarea","select"].includes(r)?!0:n instanceof We?!("disabled"in n)||!n.disabled:!1})||(e.preventDefault(),this.disabled||(this.open?this.hide():this.show(),this.header.focus()))}handleSummaryKeyDown(e){(e.key==="Enter"||e.key===" ")&&(e.preventDefault(),this.open?this.hide():this.show()),(e.key==="ArrowUp"||e.key==="ArrowLeft")&&(e.preventDefault(),this.hide()),(e.key==="ArrowDown"||e.key==="ArrowRight")&&(e.preventDefault(),this.show())}closeOthersWithSameName(){if(!this.name)return;this.getRootNode().querySelectorAll(`wa-details[name="${this.name}"]`).forEach(o=>{o!==this&&o.open&&(o.open=!1)})}async handleOpenChange(){this.animationGeneration++;let e=this.animationGeneration;if(this.open){this.details.open=!0;let t=new un;if(this.dispatchEvent(t),t.defaultPrevented){this.open=!1,this.details.open=!1;return}this.closeOthersWithSameName(),this.isAnimating=!0;let o=fs(getComputedStyle(this.body).getPropertyValue("--show-duration")),n=getComputedStyle(this.body).getPropertyValue("--wa-transition-easing")||"ease";if(await ms(this.body,[{height:"0",opacity:"0"},{height:`${this.body.scrollHeight}px`,opacity:"1"}],{duration:o,easing:n}),this.animationGeneration!==e)return;this.body.style.height="auto",this.isAnimating=!1,this.dispatchEvent(new fn)}else{let t=new hn;if(this.dispatchEvent(t),t.defaultPrevented){this.details.open=!0,this.open=!0;return}this.isAnimating=!0;let o=fs(getComputedStyle(this.body).getPropertyValue("--hide-duration")),n=getComputedStyle(this.body).getPropertyValue("--wa-transition-easing")||"ease";if(await ms(this.body,[{height:`${this.body.scrollHeight}px`,opacity:"1"},{height:"0",opacity:"0"}],{duration:o,easing:n}),this.animationGeneration!==e)return;this.body.style.height="0",this.isAnimating=!1,this.details.open=!1,this.dispatchEvent(new mn)}}async show(){if(!(this.open||this.disabled))return this.open=!0,no(this,"wa-after-show")}async hide(){if(!(!this.open||this.disabled))return this.open=!1,no(this,"wa-after-hide")}render(){let e=this.hasUpdated?this.localize.dir()==="rtl":this.dir==="rtl";return J`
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
    `}};Qe.css=cc;f([oe("details")],Qe.prototype,"details",2);f([oe("summary")],Qe.prototype,"header",2);f([oe(".body")],Qe.prototype,"body",2);f([oe(".expand-icon-slot")],Qe.prototype,"expandIconSlot",2);f([Pe()],Qe.prototype,"isAnimating",2);f([y({type:Boolean,reflect:!0})],Qe.prototype,"open",2);f([y()],Qe.prototype,"summary",2);f([y({reflect:!0})],Qe.prototype,"name",2);f([y({type:Boolean,reflect:!0})],Qe.prototype,"disabled",2);f([y({reflect:!0})],Qe.prototype,"appearance",2);f([y({attribute:"icon-placement",reflect:!0})],Qe.prototype,"iconPlacement",2);f([ie("open",{waitUntilFirstUpdate:!0})],Qe.prototype,"handleOpenChange",1);Qe=f([xe("wa-details")],Qe);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var dc=re`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function*Cs(e=document.activeElement){e!=null&&(yield e,"shadowRoot"in e&&e.shadowRoot&&e.shadowRoot.mode!=="closed"&&(yield*Cs(e.shadowRoot.activeElement)))}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function pc(e,t){let o=e.metaKey||e.ctrlKey||e.shiftKey||e.altKey;e.key==="Enter"&&!o&&setTimeout(()=>{!e.defaultPrevented&&!e.isComposing&&Vh(t)})}var Bh=new Map([["input",!0],["wa-input",!0],["wa-tag-input",!0],["wa-number-input",!0],["wa-otp-input",!0],["wa-slider",!0]]),Nh=new Map([["button",!1],["checkbox",!1],["color",!1],["date",!1],["datetime-local",!1],["email",!0],["file",!1],["hidden",!1],["image",!1],["month",!1],["number",!0],["password",!0],["radio",!1],["range",!1],["reset",!0],["search",!0],["submit",!1],["tel",!0],["text",!0],["time",!1],["url",!0],["week",!1]]),Hh=e=>{let t=e?.localName;if(!t||!!!Bh.get(t))return!1;if(t!=="input"&&t!=="wa-input")return!0;let n=e.type;return!!Nh.get(n)};function Vh(e){let t=null;if("form"in e&&(t=e.form),!t&&"getForm"in e&&(t=e.getForm()),!t)return;let o=Array.from(t.elements),n=o.find(r=>r.type==="submit");if(n){if(n.matches(":disabled"))return;["input","button"].includes(n.localName)?t.requestSubmit(n):n.click();return}o.filter(Hh).length===1&&t.requestSubmit(null)}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function jh(e,t){try{e.setPointerCapture(t.pointerId)}catch{}}var Ls=typeof window<"u"&&"ontouchstart"in window,ar=class{constructor(e,t){this.isActive=!1,this.isDragging=!1,this.handleDragStart=o=>{let n="touches"in o?o.touches[0].clientX:o.clientX,r="touches"in o?o.touches[0].clientY:o.clientY;this.isDragging||!Ls&&o.buttons>1||(this.isDragging=!0,o instanceof PointerEvent&&jh(this.element,o),document.addEventListener("pointerup",this.handleDragStop),document.addEventListener("pointermove",this.handleDragMove),document.addEventListener("pointercancel",this.handleDragStop),document.addEventListener("touchend",this.handleDragStop),document.addEventListener("touchmove",this.handleDragMove),document.addEventListener("touchcancel",this.handleDragStop),this.options.start(n,r))},this.handleDragStop=o=>{let n="changedTouches"in o?o.changedTouches[0].clientX:o.clientX,r="changedTouches"in o?o.changedTouches[0].clientY:o.clientY;this.isDragging=!1,document.removeEventListener("pointerup",this.handleDragStop),document.removeEventListener("pointermove",this.handleDragMove),document.removeEventListener("pointercancel",this.handleDragStop),document.removeEventListener("touchend",this.handleDragStop),document.removeEventListener("touchmove",this.handleDragMove),document.removeEventListener("touchcancel",this.handleDragStop),this.options.stop(n,r)},this.handleDragMove=o=>{let n="touches"in o?o.touches[0].clientX:o.clientX,r="touches"in o?o.touches[0].clientY:o.clientY;window.getSelection()?.removeAllRanges(),this.options.move(n,r)},this.element=e,this.options={start:()=>{},stop:()=>{},move:()=>{},...t},this.start()}start(){this.isActive||(this.element.addEventListener("pointerdown",this.handleDragStart),Ls&&this.element.addEventListener("touchstart",this.handleDragStart),this.isActive=!0)}stop(){document.removeEventListener("pointerup",this.handleDragStop),document.removeEventListener("pointermove",this.handleDragMove),document.removeEventListener("pointercancel",this.handleDragStop),document.removeEventListener("touchend",this.handleDragStop),document.removeEventListener("touchmove",this.handleDragMove),document.removeEventListener("touchcancel",this.handleDragStop),this.element.removeEventListener("pointerdown",this.handleDragStart),Ls&&this.element.removeEventListener("touchstart",this.handleDragStart),this.isActive=!1,this.isDragging=!1}toggle(e){(e!==void 0?e:!this.isActive)?this.start():this.stop()}};var uc="useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict";var hc=(e=21)=>{let t="",o=crypto.getRandomValues(new Uint8Array(e|=0));for(;e--;)t+=uc[o[e]&63];return t};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function gt(e,t,o){let n=r=>Object.is(r,-0)?0:r;return e<t?n(t):e>o?n(o):n(e)}function mc(e=""){return`${e}${hc()}`}/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var fc="important",Uh=" !"+fc,Vo=go(class extends Dt{constructor(e){if(super(e),e.type!==mt.ATTRIBUTE||e.name!=="style"||e.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(e){return Object.keys(e).reduce((t,o)=>{let n=e[o];return n==null?t:t+`${o=o.includes("-")?o:o.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${n};`},"")}update(e,[t]){let{style:o}=e.element;if(this.ft===void 0)return this.ft=new Set(Object.keys(t)),this.render(t);for(let n of this.ft)t[n]==null&&(this.ft.delete(n),n.includes("-")?o.removeProperty(n):o[n]=null);for(let n in t){let r=t[n];if(r!=null){this.ft.add(n);let i=typeof r=="string"&&r.endsWith(Uh);n.includes("-")||i?o.setProperty(n,i?r.slice(0,-11):r,i?fc:""):o[n]=r}}return Ke}});/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Es(e,t,o){let n=(e-t)/o;return Math.abs(n-Math.round(n))>1e-9}var Wh=()=>({observedAttributes:["min","max","step"],checkValidity(e){let t={message:"",isValid:!0,invalidKeys:[]},o=(n,r,i,s)=>{if(typeof document>"u")return"";let a=document.createElement("input");return a.type="range",a.min=String(r),a.max=String(i),a.step=String(s),a.value=String(n),a.checkValidity(),a.validationMessage};if(e.isRange){let n=e.minValue,r=e.maxValue;if(n<e.min)return t.isValid=!1,t.invalidKeys.push("rangeUnderflow"),t.message=o(n,e.min,e.max,e.step)||`Value must be greater than or equal to ${e.min}.`,t;if(r>e.max)return t.isValid=!1,t.invalidKeys.push("rangeOverflow"),t.message=o(r,e.min,e.max,e.step)||`Value must be less than or equal to ${e.max}.`,t;if(e.step&&e.step!==1){let i=Es(n,e.min,e.step),s=Es(r,e.min,e.step);if(i||s){t.isValid=!1,t.invalidKeys.push("stepMismatch");let a=i?n:r;return t.message=o(a,e.min,e.max,e.step)||`Value must be a multiple of ${e.step}.`,t}}}else{let n=e.value;if(n<e.min)return t.isValid=!1,t.invalidKeys.push("rangeUnderflow"),t.message=o(n,e.min,e.max,e.step)||`Value must be greater than or equal to ${e.min}.`,t;if(n>e.max)return t.isValid=!1,t.invalidKeys.push("rangeOverflow"),t.message=o(n,e.min,e.max,e.step)||`Value must be less than or equal to ${e.max}.`,t;if(e.step&&e.step!==1&&Es(n,e.min,e.step))return t.isValid=!1,t.invalidKeys.push("stepMismatch"),t.message=o(n,e.min,e.max,e.step)||`Value must be a multiple of ${e.step}.`,t}return t}}),ae=class extends We{constructor(){super(...arguments),this.draggableThumbMin=null,this.draggableThumbMax=null,this.hasSlotController=new wo(this,"hint","label"),this.localize=new Ve(this),this.activeThumb=null,this.lastTrackPosition=null,this.label="",this.hint="",this.minValue=0,this.maxValue=50,this.defaultValue=this.getAttribute("value")==null?this.minValue:Number(this.getAttribute("value")),this._value=null,this.range=!1,this.disabled=!1,this.readonly=!1,this.orientation="horizontal",this.size="m",this.min=0,this.max=100,this.step=1,this.tooltipDistance=8,this.tooltipPlacement="top",this.withMarkers=!1,this.withTooltip=!1,this.withLabel=!1,this.withHint=!1}static get validators(){return[...super.validators,Wh()]}get focusableAnchor(){return this.isRange?this.thumbMin||this.slider:this.slider}get validationTarget(){return this.focusableAnchor}get value(){if(this.valueHasChanged){let t=this._value??this.minValue??0;return gt(t,this.min,this.max)}let e=this._value??this.defaultValue;return gt(e,this.min,this.max)}set value(e){e=Number(e)??this.minValue,this._value!==e&&(this.valueHasChanged=!0,this._value=e)}get isRange(){return this.range}handleSizeChange(){Bt(this.localName,this.size)}firstUpdated(e){super.firstUpdated(e),this.isRange?(this.draggableThumbMin=new ar(this.thumbMin,{start:()=>{this.activeThumb="min",this.trackBoundingClientRect=this.track.getBoundingClientRect(),this.valueWhenDraggingStarted=this.minValue,this.customStates.set("dragging",!0),this.showRangeTooltips()},move:(t,o)=>{this.setThumbValueFromCoordinates(t,o,"min")},stop:()=>{this.minValue!==this.valueWhenDraggingStarted&&(this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0),this.hideRangeTooltips(),this.customStates.set("dragging",!1),this.valueWhenDraggingStarted=void 0,this.activeThumb=null}}),this.draggableThumbMax=new ar(this.thumbMax,{start:()=>{this.activeThumb="max",this.trackBoundingClientRect=this.track.getBoundingClientRect(),this.valueWhenDraggingStarted=this.maxValue,this.customStates.set("dragging",!0),this.showRangeTooltips()},move:(t,o)=>{this.setThumbValueFromCoordinates(t,o,"max")},stop:()=>{this.maxValue!==this.valueWhenDraggingStarted&&(this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0),this.hideRangeTooltips(),this.customStates.set("dragging",!1),this.valueWhenDraggingStarted=void 0,this.activeThumb=null}}),this.draggableTrack=new ar(this.track,{start:(t,o)=>{if(this.trackBoundingClientRect=this.track.getBoundingClientRect(),this.activeThumb)this.valueWhenDraggingStarted=this.activeThumb==="min"?this.minValue:this.maxValue;else{let n=this.getValueFromCoordinates(t,o),r=Math.abs(n-this.minValue),i=Math.abs(n-this.maxValue);if(r===i)if(n>this.maxValue)this.activeThumb="max";else if(n<this.minValue)this.activeThumb="min";else{let s=this.localize.dir()==="rtl",a=this.orientation==="vertical",l=a?o:t,c=this.lastTrackPosition||l;this.lastTrackPosition=l;let d=l>c!==s&&!a||l<c&&a;this.activeThumb=d?"max":"min"}else this.activeThumb=r<=i?"min":"max";this.valueWhenDraggingStarted=this.activeThumb==="min"?this.minValue:this.maxValue}this.customStates.set("dragging",!0),this.setThumbValueFromCoordinates(t,o,this.activeThumb),this.showRangeTooltips()},move:(t,o)=>{this.activeThumb&&this.setThumbValueFromCoordinates(t,o,this.activeThumb)},stop:()=>{this.activeThumb&&(this.activeThumb==="min"?this.minValue:this.maxValue)!==this.valueWhenDraggingStarted&&(this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0),this.hideRangeTooltips(),this.customStates.set("dragging",!1),this.valueWhenDraggingStarted=void 0,this.activeThumb=null}})):this.draggableTrack=new ar(this.slider,{start:(t,o)=>{this.trackBoundingClientRect=this.track.getBoundingClientRect(),this.valueWhenDraggingStarted=this.value,this.customStates.set("dragging",!0),this.setValueFromCoordinates(t,o),this.showTooltip()},move:(t,o)=>{this.setValueFromCoordinates(t,o)},stop:()=>{this.value!==this.valueWhenDraggingStarted&&(this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0),this.hideTooltip(),this.customStates.set("dragging",!1),this.valueWhenDraggingStarted=void 0}})}willUpdate(e){this.isRange&&(e.has("minValue")||e.has("maxValue")||e.has("min")||e.has("max"))&&(this.minValue=gt(this.minValue,this.min,this.maxValue),this.maxValue=gt(this.maxValue,this.minValue,this.max)),super.willUpdate(e)}updated(e){if(this.isRange&&(e.has("minValue")||e.has("maxValue"))&&this.updateFormValue(),e.has("disabled")||e.has("readonly")){let t=!(this.disabled||this.readonly);this.isRange&&(this.draggableThumbMin&&this.draggableThumbMin.toggle(t),this.draggableThumbMax&&this.draggableThumbMax.toggle(t)),this.draggableTrack&&this.draggableTrack.toggle(t)}super.updated(e)}formDisabledCallback(e){this.disabled=e}formResetCallback(){this.isRange?(this.minValue=parseFloat(this.getAttribute("min-value")??String(this.min)),this.maxValue=parseFloat(this.getAttribute("max-value")??String(this.max))):(this._value=null,this.defaultValue=this.defaultValue??parseFloat(this.getAttribute("value")??String(this.min))),this.valueHasChanged=!1,this.hasInteracted=!1,super.formResetCallback()}clampAndRoundToStep(e){let t=Number(this.step),o=Number(this.min),n=Number(this.max);e=Math.round((e-o)/t)*t+o,e=gt(e,o,n);let r=i=>(String(i).split(".")[1]||"").replace(/0+$/g,"").length;return parseFloat(e.toFixed(Math.max(r(t),r(o))))}getPercentageFromValue(e){return(e-this.min)/(this.max-this.min)*100}getValueFromCoordinates(e,t){let o=this.localize.dir()==="rtl",n=this.orientation==="vertical",{top:r,right:i,bottom:s,left:a,height:l,width:c}=this.trackBoundingClientRect,d=n?t:e,p=n?{start:r,end:s,size:l}:{start:a,end:i,size:c},h=(n||o?p.end-d:d-p.start)/p.size;return this.clampAndRoundToStep(this.min+(this.max-this.min)*h)}handleBlur(){this.isRange?requestAnimationFrame(()=>{let e=this.shadowRoot?.activeElement;e===this.thumbMin||e===this.thumbMax||this.hideRangeTooltips()}):this.hideTooltip(),this.customStates.set("focused",!1),this.dispatchEvent(new FocusEvent("blur",{bubbles:!0,composed:!0}))}handleFocus(e){let t=e.target;this.isRange?(t===this.thumbMin?this.activeThumb="min":t===this.thumbMax&&(this.activeThumb="max"),this.showRangeTooltips()):this.showTooltip(),this.customStates.set("focused",!0),this.dispatchEvent(new FocusEvent("focus",{bubbles:!0,composed:!0}))}handleKeyDown(e){let t=this.localize.dir()==="rtl",o=e.target;if(this.disabled||this.readonly||this.isRange&&(o===this.thumbMin?this.activeThumb="min":o===this.thumbMax&&(this.activeThumb="max"),!this.activeThumb))return;let n=this.isRange?this.activeThumb==="min"?this.minValue:this.maxValue:this.value,r=n;switch(e.key){case"ArrowUp":case(t?"ArrowLeft":"ArrowRight"):e.preventDefault(),r=this.clampAndRoundToStep(n+this.step);break;case"ArrowDown":case(t?"ArrowRight":"ArrowLeft"):e.preventDefault(),r=this.clampAndRoundToStep(n-this.step);break;case"Home":e.preventDefault(),r=this.isRange&&this.activeThumb==="min"?this.min:this.isRange?this.minValue:this.min;break;case"End":e.preventDefault(),r=this.isRange&&this.activeThumb==="max"?this.max:this.isRange?this.maxValue:this.max;break;case"PageUp":e.preventDefault();let i=Math.max(n+(this.max-this.min)/10,n+this.step);r=this.clampAndRoundToStep(i);break;case"PageDown":e.preventDefault();let s=Math.min(n-(this.max-this.min)/10,n-this.step);r=this.clampAndRoundToStep(s);break;case"Enter":pc(e,this);return}r!==n&&(this.isRange?(this.activeThumb==="min"?r>this.maxValue?(this.maxValue=r,this.minValue=r):this.minValue=Math.max(this.min,r):r<this.minValue?(this.minValue=r,this.maxValue=r):this.maxValue=Math.min(this.max,r),this.updateFormValue()):this.value=gt(r,this.min,this.max),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0)}handleLabelPointerDown(e){e.preventDefault(),this.disabled||(this.isRange?this.thumbMin?.focus():this.slider.focus())}setValueFromCoordinates(e,t){let o=this.value;this.value=this.getValueFromCoordinates(e,t),this.value!==o&&this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))})}setThumbValueFromCoordinates(e,t,o){let n=this.getValueFromCoordinates(e,t),r=o==="min"?this.minValue:this.maxValue;o==="min"?n>this.maxValue?(this.maxValue=n,this.minValue=n):this.minValue=Math.max(this.min,n):n<this.minValue?(this.minValue=n,this.maxValue=n):this.maxValue=Math.min(this.max,n),r!==(o==="min"?this.minValue:this.maxValue)&&(this.updateFormValue(),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))}))}showTooltip(){this.withTooltip&&this.tooltip&&(this.tooltip.open=!0)}hideTooltip(){this.withTooltip&&this.tooltip&&(this.tooltip.open=!1)}showRangeTooltips(){if(!this.withTooltip)return;let e=this.shadowRoot?.getElementById("tooltip-thumb-min"),t=this.shadowRoot?.getElementById("tooltip-thumb-max");this.activeThumb==="min"?(e&&(e.open=!0),t&&(t.open=!1)):this.activeThumb==="max"&&(t&&(t.open=!0),e&&(e.open=!1))}hideRangeTooltips(){if(!this.withTooltip)return;let e=this.shadowRoot?.getElementById("tooltip-thumb-min"),t=this.shadowRoot?.getElementById("tooltip-thumb-max");e&&(e.open=!1),t&&(t.open=!1)}updateFormValue(e){if(this.isRange){let t=new FormData;t.append(this.name||"",String(this.minValue)),t.append(this.name||"",String(this.maxValue)),this.setValue(t,t);return}super.updateFormValue(e)}focus(){this.isRange?this.thumbMin?.focus():this.slider.focus()}blur(){if(this.isRange){for(let e of Cs())if(e===this.thumbMin){this.thumbMin.blur();break}else if(e===this.thumbMax){this.thumbMax.blur();break}}else this.slider.blur()}stepDown(){if(this.isRange){let e=this.clampAndRoundToStep(this.minValue-this.step);this.minValue=gt(e,this.min,this.maxValue),this.updateFormValue()}else{let e=this.clampAndRoundToStep(this.value-this.step);this.value=e}}stepUp(){if(this.isRange){let e=this.clampAndRoundToStep(this.maxValue+this.step);this.maxValue=gt(e,this.minValue,this.max),this.updateFormValue()}else{let e=this.clampAndRoundToStep(this.value+this.step);this.value=e}}render(){let e=this.hasSlotController.test("label","withLabel"),t=this.hasSlotController.test("hint","withHint"),o=this.label?!0:!!e,n=this.hint?!0:!!t,r=this.hasSlotController.test("reference"),i=$e({xs:this.size==="xs",s:this.size==="s"||this.size==="small",m:this.size==="m"||this.size==="medium",l:this.size==="l"||this.size==="large",xl:this.size==="xl",small:this.size==="small"||this.size==="s",medium:this.size==="medium"||this.size==="m",large:this.size==="large"||this.size==="l",horizontal:this.orientation==="horizontal",vertical:this.orientation==="vertical",disabled:this.disabled}),s=[];if(this.withMarkers)for(let u=this.min;u<=this.max;u+=this.step)s.push(this.getPercentageFromValue(u));let a=J`
      <label
        id="label"
        part="label"
        for=${this.isRange?"thumb-min":"text-box"}
        class=${$e({vh:!o,"has-label":o})}
        @pointerdown=${this.handleLabelPointerDown}
      >
        <slot name="label">${this.label}</slot>
      </label>
    `,l=J`
      <div
        id="hint"
        part="hint"
        class=${$e({"has-slotted":n})}
      >
        <slot name="hint">${this.hint}</slot>
      </div>
    `,c=this.withMarkers?J`
          <div id="markers" part="markers">
            ${s.map(u=>J`<span part="marker" class="marker" style=${Vo({"--position":`${u}%`})}></span>`)}
          </div>
        `:"",d=r?J`
          <div id="references" part="references" aria-hidden="true">
            <slot name="reference"></slot>
          </div>
        `:"",p=(u,h)=>this.withTooltip?J`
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
          `:"";if(this.isRange){let u=gt(this.getPercentageFromValue(this.minValue),0,100),h=gt(this.getPercentageFromValue(this.maxValue),0,100);return J`
        ${a}

        <div id="slider" part="slider" class=${i}>
          <div id="track" part="track">
            <div
              id="indicator"
              part="indicator"
              style=${Vo({"--start":`${Math.min(u,h)}%`,"--end":`${Math.max(u,h)}%`})}
            ></div>

            ${c}

            <span
              id="thumb-min"
              part="thumb thumb-min"
              style=${Vo({"--position":`${u}%`})}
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
              style=${Vo({"--position":`${h}%`})}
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
      `}else{let u=gt(this.getPercentageFromValue(this.value),0,100),h=gt(this.getPercentageFromValue(typeof this.indicatorOffset=="number"?this.indicatorOffset:this.min),0,100);return J`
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
              style=${Vo({"--start":`${h}%`,"--end":`${u}%`})}
            ></div>

            ${c}
            <span id="thumb" part="thumb" style=${Vo({"--position":`${u}%`})}></span>
          </div>

          ${d} ${l}
        </div>

        ${p("thumb",this.value)}
      `}}};ae.formAssociated=!0;ae.observeSlots=!0;ae.css=[Nt,pn,dc];f([oe("#slider")],ae.prototype,"slider",2);f([oe("#thumb")],ae.prototype,"thumb",2);f([oe("#thumb-min")],ae.prototype,"thumbMin",2);f([oe("#thumb-max")],ae.prototype,"thumbMax",2);f([oe("#track")],ae.prototype,"track",2);f([oe("#tooltip")],ae.prototype,"tooltip",2);f([y()],ae.prototype,"label",2);f([y({attribute:"hint"})],ae.prototype,"hint",2);f([y({reflect:!0})],ae.prototype,"name",2);f([y({type:Number,attribute:"min-value"})],ae.prototype,"minValue",2);f([y({type:Number,attribute:"max-value"})],ae.prototype,"maxValue",2);f([y({attribute:"value",reflect:!0,type:Number})],ae.prototype,"defaultValue",2);f([Pe()],ae.prototype,"value",1);f([y({type:Boolean,reflect:!0})],ae.prototype,"range",2);f([y({type:Boolean})],ae.prototype,"disabled",2);f([y({type:Boolean,reflect:!0})],ae.prototype,"readonly",2);f([y({reflect:!0})],ae.prototype,"orientation",2);f([y({reflect:!0})],ae.prototype,"size",2);f([ie("size")],ae.prototype,"handleSizeChange",1);f([y({attribute:"indicator-offset",type:Number})],ae.prototype,"indicatorOffset",2);f([y({type:Number})],ae.prototype,"min",2);f([y({type:Number})],ae.prototype,"max",2);f([y({type:Number})],ae.prototype,"step",2);f([y({type:Boolean})],ae.prototype,"autofocus",2);f([y({attribute:"tooltip-distance",type:Number})],ae.prototype,"tooltipDistance",2);f([y({attribute:"tooltip-placement",reflect:!0})],ae.prototype,"tooltipPlacement",2);f([y({attribute:"with-markers",type:Boolean})],ae.prototype,"withMarkers",2);f([y({attribute:"with-tooltip",type:Boolean})],ae.prototype,"withTooltip",2);f([y({attribute:"with-label",type:Boolean})],ae.prototype,"withLabel",2);f([y({attribute:"with-hint",type:Boolean})],ae.prototype,"withHint",2);f([y({attribute:!1})],ae.prototype,"valueFormatter",2);ae=f([xe("wa-slider")],ae);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var gc=re`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function bc(e,t){for(;t;){if(t===e)return!0;t instanceof Element&&t.assignedSlot?t=t.assignedSlot:t.parentNode?t=t.parentNode:t instanceof ShadowRoot?t=t.host:t=null}return!1}var ze=class extends Ee{constructor(){super(...arguments),this.dismissedByPress=!1,this.placement="top",this.disabled=!1,this.distance=8,this.open=!1,this.skidding=0,this.showDelay=150,this.hideDelay=0,this.trigger="hover focus",this.withoutArrow=!1,this.for=null,this.anchor=null,this.eventController=new AbortController,this.handleBlur=()=>{this.dismissedByPress=!1,this.hasTrigger("focus")&&this.hide()},this.handleClick=e=>{if(this.hasTrigger("click")){this.open?this.hide():this.show();return}this.hasTrigger("manual")||e.detail===0&&this.lightDismiss()},this.handleFocus=()=>{this.dismissedByPress||this.hasTrigger("focus")&&this.show()},this.handlePointerDown=e=>{e.pointerType==="touch"||this.hasTrigger("click")||this.hasTrigger("manual")||this.lightDismiss()},this.handleDocumentKeyDown=e=>{this.hasTrigger("manual")||e.key==="Escape"&&this.open&&Gr(this)&&(e.preventDefault(),e.stopPropagation(),this.hide())},this.handleDocumentClick=e=>{this.hasTrigger("manual")||this.anchor&&e.composedPath().includes(this.anchor)||this.hide()},this.handleMouseOver=()=>{this.dismissedByPress||this.hasTrigger("hover")&&(clearTimeout(this.hoverTimeout),this.hoverTimeout=window.setTimeout(()=>this.show(),this.showDelay))},this.handleMouseOut=e=>{let t=e.relatedTarget,o=!!(t&&this.anchor&&bc(this.anchor,t)),n=!!(t&&bc(this,t));o||n||(this.dismissedByPress=!1,this.hasTrigger("hover")&&(clearTimeout(this.hoverTimeout),this.hoverTimeout=window.setTimeout(()=>{this.hide()},this.hideDelay)))}}connectedCallback(){super.connectedCallback(),typeof document<"u"&&(this.eventController.signal.aborted&&(this.eventController=new AbortController),this.addEventListener("mouseout",this.handleMouseOut),this.dismissedByPress=!1,this.open&&(this.open=!1,this.updateComplete.then(()=>{this.disabled||(this.open=!0)})),this.id||(this.id=mc("wa-tooltip-")),this.for&&this.anchor?(this.anchor=null,this.handleForChange()):this.for&&this.handleForChange())}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("keydown",this.handleDocumentKeyDown),document.removeEventListener("click",this.handleDocumentClick),gn(this),this.eventController.abort(null),this.anchor&&this.removeFromAriaLabelledBy(this.anchor,this.id)}firstUpdated(e){this.body.hidden=!this.open,this.open&&(this.popup.active=!0,this.popup.reposition()),super.firstUpdated(e)}lightDismiss(){clearTimeout(this.hoverTimeout),this.dismissedByPress=!0,this.hide()}hasTrigger(e){return this.trigger.split(" ").includes(e)}addToAriaLabelledBy(e,t){let n=(e.getAttribute("aria-labelledby")||"").split(/\s+/).filter(Boolean);n.includes(t)||(n.push(t),e.setAttribute("aria-labelledby",n.join(" ")))}removeFromAriaLabelledBy(e,t){let r=(e.getAttribute("aria-labelledby")||"").split(/\s+/).filter(Boolean).filter(i=>i!==t);r.length>0?e.setAttribute("aria-labelledby",r.join(" ")):e.removeAttribute("aria-labelledby")}async handleOpenChange(){if(this.open){if(this.disabled){this.open=!1;return}let e=new un;if(this.dispatchEvent(e),e.defaultPrevented){this.open=!1;return}this.hasTrigger("manual")||(document.addEventListener("keydown",this.handleDocumentKeyDown,{signal:this.eventController.signal}),document.addEventListener("click",this.handleDocumentClick,{signal:this.eventController.signal}),qr(this)),this.body.hidden=!1,this.popup.active=!0,await bn(this.popup.popup,"show-with-scale"),this.popup.reposition(),this.dispatchEvent(new fn)}else{let e=new hn;if(this.dispatchEvent(e),e.defaultPrevented){this.open=!0;return}document.removeEventListener("keydown",this.handleDocumentKeyDown),document.removeEventListener("click",this.handleDocumentClick),gn(this),await bn(this.popup.popup,"hide-with-scale"),this.popup.active=!1,this.body.hidden=!0,this.dispatchEvent(new mn)}}handleForChange(){let e=this.getRootNode?.();if(!e)return;let t=this.for?e.getElementById?.(this.for):null,o=this.anchor;if(t===o)return;this.dismissedByPress=!1;let{signal:n}=this.eventController;t&&(this.addToAriaLabelledBy(t,this.id),t.addEventListener("blur",this.handleBlur,{capture:!0,signal:n}),t.addEventListener("focus",this.handleFocus,{capture:!0,signal:n}),t.addEventListener("click",this.handleClick,{signal:n}),t.addEventListener("pointerdown",this.handlePointerDown,{signal:n}),t.addEventListener("mouseover",this.handleMouseOver,{signal:n}),t.addEventListener("mouseout",this.handleMouseOut,{signal:n})),o&&(this.removeFromAriaLabelledBy(o,this.id),o.removeEventListener("blur",this.handleBlur,{capture:!0}),o.removeEventListener("focus",this.handleFocus,{capture:!0}),o.removeEventListener("click",this.handleClick),o.removeEventListener("pointerdown",this.handlePointerDown),o.removeEventListener("mouseover",this.handleMouseOver),o.removeEventListener("mouseout",this.handleMouseOut)),this.anchor=t}async handleOptionsChange(){this.hasUpdated&&(await this.updateComplete,this.popup.reposition())}handleDisabledChange(){this.disabled&&this.open&&this.hide()}async show(){if(!(this.open||this.disabled))return this.open=!0,no(this,"wa-after-show")}async hide(){if(this.open)return this.open=!1,no(this,"wa-after-hide")}render(){return J`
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
    `}};ze.css=gc;ze.dependencies={"wa-popup":ke};f([oe("slot:not([name])")],ze.prototype,"defaultSlot",2);f([oe(".body")],ze.prototype,"body",2);f([oe("wa-popup")],ze.prototype,"popup",2);f([y()],ze.prototype,"placement",2);f([y({type:Boolean,reflect:!0})],ze.prototype,"disabled",2);f([y({type:Number})],ze.prototype,"distance",2);f([y({type:Boolean,reflect:!0})],ze.prototype,"open",2);f([y({type:Number})],ze.prototype,"skidding",2);f([y({attribute:"show-delay",type:Number})],ze.prototype,"showDelay",2);f([y({attribute:"hide-delay",type:Number})],ze.prototype,"hideDelay",2);f([y()],ze.prototype,"trigger",2);f([y({attribute:"without-arrow",type:Boolean,reflect:!0})],ze.prototype,"withoutArrow",2);f([y()],ze.prototype,"for",2);f([Pe()],ze.prototype,"anchor",2);f([ie("open",{waitUntilFirstUpdate:!0})],ze.prototype,"handleOpenChange",1);f([ie("for")],ze.prototype,"handleForChange",1);f([ie(["distance","placement","skidding"])],ze.prototype,"handleOptionsChange",1);f([ie("disabled")],ze.prototype,"handleDisabledChange",1);ze=f([xe("wa-tooltip")],ze);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var wc=re`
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
 */var vc=go(class extends Dt{constructor(e){if(super(e),e.type!==mt.PROPERTY&&e.type!==mt.ATTRIBUTE&&e.type!==mt.BOOLEAN_ATTRIBUTE)throw Error("The `live` directive is not allowed on child or event bindings");if(!wl(e))throw Error("`live` bindings can only contain a single expression")}render(e){return e}update(e,[t]){if(t===Ke||t===Le)return t;let o=e.element,n=e.name;if(e.type===mt.PROPERTY){if(t===o[n])return Ke}else if(e.type===mt.BOOLEAN_ATTRIBUTE){if(!!t===o.hasAttribute(n))return Ke}else if(e.type===mt.ATTRIBUTE&&o.getAttribute(n)===t+"")return Ke;return vl(e),t}});/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var je=class extends We{constructor(){super(...arguments),this.hasSlotController=new wo(this,"hint"),this.localize=new Ve(this),this.title="",this.name=null,this._value=this.getAttribute("value")??null,this.size="m",this.disabled=!1,this._checked=null,this.defaultChecked=this.hasAttribute("checked"),this.required=!1,this.hint="",this.withHint=!1}static get validators(){return[...super.validators,Br()]}get value(){return this._value??"on"}set value(e){this._value=e}handleSizeChange(){Bt(this.localName,this.size)}get checked(){return this.valueHasChanged?!!this._checked:this._checked??this.defaultChecked}set checked(e){this._checked=!!e,this.valueHasChanged=!0}handleClick(){this.hasInteracted=!0,this.checked=!this.checked,this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))})}handleKeyDown(e){let t=this.localize.dir()==="rtl";if(e.key==="ArrowLeft"){if(e.preventDefault(),this.checked===t)return;this.checked=t,this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0})),this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))})}if(e.key==="ArrowRight"){if(e.preventDefault(),this.checked===!t)return;this.checked=!t,this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0})),this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))})}}willUpdate(e){super.willUpdate(e),(e.has("value")||e.has("checked")||e.has("defaultChecked")||e.has("disabled"))&&this.handleValueOrCheckedChange()}handleValueOrCheckedChange(){if(this.didSSR&&!this.hasUpdated){this.updateComplete.then(()=>{this.handleValueOrCheckedChange()});return}this.setValue(this.checked?this.value:null,this._value),this.updateValidity()}handleStateChange(){this.hasUpdated&&(this.input.checked=this.checked),this.customStates.set("checked",this.checked),this.updateValidity()}handleDisabledChange(){this.updateValidity()}click(){this.input.click()}focus(e){this.input.focus(e)}blur(){this.input.blur()}setValue(e,t){if(!this.checked){this.internals.setFormValue(null,null);return}this.internals.setFormValue(e??"on",t)}formResetCallback(){this._checked=null,super.formResetCallback(),this.handleValueOrCheckedChange()}render(){let e=this.hasSlotController.test("hint","withHint"),t=this.hint?!0:!!e,o=this.didSSR&&!this.hasUpdated?this.checked:this.defaultChecked,n=this.didSSR&&!this.hasUpdated?null:vc(this.checked);return J`
      <label
        part="base switch"
        class=${$e({checked:this.checked,disabled:this.disabled})}
      >
        <input
          class="input"
          type="checkbox"
          title=${this.title}
          name=${nt(this.name)}
          value=${nt(this.value)}
          .checked=${nt(n)}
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
    `}};je.shadowRootOptions={...We.shadowRootOptions,delegatesFocus:!0};je.css=[pn,Nt,wc];f([oe('input[type="checkbox"]')],je.prototype,"input",2);f([y()],je.prototype,"title",2);f([y({reflect:!0})],je.prototype,"name",2);f([y({reflect:!0})],je.prototype,"value",1);f([y({reflect:!0})],je.prototype,"size",2);f([ie("size")],je.prototype,"handleSizeChange",1);f([y({type:Boolean})],je.prototype,"disabled",2);f([y({type:Boolean,attribute:!1})],je.prototype,"checked",1);f([y({type:Boolean,attribute:"checked",reflect:!0})],je.prototype,"defaultChecked",2);f([y({type:Boolean,reflect:!0})],je.prototype,"required",2);f([y({attribute:"hint"})],je.prototype,"hint",2);f([y({attribute:"with-hint",type:Boolean})],je.prototype,"withHint",2);f([ie(["checked","defaultChecked"])],je.prototype,"handleStateChange",1);f([ie("disabled",{waitUntilFirstUpdate:!0})],je.prototype,"handleDisabledChange",1);je=f([xe("wa-switch")],je);je.disableWarning?.("change-in-update");/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var yc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M213.66,101.66l-80,80a8,8,0,0,1-11.32,0l-80-80A8,8,0,0,1,53.66,90.34L128,164.69l74.34-74.35a8,8,0,0,1,11.32,11.32Z"/></svg>';var xc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M213.66,165.66a8,8,0,0,1-11.32,0L128,91.31,53.66,165.66a8,8,0,0,1-11.32-11.32l80-80a8,8,0,0,1,11.32,0l80,80A8,8,0,0,1,213.66,165.66Z"/></svg>';var kc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M165.66,202.34a8,8,0,0,1-11.32,11.32l-80-80a8,8,0,0,1,0-11.32l80-80a8,8,0,0,1,11.32,11.32L91.31,128Z"/></svg>';var Sc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M181.66,133.66l-80,80a8,8,0,0,1-11.32-11.32L164.69,128,90.34,53.66a8,8,0,0,1,11.32-11.32l80,80A8,8,0,0,1,181.66,133.66Z"/></svg>';var Cc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M229.66,77.66l-128,128a8,8,0,0,1-11.32,0l-56-56a8,8,0,0,1,11.32-11.32L96,188.69,218.34,66.34a8,8,0,0,1,11.32,11.32Z"/></svg>';var Lc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z"/></svg>';var Ec='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M165.66,101.66,139.31,128l26.35,26.34a8,8,0,0,1-11.32,11.32L128,139.31l-26.34,26.35a8,8,0,0,1-11.32-11.32L116.69,128,90.34,101.66a8,8,0,0,1,11.32-11.32L128,116.69l26.34-26.35a8,8,0,0,1,11.32,11.32ZM232,128A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88,88,0,1,0-88,88A88.1,88.1,0,0,0,216,128Z"/></svg>';var $c='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M224,128a8,8,0,0,1-8,8H40a8,8,0,0,1,0-16H216A8,8,0,0,1,224,128Z"/></svg>';var Ac='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M224,128a8,8,0,0,1-8,8H136v80a8,8,0,0,1-16,0V136H40a8,8,0,0,1,0-16h80V40a8,8,0,0,1,16,0v80h80A8,8,0,0,1,224,128Z"/></svg>';var Mc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M247.31,124.76c-.35-.79-8.82-19.58-27.65-38.41C194.57,61.26,162.88,48,128,48S61.43,61.26,36.34,86.35C17.51,105.18,9,124,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208s66.57-13.26,91.66-38.34c18.83-18.83,27.3-37.61,27.65-38.4A8,8,0,0,0,247.31,124.76ZM128,192c-30.78,0-57.67-11.19-79.93-33.25A133.47,133.47,0,0,1,25,128,133.33,133.33,0,0,1,48.07,97.25C70.33,75.19,97.22,64,128,64s57.67,11.19,79.93,33.25A133.46,133.46,0,0,1,231.05,128C223.84,141.46,192.43,192,128,192Zm0-112a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Z"/></svg>';var Tc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M53.92,34.62A8,8,0,1,0,42.08,45.38L61.32,66.55C25,88.84,9.38,123.2,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208a127.11,127.11,0,0,0,52.07-10.83l22,24.21a8,8,0,1,0,11.84-10.76Zm47.33,75.84,41.67,45.85a32,32,0,0,1-41.67-45.85ZM128,192c-30.78,0-57.67-11.19-79.93-33.25A133.16,133.16,0,0,1,25,128c4.69-8.79,19.66-33.39,47.35-49.38l18,19.75a48,48,0,0,0,63.66,70l14.73,16.2A112,112,0,0,1,128,192Zm6-95.43a8,8,0,0,1,3-15.72,48.16,48.16,0,0,1,38.77,42.64,8,8,0,0,1-7.22,8.71,6.39,6.39,0,0,1-.75,0,8,8,0,0,1-8-7.26A32.09,32.09,0,0,0,134,96.57Zm113.28,34.69c-.42.94-10.55,23.37-33.36,43.8a8,8,0,1,1-10.67-11.92A132.77,132.77,0,0,0,231.05,128a133.15,133.15,0,0,0-23.12-30.77C185.67,75.19,158.78,64,128,64a118.37,118.37,0,0,0-19.36,1.57A8,8,0,1,1,106,49.79,134,134,0,0,1,128,48c34.88,0,66.57,13.26,91.66,38.35,18.83,18.83,27.3,37.62,27.65,38.41A8,8,0,0,1,247.31,131.26Z"/></svg>';var Rc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M104,60A12,12,0,1,1,92,48,12,12,0,0,1,104,60Zm60,12a12,12,0,1,0-12-12A12,12,0,0,0,164,72ZM92,116a12,12,0,1,0,12,12A12,12,0,0,0,92,116Zm72,0a12,12,0,1,0,12,12A12,12,0,0,0,164,116ZM92,184a12,12,0,1,0,12,12A12,12,0,0,0,92,184Zm72,0a12,12,0,1,0,12,12A12,12,0,0,0,164,184Z"/></svg>';var _c='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M140,128a12,12,0,1,1-12-12A12,12,0,0,1,140,128Zm56-12a12,12,0,1,0,12,12A12,12,0,0,0,196,116ZM60,116a12,12,0,1,0,12,12A12,12,0,0,0,60,116Z"/></svg>';var Oc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M205.66,117.66a8,8,0,0,1-11.32,0L136,59.31V216a8,8,0,0,1-16,0V59.31L61.66,117.66a8,8,0,0,1-11.32-11.32l72-72a8,8,0,0,1,11.32,0l72,72A8,8,0,0,1,205.66,117.66Z"/></svg>';var Pc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M205.66,149.66l-72,72a8,8,0,0,1-11.32,0l-72-72a8,8,0,0,1,11.32-11.32L120,196.69V40a8,8,0,0,1,16,0V196.69l58.34-58.35a8,8,0,0,1,11.32,11.32Z"/></svg>';var zc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M224,128a8,8,0,0,1-8,8H59.31l58.35,58.34a8,8,0,0,1-11.32,11.32l-72-72a8,8,0,0,1,0-11.32l72-72a8,8,0,0,1,11.32,11.32L59.31,120H216A8,8,0,0,1,224,128Z"/></svg>';var Ic='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M221.66,133.66l-72,72a8,8,0,0,1-11.32-11.32L196.69,136H40a8,8,0,0,1,0-16H196.69L138.34,61.66a8,8,0,0,1,11.32-11.32l72,72A8,8,0,0,1,221.66,133.66Z"/></svg>';var Fc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M216,48H176V40a24,24,0,0,0-24-24H104A24,24,0,0,0,80,40v8H40a8,8,0,0,0,0,16h8V208a16,16,0,0,0,16,16H192a16,16,0,0,0,16-16V64h8a8,8,0,0,0,0-16ZM96,40a8,8,0,0,1,8-8h48a8,8,0,0,1,8,8v8H96Zm96,168H64V64H192ZM112,104v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Zm48,0v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Z"/></svg>';var Dc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M227.31,73.37,182.63,28.68a16,16,0,0,0-22.63,0L36.69,152A15.86,15.86,0,0,0,32,163.31V208a16,16,0,0,0,16,16H92.69A15.86,15.86,0,0,0,104,219.31L227.31,96a16,16,0,0,0,0-22.63ZM92.69,208H48V163.31l88-88L180.69,120ZM192,108.68,147.31,64l24-24L216,84.68Z"/></svg>';var Bc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M224,128a96,96,0,0,1-94.71,96H128A95.38,95.38,0,0,1,62.1,197.8a8,8,0,0,1,11-11.63A80,80,0,1,0,71.43,71.39a3.07,3.07,0,0,1-.26.25L44.59,96H72a8,8,0,0,1,0,16H24a8,8,0,0,1-8-8V56a8,8,0,0,1,16,0V85.8L60.25,60A96,96,0,0,1,224,128Z"/></svg>';var Nc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M178.48,115.7A44,44,0,0,0,148,40H80a8,8,0,0,0-8,8V200a8,8,0,0,0,8,8h80a48,48,0,0,0,18.48-92.3ZM88,56h60a28,28,0,0,1,0,56H88Zm72,136H88V128h72a32,32,0,0,1,0,64Z"/></svg>';var Hc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M200,56a8,8,0,0,1-8,8H157.77L115.1,192H144a8,8,0,0,1,0,16H64a8,8,0,0,1,0-16H98.23L140.9,64H112a8,8,0,0,1,0-16h80A8,8,0,0,1,200,56Z"/></svg>';var Vc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M200,224a8,8,0,0,1-8,8H64a8,8,0,0,1,0-16H192A8,8,0,0,1,200,224Zm-72-24a64.07,64.07,0,0,0,64-64V56a8,8,0,0,0-16,0v80a48,48,0,0,1-96,0V56a8,8,0,0,0-16,0v80A64.07,64.07,0,0,0,128,200Z"/></svg>';var jc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M87.24,52.59a8,8,0,0,0-14.48,0l-64,136a8,8,0,1,0,14.48,6.81L39.9,160h80.2l16.66,35.4a8,8,0,1,0,14.48-6.81ZM47.43,144,80,74.79,112.57,144ZM200,96c-12.76,0-22.73,3.47-29.63,10.32a8,8,0,0,0,11.26,11.36c3.8-3.77,10-5.68,18.37-5.68,13.23,0,24,9,24,20v3.22A42.76,42.76,0,0,0,200,128c-22.06,0-40,16.15-40,36s17.94,36,40,36a42.73,42.73,0,0,0,24-7.25,8,8,0,0,0,16-.75V132C240,112.15,222.06,96,200,96Zm0,88c-13.23,0-24-9-24-20s10.77-20,24-20,24,9,24,20S213.23,184,200,184Z"/></svg>';var Uc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M32,64a8,8,0,0,1,8-8H216a8,8,0,0,1,0,16H40A8,8,0,0,1,32,64Zm8,48H168a8,8,0,0,0,0-16H40a8,8,0,0,0,0,16Zm176,24H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm-48,40H40a8,8,0,0,0,0,16H168a8,8,0,0,0,0-16Z"/></svg>';var Wc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M32,64a8,8,0,0,1,8-8H216a8,8,0,0,1,0,16H40A8,8,0,0,1,32,64ZM64,96a8,8,0,0,0,0,16H192a8,8,0,0,0,0-16Zm152,40H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm-24,40H64a8,8,0,0,0,0,16H192a8,8,0,0,0,0-16Z"/></svg>';var qc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M32,64a8,8,0,0,1,8-8H216a8,8,0,0,1,0,16H40A8,8,0,0,1,32,64ZM216,96H88a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm0,40H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm0,40H88a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Z"/></svg>';var Gc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M32,64a8,8,0,0,1,8-8H216a8,8,0,0,1,0,16H40A8,8,0,0,1,32,64ZM216,96H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm0,40H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm0,40H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Z"/></svg>';/*! Phosphor Icons, MIT License, Copyright (c) 2023 Phosphor Icons. https://phosphoricons.com */var oi={"chevron-down":yc,"chevron-up":xc,"chevron-left":kc,"chevron-right":Sc,check:Cc,xmark:Lc,"circle-xmark":Ec,minus:$c,plus:Ac,eye:Mc,"eye-slash":Tc,"grip-vertical":Rc,ellipsis:_c,"arrow-up":Oc,"arrow-down":Pc,"arrow-left":zc,"arrow-right":Ic,trash:Fc,pencil:Dc,undo:Bc,"text-b":Nc,"text-italic":Hc,"text-underline":Vc,"text-aa":jc,"text-align-left":Uc,"text-align-center":Wc,"text-align-right":qc,"text-align-justify":Gc},Kc=e=>`data:image/svg+xml,${encodeURIComponent(e)}`;Ur("system",{resolver:(e,t,o,n)=>oi[e]?Kc(oi[e]):Xn.resolver(e,t,o,n),mutator:e=>e.setAttribute("fill","currentColor")});Ur("default",{resolver:e=>Kc(oi[e]??oi.ellipsis),mutator:e=>e.setAttribute("fill","currentColor")});var Xc=matchMedia("(prefers-color-scheme: dark)"),Zc=()=>document.documentElement.classList.toggle("wa-dark",Xc.matches);Zc();Xc.addEventListener("change",Zc);var Ie=["header","navigation","index","postRow","profile","topicList","memberList","boardStats"],Yc={board:"Board name",nav:"Navigation",category:"Category headers",forum:"Forum titles",topic:"Topic titles",postname:"Names on posts",posttext:"Post text",profilename:"Profile names",membername:"Member list names"},Jc={board:".mw-f-board, .mw-f-board a",nav:".mw-f-nav, .mw-f-nav a",category:".mw-f-category, .mw-f-category span",forum:".mw-f-forum, .mw-f-forum a",topic:".mw-f-topic, .mw-f-topic a",postname:".mw-f-postname, .mw-f-postname a",posttext:".postcolor",profilename:".mw-f-profilename",membername:".mw-f-membername, .mw-f-membername a"},Qc={header:"Header",navigation:"Navigation and sidebar",category:"Category headers",forum:"Forums",topic:"Topics in a forum",post:"Posts",miniprofile:"Mini profiles on posts",profile:"Profiles",member:"Member list entries",stats:"Board stats"},ni=["topLeft","topRight","bottomRight","bottomLeft"],ed={topLeft:"Top left",topRight:"Top right",bottomRight:"Bottom right",bottomLeft:"Bottom left"},td=120,od={post:"Pictures on posts",profile:"Profile pictures",member:"Member list pictures",small:"Small pictures (menu, last post, topic starter)"},nd={square:"Square corners",rounded:"Rounded corners",circle:"Circle",arch:"Arch (rounded top)"},rd={none:"No frame",thin:"Thin line",thick:"Thick line",double:"Double line",floating:"Floating line"},id={border:"Strong lines",accent:"Accent",link:"Links",text:"Text"},sd={top:"Top",center:"Center",bottom:"Bottom"};var ad={both:"Icons and words",icons:"Icons only"},ld={none:"No tile",round:"Round tile",soft:"Rounded square",square:"Square tile"},$s=[14,32];function cd(e){return/^https:\/\/[^\s"'<>()\\]+$/.test(e)||e.length<=12&&!/[<>"'&\\`]/.test(e)}var jo={newTopic:{label:"New Topic",macros:["A_POST"],size:"large"},reply:{label:"Add Reply",macros:["A_REPLY"],size:"large"},poll:{label:"New Poll",macros:["A_POLL"],size:"large"},closed:{label:"Closed",macros:["A_LOCKED_B","A_POLLONLY_B"],size:"large"},fastReply:{label:"Fast Reply",macros:["T_QREPLY"],size:"large"},topicOptions:{label:"Topic Options",macros:["T_OPTS"],size:"large"},addEvent:{label:"Add Event",macros:["CAL_NEWEVENT"],size:"large"},quote:{label:"Quote",macros:["P_QUOTE"],size:"small"},edit:{label:"Edit",macros:["P_EDIT"],size:"small"},delete:{label:"Delete",macros:["P_DELETE"],size:"small"},report:{label:"Report",macros:["P_REPORT"],size:"small"},pm:{label:"PM",macros:["P_MSG"],size:"small"},email:{label:"Email",macros:["P_EMAIL"],size:"small"},website:{label:"Website",macros:["P_WEBSITE"],size:"small"},card:{label:"Card",macros:["ADDRESS_CARD"],size:"small"}},ri=Object.keys(jo),As={words:"Words",emoji:"Emoji",both:"Emoji and words"},dd=30;function ii(e){return e.length>=1&&e.length<=12&&!/[<>"'&\\`\s]/.test(e)}var qt={portrait:"Portrait",name:"Character name",alias:"Writer's alias",group:"Member group",fields:"Character facts",stats:"Post count",date:"Post date",links:"Links",about:"About",history:"History",writer:"The writer (OOC)",allposts:"All posts link",fact:"Your own fact",link:"Your own link",image:"Header image",boardname:"Board name",tagline:"Tagline",text:"Your own words",quicklinks:"Board links",search:"Search bar",toggle:"Light and dark switch",divider:"Ornament divider",cattitle:"Category name",staff:"Staff team",heading:"Heading",home:"Home link",active:"Active topics link",newposts:"New posts link",members:"Member list link",statslink:"Stats link",help:"Help link",searchlink:"Search page link",account:"Account menu",settings:"Settings link",messages:"Messages link",admincp:"Admin CP link",modcp:"Mod CP link",switcher:"Account switcher",logout:"Log out link",login:"Log in link",register:"Register link",forumtitle:"Forum name",forumimage:"Forum image",namepanel:"Name panel",description:"Forum description",subforums:"Subforums",forumstats:"Topic and reply counts",lastpost:"Last post",lastavatar:"Last poster's picture",lasttopic:"Last post's topic",lastby:"Last poster's name",lastdate:"Last post's date",leader:"Dotted leader line",topictitle:"Topic title",prefix:"Prefix",newmark:"New posts mark",modbox:"Moderator checkbox",pages:"Page links",topicdesc:"Topic description",starter:"Started by",topicstats:"Reply and view counts",replies:"Reply count",views:"View count",statstitle:"Stats title",activity:"Activity box",statlinks:"Stats links",totalposts:"Total posts",totaltopics:"Total topics",totalmembers:"Total members",onlinecount:"Online now count",recordonline:"Most online record",onlinelist:"Who is online",onlinetoday:"Online today",birthdays:"Birthdays",newest:"Newest member",listlinks:"Online list links",stafflink:"Staff list link",report:"Report link",delete:"Delete button",edit:"Edit button",quote:"Quote button",quoteline:"Quote under the name",status:"Online status",pm:"Message link",filetab:"File tab (group and number)",listtitle:"Forum title",activeusers:"Who is reading",sort:"Sort options",mltitle:"Directory title",mlsearch:"Search form",pagestop:"Page links (top)",pagesbottom:"Page links (bottom)",welcome:"Welcome and picture",hits:"Visit count",subtitle:"Subforums heading",entrytab:"Entry number tab",iclabel:"In character label",ooclabel:"Out of character label",accountfacts:"Played by, joined and last active",oocnotes:"Out of character notes",linked:"Linked accounts",starteravatar:"Topic starter's picture",startername:"Topic starter's name",startdate:"Date the topic started",topiccount:"Topic count",forumposts:"Post count (forum)",viewing:"Who is viewing count",playedby:"Played by",joined:"Joined date",lastactive:"Last active",myavatar:"Your picture (menu)",myname:"Welcome with your name"},si={lastpost:["lastavatar","lasttopic","lastby","lastdate"],starter:["starteravatar","startername","startdate"],forumstats:["topiccount","forumposts","viewing"],accountfacts:["playedby","joined","lastactive"],welcome:["myavatar","myname"],activity:["totalposts","totaltopics","totalmembers","newest"]},ao=["fact","link","text"],pd={pill:"Pill",box:"Box",line:"Plain line"},ud={pill:"Pill",button:"Button",text:"Plain text link"},ym=40,hd=999;function xn(e){return e.length<=300&&/^(https:\/\/|\/|index\.php|\?)/.test(e)&&!/["'<>\s\\`]/.test(e)}var ai=400;function kn(e){return e.trim().length>0&&e.length<=ai&&!/[<>]/.test(e)}function Gt(e){return e.trim().length>0&&e.length<=ym&&!/[<>]/.test(e)}var dt=24,md=5;var fd=["blur","field","image","color","gradient","group"],gd={post:"Behind the portrait on posts",profile:"Behind the portrait on profiles",header:"Behind the header"},bd={blur:"The portrait again, blurred",field:"A picture from each character's profile",image:"One picture for everyone",color:"A color",gradient:"A gradient",group:"The member's group color"},wd={post:{section:"postRow",parts:["postRow.icon","postRow.side","postRow.top"]},profile:{section:"profile",parts:["profile.cover","profile.single","profile.split","profile.tabbed"]},header:{section:"header",parts:["header.arch","header.custom","header.foundation","header.hero","header.slim","header.split"]}},vd=["image","color","gradient"];var vt=24,Sn=10,Ue=24,Cn=64,li=400,Tt=["start","center","end"];var Ms=/^[\w.-]+(~\d{1,2})?(\/[\w-]+)?@\d+(\.\d+)*$/;var ci={text:{label:"Text",css:"var(--color-text)"},textMuted:{label:"Quiet text",css:"var(--color-text-light)"},accent:{label:"Accent",css:"var(--color-primary)"},onAccent:{label:"Text on accent",css:"var(--color-on-primary)"},link:{label:"Links",css:"var(--color-link)"},background:{label:"Page background",css:"var(--color-bg)"},surface:{label:"Panels",css:"var(--color-white)"},surfaceAlt:{label:"Boxes",css:"var(--color-accent)"},card:{label:"Cards",css:"var(--color-card-bg)"},border:{label:"Borders",css:"var(--color-border)"},borderStrong:{label:"Strong lines",css:"var(--color-border-dark)"},transparent:{label:"See-through",css:"transparent"}},yd={none:"As written",upper:"CAPITALS",lower:"lower case",title:"Each Word Capped",small:"Small capitals"},xd={left:"Left",center:"Center",right:"Right",justify:"Both edges"},kd={solid:"Solid",dashed:"Dashed",dotted:"Dotted",double:"Double"},Sd={none:"None",soft:"Soft",strong:"Strong",glow:"Glow",inset:"Pressed in"},Cd={soft:"Soft",glow:"Glow",offset:"Offset in the accent color",lift:"Lifted"},Ld=4,Ed={wave:"Waves",scallop:"Scallops",zigzag:"Zigzag",torn:"Torn paper",steps:"Notches",drip:"Drips"},$d={bottom:"Bottom",top:"Top",both:"Top and bottom"},Ts=[4,48],Ad={dots:"Dots",lines:"Fine lines",stripes:"Wide stripes",grid:"Grid",crosshatch:"Crosshatch",grain:"Paper grain"},Md=["all","top","right","bottom","left"],lr=[12,120],Td={square:"Square",portrait:"Tall (3 by 4)",tall:"Taller (2 by 3)",landscape:"Wide (4 by 3)",wide:"Wider (16 by 9)",banner:"Banner (3 by 1)",circle:"Circle",free:"Its own shape"},cr=[24,1200],Rd={top:"Top",center:"Middle",bottom:"Bottom",left:"Left",right:"Right"},Rs=80,_d=12,Od=200;var Uo={cols:12,gapX:8,gapY:6,place:{}},di=(e,t,o,n)=>{let r=Math.round(Number(e));return Number.isFinite(r)?Math.max(t,Math.min(o,r)):n},Pd=e=>Tt.includes(e)?e:void 0;function pi(e,t){if(!e)return null;let o=di(e.c,1,t,0);if(!o)return null;let n={c:o,w:di(e.w,1,t-o+1,1),r:di(e.r,1,Ue,1),h:di(e.h,1,Ue,1)},r=Pd(e.x),i=Pd(e.y);return r&&(n.x=r),i&&(n.y=i),n}var Ln=(e,t)=>e.c<t.c+t.w&&t.c<e.c+e.w&&e.r<t.r+t.h&&t.r<e.r+e.h,_s=e=>e.reduce((t,o)=>Math.max(t,o.r+o.h-1),0);function zd(e,t,o=!1){let n=`--mw-cols:${e.cols};--mw-rows:${e.rows};--mw-gx:${e.gapX}px;--mw-gy:${e.gapY}px;--mw-rmin:${e.rowMin}px${km(e)}`;return`<div class="mw-grid${e.fill?" mw-grid-fill":""}${o?" mw-grid-plain":""}"${t?` data-mw-grid="${t}"`:""} style="${n}">`}var xm=40;function km(e){if(e.fill)return"";let t=_s(e.cells),o=new Set;for(let i of e.cells)for(let s=i.r;s<i.r+i.h;s++)o.add(s);let n=[],r=!1;for(let i=1;i<=t;i++)o.has(i)?n.push("minmax(var(--mw-rmin, 0px), auto)"):(n.push(`${Math.max(xm,e.rowMin)}px`),r=!0);return r?`;--mw-trows:${n.join(" ")}`:""}function Id(e,t=0){return{attrs:`data-mw-cell${e.x?` data-mw-x="${e.x}"`:""}${e.y?` data-mw-y="${e.y}"`:""}`,style:`--mw-c:${e.c};--mw-w:${e.w};--mw-r:${e.r};--mw-h:${e.h}${t?`;z-index:${Math.round(t)}`:""}`}}function Os(e,t,o=12){let n={};if(t==="column")e.forEach((i,s)=>n[i]={c:1,w:o,r:s+1,h:1});else for(let i=0,s=1;i<e.length;i+=o,s++){let a=e.slice(i,i+o),l=Math.floor(o/a.length),c=1;a.forEach((d,p)=>{let u=p===a.length-1?o-c+1:l;n[d]={c,w:u,r:s,h:1},c+=u})}let r=Object.values(n).reduce((i,s)=>Math.max(i,s.r+s.h-1),1);return{cols:o,rows:r,cells:n}}var Ps=/^[a-z][a-z0-9-]{0,31}$/,zs=/^c\d+$/,Kt=(e,t)=>`slot:${e}/${t}`;var dr=e=>e.pieces.filter(t=>!t.hidden),$n=e=>e.pieces.filter(t=>t.hidden),Sm=e=>e.pieces.some(t=>t.hidden)?{...e,pieces:dr(e)}:e,Ze=e=>typeof e=="string"?e:e.kind,_e=e=>typeof e=="string",Cm=e=>ao.includes(e);function pr(e,t){return t==="wrapper"&&(e==="header"||e==="navigation")?"wrapper":`${e}:${t}`}var An=(e,t)=>e.r-t.r||e.c-t.c,Lm=e=>e.reduce((t,o)=>Math.max(t,o.r+o.h-1),0);function En(e){let t={cols:e.cols,gapX:e.gapX??12,gapY:e.gapY??8,rowMin:e.rowMin??0};return e.rows&&(t.rows=e.rows),t}function ui(e,t,o,n=r=>r.cell){let r=[],i=[];e.forEach((s,a)=>{let l=n(s,a),c=pi(l!==void 0?l:o[Ze(s.entry)],t);c&&!r.some(d=>Ln(d.cell,c))?r.push({...s,cell:c}):i.push(s)});for(let s of i){let a=Lm(r.map(l=>l.cell))+1;a>Ue||r.push({...s,cell:{c:1,w:t,r:a,h:1}})}return r.sort((s,a)=>An(s.cell,a.cell))}function ur(e,t){let o=dr(e).map(({cell:p,layer:u,...h})=>h),n=$n(e).map(({cell:p,layer:u,...h})=>h);if(t.grid)return{pieces:[...ui(o,t.grid.cols,t.grid.place,()=>{}),...n],grid:En(t.grid)};let r=t.layout??Os(t.default,t.axis),i=o.filter(p=>_e(p.entry)).map(p=>p.id),s=t.default.filter(p=>i.includes(p)),l=i.every((p,u)=>p===s[u]&&r.cells[p])?r:Os(o.map(p=>p.id),t.axis,r.cols),c=o.reduce((p,u)=>l.cells[u.id]?Math.max(p,l.cells[u.id].r+l.cells[u.id].h-1):p,0),d=o.map(p=>({...p,cell:{...l.cells[p.id]??{c:1,w:r.cols,r:++c,h:1}}}));return d.sort((p,u)=>An(p.cell,u.cell)),{pieces:[...d,...n],grid:{...En(Uo),cols:r.cols}}}function Xt(e){let t=e.default.map(o=>({id:o,entry:o}));return e.grid?{pieces:ui(t,e.grid.cols,e.grid.place,()=>{}),grid:En(e.grid)}:{pieces:t}}function Wo(e,t,o,n){let r=e.parts[t];return(r&&e.layout?.boxes[Kt(r.part,n)])??Xt(o)}function Em(e,t){let o=e.parts[t],n={};if(!o)return n;let r=`slot:${o.part}/`;for(let[i,s]of Object.entries(e.layout?.boxes??{}))i.startsWith(r)&&(n[i.slice(r.length)]=s);return n}function Mn(e,t){let o=e.parts[t],n=Object.fromEntries(Object.entries(Em(e,t)).map(([r,i])=>[r,Sm(i)]));return Object.keys(n).length?{...o,slots:n}:o}function Is(e,t,o){if(o){e.layout??={boxes:{}},e.layout.boxes[t]=o;return}e.layout&&(delete e.layout.boxes[t],Object.keys(e.layout.boxes).length||delete e.layout)}function hi(e){let t=new Set(Object.values(e.parts).map(o=>o?.part));for(let o of Object.keys(e.layout?.boxes??{})){let n=/^slot:([^/]+)\//.exec(o);n&&!t.has(n[1])&&Is(e,o,null)}}function Zt(e,t){let o=new Map;for(let n of Ie){let r=e.parts[n],i=r&&t.parts[r.part];if(!(!r||!i))for(let[s,a]of Object.entries(i.slots)){let l=pr(n,a.template),c=o.get(l)??[];c.push({section:n,slot:s,def:a,arrangement:Wo(e,n,a,s)}),o.set(l,c)}}return o}function $m(e){let t=new Map;for(let o of e)for(let n of o.def.default)t.set(n,(t.get(n)??0)+1);return t}function Fd(e){let t=0;for(let o of e){let n=/^c(\d+)$/.exec(o.id);n&&(t=Math.max(t,Number(n[1])))}return`c${t+1}`}var ko=e=>e.flatMap(t=>t.arrangement.pieces);function mi(e,t,o){let n=[],r=new Map;for(let i of Ie){let s=e.parts[i];if(!s)continue;let a=t.parts[s.part];if(!a){n.push(`${i}: unknown part ${s.part}`);continue}a.section!==i&&n.push(`${i}: ${s.part} is a ${a.section} part`),r.set(s.part,i)}for(let i of Object.keys(e.layout?.boxes??{})){let s=/^slot:([^/]+)\/([\w-]+)$/.exec(i);s?r.has(s[1])?t.parts[s[1]]?.slots[s[2]]||n.push(`${s[1]} has no slot "${s[2]}"`):n.push(`box "${i}": ${s[1]} is not picked`):n.push(`unknown box "${i}"`)}for(let[i,s]of Zt(e,t))o&&!o.has(i)||n.push(...Am(i,s));return n}function Am(e,t){let o=[],n=$m(t),r=new Map,i=new Set;for(let{section:s,slot:a,def:l,arrangement:c}of t){let d=`${s}/${a}`,p=c.pieces;p.length>dt&&o.push(`${d}: more than ${dt} pieces`);let u=new Set;for(let h of p){let b=Ze(h.entry);l.kinds.includes(b)||o.push(`${d}: does not take "${b}"`),_e(h.entry)?(Cm(b)&&o.push(`${d}: "${b}" needs its settings`),(h.id!==b||!Ps.test(h.id))&&o.push(`${d}: piece "${b}" has id "${h.id}"`),r.set(b,(r.get(b)??0)+1)):(zs.test(h.id)||o.push(`${d}: buyer-made piece has id "${h.id}"`),i.has(h.id)&&o.push(`${e}: id "${h.id}" is used twice`),i.add(h.id),h.settings&&o.push(`${d}: "${h.id}" takes no settings`)),u.has(h.id)&&o.push(`${d}: id "${h.id}" is used twice`),u.add(h.id)}if(c.grid){let h=c.grid;h.cols>=1&&h.cols<=vt||o.push(`${d}: ${h.cols} columns`),h.rows!==void 0&&!(h.rows>=1&&h.rows<=Ue)&&o.push(`${d}: ${h.rows} rows`),h.gapX>=0&&h.gapX<=Cn&&h.gapY>=0&&h.gapY<=Cn||o.push(`${d}: gaps out of range`),h.rowMin>=0&&h.rowMin<=li||o.push(`${d}: row height out of range`),c.lined&&o.push(`${d}: a grid cannot be lined up`);let b=dr(c);b.forEach(($,k)=>{let O=$.cell;if(!O)return o.push(`${d}: "${$.id}" has no cell`);(O.c<1||O.w<1||O.c+O.w-1>h.cols||O.r<1||O.h<1||O.r+O.h-1>Ue)&&o.push(`${d}: "${$.id}" sits outside the grid`);let A=b[k-1]?.cell;A&&An(A,O)>0&&o.push(`${d}: pieces are not in reading order`)});for(let $ of $n(c)){let k=$.cell;k&&(k.c<1||k.w<1||k.c+k.w-1>h.cols||k.r<1||k.h<1||k.r+k.h-1>Ue)&&o.push(`${d}: "${$.id}" sits outside the grid`)}for(let $ of c.pieces)$.layer!==void 0&&!(Number.isInteger($.layer)&&Math.abs($.layer)<=Sn)&&o.push(`${d}: "${$.id}" has layer ${$.layer}`);let m=c.pieces.findIndex($=>$.hidden);m>=0&&c.pieces.slice(m).some($=>!$.hidden)&&o.push(`${d}: hidden pieces come last`)}else{for(let h of c.pieces)h.cell&&o.push(`${d}: "${h.id}" has a cell in a flow spot`);for(let h of c.pieces)h.layer!==void 0&&o.push(`${d}: "${h.id}" has a layer in a flow spot`)}}for(let[s,a]of r)a>Math.max(1,n.get(s)??0)&&o.push(`${e}: "${s}" shows ${a} times`);return o}var Fs={home:'<path d="M219.31,108.68l-80-80a16,16,0,0,0-22.62,0l-80,80A15.87,15.87,0,0,0,32,120v96a8,8,0,0,0,8,8h64a8,8,0,0,0,8-8V160h32v56a8,8,0,0,0,8,8h64a8,8,0,0,0,8-8V120A15.87,15.87,0,0,0,219.31,108.68ZM208,208H160V152a8,8,0,0,0-8-8H104a8,8,0,0,0-8,8v56H48V120l80-80,80,80Z"/>',active:'<path d="M232.07,186.76a80,80,0,0,0-62.5-114.17A80,80,0,1,0,23.93,138.76l-7.27,24.71a16,16,0,0,0,19.87,19.87l24.71-7.27a80.39,80.39,0,0,0,25.18,7.35,80,80,0,0,0,108.34,40.65l24.71,7.27a16,16,0,0,0,19.87-19.86ZM62,159.5a8.28,8.28,0,0,0-2.26.32L32,168l8.17-27.76a8,8,0,0,0-.63-6,64,64,0,1,1,26.26,26.26A8,8,0,0,0,62,159.5Zm153.79,28.73L224,216l-27.76-8.17a8,8,0,0,0-6,.63,64.05,64.05,0,0,1-85.87-24.88A79.93,79.93,0,0,0,174.7,89.71a64,64,0,0,1,41.75,92.48A8,8,0,0,0,215.82,188.23Z"/>',newposts:'<path d="M197.58,129.06,146,110l-19-51.62a15.92,15.92,0,0,0-29.88,0L78,110l-51.62,19a15.92,15.92,0,0,0,0,29.88L78,178l19,51.62a15.92,15.92,0,0,0,29.88,0L146,178l51.62-19a15.92,15.92,0,0,0,0-29.88ZM137,164.22a8,8,0,0,0-4.74,4.74L112,223.85,91.78,169A8,8,0,0,0,87,164.22L32.15,144,87,123.78A8,8,0,0,0,91.78,119L112,64.15,132.22,119a8,8,0,0,0,4.74,4.74L191.85,144ZM144,40a8,8,0,0,1,8-8h16V16a8,8,0,0,1,16,0V32h16a8,8,0,0,1,0,16H184V64a8,8,0,0,1-16,0V48H152A8,8,0,0,1,144,40ZM248,88a8,8,0,0,1-8,8h-8v8a8,8,0,0,1-16,0V96h-8a8,8,0,0,1,0-16h8V72a8,8,0,0,1,16,0v8h8A8,8,0,0,1,248,88Z"/>',members:'<path d="M117.25,157.92a60,60,0,1,0-66.5,0A95.83,95.83,0,0,0,3.53,195.63a8,8,0,1,0,13.4,8.74,80,80,0,0,1,134.14,0,8,8,0,0,0,13.4-8.74A95.83,95.83,0,0,0,117.25,157.92ZM40,108a44,44,0,1,1,44,44A44.05,44.05,0,0,1,40,108Zm210.14,98.7a8,8,0,0,1-11.07-2.33A79.83,79.83,0,0,0,172,168a8,8,0,0,1,0-16,44,44,0,1,0-16.34-84.87,8,8,0,1,1-5.94-14.85,60,60,0,0,1,55.53,105.64,95.83,95.83,0,0,1,47.22,37.71A8,8,0,0,1,250.14,206.7Z"/>',statslink:'<path d="M224,200h-8V40a8,8,0,0,0-8-8H152a8,8,0,0,0-8,8V80H96a8,8,0,0,0-8,8v40H48a8,8,0,0,0-8,8v64H32a8,8,0,0,0,0,16H224a8,8,0,0,0,0-16ZM160,48h40V200H160ZM104,96h40V200H104ZM56,144H88v56H56Z"/>',help:'<path d="M140,180a12,12,0,1,1-12-12A12,12,0,0,1,140,180ZM128,72c-22.06,0-40,16.15-40,36v4a8,8,0,0,0,16,0v-4c0-11,10.77-20,24-20s24,9,24,20-10.77,20-24,20a8,8,0,0,0-8,8v8a8,8,0,0,0,16,0v-.72c18.24-3.35,32-17.9,32-35.28C168,88.15,150.06,72,128,72Zm104,56A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88,88,0,1,0-88,88A88.1,88.1,0,0,0,216,128Z"/>',searchlink:'<path d="M229.66,218.34l-50.07-50.06a88.11,88.11,0,1,0-11.31,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z"/>',account:'<path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24ZM74.08,197.5a64,64,0,0,1,107.84,0,87.83,87.83,0,0,1-107.84,0ZM96,120a32,32,0,1,1,32,32A32,32,0,0,1,96,120Zm97.76,66.41a79.66,79.66,0,0,0-36.06-28.75,48,48,0,1,0-59.4,0,79.66,79.66,0,0,0-36.06,28.75,88,88,0,1,1,131.52,0Z"/>',settings:'<path d="M128,80a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Zm109.94-52.79a8,8,0,0,0-3.89-5.4l-29.83-17-.12-33.62a8,8,0,0,0-2.83-6.08,111.91,111.91,0,0,0-36.72-20.67,8,8,0,0,0-6.46.59L128,41.85,97.88,25a8,8,0,0,0-6.47-.6A112.1,112.1,0,0,0,54.73,45.15a8,8,0,0,0-2.83,6.07l-.15,33.65-29.83,17a8,8,0,0,0-3.89,5.4,106.47,106.47,0,0,0,0,41.56,8,8,0,0,0,3.89,5.4l29.83,17,.12,33.62a8,8,0,0,0,2.83,6.08,111.91,111.91,0,0,0,36.72,20.67,8,8,0,0,0,6.46-.59L128,214.15,158.12,231a7.91,7.91,0,0,0,3.9,1,8.09,8.09,0,0,0,2.57-.42,112.1,112.1,0,0,0,36.68-20.73,8,8,0,0,0,2.83-6.07l.15-33.65,29.83-17a8,8,0,0,0,3.89-5.4A106.47,106.47,0,0,0,237.94,107.21Zm-15,34.91-28.57,16.25a8,8,0,0,0-3,3c-.58,1-1.19,2.06-1.81,3.06a7.94,7.94,0,0,0-1.22,4.21l-.15,32.25a95.89,95.89,0,0,1-25.37,14.3L134,199.13a8,8,0,0,0-3.91-1h-.19c-1.21,0-2.43,0-3.64,0a8.08,8.08,0,0,0-4.1,1l-28.84,16.1A96,96,0,0,1,67.88,201l-.11-32.2a8,8,0,0,0-1.22-4.22c-.62-1-1.23-2-1.8-3.06a8.09,8.09,0,0,0-3-3.06l-28.6-16.29a90.49,90.49,0,0,1,0-28.26L61.67,97.63a8,8,0,0,0,3-3c.58-1,1.19-2.06,1.81-3.06a7.94,7.94,0,0,0,1.22-4.21l.15-32.25a95.89,95.89,0,0,1,25.37-14.3L122,56.87a8,8,0,0,0,4.1,1c1.21,0,2.43,0,3.64,0a8.08,8.08,0,0,0,4.1-1l28.84-16.1A96,96,0,0,1,188.12,55l.11,32.2a8,8,0,0,0,1.22,4.22c.62,1,1.23,2,1.8,3.06a8.09,8.09,0,0,0,3,3.06l28.6,16.29A90.49,90.49,0,0,1,222.9,142.12Z"/>',messages:'<path d="M224,48H32a8,8,0,0,0-8,8V192a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A8,8,0,0,0,224,48ZM203.43,64,128,133.15,52.57,64ZM216,192H40V74.19l82.59,75.71a8,8,0,0,0,10.82,0L216,74.19V192Z"/>',admincp:'<path d="M80.57,117A8,8,0,0,1,91,112.57l29,11.61V96a8,8,0,0,1,16,0v28.18l29-11.61A8,8,0,1,1,171,127.43l-30.31,12.12L158.4,163.2a8,8,0,1,1-12.8,9.6L128,149.33,110.4,172.8a8,8,0,1,1-12.8-9.6l17.74-23.65L85,127.43A8,8,0,0,1,80.57,117ZM224,56v56c0,52.72-25.52,84.67-46.93,102.19-23.06,18.86-46,25.27-47,25.53a8,8,0,0,1-4.2,0c-1-.26-23.91-6.67-47-25.53C57.52,196.67,32,164.72,32,112V56A16,16,0,0,1,48,40H208A16,16,0,0,1,224,56Zm-16,0L48,56l0,56c0,37.3,13.82,67.51,41.07,89.81A128.25,128.25,0,0,0,128,223.62a129.3,129.3,0,0,0,39.41-22.2C194.34,179.16,208,149.07,208,112Z"/>',modcp:'<path d="M208,40H48A16,16,0,0,0,32,56v56c0,52.72,25.52,84.67,46.93,102.19,23.06,18.86,46,25.26,47,25.53a8,8,0,0,0,4.2,0c1-.27,23.91-6.67,47-25.53C198.48,196.67,224,164.72,224,112V56A16,16,0,0,0,208,40Zm0,72c0,37.07-13.66,67.16-40.6,89.42A129.3,129.3,0,0,1,128,223.62a128.25,128.25,0,0,1-38.92-21.81C61.82,179.51,48,149.3,48,112l0-56,160,0ZM82.34,141.66a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32l-56,56a8,8,0,0,1-11.32,0Z"/>',switcher:'<path d="M213.66,181.66l-32,32a8,8,0,0,1-11.32-11.32L188.69,184H48a8,8,0,0,1,0-16H188.69l-18.35-18.34a8,8,0,0,1,11.32-11.32l32,32A8,8,0,0,1,213.66,181.66Zm-139.32-64a8,8,0,0,0,11.32-11.32L67.31,88H208a8,8,0,0,0,0-16H67.31L85.66,53.66A8,8,0,0,0,74.34,42.34l-32,32a8,8,0,0,0,0,11.32Z"/>',logout:'<path d="M120,216a8,8,0,0,1-8,8H48a8,8,0,0,1-8-8V40a8,8,0,0,1,8-8h64a8,8,0,0,1,0,16H56V208h56A8,8,0,0,1,120,216Zm109.66-93.66-40-40a8,8,0,0,0-11.32,11.32L204.69,120H112a8,8,0,0,0,0,16h92.69l-26.35,26.34a8,8,0,0,0,11.32,11.32l40-40A8,8,0,0,0,229.66,122.34Z"/>',login:'<path d="M141.66,133.66l-40,40a8,8,0,0,1-11.32-11.32L116.69,136H24a8,8,0,0,1,0-16h92.69L90.34,93.66a8,8,0,0,1,11.32-11.32l40,40A8,8,0,0,1,141.66,133.66ZM200,32H136a8,8,0,0,0,0,16h56V208H136a8,8,0,0,0,0,16h64a8,8,0,0,0,8-8V40A8,8,0,0,0,200,32Z"/>',register:'<path d="M256,136a8,8,0,0,1-8,8H232v16a8,8,0,0,1-16,0V144H200a8,8,0,0,1,0-16h16V112a8,8,0,0,1,16,0v16h16A8,8,0,0,1,256,136Zm-57.87,58.85a8,8,0,0,1-12.26,10.3C165.75,181.19,138.09,168,108,168s-57.75,13.19-77.87,37.15a8,8,0,0,1-12.25-10.3c14.94-17.78,33.52-30.41,54.17-37.17a68,68,0,1,1,71.9,0C164.6,164.44,183.18,177.07,198.13,194.85ZM108,152a52,52,0,1,0-52-52A52.06,52.06,0,0,0,108,152Z"/>',link:'<path d="M165.66,90.34a8,8,0,0,1,0,11.32l-64,64a8,8,0,0,1-11.32-11.32l64-64A8,8,0,0,1,165.66,90.34ZM215.6,40.4a56,56,0,0,0-79.2,0L106.34,70.45a8,8,0,0,0,11.32,11.32l30.06-30a40,40,0,0,1,56.57,56.56l-30.07,30.06a8,8,0,0,0,11.31,11.32L215.6,119.6a56,56,0,0,0,0-79.2ZM138.34,174.22l-30.06,30.06a40,40,0,1,1-56.56-56.57l30.05-30.05a8,8,0,0,0-11.32-11.32L40.4,136.4a56,56,0,0,0,79.2,79.2l30.06-30.07a8,8,0,0,0-11.32-11.31Z"/>'};function Dd(e,t){return!Fs[t]||!/^\s*<a[\s>]/.test(e)?e:e.replace(/<a\b/,`<a data-mw-icon="${t}"`).replace(/<span (class="[^"]*\bnm-)/g,"<span data-mw-badge $1")}function Bd(e){return e.replace(/ data-mw-icon="[\w-]+"/g,"").replace(/<span data-mw-badge /g,"<span ")}var Mm=e=>`url("data:image/svg+xml,${`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 256 256'>${e.replace(/"/g,"'")}</svg>`.replace(/%/g,"%25").replace(/</g,"%3C").replace(/>/g,"%3E").replace(/#/g,"%23")}")`,Tm={round:"999px",soft:"8px",square:"0"};function Nd(e){if(!e)return[];let t=e.show==="icons",o=e.size?`${e.size}px`:t?"20px":"1.15em",n=[];n.push(`[data-mw-icon] {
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
}`);for(let[r,i]of Object.entries(Fs))n.push(`[data-mw-icon="${r}"] {
  --mw-ic: ${Mm(i)};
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
  border-radius: ${Tm[e.tile]} !important;
  text-decoration: none;
  box-sizing: border-box;
}`,`[data-mw-icon]:hover,
[data-mw-icon]:focus-visible {
  background: color-mix(in srgb, var(--color-primary) 26%, transparent) !important;
}`)}return n}function So(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Ds(e,t){let o=e.fields[t];return o?`<!-- |field_${o}| -->`:null}function Hd(e,t){let o=t.slice(4);if(!(o in e))throw new Error(`Missing renderer value {{${t}}}`);return e[o]}function Vd(e,t,o){if(o.includes("|"))return o.split("|").some(n=>Vd(e,t,n));if(o.startsWith("raw:"))return Hd(t,o).trim()!=="";if(o.startsWith("field:"))return Ds(e,o.slice(6))!==null;if(o==="board.tagline")return e.board.tagline.trim()!=="";if(o==="board.name")return!0;if(o.startsWith("image:")){let n=o.slice(6);if(n!=="header"&&n!=="background")throw new Error(`Unknown image {{#if ${o}}}`);return!!e.images[n]}throw new Error(`Unknown condition {{#if ${o}}}`)}function qo(e,t,o={}){let n=/\{\{#(if|unless) ([\w:.|-]+)\}\}((?:(?!\{\{#(?:if|unless) )[\s\S])*?)\{\{\/\1\}\}/g,r=e;for(let i="";i!==r;)i=r,r=r.replace(n,(s,a,l,c)=>Vd(t,o,l)!==(a==="if")?"":a==="if"&&l.split("|").every(d=>d.startsWith("field:"))?c.replace(/^(\s*<[a-zA-Z][\w-]*)(?=[\s>])(?![^>]*data-mw-empty)/,"$1 data-mw-empty-group"):c);if(r=r.replace(/\{\{([\w:.-]+)\}\}/g,(i,s)=>{if(s.startsWith("raw:"))return Hd(o,s);if(s==="board.name")return So(t.board.name);if(s==="board.tagline")return So(t.board.tagline);if(s.startsWith("field:")){let a=Ds(t,s.slice(6));return a?`<span class="mw-fv" data-mw-empty>${a}</span>`:""}if(s.startsWith("fieldlink:")){let a=Ds(t,s.slice(10));return a?`<span class="mw-link-src" data-mw-empty hidden>${a}</span>`:""}throw new Error(`Unknown placeholder {{${s}}}`)}),/\{\{[#/]?[\w:.-]/.test(r))throw new Error("Unclosed or malformed placeholder left in template");return r}function Ud(e){return new Set(Object.keys(e.tokens.elements??{}))}var Bs=e=>`[data-mw-el="${e}"]`;function fi(e,t){return typeof e=="string"?ci[e].css:e[t]}var Rm={none:"none",soft:"0 2px 8px rgba(0, 0, 0, 0.12)",strong:"0 6px 18px rgba(0, 0, 0, 0.3)",glow:"0 0 12px color-mix(in srgb, var(--color-primary) 60%, transparent)",inset:"inset 0 2px 6px rgba(0, 0, 0, 0.25)"},_m={soft:"0 1px 3px rgba(0, 0, 0, 0.35)",glow:"0 0 8px color-mix(in srgb, var(--color-primary) 70%, transparent)",offset:"2px 2px 0 var(--color-primary)",lift:"0 3px 0 rgba(0, 0, 0, 0.2), 0 6px 12px rgba(0, 0, 0, 0.2)"},Om={soft:"drop-shadow(0 1px 2px rgba(0, 0, 0, 0.35))",glow:"drop-shadow(0 0 6px color-mix(in srgb, var(--color-primary) 70%, transparent))",offset:"drop-shadow(2px 2px 0 var(--color-primary))",lift:"drop-shadow(0 3px 0 rgba(0, 0, 0, 0.2)) drop-shadow(0 6px 8px rgba(0, 0, 0, 0.2))"},Pm={none:["text-transform","none"],upper:["text-transform","uppercase"],lower:["text-transform","lowercase"],title:["text-transform","capitalize"],small:["font-variant","small-caps"]},yt=e=>`${Math.round(e*100)/100}px`,zm=e=>/^[\w-]+$/.test(e)?e:`'${e.replace(/'/g,"")}'`;function Im(e){let t=[];if(e.hide&&t.push("display: none"),e.font&&t.push(`font-family: ${zm(e.font)}, var(--font-body)`),e.size!==void 0&&t.push(`font-size: ${yt(e.size)}`),e.weight!==void 0&&t.push(`font-weight: ${e.weight}`),e.italic!==void 0&&t.push(`font-style: ${e.italic?"italic":"normal"}`),e.underline!==void 0&&t.push(`text-decoration-line: ${e.underline?"underline":"none"}`),e.case){let[o,n]=Pm[e.case];t.push(`${o}: ${n}`),e.case==="small"&&t.push("text-transform: none")}return e.spacing!==void 0&&t.push(`letter-spacing: ${yt(e.spacing)}`),e.lineHeight!==void 0&&t.push(`line-height: ${e.lineHeight}`),e.align&&t.push(`text-align: ${e.align}`),e.padX!==void 0&&t.push(`padding-left: ${yt(e.padX)}`,`padding-right: ${yt(e.padX)}`),e.padY!==void 0&&t.push(`padding-top: ${yt(e.padY)}`,`padding-bottom: ${yt(e.padY)}`),e.radius!==void 0&&t.push(`border-radius: ${yt(e.radius)}`),e.shadow&&t.push(`box-shadow: ${Rm[e.shadow]}`),e.opacity!==void 0&&t.push(`opacity: ${e.opacity}`),e.textShadow&&t.push(e.textGradient?`filter: ${Om[e.textShadow]}`:`text-shadow: ${_m[e.textShadow]}`),e.width!==void 0&&t.push(`width: ${yt(e.width)}`,"max-width: 100%"),e.ratio&&e.ratio!=="free"&&t.push(`aspect-ratio: ${Fm[e.ratio]}`,"height: auto","overflow: hidden","object-fit: cover"),e.ratio==="free"&&t.push("aspect-ratio: auto","height: auto"),e.ratio==="circle"?t.push("border-radius: 50%"):e.ratio&&e.radius===void 0&&t.push("border-radius: 0"),e.focus&&t.push(`object-position: ${e.focus}`,`background-position: ${e.focus}`),t.push(...Hm(e)),t}var Fm={square:"1 / 1",portrait:"3 / 4",tall:"2 / 3",landscape:"4 / 3",wide:"16 / 9",banner:"3 / 1",circle:"1 / 1"};function Dm(e){let t=[];return e.ratio&&e.ratio!=="free"?t.push("width: 100%","height: 100%","max-width: none","object-fit: cover"):(e.ratio==="free"||e.width!==void 0)&&t.push("width: 100%","height: auto","max-width: none"),e.ratio&&t.push("border-radius: inherit"),e.focus&&t.push(`object-position: ${e.focus}`),t}function Ns(e,t,o){let n=[];e.color&&n.push(`color: ${fi(e.color,t)}`);let r=o??Go,i=!e.gradient&&e.background?fi(e.background,t):void 0,s=[];if(e.textGradient&&s.push({image:r(e.textGradient),size:"auto",clip:"text"}),e.texture)for(let[a,l]of Bm(e.texture,t))s.push({image:a,size:l,clip:"padding-box"});if(e.gradient&&s.push({image:r(e.gradient),size:"auto",clip:"padding-box"}),!s.length)i&&n.push(`background: ${i}`);else if(s[s.length-1].clip==="text"&&s.push({image:"linear-gradient(transparent, transparent)",size:"auto",clip:"padding-box"}),i&&n.push(`background-color: ${i}`),n.push(`background-image: ${s.map(a=>a.image).join(", ")}`),n.push(`background-size: ${s.map(a=>a.size).join(", ")}`,"background-repeat: repeat","background-position: 0 0"),e.textGradient){let a=s.map(l=>l.clip).join(", ");n.push(`-webkit-background-clip: ${a}`,`background-clip: ${a}`),n.push("-webkit-text-fill-color: transparent","color: transparent")}if(e.stroke&&n.push(`-webkit-text-stroke: ${yt(e.stroke.width*2)} ${fi(e.stroke.color,t)}`,"paint-order: stroke fill"),e.border){let a=e.border,l=`${yt(a.width)} ${a.style} ${fi(a.color,t)}`;n.push(a.sides==="all"?`border: ${l}`:`border-${a.sides}: ${l}`)}return n}function Bm(e,t){let o=`color-mix(in srgb, var(--color-text) ${Math.round(e.strength*100)}%, transparent)`;switch(e.kind){case"dots":return[[`radial-gradient(${o} 1px, transparent 1.6px)`,"10px 10px"]];case"lines":return[[`repeating-linear-gradient(45deg, ${o} 0 1px, transparent 1px 6px)`,"auto"]];case"stripes":return[[`repeating-linear-gradient(-45deg, ${o} 0 10px, transparent 10px 20px)`,"auto"]];case"grid":return[[`linear-gradient(${o} 1px, transparent 1px)`,"16px 16px"],[`linear-gradient(90deg, ${o} 1px, transparent 1px)`,"16px 16px"]];case"crosshatch":return[[`repeating-linear-gradient(45deg, ${o} 0 1px, transparent 1px 7px)`,"auto"],[`repeating-linear-gradient(-45deg, ${o} 0 1px, transparent 1px 7px)`,"auto"]];case"grain":{let n=t==="dark"?1:0,r=Math.round(e.strength*2*100)/100,i=`<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 ${n} 0 0 0 0 ${n} 0 0 0 0 ${n} ${r} 0 0 0 0'/></filter><rect width='100%' height='100%' filter='url(#n)'/></svg>`;return[[Wd(i),"160px 160px"]]}}}var Wd=e=>`url("data:image/svg+xml,${e.replace(/%/g,"%25").replace(/</g,"%3C").replace(/>/g,"%3E").replace(/#/g,"%23")}")`,Nm={wave:"M0 0H40V10C35 0 25 0 20 10S5 20 0 10Z",scallop:"M0 0H40V6A10 10 0 0 1 20 6A10 10 0 0 1 0 6Z",zigzag:"M0 0H40V8L30 20L20 8L10 20L0 8Z",torn:"M0 0H40V12L37 15L33 11L29 17L25 12L21 16L17 10L13 14L9 11L5 16L0 12Z",steps:"M0 0H40V8H30V18H20V8H10V18H0Z",drip:"M0 0H40V6H35C35 6 35 17 32 17S29 6 29 6H17C17 6 17 12 15 12S13 6 13 6H0Z"};function jd(e,t){let o=`<path d='${Nm[e]}'/>`;return Wd(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 20' preserveAspectRatio='none'>${t?`<g transform='matrix(1 0 0 -1 0 20)'>${o}</g>`:o}</svg>`)}function Hm(e){let t=e.edge;if(!t)return[];let o=t.size,n=`${o*2}px ${o}px`,r=`${jd(t.shape,!0)} top center / ${n} repeat-x`,i=`${jd(t.shape,!1)} bottom center / ${n} repeat-x`,s=(d,p)=>`linear-gradient(#000 0 0) ${d} / 100% calc(100% - ${p}px) no-repeat`,a=t.side==="bottom"?[i,s("top",o-1)]:t.side==="top"?[r,s("bottom",o-1)]:[r,i,s("center",2*o-2)],l=[`-webkit-mask: ${a.join(", ")}`,`mask: ${a.join(", ")}`],c=(e.padY??6)+o;return t.side!=="top"&&l.push(`padding-bottom: ${yt(c)}`),t.side!=="bottom"&&l.push(`padding-top: ${yt(c)}`),l}var Hs=(e,t)=>t.length?`${e} {
${t.map(o=>`  ${o} !important;`).join(`
`)}
}`:"";function qd(e){let t=[],o=e.tokens.themes,n=o.defaultTheme,r=n==="light"?"dark":"light";for(let[i,s]of Object.entries(e.tokens.elements??{}))if(t.push(Hs(Bs(i),[...Im(s),...Ns(s,n)])),t.push(Hs(`${Bs(i)} img`,Dm(s))),o[r]){let a=Ns(s,n).join(),l=Ns(s,r);l.join()!==a&&t.push(Hs(`:root[data-theme="${r}"] ${Bs(i)}`,l))}return t.filter(Boolean)}function gi(e){return/^[\w-]+$/.test(e)?e:`'${e.replace(/'/g,"")}'`}function bi(e){return`${Math.round(e*1e3)/10}%`}function hr(e){let t=e.tokens.backdrop?.kind;return t==="gradient"&&e.tokens.backdrop?.gradient?"gradient":t==="plain"?"plain":e.images.background?"photo":"plain"}function xt(e){return(e.stops?.length?[...e.stops]:[{color:e.from,at:0},{color:e.to,at:100}]).sort((o,n)=>o.at-n.at)}function Go(e,t=1){let o=i=>t>=1?i:`color-mix(in srgb, ${i} ${bi(t)}, transparent)`,n=xt(e).map(i=>`${o(i.color)} ${Math.round(i.at*10)/10}%`).join(", "),r=`at ${e.x??50}% ${e.y??50}%`;return e.shape==="radial"?`radial-gradient(circle ${r}, ${n})`:e.shape==="conic"?`conic-gradient(from ${e.angle}deg ${r}, ${n})`:`linear-gradient(${e.angle}deg, ${n})`}function Vm(e){let t=[];for(let[o,n]of Object.entries(e)){let r=n.blur??(n.fill==="blur"||n.fill==="field"?24:0),i=r?`blur(${pt(r)}) saturate(1.1) var(--bg-filter)`:"none",s=n.fill==="image"&&n.image?`background: url("${n.image}") center / cover no-repeat;`:n.fill==="color"&&n.color?`background: ${n.color};`:n.fill==="gradient"&&n.gradient?`background: ${Go(n.gradient)};`:n.fill==="group"?"background: currentColor;":"";if(o==="header"){s&&t.push(`#logo .mw-box-header {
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
}`))}return t}function jm(e){if(e.gradient)return Go(e.gradient,e.strength);let t=`color-mix(in srgb, ${e.color} ${bi(e.strength)}, transparent)`;return`linear-gradient(${t}, ${t})`}function Vs(e,t,o,n,r){return[...n?[`--bg-image: ${Go(n)};`,"--bg-filter: none;"]:[`--bg-filter: brightness(${t.brightness}) saturate(${t.saturation});`],...r&&!n?[`--bg-image: ${jm(r.layer)}, url("${r.photo}");`]:[],`--color-bg: ${e.background};`,`--color-white: ${e.surface};`,`--color-accent: ${e.surfaceAlt};`,`--color-primary: ${e.accent};`,`--color-on-primary: ${e.onAccent};`,`--color-secondary: ${e.link};`,`--color-text: ${e.text};`,`--color-text-light: ${e.textMuted};`,`--color-link: ${e.link};`,`--color-link-hover: ${e.accent};`,`--color-border: ${e.border};`,`--color-border-dark: ${e.borderStrong??`color-mix(in srgb, ${e.border} 70%, ${e.text})`};`,`--color-card-bg: color-mix(in srgb, ${e.card??e.surfaceAlt} ${bi(o.card)}, transparent);`,`--color-card-bg-alt: color-mix(in srgb, ${e.panel??e.surface} ${bi(o.panel)}, transparent);`]}var Um={compact:.75,cozy:1,spacious:1.3},Wm={none:0,soft:.08,strong:.25};function pt(e){return`${Math.round(e*100)/100}px`}function Gd(e){let t=e.tokens,o=t.typography,n=Um[t.shape.density],r=Wm[t.shape.shadow],i=[`--font-decorative: ${gi(o.headingFont)}, serif;`,`--font-display: ${gi(o.labelFont??o.bodyFont)}, sans-serif;`,`--font-body: ${gi(o.bodyFont)}, sans-serif;`,`--font-size-base: ${pt(o.baseSizePx)};`,`--font-size-small: ${pt(o.baseSizePx/o.scaleRatio)};`,`--font-size-medium: ${pt(o.baseSizePx)};`,`--font-size-large: ${pt(o.baseSizePx*o.scaleRatio)};`,"--font-shadow-small: none;",`--spacing-xs: ${pt(4*n)};`,`--spacing-sm: ${pt(8*n)};`,`--spacing-md: ${pt(16*n)};`,`--spacing-lg: ${pt(24*n)};`,`--spacing-xl: ${pt(36*n)};`,"--avatar-userbar: 75px;","--avatar-miniprofile: 200px;","--avatar-topic: 36px;","--width-wrapper: 1200px;","--width-inner: 1100px;",`--radius-sm: ${pt(t.shape.radiusPx)};`,`--radius-md: ${pt(t.shape.radiusPx*1.25)};`,"--radius-lg: 999px;",`--border-width: ${pt(t.shape.borderWidthPx)};`,"--transition-speed: 0.2s;",`--color-shadow: rgba(0, 0, 0, ${r});`,`--shadow-small: 0 2px 8px rgba(0, 0, 0, ${r});`,`--shadow-medium: -1px 3px 8px rgba(0, 0, 0, ${r*2});`,`--shadow-large: 5px 6px 8px rgba(0, 0, 0, ${r*2});`,`--bg-image: ${e.images.background&&hr(e)==="photo"?`url("${e.images.background}")`:"none"};`,`--header-image: ${e.images.header?`url("${e.images.header}")`:"none"};`],s=t.themes,a=s[s.defaultTheme],l=[],c=[],d=t.backgroundDim,p=m=>hr(e)==="gradient"?t.backdrop.gradient[m]:void 0,u=m=>{let $=t.backdrop?.overlay?.[m];return $&&e.images.background&&hr(e)==="photo"&&$.strength>0?{photo:e.images.background,layer:$}:void 0};l.push(`:root {
  ${[...i,...Vs(a,d[s.defaultTheme],t.panelOpacity[s.defaultTheme],p(s.defaultTheme),u(s.defaultTheme))].join(`
  `)}
}`);for(let m of["light","dark"]){let $=s[m];$&&l.push(`:root[data-theme="${m}"] {
  ${Vs($,d[m],t.panelOpacity[m],p(m),u(m)).join(`
  `)}
}`)}if(s.light&&s.dark)for(let m of["light","dark"]){let $=s[m];l.push(`@media (prefers-color-scheme: ${m}) {
  :root:has(#redirect-screen) {
    ${Vs($,d[m],t.panelOpacity[m],p(m),u(m)).join(`
    `)}
  }
}`)}let h=m=>Object.entries(t.groupColors).map(([$,k])=>`--group-${$}: ${typeof k=="string"?k:k[m]};`);if(Object.keys(t.groupColors).length){l.push(`:root {
  ${h(s.defaultTheme).join(`
  `)}
}`);for(let m of["light","dark"])s[m]&&l.push(`:root[data-theme="${m}"] {
  ${h(m).join(`
  `)}
}`)}for(let m of Object.keys(t.groupColors)){let $=`.group-${m}`;l.push(`${$},
${$} a:link,
${$} a:visited,
${$} a:hover,
${$} a:focus,
${$} a:active {
  color: var(--group-${m});
}`)}l.push(...Vm(t.covers??{})),l.push(...Nd(t.menuIcons)),c.push(...qd(e));let b={topLeft:"top-left",topRight:"top-right",bottomRight:"bottom-right",bottomLeft:"bottom-left"};for(let[m,$]of Object.entries(t.shape.corners??{})){let k=ni.filter(L=>$[L]!==void 0);if(!k.length)continue;let O=k.map(L=>`  border-${b[L]}-radius: ${pt($[L])} !important;`).join(`
`),A=m==="header"||m==="navigation"?"":`
  overflow: clip;`;l.push(`.mw-box-${m} {
${O}${A}
}`)}for(let[m,$]of Object.entries(t.avatars??{})){let k=Gm($);k.length&&l.push(`.mw-av-${m} img:not([aria-hidden="true"] img) {
${k.map(O=>`  ${O} !important;`).join(`
`)}
}`)}for(let[m,$]of Object.entries(t.typography.spotFonts??{})){let k=Jc[m];k&&l.push(`${k} {
  font-family: ${gi($)}, var(--font-body) !important;
}`)}return l.push(...c),l.join(`

`)+`
`}function Kd(e){let t=e.tokens.typography;return`https://fonts.googleapis.com/css2?${[...new Set([t.headingFont,t.bodyFont,t.labelFont,...Object.values(t.spotFonts??{}),...Object.values(e.tokens.elements??{}).map(r=>r.font)].filter(r=>!!r))].map(r=>`family=${encodeURIComponent(r).replace(/%20/g,"+")}`).join("&")}&display=swap`}var qm={border:"--color-border-dark",accent:"--color-accent",link:"--color-link",text:"--color-text"};function Gm(e){let t=[],o=`var(${qm[e.frameColor??"border"]})`;return e.shape==="square"&&t.push("border-radius: 0"),e.shape==="rounded"&&t.push("border-radius: 14px"),e.shape==="arch"&&t.push("border-radius: 999px 999px 0 0"),e.shape==="circle"&&t.push("border-radius: 50%","aspect-ratio: 1 / 1","height: auto","object-fit: cover"),(e.shape==="arch"||e.focus)&&t.push("object-fit: cover"),e.focus&&t.push(`object-position: center ${e.focus}`),e.frame==="none"&&t.push("border: 0","outline: 0"),e.frame==="thin"&&t.push(`border: 2px solid ${o}`,"outline: 0"),e.frame==="thick"&&t.push(`border: 5px solid ${o}`,"outline: 0"),e.frame==="double"&&t.push(`border: 6px double ${o}`,"outline: 0"),e.frame==="floating"&&t.push("border: 0",`outline: 2px solid ${o}`,"outline-offset: 4px"),e.frameColor&&!e.frame&&t.push(`border-color: ${o}`,`outline-color: ${o}`),e.frame&&e.frame!=="none"&&t.push("box-sizing: border-box"),[...new Set(t)]}var Us=["none","botanical","celestial","deco","minimal"];function Km(e){let t=e+1831565813>>>0;return()=>{t=t+1831565813>>>0;let o=t;return o=Math.imul(o^o>>>15,o|1),o^=o+Math.imul(o^o>>>7,o|61),((o^o>>>14)>>>0)/4294967296}}var ve=e=>Number(e.toFixed(2));function kt(e,t,o){return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${e} ${t}" fill="none" stroke="#000" stroke-linecap="round" stroke-linejoin="round">${o}</svg>`}function Ye(e,t,o,n,r){let i=o*Math.PI/180,s=e+Math.cos(i)*n,a=t+Math.sin(i)*n,l=n*.38,c=-Math.sin(i)*l,d=Math.cos(i)*l,p=(e+s)/2,u=(t+a)/2;if(!r)return`<path fill="#000" stroke="none" d="M${ve(e)} ${ve(t)} Q${ve(p+c)} ${ve(u+d)} ${ve(s)} ${ve(a)} Q${ve(p-c)} ${ve(u-d)} ${ve(e)} ${ve(t)}Z"/>`;let h=-Math.sin(i)*.45,b=Math.cos(i)*.45,m=($,k,O)=>`M${ve(e+$)} ${ve(t+k)} Q${ve(p+c*O+$)} ${ve(u+d*O+k)} ${ve(s)} ${ve(a)} L${ve(e+$)} ${ve(t+k)}Z`;return`<path fill="#000" stroke="none" d="${m(h,b,1)} ${m(-h,-b,-1)}"/>`}function js(e,t,o){return`M${ve(e-o)} ${ve(t)} a${o} ${o} 0 1 0 ${ve(o*2)} 0 a${o} ${o} 0 1 0 ${ve(-o*2)} 0Z`}function Tn(e,t,o,n,r,i=0,s=-90){let a=[];for(let c=0;c<o*2;c++){let d=c%2===0?n:r,p=(s+c*180/o)*Math.PI/180;a.push(`${ve(e+Math.cos(p)*d)} ${ve(t+Math.sin(p)*d)}`)}let l=`M${a.join(" L")}Z`;return i>0?`<path fill="#000" fill-rule="evenodd" stroke="none" d="${l} ${js(e,t,i)}"/>`:`<path fill="#000" stroke="none" d="${l}"/>`}function Xm(e,t){let o=t>.6,n=1+Math.round(t*3),r=e()<.5,i=e()<.5?1:3,s='<path stroke-width="1.4" d="M12 22 Q12 14 12 4"/>';i===1?s+=Ye(12,16,-60,9,o)+Ye(12,12,-120,9,o):s+=Ye(12,18,-35,8,o)+Ye(12,14,-145,8,o)+Ye(12,10,-90,7,o),r&&t>.3&&(s+='<circle fill="#000" stroke="none" cx="17" cy="6" r="1.6"/>');let a='<path stroke-width="1.2" d="M8 12 Q50 6 100 12 T192 12"/>';for(let d=1;d<=n;d++){let p=d*(70/(n+1));a+=Ye(100-p-10,10,-150-e()*20,8,o),a+=Ye(100+p+10,10,-30+e()*20,8,o)}let l=Math.floor(e()*3);if(l===0)a+=Ye(100,12,-90,10,o)+Ye(100,12,-45,9,o)+Ye(100,12,-135,9,o),r&&(a+='<circle fill="#000" stroke="none" cx="100" cy="17" r="2"/>');else if(l===1)a+=Ye(100,16,-60,12,o)+Ye(100,16,-120,12,o),a+='<circle fill="#000" stroke="none" cx="100" cy="16" r="2.2"/>';else{for(let d=0;d<5;d++)a+=Ye(100,12,-90+d*72,8,!1);a+=`<path fill="#000" fill-rule="evenodd" stroke="none" d="${js(100,12,3)} ${js(100,12,1.4)}"/>`}let c='<path stroke-width="1.4" d="M4 44 Q4 4 44 4"/>';return c+=Ye(6,30,-20,9,o)+Ye(18,8,70,9,o),t>.4&&(c+=Ye(9,18,-45,8,o)+Ye(30,6,30,8,o)),{divider:kt(200,24,a),mark:kt(24,24,s),corner:kt(48,48,c)}}function Zm(e,t){let o=[4,5,6,8][Math.floor(e()*4)],n=e()<.4,r=n?'<path fill="#000" stroke="none" d="M15 3 A9 9 0 1 0 21 17 A7 7 0 1 1 15 3Z"/>'+Tn(19,6,4,2.6,.9):Tn(12,12,o,10,o>5?4.5:4,t>.6?1.6:0),i=2+Math.round(t*4),s='<path stroke-width="0.9" d="M6 12 H82 M118 12 H194"/>';for(let c=0;c<i;c++){let d=14+c*(62/i);s+=Tn(d,12+(e()-.5)*6,4,1.8+e()*1.4,.7),s+=Tn(200-d,12+(e()-.5)*6,4,1.8+e()*1.4,.7)}s+=n?'<path fill="#000" stroke="none" d="M103 3 A9 9 0 1 0 109 17 A7 7 0 1 1 103 3Z"/>':Tn(100,12,o,10,o>5?4.5:4);let a='<path stroke-width="0.9" d="M4 40 Q6 6 40 4"/>',l=2+Math.round(t*3);for(let c=0;c<=l;c++){let d=c/l,p=(1-d)*(1-d)*4+2*(1-d)*d*6+d*d*40,u=(1-d)*(1-d)*40+2*(1-d)*d*6+d*d*4;a+=Tn(p,u,4,c%2?2:3.2,.9)}return{divider:kt(200,24,s),mark:kt(24,24,r),corner:kt(48,48,a)}}function Ym(e,t){let o=3+Math.round(t*4),n=e()<.6,r=(d,p,u)=>{let b="";for(let m=0;m<o;m++){let $=Math.PI-m*Math.PI/o-(m===0?0:.035),k=Math.PI-(m+1)*Math.PI/o+(m===o-1?0:.07/2);b+=`M${ve(d)} ${ve(p)} L${ve(d+Math.cos($)*u)} ${ve(p-Math.sin($)*u)} A${u} ${u} 0 0 1 ${ve(d+Math.cos(k)*u)} ${ve(p-Math.sin(k)*u)}Z `}return`<path fill="#000" stroke="none" d="${b.trim()}"/>`},i=(d,p,u)=>`<path fill="#000" fill-rule="evenodd" stroke="none" d="M${d} ${p-u} L${d+u} ${p} L${d} ${p+u} L${d-u} ${p}Z M${d} ${p-u/2} L${d+u/2} ${p} L${d} ${p+u/2} L${d-u/2} ${p}Z M${d} ${p-u/5} L${d+u/5} ${p} L${d} ${p+u/5} L${d-u/5} ${p}Z"/>`,s=n?r(12,20,10):i(12,12,10),a='<path stroke-width="1" d="M6 10 H74 L80 7 H88 M6 14 H74 L80 17 H88 M194 10 H126 L120 7 H112 M194 14 H126 L120 17 H112"/>';a+=n?r(100,18,10):i(100,12,10),t>.5&&(a+='<polygon fill="#000" stroke="none" points="40,12 43,9 46,12 43,15"/><polygon fill="#000" stroke="none" points="154,12 157,9 160,12 157,15"/>');let l=2+Math.round(t*2),c="";for(let d=0;d<l;d++){let p=4+d*6;c+=`<path stroke-width="1.2" d="M${p} 44 V${p} H44"/>`}return t>.5&&(c+=`<polygon fill="#000" stroke="none" points="${4+l*6},${4+l*6} ${7+l*6},${1+l*6} ${10+l*6},${4+l*6} ${7+l*6},${7+l*6}"/>`),{divider:kt(200,24,a),mark:kt(24,24,s),corner:kt(48,48,c)}}function Jm(e,t){let o=["dot","diamond","bracket"][Math.floor(e()*3)],n=(a,l,c)=>o==="dot"?`<circle fill="#000" stroke="none" cx="${a}" cy="${l}" r="${c}"/>`:o==="diamond"?`<polygon fill="#000" stroke="none" points="${a},${l-c*1.4} ${a+c*1.4},${l} ${a},${l+c*1.4} ${a-c*1.4},${l}"/>`:`<path stroke-width="1.5" d="M${a-c} ${l-c*2} H${a-c*2} V${l+c*2} H${a-c} M${a+c} ${l-c*2} H${a+c*2} V${l+c*2} H${a+c}"/>`,r=n(12,12,4),i='<path stroke-width="1" d="M8 12 H88 M112 12 H192"/>'+n(100,12,4);t>.4&&(i+=n(8,12,1.6)+n(192,12,1.6)),t>.7&&(i+=n(94,12,1)+n(106,12,1));let s='<path stroke-width="1.2" d="M4 30 V4 H30"/>';return t>.5&&(s+='<path stroke-width="1" d="M10 22 V10 H22"/>'),{divider:kt(200,24,i),mark:kt(24,24,r),corner:kt(48,48,s)}}function Xd(e){let t=e.family;if(!Us.includes(t))throw new Error(`Unknown ornament family "${e.family}"`);if(t==="none"||e.amount<=0&&!e.places)return null;let o=Km(e.seed),n=Math.min(1,Math.max(0,e.ornate??.5)),r=t==="botanical"?Xm(o,n):t==="celestial"?Zm(o,n):t==="deco"?Ym(o,n):Jm(o,n);return{...r,corner:Qm(r.corner)}}function Qm(e){return e.replace(/stroke-width="([\d.]+)"/g,(t,o)=>`stroke-width="${ve(Number(o)*1.9)}"`)}var ef=["forums","posts","profile","topics","members","stats"];function mr(e){let t={header:!1,headings:!1,posts:!1,marks:!1,corners:[]};if(e.family==="none")return t;if(e.places)return e.places;if(e.amount<=0)return t;let o=tf(e.amount);return{header:!0,headings:!0,posts:!0,marks:o!=="light",corners:o==="heavy"?[...ef]:[]}}function Zd(e){let t=[];for(let o of["header","headings","posts","marks"])e[o]&&t.push(`mw-orn-${o}`);return e.corners.length&&t.push("mw-orn-corners",...e.corners.map(o=>`mw-orn-corners-${o}`)),t}function tf(e){return e<=0?"none":e<.4?"light":e<.75?"medium":"heavy"}var of=/^<svg xmlns="http:\/\/www\.w3\.org\/2000\/svg"[^>]*>(?:<(?:path|circle|polygon|line|rect)\b[^<>]*\/>)*<\/svg>$/;function Yd(e,t){return of.test(t)?t.length>6e3?`${e} ornament is too large`:null:`${e} ornament uses elements outside the shape grammar`}function wi(e){return`url("data:image/svg+xml,${encodeURIComponent(e).replace(/'/g,"%27").replace(/"/g,"%22")}")`}function nf(e,t,o){let n=t.modifiers??{};for(let i of Object.keys(o))if(!(i in n))throw new Error(`${t.id} has no option "${i}"`);let r=t.bodyClass?[t.bodyClass]:[];for(let[i,s]of Object.entries(n)){let a=o[i]??s.default;if(!s.values.includes(a))throw new Error(`${t.id} option "${i}" must be one of ${s.values.join(", ")}, not ${String(a)}`);r.push(`mw-${e.toLowerCase()}-${i}-${String(a)}`)}return r}function Jd(e,t,o){return(e.parts.navigation.modifiers.place??t.modifiers?.place?.default??"above")==="below"?{navigation:"","navigation-below":o}:{navigation:o,"navigation-below":""}}var rf=["above","under","left","right","footer"];function Qd(e){let t=Object.fromEntries(rf.map(n=>[`zone-${n}`,""]));return{header:e.replace(/<!--mw-zone:(above|under|left|right|footer)-->([\s\S]*?)<!--\/mw-zone-->/g,(n,r,i)=>(/^\s*<(\w+)[^>]*>\s*<\/\1>\s*$/.test(i)||(t[`zone-${r}`]+=i),"")),...t}}function sf(e){let t=e.tokens.toggle??{spot:"corner",look:"icon"},o=JSON.stringify({spot:t.spot,look:t.look,light:t.custom?.light??"",dark:t.custom?.dark??""});return JSON.stringify(o).slice(1,-1).replace(/</g,"\\u003c")}function ep(e,t,o){let n=[],r=Ie.flatMap(k=>nf(k,t[k].manifest,e.parts[k].modifiers));for(let k of Ie)r.push(`mw-part-${k}-${e.parts[k].part.split(".").pop()}`);let i=e.tokens.forumImages,s=i.style==="auto"?t.index.manifest.forumImageDefault??"banner":i.style,a={none:"wide",thumbnail:"square",banner:"wide",tile:"landscape"},l=i.place==="auto"||!i.place?t.index.manifest.forumImagePlace??"auto":i.place,c=l==="left"||l==="right"||l==="alternate",d=i.shape==="auto"?c&&s!=="thumbnail"?"landscape":a[s]:i.shape;r.push(`mw-forumimg-${s}`,`mw-forumimg-shape-${d}`,`mw-forumimg-focus-${i.focus}`,`mw-forumimg-place-${l}`);let p=e.tokens.ornament,u=Xd(p);u&&r.push(`mw-ornament-${p.family}`,...Zd(mr(p)));for(let[k,O]of Object.entries(u??{})){let A=Yd(k,O);A&&n.push({check:"ornament",message:A})}let h=u?`:root {
  --orn-divider: ${wi(u.divider)};
  --orn-mark: ${wi(u.mark)};
  --orn-corner: ${wi(u.corner)};
}
`:`:root {
  --orn-divider: none;
  --orn-mark: none;
  --orn-corner: none;
}
`,b=e.tokens.themes,m={"theme-init":o.themeInit.trim(),"fonts-href":Kd(e),"body-class":r.join(" "),"theme-toggle":b.light&&b.dark?"yes":"",phonebar:(e.parts.navigation.modifiers.phonebar??t.navigation.manifest.modifiers?.phonebar?.default)===!0?"yes":"","base-script":qo(o.baseJs,e,{"default-theme":b.defaultTheme,"toggle-config":sf(e)}).trim(),"native-script":o.nativeJs.trim()};return{css:[Gd(e),o.css.base,o.css.extra,o.css.native,o.css.frames,o.css.subforums,o.css.stock,h+o.css.ornament,...Ie.map(k=>t[k].css)].join(`
`),bodyClasses:r,raw:m,issues:n}}function tp(e,t){let o=Object.fromEntries(Object.entries(e.blocks).filter(n=>typeof n[1]=="string"));return{label:e.label,template:e.template,kinds:Object.keys(o),blocks:o,default:[...e.default],axis:e.axis??"column",...e.grid?{grid:e.grid}:{},...t?{layout:t}:{}}}var op=(e,t)=>t.length&&e.wrap?`${e.wrap[0]}${t.join(`
`)}${e.wrap[1]}`:t.join(`
`),np=e=>typeof e=="string"?e:e.kind;function af(e,t){return e.replace(/<([a-zA-Z][\w-]*)/,o=>`${o} ${t}`)}function rp(e,t,o,n){let r=(s,a)=>{let l=o(s);return e.template==="wrapper"&&(l=Dd(l,np(s.entry))),a&&(l=a(l)),n&&(l=af(l,`data-mw-piece="${n}/${s.id}" data-mw-kind="${np(s.entry)}"`)),l};if(t.grid){if(!t.pieces.length&&!n)return"";let s=t.grid,a=e.grid??Uo,l=t.pieces.map(p=>p.cell),c={cols:s.cols,rows:Math.max(s.rows??1,_s(l)),fill:!!a.fill&&!!e.grid,gapX:s.gapX,gapY:s.gapY,rowMin:s.rowMin,cells:l},d=t.pieces.map(p=>r(p,u=>{let{attrs:h,style:b}=Id(p.cell,p.layer);return lf(u,h,b)}));return op(e,[`${zd(c,n,!e.grid)}
${d.join(`
`)}
</div>`])}if(n&&!t.pieces.length)return`<mw-drop data-mw-slot="${n}"></mw-drop>`;let i=t.pieces.map(s=>r(s));return op(e,n&&i.length?[`<!--mw-slot ${n}-->`,...i,"<!--/mw-slot-->"]:i)}function lf(e,t,o){let n=/<([a-zA-Z][\w-]*)((?:\s+[^>]*?)?)(\/?)>/.exec(e);if(!n)return e;let r=/\sstyle="([^"]*)"/.exec(n[2]),i=r?n[2].replace(r[0],""):n[2],s=r?`${o};${r[1]}`:o;return e.slice(0,n.index)+`<${n[1]} ${t} style="${s}"${i}${n[3]}>`+e.slice(n.index+n[0].length)}var ip=/\{\{label:(\w+)\|([^}]*)\}\}/g,cf=/\{\{#if field:(\w+)\}\}((?:(?!\{\{#if|\{\{\/if\}\})[\s\S])*?)\{\{\/if\}\}/g;function df(e){return[...e.matchAll(ip)].map(t=>({role:t[1],label:t[2]}))}function sp(e,t,o){let n=new Set(t.map(r=>r.role));for(let r of[...o.hide??[],...Object.keys(o.labels??{})])if(!n.has(r))throw new Error(`${e} has no fact "${r}"`);for(let r of Object.values(o.labels??{}))if(!Gt(r))throw new Error(`${e}: bad words for a fact`);if(t.length&&t.every(r=>o.hide?.includes(r.role)))throw new Error(`${e} hides every fact. Take the piece out instead.`)}function pf(e,t){let o=new Set(t?.hide??[]);return e.replace(cf,(n,r)=>o.has(r)&&n.includes(`{{label:${r}|`)?"":n).replace(ip,(n,r,i)=>t?.labels?.[r]!==void 0?So(t.labels[r]):i)}function uf(e,t){let o=new Set(t?.hide??[]);return e.replace(/<mw-f k="(\w+)">([\s\S]*?)<\/mw-f>/g,(n,r,i)=>o.has(r)?"":i).replace(/<mw-l k="(\w+)">([\s\S]*?)<\/mw-l>/g,(n,r,i)=>t?.labels?.[r]!==void 0?So(t.labels[r]):i)}var vi=e=>typeof e=="string"?e:e.kind,hf=e=>ao.includes(e),mf={fact:"fact",link:"link"},ap=e=>typeof e=="string"||e.kind==="text"?void 0:e.style;function Ws(e,t){let o=vi(t);return ap(t)?mf[o]:e.blocks[o]}var ff=e=>ap(e)?`${vi(e)}-styled`:vi(e);function gf(e){if(typeof e=="string")throw new Error(`"${e}" needs its settings`);if(e.kind==="text"){if(!kn(e.text))throw new Error("Bad words for a text piece");return}if(!Gt(e.label))throw new Error(`Bad label for a ${e.kind}`);if(e.kind==="fact"&&!(Number.isInteger(e.field)&&e.field>=1&&e.field<=hd))throw new Error(`Bad field number ${String(e.field)}`);if(e.kind==="link"&&!xn(e.href))throw new Error("Bad link address");let t=e.kind==="fact"?pd:ud;if(e.style!==void 0&&!Object.hasOwn(t,e.style))throw new Error(`Bad style for a ${e.kind}`)}function lp(e,t,o){return typeof t=="string"?e:e.replace(/\{\{custom:(\w+)\}\}|<mw-cv k="(\w+)"><\/mw-cv>/g,(n,r,i)=>{let s=r??i;if(t.kind==="text"){if(s==="text")return So(t.text).replace(/\r?\n/g,"<br>");throw new Error(`{{custom:${s}}} does not fit a text piece`)}if(s==="label")return So(t.label);if(s==="style")return t.style?` mwb-s-${t.style}`:"";if(s==="href"&&t.kind==="link")return So(t.href);if(s==="value"&&t.kind==="fact")return`<span class="mw-fv" data-mw-empty>${o(t.field)}</span>`;throw new Error(`{{custom:${s}}} does not fit a ${t.kind}`)})}var bf=/\{\{slot:([\w-]+)\}\}/g;function yi(e,t){let o=e.slots??{};for(let r of Object.keys(t.slots??{}))if(!(r in o))throw new Error(`${e.id} has no slot "${r}"`);let n={};for(let[r,i]of Object.entries(o)){let s=t.slots?.[r]??Xt(tp(i));if(s.pieces.length>dt)throw new Error(`${e.id} slot "${r}" holds more than ${dt} pieces`);let a=new Set;for(let l of s.pieces){let c=vi(l.entry);if(!(c in qt))throw new Error(`Unknown piece "${c}"`);if(!i.blocks[c])throw new Error(`${e.id} slot "${r}" cannot hold "${c}"`);if(hf(c)){gf(l.entry);continue}if(typeof l.entry!="string")throw new Error(`"${c}" takes no settings`);if(a.has(c))throw new Error(`${e.id} slot "${r}" holds "${c}" twice`);a.add(c)}if(s.grid){for(let l of s.pieces)if(!l.cell)throw new Error(`${e.id} slot "${r}": "${l.id}" has no cell`)}n[r]=s}return n}function wf(e,t,o){let n=e.slots?.[t];if(!n)throw new Error(`${e.id} uses {{slot:${t}}} but part.json has no such slot`);if(n.template!==o)throw new Error(`${e.id} slot "${t}" sits in ${o}, not ${n.template}`);return n}function cp(e,t,o,n,r,i=!1){let s=yi(o,n),a=e,l=new Set;for(;/\{\{slot:/.test(a);)if(a=a.replace(bf,(d,p)=>{if(l.has(p)&&t!=="wrapper")throw new Error(`${o.id} slot "${p}" shows twice`);return l.add(p),c(p)}),l.size>Object.keys(o.slots??{}).length+1)throw new Error(`${o.id}: slots inside slots go too deep`);return a;function c(d){let p=wf(o,d,t);return rp(p,s[d],u=>{let h=r(Ws(p,u.entry));return typeof u.entry!="string"?lp(h,u.entry,b=>`<!-- |field_${b}| -->`):(u.settings&&sp(`${o.id} slot "${d}" ${u.entry}`,df(h),u.settings),pf(h,u.settings))},i?`${o.section}/${d}`:void 0)}}function dp(e,t,o,n=!1){if(!e.includes("<mw-slotset"))return e;let r=yi(t,o);return e.replace(/<mw-slotset n="([\w-]+)">([\s\S]*?)<\/mw-slotset>/g,(i,s,a)=>{let l=new Map;for(let h of a.matchAll(/<mw-b k="([\w-]+)">([\s\S]*?)<\/mw-b>/g))l.set(h[1],h[2]);let c=/<mw-fieldvals>([\s\S]*?)<\/mw-fieldvals>/.exec(a)?.[1],d=c?JSON.parse(c):{},p=r[s];if(!p)throw new Error(`${t.id} has no slot "${s}"`);let u=t.slots[s];return rp(u,p,h=>{let b=l.get(ff(h.entry))??"";return typeof h.entry!="string"?lp(b,h.entry,m=>d[m]??""):(h.settings&&sp(`${t.id} slot "${s}" ${h.entry}`,[...b.matchAll(/<mw-f k="(\w+)">/g)].map(m=>({role:m[1],label:""})),h.settings),uf(b,h.settings))},n?`${t.section}/${s}`:void 0)})}function pp(e,t,o,n){if(!e.slots)return t;let r=yi(e,o),i=new Set;for(let[a,l]of Object.entries(r))for(let c of l.pieces)i.add(Ws(e.slots[a],c.entry));let s=[...i].sort().map(n).filter(a=>a.trim());return s.length?[t,...s].join(`
`):t}function up(e,t,o){let n={...e.fields};if(!e.slots)return n;let r=yi(e,t);for(let[i,s]of Object.entries(r))for(let a of s.pieces){let l=a.entry,c=typeof l=="string"?a.settings:void 0;for(let[d,p]of Object.entries(o(Ws(e.slots[i],l))??{}))c?.hide?.includes(d)||(n[d]=c?.labels?.[d]?{...p,label:c.labels[d]}:p);typeof l!="string"&&l.kind==="fact"&&(n[`field_${l.field}`]={label:`${l.label} (field ${l.field})`,kind:"text"})}return n}function hp(e){return Object.values(e.covers??{}).some(t=>t?.fill==="field")}var mp=e=>e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;");function fp(e){let t=jo[e];return t.size==="large"?`<div class='button-large${e==="closed"?" closed":""}'>${t.label}</div>`:`<span class='button-small'>${t.label}</span>`}function vf(e,t){let o=jo[e],n=mp(t?.words?.trim()||o.label),r=t?.emoji?.trim(),i=t&&r&&ii(r)?t.show:"words";if(i==="words"&&n===o.label)return fp(e);let s=o.size==="large"?"div":"span",a=[o.size==="large"?"button-large":"button-small",e==="closed"?"closed":"","mw-btn",i==="emoji"?"mw-btn-emoji":""].filter(Boolean).join(" "),l=i==="words"?"":`<span class='mw-btn-icon' aria-hidden='true'>${mp(r)}</span>`,c=i==="emoji"?`<span class='mw-btn-sr'>${n}</span>`:i==="both"?` <span class='mw-btn-words'>${n}</span>`:n;return`<${s} class='${a}' data-mw-btn='${e}'>${l}${c}</${s}>`}function gp(e,t){if(!t)return e;for(let o of ri){let n=vf(o,t[o]),r=fp(o);n!==r&&(e=yf(e,r,n))}return e}function yf(e,t,o){return e.split(t).join(o).split(t.replace(/'/g,'"')).join(o)}var xf=/ ?data-mw-el="([^"]*)"(?=\s*\/?>)/g;function bp(e,t){return t==="all"?e:e.replace(xf,(o,n)=>t.has(n)?o:"")}function wp(e,t,o,n={}){let r={};for(let h of Ie){let b=e.parts[h].part,m=t.parts[b];if(!m)throw new Error(`Preview data for ${b} is not loaded`);if(m.manifest.section!==h)throw new Error(`${b} is a ${m.manifest.section} part, not ${h}`);r[h]=m}let i=Object.fromEntries(Ie.map(h=>{let b=r[h];return[h,{manifest:b.manifest,css:pp(b.manifest,b.css,Mn(e,h),m=>b.blocks[m]?.css??"")}]})),s=ep(e,i,{...t.base,wrapper:""}),a=h=>r[h].pages[o],l={...t.page.cores,"core-CSS":`<style>
${s.css}
</style>`},c=h=>{let b=Ie.find(O=>r[O].manifest.slot===h),m=b?a(b):void 0,$=m?.wrapper;if(!b||!$)return"";let k=r[b];return qo(cp($,"wrapper",k.manifest,Mn(e,b),O=>m.blocks?.[O]??k.blocks[O]?.html??"",n.markPieces),e,l)},d=Ie.map(h=>{let b=a(h)?.crumbs;return b?qo(b,e,l):""}).join(""),p=t.page.board.replace(/<mw-region s="(\w+)" i="(\d+)"><\/mw-region>/g,(h,b,m)=>{let $=a(b),k=$?.regions[Number(m)];if(k===void 0)throw new Error(`${r[b].manifest.id} has no region ${m} on the ${o} page`);let O=b;return qo(dp(k,r[O].manifest,Mn(e,O),n.markPieces),e,$.values)}),u=qo(t.page.shell,e,{...s.raw,...l,"core-BOARD":p,...Qd(c("header")),...Jd(e,r.navigation.manifest,c("navigation")),crumbs:d,"license-comment":""});return u=bp(u,n.inspect?"all":Ud(e)),e.tokens.menuIcons||(u=Bd(u)),u=gp(u,e.tokens.buttons),n.theme&&(u=u.replace("<html",`<html data-theme="${n.theme}"`)),{html:u,issues:s.issues}}var vp="A-Za-z0-9_-",qs=/(\sclass\s*=\s*)(["'])([^"']*)\2/gi,xi=/(<style\b[^>]*>)([\s\S]*?)(<\/style>)/gi;function yp(e,t){return e.replace(/\/\*[\s\S]*?\*\/|url\([^)]*\)|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\.(-?[A-Za-z_][A-Za-z0-9_-]*)/g,(o,n)=>n?`.${t(n)}`:o)}function xp(e,t=Math.random){let o=new Set;for(let u of e.matchAll(qs))for(let h of u[3].split(/\s+/))h&&o.add(h);let n=new Set,r=[];for(let u of e.matchAll(xi)){yp(u[2],h=>(n.add(h),h));for(let h of u[2].matchAll(/\[class\s*[*^$|~]?=\s*["']?([^"'\]]+)["']?\s*\]/g))r.push(h[1])}let i=e.replace(xi,"").replace(qs," "),s=u=>new RegExp(`(^|[^${vp}])${u.replace(/[-]/g,"\\-")}($|[^${vp}])`).test(i),a={},l=new Map,c=new Set([...o,...n]);for(let u of o){if(!n.has(u)||/^\d/.test(u)||r.some(b=>u.includes(b))||s(u))continue;let h;do h="x"+Math.floor(t()*36**5).toString(36).padStart(5,"0");while(c.has(h));c.add(h),l.set(u,h),a[h]=u}let d=u=>l.get(u)??u;return{html:e.replace(qs,(u,h,b,m)=>`${h}${b}${m.split(/(\s+)/).map(d).join("")}${b}`).replace(xi,(u,h,b,m)=>h+yp(b,d)+m),map:a}}function kp(e){return e.replace(xi,(t,o,n,r)=>{let i=n.replace(/\/\*[\s\S]*?\*\/|url\([^)]*\)|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'/g,s=>s.startsWith("/*")?"":s);return o+i.replace(/\n\s*\n+/g,`
`).trim()+r})}var ki=class extends Error{},ye=e=>{throw new ki(e)};function Yt(e){let t=e.entry;return typeof t=="string"?qt[t]??t:t.kind==="link"?`Link "${t.label}"`:t.kind==="fact"?`Fact "${t.label}"`:"Your words"}function Ep(e,t,o){let n=structuredClone(e),r=[],i=new Set;try{Lf(n,t,o,r,i)}catch(a){if(a instanceof ki)return{ok:!1,reason:a.message};throw a}let s=mi(n,o,i);return s.length?{ok:!1,reason:s[0]}:{ok:!0,spec:n,notes:r}}function it(e,t,o,n){let r=e.parts[t.section],i=r&&o.parts[r.part]?.slots[t.slot];if(!r||!i)return ye(`There is no spot "${t.slot}" here`);let s=pr(t.section,i.template);return n.add(s),{spec:e,ref:t,pick:r,def:i,a:structuredClone(Wo(e,t.section,i,t.slot)),component:s}}function st(e){let t=e.a;if(t.grid){let o=t.pieces.filter(n=>!n.hidden).sort((n,r)=>An(n.cell,r.cell));t.pieces=[...o,...t.pieces.filter(n=>n.hidden)]}for(let o of t.pieces)o.layer===0&&delete o.layer;Is(e.spec,Kt(e.pick.part,e.ref.slot),JSON.stringify(t)===JSON.stringify(Xt(e.def))?null:t)}function Gs(e){e.a.grid||(e.a.lined&&ye("This spot keeps its pieces in a line. Turn on Place freely first."),e.a=ur(e.a,e.def))}var kf=e=>e.reduce((t,o)=>o.cell&&!o.hidden?Math.max(t,o.cell.r+o.cell.h-1):t,0),Sp=(e,t)=>e.section===t.section&&e.slot===t.slot;function Ko(e,t){let o=e.a.pieces.findIndex(r=>r.id===t);if(o<0)return ye("That piece is not in this spot");let n=e.a.pieces[o];return{list:n.hidden?"held":"pieces",i:o,piece:n}}function Cp(e,t){let o=Ko(e,t);e.a.pieces.splice(o.i,1);let{cell:n,hidden:r,layer:i,...s}=o.piece;return s}function Lp(e,t,o){if(e.a.pieces.some(s=>s.id===t.id)&&ye(`${Yt(t)} is already in this spot`),e.def.kinds.includes(Ze(t.entry))||ye(`This spot does not take ${Yt(t)}`),o.kind==="insert"){e.a.grid&&ye("This spot places pieces freely. Drop it on the cells.");let s=e.a.pieces.filter(c=>!c.hidden),a=Math.max(0,Math.min(s.length,Math.round(o.index))),l=a<s.length?e.a.pieces.indexOf(s[a]):e.a.pieces.length;e.a.pieces.splice(l,0,t);return}Gs(e);let n=pi(o.cell,e.a.grid.cols),r=o.cell;if(!n||n.c!==r.c||n.w!==r.w||n.r!==r.r||n.h!==r.h||n.r+n.h-1>Ue)return ye("That place is outside the grid");let i=Sf(e.a.pieces,n);e.a.pieces.push({...t,cell:n,...i?{layer:i}:{}})}function Sf(e,t){let o=e.filter(n=>!n.hidden&&n.cell&&Ln(n.cell,t));return o.length?Math.min(Sn,Math.max(...o.map(n=>n.layer??0))+1):0}function Cf(e,t,o,n,r){let i=Math.floor(t/e),s=1;return Array.from({length:e},(a,l)=>{let c=l===e-1?t-s+1:i,d={c:s,w:c,r:o,h:1};return n&&(d.x=n),r&&(d.y=r),s+=c,d})}function Lf(e,t,o,n,r){switch(t.t){case"drop":{let i=it(e,t.piece,o,r),s=Sp(t.piece,t.target.slot),a=s?i:it(e,t.target.slot,o,r);a.component!==i.component&&ye("Pieces stay in their own part of the skin");let l=Cp(i,t.piece.id);Lp(a,l,t.target),st(i),s||st(a);return}case"add":{let i=it(e,t.target.slot,o,r),s=structuredClone(t.entry);_e(s)||(s.kind==="link"?Gt(s.label)&&xn(s.href):s.kind==="fact"?Gt(s.label)&&Number.isInteger(s.field)&&s.field>0:kn(s.text))||ye("That piece needs its words checked");let a=Zt(e,o).get(i.component)??[],l=_e(s)?s:Fd(ko(a));Lp(i,{id:l,entry:s},t.target),st(i);return}case"resize":{let i=it(e,t.piece,o,r);Gs(i);let s=Ko(i,t.piece.id);s.list!=="pieces"&&ye("Show it first");let a=s.piece.cell,l={...a,c:Math.round(t.c??a.c),r:Math.round(t.r??a.r),w:Math.round(t.w),h:Math.round(t.h)};(l.c<1||l.r<1)&&ye("It does not fit there"),(l.w<1||l.h<1||l.c+l.w-1>i.a.grid.cols||l.r+l.h-1>Ue)&&ye("It does not fit there"),s.piece.cell=l,st(i);return}case"align":{let i=it(e,t.piece,o,r);Gs(i);let s=Ko(i,t.piece.id);s.list!=="pieces"&&ye("Show it first");let a={...s.piece.cell};for(let l of["x","y"]){if(!(l in t))continue;let c=t[l];c===void 0?delete a[l]:Tt.includes(c)?a[l]=c:ye("Unknown line-up")}s.piece.cell=a,st(i);return}case"remove":{let i=it(e,t.piece,o,r);Cp(i,t.piece.id),st(i);return}case"hide":case"show":{let i=it(e,t.piece,o,r),s=Ko(i,t.piece.id);if(s.list==="held"==(t.t==="hide"))return ye(t.t==="hide"?"It is hidden already":"It shows already");let a={...s.piece};t.t==="hide"?a.hidden=!0:(delete a.hidden,i.a.grid&&(!a.cell||a.cell.c+a.cell.w-1>i.a.grid.cols)&&(a.cell={c:1,w:i.a.grid.cols,r:Math.min(Ue,kf(i.a.pieces)+1),h:1})),i.a.pieces[s.i]=a,st(i);return}case"layer":{let i=it(e,t.piece,o,r);if(!i.a.grid)return ye("Only pieces placed freely stack");let s=Ko(i,t.piece.id);s.list!=="pieces"&&ye("Show it first");let a=s.piece.layer??0,l=i.a.pieces.filter(p=>p!==s.piece&&!p.hidden).map(p=>p.layer??0),c={front:Math.max(a,...l.map(p=>p+1)),back:Math.min(a,...l.map(p=>p-1)),forward:a+1,backward:a-1}[t.to],d=Math.max(-Sn,Math.min(Sn,c));if(d===a)return ye(t.to==="front"||t.to==="forward"?"It is on top already":"It is at the back already");s.piece.layer=d,st(i);return}case"freeUp":{let i=it(e,t.slot,o,r);if(i.a.grid)return ye("This spot already places pieces freely");let{lined:s,...a}=i.a;i.a=ur(a,i.def),st(i);return}case"lineUp":{let i=it(e,t.slot,o,r);if(!i.a.grid&&i.a.lined)return ye("This spot already keeps its pieces in a line");let s=({cell:l,layer:c,...d})=>d,a=i.a.pieces.filter(l=>!l.hidden);i.a.grid&&a.sort((l,c)=>An(l.cell,c.cell)),i.a={pieces:[...a.map(s),...i.a.pieces.filter(l=>l.hidden).map(s)],lined:!0},st(i);return}case"finer":{let i=it(e,t.slot,o,r);if(!i.a.grid)return ye("Turn on Place freely first");if(i.a.grid.cols*2>vt)return ye("The grid is as fine as it goes");i.a.grid={...i.a.grid,cols:i.a.grid.cols*2};for(let s of i.a.pieces)s.cell&&(s.cell={...s.cell,c:s.cell.c*2-1,w:s.cell.w*2});st(i);return}case"split":{let i=it(e,t.piece,o,r),s=Ko(i,t.piece.id);s.list!=="pieces"&&ye("Show it first");let a=Ze(s.piece.entry),l=si[a];if(!l)return ye(`${Yt(s.piece)} does not split`);let c=Zt(e,o).get(i.component)??[],d=new Set(ko(c).map(u=>u.id)),p=l.filter(u=>i.def.kinds.includes(u)&&!d.has(u));if(p.length||ye("Nothing to split into here"),i.a.grid){let u=s.piece.cell;u.w<p.length&&ye(`Make it at least ${p.length} columns wide first`);let h=Cf(p.length,u.w,u.r,"start").map(b=>({...b,c:b.c+u.c-1,h:u.h}));i.a.pieces.splice(s.i,1,...p.map((b,m)=>({id:b,entry:b,cell:h[m]})))}else i.a.pieces.splice(s.i,1,...p.map(u=>({id:u,entry:u})));st(i);return}case"settings":{let i=it(e,t.piece,o,r),s=Ko(i,t.piece.id);_e(s.piece.entry)||ye("Edit this piece's words instead");let a=t.settings;if(!a||!a.hide?.length&&!(a.labels&&Object.keys(a.labels).length))delete s.piece.settings;else{a.hide&&!a.hide.every(c=>/^\w+$/.test(c))&&ye("Unknown fact"),a.labels&&!Object.entries(a.labels).every(([c,d])=>/^\w+$/.test(c)&&Gt(d))&&ye("A label needs 1 to 40 characters, with no < or >");let l={};a.hide?.length&&(l.hide=[...a.hide]),a.labels&&Object.keys(a.labels).length&&(l.labels={...a.labels}),s.piece.settings=l}st(i);return}case"box":{let i=it(e,t.slot,o,r);if(!i.a.grid)return ye("Turn on Place freely first");let s={...i.a.grid},a=t.box,l=(c,d,p)=>c===void 0||Number.isInteger(c)&&c>=d&&c<=p;if((!l(a.cols,1,vt)||!l(a.rows,1,Ue)||!l(a.gapX,0,Cn)||!l(a.gapY,0,Cn)||!l(a.rowMin,0,li))&&ye("That setting is out of range"),a.rows!==void 0&&(s.rows=a.rows),"rows"in a&&a.rows===void 0&&delete s.rows,a.gapX!==void 0&&(s.gapX=a.gapX),a.gapY!==void 0&&(s.gapY=a.gapY),a.rowMin!==void 0&&(s.rowMin=a.rowMin),a.cols!==void 0&&a.cols!==s.cols){let c=s.cols,d=a.cols,p=u=>{let h=Math.min(d,Math.floor((u.c-1)*d/c)+1),b=Math.max(1,Math.min(d-h+1,Math.round(u.w*d/c)));return{...u,c:h,w:b}};s.cols=d;for(let u of i.a.pieces)u.cell&&(u.cell=p(u.cell))}i.a.grid=s,st(i);return}case"reset":{let i=it(e,t.slot,o,r),s=(Zt(e,o).get(i.component)??[]).filter(u=>!Sp(u,t.slot)),a=new Map;for(let u of Zt(e,o).get(i.component)??[])for(let h of u.def.default)a.set(h,(a.get(h)??0)+1);let l=new Map;for(let u of ko(s))_e(u.entry)&&l.set(u.id,(l.get(u.id)??0)+1);let c=Xt(i.def),d=u=>(l.get(u.id)??0)<Math.max(1,a.get(u.id)??0),p=c.pieces.filter(u=>!d(u));for(let u of p)n.push(`${Yt(u)} stays where you put it`);i.a={...c,pieces:c.pieces.filter(d)},st(i);return}}}var $p=/image|portrait|avatar|picture|photo/,Ef={start:"Start",center:"Middle",end:"End"},Rn=null,te=(e,t={},...o)=>{let n=document.createElement(e);for(let[r,i]of Object.entries(t))n.setAttribute(r,i);return n.append(...o),n};function Rt(e,t,o=!1){let n=te("button",{type:"button",class:"pv-btn tune-small","aria-label":t},e);return n.disabled=o,n}function Ap(e,t,o,n,r={}){let i=te("div",{class:"tune-slot"});e.append(i);let s="id"in t?t.id:null,a=()=>{i.replaceChildren();let l=o.spec().parts[t.section],c=l&&n.parts[l.part]?.slots[t.slot];if(!l||!c)return;let d={section:t.section,slot:t.slot},p=Wo(o.spec(),t.section,c,t.slot),u=`${d.section}/${d.slot}`,h=r.label??c.label;i.classList.toggle("tune-grid",!!p.grid);let b=(L,K,X)=>{let ne=o.dispatch(L);if(!ne.ok){let B=K.querySelector(":scope > .tune-slot-error");B||K.append(B=te("p",{class:"tune-note tune-slot-error",role:"alert"})),B.textContent=ne.reason;return}X&&(Rn=`${u}/${X}`),i.isConnected&&a()};i.append(te("p",{class:"tune-slot-title"},`${h}: ${p.grid?"pieces placed freely":"pieces in order"}`));let m=te("div",{class:"tune-row tune-slot-free"}),$=te("input",{type:"checkbox",id:`free-${u.replace("/","-")}`});if($.checked=!!p.grid,$.addEventListener("change",()=>b($.checked?{t:"freeUp",slot:d}:{t:"lineUp",slot:d},m)),m.append($,te("label",{for:$.id},"Place freely")),p.grid&&p.grid.cols*2<=vt){let L=Rt("Finer grid",`Finer grid: ${p.grid.cols*2} columns`);L.addEventListener("click",()=>b({t:"finer",slot:d},m)),m.append(L)}i.append(m),!p.grid&&!p.lined&&i.append(te("p",{class:"tune-note"},"Drop a piece anywhere in this spot to place it freely."));let k=te("ol",{class:"tune-slot-list"}),O=dr(p),A=$n(p);if((!s||!O.some(L=>L.id===s))&&(s=O[0]?.id??null),O.forEach((L,K)=>{let X={...d,id:L.id},ne=Yt(L),B=te("li",{tabindex:"0","data-piece":L.id,"aria-label":ne});"id"in t&&L.id===t.id&&B.classList.add("tune-slot-focus"),B.append(te("span",{class:"tune-slot-name"},ne));let U=te("div",{class:"tune-piece-tools"});if(p.grid){if(L.id!==s){let ce=Rt("Place",`Place ${ne}`);ce.addEventListener("click",()=>{s=L.id,Rn=`${u}/${L.id}`,a()}),U.append(ce)}}else{let ce=Rt("\u2191",`Move ${ne} up`,K===0),de=Rt("\u2193",`Move ${ne} down`,K===O.length-1);ce.addEventListener("click",()=>b({t:"drop",piece:X,target:{kind:"insert",slot:d,index:K-1}},B)),de.addEventListener("click",()=>b({t:"drop",piece:X,target:{kind:"insert",slot:d,index:K+1}},B)),U.append(ce,de)}let W=Rt("Hide",`Hide ${ne}`);W.addEventListener("click",()=>b({t:"hide",piece:X},B));let Ce=Rt("Take out",`Take out ${ne}`);if(Ce.addEventListener("click",()=>b({t:"remove",piece:X},B)),U.append(W,Ce),B.append(U),B.addEventListener("keydown",ce=>{if(ce.target!==B)return;let de=L.cell,Te=null;if(!p.grid)ce.key==="ArrowUp"&&K>0&&(Te={t:"drop",piece:X,target:{kind:"insert",slot:d,index:K-1}}),ce.key==="ArrowDown"&&K<O.length-1&&(Te={t:"drop",piece:X,target:{kind:"insert",slot:d,index:K+1}});else if(de){let be={ArrowLeft:{c:de.c-1},ArrowRight:{c:de.c+1},ArrowUp:{r:de.r-1},ArrowDown:{r:de.r+1}}[ce.key];be&&(Te={t:"drop",piece:X,target:{kind:"cell",slot:d,cell:{...de,...be}}})}Te&&(ce.preventDefault(),b(Te,B,L.id))}),p.grid&&L.cell&&L.id===s){B.append($f(X,L.cell,p.grid.cols,b));let ce=te("div",{class:"tune-row tune-slot-layer"},te("span",{},`Layer ${L.layer??0}`));for(let[be,Be]of[["forward","Bring forward"],["backward","Send back"]]){let Je=Rt(Be,`${Be}: ${ne}`);Je.addEventListener("click",()=>b({t:"layer",piece:X,to:be},ce,X.id)),ce.append(Je)}B.append(ce);let de=Ze(L.entry),Te=O.filter(be=>be!==L&&be.cell&&Ln(be.cell,L.cell)).map(be=>Ze(be.entry));if($p.test(de)?null:Te.some(be=>$p.test(be))?L:null){let be=te("div",{class:"tune-slot-advice",role:"note"},te("p",{class:"tune-note"},"Words over a picture can be hard to read. Check them in light and dark.")),Be=c.blocks[de]?`${c.blocks[de]}@0`:null;if(Be&&r.shade){let Je=r.shaded?.(Be)??!1,on=Rt(Je?"Shade added":"Add a shade behind the words","Add a shade behind the words",Je);on.addEventListener("click",()=>{r.shade(Be),Rn=`${u}/${L.id}`,a()}),be.append(on)}B.append(be)}}let Ae=typeof L.entry=="string"?r.facts?.[Ze(L.entry)]:void 0;Ae&&B.append(Af(X,L.settings??{},Ae,b)),k.append(B)}),i.append(k),O.length||i.append(te("p",{class:"tune-note"},"This spot is empty. Drag a piece here from Add pieces.")),A.length){let L=te("div",{class:"tune-slot-held"},te("p",{class:"tune-slot-title"},"Hidden")),K=te("ul",{class:"tune-slot-list"});for(let X of A){let ne={...d,id:X.id},B=Yt(X),U=te("li",{tabindex:"0","data-piece":X.id,"aria-label":`${B}, hidden. Press Enter to show it.`}),W=()=>b({t:"show",piece:ne},U,X.id),Ce=Rt("Show",`Show ${B}`);Ce.addEventListener("click",W),U.addEventListener("keydown",Ae=>{Ae.key==="Enter"&&Ae.target===U&&(Ae.preventDefault(),W())}),U.append(te("span",{class:"tune-slot-name"},B),te("div",{class:"tune-piece-tools"},Ce)),K.append(U)}L.append(K),i.append(L)}if(o.spec().layout?.boxes[Kt(l.part,t.slot)]){let L=te("button",{type:"button",class:"tune-slot-reset"},"Back to the layout's own pieces"),K=te("div",{},L);L.addEventListener("click",()=>b({t:"reset",slot:d},K)),i.append(K)}if(Rn?.startsWith(`${u}/`)){let L=Rn.slice(u.length+1);Rn=null,[...i.querySelectorAll("li[data-piece]")].find(K=>K.dataset.piece===L)?.focus()}};a()}function $f(e,t,o,n){let r=te("div",{class:"tune-cell"}),i={section:e.section,slot:e.slot},s=l=>({t:"drop",piece:e,target:{kind:"cell",slot:i,cell:{...t,...l}}}),a=[["Column",t.c,1,o-t.w+1,l=>s({c:l})],["Width",t.w,1,o-t.c+1,l=>({t:"resize",piece:e,w:l,h:t.h})],["Row",t.r,1,1/0,l=>s({r:l})],["Height",t.h,1,1/0,l=>({t:"resize",piece:e,w:t.w,h:l})]];for(let[l,c,d,p,u]of a){let h=te("div",{class:"tune-row tune-stepper"},te("span",{},l)),b=Rt("\u2212",`${l} down`,c<=d),m=Rt("+",`${l} up`,c>=p);b.addEventListener("click",()=>n(u(c-1),h,e.id)),m.addEventListener("click",()=>n(u(c+1),h,e.id)),h.append(b,te("output",{"aria-label":l},String(c)),m),r.append(h)}for(let[l,c]of[["x","Line up across"],["y","Line up top to bottom"]]){let d=te("div",{class:"tune-row"}),p=te("select",{"aria-label":c});p.append(te("option",{value:""},"Fill its cells"),...Tt.map(u=>te("option",{value:u},Ef[u]))),p.value=t[l]??"",p.addEventListener("change",()=>n({t:"align",piece:e,[l]:p.value||void 0},d,e.id)),d.append(te("label",{},c),p),r.append(d)}return r}function Af(e,t,o,n){let r=te("details",{class:"tune-slot-piece"},te("summary",{},"Which facts show, and their words")),i=s=>{let a=structuredClone(t);s(a),a.hide&&!a.hide.length&&delete a.hide,a.labels&&!Object.keys(a.labels).length&&delete a.labels,n({t:"settings",piece:e,settings:a.hide||a.labels?a:null},r)};for(let s of o){let a=te("div",{class:"tune-slot-fact"}),l=te("input",{type:"checkbox","aria-label":`Show ${s.label}`});l.checked=!t.hide?.includes(s.role),l.addEventListener("change",()=>{let d=new Set(t.hide??[]);if(l.checked?d.delete(s.role):d.add(s.role),o.every(p=>d.has(p.role))){l.checked=!0;let p=r.querySelector(":scope > .tune-slot-error");p||r.append(p=te("p",{class:"tune-note tune-slot-error",role:"alert"})),p.textContent="Keep at least one fact. To show none, take the piece out.";return}i(p=>p.hide=o.map(u=>u.role).filter(u=>d.has(u)))});let c=te("input",{type:"text",maxlength:"40",placeholder:s.label,"aria-label":`Words for ${s.label}`});c.value=t.labels?.[s.role]??"",c.addEventListener("change",()=>{let d=c.value.trim();i(p=>{let u={...p.labels??{}};d&&d!==s.label?u[s.role]=d:delete u[s.role],p.labels=u})}),a.append(l,c),r.append(a)}return r.append(te("p",{class:"tune-note"},"Leave the words blank to keep the layout's own.")),r}function Si(e){return e.split(/[:(]/)[0].trim()}var Ks=e=>e.toLowerCase().replace(/[’']s\b/g,"").split(/[^a-z0-9]+/).filter(t=>t&&!["the","a","an","of","link","full","web","address","text","long"].includes(t));function Mf(e,t,o){let n=Ks(o);if(!n.length)return 0;let r=[Ks(Si(t)),Ks(e.replace(/([a-z])([A-Z])/g,"$1 $2"))],i=0;for(let s of r){if(!s.length)continue;if(s.join(" ")===n.join(" "))return 1;let a=s.filter(l=>n.includes(l)).length;i=Math.max(i,a/Math.max(s.length,n.length))}return i}function Mp(e,t,o={}){let n={},r=new Set;for(let[s,a]of Object.entries(o))s in e&&(n[s]=a,r.add(a));let i=[];for(let[s,a]of Object.entries(e))if(!(s in n||s.startsWith("field_")))for(let l of t){let c=Mf(s,a.label,l.name);c>=.5&&i.push({role:s,id:l.id,s:c})}i.sort((s,a)=>a.s-s.s);for(let s of i)s.role in n||r.has(s.id)||(n[s.role]=s.id,r.add(s.id));return n}function Tp(){try{return(JSON.parse(localStorage.getItem("musewith-brief")??"{}").board?.fields??[]).flatMap(t=>Number.isInteger(t.id)&&t.id>0&&t.id<1e3?[{id:t.id,name:typeof t.name=="string"?t.name.slice(0,60):""}]:[])}catch{return[]}}var Tf={text:"A short answer, one line",long:"Long text, several paragraphs",url:"A full web address, starting with https://"};function Rp(e,t){return Object.entries(e).map(([o,n])=>{let r=o.match(/^field_(\d+)$/),i=r?n.label.replace(/\s*\(field \d+\)$/,""):n.label.split(/[:(]/)[0].trim(),s=n.label.indexOf(":"),a=r||s<0?"":n.label.slice(s+1).trim();return{role:o,name:i,about:a?a.charAt(0).toUpperCase()+a.slice(1):"",answer:Tf[n.kind],field:r?Number(r[1]):t[o]??null}})}var fr=e=>e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");function _p(e,t){let o=t.filter(i=>i.field!==null),n=t.filter(i=>i.field===null),r=i=>`<li><h3>${fr(i.name)}${i.field!==null?` <span class="num">field ${i.field}</span>`:""}</h3>${i.about?`<p>${fr(i.about)}</p>`:""}<p class="kind">${fr(i.answer)}</p></li>`;return`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${fr(e)}: field sheet</title>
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
<h1>${fr(e)}: field sheet</h1>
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
`}var St=4.5,Op=12,Xs=[["text","background"],["text","surface"],["text","card"],["textMuted","background"],["textMuted","surface"],["link","background"],["link","surface"],["onAccent","accent"],["text","panel"]];function br(e,t){let o=e.tokens.themes[t];if(!o)return null;let n=e.tokens.panelOpacity[t];return{...o,panel:mo(o.background,o.panel??o.surface,n.panel),card:mo(o.background,o.card??o.surfaceAlt,n.card)}}function Pp(e){let t=[];for(let o of["light","dark"]){let n=br(e,o);if(!n)continue;for(let[i,s]of Xs){let a=He(n[i],n[s]);a<St&&t.push({check:"contrast",severity:"advice",message:`${o} theme: ${i} on ${s} is ${a.toFixed(2)}:1, needs ${St}:1`})}let r=e.tokens.backdrop?.kind==="gradient"?e.tokens.backdrop.gradient?.[o]:void 0;if(r){let i=xt(r);i.forEach((s,a)=>{let l=a===0?"start":a===i.length-1?"end":`color ${a+1}`,c=He(n.text,s.color);c<St&&t.push({check:"contrast",severity:"advice",message:`${o} theme: text on the gradient's ${l} ${l.startsWith("color")?"":"color "}is ${c.toFixed(2)}:1, needs ${St}:1`.replace("  "," ")})})}for(let[i,s]of Object.entries(e.tokens.groupColors)){let a=typeof s=="string"?s:s[o];for(let l of["background","surface"]){let c=He(a,n[l]);c<St&&t.push({check:"contrast",severity:"advice",message:`${o} theme: group ${i} color on ${l} is ${c.toFixed(2)}:1, needs ${St}:1`})}}for(let i of e.tokens.prefixes){let s=He(i.color,n.surface);s<St&&t.push({check:"contrast",severity:"advice",message:`${o} theme: prefix "${i.label}" on surface is ${s.toFixed(2)}:1, needs ${St}:1`})}}return t.push(...Rf(e)),t}function gr(e,t,o){if(!t)return null;if(typeof t!="string")return t[o];let n=br(e,o);return!n||t==="transparent"?null:t==="borderStrong"?n.borderStrong??mo(n.border,n.text,.5):n[t]??null}function Zs(e,t,o,n){let r=e.tokens.elements?.[t];if(!r||r.hide||!e.tokens.themes[o]||!r.color&&!r.background&&!r.gradient&&!r.textGradient)return null;let i=r.gradient?xt(r.gradient).map(l=>l.color):r.background?[gr(e,r.background,o)]:[],s=i.length&&i.every(Boolean)?i:n?.behind?[n.behind]:[];if(!s.length)return null;if(r.textGradient){let l=xt(r.textGradient).map(c=>({fg:c.color,ratio:Math.min(...s.map(d=>He(c.color,d)))})).sort((c,d)=>c.ratio-d.ratio)[0];return{ratio:l.ratio,fg:l.fg,bgs:s,letters:!0}}let a=r.color?gr(e,r.color,o):n?.color||br(e,o).text;return a?{ratio:Math.min(...s.map(l=>He(a,l))),fg:a,bgs:s}:null}function Rf(e){let t=[];for(let o of["light","dark"])for(let n of Object.keys(e.tokens.elements??{})){let r=Zs(e,n,o);r&&r.ratio<St&&t.push({check:"contrast",severity:"advice",message:`${o} theme: element ${n} text on its fill is ${r.ratio.toFixed(2)}:1, needs ${St}:1`})}return t}function _f(e){let t=e.tokens.typography;return t.baseSizePx/t.scaleRatio}function zp(e){let t=_f(e);return t+1e-9<Op?[{check:"font-floor",message:`Smallest text is ${t.toFixed(2)}px, the floor is ${Op}px`}]:[]}var Fp=/^#[0-9a-f]{6}$/,Of=e=>Fp.test(e);function Ci(e){let t=e.trim().toLowerCase();return t.startsWith("#")||(t=`#${t}`),/^#[0-9a-f]{3}$/.test(t)&&(t=`#${t[1]}${t[1]}${t[2]}${t[2]}${t[3]}${t[3]}`),Fp.test(t)?t:null}function Ip(e){let t=parseInt(e.slice(1),16),o=(t>>16&255)/255,n=(t>>8&255)/255,r=(t&255)/255,i=Math.max(o,n,r),s=i-Math.min(o,n,r),a=0;return s&&(i===o?a=(n-r)/s%6:i===n?a=(r-o)/s+2:a=(o-n)/s+4,a*=60,a<0&&(a+=360)),{h:a,s:i?s/i:0,v:i}}function Li(e,t,o){let n=r=>{let i=(r+e/60)%6;return Math.round((o-o*t*Math.max(0,Math.min(i,4-i,1)))*255)};return`#${[n(5),n(3),n(1)].map(r=>r.toString(16).padStart(2,"0")).join("")}`}function Pf(e,t=7){let o=an(e);return Array.from({length:t},(n,r)=>Er({...o,l:92-77*r/(t-1)}))}function zf(){try{let e=localStorage.getItem("musewith-brief"),t=e?JSON.parse(e).palette:[];return Array.isArray(t)?t.filter(o=>typeof o=="string"&&Of(o)).slice(0,12):[]}catch{return[]}}var Ge=(e,t={},o)=>{let n=document.createElement(e);for(let[r,i]of Object.entries(t))n.setAttribute(r,i);return o!==void 0&&(n.textContent=o),n},Ei=null;function Xo(e){let t=Ci(e.value)??"#000000",o=Ip(t),n=Ge("div",{class:"cp"}),r=Ge("button",{type:"button",class:"cp-button","aria-expanded":"false","aria-label":`${e.label}: ${t}. Change color`}),i=Ge("span",{class:"cp-chip","aria-hidden":"true"}),s=Ge("span",{class:"cp-code"});r.append(i,s);let a=Ge("div",{class:"cp-panel",role:"group","aria-label":`${e.label} color`});a.hidden=!0,n.append(r,a);let l=Ge("div",{class:"cp-square",role:"slider",tabindex:"0","aria-label":"Shade: left to right is color strength, top to bottom is brightness"}),c=Ge("span",{class:"cp-dot","aria-hidden":"true"});l.append(c);let d=Ge("input",{type:"range",min:"0",max:"359",step:"1",class:"cp-hue","aria-label":"Hue"}),p=Ge("input",{type:"text",class:"cp-hex",maxlength:"7",spellcheck:"false",autocomplete:"off","aria-label":"Hex code"}),u=Ge("div",{class:"cp-tools"});u.append(p);let h=window.EyeDropper;if(h){let B=Ge("button",{type:"button",class:"cp-small"},"Pick from screen");B.addEventListener("click",()=>{new h().open().then(U=>{let W=Ci(U.sRGBHex);W&&L(W)}).catch(()=>{})}),u.append(B)}let b=Ge("div",{class:"cp-swatches",role:"list","aria-label":"Lighter and darker"}),m=Ge("div",{class:"cp-reuse"}),$=Ge("p",{class:"cp-contrast","aria-live":"polite"}),k=Ge("button",{type:"button",class:"cp-small cp-done"},"Done");a.append(l,d,u,Ge("p",{class:"cp-head"},"Lighter and darker"),b,m,$,k);let O=(B,U)=>{let W=Ge("button",{type:"button",class:"cp-swatch",role:"listitem",title:`${U} ${B}`,"aria-label":`${U} ${B}`});return W.style.background=B,B===t&&W.setAttribute("aria-current","true"),W.addEventListener("click",()=>L(B)),W};function A(B=!1){i.style.background=t,s.textContent=t,r.setAttribute("aria-label",`${e.label}: ${t}. Change color`),l.style.background=`linear-gradient(to top, #000, transparent), linear-gradient(to right, #fff, ${Li(o.h,1,1)})`,c.style.left=`${o.s*100}%`,c.style.top=`${(1-o.v)*100}%`,c.style.background=t,l.setAttribute("aria-valuetext",`${Math.round(o.s*100)}% strength, ${Math.round(o.v*100)}% brightness`),B||(d.value=String(Math.round(o.h))),document.activeElement!==p&&(p.value=t),b.replaceChildren(...Pf(t).map((W,Ce)=>O(W,Ce<3?"Lighter":Ce>3?"Darker":"Middle")));let U=e.against?.();if(U){let W=He(t,U.hex);$.textContent=`Against ${U.label}: ${W.toFixed(1)} to 1. ${W>=4.5?"Easy to read.":W>=3?"Fine for big text only.":"Hard to read."}`,$.className=`cp-contrast ${W>=4.5?"cp-ok":"cp-low"}`}else $.textContent=""}function L(B,U){t=B,o=U??Ip(B),A(!!U),e.onInput(t)}function K(){m.replaceChildren();let B=[["Your skin's colors",e.palette?.()??[]],["Your mood colors",zf().map(U=>({label:"Mood color",hex:U}))]];for(let[U,W]of B){let Ce=new Set,Ae=W.flatMap(de=>{let Te=Ci(de.hex);return!Te||Ce.has(Te)?[]:(Ce.add(Te),[{label:de.label,hex:Te}])});if(!Ae.length)continue;let ce=Ge("div",{class:"cp-swatches",role:"list","aria-label":U});ce.append(...Ae.map(de=>O(de.hex,de.label))),m.append(Ge("p",{class:"cp-head"},U),ce)}}let X=B=>{let U=l.getBoundingClientRect(),W=Math.min(1,Math.max(0,(B.clientX-U.left)/U.width)),Ce=1-Math.min(1,Math.max(0,(B.clientY-U.top)/U.height)),Ae={h:o.h,s:W,v:Ce};L(Li(Ae.h,W,Ce),Ae)};l.addEventListener("pointerdown",B=>{l.setPointerCapture(B.pointerId),X(B)}),l.addEventListener("pointermove",B=>{l.hasPointerCapture(B.pointerId)&&X(B)}),l.addEventListener("keydown",B=>{let U=B.shiftKey?.1:.02,W={...o};if(B.key==="ArrowLeft")W.s=Math.max(0,W.s-U);else if(B.key==="ArrowRight")W.s=Math.min(1,W.s+U);else if(B.key==="ArrowUp")W.v=Math.min(1,W.v+U);else if(B.key==="ArrowDown")W.v=Math.max(0,W.v-U);else return;B.preventDefault(),L(Li(W.h,W.s,W.v),W)}),d.addEventListener("input",()=>{let B={...o,h:Number(d.value)};L(Li(B.h,B.s,B.v),B)}),p.addEventListener("input",()=>{let B=Ci(p.value);p.setAttribute("aria-invalid",B?"false":"true"),B&&B!==t&&L(B)}),p.addEventListener("blur",()=>{p.value=t,p.setAttribute("aria-invalid","false")});let ne=()=>{a.hidden=!0,r.setAttribute("aria-expanded","false"),Ei===ne&&(Ei=null)};return r.addEventListener("click",()=>{if(!a.hidden)return ne();Ei?.(),Ei=ne,K(),A(),a.hidden=!1,r.setAttribute("aria-expanded","true"),e.onOpen?.()}),k.addEventListener("click",()=>{ne(),r.focus()}),a.addEventListener("keydown",B=>{B.key==="Escape"&&(ne(),r.focus())}),A(),n}var Zo=(e,t,o)=>Math.max(t,Math.min(o,e));function Yo(e,t,o){let n=an(e);return Er({l:t(n.l),a:n.a*o,b:n.b*o})}function Dp(e,t){let o=t==="dark",n=o?.8:.6,r=an(e.background).l,i=o?Zo(100-r,6,16):Zo(100-r,92,97),s=d=>Math.abs(an(d).l-r),a={...e};a.background=Yo(e.background,()=>i,n);for(let d of["surface","panel"]){let p=e[d];p&&(a[d]=Yo(p,()=>o?Zo(i+s(p)*1.2,i,26):Zo(i+s(p)*1.2,i,100),n))}for(let d of["surfaceAlt","card"]){let p=e[d];p&&(a[d]=Yo(p,()=>o?Zo(i+s(p)*1.2,i+3,30):Zo(i-s(p)*.4,82,i-3),n))}let l=(d,p)=>u=>Zo(100-u,d,p);a.border=Yo(e.border,o?l(22,40):l(72,88),n),e.borderStrong&&(a.borderStrong=Yo(e.borderStrong,o?l(32,58):l(55,78),n)),a.text=Yo(e.text,o?l(82,94):l(8,22),n),a.textMuted=Yo(e.textMuted,o?l(62,76):l(34,48),n);let c=[a.background,a.surface,a.surfaceAlt,a.panel,a.card].filter(d=>!!d);return a.text=ln(a.text,c,7),a.textMuted=ln(a.textMuted,c,4.5),a.link=ln(e.link,c,4.5),a.accent=ln(e.accent,[a.background,a.surface],3),a.onAccent=ln(e.onAccent,[a.accent],4.5),a}var If={300:"Light",400:"Regular",500:"Medium",600:"Semibold",700:"Bold",800:"Extra bold",900:"Black"},Ys={header:"Header",navigation:"Navigation",index:"Forum index",postRow:"Posts",profile:"Profile",topicList:"Topic list",memberList:"Member list",boardStats:"Board stats"},Jo={skin:"Whole skin",header:"Wrapper: header and menu",index:"Forum rows and stats",topics:"Topic rows",posts:"Post rows and mini profiles",profile:"Profile",members:"Member list rows"},Ff={index:"index",topics:"forum",posts:"topic",profile:"profile",members:"members"},Bp={header:"header",navigation:"header",index:"index",boardStats:"index",topicList:"topics",postRow:"posts",profile:"profile",memberList:"members"},_t={background:"Page background",surface:"Panels",surfaceAlt:"Boxes",text:"Text",textMuted:"Quiet text",accent:"Accent",onAccent:"Text on accent",link:"Links",border:"Borders",panel:"Large panel tint",card:"Card tint",borderStrong:"Strong lines"},Np=["background","surface","surfaceAlt","text","textMuted","accent","onAccent","link","border"],Hp=["panel","card","borderStrong"],Df={background:"text",surface:"text",surfaceAlt:"text",panel:"text",card:"text",text:"surface",textMuted:"surface",link:"surface",accent:"onAccent",onAccent:"accent"},Bf={text:"text",textMuted:"text",link:"text",onAccent:"text",border:"line",borderStrong:"line"},Nf={forums:"Forums",posts:"Posts",profile:"Profile",topics:"Topics",members:"Members",stats:"Stats"},Hf={above:"Above the header",below:"Under the header",tworows:"Two rows"},$i=e=>e===!0?"On":e===!1?"Off":String(e).replace(/[-_]/g," ").replace(/^./,t=>t.toUpperCase());function R(e,t={},o){let n=document.createElement(e);for(let[r,i]of Object.entries(t))n.setAttribute(r,i);return o!==void 0&&(n.textContent=o),n}function Me(e,t={},o){let n=document.createElement(e);for(let[r,i]of Object.entries(t))n.setAttribute(r,i);return o!==void 0&&(n.textContent=o),n}var Vf=0;function H(e,t,o){let n=R("div",{class:"tune-row"});n.dataset.find=t;let r=o.matches("wa-select, wa-slider, wa-switch")?o:o.querySelector(":scope > wa-select, :scope > wa-slider, :scope > wa-switch");if(r?.tagName==="WA-SWITCH")r.textContent=t;else if(r)r.setAttribute("label",t);else{let i=`tune-${++Vf}`;(o.matches("input, select")?o:o.querySelector("input, select")??o).id=i,n.append(R("label",{for:i},t))}return n.append(o),e.append(n),n}var Js="(max-width: 699px)",at="__none";function le(e,t,o){let n=e[0]?.value===""&&e[0].label.endsWith("\u2026")?e[0].label:"",r=Me("wa-select",{size:"small"});n&&r.setAttribute("placeholder",n);for(let s of n?e.slice(1):e)r.append(Me("wa-option",{value:s.value||at},s.label));return(s=>{let a=s||(n?"":at);r.setAttribute("value",a),r.value=a})(t),r.addEventListener("change",()=>o(r.value===at?"":r.value)),r}function Re(e,t,o,n,r,i){let s=R("span",{class:"tune-slider"}),a=Me("wa-slider",{min:String(e),max:String(t),step:String(o),value:String(n),size:"small"}),l=R("input",{type:"number",min:String(e),max:String(t),step:String(o),class:"tune-num","aria-label":"Type a number"}),c=R("output",{}),d=(String(o).split(".")[1]??"").length,p=u=>{let h=r(u),b=h.match(/^-?[\d.]+\s*([a-z%°]*)$/i);c.textContent=b?b[1]:h};return l.value=String(n),p(n),a.addEventListener("input",()=>{let u=Number(a.value);l.value=String(u),p(u),i(u)}),l.addEventListener("change",()=>{let u=Number(l.value);if(!Number.isFinite(u)||l.value.trim()===""){l.value=String(a.value);return}let h=Number((Math.round((Math.min(t,Math.max(e,u))-e)/o)*o+e).toFixed(d));l.value=String(h),a.value=h,p(h),i(h)}),s.append(a,l,c),s}function wr(e,t){let o=Me("wa-switch",{size:"small"});return e&&o.setAttribute("checked",""),o.checked=e,o.addEventListener("change",()=>t(o.checked)),o}function Vp(e,t,o,n){let r=Me("wa-button",{size:"small",appearance:"outlined",class:"tune-icon-btn",title:t});return r.append(Me("wa-icon",{name:e,label:t})),r.disabled=o,r.addEventListener("click",n),r}function vr(e,t,o,n){let r=Me("wa-details",{class:e,summary:t,appearance:"plain"});return o&&r.setAttribute("open",""),n&&(r.addEventListener("wa-show",i=>i.target===r&&n(!0)),r.addEventListener("wa-hide",i=>i.target===r&&n(!1))),r}function yr(e,t,o,n){let r=R("div",{class:"tune-grad"}),i=R("div",{class:"tune-grad-strip",role:"img","aria-label":"How the gradient looks"});i.style.background=Go({...t,shape:"linear",angle:90}),r.append(i);let s=(l,c)=>{l.stops=c.map(p=>({color:p.color,at:Math.round(p.at)}));let d=xt(l);l.from=d[0].color,l.to=d[d.length-1].color},a=xt(t);if(a.forEach((l,c)=>{let d=R("div",{class:"tune-grad-stop"}),p=`Color ${c+1}`;d.append(R("span",{class:"tune-grad-name"},p),Xo({label:p,value:l.color,palette:n,onInput:h=>o(b=>{let m=xt(b);m[c].color=h,s(b,m)})}));let u=Re(0,100,1,l.at,h=>`${Math.round(h)}%`,h=>o(b=>{let m=xt(b);m[c].at=h,s(b,m)}));if(u.classList.add("tune-grad-at"),d.append(u),a.length>2){let h=R("button",{type:"button",class:"pv-btn tune-small"},"Remove");h.setAttribute("aria-label",`Remove ${p.toLowerCase()}`),h.addEventListener("click",()=>o(b=>{let m=xt(b);m.splice(c,1),s(b,m)},!0)),d.append(h)}r.append(d)}),a.length<md){let l=R("button",{type:"button",class:"pv-btn tune-small"},"Add a color");l.addEventListener("click",()=>o(c=>{let d=xt(c),p=0;for(let m=1;m<d.length;m++)d[m].at-d[m-1].at>d[p+1].at-d[p].at&&(p=m-1);let u=d[p],h=d[p+1],b=[1,3,5].map(m=>Math.round((parseInt(u.color.slice(m,m+2),16)+parseInt(h.color.slice(m,m+2),16))/2).toString(16).padStart(2,"0"));d.splice(p+1,0,{color:`#${b.join("")}`,at:(u.at+h.at)/2}),s(c,d)},!0)),r.append(l)}H(r,"Shape",le([{value:"linear",label:"In a line"},{value:"radial",label:"In circles from a point"},{value:"conic",label:"Sweeping around a point"}],t.shape,l=>o(c=>c.shape=l,!0))),t.shape!=="radial"&&H(r,t.shape==="conic"?"Starting angle":"Direction",Re(0,360,1,t.angle,l=>`${Math.round(l)}\xB0`,l=>o(c=>c.angle=Math.round(l)))),t.shape!=="linear"&&(H(r,"Center, left to right",Re(0,100,1,t.x??50,l=>`${Math.round(l)}%`,l=>o(c=>c.x=Math.round(l)))),H(r,"Center, top to bottom",Re(0,100,1,t.y??50,l=>`${Math.round(l)}%`,l=>o(c=>c.y=Math.round(l))))),e.append(r)}function jp(e,t){let o={},n=new Set,r="skin",i="",s=new Set,a=new Set,l=matchMedia("(min-width: 1100px)");l.addEventListener("change",()=>nn());let c=matchMedia(Js);c.addEventListener("change",()=>nn());let d=null,p=null,u=null,h=null;function b(x,v,_,S){let C=`${r}:${v}`,T=n.has(C)||!a.has(r)&&!x.querySelector("wa-details.tune-group");T&&n.add(C);let P=vr("tune-group",v,T,I=>I?n.add(C):n.delete(C));return S&&P.append(R("p",{class:"tune-also"},`Also changes: ${S}.`)),_&&P.append(R("p",{class:"tune-note"},_)),x.append(P),P}function m(x,v,_){let S=Me("wa-select",{size:"small",value:x||at});v&&S.append(Me("wa-option",{value:at},typeof v=="string"?v:"Same as body text"));let C=t.fonts.some(T=>T.fonts.includes(x??""));x&&!C&&S.append(Me("wa-option",{value:x},x));for(let T of t.fonts){S.append(R("small",{},T.label));for(let P of T.fonts)S.append(Me("wa-option",{value:P},P))}return S.value=x||at,S.addEventListener("change",()=>_(S.value===at?"":S.value)),S}let $=!1;function k(){if($)return;$=!0;let x=t.fonts.flatMap(S=>S.fonts),v=[...new Set(x.join(""))].join(""),_=document.createElement("link");_.rel="stylesheet",_.href=`https://fonts.googleapis.com/css2?${x.map(S=>`family=${encodeURIComponent(S).replace(/%20/g,"+")}`).join("&")}&text=${encodeURIComponent(v)}&display=swap`,document.head.append(_)}function O(x,v,_){let S=R("div",{class:"tune-words",role:"toolbar","aria-label":"Words"}),C=Me("wa-select",{size:"small",value:x.font||at,class:"tune-words-font","aria-label":"Font"});C.append(Me("wa-option",{value:at},"The layout's font"));for(let Y of t.fonts){C.append(R("small",{},Y.label));for(let q of Y.fonts){let fe=Me("wa-option",{value:q},q);fe.style.fontFamily=`"${q}", system-ui, sans-serif`,C.append(fe)}}x.font&&!t.fonts.some(Y=>Y.fonts.includes(x.font))&&C.append(Me("wa-option",{value:x.font},x.font)),C.value=x.font||at,x.font&&(C.style.fontFamily=`"${x.font}", system-ui, sans-serif`),C.addEventListener("wa-show",k),C.addEventListener("pointerenter",k,{once:!0}),C.addEventListener("focusin",k,{once:!0}),C.addEventListener("change",()=>_(Y=>Y.font=C.value===at?void 0:C.value,!0)),S.append(C);let T=R("div",{class:"tune-words-strip"}),P=(Y,q,fe,Ne)=>{let we=Me("wa-button",{size:"small",appearance:fe?"accent":"outlined",variant:fe?"brand":"neutral",class:"tune-icon-btn",title:q});return we.setAttribute("aria-pressed",String(fe)),we.append(Me("wa-icon",{name:Y,label:q})),we.addEventListener("click",Ne),we},I=Me("wa-button-group",{label:"Bold, italic, underline"}),M=(x.weight??v.weight)>=600;I.append(P("text-b","Bold",M,()=>_(Y=>Y.weight=M?400:700,!0)),P("text-italic","Italic",x.italic===!0,()=>_(Y=>Y.italic=x.italic?void 0:!0,!0)),P("text-underline","Underline",x.underline===!0,()=>_(Y=>Y.underline=x.underline?void 0:!0,!0))),T.append(I);let E=Me("wa-select",{size:"small",value:x.case??at,class:"tune-words-case","aria-label":"Letters",title:"Letters"});E.append(Me("wa-option",{value:at},"Aa"));for(let[Y,q]of Object.entries(yd))E.append(Me("wa-option",{value:Y},q));E.value=x.case??at,E.addEventListener("change",()=>_(Y=>Y.case=E.value===at?void 0:E.value,!0)),T.append(E);let z=Me("wa-button-group",{label:"Line up"});for(let[Y,q]of[["left","text-align-left"],["center","text-align-center"],["right","text-align-right"],["justify","text-align-justify"]]){let fe=x.align===Y;z.append(P(q,`Line up: ${xd[Y]}`,fe,()=>_(Ne=>Ne.align=fe?void 0:Y,!0)))}T.append(z);let D=x.size??(Math.round(v.size)||16),G=R("span",{class:"tune-words-size",role:"group","aria-label":"Text size"}),N=R("output",{"aria-live":"polite"},`${D} px`);x.size===void 0&&N.classList.add("tune-unset-out");let Z=Y=>_(q=>q.size=Math.min(lr[1],Math.max(lr[0],D+Y)),!0);if(G.append(Vp("minus","Smaller text",D<=lr[0],()=>Z(-1)),N,Vp("plus","Bigger text",D>=lr[1],()=>Z(1))),T.append(G),S.append(T),x.size!==void 0||x.font||x.weight!==void 0||x.italic!==void 0||x.underline!==void 0||x.case||x.align){let Y=R("button",{type:"button",class:"tune-link"},"Words back to the layout's own");Y.addEventListener("click",()=>_(q=>{for(let fe of["size","font","weight","italic","underline","case","align"])delete q[fe]},!0)),S.append(Y)}return S}function A(x,v){let _=R("section",{class:"tune-inspect","aria-label":"The element you picked"}),S=_,C={layout:R("div",{class:"tune-inspect-pane",role:"tabpanel",id:"tune-pane-layout"}),style:R("div",{class:"tune-inspect-pane",role:"tabpanel",id:"tune-pane-style"})},T=n.has("insp-tab:style")||v.phone&&!n.has("insp-tab:layout")?"style":"layout",P=(g,w,F=C.style)=>{let j=`insp:${g}`,Q=vr("tune-inspect-group",g,n.has(j)||w&&!n.has(`!${j}`),se=>{n.delete(se?`!${j}`:j),n.add(se?j:`!${j}`)});F.append(Q),S=Q},I=R("div",{class:"tune-inspect-head"}),M=v.name.indexOf(": "),E=R("div");E.append(R("h3",{},M>0?v.name.slice(0,M):v.name)),M>0&&E.append(R("p",{class:"tune-note tune-inspect-what"},v.name.slice(M+2))),I.append(E);let z=R("button",{type:"button",class:"pv-btn"},"Done");z.addEventListener("click",()=>t.pick?.(null)),I.append(z),S.append(I);let D=R("div",{class:"tune-inspect-tabs",role:"tablist","aria-label":"Settings for it"});for(let[g,w]of[["layout","Layout"],["style","Style"]]){let F=R("button",{type:"button",role:"tab",id:`tune-tab-${g}`,"aria-controls":`tune-pane-${g}`,"aria-selected":String(g===T)},w);F.tabIndex=g===T?0:-1,F.addEventListener("click",()=>{n.delete("insp-tab:layout"),n.delete("insp-tab:style"),n.add(`insp-tab:${g}`);for(let[j,Q]of Object.entries(C))Q.hidden=j!==g;for(let j of D.querySelectorAll("[role=tab]")){let Q=j===F;j.setAttribute("aria-selected",String(Q)),j.tabIndex=Q?0:-1}}),F.addEventListener("keydown",j=>{if(j.key!=="ArrowLeft"&&j.key!=="ArrowRight")return;let Q=D.querySelector(`[role=tab]:not(#${F.id})`);Q.click(),Q.focus()}),D.append(F)}_.append(D);for(let[g,w]of Object.entries(C))w.setAttribute("aria-labelledby",`tune-tab-${g}`),w.hidden=g!==T,_.append(w);if(S=C.layout,!v.phone&&v.piece){let[g,w,F]=v.piece.split("/"),Q=t.parts.find(se=>se.id===t.spec().parts[g]?.part)?.slots?.[w];if(Q){let se=R("div",{class:"tune-inspect-place"});se.append(R("p",{class:"tune-inspect-sub"},`Where it sits in ${Q.label.replace(/^The /,"the ")}`)),B(se,g,w,Q,F);let he=R("button",{type:"button",class:"tune-link"},`Every piece in ${Q.label.replace(/^The /,"the ")}`);he.addEventListener("click",()=>{let Oe=Bp[g];Oe&&(r=Oe),n.add(`${r}:Layout`),nn(),e.querySelector(".tune-area")?.scrollIntoView({block:"start"})}),se.append(he);let me=t.splitParts?.(v.piece)??[];if(me.length){let Oe=v.piece,Se=R("button",{type:"button",class:"pv-btn"},"Split into pieces");Se.addEventListener("click",()=>t.splitPiece?.(Oe)),se.append(R("p",{class:"tune-note"},`Split it into ${me.join(", ")}, so each moves on its own.`),Se)}C.layout.append(se)}}let G=v.address,N=t.spec().tokens.elements?.[G]??{},Z=t.theme(),Y=t.spec().tokens.themes[Z],q=(g,w=!1)=>t.change(F=>{let j=F.tokens.elements??={},Q=j[G]??={};g(Q);for(let se of Object.keys(Q))Q[se]===void 0&&delete Q[se];Object.keys(Q).length||delete j[G],Object.keys(j).length||delete F.tokens.elements},w),fe=g=>g===""?void 0:g;H(C.layout,"Hide it",wr(!!N.hide,g=>q(w=>w.hide=g||void 0))),v.phone&&C.layout.append(R("p",{class:"tune-note"},"Moving things needs a tablet or computer."));let Ne=(g,w,F,j)=>{let Q=w===void 0?"":typeof w=="string"?w:"own";H(S,g,le([{value:"",label:"The layout's own"},...Object.entries(ci).map(([se,he])=>({value:se,label:he.label})),{value:"own",label:"A color of my own"}],Q,se=>q(he=>{if(se==="own"){let me=/^#[0-9a-f]{6}$/i.test(F)?F.toLowerCase():Y.accent;j(he,{light:me,dark:me})}else j(he,fe(se))},!0))),w&&typeof w!="string"&&H(S,`${g}, ${Z} theme`,Xo({label:g,value:w[Z],palette:U,onInput:se=>q(he=>j(he,{...w,[Z]:se}))}))};P("Colors",!1),Ne("Text color",N.color,v.now.color,(g,w)=>g.color=w),Ne("Fill",N.gradient?void 0:N.background,v.now.background,(g,w)=>{g.background=w,delete g.gradient}),H(S,"Gradient fill",wr(!!N.gradient,g=>q(w=>{g?w.gradient={from:Y.accent,to:Y.surface,angle:135,shape:"linear",stops:[{color:Y.accent,at:0},{color:Y.surface,at:100}]}:delete w.gradient},!0))),N.gradient&&yr(S,N.gradient,(g,w)=>q(F=>g(F.gradient),w),U);let we=R("div",{class:"tune-warnings","aria-live":"polite"});S.append(we),p=()=>{we.textContent="";let g=t.spec(),w=t.theme(),F=Zs(g,G,w,v.seen?.theme===w?v.seen:void 0);if(!F)return;let j=F.ratio.toFixed(2);if(F.ratio>=St){we.append(R("p",{class:"tune-ok"},`Easy to read: ${j} to 1.`));return}we.append(R("p",{class:"tune-warn-head"},`This text may be hard to read: ${j} to 1. Easy reading starts at 4.5 to 1. A fix is recommended, not required.`));let Q=g.tokens.elements?.[G]??{},se=w==="light"?"dark":"light",he=(Xe,ot)=>{let Ft=g.tokens.themes[se]?gr(g,Xe,se):null;return w==="light"?{light:ot,dark:Ft??ot}:{light:Ft??ot,dark:ot}},me=R("div",{class:"tune-choices",role:"group","aria-label":"Ways to make it easier to read"}),Oe=new Set,Se=(Xe,ot,Ft,Fn)=>{if(!ot||Oe.has(Xe+ot+Ft))return;Oe.add(Xe+ot+Ft);let Dn=R("button",{type:"button",class:"tune-choice"}),Vi=R("span",{class:"tune-sample","aria-hidden":"true"},"Aa");Vi.style.color=ot,Vi.style.background=Ft,Dn.append(Vi,R("span",{},Xe)),Dn.addEventListener("click",()=>q(Fn,!0)),me.append(Dn)},De=F.bgs[0],wt=F.bgs.every(Xe=>He(Xe,"#000000")<He(Xe,"#ffffff"));if(F.letters){we.append(R("p",{class:"tune-note"},"The hardest part is the gradient color "+F.fg+". Move that color in Text effects, or keep it as it is."));return}for(let[Xe,ot,Ft]of[["Darker text","#000000",4.5],["Lighter text","#ffffff",4.5],["Extra clear text",wt?"#ffffff":"#000000",7]]){let Fn=$o(F.fg,F.bgs,ot,Ft);Fn&&Se(Xe,Fn,De,Dn=>Dn.color=he(Q.color,Fn))}let Lt=!Q.gradient&&Q.background?gr(g,Q.background,w):null;if(Lt){let Xe=He(F.fg,"#000000")<He(F.fg,"#ffffff"),ot=$o(Lt,[F.fg],Xe?"#ffffff":"#000000");ot&&Se(Xe?"Lighter fill":"Darker fill",F.fg,ot,Ft=>Ft.background=he(Q.background,ot))}me.childElementCount&&(we.append(R("p",{class:"tune-note"},"Pick one, or keep your colors as they are.")),we.append(me))},p(),P("Words",!v.now.pic),C.style.prepend(S),S.append(O(N,v.now,q));let It=(g,w,F,j,Q,se,he)=>{let me=N[w]??Math.min(j,Math.max(F,Math.round(se/Q)*Q)),Oe=H(S,g,Re(F,j,Q,me,he,Se=>{Oe.classList.remove("tune-unset"),q(De=>De[w]=Se)}));if(N[w]===void 0)Oe.classList.add("tune-unset");else{let Se=R("button",{type:"button",class:"tune-link"},"Use the layout's own");Se.addEventListener("click",()=>q(De=>delete De[w],!0)),Oe.append(Se)}},In=vr("tune-inspect-group tune-more","More word settings",n.has("insp:more"),g=>g?n.add("insp:more"):n.delete("insp:more"));S.append(In);let ho=S;S=In,H(S,"Weight",le([{value:"",label:"The layout's own"},...[300,400,500,600,700,800,900].map(g=>({value:String(g),label:If[g]??String(g)}))],N.weight?String(N.weight):"",g=>q(w=>w.weight=g?Number(g):void 0))),It("Letter spacing","spacing",-2,20,.5,v.now.spacing,g=>`${g} px`),It("Line height","lineHeight",.8,3,.05,v.now.lineHeight||1.4,g=>`${g}\xD7`),S=ho;let Qt=vr("tune-inspect-group tune-more","Text effects",n.has("insp:fx")||!!(N.textGradient||N.stroke||N.textShadow),g=>g?n.add("insp:fx"):n.delete("insp:fx"));S.append(Qt),S=Qt,H(S,"Gradient letters",wr(!!N.textGradient,g=>q(w=>{g?w.textGradient={from:Y.accent,to:Y.text,angle:90,shape:"linear",stops:[{color:Y.accent,at:0},{color:Y.text,at:100}]}:delete w.textGradient},!0))),N.textGradient&&(S.append(R("p",{class:"tune-note"},"Check it in both themes. Every color of the gradient has to read well on what sits behind it.")),yr(S,N.textGradient,(g,w)=>q(F=>g(F.textGradient),w),U));let Lo=N.stroke?.width??0;if(H(S,"Outline",Re(0,Ld,.5,Lo,g=>g?`${g} px`:"None",g=>q(w=>{g?w.stroke={width:g,color:w.stroke?.color??"text"}:delete w.stroke},!!g!=!!Lo))),N.stroke&&Ne("Outline color",N.stroke.color,Y.text,(g,w)=>g.stroke={width:g.stroke?.width??1,color:w??"text"}),H(S,"Text shadow",le([{value:"",label:"None"},...Object.entries(Cd).map(([g,w])=>({value:g,label:w}))],N.textShadow??"",g=>q(w=>w.textShadow=fe(g)))),S=ho,v.now.pic){P("Picture",!0),H(S,"Shape",le([{value:"",label:"The layout's own"},...Object.entries(Td).map(([g,w])=>({value:g,label:w}))],N.ratio??"",g=>q(w=>w.ratio=fe(g),!0)));{let g=Math.round(Math.min(cr[1],Math.max(cr[0],v.now.width||200))),w=H(S,"Width",Re(cr[0],cr[1],1,N.width??g,F=>`${F} px`,F=>{w.classList.remove("tune-unset"),q(j=>j.width=F)}));if(N.width===void 0)w.classList.add("tune-unset");else{let F=R("button",{type:"button",class:"tune-link"},"Use the layout's own");F.addEventListener("click",()=>q(j=>delete j.width,!0)),w.append(F)}}H(S,"What stays in view",le([{value:"",label:"The layout's own"},...Object.entries(Rd).map(([g,w])=>({value:g,label:w}))],N.focus??"",g=>q(w=>w.focus=fe(g),!0))),S.append(R("p",{class:"tune-note"},"On phones a picture never runs wider than the screen. Images of any size are trimmed to fit the shape.")),C.style.prepend(S)}P("Shape and box",!1),It("Room at the sides","padX",0,Rs,1,v.now.padX,g=>`${g} px`),It("Room above and below","padY",0,Rs,1,v.now.padY,g=>`${g} px`);let ht=N.border;if(H(S,"Border",le([{value:"",label:"The layout's own"},...Object.entries(kd).map(([g,w])=>({value:g,label:w})),{value:"none",label:"No border"}],ht?ht.width===0?"none":ht.style:"",g=>q(w=>{g?g==="none"?w.border={width:0,style:"solid",color:"border",sides:"all"}:w.border={width:w.border?.width||2,style:g,color:w.border?.color??"border",sides:w.border?.sides??"all"}:delete w.border},!0))),ht&&ht.width>0&&(H(S,"Border width",Re(1,_d,1,ht.width,g=>`${g} px`,g=>q(w=>w.border.width=g))),H(S,"Border on",le(Md.map(g=>({value:g,label:g==="all"?"Every side":`The ${g} only`})),ht.sides,g=>q(w=>w.border.sides=g))),Ne("Border color",ht.color,Y.border,(g,w)=>g.border.color=w??"border")),It("Corners","radius",0,Od,1,v.now.radius,g=>`${g} px`),H(S,"Edge shape",le([{value:"",label:"Straight (the layout's own)"},...Object.entries(Ed).map(([g,w])=>({value:g,label:w}))],N.edge?.shape??"",g=>q(w=>{g?w.edge={shape:g,side:w.edge?.side??"bottom",size:w.edge?.size??12}:delete w.edge},!0))),N.edge){let g=N.edge;H(S,"Shaped side",le(Object.entries($d).map(([w,F])=>({value:w,label:F})),g.side,w=>q(F=>F.edge={...g,side:w}))),H(S,"Edge size",Re(Ts[0],Ts[1],1,g.size,w=>`${w} px`,w=>q(F=>F.edge={...F.edge,size:w}))),S.append(R("p",{class:"tune-note"},"The shape trims the box's own edge, its shadow included. Room for it is added inside, so the words stay clear."))}H(S,"Texture",le([{value:"",label:"None"},...Object.entries(Ad).map(([g,w])=>({value:g,label:w}))],N.texture?.kind??"",g=>q(w=>{g?w.texture={kind:g,strength:w.texture?.strength??.12}:delete w.texture},!0))),N.texture&&H(S,"Texture strength",Re(3,50,1,Math.round(N.texture.strength*100),g=>`${g} %`,g=>q(w=>w.texture={...w.texture,strength:g/100}))),H(S,"Shadow",le([{value:"",label:"The layout's own"},...Object.entries(Sd).map(([g,w])=>({value:g,label:w}))],N.shadow??"",g=>q(w=>w.shadow=fe(g))));{let g=H(S,"How solid",Re(10,100,5,Math.round((N.opacity??(v.now.opacity||1))*100),w=>`${w} %`,w=>{g.classList.remove("tune-unset"),q(F=>F.opacity=w/100)}));N.opacity===void 0&&g.classList.add("tune-unset")}let rn=R("div",{class:"tune-inspect-foot"});v.parents.length&&H(rn,"Pick the box around it",le([{value:"",label:"Choose a bigger box\u2026"},...v.parents.map(g=>({value:g.address,label:g.name}))],"",g=>g&&t.pick?.(g))),C.layout.append(rn),_.append(R("p",{class:"tune-note"},"Settings here apply everywhere this shows, like every post's date."));let Eo=R("button",{type:"button",class:"pv-btn tune-fix"},"Use the layout's own look for this element");Eo.disabled=!t.spec().tokens.elements?.[G],Eo.addEventListener("click",()=>t.change(g=>{delete g.tokens.elements?.[G],g.tokens.elements&&!Object.keys(g.tokens.elements).length&&delete g.tokens.elements},!0)),_.append(Eo),x.append(_)}function L(x,v,_,S){let C=[],T=Xs.filter(([Z])=>Z===x).map(([,Z])=>Z),P=T.map(Z=>v[Z]),I=v[S[0]??T[0]],M=(Z,Y,q,fe,Ne)=>{!q||C.some(we=>we.role===Y&&we.color===q)||C.push({label:Z,role:Y,color:q,fg:fe,bg:Ne})},E=_t[x].toLowerCase(),z=$o(v[x],P,"#000000"),D=$o(v[x],P,"#ffffff");M(`Darker ${E}`,x,z,z??"",I),M(`Lighter ${E}`,x,D,D??"",I);let G=P.every(Z=>He(Z,"#000000")<He(Z,"#ffffff")),N=$o(v[x],P,G?"#ffffff":"#000000",7);M(`Extra clear ${E}`,x,N,N??"",I);for(let Z of S){if(Z==="panel"||Z==="card"||!_[Z])continue;let Y=He(v[x],"#000000")<He(v[x],"#ffffff"),q=$o(_[Z],[v[x]],Y?"#ffffff":"#000000");M(`${Y?"Lighter":"Darker"} ${_t[Z].toLowerCase()}`,Z,q,v[x],q??"")}return C}function K(){let x=t.spec(),v=t.theme();if(p?.(),d){d.textContent="";let _=Pp(x).filter(S=>S.message.startsWith(`${v} theme`));if(!_.length)h=null,d.append(R("p",{class:"tune-ok"},"All text is easy to read on its background."));else{d.append(R("p",{class:"tune-warn-head"},"Some text may be hard to read. A fix is recommended, not required. You confirm your choice once at checkout."));let S=R("ul",{class:"tune-warn"}),C=br(x,v),T=x.tokens.themes[v],P=new Map;for(let I of _){let M=I.message.match(/: (\w+) on (\w+) is ([\d.]+):1/);if(M&&M[1]in _t){let E=M[1];P.set(E,[...P.get(E)??[],M[2]]),S.append(R("li",{},`${_t[E]} on ${_t[M[2]].toLowerCase()}: ${M[3]} to 1. Easy reading starts at 4.5 to 1.`))}else if(M=I.message.match(/element (\S+) text on its fill is ([\d.]+):1/)){let E=M[1],z=R("li",{},`Text you styled yourself, on its fill: ${M[2]} to 1. `);if(t.pick){let D=R("button",{type:"button",class:"tune-link"},"Show it");D.addEventListener("click",()=>t.pick?.(E)),z.append(D)}S.append(z)}else S.append(R("li",{},I.message.replace(/^\w+ theme: /,"")))}d.append(S),h&&!P.has(h)&&(h=null);for(let[I,M]of P){let E=R("button",{type:"button",class:"pv-btn tune-fix","aria-expanded":String(h===I)},`Fix ${_t[I].toLowerCase()}`);E.addEventListener("click",()=>{h=h===I?null:I,K()}),d.append(E)}if(h){let I=h,M=R("div",{class:"tune-choices",role:"group","aria-label":`Ways to fix ${_t[I].toLowerCase()}`});M.append(R("p",{class:"tune-note"},"Pick one, or keep your colors as they are."));for(let z of L(I,C,T,P.get(I))){let D=R("button",{type:"button",class:"tune-choice"}),G=R("span",{class:"tune-sample","aria-hidden":"true"},"Aa");G.style.color=z.fg,G.style.background=z.bg,D.append(G,R("span",{},z.label)),D.addEventListener("click",()=>{h=null,t.change(N=>{N.tokens.themes[v][z.role]=z.color},!0)}),M.append(D)}let E=R("button",{type:"button",class:"pv-btn"},"Keep my colors");E.addEventListener("click",()=>{h=null,K()}),M.append(E),d.append(M)}}}if(u){let _=zp(x);u.textContent=_.length?"The smallest text would fall under 12px. Raise the text size or lower the step between sizes.":"",u.hidden=!_.length}}let X;function ne(x,v){let S=t.spec().parts[v],C="navigation.none",T=R("div",{class:"tune-part"});if(v==="navigation"&&t.parts.some(M=>M.id===C)){let M=S.part===C,E=R("label",{class:"tune-check"});E.append(wr(M,z=>t.change(D=>{if(z){X=D.parts.navigation;let G=D.parts.navigation.modifiers.phonebar;D.parts.navigation={part:C,modifiers:G===void 0?{}:{phonebar:G}}}else D.parts.navigation=X??{part:"navigation.foundation",modifiers:{}}},!0)),document.createTextNode("No navigation bar (keeps a small line of account links)")),T.append(E)}let P=t.parts.filter(M=>M.section===v&&M.id!==C);S.part!==C&&H(T,Ys[v],le(P.map(M=>({value:M.id,label:M.name})),S.part,M=>t.change(E=>{let z=t.parts.find(fe=>fe.id===M)?.modifiers??{},D=Object.fromEntries(Object.entries(E.parts[v].modifiers).filter(([fe,Ne])=>z[fe]?.values.includes(Ne))),G=E.parts[v].part;E.parts[v]={part:M,modifiers:D};let N=E.layout?.boxes??{},Z=`slot:${G}/`,Y=t.lib.parts[M]?.slots??{},q=[];for(let fe of Object.keys(N)){let Ne=fe.startsWith(Z)?fe.slice(Z.length):null;Ne===null||!(Ne in Y)||(N[Kt(M,Ne)]=N[fe],q.push(Kt(M,Ne)))}if(hi(E),q.length&&mi(E,t.lib).length)for(let fe of q)delete E.layout?.boxes[fe];E.layout&&!Object.keys(E.layout.boxes).length&&delete E.layout},!0)));let I=t.parts.find(M=>M.id===S.part);for(let[M,E]of Object.entries(I?.modifiers??{})){let z=S.modifiers[M]??E.default;H(T,E.label,le(E.values.map(D=>({value:String(D),label:Hf[String(D)]??$i(D)})),String(z),D=>t.change(G=>{let N=E.values.find(Z=>String(Z)===D);G.parts[v].modifiers[M]=N}))).classList.add("tune-sub")}for(let[M,E]of Object.entries(I?.slots??{}))B(T,v,M,E);x.append(T)}function B(x,v,_,S,C){Ap(x,C!==void 0?{section:v,slot:_,id:C}:{section:v,slot:_},{spec:t.spec,dispatch:P=>t.dispatch(P)},t.lib,{label:S.label,...S.facts?{facts:S.facts}:{},shade:P=>t.change(I=>{let M=I.tokens.elements??={};M[P]={...M[P],background:"surface",padX:8,padY:4,radius:4}}),shaded:P=>!!t.spec().tokens.elements?.[P]?.background})}function U(){let x=t.spec().tokens.themes[t.theme()];return x?[...Np,...Hp].flatMap(v=>x[v]?[{label:_t[v],hex:x[v]}]:[]):[]}function W(x){let v=t.spec().tokens.toggle??{spot:"corner",look:"icon"},_=(S,C=!1)=>t.change(T=>S(T.tokens.toggle??={spot:"corner",look:"icon"}),C);if(H(x,"Toggle sits",le([{value:"corner",label:"Floating in the corner"},{value:"nav",label:"In the navigation"},{value:"header",label:"In the header"},{value:"footer",label:"At the bottom of the page"}],v.spot,S=>_(C=>C.spot=S))).classList.add("tune-sub"),H(x,"Toggle shows",le([{value:"icon",label:"Moon and sun"},{value:"words",label:"Words (Dark, Light)"},{value:"both",label:"Moon and sun with words"},{value:"custom",label:"My own emoji, word or image"}],v.look,S=>_(C=>C.look=S,!0))).classList.add("tune-sub"),v.look==="custom"){let S="An emoji, a word up to 12 letters, or an image address that starts with https://",C=R("p",{class:"tune-note"},S);for(let[T,P]of[["light","Shown in light theme"],["dark","Shown in dark theme"]]){let I=R("input",{type:"text",maxlength:"300",spellcheck:"false",placeholder:T==="light"?"\u{1F319}":"\u2600\uFE0F"});I.value=v.custom?.[T]??"",I.addEventListener("change",()=>{let M=I.value.trim();if(M&&!cd(M)){C.textContent="That won't work. Use an emoji, a short word with no quotes or brackets, or an https:// image address.";return}C.textContent=S,_(E=>{E.custom??={},M?E.custom[T]=M:delete E.custom[T]})}),H(x,P,I).classList.add("tune-sub")}x.append(C)}x.append(R("p",{class:"tune-note"},"When the spot you pick isn't on screen (some headers hide on phones), the toggle floats in the corner instead."))}function Ce(x,v){if(c.matches)return;let _=b(x,"Layout","A layout change after purchase carries a small fee. Everything else here is free to change.");for(let S of v)ne(_,S)}function Ae(x,v,_){let S=t.spec().tokens.typography,C=b(x,"Fonts","Give these spots a font of their own. The skin's main fonts are under Whole skin.",_);for(let T of v)H(C,Yc[T],m(S.spotFonts?.[T],"Keep the skin's font",P=>t.change(I=>{let M=I.tokens.typography,E={...M.spotFonts??{}};P?E[T]=P:delete E[T],Object.keys(E).length?M.spotFonts=E:delete M.spotFonts})))}function ce(x,v){let _=t.spec().tokens.shape,S=b(x,"Corners","Each corner starts at the skin's roundness (Whole skin, Shape). A corner shows only where the box has a background or border.");for(let C of v){S.append(R("p",{class:"tune-sub-head"},Qc[C]));let T=_.corners?.[C]??{},P=R("button",{type:"button",class:"pv-btn tune-fix"},"Use the skin's corners");for(let I of ni){let M=H(S,ed[I],Re(0,td,1,T[I]??_.radiusPx,E=>`${E}px`,E=>t.change(z=>{let D=z.tokens.shape.corners??={};(D[C]??={})[I]=E})));M.classList.add("tune-corner"),T[I]===void 0&&M.classList.add("tune-unset"),M.querySelector(".tune-slider").addEventListener("input",()=>{M.classList.remove("tune-unset"),P.disabled=!1})}P.disabled=!_.corners?.[C],P.addEventListener("click",()=>t.change(I=>{let M=I.tokens.shape.corners;M&&(delete M[C],Object.keys(M).length||delete I.tokens.shape.corners)},!0)),S.append(P)}}function de(x,v,_){let S=t.spec(),C=b(x,v==="small"?"Small pictures":od[v],`Anything left on "The layout's own" keeps the layout's look. Size stays with the layout.`,_),T=S.tokens.avatars?.[v]??{},P=(E,z)=>t.change(D=>{let G=D.tokens.avatars??={},N=G[v]??={};z?N[E]=z:delete N[E],Object.keys(N).length||delete G[v],Object.keys(G).length||delete D.tokens.avatars},!0),I=E=>[{value:"",label:"The layout's own"},...Object.entries(E).map(([z,D])=>({value:z,label:D}))];H(C,"Shape",le(I(nd),T.shape??"",E=>P("shape",E))),H(C,"Frame",le(I(rd),T.frame??"",E=>P("frame",E))),H(C,"Frame color",le(I(id),T.frameColor??"",E=>P("frameColor",E))),H(C,"Keep in view",le(I(sd),T.focus??"",E=>P("focus",E)));let M=R("button",{type:"button",class:"pv-btn tune-fix"},"Use the layout's own look here");M.disabled=!S.tokens.avatars?.[v],M.addEventListener("click",()=>t.change(E=>{E.tokens.avatars&&(delete E.tokens.avatars[v],Object.keys(E.tokens.avatars).length||delete E.tokens.avatars)},!0)),C.append(M)}function Te(x,v){let _=t.spec(),S=wd[v];if(!S.parts.includes(_.parts[S.section].part))return;let C=b(x,gd[v],v==="header"?"What fills the header's box. A header photo still sits on top.":"The big picture behind the framed portrait. The framed portrait stays as it is."),T=_.tokens.covers?.[v],P=_.tokens.themes[_.tokens.themes.light?"light":"dark"],I=v==="header"?vd:[...fd],M=(E,z=!1)=>t.change(D=>E(D.tokens.covers[v]),z);if(H(C,"Fill",le([{value:"",label:"The layout's own"},...I.map(E=>({value:E,label:bd[E]}))],T?.fill??"",E=>t.change(z=>{let D=z.tokens.covers??={};if(!E)delete D[v];else{let G=D[v]??{fill:E};G.fill=E,E==="color"&&(G.color??=P.accent),E==="gradient"&&(G.gradient??={from:P.accent,to:P.background,angle:180,shape:"linear",stops:[{color:P.accent,at:0},{color:P.background,at:100}]}),D[v]=G}Object.keys(D).length||delete z.tokens.covers},!0))),!!T){if(T.fill==="image"){let E=R("input",{type:"text",inputmode:"url",placeholder:"https://",spellcheck:"false"});E.value=T.image??"";let z="Upload it to your board's File Manager, then paste its address.",D=R("p",{class:"tune-note"},z);E.addEventListener("change",()=>{let G=E.value.trim();if(G&&!/^https:\/\/[^\s"'<>()]+$/.test(G))return void(D.textContent="That address won't work. It must start with https:// and have no spaces, quotes or brackets.");D.textContent=z,M(N=>{G?N.image=G:delete N.image},!0)}),H(C,"Picture address",E),C.append(D)}if(T.fill==="field"&&C.append(R("p",{class:"tune-note"},"Each character pastes a picture address into a profile field. Pick that field under Whole skin, Custom profile fields. A blank field shows the blurred portrait.")),T.fill==="group"&&C.append(R("p",{class:"tune-note"},"Uses the colors under Whole skin, Member group colors. A group with no color there uses the text color.")),T.fill==="color"&&H(C,"Color",Xo({label:"Cover color",value:T.color??P.accent,palette:U,onInput:E=>M(z=>z.color=E)})),T.fill==="gradient"&&T.gradient&&yr(C,T.gradient,(E,z)=>M(D=>E(D.gradient),z),U),T.fill==="blur"||T.fill==="field"||T.fill==="image"){let E=T.blur??(T.fill==="image"?0:24);H(C,"Blur",Re(0,40,1,E,z=>z?`${z}px`:"Sharp",z=>M(D=>D.blur=z)))}}}let ut={header:"Under the header",headings:"Under headings",posts:"Between posts",marks:"Marks before headings"};function be(x,v,_,S="Ornaments"){let C=t.spec().tokens.ornament,T=b(x,S,"");if(C.family==="none"){T.append(R("p",{class:"tune-note"},"Pick an ornament style under Whole skin first."));return}let P=C.places??mr(C),I=E=>t.change(z=>{let D=structuredClone(z.tokens.ornament.places??mr(z.tokens.ornament));E(D),z.tokens.ornament.places=D}),M=(E,z,D)=>{let G=R("label",{class:"tune-check"});G.append(wr(z,D),document.createTextNode(E)),T.append(G)};for(let E of v)M(ut[E],P[E],z=>I(D=>D[E]=z));for(let E of _)M(`Corners on ${Nf[E].toLowerCase()}`,P.corners.includes(E),z=>I(D=>{D.corners=z?[...new Set([...D.corners,E])]:D.corners.filter(G=>G!==E)}))}function Be(x){let v=t.spec(),_=t.theme(),S=b(x,"Board name","Your own words."),C=R("input",{type:"text",maxlength:"80"});C.value=v.board.name,C.addEventListener("input",()=>t.change(g=>g.board.name=C.value.trim()||"Your Board")),H(S,"Name",C);let T=R("input",{type:"text",maxlength:"160"});T.value=v.board.tagline,T.addEventListener("input",()=>t.change(g=>g.board.tagline=T.value.trim())),H(S,"Tagline",T);let P=b(x,"Themes","Both gives visitors a light and dark toggle. A visitor's own pick wins over the first theme."),I=v.tokens.themes,M=I.light&&I.dark?"both":I.light?"light":"dark";H(P,"This skin has",le([{value:"both",label:"Light and dark, with a toggle"},{value:"light",label:"Light only"},{value:"dark",label:"Dark only"}],M,g=>t.change(w=>{let F=w.tokens.themes;for(let j of["light","dark"]){let Q=j==="light"?"dark":"light",se=g==="both"||g===j;se&&!F[j]&&(F[j]=o[j]??Dp(F[Q],j)),!se&&F[j]&&(o[j]=F[j],delete F[j])}F[F.defaultTheme]||(F.defaultTheme=F.light?"light":"dark")},!0))),M==="both"&&(H(P,"First theme",le([{value:"light",label:"Light"},{value:"dark",label:"Dark"}],I.defaultTheme,g=>t.change(w=>w.tokens.themes.defaultTheme=g))),W(P)),P.append(R("p",{class:"tune-note"},"A new theme starts from your other theme's colors, flipped. Tune it under Colors."));let E=b(x,`Colors (${_} theme)`,"Switch the view to Light or Dark to edit that theme."),z=v.tokens.themes[_],D=R("div",{class:"tune-colors"});for(let g of[...Np,...Hp.filter(w=>z[w])]){let w=Df[g],F=Xo({label:_t[g],value:z[g],onInput:j=>t.change(Q=>Q.tokens.themes[_][g]=j),onOpen:()=>t.showColor?.(t.spec().tokens.themes[_][g],Bf[g]??"fill"),palette:U,against:()=>{let j=w&&t.spec().tokens.themes[_]?.[w];return j?{label:_t[w].toLowerCase(),hex:j}:void 0}});H(D,_t[g],F)}E.append(D),d=R("div",{class:"tune-warnings","aria-live":"polite"}),E.append(d);let G={1:"Validating",2:"Guests",3:"Members",4:"Admin",5:"Banned"},N={};try{let g=JSON.parse(localStorage.getItem("musewith-brief")??"{}");for(let w of g.board?.groups??[])Number.isInteger(w.id)&&w.id>0&&w.id<1e3&&(N[String(w.id)]=typeof w.name=="string"?w.name.slice(0,40):"")}catch{}let Z=b(x,`Member group colors (${_} theme)`,"Names of members in a group show in its color. Use the group numbers from your Admin CP.");for(let[g,w]of Object.entries(v.tokens.groupColors).sort((F,j)=>Number(F[0])-Number(j[0]))){let F=Xo({label:`Group ${g}`,value:typeof w=="string"?w:w[_],onInput:he=>t.change(me=>{let Oe=me.tokens.groupColors[g],Se=typeof Oe=="string"?{light:Oe,dark:Oe}:{...Oe};Se[_]=he,me.tokens.groupColors[g]=Se}),onOpen:()=>{let he=t.spec().tokens.groupColors[g];he&&t.showColor?.(typeof he=="string"?he:he[_],"text")},palette:U,against:()=>({label:"panels",hex:t.spec().tokens.themes[_].surface})}),j=N[g]||G[g],Q=H(Z,j?`Group ${g} (${j})`:`Group ${g}`,F),se=R("button",{type:"button",class:"pv-btn tune-small","aria-label":`Remove group ${g}`},"Remove");se.addEventListener("click",()=>t.change(he=>delete he.tokens.groupColors[g],!0)),Q.classList.add("tune-gc"),Q.append(se)}let Y=R("div",{class:"tune-row tune-add"}),q=R("input",{type:"number",min:"1",max:"999",step:"1",placeholder:"Group number","aria-label":"Group number"}),fe=R("button",{type:"button",class:"pv-btn"},"Add a group");fe.addEventListener("click",()=>{let g=String(Math.trunc(Number(q.value)));if(!/^[1-9]\d{0,2}$/.test(g)||g in v.tokens.groupColors)return;let w=v.tokens.themes[_].link;t.change(F=>F.tokens.groupColors[g]=w,!0)}),Y.append(q,fe),Z.append(Y);let Ne=Object.keys(N).filter(g=>!(g in v.tokens.groupColors));if(Ne.length){let g=R("div",{class:"tune-row tune-add"});g.append(R("span",{class:"tune-note"},"From your brief:"));for(let w of Ne){let F=R("button",{type:"button",class:"pv-btn"},N[w]?`Add ${N[w]} (${w})`:`Add group ${w}`);F.addEventListener("click",()=>t.change(j=>j.tokens.groupColors[w]=v.tokens.themes[_].link,!0)),g.append(F)}Z.append(g)}let we=b(x,"Background and panels",`What sits behind the page. The photo is shared by both themes. Gradients and panels are set for the ${_} theme.`),It=hr(v);if(H(we,"Behind the page",le([{value:"photo",label:"A photo"},{value:"gradient",label:"A gradient"},{value:"plain",label:"Plain color"}],It,g=>t.change(w=>{let F=w.tokens.backdrop??={kind:"plain"};if(F.kind=g,g==="gradient"&&!F.gradient){let j=Q=>{let se=w.tokens.themes[Q]??w.tokens.themes[Q==="light"?"dark":"light"];return{from:se.background,to:se.surfaceAlt,angle:180,shape:"linear"}};F.gradient={light:j("light"),dark:j("dark")}}},!0))),It==="photo"||It==="plain"&&v.tokens.backdrop?.kind!=="plain"){let g=R("input",{type:"text",inputmode:"url",placeholder:"https://",spellcheck:"false"});g.value=v.images.background?.startsWith("blob:")?"":v.images.background??"";let w="Upload it to your board's File Manager, then paste its address.",F=R("p",{class:"tune-note"},w);g.addEventListener("change",()=>{let he=g.value.trim();if(he&&!/^https:\/\/[^\s"'<>()]+$/.test(he)){F.textContent="That address won't work. It must start with https:// and have no spaces, quotes or brackets.";return}F.textContent=w,t.change(me=>{he?me.images.background=he:delete me.images.background,me.tokens.backdrop&&(me.tokens.backdrop.kind="photo")},!0)}),H(we,"Background photo",g),we.append(F);let j=R("input",{type:"file",accept:"image/png, image/jpeg, image/webp, image/gif",class:"tune-file"});j.addEventListener("change",()=>{let he=j.files?.[0];he&&t.change(me=>{me.images.background?.startsWith("blob:")&&URL.revokeObjectURL(me.images.background),me.images.background=URL.createObjectURL(he),me.tokens.backdrop&&(me.tokens.backdrop.kind="photo")},!0)});let Q=R("label",{class:"pv-btn tune-file-btn"},"Try a picture from this device");Q.append(j);let se=R("div",{class:"tune-row"});if(se.append(Q),we.append(se),v.images.background?.startsWith("blob:")&&we.append(R("p",{class:"tune-note"},"Showing a picture from this device, in this preview only. For your skin, upload it to your board's File Manager and paste its address above.")),v.images.background){let he=v.tokens.backgroundDim[_];H(we,"Photo brightness",Re(.1,1.5,.05,he.brightness,Se=>`${Math.round(Se*100)}%`,Se=>t.change(De=>De.tokens.backgroundDim[_].brightness=Se))),H(we,"Photo color",Re(0,2,.05,he.saturation,Se=>Se===0?"Gray":`${Math.round(Se*100)}%`,Se=>t.change(De=>De.tokens.backgroundDim[_].saturation=Se)));let me=v.tokens.backdrop?.overlay?.[_],Oe=v.tokens.themes[_];if(H(we,`Over the photo (${_} theme)`,le([{value:"none",label:"Nothing"},{value:"color",label:"A color"},{value:"gradient",label:"A gradient"}],me?me.gradient?"gradient":"color":"none",Se=>t.change(De=>{let wt=De.tokens.backdrop??={kind:"photo"},Lt=wt.overlay??={};if(Se==="none")delete Lt[_];else{let Xe=Lt[_]??{color:Oe.background,strength:.4};Se==="gradient"?Xe.gradient??={from:Oe.background,to:Oe.text,angle:180,shape:"linear",stops:[{color:Oe.background,at:0},{color:Oe.text,at:100}]}:delete Xe.gradient,Lt[_]=Xe}Object.keys(Lt).length||delete wt.overlay},!0))),me){let Se=(De,wt=!1)=>t.change(Lt=>De(Lt.tokens.backdrop.overlay[_]),wt);me.gradient?yr(we,me.gradient,(De,wt)=>Se(Lt=>De(Lt.gradient),wt),U):H(we,"Overlay color",Xo({label:"Overlay color",value:me.color,palette:U,onInput:De=>Se(wt=>wt.color=De)})),H(we,"How strongly it covers the photo",Re(0,1,.05,me.strength,De=>`${Math.round(De*100)}%`,De=>Se(wt=>wt.strength=De)))}}}It==="gradient"&&yr(we,v.tokens.backdrop.gradient[_],(g,w)=>t.change(F=>g(F.tokens.backdrop.gradient[_]),w),U);let In=v.tokens.panelOpacity[_];H(we,"Cards",Re(0,1,.05,In.card,g=>`${Math.round(g*100)}% solid`,g=>t.change(w=>w.tokens.panelOpacity[_].card=g))),H(we,"Large panels",Re(0,1,.05,In.panel,g=>`${Math.round(g*100)}% solid`,g=>t.change(w=>w.tokens.panelOpacity[_].panel=g))),we.append(R("p",{class:"tune-note"},"Below 100% the background shows through. Readability tips under Colors update as you go."));let ho=v.tokens.typography,Qt=b(x,"Fonts and sizes","Each area can also give single spots a font of their own.");H(Qt,"Headings",m(ho.headingFont,!1,g=>t.change(w=>w.tokens.typography.headingFont=g))),H(Qt,"Body text",m(ho.bodyFont,!1,g=>t.change(w=>w.tokens.typography.bodyFont=g))),H(Qt,"Labels and buttons",m(ho.labelFont,!0,g=>t.change(w=>{g?w.tokens.typography.labelFont=g:delete w.tokens.typography.labelFont}))),H(Qt,"Text size",Re(13,20,.5,ho.baseSizePx,g=>`${g}px`,g=>t.change(w=>w.tokens.typography.baseSizePx=g))),H(Qt,"Step between sizes",Re(1.1,1.4,.01,ho.scaleRatio,g=>g.toFixed(2),g=>t.change(w=>w.tokens.typography.scaleRatio=g))),u=R("p",{class:"tune-warn-head",role:"status"}),Qt.append(u);let Lo=v.tokens.shape,ht=b(x,"Shape and spacing","Each area can also shape the corners of its own boxes.");H(ht,"Corner roundness",Re(0,32,1,Lo.radiusPx,g=>`${g}px`,g=>t.change(w=>w.tokens.shape.radiusPx=g))),H(ht,"Border width",Re(0,4,.5,Lo.borderWidthPx,g=>`${g}px`,g=>t.change(w=>w.tokens.shape.borderWidthPx=g))),H(ht,"Shadows",le(["none","soft","strong"].map(g=>({value:g,label:$i(g)})),Lo.shadow,g=>t.change(w=>w.tokens.shape.shadow=g))),H(ht,"Spacing",le([{value:"compact",label:"Compact"},{value:"cozy",label:"Cozy"},{value:"spacious",label:"Spacious"}],Lo.density,g=>t.change(w=>w.tokens.shape.density=g)));let rn=v.tokens.ornament,Eo=b(x,"Ornaments","Each design is drawn from our own shape rules, never by AI. Each area picks where its ornaments show.");if(H(Eo,"Style",le(Us.map(g=>({value:g,label:g==="deco"?"Art Deco":$i(g)})),rn.family,g=>t.change(w=>{w.tokens.ornament.family=g,g!=="none"&&w.tokens.ornament.amount<=0&&!w.tokens.ornament.places&&(w.tokens.ornament.amount=.3)},!0))),rn.family!=="none"){H(Eo,"Detail",Re(0,1,.05,rn.ornate??.5,F=>F<.34?"Plain":F<.67?"Medium":"Ornate",F=>t.change(j=>j.tokens.ornament.ornate=F)));let g=R("button",{type:"button",class:"pv-btn"},"Try another design");g.addEventListener("click",()=>t.change(F=>F.tokens.ornament.seed=(F.tokens.ornament.seed+1+Math.floor(Math.random()*997))%1e5));let w=R("div",{class:"tune-row"});w.append(g),Eo.append(w)}be(x,["headings","marks"],[],"Ornaments on every heading"),Je(x),on(x)}function Je(x){let v=Object.entries(t.fieldRoles?.()??{}).filter(([M])=>!M.startsWith("field_"));if(!v.length)return;let _=t.spec(),S=Tp(),C=b(x,"Custom profile fields","Pick the field from your board that fills each spot. A spot set to Not on my board stays out of the skin. The preview shows sample answers, so it looks the same whatever number you pick."),T=(M,E)=>t.change(z=>{E?z.fields[M]=E:delete z.fields[M]},!0);if(S.length){let M=R("button",{type:"button",class:"pv-btn"},"Match my fields by name"),E=R("p",{class:"tune-note",role:"status"});M.addEventListener("click",()=>{let D=Mp(Object.fromEntries(v),S);t.change(G=>{for(let[N]of v)delete G.fields[N];Object.assign(G.fields,D)},!0),E.textContent=`Matched ${Object.keys(D).length} of ${v.length} spots. Check each one below.`});let z=R("div",{class:"tune-row"});z.append(M),C.append(z,E)}else{let M=R("p",{class:"tune-note"}),E=R("a",{href:"/skin-builder/brief/"},"your brief");M.append("List your board's fields in ",E," to pick them by name. Or type each field's number from your Admin CP."),C.append(M)}for(let[M,E]of v){let z=_.fields[M],D;if(S.length){let N=[{value:"",label:"Not on my board"},...S.map(Z=>({value:String(Z.id),label:Z.name?`Field ${Z.id}: ${Z.name}`:`Field ${Z.id}`}))];z&&!S.some(Z=>Z.id===z)&&N.push({value:String(z),label:`Field ${z}`}),D=le(N,z?String(z):"",Z=>T(M,Z?Number(Z):null))}else{let N=R("input",{type:"number",min:"1",max:"999",step:"1",inputmode:"numeric",placeholder:"Not on my board"});N.value=z?String(z):"",N.addEventListener("change",()=>{let Z=Math.trunc(Number(N.value));T(M,N.value.trim()&&Z>=1&&Z<=999?Z:null)}),D=N}let G=H(C,Si(E.label),D);E.label!==Si(E.label)&&(G.title=E.label)}let P=R("button",{type:"button",class:"pv-btn"},"Download field sheet");P.addEventListener("click",()=>{let M=t.spec(),E=_p(M.skinName,Rp(t.fieldRoles?.()??{},M.fields)),z=R("a",{href:URL.createObjectURL(new Blob([E],{type:"text/html"})),download:`${M.skinName.replace(/[^\w -]+/g,"").trim()||"skin"} field sheet.html`});document.body.append(z),z.click(),z.remove(),setTimeout(()=>URL.revokeObjectURL(z.href),1e3)});let I=R("div",{class:"tune-row"});I.append(P),C.append(I)}function on(x){let v=t.spec().tokens.buttons??{},_=b(x,"Buttons","Each button can show its words, an emoji, or both. Paste or type any emoji. Emoji-only buttons keep their words for screen readers."),S=(C,T,P=!1)=>t.change(I=>{let M=I.tokens.buttons??={},E=M[C]??{show:"words"};T(E),E.show==="words"&&!E.words&&!E.emoji?delete M[C]:M[C]=E,Object.keys(M).length||delete I.tokens.buttons},P);for(let[C,T]of[["large","Topic and forum buttons"],["small","Post buttons"]]){_.append(R("p",{class:"tune-subhead"},T));for(let P of ri.filter(I=>jo[I].size===C)){let I=v[P],M=jo[P].label;H(_,M,le(Object.keys(As).map(z=>({value:z,label:As[z]})),I?.show??"words",z=>S(P,D=>D.show=z,!0)));let E=I?.show??"words";if(E!=="emoji"){let z=R("input",{type:"text",maxlength:String(dd),placeholder:M});z.value=I?.words??"",z.addEventListener("change",()=>{let D=z.value.trim().replace(/[<>]/g,"");z.value=D,S(P,G=>{D&&D!==M?G.words=D:delete G.words})}),H(_,"Words",z).classList.add("tune-sub")}if(E!=="words"){let z=R("p",{class:"tune-note"}),D=R("input",{type:"text",maxlength:"12",spellcheck:"false"});D.value=I?.emoji??"",D.addEventListener("change",()=>{let N=D.value.trim();if(N&&!ii(N)){z.textContent="That won't work. Use one emoji or a few characters, with no spaces, quotes or brackets.";return}z.textContent=N?"":"Add an emoji. Until then the button shows its words.",S(P,Z=>{N?Z.emoji=N:delete Z.emoji})}),I?.emoji||(z.textContent="Add an emoji. Until then the button shows its words.");let G=H(_,"Emoji",D);G.classList.add("tune-sub"),z.id=`${D.id}-note`,D.setAttribute("aria-describedby",z.id),G.after(z)}}}}function $u(x){let v=t.spec().tokens.menuIcons,_=b(x,"Menu icons","Icons for every menu and header link. Icons only keeps the words for screen readers, and the new messages count sits on the envelope.");if(H(_,"Menu links show",le([{value:"",label:"Words only (the layout's own)"},...Object.entries(ad).map(([C,T])=>({value:C,label:T}))],v?.show??"",C=>t.change(T=>{C?T.tokens.menuIcons={...T.tokens.menuIcons??{tile:"none"},show:C}:delete T.tokens.menuIcons},!0))),!v)return;H(_,"Tile",le(Object.entries(ld).map(([C,T])=>({value:C,label:T})),v.tile,C=>t.change(T=>T.tokens.menuIcons.tile=C)));let S=v.size??(v.show==="icons"?20:16);H(_,"Icon size",Re($s[0],$s[1],1,S,C=>`${C} px`,C=>t.change(T=>T.tokens.menuIcons.size=C)))}function Au(x){Ce(x,["header","navigation"]),Ae(x,["board","nav"]),$u(x),ce(x,["header","navigation"]),Te(x,"header"),be(x,["header"],[])}function Mu(x){let v=t.spec().tokens.forumImages;Ce(x,["index","boardStats"]),Ae(x,["category","forum"],"forum titles on the Topic list too");let _=b(x,"Forum images","Admins paste an image into each forum's description.");H(_,"Style",le([{value:"auto",label:"The layout's own style"},{value:"none",label:"None"},{value:"thumbnail",label:"Thumbnail"},{value:"banner",label:"Banner"},{value:"tile",label:"Tile"}],v.style,C=>t.change(T=>T.tokens.forumImages.style=C))),H(_,"Shape",le([{value:"auto",label:"Fit the style"},{value:"wide",label:"Wide"},{value:"landscape",label:"Landscape"},{value:"square",label:"Square"}],v.shape,C=>t.change(T=>T.tokens.forumImages.shape=C))),!!t.parts.find(C=>C.id===t.spec().parts.index.part)?.slots?.row?.grid?_.append(R("p",{class:"tune-note"},"This forum layout places its image as a piece: drag the Forum image piece in the preview, or set its cells under Index.")):H(_,"Where it sits",le([{value:"auto",label:"The layout's own spot"},{value:"top",label:"Top"},{value:"left",label:"Left"},{value:"right",label:"Right"},{value:"alternate",label:"Left and right, taking turns"},{value:"center",label:"Center, under the description"},{value:"bottom",label:"Bottom"},{value:"behind",label:"Behind the words"}],v.place??"auto",C=>t.change(T=>T.tokens.forumImages.place=C))),H(_,"Keep in view",le(["top","center","bottom"].map(C=>({value:C,label:$i(C)})),v.focus,C=>t.change(T=>T.tokens.forumImages.focus=C))),ce(x,["category","forum","stats"]),de(x,"small","Header and menu, Topic list, Posts"),be(x,[],["forums","stats"])}function Tu(x){Ce(x,["topicList"]),Ae(x,["topic"]),ce(x,["topic"]),be(x,[],["topics"])}function Ru(x){Ce(x,["postRow"]),Ae(x,["postname","posttext"]),ce(x,["post","miniprofile"]),de(x,"post"),Te(x,"post"),be(x,["posts"],["posts"])}function _u(x){Ce(x,["profile"]),Ae(x,["profilename"]),ce(x,["profile"]),de(x,"profile"),Te(x,"profile"),be(x,[],["profile"])}function Ou(x){Ce(x,["memberList"]),Ae(x,["membername"]),ce(x,["member"]),de(x,"member"),be(x,[],["members"])}let Ni={skin:Be,header:Au,index:Mu,topics:Tu,posts:Ru,profile:_u,members:Ou};function nn(){let x=e.scrollTop,v=window.scrollY;e.style.minHeight=`${e.offsetHeight}px`;let _=()=>{e.scrollTop=x,Math.abs(window.scrollY-v)>1&&window.scrollTo(window.scrollX,v)};requestAnimationFrame(()=>{_(),requestAnimationFrame(()=>{_(),e.style.minHeight=""})}),e.textContent="",d=null,u=null,p=null;let S=R("div",{class:"tune-head"});S.append(R("h2",{},"Fine-tune")),e.append(S),e.append(zu());let C=t.picked?.();if(C&&C.address!==i){i=C.address;let T=(C.piece??C.address).split(/[.@/]/)[0],P=Bp[T];P&&P!==r&&(r=P,s.add(P))}if(C||(i=""),C&&A(e,C),c.matches&&e.append(R("p",{class:"tune-note tune-phone"},"On a phone you can change colors, fonts, sizes, pictures, words and other looks. Layouts, pieces and moving things need a tablet or computer. Your layout stays as it is.")),l.matches){let T=Me("wa-tab-group",{class:"tune-tabs",active:r,"aria-label":"Areas of the skin"}),P=R("div");for(let[I,M]of Object.entries(Jo)){T.append(Me("wa-tab",{slot:"nav",panel:I},M));let E=Me("wa-tab-panel",{name:I});I===r&&(P=R("div",{class:"tune-area",id:"tune-area","data-area":I}),E.append(P)),T.append(E)}T.addEventListener("wa-tab-show",I=>{let M=I.detail?.name;!M||M===r||!(M in Jo)||(r=M,Hi(M),setTimeout(()=>{nn(),e.querySelector(`wa-tab[panel="${M}"]`)?.focus()}))}),e.append(T),Ni[r](P),a.add(r)}else for(let[T,P]of Object.entries(Jo)){let I=vr("tune-area-fold",P,s.has(T),z=>{z?(s.add(T),Hi(T)):s.delete(T)});I.setAttribute("appearance","outlined");let M=R("div",{class:"tune-area","data-area":T});I.append(M),e.append(I);let E=r;r=T,Ni[T](M),a.add(T),r=E}K()}let zn=[],uo="",Pu={colour:"color",radius:"corner",rounded:"corner",round:"corner",typeface:"font",bold:"weight",padding:"room",margin:"room",avatar:"picture",portrait:"picture",photo:"picture",nav:"menu",navigation:"menu",divider:"ornament",toggle:"switch"};function fa(x){for(let v=x.previousElementSibling;v;v=v.previousElementSibling)if(v.classList.contains("tune-sub-head"))return`${v.textContent}: ${x.dataset.find}`.trim();return(x.dataset.find??"").trim()}function ga(){let x={open:new Set(n),area:r,warnBox:d,floorBox:u},v=[];for(let _ of Object.keys(Jo)){let S=R("div");r=_;try{Ni[_](S)}catch{continue}for(let C of S.querySelectorAll("wa-details.tune-group")){let T=C.getAttribute("summary")??"";v.push({area:_,group:T,label:""});for(let P of C.querySelectorAll(".tune-row[data-find]")){let I=fa(P);I&&!v.some(M=>M.area===_&&M.group===T&&M.label===I)&&v.push({area:_,group:T,label:I})}}}n.clear();for(let _ of x.open)n.add(_);r=x.area,d=x.warnBox,u=x.floorBox,zn=v}function ba(x){let v=x.toLowerCase().split(/\s+/).filter(Boolean).map(S=>Pu[S]??S);if(!v.length)return[];let _=zn.map(S=>{let C=`${S.label} ${S.group} ${Jo[S.area]}`.toLowerCase();if(!v.every(P=>C.includes(P)))return null;let T=(S.label||S.group).toLowerCase();return{f:S,score:v.every(P=>T.includes(P))?S.label?1:0:2}}).filter(S=>!!S);return _.sort((S,C)=>S.score-C.score),_.slice(0,12).map(S=>S.f)}function wa(x){r=x.area,s.add(x.area),n.add(`${x.area}:${x.group}`),uo="",Hi(x.area),nn(),setTimeout(()=>{let v=[...e.querySelectorAll(`.tune-area[data-area="${x.area}"] wa-details.tune-group`)].find(S=>S.getAttribute("summary")===x.group);if(!v)return;v.open=!0;let _=x.label&&[...v.querySelectorAll(".tune-row[data-find]")].find(S=>fa(S)===x.label)||v;_.scrollIntoView({block:"center",behavior:document.body.classList.contains("pv-calm")?"auto":"smooth"}),_.classList.add("tune-found"),setTimeout(()=>_.classList.remove("tune-found"),2400),_.querySelector("input, select, wa-select, wa-slider, wa-switch, button")?.focus({preventScroll:!0})},80)}function zu(){let x=R("div",{class:"tune-search",role:"search"}),v=R("input",{type:"search",placeholder:"Find a setting: font, corners, buttons\u2026","aria-label":"Find a setting",autocomplete:"off","aria-controls":"tune-search-results"});v.value=uo;let _=R("div",{class:"tune-search-results",id:"tune-search-results",role:"group","aria-label":"Settings found"}),S=()=>{if(_.textContent="",!uo.trim())return;let C=ba(uo);if(!C.length){_.append(R("p",{class:"tune-note"},"No setting by that name. Try another word, like color, font or corners."));return}for(let T of C){let P=R("button",{type:"button",class:"tune-search-hit"});P.append(R("span",{class:"tune-search-name"},T.label||T.group),R("span",{class:"tune-search-where"},T.label?`${Jo[T.area]} \u203A ${T.group}`:Jo[T.area])),P.addEventListener("click",()=>wa(T)),P.addEventListener("keydown",I=>{let M=[..._.querySelectorAll(".tune-search-hit")],E=M.indexOf(P);if(I.key==="ArrowDown")(M[E+1]??M[0])?.focus();else if(I.key==="ArrowUp")(E===0?v:M[E-1])?.focus();else if(I.key==="Escape")v.focus();else return;I.preventDefault()}),_.append(P)}};return v.addEventListener("focus",()=>{zn=[],setTimeout(()=>{zn.length||ga(),S()})}),v.addEventListener("input",()=>{uo=v.value,zn.length||ga(),S()}),v.addEventListener("keydown",C=>{if(C.key==="Enter"){let T=ba(uo)[0];T&&wa(T),C.preventDefault()}else C.key==="ArrowDown"?(_.querySelector(".tune-search-hit")?.focus(),C.preventDefault()):C.key==="Escape"&&uo&&(uo="",v.value="",S(),C.preventDefault())}),x.append(v,_),x}function Hi(x){let v=Ff[x];v&&t.showPage?.(v)}return{refresh:K,redraw:nn}}var jf="<svg xmlns='http://www.w3.org/2000/svg' width='260' height='160'><text x='10' y='90' transform='rotate(-24 130 80)' font-family='sans-serif' font-size='18' fill='rgba(128,128,128,0.16)'>MuseWith preview</text></svg>",Uf=`<style>
html::after{content:"";position:fixed;inset:0;z-index:2147483647;pointer-events:none;background-image:url("data:image/svg+xml,${encodeURIComponent(jf)}");}
body{-webkit-user-select:none;user-select:none;}
html[data-mw-dragging],html[data-mw-dragging] *{cursor:grabbing!important;}
</style>`,Wf=e=>e.replace(/<\/(script)/gi,"<\\/$1").replace(/<!--/g,"<\\!--");function Up(e,t,o){let n=`<script>window.__MW=${JSON.stringify(t).replace(/</g,"\\u003c")}<\/script><script>${Wf(o)}<\/script>`;return e.replace("</head>",()=>`${Uf}</head>`).replace(/<\/body>(?![\s\S]*<\/body>)/,()=>`${n}</body>`)}var xr=2,Zp=3,bt={nudges:"Small nudges on pieces were removed. Pieces now line up on a grid instead.",order:"Element order inside pieces was reset. Move whole pieces instead.",elementNudges:"Small nudges on elements were removed.",positions:"Moved boxes went back to their layout's own place.",dropped:"Some pieces no longer fit their spot and were taken out.",retired:"A retired option was turned into its piece."},Qo=class extends Error{},Fe=e=>!!e&&typeof e=="object"&&!Array.isArray(e),qf=(e,t)=>JSON.stringify(e)===JSON.stringify(t),Wp=e=>ao.includes(e),Yp=e=>Tt.includes(e)?e:void 0;function Jp(e,t){if(!Fe(e))throw new Qo("This is not a saved skin.");let o=e.specVersion??1;if(o!==1&&o!==2&&o!==3)throw typeof o=="number"&&o>Zp?new Qo(`This skin was saved by a newer MuseWith (version ${o}). Reload the page and try again.`):new Qo(`Unknown skin version: ${String(o)}`);let n=structuredClone(e),r=new Set;if(o===3)return Kf(n,t)&&(Gf(n),Xp(n,t,r),Qs(n)),hi(n),{spec:n,notes:[...r]};if(o===2)return Xp(n,t,r),Qs(n),{spec:Gp(n),notes:[...r]};let i=Fe(n.parts)?n.parts:{},s={},a=t.migrations.filter(d=>d.version<=xr);for(let d of Ie){let p=i[d];if(!Fe(p))continue;let u=t.parts[p.part];for(let h of a)Xf(p,h.slotRenames[p.part]??{},h.oldDefaults[p.part]??{},u,r);s[d]=Zf(p,u,r)}for(let d of qp(s,t).values()){let p=0;for(let u of d){let h=s[u.section]?.slots?.[u.slot];if(h)for(let b of[...h.pieces,...h.held??[]])_e(b.entry)||(b.id=`c${++p}`)}}for(let d of a){for(let p of Ie){let u=s[p];if(u){for(let[h,b]of Object.entries(d.retired[u.part]??{}))if(h in u.modifiers){if(u.modifiers[h]===!1){let m=t.parts[u.part];for(let[$,k]of Object.entries(m?.slots??{})){let O=u.slots?.[$]??Xt(k);if(!O.pieces.some(L=>L.id===b)&&!O.held?.some(L=>L.id===b))continue;let A={...O,pieces:O.pieces.filter(L=>L.id!==b)};O.held&&(A.held=O.held.filter(L=>L.id!==b)),ea(u,$,k,A)}r.add(bt.retired)}delete u.modifiers[h]}}}Qp(n,d.addressRenames)}for(let d of qp(s,t).values()){let p=new Map;for(let h of d)for(let b of h.def.default)p.set(b,(p.get(b)??0)+1);let u=new Map;for(let h of d){let b=s[h.section],m=A=>{if(!_e(A.entry))return!0;let L=(u.get(A.id)??0)+1;return u.set(A.id,L),L<=Math.max(1,p.get(A.id)??0)?!0:(r.add(bt.dropped),!1)},$=h.arrangement,k=$.pieces.filter(m),O=$.held?.filter(m);(k.length!==$.pieces.length||O?.length!==$.held?.length)&&ea(b,h.slot,h.def,{...$,pieces:k,...O?{held:O}:{}})}}for(let d of Ie)s[d]&&(i[d]=s[d]);let l=n.moves;if(Fe(l))for(let d of Object.values(l))Fe(d)&&Array.isArray(d.order)&&r.add(bt.order),Fe(d)&&Array.isArray(d.nudge)&&(d.nudge[0]||d.nudge[1])&&r.add(bt.elementNudges);delete n.moves;let c=n.tokens;if(Fe(c)&&"positions"in c){let d=c.positions;Fe(d)&&Object.keys(d).length&&r.add(bt.positions),delete c.positions}return n.specVersion=xr,n.libraryVersion=t.version,Qs(n),{spec:Gp(n),notes:[...r]}}function qp(e,t){let o=new Map;for(let n of Ie){let r=e[n],i=r&&t.parts[r.part];if(!(!r||!i))for(let[s,a]of Object.entries(i.slots)){let l=a.template==="wrapper"&&(n==="header"||n==="navigation")?"wrapper":`${n}:${a.template}`,c=o.get(l)??[];c.push({section:n,slot:s,def:a,arrangement:r.slots?.[s]??Xt(a)}),o.set(l,c)}}return o}function Qs(e){let t=Fe(e.parts)?e.parts:{},o=Fe(e.layout)&&Fe(e.layout.boxes)?e.layout.boxes:{};for(let n of Object.values(t))if(Fe(n)){for(let[r,i]of Object.entries(n.slots??{})){let s=i.held??[],a=i.grid?i.pieces.reduce((p,u)=>Math.max(p,u.cell?u.cell.r+u.cell.h-1:0),0):0,l=s.map(({cell:p,...u})=>{let h={...u,hidden:!0};return i.grid&&a<Ue&&(h.cell={c:1,w:i.grid.cols,r:++a,h:1}),h}),{held:c,...d}=i;o[Kt(n.part,r)]={...d,pieces:[...i.pieces,...l]}}delete n.slots}Object.keys(o).length?e.layout={boxes:o}:delete e.layout,e.specVersion=Zp}function Gf(e){let t=Fe(e.parts)?e.parts:{},o=Fe(e.layout)&&Fe(e.layout.boxes)?e.layout.boxes:{};for(let n of Object.values(t)){if(!Fe(n))continue;let r=`slot:${n.part}/`;for(let[i,s]of Object.entries(o)){if(!i.startsWith(r))continue;let a=s.pieces.filter(l=>l.hidden).map(({cell:l,hidden:c,...d})=>d);(n.slots??={})[i.slice(r.length)]={...s,pieces:s.pieces.filter(l=>!l.hidden),...a.length?{held:a}:{}}}}delete e.layout,e.specVersion=xr}function Kf(e,t){let o=typeof e.libraryVersion=="number"?e.libraryVersion:xr;return t.migrations.some(n=>n.version>o)}function Gp(e){let{specVersion:t,libraryVersion:o,...n}=e;return{specVersion:t,libraryVersion:o,...n}}function Xf(e,t,o,n,r){let i=new Map;for(let[s,a]of Object.entries(t))i.set(a,[...i.get(a)??[],s]);for(let[s,a]of i)if(a.filter(c=>e.slots?.[c]||e.layout?.[c]||e.grid?.[c]||e.pieces?.[c]).length){if(a.some(c=>e.slots?.[c])){let c=[...e.slots?.[s]??[]],d=p=>{if(_e(p)&&c.includes(p))return r.add(bt.dropped);c.push(p)};for(let p of a)for(let u of e.slots?.[p]??o[p]??[])d(u);if(!e.slots?.[s]){let p=new Set(a.flatMap(u=>o[u]??[]));(n?.slots[s]?.default??[]).forEach((u,h)=>{!p.has(u)&&!c.includes(u)&&c.splice(Math.min(h,c.length),0,u)})}(e.slots??={})[s]=c.slice(0,dt)}for(let c of a)e.pieces?.[c]&&(e.pieces[s]={...e.pieces[c],...e.pieces[s]??{}}),e.layout?.[c]?.nudge&&Object.keys(e.layout[c].nudge).length&&r.add(bt.nudges),delete e.slots?.[c],delete e.layout?.[c],delete e.grid?.[c],delete e.pieces?.[c]}}function Zf(e,t,o){let n={part:e.part,modifiers:{...Fe(e.modifiers)?e.modifiers:{}}},r=new Set([...Object.keys(e.slots??{}),...Object.keys(e.layout??{}),...Object.keys(e.grid??{}),...Object.keys(e.pieces??{})]);for(let i of r){let s=t?.slots[i];if(!s){(e.slots?.[i]?.length||e.grid?.[i]?.held?.length)&&o.add(bt.dropped);continue}ea(n,i,s,Yf(s,e.slots?.[i],e.layout?.[i],e.grid?.[i],e.pieces?.[i],o))}return n}function ea(e,t,o,n){if(qf(n,Xt(o))){delete e.slots?.[t],e.slots&&!Object.keys(e.slots).length&&delete e.slots;return}(e.slots??={})[t]=n}function Yf(e,t,o,n,r,i){let s=[],a=new Set;(t??e.default).forEach((m,$)=>{let k=Ze(m);if(!(e.kinds.includes(k)&&(_e(m)?!Wp(k)&&!a.has(k):Wp(k))))return i.add(bt.dropped);_e(m)&&a.add(k),s.push({piece:Kp({id:_e(m)?k:"c0",entry:structuredClone(m)},r),index:$})}),o?.nudge&&Object.values(o.nudge).some(m=>Array.isArray(m)&&(m[0]||m[1]))&&i.add(bt.nudges);let c=s.slice(0,dt),d=(n?.held??[]).map(m=>m.entry).filter(m=>{let $=m!==void 0&&e.kinds.includes(Ze(m))&&(!_e(m)||!a.has(m));return $?_e(m)&&a.add(m):i.add(bt.dropped),$}).map(m=>Kp({id:_e(m)?m:"c0",entry:structuredClone(m)},r)).slice(0,Math.max(0,dt-c.length)),p=e.grid??(n?Uo:void 0);if(p){let m={...En(p)};return n&&(n.cols&&(m.cols=n.cols),n.rows&&(m.rows=n.rows),n.gapX!==void 0&&(m.gapX=n.gapX),n.gapY!==void 0&&(m.gapY=n.gapY),n.rowMin!==void 0&&(m.rowMin=n.rowMin)),{pieces:ui(c.map(k=>k.piece),m.cols,p.place,(k,O)=>n?.cells?.[c[O].index]),grid:m,...d.length?{held:d}:{}}}d.length&&i.add(bt.dropped);let u=Jf(c,o);if(u.every(m=>m.items.length===1&&!m.align))return{pieces:c.map(m=>m.piece)};let h=[],b=0;for(let m of u)for(let $=0;$<m.items.length;$+=12){let k=m.items.slice($,$+12);b+=1;let O=k.length,A=Math.floor(12/O),L=1;k.forEach((K,X)=>{let ne=X===O-1?13-L:A,B={c:L,w:ne,r:b,h:1},U=m.align==="between"?X===0?"start":X===O-1?"end":"center":Yp(m.align);U&&(B.x=U),h.push({...K,cell:B}),L+=ne})}return{pieces:h,grid:En(Uo)}}function Kp(e,t){let o=_e(e.entry)?t?.[e.entry]:void 0;return o&&(o.hide?.length||o.labels&&Object.keys(o.labels).length)&&(e.settings=structuredClone(o)),e}function Jf(e,t){let o=[],n=0;return e.forEach(({piece:r,index:i},s)=>{let a=t?.row?.[i];for(s>0&&(a===void 0||a>n)&&(n+=1);o.length<=n;)o.push({items:[]});o[n].items.push(r)}),o.forEach((r,i)=>{let s=t?.align?.[String(i)];(s==="between"||Yp(s))&&(r.align=s)}),o.filter(r=>r.items.length)}function Qp(e,t){let o=e.tokens;if(!Fe(o)||!Fe(o.elements)||!Object.keys(t).length)return;let n=o.elements;o.elements=Object.fromEntries(Object.entries(n).map(([r,i])=>[t[r]??r,i]))}function Xp(e,t,o){let n=typeof e.libraryVersion=="number"?e.libraryVersion:xr,r=t.migrations.filter(s=>s.version>n);if(!r.length)return;let i=Fe(e.parts)?e.parts:{};for(let s of r){for(let a of Object.values(i))if(Fe(a)){for(let[l,c]of Object.entries(s.slotRenames[a.part]??{})){let d=a.slots?.[l];if(d)if(delete a.slots[l],a.slots[c]){let p=a.slots[c],u=new Set([...p.pieces,...p.held??[]].map(b=>b.id)),h=[...d.pieces,...d.held??[]].filter(b=>!u.has(b.id)).map(({cell:b,...m})=>m);h.length<d.pieces.length+(d.held?.length??0)&&o.add(bt.dropped),p.grid?p.held=[...p.held??[],...h].slice(0,dt):p.pieces=[...p.pieces,...h].slice(0,dt)}else a.slots[c]=d}for(let[l,c]of Object.entries(s.retired[a.part]??{}))if(!(!Fe(a.modifiers)||!(l in a.modifiers))){if(a.modifiers[l]===!1)for(let d of Object.values(a.slots??{}))d.pieces=d.pieces.filter(p=>p.id!==c),d.held&&(d.held=d.held.filter(p=>p.id!==c));delete a.modifiers[l]}}Qp(e,s.addressRenames)}e.libraryVersion=t.version}var Ai=class{past=[];future=[];lastKey=null;lastAt=0;record(t,o,n=Date.now()){o!==void 0&&o===this.lastKey&&n-this.lastAt<700&&this.past.length>0||(this.past.push(JSON.stringify(t)),this.past.length>60&&this.past.shift()),this.future=[],this.lastKey=o??null,this.lastAt=n}undo(t){let o=this.past.pop();return o===void 0?null:(this.future.push(JSON.stringify(t)),this.lastKey=null,JSON.parse(o))}redo(t){let o=this.future.pop();return o===void 0?null:(this.past.push(JSON.stringify(t)),this.lastKey=null,JSON.parse(o))}canUndo(){return this.past.length>0}canRedo(){return this.future.length>0}clear(){this.past=[],this.future=[],this.lastKey=null}};var Mi=class{constructor(t,o,n=()=>{}){this.lib=t;this.onChange=n;this.current=structuredClone(o)}lib;onChange;current;history=new Ai;spec(){return this.current}dispatch(t){let o=Ep(this.current,t,this.lib);return o.ok&&(this.history.record(this.current),this.current=o.spec,this.onChange(this.current,"edit")),o}look(t,o){let n=JSON.stringify(this.current);o(this.current),JSON.stringify(this.current)!==n&&(this.history.record(JSON.parse(n),t),this.onChange(this.current,"look"))}load(t,o=!1){o?this.history.clear():this.history.record(this.current),this.current=structuredClone(t),this.onChange(this.current,"load")}undo(){let t=this.history.undo(this.current);t&&(this.current=t,this.onChange(this.current,"undo"))}redo(){let t=this.history.redo(this.current);t&&(this.current=t,this.onChange(this.current,"redo"))}canUndo(){return this.history.canUndo()}canRedo(){return this.history.canRedo()}};var Qf=["index","forum","topic","profile","members"],Ti=class extends Error{},Pt=()=>{throw new Ti},lo=e=>e&&typeof e=="object"&&!Array.isArray(e)?e:Pt(),Ot=(e,t,o)=>typeof e=="number"&&Number.isInteger(e)&&e>=t&&e<=o?e:Pt(),oa=e=>typeof e=="number"&&Number.isFinite(e)?e:Pt(),ta=e=>typeof e=="boolean"?e:Pt(),Ct=(e,t,o)=>typeof e=="string"&&e.length<=t&&(!o||o.test(e))?e:Pt(),On=(e,t)=>t.includes(e)?e:Pt();function na(e){let t=lo(e);return{section:On(t.section,Ie),slot:Ct(t.slot,40,/^[\w-]+$/)}}function _n(e){let t=lo(e),o=Ct(t.id,40);return!Ps.test(o)&&!zs.test(o)&&Pt(),{...na(t),id:o}}function e0(e){let t=lo(e);return t.piece!==void 0?{piece:_n(t.piece)}:{address:Ct(t.address,200,Ms)}}function t0(e){let t=lo(e),o={c:Ot(t.c,1,vt),w:Ot(t.w,1,vt),r:Ot(t.r,1,Ue),h:Ot(t.h,1,Ue)};return t.x!==void 0&&(o.x=On(t.x,Tt)),t.y!==void 0&&(o.y=On(t.y,Tt)),o}function eu(e){let t=lo(e);return t.kind==="insert"?{kind:"insert",slot:na(t.slot),index:Ot(t.index,0,dt)}:t.kind==="cell"?{kind:"cell",slot:na(t.slot),cell:t0(t.cell)}:Pt()}function o0(e){let t=lo(e),o={a:Ct(t.a,200,Ms),tag:Ct(t.tag,20,/^[a-z][a-z0-9-]*$/)};if(t.text!==void 0&&(o.text=Ct(t.text,200)),t.fg!==void 0&&(o.fg=Ct(t.fg,80)),t.bg!==void 0&&((!Array.isArray(t.bg)||t.bg.length>40)&&Pt(),o.bg=t.bg.map(n=>Ct(n,200))),t.theme!==void 0&&(o.theme=On(t.theme,["light","dark"])),t.now!==void 0){let n=lo(t.now);Object.keys(n).length>30&&Pt(),o.now=Object.fromEntries(Object.entries(n).map(([r,i])=>[Ct(r,30,/^\w+$/),typeof i=="number"?oa(i):Ct(i,80)]))}return o}function tu(e){try{let t=lo(e),o=Ot(t.gen,0,Number.MAX_SAFE_INTEGER);switch(t.t){case"ready":return{t:"ready",gen:o};case"drop":return{t:"drop",gen:o,piece:_n(t.piece),target:eu(t.target)};case"add":return{t:"add",gen:o,target:t.target===null?null:eu(t.target)};case"resize":return{t:"resize",gen:o,piece:_n(t.piece),c:Ot(t.c,1,vt),r:Ot(t.r,1,Ue),w:Ot(t.w,1,vt),h:Ot(t.h,1,Ue)};case"remove":return{t:"remove",gen:o,piece:_n(t.piece)};case"layer":return{t:"layer",gen:o,piece:_n(t.piece),to:On(t.to,["front","back","forward","backward"])};case"select":{let n=t.ref===null?null:e0(t.ref);if(!Array.isArray(t.chain)||t.chain.length>13||n&&!t.chain.length||!n&&t.chain.length)return Pt();let r={t:"select",gen:o,ref:n,chain:t.chain.map(o0)};return t.piece!==void 0&&t.piece!==null&&(r.piece=_n(t.piece)),t.open===!0&&(r.open=!0),r}case"scroll":{let n=lo(t.anchor);return{t:"scroll",gen:o,anchor:{value:n.value===null?null:Ct(n.value,200),offset:oa(n.offset),top:oa(n.top)}}}case"key":return{t:"key",gen:o,key:Ct(t.key,20),ctrl:ta(t.ctrl),meta:ta(t.meta),shift:ta(t.shift)};case"found":return{t:"found",gen:o,count:Ot(t.count,0,1e6)};case"go":return{t:"go",gen:o,page:On(t.page,Qf)};default:return null}}catch(t){if(t instanceof Ti)return null;throw t}}var n0=4e3,Ri=class{constructor(t,o,n,r=()=>{}){this.onMessage=n;this.onShow=r;let i=o.cloneNode(!1);i.id=`${o.id}-b`,o.after(i),this.frames=[o,i],t.style.position="relative";for(let s of this.frames)Object.assign(s.style,{position:"absolute",top:"0",left:"0"});this.hide(i),addEventListener("message",s=>this.receive(s))}onMessage;onShow;frames;front=0;shown=-1;pending=-1;timer;all(){return[...this.frames]}shownFrame(){return this.frames[this.front]}get gen(){return this.shown}show(t,o){this.pending=o;let n=this.frames[1-this.front];n.srcdoc=t,clearTimeout(this.timer),this.timer=setTimeout(()=>this.swap(o),n0)}toFrame(t,o){let n=this.shownFrame(),r=n.getBoundingClientRect(),i=n.offsetWidth?r.width/n.offsetWidth:1;return{x:(t-r.left)/i,y:(o-r.top)/i}}post(t){this.shown<0||this.shownFrame().contentWindow?.postMessage({...t,gen:this.shown},"*")}hide(t){t.style.visibility="hidden",t.style.pointerEvents="none",t.setAttribute("aria-hidden","true"),t.tabIndex=-1}swap(t){if(t!==this.pending)return;clearTimeout(this.timer);let o=this.frames[this.front];this.front=1-this.front;let n=this.frames[this.front];this.shown=t,this.pending=-1,n.style.visibility="",n.style.pointerEvents="",n.removeAttribute("aria-hidden"),n.removeAttribute("tabindex"),this.hide(o),this.onShow()}receive(t){let o=this.frames.findIndex(r=>r.contentWindow===t.source);if(o<0)return;let n=tu(t.data);if(n){if(n.t==="ready"){o!==this.front&&n.gen===this.pending&&this.swap(n.gen);return}o===this.front&&n.gen===this.shown&&this.onMessage(n)}}};var r0={index:["header","navigation","index","boardStats"],forum:["header","navigation","topicList"],topic:["header","navigation","postRow"],profile:["header","navigation","profile"],members:["header","navigation","memberList"]},i0={link:"Your own link",fact:"Your own fact",text:"Your own words"},et=(e,t={},...o)=>{let n=document.createElement(e);for(let[r,i]of Object.entries(t))n.setAttribute(r,i);return n.append(...o),n},_i=class{constructor(t,o,n){this.button=t;this.box=o;this.host=n;t.addEventListener("click",()=>this.toggle(!this.open))}button;box;host;open=!1;form=null;made=new Map;toggle(t){this.open=t,this.draw()}draw(){let{button:t,box:o}=this;if(o.hidden=!this.open,t.setAttribute("aria-pressed",String(this.open)),t.textContent=this.open?"Close pieces":"Add pieces",!this.open)return;o.replaceChildren();let n=et("button",{type:"button",class:"pv-btn tune-small pv-drawer-close","aria-label":"Close the pieces drawer"},"Close");if(n.addEventListener("click",()=>{this.toggle(!1),t.focus()}),o.append(n),this.host.phone()){o.append(et("p",{class:"small pv-drawer-note"},"Switch to Desktop or Tablet to add pieces. Phones get the look settings."));return}o.append(et("p",{class:"small pv-drawer-note"},"Drag a piece onto the page. A pink bar or box shows where it lands. Let go anywhere else to stop."));let r=this.host.spec(),i=this.host.lib(),s=new Set(r0[this.host.page()]),a=[];for(let[l,c]of Zt(r,i)){let d=c.filter(m=>s.has(m.section));if(!d.length)continue;let p=d[0].section,u=et("div",{class:"pv-drawer-group"},et("h3",{},this.host.componentName(l,p)));for(let m of d)for(let $ of $n(m.arrangement)){let k=this.chip(`\u21A9 ${Yt($)}`,"pv-chip pv-chip-back"),O={section:m.section,slot:m.slot,id:$.id};this.drag(k,()=>({entry:null,kind:Ze($.entry),own:_e($.entry),piece:O})),u.append(k)}let h=new Set(ko(c).filter(m=>_e(m.entry)).map(m=>Ze(m.entry))),b=[...new Set(d.flatMap(m=>m.def.kinds))];for(let m of b){if(ao.includes(m)||h.has(m))continue;let $=this.chip(qt[m]??m,"pv-chip");this.drag($,()=>({entry:m,kind:m,own:!0})),u.append($)}for(let m of ao){if(!b.includes(m))continue;let $=this.made.get(`${l}:${m}`);if($){let O=this.chip(`${Yt({entry:$})}`,"pv-chip pv-chip-own");this.drag(O,()=>({entry:$,kind:m,own:!1})),u.append(O)}let k=et("button",{type:"button",class:"pv-chip pv-chip-own","aria-expanded":String(this.form?.key===l&&this.form.kind===m)},`${i0[m]}\u2026`);k.addEventListener("click",()=>{this.form=this.form?.key===l&&this.form.kind===m?null:{key:l,kind:m},this.draw()}),u.append(k),this.form?.key===l&&this.form.kind===m&&u.append(this.ownForm(l,m))}u.children.length>1&&a.push(u)}a.length||o.append(et("p",{class:"small"},"Every piece on this page is in place.")),o.append(...a)}chip(t,o){return et("button",{type:"button",class:o},t)}ownForm(t,o){let n=et("form",{class:"pv-drawer-form"}),r=et("p",{class:"tune-note tune-slot-error",role:"alert"}),i=(a,l)=>{let c=et("input",l);return n.append(et("label",{class:"tune-row"},a,c)),c},s;if(o==="link"){let a=i("Words",{type:"text",maxlength:"40",name:"label",required:""}),l=i("Address",{type:"text",name:"href",placeholder:"https://\u2026 or index.php?\u2026",required:""});s=()=>Gt(a.value.trim())?xn(l.value.trim())?{kind:"link",label:a.value.trim(),href:l.value.trim()}:"Start the address with https://, /, index.php or ?, with no spaces or quotes.":"Type 1 to 40 characters, with no < or >."}else if(o==="fact"){let a=i("Words beside it",{type:"text",maxlength:"40",name:"label",required:""}),l=i("Custom field number",{type:"number",min:"1",step:"1",name:"field",required:""});s=()=>Gt(a.value.trim())?Number.isInteger(Number(l.value))&&Number(l.value)>0?{kind:"fact",label:a.value.trim(),field:Number(l.value)}:"Type the field's number from your Admin CP.":"Type 1 to 40 characters, with no < or >."}else{let a=et("textarea",{name:"text",maxlength:String(ai),rows:"3",required:""});n.append(et("label",{class:"tune-row"},"Your words",a)),s=()=>kn(a.value.trim())?{kind:"text",text:a.value.trim()}:`Type up to ${ai} characters, with no < or >.`}return n.append(et("button",{type:"submit",class:"pv-btn"},"Make the piece"),r),n.addEventListener("submit",a=>{a.preventDefault();let l=s();if(typeof l=="string")return void(r.textContent=l);this.made.set(`${t}:${o}`,l),this.form=null,this.draw()}),n}drag(t,o){t.style.touchAction="none",t.addEventListener("pointerdown",n=>{if(n.button!==0)return;let r=n.pointerId,i=n.clientX,s=n.clientY,a=null;try{t.setPointerCapture(r)}catch{}let l=this.host.stage(),c=l.shownFrame().parentElement,d=(k,O)=>{let A=c.getBoundingClientRect();return k<A.left||k>A.right||O<A.top||O>A.bottom?{x:-1e5,y:-1e5}:l.toFrame(k,O)},p=k=>{if(k.pointerId===r){if(!a){if(Math.hypot(k.clientX-i,k.clientY-s)<4)return;let O=o();this.host.arm(O.entry),l.post({t:"armAdd",kind:O.kind,own:O.own,...O.piece?{piece:O.piece}:{}}),a=et("div",{class:"pv-ghost"},t.textContent??""),document.body.append(a)}a.style.left=`${k.clientX}px`,a.style.top=`${k.clientY}px`,l.post({t:"pointer",phase:"move",...d(k.clientX,k.clientY)})}},u=k=>{t.removeEventListener("pointermove",p),t.removeEventListener("pointerup",h),t.removeEventListener("pointercancel",b),removeEventListener("keydown",m,!0),removeEventListener("blur",$),a&&(a.remove(),k?l.post({t:"pointer",phase:"up",...d(k.clientX,k.clientY)}):(this.host.arm(null),l.post({t:"pointer",phase:"cancel",x:0,y:0})))},h=k=>k.pointerId===r&&u(k),b=k=>k.pointerId===r&&u(null),m=k=>{k.key==="Escape"&&a&&(k.preventDefault(),k.stopImmediatePropagation(),u(null))},$=()=>u(null);t.addEventListener("pointermove",p),t.addEventListener("pointerup",h),t.addEventListener("pointercancel",b),addEventListener("keydown",m,!0),addEventListener("blur",$)})}};async function kr(e,t={}){let o=await fetch(e,{credentials:"same-origin",...t,headers:{"content-type":"application/json",...t.headers??{}}}),n=await o.json().catch(()=>({}));if(!o.ok)throw new Error(n.error||"Something went wrong. Please try again.");return n}async function ou(){try{return!!(await kr("/api/me")).user}catch{return!1}}var nu=()=>kr("/api/skins"),ru=e=>kr(`/api/skins/${encodeURIComponent(e)}`),iu=(e,t,o)=>kr("/api/skins",{method:"POST",body:JSON.stringify({...o?{id:o}:{},name:e,spec:au(t)})}),su=e=>kr(`/api/skins/${encodeURIComponent(e)}`,{method:"DELETE"});function ra(e){return!!e.images.background?.startsWith("blob:")}function au(e){if(!ra(e))return e;let t=structuredClone(e);return delete t.images.background,t}var ia="musewith-preview-draft";function lu(){try{let e=JSON.parse(localStorage.getItem(ia)??"null");return e&&typeof e.base=="string"&&e.spec&&typeof e.spec=="object"?e:null}catch{return null}}function cu(e){try{localStorage.setItem(ia,JSON.stringify({...e,spec:au(e.spec)}))}catch{}}function Oi(){try{localStorage.removeItem(ia)}catch{}}var Fi=matchMedia(Js),s0="/skin-builder/preview/pack/",sa=new Map;function en(e){return sa.has(e)||sa.set(e,fetch(s0+e).then(t=>{if(!t.ok)throw new Error(`Could not load ${e}`);return t.json()})),sa.get(e)}var V={spec:"",page:"index",theme:"light",viewer:"member",width:matchMedia("(max-width: 699px)").matches?"phone":"desktop",zoom:!1,scroll:null,selected:null,selectedRef:null},la=new Map,tn,Pn=[];function a0(e){let t={"m-2":"m-4","g-2":"g-4","acp-0":"acp-1","mcp-0":"mcp-1","group-2":"group-4"};return e=e.replace(/(<span\b[^>]*\bclass="[\w-]*username\b[^"]*"[^>]*>)\s*(<\/span>)/g,"$1Member Name$2"),e.replace(/\bclass=(["'])([^"']*)\1/g,(o,n,r)=>`class=${n}${r.split(/(\s+)/).map(i=>t[i]??i).join("")}${n}`)}var ee=e=>document.getElementById(e);function zt(){let e=la.get(V.spec);if(!e){let t=(Pn.find(o=>o.id===V.spec)??Pn[0]).spec;la.set(V.spec,e=new Mi(tn,t,l0))}return e}var po=()=>zt().spec();function l0(e,t){t!=="load"&&da(),ma(),t!=="look"&&(t!=="edit"&&Cr(),Bi?.(),co())}function ca(e,t=[]){try{let o=Jp(e,tn),n=[...new Set([...t,...o.notes])];return n.length&&tt(n.join(" ")),o.spec}catch(o){return tt(o instanceof Qo?o.message:"This skin couldn't be opened."),null}}var Co,zi=null,vu=null,yu=()=>!1,Pi=e=>`${e.section}/${e.slot}/${e.id}`;function c0(e){switch(e.t){case"scroll":V.scroll=e.anchor;return;case"select":if(!e.ref){if(!V.selected)return;Cr(),Bi?.();return}V.selected=m0(e.chain,e.piece?Pi(e.piece):void 0),V.selectedRef=e.ref,xu?.();return;case"drop":{let t=V.selectedRef;t&&"piece"in t&&Pi(t.piece)===Pi(e.piece)&&(V.selectedRef={piece:{...e.target.slot,id:e.piece.id}}),Sr({t:"drop",piece:e.piece,target:e.target});return}case"add":zi&&e.target&&Sr({t:"add",entry:zi,target:e.target}),zi=null;return;case"resize":Sr({t:"resize",piece:e.piece,c:e.c,r:e.r,w:e.w,h:e.h});return;case"remove":V.selected?.piece?.startsWith(Pi(e.piece))&&Cr(),Sr({t:"remove",piece:e.piece});return;case"layer":Sr({t:"layer",piece:e.piece,to:e.to});return;case"key":yu({key:e.key,ctrlKey:e.ctrl,metaKey:e.meta,shiftKey:e.shift});return;case"found":{if(!Jt)return;let t=e.count===0?Jt.pages.shift():void 0;t?(V.page=t,V.scroll=null,co()):Jt=null;return}case"go":V.page=e.page,V.scroll=null,co();return}}function Sr(e){Jt=null;let t=zt().dispatch(e);t.ok?t.notes.length&&tt(t.notes.join(". ")+"."):tt(t.reason)}var ge={id:"",spec:null,list:[],max:25,member:!1},tt=e=>ee("pv-save-status").textContent=e;function ma(){let e=la.get(V.spec);ee("pv-undo").disabled=!e?.canUndo(),ee("pv-redo").disabled=!e?.canRedo()}var du;function da(){clearTimeout(du),du=setTimeout(()=>cu({base:V.spec,...ge.id?{savedId:ge.id}:{},name:ee("pv-name").value,spec:po()}),400)}var aa=()=>{};function Di(){if(ee("pv-back").textContent=ge.id?"Back to saved":"Start over",ee("pv-login").hidden=ge.member,ee("pv-save-tools").hidden=!ge.member,!ge.member)return;ee("pv-save").textContent=ge.id?"Save changes":"Save",ee("pv-save-new").hidden=!ge.id,ee("pv-delete").hidden=!ge.id;let e=ee("pv-saved");e.replaceChildren(Object.assign(document.createElement("option"),{value:"",textContent:ge.list.length?`Your saved skins (${ge.list.length} of ${ge.max})`:"No saved skins yet"}),...ge.list.map(t=>Object.assign(document.createElement("option"),{value:t.id,textContent:t.name}))),e.value=ge.id,e.disabled=!ge.list.length}async function pa(){let e=await nu();ge.list=e.skins,ge.max=e.max}async function pu(e,t){tt("Opening\u2026");try{let o=await ru(e);tt(`Opened ${o.name}.`);let n=ca(o.spec,o.notes);if(!n)return;ge.id=o.id,ge.spec=structuredClone(n),ee("pv-name").value=o.name,history.replaceState(null,"",`?skin=${encodeURIComponent(o.id)}`),Oi(),zt().load(n,!0)}catch(o){tt(o.message)}Di(),t(),co()}async function uu(e){let t=ee("pv-name"),o=t.value.trim()||po().board.name;t.value=o;let n=po();tt("Saving\u2026");try{let r=await iu(o,n,e?void 0:ge.id||void 0);ge.id=r.id,ge.spec=structuredClone(n),history.replaceState(null,"",`?skin=${encodeURIComponent(r.id)}`),await pa(),Oi(),tt(`Saved ${r.name}.${ra(n)?" The picture from this device stays here only. Paste its address from your board's File Manager to keep it.":""}`)}catch(r){tt(r.message)}Di()}var Jt=null;function hu(){Jt&&Co.post({t:"find",hex:Jt.hex,kind:Jt.kind})}var xu;function Cr(){V.selected=null,V.selectedRef=null}var ku=new Map;function Su(e){let[t,o,n]=e.split("/");return!t||!o||!n||!Ie.includes(t)?null:{section:t,slot:o,id:n}}function d0(e){let t=Su(e);if(!t)return[];let o=po().parts[t.section],n=tn.parts[o.part]?.slots[t.slot];if(!n)return[];let r=Wo(po(),t.section,n,t.slot).pieces.find(i=>i.id===t.id);return!r||typeof r.entry!="string"?[]:(si[r.entry]??[]).filter(i=>n.kinds.includes(i))}var Cu={mini_profile:"Mini profile",post_row:"Post",profile:"Profile",forum_row:"Forum row",cat_head:"Category",topic_row:"Topic row",topic_list_head:"Topic list",board_stats:"Board stats",memberlist_row:"Member list entry",memberlist_head:"Member list",subf_head:"Subforums",redirect_row:"Link forum",crumbs:"Breadcrumb"},p0={a:"link",img:"picture",p:"words",ul:"list",ol:"list",li:"line in a list",button:"button",input:"box to type in",form:"form",nav:"menu",span:"words",strong:"bold words",b:"bold words",em:"words",i:"words",time:"date",table:"table",tr:"table row",td:"table cell",th:"table cell",label:"label",svg:"drawing",details:"drop-down",summary:"drop-down title",select:"menu",h1:"heading",h2:"heading",h3:"heading",h4:"heading",h5:"heading",h6:"heading"};function Lu(e){let t=e.split("@")[0];if(t==="zones/wrapper")return"Page zone";if(t.includes("/")){let[n,r]=t.split("/");return r==="wrapper"?u0[n.split(".")[0]]??"Page":Cu[r]??"Page"}let o=ku.get(t);return o?qt[o]??"Piece":"Piece"}var u0={header:"Header",navigation:"Menu"};function mu(e){let t=(e.text??"").replace(/\s+/g," ").trim(),o=t.length>28?`${t.slice(0,26)}\u2026`:t;return`${Lu(e.a)}: ${p0[e.tag]??"box"}${o?` "${o}"`:""}`}function Eu(e){let t=r=>"#"+r.map(i=>Math.max(0,Math.min(255,Math.round(i))).toString(16).padStart(2,"0")).join(""),o=/^color\(srgb ([\d.e-]+) ([\d.e-]+) ([\d.e-]+)(?: \/ ([\d.]+))?\)/.exec(e??"");if(o)return{hex:t([o[1],o[2],o[3]].map(r=>Number(r)*255)),alpha:o[4]===void 0?1:Number(o[4])};let n=/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?/.exec(e??"");return n?{hex:t([n[1],n[2],n[3]].map(Number)),alpha:n[4]===void 0?1:Number(n[4])}:null}var ua=e=>{let t=Eu(e);return t&&t.alpha>0?t.hex:""};function h0(e){if(!Array.isArray(e))return"";let t=e.map(n=>Eu(String(n))).filter(n=>!!n&&n.alpha>0);if(!t.length)return"";let o=t[t.length-1].hex;for(let n=t.length-2;n>=0;n--)o=mo(o,t[n].hex,Math.min(1,t[n].alpha));return o}function fu(e,t){let o=ua(String(e.fg??"")),n=h0(e.bg);return o&&n&&(t==="light"||t==="dark")?{theme:t,color:o,behind:n}:void 0}function m0(e,t){let o=e[0],n=o.now??{},r=i=>typeof n[i]=="number"&&Number.isFinite(n[i])?n[i]:0;return{address:o.a,name:mu(o),parents:e.slice(1).map(i=>({address:i.a,name:mu(i),seen:fu(i,o.theme)})),seen:fu(o,o.theme),now:{size:r("size"),weight:r("weight"),spacing:r("spacing"),lineHeight:Math.round(r("lineHeight")*20)/20,padX:r("padX"),padY:r("padY"),radius:r("radius"),opacity:r("opacity"),color:ua(String(n.color??"")),background:ua(String(n.background??"")),width:r("width"),pic:n.pic===1},phone:V.width==="phone",...t?{piece:t}:{}}}var gu=0,f0=0;function g0(e,t){let o={},n={};for(let[r,i]of Zt(e,tn)){n[r]=[...new Set(ko(i).filter(s=>_e(s.entry)).map(s=>Ze(s.entry)))];for(let{section:s,slot:a,def:l,arrangement:c}of i){let d={component:pr(s,l.template),takes:l.kinds,mode:c.grid?"grid":"flow",axis:l.axis};c.lined&&(d.lined=!0);let p=c.grid||c.lined?c:ur(c,l);if(p.grid){d.cols=p.grid.cols;let u=p.pieces.filter(m=>!m.hidden);d.cells=u.map(m=>({id:m.id,cell:m.cell}));let h=Object.fromEntries(u.filter(m=>m.layer).map(m=>[m.id,m.layer]));Object.keys(h).length&&(d.layers=h);let b=l.grid?.place??l.layout?.cells??{};d.sizes=Object.fromEntries(Object.entries(b).map(([m,$])=>[m,{w:$.w,h:$.h}]))}o[`${s}/${a}`]=d}}return{gen:t,mode:V.width==="phone"||Fi.matches?"pick":"edit",slots:o,own:n,names:qt,selected:V.selectedRef??(V.selected?{address:V.selected.address}:null),scroll:V.scroll}}var ha={},Bi=null;async function co(){let e=++gu,t=ee("pv-status");t.textContent="Loading\u2026";try{let o=po();ma();let[n,r]=await Promise.all([en("base.json"),en(`pages/${V.page}.json`)]),i=Object.values(o.parts).map(b=>b.part),s={};await Promise.all(i.map(async b=>s[b]=await en(`parts/${b}.json`)));for(let b of Object.values(s))for(let m of Object.values(b.manifest.slots??{}))for(let[$,k]of Object.entries(m.blocks))k&&ku.set(k,$);if(e!==gu)return;let a={};for(let b of Ie){let m=s[o.parts[b].part];Object.assign(a,up(m.manifest,Mn(o,b),$=>m.blocks[$]?.fields))}hp(o.tokens)||delete a.cover,JSON.stringify(a)!==JSON.stringify(ha)&&(ha=a,Bi?.());let l=o.tokens.themes,c=!!l.light,d=!!l.dark;V.theme==="dark"&&!d&&(V.theme="light"),V.theme==="light"&&!c&&(V.theme="dark");for(let b of document.querySelectorAll("[data-theme-pick]")){let m=b.dataset.themePick;b.hidden=m==="dark"?!d:!c}let p=wp(o,{base:n,page:r,parts:s},V.page,{theme:V.theme,markPieces:!0,inspect:!0}).html,u=V.viewer==="member"?a0(p):p,h=++f0;Co.show(Up(kp(xp(u).html),g0(o,h),'"use strict";(()=>{var it=Object.defineProperty;var st=(n,e,t)=>e in n?it(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var k=(n,e,t)=>st(n,typeof e!="symbol"?e+"":e,t);var ae=["header","navigation","index","postRow","profile","topicList","memberList","boardStats"];var lt={newTopic:{label:"New Topic",macros:["A_POST"],size:"large"},reply:{label:"Add Reply",macros:["A_REPLY"],size:"large"},poll:{label:"New Poll",macros:["A_POLL"],size:"large"},closed:{label:"Closed",macros:["A_LOCKED_B","A_POLLONLY_B"],size:"large"},fastReply:{label:"Fast Reply",macros:["T_QREPLY"],size:"large"},topicOptions:{label:"Topic Options",macros:["T_OPTS"],size:"large"},addEvent:{label:"Add Event",macros:["CAL_NEWEVENT"],size:"large"},quote:{label:"Quote",macros:["P_QUOTE"],size:"small"},edit:{label:"Edit",macros:["P_EDIT"],size:"small"},delete:{label:"Delete",macros:["P_DELETE"],size:"small"},report:{label:"Report",macros:["P_REPORT"],size:"small"},pm:{label:"PM",macros:["P_MSG"],size:"small"},email:{label:"Email",macros:["P_EMAIL"],size:"small"},website:{label:"Website",macros:["P_WEBSITE"],size:"small"},card:{label:"Card",macros:["ADDRESS_CARD"],size:"small"}},jt=Object.keys(lt);var Me=/^[\\w.-]+(~\\d{1,2})?(\\/[\\w-]+)?@\\d+(\\.\\d+)*$/;var Ae=/^[a-z][a-z0-9-]{0,31}$/,Y=/^c\\d+$/;var K=class extends Error{},N=()=>{throw new K},U=n=>n&&typeof n=="object"&&!Array.isArray(n)?n:N();var Ce=n=>typeof n=="number"&&Number.isFinite(n)?n:N(),pt=n=>typeof n=="boolean"?n:N(),H=(n,e,t)=>typeof n=="string"&&n.length<=e&&(!t||t.test(n))?n:N(),V=(n,e)=>e.includes(n)?n:N();function dt(n){let e=U(n);return{section:V(e.section,ae),slot:H(e.slot,40,/^[\\w-]+$/)}}function Pe(n){let e=U(n),t=H(e.id,40);return!Ae.test(t)&&!Y.test(t)&&N(),{...dt(e),id:t}}function ft(n){let e=U(n);return e.piece!==void 0?{piece:Pe(e.piece)}:{address:H(e.address,200,Me)}}function _e(n,e){try{let t=U(n);if(t.gen!==e)return null;switch(t.t){case"armAdd":{let o={t:"armAdd",gen:e,kind:H(t.kind,40,/^[\\w-]+$/),own:pt(t.own)};return t.piece!==void 0&&(o.piece=Pe(t.piece)),o}case"pointer":return{t:"pointer",gen:e,phase:V(t.phase,["move","up","cancel"]),x:Ce(t.x),y:Ce(t.y)};case"find":return{t:"find",gen:e,hex:H(t.hex,7,/^#[0-9a-fA-F]{6}$/),kind:V(t.kind,["text","fill","line"])};case"select":return{t:"select",gen:e,ref:t.ref===null?null:ft(t.ref)};case"step":return{t:"step",gen:e,key:V(t.key,["Escape"])};default:return null}}catch(t){if(t instanceof K)return null;throw t}}var mt={w:4,h:1},pe=(n,e)=>n.section===e.section&&n.slot===e.slot,Oe=n=>(n.right-n.left)*(n.bottom-n.top),ht=(n,e)=>n.left>=e.left-1&&n.right<=e.right+1&&n.top>=e.top-1&&n.bottom<=e.bottom+1;function gt(n){let e={left:n.left-12,top:n.top-12,right:n.right+12,bottom:n.bottom+12};if(e.bottom-e.top<24){let t=(e.top+e.bottom)/2;e.top=t-24/2,e.bottom=t+24/2}if(e.right-e.left<24){let t=(e.left+e.right)/2;e.left=t-24/2,e.right=t+24/2}return e}function bt(n,e,t){let o=gt(n.rect);if(e.x<o.left||e.x>o.right||e.y<o.top||e.y>o.bottom||!n.takes.includes(t.kind)||t.component!==void 0&&t.component!==n.component)return!1;let r=!!t.piece&&t.component===n.component;return!(t.own&&((n.pieces.some(s=>s.id===t.kind)||n.cells?.some(s=>s.id===t.kind))&&!(t.piece&&pe(t.piece,n.slot))||n.ownInComponent.includes(t.kind)&&!r)||t.self?.some(i=>ht(n.rect,i)))}function $e(n,e,t){let o=n.filter(i=>bt(i,e,t));if(!o.length)return null;o.sort((i,s)=>s.depth-i.depth||Oe(i.rect)-Oe(s.rect));let r=o[0];return{target:r.mode==="grid"||r.xs?St(r,e,t):yt(r,e,t),at:r}}function xt(n,e,t){return t==="column"?(n.top+n.bottom)/2<e.y:e.y>n.bottom?!0:e.y<n.top?!1:(n.left+n.right)/2<e.x}function yt(n,e,t){let o=t.piece&&pe(t.piece,n.slot)?t.piece.id:void 0,r=n.pieces.filter(i=>i.id!==o&&xt(i.rect,e,n.axis)).length;return{kind:"insert",slot:n.slot,index:r}}function Ie(n,e){let t=0,o=1/0;return n.forEach(([r,i],s)=>{let l=e<r?r-e:e>i?e-i:0;l<o&&(o=l,t=s)}),t+1}var wt=(n,e)=>n.c<e.c+e.w&&e.c<n.c+n.w&&n.r<e.r+e.h&&e.r<n.r+n.h;function ue(n,e,t){return(n.cells??[]).filter(o=>o.id!==t&&wt(o.cell,e)).map(o=>o.id)}function St(n,e,t){let o=n.xs??[[n.rect.left,n.rect.right]],r=n.ys??[[n.rect.top,n.rect.bottom]],i=o.length,s=r.length,l=!!t.piece&&pe(t.piece,n.slot),a=l?t.piece.id:void 0,f=l&&t.size?t.size:n.sizes?.[t.kind]??mt,x=l&&t.grab?t.grab:[0,0],d=Math.max(1,Math.min(i,f.w)),u=Math.max(1,Math.min(s,f.h)),y=Ie(o,e.x),L=Ie(r,e.y),w=(S,R)=>({c:Math.max(1,Math.min(i-S+1,y-Math.min(x[0],S-1))),w:S,r:Math.max(1,Math.min(s-R+1,L-Math.min(x[1],R-1))),h:R}),T=w(d,u);if(!l&&!ue(n,{c:y,w:1,r:L,h:1}).length){for(;d>1&&ue(n,T=w(d,u)).length;)d--;for(;u>1&&ue(n,T=w(d,u)).length;)u--;T=w(d,u)}return{kind:"cell",slot:n.slot,cell:T}}var Et=4;function z(n,e){let t=0,o=1/0;return n.forEach(([r,i],s)=>{let l=e<r?r-e:e>i?e-i:0;l<o&&(o=l,t=s)}),t+1}function De(n,e,t){let o=n[Math.min(n.length,t.c)-1],r=n[Math.min(n.length,t.c+t.w-1)-1],i=e[Math.min(e.length,t.r)-1],s=e[Math.min(e.length,t.r+t.h-1)-1];return{left:o[0],top:i[0],right:r[1],bottom:s[1]}}var kt=(n,e)=>n.section===e.section&&n.slot===e.slot;function Rt(n,e,t,o){let r=n.filter(u=>u.empty&&u.takes.includes(o.kind)).map(u=>({...u.rect,key:`${u.slot.section}/${u.slot.slot}`}));if(!t||!e)return{target:null,spots:r};if(t.kind==="cell"){let u=e.xs??[[e.rect.left,e.rect.right]],y=e.ys??[[e.rect.top,e.rect.bottom]],L={target:t,spots:r,box:De(u,y,t.cell)};if(e.mode==="flow"){let w=y[0][0],T=y[Math.max(0,y.length-3)][1];L.grid=u.map(([S,R])=>({left:S,right:R,top:w,bottom:Math.max(T,w+24)}))}return L}let i=o.piece&&kt(o.piece,e.slot)?o.piece.id:void 0,s=e.pieces.filter(u=>u.id!==i);if(!s.length)return{target:t,spots:r,box:e.rect};let l=3,a=s[t.index],f=s[t.index-1];if(e.axis==="column"){let u=a?a.rect.top-l:f.rect.bottom+l,y=(a??f).rect;return{target:t,spots:r,bar:{left:y.left,right:y.right,top:u-2,bottom:u+2}}}let x=(a??f).rect,d=a?x.left-l:x.right+l;return{target:t,spots:r,bar:{left:d-2,right:d+2,top:x.top,bottom:x.bottom}}}function Tt(n,e,t,o,r,i){let{c:s,r:l}=n,a=n.c+n.w-1,f=n.r+n.h-1;return e.includes("e")&&(a=Math.max(s,Math.min(r,t))),e.includes("w")&&(s=Math.min(a,Math.max(1,t))),e.includes("s")&&(f=Math.max(l,Math.min(i,o))),e.includes("n")&&(l=Math.min(f,Math.max(1,o))),{...n,c:s,r:l,w:a-s+1,h:f-l+1}}var j=class{constructor(e){k(this,"host",e);k(this,"state","idle");k(this,"pointer",-1);k(this,"from",{x:0,y:0});k(this,"grab",null);k(this,"scene",[]);k(this,"now",null)}press(e,t,o,r,i=!1){return this.state!=="idle"?!1:(this.pointer=e,this.from={x:t,y:o},this.grab=r,this.state="pressed",i&&this.begin(t,o),!0)}move(e,t,o){if(!(this.state==="idle"||e!==this.pointer)){if(this.state==="pressed"){if(Math.hypot(t-this.from.x,o-this.from.y)<Et)return;this.begin(t,o);return}this.track(t,o)}}release(e,t,o){if(this.state==="idle"||e!==this.pointer)return;let r=this.state==="dragging";r&&this.track(t,o);let i=this.now,s=this.grab;if(this.end(),!(!r||!i)){if(s.kind==="resize"){let l=i.size;l&&(l.c!==s.cell.c||l.r!==s.cell.r||l.w!==s.cell.w||l.h!==s.cell.h)&&this.host.send({t:"resize",piece:s.piece,c:l.c,r:l.r,w:l.w,h:l.h});return}i.target&&(s.kind==="move"?this.host.send({t:"drop",piece:s.piece,target:i.target}):this.host.send({t:"add",target:i.target}))}}cancel(){this.state!=="idle"&&this.end()}rescan(){this.state==="dragging"&&(this.scene=this.host.scene())}listen(e){e.addEventListener("pointermove",t=>this.move(t.pointerId,t.clientX,t.clientY),!0),e.addEventListener("pointerup",t=>this.release(t.pointerId,t.clientX,t.clientY),!0),e.addEventListener("pointercancel",t=>{t.pointerId===this.pointer&&this.cancel()},!0),e.addEventListener("keydown",t=>{t.key==="Escape"&&this.state!=="idle"&&(t.preventDefault(),t.stopImmediatePropagation(),this.cancel())},!0),e.addEventListener("blur",()=>this.cancel()),e.addEventListener("scroll",()=>this.rescan(),!0)}lost(e){e===this.pointer&&this.cancel()}begin(e,t){this.state="dragging",this.scene=this.host.scene(),this.track(e,t)}track(e,t){let o=this.grab;if(o.kind==="resize"){let r=Tt(o.cell,o.edge,z(o.xs,e),z(o.ys,t),o.xs.length,o.ys.length);this.now={target:null,spots:[],box:De(o.xs,o.ys,r),size:r}}else{let r=$e(this.scene,{x:e,y:t},o.info);this.now=Rt(this.scene,r?.at??null,r?.target??null,o.info)}this.host.draw(this.now)}end(){this.state="idle",this.pointer=-1,this.grab=null,this.now=null,this.scene=[],this.host.draw(null)}};var Lt="@keyframes mwpvhl{0%,100%{outline-color:rgba(255,46,136,.95)}50%{outline-color:rgba(255,46,136,.25)}}[data-mw-found]{outline:3px solid #ff2e88!important;outline-offset:2px!important;animation:mwpvhl .7s ease-in-out 4}";function Ne(n,e,t){let o=n.defaultView;if(!n.querySelector("style[data-mw-find]")){let a=n.createElement("style");a.setAttribute("data-mw-find",""),a.textContent=Lt,n.head.appendChild(a)}for(let a of n.querySelectorAll("[data-mw-found]"))a.removeAttribute("data-mw-found");let r=parseInt(e.slice(1),16),i=`rgb(${r>>16&255}, ${r>>8&255}, ${r&255})`,s=[],l=n.body.getElementsByTagName("*");for(let a=0;a<l.length&&s.length<60;a++){let f=l[a],x=o.getComputedStyle(f);if(x.display==="none"||x.visibility==="hidden")continue;let d=f.getBoundingClientRect();if(d.width<2||d.height<2)continue;let u=!1;t==="text"?u=x.color===i&&[...f.childNodes].some(y=>y.nodeType===3&&!!y.textContent?.trim()):t==="line"?u=["Top","Right","Bottom","Left"].some(y=>parseFloat(x.getPropertyValue(`border-${y.toLowerCase()}-width`))>0&&x.getPropertyValue(`border-${y.toLowerCase()}-color`)===i):u=x.backgroundColor===i&&!s.some(y=>y.contains(f)),u&&s.push(f)}for(let a of s)a.setAttribute("data-mw-found","");return s[0]?.scrollIntoView({block:"center",behavior:"smooth"}),setTimeout(()=>s.forEach(a=>a.removeAttribute("data-mw-found")),3e3),s.length}var Ge="This link works on your real board. The preview shows five sample pages: Index, Forum, Topic, Profile and Member list.";function Mt(n){let e;try{e=new URL(n,"https://board.example/")}catch{return null}if(!(e.pathname.endsWith("index.php")||e.pathname.endsWith("/")))return null;let t=e.searchParams,o=t.get("act");return t.get("showforum")?"forum":t.get("showtopic")?"topic":t.get("showuser")?"profile":o==="Members"?"members":!o||o==="idx"?"index":null}function Be(n,e,t){n.addEventListener("click",o=>{let r=o.target?.closest?.("a[href]");if(!r)return;let i=(r.getAttribute("href")??"").trim(),s=i.toLowerCase();if(!s||s.startsWith("#")||s.startsWith("javascript:"))return;o.preventDefault();let l=Mt(i);l?e(l):t(Ge,o.clientY)},!0),n.addEventListener("submit",o=>{o.preventDefault(),t(Ge,o.target.getBoundingClientRect().bottom)},!0)}var G="#c2185b",vt=`\n:host{all:initial}\n*{box-sizing:border-box}\n#tools,#fb{position:fixed;inset:0;pointer-events:none}\nbutton{all:initial;position:fixed;display:none;align-items:center;justify-content:center;pointer-events:auto;touch-action:none;\n  min-width:24px;height:24px;padding:0 6px;border-radius:6px;background:${G};color:#fff;font:600 12px/1 system-ui,sans-serif;\n  box-shadow:0 2px 6px rgba(0,0,0,.35);cursor:grab;white-space:nowrap;user-select:none;-webkit-user-select:none}\nbutton:focus-visible{outline:2px solid #fff;outline-offset:1px}\n#sel{position:fixed;display:none;border:2px solid ${G};border-radius:2px}\n#ghosts>div{position:fixed;border:1px dashed rgba(194,24,91,.55);border-radius:2px}\n#tb{position:fixed;display:none;gap:3px;align-items:center;pointer-events:auto;padding:2px;border-radius:8px;background:#fff;box-shadow:0 2px 8px rgba(0,0,0,.35)}\n#tb button{position:static;display:flex;min-width:28px;height:28px}\n#tb button[hidden]{display:none}\n#tb button:disabled{opacity:.45;cursor:default}\n#trash{background:#b71c1c;cursor:pointer}\n#move{cursor:grab}\n#name,#parent,#settings{cursor:pointer}\n#tbnote{display:none;padding:0 6px;color:#333;font:12px/1 system-ui,sans-serif;white-space:nowrap}\n#menu{position:fixed;display:none;flex-direction:column;gap:2px;padding:4px;border-radius:8px;background:#fff;pointer-events:auto;box-shadow:0 2px 8px rgba(0,0,0,.35)}\n#menu button{position:static;display:flex;justify-content:flex-start;height:28px;cursor:pointer}\n.h{min-width:0;width:24px;height:24px;padding:0;background:transparent;box-shadow:none;border-radius:0}\n.h::after{content:"";width:10px;height:10px;background:#fff;border:2px solid ${G};border-radius:2px}\n@media (pointer:coarse){#tb button,#menu button{min-width:44px;height:44px}.h{width:44px;height:44px}}\n#tag{position:fixed;display:none;padding:2px 8px;border-radius:6px;background:${G};color:#fff;font:600 12px/1.5 system-ui,sans-serif;white-space:nowrap;box-shadow:0 2px 6px rgba(0,0,0,.3)}\n#bar{position:fixed;display:none;background:${G};border-radius:2px;box-shadow:0 0 0 1px #fff}\n#box{position:fixed;display:none;border:2px solid ${G};background:rgba(194,24,91,.14);border-radius:4px}\n#grid>div{position:fixed;border-left:1px dashed rgba(194,24,91,.35);border-right:1px dashed rgba(194,24,91,.35);background:rgba(194,24,91,.04)}\n#note{position:fixed;display:none;left:50%;transform:translateX(-50%);max-width:min(92vw,420px);padding:12px 16px;border-radius:8px;background:#1f2a2e;color:#fff;font:15px/1.45 system-ui,sans-serif;box-shadow:0 6px 24px rgba(0,0,0,.3)}\n#spots>div{position:fixed;border:2px dashed rgba(194,24,91,.7);border-radius:4px;background:rgba(194,24,91,.06)}\n`,q=["n","ne","e","se","s","sw","w","nw"];function B(n,e){n.style.display="block",n.style.left=`${e.left}px`,n.style.top=`${e.top}px`,n.style.width=`${Math.max(0,e.right-e.left)}px`,n.style.height=`${Math.max(0,e.bottom-e.top)}px`}var Z=class{constructor(e){k(this,"host");k(this,"root");k(this,"tools");k(this,"tag");k(this,"sel");k(this,"ghosts");k(this,"tbnote");k(this,"view",null);k(this,"bar");k(this,"box");k(this,"grid");k(this,"spots");k(this,"noteEl");k(this,"noteTimer");this.host=e.createElement("mw-overlay"),this.host.setAttribute("aria-hidden","true"),this.host.style.cssText="all:initial;position:fixed;inset:0;z-index:2147483646;pointer-events:none;display:block",this.root=this.host.attachShadow({mode:"open"});let t=e.createElement("style");t.textContent=vt;let o=(a,f,x,d="")=>{let u=e.createElement(a);return u.id=f,d&&(u.textContent=d),x.appendChild(u),u};this.root.appendChild(t);let r=o("div","fb",this.root);this.spots=o("div","spots",r),this.grid=o("div","grid",r),this.box=o("div","box",r),this.bar=o("div","bar",r);let i=o("div","tools",this.root);this.ghosts=o("div","ghosts",i),this.sel=o("div","sel",i);let s={};for(let a of q){let f=o("button",`h-${a}`,i);f.className="h",f.dataset.edge=a,f.title="Drag to resize",f.style.cursor=`${a}-resize`,s[a]=f}let l=o("div","tb",i);l.setAttribute("role","toolbar"),this.tools={bar:l,move:o("button","move",l,"\\u283F"),name:o("button","name",l),parent:o("button","parent",l,"\\u2934"),settings:o("button","settings",l,"\\u2699"),forward:o("button","forward",l,"\\u2B06"),backward:o("button","backward",l,"\\u2B07"),trash:o("button","trash",l,"\\u{1F5D1}"),menu:o("div","menu",i),handles:s},this.tbnote=o("span","tbnote",l),this.tools.move.title="Drag to move",this.tools.name.title="The boxes around it",this.tools.parent.title="Select the box around it",this.tools.settings.title="Its settings",this.tools.trash.title="Take it out",this.tools.forward.title="Bring forward",this.tools.backward.title="Send back",this.tag=o("div","tag",this.root),this.noteEl=o("div","note",this.root),this.noteEl.setAttribute("role","status"),e.documentElement.appendChild(this.host)}showSelection(e,t=this.view){let{bar:o,menu:r,handles:i,move:s,trash:l}=this.tools;this.view=e?t:null,this.ghosts.replaceChildren();for(let S of Object.values(i))S.style.display="none";if(!e||!t){this.sel.style.display="none",delete this.sel.dataset.ref,o.style.display="none",r.style.display="none";return}let a=this.host.ownerDocument,f=a.defaultView;this.sel.dataset.ref=t.ref,B(this.sel,{left:e.left-2,top:e.top-2,right:e.right+2,bottom:e.bottom+2});for(let S of t.others){let R=a.createElement("div");B(R,S),this.ghosts.appendChild(R)}this.tools.name.textContent=t.name,this.tools.parent.disabled=!t.chain.length,s.hidden=!t.move,l.hidden=!t.remove,this.tools.forward.hidden=this.tools.backward.hidden=!t.layers,this.tbnote.textContent=t.note??"",this.tbnote.style.display=t.note?"block":"none",o.style.display="flex";let x=o.offsetWidth,d=o.offsetHeight,u=e.top-d-6;if(u<2&&(u=e.top<2&&e.bottom>d+12?4:e.bottom+6),o.style.left=`${Math.max(2,Math.min(f.innerWidth-x-2,e.left))}px`,o.style.top=`${Math.max(2,Math.min(f.innerHeight-d-2,u))}px`,r.style.display!=="none"&&this.placeMenu(),!t.handles)return;let y=i.n.offsetWidth||24,L=e.right-e.left<40||e.bottom-e.top<40?y/2:0,w={w:e.left-L,c:(e.left+e.right)/2,e:e.right+L},T={n:e.top-L,c:(e.top+e.bottom)/2,s:e.bottom+L};for(let S of q){let R=S.includes("w")?w.w:S.includes("e")?w.e:w.c,v=S.includes("n")?T.n:S.includes("s")?T.s:T.c,A=i[S];A.style.display="flex",A.style.left=`${R-y/2}px`,A.style.top=`${v-y/2}px`}}toggleMenu(e=this.tools.menu.style.display==="none"){let{menu:t}=this.tools;if(!e||!this.view?.chain.length){t.style.display="none";return}let o=this.host.ownerDocument;t.replaceChildren(...this.view.chain.map((r,i)=>{let s=o.createElement("button");return s.textContent=r,s.dataset.level=String(i+1),s})),t.style.display="flex",this.placeMenu()}placeMenu(){let{menu:e,name:t}=this.tools,o=this.host.ownerDocument.defaultView,r=t.getBoundingClientRect();e.style.left=`${Math.max(2,Math.min(o.innerWidth-e.offsetWidth-2,r.left))}px`;let i=r.bottom+4;e.style.top=`${i+e.offsetHeight<o.innerHeight?i:Math.max(2,r.top-e.offsetHeight-4)}px`}showTag(e,t=0,o=0){if(!e){this.tag.style.display="none";return}let r=this.host.ownerDocument.defaultView;this.tag.textContent=e,this.tag.style.display="block";let i=this.tag.offsetWidth;this.tag.style.left=`${Math.max(4,Math.min(r.innerWidth-i-4,t+14))}px`,this.tag.style.top=`${Math.max(4,o-28)}px`}note(e,t){let o=this.host.ownerDocument.defaultView;this.noteEl.textContent=e,this.noteEl.style.display="block",this.noteEl.style.top=`${Math.max(8,Math.min(o.innerHeight-130,t+18))}px`,clearTimeout(this.noteTimer),this.noteTimer=setTimeout(()=>this.noteEl.style.display="none",3500)}draw(e){if(this.bar.style.display="none",this.box.style.display="none",this.spots.replaceChildren(),this.grid.replaceChildren(),!e)return;let t=this.host.ownerDocument;for(let o of e.spots){let r=t.createElement("div");r.dataset.slot=o.key,B(r,o),this.spots.appendChild(r)}for(let o of e.grid??[]){let r=t.createElement("div");B(r,o),this.grid.appendChild(r)}e.bar&&B(this.bar,e.bar),e.box&&B(this.box,e.box)}};var At="[data-mw-hover]{outline:2px dashed #ff2e88!important;outline-offset:1px!important;cursor:pointer!important}";function Ct(n){if(n==="transparent")return 0;let e=n.indexOf("/");return e>=0?parseFloat(n.slice(e+1)):n.startsWith("rgba(")?parseFloat(n.slice(5,-1).split(",")[3]):1}function Pt(n,e){let t=[];for(;e;e=e.parentElement){let o=n.getComputedStyle(e).backgroundColor,r=Ct(o);if(r>0&&t.push(o),r>=1)return t}return t.push("rgb(255, 255, 255)"),t}var Q=n=>{let e=n;for(;e&&e.nodeType===1&&!e.hasAttribute("data-mw-el");)e=e.parentElement;return e&&e.nodeType===1?e:null};function _t(n){let e=n.tagName.toLowerCase();return e==="a"?"Link":e==="img"?"Picture":/^h[1-6]$/.test(e)?"Heading":e==="button"?"Button":e==="input"||e==="select"||e==="textarea"?"Box to type in":["p","span","b","i","em","strong"].includes(e)?"Words":e==="ul"||e==="ol"?"List":e==="li"?"List item":"Box"}function de(n,e){let t=n.closest("[data-mw-piece]"),o=t&&e[t.getAttribute("data-mw-kind")??""];return t===n&&o?o:_t(n)+(o?` in ${o}`:"")}function Fe(n,e){let t=n.document,o=[];for(let l=Q(e);l&&(o.push({a:l.getAttribute("data-mw-el"),tag:l.tagName.toLowerCase(),text:(l.textContent??"").trim().slice(0,60),fg:n.getComputedStyle(l).color,bg:Pt(n,l)}),!(o.length>12));l=Q(l.parentElement));if(!o.length)return o;let r=Q(e),i=n.getComputedStyle(r),s=l=>parseFloat(l)||0;return o[0].theme=t.documentElement.getAttribute("data-theme")==="dark"?"dark":"light",o[0].now={size:s(i.fontSize),weight:s(i.fontWeight),spacing:s(i.letterSpacing),lineHeight:i.lineHeight==="normal"?1.3:s(i.lineHeight)/(s(i.fontSize)||16),padX:s(i.paddingLeft),padY:s(i.paddingTop),radius:s(i.borderTopLeftRadius),opacity:s(i.opacity),color:i.color,background:i.backgroundColor,width:Math.round(r.getBoundingClientRect().width),pic:r.tagName==="IMG"||r.querySelector("img")||i.backgroundImage.includes("url(")?1:0},o}function We(n,e,t,o){let r=n.defaultView,i=n.createElement("style");i.setAttribute("data-mw-frame",""),i.textContent=At,n.head.append(i);let s=null,l=(a,f,x)=>{if(a===t.host){t.showTag(null);return}let d=o()?null:Q(a);d!==s&&(s?.removeAttribute("data-mw-hover"),s=d,s?.setAttribute("data-mw-hover","")),t.showTag(d?de(d,e.names):null,f,x)};return n.addEventListener("mouseleave",()=>l(null,0,0)),r.addEventListener("submit",a=>{a.preventDefault(),a.stopImmediatePropagation()},!0),{hover:l}}function He(n,e){for(let t of["contextmenu","copy","cut","dragstart"])n.addEventListener(t,o=>o.preventDefault(),!0);n.addEventListener("keydown",t=>{let o=t.key.toLowerCase();(t.ctrlKey||t.metaKey)&&(o==="z"||o==="y")&&(t.preventDefault(),e({key:t.key,ctrl:t.ctrlKey,meta:t.metaKey,shift:t.shiftKey}))},!0)}var fe={w:160,wMax:480},Xe=40,Ye="data-mw-piece";function J(n){let e=n.getBoundingClientRect();return e.width<=0&&e.height<=0?null:{left:e.left,top:e.top,right:e.right,bottom:e.bottom}}var It=n=>n.length?n.reduce((e,t)=>({left:Math.min(e.left,t.left),top:Math.min(e.top,t.top),right:Math.max(e.right,t.right),bottom:Math.max(e.bottom,t.bottom)})):null;function me(n){let e=0;for(let t=n.parentElement;t;t=t.parentElement)t.hasAttribute(Ye)&&e++;return e}function $t(n){let[e,t]=n.split("/");return{section:e,slot:t}}function Ve(n,e){let t=[];for(let o of n){let r=o.getAttribute(Ye);if(!r||!r.startsWith(e+"/"))continue;let i=J(o);i&&t.push({id:r.slice(e.length+1),rect:i,el:o})}return t}function he(n,e,t,o,r){return{slot:$t(n),component:e.component,rect:o,depth:r,takes:e.takes,ownInComponent:t.own[e.component]??[],mode:e.mode,axis:e.axis,pieces:[],...e.sizes?{sizes:e.sizes}:{}}}function ze(n,e,t,o,r){let i=n&&n!=="none"?n.split(/\\s+/).map(a=>parseFloat(a)).filter(a=>Number.isFinite(a)):[],s=i.length?i:Array.from({length:Math.max(1,r)},()=>(t-o*(r-1))/Math.max(1,r)),l=e;return s.map(a=>{let f=[l,l+a];return l+=a+o,f})}function ge(n,e,t,o){let r=J(n);if(!r)return null;let i=n.ownerDocument.defaultView.getComputedStyle(n),s=S=>parseFloat(S)||0,l=r.left+s(i.paddingLeft)+s(i.borderLeftWidth),a=r.top+s(i.paddingTop)+s(i.borderTopWidth),f=r.right-r.left-s(i.paddingLeft)-s(i.paddingRight),x=r.bottom-r.top-s(i.paddingTop)-s(i.paddingBottom),d=s(i.columnGap),u=s(i.rowGap),y=(t.cells??[]).reduce((S,R)=>Math.max(S,R.cell.r+R.cell.h-1),1),L=ze(i.gridTemplateColumns,l,f,d,t.cols??12),w=ze(i.gridTemplateRows,a,x,u,y);for(let S=0;S<2;S++){let R=w[w.length-1][1];w.push([R+u,R+u+Xe])}let T=he(e,t,o,{...r,bottom:Math.max(r.bottom,w[w.length-1][1])},me(n));return T.pieces=Ve([...n.children],e).map(({id:S,rect:R})=>({id:S,rect:R})),T.xs=L,T.ys=w,T.cells=t.cells??[],T}function ee(n,e,t,o){let r=Math.max(1,(e-n-o*(t-1))/t);return Array.from({length:t},(i,s)=>[n+s*(r+o),n+s*(r+o)+r])}function Dt(n,e){if(e.mode!=="flow"||e.lined||!e.cells||!e.cols)return;let t=e.cells.reduce((o,r)=>Math.max(o,r.cell.r+r.cell.h-1),1);n.xs=ee(n.rect.left,n.rect.right,e.cols,8),n.ys=Nt(n,e.cells,t);for(let o=0;o<2;o++){let r=n.ys[n.ys.length-1][1];n.ys.push([r+6,r+6+Xe])}n.cells=e.cells}function Nt(n,e,t){let o=Array(t+2).fill(void 0),r=Array(t+2).fill(void 0);for(let l of n.pieces){let a=e.find(x=>x.id===l.id)?.cell;if(!a)continue;o[a.r]=Math.min(o[a.r]??1/0,l.rect.top);let f=a.r+a.h-1;r[f]=Math.max(r[f]??-1/0,l.rect.bottom)}let i=ee(n.rect.top,n.rect.bottom,t,6),s=[];for(let l=1;l<=t;l++){let a=s[l-2]?.[1]??n.rect.top-6,f=Math.max(o[l]??i[l-1][0],a+1),x=r[l]??(o[l+1]!==void 0?o[l+1]-6:i[l-1][1]);x<=f&&(x=f+8),s.push([f,x])}return s}function be(n,e){let t=[],o=n.createTreeWalker(n.body??n.documentElement,128);for(let r=o.nextNode();r;r=o.nextNode()){let i=/^mw-slot (\\w+\\/[\\w-]+)$/.exec(r.data.trim()),s=i&&e.slots[i[1]];if(!i||!s)continue;let l=i[1],a=[];for(let u=r.nextSibling;u&&!(u.nodeType===8&&u.data.trim()==="/mw-slot");u=u.nextSibling)u.nodeType===1&&a.push(u);let f=Ve(a,l),x=It(f.map(u=>u.rect));if(!x)continue;let d=he(l,s,e,x,me(r));d.pieces=f.map(({id:u,rect:y})=>({id:u,rect:y})),Dt(d,s),t.push(d)}for(let r of n.querySelectorAll("[data-mw-grid]")){let i=r.getAttribute("data-mw-grid"),s=e.slots[i],l=s&&ge(r,i,s,e);l&&t.push(l)}for(let r of n.querySelectorAll("mw-drop[data-mw-slot]")){let i=r.getAttribute("data-mw-slot"),s=e.slots[i];if(!s)continue;let l=r.getBoundingClientRect();if(!l.left&&!l.top&&!l.width&&!l.height&&!r.offsetParent)continue;let a=r.parentElement;for(;a&&n.defaultView.getComputedStyle(a).display==="contents";)a=a.parentElement;let f=a?a.getBoundingClientRect().right-l.left:fe.w,x=Math.max(fe.w,Math.min(fe.wMax,f)),d=he(i,s,e,{left:l.left,top:l.top,right:l.left+x,bottom:l.top+48},me(r));s.mode==="flow"&&!s.lined&&s.cols&&(d.xs=ee(d.rect.left,d.rect.right,s.cols,8),d.ys=[[d.rect.top,d.rect.bottom]],d.cells=[]),d.empty=!0,t.push(d)}return Gt(t.filter(r=>r.empty)),t}function Gt(n){let e=new Set;for(let t of n){if(e.has(t))continue;let o=n.filter(l=>Math.abs(l.rect.left-t.rect.left)<1&&Math.abs(l.rect.top-t.rect.top)<1);if(o.forEach(l=>e.add(l)),o.length<2)continue;let{left:r,right:i}=t.rect,s=(i-r-4*(o.length-1))/o.length;o.forEach((l,a)=>{l.rect={...l.rect,left:r+a*(s+4),right:r+a*(s+4)+s},l.xs&&(l.xs=ee(l.rect.left,l.rect.right,l.xs.length,8))})}}var Ke=["data-mw-piece","data-mw-el"];function Bt(n,e){for(let t=e;t;t=t.parentElement){let o=n.getComputedStyle(t).position;if(o==="fixed"||o==="sticky")return!0}return!1}function Ft(n,e,t,o){let r=0;for(let i of n.querySelectorAll(`[${e}]`)){if(i===o)return r;i.getAttribute(e)===t&&r++}return 0}function Wt(n){let e=n.defaultView,t=e.scrollY;for(let o of[.15,.3,.5]){let r=n.elementFromPoint(e.innerWidth/2,e.innerHeight*o);for(;r&&!Ke.some(l=>r.hasAttribute(l));)r=r.parentElement;if(!r||Bt(e,r))continue;let i=Ke.find(l=>r.hasAttribute(l)),s=r.getAttribute(i);return{value:`${i==="data-mw-piece"?"p":"e"}:${s}#${Ft(n,i,s,r)}`,offset:r.getBoundingClientRect().top,top:t}}return{value:null,offset:0,top:t}}function Ht(n,e){for(let t=e.parentElement;t&&t!==t.ownerDocument.body&&t!==t.ownerDocument.documentElement;t=t.parentElement){let o=n.getComputedStyle(t).overflowY;if((o==="auto"||o==="scroll")&&t.scrollHeight>t.clientHeight)return t}return null}function Ue(n,e){if(!e)return;let t=n.defaultView,o=e.value&&/^([pe]):(.+)#(\\d+)$/.exec(e.value);if(o){let r=o[1]==="p"?"data-mw-piece":"data-mw-el",i=[...n.querySelectorAll(`[${r}]`)].filter(s=>s.getAttribute(r)===o[2])[Number(o[3])];if(i){let s=i.getBoundingClientRect().top-e.offset,l=Ht(t,i);l?l.scrollTop+=s:t.scrollBy(0,s);return}}t.scrollTo(0,e.top)}function je(n,e){let t;n.addEventListener("scroll",()=>{clearTimeout(t),t=setTimeout(()=>e(Wt(n)),100)},!0)}var te=n=>n?"address"in n?`a:${n.address}`:`p:${n.piece.section}/${n.piece.slot}/${n.piece.id}`:"",ne=(n,e)=>te(n)===te(e);function qe(n,e){let t=e;for(let o=0;t&&o<64;o++){if(n.exists(t)&&!n.locked(t))return t;t=n.parent(t)}return null}function Ze(n,e,t){let o=n.children(e?n.parent(e):null).filter(i=>!n.locked(i));if(!o.length)return e;if(!e)return t===1?o[0]:o[o.length-1];let r=o.findIndex(i=>ne(i,e));return r<0?o[0]:o[(r+t+o.length)%o.length]}function xe(n,e,t){let o=n.selected&&t.exists(n.selected)?n.selected:null;switch(e.t){case"click":return{selected:qe(t,e.target)};case"background":return{selected:null};case"escape":return{selected:o?qe(t,t.parent(o)):null};case"tab":return{selected:Ze(t,o,1)};case"shiftTab":return{selected:Ze(t,o,-1)};case"enter":return o?{selected:t.children(o).find(i=>!t.locked(i))??o}:{selected:null};case"redraw":return{selected:o}}}var ye="[data-mw-el],[data-mw-piece]";function _(n){let e=n&&/^(\\w+)\\/([\\w-]+)\\/([\\w-]+)$/.exec(n);return e?{section:e[1],slot:e[2],id:e[3]}:null}var zt=n=>`${n.section}/${n.slot}/${n.id}`;function we(n){return(n&&n.nodeType===1?n:n?.parentElement??null)?.closest?.(ye)??null}function $(n){let e=_(n.getAttribute("data-mw-piece"));return e?{piece:e}:{address:n.getAttribute("data-mw-el")}}function F(n,e){let[t,o]="piece"in e?["data-mw-piece",zt(e.piece)]:["data-mw-el",e.address];return[...n.querySelectorAll(`[${t}]`)].filter(r=>r.getAttribute(t)===o&&!("address"in e&&r.hasAttribute("data-mw-piece")))}function P(n){let e=n.getBoundingClientRect();if(e.width>0||e.height>0)return{left:e.left,top:e.top,right:e.right,bottom:e.bottom};let t=null;for(let o of n.children){let r=P(o);r&&(t=t?{left:Math.min(t.left,r.left),top:Math.min(t.top,r.top),right:Math.max(t.right,r.right),bottom:Math.max(t.bottom,r.bottom)}:r)}return t}function X(n,e){return e.find(t=>{let o=P(t);return o&&o.bottom>0&&o.top<n.innerHeight})??e[0]??null}function D(n){return n.parentElement?.closest(ye)??null}var oe=n=>n.hasAttribute("data-mw-lock");function Qe(n,e){let t=n.defaultView,o=i=>{let s=F(n,i),l=e();if(l){let a=s.find(f=>f===l||f.contains(l)||l.contains(f));if(a)return a}return X(t,s)},r=i=>{let s=i??n.body;return s?[...s.querySelectorAll(ye)].filter(l=>D(l)===i&&P(l)).map($):[]};return{parent:i=>{let s=o(i),l=s&&D(s);return l?$(l):null},children:i=>r(i?o(i):null),exists:i=>{let s=o(i);return!!s&&!!P(s)},locked:i=>{let s=o(i);return!s||oe(s)}}}var Se=-2,Xt=1500,Yt=4;function Vt(n){let e=n.__MW;if(!e)return;let t=e,o=n.document,r=c=>n.parent.postMessage({...c,gen:t.gen},"*"),i=t.mode==="edit",s=new Z(o),l=!1,a=new j({scene:()=>be(o,t),send:c=>r(c),draw:c=>{s.draw(c),c?(o.documentElement.setAttribute("data-mw-dragging",""),l=!0,y&&(v(y,!1),y=null),s.showSelection(null)):(o.documentElement.removeAttribute("data-mw-dragging"),re())}}),f=()=>a.state==="dragging";a.listen(n),He(o,c=>r({t:"key",...c})),Be(o,c=>r({t:"go",page:c}),(c,p)=>s.note(c,p));let x=We(o,t,s,f),d=null,u=null,y=null,L=Qe(o,()=>u),w=c=>c?.closest("[data-mw-piece]")??null,T=c=>c.parentElement?.hasAttribute("data-mw-grid")?c.parentElement:null,S=c=>de(c,t.names),R=(c=!1)=>{if(!d||!u){r({t:"select",ref:null,chain:[]});return}let p=Fe(n,u);if(!p.length)return;let m=_(w(u)?.getAttribute("data-mw-piece")??null);r({t:"select",ref:d,chain:p,...m?{piece:m}:{},...c?{open:!0}:{}})};function v(c,p=!0){let m=c?$(c):null,h=!ne(m,d)||c!==u;d=m,u=c,s.toggleMenu(!1),re(),p&&h&&R()}function A(c){let p=xe({selected:d},c,L).selected;if(!p)return v(null);let m=F(o,p),h=u?m.find(b=>b.contains(u)||u.contains(b)):void 0;v(h??X(n,m))}function re(){if(f())return;let c=u&&u.isConnected?P(u):null;if(!u||!c){s.showSelection(null);return}let p=w(u),m=p===u,h=F(o,$(u)).filter(E=>E!==u).map(P).filter(E=>!!E),b=[];for(let E=D(u);E&&b.length<12;E=D(E))!oe(E)&&P(E)&&b.push(S(E));let g=[];p&&!m&&g.push(`Moves the ${S(p)}`),h.length&&g.push(`Changes every one (${h.length+1})`),s.showSelection(c,{name:S(u),chain:b,move:i&&!!p&&!!ie(p,c.left,c.top),remove:i&&!!p,handles:i&&m&&!!ke(p,"se"),layers:i&&!!p&&!!T(p),...g.length?{note:g.join(" \\xB7 ")}:{},others:h,ref:te(d)})}let Ee=(c,p,m)=>{let h=`${p.section}/${p.slot}`,b=T(c);return b?ge(b,h,m,t):be(o,t).find(g=>g.xs&&`${g.slot.section}/${g.slot.slot}`===h&&g.pieces.some(E=>E.id===p.id))??null},ie=(c,p,m)=>{let h=_(c.getAttribute("data-mw-piece")),b=h&&t.slots[`${h.section}/${h.slot}`];if(!h||!b)return null;let g=c.getAttribute("data-mw-kind")??h.id,E=J(c),C={kind:"move",piece:h,info:{piece:h,component:b.component,kind:g,own:!Y.test(h.id),...E?{self:[E]}:{}}},M=b.cells?.find(I=>I.id===h.id)?.cell,O=M&&Ee(c,h,b);return M&&O?.xs&&O.ys&&(C.info.size={w:M.w,h:M.h},C.info.grab=[Math.max(0,Math.min(M.w-1,z(O.xs,p)-M.c)),Math.max(0,Math.min(M.h-1,z(O.ys,m)-M.r))]),C},ke=(c,p)=>{let m=_(c.getAttribute("data-mw-piece")),h=m&&t.slots[`${m.section}/${m.slot}`],b=h?.cells?.find(E=>E.id===m.id)?.cell,g=m&&h&&b&&Ee(c,m,h);return g&&g.xs&&g.ys?{kind:"resize",piece:m,cell:b,edge:p,xs:g.xs,ys:g.ys.slice(0,-1)}:null},se=(c,p,m)=>{if(!p||!a.press(c.pointerId,c.clientX,c.clientY,p))return!1;c.preventDefault(),n.focus();try{m?.setPointerCapture(c.pointerId)}catch{}return!0},Re=()=>{let c=_(w(u)?.getAttribute("data-mw-piece")??null);!i||!c||(r({t:"remove",piece:c}),v(null,!1))};if(i){let{move:c,trash:p,handles:m}=s.tools;c.addEventListener("pointerdown",b=>{let g=w(u);b.button===0&&g&&se(b,ie(g,b.clientX,b.clientY),c)});for(let b of q)m[b].addEventListener("pointerdown",g=>{let E=w(u);g.button===0&&E&&E===u&&se(g,ke(E,b),m[b])});for(let b of[c,...Object.values(m)])b.addEventListener("lostpointercapture",g=>a.lost(g.pointerId));p.addEventListener("click",()=>Re());let h=b=>{let g=_(w(u)?.getAttribute("data-mw-piece")??null);g&&r({t:"layer",piece:g,to:b})};s.tools.forward.addEventListener("click",()=>h("forward")),s.tools.backward.addEventListener("click",()=>h("backward")),o.addEventListener("pointerdown",b=>{if(b.button!==0||b.target===s.host||a.state!=="idle")return;let g=we(b.target);if(!g)return;let E=u&&(u===g||u.contains(g))?w(u):null,C=E??w(g);C&&(y=E?null:C,se(b,ie(C,b.clientX,b.clientY),null)||(y=null))},!0)}let le={x:0,y:0};o.addEventListener("pointerdown",c=>le={x:c.clientX,y:c.clientY},!0),n.addEventListener("click",c=>{if(c.target===s.host)return;if(c.preventDefault(),c.stopImmediatePropagation(),y=null,l){l=!1;return}if(Math.hypot(c.clientX-le.x,c.clientY-le.y)>Yt)return;let p=we(c.target);if(!p)return A({t:"background"});let m=xe({selected:d},{t:"click",target:$(p)},L).selected,h=p;for(;h&&m&&!ne($(h),m);)h=D(h);v(m?h:null)},!0);let{name:Je,parent:et,settings:tt,menu:nt}=s.tools;Je.addEventListener("click",()=>s.toggleMenu()),et.addEventListener("click",()=>A({t:"escape"})),tt.addEventListener("click",()=>R(!0)),nt.addEventListener("click",c=>{let p=Number(c.composedPath()[0]?.dataset?.level??0),m=u;for(let h=0;m&&h<p;)m=D(m),m&&!oe(m)&&P(m)&&h++;m&&v(m)}),n.addEventListener("keydown",c=>{if(a.state!=="idle")return;let p=c.key;if(p==="Escape"&&d)A({t:"escape"});else if(p==="Tab"&&d)A({t:c.shiftKey?"shiftTab":"tab"});else if(p==="Enter"&&d)A({t:"enter"});else if((p==="Delete"||p==="Backspace")&&d&&i)Re();else if(p.startsWith("Arrow")&&d&&i)ot(p,c.shiftKey);else return;c.preventDefault(),c.stopImmediatePropagation()},!0);function ot(c,p){let m=w(u),h=_(m?.getAttribute("data-mw-piece")??null),b=h&&t.slots[`${h.section}/${h.slot}`],g=b?.cells?.find(I=>I.id===h.id)?.cell;if(!h||!b||!g||!b.cols)return;let E=c==="ArrowLeft"?-1:c==="ArrowRight"?1:0,C=c==="ArrowUp"?-1:c==="ArrowDown"?1:0;if(p){let I=g.w+E,Le=g.h+C;I>=1&&Le>=1&&g.c+I-1<=b.cols&&r({t:"resize",piece:h,c:g.c,r:g.r,w:I,h:Le});return}let M=g.c+E,O=g.r+C;M<1||O<1||M+g.w-1>b.cols||r({t:"drop",piece:h,target:{kind:"cell",slot:{section:h.section,slot:h.slot},cell:{...g,c:M,r:O}}})}let ce=0,Te=()=>{ce||(ce=n.requestAnimationFrame(()=>{ce=0,a.state==="idle"&&re()}))};n.addEventListener("scroll",Te,!0),n.addEventListener("resize",Te),o.addEventListener("pointermove",c=>x.hover(c.target,c.clientX,c.clientY),!0);let W=null,rt=c=>{if(!c.piece)return{kind:"add",info:{kind:c.kind,own:c.own}};let p=t.slots[`${c.piece.section}/${c.piece.slot}`];return p?{kind:"move",piece:c.piece,info:{piece:c.piece,component:p.component,kind:c.kind,own:c.own}}:null};n.addEventListener("message",c=>{if(c.source!==n.parent)return;let p=_e(c.data,t.gen);if(p){if(p.t==="select")v(p.ref?X(n,F(o,p.ref)):null,!1);else if(p.t==="step")A({t:"escape"});else if(p.t==="find")r({t:"found",count:Ne(o,p.hex,p.kind)});else if(p.t==="armAdd")W=i?{kind:p.kind,own:p.own,...p.piece?{piece:p.piece}:{}}:null;else if(p.t==="pointer")if(p.phase==="cancel")W=null,a.cancel();else if(a.state==="idle"&&W&&p.phase==="move"){let m=rt(W);m&&a.press(Se,p.x,p.y,m,!0)}else p.phase==="move"?a.move(Se,p.x,p.y):(W=null,a.release(Se,p.x,p.y))}}),je(o,c=>r({t:"scroll",anchor:c})),new Promise(c=>o.readyState==="complete"?c():n.addEventListener("load",()=>c())).then(()=>Promise.race([o.fonts?.ready??Promise.resolve(),new Promise(c=>setTimeout(c,Xt))])).then(()=>{if(Ue(o,t.scroll),t.selected){let c=X(n,F(o,t.selected));c&&P(c)?v(c,!1):r({t:"select",ref:null,chain:[]})}r({t:"ready"})})}Vt(window);})();\n'),h),Ii(),t.textContent=""}catch(o){console.error(o),t.textContent="The preview didn't load. Please refresh the page and try again."}vu?.draw();for(let o of document.querySelectorAll("[data-page]"))o.setAttribute("aria-pressed",String(o.dataset.page===V.page));for(let o of document.querySelectorAll("[data-theme-pick]"))o.setAttribute("aria-pressed",String(o.dataset.themePick===V.theme));for(let o of document.querySelectorAll("[data-viewer]"))o.setAttribute("aria-pressed",String(o.dataset.viewer===V.viewer));for(let o of document.querySelectorAll("[data-width]"))o.setAttribute("aria-pressed",String(o.dataset.width===V.width))}var bu={desktop:1280,tablet:768,phone:375};function Ii(){let e=ee("pv-fit"),t=ee("pv-zoom"),o=e.parentElement,n=parseFloat(getComputedStyle(o).paddingLeft)+parseFloat(getComputedStyle(o).paddingRight),r=Math.max(200,o.clientWidth-n),i=V.width==="desktop"?Math.max(r,bu.desktop):bu[V.width],s=r<i,a=s&&!V.zoom?r/i:1,l=Math.round(innerHeight*(Fi.matches?.42:.8));for(let c of Co.all())c.style.width=`${i}px`,c.style.height=`${Math.round(l/a)}px`,c.style.transform=a<1?`scale(${a})`:"";e.style.width=`${Math.min(r,i*a)}px`,e.style.height=`${l}px`,e.classList.toggle("pv-zoomed",s&&V.zoom),t.hidden=!s,t.setAttribute("aria-pressed",String(V.zoom)),t.textContent=V.zoom?"Fit to screen":"Zoom in"}var wu,b0=()=>{clearTimeout(wu),wu=setTimeout(()=>{co()},180)};async function w0(){let[e,t,o,n]=await Promise.all([en("specs.json"),en("parts.json"),en("fonts.json"),en("library.json")]);tn=n,Pn=e,Co=new Ri(ee("pv-fit"),ee("pv-frame"),c0,hu);let r=ee("pv-spec");for(let A of e)r.append(Object.assign(document.createElement("option"),{value:A.id,textContent:A.name}));e.length===1&&(r.hidden=!0,r.previousElementSibling?.removeAttribute("for"),Object.assign(ee("pv-base"),{hidden:!1,textContent:e[0].name})),V.spec=e[0].id,e[0].spec.tokens.themes.defaultTheme==="dark"&&(V.theme="dark");let i=jp(ee("pv-tune"),{parts:t,lib:tn,dispatch(A){Jt=null;let L=zt().dispatch(A);return L.ok&&L.notes.length&&tt(L.notes.join(". ")+"."),L},fonts:o.groups,spec:po,theme:()=>{let A=po().tokens.themes;return A[V.theme]||(V.theme=A.light?"light":"dark"),V.theme},change(A,L){Jt=null,zt().look("panel",A),L?i.redraw():i.refresh(),b0()},fieldRoles:()=>ha,picked:()=>V.selected,splitParts:A=>d0(A).map(L=>qt[L]),splitPiece:A=>{let L=Su(A);if(!L)return;Cr();let K=zt().dispatch({t:"split",piece:L});K.ok||(tt(K.reason),i.redraw())},pick(A){if(!A){Cr(),Co.post({t:"select",ref:null}),i.redraw();return}let L=V.selected;if(L?.address===A){i.redraw();return}let K=L?L.parents.findIndex(X=>X.address===A):-1;L&&K>=0?V.selected={address:A,name:L.parents[K].name,parents:L.parents.slice(K+1),now:{...L.now,padX:0,padY:0,radius:0,color:"",background:""},seen:L.parents[K].seen,phone:L.phone}:V.selected={address:A,name:Lu(A),parents:[],now:{size:0,weight:0,spacing:0,lineHeight:0,padX:0,padY:0,radius:0,opacity:0,color:"",background:"",width:0},phone:V.width==="phone"},V.selectedRef={address:A},Co.post({t:"select",ref:{address:A}}),i.redraw()},showColor(A,L){Jt={hex:A,kind:L,pages:["index","topic","profile","forum","members"].filter(K=>K!==V.page)},hu()},showPage(A){V.page!==A&&(V.page=A,V.scroll=null,co())},reset(){aa()}});Bi=()=>i.redraw(),vu=new _i(ee("pv-add"),ee("pv-drawer"),{spec:po,lib:()=>tn,page:()=>V.page,phone:()=>V.width==="phone"||Fi.matches,stage:()=>Co,componentName:(A,L)=>A==="wrapper"?"Header and menu":Cu[A.split(":")[1]??""]??Ys[L],arm:A=>zi=A}),aa=()=>{let A=ge.spec??(Pn.find(L=>L.id===V.spec)??Pn[0]).spec;zt().load(A),Oi()},ee("pv-back").addEventListener("click",()=>aa()),addEventListener("keydown",A=>{A.key==="Escape"&&V.selected&&!A.target?.closest?.("input, textarea, wa-select, wa-dialog, .cp-panel")&&Co.post({t:"step",key:"Escape"})});let s=()=>i.redraw();ge.member=await ou();let a=new URLSearchParams(location.search).get("skin"),l=lu();if(ge.member){await pa().catch(()=>{});let A=a??l?.savedId;if(A&&ge.list.some(L=>L.id===A)){await pu(A,s);let L=l&&l.savedId===A?ca(l.spec):null;l&&L&&(zt().load(L),ee("pv-name").value=l.name,tt("Your unsaved changes are back. Press Save changes to keep them."))}}let c=!ge.id&&l&&!l.savedId&&Pn.some(A=>A.id===l.base)?ca(l.spec):null;l&&c&&(V.spec=l.base,r.value=l.base,zt().load(c,!0),ee("pv-name").value=l.name,tt(ge.member?"Your unsaved changes are back. Press Save to keep them.":"Your changes from last time are back.")),Di(),ee("pv-name").addEventListener("input",da),ee("pv-save").addEventListener("click",()=>{uu(!1)}),ee("pv-save-new").addEventListener("click",()=>{uu(!0)}),ee("pv-saved").addEventListener("change",A=>{let L=A.target.value;L&&pu(L,s)}),ee("pv-delete").addEventListener("click",async()=>{let A=ee("pv-name").value||"this skin";if(!(!ge.id||!confirm(`Delete ${A}? This can't be undone.`))){try{await su(ge.id),ge.id="",ge.spec=null,history.replaceState(null,"",location.pathname),await pa(),da(),tt(`Deleted ${A}. What's on screen stays until you leave or press Undo all changes.`)}catch(L){tt(L.message)}Di()}}),ee("pv-zoom").addEventListener("click",()=>{V.zoom=!V.zoom,Ii()}),new ResizeObserver(()=>Ii()).observe(ee("pv-fit").parentElement);let d=()=>Ii();Fi.addEventListener("change",d),d();let p="musewith-preview-a11y",u={};try{u=JSON.parse(localStorage.getItem(p)??"{}")??{}}catch{u={}}u.calm===void 0&&matchMedia("(prefers-reduced-motion: reduce)").matches&&(u.calm=!0);let h=ee("pv-a11y-btn"),b=ee("pv-a11y-menu");for(let A of b.querySelectorAll("input[data-a11y]")){let L=A.dataset.a11y;A.checked=!!u[L],document.body.classList.toggle(`pv-${L}`,A.checked),A.addEventListener("change",()=>{u[L]=A.checked,document.body.classList.toggle(`pv-${L}`,A.checked);try{localStorage.setItem(p,JSON.stringify(u))}catch{}})}let m=A=>{b.hidden=!A,h.setAttribute("aria-expanded",String(A))};h.addEventListener("click",()=>{m(b.hasAttribute("hidden")),b.hidden||b.querySelector("input")?.focus()}),b.addEventListener("keydown",A=>{A.key==="Escape"&&(m(!1),h.focus())}),addEventListener("pointerdown",A=>{!b.hidden&&!A.target.closest?.(".pv-a11y")&&m(!1)});let $="musewith-preview-tips";try{ee("pv-tips").hidden=localStorage.getItem($)==="seen"}catch{ee("pv-tips").hidden=!1}ee("pv-tips-ok").addEventListener("click",()=>{ee("pv-tips").hidden=!0;try{localStorage.setItem($,"seen")}catch{}});let k=A=>A?zt().undo():zt().redo();ee("pv-undo").addEventListener("click",()=>k(!0)),ee("pv-redo").addEventListener("click",()=>k(!1));let O=A=>{if(!(A.ctrlKey||A.metaKey))return!1;let L=A.key.toLowerCase();if(L==="z")k(!A.shiftKey);else if(L==="y")k(!1);else return!1;return!0};addEventListener("keydown",A=>{let L=A.target;L&&(L.closest("input, textarea, [contenteditable]")||L.tagName==="WA-INPUT")||O(A)&&A.preventDefault()}),yu=O,ma(),xu=()=>{if(i.redraw(),ee("pv-tune").scrollTo({top:0}),document.body.classList.contains("pv-keys")){let A=document.querySelector(".tune-inspect h3");A&&(A.tabIndex=-1,A.focus())}},r.addEventListener("change",()=>{V.spec=r.value,V.scroll=null,i.redraw(),co()}),document.addEventListener("click",A=>{let L=A.target.closest(".pv-tools button, .pv-framebar button");if(L){if(L.dataset.page)V.page=L.dataset.page,V.scroll=null;else if(L.dataset.themePick)V.theme=L.dataset.themePick;else if(L.dataset.viewer)V.viewer=L.dataset.viewer;else if(L.dataset.width)V.width=L.dataset.width,V.zoom=!1;else return;i.redraw(),co()}}),await co(),i.redraw()}w0();})();
